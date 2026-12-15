#!/usr/bin/env python3
"""SIGNALS C7 radar: fetch the 14 pinned Digital Earth Africa s1_rtc files (Sentinel-1A, 26 Nov 2025, datatake
07C36A, tiles S34E018 and S35E018) one at a time, anonymously, straight into the private Mac source folder.

DRAFT FOR REVIEW. Running it against the bucket needs GPT's review of this exact script and list, and Chad's
separate acquisition go.

Who runs it: Chad, in his own Mac Terminal (the Mac's python3; standard library only; Python 3.9+). One command
runs the whole bounded sequence; no browser prompts, no sign-in, nothing to watch.

Modes (exactly one):
  --dry-run        print the 14 pinned requests, sizes, deadlines and ceilings; no network
  --run            reconcile the folder with the journal, then fetch every file not yet verified, in order,
                   stopping at the first failure or hold
  --verify         re-check every retained file against the journal (size, MD5, sha256) and write the sums; no network
  --resolve ORDER  Chad's recorded decision on a stopped or uncertain request: set any partial file aside
                   (renamed .rejected-<time>) and clear that request's stop, so a later --run may request it again
                   from the beginning. Nothing is fetched by --resolve. An "object changed" stop is never cleared.
  --self-test      offline tests of the success and failure paths; no network

Safety rules built in:
  * Only the 14 requests in c7r-acquisition-list.json (its sha256 is pinned below) are ever made.
  * HTTPS GET to deafrica-sentinel-1.s3.af-south-1.amazonaws.com only. No redirects followed. No credentials,
    cookies, tokens or signatures are sent (anonymous public objects). No Range requests: a file is always fetched
    whole, from byte 0.
  * Sequential: one request at a time. No automatic retries; a stopped request needs Chad's --resolve first.
  * Deadlines: 30 s to connect, 60 s per read (a stall), the row's own deadline per request (120 s + bytes at
    250,000 B/s; 121-577 s), and 3,600 s for the whole run.
  * Byte limits: each body must be exactly the pinned size (Content-Length must be present and equal it, and the
    transfer is cut at one byte past it). Across every run, the journal counts every byte received, partial or
    complete; the transfer ceiling is 528,873,428 B (the 414,752,512 B plan plus one complete repeat of the largest
    file). An uncertain outcome is counted as its full size. A request that could pass the ceiling is not started.
  * Object identity: the response ETag must equal the pinned ETag and Last-Modified the pinned time; otherwise the
    object has changed since the assessment and the run HOLDS (not resolvable here; a new review is needed).
  * Integrity: MD5 of the body equals the pinned ETag (all 14 are single-part, plain MD5 ETags); the six metadata
    files must also equal the retained, reviewed bodies byte for byte (sha256). TIFFs must start with a TIFF header.
  * Disk: before any request, free space must exceed the remaining plan bytes plus 512 MiB.
  * Write-ahead journal (fetch-state.jsonl, fsync'ed): an "intent" before each request, an "outcome" after. An
    intent with no outcome (a crash or power loss) is an UNCERTAIN outcome: every later run stops until Chad
    resolves it. Ctrl-C during a transfer records an "interrupted" outcome and sets the partial file aside.
  * Atomic files: each body streams to <name>.part, is fsync'ed, checked, then renamed. Nothing is overwritten.
  * Before any request, every run reconciles the folder with the journal: each verified file must exist with its
    recorded size and digests; a file or .part with no verified record, an uncertain intent, an unresolved stop or
    an unexpected s1_rtc_ file is a HOLD. Nothing missing or altered is re-fetched automatically.
  * Error bodies are never stored or printed. Receipts keep only an allowlist of response headers.
"""
import argparse, email.utils, hashlib, http.client, json, os, shutil, socket, ssl, sys, time, urllib.parse
from datetime import datetime, timezone

LIST_SHA256 = "3276fc01fd6393a978ed80a064465b20ec2ef272a1b2d8a958a46d2460377c85"
DEFAULT_LIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "c7r-acquisition-list.json")
DEFAULT_OUT = os.path.expanduser("~/Documents/Mother Earth/_source-data/signals-sentinel1-c7r")
HOST = "deafrica-sentinel-1.s3.af-south-1.amazonaws.com"
CONNECT_S, READ_S, CHUNK = 30, 60, 65536
DISK_MARGIN = 512 * 1024 * 1024
HEADER_ALLOW = ("Content-Type", "Content-Length", "Content-Encoding", "Date", "ETag", "Last-Modified")
USER_AGENT = "MotherEarth-C7R-fetch/1 (personal, non-commercial; one bounded sequential batch of 14 public objects)"
PREFIX = "s1_rtc_07C36A_"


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
    n = len(rows)
    if [r["order"] for r in rows] != list(range(1, n + 1)) or n != doc["plan_files"]:
        raise Stop("acquisition list orders are not 1..N")
    if sum(r["bytes"] for r in rows) != doc["plan_bytes"]:
        raise Stop("plan_bytes does not equal the sum of the file sizes")
    if doc["transfer_ceiling_bytes"] != doc["plan_bytes"] + max(r["bytes"] for r in rows):
        raise Stop("transfer ceiling is not plan bytes plus the largest file")
    if sum(r["deadline_s"] for r in rows) > doc["run_deadline_s"]:
        raise Stop("per-request deadlines exceed the run deadline")
    for r in rows:
        u = urllib.parse.urlsplit(r["url"])
        if u.scheme != "https" or u.hostname != doc["host"] or u.query or u.path != "/" + r["key"]:
            raise Stop(f"request {r['order']}: unexpected URL")
        if not r["file"].startswith(PREFIX) or os.path.basename(r["key"]) != r["file"] or "/" in r["file"]:
            raise Stop(f"request {r['order']}: unexpected file name")
        if len(r["etag_md5"]) != 32:
            raise Stop(f"request {r['order']}: ETag is not a plain MD5")
    return doc, rows


# ---------- content checks ----------
def check_content(path, r):
    with open(path, "rb") as f:
        head = f.read(8)
    if r["kind"] == "tiff":
        if head[:4] not in (b"II*\x00", b"MM\x00*", b"II+\x00", b"MM\x00+"):
            raise Stop("not a TIFF file")
        return {"tiff_header": head[:4].hex()}
    raw = open(path, "rb").read()
    if r["kind"] == "json":
        json.loads(raw)
    elif r["kind"] == "xml":
        import xml.etree.ElementTree as ET
        ET.fromstring(raw)
    if "sha256" in r and hashlib.sha256(raw).hexdigest() != r["sha256"]:
        raise Stop("differs from the retained, reviewed body")
    return {"matches_retained_body": "sha256" in r}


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

    def status(self, rows):
        """Per request: last of intent/outcome/resolved; verified receipts; object-changed holds; bytes counted.
        An intent without an outcome is counted at its full size (conservative) until resolved."""
        size = {r["order"]: r["bytes"] for r in rows}
        last, verified, changed, used = {}, {}, set(), 0
        for rec in self.records():
            e, o = rec["event"], rec.get("order")
            if e == "intent":
                last[o] = rec
            elif e == "outcome":
                last[o] = rec; used += rec.get("received", 0)
                if rec["result"] == "verified":
                    verified[o] = rec
                if rec["result"] == "object_changed":
                    changed.add(o)
            elif e == "resolved":
                last[o] = rec; used += rec.get("counted_for_uncertain", 0); verified.pop(o, None)
        uncertain = [o for o, rec in last.items() if rec["event"] == "intent"]
        used += sum(size.get(o, 0) for o in uncertain)
        return last, verified, changed, used


# ---------- HTTP ----------
def https_conn():
    return http.client.HTTPSConnection(HOST, timeout=CONNECT_S, context=ssl.create_default_context())


def same_time(http_date, iso):
    try:
        a = email.utils.parsedate_to_datetime(http_date)
        b = datetime.fromisoformat(iso.replace("Z", "+00:00"))
        return int(a.timestamp()) == int(b.timestamp())
    except Exception:
        return False


def fetch_one(r, out, state, conn_factory, budget_left, run_deadline, clock=time.monotonic):
    dest = os.path.join(out, r["file"]); part = dest + ".part"
    if os.path.exists(part) or os.path.exists(dest):
        raise Stop(f"request {r['order']}: {r['file']} or its .part already exists")
    if r["bytes"] > budget_left:
        raise Stop(f"request {r['order']}: {r['bytes']:,} B would pass the transfer ceiling ({budget_left:,} B left); not started")
    state.write({"event": "intent", "order": r["order"], "file": r["file"], "url": r["url"], "bytes": r["bytes"]})
    sha, md5 = hashlib.sha256(), hashlib.md5()
    n, result, detail, hdrs, summary = 0, None, "", {}, None
    t_start = clock(); deadline = min(t_start + r["deadline_s"], run_deadline)
    try:
        c = conn_factory()
        c.request("GET", "/" + r["key"], headers={"Accept-Encoding": "identity", "User-Agent": USER_AGENT})
        resp = c.getresponse()
        try:
            c.sock.settimeout(READ_S)
        except Exception:
            pass
        hdrs = {k: resp.getheader(k) for k in HEADER_ALLOW if resp.getheader(k) is not None}
        if resp.status != 200:
            kind = {403: "access_refused", 404: "not_found", 429: "rate_limited",
                    503: "slow_down"}.get(resp.status, "http_error")
            if 300 <= resp.status < 400:
                kind = "redirect_refused"
            result, detail = kind, f"HTTP {resp.status}"; c.close()
            raise Stop(f"request {r['order']}: HTTP {resp.status} ({kind}); nothing is retried")
        etag = (resp.getheader("ETag") or "").strip('"')
        lm = resp.getheader("Last-Modified") or ""
        if etag != r["etag_md5"] or not same_time(lm, r["last_modified"]):
            result, detail = "object_changed", f"ETag {etag or 'missing'}, Last-Modified {lm or 'missing'}"; c.close()
            raise Stop(f"HOLD: request {r['order']}: the object differs from the reviewed listing ({detail}); "
                       "it is not fetched; a new review is needed")
        enc = (resp.getheader("Content-Encoding") or "identity").lower()
        if enc != "identity":
            result, detail = "encoding_refused", enc; c.close()
            raise Stop(f"request {r['order']}: unexpected Content-Encoding {enc}")
        clen = resp.getheader("Content-Length")
        if clen is None or int(clen) != r["bytes"]:
            result, detail = "length_mismatch", f"Content-Length {clen}"; c.close()
            raise Stop(f"request {r['order']}: Content-Length {clen}, expected {r['bytes']}")
        with open(part, "xb") as f:
            while True:
                if clock() > deadline:
                    result, detail = "deadline", f"after {n} B"
                    raise Stop(f"request {r['order']}: deadline reached after {n:,} B; not retried")
                chunk = resp.read(min(CHUNK, r["bytes"] - n + 1))   # never more than one byte past the size
                if not chunk:
                    break
                n += len(chunk)
                if n > r["bytes"]:
                    result, detail = "oversize", f">{r['bytes']} B"
                    raise Stop(f"request {r['order']}: body exceeded {r['bytes']:,} B; transfer aborted")
                sha.update(chunk); md5.update(chunk); f.write(chunk)
            f.flush(); os.fsync(f.fileno())
        c.close()
        if n != r["bytes"]:
            result, detail = "short", f"{n} of {r['bytes']} B"
            raise Stop(f"request {r['order']}: received {n:,} of {r['bytes']:,} B")
        if md5.hexdigest() != r["etag_md5"]:
            result, detail = "md5_mismatch", md5.hexdigest()
            raise Stop(f"request {r['order']}: MD5 {md5.hexdigest()} does not equal the pinned ETag")
        try:
            summary = check_content(part, r)
        except (Stop, ValueError) as e:
            result, detail = "wrong_content", str(e)[:200]
            raise Stop(f"request {r['order']}: content check failed: {e}")
        os.replace(part, dest)
        result = "verified"
        return sha.hexdigest(), n
    except KeyboardInterrupt:
        result, detail = "interrupted", f"after {n} B"
        raise Stop(f"request {r['order']}: interrupted by Ctrl-C after {n:,} B; partial file set aside")
    except (socket.timeout, TimeoutError):
        result, detail = "timeout", f"after {n} B"
        raise Stop(f"request {r['order']}: timed out after {n:,} B; not retried")
    except (OSError, http.client.HTTPException) as e:
        if result is None:
            result, detail = "network_error", type(e).__name__
        raise Stop(f"request {r['order']}: network error ({type(e).__name__}) after {n:,} B; not retried")
    finally:
        if result is not None and result != "verified" and os.path.exists(part):
            os.replace(part, f"{dest}.rejected-{int(time.time())}")
        if result is not None:
            rec = {"event": "outcome", "order": r["order"], "result": result, "received": n, "detail": detail,
                   "headers": hdrs, "seconds": round(clock() - t_start, 3)}
            if result == "verified":
                rec.update(sha256=sha.hexdigest(), md5=md5.hexdigest(), bytes=n, content=summary)
            state.write(rec)


def digests(p):
    s, m = hashlib.sha256(), hashlib.md5()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(CHUNK), b""):
            s.update(b); m.update(b)
    return s.hexdigest(), m.hexdigest()


def reconcile(rows, out, state):
    """Runs before any request. Returns (verified orders, bytes counted) or raises Stop (a hold)."""
    last, verified, changed, used = state.status(rows)
    if changed:
        raise Stop(f"HOLD: request(s) {sorted(changed)} found the object changed since the review; nothing runs "
                   "until a new review")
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
            if os.path.getsize(p) != v["bytes"] or digests(p) != (v["sha256"], v["md5"]):
                raise Stop(f"HOLD: request {r['order']} was verified but {r['file']} has changed; not re-fetched")
        elif os.path.exists(p):
            raise Stop(f"HOLD: {r['file']} is present without a verified record; inspect it before continuing")
        if os.path.exists(p + ".part"):
            raise Stop(f"HOLD: a leftover {r['file']}.part exists; inspect it before continuing")
    for x in os.listdir(out):
        if x.startswith(PREFIX) and x not in names and ".rejected-" not in x:
            raise Stop(f"HOLD: unexpected file {x} in the source folder")
    return set(verified), used


def write_sums(rows, out, state):
    _, verified, _, _ = state.status(rows)
    for name, key in (("SHA256SUMS", "sha256"), ("MD5SUMS", "md5")):
        lines = [f"{verified[r['order']][key]}  {r['file']}" for r in rows if r["order"] in verified]
        tmp = os.path.join(out, name + ".part")
        with open(tmp, "w") as f:
            f.write("\n".join(lines) + ("\n" if lines else "")); f.flush(); os.fsync(f.fileno())
        os.replace(tmp, os.path.join(out, name))
    return sum(1 for r in rows if r["order"] in verified)


def run(doc, rows, out, conn_factory=https_conn, clock=time.monotonic, disk_free=None):
    os.makedirs(out, exist_ok=True); state = State(out)
    done, used = reconcile(rows, out, state)
    todo = [r for r in rows if r["order"] not in done]
    if not todo:
        print(f"nothing to fetch: all {len(rows)} files are verified"); write_sums(rows, out, state); return
    need = sum(r["bytes"] for r in todo)
    free = disk_free(out) if disk_free else shutil.disk_usage(out).free
    if free < need + DISK_MARGIN:
        raise Stop(f"not enough free disk space: {free:,} B free, {need + DISK_MARGIN:,} B needed (incl. 512 MiB margin)")
    ceiling = doc["transfer_ceiling_bytes"]
    print(f"{len(todo)} file(s), {need:,} B, one at a time, anonymous, into {out}; "
          f"transfer ceiling {ceiling:,} B ({used:,} B already counted); run deadline {doc['run_deadline_s']} s")
    run_deadline = clock() + doc["run_deadline_s"]
    for r in todo:
        print(f"  {r['order']:2d} {r['file']} ({r['bytes']:,} B, deadline {r['deadline_s']} s) ...", end=" ", flush=True)
        _, n = fetch_one(r, out, state, conn_factory, ceiling - used, run_deadline, clock)
        used += n
        print("verified")
    k = write_sums(rows, out, state)
    print(f"done: {k} files verified; SHA256SUMS and MD5SUMS written; {used:,} B counted against the ceiling")


def resolve(rows, out, order):
    state = State(out)
    last, _, changed, _ = state.status(rows)
    if order in changed:
        raise Stop("an 'object changed' stop is not cleared by --resolve; it needs a new review")
    rec = last.get(order)
    if rec is None or (rec["event"] == "outcome" and rec["result"] == "verified") or rec["event"] == "resolved":
        raise Stop(f"request {order} has no stop or uncertain outcome to resolve")
    r = rows[order - 1]; dest = os.path.join(out, r["file"]); part = dest + ".part"
    moved = os.path.exists(part)
    if moved:
        os.replace(part, f"{dest}.rejected-{int(time.time())}")
    counted = r["bytes"] if rec["event"] == "intent" else 0   # an uncertain transfer stays counted at full size
    state.write({"event": "resolved", "order": order, "partial_set_aside": moved, "counted_for_uncertain": counted})
    print(f"request {order} resolved; partial file set aside: {moved}; a later --run may request it again from byte 0")


def verify(rows, out):
    if not os.path.isdir(out):
        print(f"no source folder yet at {out}; nothing to verify"); return
    state = State(out)
    done, used = reconcile(rows, out, state)
    k = write_sums(rows, out, state)
    print(f"{k} verified file(s) match the journal; {len(rows) - k} not yet fetched; {used:,} B counted")


def dry_run(doc, rows):
    for r in rows:
        print(f"{r['order']:2d} {r['tile']} {r['kind']:4s} {r['bytes']:>12,} B  ETag {r['etag_md5']}  "
              f"deadline {r['deadline_s']:>3} s  {r['file']}")
        print(f"     {r['url']}")
    print(f"{len(rows)} requests; plan {doc['plan_bytes']:,} B; transfer ceiling {doc['transfer_ceiling_bytes']:,} B; "
          f"per-request deadlines sum {sum(r['deadline_s'] for r in rows):,} s; run deadline {doc['run_deadline_s']:,} s")


# ---------- offline self-test (no network) ----------
def self_test():
    import tempfile
    results = []

    def check(name, cond):
        results.append((name, bool(cond))); print(("PASS " if cond else "FAIL ") + name)

    def make_fixture(tmp):
        files = {"s1_rtc_07C36A_T1_metadata.json": b'{"a": 1}', "s1_rtc_07C36A_T1_metadata.xml": b"<a>1</a>",
                 "s1_rtc_07C36A_T1_VV.tif": b"II*\x00" + bytes(range(256)) * 40, "s1_rtc_07C36A_T1_VH.tif": b"II*\x00" + b"\x07" * 5000}
        rows = []
        for i, (name, body) in enumerate(files.items(), 1):
            kind = "json" if name.endswith(".json") else "xml" if name.endswith(".xml") else "tiff"
            r = {"order": i, "tile": "T1", "kind": kind, "file": name, "key": "s1_rtc/T1/x/" + name,
                 "url": f"https://{HOST}/s1_rtc/T1/x/{name}", "bytes": len(body),
                 "etag_md5": hashlib.md5(body).hexdigest(), "last_modified": "2025-11-26T20:26:53.000Z", "deadline_s": 121}
            if kind != "tiff":
                r["sha256"] = hashlib.sha256(body).hexdigest()
            rows.append(r)
        plan = sum(r["bytes"] for r in rows)
        doc = {"host": HOST, "plan_files": len(rows), "plan_bytes": plan,
               "transfer_ceiling_bytes": plan + max(r["bytes"] for r in rows), "run_deadline_s": 3600, "rows": rows}
        p = os.path.join(tmp, "list.json"); json.dump(doc, open(p, "w"))
        return p, files

    class Resp:
        def __init__(self, status, body, headers, raise_after=None, exc=None):
            self.status, self.body, self.h, self.pos, self.raise_after, self.exc = status, body, headers, 0, raise_after, exc

        def getheader(self, k):
            return self.h.get(k)

        def read(self, k):
            if self.raise_after is not None and self.pos >= self.raise_after:
                raise self.exc
            b = self.body[self.pos:self.pos + k]; self.pos += len(b); return b

    class Conn:
        def __init__(self, server, log):
            self.server, self.log, self.sock = server, log, None

        def request(self, m, path, headers=None):
            assert m == "GET" and "Range" not in (headers or {}) and "Authorization" not in (headers or {})
            self.path = path; self.log.append(path)

        def getresponse(self):
            return self.server(self.path)

        def close(self):
            pass

    def server_for(files, override=None):
        def srv(path):
            name = path.rsplit("/", 1)[1]; body = files[name]
            h = {"ETag": '"' + hashlib.md5(body).hexdigest() + '"', "Last-Modified": "Wed, 26 Nov 2025 20:26:53 GMT",
                 "Content-Length": str(len(body)), "Content-Type": "application/octet-stream"}
            if override:
                return override(name, body, h)
            return Resp(200, body, h)
        return srv

    def go(tmp, files, override=None, clock=time.monotonic, disk=None):
        p = os.path.join(tmp, "list.json"); doc, rows = load_list(p, pinned=None)
        out = os.path.join(tmp, "out"); log = []
        srv = server_for(files, override)
        try:
            run(doc, rows, out, conn_factory=lambda: Conn(srv, log), clock=clock,
                disk_free=disk or (lambda _: 10 ** 12))
            return None, log, out, rows
        except Stop as e:
            return str(e), log, out, rows

    def quiet(f, *a, **k):
        import io, contextlib
        with contextlib.redirect_stdout(io.StringIO()):
            return f(*a, **k)

    # 1 success path, then verify, then an idempotent re-run
    with tempfile.TemporaryDirectory() as t:
        _, files = make_fixture(t)
        err, log, out, rows = quiet(go, t, files)
        check("success: all files verified", err is None and len(log) == 4 and
              all(os.path.exists(os.path.join(out, r["file"])) for r in rows))
        sums = open(os.path.join(out, "SHA256SUMS")).read().splitlines()
        check("success: SHA256SUMS lists 4 files", len(sums) == 4)
        err2, log2, _, _ = quiet(go, t, files)
        check("re-run fetches nothing", err2 is None and log2 == [])
        os.chmod(os.path.join(out, rows[2]["file"]), 0o644)
        with open(os.path.join(out, rows[2]["file"]), "ab") as f:
            f.write(b"x")
        err3, log3, _, _ = quiet(go, t, files)
        check("tampered verified file holds, no request", err3 and "has changed" in err3 and log3 == [])

    # 2 failure paths, each stops at the right request and leaves the right state
    cases = [
        ("ETag differs -> object_changed HOLD", lambda n, b, h: Resp(200, b, dict(h, ETag='"' + "0" * 32 + '"')), "object_changed"),
        ("Last-Modified differs -> object_changed HOLD", lambda n, b, h: Resp(200, b, dict(h, **{"Last-Modified": "Thu, 27 Nov 2025 00:00:00 GMT"})), "object_changed"),
        ("redirect refused", lambda n, b, h: Resp(301, b"", {"Location": "https://evil.example/"}), "redirect_refused"),
        ("403 stops", lambda n, b, h: Resp(403, b"", {}), "access_refused"),
        ("Content-Length missing stops", lambda n, b, h: Resp(200, b, {k: v for k, v in h.items() if k != "Content-Length"}), "length_mismatch"),
        ("Content-Length wrong stops", lambda n, b, h: Resp(200, b, dict(h, **{"Content-Length": str(len(b) + 5)})), "length_mismatch"),
        ("gzip refused", lambda n, b, h: Resp(200, b, dict(h, **{"Content-Encoding": "gzip"})), "encoding_refused"),
        ("short body stops", lambda n, b, h: Resp(200, b[:-3], h), "short"),
        ("oversize body cut", lambda n, b, h: Resp(200, b + b"EXTRA", h), "oversize"),
        ("MD5 mismatch stops", lambda n, b, h: Resp(200, b[:-1] + bytes([b[-1] ^ 1]), h), "md5_mismatch"),
        ("socket timeout stops", lambda n, b, h: Resp(200, b, h, raise_after=0, exc=socket.timeout()), "timeout"),
        ("connection reset stops", lambda n, b, h: Resp(200, b, h, raise_after=0, exc=ConnectionResetError()), "network_error"),
        ("Ctrl-C stops and sets partial aside", lambda n, b, h: Resp(200, b, h, raise_after=0, exc=KeyboardInterrupt()), "interrupted"),
    ]
    for name, ov, expect in cases:
        with tempfile.TemporaryDirectory() as t:
            _, files = make_fixture(t)
            err, log, out, rows = quiet(go, t, files, override=ov)
            recs = State(out).records()
            outs = [r for r in recs if r["event"] == "outcome"]
            ok = err is not None and outs and outs[-1]["result"] == expect and len(log) == 1 and \
                not any(x.endswith(".part") for x in os.listdir(out)) and not os.path.exists(os.path.join(out, rows[0]["file"]))
            check(name, ok)
            err2, log2, _, _ = quiet(go, t, files)
            check(name + ": later run holds without a request", err2 and "HOLD" in err2 and log2 == [])

    # 3 metadata differing from the retained body (MD5 matches a changed ETag, sha256 pin catches it)
    with tempfile.TemporaryDirectory() as t:
        p, files = make_fixture(t)
        files["s1_rtc_07C36A_T1_metadata.json"] = b'{"a": 2}'
        doc = json.load(open(p)); doc["rows"][0]["etag_md5"] = hashlib.md5(b'{"a": 2}').hexdigest(); json.dump(doc, open(p, "w"))
        err, log, out, rows = quiet(go, t, files)
        outs = [r for r in State(out).records() if r["event"] == "outcome"]
        check("metadata differing from the retained body stops", err and outs[-1]["result"] == "wrong_content")

    # 4 TIFF header check
    with tempfile.TemporaryDirectory() as t:
        p, files = make_fixture(t)
        bad = b"GIF89a" + b"\x00" * 100; files["s1_rtc_07C36A_T1_VV.tif"] = bad
        doc = json.load(open(p)); r = doc["rows"][2]; r["bytes"] = len(bad); r["etag_md5"] = hashlib.md5(bad).hexdigest()
        doc["plan_bytes"] = sum(x["bytes"] for x in doc["rows"]); doc["transfer_ceiling_bytes"] = doc["plan_bytes"] + max(x["bytes"] for x in doc["rows"])
        json.dump(doc, open(p, "w"))
        err, log, out, rows = quiet(go, t, files)
        outs = [r for r in State(out).records() if r["event"] == "outcome"]
        check("non-TIFF body stops", err and outs[-1]["result"] == "wrong_content" and len(log) == 3)

    # 5 deadline via a fake clock
    with tempfile.TemporaryDirectory() as t:
        _, files = make_fixture(t)
        tick = {"t": 0.0}

        def clock():
            tick["t"] += 100.0; return tick["t"]
        err, log, out, rows = quiet(go, t, files, clock=clock)
        outs = [r for r in State(out).records() if r["event"] == "outcome"]
        check("per-request deadline stops", err and outs[-1]["result"] == "deadline")

    # 6 uncertain intent (crash after intent): holds; resolve counts full size; re-run fetches it again
    with tempfile.TemporaryDirectory() as t:
        _, files = make_fixture(t)
        out = os.path.join(t, "out"); os.makedirs(out)
        doc, rows = load_list(os.path.join(t, "list.json"), pinned=None)
        State(out).write({"event": "intent", "order": 1, "file": rows[0]["file"], "url": rows[0]["url"], "bytes": rows[0]["bytes"]})
        open(os.path.join(out, rows[0]["file"] + ".part"), "wb").write(b"partial")
        err, log, _, _ = quiet(go, t, files)
        check("uncertain intent holds", err and "uncertain" in err and log == [])
        _, _, _, used_before = State(out).status(rows)
        check("uncertain transfer counted at full size", used_before == rows[0]["bytes"])
        quiet(resolve, rows, out, 1)
        check("resolve sets the partial aside", any(".rejected-" in x for x in os.listdir(out)) and
              not os.path.exists(os.path.join(out, rows[0]["file"] + ".part")))
        _, _, _, used_after = State(out).status(rows)
        check("resolved uncertain transfer stays counted", used_after == rows[0]["bytes"])
        err2, log2, _, _ = quiet(go, t, files)
        check("after resolve, re-run completes from byte 0", err2 is None and len(log2) == 4)

    # 7 resolve refuses an object_changed stop and a verified request
    with tempfile.TemporaryDirectory() as t:
        _, files = make_fixture(t)
        err, log, out, rows = quiet(go, t, files, override=lambda n, b, h: Resp(200, b, dict(h, ETag='"' + "0" * 32 + '"')))
        try:
            quiet(resolve, rows, out, 1); ok = False
        except Stop:
            ok = True
        check("resolve refuses an object_changed stop", ok)

    # 8 transfer ceiling: a request that would pass it is not started
    with tempfile.TemporaryDirectory() as t:
        p, files = make_fixture(t)
        out = os.path.join(t, "out"); os.makedirs(out)
        doc, rows = load_list(p, pinned=None)
        st = State(out)
        for o in (1, 2, 3):   # three earlier failed attempts that each consumed a whole large body
            st.write({"event": "intent", "order": 3, "file": rows[2]["file"], "url": rows[2]["url"], "bytes": rows[2]["bytes"]})
            st.write({"event": "outcome", "order": 3, "result": "short", "received": rows[2]["bytes"] - 1, "detail": "", "headers": {}, "seconds": 1})
            st.write({"event": "resolved", "order": 3, "partial_set_aside": False, "counted_for_uncertain": 0})
        err, log, _, _ = quiet(go, t, files)
        check("transfer ceiling stops before a request", err and "transfer ceiling" in err and "not started" in err)

    # 9 disk space, unexpected file, list pin, list checks
    with tempfile.TemporaryDirectory() as t:
        _, files = make_fixture(t)
        err, log, _, _ = quiet(go, t, files, disk=lambda _: 1000)
        check("insufficient disk space stops before any request", err and "disk space" in err and log == [])
    with tempfile.TemporaryDirectory() as t:
        _, files = make_fixture(t)
        out = os.path.join(t, "out"); os.makedirs(out); open(os.path.join(out, PREFIX + "stray.tif"), "wb").write(b"x")
        err, log, _, _ = quiet(go, t, files)
        check("unexpected file holds", err and "unexpected file" in err and log == [])
    with tempfile.TemporaryDirectory() as t:
        p, _ = make_fixture(t)
        try:
            load_list(p); ok = False
        except Stop as e:
            ok = "sha256 mismatch" in str(e)
        check("unpinned list refused", ok)
        doc = json.load(open(p)); doc["rows"][0]["url"] = "https://evil.example/x"; json.dump(doc, open(p, "w"))
        try:
            load_list(p, pinned=None); ok = False
        except Stop:
            ok = True
        check("foreign host in list refused", ok)

    # 10 the real pinned list loads and matches the reviewed plan
    try:
        doc, rows = load_list(DEFAULT_LIST)
        check("real list: pinned sha256, 14 rows, 414,752,512 B, ceiling 528,873,428 B",
              len(rows) == 14 and doc["plan_bytes"] == 414_752_512 and doc["transfer_ceiling_bytes"] == 528_873_428)
    except Stop as e:
        check(f"real list loads ({e})", False)

    failed = [n for n, ok in results if not ok]
    print(f"self-test: {len(results) - len(failed)}/{len(results)} passed")
    return 0 if not failed else 1


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--dry-run", action="store_true"); g.add_argument("--run", action="store_true")
    g.add_argument("--verify", action="store_true"); g.add_argument("--self-test", action="store_true")
    g.add_argument("--resolve", type=int, metavar="ORDER")
    ap.add_argument("--list", default=DEFAULT_LIST); ap.add_argument("--out", default=DEFAULT_OUT)
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    try:
        doc, rows = load_list(a.list)
        if a.dry_run:
            dry_run(doc, rows)
        elif a.run:
            run(doc, rows, os.path.expanduser(a.out))
        elif a.verify:
            verify(rows, os.path.expanduser(a.out))
        else:
            resolve(rows, os.path.expanduser(a.out), a.resolve)
    except Stop as e:
        print(f"\nSTOPPED: {e}", file=sys.stderr); sys.exit(2)


if __name__ == "__main__":
    main()
