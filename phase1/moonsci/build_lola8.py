"""Moon height layer candidate (12a / P2 preview): LOLA LDEM_16_FLOAT V3.1 reduced to 8 px/deg.

One V3.1-derived field for both the readout and the colours (GPT's 12a step-2 build note 3):
  source   ldem_16_float.img, LOLA LDEM_16_FLOAT V3.1 (5760 x 2880 float32 LE, km relative to 1737.4 km), pinned by
           size and sha256; every value must be finite.
  reduce   unweighted 2 x 2 block means in float64 (no counts, no masks, no weights): 8 px/deg, 2880 x 1440 cells of
           0.125 deg, row 0 centred 89.9375 N, column 0 centred 0.0625 E (pixel registered, 0-360 E).
  round    whole metres, numpy round half to even (the live layer's rule); zero is a legitimate height; int16 overflow refused.
  withhold rows whose centre lies north of 89.5 N (rows 0-3, 11,520 cells) = -32768, as the live layer withholds north of 89.5 N.
  outputs  ldem8-v31-m-R1.i16.gz   int16 LE, row-major 1440 x 2880, gzip level 9, mtime 0, no name
           ldem8-v31-colour-R1.png indexed PNG, WxH (default 2880 x 1440), 0 deg longitude at the image centre; each pixel takes
                                   the colour of the 0.125 deg cell containing its centre (nearest, no interpolation); withheld
                                   cap plain grey; the live height ramp and limits unchanged (build_lola.py: -9 .. +11 km).
The raw plane must equal GPT's independent target (sha256 80decf67…71ce, 8,294,400 bytes) unless this rule changes.
LDEC_16 (V3.0 counts) is not read here: diagnostic context only.

Usage: python3 -I phase1/moonsci/build_lola8.py --src <dir with ldem_16_float.img> [--tex 2880|4096] [--out DIR] [--check]
Needs numpy and Pillow (build machine only)."""
import argparse, gzip, hashlib, io, json, os, sys
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_lola import ramp_lut, LO_M, HI_M, CAP, RAMP, WITHHELD

SRC_SHA = 'c6b790f14409f0a74d6640b69ddb0c48b8cd3e330117366162669f85f567a432'
SRC_BYTES = 66355200
RAW_TARGET = '80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce'   # GPT's independent plane (12a step-2 review)
ROWS, COLS, PPD = 1440, 2880, 8
OUT = 'assets/moon/lola'
GRID_NAME, TEX_NAME = 'ldem8-v31-m-R1.i16.gz', 'ldem8-v31-colour-R1.png'

def plane(src):
    raw = open(src, 'rb').read()
    if len(raw) != SRC_BYTES or hashlib.sha256(raw).hexdigest() != SRC_SHA:
        sys.exit('refused: not the pinned LDEM_16_FLOAT V3.1 file')
    h = np.frombuffer(raw, '<f4').reshape(2880, 5760).astype(np.float64)
    if not np.isfinite(h).all(): sys.exit('refused: non-finite value in the source')
    h8 = h.reshape(ROWS, 2, COLS, 2).mean((1, 3))
    m = np.round(h8 * 1000)
    assert np.abs(m - h8 * 1000).max() <= 0.5 + 1e-9
    if m.min() <= WITHHELD or m.max() >= 32767: sys.exit('refused: int16 overflow')
    m = m.astype(np.int32)
    lat = 90 - (np.arange(ROWS) + 0.5) / PPD
    wh = lat > 89.5
    assert wh.sum() == 4 and wh[:4].all()
    m[wh, :] = WITHHELD
    return m, h8

def texture(m, W):
    H = W // 2
    lon = ((np.arange(W) + 0.5) / W * 360 - 180) % 360            # pixel centre longitude, 0-360 E
    lat = 90 - (np.arange(H) + 0.5) / H * 180
    col = np.minimum((lon * PPD).astype(int), COLS - 1); row = np.minimum(((90 - lat) * PPD).astype(int), ROWS - 1)
    cells = m[row[:, None], col[None, :]]
    lut = ramp_lut(); wh = cells == WITHHELD
    idx = np.clip(np.round((cells.astype(float) - LO_M) / (HI_M - LO_M) * (len(lut) - 1)), 0, len(lut) - 1).astype(np.uint8)
    idx[wh] = len(lut)
    pal = np.vstack([lut, np.array([CAP], np.uint8)])
    pim = Image.fromarray(idx, 'P'); pim.putpalette(pal.flatten().tolist())
    b = io.BytesIO(); pim.save(b, 'PNG', optimize=True, compress_level=9)
    return b.getvalue(), {'row': row, 'col': col}

def build(src, W):
    m, _ = plane(src)
    grid = m.astype('<i2').tobytes()
    if hashlib.sha256(grid).hexdigest() != RAW_TARGET: sys.exit('refused: raw plane differs from the independent target')
    gz = gzip.compress(grid, 9, mtime=0)
    png, _ = texture(m, W)
    kept = m[4:]
    info = {'source_sha256': SRC_SHA, 'grid_raw': {'bytes': len(grid), 'sha256': hashlib.sha256(grid).hexdigest(), 'independent_target_match': True},
            'grid_gz': {'bytes': len(gz), 'sha256': hashlib.sha256(gz).hexdigest()},
            'colour_png': {'width': W, 'height': W // 2, 'bytes': len(png), 'sha256': hashlib.sha256(png).hexdigest()},
            'withheld_cells': int((m == WITHHELD).sum()), 'zero_cells': int((kept == 0).sum()), 'min_m': int(kept.min()), 'max_m': int(kept.max()),
            'env': {'python': sys.version.split()[0], 'numpy': np.__version__, 'pillow': Image.__version__, 'zlib': __import__('zlib').ZLIB_RUNTIME_VERSION},
            'ramp': {'lo_m': LO_M, 'hi_m': HI_M, 'steps': RAMP}}
    return gz, png, info

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--src', required=True); ap.add_argument('--tex', type=int, default=2880, choices=(2880, 4096))
    ap.add_argument('--out', default=OUT); ap.add_argument('--check', action='store_true'); a = ap.parse_args()
    gz, png, info = build(os.path.join(a.src, 'ldem_16_float.img'), a.tex)
    tex_name = TEX_NAME if a.tex == 2880 else TEX_NAME.replace('.png', f'-{a.tex}.png')
    if a.check:
        ok = open(os.path.join(a.out, GRID_NAME), 'rb').read() == gz and open(os.path.join(a.out, tex_name), 'rb').read() == png
        print(json.dumps(info, indent=1)); print('check:', 'OK, both files byte-identical' if ok else 'DIFFERENT'); sys.exit(0 if ok else 1)
    os.makedirs(a.out, exist_ok=True)
    open(os.path.join(a.out, GRID_NAME), 'wb').write(gz); open(os.path.join(a.out, tex_name), 'wb').write(png)
    print(json.dumps(info, indent=1))
