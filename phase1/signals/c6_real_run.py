"""SIGNALS C6 real-data run (Chad's Approve line of 13 Dec 2026 at fd14fc83): thin driver around the reviewed
c6_process.py and c6-mode-bands.json. Stops at the first failed check; nothing is retuned.

Order: (1) hash every input against the pinned values and the environment versions; (2) ObsPy/libmseed decode of the
retained originals 1-5 / 7-11 and the ten repairs, compared sample-for-sample and time-for-time with the verified
assemblies; (3) response identity and epoch at both window starts; (4) A4 scan with criteria fixed here before any real
sample is read; (5) frozen processing and the frozen test, both windows identically; (6) write results.

A4 criteria (fixed before the run; any flag HOLDS before spectra):
  - every sample finite (integers always are; checked after conversion);
  - clipping: |x| >= 8,388,000 counts (near a 24-bit full scale), or a run of >= 3 identical consecutive samples at
    the window's maximum or minimum value;
  - steps: |x[i+1] - x[i]| > 20 x the 99.9th percentile of |diff| in that window;
  - spikes: a sample whose differences to both neighbours have opposite signs and both exceed 20 x the robust scale
    of the differences (1.4826 x median absolute deviation of diff).
Usage: python3 c6_real_run.py <cache_dir> <out.json>
"""
import hashlib, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import c6_process as cp

HERE = os.path.dirname(os.path.abspath(__file__))
PINS = {
    "c6-01": "ae22161e21752edb7f1cbd1cb922a235f98608fad025b95b13a88a492022d3d5",
    "c6-02": "81be5376b6ede440b7de6b093d7f0cc5fb3c9cad21db777876ded4da4a5bda22",
    "c6-03": "ad0b2f3e206cc93c1632aeef9c90e2825d458d13c18ddc97ebe8dfdf031047e8",
    "c6-04": "ad951d80f1889e230136f63a985c1ff272e64ce5ab95edbecac021d3b2b24e95",
    "c6-05": "b17ec3dc54d87782e972024f2887d4cf5871ed0cb7dfdf5d3a877d8238ad61fb",
    "c6-07": "f613f9919bd86aeb915bec606c5619b6ad52a2ee09760478ce0fcdffc958f42d",
    "c6-08": "190f6d577d6052323d1e8eec1029966a147d6bebbc024ed28aa66fba6d5210a6",
    "c6-09": "2d8db1c1a586d2a977374e6fb79663584e948dbe53aa627bde93c8ea73fe1b43",
    "c6-10": "aa02f3d30b7f655fc92408bf34c7e6d7166c0de32997185a1e3cba682e51e48e",
    "c6-11": "cfa9490f525db19f17d843c188159f59b541ce3755a8c38c139a85039d44a501",
    "c6b-01": "7e12a9c6704cacbb3ccf89ea3fa4d3ee71e1d180bb55d90243b570e4d736087a",
    "c6b-02": "1e56e90ce2bfcd60c4a3627aa16c20338a834e57a326c23fb45cb1ccdea7febc",
    "c6b-03": "83b1c2ea2fe53e0bcbbe40b1955b6d75163a596ff6b5429babaf7dc49f19c746",
    "c6b-04": "0f78f89ca5b586dfd6e0ead37c598541ef234598557668e48b2cebda4f33cf8a",
    "c6b-05": "16654acdc35ce486b8f477a635e5ec75632bc8b6c29b29aaa38ad178a7419a0d",
    "c6b-06": "6489d42d069a114ef9943d53003702810f0b669dbdb41a45a83c262f4b4755f7",
    "c6b-07": "125b616bc7aa3ece3d13331ce3c3ae5b213a21b3e98085a04a13b54d4783b7c8",
    "c6b-08": "cc2b7de86b4fda2d09e879f6aea174674b3d2eddb946c2b785919a79e588e510",
    "c6b-09": "40e2141e5dd07e0d8837afe67a1923fd1f374450185475cbda6ff8f707054da4",
    "c6b-10": "a6dcadabadecfbb3adfe3c083e8b04a353b31ea9826da866c9b0e9ef4e5b0db4",
    "assembled-event": "f005fd675fbf26d03cfb06716590529cca7d07c124563a5e17cd18832eb1b64a",
    "assembled-background": "07b74e73b9a25bd5851e2c567cc8ef4a5c958709d85e844392036c76e84f3f03",
    "c6-06": "db78aafce399c577ea26a063a7384156b6436fda579b413ece68eac546318d55",
}
CODE_PINS = {"c6_process.py": "c31b26985dfb8124f748920fa975081d85a802b1982adb07898f89641b7a4b61",
             "c6-mode-bands.json": "4d8086139b6e5616fbc10c6c731f9b3b281c951e13b2ecd24a4091741cb8db30",
             "c6-input-provenance.json": "5edfc842fba5ada09422b15ba2b51419bee3843225796a951a57a2b4484c579b"}
VERSIONS = {"obspy": "1.5.2", "numpy": "2.5.3", "scipy": "1.18.1"}
WINDOWS = {"event": ("2011-03-11T12:00:00", ["c6-01", "c6-02", "c6-03", "c6-04", "c6-05"], ["c6b-01", "c6b-02", "c6b-03", "c6b-04", "c6b-05"]),
           "background": ("2011-03-03T12:00:00", ["c6-07", "c6-08", "c6-09", "c6-10", "c6-11"], ["c6b-06", "c6b-07", "c6b-08", "c6b-09", "c6b-10"])}
N = 432000


class Hold(Exception):
    pass


def sha(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()


def find(cache, key):
    m = [f for f in os.listdir(cache) if f.startswith(key + "-") or f.startswith(key + "-int32le") or f == key]
    m = [f for f in m if f.startswith(key)]
    if len(m) != 1:
        raise Hold(f"input {key}: expected one file in the cache, found {m}")
    return os.path.join(cache, m[0])


def a4_scan(x):
    x = x.astype(np.int64); d = np.diff(x); ad = np.abs(d)
    res = {"finite": bool(np.all(np.isfinite(x.astype(np.float64)))), "min": int(x.min()), "max": int(x.max())}
    res["near_full_scale"] = int((np.abs(x) >= 8_388_000).sum())
    def longest_run_at(v):
        best = cur = 0
        for eq in (x == v):
            cur = cur + 1 if eq else 0; best = max(best, cur)
        return best
    res["run_at_max"], res["run_at_min"] = longest_run_at(x.max()), longest_run_at(x.min())
    p999 = float(np.percentile(ad, 99.9)); res["diff_p99_9"] = p999
    steps = np.where(ad > 20 * p999)[0]; res["steps"] = [int(i) for i in steps[:20]]; res["step_count"] = int(len(steps))
    mad = float(np.median(np.abs(d - np.median(d)))); scale = 1.4826 * mad; res["diff_robust_scale"] = scale
    d1, d2 = d[:-1], d[1:]
    sp = np.where((np.sign(d1) == -np.sign(d2)) & (np.abs(d1) > 20 * scale) & (np.abs(d2) > 20 * scale))[0] + 1
    res["spikes"] = [int(i) for i in sp[:20]]; res["spike_count"] = int(len(sp))
    res["clipping_flag"] = bool(res["near_full_scale"] or res["run_at_max"] >= 3 or res["run_at_min"] >= 3)
    res["flagged"] = bool((not res["finite"]) or res["clipping_flag"] or res["step_count"] or res["spike_count"])
    return res


def main(cache, out_path):
    import importlib.metadata as md
    from obspy import read, read_inventory, UTCDateTime
    out = {"stage": []}
    try:
        got = {p: md.version(p) for p in VERSIONS}
        if got != VERSIONS:
            raise Hold(f"environment versions {got} differ from {VERSIONS}")
        for f, h in CODE_PINS.items():
            if sha(os.path.join(HERE, f)) != h:
                raise Hold(f"{f} is not the reviewed file")
        paths = {k: find(cache, k) for k in PINS}
        for k, p in paths.items():
            if sha(p) != PINS[k]:
                raise Hold(f"input {k} hash mismatch")
        out["environment"] = got; out["stage"].append("inputs and code hashes OK")

        inv = read_inventory(paths["c6-06"]); bands = json.load(open(os.path.join(HERE, "c6-mode-bands.json")))
        r0 = None
        out["response"] = {}
        for w, (w0, _, _) in WINDOWS.items():
            resp = inv.get_response("II.SUR.00.LHZ", UTCDateTime(w0 + ".069500"))
            ch = inv.select(network="II", station="SUR", location="00", channel="LHZ", time=UTCDateTime(w0))[0][0][0]
            info = {"epoch_start": str(ch.start_date), "epoch_end": str(ch.end_date), "sensitivity": resp.instrument_sensitivity.value,
                    "sensitivity_freq_Hz": resp.instrument_sensitivity.frequency, "stages": len(resp.response_stages)}
            out["response"][w] = info
            if r0 is None:
                r0 = info
            elif {k: v for k, v in info.items()} != r0:
                raise Hold("the response differs between the two window starts")
        out["stage"].append("response identical at both window starts")

        out["windows"] = {}
        for w, (w0s, orig, reps) in WINDOWS.items():
            t0 = UTCDateTime(w0s)
            asm = np.fromfile(paths["assembled-" + w], dtype="<i4")
            if len(asm) != N:
                raise Hold(f"{w}: assembly length {len(asm)}")
            vals = {}; phases = set(); ntr = 0
            for k in orig + reps:
                st = read(paths[k], format="MSEED")
                for tr in st:
                    ntr += 1
                    if tr.id != "II.SUR.00.LHZ" or tr.stats.sampling_rate != 1.0:
                        raise Hold(f"{k}: trace {tr.id} at {tr.stats.sampling_rate} Hz")
                    off = tr.stats.starttime - t0
                    ph = round((off - np.floor(off)) * 1e6); phases.add(ph)
                    n0 = int(np.floor(off))
                    for j, v in enumerate(tr.data.astype(np.int64)):
                        n = n0 + j
                        if 0 <= n < N:
                            if n in vals and vals[n] != v:
                                raise Hold(f"{w}: ObsPy finds conflicting values at sample {n}")
                            vals[n] = int(v)
            if phases != {69500}:
                raise Hold(f"{w}: ObsPy sample phases {sorted(phases)} us, expected 69500")
            if len(vals) != N:
                raise Hold(f"{w}: ObsPy assembles {len(vals)} samples, expected {N}")
            ob = np.array([vals[i] for i in range(N)], dtype="<i4")
            mism = int((ob != asm).sum())
            if mism:
                raise Hold(f"{w}: ObsPy decode differs from the verified assembly at {mism} samples")
            targets = [86399, 172799, 259199, 345599, 431999]
            out["windows"][w] = {"obspy_traces": ntr, "obspy_samples": len(vals), "phase_us": sorted(phases),
                                 "matches_assembly": True, "assembly_sha256": hashlib.sha256(ob.tobytes()).hexdigest(),
                                 "repair_target_values": [int(ob[i]) for i in targets]}
        out["stage"].append("ObsPy decode equals both verified assemblies (432,000 each, phase 69,500 us)")

        for w in WINDOWS:
            asm = np.fromfile(paths["assembled-" + w], dtype="<i4")
            out["windows"][w]["a4"] = a4_scan(asm)
        flagged = [w for w in WINDOWS if out["windows"][w]["a4"]["flagged"]]
        if flagged:
            raise Hold(f"A4 flags in {flagged}; spectra not computed")
        out["stage"].append("A4 scan: no flags")

        spec = {}
        for w, (w0s, _, _) in WINDOWS.items():
            counts = np.fromfile(paths["assembled-" + w], dtype="<i4")
            f, A = cp.process(counts, inv, w0s + ".069500")
            if not np.all(np.isfinite(A)):
                raise Hold(f"{w}: non-finite spectrum")
            spec[w] = A
            np.save(os.path.join(cache, f"c6-spectrum-{w}.npy"), np.vstack([f, A]))
            out["windows"][w]["spectrum"] = {"points": int(len(A)), "f_Hz": [float(f[0]), float(f[-1])], "units": "nm/s^2 (Fourier amplitude, product-window normalised)",
                                             "sha256_f_and_A_float64": hashlib.sha256(np.vstack([f, A]).astype("<f8").tobytes()).hexdigest()}
        rows = cp.consistency_test(f, spec["event"], spec["background"], bands)
        out["peak_test"] = rows
        out["stage"].append("frozen processing and test complete")
        out["result"] = "complete"
    except Hold as e:
        out["result"] = "HOLD"; out["hold"] = str(e)
    json.dump(out, open(out_path, "w"), indent=1, default=float)
    print(json.dumps({k: out[k] for k in ("result", "stage") if k in out}, indent=1))
    if out.get("hold"):
        print("HOLD:", out["hold"])
    for r in out.get("peak_test", []):
        print(r)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
