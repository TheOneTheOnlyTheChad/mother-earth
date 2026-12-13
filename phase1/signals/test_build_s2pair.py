#!/usr/bin/env python3
"""Builder test for SIGNALS C7 (build_s2pair.py): synthetic fixtures (assessment rev 2.3 §3.5) on the pure core, then, when
SIGNALS_S2_SRC is set, a byte-for-byte --check of the committed assets and module block against the 44 retained files.
  [BREAK=<name>] [SIGNALS_S2_SRC=...] python3 phase1/signals/test_build_s2pair.py
Exit 0 only if every check passes. Each BREAK in build_s2pair.BREAKS must make this test fail (break sweep)."""
import json, os, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.normpath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, HERE)
import build_s2pair as B

ok = bad = 0
def check(name, cond):
    global ok, bad
    if cond: ok += 1
    else: bad += 1; print("FAIL", name)

h, w = 6, 6                                    # children; 2 x 2 display cells
def product(dn=2000):
    p = {"dn": {b: np.full((h, w), dn, np.uint16) for b in B.BANDS}, "dfok": {b: np.ones((h, w), bool) for b in B.BANDS},
         "q": {b: {i: np.zeros((h, w), bool) for i in range(1, 9)} for b in B.BANDS}, "scl": np.full((h, w), 4, np.uint8),
         "off": {b: -1000.0 for b in B.BANDS}, "quant": 10000.0}
    return p
def pair(): return {"N": product(2000), "S": product(3000)}
def nodata(p, rows):                           # a datastrip edge: rows with DN 0, DETFOO 0, SCL 0
    for b in B.BANDS: p["dn"][b][rows] = 0; p["dfok"][b][rows] = False
    p["scl"][rows] = 0
def reasons(P, v):
    src = B.source_map(P); r, mk = B.child_reasons(v, src, P); return src, r, mk, B.to60(r, mk)

# F1 one excluded child (cloud) in an otherwise valid cell -> the cell excluded with that reason
P = pair(); P["N"]["scl"][1, 1] = 9; src, r, mk, (c, m) = reasons(P, "natural")
check("F1 cloud child excludes its 60 m cell", c[0, 0] == 4 and c[0, 1] == 0 and c[1, 0] == 0)
# F2 a child with no acquired product -> 'not acquired'; the rest of the cell does not rescue it
P = pair(); P["N"]["dfok"]["B8A"][4, 4] = False; P["S"]["dfok"]["B8A"][4, 4] = False
src, r, mk, (c, m) = reasons(P, "natural")
check("F2 straddling cell, one child not acquired -> excluded 'not acquired'", src[4, 4] == 0 and c[1, 1] == 1)
# guard: the 8-neighbours of a nodata cell are not acquired-valid in that product
P = pair(); nodata(P["N"], slice(4, 6)); src = B.source_map(P)
check("guard: N's row next to its nodata comes from S", (src[3] == 2).all() and (src[:3] == 1).all() and (src[4:] == 2).all())
# F3 overlap, N cloud and S clear -> N selected and excluded (S never used); SCL never chooses the source
P = pair(); P["N"]["scl"][0:3, 0:3] = 8; src, r, mk, (c, m) = reasons(P, "natural")
check("F3 N cloud stands (source N, cell excluded as cloud)", (src[0:3, 0:3] == 1).all() and c[0, 0] == 4)
# F4 source-stack consistency: N not acquired-valid (B02 DN 0) -> every view band from S, never a per-band fallback to N
P = pair(); P["N"]["dn"]["B02"][0:3, 3:6] = 0; P["N"]["dn"]["B04"][0:3, 3:6] = 2500
src = B.source_map(P); r, mk = B.child_reasons("natural", src, P); cell, _ = B.to60(r, mk); rgba = B.view_rgba("natural", src, P, cell)
want = B.to8(np.array([(3000 - 1000) / 10000.0]), 0.0, 0.30)[0]
check("F4 all bands from the source product", (src[0:3, 3:6] == 2).all() and rgba[0, 1, 0] == want)
# F5 SCL 0 on a child whose bands are nonzero and acquired -> excluded as not acquired, never opaque
P = pair(); P["N"]["scl"][2, 2] = 0; src, r, mk, (c, m) = reasons(P, "natural")
check("F5 SCL 0 child -> not acquired", c[0, 0] == 1)
# F6 an SCL value of 12 or 255 stops the build
for code in (12, 255):
    try: B.check_scl(np.array([[4, code]], np.uint8), "fixture"); stopped = False
    except SystemExit: stopped = True
    check(f"F6 SCL {code} stops the build", stopped)
# F7 QUALIT layer 3 at one 10 m pixel of a B03 child -> N not acquired-valid there; S (acquired-valid) supplies it
P = pair(); q10 = np.zeros((2 * h, 2 * w), bool); q10[1, 1] = True; P["N"]["q"]["B03"][3] = B.reduce10(q10)
src = B.source_map(P); check("F7 QUALIT 3 (one 10 m pixel) -> source falls to S", src[0, 0] == 2 and (src.ravel()[1:] == 1).all())
P = pair(); P["N"]["q"]["B03"][3][0, 0] = True; P["S"]["q"]["B03"][3][0, 0] = True; src = B.source_map(P)
check("F7b QUALIT 3 in both -> no source", src[0, 0] == 0)
# F8 layer 7 in B11 of the source -> excluded in SWIR (cross-talk), shown in natural and NIR
P = pair(); P["N"]["q"]["B11"][7][5, 0] = True
c = {v: reasons(P, v)[3][0] for v in B.VIEWS}
check("F8 QUALIT 7 in B11 -> SWIR only", c["swir"][1, 0] == 3 and c["natural"][1, 0] == 0 and c["nir"][1, 0] == 0)
check("F8b source map unchanged by QUALIT 5-8", (B.source_map(P) == 1).all())
# F9 layer 8 at one of the four 10 m pixels of a B02 child -> excluded in natural (any-of-four), NIR untouched
P = pair(); q10 = np.zeros((2 * h, 2 * w), bool); q10[0, 7] = True; P["N"]["q"]["B02"][8] = B.reduce10(q10)
c = {v: reasons(P, v)[3][0] for v in B.VIEWS}
check("F9 QUALIT 8 one 10 m pixel -> natural excluded (saturated/defective)", c["natural"][0, 1] == 2 and c["nir"][0, 1] == 0)
# F10 QUALIT 5 read from the source product only
P = pair(); P["S"]["q"]["B12"][5][0, 0] = True; P["N"]["q"]["B12"][5][3, 3] = True
c = reasons(P, "swir")[3][0]
check("F10 QUALIT from the source product only", c[0, 0] == 0 and c[1, 1] == 2)
# F11 marks: SCL 2 or 7 marked, not excluded; reason precedence pinned
P = pair(); P["N"]["scl"][0, 0] = 7; src, r, mk, (c, m) = reasons(P, "natural")
check("F11 SCL 7 marked, shown", c[0, 0] == 0 and m[0, 0])
P = pair(); P["N"]["scl"][0, 0] = 3; P["N"]["scl"][0, 1] = 10; P["N"]["q"]["B04"][7][1, 0] = True
check("F11b precedence: cross-talk > cloud shadow > cirrus", reasons(P, "natural")[3][0][0, 0] == 3)
P = pair(); P["N"]["scl"][0, 0] = 11; P["N"]["scl"][0, 1] = 1
check("F11c precedence: saturated/defective > snow", reasons(P, "natural")[3][0][0, 0] == 2)
P = pair(); P["N"]["scl"][0, 0] = 10; check("F11d thin cirrus excluded", reasons(P, "natural")[3][0][0, 0] == 6)
P = pair(); P["N"]["scl"][0, 0] = 3; check("F11e cloud shadow excluded", reasons(P, "natural")[3][0][0, 0] == 5)
P = pair(); P["N"]["dn"]["B04"][0, 0] = 65535; check("F11f DN 65535 in a view band -> saturated", reasons(P, "natural")[3][0][0, 0] == 2)
# F12 granule kept: S fills where N is not acquired
P = pair(); nodata(P["N"], slice(3, 6)); src = B.source_map(P); check("F12 S supplies the south", (src[4:] == 2).all())
# F13 scaling: offset applied once, stretch, round-half-even; mean of nine children
P = pair()
for b in B.BANDS: P["N"]["dn"][b][:] = 1450   # 0.045 -> 0.045/0.30*255 = 38.25 -> 38
src = B.source_map(P); cell = np.zeros((2, 2), np.uint8); rgba = B.view_rgba("natural", src, P, cell)
check("F13 offset once (DN 1450 -> 0.045 -> 38)", int(rgba[0, 0, 0]) == 38)
P = pair(); P["N"]["dn"]["B04"][0:3, 0:3] = np.array([[1000, 1000, 1000], [1000, 1000, 1000], [1000, 1000, 1000 + 9 * 350]])
rgba = B.view_rgba("natural", B.source_map(P), P, np.zeros((2, 2), np.uint8))
check("F13b mean of nine reflectances (0.035 -> 29.75 -> 30)", int(rgba[0, 0, 0]) == 30)
check("F13c round-half-even (127.5 -> 128, 2.5 -> 2)", int(B.to8(np.array([0.5]), 0, 1)[0]) == 128 and int(B.to8(np.array([2.5 / 255]), 0, 1)[0]) == 2)
# F14 any-of-nine aggregation
r = np.zeros((3, 3), np.uint8); r[2, 2] = 5; cell, _ = B.to60(r, np.zeros((3, 3), bool))
check("F14 one of nine excluded -> cell excluded", cell[0, 0] == 5)
# F15 any-of-four reduction of 10 m flags
a = np.zeros((2, 2), bool); a[1, 0] = True; check("F15 any-of-four", B.reduce10(a)[0, 0])
# F16 boundary: exact round trip; anything but a single north-over-south split holds
s = np.ones((9, 4), np.uint8); s[5:, 0] = 2; s[4:, 1] = 2; s[7:, 2] = 2; s[6:, 3] = 2
e = B.boundary_encode(s); check("F16 boundary round trip", B.boundary_decode(e) == [5, 4, 7, 6])
s2 = s.copy(); s2[1, 0] = 2
try: B.boundary_encode(s2); held = False
except SystemExit: held = True
check("F16b island holds", held)
# F17 registration sign convention (known translated fixture) and the inconclusive path (textureless pair)
rng = np.random.default_rng(7)
from scipy import ndimage
ref = ndimage.gaussian_filter(rng.standard_normal((128, 128)), 2.0)
wins = []
for k in range(5):
    mov = np.roll(ref, (0, 2), axis=(0, 1)); sub, ratio, inlag = B.pc_window(ref, mov, 3)
    wins.append({"dy": float(sub[0]), "dx": float(sub[1]), "peak_ratio": float(ratio), "in_lag": inlag})
sm = B.summarise(wins, 30)
check("F17 content displaced 2 px east needs a 60 m west correction", sm.get("result") == "measured" and abs(sm["correction_east_m"] + 60) <= 3 and abs(sm["correction_north_m"]) <= 3)   # window bias ~0.05 px
flat = [B.pc_window(np.full((64, 64), 0.1) + 1e-9 * rng.standard_normal((64, 64)), np.full((64, 64), 0.1) + 1e-9 * rng.standard_normal((64, 64)), 3) for _ in range(5)]
sm = B.summarise([{"dy": float(s_[0]), "dx": float(s_[1]), "peak_ratio": float(r_), "in_lag": l_} for s_, r_, l_ in flat], 30)
check("F17b textureless pair -> inconclusive", sm["result"] == "inconclusive")
# F18 output dimensions are the S2 60 m grid, never the Landsat grid
check("F18 display grid 827 x 1,139", (B.CW, B.CH) == (827, 1139) and (B.W, B.H) == (2481, 3417))

# F19 (GPT preview review R2) the acquisition list is identified by its full sha256, by equality: a one-byte change is refused before any input is read
import tempfile, shutil
check("F19 full 64-hex list digest pinned", len(B.LIST_SHA) == 64 and B.sha(open(B.LIST, "rb").read()) == B.LIST_SHA)
with tempfile.TemporaryDirectory() as t:
    alt = os.path.join(t, "list.json"); raw = bytearray(open(B.LIST, "rb").read()); raw[-2] ^= 0x01; open(alt, "wb").write(raw)
    keep = B.LIST; B.LIST = alt
    try: B.load(t); refused = False
    except SystemExit as e: refused = "not the pinned one" in str(e)
    finally: B.LIST = keep
check("F19b a list differing by one byte is refused", refused)
print(f"fixtures: {ok} passed, {bad} failed")
fx_bad = bad
if os.environ.get("SIGNALS_S2_SRC") and fx_bad == 0:
    p = subprocess.run([sys.executable, os.path.join(HERE, "build_s2pair.py"), os.path.join(ROOT, "assets/signals/s2pair"), "--check",
                        "--module", os.path.join(ROOT, "signals-s2pair.js")], capture_output=True, text=True, cwd=ROOT)
    check("C1 --check: assets and module block byte-identical", p.returncode == 0)
    print((p.stdout + p.stderr).strip().splitlines()[-1] if (p.stdout + p.stderr).strip() else "")
    pl = json.load(open(os.path.join(ROOT, "assets/signals/s2pair/places.json"), encoding="utf-8"))
    sj = json.load(open(os.path.join(ROOT, "assets/signals/s2pair/SOURCE.json"), encoding="utf-8"))
    check("C2 table ≤ 8,000 B, reasons ≤ 12,000 B, SOURCE.json ≤ 6,500 B",
          os.path.getsize(os.path.join(ROOT, "assets/signals/s2pair/places.json")) <= 8000 and os.path.getsize(os.path.join(ROOT, "assets/signals/s2pair/SOURCE.json")) <= 6500
          and all(os.path.getsize(os.path.join(ROOT, f"assets/signals/s2pair/reasons-{v}-60m.png")) <= 12000 for v in B.VIEWS))
    check("C3 shown inside crop as science r2", sj["shown_cells_inside_crop"] == {"natural": 936183, "nir": 936193, "swir": 932815})
    check("C4 registration as science r2 (S2 -> Landsat: 3 m west, 3 m south; not applied)", sj["registration"]["correction_east_m"] == -3.0 and sj["registration"]["correction_north_m"] == -3.0 and sj["registration"]["applied"] is False)
    check("C5 D11: overlap B02 median 59 DN recorded, values unchanged", sj["overlap_final"]["B02"]["median_abs_dn"] == 59.0)
elif os.environ.get("SIGNALS_S2_SRC"):
    check("C0 real-data check skipped because fixtures failed", False)
print(f"test_build_s2pair: {ok} passed, {bad} failed" + (f" (BREAK={B.BREAK})" if B.BREAK else ""))
sys.exit(1 if bad else 0)
