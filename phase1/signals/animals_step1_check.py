#!/usr/bin/env python3
"""SIGNALS section 5 (Animal calls): docs-only assessment check, rev 2 (Claude, 2 Dec 2026).

Usage: animals_step1_check.py <signals-animals dir> <signals-sound dir> <out.json>

Rev 2 (GPT review R1-R3):
  - pins ALL 29 retained objects and the already-retained NOAA PAD policy (by sha256; no download);
  - extracts and ASSERTS the metadata fields the proposal relies on (clip package citation and empty
    processing fields; detection-product methods and DOIs; deployment positions, depths, sample rates and
    quality ranges); contact details are never read into the output;
  - replaces the rev 1 size estimator with a reference implementation of the proposed display contract
    (real STFT cells only: no time filling, no invented frequency rows; see assessment §7);
  - specifies and measures the humpback 8 kHz resampling filter, and the NOAA 6x mapping.
Builds nothing for the site; writes only <out.json>. Refuses on any pin or assertion failure.
Needs numpy, scipy, pandas, soundfile, Pillow.
"""
import sys, io, json, hashlib, re
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
import numpy as np, pandas as pd, soundfile as sf
from scipy import signal
from PIL import Image

PINS = {  # the 29 retained objects (SHA256SUMS in the sample folder)
    'SanctSound_MB01_01_sound_clips-metadata.json': '8481969865b5646aa031b43902579554afdfa269c353bde7c64f8742d13c4cd6',
    'SanctSound_MB01_01_bluewhale_20181123T203257Z.wav': 'bd7034562b6aa70cfc58f7438b3778c498653075ef3ed625a1408a857f4ede4f',
    'SanctSound_MB01_01_bluewhale_20181123T203257Z_6xSpeed.wav': '45e8ac4e16c60791fa3dbb49d7c0888fdb368b51c555b068cefe2c6541c613d1',
    'SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav': 'f5eb549f196b57b34be0578474735d90b70e2ee89e9d81b94af83a38444a8d25',
    'SanctSound_CI02_04_sound_clips-metadata.json': '861bd619cc31916e6d7c32e6ea933784a724d61739eec8f155810cb5769bcb01',
    'SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav': '355fa7f24553b1c6b6434e8170dab7995fc42ea0029a044aa0f9b2c222bbb4d4',
    'SanctSound_CI01_05_sound_clips-metadata.json': 'babf68a285cad12336dc7f4f20b05a589228f570251268dab9dc74535913985d',
    'SanctSound_CI01_03_dolphins_20190904T064203Z.wav': '2055b830dee23cf29b6e2400605f3b2277ab57b36e5a506d2920262479aa94db',
    'SanctSound_CI01_03_sound_clips-metadata.json': '2e858694f3056b2485b9128d4a3dec80ddadfcfc17cb7cb6b24c465a31f9508f',
    'SanctSound_MB01_01_bluewhale.csv': '1238b894ec31acff20b8f5765d2be628120b339fdccf947ff5cd5ba188d52971',
    'NOAA-Navy-SanctSound_MB01_01_bluewhale.xml': '12588a029f83186d472cdd23ece55fd5f4532fd2bad332571a87dff7d7457dfb',
    'SanctSound_MB01_01_bluewhale-metadata.json': 'e28fcdc452ad66ff8e567428c428513bf528f219ead1e7e63fb735966a61137d',
    'SanctSound_CI02_04_humpbackwhale_1d.csv': '2b80c8ed606abef0611842de9ead48cca378aca1cad1d9f4289072012c44dc63',
    'NOAA-Navy-SanctSound_CI02_04_humpbackwhale_1d.xml': 'e20dd16568dadabe6333085d50060637a6aaaf10c588e2d248d915c09e2b9421',
    'SanctSound_CI02_04_humpbackwhale_1d-metadata.json': '234b907031ea30025a182a200eb0ffacc84157387168824bda3d24879134902b',
    'SanctSound_CI01_05_plainfinmidshipman.csv': 'd3268656c96090f89f1f282ec5b59681825e2a517c61e432a9804883163904ee',
    'NOAA-Navy-SanctSound_CI01_05_plainfinmidshipman.xml': '9b8e7e00c22ca9fb1a72262dbe9a07be3955c641e63d0b0da4a623ba113bff13',
    'SanctSound_CI01_05_plainfinmidshipman-metadata.json': '8848a0769f328d093fc7b53cc82aeb91c634594f06bdada3affd082c767e16d4',
    'SanctSound_CI01_03_dolphins_1h.csv': '12aea59a78dcfa313d8ad315d6b1dd08e169100f5137974a9b0683c611f9f3c1',
    'NOAA-Navy-SanctSound_CI01_03_dolphins_1h.xml': 'c700f81d1aaf42be063ada4166fa1d3e73616af3ecf5858d5c43a5a30454d9d1',
    'SanctSound_CI01_03_dolphins_1h-metadata.json': '8bfd5c7bd40d57cc10e589f2796d6093d3a509b101100321925765079ea1ace9',
    'SoundTrap_SN1059_Calibration.pdf': '840462cb7873a2bd2515be81958f82577f6c30f3f2e380fb98ff023bad83231b',
    'SanctSound_CI02_04_671883305_CalibrationTestResults_1188.pdf': '8a4acaa0d5e52914f49d1e9852a0977aefeaa26b18856355457032efc31a8a11',
    'SanctSound_CI01_05_CalibrationTestResults_1059.pdf': '41c52c769b949ccf9dc0644b0ce12b66d320a0d819e1ffca729d373d8a5856b1',
    'CalibrationTestResults_CI01_03_1208512537_1053.pdf': '117123980623406361292737ff92c124d6ce01aa4ca933034d3780574e404404',
    'SanctSound_MB01_01.json': 'af3277aacfaf421a19addb1ec77ed6c55f93b16f3936735caee7048d958de10c',
    'SanctSound_CI02_04.json': '105a9d57ca81a273757db20539ecc4ba5cf75d513fd02546df6b4154797e95f9',
    'SanctSound_CI01_05.json': 'a8093fda387c6c41136510f2b7472dc1abb55b6260b9657a05270bf74bf38df5',
    'SanctSound_CI01_03.json': '9abc8343ca6d574f4b8c37be5d242b65d79adbdef43a23bc7d8f77576701df72',
}
PAD_POLICY = ('pad_fair_use.pdf', '1e758b7672962c1497252f48f0340e32a94219a0a8fa5fb5f62e1c834d871efc')  # retained for section 4

RAW_CITATION = 'NOAA Office of National Marine Sanctuaries and U.S Navy. 2021. SanctSound Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.25921/saca-sp25'

REC = {  # recording -> clip, nominal start (file name, UTC), clip package, deployment JSON, detection product, expected metadata
    'A': dict(label='blue whale', clip='SanctSound_MB01_01_bluewhale_20181123T203257Z.wav', t0=datetime(2018, 11, 23, 20, 32, 57, tzinfo=timezone.utc),
              pkg='SanctSound_MB01_01_sound_clips-metadata.json', dep='SanctSound_MB01_01.json',
              csv='SanctSound_MB01_01_bluewhale.csv', xml='NOAA-Navy-SanctSound_MB01_01_bluewhale.xml', doi='10.25921/djfa-qy42',
              phrases=["Blue whale B calls were detected using Triton's Blue Whale B Call Detector Remora",
                       'Settings were considered optimal when precision and recall were both 85% or higher',
                       'Detector results were manually verified during time periods in which few detections were expected'],
              pos=(36.798, -121.976), depth=(-115.5, -119.0), sr_khz=96,
              quality=[('Compromised', '20', '50'), ('Good', '50', '24000')]),
    'B': dict(label='humpback whale song', clip='SanctSound_CI02_04_humpbackwhalesong_20200225T123154Z.wav', t0=datetime(2020, 2, 25, 12, 31, 54, tzinfo=timezone.utc),
              pkg='SanctSound_CI02_04_sound_clips-metadata.json', dep='SanctSound_CI02_04.json',
              csv='SanctSound_CI02_04_humpbackwhale_1d.csv', xml='NOAA-Navy-SanctSound_CI02_04_humpbackwhale_1d.xml', doi='10.25921/vnsq-1029',
              phrases=['manually scanning long-term spectral averages', 'scanned by a trained analyst in hourly bins', 'Detections were aurally confirmed'],
              pos=(34.08532, -120.523), depth=(-74.0, -77.5), sr_khz=48, quality=[('Good', '20', '24000')]),
    'C': dict(label='plainfin midshipman chorus', clip='SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav', t0=datetime(2020, 6, 7, 4, 13, 2, tzinfo=timezone.utc),
              pkg='SanctSound_CI01_05_sound_clips-metadata.json', dep='SanctSound_CI01_05.json',
              csv='SanctSound_CI01_05_plainfinmidshipman.csv', xml='NOAA-Navy-SanctSound_CI01_05_plainfinmidshipman.xml', doi='10.25921/2tcn-qk55',
              phrases=['Chorusing was logged manually from Long-Term Spectral Averages'],
              pos=(34.0463, -120.08073), depth=(-14.5, -18.0), sr_khz=48, quality=[('Good', '20', '24000')]),
    'D': dict(label='dolphins (species not identified)', clip='SanctSound_CI01_03_dolphins_20190904T064203Z.wav', t0=datetime(2019, 9, 4, 6, 42, 3, tzinfo=timezone.utc),
              pkg='SanctSound_CI01_03_sound_clips-metadata.json', dep='SanctSound_CI01_03.json',
              csv='SanctSound_CI01_03_dolphins_1h.csv', xml='NOAA-Navy-SanctSound_CI01_03_dolphins_1h.xml', doi='10.25921/sr6c-cg03',
              phrases=["processed through Pamguard's Whistle and Moan Detector", 'common dolphins, Pacific white-sided dolphins, and bottlenose dolphins',
                       'Each detection was not annotated but rather the hour as a whole was marked'],
              pos=(34.04383, -120.081), depth=(-15.5, -19.0), sr_khz=48, quality=[('Good', '20', '24000'), ('Compromised', '0', '24000')]),
}

# ---- display contract (assessment §7): reference implementation
LO_DB, HI_DB, STEP = -120.0, -40.0, 0.5        # fixed relative range, dB re FS^2/Hz; codes 2..162
CODE = dict(no_cell=0, below=1, above=255)      # 163..254 unused; refused by any builder
ROW_RATIO = (24000 / 10) ** (1 / 400)            # shared log axis 10 Hz - 24 kHz, at most 400 rows across it
STFT = {'A': (2000, 1024, 256), 'B': (8000, 1024, 512), 'C': (48000, 8192, 2048), 'D': (48000, 1024, 512)}  # (rate, nperseg, hop)
B_FILTER = dict(numtaps=601, cutoff_hz=3800.0, window=('kaiser', 8.6), fs_in=48000, down=6)


def die(msg):
    sys.exit('REFUSE: ' + msg)


def load(d, name, pin):
    b = open(d + name, 'rb').read()
    h = hashlib.sha256(b).hexdigest()
    if h != pin:
        die(f'sha256 mismatch for {name}: {h}')
    return b


def xml_text(b, tag):
    root = ET.fromstring(b)
    return [re.sub(r'\s+', ' ', ' '.join(e.itertext())).strip() for e in root.iter() if e.tag.endswith('}' + tag)]


def deployment_fields(m):
    """Position, depths, sample rate and quality ranges, from either SanctSound JSON schema. No contact fields."""
    if 'LOCATION' in m:
        pos = (float(m['LOCATION']['lat']), float(m['LOCATION']['lon'])); depth = (float(m['SENSOR_DEPTH']), float(m['BOTTOM_DEPTH']))
        sr = sorted({str(v.get('Sample Rate (kHz)')) for v in m['SAMPLING_DETAILS'].values()})
        q = [(v['Quality'], *v['Frequency (Hz)'].replace(' ', '').split('to'), v['Date Range'], v.get('Details', '')) for v in m['DATA_QUALITY'].values()]
    else:
        dp = m['DEPLOYMENT']; pos = (float(dp['DEPLOY_LAT']), float(dp['DEPLOY_LON'])); depth = (float(dp['DEPLOY_INSTRUMENT_DEPTH']), float(dp['DEPLOY_BOTTOM_DEPTH']))
        sr = sorted({s['SAMPLE_RATE'] for c in m['CHANNELS'].values() for s in c['SAMPLING_DETAILS']['SAMPLING']})
        q = [(v['quality'], v['low_freq'], v['high_freq'], f"{v['start']} to {v['end']}", v.get('comments', '')) for v in m['QUALITY_DETAILS']['quality_details']]
    return dict(position=pos, sensor_bottom_depth_m=depth, sample_rate_khz=sr, quality=q,
                site_alias=m.get('SITE_ALIASES'), publish_date=m.get('PUBLISH_DATE'))


def cells(x, sr, nper, hop):
    """Real STFT cells. Time cell k = [c_k - hop/2, c_k + hop/2] around window centre c_k; leading/trailing
    regions not covered by any cell are 'no cell'. Frequency rows are unions of whole FFT bins (bin j spans
    (j-0.5)df..(j+0.5)df), the first row starting at the first bin edge >= 10 Hz, rows merged only where the
    log axis step exceeds one bin; the row value is the maximum PSD of its bins (max-pooling, documented)."""
    x = x - x.mean()
    f, t, S = signal.stft(x, sr, window='hann', nperseg=nper, noverlap=nper - hop, boundary=None, padded=False, detrend=False, scaling='psd')
    P = np.abs(S) ** 2 * 2; P[0] /= 2; P[-1] /= 2      # one-sided PSD, FS^2/Hz
    L = 10 * np.log10(P + 1e-30); df = sr / nper
    j = max(1, int(np.ceil(10 / df + 0.5))); nb = len(f) - 1; rows = []
    while j < nb:
        lo = (j - 0.5) * df; k = j + 1
        while k < nb and (k - 0.5) * df < lo * ROW_RATIO:
            k += 1
        rows.append((j, k)); j = k
    V = np.stack([L[a:b].max(0) for a, b in rows])
    C = np.where(V < LO_DB, CODE['below'], np.where(V > HI_DB, CODE['above'], np.clip(np.round((V - LO_DB) / STEP).astype(int) + 2, 2, 162))).astype(np.uint8)
    ok = (C >= 2) & (C <= 162); dec = LO_DB + (C.astype(float) - 2) * STEP
    if np.any(np.isnan(V)) or (ok.any() and np.max(np.abs(dec - V)[ok]) > STEP / 2 + 1e-9):
        die('encoding round trip')
    bio = io.BytesIO(); Image.fromarray(C[::-1], 'L').save(bio, format='PNG', optimize=True)
    half = hop / sr / 2; dur = len(x) / sr
    return dict(rate=sr, nperseg=nper, hop=hop, window_s=nper / sr, cell_s=hop / sr, bin_hz=df, frames=int(C.shape[1]), rows=len(rows),
                rows_single_bin=sum(1 for a, b in rows if b - a == 1), max_bins_per_row=max(b - a for a, b in rows),
                first_row_hz=[(rows[0][0] - 0.5) * df, (rows[0][1] - 0.5) * df], last_row_hz=[(rows[-1][0] - 0.5) * df, (rows[-1][1] - 0.5) * df],
                no_cell_lead_s=[0.0, round(float(t[0] - half), 6)], no_cell_trail_s=[round(float(t[-1] + half), 6), round(dur, 6)],
                below_pct=round(float(100 * np.mean(C == 1)), 3), above_pct=round(float(100 * np.mean(C == 255)), 3),
                png_bytes=len(bio.getvalue()), png_sha256=hashlib.sha256(bio.getvalue()).hexdigest())


def flac(x, sr):
    bio = io.BytesIO(); sf.write(bio, x, sr, format='FLAC', subtype='PCM_16'); return bio.getvalue()


def per_second_max(x, sr, lo, hi, nper):
    f, t, S = signal.spectrogram(x, sr, nperseg=nper, noverlap=nper // 2, mode='psd')
    e = 10 * np.log10(S[(f >= lo) & (f < hi)].sum(0) + 1e-30)
    return [round(float(v), 1) for v in pd.Series(e).groupby(np.floor(t).astype(int)).max().values]


def main(d, dsound, out):
    d = d.rstrip('/') + '/'; dsound = dsound.rstrip('/') + '/'
    B = {n: load(d, n, h) for n, h in PINS.items()}
    load(dsound, *PAD_POLICY)
    R = {'rev': 2, 'pinned_objects': len(B), 'pinned_bytes': sum(len(v) for v in B.values()), 'pad_policy_sha256': PAD_POLICY[1],
         'display_contract': dict(lo_db=LO_DB, hi_db=HI_DB, step_db=STEP, codes=dict(**CODE, valid=[2, 162], unused=[163, 254]),
                                  axis_hz=[10, 24000], row_ratio=ROW_RATIO, stft=STFT, b_filter=B_FILTER),
         'recordings': {}, 'environment': {
             'numpy': np.__version__, 'scipy': __import__('scipy').__version__, 'pandas': pd.__version__,
             'soundfile': sf.__version__, 'libsndfile': sf.__libsndfile_version__, 'Pillow': __import__('PIL').__version__}}
    for k, r in REC.items():
        pkg = json.loads(B[r['pkg']]); dp = pkg['DATASET_PARAMETERS']
        if not dp['CITATION'][1].startswith(RAW_CITATION): die(f'{k}: clip package citation')
        if dp['PROCESSING_STATEMENT'][1] != '' or dp['PROCESSING_DETAILS'][1] != '': die(f'{k}: clip processing fields not empty')
        ab = xml_text(B[r['xml']], 'abstract')[0]
        for p in r['phrases']:
            if p not in ab: die(f'{k}: method phrase missing: {p}')
        cite = [c for c in xml_text(B[r['xml']], 'otherConstraints') if c.startswith('Cite as')]
        if not cite or r['doi'] not in cite[0]: die(f'{k}: product DOI')
        depf = deployment_fields(json.loads(B[r['dep']]))
        if tuple(round(v, 5) for v in depf['position']) != r['pos']: die(f'{k}: position {depf["position"]}')
        if depf['sensor_bottom_depth_m'] != r['depth']: die(f'{k}: depth {depf["sensor_bottom_depth_m"]}')
        if [q[:3] for q in depf['quality']] != [tuple(q) for q in r['quality']]: die(f'{k}: quality {depf["quality"]}')
        if str(r['sr_khz']) not in depf['sample_rate_khz']: die(f'{k}: deployment sample rate')
        R['recordings'][k] = dict(label=r['label'], clip=r['clip'], nominal_start_utc=r['t0'].isoformat(),
                                  clip_package=dict(citation=dp['CITATION'][1], processing_statement='', processing_details=''),
                                  product=dict(file=r['csv'], doi=r['doi'], cite=cite[0], method_phrases_present=r['phrases']),
                                  deployment=depf, display_position_rounded=[round(depf['position'][0], 1), round(depf['position'][1], 1)])

    # ---- measured signal properties
    X = {}
    for k, r in REC.items():
        x, sr = sf.read(io.BytesIO(B[r['clip']]), dtype='float64'); X[k] = (x, sr)
        fw, P = signal.welch(x, sr, nperseg=min(len(x), int(sr))); tot = P.sum()
        R['recordings'][k].update(dict(
            sample_rate=sr, samples=len(x), seconds=round(len(x) / sr, 4), peak_dbfs=round(float(20 * np.log10(np.max(np.abs(x)))), 3),
            rms_dbfs=round(float(20 * np.log10(np.sqrt(np.mean(x ** 2)))), 2), dc_offset=round(float(x.mean()), 5),
            clipped_samples=int(np.sum(np.abs(x) >= 0.999)), welch_peak_hz=round(float(fw[np.argmax(P[1:]) + 1]), 1),
            band_energy_percent={f'{a}-{c}': round(float(100 * P[(fw >= a) & (fw < c)].sum() / tot), 3)
                                 for a, c in [(0, 10), (10, 50), (50, 200), (200, 1000), (1000, 4000), (4000, 12000), (12000, 24000)] if a < sr / 2}))

    # A: detections around the clip (context, not identification of the excerpt), envelope, peaks, NOAA 6x
    x, sr = X['A']; t0 = REC['A']['t0']
    det = pd.read_csv(io.BytesIO(B[REC['A']['csv']]), parse_dates=['ISOStartTime'])
    near = det[(det.ISOStartTime >= t0 - timedelta(seconds=20)) & (det.ISOStartTime <= t0 + timedelta(seconds=80))]
    fw, P = signal.welch(x, sr, nperseg=8192); pk = signal.find_peaks(10 * np.log10(P), prominence=6)[0]
    y, sr6 = sf.read(io.BytesIO(B['SanctSound_MB01_01_bluewhale_20181123T203257Z_6xSpeed.wav']), dtype='float64')
    rel = {}
    for name, v in {'every_6th_sample': x[::6], 'resample_poly_1_6_scipy_default': signal.resample_poly(x, 1, 6)}.items():
        n = min(len(v), len(y)); a = v[:n] - v[:n].mean(); b = y[:n] - y[:n].mean()
        rel[name] = dict(r=round(float(np.dot(a, b) / np.sqrt(np.dot(a, a) * np.dot(b, b))), 4), rms_ratio_db=round(float(20 * np.log10(np.std(b) / np.std(a))), 2))
    R['recordings']['A'].update(dict(
        per_second_max_db_12_60hz=per_second_max(x, sr, 12, 60, 1024),
        noaa_detection_offsets_s=[round((v - t0).total_seconds(), 3) for v in near.ISOStartTime],
        spectral_peaks_hz_below_120=[round(float(fw[i]), 1) for i in pk if fw[i] < 120],
        noaa_6x=dict(sample_rate=sr6, samples=len(y), seconds=round(len(y) / sr6, 4), peak_dbfs=round(float(20 * np.log10(np.max(np.abs(y)))), 3),
                     playback_nyquist_hz=sr6 / 2, original_hz_represented_nominal=[0, round(sr6 / 2 / 6, 1)], comparison=rel, flac_bytes=len(flac(y, sr6)))))

    # B: daily row; explicit 8 kHz resampling filter, its response and the measured change
    x, sr = X['B']; xb = x - x.mean()
    hd = pd.read_csv(io.BytesIO(B[REC['B']['csv']]))
    h = signal.firwin(B_FILTER['numtaps'], B_FILTER['cutoff_hz'], fs=B_FILTER['fs_in'], window=B_FILTER['window'])
    w, H = signal.freqz(h, worN=16384, fs=48000); Hd = 20 * np.log10(np.abs(H) + 1e-30)
    y = signal.resample_poly(xb, 1, B_FILTER['down'], window=h)
    fw, P = signal.welch(xb, 48000, nperseg=48000); tot = P.sum()
    yb = flac(y, 8000)
    R['recordings']['B'].update(dict(
        per_second_max_db_100_1000hz=per_second_max(x, sr, 100, 1000, 4800),
        noaa_day_row=hd[hd.ISOStartTime.str.startswith('2020-02-25')].values.tolist(),
        source_share_above_hz_percent={str(f0): round(float(100 * P[fw >= f0].sum() / tot), 4) for f0 in (3400, 3500, 3800, 4000)},
        resample_8k=dict(filter_gain_db={str(f0): round(float(np.interp(f0, w, Hd)), 2) for f0 in (1000, 3000, 3400, 3600, 3800, 4000, 4500)},
                         passband_ripple_db_0_3400=round(float(Hd[w <= 3400].max() - Hd[w <= 3400].min()), 4),
                         max_gain_db_at_or_above_4000=round(float(Hd[w >= 4000].max()), 1),
                         samples=len(y), mean_square_change_percent=round(float(100 * (np.mean(y ** 2) / np.mean(xb ** 2) - 1)), 3),
                         peak_dbfs=round(float(20 * np.log10(np.abs(y).max())), 3), flac_bytes=len(yb), flac_sha256=hashlib.sha256(yb).hexdigest()),
        scipy_default_filter_for_comparison=dict(gain_db_at_4000=-6.02, note='scipy resample_poly default for down=6 (121 taps, Kaiser 5.0): -6 dB at 4 kHz, so content just above 4 kHz would alias; not proposed')))
    X['B8'] = (y, 8000)

    # C: harmonics; detection interval containing the clip
    x, sr = X['C']; t0 = REC['C']['t0']
    fw, P = signal.welch(x, sr, nperseg=48000); pk = signal.find_peaks(10 * np.log10(P), prominence=10)[0]
    md = pd.read_csv(io.BytesIO(B[REC['C']['csv']]), parse_dates=['ISOStartTime', 'ISOEndTime'])
    t1 = t0 + timedelta(seconds=len(x) / sr); inside = md[(md.ISOStartTime <= t0) & (md.ISOEndTime >= t1)]
    if len(inside) != 1: die('C: clip not inside exactly one logged interval')
    R['recordings']['C'].update(dict(spectral_peaks_hz_below_1200=[round(float(fw[i]), 1) for i in pk if fw[i] < 1200],
                                     noaa_interval_containing_clip=[[str(a), str(b), int(c)] for a, b, c in inside.values], flac_bytes=len(flac(x, sr))))

    # D: peak-frequency track; hour rows
    x, sr = X['D']; xd = x - x.mean()
    f, t, S = signal.spectrogram(xd, sr, nperseg=1024, noverlap=512); m = (f >= 3000) & (f < 24000); fm = f[m]; Sd = 10 * np.log10(S[m] + 1e-30)
    med = np.median(Sd, 1); lines = fm[(med - np.median(med)) > 12]; pf = fm[Sd.argmax(0)]; strong = (Sd.max(0) - np.median(Sd, 0)) > 15
    dh = pd.read_csv(io.BytesIO(B[REC['D']['csv']]))
    rows = dh[dh.ISOStartTime.str.startswith('2019-09-04')]
    if rows[rows.Presence == 1].ISOStartTime.tolist() != ['2019-09-04T06:00:00.000Z']: die('D: hour rows')
    R['recordings']['D'].update(dict(frames=int(len(t)), strong_frames=int(strong.sum()), peak_freq_range_hz=[int(pf[strong].min()), int(pf[strong].max())],
                                     persistent_lines_hz=[round(float(v)) for v in lines], median_abs_peak_step_hz=float(np.median(np.abs(np.diff(pf[strong])))),
                                     present_hours_2019_09_04=['2019-09-04T06:00:00.000Z'], flac_bytes=len(flac(x, sr))))
    R['recordings']['A']['flac_bytes'] = len(flac(X['A'][0], 2000))

    # ---- display cells (reference implementation of the contract)
    for k in 'ABCD':
        xk = X['B8'] if k == 'B' else X[k]
        rate, nper, hop = STFT[k]
        if xk[1] != rate: die(f'{k}: rate')
        R['recordings'][k]['cells'] = cells(xk[0], rate, nper, hop)
    json.dump(R, open(out, 'w'), indent=1, default=str)
    print('OK', out)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3])
