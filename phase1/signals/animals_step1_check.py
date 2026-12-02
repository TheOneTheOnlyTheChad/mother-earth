#!/usr/bin/env python3
"""SIGNALS section 5 (Animal calls): docs-only assessment check (Claude, 2 Dec 2026).

Reads the retained NOAA SanctSound sample (Mac `_source-data/signals-animals/`, passed as argv[1]),
verifies every pinned input by sha256, and reports the facts the assessment quotes:
  - WAV format, length, peak and RMS (dBFS), DC offset, clipping;
  - share of spectral energy per band (Welch);
  - per-second band envelopes (blue whale 12-60 Hz, humpback 100-1000 Hz);
  - NOAA detection rows around each clip;
  - how NOAA's 6x blue-whale file relates to the original clip;
  - the midshipman harmonic peaks and the dolphin-band peak-frequency track;
  - lossless FLAC sizes (native rate; humpback also at 8 and 16 kHz) and the size of a 584 x 407
    8-bit spectrogram grid per clip (geometry provisional; estimate only, not an asset).
Writes one JSON report to argv[2]. Builds nothing for the site; changes no file in the sample folder.
Needs numpy, scipy, pandas, soundfile, Pillow.
"""
import sys, io, json, hashlib
from datetime import datetime, timedelta, timezone
import numpy as np, pandas as pd, soundfile as sf
from scipy import signal
from PIL import Image

PINS = {
    'SanctSound_MB01_01_bluewhale_20181123T203257Z.wav': 'bd7034562b6aa70cfc58f7438b3778c498653075ef3ed625a1408a857f4ede4f',
    'SanctSound_MB01_01_bluewhale_20181123T203257Z_6xSpeed.wav': '45e8ac4e16c60791fa3dbb49d7c0888fdb368b51c555b068cefe2c6541c613d1',
    'SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav': 'f5eb549f196b57b34be0578474735d90b70e2ee89e9d81b94af83a38444a8d25',
    'SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav': '355fa7f24553b1c6b6434e8170dab7995fc42ea0029a044aa0f9b2c222bbb4d4',
    'SanctSound_CI01_03_dolphins_20190904T064203Z.wav': '2055b830dee23cf29b6e2400605f3b2277ab57b36e5a506d2920262479aa94db',
    'SanctSound_MB01_01_bluewhale.csv': '1238b894ec31acff20b8f5765d2be628120b339fdccf947ff5cd5ba188d52971',
    'SanctSound_CI02_04_humpbackwhale_1d.csv': '2b80c8ed606abef0611842de9ead48cca378aca1cad1d9f4289072012c44dc63',
    'SanctSound_CI01_05_plainfinmidshipman.csv': 'd3268656c96090f89f1f282ec5b59681825e2a517c61e432a9804883163904ee',
    'SanctSound_CI01_03_dolphins_1h.csv': '12aea59a78dcfa313d8ad315d6b1dd08e169100f5137974a9b0683c611f9f3c1',
}
CLIPS = {  # key: (file, nominal start from the file name, UTC)
    'blue': ('SanctSound_MB01_01_bluewhale_20181123T203257Z.wav', datetime(2018, 11, 23, 20, 32, 57, tzinfo=timezone.utc)),
    'humpback': ('SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav', datetime(2020, 2, 25, 12, 31, 54, tzinfo=timezone.utc)),
    'midshipman': ('SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav', datetime(2020, 6, 7, 4, 13, 2, tzinfo=timezone.utc)),
    'dolphins': ('SanctSound_CI01_03_dolphins_20190904T064203Z.wav', datetime(2019, 9, 4, 6, 42, 3, tzinfo=timezone.utc)),
}
BANDS = [(0, 10), (10, 50), (50, 200), (200, 1000), (1000, 4000), (4000, 12000), (12000, 24000)]


def load(d, name):
    b = open(d + name, 'rb').read()
    h = hashlib.sha256(b).hexdigest()
    if h != PINS[name]:
        sys.exit(f'REFUSE: sha256 mismatch for {name}: {h}')
    return b


def per_second_max(x, sr, lo, hi, nper):
    f, t, S = signal.spectrogram(x, sr, nperseg=nper, noverlap=nper // 2, mode='psd')
    e = 10 * np.log10(S[(f >= lo) & (f < hi)].sum(0) + 1e-30)
    return [round(float(v), 1) for v in pd.Series(e).groupby(np.floor(t).astype(int)).max().values]


def flac_bytes(x, sr):
    bio = io.BytesIO(); sf.write(bio, x, sr, format='FLAC', subtype='PCM_16'); return len(bio.getvalue())


def grid_png_bytes(x, sr, W=584, H=407, lo_db=-160, hi_db=-40):
    edges = np.geomspace(10, 24000, H + 1); x = x - x.mean()
    nper = int(2 ** np.ceil(np.log2(sr / 2))) if sr <= 4000 else 4096
    f, t, S = signal.spectrogram(x, sr, nperseg=nper, noverlap=nper * 3 // 4, mode='psd'); L = 10 * np.log10(S + 1e-30)
    G = np.zeros((H, W), np.uint8); cols = np.minimum((t / (len(x) / sr) * W).astype(int), W - 1)
    for r in range(H):
        a, b = edges[r], edges[r + 1]
        if a >= sr / 2:
            continue  # above the recording's Nyquist: "not recorded" (code 0)
        m = (f >= a) & (f < b)
        if not m.any():
            m = np.arange(len(f)) == np.argmin(np.abs(f - np.sqrt(a * b)))
        v = L[m].max(0); colv = np.full(W, np.nan)
        for c in range(W):
            s = v[cols == c]; colv[c] = s.max() if s.size else np.nan
        colv = pd.Series(colv).ffill().bfill().values
        G[H - 1 - r] = np.clip(np.round((colv - lo_db) / (hi_db - lo_db) * 160) + 2, 1, 255).astype(np.uint8)
    bio = io.BytesIO(); Image.fromarray(G, 'L').save(bio, format='PNG', optimize=True); return len(bio.getvalue())


def main(d, out):
    d = d.rstrip('/') + '/'
    R = {'inputs': PINS, 'clips': {}, 'environment': {
        'numpy': np.__version__, 'scipy': __import__('scipy').__version__, 'pandas': pd.__version__,
        'soundfile': sf.__version__, 'libsndfile': sf.__libsndfile_version__, 'Pillow': __import__('PIL').__version__}}
    X = {}
    for k, (name, t0) in CLIPS.items():
        b = load(d, name); info = sf.info(io.BytesIO(b)); x, sr = sf.read(io.BytesIO(b), dtype='float64'); X[k] = (x, sr)
        fw, P = signal.welch(x, sr, nperseg=min(len(x), int(sr)))
        tot = P.sum()
        R['clips'][k] = {
            'file': name, 'nominal_start_utc': t0.isoformat(), 'subtype': info.subtype, 'sample_rate': sr,
            'samples': len(x), 'seconds': round(len(x) / sr, 4),
            'peak_dbfs': round(float(20 * np.log10(np.max(np.abs(x)))), 2),
            'rms_dbfs': round(float(20 * np.log10(np.sqrt(np.mean(x ** 2)))), 2),
            'dc_offset': round(float(x.mean()), 5), 'clipped_samples': int(np.sum(np.abs(x) >= 0.999)),
            'welch_peak_hz': round(float(fw[np.argmax(P[1:]) + 1]), 1),
            'band_energy_percent': {f'{a}-{c}': round(float(100 * P[(fw >= a) & (fw < c)].sum() / tot), 2) for a, c in BANDS if a < sr / 2},
            'flac_bytes_native': flac_bytes(x, sr), 'grid_png_bytes_estimate': grid_png_bytes(x, sr)}

    # blue whale: envelope, detections around the clip, harmonic peaks, the 6x file
    x, sr = X['blue']; t0 = CLIPS['blue'][1]
    det = pd.read_csv(io.BytesIO(load(d, 'SanctSound_MB01_01_bluewhale.csv')), parse_dates=['ISOStartTime'])
    near = det[(det.ISOStartTime >= t0 - timedelta(seconds=20)) & (det.ISOStartTime <= t0 + timedelta(seconds=80))]
    fw, P = signal.welch(x, sr, nperseg=8192); pk = signal.find_peaks(10 * np.log10(P), prominence=6)[0]
    y, sr6 = sf.read(io.BytesIO(load(d, 'SanctSound_MB01_01_bluewhale_20181123T203257Z_6xSpeed.wav')), dtype='float64')
    rel = {}
    for name, v in {'every_6th_sample': x[::6], 'resample_poly_1_6': signal.resample_poly(x, 1, 6)}.items():
        n = min(len(v), len(y)); a = v[:n] - v[:n].mean(); b = y[:n] - y[:n].mean()
        rel[name] = {'r': round(float(np.dot(a, b) / np.sqrt(np.dot(a, a) * np.dot(b, b))), 4), 'gain_db': round(float(20 * np.log10(np.std(b) / np.std(a))), 2)}
    R['clips']['blue'].update({
        'per_second_max_db_12_60hz': per_second_max(x, sr, 12, 60, 1024),
        'noaa_detection_offsets_s': [round((v - t0).total_seconds(), 3) for v in near.ISOStartTime],
        'spectral_peaks_hz_below_120': [round(float(fw[i]), 1) for i in pk if fw[i] < 120],
        'noaa_6x_file': {'sample_rate': sr6, 'samples': len(y), 'seconds': round(len(y) / sr6, 4),
                         'peak_dbfs': round(float(20 * np.log10(np.max(np.abs(y)))), 2), 'relation_to_original': rel,
                         'flac_bytes': flac_bytes(y, sr6)}})

    # humpback: envelope, detection day, reduced-rate sizes
    x, sr = X['humpback']
    hd = pd.read_csv(io.BytesIO(load(d, 'SanctSound_CI02_04_humpbackwhale_1d.csv')))
    R['clips']['humpback'].update({
        'per_second_max_db_100_1000hz': per_second_max(x, sr, 100, 1000, 4800),
        'noaa_day_row': hd[hd.ISOStartTime.str.startswith('2020-02-25')].values.tolist(),
        'flac_bytes_8khz': flac_bytes(signal.resample_poly(x, 1, 6), 8000),
        'flac_bytes_16khz': flac_bytes(signal.resample_poly(x, 1, 3), 16000)})

    # midshipman: harmonics, detection interval containing the clip
    x, sr = X['midshipman']; t0 = CLIPS['midshipman'][1]
    fw, P = signal.welch(x, sr, nperseg=48000); pk = signal.find_peaks(10 * np.log10(P), prominence=10)[0]
    md = pd.read_csv(io.BytesIO(load(d, 'SanctSound_CI01_05_plainfinmidshipman.csv')), parse_dates=['ISOStartTime', 'ISOEndTime'])
    t1 = t0 + timedelta(seconds=len(x) / sr)
    inside = md[(md.ISOStartTime <= t0) & (md.ISOEndTime >= t1)]
    R['clips']['midshipman'].update({
        'spectral_peaks_hz_below_1200': [round(float(fw[i]), 1) for i in pk if fw[i] < 1200],
        'noaa_interval_containing_clip': [[str(a), str(b), int(c)] for a, b, c in inside.values]})

    # dolphins: peak-frequency track 3-24 kHz, persistent lines, detection hour
    x, sr = X['dolphins']; x = x - x.mean()
    f, t, S = signal.spectrogram(x, sr, nperseg=1024, noverlap=512); m = (f >= 3000) & (f < 24000); fm = f[m]; Sd = 10 * np.log10(S[m] + 1e-30)
    med = np.median(Sd, 1); lines = fm[(med - np.median(med)) > 12]
    pf = fm[Sd.argmax(0)]; ex = Sd.max(0) - np.median(Sd, 0); strong = ex > 15
    dh = pd.read_csv(io.BytesIO(load(d, 'SanctSound_CI01_03_dolphins_1h.csv')))
    R['clips']['dolphins'].update({
        'frames': int(len(t)), 'frames_peak_15db_above_frame_median': int(strong.sum()),
        'peak_freq_range_hz_strong_frames': [int(pf[strong].min()), int(pf[strong].max())] if strong.any() else None,
        'persistent_lines_hz': [round(float(v)) for v in lines],
        'median_abs_peak_step_hz_between_strong_frames': float(np.median(np.abs(np.diff(pf[strong])))) if strong.sum() > 1 else None,
        'noaa_hour_rows_2019_09_04': dh[dh.ISOStartTime.str.startswith('2019-09-04')].values.tolist()})
    json.dump(R, open(out, 'w'), indent=1)
    print('OK', out)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
