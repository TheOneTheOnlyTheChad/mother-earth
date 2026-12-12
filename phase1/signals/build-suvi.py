#!/usr/bin/env python3
"""SIGNALS C1 builder: GOES-18 SUVI L2 131 A composites -> display v1 frames and index (private outputs).

Usage (astropy, numpy, Pillow with libwebp):
  python build-suvi.py --fits <dir of the 60 retained FITS> --out <private dir>           build
  python build-suvi.py --fits <dir> --out <private dir> --check                           rebuild in memory, compare byte for byte

Outputs (PRIVATE: never committed, never on the public Pages site):
  <out>/index-R1.json                 schema me-signals-suvi-index-1
  <out>/frames/ci131-HHMM.webp        640 x 640 lossless WebP, pixels identical to C1-SUVI-DISPLAY-v1

The transform is C1-SUVI-DISPLAY-v1, frozen 12 Dec 2026 (Chad's D6 = set maximum; GPT PASS at 52961e2):
valid = finite and > 0; 2 x 2 mean of valid pixels (linear); aperture 1.10 R_sun from DIAM_SUN about CRPIX;
L = 1st percentile and H = maximum of the valid aggregated aperture pixels of all included frames;
t = (log10 x - log10 L) / (log10 H - log10 L) clipped to [0, 1]; 8-bit floor(255 t + 0.5); invalid and outside = 0; north up.
The builder refuses to run unless L and H equal the frozen record and every frame's PNG rendering equals the frozen
PNG manifest, so the served pixels are the reviewed display, byte-for-byte in decoded form.
"""
import argparse, hashlib, io, json, os, re, sys
import numpy as np
from PIL import Image, features

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
EV = os.path.join(ROOT, 'reviews', 'evidence')
FITS_SHA = os.path.join(EV, '2026-12-12-signals-c1-full', 'c1-full-60-sha256.txt')
V1 = os.path.join(EV, '2026-12-12-signals-c1-d6-frozen', 'c1-display-v1-transform.json')
V1_PNG = os.path.join(EV, '2026-12-12-signals-c1-d6-frozen', 'c1-display-v1-frames-png-sha256.txt')
NAME_RE = re.compile(r'^dn_suvi-l2-ci131_g18_s20251111T(\d{4})00Z_e20251111T(\d{4})00Z_v1-0-2\.fits$')
sha = lambda b: hashlib.sha256(b).hexdigest()


class BuildError(Exception):
    pass


def aggregate(d):
    """2 x 2 mean of valid (finite, > 0) pixels in linear units; NaN where a block has none."""
    d = np.asarray(d, dtype=np.float64)
    v = np.isfinite(d) & (d > 0)
    x = np.where(v, d, 0.0)
    h, w = d.shape
    s = x.reshape(h // 2, 2, w // 2, 2).sum((1, 3))
    c = v.reshape(h // 2, 2, w // 2, 2).sum((1, 3))
    m = np.full(s.shape, np.nan)
    k = c > 0
    m[k] = s[k] / c[k]
    return m


def display_range(pop):
    pop = np.asarray(pop, dtype=np.float64)
    if pop.size < 1000:
        raise BuildError('display population has fewer than 1,000 pixels')
    L, H = float(np.percentile(pop, 1)), float(pop.max())
    if not H > L:
        raise BuildError('degenerate display range (H <= L)')
    return L, H


def tone(a, L, H):
    """8-bit tone map; invalid -> 0. Returns (u8, low mask, high mask) with masks over valid pixels."""
    a = np.asarray(a, dtype=np.float64)
    ok = np.isfinite(a) & (a > 0)
    t = np.clip((np.log10(np.where(ok, a, L)) - np.log10(L)) / (np.log10(H) - np.log10(L)), 0, 1)
    u = np.floor(255 * t + 0.5).astype(np.uint8)
    u[~ok] = 0
    return u, ok & (a <= L), ok & (a >= H)


def read_fits(path):
    from astropy.io import fits
    with fits.open(path, checksum=True) as h:
        if len(h) != 3 or h[0].data is not None or h[1].name != 'COMPRESSED_IMAGE' or not isinstance(h[2], fits.BinTableHDU):
            raise BuildError(f'{os.path.basename(path)}: unexpected HDU layout')
        d = h[1].data
        if d is None or d.shape != (1280, 1280) or d.dtype.kind != 'f':
            raise BuildError(f'{os.path.basename(path)}: image is not float 1280 x 1280')
        H = h[1].header
        src = [s.strip() for s in h[2].data['Source Image Filename']]
        return d.astype(np.float64), {k: H.get(k) for k in ('DATE-BEG', 'DATE-OBS', 'DATE-END', 'DEGRADED', 'EMPTY', 'NUM_IMGS',
                                                            'CRPIX1', 'CRPIX2', 'DIAM_SUN', 'VERSION', 'WAVELNTH', 'TELESCOP')}, src


def build(fits_dir):
    pins = dict(reversed(l.split()) for l in open(FITS_SHA) if l.strip())
    v1 = json.load(open(V1))
    png_pins = {l.split()[1]: l.split()[0] for l in open(V1_PNG) if l.strip()}
    names = sorted(pins)
    if len(names) != 60:
        raise BuildError('expected 60 pinned FITS files')
    yy, xx = np.mgrid[0:640, 0:640]
    rec = []
    for n in names:
        m = NAME_RE.match(n)
        if not m:
            raise BuildError(f'unexpected file name {n}')
        p = os.path.join(fits_dir, n)
        b = open(p, 'rb').read()
        if sha(b) != pins[n]:
            raise BuildError(f'{n}: sha256 differs from the retained pin')
        d, hd, src = read_fits(p)
        w = m.group(1)
        if hd['DATE-BEG'] != f'2025-11-11T{w[:2]}:{w[2:]}:00.000' or hd['WAVELNTH'] != 131 or hd['TELESCOP'] != 'G18' or hd['VERSION'] != '1-0-2':
            raise BuildError(f'{n}: header window or product mismatch')
        a = aggregate(d)
        cx, cy, R = (hd['CRPIX1'] - 1.5) / 2, (hd['CRPIX2'] - 1.5) / 2, 1.10 * hd['DIAM_SUN'] / 4
        ap = (xx - cx) ** 2 + (yy - cy) ** 2 <= R ** 2
        rec.append(dict(w=w, n=n, a=a, ap=ap, hd=hd, src=src))
    pop = np.concatenate([r['a'][r['ap'] & np.isfinite(r['a'])] for r in rec])
    L, H = display_range(pop)
    if L != v1['L'] or H != v1['H'] or pop.size != v1['population']:
        raise BuildError('display range differs from the frozen C1-SUVI-DISPLAY-v1 record')
    out, windows = {}, []
    for r in rec:
        u, lo, hi = tone(r['a'], L, H)
        u[~r['ap']] = 0
        u = u[::-1].copy()
        b = io.BytesIO(); Image.fromarray(u).save(b, 'PNG')
        if sha(b.getvalue()) != png_pins.get(f"max_{r['w']}.png"):
            raise BuildError(f"{r['w']}: rendering differs from the frozen v1 PNG")
        b = io.BytesIO(); Image.fromarray(u).save(b, 'WEBP', lossless=True, quality=100, method=6, exact=True)
        wb = b.getvalue()
        dec = np.array(Image.open(io.BytesIO(wb)))
        if dec.ndim == 3 and all(np.array_equal(dec[..., 0], dec[..., c]) for c in range(1, dec.shape[2])): dec = dec[..., 0]
        if not np.array_equal(dec, u):
            raise BuildError(f"{r['w']}: WebP does not decode to the v1 pixels")
        path = f"frames/ci131-{r['w']}.webp"
        out[path] = wb
        k = (int(r['w'][:2]) - 8) * 60 // 4 + int(r['w'][2:]) // 4
        ap, a = r['ap'], r['a']
        windows.append(dict(k=k, start=f"{r['w'][:2]}:{r['w'][2:]}", path=path, bytes=len(wb), sha256=sha(wb), w=640, h=640,
                            state='degraded' if r['hd']['DEGRADED'] else 'shown',
                            header={'DATE-BEG': r['hd']['DATE-BEG'], 'DATE-OBS': r['hd']['DATE-OBS'], 'DATE-END': r['hd']['DATE-END'],
                                    'DEGRADED': bool(r['hd']['DEGRADED']), 'NUM_IMGS': int(r['hd']['NUM_IMGS'])},
                            sources=len(r['src']),
                            counts={'aperture': int(ap.sum()), 'invalid_in_aperture': int((ap & ~np.isfinite(a)).sum()),
                                    'low': int((ap & np.isfinite(a) & (a <= L)).sum()), 'high': int((ap & np.isfinite(a) & (a >= H)).sum())}))
    windows.sort(key=lambda x: x['k'])
    idx = {'schema': 'me-signals-suvi-index-1',
           'source': {'product': 'GOES-18 SUVI L2 composite, 131 A (suvi-l2-ci131)', 'version': '1-0-2', 'doi': '10.25921/D60Q-G238',
                      'host': 'archive.data.noaa.gov', 'retrieved': '2026-12-12', 'files': 60},
           'transform': {'id': v1['version'], 'L': L, 'H': H, 'population': int(pop.size), 'aperture': '1.10 R_sun from DIAM_SUN about CRPIX',
                         'aggregation': '2x2 mean of valid (finite, >0) pixels, linear', 'map': 'log10, floor(255t+0.5), clipped; north up',
                         'encoding': 'WebP lossless (decoded pixels identical to v1)', 'versions': {'numpy': np.__version__,
                         'pillow': Image.__version__, 'libwebp': features.version('webp')}},
           'windows': windows}
    out['index-R1.json'] = (json.dumps(idx, separators=(',', ':'), ensure_ascii=True) + '\n').encode()
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--fits', required=True); ap.add_argument('--out', required=True); ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    if os.path.commonpath([os.path.abspath(a.out), ROOT]) == ROOT:
        raise BuildError('refusing to write private outputs inside the repository')
    out = build(a.fits)
    if a.check:
        bad = [p for p, b in out.items() if not os.path.exists(os.path.join(a.out, p)) or open(os.path.join(a.out, p), 'rb').read() != b]
        print(f'check: {len(out) - len(bad)} of {len(out)} outputs byte-identical'); sys.exit(1 if bad else 0)
    for p, b in out.items():
        os.makedirs(os.path.dirname(os.path.join(a.out, p)) or a.out, exist_ok=True)
        open(os.path.join(a.out, p), 'wb').write(b)
    i = json.loads(out['index-R1.json'])
    print(f"built {len(out)} files; index {len(out['index-R1.json'])} B sha256 {sha(out['index-R1.json'])}; "
          f"frames {sum(w['bytes'] for w in i['windows'])} B (max {max(w['bytes'] for w in i['windows'])} B)")


if __name__ == '__main__':
    try:
        main()
    except BuildError as e:
        print('build error:', e); sys.exit(2)
