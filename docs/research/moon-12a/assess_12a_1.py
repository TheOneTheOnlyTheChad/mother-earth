"""Moon item 12a (higher-resolution LOLA grids): what extra height detail exists between the current layer's scale and
scales the globe could show. Docs only; reuses retained sources; nothing is served.

Inputs (hash-pinned):
  ldem_75s_240m.img   LOLA LDEM_75S_240M (retained for LAMP D6; Mac _source-data/moon-lro-science-lamp/),
                      3812 x 3812 int16 LE, 0.5 m per unit, 240 m polar stereographic, 75-90 S
  ldem4-m-R1.i16.gz   the live height layer's grid (repo assets/moon/lola/), int16 LE whole metres, 720 x 1440, 0.25 deg

Usage: python3 -I assess_12a_1.py <ldem_75s_240m.img> <ldem4-m-R1.i16.gz> <output json>

Method (a scale proxy, stated as such): over the 240 m DEM's valid area between 76 and 88 S, block-mean the heights
to k x k blocks (k = 4, 8, 16, 32: 0.96, 1.92, 3.84, 7.68 km), and measure what each finer field adds over the
7.68 km field (the scale of the live 0.25 deg layer at the equator; the live cells shrink east-west toward the
poles, so this proxy is about north-south detail). Reported: RMS and 99th percentile of the height difference, the
share of 7.68 km blocks whose internal relief (max - min of the finer field) exceeds 100 m and 500 m, and slope
statistics at each scale. Polar stereographic blocks are not equirectangular cells; this measures how much relief
lives between the scales, not what a re-gridded LDEM_16 would contain pixel by pixel.
Also: the live grid's own neighbour-difference statistics, as the baseline at 0.25 deg.
"""
import gzip, hashlib, json, sys
import numpy as np

DEM, L4, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def fail(m):
    sys.exit('FAIL (closed): ' + m)
b = open(DEM, 'rb').read()
if len(b) != 3812 * 3812 * 2 or hashlib.sha256(b).hexdigest() != 'd031efe2611b17dfbf3c158f5e15dc04cd5719349dcbf6384bb21fd97697c490':
    fail('ldem_75s_240m.img')
g = open(L4, 'rb').read()
if hashlib.sha256(g).hexdigest() != 'af4450019840918da4a62812f4969ad07a0c77bf3f878ef59ca7e8961cc7d43d':
    fail('ldem4-m-R1.i16.gz')
N, SD, R = 3812, 240.0, 1737400.0
H = np.frombuffer(b, '<i2').reshape(N, N).astype(np.float64) * 0.5
# latitude of each DEM pixel centre (documented south transform: Px = (I - N/2 - 0.5) * 240, Py = -(J - N/2 - 0.5) * 240, 1-based)
i = np.arange(1, N + 1, dtype=np.float64)
PX = (i - N / 2 - 0.5) * SD
PY = -(i - N / 2 - 0.5) * SD
XX, YY = np.meshgrid(PX, PY)
LAT = -90 + np.degrees(2 * np.arctan(np.hypot(XX, YY) / (2 * R)))
band = (LAT <= -76) & (LAT >= -88)
out = {'inputs': {'ldem_75s_240m.img': 'd031efe2…c490 (full sha256 pinned in the script)', 'ldem4-m-R1.i16.gz': 'af445001…d43d'}}

def blockmean(a, k):
    n = (a.shape[0] // k) * k
    return a[:n, :n].reshape(n // k, k, n // k, k).mean((1, 3))
def blockrange(a, k):
    n = (a.shape[0] // k) * k
    v = a[:n, :n].reshape(n // k, k, n // k, k)
    return v.max((1, 3)) - v.min((1, 3))
def slope_deg(a, step):
    gy, gx = np.gradient(a, step)
    return np.degrees(np.arctan(np.hypot(gx, gy)))

K = [1, 4, 8, 16, 32]
base_k = 32
n32 = (N // base_k) * base_k
coarse = blockmean(H, base_k)                       # 7.68 km
bandc = blockmean(band.astype(float), base_k) == 1   # blocks wholly inside the band
res = {}
for k in K:
    Hc = H[:n32, :n32]                            # crop to whole 7.68 km blocks so every scale shares one grid
    f = blockmean(Hc, k) if k > 1 else Hc
    rep = base_k // k
    up = np.repeat(np.repeat(coarse, rep, 0), rep, 1)[:f.shape[0], :f.shape[1]]
    m = np.repeat(np.repeat(bandc, rep, 0), rep, 1)[:f.shape[0], :f.shape[1]]
    d = (f - up)[m]
    rng = blockrange(f, rep)[bandc] if rep > 1 else np.zeros(int(bandc.sum()))
    sl = slope_deg(f, SD * k)[m]
    res[f'{k * 0.24:.2f} km (k={k})'] = {
        'rms_added_over_7.68km_m': round(float(np.sqrt((d ** 2).mean())), 1),
        'p99_abs_added_m': round(float(np.percentile(np.abs(d), 99)), 1),
        'share_of_7.68km_blocks_with_internal_relief_gt_100m': round(float((rng > 100).mean()), 4),
        'share_gt_500m': round(float((rng > 500).mean()), 4),
        'slope_deg_median': round(float(np.median(sl)), 2), 'slope_deg_p95': round(float(np.percentile(sl, 95)), 2),
        'slope_share_gt_10deg': round(float((sl > 10).mean()), 4),
    }
out['proxy_76_88S'] = {'blocks_7.68km_in_band': int(bandc.sum()), 'by_scale': res}

# the live 0.25 deg grid: neighbour differences as its own detail baseline
v = np.frombuffer(gzip.decompress(g), '<i2').reshape(720, 1440).astype(np.float64)
ok = v != -32768
dx = np.abs(np.diff(v, axis=1))[ok[:, 1:] & ok[:, :-1]]
dy = np.abs(np.diff(v, axis=0))[ok[1:, :] & ok[:-1, :]]
out['live_grid_0.25deg'] = {'cells': int(ok.sum()), 'neighbour_abs_diff_m_median': float(np.median(np.r_[dx, dy])),
                            'p95': float(np.percentile(np.r_[dx, dy], 95)), 'gzip_bytes': len(g), 'raw_bytes': 720 * 1440 * 2,
                            'gzip_ratio': round(len(g) / (720 * 1440 * 2), 4)}
# estimated served sizes at finer grids, same int16 whole-metre encoding, scaled by the live grid's gzip ratio
# (an estimate: finer grids are smoother pixel to pixel and usually compress better)
r = len(g) / (720 * 1440 * 2)
est = {}
for ppd in (8, 16, 64):
    raw = 180 * ppd * 360 * ppd * 2
    est[f'{ppd} ppd'] = {'raw_bytes': raw, 'estimated_gzip_bytes_at_live_ratio': int(raw * r)}
out['estimated_global_sizes'] = est
json.dump(out, open(OUT, 'w'), indent=1)
print(json.dumps(out, indent=1))
