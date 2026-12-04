#!/usr/bin/env python3
"""SIGNALS section 8 (Schumann resonances) builder: the data file for signals-schumann.js from the retained Zenodo files.

Usage:
  SIGNALS_SCHUMANN_SRC=<retained _source-data/signals-schumann/> python3 phase1/signals/build_schumann.py <out_dir> [--stamp-module signals-schumann.js]
  SIGNALS_SCHUMANN_SRC=... python3 phase1/signals/build_schumann.py assets/signals/schumann --check [--module signals-schumann.js]

Contract: docs/concepts/SIGNALS-SECTION8-ASSESSMENT-AND-PROPOSAL.md rev 2.1 (GPT PASS, R1-R2 closed) and Chad's decisions D1-D9 and
build go (4 Dec 2026): Zenodo record 13220677 v2.0 (CC BY 4.0), Nagycenk (NCK) Ez peak frequencies of modes 1-3, 10-20 Feb 2023,
one value per 30-minute source UT label, 528 slots per mode, day-major. Amplitude left out (D2); model files not used (D6).
- Inputs: NCK_f1/f2/f3_2023_02_10-20.txt and the record's metadata export, each pinned by size and sha256; the three data files also
  by Zenodo's MD5 (computed from the bytes and compared with the pin and with the export's own file list). Any mismatch stops the build.
- Parsing: tab-separated; header "Time [UT]" + 11 day columns 2023/02/10..2023/02/20 + trailing tab; 48 rows labelled 0.0..23.5 (step 0.5)
  + trailing tab; every value a token d.ddde+-dd or "nan". "nan" becomes null, never 0 or an interpolated value.
- Gaps: null exactly at day-major indices 469, 470, 475 (19 Feb, source labels 18:30, 19:00, 21:30) in all three modes, nowhere else.
- Values: float(token) stored unchanged (no rounding); each must lie in its complex-demodulation range (7-9, 13-15, 19-21 Hz).
- Representation: UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline. Keys: schema, source, start_utc
  (origin of the nominal source-label axis, not a claim about the averaging window), time_label_basis, step_min, n, units, modes {f1,f2,f3}.
- The builder runs the page's schema rules on its own output and checks every value against its source token.
- SOURCE.json records inputs, hashes, counts and the representation; it is not fetched by the page.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=zero-for-gap (nan -> 0) or BREAK=fill-gap (nan -> previous value) must make the build fail (its own schema check catches them).
"""
import hashlib, json, os, re, shutil, sys, tempfile

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_SCHUMANN_SRC", "")
FILES = {  # name: (bytes, sha256, Zenodo md5)
    "NCK_f1_2023_02_10-20.txt": (5662, "62b793fc25918a7f532e93c037cacc74446fac556cabecfb139f5bac1b5a6db6", "1d2417b6146266aa4168aa4c71a11818"),
    "NCK_f2_2023_02_10-20.txt": (5662, "20569ad6764b8318c7fc52e787e5e76d07c2a1223f6c91a72debf4d9ee76d2c8", "a440d20d0155a8a84637d5180972d7de"),
    "NCK_f3_2023_02_10-20.txt": (5662, "b38c4174240ef9c4cf1a9d9a95bde25f46fec8173ee8bd7529c46a9558884c5e", "4dd4bf3f42fdfb1964ff869a177f65d9"),
}
EXPORT = ("zenodo-13220677-export.json", 22180, "1268154b5b514fb56c1780b27e6e870f2911d62456b6289f626288b8579a6e08")
MODES = [("f1", "NCK_f1_2023_02_10-20.txt", 7.0, 9.0), ("f2", "NCK_f2_2023_02_10-20.txt", 13.0, 15.0), ("f3", "NCK_f3_2023_02_10-20.txt", 19.0, 21.0)]
DAYS = ["2023/02/%02d" % d for d in range(10, 21)]
TIMES = [i * 0.5 for i in range(48)]
N = 528
NULLS = [469, 470, 475]
TOKEN = re.compile(r"-?\d\.\d{3}e[+-]\d\d")
SCHEMA = "me-signals-schumann-1"
SOURCE_ID = {"doi": "10.5281/zenodo.13220677", "version": "2.0", "licence": "CC-BY-4.0", "station": "NCK 47.6N 16.7E", "component": "Ez"}
START = "2023-02-10T00:00Z"
BASIS = "nominal source UT label; averaging-interval position not documented"
DATA = "nck-2023-02-10-20-freq.json"
DATA_CAP = 11000   # D9: data <= 11,000 B
LAST_CHECKED = "2026-12-04"


def fail(msg): sys.exit("build_schumann: " + msg)
def need(cond, msg):
    if not cond: fail(msg)


def encode(o):
    return json.dumps(o, separators=(",", ":"), ensure_ascii=True).encode("utf-8")


def pinned(name, size, sha, md5=None):
    raw = open(os.path.join(SRC, name), "rb").read()
    need(len(raw) == size, f"{name}: {len(raw)} B, expected {size}")
    need(hashlib.sha256(raw).hexdigest() == sha, f"{name}: sha256 differs from the retained pin")
    if md5 is not None:
        need(hashlib.md5(raw).hexdigest() == md5, f"{name}: MD5 differs from Zenodo's")
    return raw


def parse(name, raw):
    """Returns the day-major list of 528 tokens (str or None) after checking the layout."""
    lines = raw.decode("ascii").split("\n")
    need(lines[-1] == "" and all(l for l in lines[:-1]), f"{name}: line structure")
    rows = [l.split("\t") for l in lines[:-1]]
    need(rows[0] == ["Time [UT]"] + DAYS + [""], f"{name}: header {rows[0][:3]}...")
    need(len(rows) == 49, f"{name}: {len(rows) - 1} data rows")
    grid = []
    for t, r in zip(TIMES, rows[1:]):
        need(len(r) == 13 and r[-1] == "" and r[0] == f"{t:.1f}", f"{name}: row {r[0]}")
        for tok in r[1:12]:
            need(tok == "nan" or TOKEN.fullmatch(tok), f"{name}: token {tok!r}")
        grid.append(r[1:12])
    return [grid[i][j] if grid[i][j] != "nan" else None for j in range(11) for i in range(48)]


def check_schema(D):
    """The page's rules (module checkData), applied to the builder's own output."""
    need(list(D.keys()) == ["schema", "source", "start_utc", "time_label_basis", "step_min", "n", "units", "modes"], f"keys {list(D.keys())}")
    need(D["schema"] == SCHEMA and D["source"] == SOURCE_ID and D["start_utc"] == START and D["time_label_basis"] == BASIS, "identity fields")
    need(D["step_min"] == 30 and D["n"] == N and D["units"] == "Hz", "axis fields")
    need(list(D["modes"].keys()) == ["f1", "f2", "f3"], "mode keys")
    for k, _, lo, hi in MODES:
        a = D["modes"][k]
        need(len(a) == N, f"{k}: length {len(a)}")
        need([i for i, v in enumerate(a) if v is None] == NULLS, f"{k}: nulls at {[i for i, v in enumerate(a) if v is None]}")
        need(all(v is None or (isinstance(v, float) and lo <= v <= hi) for v in a), f"{k}: value outside {lo}-{hi} Hz")


def build(out):
    need(SRC and os.path.isdir(SRC), "set SIGNALS_SCHUMANN_SRC to the retained source folder")
    exp_raw = pinned(*EXPORT)
    entries = json.loads(exp_raw)["files"]["entries"]
    need(json.loads(exp_raw)["metadata"]["version"] == "2.0", "export: record version")
    need([r["id"] for r in json.loads(exp_raw)["metadata"]["rights"]] == ["cc-by-4.0"], "export: licence")
    modes, inputs, counts = {}, {}, {}
    for k, name, lo, hi in MODES:
        size, sha, _ = FILES[name]
        raw = pinned(name, size, sha, FILES[name][2])
        md5 = hashlib.md5(raw).hexdigest()
        need(entries[name]["checksum"] == "md5:" + md5, f"{name}: MD5 differs from the export's file list")
        toks = parse(name, raw)
        vals, prev = [], None
        for t in toks:
            if t is None:
                if BREAK == "zero-for-gap": vals.append(0.0)
                elif BREAK == "fill-gap": vals.append(prev)
                else: vals.append(None)
            else:
                v = float(t); vals.append(v); prev = v
        for t, v in zip(toks, vals):   # value check against the source token
            if t is not None: need(v == float(t), f"{k}: value {v} differs from token {t}")
        modes[k] = vals
        inputs[name] = {"bytes": size, "sha256": sha, "md5_zenodo": md5}
        valid = [v for v in vals if v is not None]
        counts[k] = {"valid": len(valid), "nulls": [i for i, v in enumerate(vals) if v is None], "min": min(valid), "max": max(valid),
                     "mean_of_valid": round(sum(valid) / len(valid), 4), "range_hz": [lo, hi]}
    D = {"schema": SCHEMA, "source": SOURCE_ID, "start_utc": START, "time_label_basis": BASIS, "step_min": 30, "n": N, "units": "Hz", "modes": modes}
    check_schema(D)
    blob = encode(D)
    need(len(blob) <= DATA_CAP, f"data file {len(blob)} B over the {DATA_CAP} B cap")
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(blob)
    source = {
        "schema": "me-signals-schumann-source-1",
        "built_by": "phase1/signals/build_schumann.py",
        "environment": {"python": sys.version.split()[0]},
        "input": {"record": "Zenodo 13220677, version 2.0, doi:10.5281/zenodo.13220677 (Satori, Bozoki, Pracser 2024, 'Modeled and measured SR frequency data (Ez, NCK, Hungary)')",
                  "licence": "CC BY 4.0 (record rights id cc-by-4.0)", "station": "Szechenyi Istvan (Nagycenk) Geophysical Observatory, HUN-REN EPSS, 47.6N 16.7E",
                  "files": inputs, "metadata_export": {"file": EXPORT[0], "bytes": EXPORT[1], "sha256": EXPORT[2]},
                  "retrieved": "2026-12-04 06:43:14-06:44:19 UTC (Mac Downloads file times), via Chad's Chrome", "last_checked": LAST_CHECKED},
        "representation": "UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline; day-major 528 slots per mode (11 days x 48 source UT labels); values exactly float(token); null where the source has nan",
        "time": "start_utc is the origin of the nominal source-label axis; the position of each 30-minute averaging interval relative to its label is not documented",
        "modes": counts,
        "assets": {"data": {"file": DATA, "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest()}},
        "changes_from_source": ["text table (time x day) reshaped to one day-major array per mode", "nan stored as null", "identity and axis fields added", "amplitude files not used"],
    }
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(source, indent=1, ensure_ascii=False) + "\n")
    block = {"data": [DATA, len(blob), hashlib.sha256(blob).hexdigest()], "nulls": NULLS}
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
                if n == "SOURCE.json":   # environment line may differ; compare everything else
                    a = json.load(open(os.path.join(tmp, n))); b = json.load(open(os.path.join(out, n)))
                    a.pop("environment"); b.pop("environment"); need(a == b, "SOURCE.json differs")
                else:
                    need(open(os.path.join(tmp, n), "rb").read() == open(os.path.join(out, n), "rb").read(), f"{n} differs from the committed asset")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(module_block(block) in js, "module builder block differs")
            print("build_schumann --check: OK", len(names), "files identical")
        finally:
            shutil.rmtree(tmp)
        return
    block, blob, source = build(out)
    if "--stamp-module" in args:
        p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
        a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
        open(p, "w", encoding="utf-8").write(js[:a] + module_block(block) + js[b:])
    print(json.dumps(source["assets"]), block["nulls"])


if __name__ == "__main__":
    main()
