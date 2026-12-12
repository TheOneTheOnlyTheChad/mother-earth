#!/usr/bin/env python3
"""SIGNALS section 6 (Seismic frequencies) builder: assets for signals-seismic.js from the retained EarthScope/USGS sample.

Usage:
  SIGNALS_SEISMIC_SRC=<retained _source-data/signals-seismic/> python phase1/signals/build_seismic.py <out_dir> [--stamp-module signals-seismic.js]
  SIGNALS_SEISMIC_SRC=... python phase1/signals/build_seismic.py assets/signals/seismic --check [--module signals-seismic.js] [--compare-module signals-seismic-compare.js]
  (C5, 12 Dec 2026: also builds the II.MBAR.00.BHZ envelope and the comparison JSON, adds SOURCE.json "mbar", and stamps or checks
   signals-seismic-compare.js with --stamp-compare / --compare-module; the six SUR derivatives are built exactly as before.)

Contract: docs/concepts/SIGNALS-SECTION6-ASSESSMENT-AND-PROPOSAL.md rev 2 (GPT PASS) and Chad's build go (2 Dec 2026).
- Inputs pinned by sha256 first; strict checks (one exact channel, rate, epoch, orientation, units, sample count and times, continuity).
- The padded 01:05-02:25 source is corrected first, then cropped by real sample times to 01:15:00.019536 + 72,000 samples; the crop
  must equal the retained hour's raw samples exactly.
- Spectrogram: conventional one-sided PSD (interior bins doubled), 2048-sample (102.4 s) Hann windows, 512-sample (25.6 s) hop, rows
  whose bin centres lie in 0.008-8 Hz; codes 0 = below -200 dB, 1-254 linear -200..-60 dB, 255 = above (Chad's P1).
- Per-minute "strongest cell" is chosen from the unrounded PSD (dB) before encoding (GPT preview review R2); exact ties go to the
  earliest column, then the highest-frequency row. Checked by Parseval and an
  independent rfft periodogram; BREAK=missing-psd-factor must fail.
- Audio: response-corrected velocity, peak-normalised to -1 dBFS (full file and, separately, the P excerpt), 16-bit FLAC; the build
  fails unless rate, sample count, exact PCM decode, quantisation (<= 0.5 LSB), finite values and no clipping all hold.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
"""
import hashlib, io, json, os, shutil, sys, tempfile
import numpy as np
import obspy, scipy
from obspy import read, read_inventory, UTCDateTime
from obspy.geodetics import gps2dist_azimuth, kilometers2degrees
from obspy.taup import TauPyModel
from scipy import signal
import soundfile as sf
import PIL
from PIL import Image

BREAK = os.environ.get("BREAK", "")
SRC = os.environ["SIGNALS_SEISMIC_SRC"]
PIN = {
    "padded": ("II.SUR.00.BHZ.2023-02-06T010500-022500.mseed", 200704, "0ca4c4b8ce8b2b272e8a8d113b723bd5ec3982180adc4d4669ae9a8d5e4ccc79"),
    "padded_xml": ("II.SUR.00.BHZ.2023-02-06.padded.response.xml", 12238, "a604ba5bf2901aa15dbcfd550cde6d8fc9d5cfe3891227f008bb90a1de78dfda"),
    "hour": ("II.SUR.00.BHZ.2023-02-06T011500-021500.mseed", 155648, "07935432701eef7db110e112cc560a1262fab3c84508c07ccf71fe28143cae4b"),
    "hour_xml": ("II.SUR.00.BHZ.2023-02-06.response.xml", 12238, "9133d27edd058a091245c6e6543b562ca946ac847dc527033e3631701373127a"),
    "event": ("usgs-us6000jllz.geojson", 90716, "13361ad7cd54e6df126be8aa82030e7bf823e2175a7502c1aee0e687e2925baa"),
    "sequence": ("usgs-sequence-M5-20230206T0100-0330.geojson", 6366, "9691c567aaead3544e192bb90b38896880ef65aba35e16794185bbd4c239391d"),
}
SEED_ID, FS = "II.SUR.00.BHZ", 20.0
PAD_START, PAD_N = UTCDateTime("2023-02-06T01:05:00.019536"), 96000
HOUR_START, HOUR_N = UTCDateTime("2023-02-06T01:15:00.019536"), 72000
PRE = [0.004, 0.008, 8.0, 9.5]
TAPER = 0.05
NPS, HOP = 2048, 512
LO_DB, HI_DB = -200.0, -60.0   # Chad's P1 (2 Dec 2026): fixed -200 to -60 dB re 1 (m/s)^2/Hz
SPEED = 800
P_EXCERPT = (UTCDateTime("2023-02-06T01:28:40.019536"), 11200)   # 560 s at 20 Hz
WIN = {"before_p": ("2023-02-06T01:15:30", "2023-02-06T01:28:30", "Before P (13 min)"),
       "p_to_s": ("2023-02-06T01:28:45", "2023-02-06T01:38:00", "P to S (9.25 min)"),
       "surface": ("2023-02-06T01:45:00", "2023-02-06T02:05:00", "Surface waves (20 min)")}
BASE = "sur-bhz-20230206"
FILES = {"vel": f"{BASE}T0115-vel-minmax-1s-R1.f32", "counts": f"{BASE}T0115-counts-minmax-1s-R1.i32",
         "grid": f"{BASE}T0115-grid-w102-R1.png", "data": f"{BASE}T0115-data-R1.json",
         "audio": f"{BASE}T0115-x800-R1.flac", "pexc": f"{BASE}T0128-P-x800-R1.flac"}

# ---- C5: second station II.MBAR.00.BHZ and the two-station comparison (docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md rev 2.1,
# D1-D9; acquisition docs/concepts/SIGNALS-C5-ACQUISITION-RESULTS.md). The SUR derivatives above are built exactly as before.
MB_ID, MB_FS, MB_PAD_N, MB_N = "II.MBAR.00.BHZ", 40.0, 192000, 144000
REQ0, REQ1, AXIS0 = UTCDateTime("2023-02-06T01:05:00"), UTCDateTime("2023-02-06T02:25:00"), UTCDateTime("2023-02-06T01:15:00")
PIN.update({
    "mbar": ("II.MBAR.00.BHZ.2023-02-06T010500-022500.mseed", 299008, "aa8017fa52bfd8139463e83a8d890463915f67e7ce9b0c8f5ac03b777b3454a2"),
    "mbar_xml": ("II.MBAR.00.BHZ.2023-02-06.response.xml", 10795, "6342870b72cd57ecea29ab7e1a9b52d5546763629bef7cfaf554036978e4f5d1"),
})
# pinned correction (assessment §8.1, GPT R3): the manual demean/detrend/taper are not to be repeated inside remove_response
REMOVE_KW = {"output": "VEL", "pre_filt": PRE, "water_level": None, "zero_mean": False, "taper": False}
if BREAK == "double-taper": REMOVE_KW = dict(REMOVE_KW, zero_mean=True, taper=True)
CFILES = {"mbar_vel": "mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32", "compare": "mbar-bhz-20230206T0115-compare-R1.json"}
ASSOC = {"band_hz": [0.5, 4.0], "corners": 4, "zerophase": True, "sta_s": 2, "lta_s": 60, "on": 4.0, "off": 1.5, "search_from_s": 300, "rule_s": 10.0}

def sha(b): return hashlib.sha256(b).hexdigest()
def fail(msg): sys.exit("build_seismic: " + msg)
def need(cond, msg):
    if not cond: fail(msg)

def load():
    raw = {}
    for k, (name, n, h) in PIN.items():
        b = open(os.path.join(SRC, name), "rb").read()
        need(len(b) == n and sha(b) == h, f"input {name} does not match its pin")
        raw[k] = b
    return raw

def strict_trace(b, start, n):
    st = read(io.BytesIO(b))
    need(sorted({t.id for t in st}) == [SEED_ID], "unexpected channel(s) in input")
    need(st.get_gaps() == [], "gap or overlap in input")
    st = st.select(id=SEED_ID).merge(method=0)
    need(len(st) == 1, "input does not merge to one trace")
    tr = st[0]
    need(not np.ma.isMaskedArray(tr.data), "masked samples in input")
    need(tr.stats.sampling_rate == FS and tr.stats.npts == n, "unexpected rate or sample count")
    need(abs(tr.stats.starttime - start) < 1e-6, f"unexpected first sample time {tr.stats.starttime}")
    need(abs(tr.stats.endtime - (start + (n - 1) / FS)) < 1e-6, "unexpected last sample time")
    need(np.all(np.isfinite(tr.data.astype(float))), "non-finite samples")
    return tr

def strict_inventory(b, tr):
    inv = read_inventory(io.BytesIO(b))
    need(inv.get_contents()["channels"] == [SEED_ID], "unexpected channels in StationXML")
    cha = inv[0][0][0]
    need(cha.start_date <= tr.stats.starttime and (cha.end_date is None or cha.end_date >= tr.stats.endtime), "channel epoch does not cover the input")
    need(cha.sample_rate == FS and cha.azimuth == 0.0 and cha.dip == -90.0, "unexpected rate or orientation in StationXML")
    s = cha.response.instrument_sensitivity
    need(s.input_units.lower() == "m/s" and s.output_units.lower() == "counts", "unexpected units in StationXML")
    return inv, cha

def mbar_records(b):
    """Per-record check of the raw miniSEED bytes: one ID, rate, and every record starting exactly (within 1 us) where the previous ended."""
    from obspy.io.mseed.util import get_record_information
    off, cum, t0, ids = 0, 0, None, set()
    while off < len(b):
        ri = get_record_information(io.BytesIO(b), offset=off)
        need(ri["samp_rate"] == MB_FS, f"record at {off}: sampling rate {ri['samp_rate']}")
        t0 = ri["starttime"] if t0 is None else t0
        need(abs(ri["starttime"] - (t0 + cum / MB_FS)) <= 1e-6, f"record at {off}: start time off the sample grid by {ri['starttime'] - (t0 + cum / MB_FS):.6f} s")
        ids.add((ri.get("network", ""), ri.get("station", ""), ri.get("location", ""), ri.get("channel", "")))
        cum += ri["npts"]; off += ri["record_length"]
    return off // 4096, cum

def mbar_accept(st):
    """Assessment §8.1: exactly one MBAR trace; keep the samples in [REQ0 + eps, REQ0 + eps + 192,000/40 s); trim only outside that interval;
    refuse anything short, gapped, overlapping, masked, non-finite or at the wrong rate. No interpolation, resampling or zero-filling."""
    need(sorted({t.id for t in st}) == [MB_ID], "unexpected channel(s) in MBAR input")
    need(st.get_gaps() == [], "gap or overlap in MBAR input")
    st = st.select(id=MB_ID).merge(method=0)
    need(len(st) == 1, "MBAR input does not merge to one trace")
    tr = st[0]
    need(not np.ma.isMaskedArray(tr.data), "masked samples in MBAR input")
    need(tr.stats.sampling_rate == MB_FS, f"MBAR sampling rate {tr.stats.sampling_rate}")
    need(np.all(np.isfinite(tr.data.astype(float))), "non-finite MBAR samples")
    a = 0 if tr.stats.starttime >= REQ0 else int(np.ceil(round((REQ0 - tr.stats.starttime) * MB_FS, 9)))
    eps = float((tr.stats.starttime + a / MB_FS) - REQ0)
    need(0 <= eps < 1 / MB_FS, f"first accepted sample {eps:.6f} s after the request start")
    need(a + MB_PAD_N <= tr.stats.npts, f"fewer than {MB_PAD_N} contiguous samples in the accepted interval")
    out = tr.copy(); out.data = tr.data[a:a + MB_PAD_N].copy(); out.stats.starttime = tr.stats.starttime + a / MB_FS
    need(out.stats.endtime < REQ1 + eps, "accepted interval runs past the request end")
    return out, eps, a

def correct(tr, inv):
    """The pinned correction shared by both stations: demean, linear detrend, 5 % Hann taper, then remove_response with REMOVE_KW."""
    v = tr.copy(); v.detrend("demean"); v.detrend("linear"); v.taper(TAPER, type="hann")
    v.remove_response(inventory=inv, **REMOVE_KW)
    return v

def envelope(vel, fs):
    k = int(fs); e = vel.reshape(-1, k)
    return np.stack([e.min(1), e.max(1)], 1).astype("<f4")

def build_compare(raw, pad, inv_sur, cha_sur, sur_vel_bytes, ev, seq):
    mb_n, mb_cum = mbar_records(raw["mbar"])
    need(mb_cum == MB_PAD_N, f"MBAR records hold {mb_cum} samples, not {MB_PAD_N}")
    mb, eps, trimmed = mbar_accept(read(io.BytesIO(raw["mbar"])))
    inv = read_inventory(io.BytesIO(raw["mbar_xml"]))
    need(inv.get_contents()["channels"] == [MB_ID], "unexpected channels in MBAR StationXML")
    cha = inv[0][0][0]
    need(cha.start_date <= mb.stats.starttime and (cha.end_date is None or cha.end_date >= mb.stats.endtime), "MBAR channel epoch does not cover the input")
    need(cha.sample_rate == MB_FS and cha.azimuth == 0.0 and cha.dip == -90.0, "unexpected MBAR rate or orientation")
    s = cha.response.instrument_sensitivity
    need(s.input_units.lower() == "m/s" and s.output_units.lower() == "counts", "unexpected MBAR units")
    prod = float(np.prod([g.stage_gain for g in cha.response.response_stages])) / s.value
    er = float(abs(cha.response.get_evalresp_response_for_frequencies(np.array([s.frequency]), output="VEL")[0]) / s.value)
    need(abs(prod - 1) < 1e-3 and abs(er - 1) < 1e-3, f"MBAR response inconsistent (stage product {prod:.6f}, evalresp {er:.6f})")
    ff = np.logspace(-4, np.log10(MB_FS / 2 * 0.999), 4000); R = np.abs(cha.response.get_evalresp_response_for_frequencies(ff, output="VEL"))
    band = ff[R >= R.max() / np.sqrt(2)]
    need(band[0] < PRE[1] and band[-1] > PRE[2], "MBAR -3 dB band does not cover the 0.008-8 Hz unity band")
    fir = [g for g in cha.response.response_stages if getattr(g, "decimation_delay", None)]
    # method proof: the shared correction reproduces SUR's committed envelope byte for byte (fails if REMOVE_KW or correct() drift)
    sv = correct(pad, inv_sur).data
    i0s = int(round((HOUR_START - pad.stats.starttime) * FS))
    need(envelope(sv[i0s:i0s + HOUR_N].astype(np.float64), FS).tobytes() == sur_vel_bytes, "shared correction does not reproduce the SUR envelope")
    # MBAR: correct the padded trace, then crop by native sample time
    v = correct(mb, inv)
    i0 = int(np.ceil(round((AXIS0 - mb.stats.starttime) * MB_FS, 9))); t0 = mb.stats.starttime + i0 / MB_FS
    need(t0 >= AXIS0 and t0 - AXIS0 < 1 / MB_FS and i0 == 24000, f"MBAR crop index {i0}")
    taper_s = TAPER * MB_PAD_N / MB_FS
    need(taper_s < i0 / MB_FS and taper_s < (MB_PAD_N - i0 - MB_N) / MB_FS, "MBAR time taper reaches the displayed hour")
    vel = v.data[i0:i0 + MB_N].astype(np.float64); cnt = mb.data[i0:i0 + MB_N]
    need(len(vel) == MB_N and np.all(np.isfinite(vel)), "MBAR crop")
    env = envelope(vel, MB_FS)
    loop = np.array([[vel[k * 40:(k + 1) * 40].min(), vel[k * 40:(k + 1) * 40].max()] for k in range(3600)]).astype("<f4")
    need(np.array_equal(loop, env), "MBAR envelope bins differ from the independent loop")
    need(np.all(np.isfinite(env)), "non-finite MBAR envelope")
    ip = int(np.argmax(np.abs(vel))); peak = float(np.abs(vel[ip]))
    sens_peak = float(np.abs(cnt - cnt.mean()).max() / s.value)
    runs = int(np.diff(np.flatnonzero(np.diff(np.r_[np.inf, cnt, np.inf]) != 0)).max())
    frac = float(np.abs(cnt).max() / 2 ** 23)
    # predictions (iasp91, USGS origins) relative to AXIS0 = 01:15:00.000 UTC, unrounded until stored
    model = TauPyModel("iasp91"); p = ev["properties"]; lon, lat, dep = ev["geometry"]["coordinates"]; ot = UTCDateTime(p["time"] / 1000)
    def geo(c):
        d, az, _ = gps2dist_azimuth(lat, lon, c.latitude, c.longitude); return d / 1000, kilometers2degrees(d / 1000), az
    def first(c, la, lo, dp, t, ph):
        d, _, _ = gps2dist_azimuth(la, lo, c.latitude, c.longitude)
        for a in model.get_travel_times(max(dp, 0.0), kilometers2degrees(d / 1000), phase_list=[ph]):
            if a.name == ph: return float(t + a.time - AXIS0)
    m67 = [f for f in seq["features"] if f["id"] == "us6000jlm1"]; need(len(m67) == 1, "M6.7 aftershock missing")
    qlon, qlat, qdep = m67[0]["geometry"]["coordinates"]; qt = UTCDateTime(m67[0]["properties"]["time"] / 1000)
    st_info, raw_marks = {}, {}
    for key, c in (("sur", cha_sur), ("mbar", cha)):
        km, deg, az = geo(c)
        raw_marks[key] = {"P": first(c, lat, lon, dep, ot, "P"), "S": first(c, lat, lon, dep, ot, "S"), "A": first(c, qlat, qlon, qdep, qt, "P"),
                          "R30": float(ot + km / 3.0 - AXIS0)}
        st_info[key] = (km, deg, az)
    # association check (records only; §6 parameters; predeclared rule)
    from obspy import Trace
    from obspy.signal.trigger import recursive_sta_lta, trigger_onset
    def assoc(x, fs, t0abs, pP):
        tr = Trace(x.copy()); tr.stats.sampling_rate = fs
        tr.filter("bandpass", freqmin=ASSOC["band_hz"][0], freqmax=ASSOC["band_hz"][1], corners=ASSOC["corners"], zerophase=ASSOC["zerophase"])
        cft = recursive_sta_lta(tr.data, int(ASSOC["sta_s"] * fs), int(ASSOC["lta_s"] * fs))
        on = [o for o in trigger_onset(cft, ASSOC["on"], ASSOC["off"]) if o[0] >= int(ASSOC["search_from_s"] * fs)]
        if not on: return {"result": "inconclusive", "reason": "no trigger"}
        near = min(on, key=lambda o: abs(t0abs + o[0] / fs - pP)); dt = t0abs + near[0] / fs - pP
        return {"_t": t0abs + near[0] / fs, "nearest_trigger_s": round(t0abs + near[0] / fs, 3), "trigger_minus_predicted_s": round(dt, 2), "peak": round(float(cft[near[0]:max(near[1], near[0] + 1)].max()), 2),
                "result": "consistent with the event (association only)" if abs(dt) <= ASSOC["rule_s"] else "inconclusive"}
    t0s = float(HOUR_START - AXIS0); t0m = float(t0 - AXIS0)
    a_s = assoc(sv[i0s:i0s + HOUR_N].astype(np.float64), FS, t0s, raw_marks["sur"]["P"]); a_m = assoc(vel, MB_FS, t0m, raw_marks["mbar"]["P"])
    cross = None
    if a_s["result"].startswith("consistent") and a_m["result"].startswith("consistent"):
        # R2 (GPT preview review): subtract the full-precision trigger times, then round once (240.374998 s -> 240.37 s)
        cross = {"observed_s": round(a_s["_t"] - a_m["_t"], 2), "predicted_P_s": round(raw_marks["sur"]["P"] - raw_marks["mbar"]["P"], 2)}
    for a_ in (a_s, a_m): a_.pop("_t", None)
    # ---- comparison JSON (loaded by signals-seismic-compare.js)
    mbar_vel = env.tobytes()
    LAB = {"P": "P (predicted)", "S": "S (predicted)", "A": "M6.7 aftershock P (predicted)"}
    def station(key, c, rate, t0rel, fname, fbytes, pk, pk_t, place, sensor):
        km, deg, az = st_info[key]
        return {"key": key, "id": SEED_ID if key == "sur" else MB_ID, "place": place, "sensor": sensor, "rate_hz": rate, "samples_per_bin": int(rate),
                "t0_s": round(t0rel, 6), "bins": 3600, "distance_km": round(km, 1), "distance_deg": round(deg, 2), "azimuth_deg": round(az, 1),
                "peak_um_s": round(pk * 1e6, 1), "peak_t_s": round(pk_t, 2), "file": [fname, len(fbytes), sha(fbytes)]}
    sur_vel = sv[i0s:i0s + HOUR_N]; isp = int(np.argmax(np.abs(sur_vel)))
    cmp_ = {"schema": "me-signals-seismic-compare-1", "axis": {"start_utc": str(AXIS0), "seconds": 3600},
            "event": {"id": ev["id"], "time": str(ot), "lat": lat, "lon": lon, "depth_km": dep, "mag": p["mag"], "magType": p["magType"]},
            "stations": [station("sur", cha_sur, FS, t0s, FILES["vel"], sur_vel_bytes, float(np.abs(sur_vel[isp])), t0s + isp / FS, "Sutherland, South Africa", "Streckeisen STS-1 (Metrozet E300), at the surface vault"),
                         station("mbar", cha, MB_FS, t0m, CFILES["mbar_vel"], mbar_vel, peak, t0m + ip / MB_FS, "Mbarara, Uganda", "Streckeisen STS-6, in a borehole 100 m down")],
            "marks": {k: [{"kind": kk, "label": LAB[kk], "t_s": round(raw_marks[k][kk], 2)} for kk in ("P", "S", "A")] for k in ("sur", "mbar")},
            "delays_s": {kk: round(raw_marks["sur"][kk] - raw_marks["mbar"][kk], 2) for kk in ("P", "S", "A", "R30")},
            "surface_3kms_s": {k: round(raw_marks[k]["R30"], 1) for k in ("sur", "mbar")},
            "overlap_from_s": {"sur": 23 * 60, "mbar": 19 * 60}}
    cbuf = (json.dumps(cmp_, separators=(",", ":"), ensure_ascii=False) + "\n").encode()
    cblobs = {"mbar_vel": mbar_vel, "compare": cbuf}
    cassets = {k: {"file": CFILES[k], "bytes": len(b), "sha256": sha(b)} for k, b in cblobs.items()}
    cassets["mbar_vel"].update({"dtype": "float32 little-endian", "shape": [3600, 2], "content": "min, max ground velocity (m/s) per 1 s of the processed MBAR recording (40 native samples per bin)"})
    msrc = {
        "contract": "docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md rev 2.1 (D1-D9); acquisition docs/concepts/SIGNALS-C5-ACQUISITION-RESULTS.md",
        "acquisition": {"waveform": "https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=MBAR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&nodata=404 (anonymous, 12 Dec 2026 14:52:41 GMT; dataselect 1.1.94)",
                        "response": "https://service.earthscope.org/fdsnws/station/1/query?net=II&sta=MBAR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&level=response&format=xml&nodata=404 (12 Dec 2026 14:52:54 GMT; station 1.1.61)"},
        "station": {"id": MB_ID, "site": "Mbarara, Uganda", "lat": cha.latitude, "lon": cha.longitude, "elev_m": cha.elevation, "depth_m": cha.depth,
                    "sensor": cha.sensor.description if cha.sensor else None, "datalogger": cha.data_logger.description if cha.data_logger else None,
                    "sensitivity_counts_per_m_s": s.value, "sensitivity_hz": s.frequency, "quality_indicator": mb.stats.mseed.dataquality},
        "records": {"count": mb_n, "samples": mb_cum, "boundary_rule": "each record starts within 1 us of the previous end"},
        "response_checks": {"stage_product_over_sensitivity": round(prod, 7), "evalresp_at_sensitivity_frequency": round(er, 7),
                            "velocity_minus3db_band_hz": [float(f"{band[0]:.4g}"), float(f"{band[-1]:.4g}")], "stages": len(cha.response.response_stages),
                            "fir_delay_correction_s": [[g.decimation_delay, g.decimation_correction] for g in fir], "note": "FIR delay and correction are metadata, not independently verified"},
        "processing": {"eps_s": round(eps, 6), "trimmed_before": trimmed,
                       "steps": "demean, linear detrend, 5% Hann taper (240 s each end), remove_response(" + ", ".join(f"{k}={v}" for k, v in REMOVE_KW.items()) + "), crop by native sample time",
                       "crop": [str(t0), i0, MB_N], "bins": "floor(n/40) = k: [t0 + k s, t0 + k + 1 s)", "sur_method_check": "byte-identical SUR envelope"},
        "measured": {"peak_um_s": round(peak * 1e6, 1), "peak_utc": str(t0 + ip / MB_FS), "sensitivity_only_peak_um_s": round(sens_peak * 1e6, 1),
                     "counts_min": int(cnt.min()), "counts_max": int(cnt.max()), "peak_fraction_of_assumed_24_bit_word": round(frac, 4), "longest_identical_run": runs},
        "association_records_only": {"rule": "§6 STA/LTA; nearest trigger within 10 s of predicted P = consistent, else inconclusive; not clock validation, not a pick",
                                     "sur": [a_s.get("trigger_minus_predicted_s"), a_s["result"]], "mbar": [a_m.get("trigger_minus_predicted_s"), a_m["result"]],
                                     "cross_station_s": [cross["observed_s"], cross["predicted_P_s"]] if cross else None},
        "assets": cassets,
        "limits": ["From about 01:34 UTC the MBAR record mixes mainshock and aftershock arrivals.",
                   "The recordings differ by distance, path, instrument, site and response, not distance alone."]}
    need(frac < 1 and runs < 10, "MBAR clipping indicators")
    block = {"files": {"sur": [FILES["vel"], len(sur_vel_bytes), sha(sur_vel_bytes)], "mbar": [CFILES["mbar_vel"], len(mbar_vel), sha(mbar_vel)], "cmp": [CFILES["compare"], len(cbuf), sha(cbuf)]}}
    return cblobs, msrc, block

def onesided(Z, n):
    P = np.abs(Z) ** 2
    if BREAK != "missing-psd-factor":
        P = P.copy(); P[1:-1 if n % 2 == 0 else None] *= 2.0
    return P

def build(out):
    raw = load()
    pad = strict_trace(raw["padded"], PAD_START, PAD_N)
    hour = strict_trace(raw["hour"], HOUR_START, HOUR_N)
    inv, cha = strict_inventory(raw["padded_xml"], pad)
    strict_inventory(raw["hour_xml"], hour)
    def strip(b): import re; return re.sub(rb"<Created>[^<]*</Created>|<ModuleURI>[^<]*</ModuleURI>", b"", b)
    need(strip(raw["padded_xml"]) == strip(raw["hour_xml"]), "padded and retained StationXML differ beyond Created/ModuleURI")
    i0 = int(round((HOUR_START - PAD_START) * FS))
    need(i0 == 12000 and abs(PAD_START + i0 / FS - HOUR_START) < 1e-6, "crop index does not land on the retained first sample")
    counts = pad.data[i0:i0 + HOUR_N]
    need(np.array_equal(counts, hour.data), "cropped padded samples differ from the retained hour")
    # correct the padded trace first, then crop
    v = pad.copy(); v.detrend("demean"); v.detrend("linear"); v.taper(TAPER, type="hann")
    need(TAPER * PAD_N / FS < i0 / FS and TAPER * PAD_N / FS < (PAD_N - i0 - HOUR_N) / FS, "time taper reaches the displayed hour")
    v.remove_response(inventory=inv, output="VEL", pre_filt=PRE, water_level=None, zero_mean=False, taper=False)
    vel = v.data[i0:i0 + HOUR_N].astype(np.float64)
    need(np.all(np.isfinite(vel)), "non-finite corrected samples")
    # comparison with the retained-hour processing (reported, not used)
    h = hour.copy(); h.detrend("demean"); h.detrend("linear"); h.taper(TAPER, type="hann")
    h.remove_response(inventory=read_inventory(io.BytesIO(raw["hour_xml"])), output="VEL", pre_filt=PRE, water_level=None, zero_mean=False, taper=False)
    t = np.arange(HOUR_N) / FS; dv = vel - h.data
    rel = lambda m: float(np.sqrt(np.mean(dv[m] ** 2)) / np.sqrt(np.mean(h.data[m] ** 2)))
    comparison = {"central_samples_equal": True, "crop_first_sample": str(HOUR_START), "crop_samples": HOUR_N,
                  "padded_taper_s_each_end": TAPER * PAD_N / FS, "retained_hour_taper_s_each_end": TAPER * HOUR_N / FS,
                  "vel_rms_difference_over_rms": {"first_180_s": round(rel(t < 180), 4), "interior_180_3420_s": float(f"{rel((t >= 180) & (t < 3420)):.3g}"), "last_180_s": round(rel(t >= 3420), 4)},
                  "vel_peak_padded_m_s": float(f"{np.abs(vel).max():.6g}"), "vel_peak_retained_hour_m_s": float(f"{np.abs(h.data).max():.6g}")}
    # ---- waveform envelopes
    vv = vel.reshape(-1, int(FS)); vmm = np.stack([vv.min(1), vv.max(1)], 1).astype("<f4")
    cc = counts.astype(np.int64).reshape(-1, int(FS)); cmm = np.stack([cc.min(1), cc.max(1)], 1).astype("<i4")
    need(np.all(np.isfinite(vmm)), "non-finite envelope")
    # ---- spectrogram (one-sided PSD), checks
    w = signal.get_window("hann", NPS)
    f, tc, Z = signal.stft(vel, fs=FS, window=w, nperseg=NPS, noverlap=NPS - HOP, detrend=False, boundary=None, padded=False, return_onesided=True, scaling="psd")
    P = onesided(Z, NPS); df = f[1] - f[0]
    ms = np.array([((vel[i:i + NPS] * w) ** 2).sum() / (w ** 2).sum() for i in range(0, HOUR_N - NPS + 1, HOP)])
    parseval = float(np.max(np.abs(P.sum(axis=0) * df / ms - 1)))
    M = []
    for i in range(0, HOUR_N - NPS + 1, HOP):
        X = np.fft.rfft(vel[i:i + NPS] * w); q = np.abs(X) ** 2 / (FS * (w ** 2).sum()); q[1:-1] *= 2; M.append(q)
    M = np.array(M).T; indep = float(np.max(np.abs(P[M > 0] / M[M > 0] - 1)))
    need(parseval < 1e-9 and indep < 1e-9, f"PSD normalisation check failed (Parseval {parseval:.3g}, independent {indep:.3g})")
    rows = np.flatnonzero((f >= PRE[1]) & (f <= PRE[2]) & (f > 0))
    dB = 10 * np.log10(np.maximum(P[rows], 1e-300))
    need(np.all(np.isfinite(dB)), "non-finite PSD")
    code = np.clip(np.round(1 + (dB - LO_DB) / (HI_DB - LO_DB) * 253), 1, 254).astype(np.uint8)
    code[dB < LO_DB] = 0; code[dB > HI_DB] = 255
    grid = code[::-1]                       # row 0 = highest frequency
    gbuf = io.BytesIO(); Image.fromarray(grid, mode="L").save(gbuf, format="PNG", optimize=True)
    # ---- spectra (Welch, one-sided)
    spectra = {}
    for k, (s0, s1, label) in WIN.items():
        a = int(round((UTCDateTime(s0) - HOUR_START) * FS)); b = int(round((UTCDateTime(s1) - HOUR_START) * FS))
        seg = vel[max(0, a):b]
        ff, PP = signal.welch(seg, fs=FS, window="hann", nperseg=NPS, noverlap=NPS // 2, detrend="linear", scaling="density")
        mm = []
        for i in range(0, len(seg) - NPS + 1, NPS // 2):
            s = signal.detrend(seg[i:i + NPS], type="linear"); X = np.fft.rfft(s * w); q = np.abs(X) ** 2 / (FS * (w ** 2).sum()); q[1:-1] *= 2; mm.append(q)
        mm = np.mean(mm, axis=0); keep = (ff > 0) & (ff <= PRE[2])
        need(float(np.max(np.abs(PP[keep] / mm[keep] - 1))) < 1e-9, f"Welch cross-check failed for {k}")
        spectra[k] = {"label": label, "t0": str(HOUR_START + max(0, a) / FS), "t1": str(HOUR_START + (b - 1) / FS), "segments": len(range(0, len(seg) - NPS + 1, NPS // 2)),
                      "k0": int(np.flatnonzero(keep)[0]), "db": [round(float(x), 2) for x in 10 * np.log10(PP[keep])]}
    # ---- event, arrivals
    ev = json.loads(raw["event"]); seq = json.loads(raw["sequence"])
    need(ev["id"] == "us6000jllz" and len(seq["features"]) == 8, "unexpected event files")
    model = TauPyModel("iasp91")
    def pred(lat, lon, dep, t0, ph):
        d, _, _ = gps2dist_azimuth(lat, lon, cha.latitude, cha.longitude); deg = kilometers2degrees(d / 1000)
        out = {}
        for a in model.get_travel_times(max(dep, 0.0), deg, phase_list=list(ph)): out.setdefault(a.name, round(float(t0 + a.time - HOUR_START), 2))
        return round(d / 1000, 1), round(deg, 2), out
    p = ev["properties"]; lon, lat, dep = ev["geometry"]["coordinates"]; t0 = UTCDateTime(p["time"] / 1000)
    dist, deg, arr = pred(lat, lon, dep, t0, ("P", "S"))
    marks = [{"kind": "P", "label": "P, M7.8 (predicted)", "t": arr["P"], "event": ev["id"]}, {"kind": "S", "label": "S, M7.8 (predicted)", "t": arr["S"], "event": ev["id"]}]
    after = []
    for ftr in sorted(seq["features"], key=lambda q: q["properties"]["time"])[1:]:
        q = ftr["properties"]; qlon, qlat, qdep = ftr["geometry"]["coordinates"]; qt = UTCDateTime(q["time"] / 1000)
        _, _, qa = pred(qlat, qlon, qdep, qt, ("P",))
        if 0 <= qa["P"] <= HOUR_N / FS:
            after.append({"id": ftr["id"], "time": str(qt), "mag": q["mag"], "magType": q["magType"], "p_t": qa["P"]})
    m67 = [a for a in after if a["id"] == "us6000jlm1"]
    need(len(m67) == 1, "M6.7 aftershock missing from the window")
    marks.append({"kind": "A", "label": "P, M6.7 aftershock (predicted)", "t": m67[0]["p_t"], "event": "us6000jlm1"})
    # ---- per-minute summaries (text fallback; checked by the page against the assets)
    wsum = []
    for mnt in range(60):
        seg = vel[mnt * 1200:(mnt + 1) * 1200]; i = int(np.argmax(np.abs(seg)))
        wsum.append([round(float(np.abs(seg[i]) * 1e6), 3), round(mnt * 60 + i / FS, 2)])
    gsum = []; dBg = dB[::-1]                 # same orientation as the grid (row 0 = highest frequency)
    for mnt in range(60):
        cols = [c for c in range(len(tc)) if mnt * 60 <= tc[c] < (mnt + 1) * 60]
        if not cols: gsum.append([-1, -1, -1, None]); continue
        best = None
        for c in cols:                        # earliest column first, then highest row: strict > keeps the first of exact ties
            for r in range(dBg.shape[0]):
                if best is None or dBg[r, c] > best[2]: best = (r, c, dBg[r, c])
        r, c, v = best
        gsum.append([int(r), int(c), int(grid[r, c]), round(float(v), 1)])
    # ---- audio
    def audio(y, rate, name):
        need(np.all(np.isfinite(y)), f"{name}: non-finite audio")
        buf = io.BytesIO(); sf.write(buf, y, rate, subtype="PCM_16", format="FLAC"); b = buf.getvalue()
        back, r2 = sf.read(io.BytesIO(b), dtype="float64")
        exp = np.clip(np.round(y * 32768), -32768, 32767)
        need(r2 == rate, f"{name}: decoded rate {r2} != {rate}")
        need(len(back) == len(y), f"{name}: decoded sample count")
        need(np.array_equal(np.round(back * 32768), exp), f"{name}: decoded PCM differs from the expected PCM")
        need(float(np.max(np.abs(back - y))) * 32768 <= 0.5 + 1e-9, f"{name}: quantisation error above 0.5 LSB")
        need(not np.any((np.round(y * 32768) > 32767) | (np.round(y * 32768) < -32768)), f"{name}: clipped samples")
        return b
    g_full = 10 ** (-1 / 20) / float(np.abs(vel).max())
    a_full = audio(vel * g_full, int(FS * SPEED), "full audio")
    e0 = int(round((P_EXCERPT[0] - HOUR_START) * FS)); seg = vel[e0:e0 + P_EXCERPT[1]]
    need(e0 == 16400 and len(seg) == P_EXCERPT[1], "P excerpt bounds")
    g_exc = 10 ** (-1 / 20) / float(np.abs(seg).max())
    a_exc = audio(seg * g_exc, int(FS * SPEED), "P excerpt")
    lv = lambda s0, s1: round(float(20 * np.log10(np.sqrt(np.mean((vel * g_full)[int((UTCDateTime(s0) - HOUR_START) * FS):int((UTCDateTime(s1) - HOUR_START) * FS)] ** 2)))), 1)
    # ---- data JSON (loaded by the page)
    data = {"schema": "me-signals-seismic-data-1", "observation": "sig-06-ii-sur-00-bhz-20230206T011500Z-3600s",
            "first_sample_utc": str(HOUR_START), "samples": HOUR_N, "rate_hz": FS, "seconds": HOUR_N / FS,
            "event": {"id": ev["id"], "time": str(t0), "lat": lat, "lon": lon, "depth_km": dep, "mag": p["mag"], "magType": p["magType"], "distance_km": dist, "distance_deg": deg},
            "marks": marks, "aftershocks_in_window": after,
            "grid": {"rows": int(len(rows)), "cols": int(len(tc)), "k0": int(rows[0]), "df": float(df), "c0": float(tc[0]), "cell": HOP / FS, "window_s": NPS / FS,
                     "lo_db": LO_DB, "hi_db": HI_DB, "codes": {"0": "below", "1-254": "linear", "255": "above"},
                     "f_edges": [float((rows[0] - 0.5) * df), float((rows[-1] + 0.5) * df)], "unity": [PRE[1], PRE[2]]},
            "spectra": {"df": float(df), "windows": spectra},
            "summary_wave": wsum, "summary_grid": gsum,
            "audio": {"speed": SPEED, "rate_hz": int(FS * SPEED), "full": {"seconds": HOUR_N / FS / SPEED, "gain_db_fs_per_1_m_s": round(20 * np.log10(g_full), 3)},
                      "excerpt": {"first_sample_utc": str(HOUR_START + e0 / FS), "offset_s": e0 / FS, "samples": P_EXCERPT[1], "seconds": P_EXCERPT[1] / FS / SPEED,
                                  "gain_db_fs_per_1_m_s": round(20 * np.log10(g_exc), 3), "gain_vs_full_db": round(20 * np.log10(g_exc / g_full), 2)},
                      "levels_full_dbfs_rms": {"before_p": lv(*WIN["before_p"][:2]), "p_to_s": lv(*WIN["p_to_s"][:2]), "surface": lv(*WIN["surface"][:2])}},
            "peaks_processed": {"vel_um_s": round(float(np.abs(vel).max() * 1e6), 1), "vel_t": round(float(np.argmax(np.abs(vel)) / FS), 2)}}
    dbuf = (json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n").encode()
    blobs = {"vel": vmm.tobytes(), "counts": cmm.tobytes(), "grid": gbuf.getvalue(), "data": dbuf, "audio": a_full, "pexc": a_exc}
    # decoded-grid code hash for the page (row-major, row 0 = highest)
    codes_sha = sha(grid.tobytes())
    assets = {k: {"file": FILES[k], "bytes": len(b), "sha256": sha(b)} for k, b in blobs.items()}
    assets["vel"].update({"dtype": "float32 little-endian", "shape": [HOUR_N // int(FS), 2], "content": "min, max ground velocity (m/s) per 1 s of the processed recording"})
    assets["counts"].update({"dtype": "int32 little-endian", "shape": [HOUR_N // int(FS), 2], "content": "min, max raw digitiser counts per 1 s"})
    assets["grid"].update({"dtype": "8-bit greyscale PNG", "shape": [int(len(rows)), int(len(tc))], "decoded_codes_sha256": codes_sha})
    assets["audio"].update({"rate_hz": int(FS * SPEED), "samples": HOUR_N, "seconds": HOUR_N / FS / SPEED})
    assets["pexc"].update({"rate_hz": int(FS * SPEED), "samples": P_EXCERPT[1], "seconds": P_EXCERPT[1] / FS / SPEED})
    source = {
        "schema": "me-signals-seismic-source-1", "built_by": "phase1/signals/build_seismic.py",
        "environment": {"python": sys.version.split()[0], "obspy": obspy.__version__, "numpy": np.__version__, "scipy": scipy.__version__, "soundfile": sf.__version__, "libsndfile": sf.__libsndfile_version__, "pillow": PIL.__version__},
        "inputs": {k: {"file": n, "bytes": b, "sha256": h} for k, (n, b, h) in PIN.items()},
        "acquisition": {"waveform": "https://service.earthscope.org/fdsnws/dataselect/1/query?net=II&sta=SUR&loc=00&cha=BHZ&starttime=2023-02-06T01:05:00&endtime=2023-02-06T02:25:00&nodata=404 (anonymous, retrieved 2 Dec 2026 11:19:50 UTC)",
                        "response": "https://service.earthscope.org/fdsnws/station/1/query?...&level=response (retrieved 2 Dec 2026)", "event": "https://earthquake.usgs.gov/fdsnws/event/1/query?eventid=us6000jllz&format=geojson"},
        "station": {"id": SEED_ID, "site": "Sutherland, South Africa", "lat": cha.latitude, "lon": cha.longitude, "elev_m": cha.elevation, "depth_m": cha.depth,
                    "sensor": cha.sensor.description if cha.sensor else None, "sensitivity_counts_per_m_s": cha.response.instrument_sensitivity.value, "sensitivity_hz": cha.response.instrument_sensitivity.frequency,
                    "quality_indicator": pad.stats.mseed.dataquality},
        "processing": {"steps": "demean, linear detrend, 5% Hann time taper on the padded 80 min, ObsPy remove_response to velocity (no water level), crop to 01:15:00.019536 + 72,000 samples by sample time",
                       "pre_filt_hz": PRE, "zones": {"rejected": "<0.004 and 9.5-10 Hz", "transition": "0.004-0.008 and 8-9.5 Hz", "unity": "0.008-8 Hz"},
                       "spectrogram": {"nperseg": NPS, "hop": HOP, "window": "hann", "scaling": "one-sided PSD (interior bins doubled)", "rows": "bins with centres in 0.008-8 Hz", "parseval_max_rel_err": parseval, "independent_rfft_max_rel_err": indep},
                       "spectra": "Welch, Hann 2048, 50% overlap, linear detrend, one-sided; cross-checked against a manual average"},
        "padded_comparison": comparison,
        "assets": assets,
        "rights": {"waveform": "CC BY 4.0 (EarthScope licence for NSF facility data; no network-specific licence found for II)", "citation": "EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. https://doi.org/10.7914/SN/II",
                   "acknowledgement": "Data were accessed from the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260).", "operator_history": "GSN code II operated by UCSD/Project IDA until September 2024, then EarthScope",
                   "event": "U.S. Geological Survey, ComCat (US Government work)", "changes": "response removal, band-limiting, 1 s min/max envelopes, spectrogram and spectra, peak normalisation and 800x speed-up of audio"},
        "limits": ["Absolute UTC accuracy not independently established; timing quality 100 and clock-locked are reported metadata.",
                   "Predicted arrivals are iasp91 model times from USGS origins, not picks; aftershock association is tentative.",
                   "From about 01:38 UTC the record mixes mainshock and aftershock arrivals.",
                   "Peaks are of the processed (0.008-8 Hz) recording, not total or permanent ground motion; magnitude is not station amplitude.",
                   "No evidence of clipping in these checks; the digitiser full scale is not documented in the metadata."]}
    cblobs, msrc, cblock = build_compare(raw, pad, inv, cha, blobs["vel"], ev, seq)   # C5 (adds files; SUR derivatives unchanged)
    source["mbar"] = msrc
    sbuf = (json.dumps(source, indent=1, ensure_ascii=False) + "\n").encode()
    os.makedirs(out, exist_ok=True)
    for k, b in blobs.items(): open(os.path.join(out, FILES[k]), "wb").write(b)
    for k, b in cblobs.items(): open(os.path.join(out, CFILES[k]), "wb").write(b)
    open(os.path.join(out, "SOURCE.json"), "wb").write(sbuf)
    block = {"files": {k: [FILES[k], assets[k]["bytes"], assets[k]["sha256"]] for k in FILES}, "codes_sha256": codes_sha,
             "rows": int(len(rows)), "cols": int(len(tc))}
    return block, data, source, cblock

def module_block(block):
    return "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END BUILDER DATA */"

def main():
    args = sys.argv[1:]
    if not args: fail(__doc__)
    out = args[0]
    if "--check" in args:
        tmp = tempfile.mkdtemp()
        try:
            block, _, _, cblock = build(tmp)
            names = sorted(os.listdir(tmp)); have = sorted(x for x in os.listdir(out))
            need(names == have, f"asset list differs: built {names} vs {have}")
            for n in names: need(open(os.path.join(tmp, n), "rb").read() == open(os.path.join(out, n), "rb").read(), f"{n} differs from the committed asset")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(module_block(block) in js, "module builder block differs")
            if "--compare-module" in args:
                js = open(args[args.index("--compare-module") + 1], encoding="utf-8").read()
                need(module_block(cblock) in js, "comparison module builder block differs")
            print("build_seismic --check: OK", len(names), "files byte-identical")
        finally:
            shutil.rmtree(tmp)
        return
    block, data, source, cblock = build(out)
    for flag, blk in (("--stamp-module", block), ("--stamp-compare", cblock)):
        if flag in args:
            p = args[args.index(flag) + 1]; js = open(p, encoding="utf-8").read()
            a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
            open(p, "w", encoding="utf-8").write(js[:a] + module_block(blk) + js[b:])
    print(json.dumps({"mbar": {k: source["mbar"][k] for k in ("processing", "measured", "association_records_only", "assets")}}, indent=1, default=str))
    print(json.dumps({"assets": {k: v["bytes"] for k, v in source["assets"].items()}, "comparison": source["padded_comparison"],
                      "audio": data["audio"], "peaks": data["peaks_processed"], "grid": {"rows": data["grid"]["rows"], "cols": data["grid"]["cols"]}}, indent=1))

if __name__ == "__main__":
    main()
