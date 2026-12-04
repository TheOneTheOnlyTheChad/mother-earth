#!/usr/bin/env python3
"""Tests for phase1/signals/build_spectral.py (SIGNALS section 2 branch preview, 4 Dec 2026).

  SIGNALS_SPECTRAL_SRC=<retained _source-data/signals-spectral/> python3 phase1/signals/test_build_spectral.py

Expectations are recomputed here from the retained zip with this file's own parser (not the builder's functions): headers, values
to 5 dp, null placement, error-array nulls, byte size against the assessment's measurement (26,115 B), and the module pin.
Builder breaks (BREAK=zero-for-deleted, BREAK=err-on-deleted) must make the build exit non-zero.
"""
import hashlib, json, os, subprocess, sys, tempfile, zipfile

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..")
SRC = os.environ["SIGNALS_SPECTRAL_SRC"]
ASSET = os.path.join(ROOT, "assets/signals/spectral/usgs-splib07a-beck-3.json")
P = 0; F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])

def col(z, name):
    t = z.read(name).decode("ascii").split("\n")
    return t[0].strip(), [float(s) for s in t[1:] if s.strip()]

raw = open(ASSET, "rb").read(); D = json.loads(raw)
ok("1 size equals the assessment's complete-file measurement (26,115 B)", len(raw) == 26115, len(raw))
ok("2 no trailing newline, ASCII only", not raw.endswith(b"\n") and all(c < 128 for c in raw))
ok("3 key order", list(D) == ["schema", "wavelength_um", "kaolinite", "hematite", "grass"], list(D))
z = zipfile.ZipFile(os.path.join(SRC, "ASCIIdata_splib07a.zip"))
_, w = col(z, "ASCIIdata_splib07a/splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt")
ok("4 wavelengths to 4 dp", all(abs(a - b) <= 5e-5 + 1e-12 for a, b in zip(D["wavelength_um"], w)) and len(w) == 480)
EXP = {"kaolinite": ("ChapterM_Minerals", "Kaolinite_CM9_BECKb_AREF", 5976, 10, [(0.2051, 0.2481), (0.4091, 0.4091), (0.835, 0.843)]),
       "hematite": ("ChapterM_Minerals", "Hematite_GDS27_BECKa_AREF", 4865, 6, [(0.2051, 0.2421)]),
       "grass": ("ChapterV_Vegetation", "Lawn_Grass_GDS91_green_BECKa_AREF", 21373, 23, [(0.2051, 0.3011), (0.4071, 0.4111), (2.848, 2.848)])}
for k, (chap, stem, rec, nd, runs) in EXP.items():
    hv, v = col(z, f"ASCIIdata_splib07a/{chap}/splib07a_{stem}.txt")
    _, e = col(z, f"ASCIIdata_splib07a/errorbars/errorbars_for_splib07a_{stem}.txt")
    b = D[k]; r, s = b["reflectance"], b["stdmean"]
    ok(f"5 {k}: header names record {rec}", hv.startswith(f"splib07a Record={rec}:") and b["record"] == rec, hv)
    dele = [x < -1e33 for x in v]
    ok(f"6 {k}: {nd} nulls exactly at the deleted channels", sum(dele) == nd and all((x is None) == d for x, d in zip(r, dele)))
    got = []
    for i, d in enumerate(dele):
        if d and (not got or got[-1][1] != i - 1): got.append([i, i])
        elif d: got[-1][1] = i
    ok(f"7 {k}: deleted runs at {runs}", [(round(w[a], 4), round(w[c], 4)) for a, c in got] == runs, got)
    ok(f"8 {k}: every value within 0.000005 of the source", all(abs(x - y) <= 5e-6 + 1e-12 for x, y, d in zip(r, v, dele) if not d))
    ok(f"9 {k}: stdmean null exactly where reflectance is null, else the source to 5 dp", all((y is None) == d for y, d in zip(s, dele)) and all(abs(y - q) <= 5e-6 + 1e-12 for y, q, d in zip(s, e, dele) if not d))
    ok(f"10 {k}: no zero error bar on a valid channel", all(y > 0 for y, d in zip(s, dele) if not d))
src = json.load(open(os.path.join(ROOT, "assets/signals/spectral/SOURCE.json")))
ok("11 SOURCE.json pins the asset", src["assets"]["data"]["sha256"] == hashlib.sha256(raw).hexdigest() and src["assets"]["data"]["bytes"] == len(raw))
js = open(os.path.join(ROOT, "signals-spectral.js"), encoding="utf-8").read()
ok("12 module carries the asset pin and null counts", hashlib.sha256(raw).hexdigest() in js and '"nulls":[10,6,23]' in js)
env = dict(os.environ)
r = subprocess.run([sys.executable, os.path.join(HERE, "build_spectral.py"), os.path.join(ROOT, "assets/signals/spectral"), "--check", "--module", os.path.join(ROOT, "signals-spectral.js")], capture_output=True, text=True, env=env)
ok("13 builder --check reproduces the committed files and module block", r.returncode == 0, r.stdout + r.stderr)
for brk in ("zero-for-deleted", "err-on-deleted"):
    t = tempfile.mkdtemp(); env2 = dict(env, BREAK=brk)
    r = subprocess.run([sys.executable, os.path.join(HERE, "build_spectral.py"), t], capture_output=True, text=True, env=env2)
    ok(f"14 BREAK={brk} makes the build fail", r.returncode != 0, r.stdout + r.stderr)
print(f"test_build_spectral: {P} passed, {F} failed")
sys.exit(1 if F else 0)
