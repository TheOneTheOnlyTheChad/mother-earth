#!/usr/bin/env python3
"""SIGNALS C7: fetch the pinned Sentinel-2C L2A files (tile 34HBH, 25 Nov 2025) from the Copernicus Data Space
Ecosystem (CDSE), one file at a time, verifying every byte against ESA's published checksums.

DRAFT FOR REVIEW. Running it needs GPT's review and Chad's acquisition go.

Who runs it: Chad, in his own Mac Terminal (the Mac's own Python 3; standard library only). Files are written
straight to the private Mac folder (default ~/Documents/Mother Earth/_source-data/signals-sentinel2-c7/): no
browser, no save prompts, so it can be left running.
What it needs: his CDSE username and password (and a 2FA code if his account has 2FA), typed ONCE PER INVOCATION
at this program's local prompt. They are used once to obtain a short-lived access token, then dropped; they are
never printed, logged or saved. The access and refresh tokens are kept in memory only and refreshed as needed.

Modes (exactly one):
  --dry-run          list what each stage would fetch; no network
  --pilot            fetch ONLY the pilot file (order 1: southern SCL_20m.jp2, 205,483 B), verify, stop
  --remaining        after the verified pilot and Chad's separate go: batches 1, 2, 3, 4 in order (43 files,
                     206,137,574 B) under ONE login, stopping at the first failure or hold
  --batch N          fetch only batch N (1..4), e.g. to continue after a stop; earlier stages must be complete
  --verify           re-hash every present file against the provider checksums; no network
  --resolve ORDER    Chad's decision on an uncertain outcome: record it as resolved and set any partial file aside
                     (renamed .rejected-<time>); nothing is fetched. The file can then be fetched again by its stage
  --self-test        offline tests of the failure paths; no network, no credentials

Safety rules built in:
  * Only the 44 pinned Set A files in acquisition-list.json (its sha256 is pinned below) are ever requested.
  * HTTPS only, to an allowlist: identity.dataspace.copernicus.eu (token), download/zipper.dataspace.copernicus.eu
    (files). Redirects are followed by hand (at most 3), only to allowlisted hosts; the Authorization header is sent
    only to the two file hosts.
  * One connection, one file at a time; a batch stops at its first failure; nothing is ever re-fetched automatically.
  * Write-ahead: an "intent" record is written and fsync'ed before each request; an "outcome" record after. An intent
    with no outcome on a later start is an UNCERTAIN outcome: the program reports it and stops until Chad decides.
  * Each body streams to <name>.part with a hard ceiling of the pinned size; more bytes abort the transfer. The file
    is kept only if its size is exact and its hash equals ESA's value (SHA3-256 for every file except manifest.safe,
    which is MD5 against CDSE's STAC); otherwise it is renamed <name>.rejected-<time> for inspection and never used.
  * Transfer verification and manifest validation are separate. After each manifest.safe transfer is verified, every
    pinned SHA3-256 for that product is checked against ESA's own manifest and the result is journalled. A mismatch
    is a persistent HOLD: every later run stops before asking for credentials.
  * Before asking for credentials or requesting anything, every run reconciles the folder with the journal: each file
    recorded as verified must still exist with the exact size and ESA's hash; any retained manifest is re-validated;
    a file present without a verified record is a hold. Nothing missing or altered is re-fetched automatically.
  * No other file of a product is requested until that product's manifest is validated (the pilot excepted: it is
    checked against CDSE's STAC value and re-checked against the manifest when that arrives).
"""
import argparse, getpass, hashlib, http.client, json, os, socket, ssl, sys, time, urllib.parse
from datetime import datetime, timezone

LIST_SHA256 = "d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712"
DEFAULT_LIST = os.path.join(os.path.dirname(os.path.abspath(__file__)), "c7-acquisition-list.json")
DEFAULT_OUT = os.path.expanduser("~/Documents/Mother Earth/_source-data/signals-sentinel2-c7")
TOKEN_HOST = "identity.dataspace.copernicus.eu"
TOKEN_PATH = "/auth/realms/CDSE/protocol/openid-connect/token"
FILE_HOSTS = {"download.dataspace.copernicus.eu", "zipper.dataspace.copernicus.eu"}
MAX_REDIRECTS, TIMEOUT_S, CHUNK = 3, 60, 1 << 20


class Stop(Exception):
    """A failure that ends the run; its message never contains a credential or token."""


def utc():
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%fZ")


# ---------- the pinned list ----------
def load_list(path):
    raw = open(path, "rb").read()
    if hashlib.sha256(raw).hexdigest() != LIST_SHA256:
        raise Stop(f"acquisition list {path} is not the reviewed one (sha256 mismatch)")
    rows = [r for r in json.loads(raw)["rows"] if r["set"] == "A"]
    if len(rows) != 44 or sorted(r["order"] for r in rows) != list(range(1, 45)):
        raise Stop("acquisition list does not hold exactly the 44 ordered Set A files")
    for r in rows:
        u = urllib.parse.urlsplit(r["node_url"])
        if u.scheme != "https" or u.hostname != "download.dataspace.copernicus.eu" or not u.path.endswith("/$value"):
            raise Stop(f"order {r['order']}: unexpected URL")
        alg, _, val = r["provider_checksum"].split(" ")[0].partition(":")
        if alg not in ("md5", "sha3-256") or len(val) not in (32, 64):
            raise Stop(f"order {r['order']}: unexpected provider checksum")
        r["alg"], r["ck"] = alg, val
    return sorted(rows, key=lambda r: r["order"])


def batches(rows):
    b = {"pilot": [1]}
    meta = [r["order"] for r in rows if r["order"] != 1 and ("/QI_DATA/" in r["path"] or r["path"].endswith((".xml", ".safe")))]
    img = lambda prod, bands: [r["order"] for r in rows if r["order"] != 1 and r["product"] == prod and "/IMG_DATA/" in r["path"]
                               and any(f"_{x}_20m.jp2" in r["path"] for x in bands)]
    b[1] = meta
    b[2] = img("S", ["B02", "B03", "B04", "B8A", "B11", "B12", "SCL"])
    b[3] = img("N", ["B02", "B03", "B04"])
    b[4] = img("N", ["B8A", "B11", "B12", "SCL"])
    allx = sorted(sum((b[k] for k in ("pilot", 1, 2, 3, 4)), []))
    if allx != list(range(1, 45)):
        raise Stop("batches do not partition the 44 files exactly once")
    return b


def local_path(out, r):
    return os.path.join(out, r["path"])          # mirrors the SAFE layout; product name is the first component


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

    def uncertain(self):
        open_ = {}
        for rec in self.records():
            if rec["event"] == "intent":
                open_[rec["order"]] = rec
            elif rec["event"] in ("outcome", "resolved"):
                open_.pop(rec["order"], None)
        return sorted(open_)

    def verified(self):
        return {rec["order"] for rec in self.records() if rec["event"] == "outcome" and rec["result"] == "verified"}

    def manifest_failures(self):
        last = {}
        for rec in self.records():
            if rec["event"] == "manifest_check":
                last[rec["product"]] = rec["result"]
        return sorted(p for p, res in last.items() if res != "valid")


# ---------- HTTP ----------
class Token:
    """Holds the access/refresh tokens in memory only. repr() and str() never show them."""
    def __init__(self, conn_factory):
        self._f, self._a, self._r, self._exp = conn_factory, None, None, 0.0

    def __repr__(self):
        return "<Token: redacted>"

    def _post(self, form):
        body = urllib.parse.urlencode(form).encode()
        c = self._f(TOKEN_HOST)
        try:
            c.request("POST", TOKEN_PATH, body=body, headers={"Content-Type": "application/x-www-form-urlencoded"})
            resp = c.getresponse(); data = resp.read(65536)
        finally:
            c.close()
        if resp.status != 200:
            if form.get("grant_type") == "refresh_token":
                raise Stop(f"the CDSE sign-in session ended during the run (HTTP {resp.status}); verified files are kept; "
                           "run the same command again to continue")
            raise Stop(f"CDSE sign-in was refused (HTTP {resp.status}); check the username, password or 2FA code")
        j = json.loads(data)
        self._a, self._r = j["access_token"], j.get("refresh_token", self._r)
        self._exp = time.monotonic() + float(j.get("expires_in", 600))

    def login(self, username, password, totp):
        form = {"client_id": "cdse-public", "grant_type": "password", "username": username, "password": password}
        if totp:
            form["totp"] = totp
        self._post(form)

    def header(self):
        if time.monotonic() > self._exp - 60:
            if not self._r:
                raise Stop("access token expired and no refresh token is available")
            self._post({"client_id": "cdse-public", "grant_type": "refresh_token", "refresh_token": self._r})
        return "Bearer " + self._a

    def forget(self):
        self._a = self._r = None


def https_conn(host):
    return http.client.HTTPSConnection(host, timeout=TIMEOUT_S, context=ssl.create_default_context())


def fetch_one(r, out, state, token, conn_factory=https_conn):
    """Fetch and verify one pinned file. Returns 'verified' or raises Stop (after writing an outcome)."""
    dest = local_path(out, r); part = dest + ".part"
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if os.path.exists(part):
        raise Stop(f"order {r['order']}: a leftover {os.path.basename(part)} exists; inspect it before continuing")
    state.write({"event": "intent", "order": r["order"], "path": r["path"], "url": r["node_url"], "bytes": r["bytes"]})
    h = hashlib.md5() if r["alg"] == "md5" else hashlib.sha3_256()
    n, result, detail = 0, None, ""
    try:
        url = r["node_url"]
        for hop in range(MAX_REDIRECTS + 1):
            u = urllib.parse.urlsplit(url)
            if u.scheme != "https" or u.hostname not in FILE_HOSTS:
                result, detail = "refused_redirect", str(u.hostname)
                raise Stop(f"order {r['order']}: refused redirect to a host outside the allowlist ({u.hostname})")
            c = conn_factory(u.hostname)
            path = u.path + ("?" + u.query if u.query else "")
            c.request("GET", path, headers={"Authorization": token.header(), "Accept-Encoding": "identity"})
            resp = c.getresponse()
            if resp.status in (301, 302, 303, 307, 308):
                url = urllib.parse.urljoin(url, resp.getheader("Location") or ""); resp.read(0); c.close(); continue
            break
        else:
            result, detail = "too_many_redirects", ""
            raise Stop(f"order {r['order']}: too many redirects")
        if resp.status != 200:
            result, detail = "http_error", f"HTTP {resp.status}"; c.close()
            raise Stop(f"order {r['order']}: {detail}")
        clen = resp.getheader("Content-Length")
        if clen is not None and int(clen) != r["bytes"]:
            result, detail = "size_announced_wrong", f"Content-Length {clen}"; c.close()
            raise Stop(f"order {r['order']}: server announced {clen} B, pinned {r['bytes']} B")
        with open(part, "wb") as f:
            while True:
                chunk = resp.read(CHUNK)
                if not chunk:
                    break
                n += len(chunk)
                if n > r["bytes"]:
                    result, detail = "oversize", f">{r['bytes']} B"
                    raise Stop(f"order {r['order']}: body exceeded the pinned {r['bytes']} B; transfer aborted")
                h.update(chunk); f.write(chunk)
            f.flush(); os.fsync(f.fileno())
        c.close()
        if n != r["bytes"]:
            result, detail = "short", f"{n} B"
            raise Stop(f"order {r['order']}: received {n} B, pinned {r['bytes']} B")
        if h.hexdigest() != r["ck"]:
            result, detail = "hash_mismatch", h.hexdigest()
            raise Stop(f"order {r['order']}: {r['alg']} does not match ESA's value")
        os.replace(part, dest)
        result = "verified"
        return result
    except (socket.timeout, TimeoutError) as e:
        result, detail = "timeout", f"after {n} B"
        raise Stop(f"order {r['order']}: timed out after {n} B; not retried")
    except OSError as e:
        if result is None:
            result, detail = "network_error", type(e).__name__
        raise Stop(f"order {r['order']}: network error ({type(e).__name__}); not retried")
    finally:
        if result is not None and result != "verified" and os.path.exists(part):
            os.replace(part, f"{dest}.rejected-{int(time.time())}")
        if result is not None:
            state.write({"event": "outcome", "order": r["order"], "result": result, "received": n, "detail": detail})


def check_manifest(r, rows, out):
    """After a verified manifest.safe: every pinned SHA3-256 for that product must equal ESA's manifest value."""
    txt = open(local_path(out, r), encoding="utf-8").read()
    prod = r["product"]; bad = []
    for x in rows:
        if x["product"] != prod or x["alg"] != "sha3-256":
            continue
        rel = x["path"].split("/", 1)[1]
        i = txt.find('href="./' + rel + '"')
        if i < 0:
            bad.append(f"{rel}: not in manifest"); continue
        j = txt.find("<checksum", i); k = txt.find(">", j) + 1; e = txt.find("</checksum>", k)
        if txt[k:e].strip().lower() != x["ck"]:
            bad.append(f"{rel}: manifest value differs")
    if bad:
        raise Stop(f"manifest.safe of product {prod} disagrees with the pinned list: " + "; ".join(bad[:5]))


def verify_present(rows, out):
    lines, missing = [], 0
    for r in rows:
        p = local_path(out, r)
        if not os.path.exists(p):
            missing += 1; continue
        h = hashlib.md5() if r["alg"] == "md5" else hashlib.sha3_256()
        s = hashlib.sha256()
        with open(p, "rb") as f:
            for chunk in iter(lambda: f.read(CHUNK), b""):
                h.update(chunk); s.update(chunk)
        ok = h.hexdigest() == r["ck"] and os.path.getsize(p) == r["bytes"]
        print(f"{'OK ' if ok else 'BAD'} {r['order']:2d} {r['path']}")
        if not ok:
            raise Stop(f"order {r['order']}: present file does not match ESA's value")
        lines.append(f"{s.hexdigest()}  {r['path']}")
    with open(os.path.join(out, "SHA256SUMS"), "w") as f:
        f.write("\n".join(lines) + ("\n" if lines else ""))
    with open(os.path.join(out, "provider-checksums.txt"), "w") as f:
        f.write("".join(f"{r['alg']}:{r['ck']}  {r['path']}\n" for r in rows))
    print(f"{len(lines)} verified, {missing} not present")


def resolve(rows, out, order):
    st = State(out)
    if order not in st.uncertain():
        raise Stop(f"order {order} has no uncertain outcome to resolve")
    r = next(x for x in rows if x["order"] == order); part = local_path(out, r) + ".part"
    moved = os.path.exists(part)
    if moved:
        os.replace(part, f"{local_path(out, r)}.rejected-{int(time.time())}")
    st.write({"event": "resolved", "order": order, "partial_set_aside": moved})
    print(f"order {order} resolved; partial file set aside: {moved}")


def file_matches(out, r):
    p = local_path(out, r)
    if not os.path.exists(p):
        return False, "is missing"
    if os.path.getsize(p) != r["bytes"]:
        return False, f"has {os.path.getsize(p)} B, pinned {r['bytes']} B"
    h = hashlib.md5() if r["alg"] == "md5" else hashlib.sha3_256()
    with open(p, "rb") as f:
        for chunk in iter(lambda: f.read(CHUNK), b""):
            h.update(chunk)
    return (True, "") if h.hexdigest() == r["ck"] else (False, "no longer matches ESA's checksum")


def manifest_row(rows, prod):
    return next(r for r in rows if r["product"] == prod and r["path"].endswith("/manifest.safe"))


def validate_manifest(m, rows, out, state):
    """Product-manifest validation, journalled separately from the transfer outcome. A mismatch is a lasting hold."""
    try:
        check_manifest(m, rows, out)
    except Stop as e:
        state.write({"event": "manifest_check", "product": m["product"], "order": m["order"], "result": "mismatch",
                     "detail": str(e)[:300]})
        raise Stop(f"HOLD: {e}. Recorded; every later run stops here until this is reviewed")
    state.write({"event": "manifest_check", "product": m["product"], "order": m["order"], "result": "valid"})


def reconcile(rows, out, state, need):
    """Runs before any prompt or request. Returns (done, validated_products) or raises Stop (a hold)."""
    bad = state.manifest_failures()
    if bad:
        raise Stop(f"HOLD: manifest validation failed earlier for product(s) {bad}; nothing runs until it is reviewed")
    journal = state.verified(); done = set()
    for r in rows:
        if r["order"] in journal:
            ok, why = file_matches(out, r)
            if not ok:
                raise Stop(f"HOLD: order {r['order']} ({r['path'].split('/')[-1]}) was recorded as verified but {why}; "
                           "it is not re-fetched automatically")
            done.add(r["order"])
        elif os.path.exists(local_path(out, r)):
            raise Stop(f"HOLD: order {r['order']} is present without a verified record; inspect it before continuing")
    missing = sorted(set(need) - done)
    if missing:
        raise Stop(f"earlier stage(s) not complete: order(s) {missing[:8]}{'…' if len(missing) > 8 else ''} not verified; "
                   "run them first")
    validated = set()
    for prod in ("S", "N"):
        m = manifest_row(rows, prod)
        if m["order"] in done:
            validate_manifest(m, rows, out, state)
            validated.add(prod)
    return done, validated


def run(stages, rows, out, conn_factory=https_conn, ask=None):
    stages = list(stages)
    os.makedirs(out, exist_ok=True); state = State(out)
    unc = state.uncertain()
    if unc:
        raise Stop(f"uncertain outcome for order(s) {unc} from an earlier run; nothing will be fetched until Chad decides "
                   f"(inspect, then --resolve ORDER)")
    b = batches(rows); seq = ["pilot", 1, 2, 3, 4]
    need = sorted(sum((b[k] for k in seq[:seq.index(stages[0])]), []))
    done, validated = reconcile(rows, out, state, need)
    plan = [(st, [r for r in rows if r["order"] in b[st] and r["order"] not in done]) for st in stages]
    todo = sum((len(x) for _, x in plan), 0)
    if not todo:
        print("nothing to fetch: these stages are already verified"); return
    total = sum(r["bytes"] for _, x in plan for r in x)
    print(f"stage(s) {', '.join(map(str, stages))}: {todo} file(s), {total:,} B, one at a time, saved to {out}")
    ask = ask or (lambda: (input("CDSE username (email): ").strip(), getpass.getpass("CDSE password (not shown): "),
                           input("2FA code (press Enter if none): ").strip()))
    user, pw, totp = ask()
    token = Token(conn_factory)
    try:
        token.login(user, pw, totp)
    finally:
        user = pw = totp = None          # drop the credentials as soon as the token exists
    try:
        for st, rs in plan:
            if rs:
                print(f"stage {st}: {len(rs)} file(s)")
            for r in rs:
                is_manifest = r["path"].endswith("/manifest.safe")
                if not is_manifest and r["order"] != 1 and r["product"] not in validated:
                    raise Stop(f"HOLD: order {r['order']} needs product {r['product']}'s manifest validated first")
                print(f"  {r['order']:2d} {r['path'].split('/')[-1]} ({r['bytes']:,} B) ...", end=" ", flush=True)
                fetch_one(r, out, state, token, conn_factory)
                print("verified")
                if is_manifest:
                    validate_manifest(r, rows, out, state)
                    validated.add(r["product"])
                    print(f"     manifest of product {r['product']} validated against the pinned list")
            if rs:
                print(f"stage {st} complete")
    finally:
        token.forget()
    if stages == ["pilot"]:
        print("pilot verified; stopping here as designed")


# ---------- offline self-test (no network, no credentials) ----------
def self_test():
    import tempfile, io
    rows = [{"order": i, "set": "A", "product": "S", "path": f"P.SAFE/GRANULE/g/f{i}.jp2", "bytes": 10,
             "alg": "sha3-256", "ck": hashlib.sha3_256(b"0123456789").hexdigest(),
             "node_url": f"https://download.dataspace.copernicus.eu/x{i}/$value"} for i in range(1, 3)]

    class Resp:
        def __init__(s, status, body=b"", headers=None):
            s.status, s._b, s._h = status, io.BytesIO(body), headers or {}
        def read(s, n=-1): return s._b.read(n) if n else b""
        def getheader(s, k, d=None): return s._h.get(k, d)

    def factory(script):
        calls = []
        class C:
            def __init__(s, host): s.host = host; calls.append(host)
            def request(s, m, p, body=None, headers=None):
                s.last = (m, p, headers or {})
                if s.host != TOKEN_HOST and "Authorization" not in (headers or {}): raise AssertionError("no auth")
            def getresponse(s):
                if s.host == TOKEN_HOST:
                    return Resp(200, json.dumps({"access_token": "A", "refresh_token": "R", "expires_in": 600}).encode())
                return script.pop(0)
            def close(s): pass
        return C, calls

    ok_body = b"0123456789"
    cases = {
        "verified": ([Resp(200, ok_body, {"Content-Length": "10"})], "verified"),
        "short": ([Resp(200, b"01234", {})], "short"),
        "oversize": ([Resp(200, b"0123456789AB", {})], "oversize"),
        "hash": ([Resp(200, b"abcdefghij", {})], "hash_mismatch"),
        "http": ([Resp(401)], "http_error"),
        "bad_redirect": ([Resp(302, b"", {"Location": "https://evil.example/x"})], "refused_redirect"),
        "ok_redirect": ([Resp(307, b"", {"Location": "https://zipper.dataspace.copernicus.eu/y"}), Resp(200, ok_body)], "verified"),
    }
    fails = 0
    for name, (script, want) in cases.items():
        d = tempfile.mkdtemp(); st = State(d); C, calls = factory(list(script))
        tok = Token(C); tok.login("u", "p", "")
        got = None
        try:
            got = fetch_one(rows[0], d, st, tok, C)
        except Stop as e:
            recs = [x for x in st.records() if x["event"] == "outcome"]
            got = recs[-1]["result"] if recs else None
            if "A" in str(e).split() or "Bearer" in str(e):
                print("FAIL token leaked into a message:", name); fails += 1
        final = os.path.exists(local_path(d, rows[0]))
        good = (got == want) and (final == (want == "verified")) and not os.path.exists(local_path(d, rows[0]) + ".part")
        if name == "bad_redirect":
            good = good and "evil.example" not in calls
        print(f"{'pass' if good else 'FAIL'} {name}: outcome={got} kept={final}")
        fails += 0 if good else 1
    # uncertain outcome: an intent with no outcome stops the next run before any request
    d = tempfile.mkdtemp(); st = State(d); st.write({"event": "intent", "order": 1, "path": "p", "url": "u", "bytes": 10})
    try:
        b = {"pilot": [1], 1: [2], 2: [], 3: [], 4: []}
        unc = st.uncertain(); good = unc == [1]
    except Exception:
        good = False
    print(f"{'pass' if good else 'FAIL'} uncertain-outcome detected: {unc}"); fails += 0 if good else 1
    # run() refuses to start while an outcome is uncertain, before asking for credentials
    asked = []
    try:
        run(["pilot"], rows, d, conn_factory=None, ask=lambda: asked.append(1) or ("u", "p", ""))
        good = False
    except Stop as e:
        good = "uncertain" in str(e) and not asked
    print(f"{'pass' if good else 'FAIL'} run refuses while uncertain, before any prompt"); fails += 0 if good else 1
    # resolve sets the partial aside and clears the uncertainty
    os.makedirs(os.path.dirname(local_path(d, rows[0])), exist_ok=True)
    open(local_path(d, rows[0]) + ".part", "wb").write(b"01")
    resolve(rows, d, 1)
    good = st.uncertain() == [] and not os.path.exists(local_path(d, rows[0]) + ".part")
    print(f"{'pass' if good else 'FAIL'} resolve clears the uncertain record and sets the partial aside"); fails += 0 if good else 1
    # repr of the token never shows it
    C, _ = factory([]); t = Token(C); t.login("u", "p", "")
    good = "A" not in repr(t) and "R" not in repr(t).replace("redacted", "")
    print(f"{'pass' if good else 'FAIL'} token repr redacted"); fails += 0 if good else 1
    fails += self_test_flow()
    print("self-test:", "PASS" if not fails else f"{fails} FAILED")
    return fails


def self_test_flow():
    """Whole-run control flow on a synthetic copy of the real 44-file list (tiny bodies; no network)."""
    import tempfile, io, shutil
    real = load_list(DEFAULT_LIST)

    def fixture(bad_manifest=None):
        rows = [dict(r) for r in real]; bodies = {}
        for r in rows:
            if r["alg"] == "sha3-256":
                body = f"body-{r['order']}".encode() * 3
                r["bytes"], r["ck"] = len(body), hashlib.sha3_256(body).hexdigest(); bodies[r["order"]] = body
        for prod in ("S", "N"):
            m = manifest_row(rows, prod); objs = []
            for r in rows:
                if r["product"] == prod and r["alg"] == "sha3-256":
                    ck = r["ck"].upper() if prod != bad_manifest or r["order"] == 1 else "00" * 32
                    objs.append(f'<dataObject ID="x"><byteStream><fileLocation locatorType="URL" href="./'
                                f'{r["path"].split("/", 1)[1]}"/><checksum checksumName="SHA3-256">{ck}</checksum>'
                                f'</byteStream></dataObject>')
            body = ("<xfdu>" + "".join(objs) + "</xfdu>").encode()
            m["bytes"], m["ck"] = len(body), hashlib.md5(body).hexdigest(); bodies[m["order"]] = body
        by_path = {urllib.parse.urlsplit(r["node_url"]).path: r["order"] for r in rows}
        return rows, bodies, by_path

    class Resp:
        def __init__(s, status, body=b"", headers=None):
            s.status, s._b, s._h = status, io.BytesIO(body), headers or {}
        def read(s, n=-1): return s._b.read(n) if n else b""
        def getheader(s, k, d=None): return s._h.get(k, d)

    def net(bodies, by_path, log, fail_at=None, expires=600):
        class C:
            def __init__(s, host): s.host = host
            def request(s, m, p, body=None, headers=None):
                s.p, s.body = p, body
                if s.host != TOKEN_HOST:
                    log["files"].append(by_path[p])
            def getresponse(s):
                if s.host == TOKEN_HOST:
                    kind = "refresh" if b"refresh_token" in s.body else "login"; log[kind] += 1
                    return Resp(200, json.dumps({"access_token": "A", "refresh_token": "R", "expires_in": expires}).encode())
                o = by_path[s.p]
                if fail_at is not None and o == fail_at:
                    raise ConnectionResetError("fixture")
                return Resp(200, bodies[o], {"Content-Length": str(len(bodies[o]))})
            def close(s): pass
        return C

    def go(stages, rows, out, C, log):
        try:
            run(stages, rows, out, conn_factory=C, ask=lambda: (log.__setitem__("asks", log["asks"] + 1), ("u", "p", ""))[1])
            return None
        except Stop as e:
            return str(e)

    newlog = lambda: {"files": [], "login": 0, "refresh": 0, "asks": 0}
    fails = 0

    def check(name, cond):
        nonlocal fails
        print(f"{'pass' if cond else 'FAIL'} {name}"); fails += 0 if cond else 1

    # F1 pilot alone, then remaining under ONE login with in-memory refreshes
    rows, bodies, bp = fixture(); out = tempfile.mkdtemp(); st = State(out)
    l1 = newlog(); r1 = go(["pilot"], rows, out, net(bodies, bp, l1), l1)
    check("F1a pilot fetches only order 1 and stops", r1 is None and l1["files"] == [1] and l1["asks"] == 1)
    l2 = newlog(); r2 = go([1, 2, 3, 4], rows, out, net(bodies, bp, l2, expires=30), l2)
    check("F1b remaining: 43 files, one prompt, one login, token refreshed in memory",
          r2 is None and sorted(l2["files"]) == list(range(2, 45)) and l2["asks"] == 1 and l2["login"] == 1 and l2["refresh"] > 0)
    check("F1c every file verified and both manifests validated", st.verified() == set(range(1, 45)) and st.manifest_failures() == [])
    l3 = newlog(); r3 = go([1, 2, 3, 4], rows, out, net(bodies, bp, l3), l3)
    check("F1d rerun after completion: re-verifies, no prompt, no request", r3 is None and l3["asks"] == 0 and l3["files"] == [])

    # F2 remaining before the pilot: stops before any prompt or request
    rows, bodies, bp = fixture(); out = tempfile.mkdtemp()
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
    check("F2 remaining without a verified pilot stops before prompt/request", r and "not complete" in r and l["asks"] == 0 and not l["files"])

    # F3 southern manifest disagrees: persistent hold across restarts
    rows, bodies, bp = fixture(bad_manifest="S"); out = tempfile.mkdtemp(); st = State(out)
    go(["pilot"], rows, out, net(bodies, bp, newlog()), newlog())
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
    check("F3a S manifest mismatch stops right after the manifest, nothing more requested",
          r and "HOLD" in r and l["files"] == [manifest_row(rows, "S")["order"]] and st.manifest_failures() == ["S"])
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
    check("F3b restart: held before any prompt or request", r and "HOLD" in r and l["asks"] == 0 and not l["files"])
    l = newlog(); r = go([2], rows, out, net(bodies, bp, l), l)
    check("F3c a later single batch is held too", r and "HOLD" in r and l["asks"] == 0 and not l["files"])

    # F4 previously verified file missing / altered: hold before prompt, never re-fetched
    for kind in ("missing", "altered"):
        rows, bodies, bp = fixture(); out = tempfile.mkdtemp()
        go(["pilot"], rows, out, net(bodies, bp, newlog()), newlog())
        p = local_path(out, rows[0])
        if kind == "missing":
            os.remove(p)
        else:
            open(p, "ab").write(b"x")
        l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
        check(f"F4 verified pilot {kind}: hold before prompt/request", r and "HOLD" in r and l["asks"] == 0 and not l["files"])

    # F5 retained manifest altered after validation: hold on resume
    rows, bodies, bp = fixture(); out = tempfile.mkdtemp()
    go(["pilot"], rows, out, net(bodies, bp, newlog()), newlog())
    l = newlog(); go([1], rows, out, net(bodies, bp, l, fail_at=manifest_row(rows, "N")["order"] + 1), l)
    open(local_path(out, manifest_row(rows, "S")), "ab").write(b" ")
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
    check("F5 altered retained manifest: hold before prompt/request", r and "HOLD" in r and l["asks"] == 0 and not l["files"])

    # F6 network failure mid-run: stop; next run resumes from the failed file after reconciling, one prompt
    rows, bodies, bp = fixture(); out = tempfile.mkdtemp(); st = State(out)
    go(["pilot"], rows, out, net(bodies, bp, newlog()), newlog())
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l, fail_at=10), l)
    got = set(st.verified())
    check("F6a failure stops the run at that file", r and "network error" in r and l["files"][-1] == 10 and 10 not in got)
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
    check("F6b explicit rerun: no verified file requested again, finishes, one prompt",
          r is None and l["files"][0] == 10 and not (set(l["files"]) & got) and l["asks"] == 1 and st.verified() == set(range(1, 45)))

    # F7 a file present without a verified record: hold
    rows, bodies, bp = fixture(); out = tempfile.mkdtemp()
    go(["pilot"], rows, out, net(bodies, bp, newlog()), newlog())
    p = local_path(out, rows[5]); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "wb").write(b"stray")
    l = newlog(); r = go([1, 2, 3, 4], rows, out, net(bodies, bp, l), l)
    check("F7 unrecorded file present: hold before prompt/request", r and "HOLD" in r and l["asks"] == 0 and not l["files"])
    return fails


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--dry-run", action="store_true"); g.add_argument("--pilot", action="store_true")
    g.add_argument("--batch", type=int, choices=[1, 2, 3, 4]); g.add_argument("--verify", action="store_true")
    g.add_argument("--remaining", action="store_true")
    g.add_argument("--self-test", action="store_true"); g.add_argument("--resolve", type=int, metavar="ORDER")
    ap.add_argument("--list", default=DEFAULT_LIST); ap.add_argument("--out", default=DEFAULT_OUT)
    a = ap.parse_args()
    try:
        if a.self_test:
            sys.exit(1 if self_test() else 0)
        rows = load_list(a.list)
        if a.dry_run:
            b = batches(rows)
            for k in ("pilot", 1, 2, 3, 4):
                rs = [r for r in rows if r["order"] in b[k]]
                print(f"stage {k}: {len(rs)} file(s), {sum(r['bytes'] for r in rs):,} B")
                for r in rs:
                    print(f"   {r['order']:2d} {r['bytes']:>12,} B  {r['path']}")
            return
        if a.verify:
            verify_present(rows, a.out); return
        if a.resolve is not None:
            resolve(rows, a.out, a.resolve); return
        run(["pilot"] if a.pilot else [1, 2, 3, 4] if a.remaining else [a.batch], rows, a.out)
    except Stop as e:
        print(f"\nSTOPPED: {e}", file=sys.stderr); sys.exit(2)
    except KeyboardInterrupt:
        print("\nSTOPPED by you; any file in progress is recorded as uncertain", file=sys.stderr); sys.exit(130)


if __name__ == "__main__":
    main()
