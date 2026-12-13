"""SIGNALS C6 (§6 Earth's normal modes): build the three served data files from the reviewed results only.

Chad's Approve line (13 Dec 2026): "Approve: C6 preview preparation from 7f74e26804aef1177c0499323222da0a0670818d."
Nothing is retuned: the spectra are the reviewed float64 arrays (GPT's spectra recheck, raw payload hashes pinned below),
cast once to float32; the seven test rows are copied verbatim from the reviewed real-run result (file hash pinned); the
bands come from the frozen c6-mode-bands.json (hash pinned). The only new derivative is the five-day envelope, made with
the reviewed c6_process.corrected_acceleration (same function, same options) on the verified event assembly.

Usage (Claude Science environment c6-obspy: ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1):
  python3 build_seismic_modes.py <private_dir> --write     # writes assets/signals/seismic-modes/ (three files and SOURCE.json)
  python3 build_seismic_modes.py <private_dir> --check     # rebuilds in memory; exit 0 only if every served byte equals
<private_dir> holds assembled-event-int32le.bin, the StationXML c6-06, c6-spectrum-event.npy, c6-spectrum-background.npy
(private; outside Git). Exit 2 on any failed pin or check.
"""
import hashlib, json, os, struct, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
OUT = os.path.join(ROOT, "assets", "signals", "seismic-modes")   # own folder: §6 and C5 files and SOURCE.json untouched
sys.path.insert(0, HERE)

STEM = "sur-lhz-20110311T1200-"
F_SPEC, F_ENV, F_JSON = STEM + "modes-spectra-f32-R1.bin", STEM + "acc-minmax-10min-R1.f32", STEM + "modes-R1.json"
PINS = {
    "assembled-event-int32le.bin": "f005fd675fbf26d03cfb06716590529cca7d07c124563a5e17cd18832eb1b64a",
    "c6-06-II.SUR.00.LHZ.2011-03-03T120000-2011-03-16T115959.response.xml": "db78aafce399c577ea26a063a7384156b6436fda579b413ece68eac546318d55",
    "c6-spectrum-event.npy": "a334ccef51f5f73a0d7a5892c0b76cfef8ffb96324c22f397146a2f3ad8d2f61",
    "c6-spectrum-background.npy": "647aa4e81b8213f81d0c0afee95058290e6c1f7fc0228270d68510128602d16b",
}
PAYLOAD = {"event": "6471f01fdb5865c1e31b1882703810db44f05f63c7182cfc0d4fc37aceb44092",
           "background": "54db28dd593f0ac0d314881c6f6d578901955a00e37951a830708fe3fa8abae6"}
REPO_PINS = {
    "reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json": "4c9d1f83fe1c9fb13259fef4854cc4440d786a1d7ccd0bc7e8cd8c542314920d",
    "phase1/signals/c6-mode-bands.json": "4d8086139b6e5616fbc10c6c731f9b3b281c951e13b2ecd24a4091741cb8db30",
    "phase1/signals/c6-input-provenance.json": "5edfc842fba5ada09422b15ba2b51419bee3843225796a951a57a2b4484c579b",
    "phase1/signals/c6_process.py": "c31b26985dfb8124f748920fa975081d85a802b1982adb07898f89641b7a4b61",
}
N, NFFT, K0, NPTS, BIN = 432000, 4 * 432000, 329, 1832, 600           # grid: f_k = (K0 + k) / NFFT Hz, k = 0..1831
START = "2011-03-11T12:00:00.069500Z"
AFTERSHOCK = ("2011-03-12T01:47:15Z", 13 * 3600 + 47 * 60 + 15 - 0.0695, "M6.5 aftershock, 12 Mar 01:47 UTC")  # USGS ComCat (assessment evidence)
NICK = {"0S2": "football mode", "0S0": "breathing mode"}
TEXT = {
 "legend": "Shaded: <b>search bands</b> fixed from published measurements before the data were downloaded. Green: the frozen test found an enhanced peak consistent with the band; grey: not established by this test. Thin lines: published reference frequencies (REM1D); dotted: reference only, not tested. Band names name search regions, not identifications.",
 "notes": [
  "One station, one 120-hour window, one vertical channel: no estimate of Earth’s structure, splitting or decay.",
  "A pass is an enhanced peak consistent with the band, not a unique identification or a significance level; “not established by this test” does not mean absent.",
  "The ₃S₁ band also contains ₁S₃, so it is labelled only as an ambiguous region (the singlet range shown is ₃S₁’s).",
  "Peaks are broadened by decay, the window and splitting, and read on the display grid. Amplitudes depend on the source, Sutherland’s position, the instrument and local noise.",
  "The week before is not quiet (magnitude 6.3–6.5 earthquakes, 6–7 March), and modes are always present at a low level: a comparison, not a silent baseline.",
  "A past earthquake, not a forecast. Nothing modelled is drawn as observed. No sound.",
  "Response removed to acceleration; Hann window; ×4 zero-padded Fourier transform; nm/s² (window-averaged for decaying signals)."
 ],
 "env_title": "vertical acceleration, instrument response removed, about 0.15–2 mHz; lowest and highest in each 10 minutes",
 "spec_title": "how strongly each slow frequency is present over 120 hours: white = after the earthquake, 11–16 March; blue = 3–8 March, a week earlier, for comparison",
 "env_note": "Starts 6 h 14 min after the earthquake (05:46:24 UTC, 11 March), after the largest early aftershocks and surface waves. Dashed: M6.5 aftershock, 12 Mar 01:47 UTC. Ticks at 12:00 UTC. The processing tapers both ends to zero (about 3 hours each).",
 "caption": "The frozen test, all seven bands: a pass needs ≥ 10 dB above the week before and ≥ 15 dB above the nearby spectrum. Frequencies in mHz.",
 "aria_env": "Five days of ground acceleration at Sutherland from 11 March 2011 12:00 UTC; the dashed line marks the magnitude 6.5 aftershock of 12 March, 01:47 UTC",
 "aria_spec": "Amplitude spectrum, 0.2 to 1.2 millihertz, after the earthquake and a week before, with seven shaded search bands; use the arrow keys to move the readout"
}  # page wording carried in the pinned JSON (module size cap); reviewed with the preview
REF_ONLY = [["0S5", 0.84001], ["1S3", 0.93997], ["0S6", 1.03758]]      # REM1D f_obs: reference lines only (assessment §4.3)


class Fail(Exception):
    pass


def sha(b):
    return hashlib.sha256(b).hexdigest()


def need(cond, msg):
    if not cond:
        raise Fail(msg)


def build(src):
    files = {}
    for name, h in PINS.items():
        b = open(os.path.join(src, name), "rb").read(); need(sha(b) == h, f"private input {name} does not match its pin"); files[name] = b
    repo = {}
    for rel, h in REPO_PINS.items():
        b = open(os.path.join(ROOT, rel), "rb").read(); need(sha(b) == h, f"{rel} does not match its pin"); repo[rel] = b
    run = json.loads(repo["reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json"])
    bands = json.loads(repo["phase1/signals/c6-mode-bands.json"])
    prov = json.loads(repo["phase1/signals/c6-input-provenance.json"])
    need(run["result"] == "complete" and len(run["peak_test"]) == 7, "the reviewed result is not complete")

    # 1. reviewed spectra: check container and payload, the grid, then cast once to float32
    S = {}
    for w in ("event", "background"):
        a = np.load(os.path.join(src, f"c6-spectrum-{w}.npy"))
        need(a.dtype == np.dtype("<f8") and a.shape == (2, NPTS), f"{w} spectrum: unexpected shape")
        need(sha(np.ascontiguousarray(a).tobytes()) == PAYLOAD[w], f"{w} spectrum payload differs from the reviewed hash")
        need(np.array_equal(a[0], np.fft.rfftfreq(NFFT, 1.0)[K0:K0 + NPTS]), f"{w} spectrum: frequency row is not the 4N grid from index {K0}")
        S[w] = a
    need(np.array_equal(S["event"][0], S["background"][0]), "frequency rows differ")
    f = S["event"][0]
    A32 = {w: S[w][1].astype("<f4") for w in S}
    need(all(np.all(np.isfinite(A32[w])) and np.all(A32[w] > 0) for w in A32), "float32 spectra not finite and positive")
    spec = A32["event"].tobytes() + A32["background"].tobytes()

    # 2. the seven reviewed rows, and the same frozen test on the float32 values (labels and peaks must not change)
    import c6_process as cp
    rows64 = cp.consistency_test(f, S["event"][1], S["background"][1], bands)
    rows32 = cp.consistency_test(f, A32["event"].astype(np.float64), A32["background"].astype(np.float64), bands)
    dmax = 0.0
    for r, a, b in zip(run["peak_test"], rows64, rows32):
        need(r["band"] == a["band"] == b["band"] and r["label"] == a["label"] == b["label"], f"{r['band']}: label differs")
        need(r["peak_mHz"] == a["peak_mHz"] == b["peak_mHz"], f"{r['band']}: peak differs")
        need(r["C1_dB"] == a["C1_dB"] and r["C2_dB"] == a["C2_dB"] and r["peak_nm_s2"] == a["peak_nm_s2"], f"{r['band']}: reviewed values not reproduced")
        dmax = max(dmax, abs(b["C1_dB"] - a["C1_dB"]), abs(b["C2_dB"] - a["C2_dB"]))
    need(dmax < 1e-4, f"float32 changes a decibel value by {dmax}")

    # 3. envelope: reviewed corrected_acceleration on the verified event assembly; 720 ten-minute bins of min/max (nm/s^2)
    from obspy import read_inventory
    import tempfile
    with tempfile.NamedTemporaryFile(suffix=".xml") as t:
        t.write(files[list(PINS)[1]]); t.flush(); inv = read_inventory(t.name)
    counts = np.frombuffer(files["assembled-event-int32le.bin"], dtype="<i4")
    need(counts.size == N, "event assembly is not 432,000 samples")
    acc = cp.corrected_acceleration(counts, inv, START) * 1e9
    need(np.all(np.isfinite(acc)), "corrected acceleration not finite")
    blk = acc.reshape(N // BIN, BIN)
    env = np.empty(2 * (N // BIN), dtype="<f4"); env[0::2] = blk.min(1); env[1::2] = blk.max(1)
    envb = env.tobytes()
    # independent cross-check: the same series through the reviewed spectrum step equals the reviewed event spectrum
    fx, Ax = cp.spectrum(acc / 1e9)
    sdiff = float(np.max(np.abs(Ax - S["event"][1]) / S["event"][1]))
    need(np.array_equal(fx, f) and sdiff < 1e-9, f"envelope series does not reproduce the reviewed spectrum (max rel {sdiff})")

    # 4. JSON (unrounded reviewed values; display rounding happens only in the page)
    B = bands["bands"]
    out = {
        "schema": "me-signals-seismic-modes-1",
        "event": {"name": "2011 Tohoku earthquake", "usgs": "official20110311054624120_30", "origin": "2011-03-11T05:46:24.120Z", "mw": 9.1},
        "station": {"id": "II.SUR.00.LHZ", "place": "Sutherland, Northern Cape, South Africa", "sensor": "STS-1 vertical seismometer (Metrozet E300)", "rate_hz": 1},
        "windows": {"event": ["2011-03-11T12:00:00Z", "2011-03-16T12:00:00Z"], "background": ["2011-03-03T12:00:00Z", "2011-03-08T12:00:00Z"],
                    "samples": N, "phase_s": 0.0695, "origin_before_start_s": round(6 * 3600 + 13 * 60 + 35.9495, 4)},
        "grid": {"k0": K0, "nfft": NFFT, "points": NPTS, "df_hz": 1 / NFFT},
        "envelope": {"bins": N // BIN, "bin_s": BIN, "units": "nm/s^2",
                     "aftershock": {"utc": AFTERSHOCK[0], "t_s": AFTERSHOCK[1], "label": AFTERSHOCK[2]}},
        "units": "nm/s^2 (Fourier amplitude, product-window normalised: window-average for decaying signals)",
        "test": {"C1_dB": 10.0, "C2_dB": 15.0, "flank_mHz": 0.025},
        "bands": [{"id": b["id"], "label": b["label"], "nick": NICK.get(b["id"], ""), "lo_mHz": b["band_lo_mHz"], "hi_mHz": b["band_hi_mHz"],
                   "singlets_mHz": [min(b["published_singlets_mHz"]), max(b["published_singlets_mHz"])], "rem1d_mHz": b["rem1d_fobs_mHz"],
                   "peak_mHz": r["peak_mHz"], "peak_nm_s2": r["peak_nm_s2"], "C1_dB": r["C1_dB"], "C2_dB": r["C2_dB"], "result": r["label"],
                   "pass": r["label"].startswith("enhanced peak consistent with")} for b, r in zip(B, run["peak_test"])],
        "ref_only": REF_ONLY,
        "provenance": {"event": prov["windows"]["event"]["originals"] + "; " + prov["windows"]["event"]["repairs"],
                       "background": prov["windows"]["background"]["originals"] + "; " + prov["windows"]["background"]["repairs"],
                       "response": "StationXML fetched once"},
        "text": TEXT,
        "files": {"spectra": [F_SPEC, len(spec), sha(spec)], "envelope": [F_ENV, len(envb), sha(envb)]},
    }
    need(out["bands"][-1]["id"] == "3S1" and out["bands"][-1]["label"].startswith("3S1 / 1S3"), "ambiguous region row missing")
    js = (json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n").encode()

    source = {
        "schema": "me-signals-source-seismic-modes-1",
        "built_by": "phase1/signals/build_seismic_modes.py (rebuilds every file byte for byte with --check)",
        "contract": "docs/concepts/SIGNALS-C6-NORMAL-MODES-ASSESSMENT.md rev 2.1; reviews/2026-12-13-signals-c6-real-run.md (GPT PASS)",
        "environment": {"python": "3.13.18 (environment record)", "obspy": "1.5.2", "numpy": "2.5.3", "scipy": "1.18.1"},
        "acquisition": {"route": "EarthScope fdsnws-dataselect/station, anonymous, all HTTP 200",
                        "when": "13 Dec 2026, 13:23-13:24 UTC (16 requests) and 14:19-14:20 UTC (10 boundary repairs)",
                        "provenance": out["provenance"], "private": "originals, assemblies and float64 spectra outside Git"},
        "station": {"id": "II.SUR.00.LHZ", "sensor": "STS-1 with Metrozet E300", "rate_hz": 1, "sensitivity_counts_per_m_s": 5630200000.0, "sensitivity_hz": 0.05, "response_epoch": ["2010-06-25T08:00:00Z", "2020-08-12T14:59:59Z"]},
        "event": out["event"], "windows": out["windows"],
        "processing": "linear detrend; remove_response(output=ACC, pre_filt=0.1/0.15/2/2.5 mHz, water_level=None, zero_mean=False, taper=True, taper_fraction=0.05 [2.5 % each end]); periodic Hann; rfft zero-padded to 4N; amplitude 2|X|/sum(taper*Hann) in nm/s^2; envelope: same corrected series, min/max per 600 samples; served as float32",
        "test": "frozen before acquisition (phase1/signals/c6-mode-bands.json): peak in band; C1 >= 10 dB vs background at the peak; C2 >= 15 dB vs flank median (25 uHz each side, other bands excluded)",
        "result": "5 of 7 bands: enhanced peak consistent with 0S2, 0S3, 0S4, 0S0 and the 3S1/1S3 region (ambiguous); 2S1 and 1S2 not established by this test",
        "references": ["Ding & Shen (2013), Annals of Geophysics 56(5) S0563, doi:10.4401/ag-6400 (band singlets)", "REM1D: Moulik & Ekstrom (2025), doi:10.5281/zenodo.8407693, CC BY 4.0 (reference lines)", "USGS ComCat"],
        "assets": {n: [len(b), sha(b)] for n, b in ((F_JSON, js), (F_SPEC, spec), (F_ENV, envb))},
        "rights": "EarthScope Consortium (1986), Global Seismograph Network - II, doi:10.7914/SN/II; NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260); CC BY 4.0; changed by Mother Earth as described",
        "limits": "one station, one 120-h window, one channel; a pass is consistency, not identification or significance; a fail is not absence; background not quiet (M6.3-6.5, 6-7 Mar); in-window M6.5 aftershock 12 Mar 01:47 UTC; no prediction; no audio"}
    sj = (json.dumps(source, ensure_ascii=False, indent=1) + "\n").encode()
    info = {"spectra": (len(spec), sha(spec)), "envelope": (len(envb), sha(envb)), "json": (len(js), sha(js)), "source": (len(sj), sha(sj)),
            "float32_max_dB_change": dmax, "envelope_spectrum_max_rel": sdiff,
            "envelope_range_nm_s2": [float(env.min()), float(env.max())], "passes": sum(b["pass"] for b in out["bands"])}
    return {F_SPEC: spec, F_ENV: envb, F_JSON: js, "SOURCE.json": sj}, info


def main():
    if len(sys.argv) != 3 or sys.argv[2] not in ("--write", "--check"):
        print(__doc__); sys.exit(2)
    try:
        built, info = build(sys.argv[1])
    except Fail as e:
        print("REFUSED:", e); sys.exit(2)
    caps = {F_SPEC: 15000, F_ENV: 7000, F_JSON: 6500, "SOURCE.json": 3500}
    for n, b in built.items():
        if len(b) > caps[n]:
            print(f"REFUSED: {n} is {len(b)} B, over its {caps[n]} B cap"); sys.exit(2)
    pins = {"files": {k: [n, len(built[n]), hashlib.sha256(built[n]).hexdigest()] for k, n in (("json", F_JSON), ("spec", F_SPEC), ("env", F_ENV))}}
    mod_path = os.path.join(ROOT, "signals-seismic-modes.js"); mod = open(mod_path, encoding="utf-8").read()
    a, b = mod.index("/* BEGIN BUILDER DATA */\n"), mod.index("/* END BUILDER DATA */")
    mod2 = mod[:a] + "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(pins, separators=(",", ":")) + ";\n" + mod[b:]
    if sys.argv[2] == "--write":
        for n, b in built.items():
            open(os.path.join(OUT, n), "wb").write(b)
        open(mod_path, "w", encoding="utf-8").write(mod2)
    else:
        bad = [n for n, b in built.items() if not os.path.exists(os.path.join(OUT, n)) or open(os.path.join(OUT, n), "rb").read() != b]
        bad += [f"unexpected file {n}" for n in sorted(os.listdir(OUT)) if n not in built]
        bad += ["signals-seismic-modes.js (pins)"] if mod2 != mod else []
        if bad:
            print("DIFFERS:", ", ".join(bad)); sys.exit(1)
    print(json.dumps(info, indent=1)); print("OK", sys.argv[2])


if __name__ == "__main__":
    main()
