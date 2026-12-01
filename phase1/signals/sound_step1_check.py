#!/usr/bin/env python3
"""SIGNALS section 4 (Underwater sound) assessment check, rev 2. Docs-only evidence; builds nothing for the site.

Usage: python3 phase1/signals/sound_step1_check.py <dir with the retained NRS11 sample> [out.json]

Checks the sha256 of all eight retained files first, then recomputes the numbers quoted in
docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md (rev 2) and prints them as JSON.
It does not recompute the deployment-wide listing (counts, sizes, file-name gaps), the rights
reading or the listening description; those come from the pane reads recorded in the assessment.
Needs numpy, scipy, soundfile (libsndfile with FLAC), openpyxl, pandas.
"""
import datetime as dt, hashlib, io, json, sys
import numpy as np, pandas as pd, soundfile as sf, openpyxl
from scipy.signal import welch, spectrogram

EXPECT = {
    'NRS11_20201115_111523.flac': '788375681c1cbedec8b4c75f25f9a354cbb3beb337e9e402160b209ee2de608e',
    'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv': 'c0d9ae83e56f9926cccdfad7de90203698c8ac0980190581699400ab2c2459de',
    'NRS11_1921_MANTA_Metadata_v3.xlsx': '470bb0e42d2b0ba89b15cde52ff6b7b31e33e2d404ef4320b59095f269a636ea',
    'NRS11Yr2019-2021-calibration.txt': 'b58898291fbff5e7d5e341d94208664e77d9f454f3612d9d7cfba8901b8e0b8e',
    'NRS_11_2019-2021.json': '649a16ff4a577d577cc6e6e02c8981ebd3ca91d4cd00ae149db8d2661b55ba4c',
    'nrs-README.pdf': 'ce31f3c961e525c29a4b4c52025eaab158ecf2ef67244de89bcc9d0776a81834',
    'NRS_11_20191023-20211004_HMD_v3-metadata.json': 'aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c',
    'pad_fair_use.pdf': '1e758b7672962c1497252f48f0340e32a94219a0a8fa5fb5f62e1c834d871efc',
}
# Display encoding (proposal rev 2, section 6.3): one byte per cell.
FLOOR, CEIL, STEP = 40.0, 120.0, 0.5
CODE_MASKED, CODE_BELOW, CODE_ABOVE, CODE_VALID0 = 0, 1, 255, 2   # valid codes 2..162 = 40.0..120.0 dB
FS = 5000
T0 = dt.datetime(2020, 11, 15, 11, 15, 23)          # from the file name; checked below against NOAA's minutes
CLIP_START = dt.datetime(2020, 11, 15, 12, 6, 0)    # proposed clip, 60 s
VPK = 2.5                                          # MANTA sheet: MaxInputVoltage_V_0toPeak


def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()


def r(v, n=3):
    return round(float(v), n)


def main(d, out=None):
    d = d.rstrip('/') + '/'
    rep = {'files': {}}
    for name, h in EXPECT.items():
        got = sha(d + name)
        rep['files'][name] = {'sha256_ok': got == h}
        if got != h:
            raise SystemExit(f'sha256 mismatch: {name}')

    flac = d + 'NRS11_20201115_111523.flac'
    info = sf.info(flac)
    x, fs = sf.read(flac, dtype='int16')
    assert fs == FS and x.ndim == 1
    raw = open(flac, 'rb').read(1 << 16)
    streaminfo_md5 = raw[8 + 18:8 + 34].hex()       # STREAMINFO is the first block
    rep['audio'] = {
        'samplerate': fs, 'channels': info.channels, 'subtype': info.subtype, 'samples': int(len(x)),
        'duration_s': len(x) / fs, 'min': int(x.min()), 'max': int(x.max()),
        'clipped_samples': int((x == 32767).sum() + (x == -32768).sum()),
        'streaminfo_md5_matches_decoded': hashlib.md5(x.astype('<i2').tobytes()).hexdigest() == streaminfo_md5,
    }
    flat = np.diff(x.astype(np.int32)) == 0
    edges = np.flatnonzero(np.diff(np.r_[0, flat.astype(np.int8), 0]))
    rep['audio']['flat_runs_ge_0p5s'] = int(sum(1 for a, b in zip(edges[::2], edges[1::2]) if b - a >= fs // 2))

    hm = json.load(open(d + 'NRS_11_20191023-20211004_HMD_v3-metadata.json'))
    dp = hm['DATASET_PARAMETERS']
    stmt = dp['PROCESSING_STATEMENT'][1]
    need = ['Hann window', '50% overlap', 'frequency resolution of 1 Hz', 'temporal resolution of 1 second',
            'The 120 PSD estimates from each 1-minute segment were averaged', 'dB re 1 \u00b5Pa^2/Hz',
            '1-Hz values up to 435 Hz']
    quality = [{k: q[k] for k in ('Date Range', 'Frequency (Hz)', 'Quality', 'Details')} for q in dp['DATA_QUALITY'][1].values()]
    rep['hmd_metadata'] = {
        'method_phrases_present': {n: (n in stmt) for n in need},
        'analysis_sample_rate': dp['ANALYSIS_SAMPLE_RATE'][1], 'software': dp['SOFTWARE_NAME'][1] + ' ' + dp['SOFTWARE_VERSION'][1],
        'calibration_state': dp['CALIBRATION_STATE'][1], 'doi': dp['DOI'][1], 'quality': quality,
    }
    if not all(rep['hmd_metadata']['method_phrases_present'].values()) or dp['ANALYSIS_SAMPLE_RATE'][1] != '5000':
        raise SystemExit('HMD method statement not as expected')
    rep['hmd_metadata']['welch_windows_per_60s_here'] = (60 * FS - FS) // (FS // 2) + 1   # scipy, no padding: 119

    wb = openpyxl.load_workbook(d + 'NRS11_1921_MANTA_Metadata_v3.xlsx', data_only=True)
    meta = dict(zip(*[list(rw) for rw in wb.worksheets[0].iter_rows(min_row=1, max_row=2, values_only=True)]))
    ws = wb.worksheets[1]
    cols = [c.value for c in ws[1]]
    cc = pd.DataFrame(list(ws.iter_rows(min_row=2, values_only=True)), columns=cols).dropna()
    rep['manta_sheet'] = {k: meta[k] for k in ('Latitude_ddeg', 'Longitude_ddeg', 'Depth_m', 'MaxInputVoltage_V_0toPeak',
                                                'ADCBits', 'SamplingRate', 'PreampFixedGain_dB', 'AnalysisStartDate')}
    f = np.arange(0, fs / 2 + 1, 1.0)
    cal = np.interp(f, cc.Frequency_Hz.astype(float), cc.AnalogSensitivity_dB_re_1VperRefPress.astype(float))

    hmd = pd.read_csv(d + 'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv', header=0)
    hmd.columns = ['time', 'effort'] + list(hmd.columns[2:])
    hmd['time'] = pd.to_datetime(hmd['time'], format='%d-%b-%Y %H:%M:%S')
    fcols = hmd.columns[2:]
    fh_all = np.array([float(c) for c in fcols])
    sel = (fh_all >= 10) & (fh_all <= 435)
    fh = fh_all[sel]
    fi = np.searchsorted(f, fh)
    H = hmd.set_index('time')

    mins = []
    m = T0.replace(second=0) + dt.timedelta(minutes=1)
    while m + dt.timedelta(minutes=1) <= T0 + dt.timedelta(seconds=len(x) / fs):
        mins.append(m)
        m += dt.timedelta(minutes=1)

    def minute_psd(m, shift_s=0.0):
        a = int(round(((m - T0).total_seconds() + shift_s) * fs))
        _, p = welch(x[a:a + 60 * fs].astype(np.float64), fs=fs, window='hann', nperseg=fs, noverlap=fs // 2,
                     detrend=False, scaling='density')
        return p

    P = np.array([minute_psd(m) for m in mins])
    Hv = H.loc[mins, fcols[sel]].values.astype(float)
    readings = {}
    for name, vpk, extra in [('MANTA: 2.5 V 0-peak, sheet curve', 2.5, 0), ('1.25 V 0-peak', 1.25, 0),
                             ('2.5 V + 12 dB (txt gain note)', 2.5, 12), ('1.25 V + 12 dB', 1.25, 12)]:
        D = 10 * np.log10(P[:, fi]) + 20 * np.log10(vpk / 32768) - cal[fi] - extra - Hv
        readings[name] = {'median': r(np.median(D)), 'p05': r(np.percentile(D, 5)), 'p95': r(np.percentile(D, 95)),
                          'max_abs': r(np.abs(D).max())}
    D0 = 10 * np.log10(P[:, fi]) + 20 * np.log10(VPK / 32768) - cal[fi] - Hv
    bands = {}
    for lo, hi in ((10, 50), (50, 100), (100, 200), (200, 435)):
        mm = (fh >= lo) & (fh <= hi)
        a_ = np.abs(D0[:, mm])
        bands[f'{lo}-{hi}Hz'] = {'bins': int(mm.sum()), 'p99_abs': r(np.percentile(a_, 99)), 'max_abs': r(a_.max()),
                                 'share_abs_gt_0p05': r((a_ > 0.05).mean(), 5)}
    wi = np.unravel_index(np.argmax(np.abs(D0)), D0.shape)
    rep['hmd_residuals_manta'] = {'by_band': bands, 'share_abs_gt_0p05_all': r((np.abs(D0) > 0.05).mean(), 5),
                                  'worst': {'minute': str(mins[wi[0]]), 'Hz': r(fh[wi[1]], 1), 'diff_dB': r(D0[wi])},
                                  'per_minute_max_abs_p50_p95_max': [r(np.percentile(np.abs(D0).max(1), q)) for q in (50, 95, 100)]}
    rep['hmd_crosscheck'] = {'minutes': len(mins), 'first': str(mins[0]), 'last': str(mins[-1]),
                             'bins_10_435Hz': int(sel.sum()), 'readings': readings}
    shifts = {}
    for s in (-60, -5, -1, 0, 1, 5, 60):
        D = [10 * np.log10(minute_psd(m, s)[fi]) + 20 * np.log10(VPK / 32768) - cal[fi] - H.loc[m, fcols[sel]].values.astype(float)
             for m in mins[1:-1]]
        shifts[str(s)] = r(np.mean(np.abs(np.array(D))))
    rep['hmd_crosscheck']['mean_abs_dB_by_time_shift_s'] = shifts
    rep['hmd_effort_lt_60_today'] = hmd.loc[hmd.effort < 60, ['time', 'effort']].astype(str).values.tolist()

    a = int((CLIP_START - T0).total_seconds() * fs)
    clip = x[a:a + 60 * fs]
    b = io.BytesIO(); sf.write(b, clip, fs, format='FLAC', subtype='PCM_16'); flac_b = b.getvalue()
    w = io.BytesIO(); sf.write(w, clip, fs, format='WAV', subtype='PCM_16')
    back, _ = sf.read(io.BytesIO(flac_b), dtype='int16')
    k = mins.index(CLIP_START)
    Dk = 10 * np.log10(P[k, fi]) + 20 * np.log10(VPK / 32768) - cal[fi] - Hv[k]
    ff, tt, S = spectrogram(clip.astype(float), fs=fs, window='hann', nperseg=1024, noverlap=512, detrend=False,
                            scaling='density')
    calf = np.interp(ff, f, cal)
    Ld = 10 * np.log10(S) + 20 * np.log10(VPK / 32768) - calf[:, None]
    keep = (ff >= 10) & (ff <= 2000)
    Lm = 10 * np.log10(S.mean(1)) + 20 * np.log10(VPK / 32768) - calf
    bd = []
    for j, fc in enumerate(ff):
        if fc < 12.5 or fc > 430:
            continue
        mm = (fh >= fc - ff[1] / 2) & (fh < fc + ff[1] / 2)
        if mm.sum() >= 4:
            bd.append(Lm[j] - 10 * np.log10(np.mean(10 ** (Hv[k][mm] / 10))))
    bd = np.array(bd)
    Lk = Ld[keep]
    steps = np.floor((Lk - FLOOR) / STEP + 0.5)                  # nearest 0.5 dB, halves rounded up
    q = np.where(steps < 0, CODE_BELOW, np.where(steps > (CEIL - FLOOR) / STEP, CODE_ABOVE, CODE_VALID0 + steps)).astype(np.uint8)
    valid = (q >= CODE_VALID0) & (q != CODE_ABOVE)
    back_dB = FLOOR + (q[valid].astype(float) - CODE_VALID0) * STEP
    ii = np.unravel_index(np.argmax(np.where(keep[:, None], Ld, -999)), Ld.shape)
    from PIL import Image
    png = io.BytesIO(); Image.fromarray(q[::-1]).save(png, format='PNG', optimize=True)   # row 0 = highest frequency
    fk = ff[keep]; hop = 512; nper = 1024
    enc = {'floor_dB': FLOOR, 'ceil_dB': CEIL, 'step_dB': STEP, 'codes': {'masked_or_unavailable': CODE_MASKED, 'below_scale': CODE_BELOW,
           'above_scale': CODE_ABOVE, 'valid': f'{CODE_VALID0}..{CODE_VALID0 + int((CEIL - FLOOR) / STEP)}'},
           'counts': {'below_scale': int((q == CODE_BELOW).sum()), 'above_scale': int((q == CODE_ABOVE).sum()),
                      'masked': int((q == CODE_MASKED).sum()), 'valid': int(valid.sum())},
           'roundtrip_max_abs_dB_valid': r(np.abs(back_dB - Lk[valid]).max(), 4),
           'png_bytes_this_build': len(png.getvalue()), 'png_orientation': 'row 0 = highest frequency bin, column 0 = earliest'}
    geom = {'analysis_windows_s': {'first': [0.0, nper / fs], 'last': [r((S.shape[1] - 1) * hop / fs, 4), r(((S.shape[1] - 1) * hop + nper) / fs, 4)]},
            'display_cells_centre_pm_half_hop_s': {'first_edge': r(tt[0] - hop / fs / 2, 4), 'last_edge': r(tt[-1] + hop / fs / 2, 4),
                                                   'empty_leading_s': r(tt[0] - hop / fs / 2, 4), 'empty_trailing_s': r(60 - (tt[-1] + hop / fs / 2), 4)},
            'freq_rows': {'first_centre_Hz': r(fk[0], 4), 'first_lower_edge_Hz': r(fk[0] - fs / nper / 2, 4),
                          'last_centre_Hz': r(fk[-1], 4), 'last_upper_edge_Hz': r(fk[-1] + fs / nper / 2, 4),
                          'uncovered_below_Hz': [10, r(fk[0] - fs / nper / 2, 4)], 'uncovered_above_Hz': [r(fk[-1] + fs / nper / 2, 4), 2000]}}
    rep['clip'] = {
        'start_utc': CLIP_START.isoformat() + 'Z', 'offset_s': (CLIP_START - T0).total_seconds(), 'first_sample': a,
        'samples': int(len(clip)), 'pcm_sha256': hashlib.sha256(clip.astype('<i2').tobytes()).hexdigest(),
        'hmd_effort': int(H.loc[pd.Timestamp(CLIP_START), 'effort']),
        'noaa_method_vs_hmd': {'median': r(np.median(Dk)), 'max_abs': r(np.abs(Dk).max())},
        'bytes': {'wav_pcm16': len(w.getvalue()), 'flac_pcm16': len(flac_b), 'flac_roundtrip_identical': bool(np.array_equal(back, clip))},
        'display_stft': {'nperseg': 1024, 'hop': 512, 'window': 'hann', 'df_Hz': fs / 1024, 'dt_s': 512 / fs,
                         'columns': int(S.shape[1]), 'rows_10_2000Hz': int(keep.sum()),
                         'first_centre_s': r(tt[0], 4), 'last_centre_s': r(tt[-1], 4),
                         'uint8_cells': int(q.size), 'encoding': enc, 'geometry': geom,
                         'minute_mean_vs_hmd_binned': {'bins': len(bd), 'median': r(np.median(bd), 2), 'p05': r(np.percentile(bd, 5), 2),
                                                       'p95': r(np.percentile(bd, 95), 2), 'max_abs': r(np.abs(bd).max(), 2)},
                         'max_cell': {'dB': r(Ld[ii], 1), 'Hz': r(ff[ii[0]], 1), 't_s': r(tt[ii[1]], 4)},
                         'cells_below_40dB_floor_fraction': r((Ld[keep] < 40).mean(), 5)},
        'digital_level_dBFS': {'peak': r(20 * np.log10(np.abs(clip.astype(float)).max() / 32768), 1),
                               'rms': r(20 * np.log10(np.sqrt(np.mean((clip - clip.mean()) ** 2)) / 32768), 1)},
    }
    import platform, scipy, PIL
    rep['environment'] = {'python': platform.python_version(), 'numpy': np.__version__, 'scipy': scipy.__version__,
                          'soundfile': sf.__version__, 'libsndfile': sf.__libsndfile_version__, 'openpyxl': openpyxl.__version__,
                          'pandas': pd.__version__, 'pillow': PIL.__version__}
    txt = json.dumps(rep, indent=1, default=str)
    print(txt)
    if out:
        open(out, 'w').write(txt + '\n')


if __name__ == '__main__':
    main(*sys.argv[1:])
