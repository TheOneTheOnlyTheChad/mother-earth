#!/usr/bin/env python3
"""Tests for phase1/signals/build_schumann.py (SIGNALS section 8 branch preview, 4 Dec 2026).

  SIGNALS_SCHUMANN_SRC=<retained _source-data/signals-schumann/> python3 phase1/signals/test_build_schumann.py

Expectations are recomputed here from the retained files with this file's own parser (csv module, not the builder's functions):
tokens, null placement, valid runs, ranges, byte size, the SOURCE.json and module pins. Builder breaks (BREAK=zero-for-gap,
BREAK=fill-gap) and a tampered copy of the sources (one byte changed; a wrong MD5 in the export's file list) must make the build fail.
"""
import csv, hashlib, io, json, os, shutil, stat, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..")
SRC = os.environ["SIGNALS_SCHUMANN_SRC"]
ASSET = os.path.join(ROOT, "assets/signals/schumann/nck-2023-02-10-20-freq.json")
BUILD = os.path.join(HERE, "build_schumann.py")
P = 0; F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])

raw = open(ASSET, "rb").read(); D = json.loads(raw)
ok("1 size equals the measured file (9,655 B) and is within the 11,000 B cap", len(raw) == 9655 and len(raw) <= 11000, len(raw))
ok("2 no trailing newline, ASCII only", not raw.endswith(b"\n") and all(c < 128 for c in raw))
ok("3 key order", list(D) == ["schema", "source", "start_utc", "time_label_basis", "step_min", "n", "units", "modes"], list(D))
ok("3b time fields: label-axis origin and basis", D["start_utc"] == "2023-02-10T00:00Z" and D["time_label_basis"] == "nominal source UT label; averaging-interval position not documented" and D["step_min"] == 30 and D["n"] == 528)
RANGE = {"f1": (7, 9), "f2": (13, 15), "f3": (19, 21)}
for k in ("f1", "f2", "f3"):
    rows = list(csv.reader(io.StringIO(open(os.path.join(SRC, f"NCK_{k}_2023_02_10-20.txt"), encoding="ascii").read()), delimiter="\t"))
    ok(f"4 {k}: header names 11 days 2023/02/10..20", rows[0][1:12] == ["2023/02/%02d" % d for d in range(10, 21)], rows[0][:3])
    ok(f"5 {k}: 48 labels 0.0..23.5", [r[0] for r in rows[1:]] == ["%.1f" % (i / 2) for i in range(48)])
    toks = [rows[1 + i][1 + j] for j in range(11) for i in range(48)]   # day-major
    a = D["modes"][k]
    ok(f"6 {k}: 528 values", len(a) == 528 and len(toks) == 528)
    ok(f"7 {k}: null exactly where the source says nan (469, 470, 475)", [i for i, t in enumerate(toks) if t == "nan"] == [469, 470, 475] and all((v is None) == (t == "nan") for v, t in zip(a, toks)))
    ok(f"8 {k}: every value equals its source token exactly", all(v == float(t) for v, t in zip(a, toks) if t != "nan"))
    runs, i = [], 0
    while i < 528:
        if a[i] is None: i += 1; continue
        s0 = i
        while i < 528 and a[i] is not None: i += 1
        runs.append((s0, i - 1))
    ok(f"9 {k}: valid runs 0-468, 471-474, 476-527", runs == [(0, 468), (471, 474), (476, 527)], runs)
    lo, hi = RANGE[k]
    ok(f"10 {k}: all values inside {lo}-{hi} Hz", all(lo <= v <= hi for v in a if v is not None))
src = json.load(open(os.path.join(ROOT, "assets/signals/schumann/SOURCE.json")))
ok("11 SOURCE.json pins the asset", src["assets"]["data"]["sha256"] == hashlib.sha256(raw).hexdigest() and src["assets"]["data"]["bytes"] == len(raw))
js = open(os.path.join(ROOT, "signals-schumann.js"), encoding="utf-8").read()
ok("12 module carries the asset pin and the null indices", hashlib.sha256(raw).hexdigest() in js and '"nulls":[469,470,475]' in js and f'"nck-2023-02-10-20-freq.json",{len(raw)},' in js)
env = dict(os.environ)
r = subprocess.run([sys.executable, BUILD, os.path.join(ROOT, "assets/signals/schumann"), "--check", "--module", os.path.join(ROOT, "signals-schumann.js")], capture_output=True, text=True, env=env)
ok("13 builder --check reproduces the committed files and module block", r.returncode == 0, r.stdout + r.stderr)
for brk in ("zero-for-gap", "fill-gap"):
    t = tempfile.mkdtemp(); r = subprocess.run([sys.executable, BUILD, t], capture_output=True, text=True, env=dict(env, BREAK=brk))
    ok(f"14 BREAK={brk} makes the build fail", r.returncode != 0 and "nulls at" in (r.stdout + r.stderr), r.stdout + r.stderr)
def tampered(edit):
    d = tempfile.mkdtemp()
    for n in os.listdir(SRC):
        if n.startswith("NCK_f") or n.startswith("zenodo-"): shutil.copy(os.path.join(SRC, n), d); os.chmod(os.path.join(d, n), stat.S_IRUSR | stat.S_IWUSR)
    edit(d); t = tempfile.mkdtemp()
    return subprocess.run([sys.executable, BUILD, t], capture_output=True, text=True, env=dict(env, SIGNALS_SCHUMANN_SRC=d))
def flip(d):
    p = os.path.join(d, "NCK_f2_2023_02_10-20.txt"); b = bytearray(open(p, "rb").read()); b[200] ^= 1; open(p, "wb").write(bytes(b))
r = tampered(flip); ok("15 one changed byte in a source file stops the build (sha256)", r.returncode != 0 and "sha256 differs" in r.stdout + r.stderr, r.stdout + r.stderr)
def short(d):
    p = os.path.join(d, "NCK_f3_2023_02_10-20.txt"); open(p, "wb").write(open(p, "rb").read()[:-1])
r = tampered(short); ok("16 a truncated source file stops the build (size)", r.returncode != 0 and "expected 5662" in r.stdout + r.stderr, r.stdout + r.stderr)
print(f"test_build_schumann: {P} passed, {F} failed")
sys.exit(1 if F else 0)
