#!/usr/bin/env python3
"""SIGNALS section 5 (Animal calls): offline builder (Claude, 2 Dec 2026; assessment rev 2, GPT recheck PASS + build notes).

Usage:
  build_animals.py <signals-animals dir> <signals-sound dir>            write the assets and the module's data block
  build_animals.py <signals-animals dir> <signals-sound dir> --check    rebuild in memory; exit 1 unless every asset and
                                                                        the module's data block are byte-identical
Inputs: the 29 retained NOAA objects and the retained PAD policy, pinned by sha256 (shared with
phase1/signals/animals_step1_check.py). Refuses on any pin, metadata assertion, corroboration window, filter gate,
code, finiteness or budget failure. Outputs (assets/signals/animals/): five lossless FLAC files, four grid PNGs, and
SOURCE.json (a record; never fetched by the page). The module signals-animals.js gets its data block between the
BUILDER DATA markers. No contact field is read into any output.
"""
import sys, os, io, json, hashlib
from datetime import timedelta
import numpy as np, pandas as pd, soundfile as sf
from scipy import signal
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import animals_step1_check as CK  # noqa: E402  (pins, metadata assertions and the display-contract constants)

OUT = os.path.join(ROOT, 'assets', 'signals', 'animals')
MODULE = os.path.join(ROOT, 'signals-animals.js')
BEGIN, END = '/* BEGIN BUILDER DATA (build_animals.py; do not edit by hand) */', '/* END BUILDER DATA */'
NAMES = {
    'A': ('sa-a-bluewhale-mb01-20181123T203257Z-60s-play4k-R1.flac', 'sa-a-bluewhale-mb01-20181123T203257Z-grid-R1.png'),
    'B': ('sa-b-humpback-ci02-20200225T123154Z-35s-8k-R1.flac', 'sa-b-humpback-ci02-20200225T123154Z-grid-R1.png'),
    'C': ('sa-c-midshipman-ci01-20200607T041302Z-5s-R1.flac', 'sa-c-midshipman-ci01-20200607T041302Z-grid-R1.png'),
    'D': ('sa-d-dolphins-ci01-20190904T064203Z-5s-R1.flac', 'sa-d-dolphins-ci01-20190904T064203Z-grid-R1.png'),
}
A6_NAME = 'sa-a6-bluewhale-mb01-20181123T203257Z-noaa6x-play4k-R1.flac'
A6_SRC = 'SanctSound_MB01_01_bluewhale_20181123T203257Z_6xSpeed.wav'
BUDGET = {'A': (150000, 45000), 'A6': 45000, 'B': (390000, 57000), 'C': (125000, 14000), 'D': (335000, 52000)}  # FLAC, PNG gates (bytes)
FILTER_GATES = dict(passband_hz=3400.0, ripple_db_max=0.001, stop_hz=4000.0, stop_db_max=-60.0)
# Playback-only upsampling of NOAA's 2,000 samples/s blue-whale files: Chromium refuses audio below 3,000 samples/s
# (measured in the preview, 2 Dec 2026: FLAC, WAV and Web Audio all fail at 2,000; 3,000, 4,000 and 8,000 play).
UP = dict(numtaps=601, cutoff_hz=975.0, window=('kaiser', 8.6), fs_out=4000, up=2)
UP_GATES = dict(passband_hz=900.0, ripple_db_max=0.001, stop_hz=1000.0, stop_db_max=-60.0)


def die(msg):
    sys.exit('REFUSE: ' + msg)


def flac_bytes(pcm16, sr):
    bio = io.BytesIO(); sf.write(bio, pcm16, sr, format='FLAC', subtype='PCM_16'); b = bio.getvalue()
    back, sr2 = sf.read(io.BytesIO(b), dtype='int16')
    if sr2 != sr or not np.array_equal(back, pcm16): die('FLAC round trip is not lossless')
    return b


def filter_and_gates():
    F = CK.B_FILTER
    h = signal.firwin(F['numtaps'], F['cutoff_hz'], fs=F['fs_in'], window=F['window'])
    # dense sweep that includes the exact boundaries (GPT build note 1)
    fp = np.unique(np.concatenate([np.linspace(0, FILTER_GATES['passband_hz'], 20001), [FILTER_GATES['passband_hz']]]))
    fs_ = np.unique(np.concatenate([np.linspace(FILTER_GATES['stop_hz'], 24000, 200001), [FILTER_GATES['stop_hz']]]))
    _, Hp = signal.freqz(h, worN=fp, fs=48000); _, Hs = signal.freqz(h, worN=fs_, fs=48000)
    Gp = 20 * np.log10(np.abs(Hp)); Gs = 20 * np.log10(np.abs(Hs) + 1e-300)
    ripple = float(Gp.max() - Gp.min()); stop = float(Gs.max()); at4000 = float(20 * np.log10(abs(signal.freqz(h, worN=[4000.0], fs=48000)[1][0])))
    if ripple > FILTER_GATES['ripple_db_max']: die(f'filter ripple {ripple}')
    if stop > FILTER_GATES['stop_db_max']: die(f'filter stopband {stop}')
    return h, dict(ripple_db_0_3400=round(ripple, 5), max_gain_db_4000_24000_dense=round(stop, 3), gain_db_at_4000=round(at4000, 3),
                   sweep_points_passband=int(len(fp)), sweep_points_stopband=int(len(fs_)),
                   gain_db={str(f): round(float(20 * np.log10(abs(signal.freqz(h, worN=[float(f)], fs=48000)[1][0]))), 3) for f in (1000, 3000, 3400, 3600, 3800, 4000, 4500)})


def up_filter_and_gates():
    h = signal.firwin(UP['numtaps'], UP['cutoff_hz'], fs=UP['fs_out'], window=UP['window'])
    fp = np.unique(np.concatenate([np.linspace(0, UP_GATES['passband_hz'], 20001), [UP_GATES['passband_hz']]]))
    fs_ = np.unique(np.concatenate([np.linspace(UP_GATES['stop_hz'], UP['fs_out'] / 2, 100001), [UP_GATES['stop_hz']]]))
    _, Hp = signal.freqz(h, worN=fp, fs=UP['fs_out']); _, Hs = signal.freqz(h, worN=fs_, fs=UP['fs_out'])
    Gp = 20 * np.log10(np.abs(Hp)); Gs = 20 * np.log10(np.abs(Hs) + 1e-300)
    ripple = float(Gp.max() - Gp.min()); stop = float(Gs.max())
    if ripple > UP_GATES['ripple_db_max']: die(f'upsampling ripple {ripple}')
    if stop > UP_GATES['stop_db_max']: die(f'upsampling stopband {stop}')
    g = lambda f: round(float(20 * np.log10(abs(signal.freqz(h, worN=[float(f)], fs=UP['fs_out'])[1][0]) + 1e-300)), 3)
    return h, dict(ripple_db_0_900=round(ripple, 5), max_gain_db_1000_2000_dense=round(stop, 3), gain_db={str(f): g(f) for f in (100, 500, 900, 950, 975, 1000, 1100)})


def up2(pcm16, h):
    """Playback-only: NOAA's 2 kHz PCM to 4 kHz, polyphase x2 with the gated anti-imaging filter.
    resample_poly applies the interpolation gain (x up) to the supplied coefficients itself; h is passed unscaled
    (GPT preview review R1: the preview passed h * up and so doubled the amplitude, +6.02 dB)."""
    y = signal.resample_poly(pcm16.astype(np.float64) / 32768.0, UP['up'], 1, window=h)
    if np.max(np.abs(y)) >= 1.0: die('upsampled audio clips')
    return np.clip(np.round(y * 32768.0), -32768, 32767).astype(np.int16)


UP_E2E = dict(tone_hz=(20, 50, 100, 300, 600, 900), tone_gain_db_max=0.01, real_gain_db_max=0.05, image_db_max=-80.0, edge_s=0.5)


def _rms(v): return float(np.sqrt(np.mean(np.square(v.astype(np.float64)))))


def up_e2e_gates(h, src, fn=None):
    """End-to-end gates on the playback conversion itself (R1): synthetic tones through the real PCM path, the real NOAA
    material, image suppression, length and clipping. Edges (edge_s each end) are excluded from the tone checks.
    fn defaults to up2; the builder test passes a deliberately broken conversion to prove this refuses it."""
    fn = fn or up2; fs = 2000; n = 20000; e = int(UP_E2E['edge_s'] * UP['fs_out']); tg = {}; img = {}
    for f in UP_E2E['tone_hz']:
        x = np.round(0.25 * 32767 * np.sin(2 * np.pi * f * np.arange(n) / fs)).astype(np.int16)
        y = fn(x, h)
        if len(y) != 2 * len(x): die(f'up2 length {len(y)} for {len(x)}')
        g = 20 * np.log10(_rms(y[e:-e]) / _rms(x[e // 2:-e // 2])); tg[str(f)] = round(g, 5)
        if abs(g) > UP_E2E['tone_gain_db_max']: die(f'up2 end-to-end tone gain {g:.4f} dB at {f} Hz')
        Y = np.abs(np.fft.rfft(y[e:-e].astype(np.float64) * np.hanning(len(y) - 2 * e))) ** 2; fr = np.fft.rfftfreq(len(y) - 2 * e, 1 / UP['fs_out'])
        im = 10 * np.log10(Y[fr >= 1000].max() / Y.max()); img[str(f)] = round(float(im), 2)
        if im > UP_E2E['image_db_max']: die(f'up2 image {im:.1f} dB above 1 kHz for a {f} Hz tone')
    real = {}
    for name, x in src.items():
        y = fn(x, h)
        if len(y) != 2 * len(x): die(f'up2 length on {name}')
        if np.max(np.abs(y.astype(np.int32))) >= 32767: die(f'up2 clips on {name}')
        g = 20 * np.log10(_rms(y) / _rms(x)); real[name] = round(g, 5)
        if abs(g) > UP_E2E['real_gain_db_max']: die(f'up2 end-to-end gain {g:.4f} dB on {name}')
    return dict(gates=UP_E2E, tone_gain_db=tg, tone_image_peak_db_above_1000=img, real_rms_gain_db=real)


def cell_grid(pcm16, sr, nper, hop):
    """The display contract of assessment rev 2 §7.2 (same as CK.cells), returning the codes and the row table."""
    x = pcm16.astype(np.float64) / 32768.0; x = x - x.mean()
    f, t, S = signal.stft(x, sr, window='hann', nperseg=nper, noverlap=nper - hop, boundary=None, padded=False, detrend=False, scaling='psd')
    P = np.abs(S) ** 2 * 2; P[0] /= 2; P[-1] /= 2
    L = 10 * np.log10(P + 1e-30); df = sr / nper
    j = max(1, int(np.ceil(10 / df + 0.5))); nb = len(f) - 1; rows = []
    while j < nb:
        lo = (j - 0.5) * df; k = j + 1
        while k < nb and (k - 0.5) * df < lo * CK.ROW_RATIO:
            k += 1
        rows.append((j, k)); j = k
    V = np.stack([L[a:b].max(0) for a, b in rows])        # row 0 = lowest frequency
    if not np.all(np.isfinite(V)): die('non-finite level')
    C = np.where(V < CK.LO_DB, 1, np.where(V > CK.HI_DB, 255, np.clip(np.round((V - CK.LO_DB) / CK.STEP).astype(int) + 2, 2, 162))).astype(np.uint8)
    ok = (C >= 2) & (C <= 162)
    if ok.any() and np.max(np.abs(CK.LO_DB + (C.astype(float) - 2) * CK.STEP - V)[ok]) > CK.STEP / 2 + 1e-9: die('round trip')
    if np.any((C >= 163) & (C <= 254)) or np.any(C == 0): die('unused or no-cell code inside the grid')
    top = C[::-1].copy()                                    # image row 0 = highest frequency
    bio = io.BytesIO(); Image.fromarray(top, 'L').save(bio, format='PNG', optimize=True)
    return dict(codes_top=top, V=V, rows=rows, df=df, t=t, png=bio.getvalue(), dur=len(x) / sr)


def summary(G, hop=None, sr=None):
    """Per whole second, the cell with the highest UNQUANTIZED level (before the 0.5 dB steps and the -40 dB cap) among
    cells whose centre lies in [s, s+1); exact ties go to the first in row-major order of the picture (top row first).
    Entry: [row (0 = top), its display code, column, level dB rounded to 0.01 (record only)]; [-1, 0, -1, null] if no cell.
    GPT preview review R4: the preview chose by display code, so cells above -40 dB (code 255) or tied after rounding
    could be called the loudest when they were not."""
    top = G['codes_top']; V = G['V'][::-1]; R_, Ncol = top.shape; out = []
    for s in range(int(np.ceil(G['dur']))):
        cols = [c for c in range(Ncol) if s <= G['t'][c] < s + 1]
        if not cols: out.append([-1, 0, -1, None]); continue
        sub = V[:, cols]; r, c = np.unravel_index(np.argmax(sub), sub.shape)
        if top[r, cols[c]] != top[:, cols].max(): die('summary: unquantized winner is not at the highest display code')
        out.append([int(r), int(top[r, cols[c]]), int(cols[c]), round(float(sub[r, c]), 2)])
    return out


def build(dA, dS):
    dA = dA.rstrip('/') + '/'; dS = dS.rstrip('/') + '/'
    B = {n: CK.load(dA, n, h) for n, h in CK.PINS.items()}; CK.load(dS, *CK.PAD_POLICY)
    meta = {}
    for k, r in CK.REC.items():                                  # the rev 2 assertions, verbatim
        pkg = json.loads(B[r['pkg']]); dp = pkg['DATASET_PARAMETERS']
        if not dp['CITATION'][1].startswith(CK.RAW_CITATION): die(f'{k}: citation')
        if dp['PROCESSING_STATEMENT'][1] != '' or dp['PROCESSING_DETAILS'][1] != '': die(f'{k}: processing fields')
        ab = CK.xml_text(B[r['xml']], 'abstract')[0]
        if any(p not in ab for p in r['phrases']): die(f'{k}: method phrase')
        cite = [c for c in CK.xml_text(B[r['xml']], 'otherConstraints') if c.startswith('Cite as')]
        if not cite or r['doi'] not in cite[0]: die(f'{k}: DOI')
        dep = CK.deployment_fields(json.loads(B[r['dep']]))
        if tuple(round(v, 5) for v in dep['position']) != r['pos'] or dep['sensor_bottom_depth_m'] != r['depth']: die(f'{k}: position/depth')
        if [q[:3] for q in dep['quality']] != [tuple(q) for q in r['quality']]: die(f'{k}: quality')
        meta[k] = dict(cite=cite[0].replace('Cite as: ', '').replace(' [access date].', ''), dep=dep)
    # corroboration windows (context, asserted; never drawn)
    t0 = CK.REC['A']['t0']; det = pd.read_csv(io.BytesIO(B[CK.REC['A']['csv']]), parse_dates=['ISOStartTime'])
    near = det[(det.ISOStartTime >= t0 - timedelta(seconds=20)) & (det.ISOStartTime <= t0 + timedelta(seconds=80))]
    offs = [round((v - t0).total_seconds(), 3) for v in near.ISOStartTime]
    if offs != [-0.864, 51.36]: die(f'A detections {offs}')
    hd = pd.read_csv(io.BytesIO(B[CK.REC['B']['csv']]))
    if hd[hd.ISOStartTime.str.startswith('2020-02-25')].Presence.tolist() != [1]: die('B day row')
    md = pd.read_csv(io.BytesIO(B[CK.REC['C']['csv']]), parse_dates=['ISOStartTime', 'ISOEndTime'])
    tc0 = CK.REC['C']['t0']; tc1 = tc0 + timedelta(seconds=248276 / 48000)
    if len(md[(md.ISOStartTime <= tc0) & (md.ISOEndTime >= tc1)]) != 1: die('C interval')
    dh = pd.read_csv(io.BytesIO(B[CK.REC['D']['csv']]))
    if dh[(dh.ISOStartTime.str.startswith('2019-09-04')) & (dh.Presence == 1)].ISOStartTime.tolist() != ['2019-09-04T06:00:00.000Z']: die('D hour')

    h, fgates = filter_and_gates()
    hu, ugates = up_filter_and_gates()
    files, recs, sums = {}, {}, {}
    pcm = {k: sf.read(io.BytesIO(B[CK.REC[k]['clip']]), dtype='int16') for k in 'ABCD'}
    for k in 'ABCD':
        x, sr = pcm[k]
        if x.ndim != 1: die(f'{k}: channels')
        if k == 'B':
            y = signal.resample_poly(x.astype(np.float64) / 32768.0 - (x.astype(np.float64) / 32768.0).mean(), 1, CK.B_FILTER['down'], window=h)
            if np.max(np.abs(y)) >= 1.0: die('B clips after resampling')
            x, sr = np.clip(np.round(y * 32768.0), -32768, 32767).astype(np.int16), 8000
        rate, nper, hop = CK.STFT[k]
        if sr != rate: die(f'{k}: rate {sr}')
        G = cell_grid(x, sr, nper, hop)                     # the picture: from NOAA's PCM (A, C, D) or the 8 kHz derivative (B)
        xp, srp = (up2(x, hu), UP['fs_out']) if k == 'A' else (x, sr)   # what plays
        fb = flac_bytes(xp, srp)
        fn, gn = NAMES[k]
        lim_f, lim_g = BUDGET[k]
        if len(fb) > lim_f or len(G['png']) > lim_g: die(f'{k}: over budget {len(fb)} {len(G["png"])}')
        files[fn] = fb; files[gn] = G['png']
        rows = G['rows']; df = G['df']; t = G['t']
        recs[k] = dict(audio=dict(file=fn, sha256=hashlib.sha256(fb).hexdigest(), bytes=len(fb), rate=srp, samples=int(len(xp)), seconds=round(len(xp) / srp, 6), source_rate=sr),
                       grid=dict(file=gn, sha256=hashlib.sha256(G['png']).hexdigest(), bytes=len(G['png']), codes_sha256=hashlib.sha256(G['codes_top'].tobytes()).hexdigest(),
                                 cols=int(G['codes_top'].shape[1]), rows=int(G['codes_top'].shape[0])),
                       stft=dict(rate=rate, nperseg=nper, hop=hop, df=df, c0=float(t[0]), cell=hop / rate),
                       rowbins=[[int(a), int(b)] for a, b in rows], summary=[e[:3] for e in summary(G)])
        sums[k] = summary(G)
    # NOAA's 6x version: NOAA's PCM, losslessly
    y6, sr6 = sf.read(io.BytesIO(B[A6_SRC]), dtype='int16')
    if sr6 != 2000 or len(y6) != 20000: die('A6 format')
    y6p = up2(y6, hu); f6 = flac_bytes(y6p, UP['fs_out'])
    e2e = up_e2e_gates(hu, {'A_original': pcm['A'][0], 'A_noaa6x': y6})
    served = {'A_original': (pcm['A'][0], sf.read(io.BytesIO(files[NAMES['A'][0]]), dtype='int16')[0]), 'A_noaa6x': (y6, sf.read(io.BytesIO(f6), dtype='int16')[0])}
    e2e['served_flac_vs_noaa_rms_db'] = {n: round(20 * np.log10(_rms(b) / _rms(a)), 5) for n, (a, b) in served.items()}
    if any(abs(v) > UP_E2E['real_gain_db_max'] for v in e2e['served_flac_vs_noaa_rms_db'].values()): die('served FLAC level differs from NOAA')
    # assessment rev 2 definition: RMS (mean removed) of NOAA's 6x file against the original resampled by 1/6 (scipy default); an estimate, not a NOAA setting
    xa6 = signal.resample_poly(pcm['A'][0].astype(np.float64) / 32768.0, 1, 6); y6f = y6.astype(np.float64) / 32768.0; n6 = min(len(xa6), len(y6f))
    rms6 = round(float(20 * np.log10(np.std(y6f[:n6]) / np.std(xa6[:n6]))), 2)   # as animals_step1_check.py: mean-removed (std) ratio
    if rms6 != 21.45: die(f'6x RMS estimate {rms6} differs from the assessed 21.45 dB')
    if len(f6) > BUDGET['A6']: die('A6 over budget')
    files[A6_NAME] = f6
    recs['A']['x6'] = dict(file=A6_NAME, sha256=hashlib.sha256(f6).hexdigest(), bytes=len(f6), rate=UP['fs_out'], samples=int(len(y6p)), seconds=10.0, source_rate=sr6,
                           factor=6, represented_hz=round(sr6 / 2 / 6, 1), rms_ratio_db_estimate=rms6)
    # band states (assessment rev 2 §7.1) on the shared 10 Hz - 24 kHz axis
    def lo_hi(k):
        rb = recs[k]['rowbins']; df = recs[k]['stft']['df']; return (rb[0][0] - 0.5) * df, (rb[-1][1] - 0.5) * df
    bands = {}
    for k in 'ABCD':
        lo, hi = lo_hi(k); ny = recs[k]['stft']['rate'] / 2; b = []
        if lo > 10: b.append([10, lo, 'nocell'])
        if hi < ny: b.append([hi, ny, 'nocell'])
        if ny < 24000: b.append([ny, 24000, 'removed' if k == 'B' else 'notinclip'])
        bands[k] = b
    recs['B']['attenuated'] = [3600, 4000]
    quality = {'A': [[10, 20, 'unstated'], [20, 50, 'compromised']], 'B': [[10, 20, 'unstated']], 'C': [[10, 20, 'unstated']], 'D': [[10, 20, 'unstated']]}
    for k in 'ABCD':
        recs[k]['bands'] = bands[k]; recs[k]['quality'] = quality[k]
        recs[k]['utc0'] = int(CK.REC[k]['t0'].timestamp() * 1000)
        recs[k]['position'] = [round(v, 1) for v in meta[k]['dep']['position']]
        recs[k]['depth'] = [abs(v) for v in meta[k]['dep']['sensor_bottom_depth_m']]
        recs[k]['cite'] = meta[k]['cite']
    data = dict(lo_db=CK.LO_DB, hi_db=CK.HI_DB, step=CK.STEP, raw_cite=CK.RAW_CITATION, recs=recs)
    block = BEGIN + '\nconst DATA = ' + json.dumps(data, separators=(',', ':'), ensure_ascii=False) + ';\n' + END
    source = dict(record='SIGNALS section 5 (Animal calls) build record; never fetched by the page.', builder='phase1/signals/build_animals.py',
                  inputs=dict(objects=CK.PINS, pad_policy=dict(file=CK.PAD_POLICY[0], sha256=CK.PAD_POLICY[1])),
                  route='https://storage.googleapis.com/storage/v1/b/noaa-passive-bioacoustic/o/<path>?alt=media&generation=<generation> (anonymous)',
                  policy='NOAA PAD Open Data Policy: "the PAD are nonproprietary, publicly available, and with no restrictions placed upon their use." Not a Creative Commons licence; NCEI liability disclaimers apply.',
                  filter=dict(spec=CK.B_FILTER, gates=FILTER_GATES, measured=fgates),
                  playback_upsampling_A=dict(spec=UP, gates=UP_GATES, measured=ugates, end_to_end=e2e, why='The tested Chromium (Playwright Chromium, 2 Dec 2026) refused NOAA\'s 2,000 samples/s audio as FLAC, WAV and Web Audio, and played 3,000 and above; other engines not verified. The spectrogram uses NOAA\'s 2,000 samples/s PCM. The playback PCM is a filtered, requantized derivative, not NOAA\'s PCM.'),
                  summary_rule='per whole second, the highest unquantized level among cells centred in [s, s+1); entries [row, code, column, level dB]',
                  summaries=sums,
                  contract=dict(lo_db=CK.LO_DB, hi_db=CK.HI_DB, step_db=CK.STEP, codes={'1': 'below', '2-162': 'valid', '255': 'above', '0,163-254': 'refused'},
                                axis_hz=[10, 24000], row_ratio=CK.ROW_RATIO, pixel_rule='each screen pixel shows the highest code among the cells it intersects'),
                  corroboration=dict(A_detection_offsets_s=offs, B_day='2020-02-25 present', C_interval='inside one logged interval', D_hour='06:00 only'),
                  recordings={k: dict(label=CK.REC[k]['label'], clip=CK.REC[k]['clip'], nominal_start_utc=CK.REC[k]['t0'].isoformat(), doi=CK.REC[k]['doi'], cite=meta[k]['cite'],
                                      position_rounded=recs[k]['position'], depth_m=recs[k]['depth'],
                                      quality=[list(q[:4]) for q in meta[k]['dep']['quality']],
                                      audio=recs[k]['audio'], grid=recs[k]['grid'], stft=recs[k]['stft'], bands=recs[k]['bands'],
                                      **({'x6': recs['A']['x6']} if k == 'A' else {})) for k in 'ABCD'},
                  environment={'numpy': np.__version__, 'scipy': __import__('scipy').__version__, 'pandas': pd.__version__, 'soundfile': sf.__version__,
                               'libsndfile': sf.__libsndfile_version__, 'Pillow': __import__('PIL').__version__})
    files['SOURCE.json'] = (json.dumps(source, indent=1, ensure_ascii=False) + '\n').encode()
    return files, block


def main():
    dA, dS = sys.argv[1], sys.argv[2]; check = '--check' in sys.argv
    files, block = build(dA, dS)
    mod = open(MODULE, encoding='utf-8').read() if os.path.exists(MODULE) else None
    if mod is None or BEGIN not in mod or END not in mod: die('module or markers missing')
    a, rest = mod.split(BEGIN, 1); _, b = rest.split(END, 1); new_mod = a + block + b
    if check:
        bad = [n for n, v in files.items() if not os.path.exists(os.path.join(OUT, n)) or open(os.path.join(OUT, n), 'rb').read() != v]
        if new_mod != mod: bad.append('signals-animals.js data block')
        print('CHECK', 'OK' if not bad else 'DIFFERS: ' + ', '.join(bad)); sys.exit(1 if bad else 0)
    os.makedirs(OUT, exist_ok=True)
    for n, v in files.items(): open(os.path.join(OUT, n), 'wb').write(v)
    open(MODULE, 'w', encoding='utf-8').write(new_mod)
    for n, v in sorted(files.items()): print(f'{len(v):>9} {hashlib.sha256(v).hexdigest()} {n}')
    print('module data block', len(block.encode()), 'B')


if __name__ == '__main__':
    main()
