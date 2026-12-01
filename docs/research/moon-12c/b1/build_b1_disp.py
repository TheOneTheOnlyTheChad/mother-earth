#!/usr/bin/env python3
"""Moon 12c B-1: build the offline displacement texture from the released 12a grid. Harness input only (never served by the page).

Run from the repository root:  python3 -I docs/research/moon-12c/b1/build_b1_disp.py OUT.bin  > docs/research/moon-12c/b1/disp_encoding.json

ENCODING (declared before the run; GPT recheck note 2):
  byte b = rint((h - HMIN) / (HMAX - HMIN) * 255), numpy rint (half to even), h in metres, HMIN = -8729, HMAX = 10553 (grid extremes).
  decode in the shader (three.js r187 displacementmap_vertex): offset_units = (b / 255) * scale + bias, along the vertex normal, with
      scale = E * (HMAX - HMIN) * 100 / 1737400   and   bias = E * HMIN * 100 / 1737400   (100 globe units = 1737.4 km).
  physical zero is NOT byte 0: 0 m encodes as byte rint(8729/19282*255) = 115, which decodes to -33.196 m (residual reported in the output).
  withheld cells (north of 89.5 N, value -32768): byte 115, i.e. the reference sphere to within the 0 m residual times E.
  pole rows: the southernmost grid row (89.9375 S) is replaced by the byte of the mean height of that row's 2880 cells; the
      northernmost row is withheld (byte 115). three.js gives each pole one vertex per segment with its own u, and all of them sample
      texture row v = 0 (south) or v = 1 (north), so a uniform edge row gives every pole vertex the same value.
  layout: 2880 x 1440, one byte per texel, row-major, data row 0 = SOUTH (three.js DataTexture flipY = false, uv.y = 0 at the south
      pole in SphereGeometry), column x holds longitude (x + 0.5) / 8 - 180 deg east, i.e. 0 deg at the centre like the page's pictures.
      Grid row r (centred 89.9375 - r/8 N) -> data row 1439 - r; grid column c (centred 0.0625 + c/8 E) -> data column (c + 1440) mod 2880.
  sampling (set in the harness): RedFormat, UnsignedByteType, LinearFilter (min and mag), no mipmaps, wrapS Repeat, wrapT ClampToEdge,
      unpackAlignment 1.
"""
import gzip, hashlib, json, sys
import numpy as np

GRID = 'assets/moon/lola/ldem8-v31-m-R1.i16.gz'
RAW_SHA = '80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce'
HMIN, HMAX, W = -8729, 10553, -32768

raw = gzip.open(GRID).read()
assert hashlib.sha256(raw).hexdigest() == RAW_SHA
a = np.frombuffer(raw, '<i2').reshape(1440, 2880).astype(np.int32)
assert a[a != W].min() == HMIN and a[a != W].max() == HMAX
enc = lambda h: np.rint((np.asarray(h, float) - HMIN) / (HMAX - HMIN) * 255).astype(np.uint8)
dec = lambda b: HMIN + np.asarray(b, float) / 255 * (HMAX - HMIN)
b = enc(np.where(a == W, 0, a))
zero = int(enc(0))
b[a == W] = zero
south_mean = float(a[1439][a[1439] != W].mean())
b[1439, :] = enc(south_mean)
assert (a[0] == W).all()                      # northernmost row is withheld
b[0, :] = zero
tex = np.roll(b[::-1, :], 1440, axis=1)       # data row 0 = south; 0 deg longitude at the centre
assert tex.shape == (1440, 2880) and tex.dtype == np.uint8
blob = tex.tobytes()
open(sys.argv[1], 'wb').write(blob)
q = np.abs(dec(enc(a[a != W])) - a[a != W])
json.dump({'grid_raw_sha256': RAW_SHA, 'out_bytes': len(blob), 'out_sha256': hashlib.sha256(blob).hexdigest(),
           'HMIN_m': HMIN, 'HMAX_m': HMAX, 'step_m': round((HMAX - HMIN) / 255, 3),
           'zero_m_byte': zero, 'zero_m_decodes_to_m': round(float(dec(zero)), 3),
           'south_pole_row_mean_m': round(south_mean, 2), 'south_pole_row_byte': int(enc(south_mean)),
           'quantisation_abs_error_m': {'max': round(float(q.max()), 3), 'mean': round(float(q.mean()), 3)},
           'withheld_cells': int((a == W).sum()),
           'byte_histogram_min_max': [int(tex.min()), int(tex.max())]}, sys.stdout, indent=1)
print()
