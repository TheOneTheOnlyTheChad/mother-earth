"""Parker measurements panel data for sun.html (Sun step 2 rev 2 proposal §5.2; Chad's go 30 Nov 2026, D8 arc).
Pure standard library. Input pinned by sha256 (retained on Chad's Mac: _source-data/sun-parker-b/, "S1"):
  PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv  (NASA SPDF COHOWeb, DOI 10.48322/19ed-kz70, via CDAWeb HAPI)
Columns used (HAPI order, docs/concepts/SUN-PARKER-DATA-ASSESSMENT.md rev 2.1): time, B (col 7), ProtonSpeed (col 11),
protonDensity (col 14), protonTemp (col 15; Sun additions A, docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md). Fill -1.0E31.
The HAPI parameter order is asserted from the pinned info response phase1/sunref/hapi_info_PSP_COHO1HR_MERGED_MAG_PLASMA.json
(read 30 Nov 2026 17:37:03 UTC; also retained on the Mac in _source-data/sun-parker-b/).
Output: assets/sun/parker-coho-2024-12-22_27.json — 121 hourly rows, 22 Dec 2024 00:00 to 27 Dec 2024 00:00 UTC inclusive.
  A row's time is the start of its hour; the value is that hour's mean (field: magnitude of the mean vector; speed: magnitude
  of the mean velocity; density: mean), as established in the assessment for the hours checked.
  Status per series per row: 'v' value | 'u' unavailable in this hourly product (fill) | 'p' partial hour (plasma, 22 Dec 12:00:
  SPC records in the sampled edge end at 12:13:00, docs/research/sun-b/step2/plasma_hourly_check_3.out.json) |
  'q' partial hour whose within-hour support for THIS quantity was not verified (temperature, 22 Dec 12:00).
  Temperature is the published hourly radial (1-D fit) value; its reduction rule and constant are not established.
  The last row's hour runs past the checked path (27 Dec 00:00); the page says so.
Usage: python3 build_parker_coho.py COHO_CSV OUT_JSON [--check]
"""
import hashlib, json, math, sys
from datetime import datetime, timedelta, timezone

PIN = '68ead111c2e90e47818c313f4cba8c76adac3e4e9bb349a02fe27742f74d05fd'
INFO = __file__.rsplit('/', 1)[0] + '/hapi_info_PSP_COHO1HR_MERGED_MAG_PLASMA.json' if '/' in __file__ else 'hapi_info_PSP_COHO1HR_MERGED_MAG_PLASMA.json'
INFO_PIN = 'ce4c3bc34426a5a56f3fcdd035dc2ae8b5f317548e86f5e73f57ef08d08884df'
EXPECT = {7: ('B', 'nT'), 11: ('ProtonSpeed', 'km/s'), 14: ('protonDensity', 'N/cm3'), 15: ('protonTemp', 'deg K')}
FILL = -1e31
T0 = datetime(2024, 12, 22, tzinfo=timezone.utc)
N = 121
PARTIAL = {('2024-12-22T12:00:00Z', 'speed'), ('2024-12-22T12:00:00Z', 'density')}
UNVERIFIED = {('2024-12-22T12:00:00Z', 'temp')}   # partial hour, support for this quantity not verified -> 'q'
COL = {'field': (7, 2), 'speed': (11, 1), 'density': (14, 1), 'temp': (15, 0)}   # column, decimals printed by the source


def check_order(info=None, info_pin=INFO_PIN):
    raw = open(info or INFO, 'rb').read()
    got = hashlib.sha256(raw).hexdigest()
    if got != info_pin:
        sys.exit(f'refused: HAPI info sha256 {got} is not the pinned value')
    ps = json.loads(raw)['parameters']
    if len(ps) != 16:
        sys.exit(f'refused: HAPI info lists {len(ps)} parameters, expected 16')
    for col, (name, unit) in EXPECT.items():
        p = ps[col]
        if p['name'] != name or p['units'] != unit or float(p['fill']) != FILL:
            sys.exit(f'refused: HAPI parameter {col} is {p["name"]} ({p["units"]}, fill {p["fill"]}), expected {name} ({unit})')


def iso(d):
    return d.strftime('%Y-%m-%dT%H:%M:%SZ')


def build(path, t0=T0, n=N, pin=PIN, info=None, info_pin=INFO_PIN, col=None):
    check_order(info, info_pin)
    cols = dict(COL, **(col or {}))
    raw = open(path, 'rb').read()
    got = hashlib.sha256(raw).hexdigest()
    if got != pin:
        sys.exit(f'refused: input sha256 {got} is not the pinned value')
    rows = {}
    for line in raw.decode().strip().splitlines():
        c = line.strip().split(',')
        if len(c) != 16:
            sys.exit(f'refused: a row has {len(c)} columns, expected 16')
        rows[c[0][:19] + 'Z'] = c
    out = {k: [] for k in cols}
    st = {k: [] for k in cols}
    for i in range(n):
        tag = iso(t0 + timedelta(hours=i))
        c = rows.get(tag)
        if c is None:
            sys.exit(f'refused: no row for {tag}')
        for k, (cn, dp) in cols.items():
            v = float(c[cn])
            if not math.isfinite(v) or v <= FILL / 10:
                out[k].append(None); st[k].append('u')
            else:
                out[k].append(int(round(v)) if dp == 0 else round(v, dp))
                st[k].append('p' if (tag, k) in PARTIAL else 'q' if (tag, k) in UNVERIFIED else 'v')
    for k in cols:
        for tag, kk in PARTIAL | UNVERIFIED:
            want = 'p' if (tag, kk) in PARTIAL else 'q'
            j = int((datetime.strptime(tag, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=timezone.utc) - t0).total_seconds() // 3600)
            if kk == k and 0 <= j < n and st[k][j] != want:
                sys.exit(f'refused: {tag} {k} expected a value marked {want}')
    if 'temp' in st and 'density' in st and [s == 'u' for s in st['temp']] != [s == 'u' for s in st['density']]:
        sys.exit('refused: temperature gaps differ from density gaps (checked identical in the retained file)')
    doc = {
        'schema': 1, 'kind': 'parker-coho-hourly',
        'source': {'dataset': 'PSP_COHO1HR_MERGED_MAG_PLASMA', 'doi': '10.48322/19ed-kz70', 'provider': 'NASA SPDF COHOWeb (via CDAWeb HAPI)',
                   'input_file': path.split('/')[-1], 'input_sha256': PIN,
                   'credit': 'Parker Solar Probe FIELDS and SWEAP/SPC teams; hourly merged product from NASA SPDF COHOWeb.'},
        'time': {'start': iso(T0), 'step_s': 3600, 'n': N, 'row_time': 'start of the hour; value = that hour\'s mean',
                 'end_note': 'the last row\'s hour continues beyond the checked path (27 Dec 2024 00:00 UTC)'},
        'series': {
            'field': {'label': 'Strength of the hour\'s average field', 'unit': 'nT', 'instrument': 'FIELDS', 'values': out['field'], 'status': ''.join(st['field'])},
            'speed': {'label': 'Proton speed', 'unit': 'km/s', 'instrument': 'SPC', 'values': out['speed'], 'status': ''.join(st['speed'])},
            'density': {'label': 'Proton density', 'unit': 'cm⁻³', 'instrument': 'SPC', 'values': out['density'], 'status': ''.join(st['density'])},
            'temp': {'label': 'Radial proton temperature', 'unit': 'K', 'instrument': 'SPC',
                     'method': 'published hourly value; radial component from the SPC 1-D Maxwellian fit (good quality); conversion constant and record selection not stated by the provider',
                     'values': out['temp'], 'status': ''.join(st['temp'])},
        },
        'status_codes': {'v': 'value', 'u': 'unavailable in this hourly product', 'p': 'partial hour (about 13 min of records sampled)',
                         'q': 'published hourly value; this quantity\'s within-hour support not verified'},
        'hapi_info_sha256': INFO_PIN,
        'gap_note': 'SPC plasma values unavailable in this hourly product; the cause is not established.',
        'builder': 'phase1/sunref/build_parker_coho.py',
    }
    return (json.dumps(doc, separators=(',', ':'), ensure_ascii=False) + '\n').encode()


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    b = build(sys.argv[1])
    if '--check' in sys.argv[3:]:
        same = open(sys.argv[2], 'rb').read() == b
        print('check: ' + ('OK' if same else 'DIFFERS'), len(b), 'B'); sys.exit(0 if same else 1)
    open(sys.argv[2], 'wb').write(b)
    print(sys.argv[2], len(b), hashlib.sha256(b).hexdigest())
