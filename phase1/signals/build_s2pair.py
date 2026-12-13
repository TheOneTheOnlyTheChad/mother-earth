#!/usr/bin/env python3
"""SIGNALS C7 builder: Sentinel-2C assets for the §1 comparison panel (signals-s2pair.js), from the 44 retained CDSE files.

Usage:
  SIGNALS_S2_SRC=<retained _source-data/signals-sentinel2-c7/> python phase1/signals/build_s2pair.py assets/signals/s2pair [--stamp-module signals-s2pair.js]
  SIGNALS_S2_SRC=... python phase1/signals/build_s2pair.py assets/signals/s2pair --check [--module signals-s2pair.js]

Contract: docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md rev 2.3 (GPT science r2 PASS) and Chad's decisions D1-D12 with his
preview go of 13 Dec 2026 (per-view reasons; caps: first use 275,000 B, later view 252,000 B, same-page reopen 260,000 B).
- Inputs: the 44 Set A files of phase1/signals/c7-acquisition-list.json, each checked against ESA's SHA3-256 (manifest.safe chain;
  MD5 for the two manifests) before use; offsets and quantification read from each product's MTD_MSIL2A.xml.
- 20 m window: half-open cols [2502, 4983), rows [1965, 5382) of the 5490 x 5490 tile grid (EPSG:32734, x0 199980, y0 6300040);
  display grid 827 x 1,139 at 60 m (S2's own 60 m grid), each cell exactly 3 x 3 children.
- Validity (§3.3): per-band DETFOO (10 m all-of-four acquired), DN 0, one-cell 8-neighbour guard on the nodata region, QUALIT layers
  1-4 in any band (10 m any-of-four). Source map (§3.4): N if acquired-valid, else S, else none; never SCL, never QUALIT 5-8.
- Per view (§3.5): child excluded if no source, SCL 0/1/3/8/9/10/11, DN 65535 or QUALIT 5-8 (source product, view bands, 10 m
  any-of-four); 60 m cell excluded if any child is; reason by pinned precedence; marked (SCL 2/7) if any child is and not excluded.
  Value = mean of the nine children's reflectances, (DN + offset) / quantification, float64; fixed stretch; round-half-even.
- Outputs: three RGBA WebP views (q89, P1; lossless alpha, method 6; excluded cells alpha 0 and RGB 0), one 4-bit palette reasons
  underlay per view (0 transparent), places.json (eight §1 places, their 20 m child and 60 m cell, plus the exact N/S boundary),
  SOURCE.json. No ESA value is normalised, blended or shifted (D11); no warp onto the Landsat grid (D3).
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=<name> deliberately breaks the build (see BREAKS); the builder test requires each to fail.
"""
import hashlib, json, os, re, sys, tempfile
import numpy as np
from PIL import Image, __version__ as PIL_VERSION

BREAK = os.environ.get("BREAK", "")
BREAKS = ("offset-none", "offset-twice", "b08-for-b8a", "mean-loses-child", "per-band-fallback", "scl-chooses-source", "drop-edge",
          "scl-kept", "granule-dropped", "warped", "detfoo-ignored", "scl0-opaque", "unknown-scl-accepted", "qualit14-ignored",
          "qualit58-kept", "qualit-changes-source", "qualit-other-product", "flag-all4", "shared-underlay", "sign-reversed")
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
LIST = os.path.join(ROOT, "phase1/signals/c7-acquisition-list.json"); LIST_SHA = "d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712"   # the full pinned list digest (downloader contract)
LANDSAT_PLACES = os.path.join(ROOT, "assets/signals/landsat/places.json")
LANDSAT_PLACES_SHA = "6575c8b74f70073659bb2eca46d08014edb85d39a051693994d94c9918d1b8ab"
SCIENCE = os.path.join(ROOT, "reviews/evidence/2026-12-13-signals-c7-science/r2/c7-science-checks-r2.json")
SCIENCE_SHA = "119814778f7a4632dfdd1b5cda6cd9188a3794060d99c323ddac001a45f02ec0"
SAFE = {"N": "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE", "S": "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T123314.SAFE"}
GRAN = {"N": "L2A_T34HBH_A006383_20251125T083724", "S": "L2A_T34HBH_A006383_20251125T085001"}
X0, Y0 = 199980, 6300040
C0, C1, R0, R1 = 2502, 4983, 1965, 5382
H, W = R1 - R0, C1 - C0                       # 3,417 x 2,481 children
CH, CW = H // 3, W // 3                       # 1,139 x 827 display cells
BANDS = ["B02", "B03", "B04", "B8A", "B11", "B12"]
BAND_ID = {"B02": 1, "B03": 2, "B04": 3, "B8A": 8, "B11": 11, "B12": 12}
NATIVE = {"B02": 10, "B03": 10, "B04": 10, "B8A": 20, "B11": 20, "B12": 20}
VIEWS = {"natural": (("B04", "B03", "B02"), (0.0, 0.30)), "nir": (("B8A", "B04", "B03"), (0.0, 0.45)), "swir": (("B12", "B11", "B04"), (0.0, 0.45))}
SCL_EXCL = (0, 1, 3, 8, 9, 10, 11); SCL_MARK = (2, 7)
SCL_NAMES = ["no data", "saturated or defective", "cast shadow", "cloud shadow", "vegetation", "not vegetated", "water", "unclassified",
             "cloud, medium probability", "cloud, high probability", "thin cirrus", "snow or ice"]
REASONS = ["none", "not acquired", "saturated or defective", "cross-talk correction incomplete", "cloud", "cloud shadow", "thin cirrus", "snow"]
PALETTE = [0, 0, 0, 255, 0, 255, 255, 140, 0, 176, 124, 255, 255, 255, 255, 90, 90, 90, 200, 216, 232, 0, 200, 255]
LAST_CHECKED = "2026-12-13"
# WebP quality: the assessment says q90 "as §1"; at q90 the natural view is 256,466 B, over the 240,000 B view cap and taking first use to
# 280,903 B (> Chad's 275,000 B). q89 is the smallest step that keeps every accepted cap; raised as P1 in the preview record.
WEBP_Q = 89

def sha(b): return hashlib.sha256(b).hexdigest()
def fail(msg): sys.exit("build_s2pair: " + msg)
def need(cond, msg):
    if not cond: fail(msg)

# ---------------- core (pure numpy; fixtures in test_build_s2pair.py) ----------------
def reduce10(a, h=None, w=None):
    """10 m flags -> 20 m children, any-of-four (BREAK flag-all4: all-of-four)."""
    h = a.shape[0] // 2 if h is None else h; w = a.shape[1] // 2 if w is None else w
    b = a.reshape(h, 2, w, 2)
    return b.all(axis=(1, 3)) if BREAK == "flag-all4" else b.any(axis=(1, 3))

def acquired_valid(d):
    """d: {'dn': {band: uint16}, 'dfok': {band: bool}, 'q': {band: {layer: bool}}} at 20 m -> bool (rules 1-4)."""
    shape = d["dn"]["B02"].shape; dn0 = np.zeros(shape, bool); df0 = np.zeros(shape, bool); q14 = np.zeros(shape, bool)
    for b in BANDS:
        dn0 |= d["dn"][b] == 0
        if BREAK != "detfoo-ignored": df0 |= ~d["dfok"][b]
        for i in (1, 2, 3, 4): q14 |= d["q"][b][i]
    nod = dn0 | df0
    guard = np.zeros(shape, bool)
    p = np.pad(nod, 1)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            guard |= p[1 + dy:1 + dy + shape[0], 1 + dx:1 + dx + shape[1]]
    guard &= ~nod
    v = ~nod & ~guard
    if BREAK != "qualit14-ignored": v &= ~q14
    return v

def source_map(P):
    vN, vS = acquired_valid(P["N"]), acquired_valid(P["S"])
    if BREAK == "qualit-changes-source":
        for b in BANDS:
            for i in (5, 6, 7, 8): vN &= ~P["N"]["q"][b][i]
    if BREAK == "scl-chooses-source": vN &= ~np.isin(P["N"]["scl"], SCL_EXCL)
    if BREAK == "granule-dropped": vS[:] = False
    return np.where(vN, 1, np.where(vS, 2, 0)).astype(np.uint8)

def sel(src, a, b, fill=0): return np.where(src == 1, a, np.where(src == 2, b, fill))

def child_reasons(view, src, P):
    """per-child reason codes (0 shown, 1..7 by REASONS) and marked flags for one view."""
    bands = VIEWS[view][0]; sc = sel(src, P["N"]["scl"], P["S"]["scl"])
    sat = np.zeros(src.shape, bool); q = {i: np.zeros(src.shape, bool) for i in (5, 6, 7, 8)}
    for b in bands:
        sat |= sel(src, P["N"]["dn"][b] == 65535, P["S"]["dn"][b] == 65535, False)
        if BREAK != "qualit58-kept":
            for i in q:
                if BREAK == "qualit-other-product": q[i] |= sel(src, P["S"]["q"][b][i], P["N"]["q"][b][i], False)
                else: q[i] |= sel(src, P["N"]["q"][b][i], P["S"]["q"][b][i], False)
    excl_scl = (0, 1, 11) if BREAK == "scl-kept" else SCL_EXCL
    na = (src == 0) | q[6]
    if BREAK != "scl0-opaque": na |= (sc == 0)
    conds = {1: na, 2: (sc == 1) | sat | q[5] | q[8], 3: q[7], 4: np.isin(sc, [8, 9]) & (8 in excl_scl), 5: (sc == 3) & (3 in excl_scl),
             6: (sc == 10) & (10 in excl_scl), 7: sc == 11}
    r = np.zeros(src.shape, np.uint8)
    for code in (7, 6, 5, 4, 3, 2, 1): r[conds[code]] = code
    return r, np.isin(sc, SCL_MARK) & (r == 0)

def to60(r, mark):
    h, w = r.shape[0] // 3, r.shape[1] // 3
    rr = r.astype(np.int16); rr[rr == 0] = 99
    blk = rr.reshape(h, 3, w, 3)
    if BREAK == "mean-loses-child": cell = np.where((blk < 99).sum(axis=(1, 3)) >= 5, blk.min(axis=(1, 3)), 99)
    else: cell = blk.min(axis=(1, 3))
    cell[cell == 99] = 0
    mk = mark.reshape(h, 3, w, 3).any(axis=(1, 3)) & (cell == 0)
    return cell.astype(np.uint8), mk

def refl(dn, off, quant):
    o = 0 if BREAK == "offset-none" else (2 * off if BREAK == "offset-twice" else off)
    return (dn.astype(np.float64) + o) / quant

def to8(x, lo, hi): return np.round(np.clip((x - lo) / (hi - lo), 0, 1) * 255).astype(np.uint8)

def sel_refl(src, P, b):
    return sel(src, refl(P["N"]["dn"][b], P["N"]["off"][b], P["N"]["quant"]), refl(P["S"]["dn"][b], P["S"]["off"][b], P["S"]["quant"]), 0.0)

def check_scl(scl, who):
    if BREAK != "unknown-scl-accepted": need(int(scl.max()) <= 11, f"{who}: unknown SCL code {int(scl.max())}")

def view_rgba(view, src, P, cell):
    bands, (lo, hi) = VIEWS[view]; h, w = cell.shape; ch = []
    for b in bands:
        if BREAK == "per-band-fallback":
            a = np.where(P["N"]["dfok"][b] & (P["N"]["dn"][b] > 0), refl(P["N"]["dn"][b], P["N"]["off"][b], P["N"]["quant"]),
                         refl(P["S"]["dn"][b], P["S"]["off"][b], P["S"]["quant"]))
        else: a = sel_refl(src, P, b)
        ch.append(to8(a.reshape(h, 3, w, 3).mean(axis=(1, 3)), lo, hi))
    rgb = np.dstack(ch); ex = cell > 0; rgb[ex] = 0
    return np.dstack([rgb, np.where(ex, 0, 255).astype(np.uint8)])

ALPH = "abcdefghijklmnopq"   # boundary step -6..+10 rows -> one character
def boundary_encode(src):
    """exact N-over-S split: first S row (child units) per column; holds unless each column has exactly one N->S step."""
    h, w = src.shape; rows = []
    for c in range(w):
        col = src[:, c]; t = np.nonzero(col[1:] != col[:-1])[0]
        need(len(t) == 1 and col[0] == 1 and col[-1] == 2, f"source boundary is not a single north-over-south split in column {c}")
        rows.append(int(t[0]) + 1)
    d = np.diff(rows); need(d.min() >= -6 and d.max() <= 10, "boundary step outside the encoding")
    return [rows[0], "".join(ALPH[int(x) + 6] for x in d)]

def boundary_decode(enc):
    r = [enc[0]]
    for ch in enc[1]: r.append(r[-1] + ALPH.index(ch) - 6)
    return r

# diagnostic (identical method to science r2; carried for the sign and "inconclusive" fixtures)
def pc_window(a, b, maxlag):
    from skimage.registration import phase_cross_correlation
    a = a - a.mean(); b = b - b.mean(); win = np.outer(np.hanning(a.shape[0]), np.hanning(a.shape[1]))
    Fa, Fb = np.fft.fft2(a * win), np.fft.fft2(b * win); cps = Fa * np.conj(Fb); cps /= np.abs(cps) + 1e-12
    r = np.fft.fftshift(np.real(np.fft.ifft2(cps))); cy, cx = np.array(r.shape) // 2
    i = np.unravel_index(np.argmax(r), r.shape); p1 = r[i]
    r2 = r.copy(); r2[max(0, i[0]-2):i[0]+3, max(0, i[1]-2):i[1]+3] = -np.inf; p2 = r2.max()
    sub, _, _ = phase_cross_correlation(a * win, b * win, upsample_factor=20, normalization="phase")
    return sub, (p1 / p2 if p2 > 0 else np.inf), bool(abs(i[0] - cy) <= maxlag and abs(i[1] - cx) <= maxlag)

def summarise(windows, px_m, tol=0.2):
    conf = [w for w in windows if w["peak_ratio"] >= 2 and w["in_lag"]]; out = {"windows": len(windows), "confident": len(conf)}
    if len(conf) < 4: out["result"] = "inconclusive"; return out
    my, mx = float(np.median([w["dy"] for w in conf])), float(np.median([w["dx"] for w in conf]))
    cons = [w for w in conf if abs(w["dy"] - my) <= tol and abs(w["dx"] - mx) <= tol]
    if len(cons) < 4: out["result"] = "inconclusive"; return out
    s = -1 if BREAK == "sign-reversed" else 1
    out.update({"result": "measured", "consistent": len(cons), "correction_east_m": round(s * mx * px_m, 2), "correction_north_m": round(-s * my * px_m, 2),
                "median_offset_m": round(float(np.hypot(mx, my) * px_m), 2)})
    return out

def overlap_stats(P):
    """final population (science r2 item 2): both acquired-valid; per band own SCL ok, no 65535, QUALIT 5-8 clear in both."""
    vN, vS = acquired_valid(P["N"]), acquired_valid(P["S"]); both = vN & vS
    ok_scl = ~np.isin(P["N"]["scl"], SCL_EXCL) & ~np.isin(P["S"]["scl"], SCL_EXCL); out = {"both_acquired_valid": int(both.sum())}
    for b in BANDS:
        m = both & ok_scl & (P["N"]["dn"][b] != 65535) & (P["S"]["dn"][b] != 65535)
        for i in (5, 6, 7, 8): m &= ~P["N"]["q"][b][i] & ~P["S"]["q"][b][i]
        dd = P["N"]["dn"][b][m].astype(np.int32) - P["S"]["dn"][b][m].astype(np.int32)
        out[b] = {"cells": int(m.sum()), "median_abs_dn": float(np.median(np.abs(dd))), "p99_abs_dn": float(np.percentile(np.abs(dd), 99)),
                  "signed_median_dn": float(np.median(dd))}
    return out

# ---------------- I/O ----------------
def load(SRC):
    import rasterio
    from rasterio.windows import Window
    L = open(LIST, "rb").read(); need(sha(L) == LIST_SHA, "acquisition list is not the pinned one")
    rows = [r for r in json.loads(L)["rows"] if r["set"] == "A"]; need(len(rows) == 44, "list does not hold 44 Set A files")
    pinned = {}
    for r in rows:
        alg, want = re.match(r"(sha3-256|md5):([0-9a-f]+)", r["provider_checksum"]).groups(); pinned[r["path"]] = (r["bytes"], alg, want)
    used = {}
    def get(rel):
        need(rel in pinned, f"{rel} is not a pinned input")
        b = open(os.path.join(SRC, rel), "rb").read(); n, alg, want = pinned[rel]
        h = hashlib.sha3_256(b).hexdigest() if alg == "sha3-256" else hashlib.md5(b).hexdigest()
        need(len(b) == n and h == want, f"{rel} does not match ESA's checksum"); used[rel] = (n, alg, want); return b
    for rel in pinned: get(rel)                            # every Set A file checked, used or not
    c0, c1 = (C0, C1 - 1) if BREAK == "drop-edge" else (C0, C1)
    w20 = Window(c0, R0, c1 - c0, H); w10 = Window(2 * c0, 2 * R0, 2 * (c1 - c0), 2 * H)
    P = {}
    for k in ("N", "S"):
        base = f"{SAFE[k]}/GRANULE/{GRAN[k]}"; mtd = get(f"{SAFE[k]}/MTD_MSIL2A.xml").decode("utf-8")
        need(re.search(r"<PROCESSING_BASELINE>05\.11<", mtd) is not None, f"{k}: not baseline 05.11")
        quant = float(re.search(r"<BOA_QUANTIFICATION_VALUE[^>]*>([0-9.]+)<", mtd).group(1))
        offs = {int(a): float(v) for a, v in re.findall(r'<BOA_ADD_OFFSET band_id="(\d+)">(-?[0-9.]+)<', mtd)}
        p = {"dn": {}, "dfok": {}, "q": {}, "off": {b: offs[BAND_ID[b]] for b in BANDS}, "quant": quant}
        need(quant == 10000 and all(v == -1000 for v in p["off"].values()), f"{k}: offset/quantification not the documented values")
        for b in BANDS + ["SCL"]:
            fb = "B08" if (BREAK == "b08-for-b8a" and b == "B8A") else b
            rel = f"{base}/IMG_DATA/R20m/T34HBH_20251125T082311_{fb}_20m.jp2"; get(rel)
            with rasterio.open(os.path.join(SRC, rel)) as ds:
                need(str(ds.crs) == "EPSG:32734" and tuple(ds.transform)[:6] == (20.0, 0.0, X0, 0.0, -20.0, Y0) and ds.shape == (5490, 5490), f"{k} {b}: unexpected grid")
                a = ds.read(1, window=w20)
            if b == "SCL": p["scl"] = a
            else: p["dn"][b] = a
        for b in BANDS:
            for kind in ("DETFOO", "QUALIT"):
                rel = f"{base}/QI_DATA/MSK_{kind}_{b}.jp2"; get(rel)
                with rasterio.open(os.path.join(SRC, rel)) as ds:
                    nat = {10980: 10, 5490: 20}.get(ds.width)
                    need(nat == NATIVE[b] and ds.height == ds.width and tuple(ds.transform)[2] == X0 and tuple(ds.transform)[5] == Y0, f"{k} {kind} {b}: unexpected grid")
                    win = w10 if nat == 10 else w20
                    if kind == "DETFOO":
                        need(ds.count == 1, f"{k} DETFOO {b}: layer count"); a = ds.read(1, window=win)
                        need(int(a.max()) <= 12, f"{k} DETFOO {b}: value outside 0-12")
                        p["dfok"][b] = (a > 0).reshape(H, 2, -1, 2).all(axis=(1, 3)) if nat == 10 else a > 0
                    else:
                        need(ds.count == 8, f"{k} QUALIT {b}: not 8 layers"); p["q"][b] = {}
                        for i in range(1, 9):
                            a = ds.read(i, window=win); need(set(np.unique(a).tolist()) <= {0, 1}, f"{k} QUALIT {b} layer {i}: non-binary")
                            p["q"][b][i] = reduce10(a > 0) if nat == 10 else a > 0
        check_scl(p["scl"], k)
        P[k] = p
    return P, used

def validate_shapes(P):
    for k in P:
        need(P[k]["scl"].shape == (H, W), f"{k}: 20 m window is not 3,417 x 2,481 (an edge row or column is missing)")

def build(out):
    SRC = os.environ["SIGNALS_S2_SRC"]; P, used = load(SRC); validate_shapes(P)
    src = source_map(P)
    os.makedirs(out, exist_ok=True)
    counts, marked, shown_crop = {}, {}, {}
    cells = {}
    x60 = X0 + 60 * (C0 // 3 + np.arange(CW)); y60 = Y0 - 60 * (R0 // 3 + np.arange(CH))
    in60 = np.outer((y60 <= 6260695) & (y60 - 60 >= 6192415), (x60 >= 250035) & (x60 + 60 <= 299595))
    shared = None
    for v in VIEWS:
        r, mk = child_reasons(v, src, P); cell, mk60 = to60(r, mk); cells[v] = cell
        rgba = view_rgba(v, src, P, cell)
        if BREAK == "warped":
            rgba = np.array(Image.fromarray(rgba, "RGBA").resize((826, 1138), Image.NEAREST))
        Image.fromarray(rgba, "RGBA").save(os.path.join(out, f"{v}-60m.webp"), "WEBP", quality=WEBP_Q, alpha_quality=100, method=6)
        if BREAK == "shared-underlay":
            shared = cell if shared is None else shared; cell_u = shared
        else: cell_u = cell
        im = Image.fromarray(cell_u, "P"); im.putpalette(PALETTE + [0] * (768 - len(PALETTE)))
        im.save(os.path.join(out, f"reasons-{v}-60m.png"), optimize=True, transparency=0, bits=4)
        counts[v] = int((cell > 0).sum()); marked[v] = int(mk60.sum())
        shown_crop[v] = int(((cell == 0) & in60).sum())
    # checks on what was written: exact dimensions, alpha <=> own reasons, per view
    for v in VIEWS:
        a = np.array(Image.open(os.path.join(out, f"{v}-60m.webp")).convert("RGBA"))
        need(a.shape == (CH, CW, 4), f"{v}: picture is not 827 x 1,139 (warped or cropped)")
        u = np.array(Image.open(os.path.join(out, f"reasons-{v}-60m.png")))
        need(u.shape == (CH, CW) and bool(((a[..., 3] == 0) == (u > 0)).all()), f"{v}: excluded cells and its reasons underlay disagree")
        need(int((a[..., 3] == 0).sum()) == counts[v], f"{v}: decoded alpha does not match the exclusions")
    R6 = {b: sel_refl(src, P, b) for b in BANDS}
    # places: the §1 places' Landsat 30 m pixel centres, mapped to the containing S2 20 m child
    lp = open(LANDSAT_PLACES, "rb").read(); need(sha(lp) == LANDSAT_PLACES_SHA, "§1 places.json is not the released one")
    LP = json.loads(lp); rows = []
    for p in LP["places"]:
        x = 250035 + 30 * p["col"] + 15; y = 6260695 - 30 * p["row"] - 15
        c = (x - X0) // 20 - C0; r = (Y0 - y) // 20 - R0
        need(0 <= r < H and 0 <= c < W and src[r, c] > 0, f"{p['place']}: no source child")
        k = "N" if src[r, c] == 1 else "S"; q = P[k]
        rr, cc = r // 3, c // 3
        mean = {b: round(float(R6[b][3*rr:3*rr+3, 3*cc:3*cc+3].mean()), 4) for b in BANDS}   # each child from its own source
        rows.append({"place": p["place"], "product": k, "child": [int(r), int(c)], "cell": [int(rr), int(cc)],
                     "dn": {b: int(q["dn"][b][r, c]) for b in BANDS}, "refl": {b: round(float(refl(np.array(q["dn"][b][r, c]), q["off"][b], q["quant"])), 4) for b in BANDS},
                     "scl": int(q["scl"][r, c]), "mean60": mean, "reason60": {v: int(cells[v][rr, cc]) for v in VIEWS}})
    need(len(rows) == 8, "eight places expected")
    enc = boundary_encode(src); need(boundary_decode(enc) == [int(np.nonzero(src[:, c] == 2)[0][0]) for c in range(W)], "boundary does not decode exactly")
    sci = open(SCIENCE, "rb").read(); need(sha(sci) == SCIENCE_SHA, "science r2 JSON is not the reviewed one"); S2 = json.loads(sci)
    reg = summarise(S2["registration_L9B5_vs_S2B8A"]["windows"], 30)
    need(reg.get("result") == "measured" and reg["correction_east_m"] == -3.0 and reg["correction_north_m"] == -3.0, "registration summary differs from science r2 (sign or value)")
    table = {"v": 1, "time_utc": {"N": "2025-11-25T08:50:01.797Z", "S": "2025-11-25T08:50:08.401Z"}, "scl": SCL_NAMES, "reasons": REASONS,
             "boundary": enc, "offset_m": reg["median_offset_m"], "places": rows}
    open(os.path.join(out, "places.json"), "w", encoding="utf-8").write(json.dumps(table, separators=(",", ":"), ensure_ascii=False))
    ov = overlap_stats(P)
    sf = S2["overlap_final"]["bands"]
    need(all(ov[b]["median_abs_dn"] == sf[b]["median_absdDN"] and ov[b]["cells"] == sf[b]["cells"] for b in BANDS), "overlap statistics differ from science r2")
    assets = {}
    for f in [f"{v}-60m.webp" for v in VIEWS] + [f"reasons-{v}-60m.png" for v in VIEWS] + ["places.json"]:
        b = open(os.path.join(out, f), "rb").read(); assets[f] = [len(b), sha(b)]
    block = {"a": {k: [v[0], v[1]] for k, v in assets.items()}, "ex": counts, "mk": marked, "pal": ["#%02x%02x%02x" % tuple(PALETTE[3*i:3*i+3]) for i in range(1, 8)]}
    import rasterio
    srcj = {"observation": "sig-1-sentinel2c-l2a-34hbh-20251125, two products of datatake GS2C_20251125T082311_006383_N05.11",
            "products": {k: {"safe": SAFE[k], "granule": GRAN[k], "tile_sensing_time_utc": table["time_utc"][k]} for k in SAFE},
            "inputs": {"list": "phase1/signals/c7-acquisition-list.json", "list_sha256": sha(open(LIST, "rb").read()), "files_checked": len(used),
                       "bytes": sum(v[0] for v in used.values()), "checksums": "ESA SHA3-256 from manifest.safe (MD5 for the manifests)"},
            "grid": {"crs": "EPSG:32734", "window_20m_half_open": {"cols": [C0, C1], "rows": [R0, R1]}, "display_cells": [CW, CH],
                     "edges_x": [X0 + 20 * C0, X0 + 20 * C1], "edges_y": [Y0 - 20 * R1, Y0 - 20 * R0]},
            "scaling": "reflectance = (DN + BOA_ADD_OFFSET) / BOA_QUANTIFICATION_VALUE = (DN - 1000) / 10000, from each MTD_MSIL2A.xml",
            "views": {v: {"bands": list(b), "stretch": list(s)} for v, (b, s) in VIEWS.items()},
            "rules": "assessment rev 2.3 §3.3-§3.5 (DETFOO, DN 0, guard, QUALIT 1-4; source N else S; SCL 0,1,3,8,9,10,11, DN 65535, QUALIT 5-8 per view band; any-of-four, any-of-nine)",
            "reasons_classes": REASONS, "excluded_cells": counts, "marked_cells": marked, "shown_cells_inside_crop": shown_crop, "cells_inside_crop": int(in60.sum()),
            "source_cells_20m": {"N": int((src == 1).sum()), "S": int((src == 2).sum()), "none": int((src == 0).sum())},
            "overlap_final": {b: {k2: ov[b][k2] for k2 in ("cells", "median_abs_dn", "p99_abs_dn", "signed_median_dn")} for b in BANDS},
            "d11": "explicit exception for this product pair to the 50 DN overlap rule (triggered: B02 median 59 DN); values as ESA delivered, no normalisation, blending or shift",
            "registration": {"versus": "Landsat 9 SR_B5 (reference) and S2 B8A (moving)", **reg, "applied": False,
                             "wording": "estimated median relative offset in tested land windows; not an absolute geolocation accuracy or an upper bound"},
            "assets": {k: {"bytes": v[0], "sha256": v[1]} for k, v in assets.items()},
            "encoder": {"webp_quality": WEBP_Q, "webp_alpha": "lossless (alpha_quality 100)", "method": 6, "pillow": PIL_VERSION, "numpy": np.__version__, "rasterio": rasterio.__version__},
            "last_checked": LAST_CHECKED,
            "licence": "Contains modified Copernicus Sentinel data 2025 (ESA, processed by Mother Earth); L2A DOI 10.5270/S2_-znk9xsj; CDSE Terms and the EU Legal Notice"}
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(srcj, indent=1, ensure_ascii=False) + "\n")
    return block

def module_block(block):
    return "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END BUILDER DATA */"

if __name__ == "__main__":
    need(BREAK == "" or BREAK in BREAKS, f"unknown BREAK {BREAK}")
    args = sys.argv[1:]; out = args[0]
    if "--check" in args:
        with tempfile.TemporaryDirectory() as t:
            block = build(t)
            for f in sorted(os.listdir(t)):
                need(os.path.exists(os.path.join(out, f)) and open(os.path.join(t, f), "rb").read() == open(os.path.join(out, f), "rb").read(), f"{f} differs from the committed asset")
            need(sorted(os.listdir(t)) == sorted(os.listdir(out)), "asset folder holds other files")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(module_block(block) in js, "module builder block differs")
        print(f"build_s2pair --check: {len(os.listdir(out))} files byte-identical" + (" + module block" if "--module" in args else ""))
    else:
        block = build(out)
        if "--stamp-module" in args:
            p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
            a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
            open(p, "w", encoding="utf-8").write(js[:a] + module_block(block) + js[b:])
        print("built", out, json.dumps(block)[:400])
