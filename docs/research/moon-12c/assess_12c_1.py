#!/usr/bin/env python3
"""Moon 12c (terrain displacement) feasibility figures. Docs only: reads files already in the repository, downloads nothing.

Run from the repository root:  python3 -I docs/research/moon-12c/assess_12c_1.py > docs/research/moon-12c/assess_12c_1.out.json

Inputs (both already served on the live site):
  assets/moon/lola/ldem8-v31-m-R1.i16.gz   released 12a height grid (raw sha256 must be 80decf67..., the reviewed identity)
  assets/moon/craft-moon-me-2026-06-R1.json LRO's dated path (Moon-fixed, km)

Screen figures are CALCULATED from the page's code constants and three.js defaults (PerspectiveCamera fov 50 deg, globe radius
100 units, camera distance 100 * (1 + altitude)); they are estimates to be measured, not measurements.
"""
import gzip, hashlib, json, math, sys
import numpy as np

R_KM = 1737.4
GRID = 'assets/moon/lola/ldem8-v31-m-R1.i16.gz'
RAW_SHA = '80decf67aaa0dea0'          # prefix of the reviewed raw identity (12a release)
PATH = 'assets/moon/craft-moon-me-2026-06-R1.json'
PTS_ALT = 0.003                        # moonpts.js ALT (globe radii)
FOV = 50.0

out = {}
raw = gzip.open(GRID).read()
sha = hashlib.sha256(raw).hexdigest()
assert sha.startswith(RAW_SHA), sha
a = np.frombuffer(raw, '<i2').reshape(1440, 2880)
withheld = a == -32768
v = a[~withheld].astype(float)
out['grid'] = {'raw_sha256': sha, 'rows': 1440, 'cols': 2880, 'withheld_cells': int(withheld.sum()),
               'min_m': float(v.min()), 'max_m': float(v.max()), 'range_m': float(v.max() - v.min()),
               'std_m': round(float(v.std()), 1),
               'percentiles_m': {str(p): float(np.percentile(v, p)) for p in (0.1, 1, 5, 50, 95, 99, 99.9)},
               'range_over_radius_pct': round((v.max() - v.min()) / (R_KM * 1000) * 100, 3)}

# Pixels per km of radial relief seen edge-on at the limb, for the box sizes and camera altitudes in moonglobe.js
views = {}
for name, alt in (('default desktop (ALT 2.2)', 2.2), ('default phone (ALT 2.6)', 2.6), ('closest (ALT_MIN 0.5)', 0.5)):
    d = 100 * (1 + alt)
    ang = math.asin(100 / d)
    for box in (560, 300):
        rpx = (box / 2) * math.tan(ang) / math.tan(math.radians(FOV / 2))
        views[f'{name}, {box} px box'] = {'disc_radius_px': round(rpx, 1), 'px_per_km_x1': round(rpx / R_KM, 4)}
out['limb_px_per_km'] = views

# What a whole-sphere mesh of each spacing keeps: median spread of the released 0.125 deg cells inside one mesh cell
mesh = {}
A = np.where(withheld, np.nan, a.astype(float))
for step in (4, 2, 1, 0.5, 0.25):
    k = int(round(step / 0.125))
    B = A[: 1440 // k * k, : 2880 // k * k].reshape(1440 // k, k, 2880 // k, k)
    with np.errstate(all='ignore'):
        import warnings; warnings.simplefilter('ignore')
        sub = np.nanstd(B, axis=(1, 3))
    ws, hs = int(round(360 / step)), int(round(180 / step))
    verts = (ws + 1) * (hs + 1)
    tris = 2 * ws * (hs - 1)            # three.js SphereGeometry: one triangle per segment in the two polar rows
    idx = 6 * ws * hs                   # upper bound used for the estimate
    mesh[str(step)] = {'segments': [ws, hs], 'vertices': verts, 'triangles': tris,
                       'cell_km_at_equator': round(step * math.pi / 180 * R_KM, 1),
                       'median_within_cell_std_m': round(float(np.nanmedian(sub)), 0),
                       'est_buffer_MB': round((verts * 32 + idx * 4) / 1e6, 1)}   # position+normal+uv 32 B/vertex, uint32 index
out['mesh'] = mesh

# Clearances against the existing overlays
j = json.load(open(PATH))
x = j['xyz_km']
alts = [math.hypot(x[i], x[i + 1], x[i + 2]) - j['body_radius_km'] for i in range(0, len(x), 3)]
peak_km = v.max() / 1000
out['overlays'] = {'lro_path_alt_km_min': round(min(alts), 1), 'lro_path_alt_km_max': round(max(alts), 1),
                   'exaggeration_where_peak_reaches_lro_min': round(min(alts) / peak_km, 2),
                   'pts12b_fixed_alt_km': round(PTS_ALT * R_KM, 2),
                   'share_of_cells_above_pts12b_alt_at_x1_pct': round(float((v > PTS_ALT * R_KM * 1000).mean() * 100), 3),
                   'peak_raise_km_by_exaggeration': {str(E): round(peak_km * E, 1) for E in (1, 2, 5, 6, 10, 20)}}

# Picking error near the limb when clicks hit the undisplaced sphere: ground offset ~ raise * tan(view angle from the disc centre)
pick = {}
for E in (5, 10, 20):
    for h_km in (2.2, 5.0):
        for th in (30, 60, 75):
            off_km = h_km * E * math.tan(math.radians(th))
            pick[f'E{E} h{h_km}km {th}deg'] = {'ground_offset_km': round(off_km, 1), 'deg': round(off_km / R_KM * 180 / math.pi, 2)}
out['picking_offset_estimate'] = pick

json.dump(out, sys.stdout, indent=1)
print()
