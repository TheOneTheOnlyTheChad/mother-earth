#!/usr/bin/env python3
"""SIGNALS C4 acquisition checks (assessment rev 3, §6.1 checks 1-8). Read-only; prints a JSON report.

  python3 -I c4_acquisition_check.py <dir with the six .gz originals> <retained §3 swden .txt>

No network. Refuses nothing silently: every finding is reported. Builds nothing.
"""
import sys, gzip, hashlib, json, re, datetime as dt, statistics, pathlib

D = pathlib.Path(sys.argv[1]); SWDEN_PIN_FILE = pathlib.Path(sys.argv[2])
PROD = ['swdir', 'swdir2', 'swr1', 'swr2', 'swden', 'stdmet']
NAME = 'ndbc-41025-{}-2026-10-qc-41025a2026.txt.gz'
HEAD = {'swdir': 105555, 'swdir2': 108560, 'swr1': 86566, 'swr2': 91339, 'swden': 80172, 'stdmet': 66484}
PIN = 'c540e00cedc1e324094c19afdd64aa0c867861827eb8c645c69a4ca6c78e9563'
HEADER_FREQS = ['.0200', '.0325', '.0375', '.0425', '.0475', '.0525', '.0575', '.0625', '.0675', '.0725', '.0775', '.0825',
                '.0875', '.0925', '.1000', '.1100', '.1200', '.1300', '.1400', '.1500', '.1600', '.1700', '.1800', '.1900',
                '.2000', '.2100', '.2200', '.2300', '.2400', '.2500', '.2600', '.2700', '.2800', '.2900', '.3000', '.3100',
                '.3200', '.3300', '.3400', '.3500', '.3650', '.3850', '.4050', '.4250', '.4450', '.4650', '.4850']
WIN0, NSLOT = dt.datetime(2026, 10, 18, 0, 10), 336
SLOTS = [WIN0 + dt.timedelta(minutes=30 * i) for i in range(NSLOT)]
rep = {'check1_gz': {}, 'measured_uncompressed': {}}

raw, txt = {}, {}
for p in PROD:
    b = (D / NAME.format(p)).read_bytes()
    u = gzip.decompress(b)
    raw[p] = b; txt[p] = u.decode('ascii')
    rep['check1_gz'][p] = {'bytes': len(b), 'head_content_length': HEAD[p], 'equal': len(b) == HEAD[p],
                           'gz_sha256': hashlib.sha256(b).hexdigest(), 'decompressed_ok': True}
    rep['measured_uncompressed'][p] = {'bytes': len(u), 'sha256': hashlib.sha256(u).hexdigest(), 'lines': u.count(b'\n')}

retained = SWDEN_PIN_FILE.read_bytes()
u = txt['swden'].encode('ascii')
rep['check2_swden_identity'] = {'decompressed_bytes': len(u), 'sha256': hashlib.sha256(u).hexdigest(), 'pin': PIN,
                                'equals_pin': hashlib.sha256(u).hexdigest() == PIN, 'equals_retained_bytes': u == retained}


def table(p):
    lines = [l for l in txt[p].split('\n') if l.strip()]
    hdr = lines[0].split()
    rows = {}
    order = []
    for l in lines[1:]:
        f = l.split()
        t = dt.datetime(*map(int, f[:5]))
        if t in rows:
            raise SystemExit(f'{p}: duplicate stamp {t}')
        rows[t] = f[5:]; order.append(t)
    return hdr, rows, order


T = {p: table(p) for p in ['swdir', 'swdir2', 'swr1', 'swr2', 'swden']}
den_hdr = T['swden'][0]
rep['check3_headers'] = {p: {'labels_equal_swden_exactly': T[p][0] == den_hdr,
                             'labels_equal_build_swell': T[p][0][5:] == HEADER_FREQS,
                             'ncols': len(T[p][0]) - 5} for p in T}

den_stamps = T['swden'][2]
c4 = {}
for p in ['swdir', 'swdir2', 'swr1', 'swr2']:
    st = T[p][2]
    win = [t for t in st if SLOTS[0] <= t <= SLOTS[-1]]
    dwin = [t for t in den_stamps if SLOTS[0] <= t <= SLOTS[-1]]
    c4[p] = {'month_stamps_equal_swden': st == den_stamps, 'month_records': len(st),
             'window_records': len(win), 'window_equal_swden': win == dwin,
             'window_absent_slots': [s.strftime('%Y-%m-%d %H:%M') for s in SLOTS if s not in T[p][1]],
             'extra_in_window_not_on_grid': [t.strftime('%Y-%m-%d %H:%M') for t in win if t not in SLOTS]}
rep['check4_stamps'] = c4

# check 5/6: representations, sentinels, ranges (whole month and window)
INT = re.compile(r'^\d+$'); DEC = re.compile(r'^\d+\.\d+$')
c5 = {}
for p, (lo, hi) in {'swdir': (0, 360), 'swdir2': (0, 360), 'swr1': (0, 100), 'swr2': (0, 100)}.items():
    pats, spell, out_of_range, win_missing = {}, {}, [], 0
    vmin, vmax = None, None
    for t, cells in T[p][1].items():
        for k, c in enumerate(cells):
            pat = 'int' if INT.match(c) else ('dec' if DEC.match(c) else 'other:' + c)
            pats[pat] = pats.get(pat, 0) + 1
            v = float(c)
            if v >= 999:
                spell[c] = spell.get(c, 0) + 1
                if t in SLOTS and k > 0: win_missing += 1
                continue
            if not (lo <= v <= hi): out_of_range.append([t.strftime('%m-%d %H:%M'), HEADER_FREQS[k], c])
            vmin = v if vmin is None else min(vmin, v); vmax = v if vmax is None else max(vmax, v)
    c5[p] = {'representations': pats, 'missing_like_spellings_ge_999': spell, 'window_missing_cells_bands2_47': win_missing,
             'min_non_sentinel': vmin, 'max_non_sentinel': vmax, 'out_of_range_non_sentinel': out_of_range[:20],
             'out_of_range_count': len(out_of_range), 'documented_range_printed': [lo, hi]}
rep['check5_6_values'] = c5

# zero resultant and per-band coverage in the window (bands 2-47)
z = {'r1_exact_zero_window': 0, 'r1_exact_zero_band_examples': []}
for t in SLOTS:
    if t in T['swr1'][1]:
        for k, c in enumerate(T['swr1'][1][t][1:], 1):
            if c == '0' or (INT.match(c) is None and DEC.match(c) and float(c) == 0):
                z['r1_exact_zero_window'] += 1
                if len(z['r1_exact_zero_band_examples']) < 10: z['r1_exact_zero_band_examples'].append([t.strftime('%m-%d %H:%M'), HEADER_FREQS[k]])
rep['zero_resultant'] = z

# check 8: internal consistency with MWD (reported only)
sm = [l for l in txt['stdmet'].split('\n') if l.strip()]
sh = sm[0].lstrip('#').split(); units = sm[1]
iM = sh.index('MWD'); iW = sh.index('WVHT'); iD = sh.index('DPD')
mwd, stamp_minutes = {}, {}
for l in sm[2:]:
    f = l.split(); t = dt.datetime(*map(int, f[:5]))
    stamp_minutes[t.minute] = stamp_minutes.get(t.minute, 0) + 1
    if f[iM] != '999': mwd[t] = int(f[iM])
mwd_minutes = sorted({t.minute for t in mwd})
used, excl, diffs = 0, {'no_exact_stamp': 0, 'tie': 0, 'zero_peak': 0, 'missing_alpha1': 0, 'missing_density_record': 0}, []
rows_d = T['swden'][1]; rows_a = T['swdir'][1]
for t in SLOTS:
    if t not in rows_d: excl['missing_density_record'] += 1; continue
    if t not in mwd: excl['no_exact_stamp'] += 1; continue
    dens = [float(x) for x in rows_d[t][1:]]
    m = max(dens)
    if m <= 0: excl['zero_peak'] += 1; continue
    ks = [k for k, v in enumerate(dens) if v == m]
    if len(ks) > 1: excl['tie'] += 1; continue
    a = rows_a[t][ks[0] + 1]
    if float(a) >= 999: excl['missing_alpha1'] += 1; continue
    d = ((float(a) - mwd[t] + 540) % 360) - 180
    diffs.append([t.strftime('%m-%d %H:%M'), HEADER_FREQS[ks[0] + 1], float(a), mwd[t], d]); used += 1
ad = sorted(abs(x[4]) for x in diffs)
q = lambda p: ad[min(len(ad) - 1, int(round(p * (len(ad) - 1))))] if ad else None
rep['check8_mwd_internal_consistency'] = {
    'stdmet_header': sh, 'stdmet_units_line': units, 'stdmet_stamp_minutes_counts': stamp_minutes, 'mwd_nonmissing_minutes': mwd_minutes,
    'matching_rule': 'exact stamp equality only', 'n_used': used, 'excluded': excl,
    'median_abs_deg': statistics.median(ad) if ad else None, 'p90_abs_deg': q(0.9), 'max_abs_deg': max(ad) if ad else None,
    'abs_gt_45': [x for x in diffs if abs(x[4]) > 45], 'circular_check_359_vs_1': ((359 - 1 + 540) % 360) - 180}
print(json.dumps(rep, indent=1, default=str))
