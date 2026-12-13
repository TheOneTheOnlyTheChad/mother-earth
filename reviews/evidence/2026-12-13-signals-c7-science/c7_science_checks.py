"""C7 science checks (13 Dec 2026): the Claude Science cells as run on the Mac's Claude VM, concatenated into one script.
Inputs (private, on the Mac): _source-data/signals-sentinel2-c7/ (44 verified CDSE files) and
_source-data/signals-landsat/ (§1 Landsat 9 C2 L2 files). Output: c7-science-checks.json.
Environment: Python 3.10, rasterio 1.4.4 (GDAL 3.10.3, JP2OpenJPEG), numpy, scipy, scikit-image.
Usage: python3 c7_science_checks.py "<path to the Mother Earth folder>"   (writes c7-science-checks.json here)"""
import json, os, sys, numpy as np, rasterio
from rasterio.windows import Window
from scipy import ndimage
from skimage.registration import phase_cross_correlation

ME = sys.argv[1] if len(sys.argv) > 1 else "/mnt/user-data/folders/Mother Earth"
BASE = os.path.join(ME, "_source-data/signals-sentinel2-c7"); LB = os.path.join(ME, "_source-data/signals-landsat")
SAFE = {"N": "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE/GRANULE/L2A_T34HBH_A006383_20251125T083724",
        "S": "S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T123314.SAFE/GRANULE/L2A_T34HBH_A006383_20251125T085001"}
P = lambda k, rel: os.path.join(BASE, SAFE[k], rel)
C0, C1, R0, R1 = 2502, 4983, 1965, 5382                         # half-open 20 m window (assessment §3.5)
W20 = Window(C0, R0, C1 - C0, R1 - R0); W10 = Window(2 * C0, 2 * R0, 2 * (C1 - C0), 2 * (R1 - R0))
BANDS = ["B02", "B03", "B04", "B8A", "B11", "B12"]
D = {}
for k in ("N", "S"):
    d = {}
    for b in BANDS + ["SCL"]:
        with rasterio.open(P(k, f"IMG_DATA/R20m/T34HBH_20251125T082311_{b}_20m.jp2")) as ds:
            assert ds.transform.c == 199980 and ds.transform.f == 6300040 and ds.transform.a == 20
            d[b] = ds.read(1, window=W20)
    for b in BANDS:
        with rasterio.open(P(k, f"QI_DATA/MSK_DETFOO_{b}.jp2")) as ds:
            if ds.width == 10980:
                a = ds.read(1, window=W10); d["DF_" + b] = a.reshape(a.shape[0] // 2, 2, a.shape[1] // 2, 2)
            else:
                d["DF_" + b] = ds.read(1, window=W20)
    D[k] = d
df_ok = lambda d, b: (d["DF_" + b] > 0).all(axis=(1, 3)) if d["DF_" + b].ndim == 4 else d["DF_" + b] > 0
R = {}; V = {}
for k in ("N", "S"):
    d = D[k]; dn0_any = np.zeros(d["B8A"].shape, bool); df0_any = np.zeros_like(dn0_any); rep = {}
    for b in BANDS:
        dn0 = d[b] == 0; df0 = ~df_ok(d, b)
        rep[b] = {"DN0_but_DETFOO_acquired": int((dn0 & ~df0).sum()), "DNpos_but_DETFOO_zero": int((~dn0 & df0).sum())}
        dn0_any |= dn0; df0_any |= df0
    scl0 = d["SCL"] == 0
    rep["SCL0_vs_anyDN0"] = {"SCL0_and_DNpos_all": int((scl0 & ~dn0_any).sum()), "SCLpos_and_anyDN0": int((~scl0 & dn0_any).sum())}
    nod = dn0_any | df0_any
    guard = ndimage.binary_dilation(nod, structure=np.ones((3, 3), bool)) & ~nod
    V[k] = ~nod & ~guard
    rep.update(nodata_cells=int(nod.sum()), guard_cells=int(guard.sum()), acquired_valid_cells=int(V[k].sum()))
    R["V1V2_" + k] = rep
src = np.where(V["N"], 1, np.where(V["S"], 2, 0)).astype(np.uint8)
R["source_map"] = {"cells": src.size, "N": int((src == 1).sum()), "S": int((src == 2).sum()), "none": int((src == 0).sum()), "none_pct": round(100 * (src == 0).mean(), 4)}
cx0, cx1, cy0, cy1 = 250035, 299595, 6192415, 6260695
xs = 199980 + 20 * (C0 + np.arange(C1 - C0)); ys = 6300040 - 20 * (R0 + np.arange(R1 - R0))
incrop = np.outer((ys <= cy1) & (ys - 20 >= cy0), (xs >= cx0) & (xs + 20 <= cx1))
R["source_map_in_crop"] = {"cells": int(incrop.sum()), "none": int(((src == 0) & incrop).sum())}
scl = np.where(src == 1, D["N"]["SCL"], np.where(src == 2, D["S"]["SCL"], 0))
vals, cnt = np.unique(scl[incrop & (src > 0)], return_counts=True)
R["scl_shares_pct_in_crop_valid"] = {int(v): round(100 * c / cnt.sum(), 4) for v, c in zip(vals, cnt)}
R["unknown_scl_codes"] = sorted(int(v) for v in np.unique(np.concatenate([D["N"]["SCL"].ravel(), D["S"]["SCL"].ravel()])) if v > 11)
both = V["N"] & V["S"]; R["overlap_cells"] = int(both.sum()); ov = {}
for b in BANDS:
    dd = np.abs(D["N"][b][both].astype(np.int32) - D["S"][b][both].astype(np.int32))
    ov[b] = {"median_absdDN": float(np.median(dd)), "p99_absdDN": float(np.percentile(dd, 99)), "share_nonzero": round(float(np.mean(dd != 0)), 6), "max": int(dd.max())}
R["overlap_bands"] = ov
sn, ss = D["N"]["SCL"][both], D["S"]["SCL"][both]
R["overlap_scl_agreement_pct"] = round(100 * float(np.mean(sn == ss)), 4)
pairs, pc = np.unique(sn.astype(np.int32) * 100 + ss, return_counts=True)
R["overlap_scl_top_disagreements"] = [(int(p // 100), int(p % 100), int(c)) for p, c in sorted(zip(pairs, pc), key=lambda x: -x[1]) if p // 100 != p % 100][:8]
land = np.isin(sn, [4, 5]) & np.isin(ss, [4, 5]); water = (sn == 6) & (ss == 6); bias = {}
for b in BANDS:
    dd = D["N"][b][both].astype(np.int32) - D["S"][b][both].astype(np.int32)
    bias[b] = {"signed_median_all": float(np.median(dd)), "signed_median_land": float(np.median(dd[land])), "signed_median_water": float(np.median(dd[water])),
               "absmed_land": float(np.median(np.abs(dd[land]))), "absmed_water": float(np.median(np.abs(dd[water]))),
               "median_S_DN_land": float(np.median(D["S"][b][both][land])), "median_S_DN_water": float(np.median(D["S"][b][both][water]))}
R["overlap_bias"] = bias; R["overlap_land_cells"] = int(land.sum()); R["overlap_water_cells"] = int(water.sum())
dn0N = np.zeros(D["N"]["B8A"].shape, bool)
for b in BANDS: dn0N |= D["N"][b] == 0
dist = ndimage.distance_transform_edt(~dn0N)
for b in ("B02", "B03", "B04"):
    m = (D["N"][b] > 0) & ~df_ok(D["N"], b); dm = dist[m]
    R.setdefault("N_DNpos_DETFOO0", {})[b] = {"cells": int(m.sum()), "max_dist_to_nodata_cells": float(dm.max()) if dm.size else None,
        "share_within_1_cell": float(np.mean(dm <= 1)) if dm.size else None, "rows": [int(np.where(m)[0].min()), int(np.where(m)[0].max())] if dm.size else None}
for k in ("N", "S"):
    dn0 = np.zeros(D[k]["B8A"].shape, bool)
    for b in BANDS: dn0 |= D[k][b] == 0
    big = ndimage.binary_opening(dn0, structure=np.ones((5, 5), bool))
    for b in ("B02", "B11"):
        m = (D[k][b] == 0) & df_ok(D[k], b); iso = m & ~ndimage.binary_dilation(big, iterations=3)
        R.setdefault("DN0_DETFOOacq_isolated", {})[f"{k}_{b}"] = {"cells": int(m.sum()), "not_near_nodata_region": int(iso.sum())}

def pc_window(a, b, maxlag):
    a = a - a.mean(); b = b - b.mean(); win = np.outer(np.hanning(a.shape[0]), np.hanning(a.shape[1]))
    Fa, Fb = np.fft.fft2(a * win), np.fft.fft2(b * win); cps = Fa * np.conj(Fb); cps /= np.abs(cps) + 1e-12
    r = np.fft.fftshift(np.real(np.fft.ifft2(cps))); cy, cx = np.array(r.shape) // 2
    i = np.unravel_index(np.argmax(r), r.shape); p1 = r[i]
    r2 = r.copy(); r2[max(0, i[0]-2):i[0]+3, max(0, i[1]-2):i[1]+3] = -np.inf; p2 = r2.max()
    sub, _, _ = phase_cross_correlation(a * win, b * win, upsample_factor=20, normalization="phase")
    return sub, p1 / p2 if p2 > 0 else np.inf, abs(i[0] - cy) <= maxlag and abs(i[1] - cx) <= maxlag
def run_windows(A, B, usable, size, maxlag, minfrac=0.7):
    res = []
    for r0 in range(0, A.shape[0] - size + 1, size):
        for c0 in range(0, A.shape[1] - size + 1, size):
            u = usable[r0:r0+size, c0:c0+size]
            if u.mean() < minfrac: continue
            a = A[r0:r0+size, c0:c0+size].astype(float); b = B[r0:r0+size, c0:c0+size].astype(float)
            a[~u] = a[u].mean(); b[~u] = b[u].mean(); sub, ratio, inlag = pc_window(a, b, maxlag)
            res.append({"r0": r0, "c0": c0, "usable": round(float(u.mean()), 3), "dy": float(sub[0]), "dx": float(sub[1]), "peak_ratio": float(ratio), "in_lag": bool(inlag)})
    return res
def summarise(res, px_m, tol=0.2):
    conf = [w for w in res if w["peak_ratio"] >= 2 and w["in_lag"]]; out = {"windows": len(res), "confident": len(conf)}
    if len(conf) >= 4:
        my, mx = np.median([w["dy"] for w in conf]), np.median([w["dx"] for w in conf])
        cons = [w for w in conf if abs(w["dy"] - my) <= tol and abs(w["dx"] - mx) <= tol]
        out.update({"median_dy_cells": float(my), "median_dx_cells": float(mx), "consistent_within_tol": len(cons),
                    "median_shift_east_m": float(-mx * px_m), "median_shift_north_m": float(my * px_m)})
        out["result"] = "measured" if len(cons) >= 4 else "inconclusive (inconsistent windows)"
    else:
        out["result"] = "inconclusive (fewer than 4 confident windows)"
    return out
usable = V["N"] & V["S"] & np.isin(D["N"]["SCL"], [4, 5]) & np.isin(D["S"]["SCL"], [4, 5])
res = run_windows(D["N"]["B8A"], D["S"]["B8A"], usable, 256, 3); R["NS_shift_256"] = {"summary": summarise(res, 20), "windows": res}

def rd(name):
    with rasterio.open(f"{LB}/LC09_L2SP_175084_20251125_20251126_02_T1_{name}.TIF") as ds:
        return ds.read(1, window=Window(3135, 724, 1652, 2276))
L5 = rd("SR_B5").astype(np.float32); QA = rd("QA_PIXEL"); RS = rd("QA_RADSAT"); L5r = L5 * 0.0000275 - 0.2
lus = (L5 > 0) & ((QA & 1) == 0) & ((QA >> 6) & 1 == 1) & ((QA >> 7) & 1 == 0) & ((QA & 0b111110) == 0) & ((RS >> 11) & 1 == 0) & ((RS >> 4) & 1 == 0)
b8 = np.where(src == 1, D["N"]["B8A"], D["S"]["B8A"]).astype(np.float32); s2r = (b8 - 1000.0) / 10000.0; s2u = (src > 0) & np.isin(scl, [4, 5])
def to30(a, how):
    up = np.repeat(np.repeat(a, 4, axis=0), 4, axis=1)[9:9 + 6 * 2276, 3:3 + 6 * 1652]; blk = up.reshape(2276, 6, 1652, 6)
    return blk.mean(axis=(1, 3)) if how == "mean" else blk.all(axis=(1, 3))
S30 = to30(s2r, "mean"); U30 = to30(s2u, "all")
usable30 = ndimage.binary_erosion(lus & U30, structure=np.ones((3, 3), bool), iterations=4)
res = run_windows(L5r, S30, usable30, 256, 3)
R["registration_L9B5_vs_S2B8A"] = {"summary": summarise(res, 30), "windows": res,
    "method": "Landsat SR_B5 vs Sentinel-2 B8A_20m (selected source), reflectance; S2 area-weighted onto the Landsat 30 m crop grid via exact 5 m replication (diagnostic only); usable = Landsat QA clear, not water, no cloud/shadow/snow/cirrus/dilated/fill, no terrain occlusion or B5 saturation AND S2 source present with SCL 4/5; then eroded by 4 cells (120 m); 256x256 windows with >=70% usable; Hann-windowed phase correlation, peak ratio >=2, lags within +/-3 cells; subpixel by skimage upsample 20; >=4 confident windows within 0.2 cell of their median"}
Q = {}
for k in ("N", "S"):
    for b in ("B8A", "B11", "B12", "B02"):
        with rasterio.open(P(k, f"QI_DATA/MSK_QUALIT_{b}.jp2")) as ds:
            win = W20 if ds.width == 5490 else W10; layers = []
            for i in range(1, ds.count + 1):
                a = ds.read(i, window=win); layers.append({"layer": i, "unique": np.unique(a).tolist()[:6], "nonzero": int((a > 0).sum())})
            Q[f"{k}_{b}"] = layers
R["MSK_QUALIT_empirical"] = Q
R["inputs"] = {"s2_20m_window_half_open": {"cols": [C0, C1], "rows": [R0, R1]}, "landsat_crop": {"col_off": 3135, "row_off": 724, "w": 1652, "h": 2276},
               "s2_files": "44 verified CDSE files (SHA3-256), _source-data/signals-sentinel2-c7", "env": f"rasterio {rasterio.__version__}, GDAL {rasterio.__gdal_version__} (JP2OpenJPEG), scikit-image, scipy; Mac Claude VM"}
R["detfoo_values_in_window"] = {k: {b: np.unique(D[k]["DF_" + b]).tolist() for b in BANDS} for k in D}
R["shift_sign_convention"] = "dy/dx are skimage.registration.phase_cross_correlation shifts (rows down, columns right) that register the second image (S2, or S for N-S) onto the first (Landsat, or N); the *_m labels in summaries are magnitudes in metres with that convention, not a geolocation accuracy"
def clean(o):
    if isinstance(o, dict): return {str(k): clean(v) for k, v in o.items()}
    if isinstance(o, (list, tuple)): return [clean(v) for v in o]
    if isinstance(o, np.integer): return int(o)
    if isinstance(o, np.floating): return float(o)
    return o
open("c7-science-checks.json", "w").write(json.dumps(clean(R), separators=(",", ":"), sort_keys=True))
