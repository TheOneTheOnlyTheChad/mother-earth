#!/usr/bin/env python3
"""SIGNALS section 9 (magnetic field) builder: the data file for signals-magnetic.js from the retained Hermanus (HER) file.

Usage:
  SIGNALS_MAGNETIC_SRC=<retained _source-data/signals-magnetic/> python3 phase1/signals/build_magnetic.py <out_dir> [--stamp-module signals-magnetic.js]
  SIGNALS_MAGNETIC_SRC=... python3 phase1/signals/build_magnetic.py assets/signals/magnetic --check [--module signals-magnetic.js]

Contract: docs/concepts/SIGNALS-SECTION9-ASSESSMENT-AND-PROPOSAL.md rev 2 (GPT recheck PASS) and Chad's D1-D11 and preview go
(4 Dec 2026): INTERMAGNET one-minute values for Hermanus (HER, SANSA Space Science), 10-12 May 2024 UTC, distributed as definitive;
X (north), Y (east), Z (down) in nT; the fourth column (labelled G, holding a total field) is never read into the output (D3).
- Input: HER_20240510_3d_min_definitive.iaga2002.txt, pinned by size and sha256 (retained copy; nothing is requested).
- Header pins: IAGA-2002, HER, Reported XYZG, 1-minute, Definitive, publication date 2025-07-01, provider coordinates.
- Records: exactly 4,320, one per minute from 2024-05-10 00:00 to 2024-05-12 23:59 UTC, each value a decimal with at most one
  significant decimal place (source precision 0.1 nT). Sentinels (88888, 99999 and above) are refused: the pinned file is gap-free and
  this build has no gap encoding (rev 2 §7.3), so the build fails rather than encode a gap.
- Encoding "delta-int-0.1nT": per component, the first value in 0.1 nT units, then minute-to-minute differences (integers). Exact.
- Summary per component (first, last, min, max in 0.1 nT units): consistency values the page re-derives after decoding; byte integrity
  comes from the module's pinned length and sha256.
- The builder applies the page's rules to its own output (identity, counts, safe integers, decoding, summaries, 600 nT span).
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
SIGNALS_MAGNETIC_FIXTURE=1 (tests only) skips the size/sha256 pin so modified copies can test the later rules; it refuses to write
into assets/. BREAK=no-sentinel | swap-xy | absolute | header-unchecked must make the build or its tests fail.
"""
import hashlib, json, math, os, shutil, sys, tempfile
from datetime import datetime, timedelta
from decimal import Decimal

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_MAGNETIC_SRC", "")
FIXTURE = os.environ.get("SIGNALS_MAGNETIC_FIXTURE", "") == "1"
RAW = ("HER_20240510_3d_min_definitive.iaga2002.txt", 308637, "39a4fe09eb6810da6b8b8d14176ea467dc7144afc3802c0273f0c91b77b96376")
REQUEST = ("https://imag-data.bgs.ac.uk/GIN_V1/GINServices?Request=GetData&format=iaga2002&testObsys=0&observatoryIagaCode=HER"
           "&samplesPerDay=minute&orientation=Native&recordTermination=UNIX&dataStartDate=2024-05-10&dataDuration=3&publicationState=definitive")
HEADER = {"Format": "IAGA-2002", "Source of Data": "SSS", "Station Name": "Hermanus, South Africa", "IAGA Code": "HER",
          "Geodetic Latitude": "-34.425", "Geodetic Longitude": "019.225", "Elevation": "26", "Reported": "XYZG",
          "Sensor Orientation": "HDZF", "Digital Sampling": "5.000000", "Data Interval Type": "1-minute", "Data Type": "Definitive",
          "Publication Date": "2025-07-01"}
COLUMNS_SRC = ["DATE", "TIME", "DOY", "HERX", "HERY", "HERZ", "HERG"]
T0, N = datetime(2024, 5, 10, 0, 0), 4320
SCHEMA = "me-signals-magnetic-1"
SOURCE_ID = {"observatory": "HER", "station": "Hermanus, South Africa", "institute": "South African National Space Agency (SANSA) Space Science",
             "via": "INTERMAGNET data portal (BGS Edinburgh GIN)", "licence": "CC-BY-NC-4.0", "state": "definitive",
             "publication_date": "2025-07-01", "request": REQUEST, "raw_sha256": RAW[2]}
KEYS = ["schema", "source", "interval", "cadence_s", "units", "encoding", "n", "components", "position", "summary", "x", "y", "z"]
INTERVAL = ["2024-05-10T00:00Z", "2024-05-12T23:59Z"]
COMPONENTS = {"x": "X, geographic north", "y": "Y, geographic east", "z": "Z, vertically down"}
POSITION = {"lat": -34.425, "lon": 19.225, "elev_m": 26, "basis": "as reported in the provider's file header"}
ENCODING = "delta-int-0.1nT"
SPAN = 6000   # 600 nT in 0.1 nT units (D4)
DATA = "her-2024-05-10-12-min.json"
DATA_CAP = 42000   # D9
GIN_MODIFIED = "2026-01-01T03:41:06Z"   # GetDataModificationTime, read 2026-12-04 14:20:59 UTC (change indicator only)
LAST_CHECKED = "2026-12-04"


def fail(msg): sys.exit("build_magnetic: " + msg)
def need(cond, msg):
    if not cond: fail(msg)


def encode(o):
    return json.dumps(o, separators=(",", ":"), ensure_ascii=True).encode("utf-8")


def tenths(s, where):
    """A source value as an exact integer number of 0.1 nT; refuses sentinels and finer precision."""
    d = Decimal(s)
    if BREAK != "no-sentinel": need(abs(d) < 88888, f"{where}: missing-value sentinel {s} (this build has no gap encoding)")
    t = d * 10
    need(t == t.to_integral_value(), f"{where}: {s} finer than 0.1 nT")
    return int(t)


def read_source():
    need(SRC and os.path.isdir(SRC), "set SIGNALS_MAGNETIC_SRC to the retained source folder")
    name, size, sha = RAW
    raw = open(os.path.join(SRC, name), "rb").read()
    if not FIXTURE:
        need(len(raw) == size, f"{name}: {len(raw)} B, expected {size}")
        need(hashlib.sha256(raw).hexdigest() == sha, f"{name}: sha256 differs from the retained pin")
    text = raw.decode("ascii")
    need("\r" not in text, "line endings: expected UNIX")
    head, cols, rows = {}, None, []
    for ln in text.split("\n"):
        if not ln.strip(): continue
        if ln.startswith(" #"): continue
        if ln.startswith(" ") and ln.rstrip().endswith("|"):
            head[ln[1:24].strip()] = ln[24:69].strip(); continue
        if ln.startswith("DATE"):
            cols = ln[:69].split(); continue
        rows.append(ln.split())
    if BREAK != "header-unchecked":
        for k, v in HEADER.items(): need(head.get(k) == v, f"header {k!r}: {head.get(k)!r}, expected {v!r}")
    need(cols == COLUMNS_SRC, f"columns {cols}")
    return head, rows


def build(out):
    head, rows = read_source()
    need(len(rows) == N, f"{len(rows)} records, expected {N}")
    vals = {"x": [], "y": [], "z": []}
    for i, r in enumerate(rows):
        need(len(r) == 7, f"record {i}: {len(r)} fields")
        t = T0 + timedelta(minutes=i)
        need(r[0] == t.strftime("%Y-%m-%d") and r[1] == t.strftime("%H:%M:00.000") and int(r[2]) == t.timetuple().tm_yday,
             f"record {i}: time {r[0]} {r[1]} (DOY {r[2]}), expected {t:%Y-%m-%d %H:%M}")
        cx, cy, cz = (4, 3, 5) if BREAK == "swap-xy" else (3, 4, 5)
        vals["x"].append(tenths(r[cx], f"{r[0]} {r[1]} X")); vals["y"].append(tenths(r[cy], f"{r[0]} {r[1]} Y"))
        vals["z"].append(tenths(r[cz], f"{r[0]} {r[1]} Z"))
        if BREAK != "no-sentinel": need(abs(Decimal(r[6])) < 88888, f"{r[0]} {r[1]}: missing-value sentinel in the fourth column (read only to refuse it; never stored)")
    summary, enc = {}, {}
    for c, v in vals.items():
        summary[c] = [v[0], v[-1], min(v), max(v)]
        enc[c] = list(v) if BREAK == "absolute" else [v[0]] + [v[i] - v[i - 1] for i in range(1, N)]
    D = {"schema": SCHEMA, "source": SOURCE_ID, "interval": INTERVAL, "cadence_s": 60, "units": "nT", "encoding": ENCODING, "n": N,
         "components": COMPONENTS, "position": POSITION, "summary": summary, "x": enc["x"], "y": enc["y"], "z": enc["z"]}
    check_schema(D)
    blob = encode(D)
    need(len(blob) <= DATA_CAP, f"data file {len(blob)} B over the {DATA_CAP} B cap")
    hmin = min(range(N), key=lambda i: (vals["x"][i] ** 2 + vals["y"][i] ** 2, i))
    if FIXTURE: need(not os.path.abspath(out).startswith(os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "assets"))), "fixture mode never writes into assets/")
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(blob)
    name, size, sha = RAW
    source = {
        "schema": "me-signals-magnetic-source-1",
        "built_by": "phase1/signals/build_magnetic.py",
        "environment": {"python": sys.version.split()[0]},
        "input": {"observatory": "Hermanus (HER), South Africa; operated by the South African National Space Agency (SANSA) Space Science; INTERMAGNET member since 1993",
                  "distributor": "INTERMAGNET data portal, Edinburgh GIN (British Geological Survey)",
                  "licence": "CC BY-NC 4.0 (INTERMAGNET conditions of use; HER is not on the list of institutes with different conditions). INTERMAGNET's HER record: 'South African National Space Agency (SANSA) Space Science (SSS). Permission must be obtained for commercial use.'",
                  "credit": "The results presented rely on the data collected at Hermanus. We thank the South African National Space Agency (SANSA) Space Science for supporting its operation and INTERMAGNET for promoting high standards of magnetic observatory practice (www.intermagnet.org). CC BY-NC 4.0; data via the INTERMAGNET data portal (BGS Edinburgh GIN).",
                  "state": "distributed as definitive by the INTERMAGNET portal, supplied by SANSA (header 'Definitive', publication date 2025-07-01); not included in the currently listed IRDS 2020 DOI; the individual HER 2024 review record was not separately verified",
                  "file": {"name": name, "bytes": size, "sha256": sha, "request": REQUEST,
                           "retrieval": "browser pane, 2026-12-04 14:25:33.330-14:25:34.498 UTC (hashed in the page and on the Mac)"},
                  "header": {k: head[k] for k in HEADER},
                  "gin_modification_time": GIN_MODIFIED, "last_checked": LAST_CHECKED},
        "selection": {"interval": INTERVAL, "records": N, "missing": 0, "components": ["X", "Y", "Z"],
                      "lowest_h_index": hmin, "lowest_h_utc": (T0 + timedelta(minutes=hmin)).strftime("%Y-%m-%dT%H:%MZ")},
        "encoding": {"name": ENCODING, "rule": "per component: first value in 0.1 nT units, then minute-to-minute differences; exact at the source precision"},
        "not_used": ["fourth column (labelled G, defined as delta-F, but holding a total-field value): excluded (D3)",
                     "quasi-definitive file and the alternatives (assessment evidence only)", "one-second data (reported state only)"],
        "assets": {"data": {"file": DATA, "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest()}},
        "changes_from_source": ["one station, three days and three components selected", "values stored as integer tenths of a nanotesla, delta-coded (exact)",
                                "per-component first/last/min/max added for the page's consistency check", "the fourth column dropped"],
    }
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(source, indent=1, ensure_ascii=False) + "\n")
    block = {"data": [DATA, len(blob), hashlib.sha256(blob).hexdigest()]}
    return block, blob, source


def check_schema(D):
    """The page's rules (module checkData), applied to the builder's own output."""
    need(list(D) == KEYS, f"keys {list(D)}")
    need(D["schema"] == SCHEMA and D["source"] == SOURCE_ID and D["interval"] == INTERVAL and D["cadence_s"] == 60 and D["units"] == "nT"
         and D["encoding"] == ENCODING and D["n"] == N and D["components"] == COMPONENTS and D["position"] == POSITION, "identity fields")
    need(list(D["summary"]) == ["x", "y", "z"], "summary keys")
    for c in ("x", "y", "z"):
        a = D[c]
        need(isinstance(a, list) and len(a) == N, f"{c}: {len(a) if isinstance(a, list) else type(a)} values, expected {N}")
        need(all(isinstance(v, int) and not isinstance(v, bool) and abs(v) <= 2 ** 53 - 1 for v in a), f"{c}: every entry a safe integer")
        s, out = 0, []
        for v in a: s += v; out.append(s)
        need(all(abs(v) <= 2 ** 53 - 1 for v in out), f"{c}: decoded values safe")
        sm = D["summary"][c]
        need(isinstance(sm, list) and len(sm) == 4 and sm == [out[0], out[-1], min(out), max(out)], f"{c}: decoded summary {[out[0], out[-1], min(out), max(out)]} vs {sm}")
        lo = axis_lo(out)
        need(lo <= min(out) and max(out) <= lo + SPAN, f"{c}: range {min(out)}..{max(out)} does not fit the 600 nT span")


def axis_lo(v):
    """Lower edge of the fixed 600 nT window, 0.1 nT units: centre of the range minus 300 nT, floored to 10 nT (the page's rule)."""
    return math.floor(((min(v) + max(v)) / 2 - SPAN / 2) / 100) * 100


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
            print("build_magnetic --check: OK", len(names), "files identical")
        finally:
            shutil.rmtree(tmp)
        return
    block, blob, source = build(out)
    if "--stamp-module" in args:
        p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
        a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
        open(p, "w", encoding="utf-8").write(js[:a] + module_block(block) + js[b:])
    print(json.dumps(source["assets"]), "lowest H at", source["selection"]["lowest_h_index"], source["selection"]["lowest_h_utc"])


if __name__ == "__main__":
    main()
