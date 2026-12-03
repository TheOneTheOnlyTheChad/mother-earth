#!/usr/bin/env python3
"""Tests for build_landsat.py (SIGNALS section 1). Needs the retained sample:
  SIGNALS_LANDSAT_SRC=<_source-data/signals-landsat/> python3 phase1/signals/test_build_landsat.py
Checks (BREAK stqa-positive is defined in the builder but not run: no ST_QA value is 0 in this crop, so it cannot change any output): --check is byte-identical with the module block; every BREAK makes the build or --check fail; the builder's SHA-512 pins equal
the filed evidence pins; independent recomputation of a few contract numbers from the committed assets."""
import json, os, re, subprocess, sys
import numpy as np
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
B = os.path.join(ROOT, "phase1/signals/build_landsat.py"); OUT = os.path.join(ROOT, "assets/signals/landsat")
P = 0; F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])
def run(env_extra=None):
    env = dict(os.environ, **(env_extra or {}))
    return subprocess.run([sys.executable, B, OUT, "--check", "--module", os.path.join(ROOT, "signals-landsat.js")], env=env, capture_output=True, text=True)

r = run(); ok("check passes", r.returncode == 0, r.stdout + r.stderr)
for brk in ["l1-constants", "ignore-dn0", "mean-only", "drop-edge", "sat-any-band", "aerosol-validity", "no-aerosol-caution"]:
    r = run({"BREAK": brk}); ok(f"BREAK {brk} fails", r.returncode != 0, r.stdout[-200:])
# pins equal the filed evidence
ev = open(os.path.join(ROOT, "reviews/evidence/2026-12-03-signals-section1-assessment/source-SHA512-usgs-pins.txt")).read()
pins = dict((l.split()[1].split("_T1_")[1], l.split()[0]) for l in ev.splitlines() if l and not l.startswith("#"))
src = open(B).read(); block = src[src.index("PIN512 = {"):src.index("}", src.index("PIN512 = {"))]
built = dict(re.findall(r'"([A-Za-z0-9_.]+)": "([0-9a-f]{128})"', block))
ok("builder pins equal evidence pins (12)", built == pins and len(built) == 12, (len(built), len(pins)))
# independent numbers from the committed assets
S = json.load(open(os.path.join(OUT, "SOURCE.json")))
for v, n in {"natural": 17975, "nir": 17948, "swir": 17991, "thermal": 17938}.items():
    a = np.array(Image.open(os.path.join(OUT, f"{v}-60m.webp")).convert("RGBA"))[..., 3]
    ok(f"{v} alpha-0 cells = assessment count {n}", int((a == 0).sum()) == n == S["excluded_cells"][v])
    ok(f"{v} 826 x 1138", a.shape == (1138, 826))
ov = np.array(Image.open(os.path.join(OUT, "aerosol-high-60m.png"))); ok("aerosol overlay cells 58,996", int(ov.sum()) == 58996, int(ov.sum()))
rs = np.array(Image.open(os.path.join(OUT, "reasons-60m.png")))
ok("reasons classes", sorted(np.unique(rs).tolist()) == [0, 1, 2, 3, 5] and int((rs == 2).sum()) == 9297 and int((rs == 3).sum()) == 8602, np.unique(rs, return_counts=True))
PL = json.load(open(os.path.join(OUT, "places.json")))["places"]
mp = [p for p in PL if p["place"].startswith("Mitchells")][0]
ok("Mitchells Plain high, cautioned, marked", mp["aerosol_byte"] == 224 and mp["aerosol_level"] == "high" and mp["optical_caution"] and mp["cell_marked"])
ok("scene rows/cols as in assessment", [(p["scene_row"], p["scene_col"]) for p in PL] == [(1449, 3489), (1220, 3329), (2123, 4245), (1308, 3517), (1718, 4143), (2888, 3793), (1540, 3560), (1973, 3687)])
print(f"test_build_landsat: {P} passed, {F} failed"); sys.exit(1 if F else 0)
