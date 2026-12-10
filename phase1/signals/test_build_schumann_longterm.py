#!/usr/bin/env python3
"""Tests for phase1/signals/build_schumann_longterm.py (SIGNALS C3 branch preview, 10 Dec 2026).

  SIGNALS_SCHUMANN_SRC=<retained _source-data/signals-schumann/> python3 phase1/signals/test_build_schumann_longterm.py

Expectations are recomputed here from the retained file with this file's own parser (csv module, not the builder's functions):
tokens, identical-month pairs, withheld rows, byte size and pins. Executed failure controls: the builder breaks BREAK=fill-withheld,
BREAK=one-side and BREAK=drop-pair (the pinned pair list no longer matching the source's groups), a copy of the source with one changed
byte, and a wrong MD5 in the export's file list; each must make the build fail. (Rev 1 of this header also promised changed-pair and
new-pair source mutations, which were never performed; corrected per GPT's preview review, 10 Dec 2026.)
"""
import csv, hashlib, io, json, os, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..")
SRC = os.environ["SIGNALS_SCHUMANN_SRC"]
DIR = os.path.join(ROOT, "assets/signals/schumann-longterm")
ASSET = os.path.join(DIR, "nck-f1-1994-2014-monthly-hourly.json")
BUILD = os.path.join(HERE, "build_schumann_longterm.py")
P = 0; F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])

raw = open(ASSET, "rb").read(); D = json.loads(raw)
ok("1 data within the 38,000 B cap (D7)", len(raw) <= 38000, len(raw))
ok("2 no trailing newline, ASCII only", not raw.endswith(b"\n") and all(c < 128 for c in raw))
ok("3 key order", list(D) == ["schema", "source", "quantity", "units", "first", "months", "hours", "withheld_by", "withheld", "values"], list(D))
rows = list(csv.reader(io.StringIO(open(os.path.join(SRC, "NCK_f1_1994-2014.txt"), encoding="ascii").read()), delimiter="\t"))
ok("4 header year/month + 0..23 UT", rows[0][:25] == ["year/month"] + ["%d UT" % h for h in range(24)], rows[0][:3])
months = [r[0] for r in rows[1:]]
ok("5 252 months 1994/01..2014/12 in order", months == ["%04d/%02d" % (y, m) for y in range(1994, 2015) for m in range(1, 13)])
toks = [r[1:25] for r in rows[1:]]
grp = {}
for m, t in zip(months, toks): grp.setdefault(tuple(t), []).append(m.replace("/", "-"))
pairs = sorted(v for v in grp.values() if len(v) > 1)
ok("6 exactly 12 identical month-pairs (independent recount)", len(pairs) == 12 and all(len(p) == 2 for p in pairs), pairs)
paired = {a: b for a, b in pairs} | {b: a for a, b in pairs}
ok("7 withheld list = both members of every pair, each naming its partner", D["withheld"] == sorted(({"month": m, "pair": p} for m, p in paired.items()), key=lambda w: w["month"]))
wm = set(paired)
for i, (m, t) in enumerate(zip(months, toks)):
    key = m.replace("/", "-"); row = D["values"][i]
    if key in wm:
        ok(f"8 {key}: withheld row is 24 nulls (not zero, not interpolated)", row == [None] * 24, row[:3])
    else:
        ok(f"9 {key}: every value equals its source token", len(row) == 24 and all(isinstance(v, float) and v == float(x) for v, x in zip(row, t)), row[:3])
shown = [v for row in D["values"] for v in row if v is not None]
ok("10 228 months and 5,472 values shown", sum(1 for r in D["values"] if r[0] is not None) == 228 and len(shown) == 5472)
ok("11 shown values within 7.747-8.044 Hz", min(shown) == 7.747 and max(shown) == 8.044)
S = json.load(open(os.path.join(DIR, "SOURCE.json")))
ok("12 SOURCE.json pins the data file", S["assets"]["data"] == {"file": "nck-f1-1994-2014-monthly-hourly.json", "bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest()})
mod = open(os.path.join(ROOT, "signals-schumann-longterm.js")).read()
ok("13 module carries the same pin", json.dumps(["nck-f1-1994-2014-monthly-hourly.json", len(raw), hashlib.sha256(raw).hexdigest()], separators=(",", ":")) in mod)
env = dict(os.environ)
r = subprocess.run([sys.executable, "-I", BUILD, DIR, "--check", "--module", os.path.join(ROOT, "signals-schumann-longterm.js")], capture_output=True, text=True, env=env)
ok("14 --check: committed bytes equal a rebuild", r.returncode == 0, r.stdout + r.stderr)
for b in ("fill-withheld", "one-side", "drop-pair"):
    t = tempfile.mkdtemp(); r = subprocess.run([sys.executable, "-I", BUILD, t], capture_output=True, text=True, env=dict(env, BREAK=b)); shutil.rmtree(t)
    ok(f"15 BREAK={b} makes the build fail", r.returncode != 0, r.stdout + r.stderr)


def tampered(edit):
    t = tempfile.mkdtemp(); shutil.copy(os.path.join(SRC, "zenodo-13220677-export.json"), t)
    data = bytearray(open(os.path.join(SRC, "NCK_f1_1994-2014.txt"), "rb").read()); edit(data, t)
    open(os.path.join(t, "NCK_f1_1994-2014.txt"), "wb").write(data)
    o = tempfile.mkdtemp(); r = subprocess.run([sys.executable, "-I", BUILD, o], capture_output=True, text=True, env=dict(env, SIGNALS_SCHUMANN_SRC=t))
    shutil.rmtree(t); shutil.rmtree(o); return r


def flip(data, t): data[-40] = data[-40] ^ 1
r = tampered(flip); ok("16 one changed byte in the source: build fails (pin)", r.returncode != 0 and "sha256" in r.stderr, r.stderr)


def bad_md5(data, t):
    p = os.path.join(t, "zenodo-13220677-export.json"); s = open(p).read().replace("32a11369a58ad42a5848176b6d11211d", "0" * 32); open(p, "w").write(s)
r = tampered(bad_md5); ok("17 wrong MD5 in the export's file list: build fails", r.returncode != 0, r.stderr)
print(f"build_schumann_longterm tests: {P} passed, {F} failed")
sys.exit(1 if F else 0)
