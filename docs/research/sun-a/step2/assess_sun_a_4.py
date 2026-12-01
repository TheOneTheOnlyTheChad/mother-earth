"""Sun step 2 rev 2 (answers GPT R1 and R3): replaces assess_sun_a_3.py, whose EUVI bias step never ran because it
chose processing by a file-name test ('euvi' is not in 'n4euA.fts'). Processing is now chosen from a pinned table AND
verified against each file's own header; unknown instruments stop the run; one pixel per image is checked numerically.

Originally: Sun step 2, assessment A: the reference map from the intended RELEASE inputs, with gate 1 (orientation and seams)
checks and the brightness/seam examples for the proposal. Docs-only evidence; nothing here is a page asset.

Release inputs (pinned; fetched from the mission archives 30 Nov 2026, retained on Chad's Mac):
  AIA20120601_0006_0193.fits   JSOC AIA synoptic (level 1.5 from definitive level 1; 1024 px, 2.4"/px; values are
                                DN per original 0.6" pixel, README) - jsoc1.stanford.edu/data/aia/synoptic/2012/06/01/H0000/
  20120601_000530_n4euA.fts    STEREO Science Center SECCHI EUVI-A 195 (level 0.5, secchi_reduce; DN; bias not removed)
  20120601_000530_n4euB.fts    same, EUVI-B          - stereo-ssc.nascom.nasa.gov/data/ins_data/secchi/L0/{a,b}/img/euvi/20120601/
  swpc-srs-153-2012-06-01.txt  NOAA/USAF Solar Region Summary 153 (NCEI archive), for the orientation check

Processing (disclosed, not instrument calibration):
  EUVI: (DN - BIASMEAN) / EXPTIME  -> DN/s.  No flat field, vignetting or degradation correction: those are in the
        SolarSoft IDL routine secchi_prep (level 1), which is not used here.
  AIA:  DN / EXPTIME -> DN/s per original 0.6" pixel (already level 1.5).
Mapping as assess_sun_a_1.py: one adopted sphere (695,700 km) for all three; plate carree Carrington grid; a sample is
accepted where mu >= 0.25; per pixel the largest-mu image; no blending, no filling.

Usage: python3 assess_sun_a_4.py INPUT_DIR OUT_DIR
"""
import hashlib, json, sys, warnings
from pathlib import Path
import numpy as np
import astropy.units as u
from astropy.coordinates import SkyCoord
from astropy.wcs import WCS
import sunpy.map
from sunpy.coordinates import frames
from PIL import Image, ImageDraw
from scipy import ndimage

warnings.filterwarnings('ignore')
SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
PINS = {
    'AIA20120601_0006_0193.fits': '99450a210e1e702d759d3e5d6066ee2443c1c5083534c2800ea68d01b29ade34',
    '20120601_000530_n4euA.fts': '78e221759c5e70203cfe7c7d0b67e3c2d34ad368211cb8ae90f9142d94cbc5a0',
    '20120601_000530_n4euB.fts': '2c6c760f0dbb6a133af5afb05470ce342e93826e62d0e6ed1de9603ccb7d35bf',
    'swpc-srs-153-2012-06-01.txt': '551bc4e96167ebe20a90853b4583c9941c38ff583fe37cb681b04dbc3933ed0f',
}
for f, want in PINS.items():
    got = hashlib.sha256((SRC / f).read_bytes()).hexdigest()
    if got != want:
        sys.exit(f'refused: {f} sha256 {got}')

RSUN = 695700 * u.km
MU_MIN = 0.25
W, H = 2048, 1024                      # the texture size a page would use
RES = 360 / W                          # 0.17578125 deg per pixel
rep = {'inputs': {}, 'grid': {'projection': 'plate carree, Carrington longitude 0..360, latitude -90..90', 'w': W, 'h': H, 'deg_per_px': RES},
       'processing': {'EUVI': '(DN - BIASMEAN) / EXPTIME, DN/s; no flat/vignetting/degradation (secchi_prep not used)',
                      'AIA': 'DN / EXPTIME, DN/s per original 0.6 arcsec pixel (synoptic level 1.5)'}}

# pinned processing table; each entry must also match the file's own header, or the run stops
EXPECT = {
    'AIA20120601_0006_0193.fits': {'kind': 'AIA', 'header': {'TELESCOP': 'SDO/AIA', 'WAVELNTH': 193}},
    '20120601_000530_n4euA.fts': {'kind': 'EUVI', 'header': {'INSTRUME': 'SECCHI', 'DETECTOR': 'EUVI', 'OBSRVTRY': 'STEREO_A', 'WAVELNTH': 195}},
    '20120601_000530_n4euB.fts': {'kind': 'EUVI', 'header': {'INSTRUME': 'SECCHI', 'DETECTOR': 'EUVI', 'OBSRVTRY': 'STEREO_B', 'WAVELNTH': 195}},
}
from astropy.io import fits as _fits
maps = []
rep['processing_checks'] = {}
for f in list(PINS)[:3]:
    hl = _fits.open(SRC / f); raw_hdr = hl[1].header if len(hl) > 1 and hl[0].data is None else hl[0].header
    exp = EXPECT.get(f)
    if exp is None:
        sys.exit(f'refused: {f} has no pinned processing entry')
    for k, v in exp['header'].items():
        if raw_hdr.get(k) != v:
            sys.exit(f'refused: {f} header {k}={raw_hdr.get(k)!r}, expected {v!r}')
    m = sunpy.map.Map(SRC / f)
    m.meta['rsun_ref'] = RSUN.to_value(u.m)
    raw = np.asarray(m.data, dtype=float)
    expt = float(raw_hdr['EXPTIME'])
    if exp['kind'] == 'EUVI':
        bias = float(raw_hdr['BIASMEAN'])
        d = (raw - bias) / expt
    elif exp['kind'] == 'AIA':
        bias = 0.0
        d = raw / expt
    else:
        sys.exit(f'refused: unknown processing kind for {f}')
    # numerical check on one fixed on-disc pixel: the processed value must equal (raw - bias) / exposure
    py, px = raw.shape[0] // 2 + 37, raw.shape[1] // 2 - 53
    want = (raw[py, px] - bias) / expt
    assert abs(d[py, px] - want) < 1e-9 * max(1, abs(want)), f
    rep['processing_checks'][f] = {'kind': exp['kind'], 'header_matched': exp['header'], 'pixel': [int(px), int(py)], 'raw_DN': float(raw[py, px]),
                                   'bias_DN': bias, 'exptime_s': expt, 'processed_DN_per_s': float(d[py, px]),
                                   'nonpositive_fraction_on_image': float(np.mean(d <= 0))}
    sat = float(np.mean(raw >= 16383))
    m2 = sunpy.map.Map(d, m.meta)
    obs = m2.observer_coordinate.transform_to(frames.HeliographicCarrington(observer='self', obstime=m2.date))
    st = m2.observer_coordinate.transform_to(frames.HeliographicStonyhurst(obstime=m2.date))
    rep['inputs'][f] = {'sha256': PINS[f], 'bytes': (SRC / f).stat().st_size, 'instrument': f'{m.observatory} {m.instrument}', 'wavelength': str(m.wavelength),
                        'date_obs_DATE-OBS': m.date.isot, 'exptime_s': expt, 'pixels': list(m.data.shape[::-1]), 'arcsec_per_px': float(m.scale.axis1.value),
                        'observer_carrington_lon': round(float(obs.lon.wrap_at(360 * u.deg).deg), 3), 'observer_lat': round(float(st.lat.deg), 3),
                        'observer_stonyhurst_lon': round(float(st.lon.deg), 3), 'raw_at_16383_fraction': sat}
    maps.append((f, m2, obs))
ts = [mm[1].date for mm in maps]
rep['time_convention'] = 'DATE-OBS from each header (AIA T_OBS is 0.5 s later and is not used)'
rep['time_span_s'] = round(float(max((t - ts[0]).to_value(u.s) for t in ts) - min((t - ts[0]).to_value(u.s) for t in ts)), 2)

hdr = sunpy.map.make_fitswcs_header((H, W), SkyCoord(180 * u.deg, 0 * u.deg, frame=frames.HeliographicCarrington(observer='earth', obstime=maps[0][1].date, rsun=RSUN)),
                                     scale=[RES, RES] * u.deg / u.pix, projection_code='CAR')
hdr['crpix1'] = (W + 1) / 2; hdr['crpix2'] = (H + 1) / 2
wcs = WCS(hdr)
lon = (np.arange(W) + 0.5) * RES; lat = -90 + (np.arange(H) + 0.5) * RES
LON, LAT = np.meshgrid(np.deg2rad(lon), np.deg2rad(lat))
area = np.cos(LAT); area /= area.sum()
stack, mus = [], []
for f, m, obs in maps:
    d = np.asarray(m.reproject_to(wcs, algorithm='interpolation').data, dtype=float)
    olon, olat = np.deg2rad(obs.lon.deg), np.deg2rad(obs.lat.deg)
    mus.append(np.sin(LAT) * np.sin(olat) + np.cos(LAT) * np.cos(olat) * np.cos(LON - olon)); stack.append(d)
stack, mus = np.array(stack), np.array(mus)
ok = np.isfinite(stack) & (mus >= MU_MIN)          # geometric selection only; non-positive values are KEPT (shown at the floor)
rep['nonpositive_after_processing'] = {maps[k][0]: int(((stack[k] <= 0) & ok[k]).sum()) for k in range(3)}
best = np.where(ok, mus, -9).argmax(0); cov = ok.any(0)
rep['coverage'] = {'sphere_pct': round(100 * float(area[cov].sum()), 2),
                   'by_source_pct': {maps[k][0]: round(100 * float(area[cov & (best == k)].sum()), 2) for k in range(3)},
                   'overlap_2plus_pct': round(100 * float(area[ok.sum(0) >= 2].sum()), 2)}
bands = [(-90, -80), (-80, -70), (-70, -55), (-55, 55), (55, 70), (70, 80), (80, 90)]
rep['coverage']['bands'] = [{'lat': [a, b], 'pct': round(100 * float(area[cov & ((LAT >= np.deg2rad(a)) & (LAT < np.deg2rad(b)))].sum() / area[(LAT >= np.deg2rad(a)) & (LAT < np.deg2rad(b))].sum()), 2)} for a, b in bands]
eqrow = cov[H // 2 - 1]; src_eq = best[H // 2 - 1]
rep['coverage']['equator_joins_lon'] = [round(float(lon[i]), 2) for i in range(1, W) if src_eq[i] != src_eq[i - 1] and eqrow[i] and eqrow[i - 1]]

# ---- gate 1a: overlap registration (does each pair line up where both see the Sun?) ----
L = np.log10(np.clip(stack, 1e-3, None))
hp = np.array([L[k] - ndimage.gaussian_filter(np.nan_to_num(L[k]), 12) for k in range(3)])
def phase_shift(a, b, sel):
    ys, xs = np.where(sel)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    A = np.where(sel, a, 0)[y0:y1, x0:x1]; B = np.where(sel, b, 0)[y0:y1, x0:x1]
    A = A - A[sel[y0:y1, x0:x1]].mean(); B = B - B[sel[y0:y1, x0:x1]].mean()
    A[~sel[y0:y1, x0:x1]] = 0; B[~sel[y0:y1, x0:x1]] = 0
    F = np.fft.fft2(A) * np.conj(np.fft.fft2(B)); r = np.fft.ifft2(F / (np.abs(F) + 1e-12)).real
    iy, ix = np.unravel_index(r.argmax(), r.shape)
    if iy > r.shape[0] // 2: iy -= r.shape[0]
    if ix > r.shape[1] // 2: ix -= r.shape[1]
    cc = float(np.corrcoef(np.roll(np.roll(A, -iy, 0), -ix, 1)[sel[y0:y1, x0:x1]], B[sel[y0:y1, x0:x1]])[0, 1])
    c0 = float(np.corrcoef(A[sel[y0:y1, x0:x1]], B[sel[y0:y1, x0:x1]])[0, 1])
    return {'dlon_deg': round(ix * RES, 3), 'dlat_deg': round(iy * RES, 3), 'pixels': int(sel.sum()), 'corr_at_zero_shift': round(c0, 3), 'corr_at_best_shift': round(cc, 3)}
rep['gate1_overlap_registration'] = {}
fin = np.isfinite(hp)
# control: shift a copy of AIA's own high-pass map by a known amount and recover it with the same routine.
# Convention: the reported shift is how far image a must move to line up with image b (dlon > 0: a lies east, i.e. at
# smaller Carrington longitude ... as recovered below).
ctrl = []
for kx, ky in [(6, 0), (-9, 3), (0, -4)]:
    b_img = np.roll(np.roll(hp[0], ky, 0), kx, 1)
    sel = ok[0] & fin[0] & np.roll(np.roll(ok[0] & fin[0], ky, 0), kx, 1) & (np.abs(LAT) < np.deg2rad(60))
    r = phase_shift(hp[0], b_img, sel)
    ctrl.append({'applied_px': [kx, ky], 'applied_deg': [round(kx * RES, 3), round(ky * RES, 3)], 'recovered_deg': [r['dlon_deg'], r['dlat_deg']], 'corr_at_best_shift': r['corr_at_best_shift']})
rep['gate1_registration_known_shift_control'] = {'note': 'a copy of the AIA panel moved by a known number of pixels; the routine should return minus that shift if its sign convention is (a moved onto b) = -(b offset)', 'cases': ctrl}
for a, b in [(0, 1), (0, 2), (1, 2)]:
    sel = ok[a] & ok[b] & fin[a] & fin[b] & (np.abs(LAT) < np.deg2rad(60))
    if sel.sum() > 2000:
        rep['gate1_overlap_registration'][f'{maps[a][0]} vs {maps[b][0]}'] = phase_shift(hp[a], hp[b], sel)

# mirror control for the overlaps: reflect each EUVI map east-west about its own observer's central meridian (and AIA's
# about its own) and repeat the overlap correlation. A correctly oriented pair should correlate better than a mirrored one.
def ew_reflect(arr, c_lon):
    j = np.round(((2 * c_lon - lon) % 360) / RES - 0.5).astype(int) % W
    return arr[:, j]
mir = {}
for a, b in [(0, 1), (0, 2), (1, 2)]:
    cb = float(maps[b][2].lon.wrap_at(360 * u.deg).deg)
    hb = ew_reflect(hp[b], cb); okb = ew_reflect(ok[b] & fin[b], cb)
    sel = ok[a] & fin[a] & okb & (np.abs(LAT) < np.deg2rad(60))
    if sel.sum() > 2000:
        r = phase_shift(hp[a], hb, sel)
        mir[f'{maps[a][0]} vs mirrored {maps[b][0]}'] = {'pixels': r['pixels'], 'corr_at_best_shift': r['corr_at_best_shift'], 'best_shift_deg': [r['dlon_deg'], r['dlat_deg']]}
    else:
        mir[f'{maps[a][0]} vs mirrored {maps[b][0]}'] = {'pixels': int(sel.sum()), 'note': 'too little overlap after mirroring'}
rep['gate1_registration_mirror_control'] = mir

# ---- gate 1b: NOAA regions (SRS 153, valid 31 May 24:00 UTC, about 5-6 min before the images) ----
srs = []
sec = None
for line in (SRC / 'swpc-srs-153-2012-06-01.txt').read_text().splitlines():
    if line.startswith('I. '): sec = 'I'
    elif line.startswith('IA.'): sec = 'IA'
    elif line.startswith('II.'): sec = 'II'
    p = line.split()
    if sec in ('I', 'IA') and p and p[0].isdigit() and len(p) >= 3:
        loc = p[1]; la = (1 if loc[0] == 'N' else -1) * int(loc[1:3])
        srs.append({'region': p[0], 'kind': 'spots' if sec == 'I' else 'plage', 'lat': la, 'carr_lon': float(p[2])})
img = np.where(cov, np.choose(best, stack), np.nan)
logi = np.log10(np.clip(img, 1e-3, None)); sm = ndimage.gaussian_filter(np.nan_to_num(logi, nan=np.nanmin(logi)), 3)
res = []
for r in srs:
    ci = int(r['carr_lon'] / RES); cj = int((r['lat'] + 90) / RES); half = int(8 / RES)
    js, je = max(0, cj - half), min(H, cj + half)
    cols = [(ci + k) % W for k in range(-half, half)]
    win = sm[js:je][:, cols]; cwin = cov[js:je][:, cols]
    win = np.where(cwin, win, -np.inf)
    jy, ix = np.unravel_index(np.argmax(win), win.shape)
    plon = lon[cols[ix]]; plat = lat[js + jy]
    bg = np.median(sm[cov & (np.abs(LAT - np.deg2rad(r['lat'])) < np.deg2rad(10))])
    res.append({**r, 'source': maps[int(best[cj, ci])][0] if cov[cj, ci] else None,
                'brightest_within_8deg': {'carr_lon': round(float(plon), 2), 'lat': round(float(plat), 2)},
                'offset_deg': {'dlon': round(float(((plon - r['carr_lon'] + 180) % 360) - 180), 2), 'dlat': round(float(plat - r['lat']), 2)},
                'peak_over_band_median_log10': round(float(win.max() - bg), 3)})
rep['gate1_noaa_regions'] = res
# mirror test: the same search at the mirrored longitude (360 - lon) and flipped latitude should NOT find bright regions as often
def peak_at(lo, la):
    ci = int((lo % 360) / RES); cj = int((la + 90) / RES); half = int(8 / RES)
    js, je = max(0, cj - half), min(H, cj + half); cols = [(ci + k) % W for k in range(-half, half)]
    win = np.where(cov[js:je][:, cols], sm[js:je][:, cols], -np.inf)
    bg = np.median(sm[cov & (np.abs(LAT - np.deg2rad(la)) < np.deg2rad(10))])
    return float(win.max() - bg) if np.isfinite(win.max()) else None
obs_lon = {maps[k][0]: float(maps[k][2].lon.wrap_at(360 * u.deg).deg) for k in range(3)}
def ew_mirror(r):
    c = obs_lon.get(r['source']) if r['source'] else None
    return None if c is None else (2 * c - r['carr_lon']) % 360
rep['gate1_noaa_regions_controls'] = [{'region': r['region'], 'as_listed': r['peak_over_band_median_log10'],
                                       'east_west_mirrored_about_viewing_image_centre': None if ew_mirror(r) is None or peak_at(ew_mirror(r), r['lat']) is None else round(peak_at(ew_mirror(r), r['lat']), 3),
                                       'lat_flipped': None if peak_at(r['carr_lon'], -r['lat']) is None else round(peak_at(r['carr_lon'], -r['lat']), 3),
                                       'lon_plus_180': None if peak_at(r['carr_lon'] + 180, r['lat']) is None else round(peak_at(r['carr_lon'] + 180, r['lat']), 3)} for r in res]

# ---- brightness and seam examples (for the proposal; not release files) ----
def rgb_from(g):
    o = np.zeros((H, W, 3), np.uint8)
    o[..., 0] = (g * 255).astype(np.uint8); o[..., 1] = (g * 200).astype(np.uint8); o[..., 2] = (g * 120).astype(np.uint8)
    o[~cov] = (38, 43, 51); return o
def stretch(v, mask):
    lo, hi = np.nanpercentile(v[mask], [1, 99.7]); return np.clip((v - lo) / (hi - lo), 0, 1)
# (1) each image on its own stretch
g1 = np.zeros((H, W))
for k in range(3):
    s = cov & (best == k)
    g1[s] = stretch(np.log10(np.clip(stack[k], 1e-3, None)), s)[s]
# (2) disclosed visual normalisation: EUVI scaled to AIA by the median overlap ratio, one shared stretch
scale = np.ones(3); ratios = {}
for k in (1, 2):
    both = ok[0] & ok[k]
    q = stack[0][both] / stack[k][both]; scale[k] = float(np.median(q))
    ratios[maps[k][0]] = {'median_AIA_over_EUVI': scale[k], 'p10': float(np.percentile(q, 10)), 'p90': float(np.percentile(q, 90)), 'pixels': int(both.sum())}
norm = np.where(cov, np.choose(best, stack * scale[:, None, None]), np.nan)
g2 = np.where(cov, stretch(np.log10(np.clip(norm, 1e-3, None)), cov), 0)
rep['examples'] = {'normalisation_ratios': ratios}
ex = {'ex1_own_stretch.png': rgb_from(g1), 'ex2_disclosed_normalisation.png': rgb_from(g2)}
# (3) seam lines on (2)
e3 = ex['ex2_disclosed_normalisation.png'].copy()
bx = (best[:, 1:] != best[:, :-1]) & cov[:, 1:] & cov[:, :-1]      # both neighbours sampled -> an instrument join
by = (best[1:, :] != best[:-1, :]) & cov[1:, :] & cov[:-1, :]
edge = np.zeros_like(cov); edge[:, 1:] |= bx; edge[:, :-1] |= bx; edge[1:, :] |= by; edge[:-1, :] |= by
edge &= cov                                                          # clipped to sampled pixels: nothing enters a gap
e3[edge] = (90, 200, 255)
rep['examples_join_pixels'] = int(edge.sum())
ex['ex3_normalisation_with_seam_lines.png'] = e3
# (4) which-spacecraft key
e4 = np.zeros((H, W, 3), np.uint8); e4[~cov] = (38, 43, 51)
for k, c in enumerate([(240, 170, 60), (90, 160, 255), (120, 220, 140)]): e4[cov & (best == k)] = c
ex['ex4_which_spacecraft.png'] = e4
rep['examples']['files'] = {}
import io
for name, arr in ex.items():
    im = Image.fromarray(arr[::-1]); im.save(OUT / name)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=88)
    rep['examples']['files'][name] = {'png_sha256': hashlib.sha256((OUT / name).read_bytes()).hexdigest(), 'jpeg_q88_bytes': len(b.getvalue())}
np.save(OUT / 'source_id_and_mask_2048x1024.npy', np.where(cov, best, -1).astype(np.int8)[::-1])
rep['examples']['source_id_mask'] = {'file': 'source_id_and_mask_2048x1024.npy', 'meaning': '-1 unsampled; 0 AIA; 1 EUVI-A; 2 EUVI-B; row 0 = north',
                                     'sha256': hashlib.sha256((OUT / 'source_id_and_mask_2048x1024.npy').read_bytes()).hexdigest()}
(OUT / 'assess_sun_a_4.out.json').write_text(json.dumps(rep, indent=1))
print(json.dumps(rep, indent=1))
