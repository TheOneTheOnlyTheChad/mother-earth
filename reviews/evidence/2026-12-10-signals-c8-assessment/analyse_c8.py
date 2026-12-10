#!/usr/bin/env python3
"""SIGNALS C8 (section 4 soundscape context) assessment: measurements from the retained inputs only.

Docs-only evidence script. Python standard library only. Reads the two pinned retained NOAA files from
the private Mac folder `_source-data/signals-sound/` (pass that folder as the only argument), checks
their sha256 first, and prints one JSON object (no personal data: the HMD metadata's staff names and
contact details are never read into the output). Nothing is written anywhere; candidate derivatives are
sized in memory only.

Usage: python3 -I analyse_c8.py "<path to _source-data/signals-sound>" > c8-assessment-results.json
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
BANDS = [('0-10 Hz (NOAA: Unusable)', 0, 10, True), ('10-435 Hz (1 Hz bins; checked band)', 10, 435, True),
         ('435-2000 Hz (millidecades; not checked)', 435, 2000, False), ('2000-2500 Hz (NOAA: Unusable)', 2000, 2500, False)]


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
    one_hz = [f for f in freqs if f <= 435]
    mdec = [f for f in freqs if f > 435]
    # Millidecade centres as corrected by the erratum to Martin et al. (2021a), doi:10.1121/10.0005818 (protocol reference
    # "Martin et al, 2021b" in NOAA's metadata): f_c = 1000 * 10^((2x-1)/2000) Hz, i.e. 10^((k-0.5)/1000) Hz for integer k,
    # with edges half a band either side. The uncorrected original placed centres at 10^(k/1000); both are tested.
    k_err = [round(1000 * math.log10(f) + 0.5) for f in mdec]
    dev = [abs(f - 10 ** ((k - 0.5) / 1000)) for f, k in zip(mdec, k_err)]
    k_orig = [round(1000 * math.log10(f)) for f in mdec]
    dev_orig = [abs(f - 10 ** (k / 1000)) for f, k in zip(mdec, k_orig)]
    idx = k_err
    consecutive = all(b - a == 1 for a, b in zip(idx, idx[1:]))
    print_round_ok = all(abs(f - round(10 ** ((k - 0.5) / 1000), 1)) < 1e-9 for f, k in zip(mdec, k_err))
    out['frequency_bins'] = {
        'count': len(freqs), 'strictly_increasing': inc,
        'note_header_cell2': 'header cells 1 and 2 are both "0"; cell 2 is the 0 Hz bin (the 1 Hz series starts there); cell 1 heads the per-minute integer column',
        'one_hz_count': len(one_hz), 'one_hz_first_last': [one_hz[0], one_hz[-1]],
        'one_hz_all_integer_step_1': all(b - a == 1 for a, b in zip(one_hz, one_hz[1:])),
        'millidecade_count': len(mdec), 'millidecade_first_last': [mdec[0], mdec[-1]],
        'millidecade_k_first_last': [idx[0], idx[-1]], 'millidecade_indices_consecutive': consecutive,
        'millidecade_max_abs_dev_from_erratum_centres_10^((k-0.5)/1000)_Hz': round(max(dev), 4),
        'millidecade_labels_equal_erratum_centres_rounded_to_0.1Hz': print_round_ok,
        'millidecade_max_abs_dev_from_uncorrected_centres_10^(k/1000)_Hz': round(max(dev_orig), 4),
        'first_millidecade_edges_Hz': [round(10 ** ((idx[0] - 1) / 1000), 3), round(10 ** (idx[0] / 1000), 3)],
        'junction': 'last 1 Hz bin 435 (integer-centred, edges 434.5-435.5 per the paper tables) meets the first millidecade (centre 436.0, lower edge %.3f Hz)' % (10 ** ((idx[0] - 1) / 1000)),
        'millidecade_first_three': mdec[:3],
        'bins_in_display_10_2000': sum(1 for f in freqs if DISPLAY_LO <= f <= DISPLAY_HI),
        'bins_in_check_10_435': sum(1 for f in freqs if CHECK_LO <= f <= CHECK_HI),
        'bins_in_435_2000_excl_435': sum(1 for f in freqs if CHECK_HI < f <= DISPLAY_HI),
        'bins_below_10': sum(1 for f in freqs if f < 10), 'bins_above_2000': sum(1 for f in freqs if f > 2000),
        'last_bin_at_or_below_2000': max(f for f in freqs if f <= 2000),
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
        if name.startswith('10-435'):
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
        'method': 'per bin, the clip minute value against all 1440 published minute values of that bin (mid-rank percentile, ties split); nearest-rank L5/L50/L95. Order statistics, so identical on dB or power scales. Computed by Mother Earth; not NOAA values.',
        'midrank_percentile_by_band': rank_by_band,
        'bins_where_clip_above_day_L95': above95, 'bins_where_clip_below_day_L5': below5, 'bins': len(disp_idx),
    }

    # broadband 10-2000 Hz per minute: computed context only, with stated bin widths (assumption recorded)
    def width(f):
        if f <= 435:
            return 1.0
        return f * (10 ** 0.0005 - 10 ** -0.0005)   # edges half a millidecade either side of the erratum centre
    w = [width(freqs[j]) for j in disp_idx]
    bb = []
    for r in vals:
        p = sum(10 ** (r[j] / 10) * wk for j, wk in zip(disp_idx, w))
        bb.append(10 * math.log10(p))
    bbs = sorted(bb)
    out['computed_broadband_10_2000'] = {
        'assumption': '1 Hz bins (10-435 Hz) taken as 1 Hz wide; millidecade bins as centre x 10^(-0.0005) to centre x 10^(+0.0005) (erratum definition, using the printed 0.1 Hz centres); band levels from PSD x bandwidth summed in power; MANTA reference code not read, so this is Mother Earth context only',
        'unit': 'dB re 1 uPa^2 (band level)', 'min': round(bbs[0], 2), 'median': round(pct(bbs, 50), 2), 'max': round(bbs[-1], 2),
        'clip_minute': round(bb[ci], 2), 'clip_minute_rank_of_1440_ascending': sorted(bb).index(bb[ci]) + 1,
        'min_time': times[bb.index(bbs[0])].strftime('%H:%M'), 'max_time': times[bb.index(bbs[-1])].strftime('%H:%M'),
    }

    # ---------- candidate derivatives, sized in memory only ----------
    nb = len(disp_idx)
    tenths = array.array('H', [int(round(vals[i][j] * 10)) for i in range(1440) for j in disp_idx])
    lossless_ok = all(abs(t / 10 - vals[i][j]) < 1e-9 for t, (i, j) in zip(tenths, ((i, j) for i in range(1440) for j in disp_idx)))
    raw_u16 = tenths.tobytes()
    # time-delta transform (each minute minus the previous minute, per bin), zig-zag into uint16
    delta = array.array('H')
    for i in range(1440):
        for k in range(nb):
            cur = tenths[i * nb + k]; prev = tenths[(i - 1) * nb + k] if i else 0
            d = cur - prev
            delta.append(((d << 1) ^ (d >> 31)) & 0xFFFF if d >= 0 else ((-d << 1) - 1) & 0xFFFF)
    # byte-plane split (high bytes then low bytes) usually deflates better
    def planes(a):
        b = a.tobytes(); return b[1::2] + b[0::2]
    q05 = bytes(min(255, max(0, int(round((vals[i][j] - 30) * 2)))) for i in range(1440) for j in disp_idx)
    q05_delta = bytes(((q05[n] - (q05[n - nb] if n >= nb else 0)) & 0xFF) for n in range(len(q05)))
    pspec_bytes = array.array('H', [int(round(v * 10)) for t in pspec for v in t] + [tenths[ci * nb + k] for k in range(nb)]).tobytes()
    out['candidate_sizes_bytes'] = {
        'grid': {'minutes': 1440, 'bins_10_2000': nb, 'cells': 1440 * nb},
        'A_lossless_0.1dB_uint16_raw': len(raw_u16), 'A_lossless_roundtrip_exact': lossless_ok,
        'A_lossless_deflate9': deflate(raw_u16), 'A_lossless_byteplanes_deflate9': deflate(planes(tenths)),
        'A_lossless_timedelta_zigzag_byteplanes_deflate9': deflate(planes(delta)),
        'B_quantised_0.5dB_uint8_30to157dB_raw': len(q05), 'B_quantised_deflate9': deflate(q05), 'B_quantised_timedelta_deflate9': deflate(q05_delta),
        'C_percentile_spectrum_L5_L50_L95_plus_clip_minute_uint16_raw': len(pspec_bytes), 'C_deflate9': deflate(pspec_bytes),
        'D_broadband_per_minute_uint16_raw': 1440 * 2,
        'C_as_compact_json_tenths_dB_bytes': len(json.dumps({'clip': [tenths[ci * nb + k] for k in range(nb)], 'L5': [int(round(t[0] * 10)) for t in pspec], 'L50': [int(round(t[1] * 10)) for t in pspec], 'L95': [int(round(t[2] * 10)) for t in pspec]}, separators=(',', ':'))),
        'note': 'Sizes of candidate payloads computed in memory only; nothing written. Encodings A and B would need inflating in the browser (DecompressionStream) or a PNG container; the choice is a decision (D3), not made here. 1 KB = 1000 B.',
    }
    # ---------- candidate display grid: R log-spaced rows, 10-2000 Hz (computed by Mother Earth; sized only) ----------
    # Each display row = bandwidth-weighted mean PSD (linear) of the NOAA bins overlapping it, weighted by overlap width;
    # bin extents: 1 Hz bins f-0.5..f+0.5; millidecades centre x 10^(+-0.0005). Every minute kept (no time averaging).
    ext = []
    for j in disp_idx:
        f = freqs[j]
        ext.append((f - 0.5, f + 0.5) if f <= 435 else (f * 10 ** -0.0005, f * 10 ** 0.0005))
    lin = [[10 ** (vals[i][j] / 10) for j in disp_idx] for i in range(1440)]
    grids = {}
    lo_all, hi_all = 10.0, ext[-1][1]
    for R in (115, 160, 230):
        edges = [lo_all * (hi_all / lo_all) ** (r / R) for r in range(R + 1)]
        weights = []
        for r in range(R):
            a, b = edges[r], edges[r + 1]
            ws = [(k, min(b, e1) - max(a, e0)) for k, (e0, e1) in enumerate(ext) if min(b, e1) > max(a, e0)]
            weights.append(ws)
        codes = bytearray()
        above = below = 0
        maxerr = 0.0
        for i in range(1440):
            for ws in weights:
                tot = sum(w for _, w in ws)
                L = 10 * math.log10(sum(lin[i][k] * w for k, w in ws) / tot)
                c = int(round((L - 40) * 2))
                if c < 1: c = 0; below += 1
                elif c > 160: c = 255; above += 1
                codes.append(c)
        rows_single_bin = sum(1 for ws in weights if len(ws) == 1)
        grids[str(R)] = {'rows': R, 'rows_from_a_single_noaa_bin': rows_single_bin,
                         'max_noaa_bins_in_a_row': max(len(ws) for ws in weights),
                         'cells': len(codes), 'codes_below_40dB': below, 'codes_above_120dB': above,
                         'uint8_raw': len(codes), 'uint8_deflate9': deflate(bytes(codes)),
                         'uint8_gzip9': len(gzip.compress(bytes(codes), 9, mtime=0)),
                         'uint8_timedelta_gzip9': len(gzip.compress(bytes(((codes[n] - (codes[n - R] if n >= R else 0)) & 0xFF) for n in range(len(codes))), 9, mtime=0)),
                         'base64_of_gzip_in_js': math.ceil(len(gzip.compress(bytes(codes), 9, mtime=0)) / 3) * 4}
    out['candidate_display_grid'] = {'method': 'bandwidth-weighted mean PSD of overlapping NOAA bins per log-spaced display row, 10 Hz to the top edge of the 1997.6 Hz band; codes 0.5 dB steps from 40 dB (0 = below 40, 255 = above 120); every minute kept', 'top_edge_Hz': round(hi_all, 2), 'grids': grids}
    return out


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    print(json.dumps(main(sys.argv[1]), indent=1, ensure_ascii=False))
