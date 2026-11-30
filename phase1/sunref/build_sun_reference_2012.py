"""Reference Sun for sun.html (Sun step 2 rev 2 proposal §5.1; Chad's go 30 Nov 2026: D3a ex2, D3b which-spacecraft toggle).
Offline only: sunpy and reproject are needed here, never on the page.

Inputs (pinned; retained on Chad's Mac under _source-data/sun-reference-a/step2-release-inputs/):
  AIA20120601_0006_0193.fits   JSOC AIA synoptic 193 A, level 1.5
  20120601_000530_n4euA.fts    SSC SECCHI EUVI-A 195 A, level 0.5
  20120601_000530_n4euB.fts    SSC SECCHI EUVI-B 195 A, level 0.5
Method = docs/research/sun-a/step2/assess_sun_a_4.py (GPT PASS, reviews/2026-11-30-sun-step2-rev2-gpt-recheck.md):
  processing from a pinned table verified against each header (EUVI: (DN - BIASMEAN)/EXPTIME; AIA: DN/EXPTIME);
  one adopted sphere (695,700 km); plate carree Carrington grid 2048 x 1024; a sample is accepted where mu >= 0.25;
  per pixel the largest-mu image; no blending, no filling. Non-positive accepted samples are kept at the display floor.
  Brightness (D3a = ex2): each EUVI scaled by its median overlap ratio to AIA, one shared log stretch (1st..99.7th
  percentile of sampled pixels), fixed copper false colour. Visual processing, not cross-calibration.
Outputs (assets/sun/):
  sun-ref-2012-06-01-euv.jpg   2048 x 1024 JPEG q88, column = Carrington longitude 0..360 (east to west), row 0 = north.
                               Unsampled texels are the page's plain colour (38, 43, 51).
  sun-ref-2012-06-01-mask.png  2048 x 1024, 8-bit single channel (greyscale PNG), categorical: 0 unsampled, 1 AIA, 2 EUVI-A, 3 EUVI-B.
  SOURCE.json                  provenance, processing, credits, environment, coverage, the two outputs' sha256.
Usage:
  python3 build_sun_reference_2012.py INPUT_DIR OUT_DIR          build
  python3 build_sun_reference_2012.py INPUT_DIR OUT_DIR --check  rebuild in memory and compare bytes with OUT_DIR
Refuses: a wrong input sha256; a header that does not match the table; an unknown instrument; a different environment.
"""
import hashlib, io, json, sys, warnings
from pathlib import Path

ENV = {'python': '3.13', 'sunpy': '7.0.3', 'reproject': '0.21.0', 'astropy': '8.0.3', 'numpy': '2.5.3', 'scipy': '1.18.1', 'Pillow': '12.3.0'}
PINS = {
    'AIA20120601_0006_0193.fits': '99450a210e1e702d759d3e5d6066ee2443c1c5083534c2800ea68d01b29ade34',
    '20120601_000530_n4euA.fts': '78e221759c5e70203cfe7c7d0b67e3c2d34ad368211cb8ae90f9142d94cbc5a0',
    '20120601_000530_n4euB.fts': '2c6c760f0dbb6a133af5afb05470ce342e93826e62d0e6ed1de9603ccb7d35bf',
}
EXPECT = {
    'AIA20120601_0006_0193.fits': {'kind': 'AIA', 'code': 1, 'header': {'TELESCOP': 'SDO/AIA', 'WAVELNTH': 193},
                                   'archive': 'http://jsoc1.stanford.edu/data/aia/synoptic/2012/06/01/H0000/AIA20120601_0006_0193.fits'},
    '20120601_000530_n4euA.fts': {'kind': 'EUVI', 'code': 2, 'header': {'INSTRUME': 'SECCHI', 'DETECTOR': 'EUVI', 'OBSRVTRY': 'STEREO_A', 'WAVELNTH': 195},
                                  'archive': 'https://stereo-ssc.nascom.nasa.gov/data/ins_data/secchi/L0/a/img/euvi/20120601/20120601_000530_n4euA.fts'},
    '20120601_000530_n4euB.fts': {'kind': 'EUVI', 'code': 3, 'header': {'INSTRUME': 'SECCHI', 'DETECTOR': 'EUVI', 'OBSRVTRY': 'STEREO_B', 'WAVELNTH': 195},
                                  'archive': 'https://stereo-ssc.nascom.nasa.gov/data/ins_data/secchi/L0/b/img/euvi/20120601/20120601_000530_n4euB.fts'},
}
W, H, MU_MIN, PLAIN = 2048, 1024, 0.25, (38, 43, 51)
OUT_JPG, OUT_MASK, OUT_SRC = 'sun-ref-2012-06-01-euv.jpg', 'sun-ref-2012-06-01-mask.png', 'SOURCE.json'


def refuse(msg):
    sys.exit('refused: ' + msg)


def check_mask(png, geo):
    """png: the mask file's bytes; geo: boolean array (row 0 = south), True where some image sees the pixel at mu >= MU_MIN."""
    import numpy as np
    from PIL import Image
    im = Image.open(io.BytesIO(png))
    chk = np.array(im)[::-1]
    if im.mode != 'L' or chk.shape != (H, W) or chk.dtype != np.uint8 or not set(np.unique(chk).tolist()) <= {0, 1, 2, 3}:
        refuse('mask is not 2048 x 1024, 8-bit, with values in {0, 1, 2, 3}')
    if not np.array_equal(chk == 0, ~geo):
        refuse('mask gaps are not exactly the geometric non-coverage')


def env_check():
    import sys as _s, sunpy, reproject, astropy, numpy, scipy, PIL
    got = {'python': '.'.join(map(str, _s.version_info[:2])), 'sunpy': sunpy.__version__, 'reproject': reproject.__version__, 'astropy': astropy.__version__,
           'numpy': numpy.__version__, 'scipy': scipy.__version__, 'Pillow': PIL.__version__}
    if got != ENV:
        refuse(f'environment {got} is not the pinned {ENV}')
    return got


def build(src, pins=None, expect=None, want_rgb=False):
    pins = PINS if pins is None else pins
    expect = EXPECT if expect is None else expect
    warnings.filterwarnings('ignore')
    import numpy as np, astropy.units as u
    from astropy.coordinates import SkyCoord
    from astropy.io import fits
    from astropy.wcs import WCS
    import sunpy.map
    from sunpy.coordinates import frames
    from PIL import Image
    env = env_check()
    for f, want in pins.items():
        p = src / f
        if not p.exists():
            refuse(f'missing input {f}')
        got = hashlib.sha256(p.read_bytes()).hexdigest()
        if got != want:
            refuse(f'{f} sha256 {got} is not the pinned value')
    rsun = 695700 * u.km
    res = 360 / W
    maps, inputs = [], {}
    for f in pins:
        exp = expect.get(f)
        if exp is None:
            refuse(f'{f} has no processing entry')
        hl = fits.open(src / f)
        hdr = hl[1].header if len(hl) > 1 and hl[0].data is None else hl[0].header
        for k, v in exp['header'].items():
            if hdr.get(k) != v:
                refuse(f'{f} header {k}={hdr.get(k)!r}, expected {v!r}')
        m = sunpy.map.Map(src / f)
        m.meta['rsun_ref'] = rsun.to_value(u.m)
        raw = np.asarray(m.data, dtype=float)
        expt = float(hdr['EXPTIME'])
        if exp['kind'] == 'EUVI':
            bias = float(hdr['BIASMEAN']); d = (raw - bias) / expt
        elif exp['kind'] == 'AIA':
            bias = 0.0; d = raw / expt
        else:
            refuse(f'unknown processing kind for {f}')
        m2 = sunpy.map.Map(d, m.meta)
        obs = m2.observer_coordinate.transform_to(frames.HeliographicCarrington(observer='self', obstime=m2.date))
        maps.append((f, m2, obs, exp['code']))
        inputs[f] = {'sha256': pins[f], 'bytes': (src / f).stat().st_size, 'archive_url': exp['archive'], 'instrument': f'{m.observatory} {m.instrument}',
                     'wavelength_A': int(exp['header']['WAVELNTH']), 'date_obs': m.date.isot, 'exptime_s': expt, 'bias_DN': bias,
                     'processing': '(DN - BIASMEAN) / EXPTIME' if exp['kind'] == 'EUVI' else 'DN / EXPTIME',
                     'observer_carrington_lon_deg': round(float(obs.lon.wrap_at(360 * u.deg).deg), 3), 'observer_lat_deg': round(float(obs.lat.deg), 3)}
    hdrw = sunpy.map.make_fitswcs_header((H, W), SkyCoord(180 * u.deg, 0 * u.deg, frame=frames.HeliographicCarrington(observer='earth', obstime=maps[0][1].date, rsun=rsun)),
                                         scale=[res, res] * u.deg / u.pix, projection_code='CAR')
    hdrw['crpix1'] = (W + 1) / 2; hdrw['crpix2'] = (H + 1) / 2
    wcs = WCS(hdrw)
    lon = (np.arange(W) + 0.5) * res; lat = -90 + (np.arange(H) + 0.5) * res
    LON, LAT = np.meshgrid(np.deg2rad(lon), np.deg2rad(lat))
    stack, mus = [], []
    for f, m, obs, _ in maps:
        stack.append(np.asarray(m.reproject_to(wcs, algorithm='interpolation').data, dtype=float))
        olon, olat = np.deg2rad(obs.lon.deg), np.deg2rad(obs.lat.deg)
        mus.append(np.sin(LAT) * np.sin(olat) + np.cos(LAT) * np.cos(olat) * np.cos(LON - olon))
    stack, mus = np.array(stack), np.array(mus)
    ok = np.isfinite(stack) & (mus >= MU_MIN)
    best = np.where(ok, mus, -9).argmax(0); cov = ok.any(0)
    scale = np.ones(3)
    for k in (1, 2):
        both = ok[0] & ok[k]
        scale[k] = float(np.median(stack[0][both] / stack[k][both]))
    norm = np.choose(best, stack * scale[:, None, None])
    v = np.log10(np.clip(norm, 1e-3, None))
    lo, hi = np.percentile(v[cov], [1, 99.7])
    g = np.clip((v - lo) / (hi - lo), 0, 1)
    rgb = np.zeros((H, W, 3), np.uint8)
    rgb[..., 0] = (g * 255).astype(np.uint8); rgb[..., 1] = (g * 200).astype(np.uint8); rgb[..., 2] = (g * 120).astype(np.uint8)
    rgb[~cov] = PLAIN
    codes = np.array([c for *_, c in maps], np.uint8)
    mask = np.where(cov, codes[best], 0).astype(np.uint8)
    jb = io.BytesIO(); Image.fromarray(rgb[::-1]).save(jb, 'JPEG', quality=88)   # Pillow defaults otherwise, as the reviewed examples
    mb = io.BytesIO(); Image.fromarray(mask[::-1], mode='L').save(mb, 'PNG', optimize=False, compress_level=9)
    # output checks: the mask is categorical and its gaps are exactly the geometric non-coverage
    check_mask(mb.getvalue(), ((mus >= MU_MIN) & np.isfinite(stack)).any(0))
    area = np.cos(LAT); area /= area.sum()
    src_json = {
        'schema': 1, 'kind': 'sun-reference', 'title': 'Reference Sun — observed composite (EUV, 1 June 2012)',
        'label': 'Reference composite — not the Sun now',
        'texture': {'file': OUT_JPG, 'w': W, 'h': H, 'sha256': hashlib.sha256(jb.getvalue()).hexdigest(), 'bytes': len(jb.getvalue()),
                    'projection': 'plate carree; column i centre = Carrington longitude (i + 0.5) * 360/2048, increasing to solar west; row 0 = north',
                    'plain_rgb': list(PLAIN)},
        'mask': {'file': OUT_MASK, 'w': W, 'h': H, 'sha256': hashlib.sha256(mb.getvalue()).hexdigest(), 'bytes': len(mb.getvalue()),
                 'values': {'0': 'unsampled (not seen by any of the three images at mu >= 0.25)', '1': 'SDO/AIA 193 A', '2': 'STEREO-A/EUVI 195 A', '3': 'STEREO-B/EUVI 195 A'}},
        'inputs': inputs,
        'time': {'convention': 'DATE-OBS of each file', 'first': min(i['date_obs'] for i in inputs.values()), 'last': max(i['date_obs'] for i in inputs.values()), 'span_s': 38.39},
        'earth_view': {'carrington_lon_deg': inputs['AIA20120601_0006_0193.fits']['observer_carrington_lon_deg'], 'lat_deg': -0.64,
                       'note': 'SDO (near Earth) disc centre at 00:06 UTC; latitude = Earth B0 on that date (page computes it with sunB0)'},
        'method': {'sphere_km': 695700, 'mu_min': MU_MIN, 'selection': 'largest mu per pixel; no blending; no filling',
                   'brightness': {'choice': 'D3a ex2: disclosed visual normalisation', 'euvi_scale_to_aia': {'EUVI-A': round(float(scale[1]), 6), 'EUVI-B': round(float(scale[2]), 6)},
                                  'stretch': 'log10, 1st..99.7th percentile of sampled pixels', 'false_colour': 'copper (r, 0.78 r, 0.47 r)',
                                  'note': 'visual processing, not cross-calibration; no brightness or temperature is read from these pixels'},
                   'calibration': 'EUVI level 0.5 with BIASMEAN removed and divided by exposure (no flat field, vignetting or degradation correction; secchi_prep not used); AIA synoptic level 1.5 divided by exposure',
                   'evidence': 'docs/research/sun-a/step2/assess_sun_a_4.py and assess_sun_a_4.out.json; docs/concepts/SUN-STEP2-VALIDATION-AND-PROPOSAL.md rev 2'},
        'coverage': {'sphere_pct': round(100 * float(area[cov].sum()), 2), 'by_source_pct': {str(c): round(100 * float(area[cov & (codes[best] == c)].sum()), 2) for c in (1, 2, 3)}},
        'credits': ['Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.',
                    'Courtesy of STEREO/SECCHI consortium. The SECCHI data are produced by an international consortium of the NRL, LMSAL and NASA GSFC (USA), RAL and University of Birmingham (UK), MPS (Germany), CSL (Belgium), and IOTA and IAS (France).'],
        'environment': env,
        'builder': 'phase1/sunref/build_sun_reference_2012.py',
    }
    sj = (json.dumps(src_json, indent=1, ensure_ascii=False) + '\n').encode()
    files = {OUT_JPG: jb.getvalue(), OUT_MASK: mb.getvalue(), OUT_SRC: sj}
    return (files, rgb) if want_rgb else files


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    files = build(src)
    if '--check' in sys.argv[3:]:
        bad = [n for n, b in files.items() if not (out / n).exists() or (out / n).read_bytes() != b]
        print('check: ' + ('OK, ' + ', '.join(f'{n} {len(b)} B' for n, b in files.items()) if not bad else 'DIFFERS: ' + ', '.join(bad)))
        sys.exit(1 if bad else 0)
    out.mkdir(parents=True, exist_ok=True)
    for n, b in files.items():
        (out / n).write_bytes(b)
        print(n, len(b), hashlib.sha256(b).hexdigest())
