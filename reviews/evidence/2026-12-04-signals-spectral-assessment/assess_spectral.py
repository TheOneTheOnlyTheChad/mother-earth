#!/usr/bin/env python3
"""SIGNALS section 2 assessment check (docs-only; no build).

Reads the members extracted from the USGS Spectral Library Version 7 ASCII
release (doi:10.5066/F7RR1WDJ) for three Beckman spectra, and reports:
  * header records, channel counts, deleted-channel runs (-1.23e34 marker),
    reflectance ranges and error-bar statistics;
  * Landsat 8 OLI and Sentinel-2 MSI band values recomputed here from the
    splib07a spectra and the release's own spectral response functions
    (cubic spline over valid channels, response-weighted trapezoid integral),
    compared with USGS's published resampled values;
  * the spectrum's value at each nominal band centre (to show why that is
    not the band value);
  * selected absorption minima;
  * byte costs of a candidate display derivative.

Usage: python3 assess_spectral.py <extract-candidates dir> <out.json>
The extract dir is Mac `_source-data/signals-spectral/extract-candidates/`
(members unzipped unchanged from ASCIIdata_splib07a.zip,
ASCIIdata_splib07b_rsLandsat8.zip and ASCIIdata_splib07b_rsSentinel2.zip).
Needs numpy and scipy.
"""
import glob, gzip, json, os, re, sys
import numpy as np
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


def rd(p):
    lines = open(p).read().splitlines()
    return lines[0].strip(), np.array([float(x) for x in lines[1:] if x.strip()])


def deleted(v):  # DS 1035: values from -1.23001e34 to -1.22999e34 are deleted
    return (v > -1.23001e34) & (v < -1.22999e34)


def runs(mask):
    idx = np.where(mask)[0]
    out = []
    for i in idx:
        if out and i == out[-1][1] + 1:
            out[-1][1] = i
        else:
            out.append([i, i])
    return out


def srfs(root, pref, wlfile):
    _, w = rd(f'{root}/{pref}_{wlfile}')
    files = sorted(glob.glob(f'{root}/{pref}_SRF_Band_*'),
                   key=lambda s: int(re.search(r'Band_(\d+)_', s).group(1)))
    return w, [(os.path.basename(f), rd(f)[1]) for f in files]


hw, wl = rd(A + '/splib07a_Wavelengths_BECK_Beckman_0.2-3.0_microns.txt')
hb, bp = rd(A + '/splib07a_Bandpass_(FWHM)_BECK_Beckman_in_microns.txt')
res = {'wavelength_record': hw, 'bandpass_record': hb, 'n_channels': int(len(wl)),
       'wavelength_um_min_max': [float(wl.min()), float(wl.max())],
       'wavelength_monotonic': bool(np.all(np.diff(wl) > 0)),
       'fwhm_um_min_max': [float(bp.min()), float(bp.max())], 'samples': {}}
w8, b8 = srfs(R8, 'S07LSAT8', 'Wavelengths_Landsat8oli_SpecRespFunction.txt')
w2, b2 = srfs(R2, 'S07SNTL2', 'Wavelengths_microns_for_Sentinel-2_SRFs.txt')
_, c8 = rd(R8 + '/S07LSAT8_Wavelengths_Landsat8_(7_bands)_microns.txt')
_, f8 = rd(R8 + '/S07LSAT8_Bandpass_(FWHM)_Landsat8_(7_bands)_um.txt')
_, c2 = rd(R2 + '/S07SNTL2_Wavelengths_Sentinel2_(13_bands)_microns.txt')
res['landsat8'] = {'srf_grid_um': [float(w8.min()), float(w8.max()), int(len(w8))],
                   'centres_um': [round(float(x), 5) for x in c8],
                   'fwhm_um': [round(float(x), 5) for x in f8], 'srf_files': [n for n, _ in b8]}
res['sentinel2'] = {'srf_grid_um': [float(w2.min()), float(w2.max()), int(len(w2))],
                    'centres_um': [round(float(x), 5) for x in c2], 'srf_files': [n for n, _ in b2]}


def band(wgrid, s, f):
    y = f(wgrid)
    m = (s > 0) & np.isfinite(y)
    return float(np.trapezoid(y[m] * s[m], wgrid[m]) / np.trapezoid(s[m], wgrid[m])), \
        float(s[m].sum() / s[s > 0].sum())


deriv = {'wavelength_um': [round(float(x), 4) for x in wl]}
for key, (chap, stem) in SAMPLES.items():
    h, v = rd(f'{A}/{chap}/splib07a_{stem}.txt')
    he, e = rd(f'{A}/errorbars/errorbars_for_splib07a_{stem}.txt')
    good = ~deleted(v)
    cs = CubicSpline(wl[good], v[good], extrapolate=False)
    gv = v[good]
    h8, u8 = rd(f'{R8}/{chap}/S07LSAT8_{stem}.txt')
    h2, u2 = rd(f'{R2}/{chap}/S07SNTL2_{stem}.txt')
    L8 = []
    for i, (n, s) in enumerate(b8):
        mine, cov = band(w8, s, cs)
        centre = float(np.interp(c8[i], wl[good], gv))
        L8.append({'band': i + 1, 'centre_um': round(float(c8[i]), 4), 'usgs': float(u8[i]),
                   'recomputed': round(mine, 6), 'diff': round(mine - float(u8[i]), 6),
                   'value_at_centre': round(centre, 5), 'srf_coverage': round(cov, 4)})
    S2 = []
    for i, (n, s) in enumerate(b2):
        mine, cov = band(w2, s, cs)
        S2.append({'band': n.split('Band_')[-1].replace('.txt', ''), 'usgs': float(u2[i]),
                   'recomputed': round(mine, 6), 'diff': round(mine - float(u2[i]), 6),
                   'srf_coverage': round(cov, 4)})
    res['samples'][key] = {
        'header': h, 'errorbar_header': he, 'landsat8_header': h8, 'sentinel2_header': h2,
        'n': int(len(v)), 'deleted': int((~good).sum()),
        'deleted_runs_um': [[float(wl[a]), float(wl[b])] for a, b in runs(~good)],
        'valid_wavelength_um': [float(wl[good].min()), float(wl[good].max())],
        'reflectance_min_max': [float(gv.min()), float(gv.max())],
        'negative': int((gv < 0).sum()), 'above_one': int((gv > 1).sum()),
        'errorbar_median_max': [float(np.median(e[good])), float(e[good].max())],
        'errorbar_zero_on_valid': int((e[good] == 0).sum()),
        'landsat8': L8, 'sentinel2': S2,
        'landsat8_max_abs_diff': max(abs(x['diff']) for x in L8),
        'sentinel2_max_abs_diff': max(abs(x['diff']) for x in S2),
    }
    deriv[key] = [round(float(x), 5) if ok else None for x, ok in zip(v, good)]
    deriv[key + '_err'] = [round(float(x), 5) if ok else None for x, ok in zip(e, good)]


def minimum(key, lo, hi):
    chap, stem = SAMPLES[key]
    _, v = rd(f'{A}/{chap}/splib07a_{stem}.txt')
    m = (~deleted(v)) & (wl >= lo) & (wl <= hi)
    i = np.where(m)[0]
    j = i[np.argmin(v[i])]
    return {'window_um': [lo, hi], 'min_at_um': float(wl[j]), 'reflectance': float(v[j]),
            'channel_fwhm_nm': round(float(bp[j]) * 1000, 1)}


res['minima'] = {
    'kaolinite_2.16': minimum('kaolinite', 2.12, 2.18), 'kaolinite_2.21': minimum('kaolinite', 2.19, 2.23),
    'kaolinite_1.41': minimum('kaolinite', 1.38, 1.42), 'hematite_0.87': minimum('hematite', 0.80, 0.95),
    'grass_red': minimum('grass', 0.62, 0.70), 'grass_1.45': minimum('grass', 1.40, 1.50),
    'grass_1.94': minimum('grass', 1.88, 2.00)}
full = json.dumps(deriv, separators=(',', ':')).encode()
noerr = json.dumps({k: v for k, v in deriv.items() if not k.endswith('_err')}, separators=(',', ':')).encode()
res['derivative_bytes'] = {'with_errorbars': [len(full), len(gzip.compress(full, 9))],
                           'without_errorbars': [len(noerr), len(gzip.compress(noerr, 9))],
                           'note': 'raw, gzip -9; candidate JSON: 480 wavelengths (4 dp), 3 spectra (5 dp, null = deleted)'}
json.dump(res, open(OUT, 'w'), indent=1)
for k, s in res['samples'].items():
    print(k, s['header'], '| deleted', s['deleted'], s['deleted_runs_um'],
          '| L8 max|diff|', s['landsat8_max_abs_diff'], '| S2 max|diff|', s['sentinel2_max_abs_diff'])
print('minima', json.dumps(res['minima']))
print('derivative bytes', res['derivative_bytes'])
