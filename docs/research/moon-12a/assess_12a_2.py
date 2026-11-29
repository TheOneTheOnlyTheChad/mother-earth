"""Moon item 12a, B step 2 (assessment only): measured look at LDEM_16_FLOAT V3.1 and LDEC_16 V3.0.
Docs and evidence only; nothing here is served.

Inputs (hash-pinned; retained on the Mac in _source-data/):
  ldem_16_float.img  LOLA LDEM_16_FLOAT V3.1, 5760 x 2880 float32 LE, km relative to 1737.4 km
  ldec_16.img        LOLA LDEC_16 V3.0, 5760 x 2880 int16 LE, counts (DIAGNOSTIC CONTEXT ONLY: not verified as the
                     per-cell support record of the V3.1 heights; never used as a mask, weight or quality rule here)
  ldem_4_float.img   LOLA LDEM_4_FLOAT V3.0, 1440 x 720 float32 LE (the source of today's live height layer)

Usage: python3 -I assess_12a_2.py <ldem_16_float.img> <ldec_16.img> <ldem_4_float.img> <out dir>

Grid convention (both labels): pixel registered, row r (0-based) centre latitude 90 - (r + 0.5)/ppd,
column c centre east longitude (c + 0.5)/ppd, first column at 0 E.

Declared reduction rule (within-parent comparison): plain block means of the V3.1 16 px/deg field to 8 px/deg
(2 x 2) and 4 px/deg (4 x 4), unweighted, in km, no use of counts. This isolates what this reduction removes
from this parent field; it does not recreate the archive's native 4 px/deg production, and differences are
scale comparisons, not accuracy.

Product versus product: the V3.1 field reduced to 4 px/deg by the same rule, against the released V3.0
LDEM_4_FLOAT. Both version and production differ; this is a practical product difference only.
"""
import gzip, hashlib, io, json, os, sys
import numpy as np

H16P, C16P, H4P, OUT = sys.argv[1:5]
PIN = {
    'ldem_16_float.img': ('c6b790f14409f0a74d6640b69ddb0c48b8cd3e330117366162669f85f567a432', 66355200),
    'ldec_16.img': ('a4fa284b0ef567dce6694644348069e0b0d5818d40204e12fa819cd516f1765d', 33177600),
    'ldem_4_float.img': ('6eaee9376442dc851b8f8e94790499ec339d923367d7b8608a4316088b85bd45', 4147200),
}
def fail(m): sys.exit('FAIL (closed): ' + m)
def load(p, name):
    b = open(p, 'rb').read(); sha, n = PIN[name]
    if len(b) != n: fail(f'{name}: {len(b)} bytes, expected {n}')
    if hashlib.sha256(b).hexdigest() != sha: fail(f'{name}: sha256')
    return b
os.makedirs(OUT, exist_ok=True)
out = {'inputs': {k: {'sha256': v[0], 'bytes': v[1]} for k, v in PIN.items()},
       'notes': ['LDEC_16 is V3.0 and is diagnostic context only; not V3.1 per-cell support, not a mask or quality rule.',
                 'No published checksum was found in the locations checked; sha256 values fingerprint this acquisition.']}

H16 = np.frombuffer(load(H16P, 'ldem_16_float.img'), '<f4').reshape(2880, 5760).astype(np.float64)
C16 = np.frombuffer(load(C16P, 'ldec_16.img'), '<i2').reshape(2880, 5760)
H4 = np.frombuffer(load(H4P, 'ldem_4_float.img'), '<f4').reshape(720, 1440).astype(np.float64)

# ---- A. strict parse ----
A = {}
for nm, a, lab_min, lab_max in (('ldem_16_float', H16, -9.075, 10.790), ('ldem_4_float', H4, -8.879, 10.504)):
    fin = np.isfinite(a)
    if not fin.all(): fail(f'{nm}: {int((~fin).sum())} non-finite values')
    mn, mx = float(a.min()), float(a.max())
    A[nm] = {'finite_all': True, 'min_km': mn, 'max_km': mx, 'label_min_km': lab_min, 'label_max_km': lab_max,
             'within_label_print_precision': bool(abs(mn - lab_min) <= 0.0005 and abs(mx - lab_max) <= 0.0005),
             'zero_values': int((a == 0).sum()), 'implausible_outside_minus12_plus12_km': int(((a < -12) | (a > 12)).sum())}
cmn, cmx = int(C16.min()), int(C16.max())
if cmn < 0: fail('ldec_16: negative counts')
A['ldec_16'] = {'min': cmn, 'max': cmx, 'label_min': 0, 'label_max': 2928, 'equals_label': bool(cmn == 0 and cmx == 2928)}
out['A_parse'] = A

LAT16 = 90 - (np.arange(2880) + 0.5) / 16
LAT8 = 90 - (np.arange(1440) + 0.5) / 8
LAT4 = 90 - (np.arange(720) + 0.5) / 4
BANDS = [('N 85-89.5', 85, 89.5), ('N 75-85', 75, 85), ('N 60-75', 60, 75), ('N 30-50', 30, 50), ('equator 10S-10N', -10, 10),
         ('S 30-50', -50, -30), ('S 60-75', -75, -60), ('S 75-85', -85, -75), ('S 85-89.5', -89.5, -85)]
def rows(lat, lo, hi): return (lat >= lo) & (lat < hi)
def ew_km(lat, ppd): return float(2 * np.pi * 1737.4 * np.cos(np.radians(lat)) / (360 * ppd))

# ---- B. count grid distribution (V3.0, diagnostic) ----
B = {'zero_cells': int((C16 == 0).sum()), 'zero_share': float((C16 == 0).mean()),
     'percentiles': {str(p): float(np.percentile(C16, p)) for p in (1, 5, 25, 50, 75, 95, 99)}, 'by_band': {}}
for nm, lo, hi in BANDS + [('N 89.5-90', 89.5, 90.01), ('S 90-89.5', -90.01, -89.5)]:
    c = C16[rows(LAT16, lo, hi)]
    B['by_band'][nm] = {'zero_share': float((c == 0).mean()), 'median': float(np.median(c)), 'p5': float(np.percentile(c, 5))}
out['B_counts_V3_0_diagnostic'] = B

# ---- C. within-parent scale comparison ----
def bm(a, k): r, c = a.shape; return a.reshape(r // k, k, c // k, k).mean((1, 3))
def up(a, k): return np.repeat(np.repeat(a, k, 0), k, 1)
H8, H4r = bm(H16, 2), bm(H16, 4)
d16_8 = (H16 - up(H8, 2)) * 1000
d8_4 = (H8 - up(H4r, 2)) * 1000
d16_4 = (H16 - up(H4r, 4)) * 1000
v4 = H16.reshape(720, 4, 1440, 4); rng4 = (v4.max((1, 3)) - v4.min((1, 3))) * 1000
C = {}
for nm, lo, hi in BANDS:
    m16, m8, m4 = rows(LAT16, lo, hi), rows(LAT8, lo, hi), rows(LAT4, lo, hi)
    mid = (lo + hi) / 2
    C[nm] = {'ew_km_at_mid': {'16': round(ew_km(mid, 16), 3), '8': round(ew_km(mid, 8), 3), '4': round(ew_km(mid, 4), 3)},
             'ns_km': {'16': 1.895, '8': 3.790, '4': 7.581},
             'rms_m_16_minus_8': float(np.sqrt((d16_8[m16] ** 2).mean())),
             'rms_m_8_minus_4': float(np.sqrt((d8_4[m8] ** 2).mean())),
             'rms_m_16_minus_4': float(np.sqrt((d16_4[m16] ** 2).mean())),
             'p99_abs_m_8_minus_4': float(np.percentile(np.abs(d8_4[m8]), 99)),
             'share_4ppd_cells_internal_relief_gt_100m': float((rng4[m4] > 100).mean()),
             'share_4ppd_cells_internal_relief_gt_500m': float((rng4[m4] > 500).mean())}
out['C_within_parent'] = {'rule': 'unweighted block means of V3.1 16 px/deg (2x2 -> 8, 4x4 -> 4); nested RMS combine in quadrature',
                          'bands': C}

# ---- D. product versus product: V3.1 reduced to 4 vs released V3.0 LDEM_4 ----
dP = (H4r - H4) * 1000
D = {'global_rms_m': float(np.sqrt((dP ** 2).mean())), 'global_mean_m': float(dP.mean()),
     'global_p99_abs_m': float(np.percentile(np.abs(dP), 99)), 'global_max_abs_m': float(np.abs(dP).max()), 'by_band': {}}
for nm, lo, hi in BANDS + [('N 89.5-90', 89.5, 90.01), ('S 90-89.5', -90.01, -89.5)]:
    m = rows(LAT4, lo, hi); D['by_band'][nm] = {'rms_m': float(np.sqrt((dP[m] ** 2).mean())), 'mean_m': float(dP[m].mean()),
                                                 'max_abs_m': float(np.abs(dP[m]).max())}
r, c = np.unravel_index(np.abs(dP).argmax(), dP.shape)
D['largest_at'] = {'lat': float(LAT4[r]), 'lon_e': float((c + 0.5) / 4), 'diff_m': float(dP[r, c])}
out['D_product_vs_product'] = {'label': 'candidate V3.1 (reduced to 4 px/deg by block mean) minus released V3.0 LDEM_4_FLOAT; '
                                        'version and production both differ', **D}

# ---- E. 45-degree processing-band boundaries and the 0/360 seam (V3.1 16 px/deg) ----
step = np.abs(np.diff(H16, axis=0)) * 1000          # step between row r and r+1
E = {}
for b in (45, 0, -45):
    r = int(round((90 - b) * 16)) - 1                # rows r and r+1 straddle latitude b
    near = [k for k in range(r - 8, r + 9) if k != r]
    E[f'{b:+d}'] = {'boundary_row_pair': [r, r + 1], 'mean_abs_step_m_at_boundary': float(step[r].mean()),
                    'mean_abs_step_m_neighbour_rows_median': float(np.median([step[k].mean() for k in near])),
                    'ratio': float(step[r].mean() / np.median([step[k].mean() for k in near]))}
cstep = np.abs(np.diff(H16, axis=1)) * 1000
seam = np.abs(H16[:, 0] - H16[:, -1]) * 1000
E['seam_0_360'] = {'mean_abs_step_m_across_seam': float(seam.mean()), 'mean_abs_step_m_typical_columns': float(cstep.mean())}
out['E_boundaries'] = E

# ---- F. polar caps (V3.1 16 px/deg; live layer withholds north of 89.5 N) ----
F = {}
for nm, sel in (('north_rows_89.5_90', LAT16 > 89.5), ('south_rows_89.5_90', LAT16 < -89.5)):
    idx = np.where(sel)[0]
    F[nm] = [{'row': int(k), 'lat': float(LAT16[k]), 'row_range_m': float((H16[k].max() - H16[k].min()) * 1000),
              'row_std_m': float(H16[k].std() * 1000), 'row_circumference_km': round(2 * np.pi * 1737.4 * np.cos(np.radians(LAT16[k])), 2),
              'count_zero_share_V3_0': float((C16[k] == 0).mean())} for k in idx]
for nm, sel in (('north_rows_89.5_90_ldem4_V3_0', LAT4 > 89.5), ('south_rows_89.5_90_ldem4_V3_0', LAT4 < -89.5)):
    idx = np.where(sel)[0]
    F[nm] = [{'row': int(k), 'lat': float(LAT4[k]), 'row_range_m': float((H4[k].max() - H4[k].min()) * 1000)} for k in idx]
out['F_poles'] = F

# ---- G. measured request sizes for candidate planes and textures ----
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'phase1', 'moonsci'))
import build_lola as BL
from PIL import Image
def plane(h, ppd):
    m = np.round(h * 1000); wh = (90 - (np.arange(h.shape[0]) + 0.5) / ppd) > 89.5
    g = m.astype('<i2'); g[wh, :] = -32768
    return gzip.compress(g.tobytes(), 9, mtime=0)
def texture(h, ppd, W, Hh):
    lut = BL.ramp_lut(); ys = ((np.arange(Hh) + 0.5) / Hh * 180); xs = ((np.arange(W) + 0.5) / W * 360 + 180) % 360
    ri = np.minimum((ys * ppd).astype(int), h.shape[0] - 1); ci = np.minimum((xs * ppd).astype(int), h.shape[1] - 1)
    cells = np.round(h[np.ix_(ri, ci)] * 1000); wh = (90 - ys) > 89.5
    idx = np.clip(np.round((cells - BL.LO_M) / (BL.HI_M - BL.LO_M) * (len(lut) - 1)), 0, len(lut) - 1).astype(np.uint8); idx[wh, :] = len(lut)
    pim = Image.fromarray(idx, 'P'); pim.putpalette(np.vstack([lut, np.array([BL.CAP], np.uint8)]).ravel().tolist())
    b = io.BytesIO(); pim.save(b, 'PNG', optimize=True, compress_level=9); return len(b.getvalue())
G = {'numeric_plane_gzip9_int16_m': {'4ppd_from_V3_0 (today, for reference)': len(plane(H4, 4)),
                                      '8ppd_from_V3_1': len(plane(H8, 8)), '16ppd_from_V3_1': len(plane(H16, 16))},
     'colour_png_indexed': {'2048x1024_from_V3_0_4ppd (today, for reference)': texture(H4, 4, 2048, 1024),
                            '2048x1024_from_V3_1_8ppd': texture(H8, 8, 2048, 1024),
                            '4096x2048_from_V3_1_8ppd': texture(H8, 8, 4096, 2048)}}
out['G_request_sizes_bytes'] = G

# ---- H. shaded crops for a controlled visual comparison (evidence only) ----
def shade(h_km, px_km):
    gy, gx = np.gradient(h_km * 1000, px_km * 1000)
    az, alt = np.radians(315), np.radians(35)
    s = np.sin(alt) * np.cos(np.arctan(np.hypot(gx, gy))) + np.cos(alt) * np.sin(np.arctan(np.hypot(gx, gy))) * np.cos(az - np.arctan2(-gx, gy))
    return np.clip(s, 0, 1)
CROPS = {'tycho_43S_349E': (-43.3, 348.8), 'equator_0N_20E': (0.0, 20.0), 'shackleton_rim_85S_120E': (-85.0, 120.0)}
crops = {}
for nm, (la, lo) in CROPS.items():
    tiles = []
    for ppd, a in ((4, H4r), (8, H8), (16, H16)):
        r0 = int((90 - la) * ppd); c0 = int(lo * ppd); half = int(4 * ppd)    # 8 x 8 degree window
        win = a[max(r0 - half, 0):r0 + half, max(c0 - half, 0):c0 + half]
        img = (shade(win, 1737.4 * np.pi / 180 / ppd) * 255).astype(np.uint8)
        tiles.append(np.asarray(Image.fromarray(img).resize((256, 256), Image.NEAREST)))
    Image.fromarray(np.hstack(tiles)).save(os.path.join(OUT, f'crop_{nm}.png'), optimize=True)
    crops[nm] = f'crop_{nm}.png (left to right: V3.1 block-mean 4, 8, native 16 px/deg; 8 x 8 degrees; NW light; north-south spacing only, not east-west corrected)'
out['H_crops'] = crops

open(os.path.join(OUT, 'assess_12a_2.out.json'), 'w').write(json.dumps(out, indent=1))
print(json.dumps({'A': out['A_parse'], 'zero_share': B['zero_share'], 'D_rms': D['global_rms_m'], 'G': G}, indent=1))
