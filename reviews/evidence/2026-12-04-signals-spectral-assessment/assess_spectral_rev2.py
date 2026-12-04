#!/usr/bin/env python3
"""SIGNALS section 2 assessment check, rev 2 (docs-only; no build).

Answers GPT's review R1 (4 Dec 2026). Changes from assess_spectral.py (rev 1,
kept unchanged as history):
  * Source support is split into contiguous valid runs (deleted channels,
    -1.23e34, break a run). A cubic spline is fitted inside each run only;
    nothing is interpolated across a deleted run or outside the valid range.
    The spline is computational processing for band integration only; the
    measured display curve stays the native channels.
  * Response coverage is computed independently of the interpolator, as the
    exact integral of the piecewise-linear response over the wavelength
    intervals that lie inside a valid run (two or more channels), divided by
    the integral over the whole response grid.
  * Band averages integrate over the FULL response grid, keeping zero-response
    nodes (rev 1 dropped them). A band average is reported only when coverage
    is complete; otherwise it is withheld and only its coverage is reported.
  * Controls: rev 1's band function must fail and this one must pass for
    (C1) an internal deleted run under a nonzero response, (C2) internal
    zero-response nodes between response lobes, (C3) zero-response edge
    nodes; (C4) a fully supported real band is preserved.
  * Also emits the red-edge position, the maximum 5-decimal rounding
    deviation and derivative sizes with the compression environment.

Usage: python3 assess_spectral_rev2.py <extract-candidates dir> <out.json>
Needs numpy and scipy.
"""
import glob, gzip, json, os, platform, re, sys, zlib
import numpy as np
import scipy
from scipy.interpolate import CubicSpline

SRC, OUT = sys.argv[1], sys.argv[2]
A = SRC + '/ASCIIdata_splib07a'
R8 = SRC + '/ASCIIdata_splib07b_rsLandsat8'
R2 = SRC + '/ASCIIdata_splib07b_rsSentinel2'
SAMPLES = {
    'kaolinite': ('ChapterM_Minerals', 'Kaolinite_CM9_BECKb_AREF'),
    'hematite': ('ChapterM_Minerals', 'Hematite_GDS27_BECKa_AREF'),
    'grass': ('ChapterV_Vegetation', 'Lawn_Grass_GDS91_green_BECKa_AREF'),
}
TOL = 1e-12  # coverage shortfall treated as complete support


def rd(p):
    lines = open(p).read().splitlines()
    return lines[0].strip(), np.array([float(x) for x in lines[1:] if x.strip()])


def deleted(v):  # DS 1035: values from -1.23001e34 to -1.22999e34 are deleted
    return (v >= -1.23001e34) & (v <= -1.22999e34)


def valid_runs(good):
    idx = np.flatnonzero(good)
    return [r for r in np.split(idx, np.where(np.diff(idx) > 1)[0] + 1) if len(r)]


def lin_integral(x, r, lo, hi):
    """Exact integral of the piecewise-linear response r(x) over [lo, hi]."""
    lo, hi = max(lo, x[0]), min(hi, x[-1])
    if lo >= hi:
        return 0.0
    xx = np.r_[lo, x[(x > lo) & (x < hi)], hi]
    return float(np.trapezoid(np.interp(xx, x, r), xx))


class Spectrum:
    def __init__(self, wl, v):
        self.wl, self.v = wl, v
        self.good = ~deleted(v)
        self.runs = valid_runs(self.good)
        # supported intervals: spans of runs with at least two channels
        self.spans = [(float(wl[r[0]]), float(wl[r[-1]])) for r in self.runs if len(r) >= 2]
        self.fits = [CubicSpline(wl[r], v[r], extrapolate=False) for r in self.runs if len(r) >= 2]

    def eval(self, x):
        """Within-run spline values; NaN outside every run span."""
        y = np.full(len(x), np.nan)
        for (lo, hi), f in zip(self.spans, self.fits):
            m = (x >= lo) & (x <= hi)
            y[m] = f(x[m])
        return y


def band_rev2(spec, x, r):
    total = float(np.trapezoid(r, x))
    covered = sum(lin_integral(x, r, lo, hi) for lo, hi in spec.spans)
    coverage = covered / total
    out = {'coverage': coverage, 'unsupported_fraction': 1.0 - coverage}
    if 1.0 - coverage > TOL:
        out.update(status='withheld', value=None)
        return out
    y = spec.eval(x)
    prod = np.where(r == 0, 0.0, y * r)  # zero-response nodes stay in the grid
    assert np.all(np.isfinite(prod)), 'positive response outside support despite full coverage'
    out.update(status='full_support', value=float(np.trapezoid(prod, x) / total))
    return out


def band_rev1(wl, v, x, r):
    """Rev 1's method, unchanged, for the controls and the history comparison."""
    good = ~deleted(v)
    cs = CubicSpline(wl[good], v[good], extrapolate=False)
    y = cs(x)
    m = (r > 0) & np.isfinite(y)
    return {'value': float(np.trapezoid(y[m] * r[m], x[m]) / np.trapezoid(r[m], x[m])),
            'coverage': float(r[m].sum() / r[r > 0].sum())}


def srfs(root, pref, wlfile):
    _, w = rd(f'{root}/{pref}_{wlfile}')
    files = sorted(glob.glob(f'{root}/{pref}_SRF_Band_*'),
                   key=lambda s: int(re.search(r'Band_(\d+)_', s).group(1)))
    return w, [(os.path.basename(f), rd(f)[1]) for f in files]


# ---------------------------------------------------------------- controls
controls = {}
DEL = -1.23e34
# C1: internal deleted run (x = 4, 5) under a nonzero response
cw = np.arange(11, dtype=float); cv = cw.copy(); cv[4:6] = DEL
cx = np.round(np.arange(0, 10.0001, 0.1), 6); cr = ((cx >= 2) & (cx <= 8)).astype(float)
old = band_rev1(cw, cv, cx, cr); new = band_rev2(Spectrum(cw, cv), cx, cr)
controls['C1_internal_deleted_run'] = {
    'rev1': old, 'rev2': new,
    'rev1_fails': bool(old['coverage'] == 1.0 and np.isfinite(old['value'])),
    'rev2_passes': bool(new['status'] == 'withheld' and new['unsupported_fraction'] > 0.1)}
# C2: internal zero-response nodes between two lobes (GPT's control)
gx = np.arange(7, dtype=float); gy = gx * gx; gr = np.array([0, 1, 1, 0, 0, 1, 0], float)
old = band_rev1(gx, gy, gx, gr); new = band_rev2(Spectrum(gx, gy), gx, gr)
controls['C2_internal_zero_nodes'] = {'rev1': old, 'rev2': new, 'expected': 10.0,
                                      'rev1_fails': bool(abs(old['value'] - 10.0) > 1e-9),
                                      'rev2_passes': bool(abs(new['value'] - 10.0) < 1e-9)}
# C3: zero-response edge nodes, asymmetric response
ex = np.arange(5, dtype=float); ey = ex.copy(); er = np.array([0, 1, 1, 4, 0], float)
old = band_rev1(ex, ey, ex, er); new = band_rev2(Spectrum(ex, ey), ex, er)
controls['C3_edge_zero_nodes'] = {'rev1': old, 'rev2': new, 'expected': 2.5,
                                  'rev1_fails': bool(abs(old['value'] - 2.5) > 1e-9),
                                  'rev2_passes': bool(abs(new['value'] - 2.5) < 1e-9)}

# ---------------------------------------------------------------- real data
hw, wl = rd(A + '/splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt')
hb, bp = rd(A + '/splib07a_Bandpass_(FWHM)_BECK_Beckman_in_microns.txt')
w8, b8 = srfs(R8, 'S07LSAT8', 'Wavelengths_Landsat8oli_SpecRespFunction.txt')
w2, b2 = srfs(R2, 'S07SNTL2', 'Wavelengths_microns_for_Sentinel-2_SRFs.txt')
_, c8 = rd(R8 + '/S07LSAT8_Wavelengths_Landsat8_(7_bands)_microns.txt')
res = {'environment': {'python': platform.python_version(), 'numpy': np.__version__,
                       'scipy': scipy.__version__, 'zlib_runtime': zlib.ZLIB_RUNTIME_VERSION,
                       'platform': platform.platform()},
       'method': 'per-run cubic spline; exact piecewise-linear response coverage over run spans; '
                 'full-grid trapezoid incl. zero-response nodes; average withheld unless coverage complete',
       'controls': controls, 'samples': {}}
deriv = {'wavelength_um': [round(float(x), 4) for x in wl]}
for key, (chap, stem) in SAMPLES.items():
    h, v = rd(f'{A}/{chap}/splib07a_{stem}.txt')
    _, e = rd(f'{A}/errorbars/errorbars_for_splib07a_{stem}.txt')
    spec = Spectrum(wl, v)
    good = spec.good
    _, u8 = rd(f'{R8}/{chap}/S07LSAT8_{stem}.txt')
    _, u2 = rd(f'{R2}/{chap}/S07SNTL2_{stem}.txt')
    bands = []
    for sensor, grid, sr, pub in (('Landsat8 OLI (pre-launch RSR via ENVI 5.3)', w8, b8, u8),
                                  ('Sentinel-2A MSI (ESA 2015 RSR)', w2, b2, u2)):
        for i, (name, s) in enumerate(sr):
            r2 = band_rev2(spec, grid, s)
            r1 = band_rev1(wl, v, grid, s)
            item = {'sensor': sensor, 'file': name, 'usgs': float(pub[i]),
                    'status': r2['status'], 'coverage': round(r2['coverage'], 6),
                    'rev2_value': r2['value'],
                    'rev2_minus_usgs': None if r2['value'] is None else r2['value'] - float(pub[i]),
                    'rev1_value': r1['value'], 'rev1_reported_coverage': r1['coverage']}
            if sensor.startswith('Landsat8'):
                item['centre_um'] = round(float(c8[i]), 4)
                item['value_at_centre_linear'] = float(np.interp(c8[i], wl[good], v[good]))
            bands.append(item)
    full = [b for b in bands if b['status'] == 'full_support']
    with_held = [b for b in bands if b['status'] == 'withheld']
    res['samples'][key] = {
        'header': h, 'n': int(len(v)), 'deleted': int((~good).sum()),
        'valid_runs_um': [[float(wl[r[0]]), float(wl[r[-1]]), int(len(r))] for r in spec.runs],
        'reflectance_min_max': [float(v[good].min()), float(v[good].max())],
        'errorbar_zero_valid': int(((e == 0) & good).sum()),
        'errorbar_zero_deleted': int(((e == 0) & ~good).sum()),
        'rounding_5dp_max_abs': float(np.max(np.abs(np.round(v[good], 5) - v[good]))),
        'bands': bands,
        'n_full_support': len(full), 'n_withheld': len(with_held),
        'max_abs_rev2_minus_usgs_full_support': max(abs(b['rev2_minus_usgs']) for b in full),
    }
    deriv[key] = [round(float(x), 5) if ok else None for x, ok in zip(v, good)]
    deriv[key + '_err'] = [round(float(x), 5) if ok else None for x, ok in zip(e, good)]
    if key == 'grass':
        m = good & (wl >= 0.68) & (wl <= 0.80)
        i = np.flatnonzero(m)
        g = np.gradient(v[i], wl[i])
        res['samples'][key]['red_edge_steepest_um'] = float(wl[i][np.argmax(g)])
        res['samples'][key]['red_edge_window_um'] = [0.68, 0.80]

# C4: a fully supported real band is preserved (grass, Sentinel-2A B5)
c4 = [b for b in res['samples']['grass']['bands'] if b['file'].endswith('Band_B5.txt')][0]
controls['C4_full_support_real_grass_S2A_B5'] = {
    'usgs': c4['usgs'], 'rev1': c4['rev1_value'], 'rev2': c4['rev2_value'], 'status': c4['status'],
    'rev1_fails': bool(abs(c4['rev1_value'] - c4['usgs']) > 5e-5),
    'rev2_passes': bool(c4['status'] == 'full_support' and abs(c4['rev2_value'] - c4['usgs']) < 1e-6)}
full_b = json.dumps(deriv, separators=(',', ':')).encode()
noerr = json.dumps({k: x for k, x in deriv.items() if not k.endswith('_err')}, separators=(',', ':')).encode()
res['derivative_bytes'] = {
    'with_errorbars_raw': len(full_b), 'without_errorbars_raw': len(noerr),
    'with_errorbars_gzip9': len(gzip.compress(full_b, 9, mtime=0)),
    'without_errorbars_gzip9': len(gzip.compress(noerr, 9, mtime=0)),
    'note': 'raw bytes are environment-independent; gzip size depends on the zlib build (see environment)'}
json.dump(res, open(OUT, 'w'), indent=1)

ok = all(c['rev1_fails'] and c['rev2_passes'] for c in controls.values())
print('controls (rev1 fails, rev2 passes):', {k: (c['rev1_fails'], c['rev2_passes']) for k, c in controls.items()}, 'ALL OK' if ok else 'FAILED')
for k, s in res['samples'].items():
    print(k, 'runs', s['valid_runs_um'], '| full', s['n_full_support'], 'withheld', s['n_withheld'],
          '| max|rev2-usgs|', s['max_abs_rev2_minus_usgs_full_support'], '| rounding', s['rounding_5dp_max_abs'])
    for b in s['bands']:
        if b['status'] == 'withheld':
            print('   withheld', b['file'], 'coverage', b['coverage'], 'rev1 said', b['rev1_reported_coverage'])
print('red edge', res['samples']['grass']['red_edge_steepest_um'])
print('derivative', res['derivative_bytes'], res['environment']['zlib_runtime'])
sys.exit(0 if ok else 1)
