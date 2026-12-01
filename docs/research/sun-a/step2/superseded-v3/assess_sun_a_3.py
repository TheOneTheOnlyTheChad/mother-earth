"""Sun step 2, assessment A: the reference map from the intended RELEASE inputs, with gate 1 (orientation and seams)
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

Usage: python3 assess_sun_a_3.py INPUT_DIR OUT_DIR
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

maps = []
for f in list(PINS)[:3]:
    m = sunpy.map.Map(SRC / f)
    m.meta['rsun_ref'] = RSUN.to_value(u.m)
    d = np.asarray(m.data, dtype=float)
    hdr = m.meta
    if 'euvi' in f.lower():
        d = (d - float(hdr['biasmean'])) / float(hdr['exptime'])
        sat = None
    else:
        sat = float(np.mean(np.asarray(m.data) >= 16383))
        d = d / float(hdr['exptime'])
    m2 = sunpy.map.Map(d, m.meta)
    obs = m2.observer_coordinate.transform_to(frames.HeliographicCarrington(observer='self', obstime=m2.date))
    st = m2.observer_coordinate.transform_to(frames.HeliographicStonyhurst(obstime=m2.date))
    rep['inputs'][f] = {'sha256': PINS[f], 'bytes': (SRC / f).stat().st_size, 'instrument': f'{m.observatory} {m.instrument}', 'wavelength': str(m.wavelength),
                        'date_obs': m.date.isot, 'exptime_s': float(hdr['exptime']), 'pixels': list(m.data.shape[::-1]), 'arcsec_per_px': float(m.scale.axis1.value),
                        'observer_carrington_lon': round(float(obs.lon.wrap_at(360 * u.deg).deg), 3), 'observer_lat': round(float(st.lat.deg), 3),
                        'observer_stonyhurst_lon': round(float(st.lon.deg), 3), 'saturated_fraction': sat}
    maps.append((f, m2, obs))
ts = [mm[1].date for mm in maps]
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
ok = np.isfinite(stack) & (mus >= MU_MIN) & (stack > 0)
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
for a, b in [(0, 1), (0, 2), (1, 2)]:
    sel = ok[a] & ok[b] & fin[a] & fin[b] & (np.abs(LAT) < np.deg2rad(60))
    if sel.sum() > 2000:
        rep['gate1_overlap_registration'][f'{maps[a][0]} vs {maps[b][0]}'] = phase_shift(hp[a], hp[b], sel)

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
rep['gate1_noaa_regions_controls'] = [{'region': r['region'], 'as_listed': r['peak_over_band_median_log10'],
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
edge = (np.diff(best, axis=1, prepend=best[:, :1]) != 0) | (np.diff(best, axis=0, prepend=best[:1, :]) != 0)
edge &= cov
e3[ndimage.binary_dilation(edge, iterations=1)] = (90, 200, 255)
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
(OUT / 'assess_sun_a_3.out.json').write_text(json.dumps(rep, indent=1))
print(json.dumps(rep, indent=1))
