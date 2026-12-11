#!/usr/bin/env python3
"""SIGNALS C4 (§3 directional waves): build the pinned direction asset from the retained NDBC QC October 2026 files.

  python3 -I phase1/signals/build_swelldir.py <dir with the four .gz> <retained §3 swden .txt>           # write the asset
  python3 -I phase1/signals/build_swelldir.py <dir> <swden .txt> --check                                 # rebuild, compare byte for byte

Contract: docs/concepts/SIGNALS-C4-DIRECTIONAL-SWELL-ASSESSMENT.md rev 4 §3.3–§3.7, §6.1–§6.2. Refuses, never guesses:
  - each .gz and its decompressed text must equal its sha256 pin; the §3 density text must equal §3's pin;
  - headers must be exactly '#YY MM DD hh mm' + §3's 47 WPM labels (no rounding, no nearest matching);
  - every product's record stamps must equal the density file's stamps exactly (whole month);
  - every cell must match the representation recorded at acquisition (plain integers); a cell is missing only if it is
    one of NDBC's documented spellings for the product (alpha 999 / 999.0, r 999 / 999.00), else it must be in range
    (alpha 0–360 degrees; r 0–100 printed hundredths);
  - scaling: r is stored exactly as printed (hundredths) with scale 0.01 recorded once, from the product identity;
  - band 1 (0.020 Hz noise band) dropped as in §3; the 18–25 Oct window kept as 336 half-hour slots, absent records null.
No network. Prints the asset size.
"""
import sys, re, gzip, json, hashlib, datetime as dt, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / 'assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json'
BASE = 'https://www.ndbc.noaa.gov/data/{}/Oct/41025a2026.txt.gz'
NAME = 'ndbc-41025-{}-2026-10-qc-41025a2026.txt.gz'
PINS = {   # product: (gz bytes, gz sha256, Last-Modified, text bytes, text sha256)
    'swdir': (105555, 'bbdef20c33edf86c4ed3a05fe98d9efd216de979c311b7d32fbc0a514beb6546', 'Mon, 16 Nov 2026 15:02:16 GMT', 512772, '3c14a3eac17f026ed5e3fbe61ea8eb882dd195d37e132e892d0aaccec35432db'),
    'swdir2': (108560, '48446752f60580df722cc81a6cb70f24a6be112451b2d523b00f543608844715', 'Mon, 16 Nov 2026 15:02:17 GMT', 512772, 'bb921312d834f797a039621e46b93b04e1b09bed7649e3b8dca1353c1ac7f194'),
    'swr1': (86566, '1ce8f0214feac4cf6a37b76e3837b81b7a926c6f4d96ef667f7b1fca589e06ff', 'Mon, 16 Nov 2026 15:02:18 GMT', 512772, 'bdd718dd17cfd329736bcabd2380d84fdcecb619875ab6258b55805385e432f3'),
    'swr2': (91339, '1f033f704f0e5250a1c881e9cb1cdc06c469046b8c13e2c9e5413e58427572a7', 'Mon, 16 Nov 2026 15:02:19 GMT', 512772, '9c877ce537e60a1e800391f0bb79644b92f0b9ead663b2a367f6312ef0da77e0'),
}
DENSITY_PIN = 'c540e00cedc1e324094c19afdd64aa0c867861827eb8c645c69a4ca6c78e9563'
KEY = {'swdir': 'a1', 'swdir2': 'a2', 'swr1': 'r1', 'swr2': 'r2'}
RANGE = {'swdir': (0, 360), 'swdir2': (0, 360), 'swr1': (0, 100), 'swr2': (0, 100)}
MISSING = {'swdir': {'999', '999.0'}, 'swdir2': {'999', '999.0'}, 'swr1': {'999', '999.00'}, 'swr2': {'999', '999.00'}}
INT = re.compile(r'^\d+$')
HEADER_FREQS = ['.0200', '.0325', '.0375', '.0425', '.0475', '.0525', '.0575', '.0625', '.0675', '.0725', '.0775', '.0825',
                '.0875', '.0925', '.1000', '.1100', '.1200', '.1300', '.1400', '.1500', '.1600', '.1700', '.1800', '.1900',
                '.2000', '.2100', '.2200', '.2300', '.2400', '.2500', '.2600', '.2700', '.2800', '.2900', '.3000', '.3100',
                '.3200', '.3300', '.3400', '.3500', '.3650', '.3850', '.4050', '.4250', '.4450', '.4650', '.4850']
WIN0, NSLOT = dt.datetime(2026, 10, 18, 0, 10), 336


class Refused(Exception):
    pass


def table(text, what):
    """Return (ordered stamps, {stamp: [47 cell strings]}) or raise Refused."""
    lines = text.split('\n')
    hdr = lines[0].split()
    if hdr[:5] != ['#YY', 'MM', 'DD', 'hh', 'mm'] or hdr[5:] != HEADER_FREQS:
        raise Refused(f'{what}: header labels differ from §3\'s WPM labels')
    order, rows = [], {}
    for n, line in enumerate(lines[1:], 2):
        if not line.strip():
            if any(l.strip() for l in lines[n:]):
                raise Refused(f'{what}: blank line inside the data at line {n}')
            continue
        f = line.split()
        if len(f) != 52:
            raise Refused(f'{what}: line {n} has {len(f)} fields, expected 52')
        try:
            t = dt.datetime(*map(int, f[:5]))
        except ValueError:
            raise Refused(f'{what}: line {n}: bad time')
        if t in rows:
            raise Refused(f'{what}: duplicate stamp {t}')
        order.append(t); rows[t] = f[5:]
    return order, rows


def cell(c, prod, where):
    """Printed integer, or None for a documented missing spelling; anything else is refused."""
    if c in MISSING[prod]:
        return None
    if not INT.match(c):
        raise Refused(f'{prod}: {where}: unexpected representation {c!r}')
    v = int(c); lo, hi = RANGE[prod]
    if not lo <= v <= hi:
        raise Refused(f'{prod}: {where}: value {c} outside {lo}–{hi} and not a documented missing spelling')
    return v


def build(texts, density_text):
    """texts: {product: decompressed text}. Returns the asset dict (identity pins are checked by load())."""
    d_order, _ = table(density_text, 'swden')
    out, seen = {}, {}
    for prod in PINS:
        order, rows = table(texts[prod], prod)
        if order != d_order:
            extra = sorted(set(order) - set(d_order))[:3]; missing = sorted(set(d_order) - set(order))[:3]
            raise Refused(f'{prod}: record stamps differ from the density file (extra {extra}, missing {missing}, or order)')
        grid, miss = [], {}
        for i in range(NSLOT):
            t = WIN0 + dt.timedelta(minutes=30 * i)
            if t not in rows:
                grid.append(None); continue
            vals = []
            for k, c in enumerate(rows[t][1:], 2):
                v = cell(c, prod, f'{t:%Y-%m-%d %H:%M} band {k}')
                if v is None: miss[c] = miss.get(c, 0) + 1
                vals.append(v)
            grid.append(vals)
        # whole-month validation of representation and range too (not only the window)
        for t in order:
            for k, c in enumerate(rows[t], 1):
                cell(c, prod, f'{t:%Y-%m-%d %H:%M} band {k}')
        out[KEY[prod]] = grid; seen[prod] = miss
    absent = [i for i in range(NSLOT) if out['a1'][i] is None]
    if any([out[k][i] is None for i in absent] != [True] * len(absent) for k in out):
        raise Refused('products disagree on absent slots')
    src = {
        'id': 'sig-03-ndbc41025-2026-10-18-dir',
        'producer': 'NOAA National Data Buoy Center (NDBC)',
        'product': 'Spectral wave direction data (alpha1, alpha2, r1, r2), quality-controlled monthly files, October 2026',
        'files': {p: {'url': BASE.format(p), 'gz_bytes': PINS[p][0], 'gz_sha256': PINS[p][1], 'last_modified': PINS[p][2],
                      'text_bytes': PINS[p][3], 'text_sha256': PINS[p][4]} for p in PINS},
        'listed_at': 'https://www.ndbc.noaa.gov/station_history.php?station=41025 (Quality controlled data for 2026, Oct)',
        'retrieved': '2026-12-11 14:35–14:43 UTC, browser fetch, cache no-store; originals retained privately with hashes',
        'aligned_with': f'§3 density file (sha256 {DENSITY_PIN}): identical header labels and record stamps',
        'interval_utc': ['2026-10-18T00:10Z', '2026-10-24T23:40Z'],
        'bands': 'NDBC WPM bands 2–47 (as §3); band 1 (0.020 Hz noise band) dropped',
        'conventions': 'alpha1 = mean wave direction, alpha2 = principal wave direction, degrees from true North, clockwise, direction waves come FROM (NDBC). alpha2: NDBC adds 180° where needed to stay near alpha1.',
        'precision': 'alpha printed in whole degrees; r1, r2 printed in hundredths (NDBC: historical files scaled by 100). Stored exactly as printed.',
        'scale': {'a1': 1, 'a2': 1, 'r1': 0.01, 'r2': 0.01},
        'missing_spellings_seen': seen,
        'missing': 'Documented NDBC spellings (999, 999.0 / 999.00) would be null; none occur in this sample. The absent half-hour 20 Oct 14:10 UTC is null.',
        'processing': 'None beyond parsing. Spread (circular width, Kuik et al. 1988) = sqrt(2(1 - r1)) computed by Mother Earth in the page.',
        'licence': 'U.S. public domain (NWS/NOAA); https://www.weather.gov/disclaimer',
        'credit': 'NOAA NDBC. Display and calculations by Mother Earth; no endorsement by NOAA is implied.',
    }
    return {'schema': 'me-signals-swelldir-1', 'source': src, 'slot0': '2026-10-18T00:10Z', 'step_min': 30, 'nslots': NSLOT,
            'nbands': 46, 'a1': out['a1'], 'a2': out['a2'], 'r1': out['r1'], 'r2': out['r2']}


def load(src_dir, density_path):
    texts = {}
    for p, (gzb, gzs, _, tb, ts) in PINS.items():
        raw = (pathlib.Path(src_dir) / NAME.format(p)).read_bytes()
        if len(raw) != gzb or hashlib.sha256(raw).hexdigest() != gzs:
            raise Refused(f'{p}: .gz does not match its pin')
        u = gzip.decompress(raw)
        if len(u) != tb or hashlib.sha256(u).hexdigest() != ts:
            raise Refused(f'{p}: decompressed text does not match its pin')
        texts[p] = u.decode('ascii')
    d = pathlib.Path(density_path).read_bytes()
    if hashlib.sha256(d).hexdigest() != DENSITY_PIN:
        raise Refused('§3 density text does not match its pin')
    return texts, d.decode('ascii')


def encode(asset):
    return json.dumps(asset, separators=(',', ':'), ensure_ascii=False).encode('utf-8')


if __name__ == '__main__':
    texts, dens = load(sys.argv[1], sys.argv[2])
    body = encode(build(texts, dens))
    if '--check' in sys.argv:
        same = OUT.read_bytes() == body
        print('check:', 'byte-identical' if same else 'DIFFERS', len(body), 'B'); sys.exit(0 if same else 1)
    OUT.parent.mkdir(parents=True, exist_ok=True); OUT.write_bytes(body)
    print('wrote', OUT.relative_to(ROOT), len(body), 'B sha256', hashlib.sha256(body).hexdigest())
