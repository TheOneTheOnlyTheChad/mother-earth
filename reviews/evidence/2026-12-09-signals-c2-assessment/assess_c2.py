#!/usr/bin/env python3
"""SIGNALS C2 (section 2 band overlays) assessment check (docs only; no build).

Reads only the retained USGS members (section 2 extract, 4 Dec 2026, 48 files
hash-checked against extract-candidates.SHA256SUMS before use). It reports:
  1. Each Landsat 8 OLI and Sentinel-2A MSI response function: grid, peak,
     non-zero support, half-maximum crossings (linear interpolation between
     grid nodes), response-weighted centroid; compared with USGS's own
     "Wavelengths" (centre) and "Bandpass (FWHM)" files.
  2. A FWHM box = USGS centre +/- USGS FWHM/2. The share of each response's
     integral that falls OUTSIDE that box (how much a box hides).
  3. For Landsat 8: the box against the NASA band ranges section 1 prints.
  4. The resampled (band) values and their error bars: deleted markers,
     header lines; centre value (native channel, linear only inside a valid
     run, never across a deleted run) against USGS's band value.
  5. A test of one hypothesis about USGS's resampled error bars (response-
     weighted mean of the native error bars over the full grid). Reported as a
     test, not as USGS's method.
Band-integration numbers are NOT recomputed here: section 2's
assess_spectral_rev2.py (4 Dec 2026, GPT-reviewed) is reused unchanged and was
re-run on the same members on 9 Dec with identical results.

Usage: python3 -I assess_c2.py <extract-candidates dir> <out.json>
Needs numpy.
"""
import json, platform, sys
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
A = SRC + '/ASCIIdata_splib07a'
R8 = SRC + '/ASCIIdata_splib07b_rsLandsat8'
R2 = SRC + '/ASCIIdata_splib07b_rsSentinel2'
SAMPLES = {
    'kaolinite': ('ChapterM_Minerals', 'Kaolinite_CM9_BECKb_AREF'),
    'hematite': ('ChapterM_Minerals', 'Hematite_GDS27_BECKa_AREF'),
    'grass': ('ChapterV_Vegetation', 'Lawn_Grass_GDS91_green_BECKa_AREF'),
}
OLI_NAMES = ['1 Coastal_aerosol', '2 Blue', '3 Green', '4 Red', '5 NIR', '6 SWIR-1', '7 SWIR-2']
# NASA band ranges as printed in section 1 (bands 2-7); band 1 from the same
# NASA table (0.43-0.45), not shown in section 1's views.
NASA = {1: (0.43, 0.45), 2: (0.45, 0.51), 3: (0.53, 0.59), 4: (0.64, 0.67),
        5: (0.85, 0.88), 6: (1.57, 1.65), 7: (2.11, 2.29)}
S2_NAMES = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B8A', 'B9', 'B10', 'B11', 'B12']


def rd(p):
    lines = open(p).read().splitlines()
    return lines[0].strip(), np.array([float(x) for x in lines[1:] if x.strip()])


def deleted(v):
    return (v >= -1.23001e34) & (v <= -1.22999e34)


def trap(y, x):
    return float(np.sum((y[1:] + y[:-1]) * np.diff(x)) / 2)


def lin_integral(x, r, lo, hi):
    """Exact integral of piecewise-linear r(x) over [lo, hi] (clipped to grid)."""
    lo, hi = max(lo, x[0]), min(hi, x[-1])
    if hi <= lo:
        return 0.0
    xs = np.concatenate(([lo], x[(x > lo) & (x < hi)], [hi]))
    return trap(np.interp(xs, x, r), xs)


def half_max(x, r):
    pk = r.max(); h = pk / 2; i = np.flatnonzero(r >= h)
    a, b = i[0], i[-1]
    lo = x[a] if a == 0 else x[a - 1] + (h - r[a - 1]) * (x[a] - x[a - 1]) / (r[a] - r[a - 1])
    hi = x[b] if b == len(x) - 1 else x[b] + (r[b] - h) * (x[b + 1] - x[b]) / (r[b] - r[b + 1])
    # count separate above-half-max lobes
    lobes = int(np.sum(np.diff(np.concatenate(([0], (r >= h).astype(int), [0]))) == 1))
    return lo, hi, lobes


def srf_table(grid_file, srf_files, centre_file, fwhm_file, names):
    gh, x = rd(grid_file)
    _, c = rd(centre_file); _, w = rd(fwhm_file)
    step = np.diff(x)
    out = {'grid_header': gh, 'grid_n': int(len(x)), 'grid_um': [float(x[0]), float(x[-1])],
           'grid_step_um': [float(step.min()), float(step.max())],
           'grid_strictly_increasing': bool(np.all(step > 0)), 'bands': []}
    for k, f in enumerate(srf_files):
        h, r = rd(f)
        assert len(r) == len(x), f
        nz = np.flatnonzero(r > 0)
        lo, hi, lobes = half_max(x, r)
        tot = trap(r, x)
        blo, bhi = c[k] - w[k] / 2, c[k] + w[k] / 2
        inside = lin_integral(x, r, blo, bhi)
        out['bands'].append({
            'band': names[k], 'header': h, 'peak': float(r.max()),
            'peak_um': float(x[int(np.argmax(r))]),
            'negative_values': int(np.sum(r < 0)),
            'support_um': [float(x[nz[0]]), float(x[nz[-1]])],
            'support_touches_grid_edge': bool(nz[0] == 0 or nz[-1] == len(x) - 1),
            'halfmax_um': [lo, hi], 'halfmax_width_um': hi - lo, 'halfmax_mid_um': (lo + hi) / 2,
            'halfmax_lobes': lobes,
            'centroid_um': float(trap(r * x, x) / tot),
            'usgs_centre_um': float(c[k]), 'usgs_fwhm_um': float(w[k]),
            'box_um': [float(blo), float(bhi)],
            'fwhm_file_minus_halfmax_width_um': float(w[k] - (hi - lo)),
            'centre_file_minus_halfmax_mid_um': float(c[k] - (lo + hi) / 2),
            'centre_file_minus_centroid_um': float(c[k] - trap(r * x, x) / tot),
            'response_outside_box_fraction': float(1 - inside / tot),
        })
    return x, out


def centre_value(wl, v, lam):
    """Spectrum at lam: linear between the two bracketing channels only if
    both are valid and adjacent (same run); else None (gap)."""
    good = ~deleted(v)
    j = int(np.searchsorted(wl, lam))
    if j == 0 or j >= len(wl):
        return None
    a, b = j - 1, j
    if not (good[a] and good[b]):
        return None
    return float(v[a] + (v[b] - v[a]) * (lam - wl[a]) / (wl[b] - wl[a]))


res = {'environment': {'python': platform.python_version(), 'numpy': np.__version__}}
x8, res['oli'] = srf_table(
    R8 + '/S07LSAT8_Wavelengths_Landsat8oli_SpecRespFunction.txt',
    [R8 + '/S07LSAT8_SRF_Band_%d_Landsat8_%s.txt' % (i + 1, n.split(' ', 1)[1]) for i, n in enumerate(OLI_NAMES)],
    R8 + '/S07LSAT8_Wavelengths_Landsat8_(7_bands)_microns.txt',
    R8 + '/S07LSAT8_Bandpass_(FWHM)_Landsat8_(7_bands)_um.txt', OLI_NAMES)
for b in res['oli']['bands']:
    n = int(b['band'].split()[0]); lo, hi = NASA[n]
    b['nasa_range_um'] = [lo, hi]
    b['box_minus_nasa_um'] = [b['box_um'][0] - lo, b['box_um'][1] - hi]

_, nm = rd(R8 + '/S07LSAT8_Bandpass_(FWHM)_Landsat8_(7_bands)_nm.txt')
_, um = rd(R8 + '/S07LSAT8_Bandpass_(FWHM)_Landsat8_(7_bands)_um.txt')
res['oli']['fwhm_nm_vs_um_max_abs_diff_um'] = float(np.max(np.abs(nm / 1000 - um)))

x2, res['s2a'] = srf_table(
    R2 + '/S07SNTL2_Wavelengths_microns_for_Sentinel-2_SRFs.txt',
    [R2 + '/S07SNTL2_SRF_Band_%d_Sentinel2_Band_%s.txt' % (i + 1, n) for i, n in enumerate(S2_NAMES)],
    R2 + '/S07SNTL2_Wavelengths_Sentinel2_(13_bands)_microns.txt',
    R2 + '/S07SNTL2_Bandpass_(FWHM)_Sentinel2_(13_bands)_um.txt', S2_NAMES)

# native spectra
wl = rd(A + '/splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt')[1]
res['samples'] = {}
for s, (ch, stem) in SAMPLES.items():
    h, v = rd('%s/%s/splib07a_%s.txt' % (A, ch, stem))
    _, e = rd('%s/errorbars/errorbars_for_splib07a_%s.txt' % (A, stem))
    good = ~deleted(v)
    entry = {'native_header': h}
    for key, R, pre, xg, tab in (('oli', R8, 'S07LSAT8', x8, res['oli']), ('s2a', R2, 'S07SNTL2', x2, res['s2a'])):
        vh, bv = rd('%s/%s/%s_%s.txt' % (R, ch, pre, stem))
        eh, be = rd('%s/errorbars/errorbars_for_%s_%s.txt' % (R, pre, stem))
        rows = []
        for k, b in enumerate(tab['bands']):
            cv = centre_value(wl, v, b['usgs_centre_um'])
            rows.append({'band': b['band'], 'usgs_value': float(bv[k]), 'usgs_errorbar': float(be[k]),
                         'centre_value': cv, 'centre_minus_band': None if cv is None else cv - float(bv[k])})
        entry[key] = {'value_header': vh, 'errorbar_header': eh, 'n_values': int(len(bv)),
                      'deleted_values': int(np.sum(deleted(bv))), 'deleted_errorbars': int(np.sum(deleted(be))),
                      'value_range': [float(bv.min()), float(bv.max())], 'rows': rows}
    res['samples'][s] = entry

# error-bar hypothesis: response-weighted mean of native error bars (valid channels,
# response linearly interpolated onto native channels)
srf8 = [rd(R8 + '/S07LSAT8_SRF_Band_%d_Landsat8_%s.txt' % (i + 1, n.split(' ', 1)[1]))[1] for i, n in enumerate(OLI_NAMES)]
hyp = {}
for s, (ch, stem) in SAMPLES.items():
    _, v = rd('%s/%s/splib07a_%s.txt' % (A, ch, stem))
    _, e = rd('%s/errorbars/errorbars_for_splib07a_%s.txt' % (A, stem))
    g = ~deleted(v)
    out = []
    for k, r in enumerate(srf8):
        rr = np.interp(wl, x8, r, left=0, right=0) * g
        m = float(np.sum(rr * e) / np.sum(rr)) if rr.sum() > 0 else None
        out.append({'band': OLI_NAMES[k], 'weighted_mean_native_err': m,
                    'usgs_errorbar': res['samples'][s]['oli']['rows'][k]['usgs_errorbar']})
    hyp[s] = out
res['oli_errorbar_hypothesis'] = {'hypothesis': 'USGS band error bar = response-weighted mean of native error bars (valid channels)',
                                  'rows': hyp}

json.dump(res, open(OUT, 'w'), indent=1)
print('written', OUT)
