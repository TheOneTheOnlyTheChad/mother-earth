#!/usr/bin/env python3
"""Tests for phase1/signals/build_radioastro.py (SIGNALS section 12A branch preview, 7 Dec 2026).

  SIGNALS_RADIOASTRO_SRC=<retained _source-data/signals-radioastro/> python3 phase1/signals/test_build_radioastro.py

Independent expectations (not the builder's code): the GPT-passed assessment rev 2 results
(reviews/evidence/2026-12-07-signals-radioastro-assessment/gc-assessment-results-rev2.json): the trial WebP's length and SHA-256,
the canonical raster hash, the averaged-grid CRPIX/CDELT, the stretch ticks; and the retained inputs' pins.
Controls: a tampered input is refused; a tampered committed asset or a stale module pin is reported by --check; the builder's
output is byte-identical across two runs in fresh copies.
"""
import hashlib, io, json, os, shutil, subprocess, sys, tempfile
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SRC = os.environ["SIGNALS_RADIOASTRO_SRC"]
RES = json.load(open(os.path.join(ROOT, "reviews/evidence/2026-12-07-signals-radioastro-assessment/gc-assessment-results-rev2.json")))
P = F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])
sha = lambda b: hashlib.sha256(b).hexdigest()

def tree():   # a fresh copy of the committed tree with the builder
    d = tempfile.mkdtemp(prefix="ra-build-")
    subprocess.run(f'git -C "{ROOT}" archive HEAD | tar -x -C "{d}"', shell=True, check=True)
    return d

def run(d, src, *args):
    return subprocess.run([sys.executable, os.path.join(d, "phase1/signals/build_radioastro.py"), src, *args], capture_output=True, text=True)

d1, d2 = tree(), tree()
r = run(d1, SRC, "--check"); ok("1 committed assets and module pins reproduce exactly (--check)", r.returncode == 0 and "OK" in r.stdout, r.stdout + r.stderr)
for d in (d1, d2):
    r = run(d, SRC); assert r.returncode == 0, r.stderr
A = [open(os.path.join(d, "assets/signals/radioastro", f), "rb").read() for d in (d1, d2) for f in ("gc-mk-1284-818.webp", "SOURCE.json")]
ok("2 two fresh builds are byte-identical (image and SOURCE.json)", A[0] == A[2] and A[1] == A[3])
webp = A[0]; T = RES["files"]["trial-display-818-gray-lossless.webp"]
ok("3 image equals the GPT-checked assessment trial (length and SHA-256)", len(webp) == T["bytes"] and sha(webp) == T["sha256"], [len(webp), sha(webp)])
im = Image.open(io.BytesIO(webp)); a = np.asarray(im.convert("L"))
ok("4 818 x 818 greyscale, lossless WebP", im.size == (818, 818) and im.format == "WEBP" and a.dtype == np.uint8)
ok("5 decoded raster equals the canonical raster hash", sha(a.tobytes()) == RES["canonical_raster_818"]["sha256"])
src = json.loads(A[1]); pins = src["pins"]; g = RES["display_geometry_818"]["averaged_wcs_unflipped"]
ok("6 averaged-grid WCS: CRPIX (577, -84), doubled CDELT, header CRVAL", pins["wcs"]["crpix"] == g["crpix_1based"] and pins["wcs"]["cdelt"] == g["cdelt"] and pins["wcs"]["crval"] == g["crval"], pins["wcs"])
ok("7 stretch ticks equal the assessment's", [round(t, 4) for _, t in pins["ticks"]] == RES["display_scale"]["tick_positions_0_1"], pins["ticks"])
js = open(os.path.join(d1, "signals-radioastro.js"), encoding="utf-8").read()
ok("8 module pins equal the built image", '"img":["gc-mk-1284-818.webp",%d,"%s",818,818,"%s"]' % (len(webp), sha(webp), RES["canonical_raster_818"]["sha256"]) in js)
ok("9 SOURCE.json names the DOI, CC BY-NC 4.0 and the libwebp version", src["product"]["doi"] == "10.48479/fyst-hj47" and src["product"]["licence"] == "CC BY-NC 4.0" and src["versions"]["libwebp"])
# controls
bad = tempfile.mkdtemp(prefix="ra-src-"); shutil.copy(os.path.join(SRC, "gc-stokesI-header-0-28799.bin"), bad)
c = bytearray(open(os.path.join(SRC, "gc-stokesI-cutout.bin"), "rb").read()); c[123456] ^= 1; open(os.path.join(bad, "gc-stokesI-cutout.bin"), "wb").write(c)
r = run(tree(), bad); ok("10 a tampered input is refused", r.returncode != 0 and "refused" in (r.stdout + r.stderr), r.stdout + r.stderr)
d3 = tree(); p = os.path.join(d3, "assets/signals/radioastro/gc-mk-1284-818.webp"); b = bytearray(open(p, "rb").read()); b[1000] ^= 1; open(p, "wb").write(b)
r = run(d3, SRC, "--check"); ok("11 a tampered committed image is reported by --check", r.returncode != 0 and "gc-mk-1284-818.webp" in r.stdout, r.stdout)
d4 = tree(); p = os.path.join(d4, "signals-radioastro.js"); s = open(p, encoding="utf-8").read().replace(sha(webp), "0" * 64); open(p, "w", encoding="utf-8").write(s)
r = run(d4, SRC, "--check"); ok("12 a stale module pin is reported by --check", r.returncode != 0 and "signals-radioastro.js" in r.stdout, r.stdout)
print(f"test_build_radioastro: {P}/{P + F} passed"); sys.exit(1 if F else 0)
