#!/usr/bin/env python3
"""SIGNALS section 12A (radio astronomy) assessment: measure the retained MeerKAT
Galactic Centre cutout and build trial display/readout derivatives.

Docs-only assessment evidence. Nothing here is a release build.

Inputs (Mac `_source-data/signals-radioastro/`, never committed):
  gc-stokesI-header-0-28799.bin  first 28,800 B of MeerKAT_Galactic_Centre_1284MHz-StokesI.fits
  gc-stokesI-cutout.bin          1637 x 1637 big-endian float64 rows, x0=3919, y0=5434 (0-based)
Usage: python3 assess_gc_cutout.py <source_dir> <out_dir>
"""
import hashlib, json, math, sys, zlib, io, os
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
EXP = {"gc-stokesI-header-0-28799.bin": "c34231d0f69deccafc52f3ce5de345e6ae07fa562d20b153bf96cfd81428ed51",
       "gc-stokesI-cutout.bin": "7bb7749b0ce65c68801b9592dd9c21d7ef66b762aed2adbd1ec170833e7faefe"}
raw = {}
for f, h in EXP.items():
    b = open(os.path.join(SRC, f), "rb").read()
    assert hashlib.sha256(b).hexdigest() == h, f
    raw[f] = b
R = {"inputs": {f: {"sha256": h, "bytes": len(raw[f])} for f, h in EXP.items()}}

# ---- header (parse cards up to END; it ends in the second 2880-byte block)
txt = raw["gc-stokesI-header-0-28799.bin"].decode("latin1")
cards, end = {}, None
for i in range(0, len(txt), 80):
    c = txt[i:i + 80]
    if c.startswith("END "):
        end = i; break
    if "=" in c[:10]:
        k, rest = c[:8].strip(), c[10:].strip()
        if rest.startswith("'"):
            cards[k] = rest[1:rest.index("'", 1)].strip()  # quoted string: keep '/' (e.g. JY/BEAM)
        else:
            v = rest.split("/")[0].strip()
            cards[k] = v if v in ("T", "F") else (int(v) if v.lstrip("-").isdigit() else float(v))
data_offset = (end // 2880 + 1) * 2880
R["header"] = {k: cards[k] for k in ["BITPIX", "NAXIS", "NAXIS1", "NAXIS2", "CTYPE1", "CTYPE2", "EQUINOX", "CRVAL1", "CRVAL2", "CRPIX1", "CRPIX2", "CDELT1", "CDELT2", "CTYPE3", "CRVAL3", "CDELT3", "CUNIT3", "BMAJ", "BMIN", "BPA", "TELESCOP", "BUNIT"]}
R["header"]["END_card_byte"] = end
R["header"]["data_offset_bytes"] = data_offset
NX, NY = int(cards["NAXIS1"]), int(cards["NAXIS2"])
R["header"]["file_size_check"] = {"expected": math.ceil((data_offset + NX * NY * 8) / 2880) * 2880, "server_content_length": 852356160}
assert R["header"]["file_size_check"]["expected"] == 852356160
assert cards["BITPIX"] == -64 and data_offset == 5760

X0, Y0, N = 3919, 5434, 1637
a = np.frombuffer(raw["gc-stokesI-cutout.bin"], dtype=">f8").reshape(N, N).astype(np.float64)

# ---- WCS of the cutout (FITS 1-based CRPIX shifted by the 0-based origin)
from astropy.wcs import WCS
from astropy.coordinates import SkyCoord
import astropy.units as u
w = WCS(naxis=2)
w.wcs.ctype = [cards["CTYPE1"], cards["CTYPE2"]]
w.wcs.crval = [cards["CRVAL1"], cards["CRVAL2"]]
w.wcs.crpix = [cards["CRPIX1"] - X0, cards["CRPIX2"] - Y0]
w.wcs.cdelt = [cards["CDELT1"], cards["CDELT2"]]
w.wcs.equinox = 2000.0
pix_arcsec = abs(cards["CDELT2"]) * 3600
beam_arcsec = cards["BMAJ"] * 3600
corners = w.pixel_to_world([0, N - 1, 0, N - 1, (N - 1) / 2], [0, 0, N - 1, N - 1, (N - 1) / 2])
R["cutout"] = {"x0": X0, "y0": Y0, "n": N, "pixel_arcsec": round(pix_arcsec, 4), "side_deg": round(N * abs(cards["CDELT2"]), 4),
               "beam_fwhm_arcsec": round(beam_arcsec, 3), "pixels_per_beam_fwhm": round(beam_arcsec / pix_arcsec, 3),
               "centre_fk5": [round(corners[4].ra.deg, 5), round(corners[4].dec.deg, 5)],
               "centre_galactic": [round(corners[4].galactic.l.wrap_at(180 * u.deg).deg, 4), round(corners[4].galactic.b.deg, 4)],
               "corners_galactic": [[round(c.galactic.l.wrap_at(180 * u.deg).deg, 4), round(c.galactic.b.deg, 4)] for c in corners[:4]]}

# ---- values
fin = np.isfinite(a)
v = a[fin]
R["values_jy_per_beam"] = {"finite_fraction": float(fin.mean()), "min": float(v.min()), "max": float(v.max()),
                          "percentiles": {str(p): float(np.percentile(v, p)) for p in [0.1, 1, 5, 25, 50, 75, 95, 99, 99.9, 99.99]},
                          "negative_fraction": float((v < 0).mean())}
# indicative local floor: robust sigma (1.4826 x MAD) in 64 x 64 boxes; report the quietest decile
B = 64
sig = []
for y in range(0, N - B + 1, B):
    for x in range(0, N - B + 1, B):
        s = a[y:y + B, x:x + B]
        sig.append(1.4826 * float(np.median(np.abs(s - np.median(s)))))
sig = np.array(sig)
R["indicative_floor"] = {"method": "1.4826*MAD in 64x64-pixel boxes; Claude's measurement, not a published noise; the image is deconvolution-limited (paper sec 3.1)",
                         "boxes": int(sig.size), "min_jy_per_beam": float(sig.min()), "p10_jy_per_beam": float(np.percentile(sig, 10)), "median_jy_per_beam": float(np.median(sig))}

# ---- Sgr A* peak: brightest pixel, 3x3 quadratic sub-pixel refinement, compared with the VLBA position the paper uses (Petrov et al. 2011)
iy, ix = np.unravel_index(np.argmax(a), a.shape)
def q(m1, m0, p1):
    d = m1 - 2 * m0 + p1
    return 0.0 if d == 0 else 0.5 * (m1 - p1) / d
dx = q(a[iy, ix - 1], a[iy, ix], a[iy, ix + 1]); dy = q(a[iy - 1, ix], a[iy, ix], a[iy + 1, ix])
pk = w.pixel_to_world(ix + dx, iy + dy)
VLBA = SkyCoord("17h45m40.0409s", "-29d00m28.118s", frame="fk5")  # value to be cross-checked in review (Claude's reference value)
sep = pk.separation(VLBA).arcsec
R["sgr_a_star"] = {"peak_jy_per_beam": float(a[iy, ix]), "peak_pixel_0based": [int(ix), int(iy)], "subpixel_offset": [round(dx, 3), round(dy, 3)],
                   "peak_fk5": [round(pk.ra.deg, 6), round(pk.dec.deg, 6)],
                   "reference_vlba_fk5": [round(VLBA.ra.deg, 6), round(VLBA.dec.deg, 6)], "separation_arcsec": round(sep, 3),
                   "dynamic_range_peak_over_floor_min": round(float(a[iy, ix]) / float(sig.min()), 1)}

# ---- physical scale (derived, labelled): 0.5 deg at the paper's 8.2 kpc
R["derived"] = {"wavelength_cm_at_1.284GHz": round(29979245800 / cards["CRVAL3"], 2),
                "side_pc_at_8.2kpc": round(math.radians(R["cutout"]["side_deg"]) * 8200, 1),
                "note": "c = f * wavelength in vacuum; distance 8.2 kpc as stated in Heywood et al. 2022 abstract"}

# ---- proposed fixed colour scale: asinh stretch, vmin/vmax/softening fixed in Jy/beam (not data-adaptive per view)
VMIN, VMAX, SOFT = -0.001, 0.71, 0.002
def stretch(x):
    return np.arcsinh((np.clip(x, VMIN, VMAX) - VMIN) / SOFT) / math.asinh((VMAX - VMIN) / SOFT)
t = stretch(a)
img8 = np.round(t * 255).astype(np.uint8)[::-1]  # north up: FITS row 0 is the bottom (south)
R["display_scale"] = {"type": "asinh", "vmin": VMIN, "vmax": VMAX, "softening": SOFT, "units": "Jy/beam",
                      "tick_values_jy_per_beam": [-0.001, 0, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 0.7],
                      "tick_positions_0_1": [round(float(stretch(np.array(x))), 4) for x in [-0.001, 0, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 0.7]],
                      "clipped_above_fraction": float((a > VMAX).mean()), "clipped_below_fraction": float((a < VMIN).mean())}

from PIL import Image
sizes = {}
def save(name, im, **kw):
    p = os.path.join(OUT, name); im.save(p, **kw); b = open(p, "rb").read()
    sizes[name] = {"bytes": len(b), "sha256": hashlib.sha256(b).hexdigest()}
full = Image.fromarray(img8, "L")
save("trial-display-1637-gray.png", full, optimize=True)
save("trial-display-1637-gray-lossless.webp", full, lossless=True, method=6)
half8 = np.round(stretch(a[:1636, :1636].reshape(818, 2, 818, 2).mean(axis=(1, 3))) * 255).astype(np.uint8)[::-1]
save("trial-display-1637-gray-lossy-q90.webp", full, quality=90, method=6)
save("trial-display-818-gray.png", Image.fromarray(half8, "L"), optimize=True)
save("trial-display-818-gray-lossless.webp", Image.fromarray(half8, "L"), lossless=True, method=6)
from matplotlib import colormaps
lut = (colormaps["inferno"](np.linspace(0, 1, 256))[:, :3] * 255).round().astype(np.uint8)
save("trial-display-1637-inferno.png", Image.fromarray(lut[img8], "RGB"), optimize=True)
save("trial-display-1637-inferno-lossless.webp", Image.fromarray(lut[img8], "RGB"), lossless=True, method=6)

# ---- readout from the 8-bit display itself (invert the fixed stretch): half a colour step either side
A = math.asinh((VMAX - VMIN) / SOFT)
def inv(tt): return VMIN + SOFT * np.sinh(np.asarray(tt) * A)
steps = []
for S in [0.0, 0.0003, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 0.7]:
    k = round(float(stretch(np.array(S))) * 255)
    lo, hi = float(inv(max(k - 0.5, 0) / 255)), float(inv(min(k + 0.5, 255) / 255))
    steps.append({"S_jy_per_beam": S, "code": k, "bin_lo": lo, "bin_hi": hi, "bin_width": hi - lo})
R["readout_from_display_8bit"] = {"method": "invert the fixed asinh stretch from the lossless 8-bit display value; result is a bin, shown as a range", "bins": steps}

# ---- readout grid trial: 2x2 mean (2.2 arcsec px, ~1.8 px per beam FWHM), asinh code in uint16, zlib level 9
g = a[:1636, :1636].reshape(818, 2, 818, 2).mean(axis=(1, 3))
GS = 1e-4  # softening for the readout code
cmax = math.asinh(1.0 / GS)
code = np.round((np.arcsinh(g / GS) / cmax) * 32767).astype("<i2")
back = np.sinh(code.astype(np.float64) / 32767 * cmax) * GS
err = np.abs(back - g)
rel = err / np.maximum(np.abs(g), 1e-6)
zb = zlib.compress(code.tobytes(), 9)
open(os.path.join(OUT, "trial-readout-818-i16.zlib"), "wb").write(zb)
sizes["trial-readout-818-i16.zlib"] = {"bytes": len(zb), "sha256": hashlib.sha256(zb).hexdigest(), "raw_bytes": code.nbytes}
f32 = zlib.compress(g.astype("<f4").tobytes(), 9)
sizes["(not written) readout-818-f32.zlib"] = {"bytes": len(f32), "raw_bytes": g.size * 4}
R["readout_trial"] = {"grid": "2x2 mean of the cutout (818 x 818, 2.2 arcsec pixels; rows south to north as in FITS)",
                      "code": "int16 = round(asinh(S/1e-4)/asinh(1e4) * 32767), S in Jy/beam; little-endian; zlib level 9",
                      "max_abs_error_jy_per_beam": float(err.max()), "max_rel_error_where_abs_S_ge_1mJy": float(rel[np.abs(g) >= 1e-3].max()),
                      "abs_error_p99_jy_per_beam": float(np.percentile(err, 99)),
                      "note": "averaging 2x2 lowers the peak: grid max %.4f vs cutout max %.4f Jy/beam" % (float(g.max()), float(a.max()))}

# ---- coordinate grid lines for the display (sky coordinates; Galactic every 0.1 deg; FK5 every 2 arcmin of Dec)
def poly_gal(lfix=None, bfix=None):
    s = np.linspace(-0.4, 0.4, 161)
    if lfix is not None: c = SkyCoord(l=lfix * u.deg, b=s * u.deg, frame="galactic")
    else: c = SkyCoord(l=s * u.deg, b=bfix * u.deg, frame="galactic")
    x, y = w.world_to_pixel(c)
    keep = (x >= -0.5) & (x <= N - 0.5) & (y >= -0.5) & (y <= N - 0.5)
    return int(keep.sum())
R["grid_lines_inside"] = {"l": {str(l): poly_gal(lfix=l) for l in [-0.2, -0.1, 0.0, 0.1, 0.2, 0.3]},
                          "b": {str(b): poly_gal(bfix=b) for b in [-0.3, -0.2, -0.1, 0.0, 0.1, 0.2]}}
R["files"] = sizes
json.dump(R, open(os.path.join(OUT, "gc-assessment-results.json"), "w"), indent=1, sort_keys=True)
print(json.dumps(R, indent=1, sort_keys=True))
