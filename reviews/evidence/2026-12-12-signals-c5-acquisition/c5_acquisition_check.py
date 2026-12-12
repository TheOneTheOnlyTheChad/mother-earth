"""SIGNALS C5 acquisition checks (II.MBAR.00.BHZ against II.SUR.00.BHZ), read-only, no network.

Consolidated from the Claude Science cells run on 12 Dec 2026 (results in c5-acquisition-checks.json).
Usage: SIGNALS_C5_SRC=<dir with the six inputs> SIGNALS_SUR_ASSET=<path to sur-bhz-20230206T0115-vel-minmax-1s-R1.f32> python c5_acquisition_check.py out.json
Environment as run: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1, Python 3.13.18.
"""
import hashlib, json, os, sys
import numpy as np
from obspy import read, read_inventory, UTCDateTime, Trace
from obspy.io.mseed.util import get_record_information, get_flags
from obspy.taup import TauPyModel
from obspy.geodetics import gps2dist_azimuth, kilometers2degrees
from obspy.signal.trigger import recursive_sta_lta, trigger_onset

SRC = os.environ["SIGNALS_C5_SRC"]
F = {"mb": "II.MBAR.00.BHZ.2023-02-06T010500-022500.mseed", "mbx": "II.MBAR.00.BHZ.2023-02-06.response.xml",
     "sur": "II.SUR.00.BHZ.2023-02-06T010500-022500.mseed", "surx": "II.SUR.00.BHZ.2023-02-06.padded.response.xml",
     "ev": "usgs-us6000jllz.geojson", "seq": "usgs-sequence-M5-20230206T0100-0330.geojson"}
F = {k: os.path.join(SRC, v) for k, v in F.items()}
EXP = {"mb": "aa8017fa52bfd8139463e83a8d890463915f67e7ce9b0c8f5ac03b777b3454a2", "mbx": "6342870b72cd57ecea29ab7e1a9b52d5546763629bef7cfaf554036978e4f5d1",
       "sur": "0ca4c4b8ce8b2b272e8a8d113b723bd5ec3982180adc4d4669ae9a8d5e4ccc79", "surx": "a604ba5bf2901aa15dbcfd550cde6d8fc9d5cfe3891227f008bb90a1de78dfda",
       "ev": "13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa", "seq": "9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d"}
REQ0, REQ1, D0 = UTCDateTime("2023-02-06T01:05:00"), UTCDateTime("2023-02-06T02:25:00"), UTCDateTime("2023-02-06T01:15:00")
PRE, TAPER = [0.004, 0.008, 8.0, 9.5], 0.05


def need(c, m):
    if not c:
        raise SystemExit("REFUSED: " + m)


out = {"hashes": {}}
for k, p in F.items():
    b = open(p, "rb").read(); h = hashlib.sha256(b).hexdigest()
    out["hashes"][k] = {"bytes": len(b), "sha256": h, "ok": h == EXP[k]}
need(all(v["ok"] for v in out["hashes"].values()), "input hash mismatch")

# records, one by one
b = open(F["mb"], "rb").read(); recs = []; off = 0
while off < len(b):
    ri = get_record_information(F["mb"], offset=off); recs.append(ri); off += ri["record_length"]
t0r = recs[0]["starttime"]; cum = 0; mis = []
for r in recs:
    mis.append(float(r["starttime"] - (t0r + cum / 40.0))); cum += r["npts"]
out["mbar_records"] = {"n": len(recs), "record_lengths": sorted({r["record_length"] for r in recs}), "samples_total": cum,
                       "first_record_start": str(t0r), "max_abs_record_boundary_misfit_s": max(abs(x) for x in mis)}
out["mbar_flags"] = get_flags(F["mb"])


def strict(path, sid, fs, n):
    st = read(path)
    need(sorted({t.id for t in st}) == [sid], "ids"); need(st.get_gaps() == [], "gap/overlap")
    st = st.select(id=sid).merge(method=0); need(len(st) == 1, "one trace"); tr = st[0]
    need(not np.ma.isMaskedArray(tr.data), "masked"); need(tr.stats.sampling_rate == fs, "rate")
    eps = tr.stats.starttime - REQ0; need(0 <= eps < 1 / fs, "first sample")
    need(tr.stats.npts == n, "npts"); need(np.all(np.isfinite(tr.data.astype(float))), "nonfinite")
    need(tr.stats.endtime < REQ1 + eps, "beyond interval")
    return tr, eps


def inv_check(path, tr):
    inv = read_inventory(path); need(inv.get_contents()["channels"] == [tr.id], "xml channels"); cha = inv[0][0][0]
    need(cha.start_date <= tr.stats.starttime and (cha.end_date is None or cha.end_date >= tr.stats.endtime), "epoch")
    need(cha.sample_rate == tr.stats.sampling_rate and cha.azimuth == 0.0 and cha.dip == -90.0, "rate/orientation")
    s = cha.response.instrument_sensitivity; need(s.input_units.lower() == "m/s" and s.output_units.lower() == "counts", "units")
    prod = float(np.prod([g.stage_gain for g in cha.response.response_stages]))
    r = cha.response.get_evalresp_response_for_frequencies(np.array([s.frequency]), output="VEL")
    f = np.logspace(-4, np.log10(tr.stats.sampling_rate / 2 * 0.999), 4000)
    R = np.abs(cha.response.get_evalresp_response_for_frequencies(f, output="VEL")); ok = R >= R.max() / np.sqrt(2)
    return inv, cha, {"stage_product_over_sens": prod / s.value, "evalresp_at_sens_f_over_sens": float(abs(r[0]) / s.value),
                      "vel_minus3dB_band_hz": (float(f[ok][0]), float(f[ok][-1]))}


def process(tr, inv, fs, n):
    v = tr.copy(); v.detrend("demean"); v.detrend("linear"); v.taper(TAPER, type="hann")
    taper_s = TAPER * tr.stats.npts / fs
    v.remove_response(inventory=inv, output="VEL", pre_filt=PRE, water_level=None, zero_mean=False, taper=False)
    i0 = int(np.ceil(round((D0 - tr.stats.starttime) * fs, 9))); t0 = tr.stats.starttime + i0 / fs
    need(t0 >= D0 and t0 - D0 < 1 / fs, "crop"); need(taper_s < i0 / fs and taper_s < (tr.stats.npts - i0 - n) / fs, "taper in hour")
    return v.data[i0:i0 + n].astype(np.float64), tr.data[i0:i0 + n], t0, i0


def env(vel, fs):
    e = vel.reshape(3600, int(fs)); return np.stack([e.min(1), e.max(1)], 1).astype("<f4")


mb, eps_m = strict(F["mb"], "II.MBAR.00.BHZ", 40.0, 192000)
su, eps_s = strict(F["sur"], "II.SUR.00.BHZ", 20.0, 96000)
inv_m, cha_m, out["mbar_response"] = inv_check(F["mbx"], mb)
inv_s, cha_s, _ = inv_check(F["surx"], su)
vm, cm, t0m, i0m = process(mb, inv_m, 40.0, 144000)
vs, cs, t0s, i0s = process(su, inv_s, 20.0, 72000)
em, es = env(vm, 40.0), env(vs, 20.0)
live = open(os.environ["SIGNALS_SUR_ASSET"], "rb").read()
out["sur_reproduction_byte_identical"] = es.tobytes() == live
out["mbar"] = {"epsilon_s": round(eps_m, 6), "t0": str(t0m), "i0": i0m, "envelope_sha256": hashlib.sha256(em.tobytes()).hexdigest(),
               "vel_peak_abs_m_s": float(np.abs(vm).max()), "vel_peak_time": str(t0m + int(np.argmax(np.abs(vm))) / 40.0),
               "counts_min": int(cm.min()), "counts_max": int(cm.max()), "peak_fraction_of_2^23": float(np.abs(cm).max() / 2 ** 23)}

m = TauPyModel("iasp91")
ev = json.load(open(F["ev"])); lo, la, dp = ev["geometry"]["coordinates"]; ot = UTCDateTime(ev["properties"]["time"] / 1000)


def pred_p(cha):
    d, _, _ = gps2dist_azimuth(la, lo, cha.latitude, cha.longitude)
    return next(ot + a.time for a in m.get_travel_times(max(dp, 0.0), kilometers2degrees(d / 1000), phase_list=["P"]) if a.name == "P")


def assoc(vel, t0, fs, pP):
    tr = Trace(vel.copy()); tr.stats.sampling_rate = fs; tr.stats.starttime = t0
    tr.filter("bandpass", freqmin=0.5, freqmax=4.0, corners=4, zerophase=True)
    cft = recursive_sta_lta(tr.data, int(2 * fs), int(60 * fs))
    on = [o for o in trigger_onset(cft, 4.0, 1.5) if o[0] >= int(300 * fs)]
    if not on:
        return {"result": "inconclusive"}
    near = min(on, key=lambda o: abs(t0 + o[0] / fs - pP)); tn = t0 + near[0] / fs; dt = float(tn - pP)
    return {"nearest_trigger": str(tn), "trigger_minus_predicted_s": round(dt, 2),
            "result": "consistent with the event (association only)" if abs(dt) <= 10 else "inconclusive"}


pm, ps = pred_p(cha_m), pred_p(cha_s)
out["association"] = {"MBAR": assoc(vm, t0m, 40.0, pm), "SUR": assoc(vs, t0s, 20.0, ps)}
json.dump(out, open(sys.argv[1], "w"), indent=1, default=str)
