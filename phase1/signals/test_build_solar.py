#!/usr/bin/env python3
"""Tests for build_solar.py (SIGNALS section 10 preview). Expectations come from the NOAA files read here and from independent
arithmetic (fractions, not the builder's decimal code), not from the builder's own outputs:
  SIGNALS_SOLAR_SRC=<retained _source-data/signals-goes/> python phase1/signals/test_build_solar.py
"""
import json, os, re, subprocess, sys
from fractions import Fraction
import numpy as np
import netCDF4

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
SRC = os.environ["SIGNALS_SOLAR_SRC"]; OUT = os.path.join(ROOT, "assets/signals/solar"); B = os.path.join(ROOT, "phase1/signals/build_solar.py")
S = json.load(open(os.path.join(OUT, "SOURCE.json"))); A = S["assets"]["data"]
RAW = open(os.path.join(OUT, A["file"]), "rb").read(); D = json.loads(RAW)
P = F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])
def run(args, env=None, out=OUT):
    return subprocess.run([sys.executable, B, out] + args, env=dict(os.environ, **(env or {})), capture_output=True, text=True, cwd=ROOT)

def nc(name):
    d = netCDF4.Dataset(os.path.join(SRC, name)); d.set_auto_mask(False); return d
g18 = nc("sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc"); fs = nc("sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc")
# window from the epoch arithmetic: 2025-11-11 08:00 UTC is this many seconds after 2000-01-01 12:00 UTC (no leap seconds)
import datetime as dt
s0 = (dt.datetime(2025, 11, 11, 8) - dt.datetime(2000, 1, 1, 12)).total_seconds()
t = np.asarray(g18["time"][:]); i0 = int(np.where(t == s0)[0][0]); W = slice(i0, i0 + 240)

def level(x):   # independent: exact rational value of the float32, truncated to a tenth of its decade
    v = Fraction(float(np.float32(x)))
    for L, e in (("X", -4), ("M", -5), ("C", -6), ("B", -7), ("A", -8)):
        base = Fraction(10) ** e
        if v >= base:
            q = int(v / base * 10) ; return f"{L}{q // 10}.{q % 10}"
    return "below A1.0"

# 1. reproducibility
r = run(["--check", "--module", os.path.join(ROOT, "signals-solar.js")]); ok("1 --check byte-identical with module block", r.returncode == 0, r.stderr)
ok("1b SOURCE asset pin", len(RAW) == A["bytes"] and __import__("hashlib").sha256(RAW).hexdigest() == A["sha256"])
ok("1c module pins the asset", A["sha256"] in open(os.path.join(ROOT, "signals-solar.js")).read())
# 2. window and time
ok("2a window starts at index 480 (noon epoch)", i0 == 480, i0)
ok("2b derivative time block", D["time"] == {"t0": "2025-11-11T08:00:00Z", "step_s": 60, "n": 240, "stamp": "record start, UTC, no leap seconds"}, D["time"])
ok("2c 60 s steps in the file window", np.all(np.diff(t[W]) == 60))
# 3. values: exact float32 round trip, at most 9 significant figures, and 9 are needed
for ch in "ab":
    nat = np.asarray(g18[f"xrs{ch}_flux"][:])[W]
    ok(f"3a XRS-{ch.upper()} decodes to the file's float32", all(np.float32(v) == x for v, x in zip(D["channels"][ch]["flux"], nat)))
txt = re.findall(rb'"flux":\[([^\]]*)\]', RAW); digits = [len(x.split(b"e")[0].replace(b".", b"").lstrip(b"-")) for n in txt for x in n.split(b",")]
ok("3b at most 9 significant figures", max(digits) <= 9, max(digits)); ok("3c some values need 9 (the corrected statement)", max(digits) == 9, max(digits))
# 4. b_level: independent truncation for all 240; negative controls
natb = np.asarray(g18["xrsb_flux"][:])[W]
ok("4a b_level equals independent truncation (240)", D["channels"]["b"]["b_level"] == [level(x) for x in natb])
hm = [(dt.datetime(2025, 11, 11, 8) + dt.timedelta(minutes=k)).strftime("%H:%M") for k in range(240)]
k18, k14 = hm.index("08:18"), hm.index("10:14")
four = lambda x: (lambda v: next((f"{L}{int(v / Fraction(10) ** e * 10) // 10}.{int(v / Fraction(10) ** e * 10) % 10}" for L, e in (("X", -4), ("M", -5), ("C", -6), ("B", -7), ("A", -8)) if v >= Fraction(10) ** e), ""))(Fraction(f"{float(x):.3e}"))
ok("4b 08:18 stored C3.5; four figures would give C3.6", D["channels"]["b"]["b_level"][k18] == "C3.5" and four(natb[k18]) == "C3.6", (D["channels"]["b"]["b_level"][k18], four(natb[k18])))
ok("4c 10:14 stored X2.9; four figures would give X3.0", D["channels"]["b"]["b_level"][k14] == "X2.9" and four(natb[k14]) == "X3.0")
ok("4d peak 10:04 X5.1", D["channels"]["b"]["b_level"][hm.index("10:04")] == "X5.1")
# 5. quality arrays equal the file's
for ch in "ab":
    for k, v in (("flag", f"xrs{ch}_flag"), ("num", f"xrs{ch}_num"), ("excluded_mask", f"xrs{ch}_flag_excluded")):
        ok(f"5 {ch}.{k}", D["channels"][ch][k] == np.asarray(g18[v][:])[W].astype(int).tolist())
for k in ("electron_correction_flag", "xrs_primary_chan"):
    ok(f"5 shared.{k}", D["shared"][k] == np.asarray(g18[k][:])[W].astype(int).tolist())
ok("5b exclusion minutes: A 8, B 1 (10:50)", sum(1 for m in D["channels"]["a"]["excluded_mask"] if m) == 8 and [hm[i] for i, m in enumerate(D["channels"]["b"]["excluded_mask"]) if m] == ["10:50"])
# 6. events verbatim from the flare summary
ft = np.asarray(fs["time"][:]); sel = [i for i, x in enumerate(ft) if s0 <= x < s0 + 4 * 3600]
ok("6a ten rows", len(D["events"]) == 10 == len(sel))
ok("6b statuses, times, ids, classes verbatim", all(e["status"] == str(fs["status"][i]) and e["t"] == hm[int((ft[i] - s0) // 60)] and e["flare_id"] == int(fs["flare_id"][i])
    and (e["class"] or "") == str(fs["flare_class"][i]) for e, i in zip(D["events"], sel)))
ok("6c POST_EVENT fill kept as null", [e for e in D["events"] if e["status"] == "POST_EVENT"][0]["background_flux"] is None)
ok("6d peak classes", [e["class"] for e in D["events"] if e["status"] == "EVENT_PEAK"] == ["M1.4", "C6.8", "X5.1"])
# 7. GOES-19 stays out of the page's file; the cross-check matches the assessment
ok("7a no GOES-19 in the derivative", b"g19" not in RAW and b"GOES-19" not in RAW)
xb = S["cross_check"]["ratio_goes18_over_goes19"]["xrsb"]; ok("7b cross-check B median 0.987565 (assessment, GPT)", xb["median"] == 0.987565 and xb["p05"] == 0.980695 and xb["p95"] == 0.991949, xb)
ok("7c not normalised to 1 AU", S["quantity"]["au_normalised"] is False and "not normalised to 1 AU" in D["quantity"])
# 8. deliberate builder breaks must fail
for b in ("sig4", "class-from-rounded"):
    r = run([], {"BREAK": b}, out="/tmp/build_solar_break"); ok(f"8 BREAK={b} fails the build", r.returncode != 0, r.stdout[-200:])

print(f"test_build_solar: {P} passed, {F} failed")
sys.exit(1 if F else 0)
