"""Sun spec B rev 2 (GPT B2): reproduce COHO hourly field rows from the FIELDS one-minute source, with code and retained
inputs. Pure standard library; tested on Python 3.13 (container) and 3.9 (Chad's Mac). Inputs are pinned by sha256 and refused if they differ.

Usage: python3 field_hourly_check_2.py COHO_CSV ONE_MIN_CSV [ONE_MIN_CSV ...]

For every COHO hour whose whole hour, and the half-hours either side, lie inside a supplied one-minute file, it reports for
two bin rules, [tag, tag+1h) and [tag-30min, tag+30min):
- the count of one-minute vectors used (fill -1e31 or non-finite rows are dropped and counted);
- the mean BR, BT, BN and |mean vector|, unrounded;
- the residual against COHO's printed values (printed to 0.01 nT);
- the mean of the one-minute magnitudes.
One-minute rows are assigned to a bin by their own time tag (HH:MM:30, the minute centre).
"""
import hashlib, json, math, sys
from datetime import datetime, timedelta, timezone

PINS = {
    'PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv': '68ead111c2e90e47818c313f4cba8c76adac3e4e9bb349a02fe27742f74d05fd',
    'PSP_FLD_L2_MAG_RTN_1MIN_20241219T23_20241220T04_hapi.csv': 'b9af5aa8d653bf5ecf11f5392c397c3b0ada87cfcccffa6a4e0e0559a74b76d4',
    'PSP_FLD_L2_MAG_RTN_1MIN_20241224T10_20241224T14_hapi.csv': '399e69f48450075ac009a5a5450d9eb04e9f893a44c57b4b82c2976b406a69a5',
}
FILL = -1e31


def pinned(path):
    name = path.split('/')[-1]
    got = hashlib.sha256(open(path, 'rb').read()).hexdigest()
    if PINS.get(name) != got:
        sys.exit(f'refused: {name} sha256 {got} is not the pinned value')
    return open(path, newline='').read()


def t(s):
    # Python 3.9's fromisoformat takes at most 6 fractional digits; the source prints 9 (all zero in these samples).
    s = s.strip().replace('Z', '+00:00')
    if '.' in s:
        head, rest = s.split('.', 1)
        frac, tz = rest[:-6], rest[-6:]
        s = f'{head}.{frac[:6].ljust(6, "0")}{tz}'
    return datetime.fromisoformat(s)


coho = {}
for line in pinned(sys.argv[1]).strip().splitlines():
    c = line.strip().split(',')
    coho[t(c[0])] = [float(x) for x in c[4:8]]

minutes = []
dropped = 0
spans = []
for p in sys.argv[2:]:
    rows = pinned(p).strip().splitlines()
    first = last = None
    for line in rows:
        c = line.strip().split(',')
        ts, v = t(c[0]), [float(x) for x in c[1:4]]
        first = first or ts; last = ts
        if any((not math.isfinite(x)) or x <= FILL / 10 for x in v):
            dropped += 1
            continue
        minutes.append((ts, v))
    spans.append((first, last))


def stats(a, b):
    sel = [v for ts, v in minutes if a <= ts < b]
    n = len(sel)
    if n == 0:
        return {'n': 0}
    m = [sum(v[k] for v in sel) / n for k in range(3)]
    return {'n': n, 'BR': m[0], 'BT': m[1], 'BN': m[2], 'mag_of_mean': math.sqrt(sum(x * x for x in m)),
            'mean_of_mags': sum(math.sqrt(sum(x * x for x in v)) for v in sel) / n}


H = timedelta(hours=1); HALF = timedelta(minutes=30)
out = {'inputs': {p.split('/')[-1]: PINS[p.split('/')[-1]] for p in sys.argv[1:]}, 'dropped_minute_rows': dropped, 'hours': []}
for tag in sorted(coho):
    if not any(f <= tag - HALF and tag + H <= l + timedelta(minutes=1) for f, l in spans):
        continue
    c = coho[tag]
    row = {'tag': tag.strftime('%Y-%m-%dT%H:%MZ'), 'coho': {'BR': c[0], 'BT': c[1], 'BN': c[2], 'B': c[3]}}
    for name, (a, b) in {'start': (tag, tag + H), 'centred': (tag - HALF, tag + HALF)}.items():
        s = stats(a, b)
        if s['n']:
            s['residual_nT'] = {'BR': s['BR'] - c[0], 'BT': s['BT'] - c[1], 'BN': s['BN'] - c[2], 'B': s['mag_of_mean'] - c[3]}
            s['max_abs_residual_nT'] = max(abs(x) for x in s['residual_nT'].values())
        row[name] = s
    out['hours'].append(row)
for rule in ('start', 'centred'):
    vals = [h[rule]['max_abs_residual_nT'] for h in out['hours'] if h[rule].get('n')]
    out[f'worst_abs_residual_nT_{rule}'] = max(vals) if vals else None
out['hours_tested'] = len(out['hours'])
print(json.dumps(out, indent=1))
