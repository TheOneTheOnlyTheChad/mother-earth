#!/usr/bin/env python3
"""SIGNALS C6: fetch the pinned EarthScope requests for Earth's normal modes (II.SUR.00.LHZ, Tohoku 2011), one at a
time, anonymously, straight into the private Mac source folder.

DRAFT FOR REVIEW. Running it against EarthScope needs GPT's review and Chad's acquisition go.

Who runs it: Chad, in his own Mac Terminal (the Mac's own python3; standard library only; Python 3.9+). One command
runs the whole bounded sequence; there are no browser Save/Keep prompts and nothing to watch.

Modes (exactly one):
  --dry-run        print the 16 pinned requests, ceilings and totals; no network
  --run            reconcile the folder with the journal, then fetch every request not yet verified, in order,
                   stopping at the first failure or hold
  --verify         re-check every retained file against the journal and write SHA256SUMS; no network
  --resolve ORDER  Chad's recorded decision on a stopped or uncertain request: set any partial file aside
                   (renamed .rejected-<time>) and clear that request's stop, so a later --run can request it again.
                   A repeat mismatch is never cleared this way. Nothing is fetched by --resolve.
  --self-test      offline tests of the success and failure paths; no network

Safety rules built in:
  * Only the 16 requests in c6-acquisition-list.json (its sha256 is pinned below) are ever made: 5 event-window
    chunks, 1 response file, 5 control-window chunks and an intentional repeat of the 5 event chunks.
  * HTTPS to service.earthscope.org only. No redirects are followed. No credentials, cookies or tokens are sent.
  * Sequential: one connection, one request at a time. No automatic retries and no re-fetches.
  * Deadlines: 30 s to connect, 60 s per read, 300 s per request, 1,800 s for the whole run.
  * Byte limits on the received body: each request's own ceiling, and the list's aggregate ceiling across the
    journal (6,344,000 B). A body that would pass either is aborted and kept only as .rejected-<time>.
  * Write-ahead journal (fetch-state.jsonl, fsync'ed): an "intent" before each request, an "outcome" after. An
    intent with no outcome is an UNCERTAIN outcome: every later run stops until Chad resolves it.
  * Atomic files: each body streams to <name>.part, is fsync'ed, checked, then renamed. Nothing is overwritten.
  * Content checks: miniSEED bodies must be whole records of II.SUR.00.LHZ at 1 sample/s with record start times
    near the requested span; the response must be StationXML for II.SUR.00.LHZ. Anything else is rejected.
  * HTTP outcomes: 200 continues; 204/404 (no data), 401/403 (authentication required), 429 (quota or rate; the
    Retry-After value is recorded) and any other status stop the run. Error bodies are never stored or printed
    (EarthScope's 429 body names the client IP).
  * Receipts keep only an allowlist of response headers: Content-Type, Content-Length, Content-Encoding, Date,
    Retry-After.
  * Intentional repeat: each repeat chunk's sha256 must equal its original's. A mismatch is a lasting HOLD: both
    files are kept for investigation and every later run stops before any request.
  * Before any request, every run reconciles the folder with the journal: each verified file must exist with its
    recorded size and sha256; a file or .part with no verified record, an uncertain intent, an unresolved stop or a
    recorded repeat mismatch is a hold. Nothing missing or altered is re-fetched automatically.
"""
import argparse, hashlib, http.client, json, os, socket, ssl, struct, sys, time, urllib.parse
from datetime import datetime, timedelta, timezone

LIST_SHA256 = "d52cb7c85dbefbed1d5da6b9b8bc4f00557a832742c35c3e688e7af807ba0886"
DEFAULT_LIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "c6-acquisition-list.json")
DEFAULT_OUT = os.path.expanduser("~/Documents/Mother Earth/_source-data/signals-seismic-c6")
HOST = "service.earthscope.org"
CONNECT_S, READ_S, REQUEST_S, RUN_S, CHUNK = 30, 60, 300, 1800, 65536
HEADER_ALLOW = ("Content-Type", "Content-Length", "Content-Encoding", "Date", "Retry-After")
USER_AGENT = "MotherEarth-C6-fetch/1 (personal, non-commercial; one bounded sequential batch)"
RECORD_TOLERANCE = timedelta(hours=3)   # an LHZ Steim record can start well before the requested start


class Stop(Exception):
    """A failure that ends the run."""


def utc():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")


# ---------- the pinned list ----------
def load_list(path, pinned=LIST_SHA256):
    raw = open(path, "rb").read()
    if pinned is not None and hashlib.sha256(raw).hexdigest() != pinned:
        raise Stop(f"acquisition list {path} is not the reviewed one (sha256 mismatch)")
    doc = json.loads(raw)
    rows = sorted(doc["rows"], key=lambda r: r["order"])
    if [r["order"] for r in rows] != list(range(1, 17)):
        raise Stop("acquisition list does not hold exactly requests 1..16")
    if sum(r["ceiling_bytes"] for r in rows) != doc["aggregate_ceiling_bytes"]:
        raise Stop("aggregate ceiling does not equal the sum of the per-request ceilings")
    for r in rows:
        u = urllib.parse.urlsplit(r["url"])
        q = dict(urllib.parse.parse_qsl(u.query))
        if u.scheme != "https" or u.hostname != HOST:
            raise Stop(f"request {r['order']}: unexpected host or scheme")
        if (q.get("net"), q.get("sta"), q.get("loc"), q.get("cha")) != ("II", "SUR", "00", "LHZ"):
            raise Stop(f"request {r['order']}: unexpected channel selection")
        if q.get("starttime") != r["request_start"] or q.get("endtime") != r["request_end_inclusive"]:
            raise Stop(f"request {r['order']}: URL times differ from the list's times")
        want = "/fdsnws/dataselect/1/query" if r["kind"] == "mseed" else "/fdsnws/station/1/query"
        if u.path != want or (r["kind"] == "stationxml" and q.get("level") != "response"):
            raise Stop(f"request {r['order']}: unexpected service or level")
        if os.path.basename(r["file"]) != r["file"] or not r["file"].startswith(f"c6-{r['order']:02d}-"):
            raise Stop(f"request {r['order']}: unexpected file name")
        if r["repeat_of"] is not None:
            o = rows[r["repeat_of"] - 1]
            if o["url"] != r["url"] or o["kind"] != "mseed":
                raise Stop(f"request {r['order']}: the repeat does not match request {r['repeat_of']}")
    return rows, doc["aggregate_ceiling_bytes"]


# ---------- content checks ----------
def _btime(b, bo):
    y, d, hh, mm, ss, _, frac = struct.unpack(bo + "HHBBBBH", b)
    return datetime(y, 1, 1) + timedelta(days=d - 1, hours=hh, minutes=mm, seconds=ss, microseconds=frac * 100)


def _rate(f, m):
    if f > 0 and m > 0:
        return float(f * m)
    if f > 0 and m < 0:
        return -f / m
    if f < 0 and m > 0:
        return -m / f
    if f < 0 and m < 0:
        return 1.0 / (f * m)
    return 0.0


def check_mseed(body, r):
    """Whole miniSEED v2 records of II.SUR.00.LHZ at 1 sps, starting near the requested span. Returns a summary."""
    if len(body) < 512:
        raise Stop("too short to be miniSEED")
    t0 = datetime.fromisoformat(r["request_start"]); t1 = datetime.fromisoformat(r["request_end_inclusive"])
    pos, n, first, last, samples = 0, 0, None, None, 0
    while pos < len(body):
        h = body[pos:pos + 48]
        if len(h) < 48 or not h[0:6].isdigit() or h[6:7] not in (b"D", b"R", b"Q", b"M"):
            raise Stop(f"not a miniSEED record at byte {pos}")
        ident = (h[18:20].decode("ascii", "replace").strip(), h[8:13].decode("ascii", "replace").strip(),
                 h[13:15].decode("ascii", "replace").strip(), h[15:18].decode("ascii", "replace").strip())
        if ident != ("II", "SUR", "00", "LHZ"):
            raise Stop(f"record at byte {pos} is {'.'.join(ident)}, not II.SUR.00.LHZ")
        bo = ">" if 1900 <= struct.unpack(">H", h[20:22])[0] <= 2100 else "<"
        start = _btime(h[20:30], bo)
        nsamp, fac, mul = struct.unpack(bo + "Hhh", h[30:36])
        if _rate(fac, mul) != 1.0:
            raise Stop(f"record at byte {pos} is not 1 sample/s")
        boff = struct.unpack(bo + "H", h[46:48])[0]; reclen = None
        for _ in range(8):                                   # walk the blockette chain to blockette 1000
            if not boff or pos + boff + 7 > len(body):
                break
            btype, nxt = struct.unpack(bo + "HH", body[pos + boff:pos + boff + 4])
            if btype == 1000:
                reclen = 1 << body[pos + boff + 6]; break
            boff = nxt
        if reclen is None or reclen < 256 or pos + reclen > len(body):
            raise Stop(f"record at byte {pos} has no usable record length (blockette 1000)")
        if not (t0 - RECORD_TOLERANCE <= start <= t1):
            raise Stop(f"record at byte {pos} starts at {start.isoformat()}, outside the requested span")
        first = start if first is None else min(first, start); last = start if last is None else max(last, start)
        samples += nsamp; n += 1; pos += reclen
    return {"records": n, "first_record_start": first.isoformat(), "last_record_start": last.isoformat(),
            "header_samples": samples}


def check_stationxml(body, r):
    head = body[:4096].decode("utf-8", "replace")
    text = body.decode("utf-8", "replace")
    if "<FDSNStationXML" not in head:
        raise Stop("not StationXML")
    for need in ('code="II"', 'code="SUR"', 'code="LHZ"', 'locationCode="00"', "<Response", "<InstrumentSensitivity"):
        if need not in text:
            raise Stop(f"StationXML lacks {need}")
    return {"chars": len(text)}


# ---------- durable state ----------
class State:
    def __init__(self, out):
        self.path = os.path.join(out, "fetch-state.jsonl")

    def records(self):
        if not os.path.exists(self.path):
            return []
        return [json.loads(l) for l in open(self.path, encoding="utf-8") if l.strip()]

    def write(self, rec):
        rec = dict(rec, utc=utc())
        with open(self.path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec, sort_keys=True) + "\n"); f.flush(); os.fsync(f.fileno())

    def status(self):
        """Per request: last event among intent/outcome/resolved; verified receipts; repeat mismatches; bytes used."""
        last, verified, mism, used = {}, {}, set(), 0
        for rec in self.records():
            e = rec["event"]
            if e in ("intent", "outcome", "resolved"):
                last[rec["order"]] = rec
            if e == "outcome":
                used += rec.get("received", 0)
                if rec["result"] == "verified":
                    verified[rec["order"]] = rec
            if e == "repeat_check" and rec["result"] != "identical":
                mism.add(rec["order"])
            if e == "resolved":
                verified.pop(rec["order"], None)
        return last, verified, mism, used


# ---------- HTTP ----------
def https_conn():
    return http.client.HTTPSConnection(HOST, timeout=CONNECT_S, context=ssl.create_default_context())


def fetch_one(r, out, state, conn_factory, budget_left, run_deadline, clock=time.monotonic):
    dest = os.path.join(out, r["file"]); part = dest + ".part"
    state.write({"event": "intent", "order": r["order"], "file": r["file"], "url": r["url"],
                 "ceiling": r["ceiling_bytes"]})
    h = hashlib.sha256(); n, result, detail, hdrs, summary = 0, None, "", {}, None
    limit = min(r["ceiling_bytes"], budget_left)
    t_start = clock()
    try:
        c = conn_factory()
        u = urllib.parse.urlsplit(r["url"])
        c.request("GET", u.path + "?" + u.query, headers={"Accept-Encoding": "identity", "User-Agent": USER_AGENT})
        resp = c.getresponse()
        try:
            c.sock.settimeout(READ_S)
        except Exception:
            pass
        hdrs = {k: resp.getheader(k) for k in HEADER_ALLOW if resp.getheader(k) is not None}
        if resp.status != 200:
            kind = {204: "no_data", 404: "no_data", 401: "auth_required", 403: "auth_required",
                    429: "quota_or_rate"}.get(resp.status, "http_error")
            if 300 <= resp.status < 400:
                kind = "redirect_refused"
            result, detail = kind, f"HTTP {resp.status}"
            c.close()
            msg = {"no_data": "the service reports no data for this request",
                   "auth_required": "the service now requires sign-in; stop and prepare the account route "
                                    "(SIGNALS-EARTHSCOPE-15DEC-DECISION.md); nothing is bypassed",
                   "quota_or_rate": f"quota or rate limit (Retry-After {hdrs.get('Retry-After', 'not given')} s); "
                                    "nothing is retried",
                   "redirect_refused": "a redirect was returned; redirects are not followed",
                   "http_error": "unexpected status"}[kind]
            raise Stop(f"request {r['order']}: HTTP {resp.status}: {msg}")
        enc = (resp.getheader("Content-Encoding") or "identity").lower()
        if enc != "identity":
            result, detail = "encoding_refused", enc; c.close()
            raise Stop(f"request {r['order']}: unexpected Content-Encoding {enc}")
        clen = resp.getheader("Content-Length")
        if clen is not None and int(clen) > limit:
            result, detail = "oversize_announced", f"Content-Length {clen}"; c.close()
            raise Stop(f"request {r['order']}: server announced {clen} B, over the {limit} B limit")
        if os.path.exists(part) or os.path.exists(dest):
            result, detail = "file_exists", ""; c.close()
            raise Stop(f"request {r['order']}: {r['file']} or its .part already exists")
        with open(part, "xb") as f:
            while True:
                if clock() - t_start > REQUEST_S or clock() > run_deadline:
                    result, detail = "deadline", f"after {n} B"
                    raise Stop(f"request {r['order']}: deadline reached after {n} B; not retried")
                chunk = resp.read(min(CHUNK, limit - n + 1))   # never more than one byte past the limit
                if not chunk:
                    break
                n += len(chunk)
                if n > limit:
                    result, detail = "oversize", f">{limit} B"
                    raise Stop(f"request {r['order']}: body exceeded the {limit} B limit; transfer aborted")
                h.update(chunk); f.write(chunk)
            f.flush(); os.fsync(f.fileno())
        c.close()
        if clen is not None and n != int(clen):
            result, detail = "short", f"{n} of {clen} B"
            raise Stop(f"request {r['order']}: received {n} B of the announced {clen} B")
        body = open(part, "rb").read()
        try:
            summary = check_mseed(body, r) if r["kind"] == "mseed" else check_stationxml(body, r)
        except Stop as e:
            result, detail = "wrong_content", str(e)[:200]
            raise Stop(f"request {r['order']}: content check failed: {e}")
        os.replace(part, dest)
        result = "verified"
        return h.hexdigest(), n
    except (socket.timeout, TimeoutError):
        result, detail = "timeout", f"after {n} B"
        raise Stop(f"request {r['order']}: timed out after {n} B; not retried")
    except (OSError, http.client.HTTPException) as e:
        if result is None:
            result, detail = "network_error", type(e).__name__
        raise Stop(f"request {r['order']}: network error ({type(e).__name__}) after {n} B; not retried")
    finally:
        if result is not None and result != "verified" and os.path.exists(part):
            os.replace(part, f"{dest}.rejected-{int(time.time())}")
        if result is not None:
            rec = {"event": "outcome", "order": r["order"], "result": result, "received": n, "detail": detail,
                   "headers": hdrs, "seconds": round(clock() - t_start, 3)}
            if result == "verified":
                rec.update(sha256=h.hexdigest(), bytes=n, content=summary)
            state.write(rec)


def sha256_file(p):
    s = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(CHUNK), b""):
            s.update(b)
    return s.hexdigest()


def reconcile(rows, out, state):
    """Runs before any request. Returns the set of verified orders, or raises Stop (a hold)."""
    last, verified, mism, used = state.status()
    if mism:
        raise Stop(f"HOLD: the intentional repeat differed for request(s) {sorted(mism)}; both files are kept; "
                   "nothing runs until this is investigated")
    for o, rec in sorted(last.items()):
        if rec["event"] == "intent":
            raise Stop(f"HOLD: request {o} has an uncertain outcome from an earlier run; inspect, then --resolve {o}")
        if rec["event"] == "outcome" and rec["result"] != "verified":
            raise Stop(f"HOLD: request {o} stopped earlier ({rec['result']}); Chad decides, then --resolve {o}")
    names = {r["file"] for r in rows}
    for r in rows:
        p = os.path.join(out, r["file"])
        if r["order"] in verified:
            v = verified[r["order"]]
            if not os.path.exists(p):
                raise Stop(f"HOLD: request {r['order']} was verified but {r['file']} is missing; not re-fetched")
            if os.path.getsize(p) != v["bytes"] or sha256_file(p) != v["sha256"]:
                raise Stop(f"HOLD: request {r['order']} was verified but {r['file']} has changed; not re-fetched")
        elif os.path.exists(p):
            raise Stop(f"HOLD: {r['file']} is present without a verified record; inspect it before continuing")
        if os.path.exists(p + ".part"):
            raise Stop(f"HOLD: a leftover {r['file']}.part exists; inspect it before continuing")
    for x in os.listdir(out):
        if x.startswith("c6-") and x.endswith((".mseed", ".xml")) and x not in names:
            raise Stop(f"HOLD: unexpected file {x} in the source folder")
    return set(verified), used


def write_sums(rows, out, state):
    _, verified, _, _ = state.status()
    lines = [f"{verified[r['order']]['sha256']}  {r['file']}" for r in rows if r["order"] in verified]
    tmp = os.path.join(out, "SHA256SUMS.part")
    with open(tmp, "w") as f:
        f.write("\n".join(lines) + ("\n" if lines else "")); f.flush(); os.fsync(f.fileno())
    os.replace(tmp, os.path.join(out, "SHA256SUMS"))
    return len(lines)


def run(rows, aggregate, out, conn_factory=https_conn, clock=time.monotonic):
    os.makedirs(out, exist_ok=True); state = State(out)
    done, used = reconcile(rows, out, state)
    todo = [r for r in rows if r["order"] not in done]
    if not todo:
        print("nothing to fetch: all 16 requests are verified"); write_sums(rows, out, state); return
    print(f"{len(todo)} request(s), one at a time, anonymous, saved to {out}; "
          f"aggregate ceiling {aggregate:,} B ({used:,} B already counted)")
    deadline = clock() + RUN_S
    _, verified, _, _ = state.status()
    for r in todo:
        left = aggregate - used
        if left <= 0:
            raise Stop("aggregate byte ceiling reached")
        print(f"  {r['order']:2d} {r['file']} (ceiling {r['ceiling_bytes']:,} B) ...", end=" ", flush=True)
        digest, n = fetch_one(r, out, state, conn_factory, left, deadline, clock)
        used += n
        print(f"verified, {n:,} B")
        if r["repeat_of"] is not None:
            _, verified, _, _ = state.status()
            orig = verified[r["repeat_of"]]
            same = orig["sha256"] == digest and orig["bytes"] == n
            state.write({"event": "repeat_check", "order": r["order"], "of": r["repeat_of"],
                         "result": "identical" if same else "mismatch"})
            if not same:
                write_sums(rows, out, state)
                raise Stop(f"HOLD: repeat {r['order']} differs from request {r['repeat_of']}; both files kept for "
                           "investigation; nothing is substituted")
            print(f"     byte-identical to request {r['repeat_of']}")
    k = write_sums(rows, out, state)
    print(f"done: {k} files verified; SHA256SUMS written; {used:,} B received in total")


def resolve(rows, out, order):
    state = State(out)
    last, _, mism, _ = state.status()
    if order in mism or any(r["repeat_of"] and order in (r["order"], r["repeat_of"]) for r in rows if r["order"] in mism):
        raise Stop("a repeat mismatch is not cleared by --resolve; it needs investigation")
    rec = last.get(order)
    if rec is None or (rec["event"] == "outcome" and rec["result"] == "verified") or rec["event"] == "resolved":
        raise Stop(f"request {order} has no stop or uncertain outcome to resolve")
    r = rows[order - 1]; part = os.path.join(out, r["file"] + ".part")
    moved = os.path.exists(part)
    if moved:
        os.replace(part, os.path.join(out, r["file"]) + f".rejected-{int(time.time())}")
    state.write({"event": "resolved", "order": order, "partial_set_aside": moved})
    print(f"request {order} resolved; partial file set aside: {moved}; a later --run may request it again")


def verify(rows, out):
    if not os.path.isdir(out):
        print(f"no source folder yet at {out}; nothing to verify"); return
    state = State(out)
    done, used = reconcile(rows, out, state)
    k = write_sums(rows, out, state)
    print(f"{k} verified file(s) match the journal; {16 - k} not yet fetched; {used:,} B counted")


def dry_run(rows, aggregate):
    lo = hi = 0
    for r in rows:
        lo += r["expected_bytes_low"]; hi += r["expected_bytes_high"]
        rep = f" (repeat of {r['repeat_of']})" if r["repeat_of"] else ""
        print(f"{r['order']:2d} {r['kind']:10s} {r['window']:13s} {r['request_start']} .. {r['request_end_inclusive']}"
              f"  est {r['expected_bytes_low']:,}-{r['expected_bytes_high']:,} B  ceiling {r['ceiling_bytes']:,} B{rep}")
        print(f"     {r['url']}")
    print(f"16 requests; expected about {lo:,}-{hi:,} B (estimates); aggregate ceiling {aggregate:,} B")


# ---------- offline self-test (no network) ----------
def make_record(seq, start, nsamp=1800, ident=("II", "SUR", "00", "LHZ"), rate=(1, 1), reclen_exp=12):
    net, sta, loc, cha = ident
    h = bytearray(48)
    h[0:6] = b"%06d" % seq; h[6:7] = b"D"; h[7:8] = b" "
    h[8:13] = sta.ljust(5).encode(); h[13:15] = loc.ljust(2).encode(); h[15:18] = cha.ljust(3).encode()
    h[18:20] = net.ljust(2).encode()
    doy = start.timetuple().tm_yday
    h[20:30] = struct.pack(">HHBBBBH", start.year, doy, start.hour, start.minute, start.second, 0, 0)
    h[30:36] = struct.pack(">Hhh", nsamp, rate[0], rate[1])
    h[39] = 1; h[44:46] = struct.pack(">H", 64); h[46:48] = struct.pack(">H", 48)
    b1000 = struct.pack(">HHBBBB", 1000, 0, 11, 1, reclen_exp, 0)
    rec = bytes(h) + b1000
    return rec + bytes((1 << reclen_exp) - len(rec))


def self_test():
    import tempfile, io
    rows, agg = load_list(DEFAULT_LIST)
    xml = (b'<?xml version="1.0"?><FDSNStationXML><Network code="II"><Station code="SUR"><Channel code="LHZ" '
           b'locationCode="00"><Response><InstrumentSensitivity/></Response></Channel></Station></Network>'
           b'</FDSNStationXML>')

    def mseed_for(r, n=40, step=1800, **kw):
        s = datetime.fromisoformat(r["request_start"])
        return b"".join(make_record(i + 1, s + timedelta(seconds=step * i), **kw) for i in range(n))  # 160 KiB

    good = {r["order"]: (xml if r["kind"] == "stationxml" else mseed_for(r)) for r in rows}
    for r in rows:
        if r["repeat_of"]:
            good[r["order"]] = good[r["repeat_of"]]

    class Resp:
        def __init__(s, status, body=b"", headers=None, fail_after=None, slow=None):
            s.status, s._b, s._h, s._fail, s._slow, s._n = status, io.BytesIO(body), headers or {}, fail_after, slow, 0
        def read(s, k=-1):
            if s._slow:
                s._slow()
            if s._fail is not None and s._n >= s._fail:
                raise ConnectionResetError("fixture")
            d = s._b.read(k); s._n += len(d); return d
        def getheader(s, k, d=None):
            return s._h.get(k, d)

    cur = [None]; sent = []

    def net(log, override=None):
        override = override or {}
        seen = {}
        class C:
            sock = None
            def request(s, m, p, headers=None):
                sent.append(dict(headers or {}))
                q = p.split("?", 1)[1]
                cands = [r["order"] for r in rows if urllib.parse.urlsplit(r["url"]).query == q]
                done = set(State(cur[0]).status()[1]) if cur else set()
                s.o = next(o for o in cands if o not in done)   # a repeat shares its original's URL
                log.append(s.o)
            def getresponse(s):
                if s.o in override:
                    return override[s.o]()
                b = good[s.o]
                return Resp(200, b, {"Content-Length": str(len(b)), "Date": "x", "X-Client-IP": "203.0.113.42"})
            def close(s):
                pass
        return C

    fails = 0

    def check(name, cond):
        nonlocal fails
        print(f"{'pass' if cond else 'FAIL'} {name}"); fails += 0 if cond else 1

    def go(out, C, clock=time.monotonic):
        cur[0] = out
        try:
            run(rows, agg, out, conn_factory=C, clock=clock); return None
        except Stop as e:
            return str(e)

    def quiet(f, *a, **k):
        import contextlib
        with contextlib.redirect_stdout(io.StringIO()):
            return f(*a, **k)

    # S1 complete batch, then a rerun makes no requests
    out = tempfile.mkdtemp(); log = []
    r1 = quiet(go, out, net(log))
    st = State(out); _, ver, mism, used = st.status()
    check("S1a full batch: 16 requests in order, all verified, repeats identical",
          r1 is None and log == list(range(1, 17)) and sorted(ver) == list(range(1, 17)) and not mism)
    sums = open(os.path.join(out, "SHA256SUMS")).read().splitlines()
    check("S1b SHA256SUMS lists 16 files and the hashes match the bytes",
          len(sums) == 16 and all(sha256_file(os.path.join(out, l.split("  ")[1])) == l.split("  ")[0] for l in sums))
    journal = open(st.path).read()
    check("S1c receipts keep only allowlisted headers (no client IP)", "203.0.113.42" not in journal and "X-Client-IP" not in journal)
    log2 = []; r2 = quiet(go, out, net(log2))
    check("S1d rerun after completion: no request", r2 is None and log2 == [])

    # status cases at request 1
    cases = [("401", Resp(401, b"sign in"), "auth_required", "sign-in"),
             ("403", Resp(403, b"forbidden"), "auth_required", "sign-in"),
             ("429", Resp(429, b"IP: 203.0.113.42", {"Retry-After": "1834"}), "quota_or_rate", "Retry-After 1834"),
             ("404 no data", Resp(404, b"no data"), "no_data", "no data"),
             ("204 no data", Resp(204), "no_data", "no data"),
             ("redirect", Resp(307, b"", {"Location": "https://evil.example/"}), "redirect_refused", "redirect"),
             ("500", Resp(500, b"err"), "http_error", "unexpected"),
             ("HTML body", Resp(200, b"<html><body>maintenance</body></html>" + bytes(600)), "wrong_content", "content"),
             ("wrong station", Resp(200, mseed_for(rows[0], ident=("II", "BFO", "00", "LHZ"))), "wrong_content", "BFO"),
             ("wrong rate", Resp(200, mseed_for(rows[0], rate=(20, 1))), "wrong_content", "1 sample"),
             ("record far outside span", Resp(200, make_record(1, datetime(2011, 3, 1)) * 2), "wrong_content", "outside"),
             ("gzip encoding", Resp(200, good[1], {"Content-Encoding": "gzip"}), "encoding_refused", "Content-Encoding"),
             ("oversize streamed", Resp(200, mseed_for(rows[0], n=101)), "oversize", "exceeded"),
             ("oversize announced", Resp(200, good[1], {"Content-Length": "500000"}), "oversize_announced", "announced"),
             ("interrupted transfer", Resp(200, good[1], {"Content-Length": str(len(good[1]))}, fail_after=65536),
              "network_error", "network error"),
             ("short body vs Content-Length", Resp(200, good[1][:-4096], {"Content-Length": str(len(good[1]))}),
              "short", "announced")]
    for name, resp, want, words in cases:
        out = tempfile.mkdtemp(); log = []
        r = quiet(go, out, net(log, {1: (lambda resp=resp: resp)}))
        st = State(out); last, ver, _, _ = st.status()
        files = os.listdir(out)
        stored_body = any(b in open(st.path).read() for b in ("sign in", "203.0.113.42", "maintenance"))
        ok = (r is not None and words in r and log == [1] and last[1]["result"] == want and not ver
              and not any(f.endswith((".mseed", ".part")) for f in files) and not stored_body)
        check(f"S2 {name}: stops at request 1 as {want}, nothing kept, body not stored", ok)
        log = []; r = quiet(go, out, net(log))
        check(f"S2 {name}: rerun is held before any request until --resolve", r and "HOLD" in r and log == [])

    # S3 read timeout and the per-request deadline
    out = tempfile.mkdtemp(); log = []
    def timeout_resp():
        def boom():
            raise socket.timeout("fixture")
        return Resp(200, good[1], {}, slow=boom)
    r = quiet(go, out, net(log, {1: timeout_resp}))
    check("S3a read timeout stops, recorded as timeout", r and "timed out" in r and State(out).status()[0][1]["result"] == "timeout")
    t = [0.0]
    def fake_clock():
        t[0] += 50.0; return t[0]
    out = tempfile.mkdtemp(); log = []
    r = quiet(go, out, net(log), clock=fake_clock)
    check("S3b per-request/run deadline stops and records 'deadline'", r and "deadline" in r and
          any(v["result"] == "deadline" for v in State(out).status()[0].values()))

    # S4 aggregate ceiling across the journal
    out = tempfile.mkdtemp(); log = []
    big = {o: (lambda o=o: Resp(200, mseed_for(rows[o - 1], n=100, step=800))) for o in range(1, 17) if rows[o - 1]["kind"] == "mseed"}
    cur[0] = out
    try:
        r = quiet(lambda: (run(rows, 1_000_000, out, conn_factory=net(log, big)), None)[1])
    except Stop as e:
        r = str(e)
    check("S4 aggregate ceiling stops the batch before it is passed", r is not None and
          ("exceeded" in r or "aggregate" in r) and log == [1, 2, 3] and
          sorted(State(out).status()[1]) == [1, 2] and State(out).status()[3] <= 1_000_000 + 1)

    # S5 repeat mismatch: lasting hold, both files kept, not cleared by --resolve
    out = tempfile.mkdtemp(); log = []
    alt = mseed_for(rows[0], n=41)
    r = quiet(go, out, net(log, {12: (lambda: Resp(200, alt))}))
    files = os.listdir(out)
    check("S5a repeat mismatch: HOLD at request 12, both files kept",
          r and "HOLD" in r and log == list(range(1, 13)) and rows[0]["file"] in files and rows[11]["file"] in files)
    log = []; r = quiet(go, out, net(log))
    check("S5b restart while held: stops before any request", r and "HOLD" in r and log == [])
    try:
        quiet(resolve, rows, out, 12); okr = False
    except Stop as e:
        okr = "not cleared" in str(e)
    check("S5c --resolve refuses to clear a repeat mismatch", okr)

    # S6 retained file corrupt / missing / unrecorded / leftover .part / unexpected file
    for kind in ("corrupt", "missing", "unrecorded", "part", "unexpected"):
        out = tempfile.mkdtemp(); log = []
        quiet(go, out, net(log, {3: (lambda: Resp(401))}))           # requests 1-2 verified, 3 stopped
        quiet(resolve, rows, out, 3)
        p = os.path.join(out, rows[0]["file"])
        if kind == "corrupt":
            open(p, "r+b").write(b"X")
        elif kind == "missing":
            os.remove(p)
        elif kind == "unrecorded":
            open(os.path.join(out, rows[4]["file"]), "wb").write(b"stray")
        elif kind == "part":
            open(os.path.join(out, rows[2]["file"] + ".part"), "wb").write(b"x")
        else:
            open(os.path.join(out, "c6-99-other.mseed"), "wb").write(b"x")
        log = []; r = quiet(go, out, net(log))
        check(f"S6 retained file {kind}: HOLD before any request", r and "HOLD" in r and log == [])

    # S7 uncertain outcome (intent without outcome), then --resolve and an explicit resume
    out = tempfile.mkdtemp(); log = []
    quiet(go, out, net(log, {3: (lambda: Resp(401))}))
    quiet(resolve, rows, out, 3)
    State(out).write({"event": "intent", "order": 3, "file": rows[2]["file"], "url": rows[2]["url"], "ceiling": 1})
    open(os.path.join(out, rows[2]["file"] + ".part"), "wb").write(b"partial")
    log = []; r = quiet(go, out, net(log))
    check("S7a intent with no outcome: HOLD before any request", r and "uncertain" in r and log == [])
    quiet(resolve, rows, out, 3)
    parts_gone = not os.path.exists(os.path.join(out, rows[2]["file"] + ".part"))
    log = []; r = quiet(go, out, net(log))
    check("S7b after --resolve, an explicit run resumes at request 3; verified ones are not requested again",
          parts_gone and r is None and log == list(range(3, 17)))

    # S8 the pinned list: a changed list is refused; content check of real-shaped records
    import shutil
    d = tempfile.mkdtemp(); p2 = os.path.join(d, "list.json"); shutil.copy(DEFAULT_LIST, p2)
    open(p2, "a").write(" ")
    try:
        load_list(p2); okl = False
    except Stop as e:
        okl = "not the reviewed one" in str(e)
    check("S8a an edited acquisition list is refused", okl)
    s = check_mseed(good[1], rows[0])
    check("S8b content summary counts records and header samples", s["records"] == 40 and s["header_samples"] == 72000)
    check(f"S8c every request in these tests ({len(sent)}) sent only Accept-Encoding: identity and the User-Agent",
          sent and all(h == {"Accept-Encoding": "identity", "User-Agent": USER_AGENT} for h in sent))
    try:
        quiet(verify, rows, os.path.join(tempfile.mkdtemp(), "not-there")); okv = True
    except Exception:
        okv = False
    check("S9 --verify before any download reports an empty state without error", okv)
    print("self-test:", "PASS" if not fails else f"{fails} FAILED")
    return fails


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--dry-run", action="store_true"); g.add_argument("--run", action="store_true")
    g.add_argument("--verify", action="store_true"); g.add_argument("--self-test", action="store_true")
    g.add_argument("--resolve", type=int, metavar="ORDER")
    ap.add_argument("--list", default=DEFAULT_LIST); ap.add_argument("--out", default=DEFAULT_OUT)
    a = ap.parse_args()
    try:
        if a.self_test:
            sys.exit(1 if self_test() else 0)
        rows, aggregate = load_list(a.list)
        if a.dry_run:
            dry_run(rows, aggregate)
        elif a.verify:
            verify(rows, a.out)
        elif a.resolve is not None:
            resolve(rows, a.out, a.resolve)
        else:
            run(rows, aggregate, a.out)
    except Stop as e:
        print(f"\nSTOPPED: {e}", file=sys.stderr); sys.exit(2)
    except KeyboardInterrupt:
        print("\nSTOPPED by you; any request in progress is recorded as uncertain", file=sys.stderr); sys.exit(130)


if __name__ == "__main__":
    main()
