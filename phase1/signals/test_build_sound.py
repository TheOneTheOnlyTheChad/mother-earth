#!/usr/bin/env python3
"""Tests for phase1/signals/build_sound.py (SIGNALS section 4).

  SIGNALS_SOUND_SRC=<dir with the retained NRS11 sample> python3 phase1/signals/test_build_sound.py

Expected values come from the assessment (rev 2) and from an independent computation here: NumPy's rfft with a
periodic Hann window written out by hand, and calibration from the MANTA sheet's separate Sensor + Preamp columns
(not the AnalogSensitivity column the builder uses). Each refusal is a deliberate break, and the test checks that
the break applied (the builder must refuse it, with the expected reason).
"""
import hashlib, importlib, io, json, os, pathlib, sys, types

import numpy as np, openpyxl, soundfile as sf
from PIL import Image

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SRC = os.environ.get('SIGNALS_SOUND_SRC')
if not SRC:
    raise SystemExit('set SIGNALS_SOUND_SRC to the retained sample folder')
sys.path.insert(0, str(HERE))
B = importlib.import_module('build_sound')

passed = failed = 0


def ok(name, cond, info=''):
    global passed, failed
    if cond:
        passed += 1
    else:
        failed += 1
        print('FAIL', name, str(info)[:300])


out = B.build(SRC)
flac_b, png_b, src = out[B.FLAC_OUT], out[B.GRID_OUT], json.loads(out['SOURCE.json'])
asset = ROOT / 'assets/signals/sound'

# --- 1. identity, against the assessment's numbers
ok('1a committed assets equal a fresh build', all((asset / n).read_bytes() == b for n, b in out.items()))
x, fs = sf.read(io.BytesIO(flac_b), dtype='int16')
ok('1b excerpt: 5000 Hz, mono, 300,000 samples', fs == 5000 and x.ndim == 1 and len(x) == 300_000)
ok('1c excerpt PCM sha256 = assessment', hashlib.sha256(x.astype('<i2').tobytes()).hexdigest() == '6e9df7d238678256b98274726304087207e7f4b08800591dc399d98e2de4610e')
full, _ = sf.read(pathlib.Path(SRC) / 'NRS11_20201115_111523.flac', dtype='int16', start=15_185_000, frames=300_000)
ok('1d excerpt samples equal the source file at sample 15,185,000', np.array_equal(full, x))
ok('1e FLAC excerpt 344,241 B; peak -16.7 dBFS', len(flac_b) == 344_241 and src['audio']['peak_dBFS'] == -16.7, (len(flac_b), src['audio']['peak_dBFS']))
img = np.array(Image.open(io.BytesIO(png_b)))
ok('1f grid PNG: 8-bit greyscale 407 x 584, 168,305 B', img.dtype == np.uint8 and img.shape == (407, 584) and Image.open(io.BytesIO(png_b)).mode == 'L' and len(png_b) == 168_305, (img.shape, len(png_b)))
ok('1g codes sha256 recorded', hashlib.sha256(img.tobytes()).hexdigest() == src['grid']['codes_sha256'])
c = src['grid']['counts']
ok('1h state counts = assessment: 234,674 valid, 3,014 below, 0 above, 0 masked', (c['valid'], c['below_scale'], c['above_scale'], c['masked']) == (234674, 3014, 0, 0), c)
ok('1i only declared codes present', set(np.unique(img)) <= {0, 1, 255} | set(range(2, 163)))
g = src['calibration']['consistency_gate_clip_minute']
ok('1j clip-minute gate: worst 0.065 dB, 119 windows, 426 bins', g['max_abs_dB'] == 0.065 and g['welch_windows'] == 119 and g['bins'] == 426, g)
ok('1k max cell 118.5 dB at 385.7 Hz, centre 42.7008 s', src['grid']['max_cell'] == {'dB': 118.5, 'Hz': 385.7, 'centre_s': 42.7008}, src['grid']['max_cell'])
gr = src['grid']
ok('1l geometry: cells 0.0512-59.8528 s, rows 12.2070-1999.5117 Hz', gr['time_edges_s'] == [0.0512, 59.8528] and abs(gr['freq_edges_Hz'][0] - 12.20703125) < 1e-9 and abs(gr['freq_edges_Hz'][1] - 1999.51171875) < 1e-9, gr['time_edges_s'])
ok('1m SOURCE.json carries rights, both credits, limits, nominal-time note; no personal contact data',
   'no restrictions placed upon their use' in src['rights'] and '10.7289/V5M32T0D' in src['credit_raw'] and '10.25921/tr4q-xa94' in src['credit_hmd']
   and 'absolute UTC accuracy is not established' in src['interval']['time_note'] and not any(t in json.dumps(src) for t in ('@noaa.gov', 'PHONE', '541-', '503-')))

# 1n. the 1 s summary, recomputed here with NumPy (column centres 0.1024 (c + 1) s; loudest valid, above beats valid)
exp = []
for s_ in range(60):
    cols = [c for c in range(584) if s_ <= 0.1024 * (c + 1) < s_ + 1]
    sub = img[:, cols].astype(int)
    rank = np.where(sub == 255, 10_000, np.where((sub >= 2) & (sub <= 162), sub, -1))
    if rank.max() < 0:
        exp.append([-1, 1 if (sub == 1).any() else 0]); continue
    order = np.argwhere(rank.T == rank.max())[0]          # first in column-then-row order
    c_, r_ = order[0], order[1]
    exp.append([int(r_), int(sub[r_, c_])])
ok('1n SOURCE.json 1 s summary equals an independent recomputation (60 rows)', src['grid']['summary_1s']['rows'] == exp, (src['grid']['summary_1s']['rows'][:3], exp[:3]))

# --- 2. independent spectral values at fixed cells across 10-2000 Hz
wb = openpyxl.load_workbook(pathlib.Path(SRC) / 'NRS11_1921_MANTA_Metadata_v3.xlsx', data_only=True)
rows = [r for r in wb.worksheets[1].iter_rows(min_row=2, values_only=True) if r[2] is not None and r[3] is not None]
fq = np.array([r[0] for r in rows], float)
sens_pre = np.array([r[2] + r[3] for r in rows], float)              # SensorSensitivity + PreampGain, recombined here
N = 1024
w = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(N) / N)                 # periodic Hann
fbin = np.arange(N // 2 + 1) * 5000 / N
xf = x.astype(np.float64)
worst = 0.0
cells = [(c_, f_) for c_ in (0, 1, 291, 416, 500, 583) for f_ in (14.6484375, 48.828125, 102.5390625, 385.7421875, 1000.9765625, 1997.0703125)]
for col, f in cells:
    k = int(round(f / (5000 / N)))
    seg = xf[col * 512: col * 512 + N]
    X = np.fft.rfft(seg * w)
    p = 2 * np.abs(X[k]) ** 2 / (5000 * np.sum(w ** 2))              # one-sided density, interior bin
    L = 10 * np.log10(p) + 20 * np.log10(2.5 / 32768) - np.interp(f, fq, sens_pre)
    row = 406 - (k - 3)                                               # first kept bin is k = 3 (14.65 Hz); row 0 = highest
    code = int(img[row, col])
    if 2 <= code <= 162:
        dec = 40.0 + 0.5 * (code - 2)
        worst = max(worst, abs(dec - L))
        ok(f'2 cell col {col} f {f:.1f} Hz decodes within 0.25 dB of the independent value', abs(dec - L) <= 0.25 + 1e-9, (dec, L))
    elif code == 1:
        ok(f'2 cell col {col} f {f:.1f} Hz below scale only if < 39.75 dB', L < 39.75, L)
    else:
        ok(f'2 cell col {col} f {f:.1f} Hz unexpected code {code}', False, (code, L))
ok('2z max cell independently: 118.5 dB at 385.7 Hz, column 416', abs(40 + 0.5 * (int(img[406 - 76, 416]) - 2) - 118.5) <= 0.25)
print(f'independent fixed-cell check: {len(cells)} cells, worst |decoded - independent| = {worst:.3f} dB')

# --- 3. encoding boundaries (GPT recheck note 3)
L = np.array([39.74, 39.75, 39.9, 40.0, 40.24, 40.25, 119.74, 119.75, 120.0, 120.24, 120.25, 130.0, -5.0])
code = B.encode(L)
ok('3a boundaries: <39.75 below; 39.75-120.24 valid; >=120.25 above; halves up',
   list(code) == [1, 2, 2, 2, 2, 3, 161, 162, 162, 162, 255, 255, 1], list(code))
ok('3b decode: below/above/masked are not values', np.isnan(B.decode(np.array([0, 1, 255, 163], np.uint8))).all())
ok('3c decode of 2 and 162 = 40.0 and 120.0 dB', list(B.decode(np.array([2, 162], np.uint8))) == [40.0, 120.0])

# --- 4. refusals: each a deliberate break that must apply and must be refused
def refused(name, why_part, patch):
    saved = {}
    try:
        patch(saved)
        try:
            B.build(SRC)
            ok(f'4 {name} refused', False, 'built without refusing')
        except B.Refused as e:
            ok(f'4 {name} refused for the right reason', why_part in str(e), str(e))
    finally:
        for (obj, attr), v in saved.items():
            setattr(obj, attr, v)


def setp(saved, obj, attr, val):
    saved.setdefault((obj, attr), getattr(obj, attr))
    setattr(obj, attr, val)


for n in B.PINS:
    refused(f'wrong pin {n}', 'sha256 does not match', lambda s, n=n: setp(s, B, 'PINS', {**B.PINS, n: '0' * 64}))
refused('wrong sample rate', 'FLAC format differs', lambda s: setp(s, B, 'FS', 4000))
refused('two channels', 'FLAC format differs', lambda s: setp(s, B, 'sf', types.SimpleNamespace(info=lambda f: types.SimpleNamespace(samplerate=5000, channels=2, subtype='PCM_16'), read=sf.read, write=sf.write, __version__=sf.__version__, __libsndfile_version__=sf.__libsndfile_version__)))
_rp = B.read_pinned
refused('STREAMINFO MD5 mismatch', 'MD5 differs', lambda s: setp(s, B, 'read_pinned', lambda d, n: (lambda b: b[:30] + bytes([b[30] ^ 1]) + b[31:] if n.endswith('.flac') else b)(_rp(d, n))))
import datetime as dt
refused('clip outside the file', 'clip outside', lambda s: setp(s, B, 'CLIP', dt.datetime(2020, 11, 15, 15, 15, 0)))
_db = B.db
refused('consistency gate', 'consistency gate failed', lambda s: setp(s, B, 'db', lambda p, c: _db(p, c) + 0.2))
refused('non-finite level', 'non-finite', lambda s: setp(s, B, 'db', lambda p, c: _db(p, c) * np.nan if np.ndim(c) == 2 else _db(p, c)))
refused('quality bands changed', 'quality bands differ', lambda s: setp(s, B, 'QUALITY', [('0 to 2000', 'Good')]))
refused('method phrase missing', 'method statement lacks', lambda s: setp(s, B, 'METHOD_PHRASES', B.METHOD_PHRASES + ['Blackman window']))
refused('quality date range excludes the clip', 'quality date range differs', lambda s: setp(s, B, 'QUALITY_RANGE', '2019-10-23T00:00:00 to 2020-01-01T00:00:00'))
try:
    B.validate_codes(np.array([2, 200, 255], np.uint8))
    ok('4 reserved code 200 refused', False)
except B.Refused as e:
    ok('4 reserved code 200 refused', 'reserved code' in str(e), str(e))
try:
    B.encode(np.array([50.0, np.inf]))
    ok('4 infinite level refused', False)
except B.Refused as e:
    ok('4 infinite level refused', 'non-finite' in str(e), str(e))

print(f'test_build_sound: {passed} passed, {failed} failed')
sys.exit(1 if failed else 0)
