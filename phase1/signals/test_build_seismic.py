#!/usr/bin/env python3
"""Tests for build_seismic.py (SIGNALS section 6 preview). Expectations come from the sources and independent calculations,
not from the builder's own outputs:
  SIGNALS_SEISMIC_SRC=<retained _source-data/signals-seismic/> python phase1/signals/test_build_seismic.py
"""
import io, json, os, shutil, subprocess, sys, tempfile
import numpy as np
from obspy import read, read_inventory, UTCDateTime
import soundfile as sf
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
SRC = os.environ["SIGNALS_SEISMIC_SRC"]; OUT = os.path.join(ROOT, "assets/signals/seismic"); B = os.path.join(ROOT, "phase1/signals/build_seismic.py")
S = json.load(open(os.path.join(OUT, "SOURCE.json"))); A = S["assets"]
rd = lambda k: open(os.path.join(OUT, A[k]["file"]), "rb").read()
D = json.loads(rd("data"))
P = F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])
def run(args, env=None):
    return subprocess.run([sys.executable, B] + args, env=dict(os.environ, **(env or {})), capture_output=True, text=True, cwd=ROOT)

# 1. byte-identical rebuild, module block
r = run([OUT, "--check", "--module", os.path.join(ROOT, "signals-seismic.js")]); ok("1 --check byte-identical with module block", r.returncode == 0, r.stderr)
# 2. raw counts: retained hour statistics (assessment rev 2, and GPT's independent decode) and the counts envelope
h = read(os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06T011500-021500.mseed"))[0]; x = h.data.astype(np.int64)
ok("2a retained counts min/max/mean", (x.min(), x.max(), round(float(x.mean()), 6)) == (-5095362, 5349667, 1979.674486), (x.min(), x.max(), x.mean()))
c = np.frombuffer(rd("counts"), "<i4").reshape(-1, 2)
ok("2b counts envelope equals per-second min/max of the retained raw samples", np.array_equal(c[:, 0], x.reshape(-1, 20).min(1)) and np.array_equal(c[:, 1], x.reshape(-1, 20).max(1)))
# 3. sensitivity-only peak (independent of deconvolution) against the processed velocity peak
sens = read_inventory(os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06.response.xml"))[0][0][0].response.instrument_sensitivity.value
v = np.frombuffer(rd("vel"), "<f4").reshape(-1, 2); vpk = float(np.abs(v).max())
sp = float(np.abs(x - x.mean()).max() / sens)
ok("3a sensitivity-only peak as assessed", abs(sp - 9.394251965e-4) < 1e-12, sp)
ok("3b processed velocity peak within 1% of the sensitivity-only peak (flat band)", abs(vpk / sp - 1) < 0.01, (vpk, sp))
ok("3c processed peak time 02:01:12 UTC", D["peaks_processed"]["vel_t"] // 1 == 2772, D["peaks_processed"])
# 4. spectrogram codes against an independent periodogram (numpy rfft of the processed velocity, recomputed here from the padded source)
p = read(os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06T010500-022500.mseed"))[0]; inv = read_inventory(os.path.join(SRC, "II.SUR.00.BHZ.2023-02-06.padded.response.xml"))
q = p.copy(); q.detrend("demean"); q.detrend("linear"); q.taper(0.05, type="hann"); q.remove_response(inventory=inv, output="VEL", pre_filt=[0.004, 0.008, 8, 9.5], water_level=None, zero_mean=False, taper=False)
vel = q.data[12000:84000]
ok("4a envelope equals per-second min/max of the independently processed velocity", np.allclose(v[:, 0], vel.reshape(-1, 20).min(1).astype("<f4")) and np.allclose(v[:, 1], vel.reshape(-1, 20).max(1).astype("<f4")))
n, hop, fs = 2048, 512, 20.0; w = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(n) / n)   # periodic Hann
cols = []
for i in range(0, len(vel) - n + 1, hop):
    X = np.fft.rfft(vel[i:i + n] * w); pp = np.abs(X) ** 2 / (fs * (w ** 2).sum()); pp[1:-1] *= 2; cols.append(pp)
G = np.array(cols).T; df = fs / n; k = np.arange(G.shape[0]); rows = np.flatnonzero((k * df >= 0.008) & (k * df <= 8) & (k > 0))
dB = 10 * np.log10(G[rows]); exp = np.clip(np.round(1 + (dB + 200) / 140 * 253), 1, 254); exp[dB < -200] = 0; exp[dB > -60] = 255; exp = exp[::-1].astype(int)
img = np.array(Image.open(io.BytesIO(rd("grid"))))
ok("4b grid shape", img.shape == exp.shape == (819, 137), (img.shape, exp.shape))
diff = np.abs(img.astype(int) - exp)
ok("4c codes equal the independent periodogram (max 1 code, >=99.99% exact)", diff.max() <= 1 and (diff == 0).mean() >= 0.9999, (int(diff.max()), float((diff == 0).mean())))
# R2: each minute's strongest cell from independent unrounded values (not from capped/rounded codes)
dBg = dB[::-1]; tcs = 51.2 + 25.6 * np.arange(G.shape[1]); wrong = 0; codewin_differs = 0
for mnt in range(60):
    cs = [c for c in range(len(tcs)) if mnt * 60 <= tcs[c] < (mnt + 1) * 60]; sm = D["summary_grid"][mnt]
    if not cs:
        wrong += sm[0] != -1; continue
    best = max(((dBg[r, c], -c, -r) for c in cs for r in range(dBg.shape[0])))   # highest value; ties: earliest column, top row
    br, bc = -best[2], -best[1]
    if (sm[0], sm[1]) != (br, bc) or len(sm) < 4 or abs(sm[3] - round(float(best[0]), 1)) > 0.051: wrong += 1
    sub = img[:, cs]; r0, c0 = np.unravel_index(int(np.argmax(sub)), sub.shape)
    if (int(r0), cs[int(c0)]) != (br, bc): codewin_differs += 1
ok("4e per-minute strongest cell equals the independent unrounded winner (all 60)", wrong == 0, wrong)
ok("4f the test discriminates: choosing by encoded codes would differ in some minutes", codewin_differs > 0, codewin_differs)
ok("4d Parseval and independent checks recorded", S["processing"]["spectrogram"]["parseval_max_rel_err"] < 1e-9 and S["processing"]["spectrogram"]["independent_rfft_max_rel_err"] < 1e-9)
# 5. audio: decode, rate, samples, peak, gain, proportionality to velocity
a, ra = sf.read(io.BytesIO(rd("audio")), dtype="float64"); e, re_ = sf.read(io.BytesIO(rd("pexc")), dtype="float64")
ok("5a full: 16 kHz, 72,000 samples, peak -1 dBFS", ra == 16000 and len(a) == 72000 and abs(20 * np.log10(np.abs(a).max()) + 1) < 0.01, (ra, len(a)))
g = 10 ** (-1 / 20) / float(np.abs(vel).max())   # the -1 dBFS peak rule, from the independently processed velocity
ok("5b0 declared full gain is that gain to 0.001 dB", abs(20 * np.log10(g) - D["audio"]["full"]["gain_db_fs_per_1_m_s"]) <= 0.0005)
ok("5b full audio = velocity x declared gain within 1 LSB", np.max(np.abs(a - vel * g)) * 32768 <= 1.0, float(np.max(np.abs(a - vel * g)) * 32768))
ge = 10 ** (-1 / 20) / float(np.abs(vel[16400:27600]).max())
ok("5c0 declared excerpt gain to 0.001 dB", abs(20 * np.log10(ge) - D["audio"]["excerpt"]["gain_db_fs_per_1_m_s"]) <= 0.0005)
ok("5c excerpt: 11,200 samples from 01:28:40.019536 at its declared gain", re_ == 16000 and len(e) == 11200 and np.max(np.abs(e - vel[16400:27600] * ge)) * 32768 <= 1.0)
ok("5d excerpt gain difference declared", abs(D["audio"]["excerpt"]["gain_vs_full_db"] - 20 * np.log10(ge / g)) < 0.01)
# 6. predicted arrivals (seconds after 01:15:00.019536; assessment rev 2 values from the same USGS origins)
m = {x["kind"]: x["t"] for x in D["marks"]}
ok("6 predicted P, S, aftershock P", abs(m["P"] - 831.81) < 0.05 and abs(m["S"] - 1388.17) < 0.05 and abs(m["A"] - 1472.93) < 0.05, m)
# 7. padded comparison recorded: central equality, interior difference tiny
pc = S["padded_comparison"]
ok("7 central samples equal; interior difference < 1e-4", pc["central_samples_equal"] and pc["vel_rms_difference_over_rms"]["interior_180_3420_s"] < 1e-4, pc)
# 8. deliberate failures
tmp = tempfile.mkdtemp()
try:
    r = run([os.path.join(tmp, "o")], {"BREAK": "missing-psd-factor"}); ok("8a missing-psd-factor fails the build", r.returncode != 0 and "PSD normalisation" in r.stderr, r.stderr[-200:])
    bad = os.path.join(tmp, "src"); shutil.copytree(SRC, bad)
    pth = os.path.join(bad, "II.SUR.00.BHZ.2023-02-06T010500-022500.mseed"); b = bytearray(open(pth, "rb").read()); b[5000] ^= 1; open(pth, "wb").write(b)
    r = run([os.path.join(tmp, "o2")], {"SIGNALS_SEISMIC_SRC": bad}); ok("8b tampered input refused", r.returncode != 0 and "pin" in r.stderr, r.stderr[-200:])
    o3 = os.path.join(tmp, "o3"); shutil.copytree(OUT, o3); pth = os.path.join(o3, A["grid"]["file"]); b = bytearray(open(pth, "rb").read()); b[-20] ^= 1; open(pth, "wb").write(b)
    r = run([o3, "--check"]); ok("8c --check catches an edited asset", r.returncode != 0, r.stdout)
finally:
    shutil.rmtree(tmp)
print(f"test_build_seismic: {P} passed, {F} failed"); sys.exit(1 if F else 0)
