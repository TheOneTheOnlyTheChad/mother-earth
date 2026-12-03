#!/usr/bin/env python3
"""SIGNALS section 3 (Ocean swell): build the pinned display asset from the retained NDBC archive file.

  python3 phase1/signals/build_swell.py <retained ndbc-41025-swden-2026-10-qc.txt>          # write the asset
  python3 phase1/signals/build_swell.py <retained file> --check                             # rebuild, compare byte for byte

Strict (proposal rev 2 §5.6; GPT recheck build notes). Refuses, never guesses:
  - source sha256 must equal SOURCE.json's pin;
  - header must be exactly '#YY MM DD hh mm' + the 47 NDBC WPM centre labels;
  - every row: 5 integer time fields (UTC) + 47 cells; times strictly increasing, no duplicates,
    on the :10/:40 half-hour grid; every cell a finite number >= 0 and < 999 (an input-validation bound
    for this pinned sample, not an NDBC sentinel rule);
  - band 1 (the 0.020 Hz noise band) dropped; the 18-25 Oct 2026 window kept as 336 half-hour slots,
    absent records as null (never filled, never compressed out).
The asset embeds SOURCE.json, so the page makes one request. No network.
"""
import sys, json, math, hashlib, datetime as dt, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC_META = ROOT / 'assets/signals/swell/SOURCE.json'
OUT = ROOT / 'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json'
HEADER_FREQS = ['.0200', '.0325', '.0375', '.0425', '.0475', '.0525', '.0575', '.0625', '.0675', '.0725', '.0775', '.0825',
                '.0875', '.0925', '.1000', '.1100', '.1200', '.1300', '.1400', '.1500', '.1600', '.1700', '.1800', '.1900',
                '.2000', '.2100', '.2200', '.2300', '.2400', '.2500', '.2600', '.2700', '.2800', '.2900', '.3000', '.3100',
                '.3200', '.3300', '.3400', '.3500', '.3650', '.3850', '.4050', '.4250', '.4450', '.4650', '.4850']
# NDBC "Description of NDBC wave spectra" (faq/wavespectra.shtml): bands 2-47
CENTRES = [0.0325 + 0.005 * i for i in range(13)] + [0.10 + 0.01 * i for i in range(26)] + [0.365 + 0.02 * i for i in range(7)]
WIDTHS = [0.005] * 13 + [0.010] * 26 + [0.020] * 7
WIN0, NSLOT = dt.datetime(2026, 10, 18, 0, 10), 336


class Refused(Exception):
    pass


def parse(raw, expected_sha=None):
    """Return {datetime: [47 floats]} or raise Refused."""
    if expected_sha is not None and hashlib.sha256(raw).hexdigest() != expected_sha:
        raise Refused('source sha256 does not match the pin')
    try:
        text = raw.decode('ascii')
    except UnicodeDecodeError:
        raise Refused('source is not ASCII')
    lines = text.split('\n')
    hdr = lines[0].split()
    if hdr[:5] != ['#YY', 'MM', 'DD', 'hh', 'mm'] or hdr[5:] != HEADER_FREQS:
        raise Refused('header differs from the WPM band list')
    recs, prev = {}, None
    for n, line in enumerate(lines[1:], 2):
        if not line.strip():
            if any(l.strip() for l in lines[n:]):
                raise Refused(f'blank line inside the data at line {n}')
            continue
        p = line.split()
        if len(p) != 52:
            raise Refused(f'line {n}: {len(p)} fields, expected 52')
        try:
            t = dt.datetime(*map(int, p[:5]))
        except ValueError:
            raise Refused(f'line {n}: bad time')
        if t.minute not in (10, 40) or t.second:
            raise Refused(f'line {n}: time {t} off the :10/:40 grid')
        if prev is not None and t <= prev:
            raise Refused(f'line {n}: time {t} not after {prev} (duplicate or out of order)')
        prev = t
        vals = []
        for c in p[5:]:
            try:
                v = float(c)
            except ValueError:
                raise Refused(f'line {n}: non-numeric cell {c!r}')
            if not math.isfinite(v) or v < 0 or v >= 999:
                raise Refused(f'line {n}: cell {c!r} outside [0, 999)')
            vals.append(v)
        recs[t] = vals
    if not recs:
        raise Refused('no records')
    return recs


def build(src_path):
    meta = json.loads(SRC_META.read_text(encoding='utf-8'))
    recs = parse(pathlib.Path(src_path).read_bytes(), meta['source_sha256'])
    slots = [WIN0 + dt.timedelta(minutes=30 * i) for i in range(NSLOT)]
    inside = [t for t in recs if slots[0] <= t <= slots[-1]]
    if any(t not in set(slots) for t in inside):
        raise Refused('a record inside the window is off the slot grid')
    rows = [recs[t][1:] if t in recs else None for t in slots]
    asset = {
        'format': 1,
        'id': meta['id'],
        'source': meta,
        'unit': 'm2/Hz',
        'slot0': slots[0].strftime('%Y-%m-%dT%H:%MZ'),
        'step_min': 30,
        'nslots': NSLOT,
        'freq': [round(c, 4) for c in CENTRES],
        'bw': WIDTHS,
        's': rows,
    }
    return (json.dumps(asset, ensure_ascii=False, separators=(',', ':')) + '\n').encode('utf-8')


def main(argv):
    if len(argv) < 2:
        sys.exit(__doc__)
    try:
        data = build(argv[1])
    except Refused as e:
        sys.exit(f'REFUSED: {e}')
    if '--check' in argv:
        old = OUT.read_bytes()
        if old != data:
            sys.exit(f'CHECK FAILED: rebuilt asset differs from {OUT.name}')
        print(f'check ok: {OUT.name} {len(data)} B sha256 {hashlib.sha256(data).hexdigest()}')
    else:
        OUT.write_bytes(data)
        print(f'wrote {OUT.name} {len(data)} B sha256 {hashlib.sha256(data).hexdigest()}')


if __name__ == '__main__':
    main(sys.argv)
