#!/usr/bin/env python3
"""SIGNALS section 4 (Underwater sound): build the two pinned display assets and their record.

  python3 phase1/signals/build_sound.py <dir with the retained NRS11 sample>            # write the assets
  python3 phase1/signals/build_sound.py <dir> --check                                   # rebuild, compare byte for byte

Assessment rev 2 (docs/concepts/SIGNALS-SECTION4-ASSESSMENT-AND-PROPOSAL.md) with Chad's D1-D8 and GPT's recheck build notes.
Strict: refuses, never guesses.
  - every input it depends on is pinned by sha256 (FLAC, MANTA calibration sheet, HMD day CSV, HMD metadata);
  - the HMD metadata is checked semantically: method phrases, analysis sample rate 5000, and the exact quality bands
    with a date range that covers 15 Nov 2020;
  - the MANTA sheet: 2.5 V 0-to-peak, 16 bits, 5000 Hz, deployment NRS11;
  - the FLAC: STREAMINFO MD5 equals the decoded audio, 5000 Hz, one channel, 72,000,000 samples;
  - the clip minute (nominal 12:06 UTC) passes the consistency gate against NOAA's HMD row, 10-435 Hz:
    median |diff| <= 0.05 dB and worst <= 0.1 dB (NOAA's stated method; 119 windows here, NOAA states 120);
  - the encoded grid uses only the declared codes (0 masked, 1 below, 2-162 valid, 255 above; 163-254 refused),
    every value finite, and every valid cell round-trips within 0.25 dB.
Outputs (assets/signals/sound/): the lossless 60 s FLAC excerpt, the 8-bit greyscale grid PNG, and SOURCE.json
(the record; never fetched by the page). Byte identity is claimed only in the environment recorded in SOURCE.json.
No network.
"""
import datetime as dt, hashlib, io, json, pathlib, platform, sys

import numpy as np, openpyxl, pandas as pd, soundfile as sf
import PIL
from PIL import Image
from scipy.signal import spectrogram, welch

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUTDIR = ROOT / 'assets/signals/sound'
FLAC_OUT = 'nrs11-20201115T120600Z-60s-R1.flac'
GRID_OUT = 'nrs11-20201115T120600Z-60s-grid-R1.png'
PINS = {
    'NRS11_20201115_111523.flac': '788375681c1cbedec8b4c75f25f9a354cbb3beb337e9e402160b209ee2de608e',
    'NRS11_1921_MANTA_Metadata_v3.xlsx': '470bb0e42d2b0ba89b15cde52ff6b7b31e33e2d404ef4320b59095f269a636ea',
    'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv': 'c0d9ae83e56f9926cccdfad7de90203698c8ac0980190581699400ab2c2459de',
    'NRS_11_20191023-20211004_HMD_v3-metadata.json': 'aa3145f5222238fc42e452e7ba5f4886d182cdcfbb04a18f982f1e728f6ac20c',
}
FS = 5000
T0 = dt.datetime(2020, 11, 15, 11, 15, 23)          # nominal, from the file name
CLIP = dt.datetime(2020, 11, 15, 12, 6, 0)          # nominal clip start (D2: 60 s)
NSAMP = 60 * FS
NPER, HOP = 1024, 512
FMIN, FMAX = 10.0, 2000.0
FLOOR, CEIL, STEP = 40.0, 120.0, 0.5                 # D4
CODE_MASKED, CODE_BELOW, CODE_VALID0, CODE_ABOVE = 0, 1, 2, 255
NVALID = int(round((CEIL - FLOOR) / STEP)) + 1      # 161 codes: 2..162
METHOD_PHRASES = ['Hann window', '50% overlap', 'frequency resolution of 1 Hz', 'temporal resolution of 1 second',
                  'The 120 PSD estimates from each 1-minute segment were averaged', 'dB re 1 µPa^2/Hz',
                  '1-Hz values up to 435 Hz']
QUALITY = [('0 to 2000', 'Good'), ('2000 to 2500', 'Unusable'), ('0 to 10', 'Unusable')]
QUALITY_RANGE = '2019-10-23T00:00:00 to 2021-10-06T00:00:00'


class Refused(Exception):
    pass


def sha(b):
    return hashlib.sha256(b).hexdigest()


def need(cond, why):
    if not cond:
        raise Refused(why)


def read_pinned(d, name):
    b = (d / name).read_bytes()
    need(sha(b) == PINS[name], f'{name}: sha256 does not match the pin')
    return b


def check_hmd_meta(raw):
    hm = json.loads(raw)
    dp = hm['DATASET_PARAMETERS']
    stmt = dp['PROCESSING_STATEMENT'][1]
    for ph in METHOD_PHRASES:
        need(ph in stmt, f'HMD method statement lacks: {ph}')
    need(dp['ANALYSIS_SAMPLE_RATE'][1] == '5000', 'HMD analysis sample rate is not 5000')
    q = list(dp['DATA_QUALITY'][1].values())
    got = [(x['Frequency (Hz)'], x['Quality']) for x in q]
    need(got == QUALITY, f'HMD quality bands differ: {got}')
    for x in q:
        need(x['Date Range'] == QUALITY_RANGE, 'HMD quality date range differs')
        need(x['Channel(s)'] == '1', 'HMD quality channel differs')
    a, b = [dt.datetime.fromisoformat(s) for s in QUALITY_RANGE.split(' to ')]
    need(a <= CLIP and CLIP + dt.timedelta(seconds=60) <= b, 'clip outside the quality date range')
    return {'doi': dp['DOI'][1], 'citation': dp['CITATION'][1], 'software': dp['SOFTWARE_NAME'][1] + ' ' + dp['SOFTWARE_VERSION'][1],
            'quality': [{'band_Hz': f, 'quality': ql, 'details': x['Details'].strip()} for (f, ql), x in zip(got, q)]}


def calibration(raw):
    wb = openpyxl.load_workbook(io.BytesIO(raw), data_only=True)
    meta = dict(zip(*[list(r) for r in wb.worksheets[0].iter_rows(min_row=1, max_row=2, values_only=True)]))
    need(meta['DeploymentID'] == 'NRS11' and meta['MaxInputVoltage_V_0toPeak'] == 2.5 and meta['ADCBits'] == 16
         and meta['SamplingRate'] == 5000 and meta['PreampFixedGain_dB'] == 0, 'MANTA deployment sheet differs')
    ws = wb.worksheets[1]
    cols = [c.value for c in ws[1]]
    need(cols[:2] == ['Frequency_Hz', 'AnalogSensitivity_dB_re_1VperRefPress'], 'MANTA curve columns differ')
    cc = pd.DataFrame(list(ws.iter_rows(min_row=2, values_only=True)), columns=cols).dropna()
    fq = cc.Frequency_Hz.astype(float).values
    need(np.all(np.diff(fq) > 0) and fq[0] == 0 and fq[-1] >= FMAX, 'MANTA curve not defined from 0 Hz to 2000 Hz')
    return lambda f: np.interp(f, fq, cc.AnalogSensitivity_dB_re_1VperRefPress.astype(float).values), meta


def encode(L):
    """Levels (dB) -> codes. Rounds to the nearest 0.5 dB (halves up) before classifying."""
    need(np.all(np.isfinite(L)), 'non-finite level')
    steps = np.floor((L - FLOOR) / STEP + 0.5)
    return np.where(steps < 0, CODE_BELOW, np.where(steps > NVALID - 1, CODE_ABOVE, CODE_VALID0 + steps)).astype(np.uint8)


def validate_codes(code):
    need(code.dtype == np.uint8, 'codes are not bytes')
    need(not np.any((code > CODE_VALID0 + NVALID - 1) & (code < CODE_ABOVE)), 'reserved code produced')


def decode(code):
    """Codes -> dB for valid cells, NaN otherwise (the page's rule)."""
    v = (code >= CODE_VALID0) & (code < CODE_VALID0 + NVALID)
    return np.where(v, FLOOR + (code.astype(float) - CODE_VALID0) * STEP, np.nan)


def summary_1s(code, ncols):
    """Per second s = 0..59: among cells whose centre time lies in [s, s+1), the loudest: [row, code] (above scale beats
    any valid code; ties go to the first cell in column-then-row order). [-1, 1] if only below-scale cells; [-1, 0] if none."""
    out = []
    for s_ in range(60):
        best, br, bc, below = -1.0, -1, -1, False
        for c in range(ncols):
            tc = (c + 1) * HOP / FS                       # centre of column c = 0.1024 * (c + 1) s
            if not (s_ <= tc < s_ + 1):
                continue
            for r in range(code.shape[0]):
                k = int(code[r, c])
                if k == CODE_BELOW:
                    below = True
                lv = 1e9 if k == CODE_ABOVE else (FLOOR + (k - CODE_VALID0) * STEP if CODE_VALID0 <= k < CODE_VALID0 + NVALID else None)
                if lv is not None and lv > best:
                    best, br, bc = lv, r, c
        out.append([br, int(code[br, bc])] if bc >= 0 else [-1, CODE_BELOW if below else CODE_MASKED])
    return out


def db(p_counts, cal_f):
    return 10 * np.log10(p_counts) + 20 * np.log10(2.5 / 32768) - cal_f


def build(d):
    d = pathlib.Path(d)
    flac_b = read_pinned(d, 'NRS11_20201115_111523.flac')
    cal, meta = calibration(read_pinned(d, 'NRS11_1921_MANTA_Metadata_v3.xlsx'))
    hmd_csv = read_pinned(d, 'NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv')
    hm = check_hmd_meta(read_pinned(d, 'NRS_11_20191023-20211004_HMD_v3-metadata.json'))

    info = sf.info(io.BytesIO(flac_b))
    need(info.samplerate == FS and info.channels == 1 and info.subtype == 'PCM_16', 'FLAC format differs')
    x, fs = sf.read(io.BytesIO(flac_b), dtype='int16')
    need(len(x) == 72_000_000, 'FLAC length differs')
    need(flac_b[:4] == b'fLaC' and flac_b[4] & 0x7f == 0, 'FLAC STREAMINFO not first')
    need(hashlib.md5(x.astype('<i2').tobytes()).hexdigest() == flac_b[8 + 18:8 + 34].hex(), 'decoded audio MD5 differs from STREAMINFO')
    a = int((CLIP - T0).total_seconds() * FS)
    need(0 <= a and a + NSAMP <= len(x), 'clip outside the file')
    clip = np.ascontiguousarray(x[a:a + NSAMP])

    # consistency gate: NOAA's stated method on the clip minute against NOAA's HMD row, 10-435 Hz
    hmd = pd.read_csv(io.BytesIO(hmd_csv), header=0)
    hmd.columns = ['time', 'effort'] + list(hmd.columns[2:])
    hmd['time'] = pd.to_datetime(hmd['time'], format='%d-%b-%Y %H:%M:%S')
    row = hmd.set_index('time').loc[pd.Timestamp(CLIP)]
    need(int(row['effort']) == 60, 'HMD effort for the clip minute is not 60 s')
    fcols = [c for c in hmd.columns[2:] if 10 <= float(c) <= 435]
    fh = np.array([float(c) for c in fcols])
    f1, p1 = welch(clip.astype(np.float64), fs=FS, window='hann', nperseg=FS, noverlap=FS // 2, detrend=False, scaling='density')
    fi = np.searchsorted(f1, fh)
    need(np.allclose(f1[fi], fh), 'frequency grids do not align')
    dd = db(p1[fi], cal(fh)) - row[fcols].values.astype(float)
    gate = {'median_abs_dB': round(float(np.median(np.abs(dd))), 3), 'max_abs_dB': round(float(np.abs(dd).max()), 3), 'bins': int(len(fh)),
            'welch_windows': (NSAMP - FS) // (FS // 2) + 1}
    need(gate['median_abs_dB'] <= 0.05 and gate['max_abs_dB'] <= 0.1, f'consistency gate failed: {gate}')

    # display grid
    ff, tt, S = spectrogram(clip.astype(np.float64), fs=FS, window='hann', nperseg=NPER, noverlap=NPER - HOP, detrend=False, scaling='density')
    keep = (ff >= FMIN) & (ff <= FMAX)
    L = db(S[keep], cal(ff[keep])[:, None])
    code = encode(L)
    validate_codes(code)
    valid = (code >= CODE_VALID0) & (code < CODE_VALID0 + NVALID)
    back = FLOOR + (code[valid].astype(float) - CODE_VALID0) * STEP
    need(np.abs(back - L[valid]).max() <= STEP / 2 + 1e-9, 'round trip exceeds 0.25 dB')
    img = code[::-1]                                   # row 0 = highest frequency
    png = io.BytesIO(); Image.fromarray(img, mode='L').save(png, format='PNG', optimize=True)
    png_b = png.getvalue()
    flac = io.BytesIO(); sf.write(flac, clip, FS, format='FLAC', subtype='PCM_16')
    flac_out = flac.getvalue()
    back_pcm, _ = sf.read(io.BytesIO(flac_out), dtype='int16')
    need(np.array_equal(back_pcm, clip), 'FLAC excerpt is not lossless')

    fk = ff[keep]
    df = FS / NPER
    cells = {'columns': int(S.shape[1]), 'rows': int(keep.sum()), 'nperseg': NPER, 'hop': HOP, 'window': 'hann', 'scaling': 'one-sided density',
             'detrend': 'none', 'cell_s': HOP / FS, 'first_centre_s': float(tt[0]), 'centre_step_s': HOP / FS,
             'time_edges_s': [float(tt[0] - HOP / FS / 2), float(tt[-1] + HOP / FS / 2)],
             'analysis_window_s': NPER / FS, 'row_Hz': df, 'first_row_centre_Hz': float(fk[0]), 'last_row_centre_Hz': float(fk[-1]),
             'freq_edges_Hz': [float(fk[0] - df / 2), float(fk[-1] + df / 2)], 'axis_Hz': [FMIN, FMAX], 'orientation': 'row 0 = highest frequency, column 0 = earliest'}
    counts = {'valid': int(valid.sum()), 'below_scale': int((code == CODE_BELOW).sum()), 'above_scale': int((code == CODE_ABOVE).sum()),
              'masked': int((code == CODE_MASKED).sum())}
    ii = np.unravel_index(np.argmax(L), L.shape)
    src = {
        'format': 1,
        'id': 'sig-04-nrs11-20201115T120600Z-60s',
        'section': '4. Underwater sound: the ocean as an acoustic environment',
        'producer': 'NOAA OAR PMEL, NMFS, NOS ONMS and DOI NPS (NOAA Ocean Noise Reference Station Network, NRS)',
        'archive': 'NOAA NCEI Passive Acoustic Data, Google Cloud bucket noaa-passive-bioacoustic (anonymous HTTPS)',
        'source_file': 'nrs/audio/11/nrs_11_2019-2021/audio/NRS11_20201115_111523.flac',
        'source_sha256': PINS['NRS11_20201115_111523.flac'], 'source_bytes': len(flac_b),
        'source_provider_md5_b64': 'og8nFpqbpzjkZTUBOMg/3w==', 'retrieved_utc': '2026-12-01T12:01:17Z',
        'station': {'id': 'NRS11', 'name': 'Cordell Bank, off California', 'platform': 'mooring', 'hydrophone': 'H23/1004, preamp H5R6, gain setting 0',
                    'nominal_depth_m': 500, 'seafloor_m': 550, 'position_shown': '37.88 N, 123.44 W',
                    'position_note': 'Three NOAA files differ: 37.884 N 123.430 W (deployment text), 37.88 N 123.45 W (deployment JSON), 37.881 N 123.4353 W (MANTA sheet); up to about 1.8 km apart. This is the recorder, not the source of any sound.'},
        'interval': {'nominal_start_utc': CLIP.isoformat() + 'Z', 'duration_s': 60, 'first_sample_in_file': a, 'samples': NSAMP,
                     'time_note': 'Nominal UTC from the source file name; it agrees with NOAA’s minute product, but absolute UTC accuracy is not established. Clip time is exact by sample count.'},
        'audio': {'sample_rate_Hz': FS, 'bits': 16, 'channels': 1, 'pcm_sha256': sha(clip.astype('<i2').tobytes()),
                  'peak_dBFS': round(float(20 * np.log10(np.abs(clip.astype(float)).max() / 32768)), 1),
                  'rms_dBFS': round(float(20 * np.log10(np.sqrt(np.mean((clip - clip.mean()) ** 2)) / 32768)), 1),
                  'playback': 'original speed, recorded digital level (D5); volume control only attenuates'},
        'calibration': {'curve': 'MANTA sheet H5R6.1.5000_calCurves (sensor -192.3 dB re 1 V/µPa plus preamp curve), 2.5 V 0-to-peak, 16 bits',
                        'state': 'NOAA: calibrated post-deployment (CAL_DATE 2010-01-01 in the raw metadata, unresolved); HMD: calibration applied before processing',
                        'consistency_gate_clip_minute': gate,
                        'statement': 'Computed by Mother Earth from NOAA’s calibrated recording using NOAA’s calibration curve; checked against NOAA’s published per-minute levels for 10–435 Hz only. Absolute calibration accuracy is NOAA’s and not independently established.'},
        'quality': hm['quality'],
        'grid': {**cells, 'encoding': {'floor_dB': FLOOR, 'ceil_dB': CEIL, 'step_dB': STEP, 'rounding': 'nearest 0.5 dB, halves up, before classifying',
                                       'codes': {'masked': CODE_MASKED, 'below_scale': CODE_BELOW, 'valid': [CODE_VALID0, CODE_VALID0 + NVALID - 1], 'above_scale': CODE_ABOVE, 'reserved_refused': [CODE_VALID0 + NVALID, CODE_ABOVE - 1]},
                                       'below_threshold_dB': FLOOR - STEP / 2, 'above_threshold_dB': CEIL + STEP / 2},
                 'counts': counts, 'codes_sha256': sha(img.tobytes()),
                 'summary_1s': {'rule': 'per second s: loudest cell whose centre time is in [s, s+1); [row (0 = highest frequency), code]; [-1, 1] = only below scale', 'rows': summary_1s(img, int(S.shape[1]))},
                 'max_cell': {'dB': round(float(L[ii]), 1), 'Hz': round(float(fk[ii[0]]), 1), 'centre_s': round(float(tt[ii[1]]), 4)}},
        'assets': {'flac': {'path': FLAC_OUT, 'bytes': len(flac_out), 'sha256': sha(flac_out)}, 'grid_png': {'path': GRID_OUT, 'bytes': len(png_b), 'sha256': sha(png_b)}},
        'unit': 'dB re 1 µPa²/Hz (sound pressure spectral density)',
        'description': 'Repeated downward-sweeping tones near 300–1,200 Hz; source not identified.',
        'limits': ['Includes any noise of the recording system and mooring; not a separated animal, vessel or environmental sound level.',
                   'NOAA: "Data include Navy redactions"; how they appear is not documented in what was read, and this clip is not shown to be free of them.',
                   'Shown for 10–2000 Hz only; 0–10 Hz and 2000–2500 Hz are unusable per NOAA. Above 435 Hz no provider-value comparison was made.',
                   'Recorder position is not the position of any sound source. Not comparable with in-air dB.',
                   'Playback volume is set by the listener’s device and does not reproduce the underwater sound pressure.'],
        'rights': 'NOAA PAD Open Data Policy: "the PAD are nonproprietary, publicly available, and with no restrictions placed upon their use" (Fair Use of NOAA’s Passive Acoustic Data, Algorithms and Documentation). Not a Creative Commons licence. NCEI use and distribution liability disclaimers apply. No endorsement by NOAA is implied.',
        'credit_raw': 'NOAA OAR Pacific Marine Environmental Laboratory, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.7289/V5M32T0D. Accessed 1 Dec 2026.',
        'credit_hmd': hm['citation'].replace('[access date]', 'Accessed 1 Dec 2026.'),
        'derivative': 'Excerpt (lossless, unaltered samples) and spectrogram grid made by Mother Earth (phase1/signals/build_sound.py).',
        'build_environment': {'python': platform.python_version(), 'numpy': np.__version__, 'soundfile': sf.__version__, 'libsndfile': sf.__libsndfile_version__,
                              'pillow': PIL.__version__, 'note': 'FLAC and PNG bytes are reproducible in this environment; another libFLAC/zlib build may differ'},
    }
    src_b = (json.dumps(src, indent=1, ensure_ascii=False) + '\n').encode('utf-8')
    return {FLAC_OUT: flac_out, GRID_OUT: png_b, 'SOURCE.json': src_b}


def main(argv):
    if len(argv) < 2:
        raise SystemExit(__doc__)
    try:
        out = build(argv[1])
    except Refused as e:
        print(f'REFUSED: {e}')
        return 3
    if '--check' in argv:
        bad = [n for n, b in out.items() if not (OUTDIR / n).exists() or (OUTDIR / n).read_bytes() != b]
        print('check:', 'OK, all three assets reproduce byte for byte' if not bad else f'DIFFERS: {bad}')
        return 1 if bad else 0
    OUTDIR.mkdir(parents=True, exist_ok=True)
    for n, b in out.items():
        (OUTDIR / n).write_bytes(b)
        print(f'wrote {n} {len(b)} B {sha(b)}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv))
