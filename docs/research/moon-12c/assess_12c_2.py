#!/usr/bin/env python3
"""Moon 12c (terrain displacement) feasibility figures, rev 2 (answers GPT's rev 1 review R1b, R1c, R2a, R2b, R3a).
Docs only: reads files already in the repository, downloads nothing. assess_12c_1.py and its output stay as the rev 1 record.

Run from the repository root:  python3 -I docs/research/moon-12c/assess_12c_2.py > docs/research/moon-12c/assess_12c_2.out.json

Inputs (both already served on the live site):
  assets/moon/lola/ldem8-v31-m-R1.i16.gz    released 12a height grid (raw sha256 must equal the reviewed identity 80decf67...)
  assets/moon/craft-moon-me-2026-06-R1.json  LRO's dated path (Moon-fixed, km)

ASSUMPTIONS (all screen figures are CALCULATED, not rendered or measured):
  three.js PerspectiveCamera vertical fov 50 deg (default; the page does not change it outside the Earth view); square viewport of
  H px; focal length f = H / (2 tan(fov/2)); globe radius 100 units = 1737.4 km; camera on the line through the Moon's centre at
  distance d = 100 * (1 + altitude) units (moonglobe.js). Concentric spherical shells stand in for terrain: they bound, but do not
  predict, what any particular view shows.
"""
import gzip, hashlib, json, math, sys, warnings
import numpy as np

R_KM = 1737.4
GRID = 'assets/moon/lola/ldem8-v31-m-R1.i16.gz'
RAW_SHA = '80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce'
PATH = 'assets/moon/craft-moon-me-2026-06-R1.json'
PTS_ALT = 0.003          # moonpts.js ALT (globe radii)
FOV = 50.0
EXAG = (1, 5, 10)

out = {'assumptions': 'see module docstring; every figure calculated, none rendered or measured'}
raw = gzip.open(GRID).read()
sha = hashlib.sha256(raw).hexdigest()
assert sha == RAW_SHA, sha
a = np.frombuffer(raw, '<i2').reshape(1440, 2880)
withheld = a == -32768
v = a[~withheld].astype(float)
hmin, hmax = v.min() / 1000, v.max() / 1000
out['grid'] = {'raw_sha256': sha, 'rows': 1440, 'cols': 2880, 'withheld_cells': int(withheld.sum()),
               'min_m': float(v.min()), 'max_m': float(v.max()), 'range_m': float(v.max() - v.min()), 'std_m': round(float(v.std()), 1),
               'range_over_radius_pct': round((v.max() - v.min()) / (R_KM * 1000) * 100, 3)}

# ---- R1b/R1c: projected radius, local radial sensitivity dp/ds, shell-envelope span, limb visibility
def proj(f, d, s):            # projected tangent radius of a sphere of radius s (units) seen from distance d (units), in px
    return f * s / math.sqrt(d * d - s * s)

def dpds(f, d, s):            # px per unit of radius
    return f * d * d / (d * d - s * s) ** 1.5

setups = [  # name, box px, camera altitude (globe radii above the surface); 1.65 / 1.95 = one Zoom in press (x0.75) from 2.2 / 2.6
    ('default desktop', 560, 2.2), ('default phone width', 300, 2.6),
    ('intermediate desktop (one Zoom in)', 560, 1.65), ('intermediate phone width (one Zoom in)', 300, 1.95),
    ('closest desktop (cropped close-up)', 560, 0.5)]
views = {}
for name, H, alt in setups:
    f = (H / 2) / math.tan(math.radians(FOV / 2))
    d = 100 * (1 + alt)
    p = proj(f, d, 100)
    half, corner = H / 2, H / 2 * math.sqrt(2)
    env = {}
    for E in EXAG:
        lo, hi = 100 * (1 + E * hmin / R_KM), 100 * (1 + E * hmax / R_KM)
        env[f'x{E}'] = round(proj(f, d, hi) - proj(f, d, lo), 2)
    views[name] = {'box_px': H, 'camera_distance_R': round(d / 100, 3), 'focal_px': round(f, 1),
                   'projected_reference_radius_px': round(p, 1),
                   'reference_limb': 'whole outline inside the box' if p < half else ('partly inside (corners only)' if p < corner else 'outside the box entirely'),
                   'local_px_per_km_at_reference_radius': round(dpds(f, d, 100) * 100 / R_KM, 4),
                   'shell_envelope_span_px (R+E*hmin to R+E*hmax)': env,
                   'horizon_central_angle_deg': round(math.degrees(math.acos(100 / d)), 2)}
out['views'] = views

# ---- R3a: geometry typed-buffer payloads (position 12 + normal 12 + uv 8 = 32 B per vertex; Uint16 index when vertices < 65,536)
mesh = {}
A = np.where(withheld, np.nan, a.astype(float))
for step in (4, 2, 1, 0.5, 0.25):
    ws, hs = int(round(360 / step)), int(round(180 / step))
    verts = (ws + 1) * (hs + 1)
    tris = 2 * ws * (hs - 1)                       # three.js SphereGeometry: single triangles in the two polar rows
    ib = 2 if verts < 65536 else 4
    k = int(round(step / 0.125))
    B = A[: 1440 // k * k, : 2880 // k * k].reshape(1440 // k, k, 2880 // k, k)
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        sub = np.nanstd(B, axis=(1, 3))
    mesh[str(step)] = {'segments': [ws, hs], 'vertices': verts, 'triangles': tris, 'index_bytes_each': ib,
                       'vertex_payload_B': verts * 32, 'index_payload_B': tris * 3 * ib, 'total_payload_B': verts * 32 + tris * 3 * ib,
                       'vertex_ratio_to_4deg': round(verts / 4186, 1),
                       'cell_km_at_equator': round(step * math.pi / 180 * R_KM, 1),
                       'descriptive_source_spread_within_cell_median_m': round(float(np.nanmedian(sub)), 0)}
out['mesh'] = mesh
out['mesh_note'] = ('payloads are typed-buffer sizes only (no object, driver or temporary-copy overhead); CPU and GPU copies are separate '
                    'estimates; the within-cell spread is descriptive source variation, not measured mesh error (sampling can alias it)')
tex = 2880 * 1440
out['displacement_texture_estimate_B'] = {'R8 UnsignedByte 2880x1440 no mips': tex, 'with full mip chain (x4/3)': round(tex * 4 / 3),
                                          'if uploaded as RGBA8 no mips': tex * 4}

# ---- R2a: conservative envelope thresholds (not demonstrated crossings)
j = json.load(open(PATH))
x = j['xyz_km']
alts = [math.hypot(x[i], x[i + 1], x[i + 2]) - j['body_radius_km'] for i in range(0, len(x), 3)]
out['overlay_bounds'] = {
    'lro_path_alt_km_min': round(min(alts), 1), 'lro_path_alt_km_max': round(max(alts), 1),
    'envelope_threshold_E (lowest path altitude / highest grid value)': round(min(alts) / hmax, 2),
    'meaning': 'below this E even the highest grid value stays below the lowest sampled path altitude in radius; above it the envelopes overlap, which does not show an actual crossing',
    'pts12b_fixed_alt_km': round(PTS_ALT * R_KM, 2),
    'share_of_global_grid_cells_above_pts12b_alt_at_x1_pct': round(float((v > PTS_ALT * R_KM * 1000).mean() * 100), 3),
    'pts12b_note': 'a share of global grid cells, not of the 5,813 displayed returns or of a rendered mesh'}

# ---- R2b: picking diagnostic in the plane of the camera and a point. Terrain stands in as a shell of radius R+D. A point at central
# angle th (angle at the Moon's centre between the sub-camera point and the surface point) on that shell is drawn at a screen position;
# the click there is ray-cast to the REFERENCE sphere (as today). Reported: the reference hit's central angle minus th (degrees and km
# along the surface), 'hidden' if the shell point is beyond the shell's own horizon from this camera, 'outside reference outline' if the
# ray misses the reference sphere. Single shell only; not a terrain raycast.
def pick(d_R, D_km, th_deg):
    r = 1 + D_km / R_KM
    th = math.radians(th_deg)
    if math.cos(th) < r / d_R and r < d_R and math.acos(r / d_R) < th:   # beyond the shell's horizon
        return 'hidden'
    if th > math.acos(r / d_R):
        return 'hidden'
    P = (r * math.sin(th), r * math.cos(th)); C = (0.0, d_R)
    u = (P[0] - C[0], P[1] - C[1]); n = math.hypot(*u); u = (u[0] / n, u[1] / n)
    b = C[0] * u[0] + C[1] * u[1]; c = C[0] ** 2 + C[1] ** 2 - 1
    disc = b * b - c
    if disc < 0:
        return 'outside reference outline'
    t = -b - math.sqrt(disc)
    Q = (C[0] + t * u[0], C[1] + t * u[1])
    tq = math.atan2(Q[0], Q[1])
    dd = math.degrees(tq - th)
    return {'offset_deg': round(dd, 2), 'offset_km': round(math.radians(dd) * R_KM, 1)}

diag = {}
for d_R in (3.2, 2.65, 1.5):
    for E in (5, 10):
        for h in (-5.0, 2.2, 5.0):
            for th in (30, 45, 60, 70):
                diag[f'd{d_R}R E{E} h{h:+}km th{th}'] = pick(d_R, E * h, th)
out['picking_shell_diagnostic'] = diag
json.dump(out, sys.stdout, indent=1)
print()
