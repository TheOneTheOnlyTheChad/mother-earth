#!/usr/bin/env python3
"""Tests for phase1/signals/build_infrasound.py (SIGNALS section 7 branch preview, 4 Dec 2026).

  SIGNALS_INFRASOUND_SRC=<retained _source-data/signals-infrasound/> python3 phase1/signals/test_build_infrasound.py

Expectations are recomputed here from the retained file with this file's own reader (h5py, not the builder's netCDF4) and its own
rounding (exact fractions of the shortest decimal repr, half away from zero; not the builder's Decimal helper): every displayed
field of all ten entries, the four premature-rounding cases, spread availability by the all-window count, window states, the
published entry, sizes and pins. Builder breaks (double-round, spread-by-ndom, attribute-0800, num-swapped) and a tampered copy of
the source (one byte changed; truncated) must make the build fail.
"""
import hashlib, json, math, os, shutil, stat, subprocess, sys, tempfile
from fractions import Fraction
import h5py   # pip install h5py

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..", "..")
SRC = os.environ["SIGNALS_INFRASOUND_SRC"]
NAME = "IS26_2013_maw_20-70mHz_30min.nc"
ASSET = os.path.join(ROOT, "assets/signals/infrasound/is26-2013-02-14-16-maw.json")
BUILD = os.path.join(HERE, "build_infrasound.py")
P = 0; F = 0
def ok(name, cond, info=""):
    global P, F
    if cond: P += 1
    else: F += 1; print("FAIL", name, str(info)[:300])

def r1(x, step):
    """Independent single rounding: exact fraction of the shortest repr, half away from zero."""
    q = Fraction(repr(float(x))) / Fraction(step); n = math.floor(abs(q) + Fraction(1, 2)); n = -n if q < 0 else n
    v = n * Fraction(step)
    return int(v) if Fraction(step) == 1 else float(v)

raw = open(ASSET, "rb").read(); D = json.loads(raw); C = D["columns"]
E = [dict(zip(C, e)) for e in D["entries"]]
ok("1 size within the 3,000 B cap (D9); no trailing newline; ASCII", len(raw) <= 3000 and not raw.endswith(b"\n") and all(c < 128 for c in raw), len(raw))
ok("2 key order", list(D) == ["schema", "source", "label_basis", "first_label", "last_label", "step_min", "n", "rounding", "steps", "columns", "flag", "entries"], list(D))
ok("3 identity, time basis, rounding rule", D["schema"] == "me-signals-infrasound-1" and D["source"]["doi"] == "10.25928/bgrseis_bblf-ifsd" and D["source"]["licence"] == "CC-BY-4.0"
   and D["label_basis"] == "end of 30-min window, UTC" and D["rounding"] == "once from the source value, half away from zero")
ok("3b no amplitude, period-at-maximum-amplitude, family-size, correlation or Fisher fields", not set(C) & {"a_p2p", "a_rms", "p_max", "amp", "f_size", "corr", "fish"}, C)

f = h5py.File(os.path.join(SRC, NAME), "r")
lab = lambda v: [bytes(f[v][:, i]).decode() for i in range(f[v].shape[1])]
T, TP = lab("time"), lab("time_p")
num, flag, azim, freq, vapp, tdur, Q, sens = (f[k][:] for k in ("num", "flag", "azim", "freq", "vapp", "t_dur", "Q", "sens"))
i0 = T.index("20130214T003000"); win = list(range(i0, i0 + 144))
ok("4 window: 144 labels 14 Feb 00:30 .. 17 Feb 00:00 UTC, 30 min apart", T[win[0]] == D["first_label"] and T[win[-1]] == D["last_label"] == "20130217T000000" and D["n"] == 144)
ok("5 flag array equals the source flags for the window", D["flag"] == [int(flag[0, j]) for j in win])
ent = [j for j in win if num[1, j] > 0]
ok("6 window states: 10 entries, 134 no detection, 0 no data", len(ent) == 10 == len(E) and sum(1 for j in win if num[1, j] == 0) == 134 and D["flag"].count(3) == 0)
ok("7 num order: all-window count >= dominant count everywhere in the file", bool((num[1] >= num[0]).all()) and bool((num[1] > num[0]).any()))
FIELDS = {"baz": (lambda p: azim[0, p], "0.1"), "baz_sd": (lambda p: azim[1, p], "0.1"), "f": (lambda p: freq[0, p], "0.001"), "f_sd": (lambda p: freq[1, p], "0.001"),
          "v": (lambda p: vapp[0, p], "1"), "v_sd": (lambda p: vapp[1, p], "1"), "dur": (lambda p: tdur[0, p], "1"), "q": (lambda p: Q[0, p], "0.01"),
          "period": (lambda p: 1.0 / freq[0, p], "1")}
for e, j in zip(E, ent):
    p = TP.index(T[j]); n_all = int(num[1, j])
    ok(f"8 {e['t']}: label and counts (dominant {int(num[0, j])}, all {n_all}) and sensors", e["t"] == T[j] and e["n_dom"] == int(num[0, j]) and e["n_all"] == n_all
       and [e["sens_array"], e["sens_max"]] == [int(sens[0, p]), int(sens[1, p])], e)
    for k, (get, step) in FIELDS.items():
        want = None if k.endswith("_sd") and n_all == 1 else r1(get(p), step)
        ok(f"9 {e['t']} {k}: one rounding of the source value ({want})", e[k] == want, [e[k], want])
pub = [e["t"] for e in E if e["attribution"] == "published"]
ok("10 exactly one published attribution, 15 Feb 07:30 UTC; all others unresolved", pub == ["20130215T073000"] and all(e["attribution"] in ("published", "unresolved") for e in E), pub)
P73 = next(e for e in E if e["t"] == "20130215T073000")
ok("11 published entry as in Hupe et al. 2022 sect. 5.2: 54.8 deg, 1.7 deg, 585 s, 5/5, Q 0.94", (P73["baz"], P73["baz_sd"], P73["dur"], P73["n_dom"], P73["n_all"], P73["q"]) == (54.8, 1.7, 585, 5, 5, 0.94), P73)
E80 = next(e for e in E if e["t"] == "20130215T080000"); E2000 = next(e for e in E if e["t"] == "20130216T200000")
ok("12 15 Feb 08:00: 1 of 2 detections keeps its 6.4 deg spread; unattributed", E80["n_dom"] == 1 and E80["n_all"] == 2 and E80["baz_sd"] == 6.4 and E80["attribution"] == "unresolved", E80)
ok("13 sub-step spreads stored as 0 with two detections (15 Feb 08:00 frequency, 16 Feb 20:00 speed)", E80["f_sd"] == 0 and E2000["v_sd"] == 0 and E2000["n_all"] == 2, [E80, E2000])
ok("14 spreads null exactly where the window holds one detection", all((e[k] is None) == (e["n_all"] == 1) for e in E for k in ("baz_sd", "f_sd", "v_sd")))
for t, k, want, twice in [("20130216T203000", "v", 491, 492), ("20130214T070000", "dur", 229, 230), ("20130214T063000", "period", 14, 15), ("20130215T080000", "period", 15, 16)]:
    e = next(x for x in E if x["t"] == t); p = TP.index(t)
    src = float(FIELDS[k][0](p)); pre = math.floor(round(src, 1) + 0.5)
    ok(f"15 rounding case {t} {k}: stored {want}; premature rounding would give {twice}", e[k] == want and pre == twice, [e[k], src, pre])
src = json.load(open(os.path.join(ROOT, "assets/signals/infrasound/SOURCE.json")))
ok("16 SOURCE.json pins the asset and records the selection", src["assets"]["data"]["sha256"] == hashlib.sha256(raw).hexdigest() and src["assets"]["data"]["bytes"] == len(raw)
   and src["selection"] == {"first_label": "20130214T003000", "last_label": "20130217T000000", "windows": 144, "entries": 10, "windows_without_entry": 134, "windows_without_data": 0})
js = open(os.path.join(ROOT, "signals-infrasound.js"), encoding="utf-8").read()
ok("17 module carries the asset pin and the entry labels", hashlib.sha256(raw).hexdigest() in js and f'"is26-2013-02-14-16-maw.json",{len(raw)},' in js and '"published":"20130215T073000"' in js)
env = dict(os.environ)
r = subprocess.run([sys.executable, BUILD, os.path.join(ROOT, "assets/signals/infrasound"), "--check", "--module", os.path.join(ROOT, "signals-infrasound.js")], capture_output=True, text=True, env=env)
ok("18 builder --check reproduces the committed files and module block", r.returncode == 0, r.stdout + r.stderr)
for brk, msg in (("double-round", "single rounding of the source gives"), ("spread-by-ndom", "single rounding of the source gives 6.4"),
                 ("attribute-0800", "published attribution at"), ("num-swapped", "20130215T080000")):
    t = tempfile.mkdtemp(); r = subprocess.run([sys.executable, BUILD, t], capture_output=True, text=True, env=dict(env, BREAK=brk))
    ok(f"19 BREAK={brk} makes the build fail", r.returncode != 0 and msg in (r.stdout + r.stderr), r.stdout + r.stderr)
def tampered(edit):
    d = tempfile.mkdtemp(); shutil.copy(os.path.join(SRC, NAME), d); os.chmod(os.path.join(d, NAME), stat.S_IRUSR | stat.S_IWUSR)
    edit(os.path.join(d, NAME)); t = tempfile.mkdtemp()
    return subprocess.run([sys.executable, BUILD, t], capture_output=True, text=True, env=dict(env, SIGNALS_INFRASOUND_SRC=d))
def flip(p): b = bytearray(open(p, "rb").read()); b[500000] ^= 1; open(p, "wb").write(bytes(b))
r = tampered(flip); ok("20 one changed byte in the source file stops the build (sha256)", r.returncode != 0 and "sha256 differs" in r.stdout + r.stderr, r.stdout + r.stderr)
def short(p): open(p, "wb").write(open(p, "rb").read()[:-1])
r = tampered(short); ok("21 a truncated source file stops the build (size)", r.returncode != 0 and "expected 997890" in r.stdout + r.stderr, r.stdout + r.stderr)
# r1 (GPT preview review R1): the builder's own output-schema rules reject malformed required fields, ranges, spreads and sensors
sys.path.insert(0, HERE); import importlib; bi = importlib.import_module("build_infrasound")
def rejects(edit):
    x = json.loads(raw); e = next(r for r in x["entries"] if r[0] == "20130215T073000"); edit(e, x)
    try: bi.check_schema(x); return False
    except SystemExit: return True     # the builder's own schema failure
    except Exception: return False     # a crash is not a schema rejection
ci = {c: i for i, c in enumerate(C)}
ok("22 builder schema accepts the committed data (positive control)", not rejects(lambda e, x: None))
for name, edit in [("Q null", lambda e, x: e.__setitem__(ci["q"], None)), ("Q as a string", lambda e, x: e.__setitem__(ci["q"], "0.94")),
                   ("direction null", lambda e, x: e.__setitem__(ci["baz"], None)), ("duration null", lambda e, x: e.__setitem__(ci["dur"], None)),
                   ("period null", lambda e, x: e.__setitem__(ci["period"], None)), ("duration -1", lambda e, x: e.__setitem__(ci["dur"], -1)),
                   ("duration 0", lambda e, x: e.__setitem__(ci["dur"], 0)), ("period -1", lambda e, x: e.__setitem__(ci["period"], -1)),
                   ("period 13", lambda e, x: e.__setitem__(ci["period"], 13)), ("direction spread -1", lambda e, x: e.__setitem__(ci["baz_sd"], -1.0)),
                   ("frequency spread negative", lambda e, x: e.__setitem__(ci["f_sd"], -0.002)), ("speed spread -4", lambda e, x: e.__setitem__(ci["v_sd"], -4)),
                   ("direction spread 181", lambda e, x: e.__setitem__(ci["baz_sd"], 181.0)),
                   ("sensors 0 of 0", lambda e, x: (e.__setitem__(ci["sens_max"], 0), e.__setitem__(ci["sens_array"], 0))),
                   ("sensors 4 of 4", lambda e, x: (e.__setitem__(ci["sens_max"], 4), e.__setitem__(ci["sens_array"], 4))),
                   ("sensors 2 of 5", lambda e, x: e.__setitem__(ci["sens_max"], 2))]:
    ok(f"23 builder schema rejects: {name}", rejects(edit))
for name, edit in [("Q 0", lambda e, x: e.__setitem__(ci["q"], 0)), ("direction spread 0 with five detections", lambda e, x: e.__setitem__(ci["baz_sd"], 0.0))]:
    ok(f"24 builder schema accepts: {name} (positive control)", not rejects(edit))
print(f"test_build_infrasound: {P} passed, {F} failed")
sys.exit(1 if F else 0)
