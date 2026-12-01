"""Moon item 8 (Mini-RF): assessment of the bounded sample, rev 2. Docs only; nothing here is served.

Rev 2 (28 Nov 2026, for GPT's rev 1 review R2-R3): Spearman uses average ranks for ties; integrity checks
fail closed (any hash, MD5, length or layout failure stops the script, with the one documented S1 label
exception checked exactly); section E's combined statistic is a descriptive screening threshold; section F
measures the single-rounding hundredths format (and counts what two-stage rounding would change); section G
checks the adopted geographic contract. `python3 -I assess_minirf_2.py --selftest` runs the rank tests.

Inputs (hash-pinned; the retained copies on the Mac, `_source-data/moon-lro-science-minirf/`, and the
LOLA DEM retained for LAMP D6, `_source-data/moon-lro-science-lamp/ldem_75s_240m.img`):
  minirf-docs-labels-2026-11-28.json   46 archive documents and labels as exact bytes (checkpoint 1)
  lsz_xxxxx_3cp_pfu_90s000_v1.img      south polar CPR mosaic, 1294 x 1294 float32 (checkpoint 2)
  lsz_xxxxx_3s1_pfu_90s000_v1.img      south polar S1 mosaic, same grid (checkpoint 3)
  global_cpr_32ppd_lines-16-every-32.bin  180 whole lines of the 32 ppd global CPR mosaic (checkpoint 4)

Usage: python3 -I assess_minirf_2.py <minirf source dir> <ldem_75s_240m.img> <output json>

Sections
  A. Archive integrity: inner document hashes; image MD5s against the volume's own md5 list; label
     fields; the S1 label's stated layout against the file's size.
  B. Pixel classes in both polar mosaics: ISIS special pixels by bit pattern, NaN, infinities, finite
     values; value distributions; agreement of the two masks.
  C. Geometry and coverage: the documented polar stereographic equations (LROMRF_0005 DSMAP.CAT
     rev 1.6), latitude of each pixel centre, coverage by 1-degree ring, the central gap, ground pixel
     size at 70 and 90 S.
  D. Orientation against LOLA (coarse): LOLA slope (LDEM_75S_240M, documented south transform, as
     verified for LAMP D6) sampled at Mini-RF pixel centres under eight readings of the Mini-RF array;
     declared statistic = Spearman correlation of CPR with LOLA slope over valid pixels 75-88 S; the
     documented reading must rank first by at least 0.05, otherwise INCONCLUSIVE. Then a labelled
     diagnostic lag search (+-6 pixels) with known-shift and shuffled controls. No registration
     bound is claimed from the lag search.
  E. Global 32 ppd line sample: special pixels, coverage per line, area-weighted coverage estimate,
     the label's MISSING_CONSTANT against the bytes, CPR distribution; and agreement with the polar
     mosaic on co-located pixels poleward of 70 S.
  F. The numeric contract: one rounding (archive float32 -> float64 -> integer hundredths, half away from
     zero), uint16 with 65535 reserved, gzip level 9 size; the count of values that two-stage rounding
     (thousandths, then hundredths) would change; clipped counts for the 0.25-0.85 display scale; what a
     4 x 4 reduction would lose by trimming 1294 to 1292.
  G. The geographic contract: forward/inverse round trip of every pixel centre, the four pixels sharing the
     pole, the longitude seam, and the 70 S boundary.
"""
import base64, gzip, hashlib, json, math, re, sys
import numpy as np

def rank(a):
    """Average ranks (ties share the mean of their positions), 0-based."""
    a = np.asarray(a)
    o = np.argsort(a, kind='mergesort')
    s = a[o]
    r = np.empty(a.size, dtype=np.float64)
    n = a.size
    # boundaries of runs of equal values
    starts = np.r_[0, np.nonzero(s[1:] != s[:-1])[0] + 1]
    ends = np.r_[starts[1:], n]
    avg = (starts + ends - 1) / 2.0
    r[o] = np.repeat(avg, ends - starts)
    return r
def spearman(a, b):
    return float(np.corrcoef(rank(a), rank(b))[0, 1])

if len(sys.argv) == 2 and sys.argv[1] == '--selftest':
    assert rank([3, 1, 2, 2]).tolist() == [3.0, 0.0, 1.5, 1.5]
    assert rank([5, 5, 5]).tolist() == [1.0, 1.0, 1.0]
    assert rank([1, 2, 3]).tolist() == [0.0, 1.0, 2.0]
    # with ties, ordinal ranks give a different coefficient from average ranks
    x = np.array([1, 1, 1, 1, 2, 2, 3, 4], float); y = np.array([4, 3, 2, 1, 5, 6, 7, 8], float)
    rho = spearman(x, y)
    assert abs(rho - 0.9322272357358045) < 1e-12, rho   # = scipy.stats.spearmanr (checked 28 Nov)
    o = np.empty(8); o[np.argsort(x, kind="mergesort")] = np.arange(8)
    assert abs(float(np.corrcoef(o, rank(y))[0, 1]) - rho) > 1e-3   # ordinal ranks differ here
    print('selftest PASS')
    sys.exit(0)
if len(sys.argv) != 4:
    sys.exit('usage: assess_minirf_2.py <minirf source dir> <ldem_75s_240m.img> <output json> | --selftest')
SRC, LDEM, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def fail(msg):
    sys.exit('FAIL (closed): ' + msg)
PIN = {
    'minirf-docs-labels-2026-11-28.json': 'e769bfb340fb5e6d0423cea330ffaf894bc57db2f7a43cc3229adabd6ee2d24b',
    'lsz_xxxxx_3cp_pfu_90s000_v1.img': 'bacf596e90c1cd9ede8f0fc78003189336738a09f7cb28b793fba54840897131',
    'lsz_xxxxx_3s1_pfu_90s000_v1.img': 'a4f40bf1a8147503287645586e25a6929cdd72cf7d4a0b51a260d973403926ae',
    'global_cpr_32ppd_lines-16-every-32.bin': '076aa1b73f83431cc28a61962da04bf1d65538ee0e702755860fa7b2d9888d60',
}
LDEM_SHA = 'd031efe2611b17dfbf3c158f5e15dc04cd5719349dcbf6384bb21fd97697c490'
RAW = {}
for f, h in PIN.items():
    b = open(SRC + '/' + f, 'rb').read()
    if hashlib.sha256(b).hexdigest() != h:
        fail('sha256 ' + f)
    RAW[f] = b
ldem_b = open(LDEM, 'rb').read()
if len(ldem_b) != 3812 * 3812 * 2 or hashlib.sha256(ldem_b).hexdigest() != LDEM_SHA:
    fail('ldem_75s_240m.img length or sha256')
out = {'inputs': dict(PIN, **{'ldem_75s_240m.img': LDEM_SHA})}

# ---------------- A. archive integrity ----------------
pkg = json.loads(RAW['minirf-docs-labels-2026-11-28.json'])
DOC = {}
bad = 0
for it in pkg['items']:
    b = base64.b64decode(it['base64'])
    bad += (len(b) != it['bytes']) or (hashlib.sha256(b).hexdigest() != it['sha256'])
    DOC[it['url']] = b
if bad or len(DOC) != 46:
    fail('documents package: %d inner failures, %d items' % (bad, len(DOC)))
V = 'https://pds-geosciences.wustl.edu/lro/lro-l-mrflro-4-cdr-v1/lromrf_0005/'
G = 'https://pds-geosciences.wustl.edu/lro/lro-l-mrflro-5-global-mosaic-v1/lromrf_1001/'
md5 = {}
for line in DOC[V + 'index/lromrf_0005_md5.txt'].decode().splitlines():
    p = line.split(None, 1)
    if len(p) == 2:
        md5[p[1].strip().replace('\\', '/').lower()] = p[0]
img_md5 = {}
for f in ('lsz_xxxxx_3cp_pfu_90s000_v1.img', 'lsz_xxxxx_3s1_pfu_90s000_v1.img'):
    got = hashlib.md5(RAW[f]).hexdigest()
    want = md5.get('data/sar/mosaics/' + f)
    if want is None or got != want:
        fail('MD5 of %s does not equal the volume list' % f)
    img_md5[f] = {'md5': got, 'archive_list': want, 'match': True}
doc_md5 = {}
for u, b in DOC.items():
    if u.startswith(V):
        rel = u[len(V):].lower()
        if rel in md5:
            doc_md5[rel] = 'match' if hashlib.md5(b).hexdigest() == md5[rel] else 'differs'
        else:
            doc_md5[rel] = 'not listed'
out['A_integrity'] = {'documents': len(DOC), 'inner_hash_failures': bad, 'image_md5': img_md5,
                      'volume_document_md5_vs_list': doc_md5,
                      'documents_differing': sorted(k for k, v in doc_md5.items() if v == 'differs')}

def kv(lbl, key):
    m = re.search(r'^\s*' + key + r'\s*=\s*(.+?)\s*$', lbl, re.M)
    return m.group(1) if m else None
LBL = {}
for f in ('lsz_xxxxx_3cp_pfu_90s000_v1', 'lsz_xxxxx_3s1_pfu_90s000_v1'):
    t = DOC[V + 'data/sar/mosaics/' + f + '.lbl'].decode('latin-1')
    keys = ['RECORD_BYTES', 'FILE_RECORDS', 'LINES', 'LINE_SAMPLES', 'SAMPLE_TYPE', 'SAMPLE_BITS', 'CORE_NULL',
            'START_TIME', 'STOP_TIME', 'CENTER_FREQUENCY', 'INSTRUMENT_MODE_ID', 'MAP_PROJECTION_TYPE',
            'MAP_RESOLUTION', 'MAP_SCALE', 'MAXIMUM_LATITUDE', 'MINIMUM_LATITUDE', 'LINE_PROJECTION_OFFSET',
            'SAMPLE_PROJECTION_OFFSET', 'CENTER_LATITUDE', 'CENTER_LONGITUDE', 'A_AXIS_RADIUS', 'PRODUCT_CREATION_TIME']
    d = {k: kv(t, k) for k in keys}
    d['label_layout_bytes'] = int(d['RECORD_BYTES']) * int(d['FILE_RECORDS'])
    d['file_bytes'] = len(RAW[f + '.img'])
    d['label_layout_matches_file'] = d['label_layout_bytes'] == d['file_bytes']
    d['image_object_bytes'] = int(d['LINES']) * int(d['LINE_SAMPLES']) * 4
    d['image_object_matches_file'] = d['image_object_bytes'] == d['file_bytes']
    LBL[f] = d
    if d['file_bytes'] != 1294 * 1294 * 4 or not d['image_object_matches_file']:
        fail('image object layout of ' + f)
    if f.startswith('lsz_xxxxx_3cp') and not d['label_layout_matches_file']:
        fail('CPR label record layout')
    if f.startswith('lsz_xxxxx_3s1') and not d['label_layout_matches_file']:
        # the one documented exception: S1 label says 7936-byte records x 1984 (15,745,024 B); its image
        # object and the file are 1294 x 1294 x 4. Accept only exactly this conflict.
        if (d['RECORD_BYTES'], d['FILE_RECORDS'], d['LINES'], d['LINE_SAMPLES']) != ('7936', '1984', '1294', '1294'):
            fail('S1 label layout differs from the documented exception')
        d['documented_exception'] = 'S1 record layout conflict; image object used'
    for k in ('SAMPLE_TYPE', 'SAMPLE_BITS', 'CORE_NULL', 'MAP_SCALE', 'LINE_PROJECTION_OFFSET', 'SAMPLE_PROJECTION_OFFSET',
              'CENTER_LATITUDE', 'CENTER_LONGITUDE', 'A_AXIS_RADIUS', 'MAP_PROJECTION_TYPE'):
        if d[k] is None:
            fail('label field missing: %s %s' % (f, k))
    if d['SAMPLE_TYPE'] != 'PC_REAL' or d['SAMPLE_BITS'] != '32' or d['CORE_NULL'] != '16#FF7FFFFB#':
        fail('sample format of ' + f)
out['A_labels'] = LBL
gl = DOC[G + 'data/32ppd/global_cpr_32ppd_simp_0c.lbl'].decode('latin-1')
out['A_global_label'] = {k: kv(gl, k) for k in ['MISSING_CONSTANT', 'SAMPLE_TYPE', 'LINES', 'LINE_SAMPLES', 'RECORD_BYTES',
                                                'MAP_SCALE', 'LINE_PROJECTION_OFFSET', 'SAMPLE_PROJECTION_OFFSET',
                                                'CENTER_FREQUENCY', 'INSTRUMENT_MODE_ID', 'START_TIME', 'STOP_TIME']}

# ---------------- B. pixel classes ----------------
NP = 1294
SPECIAL = {0xFF7FFFFB: 'NULL', 0xFF7FFFFC: 'LOW_REPR_SAT', 0xFF7FFFFD: 'LOW_INSTR_SAT',
           0xFF7FFFFE: 'HIGH_INSTR_SAT', 0xFF7FFFFF: 'HIGH_REPR_SAT'}
def classes(raw_bytes, shape):
    u = np.frombuffer(raw_bytes, '<u4').reshape(shape)
    f = np.frombuffer(raw_bytes, '<f4').reshape(shape).astype(np.float64)
    c = {}
    sp = np.zeros(shape, bool)
    for code, name in SPECIAL.items():
        m = u == code
        c[name] = int(m.sum()); sp |= m
    c['nan'] = int(np.isnan(f).sum())
    c['inf'] = int(np.isinf(f).sum())
    big_neg = (~sp) & np.isfinite(f) & (f < -1e30)
    c['other_below_-1e30'] = int(big_neg.sum())
    valid = (~sp) & np.isfinite(f) & ~big_neg
    c['valid'] = int(valid.sum())
    return f, valid, c
def dist(v):
    q = [0, 0.1, 1, 5, 25, 50, 75, 95, 99, 99.9, 100]
    return {'n': int(v.size), 'percentiles': {str(p): round(float(x), 5) for p, x in zip(q, np.percentile(v, q))},
            'mean': round(float(v.mean()), 5), 'sd': round(float(v.std()), 5),
            'fraction_lt0': round(float((v < 0).mean()), 6), 'fraction_eq0': round(float((v == 0).mean()), 6),
            'fraction_gt1': round(float((v > 1).mean()), 6), 'fraction_gt2': round(float((v > 2).mean()), 6)}
CPR, vC, cC = classes(RAW['lsz_xxxxx_3cp_pfu_90s000_v1.img'], (NP, NP))
S1, vS, cS = classes(RAW['lsz_xxxxx_3s1_pfu_90s000_v1.img'], (NP, NP))
out['B_classes'] = {'CPR': cC, 'S1': cS,
                    'masks': {'both_valid': int((vC & vS).sum()), 'cpr_only': int((vC & ~vS).sum()),
                              's1_only': int((~vC & vS).sum())}}
out['B_CPR_distribution'] = dist(CPR[vC])
out['B_S1_distribution'] = dist(S1[vS])
s1pos = S1[vS & (S1 > 0)]
out['B_S1_log10_distribution'] = dist(np.log10(s1pos)) if s1pos.size else None

# ---------------- C. geometry and coverage ----------------
R_KM = float(LBL['lsz_xxxxx_3cp_pfu_90s000_v1']['A_AXIS_RADIUS'].split()[0])
SC = float(LBL['lsz_xxxxx_3cp_pfu_90s000_v1']['MAP_SCALE'].split()[0])
L0 = float(LBL['lsz_xxxxx_3cp_pfu_90s000_v1']['LINE_PROJECTION_OFFSET'].split()[0])
S0 = float(LBL['lsz_xxxxx_3cp_pfu_90s000_v1']['SAMPLE_PROJECTION_OFFSET'].split()[0])
idx = np.arange(1, NP + 1, dtype=np.float64)             # 1-based sample and line numbers
X = (idx - S0) * SC                                      # DSMAP: x = (Sample - S0) * Scale
Y = (L0 - idx) * SC                                      # DSMAP: y = (L0 - Line) * Scale
XX, YY = np.meshgrid(X, Y)                               # rows = lines, columns = samples
RHO = np.hypot(XX, YY)
LAT = -90 + np.degrees(2 * np.arctan(RHO / (2 * R_KM)))
LON = np.degrees(np.arctan2(XX, YY)) % 360               # south: Lon = LonP + atan(x / y)
inside70 = LAT <= -70
ring = {}
for a in range(70, 90):
    m = (LAT <= -a) & (LAT > -(a + 1))
    ring[f'{a}-{a+1}S'] = {'pixels': int(m.sum()), 'cpr_valid_fraction': round(float(vC[m].mean()), 4)}
gap = {}
for r in (0.25, 0.5, 1.0, 1.5, 2.0, 3.0):
    m = LAT <= -(90 - r)
    gap[f'within_{r}_deg_of_pole'] = {'pixels': int(m.sum()), 'cpr_valid_fraction': round(float(vC[m].mean()), 4)}
k70 = 2 / (1 + math.sin(math.radians(70)))
# azimuthal structure (descriptive): median CPR per 10-degree longitude sector in 76-86 S
sect = {}
mb = vC & (LAT <= -76) & (LAT >= -86)
for s0 in range(0, 360, 10):
    m = mb & (LON >= s0) & (LON < s0 + 10)
    sect[f'{s0}-{s0+10}E'] = round(float(np.median(CPR[m])), 4)
sv = np.array(list(sect.values()))
out['C_sector_medians_76_86S'] = {'medians': sect, 'min': float(sv.min()), 'max': float(sv.max()),
                                  'note': 'descriptive only: sector differences mix terrain, look direction and any processing pattern; not separated here'}
out['C_geometry'] = {
    'equations': 'x=(S-S0)*scale, y=(L0-L)*scale, lat=-90+2*atan(rho/2R), lon=atan2(x,y) (LROMRF_0005 DSMAP.CAT rev 1.6, south)',
    'S0': S0, 'L0': L0, 'scale_km': SC, 'R_km': R_KM,
    'latitude_of_edge_pixel_centre_on_centre_row_deg': round(float(-90 + math.degrees(2 * math.atan((S0 - 1) * SC / (2 * R_KM)))), 4),
    'pixel_centres_poleward_of_70S': int(inside70.sum()), 'pixel_centres_outside_70S': int((~inside70).sum()),
    'cpr_valid_outside_70S': int((vC & ~inside70).sum()),
    'cpr_valid_fraction_70_90S': round(float(vC[inside70].mean()), 4),
    'cpr_valid_fraction_80_90S': round(float(vC[LAT <= -80].mean()), 4),
    'rings': ring, 'central_gap': gap,
    'ground_pixel_m': {'at_pole': round(SC * 1000, 1), 'at_70S (scale factor k=2/(1+sin70))': round(SC * 1000 / k70, 1)},
    'note': 'the pole lies at S=L=647.5 under these equations, the shared corner of four pixels; whether ISIS pixel centres follow this or a half-pixel shift is not stated beyond DSMAP; 0.47 km'}

# ---------------- D. orientation against LOLA (coarse) ----------------
ND, SD, R_M = 3812, 240.0, 1737400.0
H = np.frombuffer(ldem_b, '<i2').reshape(ND, ND).astype(np.float64) * 0.5
gyy, gxx = np.gradient(H, SD)
SLOPE = np.degrees(np.arctan(np.hypot(gxx, gyy)))       # LOLA slope, degrees, at 240 m
# 5 x 5 box mean (1.2 km at 240 m) to approach the Mini-RF pixel before sampling
def box(a, r):
    c = np.cumsum(np.cumsum(np.pad(a, ((1, 0), (1, 0))), 0), 1)
    k = 2 * r + 1
    p = np.pad(c, ((r, r), (r, r)), mode='edge')
    return (p[k:, k:] - p[:-k, k:] - p[k:, :-k] + p[:-k, :-k]) / (k * k)
SLOPE_S = box(SLOPE, 2)                                  # 5 x 5 = 1.2 km box
def lola_at(px_m, py_m, field):
    i = px_m / SD + ND / 2 + 0.5 - 1                     # documented LOLA south transform (LAMP D6 step 0)
    j = -py_m / SD + ND / 2 + 0.5 - 1
    ok = (i >= 0) & (i < ND - 1) & (j >= 0) & (j < ND - 1)
    i0 = np.clip(np.floor(i).astype(int), 0, ND - 2); j0 = np.clip(np.floor(j).astype(int), 0, ND - 2)
    fi = i - i0; fj = j - j0
    v = (field[j0, i0] * (1 - fi) * (1 - fj) + field[j0, i0 + 1] * fi * (1 - fj) +
         field[j0 + 1, i0] * (1 - fi) * fj + field[j0 + 1, i0 + 1] * fi * fj)
    return np.where(ok, v, np.nan)
READ = {
    'documented (DSMAP rev 1.6)': lambda x, y: (x, y),
    'mirror lines': lambda x, y: (x, -y),
    'mirror samples': lambda x, y: (-x, y),
    'rotate 180': lambda x, y: (-x, -y),
    'rotate +90': lambda x, y: (y, -x),
    'rotate -90': lambda x, y: (-y, x),
    'transpose': lambda x, y: (y, x),
    'anti-transpose': lambda x, y: (-y, -x),
}
band = (LAT <= -75) & (LAT >= -88)
use = band & vC & vS & (S1 > 0)
logS1 = np.where(S1 > 0, np.log10(np.where(S1 > 0, S1, 1)), np.nan)
res = {}
for name, f in READ.items():
    gx_, gy_ = f(XX * 1000, YY * 1000)                   # geographic plane position this pixel claims, metres
    sl = lola_at(gx_, gy_, SLOPE_S)
    m = use & np.isfinite(sl)
    res[name] = {'n': int(m.sum()), 'spearman_cpr_vs_slope': round(spearman(CPR[m], sl[m]), 4),
                 'spearman_logS1_vs_slope': round(spearman(logS1[m], sl[m]), 4)}
order = sorted(res, key=lambda k: -res[k]['spearman_cpr_vs_slope'])
margin = res[order[0]]['spearman_cpr_vs_slope'] - res[order[1]]['spearman_cpr_vs_slope']
out['D_readings'] = res
out['D_declared_outcome'] = {'ranking_by_cpr_vs_slope': order, 'first_minus_second': round(margin, 4),
                             'outcome': ('PASS: documented reading first by >= 0.05' if order[0].startswith('documented') and margin >= 0.05
                                         else 'INCONCLUSIVE')}
# labelled diagnostic: lag search on the documented reading, with controls
def lag_grid(cpr_field, valid, shift_true=(0, 0), shuffle=False, seed=1):
    rng = np.random.default_rng(seed)
    sl0 = lola_at(XX * 1000, YY * 1000, SLOPE_S)
    best = None; grid = {}
    c = cpr_field.copy()
    if shuffle:
        vv = np.where(valid)
        c[vv] = rng.permutation(c[vv])
    if shift_true != (0, 0):   # move the radar array by known pixels (positive dx = towards higher sample)
        dx, dy = shift_true
        c = np.roll(np.roll(c, dy, 0), dx, 1); valid = np.roll(np.roll(valid, dy, 0), dx, 1)
    for dy in range(-6, 7):
        for dx in range(-6, 7):
            sl = np.roll(np.roll(sl0, dy, 0), dx, 1)
            m = valid & band & np.isfinite(sl)
            r = float(np.corrcoef(c[m], sl[m])[0, 1])
            grid[(dx, dy)] = r
            if best is None or r > best[1]:
                best = ((dx, dy), r)
    vals = np.array(list(grid.values()))
    return {'peak_shift_px (dx, dy)': list(best[0]), 'peak_r': round(best[1], 4),
            'r_at_zero': round(grid[(0, 0)], 4), 'median_r_over_window': round(float(np.median(vals)), 4)}
vv = vC & vS
cl = np.clip(CPR, 0, 3)      # bounded copy for Pearson in the lag search only
out['D_lag_diagnostic (labelled, not an outcome; Pearson of CPR clipped 0-3 vs LOLA slope; slope field rolled)'] = {
    'as_archived': lag_grid(cl, vv),
    'control_known_shift_(+3,-2)': lag_grid(cl, vv, shift_true=(3, -2)),
    'control_shuffled': lag_grid(cl, vv, shuffle=True),
}

# ---------------- E. global 32 ppd line sample ----------------
GW, GL = 11520, 180
lines = 16 + 32 * np.arange(GL)
# centre of line L = MAXIMUM_LATITUDE - (L - 0.5)/RES (DSMAP's stated rule for pixel (1,1)); the printed
# inverse LAT = -(LINE - LINE_PROJECTION_OFFSET - 1)/RES gives 1/RES higher (+90.016 for line 1): recorded
glat = 90 - (lines - 0.5) / 32.0
out['A_global_dsmap_inverse_check'] = {'line1_centre_by_stated_rule': 90 - 0.5 / 32,
                                       'line1_by_printed_inverse': -(1 - 2880.5 - 1) / 32,
                                       'difference_deg': 1 / 32, 'difference_km': round(math.pi * 1737.4 / 180 / 32, 3)}
gf, gv, gc = classes(RAW['global_cpr_32ppd_lines-16-every-32.bin'], (GL, GW))
lmc = float(out['A_global_label']['MISSING_CONSTANT'])
per_line = gv.mean(1)
w = np.cos(np.radians(glat))
out['E_global'] = {
    'line_latitudes_first_last': [round(float(glat[0]), 5), round(float(glat[-1]), 5)],
    'classes': gc,
    'label_MISSING_CONSTANT': out['A_global_label']['MISSING_CONSTANT'],
    'MISSING_CONSTANT_representable_as_float32': bool(abs(lmc) <= float(np.finfo(np.float32).max)),
    'pixels_equal_to_label_missing_constant': int((gf == lmc).sum()),
    'area_weighted_valid_fraction_all_lines': round(float((per_line * w).sum() / w.sum()), 4),
    'area_weighted_valid_fraction_70N_70S': round(float((per_line * w)[np.abs(glat) <= 70].sum() / w[np.abs(glat) <= 70].sum()), 4),
    'valid_fraction_lines_poleward_70S': round(float(gv[glat < -70].mean()), 4),
    'valid_fraction_lines_poleward_70N': round(float(gv[glat > 70].mean()), 4),
    'cpr_distribution': dist(gf[gv]),
    'per_line_valid_fraction (lat: fraction)': {f'{glat[i]:.3f}': round(float(per_line[i]), 4) for i in range(GL)},
}
# co-located comparison poleward of 70 S: global pixel centre -> polar mosaic pixel (nearest)
sel = np.where(glat < -70)[0]
# centre of sample S = WESTERNMOST_LONGITUDE + (S - 0.5)/RES (the same stated rule as for lines)
lon_g = -180 + (np.arange(1, GW + 1) - 0.5) / 32.0
def colocate(lonf=lambda l: l, dx=0, dy=0):
    pairs_g, pairs_p = [], []
    for i in sel:
        la = glat[i]
        lo = lonf(lon_g)
        rho = 2 * R_KM * math.tan(math.radians(90 + la) / 2)
        x = rho * np.sin(np.radians(lo)); y = rho * np.cos(np.radians(lo))
        S = np.rint(x / SC + S0).astype(int) + dx; L = np.rint(L0 - y / SC).astype(int) + dy
        ok = (S >= 1) & (S <= NP) & (L >= 1) & (L <= NP)
        Sg, Lg = S[ok] - 1, L[ok] - 1
        both = vC[Lg, Sg] & gv[i, ok]
        pairs_g.append(gf[i, ok][both]); pairs_p.append(CPR[Lg, Sg][both])
    return np.concatenate(pairs_g), np.concatenate(pairs_p)
pg, pp = colocate()
d = pg - pp
gl_reads = {'as stated': lambda l: l, 'longitude negated': lambda l: -l, 'longitude + 180': lambda l: l + 180,
            'longitude + 90': lambda l: l + 90, 'longitude - 90': lambda l: l - 90, '180 - longitude': lambda l: 180 - l}
lagE = {}
for dy in range(-4, 5):
    for dx in range(-4, 5):
        a, b = colocate(dx=dx, dy=dy)
        lagE[(dx, dy)] = spearman(a, b)
bestE = max(lagE, key=lagE.get)
out['E_global_vs_polar_colocated'] = {
    'pairs': int(pg.size),
    'identical_fraction': round(float((d == 0).mean()), 4),
    'median_abs_difference': round(float(np.median(np.abs(d))), 4),
    'spearman_as_stated': round(spearman(pg, pp), 4),
    'spearman_by_longitude_reading': {k: round(spearman(*colocate(f)), 4) for k, f in gl_reads.items()},
    'lag_search_polar_pixels (labelled diagnostic)': {'peak (dx, dy)': list(bestE), 'peak_spearman': round(lagE[bestE], 4),
                                                      'at_zero': round(lagE[(0, 0)], 4)},
    'median_global': round(float(np.median(pg)), 4), 'median_polar': round(float(np.median(pp)), 4),
    'screening_threshold_counts (descriptive; not a validity test)': {'negative': int((gf[gv] < 0).sum()),
                                                                     'above_10': int((gf[gv] > 10).sum())},
    'note': ('nearest polar pixel to each global pixel centre on the 20 sampled lines poleward of 70 S. Different '
             'products (global: uncontrolled, from Level 2 strips, 128 ppd downsampled; polar: from Level 1 per its label), '
             'so differences are expected; this shows whether they are the same numbers and whether they line up')}

# ---------------- F. numeric contract (measured) ----------------
X64 = CPR  # archive float32 promoted to float64 (classes() already did this)
shown = vC & inside70
if int((vC & ~inside70).sum()):
    fail('valid values outside 70 S')
h_single = np.floor(np.abs(X64) * 100 + 0.5) * np.sign(X64)          # one rounding, half away from zero
if np.any(h_single[shown] < 0) or np.any(h_single[shown] > 65534):
    fail('hundredths out of uint16 range')
plane = np.where(shown, h_single, 65535).astype('<u2')
th = np.floor(np.abs(X64) * 1000 + 0.5)                                 # thousandths (values are >= 0)
h_two = np.floor((th + 5) / 10)                                         # then hundredths: two-stage
diff2 = int((shown & (h_two != h_single)).sum())
hv = h_single[shown]
out['F_numeric'] = {
    'rule': 'integer hundredths = floor(|x| * 100 + 0.5) * sign(x), x = archive float32 as float64; uint16 little-endian; 65535 = no value',
    'values_stored': int(shown.sum()),
    'plane_bytes': plane.nbytes,
    'plane_gzip9_bytes (numeric plane only; no header)': len(gzip.compress(plane.tobytes(), 9)),
    'plane_sha256': hashlib.sha256(plane.tobytes()).hexdigest(),
    'hundredths_range': [int(hv.min()), int(hv.max())],
    'values_above_100 (CPR > 1.00 after rounding)': int((hv > 100).sum()),
    'two_stage_rounding_would_change': diff2,
    'display_scale_0.25_0.85': {'at_or_below_25 (first colour)': int((hv <= 25).sum()),
                                'at_or_above_85 (last colour)': int((hv >= 85).sum()),
                                'inside': int(((hv > 25) & (hv < 85)).sum()),
                                'note': 'clipping is applied to colour only, after the one rounding; readouts are unclipped'},
}
# if a 4 x 4 reduction were chosen instead: what trimming 1294 to 1292 would drop
trim = shown.copy(); trim[:1292, :1292] = False
out['F_block4_trim_loss'] = {'valid_pixels_in_last_2_rows_or_columns': int(trim.sum()),
                             'note': '1294 = 4 x 323 + 2; a 4 x 4 grid needs padding to 1296 or loses these'}

# ---------------- G. geographic contract ----------------
# adopted: DSMAP rev 1.6 as printed, 1-based (S, L); array index = (L - 1, S - 1); no half-pixel shift
v_idx = np.nonzero(shown)
la = LAT[v_idx]; lo = LON[v_idx]
rho_f = 2 * R_KM * np.tan(np.radians(90 + la) / 2)
S_f = rho_f * np.sin(np.radians(lo)) / SC + S0
L_f = L0 - rho_f * np.cos(np.radians(lo)) / SC
err = np.hypot(S_f - (v_idx[1] + 1), L_f - (v_idx[0] + 1))
pole4 = [(647, 647), (647, 648), (648, 647), (648, 648)]   # (S, L)
pole_lat = [float(LAT[l - 1, s - 1]) for s, l in pole4]
pole_lon = [float(LON[l - 1, s - 1]) for s, l in pole4]
seam = shown & ((LON < 0.5) | (LON > 359.5))
out['G_geometry_contract'] = {
    'round_trip_max_error_pixels (implementation self-consistency, not external alignment)': float(err.max()),
    'pole_shared_by_pixels (S, L)': pole4,
    'their_centre_latitudes': [round(x, 6) for x in pole_lat],
    'their_centre_longitudes': [round(x, 3) for x in pole_lon],
    'pole_pixels_valid': [bool(shown[l - 1, s - 1]) for s, l in pole4],
    'valid_pixels_within_0.5_deg_of_the_0_360_seam': int(seam.sum()),
    'boundary': 'a pixel is inside the cap when its centre latitude <= -70.0; centres outside: %d, valid outside: %d' % (int((~inside70).sum()), int((vC & ~inside70).sum())),
    'null_inside_cap': int((inside70 & ~vC).sum()),
}

json.dump(out, open(OUT, 'w'), indent=1, sort_keys=False)
print(json.dumps({k: out[k] for k in ('A_integrity', 'B_classes', 'D_declared_outcome')}, indent=1)[:4000])
