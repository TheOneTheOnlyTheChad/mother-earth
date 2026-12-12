#!/usr/bin/env python3
"""Tests for the C5 path of build_seismic.py (II.MBAR beside II.SUR). Expectations come from the sources, the assessment and
independent calculations, not from the builder's outputs:
  SIGNALS_SEISMIC_SRC=<dir with the §6 retained files and the two C5 MBAR files> python phase1/signals/test_build_seismic_compare.py
Contract: docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md rev 2.1 §8.1 and §10 (builder).
"""
import importlib.util, io, json, os, struct, subprocess, sys
import numpy as np
from obspy import read, read_inventory, Stream, Trace, UTCDateTime

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
SRC = os.environ["SIGNALS_SEISMIC_SRC"]; OUT = os.path.join(ROOT, "assets/signals/seismic"); BP = os.path.join(ROOT, "phase1/signals/build_seismic.py")
S = json.load(open(os.path.join(OUT, "SOURCE.json"))); M = S["mbar"]
CMP = json.load(open(os.path.join(OUT, M["assets"]["compare"]["file"])))
D6 = json.load(open(os.path.join(OUT, S["assets"]["data"]["file"])))
spec = importlib.util.spec_from_file_location("bs", BP); bs = importlib.util.module_from_spec(spec); spec.loader.exec_module(bs)
P = F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])
def refused(fn, *a):
    try: fn(*a)
    except SystemExit as e: return str(e)
    return None
run = lambda args, env=None: subprocess.run([sys.executable, BP] + args, env=dict(os.environ, **(env or {})), capture_output=True, text=True, cwd=ROOT)
RAW = open(os.path.join(SRC, "II.MBAR.00.BHZ.2023-02-06T010500-022500.mseed"), "rb").read()
REC = 4096

# 1. byte-identical rebuild with both modules' builder blocks; §6 derivatives unchanged
r = run([OUT, "--check", "--module", os.path.join(ROOT, "signals-seismic.js"), "--compare-module", os.path.join(ROOT, "signals-seismic-compare.js")])
ok("1 --check byte-identical (9 files) with both builder blocks", r.returncode == 0 and "9 files" in r.stdout, r.stdout + r.stderr)

# 2. accepted input as measured
n, cum = bs.mbar_records(RAW); tr, eps, a = bs.mbar_accept(read(io.BytesIO(RAW)))
ok("2a 73 records, 192,000 samples", (n, cum) == (73, 192000), (n, cum))
ok("2b eps 19.538 ms, no trimming, 192,000 accepted", abs(eps - 0.019538) < 1e-9 and a == 0 and tr.stats.npts == 192000, (eps, a))

# 3. refusals (fixtures built here from the real bytes; nothing is repaired)
def patch(b, rec, off, fmt, val):
    b = bytearray(b); struct.pack_into(fmt, b, rec * REC + off, val); return bytes(b)
fx = {
    "short (last record dropped)": lambda: bs.mbar_accept(read(io.BytesIO(RAW[:-REC]))),
    "gap (record 10 removed)": lambda: bs.mbar_accept(read(io.BytesIO(RAW[:10 * REC] + RAW[11 * REC:]))),
    "overlap (record 10 repeated)": lambda: bs.mbar_accept(read(io.BytesIO(RAW[:11 * REC] + RAW[10 * REC:11 * REC] + RAW[11 * REC:]))),
    "wrong station code": lambda: bs.mbar_accept(read(io.BytesIO(b"".join(RAW[i:i + 8] + b"MBAQ " + RAW[i + 13:i + REC] for i in range(0, len(RAW), REC))))),
    "wrong rate (records)": lambda: bs.mbar_records(b"".join(patch(RAW, 0, 32, ">h", 20)[i:i + REC] if i == 0 else RAW[i:i + REC] for i in range(0, len(RAW), REC))),
    "spacing jitter (record 5 +100 us)": lambda: bs.mbar_records(patch(RAW, 5, 28, ">H", struct.unpack_from(">H", RAW, 5 * REC + 28)[0] + 1)),
}
for name, f in fx.items():
    why = refused(f); ok(f"3 refuses: {name}", why is not None, why)
t = read(io.BytesIO(RAW))[0]
masked = t.copy(); masked.data = np.ma.masked_array(t.data, mask=np.r_[np.zeros(100, bool), True, np.zeros(t.stats.npts - 101, bool)])
ok("3 refuses: masked samples", refused(bs.mbar_accept, Stream([masked])) is not None)
nonfin = t.copy(); nonfin.data = t.data.astype(float); nonfin.data[500] = np.nan
ok("3 refuses: non-finite samples", refused(bs.mbar_accept, Stream([nonfin])) is not None)
late = t.copy(); late.stats.starttime += 0.03
ok("3 refuses: first sample more than one interval after the request start", refused(bs.mbar_accept, Stream([late])) is not None)
# permissible trimming: one extra second before the request start is dropped by sample time, the same 192,000 samples remain
early = t.copy(); early.data = np.r_[np.zeros(40, t.data.dtype), t.data]; early.stats.starttime = t.stats.starttime - 1.0
tr2, eps2, a2 = bs.mbar_accept(Stream([early]))
ok("3 permissible boundary trimming keeps the same samples", a2 == 40 and abs(eps2 - eps) < 1e-9 and np.array_equal(tr2.data, tr.data), (a2, eps2))

# 4. flags pinned; BREAK=double-taper must fail through the SUR method check
ok("4a remove_response flags pinned", bs.REMOVE_KW == {"output": "VEL", "pre_filt": [0.004, 0.008, 8.0, 9.5], "water_level": None, "zero_mean": False, "taper": False})
r = run(["/tmp/c5-break-dt"], {"BREAK": "double-taper"})
ok("4b BREAK=double-taper refused by the SUR envelope check", r.returncode != 0 and "does not reproduce the SUR envelope" in (r.stderr + r.stdout), (r.returncode, r.stderr[-200:]))

# 5. independent reprocessing of MBAR with ObsPy (explicit arguments, not the builder's functions) equals the committed envelope
inv = read_inventory(os.path.join(SRC, "II.MBAR.00.BHZ.2023-02-06.response.xml")); v = t.copy()
v.detrend("demean"); v.detrend("linear"); v.taper(0.05, type="hann")
v.remove_response(inventory=inv, output="VEL", pre_filt=[0.004, 0.008, 8.0, 9.5], water_level=None, zero_mean=False, taper=False)
hour = v.data[24000:24000 + 144000].astype(np.float64); env = np.stack([hour.reshape(-1, 40).min(1), hour.reshape(-1, 40).max(1)], 1).astype("<f4")
committed = open(os.path.join(OUT, M["assets"]["mbar_vel"]["file"]), "rb").read()
ok("5a independent reprocessing equals the committed MBAR envelope", env.tobytes() == committed)
ok("5b first displayed sample 01:15:00.019538", str(t.stats.starttime + 24000 / 40) == "2023-02-06T01:15:00.019538Z" == M["processing"]["crop"][0])
cnt = t.data[24000:168000]
ok("5c window counts as acquired (min, max, run)", (int(cnt.min()), int(cnt.max())) == (-2557364, 2513916) and M["measured"]["longest_identical_run"] == 4)
ok("5d peak 1,294.7 um/s at 01:41:35.17", M["measured"]["peak_um_s"] == 1294.7 and M["measured"]["peak_utc"].startswith("2023-02-06T01:41:35.1695"))

# 6. predictions: SUR reproduces §6 (shifted by its 19.536 ms first-sample offset); MBAR as assessed
sur = {m["kind"]: m["t_s"] for m in CMP["marks"]["sur"]}; mb = {m["kind"]: m["t_s"] for m in CMP["marks"]["mbar"]}
d6 = {m["kind"]: m["t"] for m in D6["marks"]}
ok("6a SUR marks reproduce §6 within 0.01 s", all(abs((sur[k] - 0.019536) - d6[k]) <= 0.01 for k in ("P", "S", "A")), (sur, d6))
ok("6b MBAR P and S as assessed (01:24:53.29, 01:30:47.07) within 0.01 s", abs(mb["P"] - 593.29) <= 0.01 and abs(mb["S"] - 947.07) <= 0.01, mb)
ok("6c delays from unrounded times", CMP["delays_s"]["P"] == 238.54 and CMP["delays_s"]["S"] == 441.12, CMP["delays_s"])

# 7. records-only association as predeclared
asc = M["association_records_only"]
ok("7 association consistent at both, recorded only", asc["sur"] == [1.09, "consistent with the event (association only)"] and asc["mbar"] == [-0.74, "consistent with the event (association only)"]
   and asc["cross_station_s"] == [240.37, 238.54] and "trigger" not in json.dumps(CMP).lower(), asc)

# 8. comparison file shape and pins
ok("8 comparison file: stations, offsets, bins, pins", [s["key"] for s in CMP["stations"]] == ["sur", "mbar"] and CMP["stations"][0]["file"][2] == S["assets"]["vel"]["sha256"]
   and CMP["stations"][1]["file"][2] == M["assets"]["mbar_vel"]["sha256"] and CMP["stations"][1]["samples_per_bin"] == 40 and CMP["stations"][0]["t0_s"] == 0.019536)
print(f"test_build_seismic_compare: {P} passed, {F} failed"); sys.exit(1 if F else 0)
