#!/usr/bin/env python3
"""SIGNALS step 1 (section 3): read the three retained NDBC files, check format, sentinels,
cadence and gaps, compare the 41025 rolling capture with the 41025 October 2026 QC archive,
check the frequency/period conversion, and size a bounded display derivative.
Usage: python3 ndbc_step1_check.py <dir with the retained files>  (prints JSON)
No network. Assessment evidence only; not a page builder."""
import sys, re, json, gzip, math, hashlib, datetime as dt, collections, statistics
D = sys.argv[1].rstrip('/') + '/'
FILES = {
  'r41120': ('ndbc-41120-data_spec-realtime2-20261201T052207Z.txt', 'abb937cd6f676f86e3c80803fc56e3798ff717b95ac4e5bebc51342cadaca1b5'),
  'r41025': ('ndbc-41025-data_spec-realtime2-20261201.txt', '5aae41e2a11f6a95d2f7ae7721632f61c27fe18f89bb086e941cb96e2d7d6b2b'),
  'a41025': ('ndbc-41025-swden-2026-10-qc.txt', 'c540e00cedc1e324094c19afdd64aa0c867861827eb8c645c69a4ca6c78e9563'),
}
# NDBC "Description of NDBC wave spectra", WPM table (faq/wavespectra.shtml, read 1 Dec 2026): band 1 0.0201 Hz bw 0.010 (noise band),
# bands 2-14 bw 0.005, 15-40 bw 0.010, 41-47 bw 0.020.
WPM_CENTRE = [0.0201] + [0.0325 + 0.005*i for i in range(13)] + [0.10 + 0.01*i for i in range(26)] + [0.365 + 0.02*i for i in range(7)]
WPM_BW = [0.010] + [0.005]*13 + [0.010]*26 + [0.020]*7
PAT = re.compile(r'([-\d.]+) \(([\d.]+)\)')
out = {}
raw = {}
for k, (name, sha) in FILES.items():
    b = open(D + name, 'rb').read(); raw[k] = b
    got = hashlib.sha256(b).hexdigest()
    if got != sha: sys.exit(f'{name}: sha256 {got} != {sha}')
    out.setdefault('files', {})[k] = {'name': name, 'bytes': len(b), 'sha256': got, 'ascii': all(c < 128 for c in b), 'cr': b'\r' in b, 'ends_newline': b.endswith(b'\n')}

def rolling(b):
    L = b.decode('ascii').split('\n'); recs = {}; grids = collections.Counter(); seps = collections.Counter(); fmt = 0; mm = 0; dups = 0
    for l in L[1:]:
        if not l.strip(): continue
        p = l.split(); t = dt.datetime(*map(int, p[:5])); body = ' '.join(p[6:]); pairs = PAT.findall(body)
        fmt += ' '.join(f'{a} ({c})' for a, c in pairs) == body; mm += 'MM' in p
        grids[tuple(c for a, c in pairs)] += 1; seps[p[5]] += 1
        if t in recs: dups += 1
        recs[t] = {'sep': p[5], 's': [float(a) for a, c in pairs], 'txt': [a for a, c in pairs]}
    g = list(grids)
    return recs, {'header': L[0], 'records': len(recs), 'format_rebuilds_exactly': fmt, 'lines_with_MM': mm, 'duplicates': dups,
                  'frequency_grids': [{'bins': len(x), 'first': x[0], 'last': x[-1], 'records': grids[x]} for x in g],
                  'sep_freq_9.999': seps.get('9.999', 0), 'sep_freq_other': sum(v for s, v in seps.items() if s != '9.999')}, g[0]

def archive(b):
    L = b.decode('ascii').split('\n'); hdr = L[0].split(); fr = hdr[5:]; recs = {}
    for l in L[1:]:
        if not l.strip(): continue
        p = l.split(); t = dt.datetime(*map(int, p[:5])); recs[t] = {'s': [float(v) for v in p[5:]], 'txt': p[5:]}
    return recs, fr

def cadence(ts):
    st = collections.Counter(int((y - x).total_seconds()) for x, y in zip(ts, ts[1:]))
    return {'first': ts[0].isoformat(), 'last': ts[-1].isoformat(), 'steps_s': dict(st.most_common()), 'minutes': dict(collections.Counter(t.minute for t in ts))}

r20, m20, g20 = rolling(raw['r41120']); m20.update(cadence(sorted(r20))); out['r41120'] = m20
r25, m25, g25 = rolling(raw['r41025']); m25.update(cadence(sorted(r25))); out['r41025'] = m25
a25, afr = archive(raw['a41025'])
ats = sorted(a25)
out['a41025'] = {'header_freqs': afr, 'records': len(a25), 'columns': dict(collections.Counter(len(v['s']) for v in a25.values())), **cadence(ats),
                 'gaps': [[x.isoformat(), y.isoformat()] for x, y in zip(ats, ats[1:]) if y - x != dt.timedelta(minutes=30)],
                 'band1_values': dict(collections.Counter(v['txt'][0] for v in a25.values())),
                 'all_nines_cells': [[t.isoformat(), afr[i], x] for t, v in sorted(a25.items()) for i, x in enumerate(v['txt']) if set(x.replace('.', '')) == {'9'}]}
# grids agree with the WPM table?
out['grid_check'] = {
  'archive_header_vs_wpm': all(abs(float(f) - c) < 0.0006 for f, c in zip(afr, WPM_CENTRE)) and len(afr) == 47,
  'rolling41025_vs_wpm_bands_2_47_3dp': [f'{c:.4f}' for c in WPM_CENTRE[1:]] and all(abs(float(f) - c) <= 0.0005 + 1e-9 for f, c in zip(g25, WPM_CENTRE[1:])) and len(g25) == 46,
}
# rolling vs archive, 41025: same acquisitions? try offsets
def compare(off):
    d = dt.timedelta(minutes=off); n = 0; cells = collections.Counter(); ratios = []; absd = []
    for t in ats:
        u = t + d
        if u not in r25: continue
        n += 1; av = a25[t]['s'][1:]; rv = r25[u]['s']
        for x, y in zip(av, rv):
            absd.append(abs(x - y)); cells['equal_at_2dp' if abs(x - round(y + 1e-12, 2)) < 1e-9 else 'differ'] += 1
        h_a = 4*math.sqrt(sum(s*b for s, b in zip(av, WPM_BW[1:]))); h_r = 4*math.sqrt(sum(s*b for s, b in zip(rv, WPM_BW[1:])))
        if h_r > 0: ratios.append(h_a/h_r)
    ratios.sort()
    return {'offset_min': off, 'matched_records': n, 'cells': dict(cells), 'mean_abs_diff_m2_per_Hz': round(statistics.mean(absd), 4), 'max_abs_diff': round(max(absd), 3),
            'Hm0_ratio_archive_over_rolling': {'median': round(ratios[len(ratios)//2], 4), 'p05': round(ratios[len(ratios)//20], 4), 'p95': round(ratios[-len(ratios)//20], 4)}}
out['rolling_vs_archive_41025'] = [compare(10), compare(-20)]
# frequency <-> period: integrals agree (density per Hz -> per second of period: S_T = S_f / T^2 over the same band edges)
t = dt.datetime(2026, 10, 19, 19, 10); v = a25[t]['s']
m0_f = sum(s*b for s, b in zip(v[1:], WPM_BW[1:]))
m0_T = sum((s*(c**2)) * (1/(c - b/2) - 1/(c + b/2)) for s, c, b in zip(v[1:], WPM_CENTRE[1:], WPM_BW[1:]))   # S_T(T)=S_f*f^2, dT = 1/f1-1/f2
out['period_check'] = {'record': t.isoformat(), 'm0_from_frequency': round(m0_f, 5), 'm0_from_period_density_midpoint': round(m0_T, 5),
                       'relative_difference': round(m0_T/m0_f - 1, 5), 'examples': {'5 s': 1/5, '10 s': 1/10, '20 s': 1/20, 'peak bin 0.0775 Hz': round(1/0.0775, 2)}}
# bounded derivative, 18-25 Oct 2026 UTC from the archive
t0, t1 = dt.datetime(2026, 10, 18), dt.datetime(2026, 10, 25); sel = [x for x in ats if t0 <= x < t1]
hm = [(x, 4*math.sqrt(sum(s*b for s, b in zip(a25[x]['s'][1:], WPM_BW[1:])))) for x in sel]
pk = max(hm, key=lambda z: z[1])
js = json.dumps({'t': [x.strftime('%Y%m%d%H%M') for x in sel], 'f': [float(f) for f in afr[1:]], 's': [[float(z) for z in a25[x]['txt'][1:]] for x in sel]}, separators=(',', ':')).encode()
out['derivative_18_25_Oct'] = {'records': len(sel), 'expected_at_30min': 7*48, 'missing': [x.isoformat() for x in (t0 + dt.timedelta(minutes=10 + 30*i) for i in range(336)) if x not in a25],
                               'Hm0_from_spectrum_m': {'min': round(min(z for _, z in hm), 2), 'max': round(pk[1], 2), 'at': pk[0].isoformat()},
                               'json_bytes': len(js), 'gzip9_bytes': len(gzip.compress(js, 9)), 'zero_cells_share': round(sum(z == '0.00' for x in sel for z in a25[x]['txt'][1:])/(len(sel)*46), 4)}
print(json.dumps(out, indent=1, default=str))
