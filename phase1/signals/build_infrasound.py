#!/usr/bin/env python3
"""SIGNALS section 7 (Infrasound) builder: the data file for signals-infrasound.js from the retained BGR maw product file.

Usage:
  SIGNALS_INFRASOUND_SRC=<retained _source-data/signals-infrasound/> python3 phase1/signals/build_infrasound.py <out_dir> [--stamp-module signals-infrasound.js]
  SIGNALS_INFRASOUND_SRC=... python3 phase1/signals/build_infrasound.py assets/signals/infrasound --check [--module signals-infrasound.js]

Contract: docs/concepts/SIGNALS-SECTION7-ASSESSMENT-AND-PROPOSAL.md rev 2.1 (GPT PASS, R1-R2 closed) and Chad's decisions D1-D11 and
build go (4 Dec 2026): BGR "maw" infrasound product v1.0 (0.02-0.07 Hz, 30-min windows; doi:10.25928/bgrseis_bblf-ifsd; CC BY 4.0),
station IS26, windows ending 14 Feb 2013 00:30 to 17 Feb 2013 00:00 UTC (144 windows, 10 entries).
- Input: IS26_2013_maw_20-70mHz_30min.nc, pinned by size, sha256 and the provider's ZIP-index CRC-32. Any mismatch stops the build.
- Variables read: time, time_p, azim, freq, vapp, t_dur, Q, num, sens, flag, lat, lon, elev. Never a_p2p, a_rms or p_max (D2: amplitude
  excluded; the period at maximum amplitude is not shown).
- num: first component = detections within the dominant azimuth +-5 deg, second = all detections in the window (file attribute; the
  paper's prose reverses it; checked here: second >= first everywhere in the window).
- Rounding (GPT R2): each field is rounded ONCE, from the source float's shortest decimal repr, half away from zero, to its display step
  (direction and its spread 0.1 deg, frequency and its spread 0.001 Hz, speed and its spread 1 m/s, duration 1 s, Q 0.01, computed
  period 1 s = 1 / source centre frequency). No intermediate precision is stored.
- Spread availability (GPT R1): spreads are null exactly where the window holds one detection (all-window count 1).
- Attribution: "published" only for 15 Feb 2013 07:30 UTC (Hupe et al. 2022, sect. 5.2: Chelyabinsk fireball); every other entry
  "unresolved".
- Representation: UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline; entries as arrays in the order
  of `columns`.
- The builder applies the page's schema rules to its own output (required finite fields and physical ranges, nonnegative spreads,
  sensors 3..5 of the pinned 5, counts) and re-derives every stored value from the source with the same round_once function: a
  consistency check, not an independent rounding. The independent comparison is phase1/signals/test_build_infrasound.py (h5py reader,
  exact-fraction rounding).
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=double-round | spread-by-ndom | attribute-0800 | num-swapped must make the build fail.
"""
import hashlib, json, math, os, shutil, sys, tempfile, zlib
from decimal import Decimal, ROUND_HALF_UP

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_INFRASOUND_SRC", "")
NC = ("IS26_2013_maw_20-70mHz_30min.nc", 997890, "91c90098159d585040b74cb14710ea299fcd8224cecf99b3d2f494fa71a00d30", "f554a88d")
FIRST, LAST, N = "20130214T003000", "20130217T000000", 144
PUBLISHED = "20130215T073000"
SCHEMA = "me-signals-infrasound-1"
SOURCE_ID = {"doi": "10.25928/bgrseis_bblf-ifsd", "product": "maw 0.02-0.07 Hz, 30 min", "version": "1.0", "licence": "CC-BY-4.0",
             "station": "IS26 48.85N 13.71E 1110 m"}
BASIS = "end of 30-min window, UTC"
ROUNDING = "once from the source value, half away from zero"
STEPS = {"baz": "0.1", "baz_sd": "0.1", "f": "0.001", "f_sd": "0.001", "v": "1", "v_sd": "1", "dur": "1", "q": "0.01", "period": "1"}
COLUMNS = ["t", "baz", "baz_sd", "f", "f_sd", "v", "v_sd", "dur", "q", "period", "n_dom", "n_all", "sens_max", "sens_array", "attribution"]
RANGE = {"baz": (0, 360), "f": (0.02, 0.07), "v": (300, 500), "dur": (1, math.inf), "q": (0, 1), "period": (14, 50)}
ARRAY = 5   # IS26 array size (pinned)
DATA = "is26-2013-02-14-16-maw.json"
DATA_CAP = 3000   # D9: data <= 3,000 B
LAST_CHECKED = "2026-12-04"


def fail(msg): sys.exit("build_infrasound: " + msg)
def need(cond, msg):
    if not cond: fail(msg)


def encode(o):
    return json.dumps(o, separators=(",", ":"), ensure_ascii=True).encode("utf-8")


def round_once(x, step):
    """Round half away from zero, once, on the float's shortest decimal repr."""
    d = Decimal(repr(float(x))); q = Decimal(step)
    r = d.copy_abs().quantize(q, rounding=ROUND_HALF_UP)
    r = -r if d < 0 else r
    return int(r) if q == 1 else float(r)


def on_step(v, step):
    k = v / float(step)
    return abs(k - round(k)) < 1e-9


def read_source():
    import netCDF4   # pip install netCDF4
    need(SRC and os.path.isdir(SRC), "set SIGNALS_INFRASOUND_SRC to the retained source folder")
    name, size, sha, crc = NC
    path = os.path.join(SRC, name); raw = open(path, "rb").read()
    need(len(raw) == size, f"{name}: {len(raw)} B, expected {size}")
    need(hashlib.sha256(raw).hexdigest() == sha, f"{name}: sha256 differs from the retained pin")
    need("%08x" % (zlib.crc32(raw) & 0xFFFFFFFF) == crc, f"{name}: CRC-32 differs from the provider's ZIP index")
    ds = netCDF4.Dataset(path); ds.set_auto_mask(False)
    need(str(ds.getncattr("product_version")) == "1.0", "product_version")
    need("CC BY 4.0" in str(ds.getncattr("license")), "licence attribute")
    lab = lambda v: [b"".join(ds[v][:][:, i]).decode() for i in range(ds[v].shape[1])]
    V = {k: ds[k][:] for k in ("azim", "freq", "vapp", "t_dur", "Q", "num", "sens", "flag")}
    st = (float(ds["lat"][:].item()), float(ds["lon"][:].item()), float(ds["elev"][:].item()))
    need(st == (48.85, 13.71, 1110.0), f"station position {st}")
    return lab("time"), lab("time_p"), V


def check_schema(D):
    """The page's rules (module checkData), applied to the builder's own output."""
    need(list(D) == ["schema", "source", "label_basis", "first_label", "last_label", "step_min", "n", "rounding", "steps", "columns", "flag", "entries"], f"keys {list(D)}")
    need(D["schema"] == SCHEMA and D["source"] == SOURCE_ID and D["label_basis"] == BASIS and D["rounding"] == ROUNDING, "identity fields")
    need(D["first_label"] == FIRST and D["last_label"] == LAST and D["step_min"] == 30 and D["n"] == N, "time axis")
    need(D["steps"] == {k: float(v) if "." in v else int(v) for k, v in STEPS.items()} and D["columns"] == COLUMNS, "steps/columns")
    need(len(D["flag"]) == N and all(f in (1, 2, 3) for f in D["flag"]), "flag array")
    times = [label(i) for i in range(N)]; prev = -1; pub = []
    for e in D["entries"]:
        r = dict(zip(COLUMNS, e)); need(len(e) == len(COLUMNS), "entry length")
        need(r["t"] in times, f"entry label {r['t']}"); i = times.index(r["t"]); need(i > prev, "entries not increasing"); prev = i
        need(D["flag"][i] in (1, 2), f"{r['t']}: entry where flag is {D['flag'][i]}")
        for k, (lo, hi) in RANGE.items():   # required, finite, physical range (period = 1/f; duration is a sum, no upper limit)
            v = r[k]; need(isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v) and lo <= v <= hi and not (k == "baz" and v >= 360), f"{r['t']}: {k}={v!r} missing or out of range")
        need(all(isinstance(r[k], int) and not isinstance(r[k], bool) for k in ("n_dom", "n_all")) and 1 <= r["n_dom"] <= r["n_all"], f"{r['t']}: counts {r['n_dom']}/{r['n_all']}")
        need(isinstance(r["sens_max"], int) and r["sens_array"] == ARRAY and 3 <= r["sens_max"] <= r["sens_array"], f"{r['t']}: sensors {r['sens_max']}/{r['sens_array']}")
        for k in ("baz_sd", "f_sd", "v_sd"):
            need((r[k] is None) == (r["n_all"] == 1), f"{r['t']}: {k} null must mean exactly one detection")
            need(r[k] is None or (isinstance(r[k], (int, float)) and math.isfinite(r[k]) and r[k] >= 0 and not (k == "baz_sd" and r[k] > 180)), f"{r['t']}: {k}={r[k]!r} negative or out of range")
        for k, s in STEPS.items():
            if r[k] is not None: need(on_step(r[k], s), f"{r['t']}: {k}={r[k]} not on its {s} step")
        need(r["attribution"] in ("published", "unresolved"), "attribution value")
        if r["attribution"] == "published": pub.append(r["t"])
    need(pub == [PUBLISHED], f"published attribution at {pub}")


def label(i):
    import datetime as dt
    t0 = dt.datetime(2013, 2, 14, 0, 30)
    return (t0 + dt.timedelta(minutes=30 * i)).strftime("%Y%m%dT%H%M%S")


def build(out):
    T, TP, V = read_source()
    need(len(T) == 17520 and len(TP) == 1029, "time axis lengths")
    i0, i1 = T.index(FIRST), T.index(LAST); need(i1 - i0 + 1 == N, "window length")
    win = list(range(i0, i1 + 1)); need([T[j] for j in win] == [label(k) for k in range(N)], "window labels")
    num = V["num"]
    need(all(num[1, j] >= num[0, j] for j in win), "num: all-window count below the dominant count (column order)")
    flags = [int(V["flag"][0, j]) for j in win]
    entries, expect = [], []
    for k, j in enumerate(win):
        t = T[j]
        if num[1, j] == 0:
            need(t not in TP, f"{t}: product row without detections"); continue
        need(flags[k] in (1, 2), f"{t}: detections where flag is {flags[k]}")
        p = TP.index(t)
        src = {"baz": V["azim"][0, p], "baz_sd": V["azim"][1, p], "f": V["freq"][0, p], "f_sd": V["freq"][1, p], "v": V["vapp"][0, p],
               "v_sd": V["vapp"][1, p], "dur": V["t_dur"][0, p], "q": V["Q"][0, p], "period": 1.0 / V["freq"][0, p]}
        n_dom, n_all = int(num[0, j]), int(num[1, j])
        if BREAK == "num-swapped": n_dom, n_all = n_all, n_dom
        row = {"t": t}
        for key, v in src.items():
            if key.endswith("_sd") and (n_dom if BREAK == "spread-by-ndom" else n_all) == 1:
                row[key] = None
            elif BREAK == "double-round" and STEPS[key] == "1":
                row[key] = int(math.floor(round(float(v), 1) + 0.5))   # premature 0.1 rounding, then JavaScript Math.round
            else:
                row[key] = round_once(v, STEPS[key])
        row.update({"n_dom": n_dom, "n_all": n_all, "sens_max": int(V["sens"][1, p]), "sens_array": int(V["sens"][0, p]),
                    "attribution": "published" if t == PUBLISHED or (BREAK == "attribute-0800" and t == "20130215T080000") else "unresolved"})
        entries.append([row[c] for c in COLUMNS])
        expect.append((t, src, int(num[1, j])))
    need(len(entries) == 10, f"{len(entries)} entries, expected 10")
    for e, (t, src, n_all_src) in zip(entries, expect):   # consistency: stored values against round_once of the source (same function)
        r = dict(zip(COLUMNS, e))
        for key, v in src.items():
            want = None if key.endswith("_sd") and n_all_src == 1 else round_once(v, STEPS[key])
            need(r[key] == want, f"{t}: {key} stored {r[key]}, single rounding of the source gives {want}")
    D = {"schema": SCHEMA, "source": SOURCE_ID, "label_basis": BASIS, "first_label": FIRST, "last_label": LAST, "step_min": 30, "n": N,
         "rounding": ROUNDING, "steps": {k: float(v) if "." in v else int(v) for k, v in STEPS.items()}, "columns": COLUMNS,
         "flag": flags, "entries": entries}
    check_schema(D)
    blob = encode(D)
    need(len(blob) <= DATA_CAP, f"data file {len(blob)} B over the {DATA_CAP} B cap")
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(blob)
    name, size, sha, crc = NC
    source = {
        "schema": "me-signals-infrasound-source-1",
        "built_by": "phase1/signals/build_infrasound.py",
        "environment": {"python": sys.version.split()[0]},
        "input": {"product": "Very low frequency ('maw') data products of the International Monitoring System's infrasound stations, BGR, doi:10.25928/bgrseis_bblf-ifsd (Hupe, Ceranna, Le Pichon, Matoza, Mialle 2021); method: Hupe et al. 2022, ESSD 14, 4201-4230, doi:10.5194/essd-14-4201-2022",
                  "licence": "CC BY 4.0 (README, file attribute, BGR metadata)", "station": "IS26 (Freyung, Germany), 48.85N 13.71E (provider-rounded), 1110 m",
                  "file": {"name": name, "bytes": size, "sha256": sha, "crc32_provider_index": crc, "product_version": "1.0", "zip_member": "2013/" + name},
                  "zip": {"url": "https://download.bgr.de/bgr/geophysik/Infrasound_maw_product/netCDF/BGR_infrasound_maw_product.zip", "bytes": 135729707,
                          "last_modified": "Mon, 24 Nov 2025 11:54:28 GMT", "retrieval": "byte ranges (index + member), 2026-12-04 09:44:08-09:44:48 UTC, Chad's Chrome"},
                  "last_checked": LAST_CHECKED},
        "selection": {"first_label": FIRST, "last_label": LAST, "windows": N, "entries": len(entries),
                      "windows_without_entry": sum(1 for k, j in enumerate(win) if num[1, j] == 0), "windows_without_data": flags.count(3)},
        "rounding": {"rule": ROUNDING, "steps": STEPS, "period": "computed by Mother Earth as 1 / source centre frequency, then rounded once"},
        "not_used": ["a_p2p, a_rms (amplitude excluded, D2)", "p_max (period at maximum amplitude, not shown)", "f_size, corr, fish (not shown)"],
        "assets": {"data": {"file": DATA, "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest()}},
        "changes_from_source": ["one station and 144 windows selected", "listed fields rounded once to the display precision", "period computed from the centre frequency",
                                "spreads withheld (null) where the window holds one detection", "attribution field added (published only at 15 Feb 2013 07:30 UTC)"],
    }
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(source, indent=1, ensure_ascii=False) + "\n")
    block = {"data": [DATA, len(blob), hashlib.sha256(blob).hexdigest()], "entries": [e[0] for e in entries], "published": PUBLISHED}
    return block, blob, source


def module_block(block):
    return "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END BUILDER DATA */"


def main():
    args = sys.argv[1:]
    if not args: fail(__doc__)
    out = args[0]
    if "--check" in args:
        tmp = tempfile.mkdtemp()
        try:
            block, _, _ = build(tmp)
            names = sorted(os.listdir(tmp)); have = sorted(os.listdir(out))
            need(names == have, f"asset list differs: built {names} vs {have}")
            for n in names:
                if n == "SOURCE.json":
                    a = json.load(open(os.path.join(tmp, n))); b = json.load(open(os.path.join(out, n)))
                    a.pop("environment"); b.pop("environment"); need(a == b, "SOURCE.json differs")
                else:
                    need(open(os.path.join(tmp, n), "rb").read() == open(os.path.join(out, n), "rb").read(), f"{n} differs from the committed asset")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(module_block(block) in js, "module builder block differs")
            print("build_infrasound --check: OK", len(names), "files identical")
        finally:
            shutil.rmtree(tmp)
        return
    block, blob, source = build(out)
    if "--stamp-module" in args:
        p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
        a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
        open(p, "w", encoding="utf-8").write(js[:a] + module_block(block) + js[b:])
    print(json.dumps(source["assets"]), len(block["entries"]), "entries")


if __name__ == "__main__":
    main()
