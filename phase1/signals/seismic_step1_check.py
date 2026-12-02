#!/usr/bin/env python3
"""SIGNALS section 6 (Seismic frequencies) step-1 check, rev 2 (answers GPT's review R1-R4, 2 Dec 2026). Docs-only assessment.

Usage: SIGNALS_SEISMIC_SRC=<dir with the retained _source-data/signals-seismic files> python seismic_step1_check.py <out.json> [<trial dir>]

Reads only the four pinned files (sha256 asserted first) and refuses any input that does not match the expected channel, rate,
epoch, orientation, units, sample count and continuity. Writes one JSON evidence file and, if a directory is given, trial display
and audio derivatives whose sizes are measured (trials, not assets). No network access.
Environment used for the recorded evidence: Python 3, obspy 1.5.2, numpy 2.5.3, scipy 1.18.1, soundfile 0.14.0 (libsndfile), Pillow 13.0.0.
Set BREAK=missing-psd-factor to drop the one-sided doubling and watch the normalisation checks fail (deliberate break).
"""
import hashlib, json, os, sys
import numpy as np
import obspy, scipy
from obspy import read, read_inventory, UTCDateTime
from obspy.io.mseed.util import get_record_information
from obspy.geodetics import gps2dist_azimuth, kilometers2degrees
from obspy.taup import TauPyModel
from obspy.signal.trigger import recursive_sta_lta, trigger_onset
from scipy import signal

BREAK = os.environ.get("BREAK", "")
SRC = os.environ["SIGNALS_SEISMIC_SRC"]
PIN = {
    "II.SUR.00.BHZ.2023-02-06T011500-021500.mseed": (155648, "07935432701eef7db110e112cc560a1262fab3c84508c07ccf71fe28143cae4b"),
    "II.SUR.00.BHZ.2023-02-06.response.xml": (12238, "9133d27edd058a091245c6e6543b562ca946ac847dc527033e3631701373127a"),
    "usgs-us6000jllz.geojson": (90716, "13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa"),
    "usgs-sequence-M5-20230206T0100-0330.geojson": (6366, "9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d"),
}
out = {"script": "phase1/signals/seismic_step1_check.py rev 2", "break": BREAK or None,
       "environment": {"python": sys.version.split()[0], "obspy": obspy.__version__, "numpy": np.__version__, "scipy": scipy.__version__},
       "inputs": {}}
for name, (n, sha) in PIN.items():
    b = open(os.path.join(SRC, name), "rb").read()
    assert len(b) == n and hashlib.sha256(b).hexdigest() == sha, name
    out["inputs"][name] = {"bytes": n, "sha256": sha}
MS = os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06T011500-021500.mseed")
SEED_ID, FS, NPTS = "II.SUR.00.BHZ", 20.0, 72000
REQ_START, REQ_END = UTCDateTime("2023-02-06T01:15:00"), UTCDateTime("2023-02-06T02:15:00")
PRE = [0.004, 0.008, 8.0, 9.5]

# ---- 1. miniSEED records (strict) --------------------------------------------------------------------------------
recs, off, size = [], 0, os.path.getsize(MS)
while off < size:
    ri = get_record_information(MS, off); recs.append(ri); off += ri["record_length"]
assert off == size
def uniq(k): return sorted({str(r.get(k)) for r in recs})
out["miniseed_records"] = {
    "count": len(recs), "record_length": uniq("record_length"), "encoding": uniq("encoding"), "byteorder": uniq("byteorder"),
    "reported_timing_quality": uniq("timing_quality"), "activity_flags": uniq("activity_flags"),
    "io_and_clock_flags": uniq("io_and_clock_flags"), "data_quality_flags": uniq("data_quality_flags"),
    "samples_total": int(sum(r["npts"] for r in recs)), "sample_rate": uniq("samp_rate"),
    "first_record_start": str(recs[0]["starttime"]), "last_record_end": str(max(r["endtime"] for r in recs)),
}
starts = [r["starttime"] for r in recs]; ns = [r["npts"] for r in recs]
cont = [round(float(starts[i + 1] - (starts[i] + ns[i] / FS)), 6) for i in range(len(recs) - 1)]
out["miniseed_records"]["max_abs_record_boundary_misfit_s"] = max(abs(c) for c in cont)
assert out["miniseed_records"]["sample_rate"] == ["20.0"] and out["miniseed_records"]["samples_total"] == NPTS
assert max(abs(c) for c in cont) < 0.5 / FS

# ---- 2. Trace (strict: no reliance on st[0]) ----------------------------------------------------------------------
raw = read(MS)
ids = sorted({t.id for t in raw})
assert ids == [SEED_ID], ids
assert raw.get_gaps() == [], "gap or overlap"
st = raw.select(id=SEED_ID).merge(method=0)
assert len(st) == 1
tr = st[0]
assert not np.ma.isMaskedArray(tr.data) and np.all(np.isfinite(tr.data.astype(float)))
assert tr.stats.sampling_rate == FS and tr.stats.npts == NPTS
assert abs(tr.stats.starttime - REQ_START) < 1 / FS and abs((tr.stats.starttime + (NPTS - 1) / FS) - tr.stats.endtime) < 1e-6
x = tr.data.astype(np.float64)
_d = np.diff(tr.data.astype(np.int64)); _runs = np.diff(np.flatnonzero(np.concatenate(([1], _d != 0, [1]))))
out["trace"] = {
    "id": tr.id, "traces_in_file": len(raw), "gaps_overlaps": [], "start": str(tr.stats.starttime), "end": str(tr.stats.endtime),
    "npts": int(tr.stats.npts), "sampling_rate": FS, "first_sample_offset_from_request_s": round(float(tr.stats.starttime - REQ_START), 6),
    "mseed_header": {k: str(tr.stats.mseed.get(k)) for k in ("dataquality", "encoding", "byteorder", "record_length", "number_of_records", "filesize")},
    "counts_min": int(x.min()), "counts_max": int(x.max()), "counts_mean": round(float(x.mean()), 6),
    "counts_absmax_fraction_of_2^23": round(float(np.abs(x).max() / 2**23), 5), "longest_identical_run": int(_runs.max()),
    "samples_within_0.1pct_of_extremes": int(((x >= x.max() * 0.999) | (x <= x.min() * 0.999)).sum()),
}

# ---- 3. Response metadata (strict) --------------------------------------------------------------------------------
inv = read_inventory(os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06.response.xml"))
sel = inv.select(network="II", station="SUR", location="00", channel="BHZ", time=tr.stats.starttime)
chans = sel.get_contents()["channels"]
assert chans == [SEED_ID], chans
assert len(inv.get_contents()["channels"]) == 1
net, sta = sel[0], sel[0][0]; cha = sta[0]
assert cha.start_date <= tr.stats.starttime and (cha.end_date is None or cha.end_date >= tr.stats.endtime)
assert cha.sample_rate == FS and cha.azimuth == 0.0 and cha.dip == -90.0
resp = cha.response; sens = resp.instrument_sensitivity
assert sens.input_units.lower() == "m/s" and sens.output_units.lower() == "counts"
stages = []
for s in resp.response_stages:
    d = {"n": s.stage_sequence_number, "type": type(s).__name__, "in": s.input_units, "out": s.output_units, "gain": s.stage_gain,
         "gain_freq": s.stage_gain_frequency, "decim_input_rate": getattr(s, "decimation_input_sample_rate", None),
         "decim_factor": getattr(s, "decimation_factor", None), "decim_delay": getattr(s, "decimation_delay", None),
         "decim_correction": getattr(s, "decimation_correction", None)}
    if type(s).__name__ == "CoefficientsTypeResponseStage":
        d.update({"cf_transfer_function_type": s.cf_transfer_function_type, "numerators": len(s.numerator), "denominators": len(s.denominator)})
    stages.append(d)
prod = float(np.prod([s.stage_gain for s in resp.response_stages if s.stage_gain]))
h0 = resp.get_evalresp_response_for_frequencies([sens.frequency], output="VEL")[0]
f_eval = np.logspace(np.log10(0.0005), np.log10(10), 400)
H = np.abs(resp.get_evalresp_response_for_frequencies(f_eval, output="VEL"))
flat = f_eval[H >= sens.value / np.sqrt(2)]
out["response"] = {
    "network": f"{net.code} {net.description}", "station": f"{sta.code} {sta.site.name}", "channel_epoch": [str(cha.start_date), str(cha.end_date)],
    "lat": cha.latitude, "lon": cha.longitude, "elev_m": cha.elevation, "depth_m": cha.depth, "azimuth": cha.azimuth, "dip": cha.dip,
    "sample_rate": cha.sample_rate, "sensor": cha.sensor.description if cha.sensor else None, "datalogger": cha.data_logger.description if cha.data_logger else None,
    "sensitivity": sens.value, "sensitivity_freq": sens.frequency, "input_units": sens.input_units, "output_units": sens.output_units,
    "stage_gain_product": prod, "stage_product_vs_sensitivity": round(prod / sens.value, 6),
    "evalresp_vs_sensitivity": round(float(abs(h0)) / sens.value, 6), "vel_passband_minus3dB_hz": [round(float(flat.min()), 5), round(float(flat.max()), 4)],
    "stages": stages, "network_doi": [getattr(i, "data", i) for i in net.identifiers] if net.identifiers else None,
    "network_restricted": str(net.restricted_status), "channel_restricted": str(cha.restricted_status),
}

# ---- 4. Response removal; taper sensitivity (R4.1) -----------------------------------------------------------------
def corr(output, taper_frac=0.05, src=tr):
    t = src.copy(); t.detrend("demean"); t.detrend("linear"); t.taper(taper_frac, type="hann")
    t.remove_response(inventory=sel, output=output, pre_filt=PRE, water_level=None, zero_mean=False, taper=False)
    return t
def peak(t, t0=None, t1=None):
    u = t.copy().trim(t0, t1) if t0 else t
    i = int(np.argmax(np.abs(u.data))); return {"abs_peak": float(np.abs(u.data[i])), "time": str(u.stats.starttime + i / FS)}
v, d_, a_ = corr("VEL"), corr("DISP"), corr("ACC")
out["corrected"] = {
    "pre_filt_hz": PRE, "pre_filt_zones_hz": {"rejected": "<0.004 and 9.5-10 (Nyquist)", "transition_up": "0.004-0.008", "unity": "0.008-8.0",
                                              "transition_down": "8.0-9.5"},
    "processing": "demean, linear detrend, Hann time taper (fraction each end), then ObsPy remove_response with the frequency taper above, no water level",
    "wording": "peaks of the processed (response-corrected, band-limited) recording; not total or permanent ground displacement",
    "vel_m_s": peak(v), "disp_m": peak(d_), "acc_m_s2": peak(a_),
    "sensitivity_only_vel_peak_m_s": float(np.abs(x - x.mean()).max() / sens.value),
}
I0, I1 = UTCDateTime("2023-02-06T01:20:00"), UTCDateTime("2023-02-06T02:10:00")
sens_t = {}
for frac in (0.05, 0.02, 0.01):
    vv, dd, aa = corr("VEL", frac), corr("DISP", frac), corr("ACC", frac)
    sens_t[str(frac)] = {"vel": peak(vv, I0, I1)["abs_peak"], "disp": peak(dd, I0, I1)["abs_peak"], "acc": peak(aa, I0, I1)["abs_peak"], "_v": vv}
ref = sens_t["0.05"]
out["taper_sensitivity"] = {"interior": [str(I0), str(I1)], "taper_s_each_end": {k: float(k) * NPTS / FS for k in sens_t},
                            "peaks": {k: {q: val[q] for q in ("vel", "disp", "acc")} for k, val in sens_t.items()},
                            "max_peak_change_pct_vs_5pct": round(max(abs(sens_t[k][q] / ref[q] - 1) * 100 for k in ("0.02", "0.01") for q in ("vel", "disp", "acc")), 4)}

# ---- 5. One-sided PSD: implementations and normalisation checks (R1) ----------------------------------------------
def onesided_from_stft(Z, nperseg):
    P = np.abs(Z) ** 2
    if BREAK != "missing-psd-factor":
        P = P.copy(); P[1:-1 if nperseg % 2 == 0 else None] *= 2.0  # double interior bins; DC and (even N) Nyquist once
    return P
def manual_periodograms(xs, nperseg, hop, detrend):
    w = signal.get_window("hann", nperseg); U = (w ** 2).sum()
    segs = []
    for i in range(0, len(xs) - nperseg + 1, hop):
        s = xs[i:i + nperseg]
        s = signal.detrend(s, type="linear") if detrend == "linear" else s
        X = np.fft.rfft(s * w); P = np.abs(X) ** 2 / (FS * U)
        P[1:-1 if nperseg % 2 == 0 else None] *= 2.0
        segs.append(P)
    return np.array(segs).T
def norm_check(xs, nperseg, hop):
    """Integrate each one-sided column over frequency; compare with the window-weighted mean square sum((x w)^2)/sum(w^2)."""
    w = signal.get_window("hann", nperseg)
    f, t, Z = signal.stft(xs, fs=FS, window=w, nperseg=nperseg, noverlap=nperseg - hop, detrend=False, boundary=None, padded=False,
                          return_onesided=True, scaling="psd")
    P = onesided_from_stft(Z, nperseg); df = f[1] - f[0]
    integ = P.sum(axis=0) * df
    ms = np.array([((xs[i:i + nperseg] * w) ** 2).sum() / (w ** 2).sum() for i in range(0, len(xs) - nperseg + 1, hop)])
    M = manual_periodograms(xs, nperseg, hop, None)
    return {"max_rel_err_integral_vs_weighted_mean_square": float(np.max(np.abs(integ / ms - 1))),
            "max_rel_err_vs_manual_rfft": float(np.max(np.abs(P / np.where(M == 0, 1, M) - 1)[M > 0])),
            "interior_ratio_to_raw_stft_power": float(np.median(P[1:-1] / (np.abs(Z[1:-1]) ** 2)))}
rng = np.random.default_rng(20261202)
tt = np.arange(NPTS) / FS
valid = rng.standard_normal(NPTS) * 1e-6 + 5e-6 * np.sin(2 * np.pi * 0.0586 * tt) + 1e-6 * np.sin(2 * np.pi * 1.7 * tt)
TOL = 1e-9
psd_checks = {"validation_signal": "seeded (20261202) white noise 1e-6 + sines 5e-6 at 0.0586 Hz and 1e-6 at 1.7 Hz; validation only, never displayed",
              "tolerance": TOL}
for name, xs in (("validation", valid), ("velocity", v.data)):
    for nps, hop in ((1024, 256), (2048, 512)):
        psd_checks[f"{name}_{nps}"] = norm_check(xs, nps, hop)
psd_checks["pass"] = all(max(c["max_rel_err_integral_vs_weighted_mean_square"], c["max_rel_err_vs_manual_rfft"]) < TOL
                         for k, c in psd_checks.items() if isinstance(c, dict))
WIN = {"pre_event_noise_in_taper": ("2023-02-06T01:15:30", "2023-02-06T01:28:30"),
       "pre_event_noise": ("2023-02-06T01:18:00", "2023-02-06T01:28:30"),
       "P_to_S": ("2023-02-06T01:28:45", "2023-02-06T01:38:00"), "surface_waves": ("2023-02-06T01:45:00", "2023-02-06T02:05:00")}
NPS = 2048
psd = {}
for k, (s0, s1) in WIN.items():
    seg = v.copy().trim(UTCDateTime(s0), UTCDateTime(s1)).data
    f, P = signal.welch(seg, fs=FS, window="hann", nperseg=NPS, noverlap=NPS // 2, detrend="linear", scaling="density", return_onesided=True)
    M = manual_periodograms(seg, NPS, NPS // 2, "linear").mean(axis=1)
    pb = (f > 0) & (f <= PRE[2])
    psd[k] = (f, P, float(np.max(np.abs(P[pb] / M[pb] - 1))), float(np.max(np.abs(P[1:] / M[1:] - 1))))
psd_checks["welch_vs_manual_max_rel_err_0_to_8Hz"] = max(p[2] for p in psd.values())
psd_checks["welch_vs_manual_max_rel_err_all_bins"] = max(p[3] for p in psd.values())
psd_checks["welch_note"] = "all-bins maximum falls in the rejection band near Nyquist, where power is ~1e-22 of the peak (floating-point roundoff)"
psd_checks["pass"] = psd_checks["pass"] and psd_checks["welch_vs_manual_max_rel_err_0_to_8Hz"] < 1e-9
out["psd_checks"] = psd_checks
f = psd["pre_event_noise"][0]
bands = [(0.01, 0.05), (0.05, 0.1), (0.1, 1.0), (1.0, 4.0), (4.0, 8.0)]
def bandpow(P, lo, hi): m = (f >= lo) & (f < hi); return float(np.trapezoid(P[m], f[m]))
out["spectra"] = {"quantity": "ground velocity PSD, (m/s)^2/Hz, one-sided (conventional; Welch)", "window": "hann", "nperseg": NPS, "segment_s": NPS / FS,
                  "overlap": 0.5, "detrend": "linear", "bin_spacing_hz": float(f[1] - f[0]), "nyquist_hz": FS / 2, "windows": WIN,
                  "peak_freq_hz": {k: float(psd[k][0][1:][np.argmax(psd[k][1][1:])]) for k in psd},
                  "band_power_ratio_db_vs_noise": {k: {f"{lo}-{hi}": round(10 * np.log10(bandpow(psd[k][1], lo, hi) / bandpow(psd["pre_event_noise"][1], lo, hi)), 1)
                                                       for lo, hi in bands} for k in ("P_to_S", "surface_waves")},
                  "baseline_in_taper_vs_outside_db": {f"{lo}-{hi}": round(10 * np.log10(bandpow(psd["pre_event_noise_in_taper"][1], lo, hi) / bandpow(psd["pre_event_noise"][1], lo, hi)), 2) for lo, hi in bands}}
def bp_for(vv, key, lo, hi):
    s0, s1 = WIN[key]; seg = vv.copy().trim(UTCDateTime(s0), UTCDateTime(s1)).data
    ff, PP = signal.welch(seg, fs=FS, window="hann", nperseg=NPS, noverlap=NPS // 2, detrend="linear")
    m = (ff >= lo) & (ff < hi); return float(np.trapezoid(PP[m], ff[m]))
out["taper_sensitivity"]["max_band_power_change_db_vs_5pct"] = round(max(
    abs(10 * np.log10(bp_for(sens_t[fr]["_v"], key, lo, hi) / bp_for(ref["_v"], key, lo, hi)))
    for fr in ("0.02", "0.01") for key in ("pre_event_noise", "P_to_S", "surface_waves") for lo, hi in bands), 4)

# ---- 6. Spectrogram grids: both window options; real edges and band states (R1, R2, D5) -------------------------
def grid(nperseg, hop):
    w = signal.get_window("hann", nperseg)
    fS, tS, Z = signal.stft(v.data, fs=FS, window=w, nperseg=nperseg, noverlap=nperseg - hop, detrend=False, boundary=None, padded=False,
                            return_onesided=True, scaling="psd")
    P = onesided_from_stft(Z, nperseg); dB = 10 * np.log10(np.maximum(P, 1e-300))
    df = fS[1] - fS[0]
    rows = np.flatnonzero((fS >= PRE[1]) & (fS <= PRE[2]) & (fS > 0))  # bins whose centre lies in the unity band; DC never shown
    lo_edge, hi_edge = fS[rows[0]] - df / 2, fS[rows[-1]] + df / 2
    enbw_bins = len(w) * (w ** 2).sum() / w.sum() ** 2
    t_first = tS[0] - hop / FS / 2; t_last = tS[-1] + hop / FS / 2
    info = {"nperseg": nperseg, "window_s": nperseg / FS, "hop": hop, "hop_s": hop / FS, "bin_spacing_hz": df,
            "hann_enbw_bins": round(float(enbw_bins), 4), "hann_enbw_hz": round(float(enbw_bins * df), 6),
            "rows": int(len(rows)), "row_centres_hz": [float(fS[rows[0]]), float(fS[rows[-1]])],
            "displayed_freq_edges_hz": [float(lo_edge), float(hi_edge)],
            "unresolved_lower_band_hz": [PRE[1], float(lo_edge)] if lo_edge > PRE[1] else None,
            "bottom_cell_extends_into_transition_hz": [float(lo_edge), PRE[1]] if lo_edge < PRE[1] else None,
            "top_cell_extends_into_transition_hz": [PRE[2], float(hi_edge)] if hi_edge > PRE[2] else None,
            "time_cells": int(len(tS)), "cell_centres_s": [float(tS[0]), float(tS[-1])],
            "time_edges_s_from_first_sample": [float(t_first), float(t_last)], "no_cell_lead_s": float(t_first), "no_cell_trail_s": float(NPTS / FS - t_last),
            "cells_touching_5pct_taper": int(np.sum((tS - nperseg / FS / 2 < 180.0) | (tS + nperseg / FS / 2 > NPTS / FS - 180.0))),
            "db_ref": "1 (m/s)^2/Hz, conventional one-sided PSD"}
    R = dB[rows]
    info["percentiles_db"] = {p: round(float(np.percentile(R, p)), 2) for p in (1, 5, 50, 95, 99, 99.9)}
    for lo_db, hi_db in ((-200.0, -80.0), (-197.0, -77.0)):
        info[f"shares_{int(lo_db)}_{int(hi_db)}"] = {"below": round(float((R < lo_db).mean()), 5), "above": round(float((R > hi_db).mean()), 5)}
    return info, R, fS[rows], tS
g1, R1, F1, T1 = grid(1024, 256)
g2, R2, F2, T2 = grid(2048, 512)
out["spectrogram"] = {"conventional_one_sided": BREAK != "missing-psd-factor", "w51_2s": g1, "w102_4s": g2,
                      "states": ["measured (in colour range)", "below range", "above range", "no cell (lead/trail)",
                                 "unresolved by this window length (lower band)", "pre-filter transition (0.004-0.008 and 8-9.5 Hz; not displayed)",
                                 "pre-filter rejection (<0.004 and 9.5-10 Hz; not displayed)", "tapered-edge cells (only if the retained hour is kept)"]}

# ---- 7. Event, sequence, predicted arrivals, STA/LTA association (R3 wording) ------------------------------------
ev = json.load(open(os.path.join(SRC, "usgs-us6000jllz.geojson")))
seq = json.load(open(os.path.join(SRC, "usgs-sequence-M5-20230206T0100-0330.geojson")))
assert ev["id"] == "us6000jllz" and len(seq["features"]) == 8
model = TauPyModel("iasp91")
def arrivals(lat, lon, dep, t0, phases):
    dist, _, _ = gps2dist_azimuth(lat, lon, cha.latitude, cha.longitude); deg = kilometers2degrees(dist / 1000)
    res = {}
    for a in model.get_travel_times(max(dep, 0.0), deg, phase_list=list(phases)):
        res.setdefault(a.name, str(t0 + a.time))
    return round(dist / 1000, 1), round(deg, 3), res
p = ev["properties"]; lon, lat, dep = ev["geometry"]["coordinates"]; t0 = UTCDateTime(p["time"] / 1000)
dist_km, deg, arr = arrivals(lat, lon, dep, t0, ("P", "PcP", "PP", "PKiKP", "S", "SKS", "SS"))
out["event"] = {"id": ev["id"], "time": str(t0), "lat": lat, "lon": lon, "depth_km": dep, "mag": p["mag"], "magType": p["magType"], "status": p["status"],
                "updated": str(UTCDateTime(p["updated"] / 1000)), "title": p.get("title"), "distance_km": dist_km, "distance_deg": deg, "iasp91": arr,
                "surface_wave_group_times": {f"{vv} km/s": str(t0 + dist_km / vv) for vv in (4.4, 3.9, 3.0)}}
out["sequence"] = []
for ftr in sorted(seq["features"], key=lambda q: q["properties"]["time"]):
    q = ftr["properties"]; qlon, qlat, qdep = ftr["geometry"]["coordinates"]; qt = UTCDateTime(q["time"] / 1000)
    _, _, qa = arrivals(qlat, qlon, qdep, qt, ("P", "S"))
    out["sequence"].append({"id": ftr["id"], "time": str(qt), "mag": q["mag"], "magType": q["magType"], "P_at_SUR_iasp91": qa.get("P"), "S_at_SUR_iasp91": qa.get("S"),
                            "P_in_window": bool(qa.get("P") and REQ_START <= UTCDateTime(qa["P"]) <= REQ_END)})
out["sequence_metadata"] = {k: seq["metadata"].get(k) for k in ("generated", "api", "count")}
pp = UTCDateTime(arr["P"])
vb = v.copy(); vb.filter("bandpass", freqmin=0.5, freqmax=4.0, corners=4, zerophase=True)
cft = recursive_sta_lta(vb.data, int(2 * FS), int(60 * FS))
on = [o for o in trigger_onset(cft, 4.0, 1.5) if o[0] >= int(300 * FS)]
near = min(on, key=lambda o: abs(tr.stats.starttime + o[0] / FS - pp))
out["association_check"] = {
    "purpose": "event association only: is an automatic trigger close to the predicted P? It does not establish absolute UTC accuracy.",
    "filter": "0.5-4 Hz zero-phase Butterworth 4 on velocity", "sta_s": 2, "lta_s": 60, "on": 4.0, "off": 1.5, "search_from_s": 300,
    "triggers_before_02:00": [{"on": str(tr.stats.starttime + o[0] / FS), "peak": round(float(cft[o[0]:max(o[1], o[0] + 1)].max()), 2)}
                              for o in on if tr.stats.starttime + o[0] / FS < UTCDateTime("2023-02-06T02:00:00")],
    "predicted_P_iasp91": str(pp), "nearest_trigger": str(tr.stats.starttime + near[0] / FS),
    "nearest_trigger_minus_predicted_s": round(float(tr.stats.starttime + near[0] / FS - pp), 2)}

# ---- 8. Trial derivatives and audio checks (R4.3, R4.5) -----------------------------------------------------------
DD = sys.argv[2] if len(sys.argv) > 2 else None
if DD:
    from PIL import Image
    import PIL
    import soundfile as sf
    out["environment"].update({"soundfile": sf.__version__, "libsndfile": sf.__libsndfile_version__, "pillow": PIL.__version__})
    os.makedirs(DD, exist_ok=True); sizes = {}
    LO, HI = -200.0, -80.0
    for tag, R in (("w51", R1), ("w102", R2)):
        q = np.clip(np.round(1 + (R - LO) / (HI - LO) * 253), 1, 254).astype(np.uint8); q[R < LO] = 0; q[R > HI] = 255
        pth = os.path.join(DD, f"trial-sur-bhz-grid-{tag}.png"); Image.fromarray(q[::-1]).save(pth, optimize=True); sizes[f"grid_png_{tag}"] = os.path.getsize(pth)
    out["spectrogram"]["trial_encoding"] = {"dtype": "uint8 PNG, row 0 = highest frequency", "codes": {"0": "below range", "1-254": f"linear {LO} to {HI} dB", "255": "above range"},
                                            "range_db": [LO, HI]}
    vv = v.data.reshape(-1, int(FS))
    mm = np.stack([vv.min(1), vv.max(1)], 1).astype("<f4"); pth = os.path.join(DD, "trial-sur-bhz-vel-minmax-1s.f32"); mm.tofile(pth); sizes["waveform_vel_minmax_1s_f32le"] = os.path.getsize(pth)
    cc = x.reshape(-1, int(FS)); mc = np.stack([cc.min(1), cc.max(1)], 1).astype("<i4"); pth = os.path.join(DD, "trial-sur-bhz-counts-minmax-1s.i32"); mc.tofile(pth); sizes["waveform_counts_minmax_1s_i32le"] = os.path.getsize(pth)
    spec = {k: [[float(f"{a:.6g}"), float(f"{10*np.log10(b):.2f}")] for a, b in zip(psd[k][0][1:], psd[k][1][1:]) if a <= PRE[2]]
            for k in ("pre_event_noise", "P_to_S", "surface_waves")}
    pth = os.path.join(DD, "trial-sur-bhz-psd3.json"); json.dump(spec, open(pth, "w"), separators=(",", ":")); sizes["psd_3windows_json"] = os.path.getsize(pth)
    evj = {"event": {k: out["event"][k] for k in ("id", "time", "lat", "lon", "depth_km", "mag", "magType")},
           "predicted_iasp91": {k: arr[k] for k in ("P", "S")},
           "aftershocks_in_window": [{k: e[k] for k in ("id", "time", "mag", "magType", "P_at_SUR_iasp91")} for e in out["sequence"][1:] if e["P_in_window"]]}
    pth = os.path.join(DD, "trial-sur-bhz-event-arrivals.json"); json.dump(evj, open(pth, "w"), separators=(",", ":")); sizes["event_arrivals_json"] = os.path.getsize(pth)
    out["audio_trials"] = []
    peak_v = float(np.abs(v.data).max()); g = 10 ** (-1 / 20) / peak_v
    def write_audio(y, k, name, gain_db, t_first):
        sr = int(FS * k); pth = os.path.join(DD, name); sf.write(pth, y, sr, subtype="PCM_16", format="FLAC")
        back, srb = sf.read(pth, dtype="float64"); q16 = np.clip(np.round(y * 32768), -32768, 32767) / 32768  # libsndfile's float<->PCM16 scale
        rec = {"file": name, "speed": k, "playback_rate_hz": sr, "duration_s": round(len(y) / sr, 4), "bytes": os.path.getsize(pth), "samples": int(len(y)),
               "gain_db_full_scale_per_1_m_s": round(gain_db, 3), "peak_dbfs": round(float(20 * np.log10(np.abs(y).max())), 3),
               "decoded_rate_ok": srb == sr, "decoded_samples_ok": len(back) == len(y), "max_abs_decode_vs_expected_pcm16_lsb": float(np.max(np.abs(back - q16)) * 32768),
               "max_abs_quantisation_error_lsb": float(np.max(np.abs(back - y)) * 32768),
               "clipped_samples": int(np.sum((np.round(y * 32768) > 32767) | (np.round(y * 32768) < -32768))),
               "time_map": f"original UTC = {t_first} + n/20 s; playback s = n/{sr}", "heard_band_hz": [round(PRE[1] * k, 3), round(PRE[2] * k, 1)]}
        out["audio_trials"].append(rec); sizes[name] = rec["bytes"]
    y = v.data * g
    for k in (200, 400, 800, 1600):
        write_audio(y, k, f"trial-sur-bhz-x{k}.flac", 20 * np.log10(g), str(tr.stats.starttime))
    p0, p1 = UTCDateTime("2023-02-06T01:28:40"), UTCDateTime("2023-02-06T01:38:00")
    i0 = int(round((p0 - tr.stats.starttime) * FS)); i1 = int(round((p1 - tr.stats.starttime) * FS))
    seg = v.data[i0:i1]; gp = 10 ** (-1 / 20) / float(np.abs(seg).max())
    write_audio(seg * gp, 800, "trial-sur-bhz-P-excerpt-x800.flac", 20 * np.log10(gp), str(tr.stats.starttime + i0 / FS))
    out["audio_trials"][-1]["excerpt"] = {"interval_utc": [str(tr.stats.starttime + i0 / FS), str(tr.stats.starttime + (i1 - 1) / FS)],
                                          "gain_vs_full_file_db": round(20 * np.log10(gp / g), 2)}
    def rms_dbfs(s0, s1):
        a = int((UTCDateTime(s0) - tr.stats.starttime) * FS); b = int((UTCDateTime(s1) - tr.stats.starttime) * FS); s = y[a:b]
        return {"rms_dbfs": round(float(20 * np.log10(np.sqrt(np.mean(s ** 2)))), 2), "peak_dbfs": round(float(20 * np.log10(np.abs(s).max())), 2)}
    out["audio_levels_full_file"] = {k: rms_dbfs(*WIN[k]) for k in ("pre_event_noise", "P_to_S", "surface_waves")}
    out["trial_sizes_bytes"] = sizes
    out["trial_sha256"] = {fn: hashlib.sha256(open(os.path.join(DD, fn), "rb").read()).hexdigest() for fn in sorted(os.listdir(DD))}
for k in list(sens_t): sens_t[k].pop("_v", None)
json.dump(out, open(sys.argv[1], "w"), indent=1, default=str)
print(json.dumps({"psd_pass": out["psd_checks"]["pass"], "break": BREAK or None}, default=str))
if not out["psd_checks"]["pass"]:
    sys.exit("PSD normalisation check FAILED (one-sided integral or manual-rfft comparison outside tolerance)")
