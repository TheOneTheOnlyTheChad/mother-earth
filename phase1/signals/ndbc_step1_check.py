#!/usr/bin/env python3
"""SIGNALS step 1 (section 3), rev 2 (GPT R1-R5, 1 Dec 2026): read the three retained NDBC files, check format, sentinels,
cadence and gaps, compare the 41025 rolling capture with the 41025 October 2026 QC archive,
check the frequency/period conversion, and size a bounded display derivative.
Usage: python3 ndbc_step1_check.py <dir with the retained files>  (prints JSON)
No network. Assessment evidence only; not a production page builder (that would be a stricter, separate script)."""
import sys, re, json, gzip, zlib, math, hashlib, platform, datetime as dt, collections, statistics
D = sys.argv[1].rstrip('/') + '/'
FILES = {
  'r41120': ('ndbc-41120-data_spec-realtime2-20261201T052207Z.txt', 'abb937cd6f676f86e3c80803fc56e3798ff717b95ac4e5bebc51342cadaca1b5'),
  'r41025': ('ndbc-41025-data_spec-realtime2-20261201.txt', '5aae41e2a11f6a95d2f7ae7721632f61c27fe18f89bb086e941cb96e2d7d6b2b'),
  'a41025': ('ndbc-41025-swden-2026-10-qc.txt', 'c540e00cedc1e324094c19afdd64aa0c867861827eb8c645c69a4ca6c78e9563'),
}
# NDBC "Description of NDBC wave spectra", WPM table (faq/wavespectra.shtml, read 1 Dec 2026): band 1 0.020 Hz (footnote 1: noise band) bw 0.010,
# bands 2-14 bw 0.005, 15-40 bw 0.010, 41-47 bw 0.020.
WPM_CENTRE = [0.020] + [0.0325 + 0.005*i for i in range(13)] + [0.10 + 0.01*i for i in range(26)] + [0.365 + 0.02*i for i in range(7)]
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
# value checks on the archive (R1): finite, nonnegative, nothing >= 999, exact 9.99 cells, reported zeros
vals = [(t, afr[j], x) for t, v in a25.items() for j, x in enumerate(v['txt'])]
out['archive_value_checks'] = {'cells': len(vals), 'non_finite_or_negative': sum(1 for _, _, x in vals if not (math.isfinite(float(x)) and float(x) >= 0)),
                               'ge_999': sum(1 for _, _, x in vals if float(x) >= 999), 'exactly_9.99': sum(1 for _, _, x in vals if x == '9.99'),
                               'reported_0.00_excluding_band1': sum(1 for _, j, x in vals if j != afr[0] and x == '0.00')}
# band edges (R3/R4): contiguous across width changes, bands 2-47
edges = [(c - b/2, c + b/2) for c, b in zip(WPM_CENTRE[1:], WPM_BW[1:])]
out['band_edges'] = {'first_low': round(edges[0][0], 5), 'last_high': round(edges[-1][1], 5),
                     'contiguous': all(abs(edges[i][1] - edges[i+1][0]) < 1e-9 for i in range(len(edges) - 1)),
                     'width_transitions_hz': [round(edges[12][1], 5), round(edges[38][1], 5)]}
# frequency <-> period (R3)
t = dt.datetime(2026, 10, 19, 19, 10); v = a25[t]['s']
m0_f = sum(s*b for s, b in zip(v[1:], WPM_BW[1:]))
m0_T_mid = sum((s*(c**2)) * (1/(c - b/2) - 1/(c + b/2)) for s, c, b in zip(v[1:], WPM_CENTRE[1:], WPM_BW[1:]))   # rev 1 centre-value approximation (not a contract)
def period_bins(spec):  # variance-preserving bin average: dT = 1/f_low - 1/f_high; mean S_T = S_f * df / dT (m^2/s)
    return [(1/hi, 1/lo, s*(hi - lo)/(1/lo - 1/hi)) for s, (lo, hi) in zip(spec, edges)]
worst = 0.0
for x in ats:
    sp = a25[x]['s'][1:]; mf = sum(s*b for s, b in zip(sp, WPM_BW[1:])); mt = sum(st*(T2 - T1) for T1, T2, st in period_bins(sp))
    if mf > 0: worst = max(worst, abs(mt/mf - 1))
pk_i = max(range(46), key=lambda j: v[1+j])
out['period_check'] = {'record': t.isoformat(), 'm0_from_frequency': round(m0_f, 6),
                       'rev1_centre_value_approximation': {'m0': round(m0_T_mid, 6), 'relative_difference': round(m0_T_mid/m0_f - 1, 7)},
                       'variance_preserving_bin_average_worst_relative_difference_all_1481_records': worst,
                       'peak_period_definition': '1 / centre frequency of the maximum per-Hz density bin',
                       'peak_period_at_record_s': round(1/WPM_CENTRE[1 + pk_i], 2), 'peak_bin_hz': WPM_CENTRE[1 + pk_i],
                       'examples': {'5 s': 1/5, '10 s': 1/10, '20 s': 1/20}}
# bounded derivative, 18-25 Oct 2026 UTC from the archive (sizing only; a release derivative is built by a stricter builder)
t0, t1 = dt.datetime(2026, 10, 18), dt.datetime(2026, 10, 25); sel = [x for x in ats if t0 <= x < t1]
hm = [(x, 4*math.sqrt(sum(s*b for s, b in zip(a25[x]['s'][1:], WPM_BW[1:])))) for x in sel]
pk = max(hm, key=lambda z: z[1])
js = json.dumps({'t': [x.strftime('%Y%m%d%H%M') for x in sel], 'f': [float(f) for f in afr[1:]], 's': [[float(z) for z in a25[x]['txt'][1:]] for x in sel]}, separators=(',', ':')).encode()
js2 = json.dumps({'t': [x.strftime('%Y%m%d%H%M') for x in sel], 'f': [round(c, 4) for c in WPM_CENTRE[1:]], 'bw': WPM_BW[1:],
                  's': [[float(z) for z in a25[x]['txt'][1:]] for x in sel]}, separators=(',', ':')).encode()
out['derivative_18_25_Oct'] = {'records': len(sel), 'expected_at_30min': 7*48, 'missing': [x.isoformat() for x in (t0 + dt.timedelta(minutes=10 + 30*i) for i in range(336)) if x not in a25],
                               'Hm0_from_spectrum_m': {'min': round(min(z for _, z in hm), 2), 'max': round(pk[1], 2), 'at': pk[0].isoformat()},
                               'json_bytes_rev1_shape': len(js), 'json_bytes_with_widths': len(js2),
                               'gzip9_bytes_rev1_shape': len(gzip.compress(js, 9)), 'gzip9_bytes_with_widths': len(gzip.compress(js2, 9)),
                               'gzip_note': 'local estimate only; depends on the zlib build (see environment); GitHub Pages transfer encoding not measured',
                               'reported_zero_cells_share': round(sum(z == '0.00' for x in sel for z in a25[x]['txt'][1:])/(len(sel)*46), 4)}
out['environment'] = {'python': sys.version.split()[0], 'zlib': zlib.ZLIB_VERSION, 'zlib_runtime': getattr(zlib, 'ZLIB_RUNTIME_VERSION', None), 'platform': platform.platform()}
print(json.dumps(out, indent=1, default=str))
