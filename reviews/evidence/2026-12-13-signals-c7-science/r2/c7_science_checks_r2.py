"""C7 science checks, r2 (13 Dec 2026): GPT's science review items 1-5 on the retained files, with D11(a) and D12 adopted.
Inputs (private, on the Mac): _source-data/signals-sentinel2-c7/ (44 verified CDSE files) and _source-data/signals-landsat/
(§1 Landsat 9 C2 L2 files). No network; nothing downloaded; no picture written.
Environment: Python 3.10, rasterio 1.4.4 (GDAL 3.10.3, JP2OpenJPEG), numpy, scipy, scikit-image.
Usage: python3 c7_science_checks_r2.py "<path to the Mother Earth folder>" [output json name]

Rules applied (assessment rev 2.3, §3.3-§3.6):
- MSK_QUALIT layers (PSD 15.0 Table 107, one-based): 1 ancillary lost, 2 ancillary degraded, 3 MSI lost, 4 MSI degraded,
  5 defective pixel, 6 no data, 7 cross-talk correction incomplete, 8 saturation. Raster layers, values 0/1.
- Layers 1-4 in ANY of the six bands: the cell is not acquired-valid (it never enters the source map).
- Layers 5-8 in a band the view uses: that view's child is excluded; the source map is not changed.
- 10 m flags feed a 20 m child any-of-four; a 60 m display cell is excluded if any of its nine children is.
- Reason precedence (high to low): 1 not acquired (no source, SCL 0, QUALIT 6) > 2 saturated/defective (SCL 1, DN 65535,
  QUALIT 5 or 8) > 3 cross-talk correction incomplete (QUALIT 7) > 4 cloud (SCL 8, 9) > 5 cloud shadow (SCL 3)
  > 6 thin cirrus (SCL 10) > 7 snow (SCL 11). Marked, kept visible: SCL 2, 7.
- Unexpected mask shapes, grids, layer counts, non-binary QUALIT values or DETFOO values outside 0-12 are HOLDs.
- Registration sign convention: skimage phase_cross_correlation(reference, moving) returns (dy, dx), the translation that
  registers moving onto reference (rows down, columns right). Correction east = dx * px, north = -dy * px; the inferred
  displacement of the moving image is the negative. Tested on a known translated fixture before use."""
import json, os, sys, numpy as np, rasterio
from rasterio.windows import Window
from scipy import ndimage
from skimage.registration import phase_cross_correlation

ME = sys.argv[1] if len(sys.argv) > 1 else "/mnt/user-data/folders/Mother Earth"
OUT = sys.argv[2] if len(sys.argv) > 2 else "c7-science-checks-r2.json"
BASE = os.path.join(ME, "_source-data/signals-sentinel2-c7"); LB = os.path.join(ME, "_source-data/signals-landsat")
SAFE = {"N": "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE/GRANULE/L2A_T34HBH_A006383_20251125T083724",
        "S": "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T123314.SAFE/GRANULE/L2A_T34HBH_A006383_20251125T085001"}
P = lambda k, rel: os.path.join(BASE, SAFE[k], rel)
C0, C1, R0, R1 = 2502, 4983, 1965, 5382                     # half-open 20 m window (assessment §3.5)
H, W = R1 - R0, C1 - C0                                       # 3,417 x 2,481
W20 = Window(C0, R0, W, H); W10 = Window(2 * C0, 2 * R0, 2 * W, 2 * H)
BANDS = ["B02", "B03", "B04", "B8A", "B11", "B12"]
NATIVE = {"B02": 10, "B03": 10, "B04": 10, "B8A": 20, "B11": 20, "B12": 20}
VIEWS = {"natural": ("B04", "B03", "B02"), "nir": ("B8A", "B04", "B03"), "swir": ("B12", "B11", "B04")}
REASONS = {1: "not acquired", 2: "saturated/defective", 3: "cross-talk correction incomplete", 4: "cloud",
           5: "cloud shadow", 6: "thin cirrus", 7: "snow"}
LAYER = {1: "ancillary data lost", 2: "ancillary data degraded", 3: "MSI data lost", 4: "MSI data degraded",
         5: "defective pixel", 6: "no data", 7: "cross-talk correction incomplete", 8: "saturation"}
R = {"holds": []}
hold = lambda m: R["holds"].append(m)
ZERO = np.zeros((H, W), bool); ZERO.setflags(write=False)   # shared all-clear layer (saves memory)
any4 = lambda a: a.reshape(H, 2, W, 2).any(axis=(1, 3))
all4 = lambda a: a.reshape(H, 2, W, 2).all(axis=(1, 3))

# ---------- read bands, SCL, DETFOO, QUALIT ----------
D, Q = {}, {}
qrep = {}
for k in ("N", "S"):
    d = {}
    for b in BANDS + ["SCL"]:
        with rasterio.open(P(k, f"IMG_DATA/R20m/T34HBH_20251125T082311_{b}_20m.jp2")) as ds:
            if not (ds.transform.c == 199980 and ds.transform.f == 6300040 and ds.transform.a == 20 and ds.width == 5490):
                hold(f"{k} {b}_20m grid unexpected")
            d[b] = ds.read(1, window=W20)
    for b in BANDS:
        with rasterio.open(P(k, f"QI_DATA/MSK_DETFOO_{b}.jp2")) as ds:
            nat = {10980: 10, 5490: 20}.get(ds.width)
            if nat != NATIVE[b] or ds.count != 1 or ds.transform.c != 199980 or ds.transform.f != 6300040:
                hold(f"{k} DETFOO {b} shape/grid unexpected")
            a = ds.read(1, window=W10 if nat == 10 else W20)
        u = np.unique(a)
        if u.max() > 12: hold(f"{k} DETFOO {b} value outside 0-12: {u.tolist()}")
        d["DFU_" + b] = u.tolist()
        d["DFOK_" + b] = all4(a > 0) if nat == 10 else a > 0          # acquired at every native pixel of the child
    D[k] = d
    Q[k] = {}
    for b in BANDS:
        with rasterio.open(P(k, f"QI_DATA/MSK_QUALIT_{b}.jp2")) as ds:
            nat = {10980: 10, 5490: 20}.get(ds.width)
            if nat != NATIVE[b] or ds.count != 8 or ds.height != ds.width or ds.transform.c != 199980 or ds.transform.f != 6300040:
                hold(f"{k} QUALIT {b} shape/grid/layer count unexpected: width {ds.width}, count {ds.count}")
            Q[k][b] = {}
            for i in range(1, 9):
                a = ds.read(i, window=W10 if nat == 10 else W20)
                u = np.unique(a)
                if not set(u.tolist()) <= {0, 1}: hold(f"{k} QUALIT {b} layer {i} non-binary values {u.tolist()[:8]}")
                c = any4(a > 0) if nat == 10 else a > 0
                Q[k][b][i] = c if c.any() else ZERO
                qrep[f"{k}_{b}_L{i}"] = {"native_m": nat, "native_flagged_in_window": int((a > 0).sum()),
                                         "children20_flagged_in_window": int(c.sum())}
for k in ("N", "S"):
    v = np.unique(D[k]["SCL"])
    if v.max() > 11: hold(f"{k} unknown SCL codes {v[v > 11].tolist()}")

# ---------- acquired validity (rev 2.3 §3.3) ----------
V0, V, nodr = {}, {}, {}
for k in ("N", "S"):
    d = D[k]; dn0 = np.zeros((H, W), bool); df0 = np.zeros((H, W), bool)
    for b in BANDS:
        dn0 |= d[b] == 0; df0 |= ~d["DFOK_" + b]
    nod = dn0 | df0
    guard = ndimage.binary_dilation(nod, structure=np.ones((3, 3), bool)) & ~nod
    q14 = np.zeros((H, W), bool)
    for b in BANDS:
        for i in (1, 2, 3, 4): q14 |= Q[k][b][i]
    V0[k] = ~nod & ~guard                         # rev 2.2 rules 1-3 (as the first science run)
    V[k] = V0[k] & ~q14                           # plus rule 4, QUALIT layers 1-4 in any band
    nodr[k] = nod
    R.setdefault("validity", {})[k] = {"nodata_cells": int(nod.sum()), "guard_cells": int(guard.sum()),
        "qualit_1to4_cells": int(q14.sum()), "qualit_1to4_cells_removed_from_acquired_valid": int((V0[k] & q14).sum()),
        "acquired_valid_pre_qualit": int(V0[k].sum()), "acquired_valid": int(V[k].sum()),
        "dn65535_cells_per_band": {b: int((d[b] == 65535).sum()) for b in BANDS},
        "detfoo_values": {b: d["DFU_" + b] for b in BANDS}}

def srcmap(Vd): return np.where(Vd["N"], 1, np.where(Vd["S"], 2, 0)).astype(np.uint8)
src0, src = srcmap(V0), srcmap(V)
cx0, cx1, cy0, cy1 = 250035, 299595, 6192415, 6260695
xs = 199980 + 20 * (C0 + np.arange(W)); ys = 6300040 - 20 * (R0 + np.arange(H))
incrop = np.outer((ys <= cy1) & (ys - 20 >= cy0), (xs >= cx0) & (xs + 20 <= cx1))
def pops(s):
    out = {}
    for name, m in (("bounding_window_20m", np.ones((H, W), bool)), ("fully_inside_crop_20m", incrop)):
        out[name] = {"cells": int(m.sum()), "N": int(((s == 1) & m).sum()), "S": int(((s == 2) & m).sum()), "none": int(((s == 0) & m).sum())}
    return out
R["source_map_pre_qualit"] = pops(src0); R["source_map"] = pops(src)
R["source_map_changed_cells_by_qualit"] = int((src0 != src).sum())

# ---------- per-view child reasons and 60 m display cells (rev 2.3 §3.5) ----------
SEL = lambda arrN, arrS: np.where(src == 1, arrN, np.where(src == 2, arrS, 0))
scl = SEL(D["N"]["SCL"], D["S"]["SCL"])
def child_reasons(view, use_q=True, s=None):
    s = src if s is None else s
    sc = np.where(s == 1, D["N"]["SCL"], np.where(s == 2, D["S"]["SCL"], 0))
    sat = np.zeros((H, W), bool); q = {i: np.zeros((H, W), bool) for i in (5, 6, 7, 8)}
    for b in VIEWS[view]:
        sat |= np.where(s == 1, D["N"][b] == 65535, np.where(s == 2, D["S"][b] == 65535, False))
        if use_q:
            for i in (5, 6, 7, 8): q[i] |= np.where(s == 1, Q["N"][b][i], np.where(s == 2, Q["S"][b][i], False))
    conds = {1: (s == 0) | (sc == 0) | q[6], 2: (sc == 1) | sat | q[5] | q[8], 3: q[7], 4: np.isin(sc, [8, 9]),
             5: sc == 3, 6: sc == 10, 7: sc == 11}
    r = np.zeros((H, W), np.uint8)
    for code in (7, 6, 5, 4, 3, 2, 1): r[conds[code]] = code      # highest precedence written last
    mark = np.isin(sc, [2, 7]) & (r == 0)
    return r, mark, q
def to60(r, mark):
    rr = r.astype(np.int16); rr[rr == 0] = 99
    cell = rr.reshape(H // 3, 3, W // 3, 3).min(axis=(1, 3)); cell[cell == 99] = 0
    mk = mark.reshape(H // 3, 3, W // 3, 3).any(axis=(1, 3)) & (cell == 0)
    return cell.astype(np.uint8), mk
x60 = 199980 + 60 * (C0 // 3 + np.arange(W // 3)); y60 = 6300040 - 60 * (R0 // 3 + np.arange(H // 3))
in60 = np.outer((y60 <= cy1) & (y60 - 60 >= cy0), (x60 >= cx0) & (x60 + 60 <= cx1))
VR = {}
for view in VIEWS:
    r, mark, q = child_reasons(view)
    c60, m60 = to60(r, mark)
    r0, mark0, _ = child_reasons(view, use_q=False, s=src0)
    c60_0, _ = to60(r0, mark0)
    qany = q[5] | q[6] | q[7] | q[8]
    qsel = qany & (src > 0)
    q60 = qsel.reshape(H // 3, 3, W // 3, 3).any(axis=(1, 3))
    rep = {"bands": list(VIEWS[view])}
    for name, m in (("all_60m_cells", np.ones_like(in60)), ("fully_inside_crop_60m", in60)):
        rep[name] = {"cells": int(m.sum()), "shown": int(((c60 == 0) & m).sum()), "shown_pct": round(100 * float(((c60 == 0) & m).sum()) / int(m.sum()), 4),
                     "marked": int((m60 & m).sum()), "excluded_by_reason": {REASONS[c]: int(((c60 == c) & m).sum()) for c in REASONS},
                     "excluded_pre_qualit": int(((c60_0 > 0) & m).sum()), "excluded_now": int(((c60 > 0) & m).sum()),
                     "newly_excluded_by_qualit": int(((c60 > 0) & (c60_0 == 0) & m).sum())}
    rep["children20_inside_crop"] = {"cells": int(incrop.sum()), "excluded_by_reason": {REASONS[c]: int(((r == c) & incrop).sum()) for c in REASONS},
                                     "marked": int((mark & incrop).sum())}
    rep["qualit_5to8_selected_source"] = {"children20_any_layer": int(qsel.sum()), "children20_any_layer_inside_crop": int((qsel & incrop).sum()),
        "children20_by_layer": {str(i): int((q[i] & (src > 0)).sum()) for i in (5, 6, 7, 8)}, "cells60_touched": int(q60.sum())}
    VR[view] = rep
R["views"] = VR
u20 = np.zeros((H, W), bool)                                  # union of all six bands and all eight layers, selected source
for b in BANDS:
    for i in range(1, 9): u20 |= np.where(src == 1, Q["N"][b][i], np.where(src == 2, Q["S"][b][i], False))
R["qualit_union_all_bands_all_layers_selected_source"] = {"children20": int(u20.sum()), "children20_inside_crop": int((u20 & incrop).sum()),
    "children20_pct_of_window": round(100 * float(u20.mean()), 4), "cells60": int(u20.reshape(H // 3, 3, W // 3, 3).any(axis=(1, 3)).sum()), "cells60_total": int(in60.size)}
R["qualit_layers"] = qrep

# ---------- overlap N vs S (rev 2.3 §3.4; D11 exception) ----------
SCLX = [0, 1, 3, 8, 9, 10, 11]
def overlap(Vd, use_q):
    both = Vd["N"] & Vd["S"]; out = {"both_acquired_valid_cells": int(both.sum())}
    sn, ss = D["N"]["SCL"], D["S"]["SCL"]
    out["scl_agreement_pct"] = round(100 * float(np.mean(sn[both] == ss[both])), 4)
    land = np.isin(sn, [4, 5]) & np.isin(ss, [4, 5]); water = (sn == 6) & (ss == 6)
    sclok = ~np.isin(sn, SCLX) & ~np.isin(ss, SCLX)
    bands = {}
    for b in BANDS:
        ok = both.copy()
        if use_q:
            ok &= sclok & (D["N"][b] != 65535) & (D["S"][b] != 65535)
            for i in (5, 6, 7, 8): ok &= ~Q["N"][b][i] & ~Q["S"][b][i]
        dd = D["N"][b][ok].astype(np.int32) - D["S"][b][ok].astype(np.int32); ad = np.abs(dd)
        dl = D["N"][b][ok & land].astype(np.int32) - D["S"][b][ok & land].astype(np.int32)
        dw = D["N"][b][ok & water].astype(np.int32) - D["S"][b][ok & water].astype(np.int32)
        bands[b] = {"cells": int(ok.sum()), "land_cells": int((ok & land).sum()), "water_cells": int((ok & water).sum()),
                    "median_absdDN": float(np.median(ad)), "p99_absdDN": float(np.percentile(ad, 99)), "max_absdDN": int(ad.max()),
                    "share_nonzero": round(float(np.mean(ad != 0)), 6), "signed_median_all": float(np.median(dd)),
                    "signed_median_land": float(np.median(dl)), "signed_median_water": float(np.median(dw))}
    out["bands"] = bands
    out["population"] = ("N and S both acquired-valid (rev 2.2 rules 1-3)" if not use_q else
        "N and S both acquired-valid (rules 1-4) AND, per band, each product's own SCL not excluded (0,1,3,8,9,10,11), DN != 65535 and QUALIT 5-8 clear in that band in both products")
    out["trigger_median_absdDN_gt_50"] = [b for b in BANDS if bands[b]["median_absdDN"] > 50]
    return out
R["overlap_pre_qualit"] = overlap(V0, False)
R["overlap_final"] = overlap(V, True)

# ---------- registration helpers, sign convention and fixture ----------
def pc_window(a, b, maxlag):
    a = a - a.mean(); b = b - b.mean(); win = np.outer(np.hanning(a.shape[0]), np.hanning(a.shape[1]))
    Fa, Fb = np.fft.fft2(a * win), np.fft.fft2(b * win); cps = Fa * np.conj(Fb); cps /= np.abs(cps) + 1e-12
    r = np.fft.fftshift(np.real(np.fft.ifft2(cps))); cy, cx = np.array(r.shape) // 2
    i = np.unravel_index(np.argmax(r), r.shape); p1 = r[i]
    r2 = r.copy(); r2[max(0, i[0]-2):i[0]+3, max(0, i[1]-2):i[1]+3] = -np.inf; p2 = r2.max()
    sub, _, _ = phase_cross_correlation(a * win, b * win, upsample_factor=20, normalization="phase")
    return sub, p1 / p2 if p2 > 0 else np.inf, abs(i[0] - cy) <= maxlag and abs(i[1] - cx) <= maxlag
rng = np.random.default_rng(7); ref = ndimage.gaussian_filter(rng.standard_normal((256, 256)), 2.0)
fx = {}
for name, (sy, sx) in {"moving_content_2px_east": (0, 2), "moving_content_2px_south": (2, 0)}.items():
    mov = np.roll(ref, (sy, sx), axis=(0, 1)); sub, ratio, _ = pc_window(ref, mov, 3)
    fx[name] = {"dy": float(sub[0]), "dx": float(sub[1]), "correction_east_px": float(sub[1]), "correction_north_px": float(-sub[0])}
ok_fx = (abs(fx["moving_content_2px_east"]["correction_east_px"] + 2) < 0.06 and abs(fx["moving_content_2px_east"]["correction_north_px"]) < 0.06
         and abs(fx["moving_content_2px_south"]["correction_north_px"] - 2) < 0.06 and abs(fx["moving_content_2px_south"]["correction_east_px"]) < 0.06)
if not ok_fx: hold("registration sign fixture failed")
R["sign_fixture"] = {"cases": fx, "pass": bool(ok_fx),
    "meaning": "content displaced 2 px east in the moving image needs a 2 px west correction (correction_east = -2); displaced south needs a north correction"}
def run_windows(A, B, usable, size, maxlag, minfrac=0.7):
    res = []
    for r0 in range(0, A.shape[0] - size + 1, size):
        for c0 in range(0, A.shape[1] - size + 1, size):
            u = usable[r0:r0+size, c0:c0+size]
            if u.mean() < minfrac: continue
            a = A[r0:r0+size, c0:c0+size].astype(float); b = B[r0:r0+size, c0:c0+size].astype(float)
            a[~u] = a[u].mean(); b[~u] = b[u].mean(); sub, ratio, inlag = pc_window(a, b, maxlag)
            res.append({"r0": r0, "c0": c0, "usable": round(float(u.mean()), 3), "dy": float(sub[0]), "dx": float(sub[1]), "peak_ratio": round(float(ratio), 3), "in_lag": bool(inlag)})
    return res
def summarise(res, px_m, tol=0.2):
    conf = [w for w in res if w["peak_ratio"] >= 2 and w["in_lag"]]; out = {"windows": len(res), "confident": len(conf)}
    if conf: out["peak_ratio_range_confident"] = [min(w["peak_ratio"] for w in conf), max(w["peak_ratio"] for w in conf)]
    if len(conf) >= 4:
        my, mx = float(np.median([w["dy"] for w in conf])), float(np.median([w["dx"] for w in conf]))
        cons = [w for w in conf if abs(w["dy"] - my) <= tol and abs(w["dx"] - mx) <= tol]
        out.update({"median_dy_cells": my, "median_dx_cells": mx, "consistent_within_tol": len(cons),
                    "correction_east_m": mx * px_m, "correction_north_m": -my * px_m,
                    "inferred_displacement_east_m": -mx * px_m, "inferred_displacement_north_m": my * px_m,
                    "median_offset_length_m": float(np.hypot(mx, my) * px_m),
                    "dy_range_confident": [min(w["dy"] for w in conf), max(w["dy"] for w in conf)],
                    "dx_range_confident": [min(w["dx"] for w in conf), max(w["dx"] for w in conf)]})
        out["result"] = "measured" if len(cons) >= 4 else "inconclusive (inconsistent windows)"
    else:
        out["result"] = "inconclusive (fewer than 4 confident windows)"
    return out

# ---------- N-S shift on the final population (B8A, land in both) ----------
okb = lambda k, b: (D[k][b] != 65535) & ~Q[k][b][5] & ~Q[k][b][6] & ~Q[k][b][7] & ~Q[k][b][8]
usable_ns = V["N"] & V["S"] & np.isin(D["N"]["SCL"], [4, 5]) & np.isin(D["S"]["SCL"], [4, 5]) & okb("N", "B8A") & okb("S", "B8A")
res = run_windows(D["N"]["B8A"], D["S"]["B8A"], usable_ns, 256, 3)
R["NS_shift_256"] = {"summary": summarise(res, 20), "windows": res, "usable_cells": int(usable_ns.sum()),
                     "reference": "N", "moving": "S"}

# ---------- Landsat B5 vs S2 B8A (final mask, 120 m source-boundary exclusion) ----------
def rd(name):
    with rasterio.open(f"{LB}/LC09_L2SP_175084_20251125_20251126_02_T1_{name}.TIF") as ds:
        return ds.read(1, window=Window(3135, 724, 1652, 2276))
L5 = rd("SR_B5").astype(np.float32); QA = rd("QA_PIXEL"); RS = rd("QA_RADSAT"); L5r = L5 * 0.0000275 - 0.2
lus = (L5 > 0) & ((QA & 1) == 0) & ((QA >> 6) & 1 == 1) & ((QA >> 7) & 1 == 0) & ((QA & 0b111110) == 0) & ((RS >> 11) & 1 == 0) & ((RS >> 4) & 1 == 0)
b8 = SEL(D["N"]["B8A"], D["S"]["B8A"]).astype(np.float32); s2r = (b8 - 1000.0) / 10000.0
rN, _, _ = child_reasons("nir")
s2u = (src > 0) & np.isin(scl, [4, 5]) & (rN == 0)            # final NIR-view mask (covers B8A's QUALIT 5-8 and saturation)
st = np.ones((3, 3), bool)
bnd = ((src == 1) & ndimage.binary_dilation(src == 2, structure=st)) | ((src == 2) & ndimage.binary_dilation(src == 1, structure=st))
bzone = ndimage.binary_dilation(bnd, structure=st, iterations=6)   # 6 x 20 m = 120 m (Chebyshev) either side of the N/S boundary
def to30(a, how):
    up = np.repeat(np.repeat(a, 4, axis=0), 4, axis=1)[9:9 + 6 * 2276, 3:3 + 6 * 1652]; blk = up.reshape(2276, 6, 1652, 6)
    return blk.mean(axis=(1, 3)) if how == "mean" else (blk.all(axis=(1, 3)) if how == "all" else blk.any(axis=(1, 3)))
S30 = to30(s2r, "mean"); U30 = to30(s2u, "all"); B30 = to30(bzone, "any")
usable30_old = ndimage.binary_erosion(lus & U30, structure=st, iterations=4)
usable30 = usable30_old & ~B30
res = run_windows(L5r, S30, usable30, 256, 3)
R["registration_L9B5_vs_S2B8A"] = {"summary": summarise(res, 30), "windows": res, "reference": "Landsat 9 SR_B5", "moving": "Sentinel-2 B8A (selected source)",
    "usable_30m_cells": int(usable30.sum()), "usable_30m_cells_before_boundary_exclusion": int(usable30_old.sum()), "cells_30m_total": int(usable30.size),
    "boundary_20m_cells": int(bnd.sum()), "boundary_zone_20m_cells": int(bzone.sum()),
    "method": "Landsat SR_B5 vs Sentinel-2 B8A_20m (selected source), reflectance; S2 area-weighted onto the Landsat 30 m crop grid via exact 5 m replication (diagnostic only); usable = Landsat QA clear land (no water, cloud, shadow, snow, cirrus, dilated cloud, fill, terrain occlusion or B5 saturation) AND S2 source present, SCL 4/5 and NIR-view child not excluded (QUALIT 5-8 in B8A/B04/B03, DN 65535); eroded by 4 cells (120 m); then any 30 m cell touching the 120 m zone either side of the N/S source boundary removed; 256x256 windows with >=70% usable; Hann-windowed phase correlation, peak ratio >=2, lags within +/-3 cells; subpixel by skimage upsample 20 (0.05-cell steps, a sampling increment, not an accuracy); >=4 confident windows within 0.2 cell of their median"}
R["inputs"] = {"s2_20m_window_half_open": {"cols": [C0, C1], "rows": [R0, R1]}, "landsat_crop": {"col_off": 3135, "row_off": 724, "w": 1652, "h": 2276},
               "s2_files": "44 verified CDSE files (SHA3-256), _source-data/signals-sentinel2-c7",
               "env": f"rasterio {rasterio.__version__}, GDAL {rasterio.__gdal_version__} (JP2OpenJPEG), scikit-image, scipy; Mac Claude VM"}
R["conventions"] = {"qualit_layers": {str(i): LAYER[i] for i in LAYER}, "reasons_precedence_high_to_low": [REASONS[c] for c in sorted(REASONS)],
                    "registration": "correction_* = the translation applied to the moving image to register it onto the reference (east = dx*px, north = -dy*px); inferred_displacement_* = its negative"}
R["result"] = "HOLD" if R["holds"] else "no hold from validation"
def clean(o):
    if isinstance(o, dict): return {str(k): clean(v) for k, v in o.items()}
    if isinstance(o, (list, tuple)): return [clean(v) for v in o]
    if isinstance(o, np.integer): return int(o)
    if isinstance(o, np.floating): return float(o)
    if isinstance(o, np.bool_): return bool(o)
    return o
open(OUT, "w").write(json.dumps(clean(R), separators=(",", ":"), sort_keys=True))
