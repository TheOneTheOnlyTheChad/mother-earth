"""Sun spec assessment A, step 1: can three archived, near-simultaneous EUV images (1 June 2012) make an honest
all-longitude reference map? Docs-only evidence; nothing here is a page asset.

Inputs (retained, sha256 checked first): sunpy's published sample files
  AIA20120601_000007_0193_lowres.fits  (SDO/AIA 193, binned by sunpy to 1024 px)
  20120601_000530_n4eua.fits            (STEREO-A/EUVI 195)
  20120601_000530_n4eub.fits            (STEREO-B/EUVI 195)
Method: each image reprojected (reproject.reproject_interp, via sunpy) onto one Carrington longitude/latitude grid
(plate carree, 0.25 deg); a pixel is usable from an image only where mu = cos(angle from that observer's disc centre)
>= MU_MIN. Per output pixel the image with the largest mu is chosen (no blending). Nothing is filled: pixels no image
sees stay empty. Intensity: instruments differ (AIA DN/s vs EUVI DN); the overlap ratios are MEASURED and reported, and
the preview applies one per-image scale (median ratio in the overlap) only to show what the seams would look like.

Usage: python3 assess_sun_a_1.py SRC_DIR OUT_DIR
"""
import hashlib, json, sys, warnings
from pathlib import Path
import numpy as np
import astropy.units as u
from astropy.coordinates import SkyCoord
from astropy.wcs import WCS
import sunpy.map
from sunpy.coordinates import frames

warnings.filterwarnings('ignore')
SRC, OUT = Path(sys.argv[1]), Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True)
PINS = {
    'AIA20120601_000007_0193_lowres.fits': 'cab4f6d3014b4d02bebf79ada2edd9884433a2ec30a656122d1d5f2c22a41ce8',
    '20120601_000530_n4eua.fits': 'a68d03c62ac8a3ee42612b368c519a7dfc5b43f743274d1004d4814fb64095e3',
    '20120601_000530_n4eub.fits': '7030b57c4dc7ec7f1782fd26dbaff78765e8bbb4c9a811dee10b6cfcc24df525',
}
MU_MIN = 0.25          # about 75.5 deg from disc centre; tested again at 0.1 and 0.4 below
RSUN = 695700 * u.km   # IAU 2015 nominal; same value sun.html cites
RES = 0.25             # degrees per output pixel
W, H = int(360 / RES), int(180 / RES)
rep = {'inputs': {}, 'grid': {'projection': 'plate carree (CAR), Carrington longitude 0..360 east, latitude -90..90', 'deg_per_px': RES, 'w': W, 'h': H}}

for f, want in PINS.items():
    got = hashlib.sha256((SRC / f).read_bytes()).hexdigest()
    assert got == want, (f, got)

maps = []
for f in PINS:
    m = sunpy.map.Map(SRC / f)
    m.meta['rsun_ref'] = RSUN.to_value(u.m)   # one radius for all three (the sunpy mosaic example does the same)
    obs = m.observer_coordinate.transform_to(frames.HeliographicCarrington(observer='self', obstime=m.date))
    st = m.observer_coordinate.transform_to(frames.HeliographicStonyhurst(obstime=m.date))
    rep['inputs'][f] = {'bytes': (SRC / f).stat().st_size, 'sha256': PINS[f], 'instrument': f'{m.observatory} {m.instrument}',
                        'wavelength': str(m.wavelength), 'date_obs': m.date.isot, 'exposure_s': float(m.exposure_time.to_value(u.s)) if m.exposure_time is not None else None,
                        'unit': str(m.unit), 'pixels': list(m.data.shape[::-1]), 'arcsec_per_px': [float(m.scale.axis1.value), float(m.scale.axis2.value)],
                        'observer_stonyhurst_lon_deg': round(float(st.lon.to_value(u.deg)), 3), 'observer_lat_deg': round(float(st.lat.to_value(u.deg)), 3),
                        'observer_carrington_lon_deg': round(float(obs.lon.wrap_at(360 * u.deg).to_value(u.deg)), 3), 'observer_dist_au': round(float(st.radius.to_value(u.AU)), 4)}
    maps.append((f, m, obs))

ref_time = maps[0][1].date
hdr = sunpy.map.make_fitswcs_header((H, W), SkyCoord(180 * u.deg, 0 * u.deg, frame=frames.HeliographicCarrington(observer='earth', obstime=ref_time, rsun=RSUN)),
                                     scale=[RES, RES] * u.deg / u.pix, projection_code='CAR')
hdr['crpix1'] = (W + 1) / 2; hdr['crpix2'] = (H + 1) / 2
out_wcs = WCS(hdr)
lon = (np.arange(W) + 0.5) * RES; lat = -90 + (np.arange(H) + 0.5) * RES
LON, LAT = np.meshgrid(np.deg2rad(lon), np.deg2rad(lat))
area = np.cos(LAT); area /= area.sum()

stack, mus = [], []
for f, m, obs in maps:
    rp = m.reproject_to(out_wcs, algorithm='interpolation')
    d = np.asarray(rp.data, dtype=float)
    olon, olat = np.deg2rad(obs.lon.to_value(u.deg)), np.deg2rad(obs.lat.to_value(u.deg))
    mu = np.sin(LAT) * np.sin(olat) + np.cos(LAT) * np.cos(olat) * np.cos(LON - olon)
    stack.append(d); mus.append(mu)
stack, mus = np.array(stack), np.array(mus)
finite = np.isfinite(stack)

def combine(mu_min):
    ok = finite & (mus >= mu_min)
    best = np.where(ok, mus, -9).argmax(0)
    covered = ok.any(0)
    return best, covered, ok

res = {}
for mm in (0.1, 0.25, 0.4):
    best, cov, ok = combine(mm)
    rows_cov = cov.mean(1)
    eq = H // 2; n_i = eq; s_i = eq - 1      # contiguous band of fully covered rows, walking out from the equator
    while n_i + 1 < H and rows_cov[n_i + 1] == 1.0: n_i += 1
    while s_i - 1 >= 0 and rows_cov[s_i - 1] == 1.0: s_i -= 1
    north, south = float(lat[n_i]), float(lat[s_i])
    res[f'mu>={mm}'] = {'angle_from_disc_centre_max_deg': round(float(np.degrees(np.arccos(mm))), 1),
                        'sphere_covered_area_pct': round(100 * float(area[cov].sum()), 2),
                        'all_longitudes_seen_between_lat': [south, north],
                        'pixels_by_source_area_pct': {maps[k][0]: round(100 * float(area[cov & (best == k)].sum()), 2) for k in range(3)},
                        'overlap_two_or_more_area_pct': round(100 * float(area[ok.sum(0) >= 2].sum()), 2)}
rep['coverage'] = res

best, cov, ok = combine(MU_MIN)
ratios = {}
for a in range(3):
    for b in range(a + 1, 3):
        both = ok[a] & ok[b] & (stack[a] > 0) & (stack[b] > 0)
        if both.sum() > 100:
            r = stack[a][both] / stack[b][both]
            ratios[f'{maps[a][0]} / {maps[b][0]}'] = {'pixels': int(both.sum()), 'median': float(np.median(r)), 'p10': float(np.percentile(r, 10)), 'p90': float(np.percentile(r, 90))}
rep['overlap_intensity_ratios'] = ratios

# preview only: scale B and A to AIA by median overlap ratio, log stretch, grey; empty stays a flat checker-free dark grey
scale = np.ones(3)
k_aia = 0
for k in (1, 2):
    key = f'{maps[0][0]} / {maps[k][0]}'
    if key in ratios: scale[k] = ratios[key]['median']
img = np.full((H, W), np.nan)
for k in range(3):
    sel = cov & (best == k)
    img[sel] = stack[k][sel] * scale[k]
v = np.log10(np.clip(img, 1, None)); lo, hi = np.nanpercentile(v, [1, 99.7])
g = np.clip((v - lo) / (hi - lo), 0, 1)
rgb = np.zeros((H, W, 3), np.uint8)
rgb[..., 0] = (g * 255).astype(np.uint8); rgb[..., 1] = (g * 200).astype(np.uint8); rgb[..., 2] = (g * 120).astype(np.uint8)
rgb[~cov] = (38, 43, 51)
from PIL import Image
Image.fromarray(rgb[::-1]).save(OUT / 'preview_mu025_not_for_release.png')
src_img = np.zeros((H, W, 3), np.uint8); cols = [(80, 160, 255), (255, 140, 60), (120, 220, 120)]
for k in range(3): src_img[cov & (best == k)] = cols[k]
Image.fromarray(src_img[::-1]).save(OUT / 'sources_mu025.png')
rep['preview'] = {'note': 'preview only, not a release texture; per-image scale = median overlap ratio to AIA', 'scale': scale.tolist(),
                  'files': {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(OUT.glob('*.png'))}}
times = [maps[k][1].date for k in range(3)]
rep['time_spread_s'] = float(max((t - times[0]).to_value(u.s) for t in times) - min((t - times[0]).to_value(u.s) for t in times))
(OUT / 'assess_sun_a_1.out.json').write_text(json.dumps(rep, indent=1))
print(json.dumps(rep, indent=1))
