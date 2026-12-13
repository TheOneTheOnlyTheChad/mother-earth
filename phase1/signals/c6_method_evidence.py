"""SIGNALS C6 rev 2 method evidence on SYNTHETIC signals only (no real waveform is read).

Uses the frozen processing in c6_process.py and the frozen test in c6-mode-bands.json, with the retained SUR StationXML
(c6-06, sha256 db78aafc…8d55) as the instrument response. Run in the `c6-obspy` environment:
    python3 c6_method_evidence.py <path-to-c6-06 StationXML> <output.json>
Seeds are fixed; results are deterministic for a given ObsPy/NumPy build.
"""
import hashlib, json, os, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import c6_process as cp
from obspy import read_inventory, UTCDateTime

XML_SHA = "db78aafce399c577ea26a063a7384156b6436fda579b413ece68eac546318d55"
T0 = "2011-03-11T12:00:00.069500"
N = 432000


def main(xml, out_path, seeds=150):
    if hashlib.sha256(open(xml, "rb").read()).hexdigest() != XML_SHA:
        raise SystemExit("StationXML is not the retained c6-06 file")
    import importlib.metadata as md, platform
    inv = read_inventory(xml)
    bands = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "c6-mode-bands.json")))
    t = np.arange(N, dtype=float)
    w, tap, hann = cp.effective_window(N)
    out = {"environment": {"python": sys.version.split()[0], "platform": platform.platform(),
                           **{p: md.version(p) for p in ("obspy", "numpy", "scipy")}},
           "processing": {"pre_filt_Hz": cp.PRE_FILT, "taper_fraction_total": cp.TAPER_FRACTION, "pad": cp.PAD},
           "window": {"obspy_taper_samples_below_1_each_end": [int((tap[:N // 2] < 1).sum()), int((tap[N // 2:] < 1).sum())],
                      "sum_hann": float(hann.sum()), "sum_product_window": float(w.sum())}}
    resp = inv.get_response("II.SUR.00.LHZ", UTCDateTime(T0))
    R, f = resp.get_evalresp_response(t_samp=1.0, nfft=2 ** 21, output="ACC")
    out["response_abs_ACC_counts_per_m_s2"] = {f"{x} mHz": float(np.interp(x * 1e-3, f, np.abs(R))) for x in (0.2, 0.31, 0.47, 0.65, 0.81, 0.94, 1.2)}
    out["instrument_sensitivity_counts_per_m_s_at_0.05Hz"] = float(inv[0][0][0].response.instrument_sensitivity.value)

    def run(acc):
        return cp.process(cp.forward_counts(acc, inv, T0), inv, T0)

    def peak(ff, A, f0, df=3 / N):
        m = (ff > f0 - df) & (ff < f0 + df); i = np.where(m)[0][np.argmax(A[m])]; return ff[i], A[i]

    # A6/A8 amplitude: counts -> units round trip; steady and decaying; on-grid and worst display offset
    amp = []
    for f0, label, Q in ((0.30945e-3, "0S2", 1000 / 2.19822), (0.81419e-3, "0S0", 1000 / 0.18250)):
        for kind in ("steady", "decay"):
            for off in (0.0, 0.125):
                fx = (round(f0 * N) + off) / N
                env = np.ones(N) if kind == "steady" else np.exp(-t * np.pi * fx / Q)
                ff, AA = run(1e-6 * env * np.cos(2 * np.pi * fx * t + 0.4))
                fp, ap = peak(ff, AA, fx); exp = 1e-6 * 1e9 * (w * env).sum() / w.sum()
                amp.append(dict(mode=label, kind=kind, Q=round(Q, 1), native_bin_offset=off, f_Hz=fx, peak_nm_s2=float(ap),
                                expected_nm_s2=float(exp), rel_err_pct=float(100 * (ap / exp - 1)),
                                freq_off_native_bins=float((fp - fx) * N), within_1p5pct=bool(abs(ap / exp - 1) <= 0.015)))
    out["amplitude_checks"] = amp
    e = np.exp(-t * np.pi * 0.30945e-3 / (1000 / 2.19822))
    out["0S2_window_weighted_expectation"] = {"obspy_taper_x_hann": float((w * e).sum() / w.sum()), "hann_only": float((hann * e).sum() / hann.sum())}

    # A8 deterministic detection controls
    rng = np.random.default_rng(20261213); sig = 1e-8
    noise = lambda: sig * rng.standard_normal(N)
    _, An = run(noise()); mean_noise = float(An.mean())

    def comp(f0, Q):
        env = np.exp(-t * np.pi * f0 / Q); A0 = 10 * mean_noise * 1e-9 / ((w * env).sum() / w.sum())
        return A0 * env * np.cos(2 * np.pi * f0 * t + rng.uniform(0, 2 * np.pi))

    def labels(ev, bg):
        ff, Ae = run(ev); _, Ab = run(bg); return cp.consistency_test(ff, Ae, Ab, bands)

    passed = lambda rows: [r["band"] for r in rows if r["label"].startswith("enhanced")]
    cases = [("positive 0S2 m=-2 (0.299958 mHz, -9.49 uHz from REM1D)", [(0.299958e-3, 455)], ["0S2"]),
             ("positive 0S2 m=+2 (0.318422 mHz, +8.97 uHz)", [(0.318422e-3, 455)], ["0S2"]),
             ("band edge 0S3 m=+3 (0.474831 mHz)", [(0.474831e-3, 391)], ["0S3"]),
             ("ambiguous 0.94000 mHz", [(0.94000e-3, 849)], ["3S1 / 1S3 region (ambiguous)"]),
             ("outside every band 0.3826 mHz (near 0T2)", [(0.3826e-3, 283)], []),
             ("absent (noise only)", [], [])]
    ctrl = {"noise": "white Gaussian, 1e-8 m/s^2 rms per sample, seed 20261213; components 20 dB over the mean noise amplitude",
            "mean_noise_amplitude_nm_s2": mean_noise, "cases": []}
    for name, comps, want in cases:
        ev = noise() + sum((comp(f0, Q) for f0, Q in comps), np.zeros(N)); rows = labels(ev, noise())
        ctrl["cases"].append(dict(case=name, expected=want, passed=passed(rows), ok=passed(rows) == want,
                                  rows=[r for r in rows if r["peak_mHz"] is not None]))
    same = noise(); rows = labels(same, same.copy())
    ctrl["cases"].append(dict(case="identical event and background", expected=[], passed=passed(rows), ok=passed(rows) == [],
                              C1_dB=[r["C1_dB"] for r in rows if r["C1_dB"] is not None]))
    out["detection_controls"] = ctrl

    # white-noise false-pass recheck through the full pipeline
    rng2 = np.random.default_rng(7); fp = np.zeros(7, int); anyp = 0; t1 = time.time()
    for _ in range(seeds):
        rows = labels(sig * rng2.standard_normal(N), sig * rng2.standard_normal(N))
        p = [r["label"].startswith("enhanced") for r in rows]; fp += np.array(p); anyp += any(p)
    out["white_noise_false_pass"] = {"seeds": seeds, "per_band_passes": fp.tolist(), "runs_with_any_pass": anyp,
                                     "seconds": round(time.time() - t1, 1)}
    json.dump(out, open(out_path, "w"), indent=1, default=float)
    print(json.dumps({"amplitude_all_within_1p5pct": all(a["within_1p5pct"] for a in amp),
                      "controls_all_ok": all(c["ok"] for c in ctrl["cases"]),
                      "white_noise_false_pass": out["white_noise_false_pass"], "environment": out["environment"]}, indent=1))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
