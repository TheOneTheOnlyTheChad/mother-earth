#!/usr/bin/env python3
"""SIGNALS C2 (section 2 band overlays) builder: the Landsat 8 OLI band data for signals-spectral-oli.js, from the retained USGS zips.

Usage:
  SIGNALS_SPECTRAL_SRC=<retained _source-data/signals-spectral/> python3 phase1/signals/build_spectral_oli.py assets/signals/spectral-oli \
      [--stamp-module signals-spectral.js]
  SIGNALS_SPECTRAL_SRC=... python3 phase1/signals/build_spectral_oli.py assets/signals/spectral-oli --check [--module signals-spectral.js]

Contract: docs/concepts/SIGNALS-C2-BAND-OVERLAYS-ASSESSMENT-AND-PROPOSAL.md rev 2.1 (GPT recheck PASS) and Chad's decisions D1-D12
(9 Dec 2026): Landsat 8 OLI only (D1); USGS's published band values (D2); measured half-maximum crossings, USGS centre kept separate
(D3(b)); kaolinite B5 withheld with its provider value kept outside the supported series (D4); data <= 9,000 B (D8 B1).
- Inputs: ASCIIdata_splib07b_rsLandsat8.zip and ASCIIdata_splib07a.zip, each pinned by size, ScienceBase's MD5 and sha256, checked
  before anything is read. Members are read from the zips themselves. Every member's header line must name the expected record.
- Representation (assessment §7.1; measured 8,741 B as candidate-oli-bands.json): UTF-8 JSON, compact separators, ASCII-escaped, fixed
  key order, no trailing newline. Responses zero-clipped and rounded to 4 dp for drawing only, trimmed to the non-zero span plus one
  node each side; crossings, positive span and outside shares from the UNROUNDED source; values and error bars rounded from the source
  to 5 dp; centre estimates linear between adjacent valid native channels (null in a gap).
- Self-checks: (1) each crossing width equals USGS's FWHM file to 1e-6 um; (2) the 20 supported values equal a recomputation with
  section 2's rev 2 method (per-run cubic spline, exact coverage, full-grid trapezoid) to 1e-5; (3) exactly one withheld pair,
  kaolinite B5, coverage < 1; (4) the page's schema rules on the builder's own output; (5) data cap 9,000 B.
- BREAK=nominal-box | include-b5 | unclipped | value-shift | extra-node each must make the build fail (fault controls for the checks above).
Needs numpy and scipy.
"""
import base64, hashlib, json, os, shutil, sys, tempfile, zipfile
import numpy as np
from scipy.interpolate import CubicSpline

BREAK = os.environ.get("BREAK", "")
SRC = os.environ.get("SIGNALS_SPECTRAL_SRC", "")
ZL8 = ("ASCIIdata_splib07b_rsLandsat8.zip", 1366336, "df28e91b268795a6da374900890b2c40",
       "638b66a39e7b42ecfc9e18ed2018f59cb5283bc314a6dbe3470007626932e8e6")
ZA = ("ASCIIdata_splib07a.zip", 21812828, "bfe74068d85811e52e5e07d017720a17",
      "d232645740869a82aafcad5839448c50b1dc72965ce042d1374f29b7a798a91c")
R8, RA = "ASCIIdata_splib07b_rsLandsat8/", "ASCIIdata_splib07a/"
BANDS = [  # id, file stem, display name, SRF record
    ("B1", "Coastal_aerosol", "Coastal aerosol", 25), ("B2", "Blue", "Blue", 31), ("B3", "Green", "Green", 37),
    ("B4", "Red", "Red", 43), ("B5", "NIR", "Near infrared", 49), ("B6", "SWIR-1", "Shortwave infrared 1", 55),
    ("B7", "SWIR-2", "Shortwave infrared 2", 61)]
SAMPLES = [  # key, chapter, stem, id, record in s07LSAT8, title, native record
    ("kaolinite", "ChapterM_Minerals", "Kaolinite_CM9_BECKb_AREF", "kaolinite-cm9", 1841, "Kaolinite CM9 BECKb AREF", 5976),
    ("hematite", "ChapterM_Minerals", "Hematite_GDS27_BECKa_AREF", "hematite-gds27", 1521, "Hematite GDS27 BECKa AREF", 4865),
    ("grass", "ChapterV_Vegetation", "Lawn_Grass_GDS91_green_BECKa_AREF", "grass-gds91", 6927, "Lawn_Grass GDS91 green BECKa AREF", 21373)]
SCHEMA = "me-signals-spectral-oli-1"
DATA = "usgs-splib07-oli-bands.json"
MODULE = "signals-spectral-oli.js"
DATA_CAP = 9000   # D8 B1
RESP_LEN = [35, 95, 101, 69, 74, 185, 321]   # R3: pinned response lengths (rev 1 representation)
TOL = 1e-12       # coverage shortfall treated as complete (section 2 rev 2)
STRINGS = {
    "instrument": "Landsat 8 OLI",
    "responses": "pre-launch spectral responses (Barsi and others, 2014), as supplied with USGS Spectral Library Version 7 (s07LSAT8)",
    "values": "USGS response-weighted resamplings of laboratory reflectance (s07LSAT8), rounded to 5 decimals",
    "not": "Not Landsat 9 OLI-2 responses; not satellite measurements"}
LAST_CHECKED = "2026-12-09"


def fail(msg): sys.exit("build_spectral_oli: " + msg)
def need(cond, msg):
    if not cond: fail(msg)
def deleted(v): return (v >= -1.23001e34) & (v <= -1.22999e34)
def encode(o): return json.dumps(o, separators=(",", ":"), ensure_ascii=True).encode("utf-8")
def trap(y, x): return float(np.sum((y[1:] + y[:-1]) * np.diff(x)) / 2)


def zread(z, name, head):
    lines = z.read(name).decode("ascii").splitlines()
    h = " ".join(lines[0].split())
    need(h == head, f"{name}: header {h!r}, expected {head!r}")
    return np.array([float(x) for x in lines[1:] if x.strip()])


def pinned(spec):
    p = os.path.join(SRC, spec[0]); raw = open(p, "rb").read()
    need(len(raw) == spec[1], f"{spec[0]} size {len(raw)}")
    need(hashlib.md5(raw).hexdigest() == spec[2], f"{spec[0]} MD5 differs from ScienceBase's")
    need(hashlib.sha256(raw).hexdigest() == spec[3], f"{spec[0]} sha256 differs from the retained pin")
    return p


def lin_integral(x, r, lo, hi):
    lo, hi = max(lo, x[0]), min(hi, x[-1])
    if hi <= lo: return 0.0
    xs = np.concatenate(([lo], x[(x > lo) & (x < hi)], [hi]))
    return trap(np.interp(xs, x, r), xs)


def halfmax(x, r):
    h = r.max() / 2; i = np.flatnonzero(r >= h); a, b = i[0], i[-1]
    need(a > 0 and b < len(x) - 1, "half maximum at the grid edge")
    need(np.all(r[a:b + 1] >= h), "more than one region above half maximum")
    lo = x[a - 1] + (h - r[a - 1]) * (x[a] - x[a - 1]) / (r[a] - r[a - 1])
    hi = x[b] + (r[b] - h) * (x[b + 1] - x[b]) / (r[b] - r[b + 1])
    return float(lo), float(hi)


def band_rev2(wl, v, x, r):
    """Section 2's rev 2 method (assess_spectral_rev2.py, 4 Dec 2026, GPT-reviewed), restated."""
    good = ~deleted(v); idx = np.flatnonzero(good)
    runs = [g for g in np.split(idx, np.where(np.diff(idx) > 1)[0] + 1) if len(g) >= 2]
    spans = [(float(wl[g[0]]), float(wl[g[-1]])) for g in runs]
    total = trap(r, x)
    cov = sum(lin_integral(x, r, lo, hi) for lo, hi in spans) / total
    if 1 - cov > TOL: return cov, None
    y = np.full(len(x), np.nan)
    for (lo, hi), g in zip(spans, runs):
        m = (x >= lo) & (x <= hi); y[m] = CubicSpline(wl[g], v[g], extrapolate=False)(x[m])
    prod = np.where(r == 0, 0.0, y * r)
    need(np.all(np.isfinite(prod)), "positive response outside support despite full coverage")
    return cov, trap(prod, x) / total


def centre_estimate(wl, v, lam):
    good = ~deleted(v); j = int(np.searchsorted(wl, lam))
    if j == 0 or j >= len(wl) or not (good[j - 1] and good[j]): return None
    return float(v[j - 1] + (v[j] - v[j - 1]) * (lam - wl[j - 1]) / (wl[j] - wl[j - 1]))


def check_schema(D):
    """The page's rules (assessment §7.2), applied to the builder's own output."""
    fin = lambda x: isinstance(x, (int, float)) and not isinstance(x, bool) and np.isfinite(x)
    need(list(D) == ["schema", "instrument", "responses", "values", "not", "bands", "samples"], "top-level keys")
    need(D["schema"] == SCHEMA, "schema value")
    for k in STRINGS: need(D[k] == STRINGS[k], f"{k} string")
    need(len(D["bands"]) == 7 and [b["id"] for b in D["bands"]] == [b[0] for b in BANDS], "band ids")
    for b in D["bands"]:
        need(list(b) == ["id", "name", "usgs_centre_um", "usgs_fwhm_um", "halfmax_um", "positive_um", "outside_halfmax_share",
                         "response_start_um", "response_step_um", "response"], f"{b['id']} keys")
        lo, hi = b["halfmax_um"]; p0, p1 = b["positive_um"]
        r = b["response"]; end = b["response_start_um"] + (len(r) - 1) * b["response_step_um"]
        need(all(fin(z) for z in (lo, hi, p0, p1, b["usgs_centre_um"], b["usgs_fwhm_um"])), f"{b['id']} numbers")
        need(lo < hi and p0 <= lo and hi <= p1 and b["response_start_um"] <= p0 and p1 <= end + 1e-9, f"{b['id']} crossing order")
        need(b["response_step_um"] == 0.001 and len(r) == RESP_LEN[int(b["id"][1]) - 1], f"{b['id']} response length {len(r)}")
        need(len(b["halfmax_um"]) == 2 and len(b["positive_um"]) == 2, f"{b['id']} interval shapes")
        need(all(fin(z) and 0 <= z <= 1 for z in r) and max(r) == 1, f"{b['id']} response values")
        need(fin(b["outside_halfmax_share"]) and 0 <= b["outside_halfmax_share"] < 1, f"{b['id']} outside share")
    need([s["id"] for s in D["samples"]] == [s[3] for s in SAMPLES], "sample ids")
    nwh = 0
    for s, spec in zip(D["samples"], SAMPLES):
        need(list(s) == ["id", "record", "value", "errorbar", "centre_estimate", "withheld"], f"{s['id']} keys")
        need(s["record"] == spec[4], f"{s['id']} record")
        need(len(s["value"]) == 7 and len(s["errorbar"]) == 7 and len(s["centre_estimate"]) == 7, f"{s['id']} lengths")
        wh = {w["band"] for w in s["withheld"]}
        for k, (bid, *_r) in enumerate(BANDS):
            v = s["value"][k]
            if bid in wh: need(v is None, f"{s['id']} {bid}: value present while withheld")
            else: need(fin(v) and 0 <= v <= 1, f"{s['id']} {bid}: value")
            need(fin(s["errorbar"][k]) and s["errorbar"][k] >= 0, f"{s['id']} {bid}: error bar")
            c = s["centre_estimate"][k]; need(c is None or (fin(c) and 0 <= c <= 1), f"{s['id']} {bid}: centre estimate")
        for w in s["withheld"]:
            need(list(w) == ["band", "coverage", "usgs_value"] and fin(w["coverage"]) and 0 < w["coverage"] < 1 and fin(w["usgs_value"]),
                 f"{s['id']} withheld entry")
            nwh += 1
    need(nwh == 1 and D["samples"][0]["withheld"][0]["band"] == "B5", "exactly one withheld pair, kaolinite B5")


def build(out):
    need(SRC and os.path.isdir(SRC), "set SIGNALS_SPECTRAL_SRC to the retained source folder")
    p8, pa = pinned(ZL8), pinned(ZA)
    members = {}
    with zipfile.ZipFile(p8) as z8, zipfile.ZipFile(pa) as za:
        def rd8(name, head):
            members[R8 + name] = hashlib.sha256(z8.read(R8 + name)).hexdigest(); return zread(z8, R8 + name, head)
        def rda(name, head):
            members[RA + name] = hashlib.sha256(za.read(RA + name)).hexdigest(); return zread(za, RA + name, head)
        x = rd8("S07LSAT8_Wavelengths_Landsat8oli_SpecRespFunction.txt", "S07LSAT8 Record=19: Wavelengths Landsat8oli SpecRespFunction")
        cen = rd8("S07LSAT8_Wavelengths_Landsat8_(7_bands)_microns.txt", "S07LSAT8 Record=68: Wavelengths Landsat8 (7 bands) microns")
        fw = rd8("S07LSAT8_Bandpass_(FWHM)_Landsat8_(7_bands)_um.txt", "S07LSAT8 Record=69: Bandpass (FWHM) Landsat8 (7 bands) um")
        need(len(x) == 1941 and np.all(np.diff(x) > 0) and len(cen) == 7 and len(fw) == 7, "OLI grid, centres or FWHM")
        wl = rda("splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt", "splib07a Record=18: Wavelengths BECK Beckman 0.2-3.0 microns")
        srf, bands = [], []
        for k, (bid, stem, label, rec) in enumerate(BANDS):
            r = rd8(f"S07LSAT8_SRF_Band_{k + 1}_Landsat8_{stem}.txt", f"S07LSAT8 Record={rec}: SRF Band {k + 1} Landsat8 {stem.replace('_', ' ')}")
            need(len(r) == len(x) and r.max() == 1.0, f"{bid} response")
            srf.append(r)
            lo, hi = halfmax(x, r)
            need(abs((hi - lo) - fw[k]) <= 1e-6, f"{bid}: crossing width {hi - lo} vs FWHM file {fw[k]}")
            if BREAK == "nominal-box": lo, hi = cen[k] - fw[k] / 2, cen[k] + fw[k] / 2
            pos = np.flatnonzero(r > 0); nz = np.flatnonzero(r != 0); a, b = max(nz[0] - 1, 0), min(nz[-1] + 1, len(r) - 1)
            outside = 1 - lin_integral(x, r, lo, hi) / trap(r, x)
            resp = [round(float(v), 4) for v in r[a:b + 1]] if BREAK == "unclipped" else [round(max(0.0, float(v)), 4) for v in r[a:b + 1]]
            if BREAK == "extra-node" and k == 0: resp.append(0.0)
            bands.append({"id": bid, "name": label, "usgs_centre_um": round(float(cen[k]), 5), "usgs_fwhm_um": round(float(fw[k]), 5),
                          "halfmax_um": [round(lo, 5), round(hi, 5)], "positive_um": [round(float(x[pos[0]]), 3), round(float(x[pos[-1]]), 3)],
                          "outside_halfmax_share": round(outside, 4), "response_start_um": round(float(x[a]), 3), "response_step_um": 0.001,
                          "response": resp})
        # crossings recomputed from the written (rounded) values must match the unrounded ones (catches BREAK=nominal-box)
        for k, b in enumerate(bands):
            lo, hi = halfmax(x, srf[k])
            need(abs(b["halfmax_um"][0] - lo) <= 6e-6 and abs(b["halfmax_um"][1] - hi) <= 6e-6, f"{b['id']}: written edges are not the crossings")
        samples, checks = [], {}
        for key, chap, stem, sid, rec, title, nrec in SAMPLES:
            uv = rd8(f"{chap}/S07LSAT8_{stem}.txt", f"S07LSAT8 Record={rec}: {title}")
            ue = rd8(f"errorbars/errorbars_for_S07LSAT8_{stem}.txt", f"S07LSAT8 Record={rec + 1}: error bars to preceding")
            nv = rda(f"{chap}/splib07a_{stem}.txt", f"splib07a Record={nrec}: {title}")
            need(len(uv) == 7 and len(ue) == 7 and not deleted(uv).any() and not deleted(ue).any(), f"{key}: band files")
            vals, wh, rows = [], [], []
            for k in range(7):
                cov, mine = band_rev2(wl, nv, x, srf[k])
                if mine is None:
                    vals.append(round(float(uv[k]), 5) if BREAK == "include-b5" else None)
                    wh.append({"band": BANDS[k][0], "coverage": round(cov, 6), "usgs_value": round(float(uv[k]), 5)})
                    rows.append({"band": BANDS[k][0], "coverage": cov, "status": "withheld"})
                else:
                    v = round(float(uv[k]), 5) + (1e-4 if BREAK == "value-shift" and key == "hematite" and k == 2 else 0)
                    need(abs(mine - v) <= 1e-5, f"{key} {BANDS[k][0]}: USGS {v} vs rev 2 recomputation {mine}")
                    vals.append(v)
                    rows.append({"band": BANDS[k][0], "coverage": cov, "rev2_minus_usgs_source": mine - float(uv[k])})
            ce = [centre_estimate(wl, nv, float(cen[k])) for k in range(7)]
            samples.append({"id": sid, "record": rec, "value": vals, "errorbar": [round(float(e), 5) for e in ue],
                            "centre_estimate": [None if c is None else round(c, 5) for c in ce], "withheld": wh})
            checks[key] = rows
    D = {"schema": SCHEMA, **STRINGS, "bands": bands, "samples": samples}
    check_schema(D)
    blob = encode(D)
    need(len(blob) <= DATA_CAP, f"data file {len(blob)} B over the {DATA_CAP} B cap")
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, DATA), "wb").write(blob)
    supported = [r for rows in checks.values() for r in rows if "rev2_minus_usgs_source" in r]
    source = {
        "schema": "me-signals-spectral-oli-source-1",
        "built_by": "phase1/signals/build_spectral_oli.py",
        "environment": {"python": sys.version.split()[0], "numpy": np.__version__},
        "inputs": [{"file": s[0], "bytes": s[1], "md5_sciencebase": s[2], "sha256": s[3]} for s in (ZL8, ZA)],
        "dataset": "USGS Spectral Library Version 7 Data, doi:10.5066/F7RR1WDJ (Kokaly and others, 2017); report DS 1035, doi:10.3133/ds1035",
        "responses_provenance": "DS 1035: Landsat-8 OLI response functions from the spectral libraries in the ENVI 5.3 release, compared with the pre-launch responses (Barsi and others, 2014) and found identical",
        "rights": "USGS Science Data Catalog lists public access and http://www.usa.gov/publicdomain/label/1.0/ for this dataset; credit USGS, describe changes, no endorsement implied",
        "last_checked": LAST_CHECKED,
        "members_sha256": members,
        "representation": "UTF-8 JSON, compact separators, ASCII-escaped, fixed key order, no trailing newline; responses zero-clipped 4 dp (drawing only); crossings 5 dp and outside shares 4 dp from the unrounded source; values and error bars rounded from the source to 5 dp; centre estimates linear between adjacent valid native channels",
        "checks": {"supported_pairs": len(supported), "max_abs_rev2_minus_usgs_source": max(abs(r["rev2_minus_usgs_source"]) for r in supported),
                   "withheld": [{"sample": k, **r} for k, rows in checks.items() for r in rows if r.get("status") == "withheld"]},
        "assets": {"data": {"file": DATA, "bytes": len(blob), "sha256": hashlib.sha256(blob).hexdigest()}},
        "changes_from_source": ["band values and error bars rounded to 5 decimals", "kaolinite B5 value withheld (coverage 0.953461) and kept only as a qualified provider value",
                                "responses trimmed, zero-clipped and rounded to 4 decimals for drawing", "half-maximum crossings, positive spans, outside shares and centre estimates computed by Mother Earth"],
    }
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(source, indent=1, ensure_ascii=False) + "\n")
    return blob, source


def module_sri(root):
    js = open(os.path.join(root, MODULE), "rb").read()
    return "sha384-" + base64.b64encode(hashlib.sha384(js).digest()).decode()


def pins_block(blob, sri):
    block = {"module": [MODULE, sri], "data": [DATA, len(blob), hashlib.sha256(blob).hexdigest()]}
    return "/* BEGIN OLI BUILDER DATA */\nconst OLI_PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END OLI BUILDER DATA */"


def main():
    args = sys.argv[1:]
    if not args: fail(__doc__)
    out = args[0]
    root = os.path.normpath(os.path.join(out, "..", "..", ".."))
    if "--check" in args:
        tmp = tempfile.mkdtemp()
        try:
            blob, _ = build(tmp)
            need(sorted(os.listdir(tmp)) == sorted(os.listdir(out)), "asset list differs")
            need(open(os.path.join(out, DATA), "rb").read() == blob, f"{DATA} differs from the committed asset")
            a = json.load(open(os.path.join(tmp, "SOURCE.json"))); b = json.load(open(os.path.join(out, "SOURCE.json")))
            a.pop("environment"); b.pop("environment"); need(a == b, "SOURCE.json differs")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(pins_block(blob, module_sri(root)) in js, "OLI pins block differs (data or overlay module changed?)")
            print("build_spectral_oli --check: OK", len(blob), "B")
        finally:
            shutil.rmtree(tmp)
        return
    blob, source = build(out)
    if "--stamp-module" in args:
        p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
        a, b = js.index("/* BEGIN OLI BUILDER DATA */"), js.index("/* END OLI BUILDER DATA */") + len("/* END OLI BUILDER DATA */")
        open(p, "w", encoding="utf-8").write(js[:a] + pins_block(blob, module_sri(root)) + js[b:])
    print(json.dumps(source["assets"]), json.dumps(source["checks"]["withheld"]))


if __name__ == "__main__":
    main()
