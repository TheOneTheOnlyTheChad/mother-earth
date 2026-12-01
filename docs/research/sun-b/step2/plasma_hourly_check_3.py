"""Sun step 2, assessment B, O1: how COHO's hourly plasma rows are made from the SPC level-3 source.
Standard library only; tested on Python 3.13 and 3.9. Inputs are pinned by sha256 and refused otherwise.

Usage: python3 plasma_hourly_check_3.py COHO_CSV SPC_L3I_CSV

SPC_L3I_CSV columns (HAPI order): time, general_flag, vp_fit_RTN_gd (3), np_fit_gd, wp_fit_gd.
For each COHO hour whose bins lie inside the SPC file, and for two bin rules ([tag, tag+1h) and [tag-30min, tag+30min)):
- count of SPC records, records with general_flag 0, and records with all *_gd values present (used);
- unrounded mean VR, VT, VN; |mean vector| (compared with ProtonSpeed); mean of per-record speeds;
- mean density; temperature both as mean of per-record m_p w^2 / (2 k) and from the mean w;
- residuals against COHO's printed values.
"""
import hashlib, json, math, sys
from datetime import datetime, timedelta

PINS = {
    'PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv': '68ead111c2e90e47818c313f4cba8c76adac3e4e9bb349a02fe27742f74d05fd',
    'spc_l3i_20241219T23_20241220T04_flag_vp_np_wp.csv': '4e4a0d9253cd9f8c8a888b10003d6ed12092f8c25448c599a7ee64873075ccda',
}
MP, KB = 1.67262192369e-27, 1.380649e-23   # CODATA 2018 proton mass (kg), Boltzmann (J/K)


def pinned(path):
    name = path.split('/')[-1]
    got = hashlib.sha256(open(path, 'rb').read()).hexdigest()
    if PINS.get(name) != got:
        sys.exit(f'refused: {name} sha256 {got} is not the pinned value')
    return open(path, newline='').read()


def t(s):
    s = s.strip().replace('Z', '+00:00')
    if '.' in s:
        head, rest = s.split('.', 1)
        frac, tz = rest[:-6], rest[-6:]
        s = f'{head}.{frac[:6].ljust(6, "0")}{tz}'
    return datetime.fromisoformat(s)


coho = {}
for line in pinned(sys.argv[1]).strip().splitlines():
    c = line.strip().split(',')
    v = [float(x) for x in c[8:16]]
    coho[t(c[0])] = {'VR': v[0], 'VT': v[1], 'VN': v[2], 'ProtonSpeed': v[3], 'protonDensity': v[6], 'protonTemp': v[7]}

recs = []
for line in pinned(sys.argv[2]).strip().splitlines():
    c = line.strip().split(',')
    vals = [float(x) for x in c[2:7]]
    ok = all(math.isfinite(x) and x > -1e30 for x in vals)
    recs.append((t(c[0]), int(c[1]), vals, ok))
first, last = recs[0][0], recs[-1][0]


def stats(a, b):
    sel = [r for r in recs if a <= r[0] < b]
    use = [r[2] for r in sel if r[3]]
    n = len(use)
    out = {'records': len(sel), 'flag0': sum(1 for r in sel if r[1] == 0), 'used': n}
    if not n:
        return out
    m = [sum(u[k] for u in use) / n for k in range(3)]
    w_mean = sum(u[4] for u in use) / n
    out.update({'VR': m[0], 'VT': m[1], 'VN': m[2], 'speed_of_mean': math.sqrt(sum(x * x for x in m)),
                'mean_of_speeds': sum(math.sqrt(u[0] ** 2 + u[1] ** 2 + u[2] ** 2) for u in use) / n,
                'density': sum(u[3] for u in use) / n,
                'T_mean_of_records': sum(MP * (u[4] * 1e3) ** 2 / (2 * KB) for u in use) / n,
                'T_from_mean_w': MP * (w_mean * 1e3) ** 2 / (2 * KB)})
    return out


H = timedelta(hours=1); HALF = timedelta(minutes=30)
res = {'inputs': PINS, 'constants': {'m_p_kg': MP, 'k_B_J_per_K': KB, 'T_rule': 'T = m_p w^2 / (2 k_B), w = radial most-probable thermal speed'}, 'hours': []}
for tag in sorted(coho):
    if not (first <= tag - HALF and tag + H <= last + timedelta(seconds=1)):
        continue
    c = coho[tag]
    row = {'tag': tag.strftime('%Y-%m-%dT%H:%MZ'), 'coho': c}
    for name, (a, b) in {'start': (tag, tag + H), 'centred': (tag - HALF, tag + HALF)}.items():
        s = stats(a, b)
        if s.get('used'):
            s['residual'] = {'VR': s['VR'] - c['VR'], 'VT': s['VT'] - c['VT'], 'VN': s['VN'] - c['VN'],
                             'ProtonSpeed': s['speed_of_mean'] - c['ProtonSpeed'], 'protonDensity': s['density'] - c['protonDensity'],
                             'protonTemp_rel_mean_of_records': s['T_mean_of_records'] / c['protonTemp'] - 1,
                             'protonTemp_rel_from_mean_w': s['T_from_mean_w'] / c['protonTemp'] - 1}
        row[name] = s
    res['hours'].append(row)
for rule in ('start', 'centred'):
    rr = [h[rule]['residual'] for h in res['hours'] if h[rule].get('used')]
    res[f'worst_{rule}'] = {k: max(abs(r[k]) for r in rr) for k in rr[0]} if rr else None
res['hours_tested'] = len(res['hours'])
print(json.dumps(res, indent=1))
