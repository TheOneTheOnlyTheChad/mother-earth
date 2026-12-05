#!/usr/bin/env python3
"""Tests for phase1/signals/build_gw.py (SIGNALS section 12B branch preview, 5 Dec 2026).

  SIGNALS_GW_SRC=<retained _source-data/signals-gw/> SIGNALS_GW_PACKET=<_review/signals-gw-assessment-rev2/> \
    python3 phase1/signals/test_build_gw.py            [GW_ASSETS=<dir> to test another build, e.g. a BREAK build]

Independent expectations (not the builder's code):
- the GPT-passed assessment rev 2 results (reviews/evidence/2026-12-05-signals-gw-assessment/gw-assessment-results-rev2.json): first
  sample times, sample counts, int16 scales, envelope peaks, grid identities and the rev 1 negative-control window;
- the GPT-checked rev 2 package arrays (package-arrays-rev2.npz, sha-pinned) and the 4096 Hz assessment clips (sha-pinned);
- LIGO's published Fig. 1 text files, read here with numpy only.
Fixture copies (SIGNALS_GW_FIXTURE=1, never written into assets/) must fail on: a NaN, a data-quality second below 127, a changed
injection mask, a 32 s file that is not the slice of the 4096 s file. Builder BREAKs are run by the caller (see the preview record).
"""
import base64, hashlib, io, json, os, shutil, subprocess, sys, tempfile
import numpy as np, h5py, soundfile as sf
from scipy import signal
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SRC = os.environ["SIGNALS_GW_SRC"]; PACKET = os.environ["SIGNALS_GW_PACKET"]
ASSETS = os.environ.get("GW_ASSETS", os.path.join(ROOT, "assets/signals/gw"))
BUILD = os.path.join(HERE, "build_gw.py")
RES = json.load(open(os.path.join(ROOT, "reviews/evidence/2026-12-05-signals-gw-assessment/gw-assessment-results-rev2.json")))
PK = RES["package_candidates"]["result"]
P = F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])
sha = lambda b: hashlib.sha256(b).hexdigest()
T_EVENT, T_REF = 1126259462.4, 1126259462.0

# 0. pinned independent inputs
npz_b = open(os.path.join(PACKET, "package-arrays-rev2.npz"), "rb").read()
ok("0a assessment package arrays are the GPT-checked bytes (63,966 B, 7966df4e...f924)", len(npz_b) == 63966 and sha(npz_b) == "7966df4ed056983fed33255479b975ad9e235b0513b3163a736783954627f924")
Z = np.load(io.BytesIO(npz_b))
CLIP4K = {"H1": ("gw150914-H1-wbp-orig.flac", "8197035cfee1e6c386c6d73db2ad929b5816086f220d2574fe10e7e13ccbf71e"),
          "L1": ("gw150914-L1-wbp-orig.flac", "47303c6828c401267e5ff340140af73d9401934b6dae6bb326dd67fc4fe3406d")}
for d, (n, h) in CLIP4K.items():
    ok(f"0b assessment 4096 Hz clip {d} pinned", sha(open(os.path.join(PACKET, n), "rb").read()) == h)

# 1. assets present, SOURCE pins equal the bytes
SRCJ = json.load(open(os.path.join(ASSETS, "SOURCE.json")))
B = {k: open(os.path.join(ASSETS, v["file"]), "rb").read() for k, v in SRCJ["assets"].items()}
ok("1a SOURCE pins equal every asset's bytes and sha256", all(len(B[k]) == v["bytes"] and sha(B[k]) == v["sha256"] for k, v in SRCJ["assets"].items()))
ok("1b seven assets: data, two grids, four clips; nothing else served", sorted(os.listdir(ASSETS)) == sorted([v["file"] for v in SRCJ["assets"].values()] + ["SOURCE.json"]), sorted(os.listdir(ASSETS)))
ok("1c no source file is served (no .hdf5/.txt/.html in assets)", not any(f.endswith((".hdf5", ".gwf", ".txt", ".html")) for f in os.listdir(ASSETS)) and SRCJ["inputs_served"] is False)
D = json.loads(B["data"])
ok("1d identity", D["schema"] == "me-signals-gw-data-1" and D["event"] == "GW150914" and D["event_version"] == "GW150914-v3" and D["catalog"] == "GWTC-1-confident"
   and D["doi"] == "10.7935/82H3-HH23" and D["detectors"] == ["H1", "L1"] and D["t_event_gps"] == T_EVENT and D["gps_minus_utc_s"] == 17)
ok("1d2 exact top-level keys, in order", list(D) == ["schema", "event", "event_version", "catalog", "doi", "detectors", "t_event_gps", "gps_minus_utc_s", "sources", "window_gps",
   "series", "model", "peaks", "quiet_interval_rel_s", "align", "grids", "audio"], list(D))
ok("1e caps: data <= 30,000 B; each grid PNG; grids <= 24,000 B together", len(B["data"]) <= 30000 and len(B["grid_H1"]) + len(B["grid_L1"]) <= 24000, len(B["data"]))
ok("1f licence CC BY 4.0, acknowledgement snapshot pinned, parameters labelled GWTC-2.1 v4 with check date",
   SRCJ["licence"] == "CC-BY-4.0" and SRCJ["licence_statement_source"]["sha256"] == "e4383282fc4a21c20ce51085f599ab4014ed4049bdf01a6c4dc9a4047b8b58e1"
   and SRCJ["parameters"] == {"version": "GW150914-v4 (GWTC-2.1-confident)", "doi": "https://doi.org/10.7935/qf3a-3z67", "checked": "2026-12-05"})

ackp = os.path.join(SRC, "gwosc-acknowledgement-2026-12-05.html")
if os.path.exists(ackp):
    import re as _re, html as _html
    ab = open(ackp, "rb").read(); at = _html.unescape(_re.sub(r"\s+", " ", _re.sub(r"<[^>]+>", " ", ab.decode())))
    ok("1g acknowledgement snapshot pinned (14,246 B) and the stored paragraph and CC BY 4.0 sentence appear in it verbatim",
       len(ab) == 14246 and sha(ab) == SRCJ["licence_statement_source"]["sha256"] and SRCJ["acknowledgement"] in at
       and "licensed under a Creative Commons Attribution 4.0 International License" in at)
else: ok("1g acknowledgement snapshot present in SIGNALS_GW_SRC", False)

# 2. series: one reference (T_EVENT), equal to the GPT-checked package arrays
W = D["window_gps"]
ok("2a window = T_EVENT -0.6..+0.2 s", abs(W[0] - (T_EVENT - 0.6)) < 1e-6 and abs(W[1] - (T_EVENT + 0.2)) < 1e-6, W)
dec = lambda s: np.frombuffer(base64.b64decode(s["data"]), dtype="<i2").astype(float) * s["scale"]
for det in ("H1", "L1"):
    for view, key in (("strain_filtered", "sbp"), ("whitened", "wbp")):
        s = D["series"][det][view]; e = PK[f"{det}_{key}"]; v = dec(s); ref = Z[f"{det}_{key}_v"]
        ok(f"2b {det} {view}: first sample, spacing, count and scale equal the assessment", abs(s["t0_gps"] - e["first_sample_gps"]) < 1e-6 and s["dt_s"] == e["spacing_s"]
           and s["n"] == e["samples"] == v.size and abs(s["scale"] - e["scale"]) / e["scale"] < 1e-12, [s["t0_gps"], s["n"], s["scale"], e])
        ok(f"2c {det} {view}: every value equals the package array (int16 step)", v.size == ref.size and np.max(np.abs(v - ref)) <= s["scale"] * 1.01, float(np.max(np.abs(v - ref)) / s["scale"]))
    m = D["model"][det]; e = PK[f"{det}_model"]
    ok(f"2d {det} model: the file's own start time, count, spacing", abs(m["t0_gps"] - e["first_sample_gps"]) < 1e-6 and m["n"] == e["samples"] and abs(m["dt_s"] - e["spacing_s"]) < 1e-12, [m, e])
    wv = np.loadtxt(os.path.join(SRC, f"fig1-waveform-{det[0]}.txt"))
    tm = m["t0_gps"] + np.arange(m["n"]) * m["dt_s"]
    ok(f"2e {det} model values follow LIGO's published waveform (corr > 0.999, amplitude within 2%)",
       (lambda mv, ref: np.corrcoef(mv, ref)[0, 1] > 0.999 and abs(np.std(mv) / np.std(ref) - 1) < 0.02)(dec(m) * 1e21, np.interp(tm - T_REF, wv[:, 0], wv[:, 1])))
# 3. containment and negative control, independent of the builder
peaks = [D["peaks"]["H1"]["gps"], D["peaks"]["L1"]["gps"]]
ok("3a peaks equal the assessment", abs(peaks[0] - RES["envelope_peak"]["H1"]["gps"]) < 1e-6 and abs(peaks[1] - RES["envelope_peak"]["L1"]["gps"]) < 1e-6, peaks)
def contain(lo, hi):
    ms = [(D["model"][k]["t0_gps"], D["model"][k]["t0_gps"] + (D["model"][k]["n"] - 1) * D["model"][k]["dt_s"]) for k in ("H1", "L1")]
    return [lo <= T_EVENT < hi, all(lo <= p < hi for p in peaks), all(lo <= a and b < hi for a, b in ms)]
for det in ("H1", "L1"):
    for view in ("strain_filtered", "whitened"):
        s = D["series"][det][view]
        ok(f"3b {det} {view}: event, both peaks and both models inside the encoded series", all(contain(s["t0_gps"], s["t0_gps"] + s["n"] * s["dt_s"])))
ok("3c negative control: the rev 1 crop (T_REF -0.6..+0.2) fails all three", contain(*RES["containment"]["negative_control_rev1_crop"]["window_gps"]) == [False, False, False])
# 4. Fig. 1 agreement, computed here from the decoded series and the published text files
for det in ("H1", "L1"):
    o = np.loadtxt(os.path.join(SRC, f"fig1-observed-{det[0]}.txt")); s = D["series"][det]["strain_filtered"]
    ts = s["t0_gps"] + np.arange(s["n"]) * s["dt_s"]
    c = np.corrcoef(np.interp(T_REF + o[:, 0], ts, dec(s)), o[:, 1] * 1e-21)[0, 1]
    ok(f"4 {det} decoded filtered strain agrees with LIGO Fig. 1 'observed' (corr >= 0.9)", c >= 0.9, c)
# 5. grids: identical to the GPT-checked assessment grids; geometry; fixed scale
for det, h in (("H1", "9f9b5aab9d1974a2ec0125f9d01233a95e885880656ea594a5361b458b3c1273"), ("L1", "72be52a04e4f07ab918a2149de37e10f7378945aa52ecf30f7cb12d6e7139d60")):
    g = D["grids"][det]; im = np.array(Image.open(io.BytesIO(B["grid_" + det])))
    ok(f"5a {det} grid bytes equal the assessment grid", sha(B["grid_" + det]) == h)
    ok(f"5b {det} grid 32 x 615, 16-512 Hz, fixed 0-25, columns start at T_EVENT -2.0 s", im.shape == (32, 615) and g["rows"] == 32 and g["cols"] == 615
       and g["f_first_hz"] == 16 and g["f_last_hz"] == 512 and g["lo"] == 0 and g["hi"] == 25 and abs(g["c0_gps"] - PK[f"{det}_grid"]["first_col_centre_gps"]) < 1e-6
       and g["above"] == PK[f"{det}_grid"]["above"] and int((im == 255).sum()) == g["above"])
# 6. audio: 8 kHz, 4.0 s, pitch and duration unchanged against the 4096 Hz assessment clips
for k, a in D["audio"].items():
    x, fs = sf.read(io.BytesIO(B[k]))
    ok(f"6a {k}: 8000 Hz, 32,000 samples, 4.0 s, mono, window T_EVENT -2..+2 s", fs == 8000 and x.ndim == 1 and x.size == 32000 and a["seconds"] == 4.0
       and abs(a["start_gps"] - (T_EVENT - 2)) < 1e-6 and abs(a["end_gps"] - (T_EVENT + 2)) < 1e-6, [fs, x.shape])
    ok(f"6b {k}: transform label matches its name", a["transform"] == ("none" if k.endswith("orig") else "ssb+400Hz"))
    fr, pw = signal.welch(x, fs, nperseg=4096); c = np.cumsum(pw) / pw.sum(); band = (fr[np.searchsorted(c, 0.01)], fr[np.searchsorted(c, 0.99)])
    want = (35, 352) if k.endswith("orig") else (435, 752)
    ok(f"6c {k}: power band where its label says ({want[0]}-{want[1]} Hz)", want[0] - 5 <= band[0] and band[1] <= want[1], band)
for det in ("H1", "L1"):
    x, _ = sf.read(io.BytesIO(B[f"{det}_orig"])); ref, fr4 = sf.read(os.path.join(PACKET, CLIP4K[det][0]))
    back = signal.resample_poly(x, 64, 125)
    ok(f"6d {det} original: same sound as the 4096 Hz assessment clip (corr > 0.9999 after resampling back)", fr4 == 4096 and back.size == ref.size and np.corrcoef(back, ref)[0, 1] > 0.9999)
print(f"test_build_gw (assets {os.path.relpath(ASSETS, ROOT)}): {P} passed, {F} failed")

# 7. fixtures (only for the committed assets run): modified source copies must fail the build
if "GW_ASSETS" not in os.environ:
    def fixture(name, edit):
        tmp = tempfile.mkdtemp(); out = tempfile.mkdtemp()
        for f in os.listdir(SRC):
            if f.endswith((".hdf5", ".txt")): os.symlink(os.path.join(SRC, f), os.path.join(tmp, f))
        target, fn = edit
        os.remove(os.path.join(tmp, target)); shutil.copy(os.path.join(SRC, target), os.path.join(tmp, target))
        with h5py.File(os.path.join(tmp, target), "r+") as h: fn(h)
        r = subprocess.run([sys.executable, BUILD, out], env={**os.environ, "SIGNALS_GW_SRC": tmp, "SIGNALS_GW_FIXTURE": "1"}, capture_output=True, text=True)   # a builder BREAK set by the caller applies here
        shutil.rmtree(tmp); shutil.rmtree(out)
        ok(f"7 fixture: {name} fails the build", r.returncode != 0 and "BUILD FAILED" in r.stdout, r.stdout[-200:])
    def nan(h): h["strain/Strain"][5000] = np.nan
    def dq(h): q = h["quality/simple/DQmask"][()]; q[10] = 126; h["quality/simple/DQmask"][...] = q
    def inj(h): q = h["quality/injections/Injmask"][()]; q[:] = 31; h["quality/injections/Injmask"][...] = q
    def slc(h): h["strain/Strain"][100] = h["strain/Strain"][100] * 1.0000001
    fixture("a NaN in the H1 32 s strain", ("H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5", nan))
    fixture("one H1 second with DQ 126", ("H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5", dq))
    fixture("L1 injection mask changed to 31", ("L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5", inj))
    fixture("H1 32 s strain no longer the slice of the 4096 s file", ("H-H1_GWOSC_4KHZ_R1-1126259447-32.hdf5", slc))
    r = subprocess.run([sys.executable, BUILD, ROOT + "/assets/signals/gw", "--check", "--module", ROOT + "/signals-gw.js"], env={**os.environ, "SIGNALS_GW_SRC": SRC, "BREAK": ""}, capture_output=True, text=True, cwd=ROOT)
    ok("8 the committed assets and the module's pins rebuild byte for byte (--check)", r.returncode == 0 and "CHECK OK" in r.stdout, r.stdout[-300:])
    print(f"test_build_gw (incl. fixtures and --check): {P} passed, {F} failed")
sys.exit(1 if F else 0)
