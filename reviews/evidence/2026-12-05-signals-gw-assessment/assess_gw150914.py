#!/usr/bin/env python3
"""SIGNALS section 12B assessment: GW150914 detector strain (GWOSC, GWTC-1 v3 R1 files).

Assessment only (no feature build). Reads the retained source files, runs the
processing proposed in the assessment, cross-checks it against LIGO's published
Figure 1 data, and writes a results JSON plus candidate derivatives so their sizes
can be measured.

Usage: python3 assess_gw150914.py SRC_DIR OUT_DIR
  SRC_DIR holds the batch A files (and, if present, the two 4096 s files).
  GW_REV=1 reproduces the rev 1 output byte for byte (its package crop was relative to
  T_REF and excluded the event: GPT R1). The default (rev 2) writes
  gw-assessment-results-rev2.json with one reference (T_EVENT) for every package window,
  containment assertions, and a negative control that applies the rev 1 crop.
Deterministic: no randomness; numpy/scipy versions are recorded in the output.
"""
import hashlib, json, os, sys, time
import numpy as np, h5py, scipy
from scipy import signal
from scipy.interpolate import interp1d

SRC, OUT = sys.argv[1], sys.argv[2]
REV = int(os.environ.get('GW_REV', '2'))
os.makedirs(OUT, exist_ok=True)
FS = 4096
T_EVENT = 1126259462.4          # GWTC-1 v3 / GWTC-2.1 v4 GPS (API), 1 decimal
T_REF = 1126259462.0            # integer reference used by the guide (time_center) and Fig. 1 files
BAND = (35.0, 350.0)            # Fig. 1 and the maintained guide
SBP_ORDER = 8                   # strain-unit display: L1 low-frequency noise leaks through order 4 (measured vs Fig. 1)
R = {"script": "assess_gw150914.py", "numpy": np.__version__, "scipy": scipy.__version__, "h5py": h5py.__version__}

def sha(p):
    return hashlib.sha256(open(p, 'rb').read()).hexdigest()

def load(fn):
    with h5py.File(os.path.join(SRC, fn), 'r') as f:
        s = f['strain/Strain'][()]
        a = f['strain/Strain'].attrs
        return dict(strain=s, t0=int(a['Xstart']), dt=float(a['Xspacing']),
                    dq=f['quality/simple/DQmask'][()], inj=f['quality/injections/Injmask'][()],
                    utc=f['meta/UTCstart'][()].decode(),
                    dqnames=[x.decode() for x in f['quality/simple/DQShortnames'][()]],
                    injnames=[x.decode() for x in f['quality/injections/InjShortnames'][()]])

def bits(mask, names):
    vals = np.unique(mask)
    return {int(v): [n for i, n in enumerate(names) if (int(v) >> i) & 1 == 0] for v in vals}

# ---------------------------------------------------------------- source facts
src = {}
D = {}
for d in 'HL':
    fn = f'{d}-{d}1_GWOSC_4KHZ_R1-1126259447-32.hdf5'
    x = load(fn); D[d] = x
    s = x['strain']
    src[d + '1'] = dict(file=fn, bytes=os.path.getsize(os.path.join(SRC, fn)), sha256=sha(os.path.join(SRC, fn)),
                        gps_start=x['t0'], utc_start_in_file=x['utc'], samples=int(s.size), sample_rate_hz=1 / x['dt'],
                        duration_s=s.size * x['dt'], nan=int(np.isnan(s).sum()), finite=int(np.isfinite(s).sum()),
                        dq_values=sorted(int(v) for v in np.unique(x['dq'])),
                        dq_failing_bits=bits(x['dq'], x['dqnames']),
                        inj_values=sorted(int(v) for v in np.unique(x['inj'])),
                        inj_active_bits=bits(x['inj'], x['injnames']),
                        min=float(s.min()), max=float(s.max()), mean=float(s.mean()), std=float(s.std()))
R['source_32s'] = src

# V2 cross-check (2016 event-page release)
xc = {}
for d in 'HL':
    v = load(f'{d}-{d}1_LOSC_4_V2-1126259446-32.hdf5')
    r = D[d]
    off = int(round((r['t0'] - v['t0']) * FS))
    vv = v['strain'][off:]; rr = r['strain'][:vv.size]
    xc[d + '1'] = dict(v2_gps_start=v['t0'], overlap_samples=int(vv.size), max_abs_diff=float(np.max(np.abs(rr - vv))),
                       max_abs_diff_over_std=float(np.max(np.abs(rr - vv)) / np.std(vv)), bit_identical=bool(np.array_equal(rr, vv)),
                       v2_dq=sorted(int(q) for q in np.unique(v['dq'])), v2_inj=sorted(int(q) for q in np.unique(v['inj'])))
R['r1_vs_v2'] = xc

t = D['H']['t0'] + np.arange(D['H']['strain'].size) / FS   # same grid for L1 (checked below)
assert D['L']['t0'] == D['H']['t0']

# ---------------------------------------------------------------- PSDs
def welch(x, nseg=4 * FS):
    w = signal.windows.tukey(nseg, alpha=0.25)
    f, p = signal.welch(x, fs=FS, window=w, nperseg=nseg, noverlap=nseg // 2, detrend=False, return_onesided=True, scaling='density', average='mean')
    return f, p

psd = {}
for d in 'HL':
    psd[d + '_32'] = welch(D[d]['strain'])
    # 32 s with the 4 s segments that touch [event-2, event+2] excluded: median Welch on the off-source parts
    s = D[d]['strain']
    k0, k1 = int((T_EVENT - 2 - D[d]['t0']) * FS), int((T_EVENT + 2 - D[d]['t0']) * FS)
    pre, post = s[:k0], s[k1:]
    fp, pp = welch(pre); fq, pq = welch(post)
    npre = (pre.size - 4 * FS) // (2 * FS) + 1; npost = (post.size - 4 * FS) // (2 * FS) + 1
    psd[d + '_32off'] = (fp, (pp * npre + pq * npost) / (npre + npost))
    R.setdefault('psd_32s', {})[d + '1'] = dict(segments_all=int((s.size - 4 * FS) // (2 * FS) + 1), offsource_segments=int(npre + npost),
                                               offsource_excluded_gps=[T_EVENT - 2, T_EVENT + 2])

big = {}
for d in 'HL':
    fn = f'{d}-{d}1_GWOSC_4KHZ_R1-1126257415-4096.hdf5'
    p = os.path.join(SRC, fn)
    if os.path.exists(p):
        x = load(fn); s = x['strain']
        tb = x['t0'] + np.arange(s.size) / FS
        sel = (tb >= T_REF - 512) & (tb < T_REF + 512)
        big[d] = x
        psd[d + '_1024'] = welch(s[sel])
        # identity of the 32 s file inside the 4096 s file
        o = int((D[d]['t0'] - x['t0']) * FS)
        seg = s[o:o + D[d]['strain'].size]
        R.setdefault('source_4096s', {})[d + '1'] = dict(file=fn, bytes=os.path.getsize(p), sha256=sha(p), gps_start=x['t0'], utc_start_in_file=x['utc'],
            samples=int(s.size), nan=int(np.isnan(s).sum()), dq_values=sorted(int(v) for v in np.unique(x['dq'])),
            dq_failing_bits=bits(x['dq'], x['dqnames']), inj_values=sorted(int(v) for v in np.unique(x['inj'])),
            inj_active_bits=bits(x['inj'], x['injnames']),
            dq_seconds_not_127=[int(x['t0'] + i) for i in np.where(x['dq'] != 127)[0]][:50],
            welch_segments_1024=int((sel.sum() - 4 * FS) // (2 * FS) + 1),
            max_abs_diff_vs_32s=float(np.max(np.abs(seg - D[d]['strain']))), identical_to_32s=bool(np.array_equal(seg, D[d]['strain'])))

# PSD comparison in the band (ratio 32s-off-source / 1024 s)
cmp = {}
for d in 'HL':
    if d + '_1024' in psd:
        f, pb = psd[d + '_1024']; _, ps = psd[d + '_32off']; _, pa = psd[d + '_32']
        b = (f >= 20) & (f <= 500)
        rr = ps[b] / pb[b]; ra = pa[b] / pb[b]
        cmp[d + '1'] = dict(band_hz=[20, 500], offsource_ratio_median=float(np.median(rr)), offsource_ratio_p05=float(np.percentile(rr, 5)),
                            offsource_ratio_p95=float(np.percentile(rr, 95)), all32_ratio_median=float(np.median(ra)),
                            asd_1024_at_100hz=float(np.sqrt(np.interp(100, f, pb))), asd_1024_at_200hz=float(np.sqrt(np.interp(200, f, pb))))
R['psd_compare'] = cmp

# ---------------------------------------------------------------- processing
TAPER_S = 0.5                   # guide paper Fig. 3: Tukey window with 0.5 s roll-off
WBP_ORDER = 8                   # guide paper Fig. 3: zero-phase eighth-order Butterworth, [35, 350] Hz
NORM_QUIET = (-12.0, -4.0)      # seconds rel. T_EVENT: off-source stretch whose std defines 1 sigma for the whitened display

def whiten(x, f_psd, p_psd, taper=None):
    """Whitening on the full 32 s with a Tukey window of TAPER_S roll-off (guide paper Fig. 3).
    Output: whitened series in units of noise standard deviations per sample (after the normalisation below)."""
    n = x.size
    w = signal.windows.tukey(n, alpha=2 * TAPER_S * FS / n if taper is None else taper)
    xf = np.fft.rfft(x * w)
    ff = np.fft.rfftfreq(n, 1 / FS)
    pi = interp1d(f_psd, p_psd, bounds_error=False, fill_value=np.inf)(ff)
    white = xf / np.sqrt(pi * FS / 2)          # unit-variance white noise convention (one-sided PSD)
    return np.fft.irfft(white, n=n)

def bandpass(x, band=BAND, order=WBP_ORDER):
    # sosfiltfilt: zero-phase; 'order' is the Butterworth design order (the guide paper's 'eighth order')
    sos = signal.butter(order, [band[0], band[1]], btype='bandpass', fs=FS, output='sos')
    return signal.sosfiltfilt(sos, x)

LINE = dict(search_hz=[30, 360], medfilt_bins=41, ratio_threshold=10.0, notch_q=30.0)
def find_lines(f, p):
    med = signal.medfilt(p, LINE['medfilt_bins'])
    b = (f >= LINE['search_hz'][0]) & (f <= LINE['search_hz'][1])
    r = np.where(b, p / med, 0)
    pk, _ = signal.find_peaks(r, height=LINE['ratio_threshold'])
    return [(float(f[k]), float(r[k])) for k in pk]

def notch_lines(x, lines):
    """band-reject the instrumental lines found in the off-source PSD (zero-phase, iirnotch Q=30)"""
    y = x
    for f0, _ in lines:
        b, a = signal.iirnotch(f0, LINE['notch_q'], fs=FS)
        y = signal.filtfilt(b, a, y)
    return y

out = {}
psd_choice = '_1024' if 'H_1024' in psd else '_32off'
R['psd_used_for_whitening'] = psd_choice
R['lines'] = dict(settings=LINE)
for d in 'HL':
    f, p = psd[d + psd_choice]
    w = whiten(D[d]['strain'], f, p)
    wb0 = bandpass(w)
    q0 = (t > T_EVENT + NORM_QUIET[0]) & (t < T_EVENT + NORM_QUIET[1])
    wb = wb0 / np.std(wb0[q0])                                   # 1 = std of the same processing on off-source data
    lines = find_lines(*psd[d + psd_choice])
    R['lines'][d + '1'] = [[round(a, 2), round(b, 1)] for a, b in lines]
    sb = bandpass(notch_lines(D[d]['strain'] - D[d]['strain'].mean(), lines), order=SBP_ORDER)   # strain units, bandpassed + notched, not whitened
    out[d] = dict(white=w, wbp=wb, sbp=sb)

# edge exclusion: filtfilt + whitening ringing; measure how the whitened-bandpassed std settles from each edge
edge = {}
for d in 'HL':
    wb = out[d]['wbp']
    mid = np.std(wb[(t > T_EVENT - 12) & (t < T_EVENT - 4)])
    sec = [float(np.std(wb[i * FS:(i + 1) * FS]) / mid) for i in range(32)]
    edge[d + '1'] = dict(std_per_second_relative_to_quiet=sec)
R['edge_behaviour'] = edge

# H1/L1 lag: cross-correlate whitened-bandpassed data around the event (+-0.2 s), allowing sign inversion
sel = (t > T_EVENT - 0.25) & (t < T_EVENT + 0.05)
h = out['H']['wbp'][sel]; l = out['L']['wbp'][sel]
lags = np.arange(-int(0.012 * FS), int(0.012 * FS) + 1)
cc = np.array([np.sum(h * np.roll(l, k)) for k in lags]) / (np.std(h) * np.std(l) * h.size)
i = int(np.argmax(np.abs(cc)))
R['h1_l1_lag'] = dict(window_gps=[T_EVENT - 0.25, T_EVENT + 0.05], best_shift_samples=int(lags[i]), best_shift_ms=float(lags[i] / FS * 1000),
                      correlation=float(cc[i]), sign='inverted' if cc[i] < 0 else 'same',
                      meaning='L1 series shifted later by this amount (and sign) best matches H1; positive = L1 earlier')

# peak of whitened-bandpassed envelope
for d in 'HL':
    env = np.abs(signal.hilbert(out[d]['wbp']))
    s2 = (t > T_EVENT - 0.5) & (t < T_EVENT + 0.5)
    k = np.argmax(env[s2]); R.setdefault('envelope_peak', {})[d + '1'] = dict(gps=float(t[s2][k]), value_sigma=float(env[s2][k]))
    # quiet comparison: max envelope in [-12,-4] s
    q = (t > T_EVENT - 12) & (t < T_EVENT - 4)
    R['envelope_peak'][d + '1']['quiet_max_sigma'] = float(env[q].max())

# ---------------------------------------------------------------- Fig. 1 cross-check (LIGO published, 35-350 Hz + notches, strain x1e21)
fig = {}
for d in 'HL':
    o = np.loadtxt(os.path.join(SRC, f'fig1-observed-{d}.txt'))
    wv = np.loadtxt(os.path.join(SRC, f'fig1-waveform-{d}.txt'))
    rs = np.loadtxt(os.path.join(SRC, f'fig1-residual-{d}.txt'))
    tt = o[:, 0]; dtf = np.median(np.diff(tt))
    # our strain-unit bandpassed series on the same times (assume Fig.1 time axis = seconds after GPS 1126259462)
    ours = np.interp(T_REF + tt, t, out[d]['sbp']) * 1e21
    best = None
    for sh in np.arange(-0.004, 0.0041, 1 / FS / 4):
        ours_s = np.interp(T_REF + tt + sh, t, out[d]['sbp']) * 1e21
        c = np.corrcoef(ours_s, o[:, 1])[0, 1]
        if best is None or c > best[1]: best = (float(sh), float(c), float(np.std(ours_s) / np.std(o[:, 1])))
    fig[d + '1'] = dict(rows=int(o.shape[0]), time_first=float(tt[0]), time_last=float(tt[-1]), sample_spacing_s=float(dtf),
                        observed_max_abs_1e21=float(np.max(np.abs(o[:, 1]))), waveform_max_abs_1e21=float(np.max(np.abs(wv[:, 1]))),
                        residual_rms_1e21=float(np.std(rs[:, 1])), observed_minus_waveform_vs_residual_max=float(np.max(np.abs(o[:, 1] - np.interp(tt, wv[:, 0], wv[:, 1]) - rs[:, 1]))),
                        ours_vs_fig1_corr_noshift=float(np.corrcoef(ours, o[:, 1])[0, 1]), ours_vs_fig1_best_shift_s=best[0],
                        ours_vs_fig1_best_corr=best[1], ours_over_fig1_std=best[2])
R['fig1_crosscheck'] = fig

# ---------------------------------------------------------------- spectrogram (whitened, STFT)
SPEC = dict(nfft=FS // 16, noverlap=FS // 16 * 15 // 16, window='blackman', fmin=20, fmax=512, t_from=T_EVENT - 2, t_to=T_EVENT + 2)
spec = {}
for d in 'HL':
    s3 = (t >= SPEC['t_from'] - 0.5) & (t < SPEC['t_to'] + 0.5)
    f, tt, Sxx = signal.spectrogram(out[d]['white'][s3], fs=FS, window=SPEC['window'], nperseg=SPEC['nfft'], noverlap=SPEC['noverlap'],
                                    detrend=False, scaling='density', mode='psd')
    tt = tt + t[s3][0]
    fb = (f >= SPEC['fmin']) & (f <= SPEC['fmax']); tb = (tt >= SPEC['t_from']) & (tt <= SPEC['t_to'])
    Z = Sxx[np.ix_(fb, tb)]
    # whitened PSD of unit-variance white noise sampled at FS is 2/FS per Hz (one-sided); normalise so noise ~ 1
    Zn = Z / (2 / FS)
    spec[d + '1'] = dict(freq_bins=int(fb.sum()), time_bins=int(tb.sum()), df_hz=float(f[1] - f[0]), dt_s=float(tt[1] - tt[0]),
                         median_norm_power=float(np.median(Zn)), p99_norm_power=float(np.percentile(Zn, 99)), max_norm_power=float(Zn.max()),
                         max_at_gps=float(tt[tb][np.unravel_index(np.argmax(Z), Z.shape)[1]]), max_at_hz=float(f[fb][np.unravel_index(np.argmax(Z), Z.shape)[0]]))
    np.save(os.path.join(OUT, f'spec_{d}.npy'), Zn.astype(np.float32))
R['spectrogram'] = dict(settings=SPEC, result=spec)

# ---------------------------------------------------------------- candidate derivatives (to measure sizes only)
import soundfile as sf
AUD = dict(t_from=T_EVENT - 2.0, t_to=T_EVENT + 2.0, fade_s=0.1, peak_norm=0.9)
sa = (t >= AUD['t_from']) & (t < AUD['t_to'])
aud = {}
def fade(x, n):
    w = np.ones(x.size); r = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, n)); w[:n] = r; w[-n:] = r[::-1]; return x * w
def fshift(x, df):
    """single-sideband frequency shift by df Hz via the analytic signal (keeps spacing, raises every component by df)"""
    a = signal.hilbert(x); n = np.arange(x.size); return np.real(a * np.exp(2j * np.pi * df * n / FS))
for d in 'HL':
    x = fade(out[d]['wbp'][sa], int(AUD['fade_s'] * FS))
    g = AUD['peak_norm'] / np.max(np.abs(x))
    variants = {'orig': x * g, 'shift400': None}
    y = fade(fshift(out[d]['wbp'][sa], 400.0), int(AUD['fade_s'] * FS)); variants['shift400'] = y * (AUD['peak_norm'] / np.max(np.abs(y)))
    for k, v in variants.items():
        p = os.path.join(OUT, f'gw150914-{d}1-wbp-{k}.flac')
        sf.write(p, v.astype(np.float32), FS, subtype='PCM_16', format='FLAC')
        aud[f'{d}1_{k}'] = dict(file=os.path.basename(p), bytes=os.path.getsize(p), sha256=sha(p), seconds=float(v.size / FS), gain=float(g) if k == 'orig' else None)
R['audio_candidates'] = dict(settings=AUD, files=aud,
                             note='peak-normalised (relative level only); shift400 = single-sideband +400 Hz shift (GWOSC tutorial precedent)')

# compact display series (float32 -> int16 with stated scale), to measure size
disp = {}
W = dict(t_from=T_EVENT - 0.5, t_to=T_EVENT + 0.25)
sw = (t >= W['t_from']) & (t < W['t_to'])
for d in 'HL':
    for k in ['wbp', 'sbp']:
        v = out[d][k][sw]
        sc = float(np.max(np.abs(v)) / 32000)
        q = np.round(v / sc).astype('<i2')
        p = os.path.join(OUT, f'disp-{d}1-{k}.i16'); q.tofile(p)
        disp[f'{d}1_{k}'] = dict(samples=int(v.size), bytes=os.path.getsize(p), scale=sc, quant_err_rel=float(np.max(np.abs(q * sc - v)) / np.max(np.abs(v))))
R['display_series_candidates'] = dict(window_gps=[W['t_from'], W['t_to']], files=disp)

json.dump(R, open(os.path.join(OUT, 'gw-assessment-results.json'), 'w'), indent=1, default=float)
print(json.dumps({k: R[k] for k in ['r1_vs_v2', 'psd_used_for_whitening', 'psd_compare', 'h1_l1_lag', 'envelope_peak', 'fig1_crosscheck']}, indent=1, default=float))

# ---------------------------------------------------------------- whitening sensitivity: 32 s off-source PSD vs 1024 s PSD
if 'H_1024' in psd:
    sens = {}
    for d in 'HL':
        a = bandpass(whiten(D[d]['strain'], *psd[d + '_1024'])); a = a / np.std(a[(t > T_EVENT - 12) & (t < T_EVENT - 4)])
        b = bandpass(whiten(D[d]['strain'], *psd[d + '_32off'])); b = b / np.std(b[(t > T_EVENT - 12) & (t < T_EVENT - 4)])
        w_ = (t > T_EVENT - 0.5) & (t < T_EVENT + 0.25)
        q_ = (t > T_EVENT - 12) & (t < T_EVENT - 4)
        ea = np.abs(signal.hilbert(a)); eb = np.abs(signal.hilbert(b))
        sens[d + '1'] = dict(corr_display_window=float(np.corrcoef(a[w_], b[w_])[0, 1]),
                             std_ratio_display=float(np.std(b[w_]) / np.std(a[w_])),
                             quiet_std_1024=float(np.std(a[q_])), quiet_std_32off=float(np.std(b[q_])),
                             peak_env_1024=float(ea[w_].max()), peak_env_32off=float(eb[w_].max()))
    R['whitening_sensitivity'] = sens
    json.dump(R, open(os.path.join(OUT, 'gw-assessment-results.json'), 'w'), indent=1, default=float)
    print(json.dumps(sens, indent=1))

# ---------------------------------------------------------------- candidate derivative package (sizes only; not a build)
if REV == 1:
    from PIL import Image
    import base64, gzip
    PKG = dict(display_rate_hz=2048, window_rel_tref=[-0.6, 0.2], spec_rel_tref=[-1.6, 0.8], spec_lo=0.0, spec_hi=25.0,
               spec_fmin=16, spec_fmax=512, model_window_rel_tref=[0.25, 0.46])
    pkg = {}
    dec = 2
    for d in 'HL':
        # decimate by 2 after the 35-350 Hz bandpass already applied (order-8 zero-phase: >100 dB down at 1024 Hz) -> no aliasing of in-band content
        for k in ['wbp', 'sbp']:
            sw = (t >= T_REF + PKG['window_rel_tref'][0]) & (t < T_REF + PKG['window_rel_tref'][1])
            v = out[d][k][sw][::dec]
            sc = float(np.max(np.abs(v)) / 32000); q = np.round(v / sc).astype('<i2')
            pkg[f'{d}1_{k}'] = dict(samples=int(v.size), raw_bytes=int(q.nbytes), b64_bytes=len(base64.b64encode(q.tobytes())), scale=sc)
        # bandpass attenuation check at the new Nyquist
        sos = signal.butter(WBP_ORDER, BAND, btype='bandpass', fs=FS, output='sos'); w_, h_ = signal.sosfreqz(sos, worN=[1024.0], fs=FS)
        pkg['attenuation_db_at_1024hz_zero_phase'] = float(2 * 20 * np.log10(abs(h_[0])))
        # model: LIGO Fig.1 NR waveform, 16384 Hz -> 2048 Hz by averaging-free resample (scipy.signal.resample_poly with anti-alias)
        wv = np.loadtxt(os.path.join(SRC, f'fig1-waveform-{d}.txt'))
        m = signal.resample_poly(wv[:, 1], 1, 8)
        pkg[f'{d}1_model'] = dict(samples=int(m.size), raw_bytes=int(m.size * 2), source_rows=int(wv.shape[0]))
        # spectrogram grid PNG: rows = 16 Hz bins 16..512, cols = 1/256 s hops; 8-bit codes 0=below, 1..254 linear, 255=above
        s3 = (t >= T_REF + PKG['spec_rel_tref'][0] - 0.5) & (t < T_REF + PKG['spec_rel_tref'][1] + 0.5)
        f, ts, S = signal.spectrogram(out[d]['white'][s3], fs=FS, window='blackman', nperseg=FS // 16, noverlap=FS // 16 * 15 // 16, detrend=False, scaling='density')
        ts = ts + t[s3][0]; S = S / (2 / FS)
        fb = (f >= PKG['spec_fmin']) & (f <= PKG['spec_fmax']); tb = (ts >= T_REF + PKG['spec_rel_tref'][0]) & (ts < T_REF + PKG['spec_rel_tref'][1])
        Z = S[np.ix_(fb, tb)][::-1]
        c = np.clip(np.round(1 + (Z - PKG['spec_lo']) / (PKG['spec_hi'] - PKG['spec_lo']) * 253), 1, 254).astype(np.uint8)
        c[Z < PKG['spec_lo']] = 0; c[Z > PKG['spec_hi']] = 255
        p = os.path.join(OUT, f'grid-{d}1.png'); Image.fromarray(c, 'L').save(p, optimize=True)
        pkg[f'{d}1_grid'] = dict(rows=int(c.shape[0]), cols=int(c.shape[1]), bytes=os.path.getsize(p), above=int((c == 255).sum()),
                                 f_first=float(f[fb][0]), f_last=float(f[fb][-1]), df=float(f[1] - f[0]), hop_s=float(ts[1] - ts[0]))
    data_est = sum(pkg[f'{d}1_{k}']['b64_bytes'] for d in 'HL' for k in ['wbp', 'sbp']) + sum(int(pkg[f'{d}1_model']['raw_bytes'] * 4 / 3) for d in 'HL')
    pkg['data_json_estimate_bytes_series_only'] = int(data_est)
    pkg['audio_bytes'] = {k: v['bytes'] for k, v in R['audio_candidates']['files'].items()}
    R['package_candidates'] = dict(settings=PKG, result=pkg)
    json.dump(R, open(os.path.join(OUT, 'gw-assessment-results.json'), 'w'), indent=1, default=float)
    print(json.dumps(pkg, indent=1))

# ---------------------------------------------------------------- rev 2 package (GPT R1): one reference, T_EVENT, for every window
if REV >= 2:
    from PIL import Image
    import base64
    R['rev'] = 2
    REF = dict(name='T_EVENT', gps=T_EVENT, note='GWTC-1 v3 / GWTC-2.1 v4 event GPS (1 decimal); 09:50:45.4 UTC')
    PKG = dict(reference=REF, display_rate_hz=2048, series_rel=[-0.6, 0.2], spec_rel=[-2.0, 0.4], audio_rel=[-2.0, 2.0],
               spec_lo=0.0, spec_hi=25.0, spec_fmin=16, spec_fmax=512)
    def absw(rel): return [T_EVENT + rel[0], T_EVENT + rel[1]]
    pkg = {'series_window_gps': absw(PKG['series_rel']), 'spec_window_gps': absw(PKG['spec_rel']), 'audio_window_gps': absw(PKG['audio_rel'])}
    dec = 2
    arrays = {}
    for d in 'HL':
        lo, hi = pkg['series_window_gps']
        sw = (t >= lo) & (t < hi)
        idx = np.where(sw)[0][::dec]
        for k in ['wbp', 'sbp']:
            v = out[d][k][idx]
            sc = float(np.max(np.abs(v)) / 32000); q = np.round(v / sc).astype('<i2')
            arrays[f'{d}1_{k}'] = dict(t0=float(t[idx[0]]), dt=float(dec / FS), v=q * sc)
            pkg[f'{d}1_{k}'] = dict(first_sample_gps=float(t[idx[0]]), last_sample_gps=float(t[idx[-1]]), spacing_s=dec / FS,
                                    samples=int(q.size), raw_bytes=int(q.nbytes), b64_bytes=len(base64.b64encode(q.tobytes())), scale=sc,
                                    units='strain' if k == 'sbp' else 'off-source sigma (whitened, band-passed)')
        # model: keep the file's own time axis (seconds after T_REF); resample 16384 -> 2048 Hz, first output sample at the first input time
        wv = np.loadtxt(os.path.join(SRC, f'fig1-waveform-{d}.txt'))
        tin = T_REF + wv[:, 0]
        m = signal.resample_poly(wv[:, 1], 1, 8)
        mdt = float(np.median(np.diff(wv[:, 0]))) * 8
        pkg[f'{d}1_model'] = dict(source_rows=int(wv.shape[0]), source_first_gps=float(tin[0]), source_last_gps=float(tin[-1]),
                                  source_spacing_s=float(np.median(np.diff(wv[:, 0]))), first_sample_gps=float(tin[0]),
                                  last_sample_gps=float(tin[0] + (m.size - 1) * mdt), spacing_s=mdt, samples=int(m.size),
                                  raw_bytes=int(m.size * 2), units='strain x 1e21 as published (Fig. 1, filtered by LIGO)')
        arrays[f'{d}1_model'] = dict(t0=float(tin[0]), dt=mdt, v=m)
        # spectrogram grid PNG over the T_EVENT-relative window (0.5 s padding each side, from the same whitened series)
        slo, shi = pkg['spec_window_gps']
        s3 = (t >= slo - 0.5) & (t < shi + 0.5)
        f, ts, S = signal.spectrogram(out[d]['white'][s3], fs=FS, window='blackman', nperseg=FS // 16, noverlap=FS // 16 * 15 // 16, detrend=False, scaling='density')
        ts = ts + t[s3][0]; S = S / (2 / FS)
        fb = (f >= PKG['spec_fmin']) & (f <= PKG['spec_fmax']); tb = (ts >= slo) & (ts < shi)
        Z = S[np.ix_(fb, tb)][::-1]
        c = np.clip(np.round(1 + (Z - PKG['spec_lo']) / (PKG['spec_hi'] - PKG['spec_lo']) * 253), 1, 254).astype(np.uint8)
        c[Z < PKG['spec_lo']] = 0; c[Z > PKG['spec_hi']] = 255
        pth = os.path.join(OUT, f'grid-{d}1.png'); Image.fromarray(c, 'L').save(pth, optimize=True)
        pkg[f'{d}1_grid'] = dict(rows=int(c.shape[0]), cols=int(c.shape[1]), bytes=os.path.getsize(pth), sha256=sha(pth), above=int((c == 255).sum()), below=int((c == 0).sum()),
                                 f_first_centre_hz=float(f[fb][0]), f_last_centre_hz=float(f[fb][-1]), bin_spacing_hz=float(f[1] - f[0]),
                                 first_col_centre_gps=float(ts[tb][0]), last_col_centre_gps=float(ts[tb][-1]), hop_s=float(ts[1] - ts[0]),
                                 window_s=(FS // 16) / FS)
        arrays[f'{d}1_gridspan'] = (float(ts[tb][0]), float(ts[tb][-1]))
    w = signal.get_window('blackman', FS // 16)          # the window spectrogram() used (periodic)
    pkg['stft_blackman_enbw_hz'] = float(FS * np.sum(w ** 2) / np.sum(w) ** 2)
    pkg['bandpass_attenuation_db_at_1024hz_zero_phase'] = float(2 * 20 * np.log10(abs(signal.sosfreqz(signal.butter(WBP_ORDER, BAND, btype='bandpass', fs=FS, output='sos'), worN=[1024.0], fs=FS)[1][0])))

    # containment (R1): event reference, both envelope peaks and the full model support inside the encoded series window;
    # peaks inside the spectrogram columns and the audio window
    def contain(lo, hi):
        peaks = [R['envelope_peak'][x]['gps'] for x in ('H1', 'L1')]
        model = [(pkg[f'{x}_model']['first_sample_gps'], pkg[f'{x}_model']['last_sample_gps']) for x in ('H1', 'L1')]
        checks = {'event_reference': lo <= T_EVENT < hi, 'envelope_peaks': all(lo <= p < hi for p in peaks),
                  'model_support': all(lo <= a and b < hi for a, b in model)}
        return checks
    ser = pkg['series_window_gps']
    enc_lo = min(pkg[f'{d}1_{k}']['first_sample_gps'] for d in 'HL' for k in ['wbp', 'sbp'])
    enc_hi = max(pkg[f'{d}1_{k}']['last_sample_gps'] for d in 'HL' for k in ['wbp', 'sbp']) + dec / FS
    C = {'declared_series_window': contain(*ser), 'encoded_series_arrays': contain(enc_lo, enc_hi)}
    peaks = [R['envelope_peak'][x]['gps'] for x in ('H1', 'L1')]
    C['spectrogram_columns'] = {d + '1': all(arrays[f'{d}1_gridspan'][0] <= p <= arrays[f'{d}1_gridspan'][1] for p in peaks) for d in 'HL'}
    C['audio_window'] = all(pkg['audio_window_gps'][0] <= p < pkg['audio_window_gps'][1] for p in peaks)
    C['edge_safe'] = {'file_start': D['H']['t0'], 'file_end': D['H']['t0'] + 32,
                      'earliest_used': min(ser[0], pkg['spec_window_gps'][0] - 0.5, pkg['audio_window_gps'][0]),
                      'latest_used': max(ser[1], pkg['spec_window_gps'][1] + 0.5, pkg['audio_window_gps'][1])}
    C['edge_safe']['ok'] = C['edge_safe']['earliest_used'] - C['edge_safe']['file_start'] >= 2 and C['edge_safe']['file_end'] - C['edge_safe']['latest_used'] >= 2
    allok = all(all(v.values()) for v in [C['declared_series_window'], C['encoded_series_arrays'], C['spectrogram_columns']]) and C['audio_window'] and C['edge_safe']['ok']
    # negative control: the rev 1 crop (T_REF-relative [-0.6, +0.2]) must fail
    rev1 = [T_REF - 0.6, T_REF + 0.2]
    nc = contain(*rev1)
    C['negative_control_rev1_crop'] = dict(window_gps=rev1, checks=nc, failed_as_required=not all(nc.values()))
    assert allok, C
    assert C['negative_control_rev1_crop']['failed_as_required'], 'negative control did not fail'
    C['all_pass'] = bool(allok)
    R['containment'] = C
    data_est = sum(pkg[f'{d}1_{k}']['b64_bytes'] for d in 'HL' for k in ['wbp', 'sbp']) + sum(int(pkg[f'{d}1_model']['raw_bytes'] * 4 / 3) for d in 'HL')
    pkg['data_json_estimate_bytes_series_only'] = int(data_est)
    pkg['audio_bytes'] = {k: v['bytes'] for k, v in R['audio_candidates']['files'].items()}
    R['package_candidates'] = dict(settings=PKG, result=pkg)
    json.dump(R, open(os.path.join(OUT, 'gw-assessment-results-rev2.json'), 'w'), indent=1, default=float)
    np.savez(os.path.join(OUT, 'package-arrays-rev2.npz'), **{k + '_t0': np.array(v['t0']) for k, v in arrays.items() if isinstance(v, dict)},
             **{k + '_dt': np.array(v['dt']) for k, v in arrays.items() if isinstance(v, dict)}, **{k + '_v': v['v'] for k, v in arrays.items() if isinstance(v, dict)})
    print(json.dumps({'series_window_gps': ser, 'containment': C}, indent=1, default=float))
