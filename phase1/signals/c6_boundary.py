#!/usr/bin/env python3
"""SIGNALS C6 boundary repair: fetch the ten missing one-second boundary samples of II.SUR.00.LHZ (Tohoku 2011 event
and background windows) and assemble each half-open 120-h window to exactly 432,000 unique samples.

DRAFT FOR REVIEW. Running --run against EarthScope needs GPT's narrow check and Chad's go.

Why: the 16 original day chunks (fetch_c6_earthscope.py) ended at an inclusive 11:59:59, but every SUR sample sits
0.0695 s after the whole second, so the service trimmed the sample at 11:59:59.069500 of each day: 431,995 of 432,000
samples per window. The original files, list, script, journal and SHA256SUMS stay exactly as they are.

Who runs --run: Chad, in his own Mac Terminal (python3, standard library only, 3.9+). One command, ten requests in
order, no browser prompts. --assemble and --decode-check are offline and are run by Claude afterwards.

Modes (exactly one):
  --dry-run        print the ten pinned requests and ceilings; no network
  --run            re-hash the 16 originals and their journal, reconcile the repair folder, then fetch every repair
                   request not yet verified, in order, stopping at the first failure or hold
  --verify         re-check originals and verified repair files; no network
  --resolve ORDER  Chad's recorded decision on a stopped or uncertain repair request (sets any partial aside)
  --decode-check   decode every retained original and repair record (Steim-1/2, Int16/32) and check each record's
                   integration constants; no network
  --assemble       build the two half-open windows from originals 1-5 / 7-11 plus the repairs; write the derived
                   int32 samples and a report into the repair folder; no network
  --self-test      offline regression tests (downloader and assembly); no network

Downloader safety (as fetch_c6_earthscope.py): only the ten pinned requests (list sha256 pinned below); HTTPS to
service.earthscope.org only; no redirects; no credentials; sequential; no automatic retries; deadlines 30 s connect,
60 s read, 120 s per request, 600 s per run; per-request ceiling 8,192 B and aggregate 81,920 B, counted from the repair
journal; write-ahead journal with intent/outcome; atomic .part files; error bodies never stored; receipt header
allowlist; reconcile before any request. The repair is accepted only if the body holds a sample at the exact target
time (corrected record time + k s) for II.SUR.00.LHZ at 1 sample/s.
"""
import argparse, hashlib, http.client, json, os, socket, ssl, struct, sys, time, urllib.parse
from datetime import datetime, timedelta, timezone

LIST_SHA256 = "b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907"
HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_LIST = os.path.join(HERE, "c6-boundary-list.json")
DEFAULT_ORIG = os.path.expanduser("~/Documents/Mother Earth/_source-data/signals-seismic-c6")
REPAIR_SUBDIR = "boundary-repair"
HOST = "service.earthscope.org"
CONNECT_S, READ_S, REQUEST_S, RUN_S, CHUNK = 30, 60, 120, 600, 4096
HEADER_ALLOW = ("Content-Type", "Content-Length", "Content-Encoding", "Date", "Retry-After")
USER_AGENT = "MotherEarth-C6-boundary/1 (personal, non-commercial; ten one-second requests)"
IDENT = ("II", "SUR", "00", "LHZ")
WINDOWS = {"event": ("2011-03-11T12:00:00", [1, 2, 3, 4, 5]), "background": ("2011-03-03T12:00:00", [7, 8, 9, 10, 11])}
N_WIN = 432000
US = timedelta(microseconds=1)


class Stop(Exception):
    """A failure or hold that ends the run."""


def utc():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")


def sha256_file(p):
    s = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(65536), b""):
            s.update(b)
    return s.hexdigest()


# ---------- the pinned list ----------
def load_list(path, pinned=LIST_SHA256):
    raw = open(path, "rb").read()
    if pinned is not None and hashlib.sha256(raw).hexdigest() != pinned:
        raise Stop(f"repair list {path} is not the reviewed one (sha256 mismatch)")
    doc = json.loads(raw)
    rows = sorted(doc["rows"], key=lambda r: r["order"])
    if [r["order"] for r in rows] != list(range(1, 11)):
        raise Stop("repair list does not hold exactly requests 1..10")
    if sum(r["ceiling_bytes"] for r in rows) != doc["aggregate_ceiling_bytes"] or any(r["ceiling_bytes"] > 8192 for r in rows):
        raise Stop("repair ceilings are not as reviewed")
    for r in rows:
        u = urllib.parse.urlsplit(r["url"]); q = dict(urllib.parse.parse_qsl(u.query))
        if u.scheme != "https" or u.hostname != HOST or u.path != "/fdsnws/dataselect/1/query":
            raise Stop(f"repair {r['order']}: unexpected host, scheme or service")
        if (q.get("net"), q.get("sta"), q.get("loc"), q.get("cha")) != IDENT:
            raise Stop(f"repair {r['order']}: unexpected channel selection")
        s, e = datetime.fromisoformat(r["request_start"]), datetime.fromisoformat(r["request_end_inclusive"])
        if q.get("starttime") != r["request_start"] or q.get("endtime") != r["request_end_inclusive"] or e - s != timedelta(seconds=1):
            raise Stop(f"repair {r['order']}: request span is not the reviewed one-second span")
        t = datetime.fromisoformat(r["target_sample"])
        if not (s <= t <= e) or os.path.basename(r["file"]) != r["file"]:
            raise Stop(f"repair {r['order']}: target or file name not as reviewed")
    if len(doc["originals"]["files"]) != 16:
        raise Stop("repair list does not pin all 16 originals")
    return doc, rows


# ---------- miniSEED v2 parsing and decoding ----------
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


def _steim(data, nsamp, bo, kind):
    """Decode Steim-1/2 frames. Returns samples; checks the reverse integration constant."""
    diffs, x0, xn = [], None, None
    for fpos in range(0, len(data) - 63, 64):
        w = struct.unpack(bo + "16I", data[fpos:fpos + 64])
        ctrl = w[0]
        for i in range(1, 16):
            c = (ctrl >> (30 - 2 * i)) & 3
            word = w[i]
            if fpos == 0 and i in (1, 2):
                v = struct.unpack(">i", struct.pack(">I", word))[0]
                if i == 1:
                    x0 = v
                else:
                    xn = v
                continue
            if c == 0:
                continue
            if c == 1:
                diffs += list(struct.unpack(">4b", struct.pack(">I", word)))
                continue
            if kind == 1:
                if c == 2:
                    diffs += list(struct.unpack(">2h", struct.pack(">I", word)))
                else:
                    diffs.append(struct.unpack(">i", struct.pack(">I", word))[0])
                continue
            dnib = word >> 30
            if c == 2:
                spec = {1: (1, 30), 2: (2, 15), 3: (3, 10)}.get(dnib)
            else:
                spec = {0: (5, 6), 1: (6, 5), 2: (7, 4)}.get(dnib)
            if spec is None:
                raise Stop("invalid Steim-2 nibble combination")
            cnt, bits = spec
            for k in range(cnt):
                v = (word >> (bits * (cnt - 1 - k))) & ((1 << bits) - 1)
                if v & (1 << (bits - 1)):
                    v -= 1 << bits
                diffs.append(v)
        if len(diffs) >= nsamp:
            break
    if x0 is None or len(diffs) < nsamp:
        raise Stop("Steim frames hold fewer differences than the header's sample count")
    out = [x0]
    for d in diffs[1:nsamp]:
        out.append(out[-1] + d)
    if out[-1] != xn:
        raise Stop(f"Steim integrity check failed (last sample {out[-1]} != reverse constant {xn})")
    return out


def parse_records(body, want_ident=IDENT):
    """Return dicts: index, start (corrected), nsamp, samples. Raises Stop on anything unexpected.

    Byte order: the fixed header's order (found from the year) must agree with blockette 1000's word-order byte
    (0 = little-endian, 1 = big-endian), as SEED 2.4 Appendix G requires; any other value or a contradiction is
    refused. Supported payloads: Int16 (1) and Int32 (3) in either declared order; Steim-1 (10) and Steim-2 (11)
    big-endian only. Every offset and length is checked against the current record."""
    pos, idx, out = 0, 0, []
    if len(body) < 128:
        raise Stop("too short to be miniSEED")
    while pos < len(body):
        h = body[pos:pos + 48]
        if len(h) < 48 or not h[0:6].isdigit() or h[6:7] not in (b"D", b"R", b"Q", b"M"):
            raise Stop(f"not a miniSEED record at byte {pos}")
        ident = (h[18:20].decode("ascii", "replace").strip(), h[8:13].decode("ascii", "replace").strip(),
                 h[13:15].decode("ascii", "replace").strip(), h[15:18].decode("ascii", "replace").strip())
        if ident != want_ident:
            raise Stop(f"record at byte {pos} is {'.'.join(ident)}, not {'.'.join(want_ident)}")
        yb, yl = struct.unpack(">H", h[20:22])[0], struct.unpack("<H", h[20:22])[0]
        if 1900 <= yb <= 2100:
            bo = ">"
        elif 1900 <= yl <= 2100:
            bo = "<"
        else:
            raise Stop(f"record at byte {pos}: header year is implausible in either byte order")
        y, d, hh, mm, ss, _, frac = struct.unpack(bo + "HHBBBBH", h[20:30])
        if not (1 <= d <= 366 and hh < 24 and mm < 60 and ss < 61 and frac < 10000):
            raise Stop(f"record at byte {pos}: invalid start time fields")
        start = datetime(y, 1, 1) + timedelta(days=d - 1, hours=hh, minutes=mm, seconds=ss, microseconds=frac * 100)
        nsamp, fac, mul = struct.unpack(bo + "Hhh", h[30:36])
        act = h[36]
        tcorr = struct.unpack(bo + "i", h[40:44])[0]
        doff, boff = struct.unpack(bo + "HH", h[44:48])
        rate = _rate(fac, mul)
        avail = len(body) - pos
        reclen = enc = wo = None; usec = 0; seen = set()
        for _ in range(16):
            if not boff:
                break
            if boff < 48 or boff in seen or boff + 4 > avail:
                raise Stop(f"record at byte {pos}: blockette offset {boff} is outside the record or loops")
            seen.add(boff)
            btype, nxt = struct.unpack(bo + "HH", body[pos + boff:pos + boff + 4])
            if btype == 1000:
                if boff + 8 > avail:
                    raise Stop(f"record at byte {pos}: blockette 1000 is truncated")
                enc, wo, exp = body[pos + boff + 4], body[pos + boff + 5], body[pos + boff + 6]
                if not 7 <= exp <= 16:
                    raise Stop(f"record at byte {pos}: record length exponent {exp} is out of range")
                reclen = 1 << exp
            elif btype == 1001:
                if boff + 8 > avail:
                    raise Stop(f"record at byte {pos}: blockette 1001 is truncated")
                usec = struct.unpack("b", body[pos + boff + 5:pos + boff + 6])[0]
            elif btype == 100:
                if boff + 12 > avail:
                    raise Stop(f"record at byte {pos}: blockette 100 is truncated")
                r100 = struct.unpack(bo + "f", body[pos + boff + 4:pos + boff + 8])[0]
                if abs(r100 - 1.0) > 1e-9:
                    raise Stop(f"record at byte {pos}: blockette 100 rate {r100} is not 1 sample/s")
            boff = nxt
        if reclen is None:
            raise Stop(f"record at byte {pos} has no blockette 1000")
        if wo not in (0, 1):
            raise Stop(f"record at byte {pos}: blockette 1000 word order {wo} is neither 0 nor 1")
        if (wo == 1) != (bo == ">"):
            raise Stop(f"record at byte {pos}: header byte order and blockette 1000 word order ({wo}) contradict")
        if reclen > avail:
            raise Stop(f"record at byte {pos}: record length {reclen} runs past the body")
        if seen and max(seen) + 4 > reclen:
            raise Stop(f"record at byte {pos}: a blockette lies outside the record length")
        if rate != 1.0:
            raise Stop(f"record at byte {pos} is not 1 sample/s")
        if nsamp and not (48 <= doff < reclen):
            raise Stop(f"record at byte {pos}: data offset {doff} is outside the record")
        if not (act & 0x02) and tcorr:
            start += timedelta(microseconds=tcorr * 100)
        start += timedelta(microseconds=usec)
        data = body[pos + doff:pos + reclen] if nsamp else b""
        if nsamp == 0:
            samples = []
        elif enc in (10, 11):
            if bo != ">":
                raise Stop(f"record at byte {pos}: little-endian Steim is not supported")
            samples = _steim(data, nsamp, bo, 1 if enc == 10 else 2)
        elif enc in (3, 1):
            width = 4 if enc == 3 else 2
            if width * nsamp > len(data):
                raise Stop(f"record at byte {pos}: {nsamp} samples do not fit the data section")
            samples = list(struct.unpack(bo + f"{nsamp}{'i' if enc == 3 else 'h'}", data[:width * nsamp]))
        else:
            raise Stop(f"record at byte {pos}: unsupported encoding {enc}")
        out.append({"index": idx, "start": start, "nsamp": nsamp, "samples": samples})
        pos += reclen; idx += 1
    return out


# ---------- durable repair state ----------
class State:
    def __init__(self, d):
        self.path = os.path.join(d, "repair-state.jsonl")

    def records(self):
        if not os.path.exists(self.path):
            return []
        return [json.loads(l) for l in open(self.path, encoding="utf-8") if l.strip()]

    def write(self, rec):
        rec = dict(rec, utc=utc())
        with open(self.path, "a", encoding="utf-8") as f:
            f.write(json.dumps(rec, sort_keys=True) + "\n"); f.flush(); os.fsync(f.fileno())

    def status(self):
        last, verified, used = {}, {}, 0
        for rec in self.records():
            if rec["event"] in ("intent", "outcome", "resolved"):
                last[rec["order"]] = rec
            if rec["event"] == "outcome":
                used += rec.get("received", 0)
                if rec["result"] == "verified":
                    verified[rec["order"]] = rec
            if rec["event"] == "resolved":
                verified.pop(rec["order"], None)
        return last, verified, used


def check_originals(doc, orig):
    """The 16 originals and their journal must be byte-identical to the pinned values. Nothing is changed."""
    if not os.path.isdir(orig):
        raise Stop(f"HOLD: original folder {orig} not found")
    j = os.path.join(orig, "fetch-state.jsonl")
    if not os.path.exists(j) or sha256_file(j) != doc["originals"]["journal_sha256"]:
        raise Stop("HOLD: the original journal is missing or changed; nothing is fetched")
    for f in doc["originals"]["files"]:
        p = os.path.join(orig, f["file"])
        if not os.path.exists(p) or os.path.getsize(p) != f["bytes"] or sha256_file(p) != f["sha256"]:
            raise Stop(f"HOLD: original {f['file']} is missing or changed; nothing is fetched")


def check_repair_body(body, r):
    recs = parse_records(body)
    s = datetime.fromisoformat(r["request_start"]) - timedelta(hours=3)
    e = datetime.fromisoformat(r["request_end_inclusive"])
    target = datetime.fromisoformat(r["target_sample"])
    hit = None
    for rec in recs:
        if not (s <= rec["start"] <= e):
            raise Stop(f"record {rec['index']} starts at {rec['start'].isoformat()}, outside the requested span")
        for k in range(rec["nsamp"]):
            if abs(rec["start"] + timedelta(seconds=k) - target) <= US:
                hit = (rec["index"], k)
    if hit is None:
        raise Stop(f"no sample at the target time {r['target_sample']}")
    return {"records": len(recs), "samples": sum(x["nsamp"] for x in recs), "target_record": hit[0],
            "target_index": hit[1], "first_record_start": recs[0]["start"].isoformat(timespec="microseconds")}


def https_conn(timeout=CONNECT_S):
    return http.client.HTTPSConnection(HOST, timeout=timeout, context=ssl.create_default_context())


def fetch_one(r, rdir, state, conn_factory, budget_left, run_deadline, clock=time.monotonic):
    """One repair request. Elapsed time is checked after every blocking step (connect + headers, each read, EOF)
    and again immediately before the body is adopted; every blocking step is bounded by the time left."""
    dest = os.path.join(rdir, r["file"]); part = dest + ".part"
    state.write({"event": "intent", "order": r["order"], "file": r["file"], "url": r["url"], "ceiling": r["ceiling_bytes"]})
    h = hashlib.sha256(); n, result, detail, hdrs, summary = 0, None, "", {}, None
    limit = min(r["ceiling_bytes"], budget_left); t_start = clock()
    req_deadline = min(t_start + REQUEST_S, run_deadline)
    c = None

    def left(step):
        nonlocal result, detail
        rem = req_deadline - clock()
        if rem <= 0:
            which = "run" if run_deadline <= t_start + REQUEST_S else "request"
            result, detail = "deadline", f"{which} deadline passed at {step} after {n} B"
            raise Stop(f"repair {r['order']}: {which} deadline passed at {step} after {n} B; not retried, not adopted")
        return rem

    try:
        c = conn_factory(min(CONNECT_S, left("start")))
        u = urllib.parse.urlsplit(r["url"])
        c.request("GET", u.path + "?" + u.query, headers={"Accept-Encoding": "identity", "User-Agent": USER_AGENT})
        resp = c.getresponse()
        left("headers")
        hdrs = {k: resp.getheader(k) for k in HEADER_ALLOW if resp.getheader(k) is not None}
        if resp.status != 200:
            kind = {204: "no_data", 404: "no_data", 401: "auth_required", 403: "auth_required",
                    429: "quota_or_rate"}.get(resp.status, "redirect_refused" if 300 <= resp.status < 400 else "http_error")
            result, detail = kind, f"HTTP {resp.status}"
            raise Stop(f"repair {r['order']}: HTTP {resp.status} ({kind}); nothing is retried, widened or switched")
        enc = (resp.getheader("Content-Encoding") or "identity").lower()
        if enc != "identity":
            result, detail = "encoding_refused", enc
            raise Stop(f"repair {r['order']}: unexpected Content-Encoding {enc}")
        clen = resp.getheader("Content-Length")
        if clen is not None and int(clen) > limit:
            result, detail = "oversize_announced", f"Content-Length {clen}"
            raise Stop(f"repair {r['order']}: server announced {clen} B, over the {limit} B limit")
        if os.path.exists(part) or os.path.exists(dest):
            result = "file_exists"
            raise Stop(f"repair {r['order']}: {r['file']} or its .part already exists")
        reader = getattr(resp, "read1", None) or resp.read      # bounded progress: whatever has arrived, at most n bytes
        with open(part, "xb") as f:
            while True:
                rem = left("body")
                try:
                    c.sock.settimeout(min(READ_S, rem))          # no single blocking read outlives the deadline
                except Exception:
                    pass
                chunk = reader(min(CHUNK, limit - n + 1))
                left("EOF" if not chunk else "body")             # checked after the read, including the final EOF
                if not chunk:
                    break
                n += len(chunk)
                if n > limit:
                    result, detail = "oversize", f">{limit} B"
                    raise Stop(f"repair {r['order']}: body exceeded the {limit} B limit; nothing widened")
                h.update(chunk); f.write(chunk)
            f.flush(); os.fsync(f.fileno())
        if clen is not None and n != int(clen):
            result, detail = "short", f"{n} of {clen} B"
            raise Stop(f"repair {r['order']}: received {n} B of the announced {clen} B")
        try:
            summary = check_repair_body(open(part, "rb").read(), r)
        except Stop as e:
            result, detail = "wrong_content", str(e)[:200]
            raise Stop(f"repair {r['order']}: content check failed: {e}")
        except Exception as e:                                    # malformed input never reaches 'verified'
            result, detail = "wrong_content", f"{type(e).__name__}"
            raise Stop(f"repair {r['order']}: content check failed ({type(e).__name__})")
        left("adoption")                                         # last check before the body is adopted
        os.replace(part, dest); result = "verified"
        return n
    except (socket.timeout, TimeoutError):
        if result is None:
            result, detail = "timeout", f"after {n} B"
        raise Stop(f"repair {r['order']}: timed out after {n} B; not retried")
    except (OSError, http.client.HTTPException) as e:
        if result is None:
            result, detail = "network_error", type(e).__name__
        raise Stop(f"repair {r['order']}: network error ({type(e).__name__}) after {n} B; not retried")
    finally:
        if c is not None:
            try:
                c.close()
            except Exception:
                pass
        if result is not None and result != "verified" and os.path.exists(part):
            os.replace(part, f"{dest}.rejected-{int(time.time())}")
        if result is not None:
            rec = {"event": "outcome", "order": r["order"], "result": result, "received": n, "detail": detail,
                   "headers": hdrs, "seconds": round(clock() - t_start, 3)}
            if result == "verified":
                rec.update(sha256=h.hexdigest(), bytes=n, content=summary)
            state.write(rec)


def reconcile(rows, rdir, state):
    last, verified, used = state.status()
    for o, rec in sorted(last.items()):
        if rec["event"] == "intent":
            raise Stop(f"HOLD: repair {o} has an uncertain outcome from an earlier run; inspect, then --resolve {o}")
        if rec["event"] == "outcome" and rec["result"] != "verified":
            raise Stop(f"HOLD: repair {o} stopped earlier ({rec['result']}); Chad decides, then --resolve {o}")
    names = {r["file"] for r in rows}
    for r in rows:
        p = os.path.join(rdir, r["file"])
        if r["order"] in verified:
            v = verified[r["order"]]
            if not os.path.exists(p) or os.path.getsize(p) != v["bytes"] or sha256_file(p) != v["sha256"]:
                raise Stop(f"HOLD: repair {r['order']} was verified but {r['file']} is missing or changed; not re-fetched")
        elif os.path.exists(p):
            raise Stop(f"HOLD: {r['file']} is present without a verified record")
        if os.path.exists(p + ".part"):
            raise Stop(f"HOLD: a leftover {r['file']}.part exists")
    for x in os.listdir(rdir):
        if x.startswith("c6b-") and x.endswith(".mseed") and x not in names:
            raise Stop(f"HOLD: unexpected file {x} in the repair folder")
    return set(verified), used


def write_sums(rows, rdir, state):
    _, verified, _ = state.status()
    lines = [f"{verified[r['order']]['sha256']}  {r['file']}" for r in rows if r["order"] in verified]
    tmp = os.path.join(rdir, "SHA256SUMS.part")
    with open(tmp, "w") as f:
        f.write("\n".join(lines) + ("\n" if lines else "")); f.flush(); os.fsync(f.fileno())
    os.replace(tmp, os.path.join(rdir, "SHA256SUMS"))
    return len(lines)


def run(doc, rows, orig, conn_factory=https_conn, clock=time.monotonic):
    check_originals(doc, orig)                       # before anything else, and before any request
    rdir = os.path.join(orig, REPAIR_SUBDIR); os.makedirs(rdir, exist_ok=True)
    state = State(rdir)
    done, used = reconcile(rows, rdir, state)
    todo = [r for r in rows if r["order"] not in done]
    if not todo:
        print("nothing to fetch: all ten repair requests are verified"); write_sums(rows, rdir, state); return
    agg = doc["aggregate_ceiling_bytes"]
    print(f"originals re-hashed: 16 files and the journal unchanged. {len(todo)} repair request(s), one at a time, "
          f"anonymous, saved to {rdir}; aggregate ceiling {agg:,} B ({used:,} B already counted)")
    deadline = clock() + RUN_S
    for r in todo:
        if agg - used <= 0:
            raise Stop("aggregate byte ceiling reached")
        print(f"  {r['order']:2d} {r['file']} (target {r['target_sample']}) ...", end=" ", flush=True)
        n = fetch_one(r, rdir, state, conn_factory, agg - used, deadline, clock)
        used += n; print(f"verified, {n:,} B")
    check_originals(doc, orig)                       # still untouched afterwards
    print(f"done: {write_sums(rows, rdir, state)} repair files verified; {used:,} B received; originals unchanged")


def resolve(rows, orig, order):
    rdir = os.path.join(orig, REPAIR_SUBDIR); state = State(rdir)
    last, _, _ = state.status(); rec = last.get(order)
    if rec is None or rec["event"] == "resolved" or (rec["event"] == "outcome" and rec["result"] == "verified"):
        raise Stop(f"repair {order} has no stop or uncertain outcome to resolve")
    r = rows[order - 1]; part = os.path.join(rdir, r["file"] + ".part"); moved = os.path.exists(part)
    if moved:
        os.replace(part, os.path.join(rdir, r["file"]) + f".rejected-{int(time.time())}")
    state.write({"event": "resolved", "order": order, "partial_set_aside": moved})
    print(f"repair {order} resolved; partial set aside: {moved}")


# ---------- assembly ----------
def assemble(doc, rows, orig, write=True):
    """Half-open windows of exactly 432,000 unique samples from originals + repairs. Returns the report dict."""
    check_originals(doc, orig)
    rdir = os.path.join(orig, REPAIR_SUBDIR); state = State(rdir)
    _, verified, _ = state.status()
    ofiles = {f["order"]: f for f in doc["originals"]["files"]}
    report = {"rule": "half-open [W0, W0 + 432000 s); actual corrected sample times; no interpolation, shifting or "
                      "resampling; overlaps compared exactly", "windows": {}}
    for wname, (w0s, orders) in WINDOWS.items():
        w0 = datetime.fromisoformat(w0s)
        samples, phase, dropped, identical = {}, None, {}, 0
        def take(path, sha, label, only=None):
            nonlocal phase, identical
            recs = parse_records(open(path, "rb").read())
            got = {}
            for rec in recs:
                off = rec["start"] - w0
                us = off.days * 86400 * 10**6 + off.seconds * 10**6 + off.microseconds
                ph = us % 10**6
                if phase is None:
                    phase = ph
                elif abs(ph - phase) > 1:
                    raise Stop(f"{wname}: {label} record {rec['index']} has phase {ph} us, others {phase} us")
                for k, v in enumerate(rec["samples"]):
                    n = (us - phase) // 10**6 + k
                    if not (0 <= n < N_WIN):
                        dropped[label] = dropped.get(label, 0) + 1; continue
                    if n in got and got[n][0] != v:
                        raise Stop(f"{wname}: conflicting values inside {label} at sample {n}")
                    got[n] = (v, rec["index"], k)
            return got
        for o in orders:
            f = ofiles[o]
            got = take(os.path.join(orig, f["file"]), f["sha256"], f["file"])
            for n, (v, ri, k) in got.items():
                if n in samples:
                    if samples[n]["value"] != v:
                        raise Stop(f"{wname}: conflicting overlap at sample {n} ({samples[n]['source']} vs {f['file']})")
                    identical += 1
                else:
                    samples[n] = {"value": v, "source": f["file"]}
        missing = sorted(set(range(N_WIN)) - set(samples))
        reps = [r for r in rows if r["group"] == wname] if missing else []
        targets = {}
        for r in reps:
            t = datetime.fromisoformat(r["target_sample"])
            d = t - w0; us = d.days * 86400 * 10**6 + d.seconds * 10**6 + d.microseconds
            if (us - phase) % 10**6:
                raise Stop(f"HOLD: {wname} misses {len(missing)} sample(s) but target {r['target_sample']} is not on "
                           f"the data's sample phase ({phase} us)")
            targets[(us - phase) // 10**6] = r
        if not set(missing) <= set(targets):
            raise Stop(f"HOLD: {wname} is missing {len(missing)} sample(s), including ones no repair covers: "
                       f"{[m for m in missing if m not in targets][:10]}")
        inserted = []
        for n, r in sorted(targets.items()):
            if r["order"] not in verified:
                if n in missing:
                    raise Stop(f"HOLD: {wname} sample {n} ({r['target_sample']}) is missing and repair {r['order']} "
                               "is not verified")
                continue
            p = os.path.join(rdir, r["file"]); v = verified[r["order"]]
            if sha256_file(p) != v["sha256"]:
                raise Stop(f"HOLD: repair file {r['file']} changed since it was verified")
            got = take(p, v["sha256"], r["file"])
            if n not in got:
                raise Stop(f"HOLD: repair {r['order']} does not hold its target {r['target_sample']}")
            for m, (val, ri, k) in got.items():
                if m in samples:
                    if samples[m]["value"] != val:
                        raise Stop(f"{wname}: conflicting overlap at sample {m} (repair {r['file']} vs {samples[m]['source']})")
                    identical += 1
                elif m == n:
                    samples[m] = {"value": val, "source": r["file"]}
                    inserted.append({"sample": m, "time": (w0 + timedelta(seconds=m, microseconds=phase)).isoformat(timespec="microseconds"),
                                     "value": val, "file": r["file"], "file_sha256": v["sha256"], "record": ri, "index_in_record": k})
                else:
                    raise Stop(f"HOLD: repair {r['file']} holds in-window sample {m} that the originals lack and is not its target")
        still = sorted(set(range(N_WIN)) - set(samples))
        if still:
            raise Stop(f"HOLD: {wname} still misses {len(still)} sample(s): {still[:10]}")
        first = (w0 + timedelta(microseconds=phase)).isoformat(timespec="microseconds")
        last = (w0 + timedelta(seconds=N_WIN - 1, microseconds=phase)).isoformat(timespec="microseconds")
        arr = [samples[i]["value"] for i in range(N_WIN)]
        blob = struct.pack(f"<{N_WIN}i", *arr)
        info = {"samples": N_WIN, "phase_us": phase, "first_sample": first, "last_sample": last,
                "missing_before_repair": len(missing), "inserted": inserted, "identical_overlaps": identical,
                "dropped_outside_window": dropped, "derived_int32le_sha256": hashlib.sha256(blob).hexdigest(),
                "provenance": "originals transferred twice (byte-identical repeat) for the event window; the ten repair "
                              "samples were each fetched once (no independent repeat)"}
        report["windows"][wname] = info
        if write:
            out = os.path.join(rdir, f"assembled-{wname}-int32le.bin")
            if os.path.exists(out):
                if sha256_file(out) != info["derived_int32le_sha256"]:
                    raise Stop(f"HOLD: existing {out} differs from this assembly; not overwritten")
            else:
                with open(out + ".part", "xb") as f:
                    f.write(blob); f.flush(); os.fsync(f.fileno())
                os.replace(out + ".part", out)
    if write:
        rp = os.path.join(rdir, "assembly-report.json")
        with open(rp + ".part", "w") as f:
            json.dump(report, f, indent=1); f.flush(); os.fsync(f.fileno())
        os.replace(rp + ".part", rp)
    return report


def decode_check(doc, orig):
    check_originals(doc, orig)
    rdir = os.path.join(orig, REPAIR_SUBDIR); _, verified, _ = State(rdir).status() if os.path.isdir(rdir) else ({}, {}, 0)
    files = [f["file"] for f in doc["originals"]["files"] if f["file"].endswith(".mseed")]
    paths = [os.path.join(orig, x) for x in files] + [os.path.join(rdir, r["file"]) for r in load_list(DEFAULT_LIST)[1]
                                                        if r["order"] in verified]
    tot_r = tot_s = 0
    for p in paths:
        recs = parse_records(open(p, "rb").read()); tot_r += len(recs); tot_s += sum(len(x["samples"]) for x in recs)
    print(f"decoded {len(paths)} files, {tot_r} records, {tot_s} samples; every record's integration constants check out")


# ---------- offline regression tests ----------
def _steim_frames(samples, kind=1):
    """Minimal Steim-1 (kind 1) or Steim-2 (kind 2) encoder for the tests (one record's frames, big-endian)."""
    diffs = [0] + [samples[i] - samples[i - 1] for i in range(1, len(samples))]
    fits = lambda vals, bits: all(-(1 << (bits - 1)) <= v < (1 << (bits - 1)) for v in vals)
    pack = lambda vals, bits: sum((v & ((1 << bits) - 1)) << (bits * (len(vals) - 1 - k)) for k, v in enumerate(vals))
    words = []; i = 0
    while i < len(diffs):
        rest = diffs[i:]
        if kind == 1:
            if len(rest) >= 4 and fits(rest[:4], 8):
                words.append((1, pack(rest[:4], 8), "1x8")); i += 4
            elif len(rest) >= 2 and fits(rest[:2], 16):
                words.append((2, pack(rest[:2], 16), "1x16")); i += 2
            else:
                words.append((3, rest[0] & 0xFFFFFFFF, "1x32")); i += 1
            continue
        for cnt, bits, c, dnib in ((7, 4, 3, 2), (6, 5, 3, 1), (5, 6, 3, 0), (4, 8, 1, None), (3, 10, 2, 3), (2, 15, 2, 2), (1, 30, 2, 1)):
            if len(rest) >= cnt and fits(rest[:cnt], bits):
                v = pack(rest[:cnt], bits) | ((dnib << 30) if dnib is not None else 0)
                words.append((c, v, f"{cnt}x{bits}")); i += cnt; break
        else:
            raise ValueError("difference too large for Steim-2")
    frames, first, used = [], True, sorted({k for _, _, k in words})
    while words or first:
        slots = 13 if first else 15
        take, words = words[:slots], words[slots:]
        w = [samples[0] & 0xFFFFFFFF, samples[-1] & 0xFFFFFFFF] if first else []
        w += [v for _, v, _ in take]
        codes = ([0, 0] if first else []) + [c for c, _, _ in take]
        ctrl = 0
        for j, c in enumerate(codes):
            ctrl |= c << (30 - 2 * (j + 1))
        w = [ctrl] + w + [0] * (15 - len(w))
        frames.append(struct.pack(">16I", *w)); first = False
    return b"".join(frames), used


def make_record(start, samples, seq=1, ident=IDENT, rate=(1, 1), enc=10, tcorr=0, act=0, usec=0, reclen_exp=12,
                hbo=">", wo=None, pbo=None):
    """Test record. hbo: fixed-header byte order; wo: blockette-1000 word order (default: agrees with hbo);
    pbo: payload byte order for Int32 (default: hbo)."""
    net, sta, loc, cha = ident
    wo = (1 if hbo == ">" else 0) if wo is None else wo
    pbo = hbo if pbo is None else pbo
    h = bytearray(48)
    h[0:6] = b"%06d" % seq; h[6:7] = b"M"; h[7:8] = b" "
    h[8:13] = sta.ljust(5).encode(); h[13:15] = loc.ljust(2).encode(); h[15:18] = cha.ljust(3).encode(); h[18:20] = net.ljust(2).encode()
    raw = start - timedelta(microseconds=usec) - (timedelta(microseconds=tcorr * 100) if not (act & 2) else timedelta(0))
    frac = raw.microsecond // 100
    h[20:30] = struct.pack(hbo + "HHBBBBH", raw.year, raw.timetuple().tm_yday, raw.hour, raw.minute, raw.second, 0, frac)
    h[30:36] = struct.pack(hbo + "Hhh", len(samples), rate[0], rate[1]); h[36] = act
    h[39] = 2 if usec else 1; h[40:44] = struct.pack(hbo + "i", tcorr)
    h[44:46] = struct.pack(hbo + "H", 64); h[46:48] = struct.pack(hbo + "H", 48)
    b1000 = struct.pack(hbo + "HH", 1000, 56 if usec else 0) + bytes([enc, wo, reclen_exp, 0])
    b1001 = struct.pack(hbo + "HH", 1001, 0) + struct.pack("bbbb", 0, usec, 0, 0) if usec else b""
    if enc in (10, 11):
        data = _steim_frames(samples, 1 if enc == 10 else 2)[0]
    else:
        data = struct.pack(pbo + f"{len(samples)}i", *samples)
    rec = bytes(h) + b1000 + b1001
    rec += bytes(64 - len(rec)) + data
    size = 1 << reclen_exp
    if len(rec) > size:
        raise ValueError("record too small for the test data")
    return rec + bytes(size - len(rec))


def _series(n0, count, seed):
    import random
    rnd = random.Random(seed)
    return [int(1000 * ((i + n0) % 97) - 50000 + rnd.randint(-300, 300)) for i in range(count)]


def self_test():
    import io, tempfile, contextlib, random
    fails = 0

    def check(name, cond):
        nonlocal fails
        print(f"{'pass' if cond else 'FAIL'} {name}"); fails += 0 if cond else 1

    def quiet(f, *a, **k):
        with contextlib.redirect_stdout(io.StringIO()):
            return f(*a, **k)

    real_doc, real_rows = load_list(DEFAULT_LIST)

    def build(phase_us=69500, trim_end=True, tcorr=0, usec=0, drop_gap=None, phase_mismatch=False, seed=1):
        """Synthetic originals for both windows (truth series per window), mimicking the service's trimming."""
        d = tempfile.mkdtemp(); truth = {}
        files = []
        for wname, (w0s, orders) in WINDOWS.items():
            w0 = datetime.fromisoformat(w0s); tr = _series(0, N_WIN + 2, seed + len(wname)); truth[wname] = tr[:N_WIN]
            for j, o in enumerate(orders):
                cs = w0 + timedelta(days=j); ce = cs + timedelta(days=1) - timedelta(seconds=1)   # inclusive request end
                first = cs + timedelta(microseconds=phase_us)
                idx = [k for k in range(86401) if first + timedelta(seconds=k) <= ce] if trim_end else list(range(86400))
                body = b""; seq = 1
                for b0 in range(0, len(idx), 1500):
                    part = idx[b0:b0 + 1500]
                    if drop_gap is not None and drop_gap == (wname, j, b0):
                        continue
                    st = first + timedelta(seconds=part[0])
                    if phase_mismatch and wname == "event" and j == 2 and b0 == 0:
                        st += timedelta(microseconds=500)
                    vals = [tr[j * 86400 + k] for k in part]
                    body += make_record(st, vals, seq=seq, tcorr=tcorr, usec=usec); seq += 1
                name = real_doc["originals"]["files"][o - 1]["file"]
                open(os.path.join(d, name), "wb").write(body)
                files.append({"order": o, "file": name, "bytes": len(body), "sha256": hashlib.sha256(body).hexdigest()})
        xml = b"<FDSNStationXML/>"
        for o in (6,):
            name = real_doc["originals"]["files"][5]["file"]; open(os.path.join(d, name), "wb").write(xml)
            files.append({"order": 6, "file": name, "bytes": len(xml), "sha256": hashlib.sha256(xml).hexdigest()})
        for o in range(12, 17):
            src = next(f for f in files if f["order"] == o - 11); name = real_doc["originals"]["files"][o - 1]["file"]
            open(os.path.join(d, name), "wb").write(open(os.path.join(d, src["file"]), "rb").read())
            files.append(dict(src, order=o, file=name))
        open(os.path.join(d, "fetch-state.jsonl"), "w").write('{"event": "synthetic"}\n')
        doc = json.loads(json.dumps(real_doc))
        doc["originals"]["files"] = sorted(files, key=lambda f: f["order"])
        doc["originals"]["journal_sha256"] = sha256_file(os.path.join(d, "fetch-state.jsonl"))
        return d, doc, truth

    def repair_bodies(truth, phase_us=69500, whole_record=False, conflict=None, no_target=None, wrong_phase=None):
        out = {}
        for r in real_rows:
            w0s, _ = WINDOWS[r["group"]]; w0 = datetime.fromisoformat(w0s)
            t = datetime.fromisoformat(r["target_sample"]) - timedelta(microseconds=69500) + timedelta(microseconds=phase_us)
            n = round((t - w0 - timedelta(microseconds=phase_us)).total_seconds())
            tr = truth[r["group"]]
            if whole_record:          # a record that also re-sends 20 earlier samples (overlap with the originals)
                st, vals = t - timedelta(seconds=20), tr[n - 20:n + 1]
            else:
                st, vals = t, [tr[n]]
            if conflict == r["order"]:
                vals = list(vals); vals[0] += 1
            if no_target == r["order"]:
                st, vals = t - timedelta(seconds=5), tr[n - 5:n]
            if wrong_phase == r["order"]:
                st = st - timedelta(microseconds=phase_us)
            out[r["order"]] = make_record(st, vals, seq=1, reclen_exp=9 if len(vals) < 40 else 12)
        return out

    class Resp:
        def __init__(s, status, body=b"", headers=None, fail_after=None):
            s.status, s._b, s._h, s._fail, s._n = status, io.BytesIO(body), headers or {}, fail_after, 0
        def read(s, k=-1):
            if s._fail is not None and s._n >= s._fail:
                raise ConnectionResetError("fixture")
            d = s._b.read(k); s._n += len(d); return d
        def getheader(s, k, d=None):
            return s._h.get(k, d)

    sent = []

    def net(bodies, log, override=None):
        override = override or {}
        class C:
            sock = None
            def __init__(s, timeout=None):
                s.timeout = timeout
            def request(s, m, p, headers=None):
                sent.append(dict(headers or {}))
                s.o = next(r["order"] for r in real_rows if urllib.parse.urlsplit(r["url"]).query == p.split("?", 1)[1])
                log.append(s.o)
            def getresponse(s):
                if s.o in override:
                    return override[s.o]()
                b = bodies[s.o]; return Resp(200, b, {"Content-Length": str(len(b)), "X-Client-IP": "203.0.113.42"})
            def close(s):
                pass
        return C

    def go(doc, d, C, clock=time.monotonic):
        try:
            quiet(run, doc, real_rows, d, conn_factory=C, clock=clock); return None
        except Stop as e:
            return str(e)

    def asm(doc, d, write=False):
        try:
            return quiet(assemble, doc, real_rows, d, write=write), None
        except Stop as e:
            return None, str(e)

    # R1 reproduce the fractional-second boundary loss
    d, doc, truth = build()
    rep, err = asm(doc, d)
    check("R1 +0.0695 s phase with chunks ending at an inclusive 11:59:59 loses exactly one sample per chunk; "
          "assembly holds without the repair", err is not None and "HOLD" in err and "is missing" in err)
    cnt = sum(len(r["samples"]) for r in parse_records(open(os.path.join(d, doc["originals"]["files"][0]["file"]), "rb").read()))
    check("R1b each synthetic chunk holds 86,399 samples, as the real files do", cnt == 86399)

    # R2 the full repair batch, then assembly to exactly 432,000 per window, equal to the truth
    log = []; bodies = repair_bodies(truth)
    r = go(doc, d, net(bodies, log))
    check("R2a ten repair requests in order, all verified, originals unchanged", r is None and log == list(range(1, 11)))
    rep, err = asm(doc, d, write=True)
    ok = rep is not None and all(rep["windows"][w]["samples"] == N_WIN and rep["windows"][w]["missing_before_repair"] == 5
                                 and len(rep["windows"][w]["inserted"]) == 5 and rep["windows"][w]["phase_us"] == 69500 for w in WINDOWS)
    check("R2b assembly: 432,000 unique samples per window, 5 inserted each, phase 69,500 us", ok)
    same = all(struct.unpack(f"<{N_WIN}i", open(os.path.join(d, REPAIR_SUBDIR, f"assembled-{w}-int32le.bin"), "rb").read())
               == tuple(truth[w]) for w in WINDOWS)
    check("R2c assembled samples equal the synthetic truth exactly (no interpolation or shifting)", same)
    ev = rep["windows"]["event"] if rep else {}
    check("R2d bounds: event 2011-03-11T12:00:00.069500 .. 2011-03-16T11:59:59.069500; inserted times are the five targets",
          ev.get("first_sample") == "2011-03-11T12:00:00.069500" and ev.get("last_sample") == "2011-03-16T11:59:59.069500"
          and [x["time"] for x in ev.get("inserted", [])] == [f"2011-03-{dd}T11:59:59.069500" for dd in (12, 13, 14, 15, 16)])
    check("R2e inserted samples carry source file, sha256, record and index",
          all(set(x) >= {"file", "file_sha256", "record", "index_in_record", "value"} for x in ev.get("inserted", [])))
    log2 = []; r2 = go(doc, d, net(bodies, log2))
    check("R2f rerun after completion: no request", r2 is None and log2 == [])
    journal = open(os.path.join(d, REPAIR_SUBDIR, "repair-state.jsonl")).read()
    check("R2g repair receipts drop non-allowlisted headers", "203.0.113.42" not in journal)
    check("R2h originals and their journal still byte-identical after run and assembly",
          quiet(check_originals, doc, d) is None)

    # R3 whole-record padding that overlaps the originals: identical overlap counted, same truth
    d, doc, truth = build(); r = go(doc, d, net(repair_bodies(truth, whole_record=True), []))
    rep, err = asm(doc, d)
    check("R3 repair records re-sending 20 earlier samples: identical overlaps counted (100 per window), result 432,000",
          rep is not None and rep["windows"]["event"]["identical_overlaps"] == 100 and rep["windows"]["background"]["samples"] == N_WIN)

    # R4 conflicting overlap
    d, doc, truth = build(); go(doc, d, net(repair_bodies(truth, whole_record=True, conflict=3), []))
    rep, err = asm(doc, d)
    check("R4 a repair whose overlapping sample differs from the original: conflict, nothing assembled", err and "conflicting" in err)

    # R5 missing target, wrong phase target: the downloader rejects them
    for name, kw, want in (("missing target", {"no_target": 2}, "no sample at the target"),
                           ("target on the wrong phase", {"wrong_phase": 4}, "no sample at the target")):
        d, doc, truth = build(); log = []
        o = list(kw.values())[0]
        r = go(doc, d, net(repair_bodies(truth, **kw), log))
        check(f"R5 {name}: repair {o} stops as wrong_content", r and want in r and log == list(range(1, o + 1)))

    # R6 other phases
    d, doc, truth = build(phase_us=0)
    rep, err = asm(doc, d)
    check("R6a zero phase: chunks keep 86,400 samples, windows complete without any repair", rep is not None and
          rep["windows"]["event"]["missing_before_repair"] == 0 and rep["windows"]["event"]["inserted"] == [])
    d, doc, truth = build(phase_us=500000)
    rep, err = asm(doc, d)
    check("R6b +0.5 s phase loses the boundary samples too (hold)", err and "HOLD" in err)

    # R7 corrected record times
    d, doc, truth = build(tcorr=695)
    raw0 = open(os.path.join(d, doc["originals"]["files"][0]["file"]), "rb").read()[20:30]
    go(doc, d, net(repair_bodies(truth), [])); rep, err = asm(doc, d)
    check("R7a a record time correction not yet applied (raw BTIME on the whole second) is applied: windows complete at "
          "phase 69,500 us", struct.unpack(">H", raw0[8:10])[0] == 0 and rep is not None
          and rep["windows"]["event"]["phase_us"] == 69500 and rep["windows"]["event"]["samples"] == N_WIN)
    d, doc, truth = build(usec=-100)
    go(doc, d, net(repair_bodies(truth), [])); rep, err = asm(doc, d)
    check("R7b blockette-1001 microsecond offsets are applied (raw BTIME 100 us late; corrected phase 69,500 us)",
          rep is not None and rep["windows"]["background"]["phase_us"] == 69500)

    # R8 an extra gap in an original, phase mismatch, rate mismatch
    d, doc, truth = build(drop_gap=("event", 1, 1500))
    go(doc, d, net(repair_bodies(truth), [])); rep, err = asm(doc, d)
    check("R8a an in-window gap the repairs do not cover: HOLD", err and "no repair covers" in err)
    d, doc, truth = build(phase_mismatch=True); rep, err = asm(doc, d)
    check("R8b a record on a different sub-second phase: stop", err and "phase" in err)
    bad = make_record(datetime(2011, 3, 12, 11, 59, 59, 69500), [5], rate=(20, 1), reclen_exp=9)
    try:
        parse_records(bad); okr = False
    except Stop as e:
        okr = "1 sample/s" in str(e)
    check("R8c a record at another sample rate is refused", okr)

    # R9 decoders: deterministic varying sequences that exercise every packing; integrity failure
    seq1 = [0]
    for i in range(1, 600):
        step = (37, -90, 1200, -25000, 3_000_000, -2_500_000)[(i // 4) % 6] + (i % 3)
        seq1.append(seq1[-1] + step)
    rec1 = make_record(datetime(2011, 3, 12), seq1)
    used1 = _steim_frames(seq1, 1)[1]
    check(f"R9a Steim-1 round trip of 600 varying values; packings used {used1}",
          parse_records(rec1)[0]["samples"] == seq1 and used1 == ["1x16", "1x32", "1x8"] and len(set(seq1)) == 600)
    broken = bytearray(rec1); broken[64 + 8:64 + 12] = struct.pack(">i", seq1[-1] + 1)
    try:
        parse_records(bytes(broken)); oki = False
    except Stop as e:
        oki = "integrity" in str(e)
    check("R9b a wrong reverse integration constant is caught", oki)
    seq2 = [5]
    for i in range(1, 700):
        step = (3, -6, 12, -25, 90, -400, 9000, -300000)[(i // 7) % 8]
        seq2.append(seq2[-1] + step)
    rec2 = make_record(datetime(2011, 3, 12), seq2, enc=11)
    used2 = _steim_frames(seq2, 2)[1]
    check(f"R9c Steim-2 round trip of 700 varying values; packings used {used2}",
          parse_records(rec2)[0]["samples"] == seq2 and set(used2) == {"7x4", "6x5", "5x6", "4x8", "3x10", "2x15", "1x30"})
    t9 = datetime(2011, 3, 12, 11, 59, 59, 69500)
    be = make_record(t9, [123456789], enc=3, reclen_exp=9)
    le = make_record(t9, [123456789], enc=3, reclen_exp=9, hbo="<")
    check("R9d known value 123456789: big-endian Int32 and matching little-endian Int32 both decode exactly",
          parse_records(be)[0]["samples"] == [123456789] and parse_records(le)[0]["samples"] == [123456789]
          and parse_records(le)[0]["start"] == t9)
    contra = make_record(t9, [123456789], enc=3, reclen_exp=9, hbo=">", wo=0, pbo="<")   # GPT's R1 fixture
    for name, body, want in (("contradiction: big-endian header, blockette 1000 says little-endian", contra, "contradict"),
                             ("invalid word order 2", make_record(t9, [7], enc=3, reclen_exp=9, wo=2), "neither 0 nor 1")):
        try:
            parse_records(body); okc = False
        except Stop as e:
            okc = want in str(e)
        check(f"R9e {name}: refused", okc)
    try:
        check_repair_body(contra, real_rows[0]); okt = False
    except Stop:
        okt = True
    check("R9f the contradictory record is not accepted as holding the repair target", okt)
    bad_doff = bytearray(be); bad_doff[44:46] = struct.pack(">H", 600)
    bad_boff = bytearray(be); bad_boff[46:48] = struct.pack(">H", 700)
    bad_n = bytearray(be); bad_n[30:32] = struct.pack(">H", 200)
    for name, body in (("data offset outside the record", bad_doff), ("blockette offset outside the record", bad_boff),
                       ("more samples than the data section holds", bad_n), ("record length past the body", be[:300])):
        try:
            parse_records(bytes(body)); okb = False
        except Stop:
            okb = True
        check(f"R9g malformed record ({name}): refused", okb)

    # D: downloader failures and restarts
    d, doc, truth = build(); good = repair_bodies(truth)
    cases = [("401", Resp(401, b"sign in"), "auth_required"), ("403", Resp(403), "auth_required"),
             ("429", Resp(429, b"IP: 203.0.113.42", {"Retry-After": "60"}), "quota_or_rate"),
             ("404", Resp(404), "no_data"), ("500", Resp(500), "http_error"), ("redirect", Resp(307), "redirect_refused"),
             ("oversize streamed", Resp(200, good[1] + bytes(8192)), "oversize"),
             ("oversize announced", Resp(200, good[1], {"Content-Length": "9000"}), "oversize_announced"),
             ("HTML", Resp(200, b"<html>" + bytes(600)), "wrong_content"),
             ("interrupted", Resp(200, good[1], {"Content-Length": str(len(good[1]))}, fail_after=1), "network_error")]
    for name, resp, want in cases:
        d, doc, truth = build(); log = []
        r = go(doc, d, net(repair_bodies(truth), log, {1: (lambda resp=resp: resp)}))
        last = State(os.path.join(d, REPAIR_SUBDIR)).status()[0]
        stored = "sign in" in open(os.path.join(d, REPAIR_SUBDIR, "repair-state.jsonl")).read()
        ok = r is not None and log == [1] and last[1]["result"] == want and not stored and not any(
            x.endswith((".mseed", ".part")) for x in os.listdir(os.path.join(d, REPAIR_SUBDIR)))
        log = []; r2 = go(doc, d, net(repair_bodies(truth), log))
        check(f"D1 {name}: stops at repair 1 as {want}; nothing kept; rerun held before any request",
              ok and r2 and "HOLD" in r2 and log == [])
    d, doc, truth = build(); log = []
    try:
        quiet(run, dict(doc, aggregate_ceiling_bytes=1000), real_rows, d, conn_factory=net(repair_bodies(truth), log)); ra = None
    except Stop as e:
        ra = str(e)
    check("D2 aggregate ceiling across the repair journal stops the batch at repair 2 (512 B left 488 B)",
          ra and "488 B limit" in ra and log == [1, 2])
    t = [0.0]
    def clk():
        t[0] += 40.0; return t[0]
    d, doc, truth = build(); r = go(doc, d, net(repair_bodies(truth), []), clock=clk)
    check("D3 per-request/run deadline stops and is recorded", r and "deadline" in r)
    for kind in ("original altered", "original missing", "original journal altered"):
        d, doc, truth = build(); log = []
        p = os.path.join(d, doc["originals"]["files"][2]["file"])
        if kind == "original altered":
            open(p, "r+b").write(b"X")
        elif kind == "original missing":
            os.remove(p)
        else:
            open(os.path.join(d, "fetch-state.jsonl"), "a").write("x\n")
        r = go(doc, d, net(repair_bodies(truth), log))
        check(f"D4 {kind}: HOLD before any request", r and "HOLD" in r and log == [])
    for kind in ("repair altered", "repair missing", "repair unrecorded", "leftover part", "uncertain intent"):
        d, doc, truth = build(); log = []
        go(doc, d, net(repair_bodies(truth), log, {4: (lambda: Resp(401))}))
        quiet(resolve, real_rows, d, 4)
        rd = os.path.join(d, REPAIR_SUBDIR); p = os.path.join(rd, real_rows[0]["file"])
        if kind == "repair altered":
            open(p, "r+b").write(b"X")
        elif kind == "repair missing":
            os.remove(p)
        elif kind == "repair unrecorded":
            open(os.path.join(rd, real_rows[6]["file"]), "wb").write(b"x")
        elif kind == "leftover part":
            open(os.path.join(rd, real_rows[4]["file"] + ".part"), "wb").write(b"x")
        else:
            State(rd).write({"event": "intent", "order": 4, "file": "x", "url": "x", "ceiling": 1})
        log = []; r = go(doc, d, net(repair_bodies(truth), log))
        check(f"D5 restart with {kind}: HOLD before any request", r and "HOLD" in r and log == [])
    d, doc, truth = build(); log = []
    go(doc, d, net(repair_bodies(truth), log, {4: (lambda: Resp(401))})); quiet(resolve, real_rows, d, 4)
    log = []; r = go(doc, d, net(repair_bodies(truth), log))
    check("D6 after --resolve an explicit run resumes at repair 4 without re-requesting verified ones",
          r is None and log == list(range(4, 11)))
    rep, err = asm(doc, d, write=True); rep2, err2 = asm(doc, d, write=True)
    check("D7 assembly is repeatable; existing derived files are verified, never overwritten", rep and rep2 and
          rep["windows"]["event"]["derived_int32le_sha256"] == rep2["windows"]["event"]["derived_int32le_sha256"])
    check(f"D8 every fixture request ({len(sent)}) sent only Accept-Encoding: identity and the User-Agent",
          sent and all(h == {"Accept-Encoding": "identity", "User-Agent": USER_AGENT} for h in sent))
    # D10-D15 deadlines after every blocking step (R2), with a controllable clock
    T = [1000.0]
    class Timed(Resp):
        def __init__(s, body, script=None, header_delay=0.0, drip=None):
            super().__init__(200, body, {"Content-Length": str(len(body))})
            s._script, s._drip = list(script or []), drip
            T[0] += header_delay                                  # time spent waiting for the headers
        def read(s, k=-1):
            if s._drip:
                T[0] += s._drip; return s._b.read(1)
            d = s._b.read(k)
            if s._script:
                T[0] += s._script.pop(0)                          # time spent inside this read (incl. the EOF read)
            return d
    def deadline_case(name, mk, run_dl=None, want="request"):
        d, doc, truth = build(); body = repair_bodies(truth)[1]
        rd = os.path.join(d, REPAIR_SUBDIR); os.makedirs(rd, exist_ok=True); st = State(rd)
        quiet(check_originals, doc, d)
        log = []; C = net({}, log, {1: (lambda: mk(body))})
        T[0] = 1000.0
        try:
            fetch_one(real_rows[0], rd, st, C, 81920, run_dl if run_dl else T[0] + RUN_S, clock=lambda: T[0]); r = None
        except Stop as e:
            r = str(e)
        last = st.status()[0].get(1, {})
        adopted = os.path.exists(os.path.join(rd, real_rows[0]["file"]))
        log2 = []; r2 = go(doc, d, net({}, log2))
        check(f"D10 {name}: stops as deadline ({want}), body not adopted or verified, restart held",
              r is not None and want + " deadline" in r and last.get("result") == "deadline" and not adopted
              and r2 and "HOLD" in r2 and log2 == [])
    deadline_case("late headers (200 s before the response arrives)", lambda b: Timed(b, header_delay=200))
    deadline_case("late body (a read takes 200 s)", lambda b: Timed(b, script=[0, 200]) if len(b) > 4096 else Timed(b, script=[200]))
    deadline_case("late EOF (valid body, the final EOF read takes 200 s)", lambda b: Timed(b, script=[0, 200]))
    deadline_case("run deadline reached at EOF", lambda b: Timed(b, script=[0, 60]), run_dl=1050.0, want="run")
    deadline_case("drip-fed body (1 byte every 10 s)", lambda b: Timed(b, drip=10.0))
    d, doc, truth = build(); log = []
    T[0] = 1000.0
    ok_body = repair_bodies(truth)[1]
    r = go(doc, d, net({o: v for o, v in repair_bodies(truth).items()}, log, {1: (lambda: Timed(ok_body, script=[5, 5]))}),
           clock=lambda: T[0])
    check("D11 a response well inside its deadlines is still verified (no false deadline)", r is None and log == list(range(1, 11)))
    d, doc, truth = build(); log = []
    bad = bytearray(repair_bodies(truth)[1]); bad[30:32] = struct.pack(">H", 900)   # more samples than the record holds
    r = go(doc, d, net(repair_bodies(truth), log, {1: (lambda: Resp(200, bytes(bad)))}))
    last = State(os.path.join(d, REPAIR_SUBDIR)).status()[0][1]
    check("D12 a malformed record in a response: wrong_content, journalled, never verified", r and last["result"] == "wrong_content")

    import shutil
    dd = tempfile.mkdtemp(); p2 = os.path.join(dd, "l.json"); shutil.copy(DEFAULT_LIST, p2); open(p2, "a").write(" ")
    try:
        load_list(p2); okl = False
    except Stop as e:
        okl = "not the reviewed one" in str(e)
    check("D9 an edited repair list is refused", okl)
    print("self-test:", "PASS" if not fails else f"{fails} FAILED")
    return fails


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    for m in ("--dry-run", "--run", "--verify", "--decode-check", "--assemble", "--self-test"):
        g.add_argument(m, action="store_true")
    g.add_argument("--resolve", type=int, metavar="ORDER")
    ap.add_argument("--list", default=DEFAULT_LIST); ap.add_argument("--originals", default=DEFAULT_ORIG)
    a = ap.parse_args()
    try:
        if a.self_test:
            sys.exit(1 if self_test() else 0)
        doc, rows = load_list(a.list)
        if a.dry_run:
            for r in rows:
                print(f"{r['order']:2d} {r['group']:10s} {r['request_start']} .. {r['request_end_inclusive']}  target "
                      f"{r['target_sample']}  ceiling {r['ceiling_bytes']:,} B\n     {r['url']}")
            print(f"10 requests; aggregate ceiling {doc['aggregate_ceiling_bytes']:,} B; originals pinned: 16 files + journal")
        elif a.verify:
            check_originals(doc, a.originals); rdir = os.path.join(a.originals, REPAIR_SUBDIR)
            if os.path.isdir(rdir):
                st = State(rdir); done, used = reconcile(rows, rdir, st)
                print(f"originals unchanged; {len(done)} repair file(s) verified; {used:,} B counted")
            else:
                print("originals unchanged; no repair folder yet")
        elif a.decode_check:
            decode_check(doc, a.originals)
        elif a.assemble:
            rep = assemble(doc, rows, a.originals)
            for w, i in rep["windows"].items():
                print(f"{w}: {i['samples']:,} samples, phase {i['phase_us']} us, {i['first_sample']} .. {i['last_sample']}, "
                      f"inserted {len(i['inserted'])}, identical overlaps {i['identical_overlaps']}, sha256 {i['derived_int32le_sha256']}")
        elif a.resolve is not None:
            resolve(rows, a.originals, a.resolve)
        else:
            run(doc, rows, a.originals)
    except Stop as e:
        print(f"\nSTOPPED: {e}", file=sys.stderr); sys.exit(2)
    except KeyboardInterrupt:
        print("\nSTOPPED by you; any request in progress is recorded as uncertain", file=sys.stderr); sys.exit(130)


if __name__ == "__main__":
    main()
