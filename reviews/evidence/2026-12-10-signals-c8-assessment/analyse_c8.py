#!/usr/bin/env python3
"""SIGNALS C8 (section 4 soundscape context) assessment: measurements from the retained inputs only.

Docs-only evidence script. Python standard library only. Reads the two pinned retained NOAA files from
the private Mac folder `_source-data/signals-sound/` (pass that folder as the only argument), checks
their sha256 first, and prints one JSON object (no personal data: the HMD metadata's staff names and
contact details are never read into the output). Nothing is written anywhere; candidate derivatives are
sized in memory only.

Rev 2 (10 Dec 2026, after GPT's review R1/R2): R1 display codec with strict range tests and controls; R2 band edges from the
erratum rule (unrounded indices) with the rev 1 convention measured for its effect; compressed sizes moved to a separate,
environment-specific run that is never pinned.

Usage: python3 -I analyse_c8.py "<path to _source-data/signals-sound>" > c8-assessment-results.json
       python3 -I analyse_c8.py "<path>" --environment > c8-environment-<name>.json   (compressed sizes; varies by zlib build)
"""
import array, csv, datetime as dt, gzip, hashlib, json, math, os, sys, zlib

PINS = {
    'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv':
        'c0d9ae83e56f9926cccdfad7de90203698c8ac0980190581699400ab2c2459de',
    'NRS_11_20191023-20211004_HMD_v3-metadata.json':
        'aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c',
}
CSV_NAME = 'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv'
META_NAME = 'NRS_11_20191023-20211004_HMD_v3-metadata.json'
# The released section 4 clip (assets/signals/sound/SOURCE.json, interval): nominal 12:06:00 UTC, 60 s,
# samples 15,185,000-15,484,999 of NRS11_20201115_111523.flac (file-name start 11:15:23 UTC).
CLIP_FILE_START = dt.datetime(2020, 11, 15, 11, 15, 23)
CLIP_FIRST_SAMPLE, CLIP_SAMPLES, FS = 15185000, 300000, 5000
DISPLAY_LO, DISPLAY_HI = 10.0, 2000.0
CHECK_LO, CHECK_HI = 10.0, 435.0
BANDS = [('0-10 Hz (NOAA: Unusable)', 0, 10, True), ('columns labelled 10-435 Hz (checked set)', 10, 435, True),
         ('columns labelled above 435 to 2000 Hz (not checked)', 435, 2000, False), ('2000-2500 Hz (NOAA: Unusable)', 2000, 2500, False)]


def sha256(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()


def pct(sorted_vals, q):
    """Nearest-rank percentile (q in 0..100) on an ascending list."""
    k = max(1, math.ceil(q / 100 * len(sorted_vals)))
    return sorted_vals[k - 1]


def deflate(b):
    return len(zlib.compress(b, 9))


def main(folder):
    out = {'script': 'analyse_c8.py', 'inputs': {}}
    for name, want in PINS.items():
        p = os.path.join(folder, name)
        got = sha256(p)
        out['inputs'][name] = {'bytes': os.path.getsize(p), 'sha256': got, 'pin_ok': got == want}
        if got != want:
            print(json.dumps(out, indent=1)); sys.exit('pin mismatch: ' + name)

    # ---------- metadata (method, quality, calibration state, time zone; no personal fields) ----------
    meta = json.load(open(os.path.join(folder, META_NAME), encoding='utf-8'))
    P = meta['DATASET_PARAMETERS']
    val = lambda k: P[k][1]
    stmt = val('PROCESSING_STATEMENT')
    phrases = ['Discrete Fourier Transform length is equal to the sample rate', 'Hann window', '50% overlap',
               'frequency resolution of 1 Hz and temporal resolution of 1 second',
               'The 120 PSD estimates from each 1-minute segment were averaged',
               'dB re 1 µPa^2/Hz', '1-Hz values up to 435 Hz', 'millidecade wide PSD values up to one half of the sampling rate',
               'CSV of the 1 minute HMD results']
    out['metadata'] = {
        'collection': meta.get('DATA_COLLECTION_NAME'), 'publish_date': meta.get('PUBLISH_DATE'),
        'data_type': meta.get('DATA_TYPE'), 'sub_type': meta.get('SUB_TYPE'),
        'start_time': meta.get('START_TIME'), 'end_time': meta.get('END_TIME'),
        'shape': meta.get('SHAPE'), 'calibration_state': val('CALIBRATION_STATE'),
        'calibration_info_fields_empty': all(not v for k, v in val('CALIBRATION_INFO').items() if k != 'CAL_STATE'),
        'analysis_time_zone': val('ANALYSIS_TIME_ZONE'), 'analysis_effort': val('ANALYSIS_EFFORT'),
        'min_analysis_frequency': val('MIN_ANALYSIS_FREQUENCY'), 'max_analysis_frequency': val('MAX_ANALYSIS_FREQUENCY'),
        'analysis_sample_rate': val('ANALYSIS_SAMPLE_RATE'), 'software': val('SOFTWARE_NAME') + ' ' + val('SOFTWARE_VERSION'),
        'doi': val('DOI'), 'protocol_reference': val('PROTOCOL_REFERENCE'),
        'quality_bands': [{k: v[k] for k in ('Frequency (Hz)', 'Quality', 'Details', 'Date Range')} for v in val('DATA_QUALITY').values()],
        'processing_phrases_present': {ph: (ph in stmt) for ph in phrases},
        'processing_statement_describes_csv_columns': any(w in stmt.lower() for w in ('column', 'header', 'effort')),
    }

    # ---------- CSV: raw header ----------
    path = os.path.join(folder, CSV_NAME)
    with open(path, newline='', encoding='utf-8') as f:
        rd = csv.reader(f)
        header = next(rd)
        rows = [r for r in rd]
    raw = open(path, 'rb').read()
    out['csv'] = {'bytes': len(raw), 'line_endings_crlf': raw.count(b'\r\n'), 'lines': raw.count(b'\n'),
                  'header_cells': len(header), 'header_first_four': header[:4], 'header_last_two': header[-2:]}
    fcells = header[2:]
    freqs = [float(c) for c in fcells]
    inc = all(b > a for a, b in zip(freqs, freqs[1:]))
    # Reference definition (erratum to Martin et al. 2021a, doi:10.1121/10.0005818, eq. (2) and Table 1, read in full by GPT
    # through Chad's Chrome profile on 10 Dec 2026): millidecade k has centre 10^((k-0.5)/1000) Hz and edges 10^((k-1)/1000) and
    # 10^(k/1000) Hz (unrounded, so adjacent bands share edges exactly). Table 1: 433.5|434|434.51, 434.51|435.01|435.51,
    # 435.51|436.01|436.52. So the band labelled 435 is the millidecade k=2639 (centre 435.01 Hz), and the 1 Hz band labelled 434
    # ends at 434.51 Hz. 1 Hz bands below are integer-centred with half-integer edges.
    K0 = 2639
    def k_of(f):
        return round(1000 * math.log10(f) + 0.5)
    mdec_idx = [j for j, f in enumerate(freqs) if f >= 435]
    one_hz_idx = [j for j, f in enumerate(freqs) if f < 435]
    ks = [k_of(freqs[j]) for j in mdec_idx]
    labels_ok = all(abs(freqs[j] - round(10 ** ((k - 0.5) / 1000), 1)) < 1e-9 for j, k in zip(mdec_idx, ks))
    dev = [abs(freqs[j] - 10 ** ((k - 0.5) / 1000)) for j, k in zip(mdec_idx, ks)]
    dev_orig = [abs(freqs[j] - 10 ** (round(1000 * math.log10(freqs[j])) / 1000)) for j in mdec_idx]
    consecutive = ks[0] == K0 and all(b - a == 1 for a, b in zip(ks, ks[1:]))

    def edges_reference(j):
        f = freqs[j]
        if f >= 435:
            k = k_of(f)
            return (10 ** ((k - 1) / 1000), 10 ** (k / 1000))
        if f == 434:
            return (433.5, 10 ** ((K0 - 1) / 1000))
        return (f - 0.5, f + 0.5)

    def edges_rev1(j):
        f = freqs[j]
        if f <= 435:
            return (f - 0.5, f + 0.5)
        return (f * 10 ** -0.0005, f * 10 ** 0.0005)

    ref_edges = [edges_reference(j) for j in range(len(freqs))]
    gaps = [ref_edges[j + 1][0] - ref_edges[j][1] for j in range(len(freqs) - 1) if freqs[j] >= 10]
    r1_edges = [edges_rev1(j) for j in range(len(freqs))]
    r1_gaps = [r1_edges[j + 1][0] - r1_edges[j][1] for j in range(len(freqs) - 1) if freqs[j] >= 10]
    out['frequency_bins'] = {
        'count': len(freqs), 'strictly_increasing': inc,
        'note_header': 'header cells 1 and 2 are both "0"; cell 2 is the 0 Hz band; cell 1 heads the unlabelled per-minute integer column',
        'reference_definition': 'erratum eq. (2) and Table 1 (GPT full read, relayed by Chad): 1 Hz bands 0-434 (434 ends at 434.51 Hz); millidecades k=2639.. with centre 10^((k-0.5)/1000), edges 10^((k-1)/1000)..10^(k/1000)',
        'one_hz_bands_count': len(one_hz_idx), 'one_hz_first_last': [freqs[one_hz_idx[0]], freqs[one_hz_idx[-1]]],
        'millidecade_count': len(mdec_idx), 'millidecade_first_last': [freqs[mdec_idx[0]], freqs[mdec_idx[-1]]],
        'millidecade_k_first_last': [ks[0], ks[-1]], 'millidecade_k_consecutive_from_2639': consecutive,
        'millidecade_labels_equal_reference_centres_rounded_to_0.1Hz': labels_ok,
        'millidecade_max_abs_dev_from_reference_centres_Hz': round(max(dev), 4),
        'millidecade_max_abs_dev_from_uncorrected_centres_10^(k/1000)_Hz': round(max(dev_orig), 4),
        'transition_edges_Hz': {'434': [round(x, 5) for x in edges_reference(freqs.index(434.0))],
                                '435 (k=2639)': [round(x, 5) for x in edges_reference(freqs.index(435.0))],
                                '436 (k=2640)': [round(x, 5) for x in edges_reference(freqs.index(436.0))]},
        'reference_edges_max_abs_gap_or_overlap_Hz_from_10Hz': max(abs(g) for g in gaps),
        'rev1_edges_max_abs_gap_or_overlap_Hz_from_10Hz': round(max(abs(g) for g in r1_gaps), 4),
        'column_435_label_cannot_distinguish': 'the 435 column is printed "435"; a 1 Hz band at 435 and the k=2639 millidecade (435.01 Hz) both print so; the reference table makes it the millidecade; NOAA/MANTA code not read',
        'bins_in_display_10_2000': sum(1 for f in freqs if DISPLAY_LO <= f <= DISPLAY_HI),
        'display_one_hz_bands_10_434': sum(1 for f in freqs if 10 <= f < 435),
        'display_millidecades_435_to_1997.6': sum(1 for f in freqs if 435 <= f <= DISPLAY_HI),
        'columns_labelled_10_435_section4_comparison_set': sum(1 for f in freqs if CHECK_LO <= f <= CHECK_HI),
        'bins_below_10': sum(1 for f in freqs if f < 10), 'bins_above_2000': sum(1 for f in freqs if f > 2000),
        'last_bin_at_or_below_2000': max(f for f in freqs if f <= 2000),
        'display_top_edge_Hz': round(ref_edges[max(j for j, f in enumerate(freqs) if f <= 2000)][1], 4),
    }

    # ---------- CSV: time, second column, values ----------
    times, col1, vals, bad_cells, decimals = [], [], [], 0, {}
    bad_cols = {}
    for r in rows:
        times.append(dt.datetime.strptime(r[0], '%d-%b-%Y %H:%M:%S'))
        col1.append(r[1])
        row = []
        for c in r[2:]:
            try:
                v = float(c)
                if not math.isfinite(v):
                    raise ValueError
                row.append(v)
                d = len(c.split('.')[1]) if '.' in c else 0
                decimals[d] = decimals.get(d, 0) + 1
            except ValueError:
                row.append(None); bad_cells += 1
                key = header[2 + len(row) - 1]; bad_cols[key] = bad_cols.get(key, 0) + 1
        vals.append(row)
    steps = sorted({(b - a).total_seconds() for a, b in zip(times, times[1:])})
    odd_ts = [[i, rows[i][0], rows[i][1]] for i, t in enumerate(times) if t.second]
    floored = [t.replace(second=0) for t in times]
    day0 = dt.datetime(2020, 11, 15)
    expected = [day0 + dt.timedelta(minutes=m) for m in range(1440)]
    c1_counts = {}
    for c in col1:
        c1_counts[c] = c1_counts.get(c, 0) + 1
    c1_not60 = [[t.strftime('%H:%M'), c] for t, c in zip(times, col1) if c != '60']
    out['rows'] = {
        'count': len(rows), 'cells_per_row': sorted({len(r) for r in rows}), 'first': times[0].isoformat(), 'last': times[-1].isoformat(),
        'step_seconds_set': steps, 'all_minutes_of_day_present_once_as_printed': times == expected,
        'all_minutes_of_day_present_once_after_dropping_seconds': floored == expected, 'rows_with_nonzero_seconds': odd_ts,
        'timestamp_format': 'DD-Mon-YYYY HH:MM:SS (seconds always 00)', 'seconds_nonzero': sum(1 for t in times if t.second),
        'second_column_value_counts': c1_counts, 'second_column_rows_not_60': c1_not60,
        'non_numeric_or_nonfinite_cells': bad_cells, 'non_numeric_cells_by_column_Hz': bad_cols,
        'second_column_reading': 'values below 60 fall only at the 4-hourly file joins (hh:14/hh:15 at 03, 07, 11, 15, 19, 23 h) plus three single minutes; the 03:15 row is printed 03:15:06 with 54, i.e. 60 - 6. Consistent with seconds of recording in the minute; NOAA does not label or document the column in the material read', 'decimal_places_counts': {str(k): v for k, v in sorted(decimals.items())},
    }

    # identical-neighbour rows and constant rows (simple screens; they cannot prove the absence of redactions)
    same_prev = [times[i].strftime('%H:%M') for i in range(1, len(vals)) if vals[i] == vals[i - 1]]
    disp_idx = [j for j, f in enumerate(freqs) if DISPLAY_LO <= f <= DISPLAY_HI]
    const_rows = [times[i].strftime('%H:%M') for i, r in enumerate(vals) if len({r[j] for j in disp_idx}) == 1]
    zero_hz = sorted({r[0] for r in vals})
    out['screens'] = {'rows_identical_to_previous_row': same_prev, 'rows_constant_over_10_2000Hz': const_rows,
                      'zero_hz_bin_distinct_values': zero_hz[:10], 'zero_hz_bin_distinct_count': len(zero_hz)}

    # per-band ranges
    band_stats = []
    for name, lo, hi, lo_incl in BANDS:
        js = [j for j, f in enumerate(freqs) if (f >= lo if lo_incl else f > lo) and f <= hi]
        if name.startswith('0-10'):
            js = [j for j, f in enumerate(freqs) if f < 10]
        if name.startswith('columns labelled 10-435'):
            js = [j for j, f in enumerate(freqs) if 10 <= f <= 435]
        if name.startswith('2000-2500'):
            js = [j for j, f in enumerate(freqs) if f > 2000]
        allv = sorted(v for r in vals for v in (r[j] for j in js) if v is not None)
        band_stats.append({'band': name, 'bins': len(js), 'freq_first_last': [freqs[js[0]], freqs[js[-1]]],
                           'min': allv[0], 'p5': pct(allv, 5), 'median': pct(allv, 50), 'p95': pct(allv, 95), 'max': allv[-1]})
    out['levels_dB_re_1uPa2_per_Hz'] = band_stats
    dv = sorted(v for r in vals for v in (r[j] for j in disp_idx))
    out['display_range_10_2000'] = {'min': dv[0], 'p1': pct(dv, 1), 'p99': pct(dv, 99), 'max': dv[-1],
                                    'share_below_40dB': round(sum(1 for v in dv if v < 40) / len(dv), 6),
                                    'share_above_120dB': round(sum(1 for v in dv if v > 120) / len(dv), 6)}

    # ---------- the clip's position ----------
    clip_start = CLIP_FILE_START + dt.timedelta(seconds=CLIP_FIRST_SAMPLE / FS)
    clip_end = clip_start + dt.timedelta(seconds=CLIP_SAMPLES / FS)
    ci = floored.index(clip_start)
    out['clip'] = {
        'file_name_start_utc': CLIP_FILE_START.isoformat(), 'first_sample_in_file': CLIP_FIRST_SAMPLE,
        'offset_in_file_s': CLIP_FIRST_SAMPLE / FS, 'nominal_start_utc': clip_start.isoformat(), 'nominal_end_utc': clip_end.isoformat(),
        'hmd_row_index_0based': ci, 'hmd_row_time': times[ci].isoformat(), 'hmd_row_second_column': col1[ci],
        'clip_covers_exactly_one_hmd_minute': clip_start == times[ci] and clip_end == times[ci] + dt.timedelta(minutes=1),
        'position_fraction_of_day': round(ci / 1440, 6), 'file_name_start_minute_row_second_column': col1[floored.index(dt.datetime(2020, 11, 15, 11, 15))],
        'clip_file_join_minutes_second_column': {m: col1[floored.index(dt.datetime(2020, 11, 15, int(m[:2]), int(m[3:])))] for m in ('11:14', '11:15', '15:14', '15:15')},
        'clip_row_minus_11_15_file_join_row': ci - floored.index(dt.datetime(2020, 11, 15, 11, 15)),
    }

    # ---------- computed by Mother Earth: how the clip minute sits in the day (order statistics per bin) ----------
    ranks = []
    rank_by_band = {}
    for j in disp_idx:
        col = [r[j] for r in vals]
        x = col[ci]
        below = sum(1 for v in col if v < x); equal = sum(1 for v in col if v == x)
        mid = (below + 0.5 * equal) / len(col)   # mid-rank percentile, ties split
        ranks.append((freqs[j], mid))
    for lab, lo, hi in (('10-100 Hz', 10, 100), ('100-300 Hz', 100, 300), ('300-1200 Hz', 300, 1200), ('1200-2000 Hz', 1200, 2000)):
        rs = sorted(m for f, m in ranks if lo <= f <= hi and not (lab != '10-100 Hz' and f == lo))
        rank_by_band[lab] = {'bins': len(rs), 'median_midrank_pct': round(100 * pct(rs, 50), 1),
                             'p10': round(100 * pct(rs, 10), 1), 'p90': round(100 * pct(rs, 90), 1)}
    pspec = []
    for j in disp_idx:
        col = sorted(r[j] for r in vals)
        pspec.append((pct(col, 5), pct(col, 50), pct(col, 95)))
    above95 = sum(1 for k, j in enumerate(disp_idx) if vals[ci][j] > pspec[k][2])
    below5 = sum(1 for k, j in enumerate(disp_idx) if vals[ci][j] < pspec[k][0])
    out['computed_clip_vs_day'] = {
        'method': 'per bin, the clip minute value against all 1440 published minute values of that bin (mid-rank percentile, ties split); nearest-rank P5/P50/P95 (ascending percentiles of the published minute values of the day). Order statistics, so identical on dB or power scales. Computed by Mother Earth; not NOAA values.',
        'midrank_percentile_by_band': rank_by_band,
        'bins_where_clip_above_day_P95': above95, 'bins_where_clip_below_day_P5': below5, 'bins': len(disp_idx),
    }

    # broadband 10-2000 Hz per minute: computed context only, with stated bin widths (assumption recorded)
    w = [ref_edges[j][1] - ref_edges[j][0] for j in disp_idx]
    bb = []
    for r in vals:
        p = sum(10 ** (r[j] / 10) * wk for j, wk in zip(disp_idx, w))
        bb.append(10 * math.log10(p))
    bbs = sorted(bb)
    out['computed_broadband_10_2000'] = {
        'assumption': 'reference band edges (erratum Table 1 rule, unrounded); band level = sum of PSD x bandwidth in power; NOAA/MANTA implementation not verified, so Mother Earth context only; not proposed for the UI',
        'unit': 'dB re 1 uPa^2 (band level)', 'min': round(bbs[0], 2), 'median': round(pct(bbs, 50), 2), 'max': round(bbs[-1], 2),
        'clip_minute': round(bb[ci], 2), 'clip_minute_rank_of_1440_ascending': sorted(bb).index(bb[ci]) + 1,
        'min_time': times[bb.index(bbs[0])].strftime('%H:%M'), 'max_time': times[bb.index(bbs[-1])].strftime('%H:%M'),
    }

    # ---------- R1: the display codec (shared rule for the Python builder and the JavaScript decoder) ----------
    # Strict range tests on the unquantised value first; then round half up on 2*(L-40):
    #   L < 40            -> 0   ("below 40 dB")
    #   40 <= L <= 120    -> 1 + floor(2*(L-40) + 0.5), i.e. 1..161, decoding to 40 + 0.5*(code-1) dB (40.0..120.0)
    #   L > 120           -> 255 ("above 120 dB")
    # Valid codes: 0, 1..161, 255; any other code is rejected by the decoder. In-range rounding error <= 0.25 dB.
    def enc(L):
        if L < 40:
            return 0
        if L > 120:
            return 255
        return 1 + math.floor(2 * (L - 40) + 0.5)

    def dec(c):
        if c == 0 or c == 255:
            return None
        if 1 <= c <= 161:
            return 40 + 0.5 * (c - 1)
        raise ValueError('invalid code %d' % c)

    def enc_rev1(L):   # the rev 1 rule, kept only so the controls can show it fails
        c = int(round((L - 40) * 2))
        if c < 1:
            return 0
        if c > 160:
            return 255
        return c

    probes = [39.9, 39.999999, 40.0, 40.1, 40.2, 40.24, 40.25, 40.26, 40.5, 80.25, 80.75, 119.74, 119.75, 119.76, 119.9, 120.0, 120.000001, 120.1, 120.3]
    expect = {39.9: 0, 39.999999: 0, 40.0: 1, 40.1: 1, 40.2: 1, 40.24: 1, 40.25: 2, 40.26: 2, 40.5: 2, 80.25: 82, 80.75: 83,
              119.74: 160, 119.75: 161, 119.76: 161, 119.9: 161, 120.0: 161, 120.000001: 255, 120.1: 255, 120.3: 255}
    rows_b = []
    for L in probes:
        c = enc(L); c1 = enc_rev1(L)
        d = dec(c)
        rows_b.append({'L': L, 'expected': expect[L], 'rev2_code': c, 'rev2_ok': c == expect[L], 'rev2_decoded': d,
                       'rev2_abs_err': None if d is None else round(abs(d - L), 6), 'rev1_code': c1, 'rev1_ok': c1 == expect[L]})
    invalid_rejected = []
    for c in (162, 200, 254):
        try:
            dec(c); invalid_rejected.append(False)
        except ValueError:
            invalid_rejected.append(True)
    out['codec'] = {
        'rule': 'L<40 -> 0; L>120 -> 255; else 1+floor(2*(L-40)+0.5) (round half up), decode 40+0.5*(code-1); valid 0,1..161,255; reject others',
        'in_range_levels': 161, 'max_in_range_rounding_error_dB': 0.25,
        'boundary_probes': rows_b, 'rev2_all_ok': all(r['rev2_ok'] for r in rows_b),
        'rev1_failures': [r['L'] for r in rows_b if not r['rev1_ok']], 'invalid_codes_rejected': all(invalid_rejected),
        'round_trip_all_161_codes_exact': all(enc(dec(c)) == c for c in range(1, 162)),
    }

    # ---------- display grid: 160 log rows, every minute (computed by Mother Earth) ----------
    # Each row = bandwidth-weighted mean PSD (linear) of the NOAA bands overlapping it, weighted by overlap width.
    # Assumption (stated): within each NOAA band the PSD is taken as constant at the band's published mean, so a row narrower
    # than a band takes that band's value. The reference edges are the erratum rule; NOAA's own implementation is not verified.
    lin = [[10 ** (vals[i][j] / 10) for j in disp_idx] for i in range(1440)]
    lo_all = 10.0
    top_j = max(j for j, f in enumerate(freqs) if f <= DISPLAY_HI)

    def build(R, edges_of):
        ext = [edges_of(j) for j in disp_idx]
        lo = max(lo_all, ext[0][0]) if False else lo_all
        hi = ext[-1][1]
        e = [lo * (hi / lo) ** (r / R) for r in range(R + 1)]
        weights = []
        for r in range(R):
            a, b = e[r], e[r + 1]
            weights.append([(k, min(b, e1) - max(a, e0)) for k, (e0, e1) in enumerate(ext) if min(b, e1) > max(a, e0)])
        levels = []
        for i in range(1440):
            row = []
            for ws in weights:
                tot = sum(w for _, w in ws)
                row.append(10 * math.log10(sum(lin[i][k] * w for k, w in ws) / tot))
            levels.append(row)
        partial = sum(1 for ws in weights for k, w in ws if w < (ext[k][1] - ext[k][0]) - 1e-12)
        return e, weights, levels, partial, ext

    e_ref, w_ref, L_ref, partial_ref, ext_ref = build(160, edges_reference)
    e_r1, w_r1, L_r1, partial_r1, _ = build(160, edges_rev1)
    codes = bytes(enc(L) for row in L_ref for L in row)
    global _CODES
    _CODES = codes
    codes_r1edges = bytes(enc(L) for row in L_r1 for L in row)
    diffs = [abs(a - b) for ra, rb in zip(L_ref, L_r1) for a, b in zip(ra, rb)]
    # robustness of codes to last-digit floating differences: distance of 2(L-40)+0.5 from the nearest integer
    margins = sorted(abs((2 * (L - 40) + 0.5) - round(2 * (L - 40) + 0.5)) for row in L_ref for L in row if 40 <= L <= 120)
    counts = {}
    for c in codes:
        k = 'below' if c == 0 else 'above' if c == 255 else 'in'
        counts[k] = counts.get(k, 0) + 1
    out['display_grid_r160'] = {
        'method': 'bandwidth-weighted mean PSD of overlapping NOAA bands per log-spaced row, 10 Hz to the top edge of the 1997.6 Hz band; reference (erratum) edges; codec as above; every minute kept',
        'assumption_within_band': 'constant PSD within each NOAA band at its published mean (affects rows narrower than a band, at the low end, and partial overlaps at row edges)',
        'row_edges_Hz_first_last': [round(e_ref[0], 4), round(e_ref[1], 4), round(e_ref[-2], 4), round(e_ref[-1], 4)],
        'rows_from_a_single_noaa_band': sum(1 for ws in w_ref if len(ws) == 1),
        'max_noaa_bands_in_a_row': max(len(ws) for ws in w_ref),
        'partial_band_overlaps': partial_ref,
        'cells': len(codes), 'code_counts': counts, 'bytes_raw': len(codes),
        'codes_sha256': hashlib.sha256(codes).hexdigest(),
        'min_tie_margin_in_range': margins[0] if margins else None,
        'effect_of_rev1_edges_vs_reference': {
            'max_abs_row_level_diff_dB': round(max(diffs), 4), 'mean_abs_row_level_diff_dB': round(sum(diffs) / len(diffs), 5),
            'cells_with_diff_over_0.05dB': sum(1 for d in diffs if d > 0.05), 'codes_that_differ': sum(1 for a, b in zip(codes, codes_r1edges) if a != b),
            'cells': len(diffs),
        },
        'clip_column_index': ci,
    }

    # spectrum comparison (exact NOAA tenths for the clip minute; P5/P50/P95 by Mother Earth)
    global _CLIPJSON
    _CLIPJSON = json.dumps({'clip': [int(round(vals[ci][j] * 10)) for j in disp_idx],
                                                    'P5': [int(round(t[0] * 10)) for t in pspec],
                                                    'P50': [int(round(t[1] * 10)) for t in pspec],
                                                    'P95': [int(round(t[2] * 10)) for t in pspec]}, separators=(',', ':')).encode()
    out['clip_vs_day_json_bytes'] = len(_CLIPJSON)
    out['raw_alternatives_bytes'] = {'R115_raw': 1440 * 115, 'R230_raw': 1440 * 230,
                                     'full_grid_lossless_0.1dB_uint16_raw': 1440 * len(disp_idx) * 2}
    return out


if __name__ == '__main__':
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    res = main(sys.argv[1])
    if len(sys.argv) == 3 and sys.argv[2] == '--environment':
        import platform
        # environment-specific measurements: compression of the R160 codes and of the comparison JSON
        env = {'python': sys.version.split()[0], 'platform': platform.platform(), 'zlib_compile': zlib.ZLIB_VERSION,
               'zlib_runtime': zlib.ZLIB_RUNTIME_VERSION, 'note': 'compressed sizes vary with the compressor build; not pinned'}
        comp = {'r160_codes_deflate9': len(zlib.compress(_CODES, 9)), 'r160_codes_gzip9': len(gzip.compress(_CODES, 9, mtime=0)),
                'clip_vs_day_json_gzip9': len(gzip.compress(_CLIPJSON, 9, mtime=0))}
        print(json.dumps({'environment': env, 'r160_codes_sha256': res['display_grid_r160']['codes_sha256'], 'compressed_bytes': comp}, indent=1))
    else:
        print(json.dumps(res, indent=1, ensure_ascii=False))
