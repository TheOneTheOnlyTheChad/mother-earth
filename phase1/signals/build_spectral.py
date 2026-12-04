#!/usr/bin/env python3
"""SIGNALS section 2 (Spectral fingerprints) builder: the data file for signals-spectral.js from the retained USGS zip.

Usage:
  SIGNALS_SPECTRAL_SRC=<retained _source-data/signals-spectral/> python3 phase1/signals/build_spectral.py <out_dir> [--stamp-module signals-spectral.js]
  SIGNALS_SPECTRAL_SRC=... python3 phase1/signals/build_spectral.py assets/signals/spectral --check [--module signals-spectral.js]

Contract: docs/concepts/SIGNALS-SECTION2-ASSESSMENT-AND-PROPOSAL.md rev 2.1 (GPT PASS, R1-R2 closed) and Chad's decisions D1-D7 and
build go (4 Dec 2026): three USGS Spectral Library Version 7 splib07a Beckman spectra (Kaolinite CM9 BECKb, Hematite GDS27 BECKa,
Lawn grass GDS91 green BECKa), absolute reflectance, error arrays included (D4: available, off by default), no band overlay (D5).
- Input: ASCIIdata_splib07a.zip pinned by size, ScienceBase's MD5 and sha256, checked before anything is read. Members are read
  from the zip itself (never from an extracted copy). Each member's header line must name the expected record.
- Representation (assessment §8.4, measured 26,115 B): UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing
  newline. Top level: schema, wavelength_um (480, 4 dp), kaolinite, hematite, grass; each block: id, record, instrument, quantity,
  purity, reflectance (480, 5 dp, null where deleted), stdmean (480, 5 dp, null exactly where reflectance is null).
- Deleted channels: -1.23001e34..-1.22999e34 (DS 1035) become null, never 0; the error file's value there is dropped (it may be 0).
- The builder runs the page's schema rules on its own output and checks every value against the source to 5 dp.
- SOURCE.json records inputs, members, hashes, counts and the representation; it is not fetched by the page.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=zero-for-deleted (deleted -> 0) or BREAK=err-on-deleted (keeps the error value where reflectance is deleted) must fail.
"""
import hashlib, json, os, shutil, sys, tempfile, zipfile

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_SPECTRAL_SRC", "")
ZIP = ("ASCIIdata_splib07a.zip", 21812828, "bfe74068d85811e52e5e07d017720a17",
       "d232645740869a82aafcad5839448c50b1dc72965ce042d1374f29b7a798a91c")
ROOT = "ASCIIdata_splib07a/"
WL = ROOT + "splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt"
WL_HEAD = "splib07a Record=18: Wavelengths BECK Beckman 0.2-3.0 microns"
SAMPLES = [  # key, chapter, stem, id, record, purity, deleted count (assessment §6.3)
    ("kaolinite", "ChapterM_Minerals", "Kaolinite_CM9_BECKb_AREF", "kaolinite-cm9", 5976, "b", 10),
    ("hematite", "ChapterM_Minerals", "Hematite_GDS27_BECKa_AREF", "hematite-gds27", 4865, "a", 6),
    ("grass", "ChapterV_Vegetation", "Lawn_Grass_GDS91_green_BECKa_AREF", "grass-gds91", 21373, "a", 23),
]
TITLES = {"kaolinite": "Kaolinite CM9 BECKb AREF", "hematite": "Hematite GDS27 BECKa AREF", "grass": "Lawn_Grass GDS91 green BECKa AREF"}
SCHEMA = "me-signals-spectral-1"
DATA = "usgs-splib07a-beck-3.json"
N = 480
DATA_CAP = 26500   # D7: data <= 26,500 B
LAST_CHECKED = "2026-12-04"


def fail(msg): sys.exit("build_spectral: " + msg)
def need(cond, msg):
    if not cond: fail(msg)
def deleted(x): return -1.23001e34 <= x <= -1.22999e34


def member(z, name):
    lines = z.read(name).decode("ascii").splitlines()
    return " ".join(lines[0].split()), [float(x) for x in lines[1:] if x.strip()]


def encode(o):
    return json.dumps(o, separators=(",", ":"), ensure_ascii=True).encode("utf-8")


def check_schema(D, nulls):
    """The page's rules (assessment §8.4), applied to the builder's own output."""
    keys = ["schema", "wavelength_um"] + [s[0] for s in SAMPLES]
    need(list(D.keys()) == keys, f"top-level keys {list(D.keys())}")
    need(D["schema"] == SCHEMA, "schema value")
    w = D["wavelength_um"]
    need(len(w) == N and all(isinstance(x, float) for x in w), "wavelength array")
    need(all(b > a for a, b in zip(w, w[1:])), "wavelengths not strictly increasing")
    need(w[0] == 0.2051 and w[-1] == 2.976, "wavelength endpoints")
    for key, _, _, ident, rec, pur, _ in SAMPLES:
        b = D[key]
        need(list(b.keys()) == ["id", "record", "instrument", "quantity", "purity", "reflectance", "stdmean"], f"{key} block keys")
        need(b["id"] == ident and b["record"] == rec and b["instrument"] == "BECK" and b["quantity"] == "AREF" and b["purity"] == pur, f"{key} identity")
        r, s = b["reflectance"], b["stdmean"]
        need(len(r) == N and len(s) == N, f"{key} lengths")
        for x, y in zip(r, s):
            if x is None: need(y is None, f"{key}: uncertainty on a deleted channel")
            else:
                need(isinstance(x, float) and 0 <= x <= 1.5, f"{key}: reflectance {x}")
                need(isinstance(y, (int, float)) and y >= 0, f"{key}: stdmean {y}")
        need(sum(x is None for x in r) == nulls[key], f"{key}: null count")


def build(out):
    need(SRC and os.path.isdir(SRC), "set SIGNALS_SPECTRAL_SRC to the retained source folder")
    zp = os.path.join(SRC, ZIP[0])
    raw = open(zp, "rb").read()
    need(len(raw) == ZIP[1], f"{ZIP[0]} size {len(raw)}")
    need(hashlib.md5(raw).hexdigest() == ZIP[2], f"{ZIP[0]} MD5 differs from ScienceBase's")
    need(hashlib.sha256(raw).hexdigest() == ZIP[3], f"{ZIP[0]} sha256 differs from the retained pin")
    members = {}
    with zipfile.ZipFile(zp) as z:
        hw, w = member(z, WL)
        need(hw == WL_HEAD and len(w) == N, "wavelength record")
        members[WL] = hashlib.sha256(z.read(WL)).hexdigest()
        D = {"schema": SCHEMA, "wavelength_um": [round(x, 4) for x in w]}
        nulls, checks = {}, {}
        for key, chap, stem, ident, rec, pur, ndel in SAMPLES:
            sp, ep = f"{ROOT}{chap}/splib07a_{stem}.txt", f"{ROOT}errorbars/errorbars_for_splib07a_{stem}.txt"
            hv, v = member(z, sp); he, e = member(z, ep)
            need(hv == f"splib07a Record={rec}: {TITLES[key]}", f"{key} header: {hv}")
            need(he == f"Error bars for splib07a Record={rec}: {TITLES[key]}", f"{key} error header: {he}")
            need(len(v) == N and len(e) == N, f"{key} lengths")
            members[sp] = hashlib.sha256(z.read(sp)).hexdigest(); members[ep] = hashlib.sha256(z.read(ep)).hexdigest()
            dele = [deleted(x) for x in v]
            if BREAK == "zero-for-deleted":
                refl = [0.0 if d else round(x, 5) for x, d in zip(v, dele)]
            else:
                refl = [None if d else round(x, 5) for x, d in zip(v, dele)]
            if BREAK == "err-on-deleted":
                sd = [round(y, 5) for y in e]
            else:
                sd = [None if d else round(y, 5) for y, d in zip(e, dele)]
            D[key] = {"id": ident, "record": rec, "instrument": "BECK", "quantity": "AREF", "purity": pur, "reflectance": refl, "stdmean": sd}
            nulls[key] = ndel
            # value check against the source to 5 dp
            for x, d, r in zip(v, dele, refl):
                if not d: need(r is not None and abs(r - x) <= 5e-6 + 1e-12, f"{key}: rounding {x} -> {r}")
            need(sum(dele) == ndel, f"{key}: deleted count {sum(dele)} (expected {ndel})")
            checks[key] = {"deleted": ndel, "valid_min_um": min(w[i] for i in range(N) if not dele[i]),
                           "valid_max_um": max(w[i] for i in range(N) if not dele[i]),
                           "errorbar_zero_on_deleted": sum(1 for y, d in zip(e, dele) if d and y == 0)}
    check_schema(D, nulls)
    blob = encode(D)
    need(len(blob) <= DATA_CAP, f"data file {len(blob)} B over the {DATA_CAP} B cap")
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(blob)
    source = {
        "schema": "me-signals-spectral-source-1",
        "built_by": "phase1/signals/build_spectral.py",
        "environment": {"python": sys.version.split()[0]},
        "input": {"file": ZIP[0], "bytes": ZIP[1], "md5_sciencebase": ZIP[2], "sha256": ZIP[3],
                  "dataset": "USGS Spectral Library Version 7 Data, doi:10.5066/F7RR1WDJ (Kokaly and others, 2017); report DS 1035, doi:10.3133/ds1035",
                  "sciencebase_item": "586e8c88e4b0f5ce109fccae", "retrieved": "2026-12-04 03:19:56 UTC (Mac file time), via Chad's Chrome",
                  "rights": "USGS Science Data Catalog lists public access and http://www.usa.gov/publicdomain/label/1.0/ for this dataset; credit USGS, describe changes, no endorsement implied",
                  "last_checked": LAST_CHECKED},
        "members_sha256": members,
        "representation": "UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline; wavelengths 4 dp; reflectance and stdmean 5 dp; null where deleted (-1.23e34)",
        "samples": checks,
        "assets": {"data": {"file": DATA, "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest()}},
        "changes_from_source": ["values rounded to 5 decimals (wavelengths to 4)", "deleted channels stored as null", "error values on deleted channels dropped", "header lines replaced by the id/record/instrument/quantity/purity fields"],
    }
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(source, indent=1, ensure_ascii=False) + "\n")
    block = {"data": [DATA, len(blob), hashlib.sha256(blob).hexdigest()], "nulls": [nulls[s[0]] for s in SAMPLES]}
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
            print("build_spectral --check: OK", len(names), "files identical")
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
