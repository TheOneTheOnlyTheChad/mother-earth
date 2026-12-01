"""Sun additions C: one dated WISPR inner-camera still for sun.html ("What Parker saw").
Brief: docs/concepts/SUN-ADDITIONS-AC-IMPLEMENTATION-BRIEF.md (C); assessment rev 2 §3; GPT reviews 30 Nov 2026.
Input (pinned by sha256; retained on Chad's Mac in _source-data/sun-additions-c/):
  psp_L3_wispr_20241224T115014_V1_1211.fits  from NASA's Solar Data Analysis Center (SDAC),
  https://vso1.nascom.nasa.gov/data/psp/wispr/L3/orbit22/inner/20241224/
  Chad's choice (30 Nov 2026), replacing gate G1: use this pinned NASA SDAC release input; equivalence to NRL's current release is
  UNVERIFIED (NRL's release folder could not be read from his network). The still is never called "latest".
Processing (ours, for display only; no brightness readout is offered):
  finite non-zero pixels -> 1st..99.5th percentile stretch -> square root -> 8-bit; non-finite and exact-zero pixels black (counted);
  rows flipped so FITS row 1 is at the bottom; no rotation or resampling. The direction of projected solar north at the IMAGE CENTRE and the
  Sun-centre pixel are computed from the file's own WCS (HPLN-ZPN/HPLT-ZPN, PC, PV2_0..5) and stored for the page's arrow and label.
Pinned environment (checked at start): astropy 8.0.3, numpy 2.5.3, Pillow 12.3.0 (libwebp 1.6.0).
Outputs: assets/sun/wispr/wispr-inner-20241224T115047.webp (quality 82) and wispr-inner-20241224T115047.json (sidecar).
Usage: python3 build_wispr_still.py FITS OUT_DIR [--check]   (--check: sidecar bytes equal; WebP bytes equal, else decoded pixels equal)
"""
import hashlib, io, json, math, sys, warnings
from pathlib import Path

PIN = 'c076f062427580c0872eb2a0144f7c736d79ab94e4568403c1539c046a4a2794'
NAME = 'psp_L3_wispr_20241224T115014_V1_1211.fits'
STEM = 'wispr-inner-20241224T115047'
ENV = {'astropy': '8.0.3', 'numpy': '2.5.3', 'Pillow': '12.3.0', 'libwebp': '1.6.0'}
EXPECT = {'LEVEL': 'L3', 'DETECTOR': 1, 'OBJECT': 'InnerFFV', 'VERSION': 1, 'VERS_CAL': '20240215', 'BUNIT': 'MSB',
          'DATE-OBS': '2024-12-24T11:50:29.843', 'DATE-AVG': '2024-12-24T11:50:47.507', 'DATE-END': '2024-12-24T11:51:05.172',
          'NAXIS1': 960, 'NAXIS2': 1024, 'CTYPE1': 'HPLN-ZPN', 'CTYPE2': 'HPLT-ZPN'}
L3_STEPS = ['L3 file processed with WISPR_mk_L3.pro 3.0', 'Grand Minimum Model ( 0.10 perc.) created from Orbits: 020-021-022-',
            'Image brightness corrected by (S/C distance)^2.3, normalized at 0.200 AU', 'Remnant Bias: Correction applied.']
P_LO, P_HI, QUALITY = 1.0, 99.5, 82


def refuse(msg):
    sys.exit('refused: ' + msg)


def env_check():
    import astropy, numpy, PIL
    from PIL import features
    got = {'astropy': astropy.__version__, 'numpy': numpy.__version__, 'Pillow': PIL.__version__, 'libwebp': features.version('webp')}
    if got != ENV:
        refuse(f'environment {got} is not the pinned {ENV}')


def build(fits_path, pin=PIN, expect=None):
    env_check()
    import numpy as np
    from astropy.io import fits
    from astropy.wcs import WCS
    from PIL import Image
    expect = EXPECT if expect is None else expect
    raw = Path(fits_path).read_bytes()
    got = hashlib.sha256(raw).hexdigest()
    if got != pin:
        refuse(f'input sha256 {got} is not the pinned value')
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        hdul = fits.open(io.BytesIO(raw))
        h = hdul[0].header
        a = np.array(hdul[0].data, dtype=np.float64)
    for k, v in expect.items():
        if h.get(k) != v:
            refuse(f'header {k} is {h.get(k)!r}, expected {v!r}')
    hist = [str(x).strip() for x in h.get('HISTORY', [])]
    missing = [s for s in L3_STEPS if s not in hist]
    if missing:
        refuse(f'L3 processing steps missing from HISTORY: {missing}')
    if a.shape != (h['NAXIS2'], h['NAXIS1']):
        refuse(f'image shape {a.shape} does not match the header')
    good = np.isfinite(a) & (a != 0)
    lo, hi = np.percentile(a[good], [P_LO, P_HI])
    if not (hi > lo):
        refuse('degenerate stretch')
    im = np.clip((a - lo) / (hi - lo), 0, 1) ** 0.5
    im[~good] = 0
    px = np.flipud(np.round(im * 255).astype(np.uint8))          # FITS row 1 at the bottom
    buf = io.BytesIO()
    Image.fromarray(px, mode='L').save(buf, format='WEBP', quality=QUALITY, method=6)
    webp = buf.getvalue()
    # orientation from the WCS, evaluated at the image centre
    with warnings.catch_warnings():
        warnings.simplefilter('ignore')
        w = WCS(h)
    ny, nx = a.shape
    cx, cy = (nx - 1) / 2, (ny - 1) / 2
    lon, lat = w.wcs_pix2world([[cx, cy]], 0)[0]
    p0 = w.wcs_world2pix([[lon, lat]], 0)[0]
    pn = w.wcs_world2pix([[lon, lat + 0.5]], 0)[0]
    pw = w.wcs_world2pix([[lon + 0.5, lat]], 0)[0]
    dn, dw = pn - p0, pw - p0
    north_deg = math.degrees(math.atan2(dn[0], dn[1]))            # from screen-up, + = clockwise (screen-up = +FITS y after the flip)
    mirrored = (dn[0] * dw[1] - dn[1] * dw[0]) > 0                 # west clockwise of north on screen = not mirrored
    sun = w.wcs_world2pix([[0.0, 0.0]], 0)[0]
    side = {'left': sun[0] < 0, 'right': sun[0] > nx - 1}
    side = 'left' if side['left'] else 'right' if side['right'] else 'inside'
    side_row = (ny - 1) - sun[1]                                   # display row (top = 0)
    doc = {
        'schema': 1, 'kind': 'wispr-still',
        'title': 'What Parker saw',
        'camera': 'WISPR inner camera (InnerFFV, DETECTOR=1)', 'level': 'L3', 'bunit': 'MSB', 'version': 1, 'vers_cal': '20240215',
        'date_obs': EXPECT['DATE-OBS'] + 'Z', 'date_avg': EXPECT['DATE-AVG'] + 'Z', 'date_end': EXPECT['DATE-END'] + 'Z',
        'source': {'file': NAME, 'sha256': PIN, 'bytes': len(raw), 'archive': 'NASA Solar Data Analysis Center (SDAC)',
                   'url': 'https://vso1.nascom.nasa.gov/data/psp/wispr/L3/orbit22/inner/20241224/' + NAME,
                   'product_doi': '10.48322/4hzk-mn18', 'licence': 'https://www.usa.gov/government-works (NASA product record, read 30 Nov 2026)',
                   'release_note': 'Pinned NASA SDAC release input chosen by Chad (30 Nov 2026); equivalence to NRL\'s current release is unverified.'},
        'provider_processing': hist,
        'display_processing': {'stretch': f'{P_LO}th-{P_HI}th percentile of finite non-zero pixels, then square root, then 8-bit',
                               'percentile_values_msb': [float(f'{lo:.6e}'), float(f'{hi:.6e}')],
                               'black_pixels_nonfinite_or_zero': int((~good).sum()),
                               'orientation': 'rows flipped: FITS row 1 at the bottom; no rotation, no resampling',
                               'encoder': f'WebP quality {QUALITY}, method 6 (Pillow {ENV["Pillow"]}, libwebp {ENV["libwebp"]})'},
        'north_at_centre_deg_from_up': round(north_deg, 2), 'north_note': 'projected solar north (+HPLT) at the image centre; + = clockwise',
        'mirrored': bool(mirrored), 'sun_side': side, 'sun_row_from_top': round(float(side_row), 1),
        'sun_centre_fits_px': [round(float(sun[0]), 1), round(float(sun[1]), 1)],
        'width': int(nx), 'height': int(ny),
        'image': f'assets/sun/wispr/{STEM}.webp', 'image_bytes': len(webp), 'image_sha256': hashlib.sha256(webp).hexdigest(),
        'credit': 'NASA/NRL/JHUAPL · display processing: Mother Earth',
        'references': ['WISPR L3 data, DOI 10.48322/4hzk-mn18', 'Vourlidas et al. (2016), Space Sci. Rev. 204, doi:10.1007/s11214-014-0114-y',
                       'Hess et al. (2021), Solar Phys., doi:10.1007/s11207-021-01847-9'],
        'builder': 'phase1/sunref/build_wispr_still.py',
    }
    side_json = (json.dumps(doc, indent=1, ensure_ascii=False) + '\n').encode()
    return webp, side_json, px


def decode(b):
    import numpy as np
    from PIL import Image
    return np.array(Image.open(io.BytesIO(b)).convert('L'))


if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    webp, side, px = build(sys.argv[1])
    out = Path(sys.argv[2])
    w_p, s_p = out / (STEM + '.webp'), out / (STEM + '.json')
    if '--check' in sys.argv[3:]:
        import numpy as np
        have_w, have_s = w_p.read_bytes(), s_p.read_bytes()
        same_s = have_s == side
        same_w = have_w == webp or np.array_equal(decode(have_w), decode(webp))
        print('check: sidecar ' + ('OK' if same_s else 'DIFFERS') + ', image ' + ('OK (bytes)' if have_w == webp else 'OK (decoded pixels)' if same_w else 'DIFFERS'))
        sys.exit(0 if same_s and same_w else 1)
    out.mkdir(parents=True, exist_ok=True)
    w_p.write_bytes(webp); s_p.write_bytes(side)
    print(w_p, len(webp), hashlib.sha256(webp).hexdigest()); print(s_p, len(side), hashlib.sha256(side).hexdigest())
