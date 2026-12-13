"""Tests for build_seismic_modes.py (SIGNALS C6). Environment c6-obspy (ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1).
  python3 phase1/signals/test_build_seismic_modes.py <private_dir>
<private_dir> as for the builder (outside Git). Each refusal is checked on a temporary copy; the committed tree is only read.
"""
import hashlib, json, os, shutil, subprocess, sys, tempfile
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
sys.path.insert(0, HERE)
import build_seismic_modes as B

SRC = sys.argv[1]; passed = failed = 0


def ok(name, cond, info=""):
    global passed, failed
    if cond: passed += 1
    else: failed += 1; print("FAIL", name, str(info)[:300])


def refuses(name, mutate, expect):
    """Copy the private inputs and the pinned repo files to a temp tree, apply mutate(src, root), and expect a refusal."""
    t = tempfile.mkdtemp()
    try:
        src = os.path.join(t, "src"); shutil.copytree(SRC, src)
        root = os.path.join(t, "root")
        for rel in B.REPO_PINS: os.makedirs(os.path.dirname(os.path.join(root, rel)), exist_ok=True); shutil.copy(os.path.join(ROOT, rel), os.path.join(root, rel))
        mutate(src, root)
        old = B.ROOT; B.ROOT = root
        try:
            B.build(src); ok(name, False, "built")
        except B.Fail as e:
            ok(name, expect in str(e), str(e))
        finally:
            B.ROOT = old
    finally:
        shutil.rmtree(t)


def flip(path, at=-5):
    b = bytearray(open(path, "rb").read()); b[at] ^= 1; open(path, "wb").write(bytes(b))


# 1. the committed tree reproduces byte for byte; info as reviewed
r = subprocess.run([sys.executable, os.path.join(HERE, "build_seismic_modes.py"), SRC, "--check"], capture_output=True, text=True)
ok("1 --check reproduces every served byte and the module's pins", r.returncode == 0 and "OK --check" in r.stdout, r.stdout[-300:] + r.stderr[-300:])
built, info = B.build(SRC)
ok("1 float32 changes no decision; largest dB change < 1e-4", info["float32_max_dB_change"] < 1e-4 and info["passes"] == 5, info)
ok("1 envelope series reproduces the reviewed event spectrum (< 1e-9 relative)", info["envelope_spectrum_max_rel"] < 1e-9, info)
J = json.loads(built[B.F_JSON]); RUN = json.load(open(os.path.join(ROOT, "reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json")))
ok("1 seven rows copied exactly from the reviewed result", [(b["label"], b["result"], b["peak_mHz"], b["C1_dB"], b["C2_dB"]) for b in J["bands"]]
   == [(r["band"], r["label"], r["peak_mHz"], r["C1_dB"], r["C2_dB"]) for r in RUN["peak_test"]])
spec = np.frombuffer(built[B.F_SPEC], dtype="<f4").reshape(2, 1832)
for w, i in (("event", 0), ("background", 1)):
    a = np.load(os.path.join(SRC, f"c6-spectrum-{w}.npy"))
    ok(f"1 {w} float32 equals one cast of the reviewed float64", np.array_equal(spec[i], a[1].astype("<f4")))
ok("1 provenance carried as corrected", "transferred twice" in J["provenance"]["event"] and "transferred once" in J["provenance"]["background"]
   and "fetched once" in J["provenance"]["event"] and "fetched once" in J["provenance"]["background"], J["provenance"])
ok("1 within caps", len(built[B.F_SPEC]) <= 15000 and len(built[B.F_ENV]) <= 7000 and len(built[B.F_JSON]) <= 6500 and len(built["SOURCE.json"]) <= 3500)

# 2. refusals
refuses("2 tampered event assembly", lambda s, r: flip(os.path.join(s, "assembled-event-int32le.bin"), 1000), "does not match its pin")
refuses("2 tampered StationXML", lambda s, r: flip(os.path.join(s, list(B.PINS)[1]), 500), "does not match its pin")
refuses("2 tampered event spectrum", lambda s, r: flip(os.path.join(s, "c6-spectrum-event.npy")), "does not match its pin")
refuses("2 tampered reviewed result", lambda s, r: flip(os.path.join(r, "reviews/evidence/2026-12-13-signals-c6-real-run/real-run-result.json"), 300), "does not match its pin")
refuses("2 tampered frozen bands", lambda s, r: flip(os.path.join(r, "phase1/signals/c6-mode-bands.json"), 400), "does not match its pin")
refuses("2 tampered processing code", lambda s, r: flip(os.path.join(r, "phase1/signals/c6_process.py"), 200), "does not match its pin")


def repin(src, name, arr):
    """Write a changed spectrum and re-pin its container, so the payload check is what must refuse."""
    np.save(os.path.join(src, name), arr); B.PINS[name] = hashlib.sha256(open(os.path.join(src, name), "rb").read()).hexdigest()


keep = dict(B.PINS)
a = np.load(os.path.join(SRC, "c6-spectrum-background.npy")); a2 = a.copy(); a2[1, 100] *= 1.0001
refuses("2 changed background payload (container re-pinned)", lambda s, r: repin(s, "c6-spectrum-background.npy", a2), "payload differs")
B.PINS.clear(); B.PINS.update(keep)
# 3. --check detects a changed served byte and an extra file (on a copy of the folder)
t = tempfile.mkdtemp()
try:
    shutil.copytree(B.OUT, os.path.join(t, "out")); old = B.OUT; B.OUT = os.path.join(t, "out")
    flip(os.path.join(B.OUT, B.F_ENV), 100)
    sys.argv = ["x", SRC, "--check"]
    try:
        B.main(); ok("3 --check refuses a changed served byte", False)
    except SystemExit as e:
        ok("3 --check refuses a changed served byte", e.code == 1)
    shutil.rmtree(B.OUT); shutil.copytree(old, B.OUT); open(os.path.join(B.OUT, "extra.bin"), "wb").write(b"x")
    try:
        B.main(); ok("3 --check refuses an unexpected file", False)
    except SystemExit as e:
        ok("3 --check refuses an unexpected file", e.code == 1)
    B.OUT = old
finally:
    shutil.rmtree(t)
print(f"test_build_seismic_modes: {passed} passed, {failed} failed"); sys.exit(1 if failed else 0)
