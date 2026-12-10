#!/usr/bin/env python3
"""SIGNALS C3 (Schumann long-term context) builder: the data file for signals-schumann-longterm.js from the retained Zenodo file.

Usage:
  SIGNALS_SCHUMANN_SRC=<retained _source-data/signals-schumann/> python3 phase1/signals/build_schumann_longterm.py <out_dir> [--stamp-module signals-schumann-longterm.js]
  SIGNALS_SCHUMANN_SRC=... python3 phase1/signals/build_schumann_longterm.py assets/signals/schumann-longterm --check [--module signals-schumann-longterm.js]

Contract: docs/concepts/SIGNALS-C3-SCHUMANN-LONGTERM-ASSESSMENT.md rev 2 (GPT focused recheck PASS) and Chad's decisions D1-D9 and
preview go (10 Dec 2026): Zenodo record 13220677 v2.0 (CC BY 4.0), NCK_f1_1994-2014.txt, Nagycenk (NCK) Ez mode-1 peak frequency,
published monthly mean for each UT hour, 252 months (1994-01..2014-12) x 24 hours.
- Input pinned by size, sha256 and Zenodo's MD5 (computed from the bytes, compared with the pin and with the retained export's list).
- Parsing: tab-separated; header "year/month" + "0 UT".."23 UT" + trailing tab; 252 rows YYYY/MM in order + 24 tokens d.ddde+-dd
  + trailing tab. No "nan" is expected; any other token stops the build.
- D1(b): Mother Earth withholds BOTH members of every identical month-pair. The builder recomputes the identical-row groups from the
  source and stops unless they equal PAIRS exactly (duplicate guard: a changed Zenodo file cannot silently change the exclusions).
  Withheld months are written as a row of 24 nulls plus an entry in "withheld" naming the paired month. Nothing is interpolated.
- Values: float(token), unchanged (no rounding), each within the 7-9 Hz demodulation range.
- Representation: UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline.
- The builder runs the page's schema rules on its own output and checks every shown value against its source token.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=fill-withheld (withheld rows keep their values), BREAK=one-side (only the later member withheld) or BREAK=drop-pair (the pinned
list no longer matches the source's identical groups) must make the build fail.
"""
import hashlib, json, os, re, shutil, sys, tempfile

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_SCHUMANN_SRC", "")
NAME, SIZE = "NCK_f1_1994-2014.txt", 62894
SHA = "2e8bf7bfe41c5f7f470b33f178d415bb9e910c97ba59774f6caca5b811fad991"
MD5 = "32a11369a58ad42a5848176b6d11211d"
EXPORT = ("zenodo-13220677-export.json", 22180, "1268154b5b514fb56c1780b27e6e870f2911d62456b6289f626288b8579a6e08")
TOKEN = re.compile(r"-?\d\.\d{3}e[+-]\d\d")
MONTHS = ["%04d-%02d" % (y, m) for y in range(1994, 2015) for m in range(1, 13)]
PAIRS = [("1994-12", "1998-12")] + [("1995-%02d" % m, "1999-%02d" % m) for m in range(1, 10)] + [("2008-02", "2008-03"), ("2012-08", "2012-09")]
SCHEMA = "me-signals-schumann-longterm-1"
SOURCE_ID = {"doi": "10.5281/zenodo.13220677", "version": "2.0", "file": NAME, "licence": "CC-BY-4.0", "station": "NCK 47.6N 16.7E", "component": "Ez", "mode": 1}
QUANTITY = "published monthly mean of the hourly mode-1 peak frequency, for each UT hour"
WITHHELD_BY = "Mother Earth (identical published monthly rows; the source material checked does not explain the match)"
DATA = "nck-f1-1994-2014-monthly-hourly.json"
DATA_CAP = 38000   # D7: data <= 38,000 B
LAST_CHECKED = "2026-12-10"


def fail(msg): sys.exit("build_schumann_longterm: " + msg)
def need(cond, msg):
    if not cond: fail(msg)
def encode(o): return json.dumps(o, separators=(",", ":"), ensure_ascii=True).encode("utf-8")


def withheld_list():
    out = []
    for a, b in PAIRS:
        out += [{"month": a, "pair": b}, {"month": b, "pair": a}]
    return sorted(out, key=lambda w: w["month"])


def pinned(name, size, sha, md5=None):
    raw = open(os.path.join(SRC, name), "rb").read()
    need(len(raw) == size, f"{name}: {len(raw)} B, expected {size}")
    need(hashlib.sha256(raw).hexdigest() == sha, f"{name}: sha256 differs from the retained pin")
    if md5 is not None: need(hashlib.md5(raw).hexdigest() == md5, f"{name}: MD5 differs from Zenodo's")
    return raw


def parse(raw):
    """Returns 252 rows of 24 tokens after checking the layout."""
    lines = raw.decode("ascii").split("\n")
    need(lines[-1] == "" and all(l for l in lines[:-1]), "line structure")
    rows = [l.split("\t") for l in lines[:-1]]
    need(rows[0] == ["year/month"] + ["%d UT" % h for h in range(24)] + [""], f"header {rows[0][:3]}...")
    need(len(rows) == 253, f"{len(rows) - 1} data rows")
    out = []
    for m, r in zip(MONTHS, rows[1:]):
        need(len(r) == 26 and r[-1] == "" and r[0] == m.replace("-", "/"), f"row {r[0]} (expected {m})")
        for tok in r[1:25]: need(TOKEN.fullmatch(tok), f"{m}: token {tok!r}")
        out.append(r[1:25])
    return out


def groups(toks):
    g = {}
    for m, t in zip(MONTHS, toks): g.setdefault(tuple(t), []).append(m)
    return sorted(tuple(v) for v in g.values() if len(v) > 1)


def check_schema(D):
    """The page's rules (module check), applied to the builder's own output."""
    need(list(D.keys()) == ["schema", "source", "quantity", "units", "first", "months", "hours", "withheld_by", "withheld", "values"], f"keys {list(D.keys())}")
    need(D["schema"] == SCHEMA and D["source"] == SOURCE_ID and D["quantity"] == QUANTITY and D["withheld_by"] == WITHHELD_BY, "identity fields")
    need(D["units"] == "Hz" and D["first"] == "1994-01" and D["months"] == 252 and D["hours"] == 24, "axis fields")
    need(D["withheld"] == withheld_list(), "withheld list")
    wm = {w["month"] for w in D["withheld"]}
    need(len(D["values"]) == 252, "rows")
    for m, row in zip(MONTHS, D["values"]):
        need(isinstance(row, list) and len(row) == 24, f"{m}: row length")
        if m in wm: need(all(v is None for v in row), f"{m}: withheld month has values")
        else: need(all(isinstance(v, float) and 7.0 <= v <= 9.0 for v in row), f"{m}: value missing or outside 7-9 Hz")


def build(out):
    need(SRC and os.path.isdir(SRC), "set SIGNALS_SCHUMANN_SRC to the retained source folder")
    exp_raw = pinned(*EXPORT); exp = json.loads(exp_raw)
    need(exp["metadata"]["version"] == "2.0", "export: record version")
    need([r["id"] for r in exp["metadata"]["rights"]] == ["cc-by-4.0"], "export: licence")
    raw = pinned(NAME, SIZE, SHA, MD5)
    need(exp["files"]["entries"][NAME]["checksum"] == "md5:" + hashlib.md5(raw).hexdigest(), f"{NAME}: MD5 differs from the export's file list")
    toks = parse(raw)
    pinned_pairs = PAIRS[:-1] if BREAK == "drop-pair" else PAIRS   # BREAK=drop-pair: a source whose groups differ from the pin
    need(groups(toks) == sorted(pinned_pairs), f"identical-month groups differ from the pinned D1 list: {groups(toks)}")
    hidden = {w["month"] for w in withheld_list()}
    if BREAK == "one-side": hidden = {b for _, b in PAIRS}
    vals = []
    for m, t in zip(MONTHS, toks):
        if m in hidden and BREAK != "fill-withheld": vals.append([None] * 24)
        else:
            row = [float(x) for x in t]
            need(all(v == float(x) for v, x in zip(row, t)), f"{m}: value differs from its token")
            vals.append(row)
    D = {"schema": SCHEMA, "source": SOURCE_ID, "quantity": QUANTITY, "units": "Hz", "first": "1994-01", "months": 252, "hours": 24,
         "withheld_by": WITHHELD_BY, "withheld": withheld_list(), "values": vals}
    check_schema(D)
    b = encode(D)
    need(len(b) <= DATA_CAP, f"data {len(b)} B over the {DATA_CAP} B cap")
    shown = [v for row in vals for v in row if v is not None]
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(b)
    src = {"schema": "me-signals-schumann-longterm-source-1", "built_by": "phase1/signals/build_schumann_longterm.py",
           "input": {"record": "Zenodo 13220677, version 2.0, doi:10.5281/zenodo.13220677 (Satori, Bozoki, Pracser 2024, 'Modeled and measured SR frequency data (Ez, NCK, Hungary)')",
                     "licence": "CC BY 4.0 (record rights id cc-by-4.0)", "station": "Szechenyi Istvan (Nagycenk) Geophysical Observatory, HUN-REN EPSS, 47.6N 16.7E",
                     "file": {NAME: {"bytes": SIZE, "sha256": SHA, "md5_zenodo": MD5}},
                     "metadata_export": {"file": EXPORT[0], "bytes": EXPORT[1], "sha256": EXPORT[2]},
                     "retrieved": "2026-12-04 (retained for section 8; not re-downloaded)", "last_checked": LAST_CHECKED},
           "decision": "D1(b), Chad 10 Dec 2026: Mother Earth withholds both members of each of the 12 identical month-pairs (24 months)",
           "identical_pairs": [list(p) for p in PAIRS],
           "counts": {"months": 252, "withheld_months": len(hidden), "shown_months": 252 - len(hidden), "shown_values": len(shown),
                      "min_shown_hz": min(shown), "max_shown_hz": max(shown)},
           "representation": "UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline; values exactly float(token); withheld months as 24 nulls",
           "assets": {"data": {"file": DATA, "bytes": len(b), "sha256": hashlib.sha256(b).hexdigest()}}}
    open(os.path.join(out, "SOURCE.json"), "w").write(json.dumps(src, indent=1) + "\n")
    return DATA, len(b), hashlib.sha256(b).hexdigest()


def block(name, size, sha): return '/* BEGIN BUILDER DATA */\nconst PIN = ' + json.dumps([name, size, sha], separators=(",", ":")) + ';\n/* END BUILDER DATA */'


def main():
    a = sys.argv[1:]
    need(a, "usage: <out_dir> [--check] [--module f | --stamp-module f]")
    out = a[0]; mod = None
    for k in ("--module", "--stamp-module"):
        if k in a: mod = a[a.index(k) + 1]
    if "--check" in a:
        tmp = tempfile.mkdtemp()
        try:
            pin = build(tmp)
            for f in (DATA, "SOURCE.json"):
                need(open(os.path.join(tmp, f), "rb").read() == open(os.path.join(out, f), "rb").read(), f"{f}: committed bytes differ from a rebuild")
            if mod: need(block(*pin) in open(mod).read(), f"{mod}: builder block differs")
            print("check OK", *pin)
        finally: shutil.rmtree(tmp)
        return
    pin = build(out)
    if mod:
        s = open(mod).read(); s2 = re.sub(r"/\* BEGIN BUILDER DATA \*/\n.*?\n/\* END BUILDER DATA \*/", lambda _: block(*pin), s, flags=re.S)
        need(s2 != s or block(*pin) in s, "module builder block not found"); open(mod, "w").write(s2)
    print("built", *pin)


if __name__ == "__main__":
    main()
