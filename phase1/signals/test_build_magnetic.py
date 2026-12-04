#!/usr/bin/env python3
"""Tests for phase1/signals/build_magnetic.py (SIGNALS section 9 branch preview, 4 Dec 2026).

  SIGNALS_MAGNETIC_SRC=<retained _source-data/signals-magnetic/> python3 phase1/signals/test_build_magnetic.py

Expectations are recomputed here from the retained raw file with this file's own reader (fixed IAGA-2002 column positions and exact
fractions, not the builder's whitespace split and Decimal): every one of the 12,960 X/Y/Z values decoded from the committed asset, the
summaries, the H-minimum index, the 600 nT fit, identity, size and pins; no fourth-column values anywhere. Fixture copies (with
SIGNALS_MAGNETIC_FIXTURE=1, which skips the size/sha pin and refuses to write into assets/) must fail on: a sentinel value, a missing
minute, a duplicated minute, a value finer than 0.1 nT, a quasi-definitive header, a different observatory, a sentinel in the fourth
column. The pinned build must fail on a tampered or truncated source. Builder breaks (no-sentinel, swap-xy, absolute,
header-unchecked) must make these tests fail.
"""
import hashlib, json, math, os, shutil, subprocess, sys, tempfile
from fractions import Fraction

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..")
SRC = os.environ["SIGNALS_MAGNETIC_SRC"]
NAME = "HER_20240510_3d_min_definitive.iaga2002.txt"
ASSET = os.path.join(ROOT, "assets/signals/magnetic/her-2024-05-10-12-min.json")
BUILD = os.path.join(HERE, "build_magnetic.py")
BREAK = os.environ.get("BREAK", "")
P = 0; F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])

raw_src = open(os.path.join(SRC, NAME), "rb").read()
ok("0 retained source: 308,637 B, sha256 39a4fe09...6376", len(raw_src) == 308637 and hashlib.sha256(raw_src).hexdigest() == "39a4fe09eb6810da6b8b8d14176ea467dc7144afc3802c0273f0c91b77b96376")
lines = [l for l in raw_src.decode("ascii").split("\n") if l[:2] == "20"]
# fixed columns (IAGA-2002 data record): date 0-10, time 11-23, DOY 24-27, then four 10-character fields from column 30 (0-based)
def field(l, j): return l[30 + 10 * j: 40 + 10 * j].strip()
SRCV = {c: [int(Fraction(field(l, j)) * 10) for l in lines] for j, c in enumerate("xyz")}
ok("1 source parsed by fixed columns: 4,320 records, each X/Y/Z an exact multiple of 0.1 nT",
   len(lines) == 4320 and all(Fraction(field(l, j)) * 10 == int(Fraction(field(l, j)) * 10) for l in lines for j in range(3)))

if BREAK:   # run the builder with the break into a scratch folder and test that output instead of the committed asset
    tmp = tempfile.mkdtemp(); r = subprocess.run([sys.executable, "-I", BUILD, tmp], env={**os.environ, "BREAK": BREAK}, capture_output=True, text=True)
    print("BREAK", BREAK, "builder exit", r.returncode, (r.stdout + r.stderr).strip()[-160:])
    ASSET = os.path.join(tmp, "her-2024-05-10-12-min.json")
    if r.returncode != 0: ok("B builder output exists under the break", False, "builder refused"); print(f"test_build_magnetic: {P} passed, {F} failed (BREAK {BREAK})"); sys.exit(1)

raw = open(ASSET, "rb").read(); D = json.loads(raw)
ok("2 size within the 42,000 B cap (D9); no trailing newline; ASCII", len(raw) <= 42000 and not raw.endswith(b"\n") and all(c < 128 for c in raw), len(raw))
ok("3 key order", list(D) == ["schema", "source", "interval", "cadence_s", "units", "encoding", "n", "components", "position", "summary", "x", "y", "z"], list(D))
ok("4 identity: HER, definitive, CC BY-NC 4.0, raw sha, request with publicationState=definitive",
   D["schema"] == "me-signals-magnetic-1" and D["source"]["observatory"] == "HER" and D["source"]["state"] == "definitive" and D["source"]["licence"] == "CC-BY-NC-4.0"
   and D["source"]["raw_sha256"] == hashlib.sha256(raw_src).hexdigest() and "publicationState=definitive" in D["source"]["request"] and "dataStartDate=2024-05-10&dataDuration=3" in D["source"]["request"])
ok("5 interval, cadence, units, encoding, count", D["interval"] == ["2024-05-10T00:00Z", "2024-05-12T23:59Z"] and D["cadence_s"] == 60 and D["units"] == "nT" and D["encoding"] == "delta-int-0.1nT" and D["n"] == 4320)
ok("6 position as in the file header", D["position"] == {"lat": -34.425, "lon": 19.225, "elev_m": 26, "basis": "as reported in the provider's file header"})
ok("7 no fourth-column field or values (G) in the asset", not any(k in D for k in ("g", "G", "f", "F", "herg")) and b"25173" not in raw)
dec = {}
for c in "xyz":
    a = D[c]
    ok(f"8 {c}: 4,320 entries, all plain integers", len(a) == 4320 and all(type(v) is int for v in a), len(a))
    s, out = 0, []
    for v in a: s += v; out.append(s)
    dec[c] = out
    bad = [i for i in range(4320) if out[i] != SRCV[c][i]]
    ok(f"9 {c}: decoded values equal the source at all 4,320 minutes", not bad, bad[:3])
    ok(f"10 {c}: summary = first, last, min, max of the source", D["summary"][c] == [SRCV[c][0], SRCV[c][-1], min(SRCV[c]), max(SRCV[c])], D["summary"][c])
    lo = math.floor(((min(SRCV[c]) + max(SRCV[c])) / 2 - 3000) / 100) * 100
    ok(f"11 {c}: range fits the 600 nT window [{lo}, {lo + 6000}] (0.1 nT units)", lo <= min(SRCV[c]) and max(SRCV[c]) <= lo + 6000)
H2 = [SRCV["x"][i] ** 2 + SRCV["y"][i] ** 2 for i in range(4320)]
hmin = H2.index(min(H2))
ok("12 H minimum at index 1591 (11 May 2024 02:31 UTC), H = 10434.75 nT", hmin == 1591 and lines[hmin].startswith("2024-05-11 02:31") and abs(math.sqrt(H2[hmin]) / 10 - 10434.745) < 0.001, (hmin, math.sqrt(H2[hmin]) / 10))
ok("13 known extremes: X min 9217.4 at 11 May 02:36; Z max -22631.0", min(SRCV["x"]) == 92174 and lines[SRCV["x"].index(92174)].startswith("2024-05-11 02:36") and max(SRCV["z"]) == -226310)
if not BREAK:
    S = json.load(open(os.path.join(ROOT, "assets/signals/magnetic/SOURCE.json")))
    ok("14 SOURCE.json pins the asset (bytes, sha256) and the raw file", S["assets"]["data"] == {"file": "her-2024-05-10-12-min.json", "bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest()}
       and S["input"]["file"]["sha256"] == hashlib.sha256(raw_src).hexdigest() and S["selection"]["lowest_h_index"] == 1591)
    ok("15 SOURCE.json carries the R2 state wording and the credit", "not included in the currently listed IRDS 2020 DOI" in S["input"]["state"] and "not separately verified" in S["input"]["state"]
       and S["input"]["credit"].startswith("The results presented rely on the data collected at Hermanus."))
    js = open(os.path.join(ROOT, "signals-magnetic.js"), encoding="utf-8").read()
    ok("16 module pins the asset", f'"her-2024-05-10-12-min.json",{len(raw)},"{hashlib.sha256(raw).hexdigest()}"' in js)
    env = {**os.environ}; r = subprocess.run([sys.executable, "-I", BUILD, os.path.join(ROOT, "assets/signals/magnetic"), "--check", "--module", os.path.join(ROOT, "signals-magnetic.js")], env=env, capture_output=True, text=True)
    ok("17 builder --check: byte-identical rebuild and module block", r.returncode == 0 and "OK 2 files identical" in r.stdout, r.stdout + r.stderr)

# fixtures: modified copies must make the builder fail (fixture mode skips the size/sha pin only)
def run_fixture(edit, fixture=True):
    d = tempfile.mkdtemp(); out = tempfile.mkdtemp()
    try:
        txt = raw_src.decode("ascii"); txt = edit(txt)
        open(os.path.join(d, NAME), "wb").write(txt.encode("ascii"))
        env = {**os.environ, "SIGNALS_MAGNETIC_SRC": d}; env.pop("BREAK", None)
        if BREAK: env["BREAK"] = BREAK
        if fixture: env["SIGNALS_MAGNETIC_FIXTURE"] = "1"
        r = subprocess.run([sys.executable, "-I", BUILD, out], env=env, capture_output=True, text=True)
        return r.returncode, (r.stdout + r.stderr).strip()
    finally:
        shutil.rmtree(d); shutil.rmtree(out)
rc, msg = run_fixture(lambda t: t)
ok("18 control: an unmodified copy builds in fixture mode", rc == 0, msg)
L1020 = lines[1020]
for name, edit, want in [
    ("a sentinel X value (99999.00)", lambda t: t.replace(L1020, L1020[:30] + "  99999.00" + L1020[40:]), "sentinel"),
    ("a sentinel Z value (88888.00)", lambda t: t.replace(L1020, L1020[:50] + "  88888.00" + L1020[60:]), "sentinel"),
    ("a sentinel in the fourth column", lambda t: t.replace(L1020, L1020[:60] + "  99999.00"), "sentinel"),
    ("a missing minute", lambda t: t.replace(L1020 + "\n", ""), "records"),
    ("a duplicated minute (replacing the next)", lambda t: t.replace(lines[1021], L1020), "time"),
    ("a value finer than 0.1 nT", lambda t: t.replace(L1020, L1020[:30] + "   9600.85" + L1020[40:]), "finer"),
    ("header Data Type Quasi-definitive", lambda t: t.replace(" Data Type              Definitive  ", " Data Type              Quasi-definitive  ", 1), "header"),
    ("header IAGA Code HBK", lambda t: t.replace(" IAGA Code              HER ", " IAGA Code              HBK ", 1), "header"),
    ("header Reported HDZF", lambda t: t.replace(" Reported               XYZG", " Reported               HDZF", 1), "header")]:
    rc, msg = run_fixture(edit)
    ok(f"19 fixture: {name} fails the build", rc != 0 and want in msg.lower(), msg[-160:])
for name, edit in [("one byte changed", lambda t: t.replace("9638.80", "9638.90", 1)), ("truncated", lambda t: t[:-500])]:
    rc, msg = run_fixture(edit, fixture=False)
    ok(f"20 pinned build: a {name} source is refused", rc != 0 and ("sha256" in msg or "expected 308637" in msg), msg[-160:])

print(f"test_build_magnetic: {P} passed, {F} failed" + (f" (BREAK {BREAK})" if BREAK else ""))
sys.exit(1 if F else 0)
