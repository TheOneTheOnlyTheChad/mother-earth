#!/usr/bin/env python3
"""SIGNALS section 6 (Seismic frequencies) step-1 check: measures the retained sample. Docs-only assessment, 2 Dec 2026.

Usage: SIGNALS_SEISMIC_SRC=<dir with the retained _source-data/signals-seismic files> python seismic_step1_check.py <out.json> [<trial-derivatives dir>]

Reads only the four pinned files (sha256 asserted first). Writes one JSON evidence file and, if a directory is given,
trial display/audio derivatives whose sizes are measured (trials, not assets). No network access.
Needs obspy 1.5.2, numpy, scipy, soundfile, Pillow.
"""
import hashlib, io, json, os, sys
import numpy as np
from obspy import read, read_inventory, UTCDateTime
from obspy.io.mseed.util import get_record_information
from obspy.geodetics import gps2dist_azimuth, kilometers2degrees
from obspy.taup import TauPyModel
from obspy.signal.trigger import recursive_sta_lta, trigger_onset
from scipy import signal

SRC = os.environ["SIGNALS_SEISMIC_SRC"]
PIN = {
    "II.SUR.00.BHZ.2023-02-06T011500-021500.mseed": (155648, "07935432701eef7db110e112cc560a1262fab3c84508c07ccf71fe28143cae4b"),
    "II.SUR.00.BHZ.2023-02-06.response.xml": (12238, "9133d27edd058a091245c6e6543b562ca946ac847dc527033e3631701373127a"),
    "usgs-us6000jllz.geojson": (90716, "13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa"),
    "usgs-sequence-M5-20230206T0100-0330.geojson": (6366, "9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d"),
}
out = {"script": "phase1/signals/seismic_step1_check.py", "inputs": {}}
for name, (n, sha) in PIN.items():
    b = open(os.path.join(SRC, name), "rb").read()
    assert len(b) == n and hashlib.sha256(b).hexdigest() == sha, name
    out["inputs"][name] = {"bytes": n, "sha256": sha}
MS = os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06T011500-021500.mseed")
REQ_START, REQ_END = UTCDateTime("2023-02-06T01:15:00"), UTCDateTime("2023-02-06T02:15:00")

# ---- 1. miniSEED records -------------------------------------------------------------------------------------
recs, off, size = [], 0, os.path.getsize(MS)
while off < size:
    ri = get_record_information(MS, off)
    recs.append(ri); off += ri["record_length"]
assert off == size
def uniq(k): return sorted({str(r.get(k)) for r in recs})
out["miniseed_records"] = {
    "count": len(recs), "record_length": uniq("record_length"), "encoding": uniq("encoding"), "byteorder": uniq("byteorder"),
    "quality": uniq("data_quality_flags_count") if "data_quality_flags_count" in recs[0] else None,
    "dataquality_code": uniq("quality"), "timing_quality": uniq("timing_quality"),
    "activity_flags": uniq("activity_flags"), "io_and_clock_flags": uniq("io_and_clock_flags"), "data_quality_flags": uniq("data_quality_flags"),
    "samples_total": int(sum(r["npts"] for r in recs)),
    "first_record_start": str(recs[0]["starttime"]), "last_record_end": str(max(r["endtime"] for r in recs)),
    "sample_rate": uniq("samp_rate"),
}

# ---- 2. Trace, gaps, time coverage -----------------------------------------------------------------------------
st = read(MS)
out["trace"] = {"traces": len(st), "ids": [t.id for t in st], "gaps_overlaps": [[str(g[4]), str(g[5]), g[6]] for g in st.get_gaps()]}
st.merge(method=0)  # gaps would remain masked; none expected
tr = st[0]
out["trace"]["mseed_header"] = {k: str(tr.stats.mseed.get(k)) for k in ("dataquality", "encoding", "byteorder", "record_length", "number_of_records", "filesize")}
assert not np.ma.isMaskedArray(tr.data), "gap present"
x = tr.data.astype(np.float64)
fs = tr.stats.sampling_rate
out["trace"].update({
    "id": tr.id, "start": str(tr.stats.starttime), "end": str(tr.stats.endtime), "npts": int(tr.stats.npts), "sampling_rate": fs,
    "delta": tr.stats.delta, "requested": [str(REQ_START), str(REQ_END)],
    "start_offset_s": round(float(tr.stats.starttime - REQ_START), 6), "end_offset_s": round(float(tr.stats.endtime - REQ_END), 6),
    "counts_min": int(x.min()), "counts_max": int(x.max()), "counts_mean": round(float(x.mean()), 2),
    "counts_absmax_fraction_of_2^23": round(float(np.abs(x).max() / 2**23), 5),
})

# ---- 3. Response metadata ---------------------------------------------------------------------------------------
inv = read_inventory(os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06.response.xml"))
sel = inv.select(network="II", station="SUR", location="00", channel="BHZ", time=tr.stats.starttime)
assert len(sel.get_contents()["channels"]) == 1
net, sta = sel[0], sel[0][0]; cha = sta[0]
resp = cha.response; sens = resp.instrument_sensitivity
stages = []
for s in resp.response_stages:
    stages.append({"n": s.stage_sequence_number, "type": type(s).__name__, "in": s.input_units, "out": s.output_units,
                   "gain": s.stage_gain, "gain_freq": s.stage_gain_frequency,
                   "decim_input_rate": getattr(s, "decimation_input_sample_rate", None), "decim_factor": getattr(s, "decimation_factor", None),
                   "decim_delay": getattr(s, "decimation_delay", None), "decim_correction": getattr(s, "decimation_correction", None)})
prod = float(np.prod([s.stage_gain for s in resp.response_stages if s.stage_gain]))
f0 = sens.frequency
h = resp.get_evalresp_response_for_frequencies([f0], output="VEL")[0]
out["response"] = {
    "network": f"{net.code} {net.description}", "station": f"{sta.code} {sta.site.name}", "station_epoch": [str(sta.start_date), str(sta.end_date)],
    "channel_epoch": [str(cha.start_date), str(cha.end_date)], "lat": cha.latitude, "lon": cha.longitude, "elev_m": cha.elevation, "depth_m": cha.depth,
    "azimuth": cha.azimuth, "dip": cha.dip, "sample_rate": cha.sample_rate, "sensor": cha.sensor.description if cha.sensor else None,
    "datalogger": cha.data_logger.description if cha.data_logger else None,
    "sensitivity": sens.value, "sensitivity_freq": f0, "input_units": sens.input_units, "output_units": sens.output_units,
    "stage_gain_product": prod, "stage_product_vs_sensitivity": round(prod / sens.value, 6),
    "evalresp_mag_at_sensitivity_freq": float(abs(h)), "evalresp_vs_sensitivity": round(float(abs(h)) / sens.value, 6), "stages": stages,
    "network_restricted": str(net.restricted_status), "channel_restricted": str(cha.restricted_status), "network_doi": [getattr(i, "data", i) for i in net.identifiers] if net.identifiers else None,
}
f_eval = np.logspace(np.log10(0.0005), np.log10(10), 400)
H = np.abs(resp.get_evalresp_response_for_frequencies(f_eval, output="VEL"))
flat = f_eval[H >= sens.value / np.sqrt(2)]
out["response"]["vel_passband_minus3dB_hz"] = [round(float(flat.min()), 5), round(float(flat.max()), 4)]

# ---- 4. Response removal (velocity, displacement, acceleration) ---------------------------------------------------
PRE = [0.004, 0.008, 8.0, 9.5]
def corr(output):
    t = tr.copy(); t.detrend("demean"); t.detrend("linear"); t.taper(0.05, type="hann")
    t.remove_response(inventory=sel, output=output, pre_filt=PRE, water_level=None, zero_mean=False, taper=False)
    return t
v, d_, a_ = corr("VEL"), corr("DISP"), corr("ACC")
def peak(t):
    i = int(np.argmax(np.abs(t.data))); return {"abs_peak": float(np.abs(t.data[i])), "time": str(t.stats.starttime + i / fs)}
out["corrected"] = {"pre_filt_hz": PRE, "taper": "5% Hann each end after demean+linear detrend", "water_level": None,
                    "vel_m_s": peak(v), "disp_m": peak(d_), "acc_m_s2": peak(a_),
                    "sensitivity_only_vel_peak_m_s": float(np.abs(x - x.mean()).max() / sens.value)}

# ---- 5. Event, sequence, predicted arrivals and an STA/LTA onset --------------------------------------------------
ev = json.load(open(os.path.join(SRC, "usgs-us6000jllz.geojson")))
seq = json.load(open(os.path.join(SRC, "usgs-sequence-M5-20230206T0100-0330.geojson")))
model = TauPyModel("iasp91")
def arrivals(lat, lon, dep, t0, phases=("P", "PP", "S", "SS")):
    dist, az, baz = gps2dist_azimuth(lat, lon, cha.latitude, cha.longitude); deg = kilometers2degrees(dist / 1000)
    res = {}
    for a in model.get_travel_times(max(dep, 0.0), deg, phase_list=list(phases)):
        res.setdefault(a.name, str(t0 + a.time))
    return round(dist / 1000, 1), round(deg, 3), res
p = ev["properties"]; lon, lat, dep = ev["geometry"]["coordinates"]; t0 = UTCDateTime(p["time"] / 1000)
dist_km, deg, arr = arrivals(lat, lon, dep, t0, ("P", "PcP", "PP", "PKiKP", "S", "SKS", "SS"))
out["event"] = {"id": ev["id"], "time": str(t0), "lat": lat, "lon": lon, "depth_km": dep, "mag": p["mag"], "magType": p["magType"],
                "status": p["status"], "updated": str(UTCDateTime(p["updated"] / 1000)), "title": p.get("title"),
                "distance_km": dist_km, "distance_deg": deg, "iasp91": arr,
                "surface_wave_group_times": {f"{vv} km/s": str(t0 + dist_km / vv) for vv in (4.4, 3.9, 3.0)}}
out["sequence_in_window"] = []
for f in sorted(seq["features"], key=lambda f: f["properties"]["time"]):
    q = f["properties"]; qlon, qlat, qdep = f["geometry"]["coordinates"]; qt = UTCDateTime(q["time"] / 1000)
    _, _, qa = arrivals(qlat, qlon, qdep, qt, ("P", "S"))
    out["sequence_in_window"].append({"id": f["id"], "time": str(qt), "mag": q["mag"], "magType": q["magType"], "P_at_SUR": qa.get("P"), "S_at_SUR": qa.get("S"),
                                      "P_in_window": REQ_START <= UTCDateTime(qa["P"]) <= REQ_END if qa.get("P") else None})
out["sequence_metadata"] = {k: seq["metadata"].get(k) for k in ("generated", "url", "api", "count")}
pp = UTCDateTime(arr["P"])
vb = v.copy(); vb.filter("bandpass", freqmin=0.5, freqmax=4.0, corners=4, zerophase=True)
cft = recursive_sta_lta(vb.data, int(2 * fs), int(60 * fs))
SKIP = int(300 * fs)  # ignore the 180 s taper and the 60 s LTA warm-up (and margin) at the start of the record
on = [o for o in trigger_onset(cft, 4.0, 1.5) if o[0] >= SKIP]
out["onset_check"] = {"filter": "0.5-4 Hz zero-phase Butterworth 4 on velocity", "sta_s": 2, "lta_s": 60, "on": 4.0, "off": 1.5, "search_from_s": 300,
                      "peak_sta_lta_near_P": round(float(cft[int((pp - tr.stats.starttime - 30) * fs):int((pp - tr.stats.starttime + 60) * fs)].max()), 2),
                      "triggers_before_02:00": [{"on": str(tr.stats.starttime + o[0] / fs), "peak": round(float(cft[o[0]:max(o[1], o[0] + 1)].max()), 2)} for o in on if tr.stats.starttime + o[0] / fs < UTCDateTime("2023-02-06T02:00:00")],
                      "predicted_P_iasp91": str(pp)}
_near = min(on, key=lambda o: abs(tr.stats.starttime + o[0] / fs - pp))
out["onset_check"]["nearest_trigger_to_P"] = str(tr.stats.starttime + _near[0] / fs)
out["onset_check"]["nearest_trigger_minus_predicted_s"] = round(float(tr.stats.starttime + _near[0] / fs - pp), 2)
# clipping check: longest run of identical consecutive samples, and samples within 0.1% of the record's extremes
_d = np.diff(tr.data.astype(np.int64)); _runs = np.diff(np.flatnonzero(np.concatenate(([1], _d != 0, [1])))) if len(_d) else np.array([1])
out["trace"]["longest_identical_run"] = int(_runs.max())
out["trace"]["samples_within_0.1pct_of_extremes"] = int(((x >= x.max() * 0.999) | (x <= x.min() * 0.999)).sum())

# ---- 6. Spectra (Welch PSD on velocity) ------------------------------------------------------------------------
WIN = {"pre_event_noise": ("2023-02-06T01:15:30", "2023-02-06T01:28:30"), "P_to_S": ("2023-02-06T01:28:45", "2023-02-06T01:38:00"),
       "surface_waves": ("2023-02-06T01:45:00", "2023-02-06T02:05:00")}
NPS = 2048
psd = {}
for k, (s0, s1) in WIN.items():
    seg = v.copy().trim(UTCDateTime(s0), UTCDateTime(s1)).data
    f, P = signal.welch(seg, fs=fs, window="hann", nperseg=NPS, noverlap=NPS // 2, detrend="linear", scaling="density", return_onesided=True)
    psd[k] = (f, P)
f = psd["pre_event_noise"][0]
bands = [(0.01, 0.05), (0.05, 0.1), (0.1, 1.0), (1.0, 4.0), (4.0, 8.0)]
def bandpow(P, lo, hi): m = (f >= lo) & (f < hi); return float(np.trapezoid(P[m], f[m]))
out["spectra"] = {"quantity": "ground velocity PSD, (m/s)^2/Hz, one-sided", "window": "hann", "nperseg": NPS, "segment_s": NPS / fs, "overlap": 0.5,
                  "detrend": "linear", "df_hz": float(f[1] - f[0]), "nyquist_hz": fs / 2, "windows": WIN,
                  "peak_freq_hz": {k: float(psd[k][0][1:][np.argmax(psd[k][1][1:])]) for k in psd},
                  "band_power_ratio_db_vs_noise": {k: {f"{lo}-{hi}": round(10 * np.log10(bandpow(psd[k][1], lo, hi) / bandpow(psd["pre_event_noise"][1], lo, hi)), 1) for lo, hi in bands} for k in ("P_to_S", "surface_waves")}}

# ---- 7. Spectrogram trial grid and waveform trial derivative --------------------------------------------------------
NSG, HOP = 1024, 256
fS, tS, Z = signal.stft(v.data, fs=fs, window="hann", nperseg=NSG, noverlap=NSG - HOP, detrend=False, boundary=None, padded=False, return_onesided=True, scaling="psd")
S = np.abs(Z) ** 2  # PSD-scaled power per bin, (m/s)^2/Hz
SdB = 10 * np.log10(np.maximum(S, 1e-30))
lo_row = np.argmax(fS >= 0.02); hi_row = np.flatnonzero(fS <= PRE[2])[-1] + 1  # 0.02 Hz .. pre-filter corner 8 Hz
rows = SdB[lo_row:hi_row]
vmin, vmax = np.percentile(rows, 1), np.percentile(rows, 99.9)
out["spectrogram_trial"] = {"nperseg": NSG, "window_s": NSG / fs, "hop": HOP, "hop_s": HOP / fs, "freq_bins": int(len(fS)), "time_cells": int(len(tS)),
                            "first_centre_s": float(tS[0]), "last_centre_s": float(tS[-1]), "df_hz": float(fS[1] - fS[0]), "rows_0.02_to_8Hz": int(rows.shape[0]), "row_freqs_hz": [float(fS[lo_row]), float(fS[hi_row - 1])],
                            "db_ref": "1 (m/s)^2/Hz", "p1_db": round(float(vmin), 1), "p99.9_db": round(float(vmax), 1)}
DD = sys.argv[2] if len(sys.argv) > 2 else None
sizes = {}
if DD:
    from PIL import Image
    import soundfile as sf
    os.makedirs(DD, exist_ok=True)
    lo_db, hi_db = -200.0, -80.0  # trial fixed range in dB re 1 (m/s)^2/Hz (from the percentiles above, rounded)
    q = np.clip(np.round(1 + (rows - lo_db) / (hi_db - lo_db) * 253), 1, 254).astype(np.uint8)
    q[rows < lo_db] = 0; q[rows > hi_db] = 255
    pth = os.path.join(DD, "trial-sur-bhz-grid.png"); Image.fromarray(q[::-1]).save(pth, optimize=True); sizes["grid_png"] = os.path.getsize(pth)
    out["spectrogram_trial"]["trial_db_range"] = [lo_db, hi_db]
    out["spectrogram_trial"]["share_below_range"] = round(float((rows < lo_db).mean()), 5)
    out["spectrogram_trial"]["share_above_range"] = round(float((rows > hi_db).mean()), 5)
    # waveform: min/max per 1 s bin of velocity, float32 little endian
    vv = v.data[: (len(v.data) // int(fs)) * int(fs)].reshape(-1, int(fs))
    mm = np.stack([vv.min(1), vv.max(1)], 1).astype("<f4")
    pth = os.path.join(DD, "trial-sur-bhz-vel-minmax-1s.f32"); mm.tofile(pth); sizes["waveform_minmax_1s_f32"] = os.path.getsize(pth)
    pth = os.path.join(DD, "trial-sur-bhz-vel-minmax-1s.json"); json.dump([[float(f"{a:.4g}"), float(f"{b:.4g}")] for a, b in mm], open(pth, "w"), separators=(",", ":")); sizes["waveform_minmax_1s_json"] = os.path.getsize(pth)
    # full-rate velocity, float32 (for a client-side spectrum or zoom), and counts as int32 for comparison
    pth = os.path.join(DD, "trial-sur-bhz-vel-20sps.f32"); v.data.astype("<f4").tofile(pth); sizes["velocity_20sps_f32"] = os.path.getsize(pth)
    import gzip
    sizes["velocity_20sps_f32_gzip9"] = len(gzip.compress(open(pth, "rb").read(), 9))
    # accelerated audio trials: response-corrected velocity, peak-normalised to -1 dBFS (declared), 16-bit FLAC
    y = v.data / np.abs(v.data).max() * 10 ** (-1 / 20)
    out["audio_trials"] = []
    for k in (100, 200, 400, 800, 1600):
        sr = int(fs * k); pth = os.path.join(DD, f"trial-sur-bhz-x{k}.flac")
        sf.write(pth, y, sr, subtype="PCM_16", format="FLAC")
        out["audio_trials"].append({"speed": k, "playback_rate_hz": sr, "duration_s": round(len(y) / sr, 2), "bytes": os.path.getsize(pth),
                                    "original_band_hz_after_prefilt": [PRE[1], PRE[2]], "heard_band_hz": [round(PRE[1] * k, 2), round(PRE[2] * k, 1)],
                                    "surface_wave_peak_heard_hz": round(out["spectra"]["peak_freq_hz"]["surface_waves"] * k, 2),
                                    "chromium_min_rate_note": "Chromium refused 2,000 samples/s in section 5; 3,000 and above played" if sr < 3000 else None})
    spec = {k: [[float(f"{a:.4g}"), float(f"{10*np.log10(b):.1f}")] for a, b in zip(psd[k][0][1:], psd[k][1][1:]) if a <= PRE[2]] for k in psd}
    pth = os.path.join(DD, "trial-sur-bhz-psd3.json"); json.dump(spec, open(pth, "w"), separators=(",", ":")); sizes["psd_3windows_json"] = os.path.getsize(pth)
    out["trial_sizes_bytes"] = sizes
    out["trial_sha256"] = {fn: hashlib.sha256(open(os.path.join(DD, fn), "rb").read()).hexdigest() for fn in sorted(os.listdir(DD))}
json.dump(out, open(sys.argv[1], "w"), indent=1, default=str)
print(json.dumps({k: out[k] for k in ("miniseed_records", "trace", "onset_check")}, indent=1, default=str)[:4000])
