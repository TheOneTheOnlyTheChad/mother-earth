#!/usr/bin/env python3
"""Tests for build_s1pair.py (C7 radar preview, 15 Dec 2026).
  SIGNALS_S1_SRC=<acquired files> python phase1/signals/test_build_s1pair.py
1. --check: a rebuild from the acquired files is byte-identical to the committed assets and the module's builder block.
2. Every BREAK in build_s1pair.BREAKS must make the build (or its --check) fail.
3. Static: SOURCE.json pins equal the files; frozen ranges; q80; the A1 kernel and run pins named."""
import hashlib, json, os, subprocess, sys
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
B = os.path.join(ROOT, "phase1/signals/build_s1pair.py"); OUT = os.path.join(ROOT, "assets/signals/s1pair"); MOD = os.path.join(ROOT, "signals-s1pair.js")
sys.path.insert(0, os.path.dirname(B)); import build_s1pair as bs
ok = bad = 0
def check(name, cond, info=""):
    global ok, bad
    if cond: ok += 1
    else: bad += 1; print("FAIL", name, str(info)[:300])
run = lambda env: subprocess.run([sys.executable, B, OUT, "--check", "--module", MOD], capture_output=True, text=True, env=env)
r = run(dict(os.environ)); check("1 --check byte-identical (assets and module block)", r.returncode == 0 and "check OK" in r.stdout, r.stderr[-300:])
for b in bs.BREAKS:
    r = run(dict(os.environ, BREAK=b)); check(f"2 BREAK {b} fails", r.returncode != 0, r.stdout[-200:])
S = json.load(open(os.path.join(OUT, "SOURCE.json")))
check("3a SOURCE.json pins equal the files", all(hashlib.sha256(open(os.path.join(OUT, f), "rb").read()).hexdigest() == a["sha256"] and os.path.getsize(os.path.join(OUT, f)) == a["bytes"] for f, a in S["assets"].items()))
check("3b frozen ranges and q80", S["ranges_db"] == {"vv": [-23.72, 1.98], "vh": [-45.07, -7.06]} and S["encoder"]["webp_quality"] == 80)
check("3c A1 script and run pinned", S["a1_script_sha256"] == bs.A1_SHA and S["a1_run_sha256"] == bs.A1RUN_SHA)
print(f"test_build_s1pair: {ok} passed, {bad} failed"); sys.exit(1 if bad else 0)
