#!/usr/bin/env python3
"""SIGNALS C8 (§4 soundscape context): build the day-view assets from NOAA's HMD day file for NRS11, 15 Nov 2020.

Contract: docs/concepts/SIGNALS-C8-SOUNDSCAPE-CONTEXT-ASSESSMENT.md rev 2 (§3, §5, §6) with Chad's agreed D1-D11 (10 Dec 2026)
and GPT's rev 2 recheck clarifications (rows mixing checked and unchecked source columns are "partly checked").

Usage (Python standard library only; the inputs are private and stay on the Mac):
    python3 -I phase1/signals/build_soundscape.py "<path to _source-data/signals-sound>"           # write
    python3 -I phase1/signals/build_soundscape.py "<path to _source-data/signals-sound>" --check   # compare, write nothing

Writes (deterministic):
    assets/signals/soundscape/nrs11-20201115-hmd-day-r160.bin    1,440 x 160 uint8 codes, minute-major
    assets/signals/soundscape/nrs11-20201115-hmd-clip-vs-day.json clip minute (NOAA tenths) and P5/P50/P95 per band
    assets/signals/soundscape/SOURCE.json                         build record (never fetched by the page)
    signals-soundscape.js, between the BUILDER DATA markers        pins, row band counts, row check status, short minutes
"""
import csv, datetime as dt, hashlib, json, math, os, sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'signals', 'soundscape')
MODULE = os.path.join(ROOT, 'signals-soundscape.js')
CSV_NAME = 'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv'
META_NAME = 'NRS_11_20191023-20211004_HMD_v3-metadata.json'
PINS = {CSV_NAME: 'c0d9ae83e56f9926cccdfad7de90203698c8ac0980190581699400ab2c2459de',
        META_NAME: 'aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c'}
BIN_NAME, JSON_NAME = 'nrs11-20201115-hmd-day-r160.bin', 'nrs11-20201115-hmd-clip-vs-day.json'
R, LO, K0, K_TOP = 160, 10.0, 2639, 3301          # display rows; 10 Hz; first millidecade; last band at or below 2,000 Hz
TOP = 10 ** (K_TOP / 1000)                        # upper edge of the k=3301 band (centre 1,997.6 Hz) = 1,999.86 Hz
CLIP_ROW = 726                                    # 12:06 UTC (nominal): NRS11_20201115_111523.flac + 3,037 s
CAPS = {'bin': 230400, 'json': 19000}


def sha256(b):
    return hashlib.sha256(b).hexdigest()


def k_of(f):
    return round(1000 * math.log10(f) + 0.5)


def band_edges(f):
    """Reference definition (erratum to Martin et al. 2021a, eq. (2) and Table 1, read in full by GPT): 1 Hz bands integer-centred
    with half-integer edges; the band labelled 434 ends at 434.51 Hz; from the band labelled 435 (k=2639, centre 435.01 Hz) on,
    millidecade k spans 10^((k-1)/1000)..10^(k/1000) Hz from the unrounded integer index."""
    if f >= 435:
        k = k_of(f)
        return 10 ** ((k - 1) / 1000), 10 ** (k / 1000)
    if f == 434:
        return 433.5, 10 ** ((K0 - 1) / 1000)
    return f - 0.5, f + 0.5


def enc(L):
    """Codec (assessment rev 2 §6.1): strict range tests on the unquantised level, then round half up."""
    if L < 40:
        return 0
    if L > 120:
        return 255
    return 1 + math.floor(2 * (L - 40) + 0.5)


def rle(xs):
    out, i = [], 0
    while i < len(xs):
        j = i
        while j < len(xs) and xs[j] == xs[i]:
            j += 1
        out.append(f'{xs[i]}*{j - i}' if j - i > 1 else str(xs[i]))
        i = j
    return ','.join(out)


def pct(sorted_vals, q):
    return sorted_vals[max(1, math.ceil(q / 100 * len(sorted_vals))) - 1]


class BuildError(Exception):
    pass


def verify_pins(folder):
    for name, want in PINS.items():
        got = sha256(open(os.path.join(folder, name), 'rb').read())
        if got != want:
            raise BuildError(f'pin mismatch: {name} {got}')
    return open(os.path.join(folder, CSV_NAME), encoding='utf-8', newline='').read()


def parse(text):
    """Parse the HMD day CSV text; raise BuildError on any violation of the expected layout."""
    rows = list(csv.reader(text.splitlines()))
    header, rows = rows[0], rows[1:]
    if header[1] != '0' or header[2] != '0':
        raise BuildError('header: expected two "0" cells (unlabelled column, then the 0 Hz band)')
    freqs = [float(c) for c in header[2:]]
    if not all(b > a for a, b in zip(freqs, freqs[1:])):
        raise BuildError('frequencies not strictly increasing')
    times = [r[0] for r in rows]
    parsed = [dt.datetime.strptime(t, '%d-%b-%Y %H:%M:%S') for t in times]
    if [p.replace(second=0) for p in parsed] != [dt.datetime(2020, 11, 15) + dt.timedelta(minutes=m) for m in range(1440)]:
        raise BuildError('rows are not the 1,440 minutes of 15 Nov 2020')
    disp = [j for j, f in enumerate(freqs) if LO <= f <= 2000]
    vals = []
    for r in rows:
        v = []
        for j in disp:
            x = float(r[2 + j])
            if not math.isfinite(x):
                raise BuildError('non-finite value inside 10-2,000 Hz')
            v.append(x)
        vals.append(v)
    return header, freqs, times, parsed, [r[1] for r in rows], disp, vals


def build(text):
    header, freqs, times, parsed, col1, disp, vals = parse(text)
    dfreq = [freqs[j] for j in disp]
    ks = [k_of(f) for f in dfreq if f >= 435]
    if len(dfreq) != 1088 or ks[0] != K0 or ks[-1] != K_TOP or any(b - a != 1 for a, b in zip(ks, ks[1:])):
        raise BuildError('band layout differs from the reference definition')
    if not all(abs(f - round(10 ** ((k - 0.5) / 1000), 1)) < 1e-9 for f, k in zip([f for f in dfreq if f >= 435], ks)):
        raise BuildError('millidecade labels differ from the reference centres')
    ext = [band_edges(f) for f in dfreq]
    checked_band = [10 <= f <= 435 for f in dfreq]   # section 4's comparison set: columns labelled 10-435 Hz (incl. the k=2639 band)

    edges = [LO * (TOP / LO) ** (r / R) for r in range(R + 1)]
    weights = []
    for r in range(R):
        a, b = edges[r], edges[r + 1]
        weights.append([(k, min(b, e1) - max(a, e0)) for k, (e0, e1) in enumerate(ext) if min(b, e1) > max(a, e0)])
    status = []
    for ws in weights:
        c = [checked_band[k] for k, _ in ws]
        status.append(2 if all(c) else 0 if not any(c) else 1)   # 2 checked, 1 partly checked, 0 not checked

    codes = bytearray()
    for i in range(1440):
        lin = [10 ** (v / 10) for v in vals[i]]
        for ws in weights:
            tot = sum(w for _, w in ws)
            codes.append(enc(10 * math.log10(sum(lin[k] * w for k, w in ws) / tot)))
    codes = bytes(codes)

    tenths = lambda x: int(round(x * 10))
    P = []
    for k in range(len(disp)):
        col = sorted(vals[i][k] for i in range(1440))
        P.append((pct(col, 5), pct(col, 50), pct(col, 95)))
    J = {'schema': 'me-signals-soundscape-1',
         'source': {'doi': '10.25921/tr4q-xa94', 'file': CSV_NAME, 'station': 'NRS11', 'date': '2020-11-15'},
         'units': 'dB re 1 uPa^2/Hz', 'scale': 0.1, 'bands': len(disp), 'clip_row': CLIP_ROW, 'clip_time': '12:06',
         'clip': [tenths(v) for v in vals[CLIP_ROW]],
         'P5': [tenths(p[0]) for p in P], 'P50': [tenths(p[1]) for p in P], 'P95': [tenths(p[2]) for p in P]}
    jbytes = (json.dumps(J, separators=(',', ':'), ensure_ascii=True) + '\n').encode()

    short = []
    for i, (c, p, t) in enumerate(zip(col1, parsed, times)):
        if c != '60' or p.second:
            short.append([i, int(c), t[12:] if p.second else ''])
    meta = {'bin': [BIN_NAME, len(codes), sha256(codes)], 'json': [JSON_NAME, len(jbytes), sha256(jbytes)],
            'nb': ''.join(chr(48 + len(ws)) for ws in weights), 'chk': rle(status), 'short': short}
    record = {
        'format': 1, 'id': 'sig-04-c8-nrs11-20201115-hmd-day',
        'section': '4. Underwater sound: soundscape context (C8)',
        'producer': 'NOAA OAR PMEL, NMFS, NOS ONMS and DOI NPS (NRS); Hybrid Millidecade Spectra v3 (doi:10.25921/tr4q-xa94), MANTA 9.6.12',
        'inputs': {name: {'sha256': want} for name, want in PINS.items()},
        'inputs_note': 'Private on the Mac (_source-data/signals-sound/); the metadata file holds staff contact details and is not copied.',
        'rules': {
            'bands': 'reference definition: 1 Hz bands integer-centred (band 434 ends at 434.51 Hz); from the band labelled 435 (k=2639), millidecade k spans 10^((k-1)/1000)..10^(k/1000) Hz (erratum to Martin et al. 2021a, eq. (2), Table 1; NOAA/MANTA code not read)',
            'rows': f'{R} log-spaced rows from {LO} Hz to {TOP:.4f} Hz; each = bandwidth-weighted mean PSD (linear) of overlapping NOAA bands; PSD taken as constant within each NOAA band (assumption); every minute kept',
            'codec': 'L<40 -> 0; L>120 -> 255; else 1+floor(2*(L-40)+0.5) -> 1..161, decoding to 40+0.5*(code-1) dB; other codes invalid',
            'row_status': '2 checked (all source columns labelled 10-435 Hz), 1 partly checked (mixed), 0 not checked (none)',
            'percentiles': 'P5/P50/P95: nearest-rank ascending percentiles of the 1,440 published minute values per band (Mother Earth)',
            'unlabelled_column': 'NOAA per-minute integer column with no label; values other than 60 listed in the module with printed times'},
        'outputs': {BIN_NAME: {'bytes': len(codes), 'sha256': sha256(codes)}, JSON_NAME: {'bytes': len(jbytes), 'sha256': sha256(jbytes)}},
        'measured': {'rows_single_band': sum(1 for ws in weights if len(ws) == 1), 'max_bands_in_row': max(len(ws) for ws in weights),
                     'row_status_counts': {'checked': status.count(2), 'partly': status.count(1), 'not_checked': status.count(0)},
                     'codes_below': codes.count(0), 'codes_above': codes.count(255), 'clip_row_time': times[CLIP_ROW]},
        'caps': CAPS,
    }
    rbytes = (json.dumps(record, indent=1, ensure_ascii=True) + '\n').encode()
    return codes, jbytes, rbytes, meta


def module_with(meta):
    src = open(MODULE, encoding='utf-8').read()
    a, z = '/* BEGIN BUILDER DATA */\n', '/* END BUILDER DATA */'
    i, j = src.index(a) + len(a), src.index(z)
    block = 'const META = ' + json.dumps(meta, separators=(',', ':'), ensure_ascii=True) + ';\n'
    return src[:i] + block + src[j:]


def main():
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    try:
        codes, jbytes, rbytes, meta = build(verify_pins(sys.argv[1]))
    except BuildError as e:
        sys.exit(str(e))
    if len(codes) > CAPS['bin'] or len(jbytes) > CAPS['json']:
        sys.exit(f'over cap: bin {len(codes)} json {len(jbytes)}')
    mod = module_with(meta)
    targets = {os.path.join(OUT, BIN_NAME): codes, os.path.join(OUT, JSON_NAME): jbytes, os.path.join(OUT, 'SOURCE.json'): rbytes,
               MODULE: mod.encode()}
    if sys.argv[2:] == ['--check']:
        bad = [p for p, b in targets.items() if not os.path.exists(p) or open(p, 'rb').read() != b]
        print('check:', 'OK' if not bad else 'DIFFERS ' + ', '.join(os.path.relpath(p, ROOT) for p in bad))
        sys.exit(1 if bad else 0)
    os.makedirs(OUT, exist_ok=True)
    for p, b in targets.items():
        open(p, 'wb').write(b)
    print(json.dumps({'bin': meta['bin'], 'json': meta['json'], 'status': json.loads(rbytes)['measured']}, indent=1))


if __name__ == '__main__':
    main()
