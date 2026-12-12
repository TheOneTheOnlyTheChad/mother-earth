"""SIGNALS C5 acquisition checks, complete reproduction (v2, 12 Dec 2026; supersedes the subset in
reviews/evidence/2026-12-12-signals-c5-acquisition/c5_acquisition_check.py, which stays as filed).

It recomputes every field of reviews/evidence/2026-12-12-signals-c5-acquisition/c5-acquisition-checks.json from the private inputs,
exits non-zero if any required invariant fails, and then compares its output field by field with the published file (every key except
"run" and "environment"), exiting non-zero on any difference. Read-only; no network.

Usage:
  SIGNALS_C5_SRC=<dir with the six inputs> SIGNALS_REPO=<repo root> python c5_acquisition_check.py out.json [published.json]
Environment as run: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, Python 3.13.18.
"""
import hashlib, json, os, sys
import numpy as np, scipy, obspy
from obspy import read, read_inventory, UTCDateTime, Trace
from obspy.io.mseed.util import get_record_information, get_flags
from obspy.taup import TauPyModel
from obspy.geodetics import gps2dist_azimuth, kilometers2degrees
from obspy.signal.trigger import recursive_sta_lta, trigger_onset

SRC, REPO = os.environ["SIGNALS_C5_SRC"], os.environ["SIGNALS_REPO"]
F = {"mb": "II.MBAR.00.BHZ.2023-02-06T010500-022500.mseed", "mbx": "II.MBAR.00.BHZ.2023-02-06.response.xml",
     "sur": "II.SUR.00.BHZ.2023-02-06T010500-022500.mseed", "surx": "II.SUR.00.BHZ.2023-02-06.padded.response.xml",
     "ev": "usgs-us6000jllz.geojson", "seq": "usgs-sequence-M5-20230206T0100-0330.geojson"}
F = {k: os.path.join(SRC, v) for k, v in F.items()}
EXP = {"mb": "aa8017fa52bfd8139463e83a8d890463915f67e7ce9b0c8f5ac03b777b3454a2", "mbx": "6342870b72cd57ecea29ab7e1a9b52d5546763629bef7cfaf554036978e4f5d1",
       "sur": "0ca4c4b8ce8b2b272e8a8d113b723bd5ec3982180adc4d4669ae9a8d5e4ccc79", "surx": "a604ba5bf2901aa15dbcfd550cde6d8fc9d5cfe3891227f008bb90a1de78dfda",
       "ev": "13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa", "seq": "9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d"}
SUR_ASSET = os.path.join(REPO, "assets/signals/seismic/sur-bhz-20230206T0115-vel-minmax-1s-R1.f32")
MBAR_ASSET = os.path.join(REPO, "assets/signals/seismic/mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32")
REQ0, REQ1, D0 = UTCDateTime("2023-02-06T01:05:00"), UTCDateTime("2023-02-06T02:25:00"), UTCDateTime("2023-02-06T01:15:00")
PRE, TAPER = [0.004, 0.008, 8.0, 9.5], 0.05
FAILS = []
def need(c, m):
    if not c: FAILS.append(m); print("INVARIANT FAILED:", m)

out = {"hashes": {}}
for k, p in F.items():
    b = open(p, "rb").read(); h = hashlib.sha256(b).hexdigest(); out["hashes"][k] = {"bytes": len(b), "sha256": h, "ok": h == EXP[k]}
need(all(v["ok"] for v in out["hashes"].values()), "input hashes")
if FAILS: sys.exit(1)

# records, one by one
b = open(F["mb"], "rb").read(); recs = []; off = 0
while off < len(b):
    ri = get_record_information(F["mb"], offset=off); recs.append(ri); off += ri["record_length"]
fs = 40.0; t0r = recs[0]["starttime"]; cum = 0; mis = []
for r in recs:
    mis.append(float(r["starttime"] - (t0r + cum / fs))); cum += r["npts"]
out["mbar_records"] = {"n": len(recs), "record_lengths": sorted({r["record_length"] for r in recs}), "encodings": sorted(map(str, {r["encoding"] for r in recs})),
                       "quality_indicators": sorted({str(r.get("quality")) for r in recs}), "samples_total": cum, "first_record_start": str(t0r),
                       "max_abs_record_boundary_misfit_s": max(abs(x) for x in mis), "sample_rates": sorted({r["samp_rate"] for r in recs})}
out["mbar_flags"] = get_flags(F["mb"])
fl = out["mbar_flags"]
need(out["mbar_records"]["n"] == 73 and cum == 192000 and out["mbar_records"]["max_abs_record_boundary_misfit_s"] == 0.0, "records")
need(fl["data_quality_flags_counts"]["digitizer_clipping"] == 0 and fl["data_quality_flags_counts"]["amplifier_saturation"] == 0
     and fl["io_and_clock_flags_counts"]["clock_locked"] == 73 and float(fl["timing_quality"]["min"]) == 100.0, "record flags")

def strict(path, sid, fs, n):
    st = read(path)
    need(sorted({t.id for t in st}) == [sid], f"{sid} ids"); need(st.get_gaps() == [], f"{sid} gaps")
    st = st.select(id=sid).merge(method=0); tr = st[0]
    need(len(st) == 1 and not np.ma.isMaskedArray(tr.data) and tr.stats.sampling_rate == fs and tr.stats.npts == n, f"{sid} trace")
    eps = tr.stats.starttime - REQ0; need(0 <= eps < 1 / fs and tr.stats.endtime < REQ1 + eps, f"{sid} interval")
    return tr, eps
mb, eps_m = strict(F["mb"], "II.MBAR.00.BHZ", 40.0, 192000)
su, eps_s = strict(F["sur"], "II.SUR.00.BHZ", 20.0, 96000)
out["mbar_trace"] = {"first_sample": str(mb.stats.starttime), "last_sample": str(mb.stats.endtime), "npts": mb.stats.npts, "epsilon_s": round(eps_m, 6),
                     "mseed": {k: str(v) for k, v in mb.stats.mseed.items()}}

def inv_check(path, tr):
    inv = read_inventory(path); cha = inv[0][0][0]
    need(inv.get_contents()["channels"] == [tr.id] and cha.start_date <= tr.stats.starttime and (cha.end_date is None or cha.end_date >= tr.stats.endtime)
         and cha.sample_rate == tr.stats.sampling_rate and cha.azimuth == 0.0 and cha.dip == -90.0, f"{tr.id} inventory")
    s = cha.response.instrument_sensitivity; stages = []; prod = 1.0
    for g in cha.response.response_stages:
        stages.append({"n": g.stage_sequence_number, "type": type(g).__name__, "in": g.input_units, "out": g.output_units, "gain": g.stage_gain, "gain_f": g.stage_gain_frequency,
                       "decim_in_rate": getattr(g, "decimation_input_sample_rate", None), "decim_factor": getattr(g, "decimation_factor", None),
                       "delay": getattr(g, "decimation_delay", None), "correction": getattr(g, "decimation_correction", None),
                       "ncoef": len(getattr(g, "numerator", []) or getattr(g, "coefficients", []) or [])})
        prod *= g.stage_gain
    r = cha.response.get_evalresp_response_for_frequencies(np.array([s.frequency]), output="VEL")
    f = np.logspace(-4, np.log10(tr.stats.sampling_rate / 2 * 0.999), 4000); R = np.abs(cha.response.get_evalresp_response_for_frequencies(f, output="VEL"))
    okb = R >= R.max() / np.sqrt(2); band = (float(f[okb][0]), float(f[okb][-1]))
    return inv, cha, {"channel_start": str(cha.start_date), "channel_end": str(cha.end_date), "lat": cha.latitude, "lon": cha.longitude, "elev": cha.elevation, "depth": cha.depth,
                      "sensor": cha.sensor.description if cha.sensor else None, "datalogger": (cha.data_logger.description if cha.data_logger else None),
                      "sensitivity": s.value, "sens_f": s.frequency, "stage_product": prod, "stage_product_over_sens": prod / s.value,
                      "evalresp_at_sens_f_over_sens": float(abs(r[0]) / s.value), "vel_minus3dB_band_hz": band, "n_stages": len(stages), "stages": stages,
                      "created": str(inv.created), "module": inv.module}
inv_m, cha_m, out["mbar_response"] = inv_check(F["mbx"], mb)
inv_s, cha_s, _ = inv_check(F["surx"], su)
rr = out["mbar_response"]
need(abs(rr["stage_product_over_sens"] - 1) < 1e-3 and abs(rr["evalresp_at_sens_f_over_sens"] - 1) < 1e-3 and rr["vel_minus3dB_band_hz"][0] < 0.008 and rr["vel_minus3dB_band_hz"][1] > 8, "response consistency")

def process(tr, inv, fs, n):
    v = tr.copy(); v.detrend("demean"); v.detrend("linear"); v.taper(TAPER, type="hann"); taper_s = TAPER * tr.stats.npts / fs
    v.remove_response(inventory=inv, output="VEL", pre_filt=PRE, water_level=None, zero_mean=False, taper=False)
    i0 = int(np.ceil(round((D0 - tr.stats.starttime) * fs, 9))); t0 = tr.stats.starttime + i0 / fs
    need(t0 >= D0 and t0 - D0 < 1 / fs and taper_s < i0 / fs and taper_s < (tr.stats.npts - i0 - n) / fs, f"{tr.id} crop")
    vel = v.data[i0:i0 + n].astype(np.float64); need(len(vel) == n and np.all(np.isfinite(vel)), f"{tr.id} crop length")
    return vel, tr.data[i0:i0 + n], t0, i0, taper_s
vm, cm, t0m, i0m, tpm = process(mb, inv_m, 40.0, 144000)
vs, cs, t0s, i0s, tps = process(su, inv_s, 20.0, 72000)
env = lambda vel, fs: np.stack([vel.reshape(3600, int(fs)).min(1), vel.reshape(3600, int(fs)).max(1)], 1).astype("<f4")
em, es = env(vm, 40.0), env(vs, 20.0)
live = open(SUR_ASSET, "rb").read()
out["sur_reproduction"] = {"computed_sha256": hashlib.sha256(es.tobytes()).hexdigest(), "live_asset_sha256": hashlib.sha256(live).hexdigest(),
                           "byte_identical": es.tobytes() == live, "t0": str(t0s), "i0": i0s}
need(out["sur_reproduction"]["byte_identical"], "SUR envelope byte identity")
chk = np.empty((3600, 2))
for k in range(3600):
    seg = vm[k * 40:(k + 1) * 40]; chk[k] = (seg.min(), seg.max())
out["mbar_bins_independent_equal"] = bool(np.array_equal(chk.astype("<f4"), em))
need(out["mbar_bins_independent_equal"], "independent bin loop")
need(em.tobytes() == open(MBAR_ASSET, "rb").read(), "MBAR envelope equals the served derivative")

def peaks(vel, cnt, t0, fs, sens):
    i = int(np.argmax(np.abs(vel))); j = int(np.argmax(np.abs(cnt)))
    runs = np.diff(np.flatnonzero(np.diff(np.r_[np.inf, cnt, np.inf]) != 0)).max()
    return {"vel_peak_m_s": float(vel[i]), "vel_peak_abs_m_s": float(abs(vel[i])), "vel_peak_time": str(t0 + i / fs),
            "counts_min": int(cnt.min()), "counts_max": int(cnt.max()), "counts_peak_time": str(t0 + j / fs),
            "sens_only_peak_m_s": float(abs(cnt[j] - cnt.mean()) / sens), "peak_fraction_of_2^23": round(float(np.abs(cnt).max() / 2 ** 23), 4), "longest_identical_run": int(runs)}
out["mbar_processed"] = {"t0": str(t0m), "i0": i0m, "n": 144000, "last_displayed": str(t0m + 143999 / 40), "taper_s_each_end": tpm,
                         "padded_counts_min": int(mb.data.min()), "padded_counts_max": int(mb.data.max()),
                         **peaks(vm, cm, t0m, 40.0, cha_m.response.instrument_sensitivity.value), "envelope_bytes": em.nbytes,
                         "envelope_sha256": hashlib.sha256(em.tobytes()).hexdigest()}
out["sur_processed"] = peaks(vs, cs, t0s, 20.0, cha_s.response.instrument_sensitivity.value)
pmb = out["mbar_processed"]
need(pmb["peak_fraction_of_2^23"] < 1 and pmb["longest_identical_run"] < 10, "clipping indicators")
out["mustang_compare_mbar"] = {"metric_max": 2.51392e6, "metric_min": -2.55736e6, "window_padded_max": int(mb.data.max()), "window_padded_min": int(mb.data.min())}
need(abs(out["mustang_compare_mbar"]["window_padded_max"] - 2.51392e6) <= 5 and abs(out["mustang_compare_mbar"]["window_padded_min"] + 2.55736e6) <= 5, "metric compatible at rounding")

m = TauPyModel("iasp91")
evj = json.load(open(F["ev"])); lo, la, dp = evj["geometry"]["coordinates"]; ot = UTCDateTime(evj["properties"]["time"] / 1000)
def pred(cha):
    d, az, baz = gps2dist_azimuth(la, lo, cha.latitude, cha.longitude); deg = kilometers2degrees(d / 1000); res = {}
    for a in m.get_travel_times(max(dp, 0.0), deg, phase_list=["P", "S"]): res.setdefault(a.name, ot + a.time)
    return d / 1000, deg, az, res
km_m, deg_m, az_m, pm = pred(cha_m); km_s, deg_s, az_s, ps = pred(cha_s)
out["predicted_from_xml_coords"] = {"MBAR": {"km": round(km_m, 3), "deg": round(deg_m, 3), "az": round(az_m, 3), "P": str(pm["P"]), "S": str(pm["S"])},
                                    "SUR": {"km": round(km_s, 3), "deg": round(deg_s, 3), "az": round(az_s, 3), "P": str(ps["P"]), "S": str(ps["S"])}}
def assoc(vel, t0, fs, pP):
    tr = Trace(vel.copy()); tr.stats.sampling_rate = fs; tr.stats.starttime = t0
    tr.filter("bandpass", freqmin=0.5, freqmax=4.0, corners=4, zerophase=True)
    cft = recursive_sta_lta(tr.data, int(2 * fs), int(60 * fs))
    on = [o for o in trigger_onset(cft, 4.0, 1.5) if o[0] >= int(300 * fs)]
    if not on: return {"result": "inconclusive", "reason": "no trigger"}
    near = min(on, key=lambda o: abs(t0 + o[0] / fs - pP)); tn = t0 + near[0] / fs; dtp = float(tn - pP)
    trig = [{"on": str(t0 + o[0] / fs), "peak": round(float(cft[o[0]:max(o[1], o[0] + 1)].max()), 2)} for o in on if t0 + o[0] / fs < UTCDateTime("2023-02-06T01:45:00")]
    return {"predicted_P": str(pP), "nearest_trigger": str(tn), "trigger_minus_predicted_s": round(dtp, 2), "nearest_peak": round(float(cft[near[0]:max(near[1], near[0] + 1)].max()), 2),
            "result": "consistent with the event (association only)" if abs(dtp) <= 10 else "inconclusive", "triggers_before_01_45": trig}
am, as_ = assoc(vm, t0m, 40.0, pm["P"]), assoc(vs, t0s, 20.0, ps["P"])
out["association"] = {"parameters": "0.5-4 Hz Butterworth 4 corners zero-phase; recursive_sta_lta STA 2 s LTA 60 s; trigger_onset on 4.0 off 1.5; search from 300 s; rule: nearest trigger to predicted P within +/-10 s -> consistent, else inconclusive",
                      "MBAR": am, "SUR": as_}
if am["result"].startswith("consistent") and as_["result"].startswith("consistent"):
    out["association"]["cross_station"] = {"observed_trigger_difference_s": round(float(UTCDateTime(as_["nearest_trigger"]) - UTCDateTime(am["nearest_trigger"])), 2),
                                           "predicted_P_difference_s": round(float(ps["P"] - pm["P"]), 2)}
out["environment"] = {"obspy": obspy.__version__, "numpy": np.__version__, "scipy": scipy.__version__}
out["run"] = {"utc": str(UTCDateTime()), "note": "c5_acquisition_check.py v2 (complete reproduction); no network"}
json.dump(out, open(sys.argv[1], "w"), indent=1, default=str)

# field-by-field comparison with the published checks
if len(sys.argv) > 2:
    pub = json.load(open(sys.argv[2])); mine = json.loads(json.dumps(out, default=str))
    diffs = [k for k in pub if k not in ("run", "environment") and json.dumps(pub[k], sort_keys=True) != json.dumps(mine.get(k), sort_keys=True)]
    missing = [k for k in pub if k not in mine]
    print("published keys:", len(pub), "compared:", len([k for k in pub if k not in ("run", "environment")]), "differing:", diffs, "missing:", missing)
    if diffs or missing: FAILS.append("published comparison")
print("invariants failed:", FAILS if FAILS else "none")
sys.exit(1 if FAILS else 0)
