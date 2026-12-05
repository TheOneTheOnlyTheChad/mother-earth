#!/usr/bin/env python3
"""SIGNALS section 12B (gravitational waves) builder: the assets for signals-gw.js from the retained GWOSC files.

Usage:
  SIGNALS_GW_SRC=<retained _source-data/signals-gw/> python3 phase1/signals/build_gw.py assets/signals/gw [--stamp-module signals-gw.js]
  SIGNALS_GW_SRC=... python3 phase1/signals/build_gw.py assets/signals/gw --check [--module signals-gw.js]

Contract: docs/concepts/SIGNALS-SECTION12B-ASSESSMENT-AND-PROPOSAL.md rev 2 (GPT recheck PASS, `cda0acd`) and Chad's D1-D12 and preview
go (5 Dec 2026): D6 = all four clips (H1, L1 at original pitch; H1, L1 shifted +400 Hz), resampled to 8 kHz without changing duration or
pitch, each fetched on its first Play; D3 = noise estimate from the retained 4096 s files (never served); D10 = GWTC-2.1 values for
GW150914 with event version and check date.
- Inputs (pinned by size and sha256; nothing is requested): S1/S2 GWTC-1 v3 R1 32 s 4 kHz strain (H1, L1); N1/N2 the 4096 s files of
  the same release (1024 s Welch noise estimate only); F3/F4 LIGO's published Fig. 1 NR waveforms (model, file time axis kept).
- Checks on the sources: 131,072 samples at 4096 Hz from GPS 1126259447, 0 NaN, DQ 127 every second, injection masks H1 31 / L1 23
  (L1 CW hardware injections, disclosed); the 32 s strain equals the matching slice of the 4096 s file.
- Processing (assessment rev 2 §5, adapted from the currently linked guide; differences disclosed there): one reference T_EVENT =
  GPS 1126259462.4 for every window; Tukey 0.5 s roll-off; whitening by the 1024 s Welch PSD (4 s Tukey(0.25) chunks, 50% overlap);
  zero-phase 8th-order Butterworth 35-350 Hz; whitened series scaled by the std over T_EVENT -12..-4 s (quiet interval); filtered
  strain = mean removed, data-derived notches (iirnotch Q 30), then the band-pass; display series decimated x2 to 2048 Hz after the
  band-pass; spectrogram of the whitened series (Blackman 1/16 s, hop 1/256 s, 16-512 Hz, power / average noise, codes 0 below,
  1-254 linear 0-25, 255 above); audio T_EVENT -2..+2 s, whitened+band-passed, 0.1 s fades, optional single-sideband +400 Hz shift,
  resampled 4096 -> 8000 Hz (polyphase 125/64; duration and pitch unchanged), then peak-normalised to 0.9, 16-bit mono FLAC.
- Containment (asserted): T_EVENT, both envelope peaks and both models' support inside the encoded series; peaks inside the grid
  columns and the audio window; >= 2 s from either file edge. The rev 1 crop (T_REF-relative) must fail the same check.
- Fig. 1 agreement (asserted, not identity): filtered strain vs published "observed" correlation >= 0.9 per detector; H1/L1 best
  alignment 6.0-8.0 ms with inversion.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
SIGNALS_GW_FIXTURE=1 (tests only) skips the size/sha256 pins so modified copies can test the later rules; it refuses to write into
assets/. BREAK=<name> (tests only) changes one rule; the tests must then fail.
"""
import base64, hashlib, io, json, os, shutil, sys, tempfile
import numpy as np, h5py, soundfile as sf
from scipy import signal
from scipy.interpolate import interp1d
from PIL import Image

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_GW_SRC", "")
FIXTURE = os.environ.get("SIGNALS_GW_FIXTURE", "") == "1"
PINS = {
    "S1": ("H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5", 1040781, "c5ea87beced5094b56b4d694f3a36e6d59f74d3a46e546b980a6a199d1f252a9"),
    "S2": ("L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5", 1007262, "9d65bde82f7ec035bea4c02228bce4acb3dcaae774c047edce71ef2ad64f1cc4"),
    "N1": ("H-H1_GWOSC_4KHZ_R1-1126257415-4096.hdf5", 130158262, "8ef8b762cff53b422429c474b1e35a6d9bfa86f3ed0c0d3e855f599781390a27"),
    "N2": ("L-L1_GWOSC_4KHZ_R1-1126257415-4096.hdf5", 125865927, "bdd2dca270ad5205355b35d1a0da764c3927650917d971a10ecc6113efe4ebf4"),
    "F1": ("fig1-observed-H.txt", 173833, "3ce5475160fd6b39c41205c2055bfaf4e507981721a2eb4c5df0c99e2fa48d94"),
    "F2": ("fig1-observed-L.txt", 173974, "dc41302512f3e28336680030a255cc1f4fb3ec43ea5267cc044c9015051ecd85"),
    "F3": ("fig1-waveform-H.txt", 173827, "720a2ae7d4d0cfbe3af29ed42d1450ec8f312e4ec15e7fd1df80d5a3ca134c97"),
    "F4": ("fig1-waveform-L.txt", 173766, "35615f652c9dda90a947ccf2c6e97835dd784b563ded5ebe4d6810de09db6e0c"),
}
ACK = ("gwosc-acknowledgement-2026-12-05.html", 14246, "e4383282fc4a21c20ce51085f599ab4014ed4049bdf01a6c4dc9a4047b8b58e1",
       "https://gwosc.org/acknowledgement/", "2026-12-05T05:13:20.696Z")
FS, FS_OUT, DEC = 4096, 8000, 2
T0_FILE, NSAMP = 1126259447, 131072
T_EVENT, T_REF = 1126259462.4, 1126259462.0
BAND, ORDER, TAPER_S, QUIET = (35.0, 350.0), 8, 0.5, (-12.0, -4.0)
SERIES_REL, SPEC_REL, AUDIO_REL = (-0.6, 0.2), (-2.0, 0.4), (-2.0, 2.0)
SPEC = dict(nperseg=256, noverlap=240, fmin=16, fmax=512, lo=0.0, hi=25.0)
LINE = dict(search_hz=(30, 360), medfilt_bins=41, ratio=10.0, q=30.0)
SCHEMA = "me-signals-gw-data-1"
DET = {"H": "H1", "L": "L1"}
FILES = {"data": "gw150914-R1.json", "grid_H1": "gw150914-grid-H1.png", "grid_L1": "gw150914-grid-L1.png",
         "H1_orig": "gw150914-H1-orig-8k.flac", "L1_orig": "gw150914-L1-orig-8k.flac",
         "H1_ssb400": "gw150914-H1-ssb400-8k.flac", "L1_ssb400": "gw150914-L1-ssb400-8k.flac"}
CLIPS = ["H1_orig", "L1_orig", "H1_ssb400", "L1_ssb400"]


def die(msg):
    print("BUILD FAILED:", msg); sys.exit(1)


def sha(b):
    return hashlib.sha256(b).hexdigest()


def read_pinned(key):
    name, size, h = PINS[key]
    b = open(os.path.join(SRC, name), "rb").read()
    if not FIXTURE and (len(b) != size or sha(b) != h):
        die(f"{name} does not match its pin (size {len(b)}, sha {sha(b)[:12]})")
    return b


def load_h5(key):
    with h5py.File(io.BytesIO(read_pinned(key)), "r") as f:
        s = f["strain/Strain"][()]; a = f["strain/Strain"].attrs
        return dict(strain=s, t0=int(a["Xstart"]), dt=float(a["Xspacing"]), dq=f["quality/simple/DQmask"][()],
                    inj=f["quality/injections/Injmask"][()])


def welch(x):
    w = signal.windows.tukey(4 * FS, alpha=0.25)
    return signal.welch(x, fs=FS, window=w, nperseg=4 * FS, noverlap=2 * FS, detrend=False, scaling="density")


def whiten(x, f_psd, p_psd):
    n = x.size
    xf = np.fft.rfft(x * signal.windows.tukey(n, alpha=2 * TAPER_S * FS / n))
    pi = interp1d(f_psd, p_psd, bounds_error=False, fill_value=np.inf)(np.fft.rfftfreq(n, 1 / FS))
    return np.fft.irfft(xf / np.sqrt(pi * FS / 2), n=n)


def bandpass(x, order=ORDER):
    return signal.sosfiltfilt(signal.butter(order, BAND, btype="bandpass", fs=FS, output="sos"), x)


def find_lines(f, p):
    med = signal.medfilt(p, LINE["medfilt_bins"])
    b = (f >= LINE["search_hz"][0]) & (f <= LINE["search_hz"][1])
    pk, _ = signal.find_peaks(np.where(b, p / med, 0), height=LINE["ratio"])
    return [float(f[k]) for k in pk]


def notch(x, lines):
    for f0 in lines:
        bb, aa = signal.iirnotch(f0, LINE["q"], fs=FS); x = signal.filtfilt(bb, aa, x)
    return x


def int16(v):
    m = float(np.max(np.abs(v)))
    if not np.isfinite(m) or m <= 0: die("series has no finite non-zero values")
    scale = m / 32000; q = np.round(v / scale).astype("<i2")
    return scale, q


def b64(q):
    return base64.b64encode(q.tobytes()).decode("ascii")


def contain(lo, hi, peaks, models):
    return {"event_reference": bool(lo <= T_EVENT < hi), "envelope_peaks": all(lo <= p < hi for p in peaks),
            "model_support": all(lo <= a and b < hi for a, b in models)}


def build(out_dir):
    t = T0_FILE + np.arange(NSAMP) / FS
    D, NZ, out, lines, peaks, fig = {}, {}, {}, {}, {}, {}
    for d, s_key, n_key in (("H", "S1", "N1"), ("L", "S2", "N2")):
        x = load_h5(s_key)
        if x["t0"] != T0_FILE or x["strain"].size != NSAMP or abs(x["dt"] - 1 / FS) > 1e-15: die(f"{s_key}: start, length or rate")
        if np.isnan(x["strain"]).any(): die(f"{s_key}: NaN in strain")
        if set(np.unique(x["dq"]).tolist()) != {127}: die(f"{s_key}: data quality not 127 every second")
        want_inj = {"H": {31}, "L": {23}}[d]
        if BREAK != "inj-unchecked" and set(np.unique(x["inj"]).tolist()) != want_inj: die(f"{s_key}: injection mask {np.unique(x['inj'])}")
        nz = load_h5(n_key)
        o = int(round((x["t0"] - nz["t0"]) * FS))
        if not np.array_equal(nz["strain"][o:o + NSAMP], x["strain"]): die(f"{n_key}: 32 s strain is not the matching slice")
        if set(np.unique(nz["dq"]).tolist()) != {127} or np.isnan(nz["strain"]).any(): die(f"{n_key}: quality or NaN")
        tb = nz["t0"] + np.arange(nz["strain"].size) / FS
        sel = (tb >= T_REF - 512) & (tb < T_REF + 512)
        f_psd, p_psd = welch(nz["strain"][sel]) if BREAK != "psd-32s" else welch(x["strain"])
        D[d] = x; NZ[d] = (f_psd, p_psd)
        w = whiten(x["strain"], f_psd, p_psd)
        wb = bandpass(w)
        q = (t > T_EVENT + QUIET[0]) & (t < T_EVENT + QUIET[1])
        wb = wb / np.std(wb[q])
        lines[d] = find_lines(f_psd, p_psd)
        sb = bandpass(notch(x["strain"] - x["strain"].mean(), lines[d] if BREAK != "no-notch" else []))
        out[d] = dict(white=w, wbp=wb, sbp=sb)
        env = np.abs(signal.hilbert(wb)); s2 = (t > T_EVENT - 0.5) & (t < T_EVENT + 0.5)
        k = int(np.argmax(env[s2])); peaks[DET[d]] = dict(gps=float(t[s2][k]), sigma=round(float(env[s2][k]), 2))
        o_ = np.loadtxt(io.BytesIO(read_pinned("F1" if d == "H" else "F2")))
        fig[DET[d]] = float(np.corrcoef(np.interp(T_REF + o_[:, 0], t, sb) * 1e21, o_[:, 1])[0, 1])
    # H1/L1 alignment
    sel = (t > T_EVENT - 0.25) & (t < T_EVENT + 0.05)
    h, l = out["H"]["wbp"][sel], out["L"]["wbp"][sel]
    lags = np.arange(-int(0.012 * FS), int(0.012 * FS) + 1)
    cc = np.array([np.sum(h * np.roll(l, k)) for k in lags]) / (np.std(h) * np.std(l) * h.size)
    i = int(np.argmax(np.abs(cc))); lag_ms = float(lags[i] / FS * 1000)
    if not (6.0 <= lag_ms <= 8.0 and cc[i] < 0): die(f"H1/L1 alignment {lag_ms} ms, correlation {cc[i]}")
    if min(fig.values()) < 0.9: die(f"Fig. 1 agreement below 0.9: {fig}")

    # series and models
    lo, hi = T_EVENT + SERIES_REL[0], T_EVENT + SERIES_REL[1]
    if BREAK == "rev1-crop": lo, hi = T_REF + SERIES_REL[0], T_REF + SERIES_REL[1]
    idx = np.where((t >= lo) & (t < hi))[0][::DEC]
    series, models = {}, {}
    for d in "HL":
        series[DET[d]] = {}
        for view, key, units in (("strain_filtered", "sbp", "strain"), ("whitened", "wbp", "quiet-interval sigma")):
            sc, q = int16(out[d][key][idx])
            series[DET[d]][view] = {"t0_gps": round(float(t[idx[0]]), 7), "dt_s": DEC / FS, "n": int(q.size), "scale": sc, "units": units, "data": b64(q)}
        wv = np.loadtxt(io.BytesIO(read_pinned("F3" if d == "H" else "F4")))
        m = signal.resample_poly(wv[:, 1], 1, 8) * 1e-21
        t0m = T_REF + float(wv[0, 0]) if BREAK != "model-nominal" else T_REF + 0.25
        sc, q = int16(m)
        if abs(float(np.median(np.diff(wv[:, 0]))) - 1 / 16384) > 1e-9: die(f"F{3 if d == 'H' else 4}: not 16384 Hz")
        models[DET[d]] = {"t0_gps": round(t0m, 7), "dt_s": 8 / 16384, "n": int(q.size), "scale": sc,
                          "units": "strain", "data": b64(q)}
    pk = [peaks["H1"]["gps"], peaks["L1"]["gps"]]
    ms = [(models[k]["t0_gps"], models[k]["t0_gps"] + (models[k]["n"] - 1) * models[k]["dt_s"]) for k in ("H1", "L1")]
    enc_lo = float(t[idx[0]]); enc_hi = float(t[idx[-1]]) + DEC / FS
    c_enc = contain(enc_lo, enc_hi, pk, ms)
    if not all(c_enc.values()): die(f"containment failed: {c_enc}")
    c_rev1 = contain(T_REF + SERIES_REL[0], T_REF + SERIES_REL[1], pk, ms)
    if all(c_rev1.values()): die("negative control: the rev 1 crop passed containment")

    # grids
    os.makedirs(out_dir, exist_ok=True)
    blobs, grids = {}, {}
    slo, shi = T_EVENT + SPEC_REL[0], T_EVENT + SPEC_REL[1]
    for d in "HL":
        s3 = (t >= slo - 0.5) & (t < shi + 0.5)
        f, ts, S = signal.spectrogram(out[d]["white"][s3], fs=FS, window="blackman", nperseg=SPEC["nperseg"], noverlap=SPEC["noverlap"],
                                      detrend=False, scaling="density")
        ts = ts + t[s3][0]; S = S / (2 / FS)
        fb = (f >= SPEC["fmin"]) & (f <= SPEC["fmax"]); tb = (ts >= slo) & (ts < shi)
        Z = S[np.ix_(fb, tb)][::-1]
        hi_ = SPEC["hi"] if BREAK != "autoscale" else float(Z.max())
        c = np.clip(np.round(1 + (Z - SPEC["lo"]) / (hi_ - SPEC["lo"]) * 253), 1, 254).astype(np.uint8)
        c[Z < SPEC["lo"]] = 0; c[Z > hi_] = 255
        bio = io.BytesIO(); Image.fromarray(c, "L").save(bio, format="PNG", optimize=True); b = bio.getvalue()
        name = FILES["grid_" + DET[d]]; blobs[name] = b
        cols = ts[tb]
        if not (cols[0] <= min(pk) and max(pk) <= cols[-1]): die("peaks outside the grid columns")
        grids[DET[d]] = {"file": name, "bytes": len(b), "sha256": sha(b), "rows": int(c.shape[0]), "cols": int(c.shape[1]),
                         "f_first_hz": float(f[fb][0]), "f_last_hz": float(f[fb][-1]), "df_hz": float(f[1] - f[0]),
                         "c0_gps": round(float(cols[0]), 7), "hop_s": float(ts[1] - ts[0]), "window_s": SPEC["nperseg"] / FS,
                         "lo": SPEC["lo"], "hi": SPEC["hi"], "codes": {"0": "below", "1-254": "linear", "255": "above"},
                         "above": int((c == 255).sum()), "below": int((c == 0).sum())}

    # audio: 4096 Hz processing, then 4096 -> 8000 Hz (125/64), duration and pitch unchanged
    a0, a1 = T_EVENT + AUDIO_REL[0], T_EVENT + AUDIO_REL[1]
    if not all(a0 <= p < a1 for p in pk): die("peaks outside the audio window")
    sa = (t >= a0) & (t < a1); audio = {}
    def fade(x, n):
        r = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, n)); w = np.ones(x.size); w[:n] = r; w[-n:] = r[::-1]; return x * w
    for d in "HL":
        for kind in ("orig", "ssb400"):
            x = out[d]["wbp"]
            if kind == "ssb400":
                an = signal.hilbert(x); x = np.real(an * np.exp(2j * np.pi * 400.0 * np.arange(x.size) / FS))
            x = fade(x[sa], int(0.1 * FS))
            y = signal.resample_poly(x, 125, 64) if BREAK != "speed-change" else x
            rate = FS_OUT if BREAK != "speed-change" else FS_OUT
            y = 0.9 * y / np.max(np.abs(y))
            bio = io.BytesIO(); sf.write(bio, y.astype(np.float32), rate, subtype="PCM_16", format="FLAC"); b = bio.getvalue()
            key = f"{DET[d]}_{kind}"; name = FILES[key]; blobs[name] = b
            fr, pw = signal.welch(y, rate, nperseg=2048); cs = np.cumsum(pw) / pw.sum()
            audio[key] = {"file": name, "bytes": len(b), "sha256": sha(b), "rate_hz": rate, "samples": int(y.size), "seconds": y.size / rate,
                          "start_gps": round(a0, 7), "end_gps": round(a1, 7), "detector": DET[d],
                          "transform": "none" if kind == "orig" else "ssb+400Hz",
                          "band_hz": [35, 350], "playback_band_hz": [35, 350] if kind == "orig" else [435, 750],
                          "measured_band_1_99_hz": [float(fr[np.searchsorted(cs, 0.01)]), float(fr[np.searchsorted(cs, 0.99)])]}
    data = {
        "schema": SCHEMA, "event": "GW150914", "event_version": "GW150914-v3", "catalog": "GWTC-1-confident", "doi": "10.7935/82H3-HH23",
        "detectors": ["H1", "L1"], "t_event_gps": T_EVENT, "gps_minus_utc_s": 17,
        "sources": {k: {"file": v[0], "sha256": v[2]} for k, v in PINS.items() if k in ("S1", "S2", "N1", "N2", "F3", "F4")},
        "window_gps": [round(lo, 7), round(hi, 7)], "series": series, "model": models,
        "peaks": peaks, "quiet_interval_rel_s": list(QUIET), "align": {"ms": 6.9, "invert": True, "source": "Abbott et al. 2016, PRL 116, 061102, Fig. 1"},
        "grids": grids, "audio": {k: audio[k] for k in CLIPS},
    }
    if BREAK == "keys-extra": data["extra"] = 1
    jb = json.dumps(data, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    blobs[FILES["data"]] = jb
    selfcheck(data)
    source = {
        "section": "12B gravitational waves", "event": "GW150914", "observation": "LIGO Hanford (H1) and Livingston (L1) detector strain",
        "product": "GWOSC strain release for GWTC-1 (event version GW150914-v3, catalogue GWTC-1-confident), R1, 4096 Hz",
        "doi": "https://doi.org/10.7935/82H3-HH23", "provider": "Gravitational Wave Open Science Center (GWOSC)",
        "licence": "CC-BY-4.0", "licence_statement_source": {"url": ACK[3], "snapshot": ACK[0], "bytes": ACK[1], "sha256": ACK[2], "fetched_utc": ACK[4]},
        "acknowledgement": ("This research has made use of data or software obtained from the Gravitational Wave Open Science Center (gwosc.org), "
                            "a service of the LIGO Scientific Collaboration, the Virgo Collaboration, and KAGRA. This material is based upon work "
                            "supported by NSF's LIGO Laboratory which is a major facility fully funded by the National Science Foundation, as well as "
                            "the Science and Technology Facilities Council (STFC) of the United Kingdom, the Max-Planck-Society (MPS), and the State of "
                            "Niedersachsen/Germany for support of the construction of Advanced LIGO and construction and operation of the GEO600 "
                            "detector. Additional support for Advanced LIGO was provided by the Australian Research Council. Virgo is funded, through "
                            "the European Gravitational Observatory (EGO), by the French Centre National de Recherche Scientifique (CNRS), the Italian "
                            "Istituto Nazionale di Fisica Nucleare (INFN) and the Dutch Nikhef, with contributions by institutions from Belgium, "
                            "Germany, Greece, Hungary, Ireland, Japan, Monaco, Poland, Portugal, Spain. KAGRA is supported by Ministry of Education, "
                            "Culture, Sports, Science and Technology (MEXT), Japan Society for the Promotion of Science (JSPS) in Japan; National "
                            "Research Foundation (NRF) and Ministry of Science and ICT (MSIT) in Korea; Academia Sinica (AS) and National Science and "
                            "Technology Council (NSTC) in Taiwan."),
        "cite": ["R. Abbott et al. (LIGO Scientific Collaboration and Virgo Collaboration), Open data from the first and second observing runs of Advanced LIGO and Advanced Virgo, SoftwareX 13 (2021) 100658",
                 "B. P. Abbott et al., Observation of Gravitational Waves from a Binary Black Hole Merger, PRL 116, 061102 (2016) (Fig. 1 data)",
                 "B. P. Abbott et al., A guide to LIGO-Virgo detector noise and extraction of transient gravitational-wave signals, CQG 37, 055002 (2020)"],
        "inputs": {k: {"file": v[0], "bytes": v[1], "sha256": v[2]} for k, v in PINS.items()},
        "inputs_served": False,
        "data_quality": {"H1": {"dq": 127, "injmask": 31}, "L1": {"dq": 127, "injmask": 23, "note": "continuous-wave (pulsar) hardware injections active throughout; GWOSC: probably too weak to detect in 32-4096 s"}},
        "processing": {"reference": "T_EVENT = GPS 1126259462.4 (09:50:45.4 UTC); GPS - UTC = 17 s",
                       "psd": "Welch, 1024 s centred on GPS 1126259462 from the 4096 s files (includes the event), 4 s Tukey(0.25), 50% overlap",
                       "whitening": "Tukey 0.5 s roll-off; divide by sqrt(PSD*fs/2); band-pass; scale by std over T_EVENT -12..-4 s",
                       "bandpass": "Butterworth order 8, 35-350 Hz, zero-phase (sosfiltfilt)",
                       "notches_hz": {k: lines[d] for d, k in (("H", "H1"), ("L", "L1"))}, "notch_q": LINE["q"],
                       "display_series": "decimated x2 to 2048 Hz after the band-pass", "spectrogram": SPEC,
                       "audio": "T_EVENT -2..+2 s, 0.1 s fades, optional SSB +400 Hz, resampled 4096->8000 Hz (125/64), peak 0.9, 16-bit FLAC",
                       "fig1_correlation": {k: round(v, 3) for k, v in fig.items()}, "h1_l1_best_shift_ms": lag_ms,
                       "containment": {"encoded": c_enc, "rev1_crop_negative_control": c_rev1}},
        "parameters": {"version": "GW150914-v4 (GWTC-2.1-confident)", "doi": "https://doi.org/10.7935/qf3a-3z67", "checked": "2026-12-05"},
        "assets": {k: {"file": FILES[k], "bytes": len(blobs[FILES[k]]), "sha256": sha(blobs[FILES[k]])} for k in FILES},
        "builder": "phase1/signals/build_gw.py", "numpy": np.__version__,
    }
    blobs["SOURCE.json"] = (json.dumps(source, indent=1, ensure_ascii=False) + "\n").encode("utf-8")
    for name, b in blobs.items():
        open(os.path.join(out_dir, name), "wb").write(b)
    return source


def selfcheck(D):
    """The page's schema rules applied to the builder's own output."""
    W = D["window_gps"]
    for det in ("H1", "L1"):
        for view in ("strain_filtered", "whitened"):
            s = D["series"][det][view]; raw = base64.b64decode(s["data"])
            if s["n"] != 1639 or len(raw) != 2 * s["n"] or not (s["scale"] > 0): die(f"selfcheck series {det} {view}")
            if not (W[0] <= s["t0_gps"] < W[0] + s["dt_s"]): die("selfcheck series start")
        m = D["model"][det]
        if not (W[0] <= m["t0_gps"] and m["t0_gps"] + (m["n"] - 1) * m["dt_s"] < W[1]): die("selfcheck model support")
        p = D["peaks"][det]["gps"]
        if not (W[0] <= p < W[1]): die("selfcheck peak")
    for k in CLIPS:
        a = D["audio"][k]
        if a["rate_hz"] != 8000 or a["samples"] != 32000 or a["seconds"] != 4.0: die(f"selfcheck audio {k}")


def stamp_module(path, source):
    pins = {k: [source["assets"][k]["file"], source["assets"][k]["bytes"], source["assets"][k]["sha256"]] for k in FILES}
    s = open(path, encoding="utf-8").read()
    a, b = s.index("/* BEGIN BUILDER DATA */"), s.index("/* END BUILDER DATA */")
    block = "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(pins, separators=(",", ":")) + ";\n"
    return s[:a] + block + s[b:]


if __name__ == "__main__":
    if not SRC: die("set SIGNALS_GW_SRC")
    out_dir = sys.argv[1]; args = sys.argv[2:]
    if FIXTURE and os.path.abspath(out_dir).startswith(os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "assets"))):
        die("fixture builds may not write into assets/")
    if "--check" in args:
        tmp = tempfile.mkdtemp(); src = build(tmp); bad = []
        for n in sorted(os.listdir(tmp)):
            p = os.path.join(out_dir, n)
            if not os.path.exists(p) or open(p, "rb").read() != open(os.path.join(tmp, n), "rb").read(): bad.append(n)
        extra = sorted(set(os.listdir(out_dir)) - set(os.listdir(tmp)))
        if "--module" in args:
            mod = args[args.index("--module") + 1]
            if stamp_module(mod, src) != open(mod, encoding="utf-8").read(): bad.append(mod + " (builder block)")
        shutil.rmtree(tmp)
        print("CHECK", "OK" if not bad and not extra else f"DIFFERS {bad} extra {extra}"); sys.exit(1 if bad or extra else 0)
    src = build(out_dir)
    if "--stamp-module" in args:
        mod = args[args.index("--stamp-module") + 1]; new = stamp_module(mod, src)   # read before opening for writing
        open(mod, "w", encoding="utf-8").write(new)
    print("BUILT", {k: (v["bytes"], v["sha256"][:12]) for k, v in src["assets"].items()})
