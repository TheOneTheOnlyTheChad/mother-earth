#!/usr/bin/env python3
"""SIGNALS C7 radar: fetch the 14 pinned Digital Earth Africa s1_rtc files (Sentinel-1A, 26 Nov 2025, datatake
07C36A, tiles S34E018 and S35E018) one at a time, anonymously, straight into the private Mac source folder.

DRAFT FOR REVIEW (r2: GPT R1 deadline enforcement, R2 conservative accounting). Running it against the bucket needs
GPT's review of this exact script and list, and Chad's separate acquisition go.

Who runs it: Chad, in his own Mac Terminal (the Mac's python3; standard library only; Python 3.9+). One command
runs the whole bounded sequence; no browser prompts, no sign-in, nothing to watch.

Modes (exactly one):
  --dry-run        print the 14 pinned requests, sizes, reservations, deadlines and ceilings; no network
  --run            reconcile the folder with the journal, then fetch every file not yet verified, in order,
                   stopping at the first failure or hold
  --verify         re-check every retained file against the journal (size, MD5, sha256) and write the sums; no network
  --resolve ORDER  Chad's recorded decision on a stopped or uncertain request: set any partial file aside
                   (renamed .rejected-<time>) and clear that request's stop, so a later --run may request it again
                   from the beginning. Nothing is fetched and no charge is released. An "object changed" stop is
                   never cleared.
  --self-test      offline tests of the success and failure paths; no network, no sockets

Safety rules built in:
  * Only the 14 requests in c7r-acquisition-list.json (its sha256 is pinned below) are ever made.
  * HTTPS GET to deafrica-sentinel-1.s3.af-south-1.amazonaws.com only. No redirects followed. No credentials,
    cookies, tokens or signatures are sent (anonymous public objects). No Range requests: a file is always fetched
    whole, from byte 0.
  * Sequential: one request at a time. No automatic retries; a stopped request needs Chad's --resolve first.
  * Time (hard bounds; r2): each request has a deadline of min(start + its own allowance, the run deadline). The
    allowance is 120 s + bytes at 250,000 B/s (121-577 s); the run deadline is 3,600 s. No request is sent once the
    deadline has passed. Every blocking step (connect, sending, waiting for headers, every body read including the
    final empty read) waits at most min(its phase limit, the time left): 30 s to connect, 60 s per read. The body is
    read with read1, so control returns after each network arrival, even on a trickling body. The time left is
    checked after the headers, after every read, and again after the integrity and content checks, immediately
    before the file is kept. Anything late is a "deadline" stop and is never kept or recorded as verified. If a
    time limit can't be applied to the connection, the run stops.
  * Bytes (r2): each attempt reserves its object size + 1 B (the one byte allowed past the size, to detect an
    oversize body). The journal records two numbers per attempt: "received" (bytes this program read, measured)
    and "charged" (counted against the ceiling). A verified attempt is charged exactly what it received. Any other
    attempt, once started, is charged its full reservation, because bytes buffered below this program before a
    failure can't be measured. An attempt with no recorded outcome (a crash) is charged its full reservation.
    Charges are never released, also not by --resolve. An attempt whose reservation doesn't fit under the
    remaining ceiling is not started. Transfer ceiling: 528,873,443 B (every file's reservation once, plus one
    complete repeat reservation of the largest file).
  * Object identity: the response ETag must equal the pinned ETag and Last-Modified the pinned time; otherwise the
    object has changed since the assessment and the run HOLDS (not resolvable here; a new review is needed).
  * Integrity: Content-Length present and equal to the pinned size; MD5 of the body equals the pinned ETag (all 14
    are single-part, plain MD5 ETags); the six metadata files also equal the retained, reviewed bodies byte for
    byte (sha256). TIFFs must start with a TIFF header.
  * Disk: before any request, free space must exceed the remaining plan bytes plus 512 MiB.
  * Write-ahead journal (fetch-state.jsonl, fsync'ed): an "intent" (with its reservation) before each request, an
    "outcome" after. An intent with no outcome is UNCERTAIN: every later run stops until Chad resolves it. Ctrl-C
    records an "interrupted" outcome and sets the partial file aside. The connection is closed on every path.
  * Atomic files: each body streams to <name>.part, is fsync'ed, checked, then renamed. Nothing is overwritten.
  * Before any request, every run reconciles the folder with the journal: each verified file must exist with its
    recorded size and digests; a file or .part with no verified record, an uncertain intent, an unresolved stop or
    an unexpected s1_rtc_ file is a HOLD. Nothing missing or altered is re-fetched automatically.
  * Error bodies are never read, stored or printed. Receipts keep only an allowlist of response headers.
"""
import argparse, email.utils, hashlib, http.client, json, os, shutil, signal, socket, ssl, sys, threading, time, urllib.parse
from datetime import datetime, timezone

LIST_SHA256 = "8ba5b5d6e5626d48036f313819d7df145bb0c808b3b7d5856b0702626cfd45d6"
DEFAULT_LIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "c7r-acquisition-list.json")
DEFAULT_OUT = os.path.expanduser("~/Documents/Mother Earth/_source-data/signals-sentinel1-c7r")
HOST = "deafrica-sentinel-1.s3.af-south-1.amazonaws.com"
CONNECT_S, READ_S, CHUNK = 30, 60, 65536
DISK_MARGIN = 512 * 1024 * 1024
HEADER_ALLOW = ("Content-Type", "Content-Length", "Content-Encoding", "Date", "ETag", "Last-Modified")
USER_AGENT = "MotherEarth-C7R-fetch/2 (personal, non-commercial; one bounded sequential batch of 14 public objects)"
PREFIX = "s1_rtc_07C36A_"


class Stop(Exception):
    """A failure that ends the run."""


class Late(Exception):
    """The request's deadline has passed (internal)."""


def utc():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")


def reservation(r):
    return r["bytes"] + 1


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
    if doc["transfer_ceiling_bytes"] != sum(reservation(r) for r in rows) + max(reservation(r) for r in rows):
        raise Stop("transfer ceiling is not every reservation once plus the largest reservation")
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

    def status(self):
        """Per request: last of intent/outcome/resolved; verified receipts; object-changed holds; bytes charged.
        Charges come from outcomes ("charged") and from resolved uncertain intents; an intent still without an
        outcome is charged its reservation. Nothing is ever subtracted."""
        last, verified, changed, charged = {}, {}, set(), 0
        for rec in self.records():
            e, o = rec["event"], rec.get("order")
            if e == "intent":
                last[o] = rec
            elif e == "outcome":
                last[o] = rec; charged += rec["charged"]
                if rec["result"] == "verified":
                    verified[o] = rec
                if rec["result"] == "object_changed":
                    changed.add(o)
            elif e == "resolved":
                last[o] = rec; charged += rec.get("charged_for_uncertain", 0); verified.pop(o, None)
        charged += sum(rec["reserved"] for rec in last.values() if rec["event"] == "intent")
        return last, verified, changed, charged


# ---------- absolute deadline watchdog (r3, GPT R1b) ----------
class AlarmTimer:
    """A hard wall-clock bound on everything that blocks in one request (DNS wait, connect, TLS handshake, send,
    header parsing, body reads, checks). Uses SIGALRM/ITIMER_REAL (Mac and Linux, main thread). When it fires, the
    handler raises Late inside whatever is blocking; Python does not resume a system call whose signal handler
    raised (PEP 475). It is switched off before the final time check and before a file is kept, and first thing on
    every error path, so it can never fire during publication or journalling."""

    def __init__(self):
        if not hasattr(signal, "setitimer") or threading.current_thread() is not threading.main_thread():
            raise Stop("an absolute time limit can't be set here (needs SIGALRM in the main thread)")
        self.prev = None

    @staticmethod
    def _fire(signum, frame):
        raise Late("at the absolute deadline (watchdog)")

    def arm(self, seconds):
        if seconds <= 0:
            raise Late("before the watchdog could be armed")
        self.prev = signal.signal(signal.SIGALRM, self._fire)
        signal.setitimer(signal.ITIMER_REAL, seconds)

    def disarm(self):
        signal.setitimer(signal.ITIMER_REAL, 0)
        if self.prev is not None:
            signal.signal(signal.SIGALRM, self.prev); self.prev = None


class NullTimer:
    """Self-test only: no watchdog, so the post-operation checks can be tested on their own."""

    def arm(self, seconds):
        if seconds <= 0:
            raise Late("before the watchdog could be armed")

    def disarm(self):
        pass


# ---------- HTTP ----------
def resolve_bounded(host, port, seconds, resolver=socket.getaddrinfo):
    """DNS lookup with an absolute bound: getaddrinfo may not return on a signal, so it runs in a daemon thread and
    is abandoned at the bound."""
    box = {}

    def work():
        try:
            box["ok"] = resolver(host, port, type=socket.SOCK_STREAM)
        except Exception as e:
            box["err"] = e
    th = threading.Thread(target=work, daemon=True); th.start(); th.join(max(0.0, seconds))
    if th.is_alive():
        raise Late("while resolving the host name")
    if "err" in box:
        raise box["err"]
    return box["ok"]


def https_conn(left):
    """Open the TLS connection with every phase bounded by the time left: DNS (thread, abandoned at the bound),
    then connect and TLS handshake (socket timeouts of min(phase limit, time left), all under the armed watchdog).
    The connection is handed to http.client with its socket already set, so request() does no further connecting."""
    if left() <= 0:
        raise Late("before connecting")
    addrs = resolve_bounded(HOST, 443, min(CONNECT_S, left()))
    ctx = ssl.create_default_context()
    err = None
    for family, stype, proto, _, addr in addrs:
        if left() <= 0:
            raise Late("while connecting")
        s = socket.socket(family, stype, proto)
        try:
            s.settimeout(min(CONNECT_S, left()))
            s.connect(addr)
            s.settimeout(min(CONNECT_S, left()))
            ts = ctx.wrap_socket(s, server_hostname=HOST)
        except (OSError, ssl.SSLError) as e:
            s.close(); err = e; continue
        except BaseException:                 # the watchdog (Late) or Ctrl-C: close the socket, then stop
            s.close(); raise
        c = http.client.HTTPSConnection(HOST, timeout=min(READ_S, max(0.001, left())), context=ctx)
        c.sock = ts
        return c
    raise err or OSError("no address to connect to")


def same_time(http_date, iso):
    try:
        a = email.utils.parsedate_to_datetime(http_date)
        b = datetime.fromisoformat(iso.replace("Z", "+00:00"))
        return int(a.timestamp()) == int(b.timestamp())
    except Exception:
        return False


def bound(c, seconds):
    """Apply a read timeout to the open connection; a connection whose time can't be bounded stops the run."""
    sock = getattr(c, "sock", None)
    if sock is None or not hasattr(sock, "settimeout"):
        raise Stop("the connection's read time can't be bounded")
    sock.settimeout(seconds)


def fetch_one(r, out, state, conn_factory, budget_left, run_deadline, clock=time.monotonic, timer=None):
    dest = os.path.join(out, r["file"]); part = dest + ".part"
    if os.path.exists(part) or os.path.exists(dest):
        raise Stop(f"request {r['order']}: {r['file']} or its .part already exists")
    reserve = reservation(r)
    if reserve > budget_left:
        raise Stop(f"request {r['order']}: its reservation {reserve:,} B would pass the transfer ceiling "
                   f"({budget_left:,} B left); not started")
    t_start = clock(); deadline = min(t_start + r["deadline_s"], run_deadline)

    def left():
        return deadline - clock()

    if left() <= 0:
        raise Stop(f"request {r['order']}: the run deadline has passed; no request made")
    timer = timer or AlarmTimer()             # created before the intent, so a refusal leaves no uncertain record
    state.write({"event": "intent", "order": r["order"], "file": r["file"], "url": r["url"],
                 "bytes": r["bytes"], "reserved": reserve})
    sha, md5 = hashlib.sha256(), hashlib.md5()
    n, result, detail, hdrs, summary, c = 0, None, "", {}, None, None
    try:
        if left() <= 0:                       # r3 (R1a): the journal write may have used the time
            raise Late("after the journal write, before connecting; no request made")
        timer.arm(left())                     # r3 (R1b): absolute bound on every blocking step from here on
        c = conn_factory(left)
        if left() <= 0:                       # r3 (R1a): connection setup may have used the time
            raise Late("after connecting, before the request; no request made")
        c.request("GET", "/" + r["key"], headers={"Accept-Encoding": "identity", "User-Agent": USER_AGENT})
        if left() <= 0:
            raise Late("after sending the request")
        bound(c, min(READ_S, left()))
        resp = c.getresponse()
        if left() <= 0:
            raise Late("after the response headers")
        hdrs = {k: resp.getheader(k) for k in HEADER_ALLOW if resp.getheader(k) is not None}
        if resp.status != 200:
            kind = {403: "access_refused", 404: "not_found", 429: "rate_limited",
                    503: "slow_down"}.get(resp.status, "http_error")
            if 300 <= resp.status < 400:
                kind = "redirect_refused"
            result, detail = kind, f"HTTP {resp.status}"
            raise Stop(f"request {r['order']}: HTTP {resp.status} ({kind}); nothing is retried")
        etag = (resp.getheader("ETag") or "").strip('"')
        lm = resp.getheader("Last-Modified") or ""
        if etag != r["etag_md5"] or not same_time(lm, r["last_modified"]):
            result, detail = "object_changed", f"ETag {etag or 'missing'}, Last-Modified {lm or 'missing'}"
            raise Stop(f"HOLD: request {r['order']}: the object differs from the reviewed listing ({detail}); "
                       "it is not fetched; a new review is needed")
        enc = (resp.getheader("Content-Encoding") or "identity").lower()
        if enc != "identity":
            result, detail = "encoding_refused", enc
            raise Stop(f"request {r['order']}: unexpected Content-Encoding {enc}")
        clen = resp.getheader("Content-Length")
        if clen is None or int(clen) != r["bytes"]:
            result, detail = "length_mismatch", f"Content-Length {clen}"
            raise Stop(f"request {r['order']}: Content-Length {clen}, expected {r['bytes']}")
        with open(part, "xb") as f:
            while True:
                rem = left()
                if rem <= 0:
                    raise Late(f"during the body, after {n} B")
                bound(c, min(READ_S, rem))
                chunk = resp.read1(min(CHUNK, r["bytes"] - n + 1))   # at most one network read; never > size+1
                if left() <= 0:
                    raise Late(f"during the body, after {n + len(chunk)} B")
                if not chunk:
                    break
                n += len(chunk)
                if n > r["bytes"]:
                    result, detail = "oversize", f">{r['bytes']} B"
                    raise Stop(f"request {r['order']}: body exceeded {r['bytes']:,} B; transfer aborted")
                sha.update(chunk); md5.update(chunk); f.write(chunk)
            f.flush(); os.fsync(f.fileno())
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
        timer.disarm()                        # never fire during or after publication
        if left() <= 0:
            raise Late("after the integrity and content checks")
        os.replace(part, dest)
        result = "verified"
        return sha.hexdigest(), n
    except Late as e:
        timer.disarm()
        result, detail = "deadline", str(e)
        raise Stop(f"request {r['order']}: deadline reached {e}; not kept, not retried")
    except KeyboardInterrupt:
        timer.disarm()
        result, detail = "interrupted", f"after {n} B"
        raise Stop(f"request {r['order']}: interrupted by Ctrl-C after {n:,} B; partial file set aside")
    except Stop:
        timer.disarm()
        if result is None:
            result, detail = "unbounded", "read time could not be bounded"
        raise
    except (socket.timeout, TimeoutError):
        timer.disarm()
        result, detail = "timeout", f"after {n} B"
        raise Stop(f"request {r['order']}: timed out after {n:,} B; not retried")
    except (OSError, http.client.HTTPException) as e:
        timer.disarm()
        if result is None:
            result, detail = "network_error", type(e).__name__
        raise Stop(f"request {r['order']}: network error ({type(e).__name__}) after {n:,} B; not retried")
    finally:
        timer.disarm()
        if c is not None:
            try:
                c.close()
            except Exception:
                pass
        if result is not None and result != "verified" and os.path.exists(part):
            os.replace(part, f"{dest}.rejected-{int(time.time())}")
        if result is None:
            result, detail = "error", "unexpected exception"
        rec = {"event": "outcome", "order": r["order"], "result": result, "received": n,
               "charged": n if result == "verified" else reserve, "detail": detail,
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
    """Runs before any request. Returns (verified orders, bytes charged) or raises Stop (a hold)."""
    last, verified, changed, charged = state.status()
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
    return set(verified), charged


def write_sums(rows, out, state):
    _, verified, _, _ = state.status()
    for name, key in (("SHA256SUMS", "sha256"), ("MD5SUMS", "md5")):
        lines = [f"{verified[r['order']][key]}  {r['file']}" for r in rows if r["order"] in verified]
        tmp = os.path.join(out, name + ".part")
        with open(tmp, "w") as f:
            f.write("\n".join(lines) + ("\n" if lines else "")); f.flush(); os.fsync(f.fileno())
        os.replace(tmp, os.path.join(out, name))
    return sum(1 for r in rows if r["order"] in verified)


def run(doc, rows, out, conn_factory=https_conn, clock=time.monotonic, disk_free=None, timer_factory=AlarmTimer):
    if not hasattr(http.client.HTTPResponse, "read1"):
        raise Stop("this Python lacks HTTPResponse.read1; the read time can't be bounded")
    os.makedirs(out, exist_ok=True); state = State(out)
    done, charged = reconcile(rows, out, state)
    todo = [r for r in rows if r["order"] not in done]
    if not todo:
        print(f"nothing to fetch: all {len(rows)} files are verified"); write_sums(rows, out, state); return
    need = sum(r["bytes"] for r in todo)
    free = disk_free(out) if disk_free else shutil.disk_usage(out).free
    if free < need + DISK_MARGIN:
        raise Stop(f"not enough free disk space: {free:,} B free, {need + DISK_MARGIN:,} B needed (incl. 512 MiB margin)")
    ceiling = doc["transfer_ceiling_bytes"]
    print(f"{len(todo)} file(s), {need:,} B, one at a time, anonymous, into {out}; "
          f"transfer ceiling {ceiling:,} B ({charged:,} B already charged); run deadline {doc['run_deadline_s']} s")
    run_deadline = clock() + doc["run_deadline_s"]
    for r in todo:
        print(f"  {r['order']:2d} {r['file']} ({r['bytes']:,} B, deadline {r['deadline_s']} s) ...", end=" ", flush=True)
        _, n = fetch_one(r, out, state, conn_factory, ceiling - charged, run_deadline, clock, timer_factory())
        charged += n
        print("verified")
    k = write_sums(rows, out, state)
    print(f"done: {k} files verified; SHA256SUMS and MD5SUMS written; {charged:,} B charged against the ceiling")


def resolve(rows, out, order):
    state = State(out)
    last, _, changed, _ = state.status()
    if order in changed:
        raise Stop("an 'object changed' stop is not cleared by --resolve; it needs a new review")
    rec = last.get(order)
    if rec is None or (rec["event"] == "outcome" and rec["result"] == "verified") or rec["event"] == "resolved":
        raise Stop(f"request {order} has no stop or uncertain outcome to resolve")
    r = rows[order - 1]; dest = os.path.join(out, r["file"]); part = dest + ".part"
    moved = os.path.exists(part)
    if moved:
        os.replace(part, f"{dest}.rejected-{int(time.time())}")
    charged = rec["reserved"] if rec["event"] == "intent" else 0   # an outcome already carries its charge
    state.write({"event": "resolved", "order": order, "partial_set_aside": moved, "charged_for_uncertain": charged})
    print(f"request {order} resolved; partial file set aside: {moved}; its charge stays; "
          "a later --run may request it again from byte 0")


def verify(rows, out):
    if not os.path.isdir(out):
        print(f"no source folder yet at {out}; nothing to verify"); return
    state = State(out)
    done, charged = reconcile(rows, out, state)
    k = write_sums(rows, out, state)
    print(f"{k} verified file(s) match the journal; {len(rows) - k} not yet fetched; {charged:,} B charged")


def dry_run(doc, rows):
    for r in rows:
        print(f"{r['order']:2d} {r['tile']} {r['kind']:4s} {r['bytes']:>12,} B (reserve {reservation(r):,})  "
              f"ETag {r['etag_md5']}  deadline {r['deadline_s']:>3} s  {r['file']}")
        print(f"     {r['url']}")
    print(f"{len(rows)} requests; plan {doc['plan_bytes']:,} B; transfer ceiling {doc['transfer_ceiling_bytes']:,} B; "
          f"per-request deadlines sum {sum(r['deadline_s'] for r in rows):,} s; run deadline {doc['run_deadline_s']:,} s")


# ---------- offline self-test (no network, no sockets) ----------
def self_test():
    import io, tempfile, contextlib
    results = []

    def check(name, cond):
        results.append((name, bool(cond))); print(("PASS " if cond else "FAIL ") + name)

    def quiet(f, *a, **k):
        with contextlib.redirect_stdout(io.StringIO()):
            return f(*a, **k)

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
        save(tmp, rows)
        return files

    def save(tmp, rows):
        doc = {"host": HOST, "plan_files": len(rows), "plan_bytes": sum(r["bytes"] for r in rows),
               "transfer_ceiling_bytes": sum(reservation(r) for r in rows) + max(reservation(r) for r in rows),
               "run_deadline_s": 3600, "rows": rows}
        json.dump(doc, open(os.path.join(tmp, "list.json"), "w"))

    class Clock:
        def __init__(self):
            self.t = 1000.0

        def __call__(self):
            return self.t

    class Sock:
        def __init__(self, log):
            self.log = log

        def settimeout(self, s):
            self.log.append(s)

    class Resp:
        """In-memory response. read1 returns at most `step` bytes per call; hooks may move the clock or raise."""
        def __init__(self, status, body, headers, step=None, on_read=None, on_eof=None):
            self.status, self.body, self.h, self.pos = status, body, headers, 0
            self.step, self.on_read, self.on_eof = step, on_read, on_eof

        def getheader(self, k):
            return self.h.get(k)

        def read1(self, k):
            if self.on_read:
                self.on_read(self)
            if self.pos >= len(self.body):
                if self.on_eof:
                    self.on_eof()
                return b""
            k = min(k, self.step or k)
            b = self.body[self.pos:self.pos + k]; self.pos += len(b); return b

    class Conn:
        def __init__(self, server, log, timeouts, closed, sock=True, on_request=None, on_headers=None):
            self.server, self.log, self.closed = server, log, closed
            self.sock = Sock(timeouts) if sock else None
            self.on_request, self.on_headers = on_request, on_headers

        def request(self, m, path, headers=None):
            assert m == "GET" and "Range" not in (headers or {}) and "Authorization" not in (headers or {})
            self.path = path; self.log.append(path)
            if self.on_request:
                self.on_request()

        def getresponse(self):
            resp = self.server(self.path)
            if self.on_headers:
                self.on_headers()
            return resp

        def close(self):
            self.closed.append(self.path if hasattr(self, "path") else None)

    def headers_for(body):
        return {"ETag": '"' + hashlib.md5(body).hexdigest() + '"', "Last-Modified": "Wed, 26 Nov 2025 20:26:53 GMT",
                "Content-Length": str(len(body)), "Content-Type": "application/octet-stream"}

    def server_for(files, override=None):
        def srv(path):
            name = path.rsplit("/", 1)[1]; body = files[name]; h = headers_for(body)
            return override(name, body, h) if override else Resp(200, body, h)
        return srv

    def go(tmp, files, override=None, clock=None, disk=None, conn_kw=None):
        doc, rows = load_list(os.path.join(tmp, "list.json"), pinned=None)
        out = os.path.join(tmp, "out"); log, timeouts, closed = [], [], []
        srv = server_for(files, override)
        try:
            run(doc, rows, out, conn_factory=lambda left: (timeouts.append(("connect", min(CONNECT_S, left()))) or Conn(srv, log, timeouts, closed, **(conn_kw or {}))),
                clock=clock or Clock(), disk_free=disk or (lambda _: 10 ** 12), timer_factory=NullTimer)
            err = None
        except Stop as e:
            err = str(e)
        return err, log, out, rows, timeouts, closed

    def outcomes(out):
        return [r for r in State(out).records() if r["event"] == "outcome"]

    # --- 1 ordinary success, sums, idempotent re-run, tampered file
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        err, log, out, rows, timeouts, closed = quiet(go, t, files)
        ok = err is None and len(log) == 4 and all(os.path.exists(os.path.join(out, r["file"])) for r in rows)
        check("ordinary response succeeds: 4 files verified", ok)
        oc = outcomes(out)
        check("verified attempts are charged exactly what they received",
              all(o["charged"] == o["received"] == r["bytes"] for o, r in zip(oc, rows)))
        check("every connection was closed", len(closed) == 4)
        check("every read timeout <= 60 s and connect <= 30 s",
              all((x[1] <= CONNECT_S) if isinstance(x, tuple) else (0 < x <= READ_S) for x in timeouts))
        check("SHA256SUMS lists 4 files", len(open(os.path.join(out, "SHA256SUMS")).read().splitlines()) == 4)
        err2, log2, *_ = quiet(go, t, files)
        check("re-run fetches nothing", err2 is None and log2 == [])
        p = os.path.join(out, rows[2]["file"])
        with open(p, "ab") as f:
            f.write(b"x")
        err3, log3, *_ = quiet(go, t, files)
        check("tampered verified file holds, no request", err3 and "has changed" in err3 and log3 == [])

    # --- 2 failure paths: stop at request 1, nothing kept, charged the full reservation, connection closed
    cases = [
        ("ETag differs -> object_changed HOLD", lambda n, b, h: Resp(200, b, dict(h, ETag='"' + "0" * 32 + '"')), "object_changed"),
        ("Last-Modified differs -> object_changed HOLD", lambda n, b, h: Resp(200, b, dict(h, **{"Last-Modified": "Thu, 27 Nov 2025 00:00:00 GMT"})), "object_changed"),
        ("redirect refused", lambda n, b, h: Resp(301, b"", {"Location": "https://evil.example/"}), "redirect_refused"),
        ("403 stops", lambda n, b, h: Resp(403, b"", {}), "access_refused"),
        ("Content-Length missing stops", lambda n, b, h: Resp(200, b, {k: v for k, v in h.items() if k != "Content-Length"}), "length_mismatch"),
        ("Content-Length wrong stops", lambda n, b, h: Resp(200, b, dict(h, **{"Content-Length": str(len(b) + 5)})), "length_mismatch"),
        ("gzip refused", lambda n, b, h: Resp(200, b, dict(h, **{"Content-Encoding": "gzip"})), "encoding_refused"),
        ("short body stops", lambda n, b, h: Resp(200, b[:-3], h), "short"),
        ("oversize body cut at size + 1", lambda n, b, h: Resp(200, b + b"EXTRA", h), "oversize"),
        ("MD5 mismatch stops", lambda n, b, h: Resp(200, b[:-1] + bytes([b[-1] ^ 1]), h), "md5_mismatch"),
        ("socket timeout stops", lambda n, b, h: Resp(200, b, h, on_read=lambda s: (_ for _ in ()).throw(socket.timeout())), "timeout"),
        ("connection reset stops", lambda n, b, h: Resp(200, b, h, on_read=lambda s: (_ for _ in ()).throw(ConnectionResetError())), "network_error"),
        ("Ctrl-C stops and sets partial aside", lambda n, b, h: Resp(200, b, h, on_read=lambda s: (_ for _ in ()).throw(KeyboardInterrupt())), "interrupted"),
    ]
    for name, ov, expect in cases:
        with tempfile.TemporaryDirectory() as t:
            files = make_fixture(t)
            err, log, out, rows, _, closed = quiet(go, t, files, override=ov)
            oc = outcomes(out)
            ok = err is not None and oc and oc[-1]["result"] == expect and len(log) == 1 and closed and \
                oc[-1]["charged"] == reservation(rows[0]) and \
                not any(x.endswith(".part") for x in os.listdir(out)) and not os.path.exists(os.path.join(out, rows[0]["file"]))
            check(name + " (charged full reservation, closed)", ok)
            err2, log2, *_ = quiet(go, t, files)
            check(name + ": later run holds without a request", err2 and "HOLD" in err2 and log2 == [])

    # --- 3 metadata differing from the retained body; non-TIFF body
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        doc = json.load(open(os.path.join(t, "list.json"))); rows = doc["rows"]
        files["s1_rtc_07C36A_T1_metadata.json"] = b'{"a": 2}'; rows[0]["etag_md5"] = hashlib.md5(b'{"a": 2}').hexdigest()
        save(t, rows)
        err, log, out, *_ = quiet(go, t, files)
        check("metadata differing from the retained body stops", err and outcomes(out)[-1]["result"] == "wrong_content")
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        doc = json.load(open(os.path.join(t, "list.json"))); rows = doc["rows"]
        bad = b"GIF89a" + b"\x00" * 100; files["s1_rtc_07C36A_T1_VV.tif"] = bad
        rows[2]["bytes"] = len(bad); rows[2]["etag_md5"] = hashlib.md5(bad).hexdigest(); save(t, rows)
        err, log, out, *_ = quiet(go, t, files)
        check("non-TIFF body stops", err and outcomes(out)[-1]["result"] == "wrong_content" and len(log) == 3)

    # --- 4 deadlines (GPT R1): late EOF, late headers, late send, late content check, expired run, run expiry
    #     mid-run, trickling body; none may be kept or recorded as verified
    def deadline_case(name, override=None, conn_kw=None, patch_check=None, clock=None):
        with tempfile.TemporaryDirectory() as t:
            files = make_fixture(t)
            clk = clock or Clock()
            old = globals()["check_content"]
            if patch_check:
                globals()["check_content"] = patch_check(clk, old)
            try:
                kw = conn_kw(clk) if conn_kw else None
                err, log, out, rows, timeouts, closed = quiet(go, t, files, override=override and override(clk), clock=clk, conn_kw=kw)
            finally:
                globals()["check_content"] = old
            oc = outcomes(out)
            late = rows[oc[-1]["order"] - 1] if oc else None
            ok = err is not None and oc and oc[-1]["result"] == "deadline" and \
                not os.path.exists(os.path.join(out, late["file"])) and \
                oc[-1]["charged"] == reservation(late) and len(closed) == len(log)
            check(name, ok)
            return oc, timeouts, log

    def adv(clk, to):
        clk.t = to

    oc, _, _ = deadline_case("late EOF (clock passes the deadline on the final empty read) is not kept",
                             override=lambda clk: (lambda n, b, h: Resp(200, b, h, on_eof=lambda: adv(clk, clk.t + 200))))
    check("late EOF is caught at the read itself, before any integrity check", oc[-1]["detail"].startswith("during the body"))
    deadline_case("late response headers are not used",
                  conn_kw=lambda clk: {"on_headers": lambda: adv(clk, clk.t + 200)})
    deadline_case("late send (deadline passes while sending) stops before waiting for headers",
                  conn_kw=lambda clk: {"on_request": lambda: adv(clk, clk.t + 200)})
    deadline_case("late integrity/content check is not kept",
                  patch_check=lambda clk, old: (lambda p, r: (old(p, r), adv(clk, clk.t + 200))[0]))
    oc, timeouts, log = deadline_case(
        "trickling body (one byte per read, 1 s each) stops at the deadline",
        override=lambda clk: (lambda n, b, h: Resp(200, b, h, step=1, on_read=lambda s: adv(clk, clk.t + 1.0))
                              if n.endswith("VV.tif") else Resp(200, b, h)))
    reads = [x for x in timeouts if not isinstance(x, tuple)]
    check("trickle: the late file is request 3 (VV), and reads stopped near the 121 s deadline",
          oc[-1]["order"] == 3 and 100 <= oc[-1]["received"] <= 121)
    check("trickle: every read wait was bounded by the time left (<= 121 s, shrinking)",
          reads and max(reads) <= 121 and reads[-1] <= 2.0)

    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        doc, rows = load_list(os.path.join(t, "list.json"), pinned=None)
        out = os.path.join(t, "out"); os.makedirs(out); log = []
        clk = Clock()
        try:
            fetch_one(rows[0], out, State(out), lambda to: Conn(server_for(files), log, [], []), 10 ** 9, clk.t - 1, clk)
            err = None
        except Stop as e:
            err = str(e)
        check("run deadline already past: no request is made, no intent written",
              err and "no request made" in err and log == [] and State(out).records() == [])

    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        clk = Clock()
        # the run deadline (3,600 s) expires while request 2 is in its body; request 3 must not be sent
        err, log, out, rows, _, _ = quiet(go, t, files, clock=clk,
                                          override=lambda n, b, h: Resp(200, b, h, on_eof=(lambda: adv(clk, clk.t + 3700)) if n.endswith("metadata.xml") else None))
        oc = outcomes(out)
        check("run deadline expiring mid-run: the late file is not kept and no later request is sent",
              err and oc[-1]["result"] == "deadline" and oc[-1]["order"] == 2 and len(log) == 2)

    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        err, log, out, rows, _, closed = quiet(go, t, files, conn_kw={"sock": False})
        oc = outcomes(out)
        check("a connection whose read time can't be bounded stops (charged, closed)",
              err and "can't be bounded" in err and oc[-1]["result"] == "unbounded" and
              oc[-1]["charged"] == reservation(rows[0]) and closed)

    # --- 4b remaining R1 gaps (GPT r2 recheck, R1a/R1b): the bound must stop the operation itself
    class AlarmClock:
        """Fake clock with a fake watchdog: arm() sets a firing time; tick() raises Late the moment the clock
        reaches it, as SIGALRM would interrupt a blocking call."""
        def __init__(self):
            self.t, self.fire_at = 1000.0, None

        def __call__(self):
            return self.t

        def tick(self, dt):
            self.t += dt
            if self.fire_at is not None and self.t >= self.fire_at:
                self.fire_at = None
                raise Late("at the absolute deadline (watchdog)")

    class FakeAlarm:
        def __init__(self, clk):
            self.clk = clk

        def arm(self, seconds):
            if seconds <= 0:
                raise Late("before the watchdog could be armed")
            self.clk.fire_at = self.clk.t + seconds

        def disarm(self):
            self.clk.fire_at = None

    def one_row(deadline_s=121, body=b"II*\x00" + b"x" * 100):
        name = PREFIX + "TEST_VV.tif"
        return {"order": 1, "file": name, "key": "fixture/" + name, "url": f"https://{HOST}/fixture/{name}",
                "kind": "tiff", "bytes": len(body), "etag_md5": hashlib.md5(body).hexdigest(),
                "last_modified": "2025-11-26T20:26:53.000Z", "deadline_s": deadline_s}, body

    def raw_head(r, body):
        return ("HTTP/1.1 200 OK\r\nContent-Length: " + str(len(body)) + "\r\nETag: \"" + r["etag_md5"] +
                "\"\r\nLast-Modified: Wed, 26 Nov 2025 20:26:53 GMT\r\n\r\n").encode()

    class TrickleRaw(io.RawIOBase):
        """One byte per readinto; `pace` is called before each byte (moves a fake clock or sleeps for real)."""
        def __init__(self, data, pace):
            self.data, self.pos, self.pace = data, 0, pace

        def readable(self):
            return True

        def readinto(self, buf):
            if self.pos >= len(self.data):
                return 0
            self.pace(); buf[0] = self.data[self.pos]; self.pos += 1; return 1

    class MemSock:
        def __init__(self, raw):
            self.raw = raw

        def makefile(self, mode):
            return io.BufferedReader(self.raw, buffer_size=65536)

    class RealConn:
        """Memory-only connection whose getresponse runs the real http.client header parser."""
        def __init__(self, raw, log, on_request=None):
            self.raw, self.log, self.on_request, self.sock, self.closed = raw, log, on_request, Sock([]), False

        def request(self, m, path, headers=None):
            if self.on_request:
                self.on_request()
            self.log.append(path)

        def getresponse(self):
            resp = http.client.HTTPResponse(MemSock(self.raw)); resp.begin(); return resp

        def close(self):
            self.closed = True

    # R1a: the journal write or the connection setup uses up the time -> no GET is sent
    for where in ("intent_write", "connection_factory"):
        with tempfile.TemporaryDirectory() as out:
            r, body = one_row(); clk = Clock(); st = State(out); log = []
            if where == "intent_write":
                orig = st.write

                def w(rec, orig=orig):
                    orig(rec)
                    if rec["event"] == "intent":
                        clk.t += 200
                st.write = w

            def factory(left, where=where):
                if where == "connection_factory":
                    clk.t += 200
                return Conn(server_for({r["file"]: body}), log, [], [])
            try:
                fetch_one(r, out, st, factory, 10 ** 9, clk.t + 3600, clk, NullTimer()); e = None
            except Stop as x:
                e = str(x)
            oc = outcomes(out)
            check(f"R1a: time used up during the {where.replace('_', ' ')} -> no GET is sent",
                  e and log == [] and oc[-1]["result"] == "deadline" and "no request made" in oc[-1]["detail"] and
                  not os.path.exists(os.path.join(out, r["file"])))

    # R1b (fake clock, real header parser): headers trickle 1 B/s; the watchdog stops the parse AT 121 s
    with tempfile.TemporaryDirectory() as out:
        r, body = one_row(); clk = AlarmClock(); log = []
        raw = TrickleRaw(raw_head(r, body) + body, lambda: clk.tick(1.0))
        t0 = clk.t
        try:
            fetch_one(r, out, State(out), lambda left: RealConn(raw, log), 10 ** 9, clk.t + 3600, clk, FakeAlarm(clk)); e = None
        except Stop as x:
            e = str(x)
        oc = outcomes(out)
        check("R1b: trickled response headers (1 B/s, real parser) are stopped at the bound: 121 s, 120 of 128 header bytes",
              e and oc[-1]["result"] == "deadline" and "watchdog" in oc[-1]["detail"] and clk.t - t0 == 121.0 and
              raw.pos == 120 and raw.pos < len(raw_head(r, body)) and not os.path.exists(os.path.join(out, r["file"])))

    # R1b (fake clock): a send that blocks past the bound is stopped at the bound
    with tempfile.TemporaryDirectory() as out:
        r, body = one_row(); clk = AlarmClock(); log = []

        def slow_send():
            for _ in range(500):
                clk.tick(1.0)
        try:
            fetch_one(r, out, State(out), lambda left: RealConn(TrickleRaw(b"", lambda: None), log, on_request=slow_send),
                      10 ** 9, clk.t + 3600, clk, FakeAlarm(clk)); e = None
        except Stop as x:
            e = str(x)
        check("R1b: a blocking send is stopped at the bound (fake clock)", e and clk.t - 1000.0 == 121.0 and
              outcomes(out)[-1]["result"] == "deadline")

    # real SIGALRM watchdog (short real-time runs; memory-only, no sockets)
    with tempfile.TemporaryDirectory() as out:
        r, body = one_row(deadline_s=0.3); log = []
        raw = TrickleRaw(raw_head(r, body) + body, lambda: time.sleep(0.01))
        t0 = time.monotonic()
        try:
            fetch_one(r, out, State(out), lambda left: RealConn(raw, log), 10 ** 9, time.monotonic() + 3600,
                      time.monotonic, AlarmTimer()); e = None
        except Stop as x:
            e = str(x)
        el = time.monotonic() - t0
        check(f"real SIGALRM: trickled headers stopped at the 0.3 s bound ({el:.2f} s, {raw.pos} header bytes)",
              e and outcomes(out)[-1]["result"] == "deadline" and el < 0.6 and raw.pos < len(raw_head(r, body)))
        check("real SIGALRM: the timer is off and the handler restored afterwards",
              signal.getitimer(signal.ITIMER_REAL)[0] == 0 and signal.getsignal(signal.SIGALRM) is not AlarmTimer._fire)
    with tempfile.TemporaryDirectory() as out:
        r, body = one_row(deadline_s=0.3); log = []
        t0 = time.monotonic()
        try:
            fetch_one(r, out, State(out), lambda left: RealConn(TrickleRaw(b"", lambda: None), log, on_request=lambda: time.sleep(3)),
                      10 ** 9, time.monotonic() + 3600, time.monotonic, AlarmTimer()); e = None
        except Stop as x:
            e = str(x)
        el = time.monotonic() - t0
        check(f"real SIGALRM: a 3 s blocking send stopped at the 0.3 s bound ({el:.2f} s)",
              e and outcomes(out)[-1]["result"] == "deadline" and el < 0.6)
    t0 = time.monotonic()
    try:
        resolve_bounded(HOST, 443, 0.2, resolver=lambda *a, **k: time.sleep(3)); ok = False
    except Late:
        ok = time.monotonic() - t0 < 0.5
    check("DNS lookup is abandoned at its bound (0.2 s; resolver would take 3 s)", ok)
    with tempfile.TemporaryDirectory() as out:
        r, body = one_row(); log = []
        raw = TrickleRaw(raw_head(r, body) + body, lambda: None)
        h, d = fetch_one(r, out, State(out), lambda left: RealConn(raw, log), 10 ** 9, time.monotonic() + 3600,
                         time.monotonic, AlarmTimer())
        check("ordinary response through the real header parser with the real watchdog: verified, timer off",
              d == r["bytes"] and outcomes(out)[-1]["result"] == "verified" and os.path.exists(os.path.join(out, r["file"])) and
              signal.getitimer(signal.ITIMER_REAL)[0] == 0)
    with tempfile.TemporaryDirectory() as out:
        r, body = one_row(); clk = AlarmClock(); log = []; events = []
        dest = os.path.join(out, r["file"])

        class WatchAlarm(FakeAlarm):
            def disarm(self):
                events.append((os.path.exists(dest + ".part"), os.path.exists(dest))); super().disarm()
        raw = TrickleRaw(raw_head(r, body) + body, lambda: None)
        fetch_one(r, out, State(out), lambda left: RealConn(raw, log), 10 ** 9, clk.t + 3600, clk, WatchAlarm(clk))
        check("the watchdog is switched off after the checks and before the file is published",
              (True, False) in events and events.index((True, False)) < len(events) - 1 and os.path.exists(dest))

    box = {}

    def in_thread():
        try:
            AlarmTimer(); box["r"] = "created"
        except Stop:
            box["r"] = "refused"
    th = threading.Thread(target=in_thread); th.start(); th.join()
    check("the watchdog refuses to run outside the main thread", box.get("r") == "refused")

    # --- 5 accounting (GPT R2): bytes buffered below read1 before a timeout are charged; charge survives resolve
    class TimedRaw(io.RawIOBase):
        def __init__(self, first):
            self.first, self.sent = first, False

        def readable(self):
            return True

        def readinto(self, buf):
            if not self.sent:
                self.sent = True; k = len(self.first); buf[:k] = self.first; return k
            raise TimeoutError("fixture timeout after a buffered partial body")

    class MemorySocket:
        def __init__(self, raw):
            self.raw = raw

        def makefile(self, mode):
            return io.BufferedReader(self.raw, buffer_size=65536)

    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        doc, rows = load_list(os.path.join(t, "list.json"), pinned=None)
        r = rows[2]; body = files[r["file"]]
        head = ("HTTP/1.1 200 OK\r\nContent-Length: " + str(len(body)) + "\r\nETag: \"" + r["etag_md5"] +
                "\"\r\nLast-Modified: Wed, 26 Nov 2025 20:26:53 GMT\r\n\r\n").encode()
        real = http.client.HTTPResponse(MemorySocket(TimedRaw(head + body[:4096]))); real.begin()

        class OneShot(Conn):
            def getresponse(self):
                return real
        out = os.path.join(t, "out"); os.makedirs(out); st = State(out); log = []
        try:
            fetch_one(r, out, st, lambda to: OneShot(None, log, [], []), 10 ** 9, Clock()() + 3600, Clock())
        except Stop:
            pass
        real.fp = None   # the fixture stream is closed; stop the finaliser touching it
        oc = outcomes(out)[-1]
        before = st.status()[3]
        quiet(resolve, rows, out, 3)
        after = st.status()[3]
        check("real HTTPResponse: bytes buffered before a timeout are charged (full reservation), measured received kept",
              oc["result"] == "timeout" and oc["charged"] == reservation(r) and before == reservation(r))
        check("the charge survives --resolve", after == reservation(r))

    # resolve and restart after a failed buffered read; total charged = failed reservation + exact successes
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        first = {"done": False}

        def flaky(n, b, h):
            if n.endswith("VV.tif") and not first["done"]:
                first["done"] = True
                return Resp(200, b, h, on_read=lambda s: (_ for _ in ()).throw(TimeoutError()) if s.pos >= 1000 else None)
            return Resp(200, b, h)
        err, log, out, rows, *_ = quiet(go, t, files, override=flaky)
        quiet(resolve, rows, out, 3)
        err2, log2, *_ = quiet(go, t, files, override=flaky)
        total = State(out).status()[3]
        check("resolve and restart: re-run completes from byte 0; failed attempt stays charged",
              err and err2 is None and len(log2) == 2 and
              total == sum(r["bytes"] for r in rows) + reservation(rows[2]))

    # repeated failures exhaust the ceiling before the next request is sent
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        fail_vv = lambda n, b, h: Resp(200, b, h, on_read=(lambda s: (_ for _ in ()).throw(TimeoutError())) if n.endswith("VV.tif") else None)
        sent = []
        for i in range(4):
            err, log, out, rows, *_ = quiet(go, t, files, override=fail_vv)
            sent.append(len(log))
            if err and "not started" in err:
                break
            quiet(resolve, rows, out, 3)
        doc, rows = load_list(os.path.join(t, "list.json"), pinned=None)
        charged = State(out).status()[3]
        check("repeated failures exhaust the ceiling; the next attempt is not started (no request)",
              err and "not started" in err and sent[-1] == 0 and charged <= doc["transfer_ceiling_bytes"])

    # exact boundary: the oversize-probe byte is part of the reservation
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        doc, rows = load_list(os.path.join(t, "list.json"), pinned=None)
        out = os.path.join(t, "out"); os.makedirs(out); log = []
        r = rows[0]
        try:
            fetch_one(r, out, State(out), lambda to: Conn(server_for(files), log, [], []), r["bytes"], Clock()() + 3600, Clock())
            e1 = None
        except Stop as e:
            e1 = str(e)
        check("budget of exactly the size (no room for the probe byte): not started", e1 and "not started" in e1 and log == [])
        clk = Clock()
        h, d = fetch_one(r, out, State(out), lambda to: Conn(server_for(files), log, [], []), reservation(r), clk.t + 3600, clk)
        check("budget of exactly size + 1: runs and is charged exactly size", d == r["bytes"] and
              outcomes(out)[-1]["charged"] == r["bytes"])
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        err, log, out, rows, *_ = quiet(go, t, files, override=lambda n, b, h: Resp(200, b + b"Z", h))
        oc = outcomes(out)[-1]
        check("oversize probe: reads at most size + 1, charged the reservation",
              oc["result"] == "oversize" and oc["received"] == rows[0]["bytes"] + 1 and oc["charged"] == reservation(rows[0]))

    # --- 6 uncertain intent (crash after the intent): holds; charged its reservation before and after resolve
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        doc, rows = load_list(os.path.join(t, "list.json"), pinned=None)
        out = os.path.join(t, "out"); os.makedirs(out)
        State(out).write({"event": "intent", "order": 1, "file": rows[0]["file"], "url": rows[0]["url"],
                          "bytes": rows[0]["bytes"], "reserved": reservation(rows[0])})
        open(os.path.join(out, rows[0]["file"] + ".part"), "wb").write(b"partial")
        err, log, *_ = quiet(go, t, files)
        check("uncertain intent holds", err and "uncertain" in err and log == [])
        check("uncertain attempt charged its reservation", State(out).status()[3] == reservation(rows[0]))
        quiet(resolve, rows, out, 1)
        check("resolve sets the partial aside and keeps the charge",
              any(".rejected-" in x for x in os.listdir(out)) and State(out).status()[3] == reservation(rows[0]))
        err2, log2, *_ = quiet(go, t, files)
        check("after resolve, re-run completes from byte 0", err2 is None and len(log2) == 4)

    # --- 7 holds and list checks
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        err, log, out, rows, *_ = quiet(go, t, files, override=lambda n, b, h: Resp(200, b, dict(h, ETag='"' + "0" * 32 + '"')))
        try:
            quiet(resolve, rows, out, 1); ok = False
        except Stop:
            ok = True
        check("resolve refuses an object_changed stop", ok)
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        err, log, *_ = quiet(go, t, files, disk=lambda _: 1000)
        check("insufficient disk space stops before any request", err and "disk space" in err and log == [])
    with tempfile.TemporaryDirectory() as t:
        files = make_fixture(t)
        out = os.path.join(t, "out"); os.makedirs(out); open(os.path.join(out, PREFIX + "stray.tif"), "wb").write(b"x")
        err, log, *_ = quiet(go, t, files)
        check("unexpected file holds", err and "unexpected file" in err and log == [])
    with tempfile.TemporaryDirectory() as t:
        make_fixture(t); p = os.path.join(t, "list.json")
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
        doc = json.load(open(p)); doc["rows"][0]["url"] = f"https://{HOST}/{doc['rows'][0]['key']}"
        doc["transfer_ceiling_bytes"] -= 1; json.dump(doc, open(p, "w"))
        try:
            load_list(p, pinned=None); ok = False
        except Stop:
            ok = True
        check("a ceiling that omits a probe byte is refused", ok)

    # --- 8 the real pinned list
    try:
        doc, rows = load_list(DEFAULT_LIST)
        check("real list: pinned sha256, 14 rows, plan 414,752,512 B, ceiling 528,873,443 B",
              len(rows) == 14 and doc["plan_bytes"] == 414_752_512 and doc["transfer_ceiling_bytes"] == 528_873_443)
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
