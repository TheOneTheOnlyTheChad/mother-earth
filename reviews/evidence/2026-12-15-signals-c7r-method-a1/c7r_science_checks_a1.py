"""SIGNALS C7 radar science checks, METHOD AMENDMENT A1 (15 Dec 2026; proposed, for GPT's focused review before any
reprocessing). Derived from r1 (c7r_science_checks.py, sha256 1dfb5f5d...9883), which stays the record of the frozen
rev 2.2 rules and their results. A1 changes only what docs/concepts/SIGNALS-C7R-METHOD-AMENDMENT-A1.md lists:
- source class: MASK 1 and P == 0 exactly is a VALID noise-corrected observation ("zero"), not an exclusion;
  MASK 1 and P < 0 (none in the acquired files) stops the run with a HOLD: its handling is not defined;
- target value: the linear area-weighted mean over positive AND zero valid area, log10 taken only after averaging;
  valid fraction f counts positive + zero area; f < 0.5 -> excluded with the largest of not covered / no data /
  radar shadow / not a number (ties in that order); f >= 0.5 and mean <= 0 -> excluded, "noise-corrected mean <= 0";
- r1's positive-only decision is computed alongside from the same areas, for old-versus-amended reporting;
- §8.7: an oversized reasons PNG is a HOLD of its own (cap_holds), with an over-limit control fixture;
- the seam statistic stays on individual POSITIVE source samples (log domain); zero samples are counted, not used.
The C kernel is byte-identical to r1's (GPT-reviewed): zero cells already carried their own area slot.
Usage: python3 c7r_science_checks_a1.py "<Mother Earth folder>" <output folder> [--fixtures-only]

--- r1 header follows, unchanged ---
SIGNALS C7 radar science checks (15 Dec 2026): assessment rev 2.2 §8.1-§8.7 on the acquired Sentinel-1A s1_rtc files.

Inputs (private, on the Mac, read-only): _source-data/signals-sentinel1-c7r/ (14 verified files) and
_source-data/signals-landsat/ (the §1 Landsat 9 C2 L2 files). No network. Nothing is served or published; the pictures
this writes are review-only inspection renders and encoder size measurements.
Environment: Python 3.10, rasterio 1.4.4 (GDAL 3.10.3), pyproj, numpy, scipy, scikit-image, Pillow (WebP); gcc for the
exact-area kernel (compiled at run time from the C source below).
Usage: python3 c7r_science_checks.py "<path to the Mother Earth folder>" <output folder>

r1 (same day): run 0 found two implementation faults, kept with its output: float precision in the area sums (~1e-3 m2 on
UTM coordinates of ~6e6 m) and a tie fixture defeated by float noise. r1 clips relative to the target cell's corner and
compares reason areas at 1e-6 m2. No rule, threshold or parameter changed.

Frozen rules applied (assessment rev 2.2; not tuned after seeing results):
- §5.2 source validity per polarisation, first that applies: MASK 0 no data; MASK 2 radar shadow; P not finite; P <= 0;
  else valid. MASK values outside {0,1,2} -> HOLD.
- §5.3 exact area weighting: each source cell is the quadrilateral of its four corners (edges at k x 0.0002 deg, pixel is
  area), each corner transformed exactly EPSG:4326 -> EPSG:32734; intersection areas with each target cell by exact polygon
  clipping (Sutherland-Hodgman against the axis-aligned target square; shoelace area). f = valid area / cell area;
  f >= 0.5 -> gamma0 = area-weighted mean in linear power, then dB; f < 0.5 -> excluded, reason = largest of
  {not covered, no data, radar shadow, not a number, non-positive}, ties in that order.
- Target grid (D6): EPSG:32734, (60, 0, 250020, 0, -60, 6260740), 827 x 1139; population = 938,025 cells fully inside the
  crop (columns 1-825, rows 1-1137, zero-based).
- §8.2 defer trigger: excluded / 938,025 > 0.05 (>= 46,902) in VV or VH; VV/VH excluded-set difference > 1 % -> HOLD.
- §8.3 seam: header check; median |dB(S34 last row) - dB(S35 first row)| over crop columns valid in both; control =
  100 evenly spaced adjacent row pairs inside each tile's window; HOLD if the seam median > p99 of the 200 controls.
- §8.4 registration: C7 science r2 run_windows/summarise unchanged (256-cell windows, >= 70 % usable, max lag 3, peak ratio
  >= 2), cross-modal tolerance 0.5 cell; features = Sobel magnitude of a 3 x 3 mean of Landsat SR_B5 reflectance and of
  radar VV dB on the Landsat 30 m crop grid (radar by the §5.3 rules, diagnostic only); usable = Landsat QA clear land AND
  VV valid, eroded 120 m. Defer trigger: measured length > 60 m. Inconclusive -> HOLD.
- §8.5 display ranges: p0.5 / p99.5 of valid dB over the population, per polarisation; land and water by Landsat QA.
- §8.6 ANGLE: local incidence over source cells in the crop valid in VV; information only.
- §8.7 sizes: RGBA WebP (grey; excluded alpha 0 and RGB 0; alpha_quality 100, method 6, as Sentinel-2C) at q89, q85, q80;
  cap 240,000 B per view; reasons underlay 4-bit PNG, cap 8,000 B. Measurement only: nothing is served.
"""
import ctypes, json, os, subprocess, sys, tempfile, hashlib
import numpy as np, rasterio
from rasterio.windows import Window
from pyproj import Transformer
from scipy import ndimage
from skimage.registration import phase_cross_correlation
from PIL import Image
import PIL

ME = sys.argv[1] if len(sys.argv) > 1 else "/mnt/user-data/folders/Mother Earth"
OUT = sys.argv[2] if len(sys.argv) > 2 else "c7r-science-a1"
FIXTURES_ONLY = "--fixtures-only" in sys.argv[3:]
os.makedirs(OUT, exist_ok=True)
S1 = os.path.join(ME, "_source-data/signals-sentinel1-c7r"); LB = os.path.join(ME, "_source-data/signals-landsat")
TILES = {"S34E018": -33.0, "S35E018": -34.0}            # tile -> top latitude (from headers, checked below)
POLS = ("VV", "VH")
REASONS_R1 = ["not covered", "no data", "radar shadow", "not a number", "non-positive"]      # r1 (frozen rev 2.2), for comparison
REASONS = ["not covered", "no data", "radar shadow", "not a number", "noise-corrected mean <= 0"]   # A1
SRC_CLASSES = ["positive", "no data", "radar shadow", "not a number", "zero (noise-corrected)"]       # A1 source codes 0-4
CAP_VIEW_B, CAP_REASONS_B = 240000, 8000
R = {"holds": [], "defer_triggers": [], "info": []}
hold = lambda m: R["holds"].append(m)
fn = lambda t, k: os.path.join(S1, f"s1_rtc_07C36A_{t}_2025_11_26_{k}.tif")

# ---------- exact-area kernel (C) ----------
C_SRC = r"""
#include <math.h>
static int clip(const double *px, const double *py, int n, double *qx, double *qy, int axis, double v, int keep_ge) {
    int m = 0;
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        double ai = axis ? py[i] : px[i], aj = axis ? py[j] : px[j];
        int ini = keep_ge ? (ai >= v) : (ai <= v), inj = keep_ge ? (aj >= v) : (aj <= v);
        if (ini) { qx[m] = px[i]; qy[m] = py[i]; m++; }
        if (ini != inj) {
            double t = (v - ai) / (aj - ai);
            qx[m] = px[i] + t * (px[j] - px[i]); qy[m] = py[i] + t * (py[j] - py[i]);
            if (axis) qy[m] = v; else qx[m] = v;
            m++;
        }
    }
    return m;
}
static double quad_rect_area(const double *x, const double *y, double xa, double xb, double ya, double yb) {
    /* r1: work relative to the target cell's lower-left corner, so the shoelace sum doesn't lose precision on
       coordinates of ~6e6 m (run 0 showed ~1e-3 m2 accumulation error) */
    double ax[12], ay[12], bx[12], by[12];
    int n = 4;
    for (int i = 0; i < 4; i++) { ax[i] = x[i] - xa; ay[i] = y[i] - ya; }
    xb -= xa; yb -= ya; xa = 0; ya = 0;
    n = clip(ax, ay, n, bx, by, 0, xa, 1); if (!n) return 0;
    n = clip(bx, by, n, ax, ay, 0, xb, 0); if (!n) return 0;
    n = clip(ax, ay, n, bx, by, 1, ya, 1); if (!n) return 0;
    n = clip(bx, by, n, ax, ay, 1, yb, 0); if (n < 3) return 0;
    double s = 0;
    for (int i = 0; i < n; i++) { int j = (i + 1) % n; s += ax[i] * ay[j] - ax[j] * ay[i]; }
    return fabs(s) * 0.5;
}
/* X, Y: (nr+1) x (nc+1) corner lattice in metres. codes: nr x nc per polarisation (0 valid, 1-4 invalid reasons).
   P: linear values (used only where code == 0). Outputs: A[pol][code][NY][NX] areas, WP[pol][NY][NX] sum of area*P. */
void accumulate(int nr, int nc, const double *X, const double *Y, int npol, const unsigned char *codes, const double *P,
                double x0, double ytop, double d, int NX, int NY, double *A, double *WP, double *qarea) {
    long cells = (long)nr * nc, grid = (long)NX * NY;
    for (int i = 0; i < nr; i++) for (int j = 0; j < nc; j++) {
        long k00 = (long)i * (nc + 1) + j, k01 = k00 + 1, k11 = k00 + nc + 2, k10 = k00 + nc + 1;
        double x[4] = {X[k00], X[k01], X[k11], X[k10]}, y[4] = {Y[k00], Y[k01], Y[k11], Y[k10]};
        double xmin = x[0], xmax = x[0], ymin = y[0], ymax = y[0], s = 0;
        for (int q = 1; q < 4; q++) { if (x[q] < xmin) xmin = x[q]; if (x[q] > xmax) xmax = x[q]; if (y[q] < ymin) ymin = y[q]; if (y[q] > ymax) ymax = y[q]; }
        for (int q = 0; q < 4; q++) { int r = (q + 1) % 4; s += (x[q] - x[0]) * (y[r] - y[0]) - (x[r] - x[0]) * (y[q] - y[0]); }
        qarea[(long)i * nc + j] = fabs(s) * 0.5;
        int ix0 = (int)floor((xmin - x0) / d), ix1 = (int)floor((xmax - x0) / d);
        int iy0 = (int)floor((ytop - ymax) / d), iy1 = (int)floor((ytop - ymin) / d);
        if (ix1 < 0 || iy1 < 0 || ix0 >= NX || iy0 >= NY) continue;
        if (ix0 < 0) ix0 = 0; if (iy0 < 0) iy0 = 0; if (ix1 >= NX) ix1 = NX - 1; if (iy1 >= NY) iy1 = NY - 1;
        long c = (long)i * nc + j;
        for (int iy = iy0; iy <= iy1; iy++) for (int ix = ix0; ix <= ix1; ix++) {
            double a = quad_rect_area(x, y, x0 + ix * d, x0 + (ix + 1) * d, ytop - (iy + 1) * d, ytop - iy * d);
            if (a <= 0) continue;
            long g = (long)iy * NX + ix;
            for (int p = 0; p < npol; p++) {
                unsigned char code = codes[p * cells + c];
                A[((long)p * 5 + code) * grid + g] += a;
                if (code == 0) WP[(long)p * grid + g] += a * P[p * cells + c];
            }
        }
    }
}
"""
tmp = tempfile.mkdtemp()
open(os.path.join(tmp, "area.c"), "w").write(C_SRC)
subprocess.run(["gcc", "-O2", "-fPIC", "-shared", "-o", os.path.join(tmp, "area.so"), os.path.join(tmp, "area.c"), "-lm"], check=True)
LIB = ctypes.CDLL(os.path.join(tmp, "area.so"))
dp = ctypes.POINTER(ctypes.c_double); up = ctypes.POINTER(ctypes.c_ubyte)
LIB.accumulate.argtypes = [ctypes.c_int, ctypes.c_int, dp, dp, ctypes.c_int, up, dp, ctypes.c_double, ctypes.c_double,
                           ctypes.c_double, ctypes.c_int, ctypes.c_int, dp, dp, dp]
ptr = lambda a, t: a.ctypes.data_as(t)

def accumulate(X, Y, codes, P, x0, ytop, d, NX, NY, A=None, WP=None):
    """codes, P: (npol, nr, nc). Adds into A (npol, 5, NY, NX) and WP (npol, NY, NX). Returns A, WP, quad areas."""
    npol, nr, nc = codes.shape
    X = np.ascontiguousarray(X, np.float64); Y = np.ascontiguousarray(Y, np.float64)
    codes = np.ascontiguousarray(codes, np.uint8); P = np.ascontiguousarray(np.where(codes == 0, P, 0.0), np.float64)
    if A is None: A = np.zeros((npol, 5, NY, NX)); WP = np.zeros((npol, NY, NX))
    qa = np.zeros((nr, nc))
    LIB.accumulate(nr, nc, ptr(X, dp), ptr(Y, dp), npol, ptr(codes, up), ptr(P, dp), x0, ytop, d, NX, NY, ptr(A, dp), ptr(WP, dp), ptr(qa, dp))
    return A, WP, qa

def decide_r1(A, WP, cell_area):
    """r1 (frozen rev 2.2), unchanged: positive-only. Reasons index REASONS_R1. With no negative values in the inputs,
    source code 4 means exactly zero in both r1 and A1, so this reproduces r1's decisions from A1's areas."""
    covered = A.sum(axis=0); unc = cell_area - covered
    f = A[0] / cell_area
    cand = np.round(np.stack([np.maximum(unc, 0), A[1], A[2], A[3], A[4]]), 6)   # r1: compare at 1e-6 m2, so float noise can't break a tie
    reason = np.argmax(cand, axis=0)                      # first maximum: ties go to the listed order
    excl = f < 0.5
    with np.errstate(invalid="ignore", divide="ignore"):
        val = np.where(excl, np.nan, 10 * np.log10(WP / A[0]))
    return val, excl, np.where(excl, reason, -1), f, unc

def decide(A, WP, cell_area):
    """A1: valid area = positive + zero (MASK 1, finite, P >= 0); mean in linear power over that area, then dB.
    Returns (dB or nan, excluded, reason index into REASONS or -1, f, uncovered, zero share of valid area, linear mean)."""
    covered = A.sum(axis=0); unc = cell_area - covered
    va = A[0] + A[4]; f = va / cell_area
    cand = np.round(np.stack([np.maximum(unc, 0), A[1], A[2], A[3]]), 6)            # zero area is valid: never a reason
    geo = np.argmax(cand, axis=0)                          # first maximum: ties go to the listed order
    excl_geo = f < 0.5
    with np.errstate(invalid="ignore", divide="ignore"):
        mean = np.where(va > 0, WP / np.where(va > 0, va, 1), np.nan)
        zshare = np.where(va > 0, A[4] / np.where(va > 0, va, 1), np.nan)
    excl_zero = ~excl_geo & ~(mean > 0)                    # f >= 0.5 but the noise-corrected mean is not positive
    excl = excl_geo | excl_zero
    reason = np.where(excl_geo, geo, np.where(excl_zero, 4, -1))
    with np.errstate(invalid="ignore", divide="ignore"):
        val = np.where(excl, np.nan, 10 * np.log10(np.where(excl, 1.0, mean)))
    return val, excl, reason, f, unc, zshare, mean

def classify(v, mask):
    """A1 source classes per polarisation: first that applies, in this order: MASK 0 no data; MASK 2 radar shadow;
    not finite; P < 0 (code 5: undefined, the run stops); P == 0 zero; else positive."""
    c = np.zeros(v.shape, np.uint8)
    with np.errstate(invalid="ignore"):
        c[v == 0] = 4; c[v < 0] = 5
    c[~np.isfinite(v)] = 3; c[mask == 2] = 2; c[mask == 0] = 1
    return c, int((c == 5).sum())

def cap_holds(pol, webp_bytes, reasons_bytes):
    """§8.7 holds: the view over its cap at every allowed quality, and (A1) the reasons PNG over its own cap, separately."""
    out = []
    if not any(webp_bytes[q] <= CAP_VIEW_B for q in ("q89", "q85", "q80")): out.append(f"§8.7 {pol} view over the {CAP_VIEW_B:,} B cap at q80 (Chad decides)")
    if reasons_bytes > CAP_REASONS_B: out.append(f"§8.7 {pol} reasons PNG {reasons_bytes:,} B over the {CAP_REASONS_B:,} B cap (Chad decides)")
    return out

# ---------- fixtures (§5.3), before any real data ----------
def sq(x0, y0, w, h):                                     # one source cell as a 1x1 lattice
    return np.array([[x0, x0 + w], [x0, x0 + w]], float), np.array([[y0 + h, y0 + h], [y0, y0]], float)
fx = {}
X, Y = sq(15, -80, 60, 60)                                # target grid origin (0, 0), d = 60, 2 x 2 cells; cell spans x 15..75, y -80..-20
A, WP, qa = accumulate(X, Y, np.zeros((1, 1, 1), np.uint8), np.ones((1, 1, 1)), 0.0, 0.0, 60.0, 2, 2)
got = A[0, 0]; want = np.array([[45 * 40, 15 * 40], [45 * 20, 15 * 20]], float)
fx["axis_aligned_known_overlaps"] = {"got_m2": got.tolist(), "want_m2": want.tolist(), "pass": bool(np.allclose(got, want, atol=1e-9))}
c = 60.0; h = 30.0                                        # diamond centred on the shared corner (60, -60): area 1,800, 450 per cell
Xd = np.array([[c, c + h], [c - h, c]]); Yd = np.array([[-c + h, -c], [-c, -c - h]])
A, WP, qa = accumulate(Xd, Yd, np.zeros((1, 1, 1), np.uint8), np.ones((1, 1, 1)), 0.0, 0.0, 60.0, 2, 2)
fx["rotated_diamond_quarters"] = {"got_m2": A[0, 0].tolist(), "want_each_m2": 450.0, "quad_area": float(qa[0, 0]),
                                  "pass": bool(np.allclose(A[0, 0], 450.0, atol=1e-9) and abs(qa[0, 0] - 1800) < 1e-9)}
# reason fixture 1: valid is the largest single part (1,500 m2) but f < 0.5; must take an invalid reason (no data 1,200)
def strips(parts):                                        # horizontal strips of one 60 m target cell, each a source cell
    xs, ys, codes, P = [], [], [], []; y = 0.0
    for part in parts:
        code, area = part[0], part[1]; val = part[2] if len(part) > 2 else 1.0
        hgt = area / 60.0; X, Y = sq(0, -y - hgt, 60, hgt); xs.append(X); ys.append(Y); codes.append(code); P.append(val); y += hgt
    return xs, ys, codes, P
def accum_strips(parts):
    A = np.zeros((1, 5, 1, 1)); WP = np.zeros((1, 1, 1))
    for X, Y, code, p in zip(*strips(parts)):
        accumulate(X, Y, np.full((1, 1, 1), code, np.uint8), np.full((1, 1, 1), p), 0.0, 0.0, 60.0, 1, 1, A, WP)
    return A, WP
def run_strips(parts):                                    # r1 rule (history fixtures)
    A, WP = accum_strips(parts); v, e, r, f, u = decide_r1(A[0], WP[0], 3600.0)
    return {"f": float(f[0, 0]), "excluded": bool(e[0, 0]), "reason": REASONS_R1[r[0, 0]] if r[0, 0] >= 0 else None, "uncovered_m2": float(u[0, 0]),
            "dB": None if e[0, 0] else float(v[0, 0])}
def run_a1(parts):                                        # A1 rule
    A, WP = accum_strips(parts); v, e, r, f, u, z, m = decide(A[0], WP[0], 3600.0)
    return {"f": float(f[0, 0]), "excluded": bool(e[0, 0]), "reason": REASONS[r[0, 0]] if r[0, 0] >= 0 else None, "uncovered_m2": float(u[0, 0]),
            "dB": None if e[0, 0] else float(v[0, 0]), "zero_share": float(z[0, 0]), "linear_mean": float(m[0, 0])}
r1 = run_strips([(0, 1500), (1, 1200), (2, 900)])
fx["valid_largest_but_below_half"] = {**r1, "want": "excluded, no data", "pass": r1["excluded"] and r1["reason"] == "no data"}
r2 = run_strips([(0, 1700), (2, 100)])                    # 1,800 m2 of the cell has no source at all
fx["partly_uncovered"] = {**r2, "want": "excluded, not covered (1,800 m2)", "pass": r2["excluded"] and r2["reason"] == "not covered" and abs(r2["uncovered_m2"] - 1800) < 1e-9}
r3 = run_strips([(0, 1800), (4, 1800)])
fx["exactly_half_valid_is_kept"] = {**r3, "want": "kept (f = 0.5)", "pass": not r3["excluded"]}
r4 = run_strips([(0, 1000), (2, 1300), (3, 1300)])
fx["tie_goes_to_order"] = {**r4, "want": "radar shadow (tie with not a number)", "pass": r4["reason"] == "radar shadow"}
r5 = run_strips([(0, 1200), (3, 1200), (2, 1200)])
fx["tie_goes_to_order_exact_binary"] = {**r5, "want": "radar shadow (exact tie with not a number, listed after it)", "pass": r5["reason"] == "radar shadow"}
R["fixtures_r1_rule"] = fx
fa = {}
db_ = lambda x: 10 * np.log10(x)
a = run_a1([(0, 1800, 0.0002), (4, 1800, 0.0)]); b = run_strips([(0, 1800, 0.0002), (4, 1800, 0.0)])
fa["equal_positive_and_zero"] = {"a1": a, "r1": b, "want_a1_dB": db_(0.0001), "want_r1_dB": db_(0.0002), "a1_minus_r1_dB": a["dB"] - b["dB"],
    "pass": bool((not a["excluded"]) and abs(a["dB"] - db_(0.0001)) < 1e-9 and abs(b["dB"] - db_(0.0002)) < 1e-9 and abs(a["zero_share"] - 0.5) < 1e-12)}
a = run_a1([(0, 2400, 0.0004), (4, 1200, 0.0)])
fa["unequal_positive_and_zero"] = {**a, "want_dB": db_(0.0004 * 2400 / 3600), "pass": bool(abs(a["dB"] - db_(0.0004 * 2400 / 3600)) < 1e-9)}
a = run_a1([(0, 900, 0.0004), (0, 600, 0.0001), (4, 400, 0.0), (2, 1700, 0.5)])
want = (0.0004 * 900 + 0.0001 * 600) / 1900
fa["two_positives_zero_and_shadow_kept"] = {**a, "want_dB": db_(want), "want_f": 1900 / 3600,
    "pass": bool((not a["excluded"]) and abs(a["dB"] - db_(want)) < 1e-9 and abs(a["f"] - 1900 / 3600) < 1e-12)}
a = run_a1([(4, 1000, 0.0), (2, 2600, 0.5)])
fa["zero_is_not_an_exclusion_reason"] = {**a, "want": "excluded (f = 0.278), radar shadow", "pass": a["excluded"] and a["reason"] == "radar shadow"}
a = run_a1([(4, 2400, 0.0), (2, 1200, 0.5)])
fa["all_valid_zero_mean"] = {**a, "want": "excluded, noise-corrected mean <= 0 (f = 0.667)", "pass": a["excluded"] and a["reason"] == "noise-corrected mean <= 0"}
a = run_a1([(4, 1700, 0.0), (0, 100, 0.001), (1, 1800, 0.0)])
fa["half_valid_small_positive_kept"] = {**a, "want_dB": db_(0.001 * 100 / 1800), "pass": bool((not a["excluded"]) and abs(a["dB"] - db_(0.001 * 100 / 1800)) < 1e-9)}
a = run_a1([(0, 1000, 0.01), (4, 300, 0.0), (1, 1300, 0.0), (2, 1000, 0.5)])
fa["zero_area_does_not_win_a_reason_tie"] = {**a, "want": "excluded (f = 0.361), no data", "pass": a["excluded"] and a["reason"] == "no data"}
cv, nneg = classify(np.array([0.1, 0.0, -0.01, np.nan, 0.2, 0.0, -0.0], np.float32), np.array([1, 1, 1, 1, 2, 0, 1], np.uint8))
fa["classify"] = {"codes": cv.tolist(), "want": [0, 4, 5, 3, 2, 1, 4], "negatives": nneg, "pass": cv.tolist() == [0, 4, 5, 3, 2, 1, 4] and nneg == 1}
ch = {"view_fits_reasons_over": cap_holds("T", {"q89": 300000, "q85": 250000, "q80": 200000}, 9000),
      "view_over_reasons_fit": cap_holds("T", {"q89": 300000, "q85": 280000, "q80": 250000}, 2000),
      "both_over": cap_holds("T", {"q89": 300000, "q85": 280000, "q80": 250000}, 9000),
      "both_fit": cap_holds("T", {"q89": 230000, "q85": 220000, "q80": 200000}, 8000)}
fa["cap_guard_controls"] = {**{k: v for k, v in ch.items()}, "pass": len(ch["view_fits_reasons_over"]) == 1 and "reasons PNG" in ch["view_fits_reasons_over"][0]
    and len(ch["view_over_reasons_fit"]) == 1 and "view over" in ch["view_over_reasons_fit"][0] and len(ch["both_over"]) == 2 and ch["both_fit"] == []}
R["fixtures_a1"] = fa
R["fixtures"] = {"r1_rule": all(v["pass"] for v in fx.values()), "a1": all(v["pass"] for v in fa.values())}
if not (R["fixtures"]["r1_rule"] and R["fixtures"]["a1"]): hold("area/reason/classification/cap fixtures failed")
if FIXTURES_ONLY:
    R["result"] = "fixtures only (no data read): " + ("PASS" if not R["holds"] else "HOLD")
    os.makedirs(OUT, exist_ok=True)
    json.dump(R, open(os.path.join(OUT, "c7r-a1-fixtures.json"), "w"), indent=1, sort_keys=True, default=float)
    print(json.dumps({"result": R["result"], "holds": R["holds"]})); sys.exit(0)

# ---------- §8.1 headers and files ----------
hdr = {}
for t, top in TILES.items():
    for k in ("VV", "VH", "MASK", "ANGLE"):
        with rasterio.open(fn(t, k)) as ds:
            tr = tuple(ds.transform)[:6]
            ok = (ds.crs.to_epsg() == 4326 and ds.width == 5000 and ds.height == 5000 and tr == (0.0002, 0.0, 18.0, 0.0, -0.0002, top)
                  and ds.dtypes[0] == ("float32" if k in POLS else "uint8") and ds.count == 1 and ds.tags().get("AREA_OR_POINT") == "Area")
            hdr[f"{t}_{k}"] = {"epsg": ds.crs.to_epsg(), "size": [ds.width, ds.height], "dtype": ds.dtypes[0], "transform": list(tr),
                               "nodata": None if ds.nodata is None or np.isnan(ds.nodata) else ds.nodata, "area_or_point": ds.tags().get("AREA_OR_POINT"), "ok": ok}
            if not ok: hold(f"§8.1 header mismatch {t} {k}")
R["s8_1_headers"] = hdr
fstate = [json.loads(l) for l in open(os.path.join(S1, "fetch-state.jsonl"))]
R["s8_1_files"] = {"journal_verified": sum(1 for r in fstate if r.get("event") == "outcome" and r.get("result") == "verified"),
                   "note": "sizes, ETag/MD5 and metadata byte identity verified at acquisition (receipt 2026-12-15) and by --verify"}

# ---------- transforms, windows ----------
T = Transformer.from_crs(4326, 32734, always_xy=True)
TI = Transformer.from_crs(32734, 4326, always_xy=True)
GX0, GYT, GD, NX, NY = 250020.0, 6260740.0, 60.0, 827, 1139
CX0, CX1, CY0, CY1 = 250035.0, 299595.0, 6192415.0, 6260695.0
inside = np.zeros((NY, NX), bool); inside[1:1138, 1:826] = True
xc = GX0 + GD * (np.arange(NX)); yc = GYT - GD * (np.arange(NY))
assert inside.sum() == 938025 and (xc[1] >= CX0) and (xc[825] + GD <= CX1) and (yc[1] <= CY1) and (yc[1137] - GD >= CY0)
assert not (xc[0] >= CX0) and not (yc[0] <= CY1) and not (xc[826] + GD <= CX1) and not (yc[1138] - GD >= CY0)
edge = np.concatenate([np.c_[np.linspace(GX0, GX0 + NX * GD, 400), np.full(400, GYT)], np.c_[np.linspace(GX0, GX0 + NX * GD, 400), np.full(400, GYT - NY * GD)],
                       np.c_[np.full(400, GX0), np.linspace(GYT - NY * GD, GYT, 400)], np.c_[np.full(400, GX0 + NX * GD), np.linspace(GYT - NY * GD, GYT, 400)]])
lo, la = TI.transform(edge[:, 0], edge[:, 1])
lomin, lomax, lamin, lamax = lo.min(), lo.max(), la.min(), la.max()
C0 = int(np.floor((lomin - 18.0) / 0.0002)) - 2; C1 = int(np.ceil((lomax - 18.0) / 0.0002)) + 2
WIN = {}
for t, top in TILES.items():
    r0 = max(0, int(np.floor((top - lamax) / 0.0002)) - 2); r1 = min(5000, int(np.ceil((top - lamin) / 0.0002)) + 2)
    WIN[t] = (r0, r1, C0, C1)
R["windows"] = {"target_grid_lonlat_bounds": [lomin, lamin, lomax, lamax],
                "source_windows_half_open": {t: {"rows": [w[0], w[1]], "cols": [w[2], w[3]]} for t, w in WIN.items()},
                "assessment_5_1_crop_windows": {"S34E018": {"rows": [3821, 5000], "cols": [1407, 4179]}, "S35E018": {"rows": [0, 1952], "cols": [1407, 4179]}},
                "note": "windows here cover the whole 827 x 1139 target grid plus two source cells, so they contain the §5.1 crop windows"}

# ---------- read, classify ----------
SRC = {}
mask_values = {}
for t, (r0, r1, c0, c1) in WIN.items():
    win = Window(c0, r0, c1 - c0, r1 - r0); d = {}
    for k in ("VV", "VH", "MASK", "ANGLE"):
        with rasterio.open(fn(t, k)) as ds: d[k] = ds.read(1, window=win)
    u = np.unique(d["MASK"]); mask_values[t] = u.tolist()
    if not set(u.tolist()) <= {0, 1, 2}: hold(f"MASK values outside 0/1/2 in {t}: {u.tolist()}")
    codes = np.zeros((2,) + d["MASK"].shape, np.uint8)
    for i, p in enumerate(POLS):
        codes[i], nneg = classify(d[p], d["MASK"])
        R.setdefault("negative_values_mask1", {})[f"{t}_{p}"] = nneg
        if nneg: hold(f"A1: {nneg} negative noise-corrected values in {t} {p}; their handling is not defined, the run stops")
    lon = 18.0 + 0.0002 * np.arange(c0, c1 + 1); lat = TILES[t] - 0.0002 * np.arange(r0, r1 + 1)
    LON, LAT = np.meshgrid(lon, lat); X, Y = T.transform(LON, LAT)
    d.update(codes=codes, X=X, Y=Y, win=(r0, r1, c0, c1)); SRC[t] = d
R["mask_values"] = mask_values
if any(R["negative_values_mask1"].values()):
    R["result"] = "HOLD"; json.dump(R, open(os.path.join(OUT, "c7r-science-checks-a1.json"), "w"), indent=1, sort_keys=True, default=float)
    print(json.dumps({"result": "HOLD", "holds": R["holds"]})); sys.exit(2)
R["source_cell_codes_in_windows"] = {t: {p: {name: int((SRC[t]["codes"][i] == k).sum()) for k, name in enumerate(SRC_CLASSES)}
                                         for i, p in enumerate(POLS)} for t in SRC}

# curvature check: straight-edge midpoints vs transformed midpoints, on a sample of cells in each window
dev = []
for t, d in SRC.items():
    r0, r1, c0, c1 = d["win"]
    rs = np.linspace(0, r1 - r0 - 1, 20).astype(int); cs = np.linspace(0, c1 - c0 - 1, 20).astype(int)
    RR, CC = np.meshgrid(rs, cs)
    lo_a = 18.0 + 0.0002 * (c0 + CC); la_a = TILES[t] - 0.0002 * (r0 + RR)
    for dl, dt in ((0.0002, 0.0), (0.0, -0.0002), (0.0002, -0.0002)):
        xa, ya = T.transform(lo_a, la_a); xb, yb = T.transform(lo_a + dl, la_a + dt); xm, ym = T.transform(lo_a + dl / 2, la_a + dt / 2)
        dev.append(float(np.max(np.hypot(xm - (xa + xb) / 2, ym - (ya + yb) / 2))))
R["corner_transform_straight_edge_max_deviation_m"] = max(dev)

# ---------- §5.3 aggregation onto the 60 m grid ----------
A = np.zeros((2, 5, NY, NX)); WP = np.zeros((2, NY, NX)); qtot = {}
for t, d in SRC.items():
    vals = np.stack([d["VV"], d["VH"]]).astype(np.float64)
    _, _, qa = accumulate(d["X"], d["Y"], d["codes"], vals, GX0, GYT, GD, NX, NY, A, WP); qtot[t] = float(qa.sum())
over = A.sum(axis=1)[0] - 3600.0
R["area_conservation"] = {"max_covered_minus_cell_area_m2": float(over.max()), "vv_vh_covered_area_identical": bool(np.allclose(A.sum(axis=1)[0], A.sum(axis=1)[1]))}
if over.max() > 1e-6: hold("summed intersection area exceeds a target cell's area")
RES, RES1 = {}, {}
for i, p in enumerate(POLS):
    val, excl, reason, f, unc, zs, mean = decide(A[i], WP[i], 3600.0)
    RES[p] = {"val": val, "excl": excl, "reason": reason, "f": f, "unc": unc, "zshare": zs}
    v1, e1, r1_, f1, u1 = decide_r1(A[i], WP[i], 3600.0)
    RES1[p] = {"val": v1, "excl": e1, "reason": r1_, "f": f1}

# ---------- §8.2 valid share ----------
pop = int(inside.sum()); s82 = {"population": pop, "threshold_rule": "excluded / 938,025 > 0.05 (>= 46,902 cells)"}
for p in POLS:
    e = RES[p]["excl"] & inside
    s82[p] = {"excluded": int(e.sum()), "excluded_pct": round(100 * e.sum() / pop, 4),
              "by_reason": {REASONS[k]: int((RES[p]["reason"][inside] == k).sum()) for k in range(5)},
              "shown": int(pop - e.sum()), "uncovered_area_in_population_m2": float(np.maximum(RES[p]["unc"], 0)[inside].sum()),
              "trigger": bool(e.sum() / pop > 0.05)}
    if s82[p]["trigger"]: R["defer_triggers"].append(f"§8.2 {p} excluded share > 5 %")
eu = (RES["VV"]["excl"] | RES["VH"]["excl"]) & inside; ex = (RES["VV"]["excl"] ^ RES["VH"]["excl"]) & inside
s82["union_excluded"] = int(eu.sum()); s82["vv_vh_difference_cells"] = int(ex.sum()); s82["vv_vh_difference_pct"] = round(100 * ex.sum() / pop, 4)
s82["vv_only"] = int((RES["VV"]["excl"] & ~RES["VH"]["excl"] & inside).sum()); s82["vh_only"] = int((RES["VH"]["excl"] & ~RES["VV"]["excl"] & inside).sum())
if ex.sum() / pop > 0.01: hold("§8.2 VV/VH excluded-set difference > 1 %")
s82["vh_only_by_surface"] = "filled in after §8.5's land/water classes"
fall = {p: RES[p]["f"][inside] for p in POLS}
s82["valid_fraction_distribution"] = {p: {"f_eq_1": int((fall[p] >= 1 - 1e-9).sum()), "0.5_le_f_lt_1": int(((fall[p] >= 0.5) & (fall[p] < 1 - 1e-9)).sum()),
                                          "f_lt_0.5": int((fall[p] < 0.5).sum())} for p in POLS}
s82["r1_frozen_rule_reference"] = {p: {"excluded": int((RES1[p]["excl"] & inside).sum()),
    "by_reason": {REASONS_R1[k]: int((RES1[p]["reason"][inside] == k).sum()) for k in range(5)}} for p in POLS}
s82["r1_frozen_rule_reference"]["vv_vh_difference_cells"] = int(((RES1["VV"]["excl"] ^ RES1["VH"]["excl"]) & inside).sum())
cmpd = {}
for p in POLS:
    both = inside & ~RES[p]["excl"] & ~RES1[p]["excl"]
    d_ = (RES[p]["val"] - RES1[p]["val"])[both]; z = RES[p]["zshare"][inside & ~RES[p]["excl"]]
    cmpd[p] = {"cells_shown_in_both": int(both.sum()), "a1_minus_r1_dB": {"min": float(d_.min()), "p1": float(np.percentile(d_, 1)), "median": float(np.median(d_)),
               "max": float(d_.max()), "cells_changed_by_more_than_0_01_dB": int((d_ < -0.01).sum()), "cells_changed_by_more_than_1_dB": int((d_ < -1).sum()),
               "cells_changed_by_more_than_3_dB": int((d_ < -3).sum())},
               "shown_cells_with_zero_area": int((z > 0).sum()), "shown_cells_zero_share_ge_0_5": int((z >= 0.5).sum()),
               "newly_shown_vs_r1": int((inside & ~RES[p]["excl"] & RES1[p]["excl"]).sum()), "newly_excluded_vs_r1": int((inside & RES[p]["excl"] & ~RES1[p]["excl"]).sum())}
s82["a1_vs_r1"] = cmpd
R["s8_2_valid_share"] = s82

# MASK = 1 cells more than one source cell outside their tile's valid-data polygon (information only, §5.2 rev 2.2)
try:
    import shapely
    from shapely.geometry import shape
    pol_out = {}
    for t, d in SRC.items():
        g = shape(json.load(open(os.path.join(S1, f"s1_rtc_07C36A_{t}_2025_11_26_metadata.json")))["geometry"]).buffer(0.0002)
        r0, r1, c0, c1 = d["win"]
        lon = 18.0 + 0.0002 * (np.arange(c0, c1) + 0.5); lat = TILES[t] - 0.0002 * (np.arange(r0, r1) + 0.5)
        LON, LAT = np.meshgrid(lon, lat); m1 = d["MASK"] == 1
        pol_out[t] = int((m1 & ~shapely.contains_xy(g, LON, LAT)).sum())
    R["info_mask1_beyond_polygon_plus_one_cell"] = pol_out
except Exception as e:
    R["info_mask1_beyond_polygon_plus_one_cell"] = f"not computed: {e}"

# ---------- §8.3 seam ----------
s83 = {"edge_check": {"S34E018_bottom_lat": TILES["S34E018"] - 0.0002 * 5000, "S35E018_top_lat": TILES["S35E018"],
                      "pass": abs((TILES["S34E018"] - 0.0002 * 5000) - TILES["S35E018"]) < 1e-12}}
if not s83["edge_check"]["pass"]: hold("§8.3 tile grids do not share the -34.0 edge")
xs34, _ = T.transform(np.array([lomin, lomax]), np.array([-34.0, -34.0]))
c0 = SRC["S34E018"]["win"][2]
lon_cent = 18.0 + 0.0002 * (np.arange(c0, SRC["S34E018"]["win"][3]) + 0.5)
xcent, _ = T.transform(lon_cent, np.full(lon_cent.shape, -34.0))
cropcols = (xcent >= CX0) & (xcent <= CX1)
def db(v):
    with np.errstate(divide="ignore", invalid="ignore"): return 10 * np.log10(v)
SEAM_ZERO = {}
def pair_median(ta, ra, tb, rb, i, p):
    """A1: unchanged domain. Individual POSITIVE source samples only (dB of a zero is undefined); zeros are counted."""
    va, vb = SRC[ta][p][ra], SRC[tb][p][rb]; ok = (SRC[ta]["codes"][i][ra] == 0) & (SRC[tb]["codes"][i][rb] == 0) & cropcols
    z = (((SRC[ta]["codes"][i][ra] == 4) | (SRC[tb]["codes"][i][rb] == 4)) & cropcols).sum()
    SEAM_ZERO[p] = SEAM_ZERO.get(p, 0) + int(z)
    return float(np.median(np.abs(db(va[ok]) - db(vb[ok])))), int(ok.sum())
r34 = SRC["S34E018"]["win"]; r35 = SRC["S35E018"]["win"]
assert r34[1] == 5000 and r35[0] == 0
for i, p in enumerate(POLS):
    seam, n = pair_median("S34E018", -1, "S35E018", 0, i, p)
    ctrl = []
    # rows of each tile's crop window (§5.1: S34 3821-5000, S35 0-1952), never using the seam rows (S34 4999, S35 0)
    for t, (a, b) in (("S34E018", (3821, 4999)), ("S35E018", (1, 1952))):
        w0 = SRC[t]["win"][0]
        for r in np.linspace(a, b - 2, 100).round().astype(int):
            m, _ = pair_median(t, r - w0, t, r - w0 + 1, i, p); ctrl.append(m)
    p99 = float(np.percentile(ctrl, 99))
    s83[p] = {"seam_median_abs_ddB": seam, "seam_columns_both_valid": n, "control_medians_n": len(ctrl), "control_p99": p99,
              "control_median_of_medians": float(np.median(ctrl)), "control_range": [float(min(ctrl)), float(max(ctrl))], "pass_number": seam <= p99}
    if seam > p99: hold(f"§8.3 seam median above the control p99 ({p})")
s83["display_inspection"] = "r1 renders passed Claude's and GPT's looks; the A1 renders need the same look"
s83["a1_zero_samples_left_out_of_seam_and_control_pairs"] = SEAM_ZERO
s83["a1_domain"] = "individual positive source samples (log domain); zero samples are valid for linear averaging but have no dB"
R["s8_3_seam"] = s83

# ---------- §8.5 value ranges ----------
with rasterio.open(f"{LB}/LC09_L2SP_175084_20251125_20251126_02_T1_QA_PIXEL.TIF") as ds:
    ltr = ds.transform; lcrs = ds.crs.to_epsg()
LWIN = Window(3135, 724, 1652, 2276)
lx0 = ltr.c + ltr.a * 3135; ly0 = ltr.f + ltr.e * 724
R["landsat_grid"] = {"epsg": lcrs, "crop_x0": lx0, "crop_y0_epsg32634": ly0, "crop_y0_epsg32734": ly0 + 10_000_000, "cell": ltr.a}
if not (lcrs == 32634 and abs(lx0 - CX0) < 1e-6 and abs(ly0 + 10_000_000 - CY1) < 1e-6 and ltr.a == 30): hold("Landsat crop grid not as recorded")
def rdL(name):
    with rasterio.open(f"{LB}/LC09_L2SP_175084_20251125_20251126_02_T1_{name}.TIF") as ds: return ds.read(1, window=LWIN)
L5 = rdL("SR_B5").astype(np.float32); QA = rdL("QA_PIXEL"); RS = rdL("QA_RADSAT")
cloudbits = (QA & 0b111110) == 0                         # dilated cloud, cirrus, cloud, cloud shadow, snow all clear
land30 = (L5 > 0) & ((QA & 1) == 0) & (((QA >> 6) & 1) == 1) & (((QA >> 7) & 1) == 0) & cloudbits & (((RS >> 11) & 1) == 0) & (((RS >> 4) & 1) == 0)
water30 = ((QA & 1) == 0) & (((QA >> 7) & 1) == 1) & cloudbits
# 60 m cell (j, i) overlaps Landsat 30 m rows 2j-2..2j and cols 2i-1..2i+1 (the 60 m grid is offset 15 m from Landsat's)
def to60_all(m30):
    out = np.zeros((NY, NX), bool)
    acc = np.ones((1137, 825), bool)
    for dr in range(3):
        for dc in range(3):
            # j = 1..1137 -> rows 2j-2+dr ; i = 1..825 -> cols 2i-1+dc
            acc &= m30[dr:dr + 2 * 1137:2, 1 + dc:1 + dc + 2 * 825:2]
    out[1:1138, 1:826] = acc
    return out
land60, water60 = to60_all(land30), to60_all(water30)
s85 = {"land_60m_cells": int(land60.sum()), "water_60m_cells": int(water60.sum()),
       "land_water_rule": "a 60 m cell is land (water) when all 9 Landsat 30 m cells it overlaps are QA clear land (clear water); mixed or cloudy cells are in neither; styling only"}
RANGES = {}
for p in POLS:
    v = RES[p]["val"]; ok = inside & ~RES[p]["excl"]
    allv = v[ok]; lo5, hi5 = np.percentile(allv, [0.5, 99.5])
    RANGES[p] = (float(lo5), float(hi5))
    s85[p] = {"cells": int(ok.sum()), "p0_5_dB": float(lo5), "p99_5_dB": float(hi5), "median_dB": float(np.median(allv)),
              "land": {"cells": int((ok & land60).sum()), "p0_5_dB": float(np.percentile(v[ok & land60], 0.5)), "median_dB": float(np.median(v[ok & land60])), "p99_5_dB": float(np.percentile(v[ok & land60], 99.5))},
              "water": {"cells": int((ok & water60).sum()), "p0_5_dB": float(np.percentile(v[ok & water60], 0.5)), "median_dB": float(np.median(v[ok & water60])), "p99_5_dB": float(np.percentile(v[ok & water60], 99.5))},
              "proposed_display_range_dB": [round(float(lo5), 2), round(float(hi5), 2)],
              "clip_share_low": float((allv < round(float(lo5), 2)).mean()), "clip_share_high": float((allv > round(float(hi5), 2)).mean())}
s85["r1_ranges_history_dB"] = {"VV": [-23.72, 1.98], "VH": [-40.71, -7.01]}
R["s8_5_value_ranges"] = s85
vho = RES["VH"]["excl"] & ~RES["VV"]["excl"] & inside
R["s8_2_valid_share"]["vh_only_by_surface"] = {"water": int((vho & water60).sum()), "land": int((vho & land60).sum()), "neither (mixed or cloudy)": int((vho & ~water60 & ~land60).sum()),
    "vh_only_by_reason": {REASONS[k]: int((RES["VH"]["reason"][vho] == k).sum()) for k in range(5)}}

# ---------- §8.6 ANGLE (information) ----------
angs = []
for t, d in SRC.items():
    r0, r1, c0, c1 = d["win"]
    lon = 18.0 + 0.0002 * (np.arange(c0, c1) + 0.5); lat = TILES[t] - 0.0002 * (np.arange(r0, r1) + 0.5)
    LON, LAT = np.meshgrid(lon, lat); x, y = T.transform(LON, LAT)
    m = (x >= CX0) & (x <= CX1) & (y >= CY0) & (y <= CY1) & (d["codes"][0] == 0) & (d["ANGLE"] != 255)
    angs.append(d["ANGLE"][m].astype(float))
ang = np.concatenate(angs)
R["s8_6_local_incidence"] = {"source_cells": int(ang.size), "percentiles_deg": {str(q): float(np.percentile(ang, q)) for q in (1, 5, 25, 50, 75, 95, 99)},
                             "min_max_deg": [float(ang.min()), float(ang.max())], "share_below_15_deg": float((ang < 15).mean()),
                             "cells_below_15_deg": int((ang < 15).sum()), "histogram_5deg": {f"{a}-{a+5}": int(((ang >= a) & (ang < a + 5)).sum()) for a in range(0, 95, 5)},
                             "population": "source cells (0.0002 deg) with centre inside the crop, valid in VV, ANGLE != 255; information only, never a mask"}

# ---------- §8.4 registration (C7 science r2 method) ----------
def pc_window(a, b, maxlag):
    a = a - a.mean(); b = b - b.mean(); win = np.outer(np.hanning(a.shape[0]), np.hanning(a.shape[1]))
    Fa, Fb = np.fft.fft2(a * win), np.fft.fft2(b * win); cps = Fa * np.conj(Fb); cps /= np.abs(cps) + 1e-12
    r = np.fft.fftshift(np.real(np.fft.ifft2(cps))); cy, cx = np.array(r.shape) // 2
    i = np.unravel_index(np.argmax(r), r.shape); p1 = r[i]
    r2 = r.copy(); r2[max(0, i[0]-2):i[0]+3, max(0, i[1]-2):i[1]+3] = -np.inf; p2 = r2.max()
    sub, _, _ = phase_cross_correlation(a * win, b * win, upsample_factor=20, normalization="phase")
    return sub, p1 / p2 if p2 > 0 else np.inf, abs(i[0] - cy) <= maxlag and abs(i[1] - cx) <= maxlag
rng = np.random.default_rng(7); ref = ndimage.gaussian_filter(rng.standard_normal((256, 256)), 2.0)
sfx = {}
for name, (sy, sx) in {"moving_content_2px_east": (0, 2), "moving_content_2px_south": (2, 0)}.items():
    mov = np.roll(ref, (sy, sx), axis=(0, 1)); sub, ratio, _ = pc_window(ref, mov, 3)
    sfx[name] = {"dy": float(sub[0]), "dx": float(sub[1]), "correction_east_px": float(sub[1]), "correction_north_px": float(-sub[0])}
ok_fx = (abs(sfx["moving_content_2px_east"]["correction_east_px"] + 2) < 0.06 and abs(sfx["moving_content_2px_east"]["correction_north_px"]) < 0.06
         and abs(sfx["moving_content_2px_south"]["correction_north_px"] - 2) < 0.06 and abs(sfx["moving_content_2px_south"]["correction_east_px"]) < 0.06)
if not ok_fx: hold("registration sign fixture failed")
def run_windows(A_, B_, usable, size, maxlag, minfrac=0.7):
    res = []
    for r0 in range(0, A_.shape[0] - size + 1, size):
        for c0 in range(0, A_.shape[1] - size + 1, size):
            u = usable[r0:r0+size, c0:c0+size]
            if u.mean() < minfrac: continue
            a = A_[r0:r0+size, c0:c0+size].astype(float); b = B_[r0:r0+size, c0:c0+size].astype(float)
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
LNX, LNY = 1652, 2276
A30 = np.zeros((1, 5, LNY, LNX)); WP30 = np.zeros((1, LNY, LNX))
for t, d in SRC.items():
    accumulate(d["X"], d["Y"], d["codes"][:1], d["VV"][None].astype(np.float64), CX0, CY1, 30.0, LNX, LNY, A30, WP30)
v30, e30, _, _, _, _, _ = decide(A30[0], WP30[0], 900.0)
L5r = L5 * 0.0000275 - 0.2
def feat(a, fill_mask):
    a = a.astype(np.float64).copy(); a[fill_mask] = np.median(a[~fill_mask])
    m = ndimage.uniform_filter(a, 3, mode="nearest")
    return np.hypot(ndimage.sobel(m, 0, mode="nearest"), ndimage.sobel(m, 1, mode="nearest"))
FL = feat(L5r, ~(L5 > 0)); FR = feat(v30, e30)
st = np.ones((3, 3), bool)
usable = ndimage.binary_erosion(land30 & ~e30, structure=st, iterations=4)
res = run_windows(FL, FR, usable, 256, 3)
summ = summarise(res, 30, tol=0.5)
if summ["result"] != "measured": hold(f"§8.4 registration {summ['result']}")
elif summ["median_offset_length_m"] > 60: R["defer_triggers"].append("§8.4 measured length > 60 m")
R["s8_4_registration"] = {"summary": summ, "windows": res, "sign_fixture": {"cases": sfx, "pass": bool(ok_fx)},
    "reference": "Landsat 9 SR_B5 reflectance (Sobel of 3x3 mean)", "moving": "Sentinel-1A VV dB on the Landsat 30 m crop grid (§5.3 rules; Sobel of 3x3 mean)",
    "usable_30m_cells": int(usable.sum()), "cells_30m_total": int(usable.size), "vv_excluded_30m_cells": int(e30.sum()),
    "tolerance_cells": 0.5, "defer_trigger_m": 60,
    "method": "C7 science r2 run_windows/summarise unchanged: 256x256 windows with >=70% usable; Hann-windowed phase correlation, peak ratio >=2, lags within +/-3 cells; subpixel by skimage upsample 20; >=4 confident windows within 0.5 cell of their median. Usable = Landsat QA clear land (no fill, water, cloud, shadow, snow, cirrus, dilated cloud, B5 saturation or terrain occlusion) AND VV not excluded on the 30 m grid, eroded 4 cells (120 m). Excluded/fill cells are set to the image median before filtering; the 120 m erosion keeps them out of every usable cell's 5x5 filter footprint."}

# ---------- §8.7 sizes, and review-only renders ----------
s87 = {"encoder": {"pillow": PIL.__version__, "format": "RGBA WebP, grey, excluded alpha 0 and RGB 0, alpha_quality 100, method 6"}, "cap_view_B": 240000, "cap_reasons_B": 8000}
os.makedirs(os.path.join(OUT, "review-renders"), exist_ok=True)
GREY = {}
for p in POLS:
    lo_, hi_ = s85[p]["proposed_display_range_dB"]; v = RES[p]["val"]; e = RES[p]["excl"]
    g = np.clip(np.round((np.nan_to_num(v, nan=lo_) - lo_) / (hi_ - lo_) * 255), 0, 255).astype(np.uint8); g[e] = 0
    GREY[p] = g
    rgba = np.dstack([g, g, g, np.where(e, 0, 255).astype(np.uint8)])
    sizes = {}
    for q in (89, 85, 80):
        path = os.path.join(tmp, f"{p}-q{q}.webp")
        Image.fromarray(rgba, "RGBA").save(path, "WEBP", quality=q, alpha_quality=100, method=6); sizes[f"q{q}"] = os.path.getsize(path)
    first_ok = next((q for q in ("q89", "q85", "q80") if sizes[q] <= CAP_VIEW_B), None)
    rz = np.where(e, RES[p]["reason"] + 1, 0).astype(np.uint8)
    im = Image.fromarray(rz, "P"); im.putpalette([0, 0, 0, 120, 120, 120, 200, 60, 60, 60, 60, 200, 200, 200, 60, 60, 200, 60] + [0] * (256 * 3 - 18))
    rp = os.path.join(tmp, f"reasons-{p}.png"); im.save(rp, optimize=True, transparency=0, bits=4)
    s87[p] = {"webp_bytes": sizes, "first_quality_within_cap": first_ok, "reasons_png_bytes": os.path.getsize(rp), "reasons_within_cap": os.path.getsize(rp) <= CAP_REASONS_B}
    R["holds"].extend(cap_holds(p, sizes, os.path.getsize(rp)))
    # review-only: the q89 picture decoded, and a lossless render, for the seam and quality inspection (not for serving)
    Image.open(os.path.join(tmp, f"{p}-{first_ok or 'q80'}.webp")).save(os.path.join(OUT, "review-renders", f"{p}-60m-{first_ok or 'q80'}-decoded.png"))
    Image.fromarray(g, "L").save(os.path.join(OUT, "review-renders", f"{p}-60m-lossless.png"))
R["s8_7_sizes"] = s87
# seam band: the target rows the -34.0 parallel crosses, enlarged 3x (nearest), both polarisations, lossless
_, yseam = T.transform(np.array([lomin, lomax]), np.array([-34.0, -34.0]))
jrow = int(np.floor((GYT - yseam.mean()) / GD))
band = slice(max(0, jrow - 60), min(NY, jrow + 60))
for p in POLS:
    Image.fromarray(np.repeat(np.repeat(GREY[p][band], 3, 0), 3, 1), "L").save(os.path.join(OUT, "review-renders", f"seam-inspection-{p}-rows{band.start}-{band.stop}-x3.png"))
R["s8_3_seam"]["seam_target_rows"] = [float((GYT - y) / GD) for y in yseam]
R["s8_3_seam"]["inspection_band_rows"] = [band.start, band.stop]

# ---------- result ----------
R["display_ranges_proposed_dB"] = {p: s85[p]["proposed_display_range_dB"] for p in POLS}
R["env"] = {"python": sys.version.split()[0], "numpy": np.__version__, "rasterio": rasterio.__version__, "gdal": rasterio.__gdal_version__,
            "pyproj": __import__("pyproj").__version__, "scikit-image": __import__("skimage").__version__, "scipy": __import__("scipy").__version__, "pillow": PIL.__version__}
R["result"] = "HOLD" if R["holds"] else ("DEFER TRIGGER" if R["defer_triggers"] else "no hold and no defer trigger from the numbers; seam display inspection pending")
def clean(o):
    if isinstance(o, dict): return {str(k): clean(v) for k, v in o.items()}
    if isinstance(o, (list, tuple)): return [clean(v) for v in o]
    if isinstance(o, np.integer): return int(o)
    if isinstance(o, np.floating): return float(o)
    if isinstance(o, np.bool_): return bool(o)
    return o
json.dump(clean(R), open(os.path.join(OUT, "c7r-science-checks-a1.json"), "w"), indent=1, sort_keys=True)
print(json.dumps({k: clean(R[k]) for k in ("result", "holds", "defer_triggers")}))
