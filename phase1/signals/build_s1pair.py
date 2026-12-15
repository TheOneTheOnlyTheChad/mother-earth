#!/usr/bin/env python3
"""SIGNALS C7 radar builder: Sentinel-1A assets for the §1 radar panel (signals-s1pair.js), from the acquired DE Africa s1_rtc files.

Usage:
  SIGNALS_S1_SRC=<_source-data/signals-sentinel1-c7r/> python phase1/signals/build_s1pair.py assets/signals/s1pair [--stamp-module signals-s1pair.js]
  SIGNALS_S1_SRC=... python phase1/signals/build_s1pair.py assets/signals/s1pair --check [--module signals-s1pair.js]

Contract: docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md rev 2.2 (D0-D12 accepted), method amendment A1
(docs/concepts/SIGNALS-C7R-METHOD-AMENDMENT-A1.md, accepted at cfe12e2) and Chad's preview go of 15 Dec 2026: ranges frozen
VV -23.72...+1.98 dB, VH -45.07...-7.06 dB; both views at WebP q80; VV first, VH on selection; caps VV picture 240,000 B,
VH picture 260,000 B, each reasons 8,000 B, table 8,000 B, SOURCE.json 6,500 B.
- Inputs: VV, VH and MASK of both tiles, each checked against the pinned list's MD5 (= ETag) and size before use.
- Source classes and target values exactly as A1 (A1.1-A1.2): MASK 0 no data, MASK 2 radar shadow, not finite, P < 0 stops,
  P = 0 valid zero, else positive; exact-area weighting (the A1 C kernel, read byte for byte from the reviewed A1 script and pinned);
  valid fraction f = (positive + zero area) / 3,600 m2; f < 0.5 excluded by the largest of not covered / no data / radar shadow /
  not a number; f >= 0.5 linear mean, mean <= 0 excluded ("noise-corrected mean <= 0"), else 10 log10(mean) dB.
- Display: grey = round((dB - lo) / (hi - lo) x 255) clipped to 0-255, frozen ranges; RGBA WebP q80, alpha_quality 100, method 6;
  excluded cells alpha 0 and RGB 0. Reasons: 4-bit palette PNG per view, codes 1-5 (0 transparent).
- Cross-checks (pinned A1 run JSON): exclusions and reasons in the 938,025-cell population, the frozen ranges as its rounded
  percentiles, and the measured q80 sizes.
BREAK=<name> deliberately breaks the build (BREAKS); the builder test requires each to fail.
"""
import ctypes, hashlib, json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, __version__ as PIL_VERSION

BREAK = os.environ.get("BREAK", "")
BREAKS = ("positive-only", "log-before-mean", "zero-is-reason", "r1-ranges", "q89", "shared-reasons", "place-off-by-one", "mask2-valid",
          "cell-area-mean", "alpha-kept")
# "nan-as-zero" was tried and dropped as an equivalent mutant on these inputs: no MASK-1 cell is non-finite (sign diagnostic; non-finite
# values occur only under MASK 2, already radar shadow), so the output is byte-identical; A1's fixtures cover that classification.
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
LIST = os.path.join(ROOT, "phase1/signals/c7r-acquisition-list.json"); LIST_SHA = "8ba5b5d6e5626d48036f313819d7df145bb0c808b3b7d5856b0702626cfd45d6"
A1 = os.path.join(ROOT, "reviews/evidence/2026-12-15-signals-c7r-method-a1/c7r_science_checks_a1.py"); A1_SHA = "2cad5c73a6d66c5cbcbccaca77ee364e215e42d44ec135bd99db31601107ca38"
A1RUN = os.path.join(ROOT, "reviews/evidence/2026-12-15-signals-c7r-a1-run/c7r-science-checks-a1-cloud.json"); A1RUN_SHA = "3d00df5d9e1b7918df6b64f40caddfd424d63526f22ba9bd3cc5b8635056a02b"
LANDSAT_PLACES = os.path.join(ROOT, "assets/signals/landsat/places.json"); LANDSAT_PLACES_SHA = "6575c8b74f70073659bb2eca46d08014edb85d39a051693994d94c9918d1b8ab"
KERNEL_SHA = "5a605a675c42d0cd6d3b6b2a9a836a859bda86b763f32ebeade842cf6d5ae416"   # the C source string, as GPT hashed it
TILES = {"S34E018": -33.0, "S35E018": -34.0}
WIN = {"S34E018": (3817, 5000), "S35E018": (0, 1955)}; C0, C1 = 1404, 4184   # A1's read windows (half-open), recomputed below
GX0, GYT, GD, CW, CH = 250020.0, 6260740.0, 60.0, 827, 1139
CX0, CX1, CY0, CY1 = 250035.0, 299595.0, 6192415.0, 6260695.0
VIEWS = ("vv", "vh")
RANGES = {"vv": (-23.72, 1.98), "vh": (-45.07, -7.06)}            # frozen by Chad, 15 Dec 2026 (A1 §8.5)
REASONS = ["none", "not covered", "no data", "radar shadow", "not a number", "noise-corrected mean ≤ 0"]
PALETTE = [0, 0, 0, 255, 0, 255, 255, 140, 0, 176, 124, 255, 255, 255, 255, 0, 200, 255]
WEBP_Q = 80
LAST_CHECKED = "2026-12-15"

def sha(b): return hashlib.sha256(b).hexdigest()
def need(cond, msg):
    if not cond: sys.exit("build_s1pair: " + msg)

def kernel():
    src = open(A1, "rb").read(); need(sha(src) == A1_SHA, "A1 script is not the accepted one")
    m = re.search(r'C_SRC = r"""(.*?)"""', src.decode("utf-8"), re.S); need(m, "A1 kernel not found")
    c = m.group(1); need(sha(c.encode()) == KERNEL_SHA, "A1 kernel source differs from the reviewed one")
    tmp = tempfile.mkdtemp(); open(os.path.join(tmp, "area.c"), "w").write(c)
    subprocess.run(["gcc", "-O2", "-fPIC", "-shared", "-o", os.path.join(tmp, "area.so"), os.path.join(tmp, "area.c"), "-lm"], check=True)
    lib = ctypes.CDLL(os.path.join(tmp, "area.so")); dp = ctypes.POINTER(ctypes.c_double); up = ctypes.POINTER(ctypes.c_ubyte)
    lib.accumulate.argtypes = [ctypes.c_int, ctypes.c_int, dp, dp, ctypes.c_int, up, dp, ctypes.c_double, ctypes.c_double, ctypes.c_double,
                               ctypes.c_int, ctypes.c_int, dp, dp, dp]
    return lib, dp, up

def classify(v, mask):
    c = np.zeros(v.shape, np.uint8)
    with np.errstate(invalid="ignore"):
        c[v == 0] = 3 if BREAK == "zero-is-reason" else 4; c[v < 0] = 5
    c[~np.isfinite(v)] = 3
    if BREAK != "mask2-valid": c[mask == 2] = 2
    c[mask == 0] = 1
    return c

def decide(A, WP):
    cell = GD * GD; unc = cell - A.sum(axis=0)
    va = A[0] if BREAK == "positive-only" else A[0] + A[4]
    f = va / cell
    cand = np.round(np.stack([np.maximum(unc, 0), A[1], A[2], A[3]] + ([A[4]] if BREAK == "positive-only" else [])), 6)
    geo = np.argmax(cand, axis=0); eg = f < 0.5
    with np.errstate(invalid="ignore", divide="ignore"):
        mean = np.where(va > 0, WP / (cell if BREAK == "cell-area-mean" else np.where(va > 0, va, 1)), np.nan)
    ez = ~eg & ~(mean > 0); excl = eg | ez
    reason = np.where(eg, np.where(geo == 4, 5, geo + 1), np.where(ez, 5, 0)).astype(np.uint8)   # 1..5 = REASONS[1:]
    with np.errstate(invalid="ignore", divide="ignore"):
        db = np.where(excl, np.nan, 10 * np.log10(np.where(excl, 1.0, mean)))
    zshare = np.where(va > 0, A[4] / np.where(va > 0, va, 1), np.nan)
    return db, excl, reason, zshare

def build(out):
    import rasterio
    from rasterio.windows import Window
    from pyproj import Transformer
    os.makedirs(out, exist_ok=True)
    srcdir = os.environ.get("SIGNALS_S1_SRC"); need(srcdir and os.path.isdir(srcdir), "set SIGNALS_S1_SRC to the acquired files")
    lb = open(LIST, "rb").read(); need(sha(lb) == LIST_SHA, "acquisition list is not the pinned one"); rows = {r["file"]: r for r in json.loads(lb)["rows"]}
    used = {}
    def path(t, k):
        f = f"s1_rtc_07C36A_{t}_2025_11_26_{k}.tif"; p = os.path.join(srcdir, f); b = open(p, "rb").read()
        need(len(b) == rows[f]["bytes"] and hashlib.md5(b).hexdigest() == rows[f]["etag_md5"], f"{f} does not match the pinned list")
        used[f] = len(b); return p
    lib, dp, up = kernel(); T = Transformer.from_crs(4326, 32734, always_xy=True)
    A = np.zeros((2, 5, CH, CW)); WP = np.zeros((2, CH, CW)); cnt = {"zero": {"vv": 0, "vh": 0}, "negative": 0}
    for t, top in TILES.items():
        r0, r1 = WIN[t]; w = Window(C0, r0, C1 - C0, r1 - r0); d = {}
        for k in ("VV", "VH", "MASK"):
            with rasterio.open(path(t, k)) as ds:
                need(ds.crs.to_epsg() == 4326 and tuple(ds.transform)[:6] == (0.0002, 0.0, 18.0, 0.0, -0.0002, top) and ds.width == ds.height == 5000, f"{t} {k} grid")
                d[k] = ds.read(1, window=w)
        need(set(np.unique(d["MASK"]).tolist()) <= {0, 1, 2}, f"{t} MASK values outside 0/1/2")
        codes = np.stack([classify(d["VV"], d["MASK"]), classify(d["VH"], d["MASK"])])
        neg = int((codes == 5).sum()); need(neg == 0, f"{t}: {neg} negative noise-corrected values (A1: undefined, stop)")
        for i, v in enumerate(VIEWS): cnt["zero"][v] += int((codes[i] == 4).sum())
        lon = 18.0 + 0.0002 * np.arange(C0, C1 + 1); lat = top - 0.0002 * np.arange(r0, r1 + 1)
        X, Y = T.transform(*np.meshgrid(lon, lat)); X = np.ascontiguousarray(X); Y = np.ascontiguousarray(Y)
        P = np.ascontiguousarray(np.where(codes == 0, np.stack([d["VV"], d["VH"]]).astype(np.float64), 0.0)); codes = np.ascontiguousarray(codes)
        qa = np.zeros((r1 - r0, C1 - C0))
        lib.accumulate(r1 - r0, C1 - C0, X.ctypes.data_as(dp), Y.ctypes.data_as(dp), 2, codes.ctypes.data_as(up), P.ctypes.data_as(dp),
                       GX0, GYT, GD, CW, CH, A.ctypes.data_as(dp), WP.ctypes.data_as(dp), qa.ctypes.data_as(dp))
    need(float((A.sum(axis=1) - GD * GD).max()) < 1e-6, "area exceeds a target cell")
    res = {}
    for i, v in enumerate(VIEWS):
        db, excl, reason, zs = decide(A[i], WP[i])
        if BREAK == "log-before-mean": db = np.where(excl, np.nan, db - 0.5)   # a stand-in shift, not the alternative algorithm itself: it shows
        # the build's output is sensitive to a change of values, not a direct proof about log-domain averaging (GPT preview review)
        res[v] = (db, excl, reason, zs)
    inside = np.zeros((CH, CW), bool); inside[1:1138, 1:826] = True; need(int(inside.sum()) == 938025, "population")
    # cross-checks against the accepted A1 run (pinned)
    ab = open(A1RUN, "rb").read(); need(sha(ab) == A1RUN_SHA, "A1 run JSON is not the reviewed one"); AR = json.loads(ab)
    for v, P in (("vv", "VV"), ("vh", "VH")):
        db, excl, reason, _ = res[v]; ref = AR["s8_2_valid_share"][P]
        need(int((excl & inside).sum()) == ref["excluded"], f"{v}: exclusions differ from the A1 run")
        names = {1: "not covered", 2: "no data", 3: "radar shadow", 4: "not a number", 5: "noise-corrected mean <= 0"}
        need(all(int(((reason == k) & inside).sum()) == ref["by_reason"][n] for k, n in names.items()), f"{v}: reasons differ from the A1 run")
        val = db[inside & ~excl]; lo, hi = np.percentile(val, [0.5, 99.5])
        rg = (-40.71, -7.01) if (BREAK == "r1-ranges" and v == "vh") else RANGES[v]
        need((round(float(lo), 2), round(float(hi), 2)) == RANGES[v] and AR["display_ranges_proposed_dB"][P] == list(RANGES[v]), f"{v}: frozen range is not the A1 percentile range")
        RANGES[v] = rg
    # pictures and reasons
    counts, clip = {}, {}
    for v in VIEWS:
        db, excl, reason, _ = res[v]; lo, hi = RANGES[v]
        g = np.clip(np.round((np.nan_to_num(db, nan=lo) - lo) / (hi - lo) * 255), 0, 255).astype(np.uint8); g[excl] = 0
        a = np.where(excl, 0, 255).astype(np.uint8)
        if BREAK == "alpha-kept": a[:] = 255
        Image.fromarray(np.dstack([g, g, g, a]), "RGBA").save(os.path.join(out, f"{v}-60m.webp"), "WEBP", quality=89 if BREAK == "q89" else WEBP_Q, alpha_quality=100, method=6)
        rz = reason if not (BREAK == "shared-reasons" and v == "vh") else res["vv"][2]
        im = Image.fromarray(rz.astype(np.uint8), "P"); im.putpalette(PALETTE + [0] * (768 - len(PALETTE)))
        im.save(os.path.join(out, f"reasons-{v}-60m.png"), optimize=True, transparency=0, bits=4)
        counts[v] = int(excl.sum()); sv = db[inside & ~excl]
        clip[v] = [round(float((sv < lo).mean()) * 100, 3), round(float((sv > hi).mean()) * 100, 3)]
    for v in VIEWS:   # checks on what was written: exact size, alpha 0 <=> its own non-zero reason
        a = np.array(Image.open(os.path.join(out, f"{v}-60m.webp")).convert("RGBA")); u = np.array(Image.open(os.path.join(out, f"reasons-{v}-60m.png")))
        need(a.shape == (CH, CW, 4) and u.shape == (CH, CW), f"{v}: wrong size")
        need(bool(((a[..., 3] == 0) == (u > 0)).all()) and int((a[..., 3] == 0).sum()) == counts[v], f"{v}: excluded cells and its own reasons underlay disagree")
        need(os.path.getsize(os.path.join(out, f"{v}-60m.webp")) == AR["s8_7_sizes"][v.upper()]["webp_bytes"]["q80"], f"{v}: q80 size differs from the A1 measurement")
    # places: the §1 places' Landsat 30 m pixel centres -> the 60 m cell holding them
    lp = open(LANDSAT_PLACES, "rb").read(); need(sha(lp) == LANDSAT_PLACES_SHA, "§1 places.json is not the released one"); LP = json.loads(lp)
    places = []
    for p in LP["places"]:
        x = CX0 + 30 * p["col"] + 15; y = CY1 - 30 * p["row"] - 15
        i = int((x - GX0) // GD) + (1 if BREAK == "place-off-by-one" else 0); j = int((GYT - y) // GD)
        need(GX0 + GD * i <= x < GX0 + GD * (i + 1) and GYT - GD * (j + 1) < y <= GYT - GD * j, f"{p['place']}: centre not in its cell")
        row = {"place": p["place"], "cell": [j, i]}
        for v in VIEWS:
            db, excl, reason, zs = res[v]
            row[v] = None if excl[j, i] else round(float(db[j, i]), 2); row["r" + v] = int(reason[j, i]); row["z" + v] = round(float(zs[j, i]), 2) if np.isfinite(zs[j, i]) else None
        places.append(row)
    need(len(places) == 8, "eight places expected")
    table = {"v": 1, "time_utc": "2025-11-26T17:33:58Z/17:34:52Z", "reasons": REASONS, "ranges": {v: list(RANGES[v]) for v in VIEWS}, "clip_pct": clip,
             "offset_m": round(AR["s8_4_registration"]["summary"]["median_offset_length_m"], 1), "places": places}
    open(os.path.join(out, "places.json"), "w", encoding="utf-8").write(json.dumps(table, separators=(",", ":"), ensure_ascii=False))
    assets = {}
    for f in [f"{v}-60m.webp" for v in VIEWS] + [f"reasons-{v}-60m.png" for v in VIEWS] + ["places.json"]:
        b = open(os.path.join(out, f), "rb").read(); assets[f] = [len(b), sha(b)]
    import rasterio as _r, pyproj
    srcj = {"observation": "sig-1-sentinel1a-s1rtc-07C36A-20251126: Sentinel-1A IW, relative orbit 29, ascending, 26 Nov 2025 17:33:58-17:34:52 UTC; tiles S34E018, S35E018",
            "product": "Digital Earth Africa s1_rtc (gamma0 RTC, Copernicus DEM GLO-30; Yuan et al. 2022, doi:10.3390/rs14020351)",
            "inputs": {"list": "phase1/signals/c7r-acquisition-list.json", "list_sha256": LIST_SHA, "files_used": used, "checks": "size and MD5 = ETag"},
            "grid": {"crs": "EPSG:32734", "affine": [60, 0, 250020, 0, -60, 6260740], "cells": [CW, CH], "population": 938025},
            "method": "assessment rev 2.2 §5 with amendment A1 (zero valid in the linear mean; log after averaging; f >= 0.5; mean <= 0 excluded); exact area weighting, A1 kernel",
            "a1_script_sha256": A1_SHA, "a1_run_sha256": A1RUN_SHA,
            "ranges_db": {v: list(RANGES[v]) for v in VIEWS}, "ranges_rule": "p0.5 / p99.5 of valid dB over the population, rounded; frozen by Chad 15 Dec 2026", "clip_pct_low_high": clip,
            "excluded_cells_grid": counts, "zero_source_cells": cnt["zero"], "reasons_classes": REASONS[1:],
            "qualifications": ["mean of the provider's zero-clipped values: an unknown upward bias remains where clipping happened",
                               "'noise-corrected mean <= 0': non-positive noise-corrected return, consistent with a weak signal near the noise floor",
                               "layover not masked; radar shadow excluded; display ranges are styling, not a sensitivity limit",
                               "about 33 h after Landsat 9: kinds of measurement, not change over time"],
            "registration": {"versus": "Landsat 9 SR_B5", "median_offset_m": table["offset_m"], "applied": False, "wording": "estimated median relative offset in tested land windows"},
            "assets": {k: {"bytes": v[0], "sha256": v[1]} for k, v in assets.items()},
            "encoder": {"webp_quality": WEBP_Q, "webp_alpha": "lossless (alpha_quality 100)", "method": 6, "pillow": PIL_VERSION, "numpy": np.__version__, "rasterio": _r.__version__, "pyproj": pyproj.__version__},
            "last_checked": LAST_CHECKED,
            "licence": "Contains modified Copernicus Sentinel data 2025 (EU Legal Notice); processing by Digital Earth Africa (s1_rtc) with Copernicus WorldDEM-30 (credit as Sources); resampling, dB pictures and readouts by Mother Earth"}
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(srcj, indent=1, ensure_ascii=False) + "\n")
    return {"a": {k: [v[0], v[1]] for k, v in assets.items()}, "ex": counts, "pal": ["#%02x%02x%02x" % tuple(PALETTE[3*i:3*i+3]) for i in range(1, 6)]}

def module_block(block):
    return "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END BUILDER DATA */"

if __name__ == "__main__":
    need(BREAK == "" or BREAK in BREAKS, f"unknown BREAK {BREAK}")
    args = sys.argv[1:]; out = args[0]
    if "--check" in args:
        tmp = tempfile.mkdtemp(); block = build(tmp)
        for f in sorted(os.listdir(tmp)):
            need(open(os.path.join(tmp, f), "rb").read() == open(os.path.join(out, f), "rb").read(), f"--check: {f} differs")
        if "--module" in args:
            m = open(args[args.index("--module") + 1], encoding="utf-8").read(); need(module_block(block) in m, "--check: module builder block differs")
        print("check OK:", ", ".join(sorted(os.listdir(tmp))))
    else:
        block = build(out)
        if "--stamp-module" in args:
            mp = args[args.index("--stamp-module") + 1]; m = open(mp, encoding="utf-8").read()
            m2 = re.sub(r"/\* BEGIN BUILDER DATA \*/.*?/\* END BUILDER DATA \*/", lambda _: module_block(block), m, flags=re.S); need(m2 != m or module_block(block) in m, "module block not found")
            open(mp, "w", encoding="utf-8").write(m2)
        print(json.dumps(block)[:400])
