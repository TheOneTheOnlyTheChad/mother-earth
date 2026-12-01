#!/usr/bin/env python3
"""Tests for the Mini-RF page file (phase1/moonsci/build_minirf.py output) and for the builder's stops.
MOON-MINIRF-PROPOSAL rev 2 §9.2-§9.3, Chad's D1-D8, GPT's rev 2 recheck build notes 1-3.

  H  header: every field at its frozen offset (format 1), the five float64 geometry values exactly, reserved bytes zero, the archive image
     hash, the label hash recomputed here from the retained documents file, the payload hash; exact sizes; gzip header mtime 0
  P  plane: sha256 equals GPT's independently computed plane (12bda4ca...); 1,284,859 values; range 2-120; 3,148 at or below 25,
     13,724 at or above 85, 1,267,987 between; 416 above 100; 594 archive values above 1
  I  independent recomputation of EVERY one of the 1,674,436 positions in pure Python (array module, no NumPy): the ISIS null bit pattern
     -> 65535; every other value as the exact float32 decimal, Decimal ROUND_HALF_UP to hundredths (one rounding); and the count of
     positions where the float64 formula floor(|x| * 100 + 0.5) would differ from exact decimal rounding (reported; 0 expected)
  G  geometry (DSMAP rev 1.6 as printed, 1-based S and L): every cell centred north of 70 S holds the sentinel (361,000); the four pixels
     sharing the pole are null; at the pole the half-up rule picks (648, 648); GPT's seam table at 80 S (359.99 -> (647, 327); 0 and 0.01
     -> (648, 327)); 360 and -360 give the 0 lookup only after normalising the longitude (raw sin(2 pi) lands on the other side of the tie,
     shown here so the normalisation is known to matter); round trip of every valid centre
  R  rounding ties on exactly representable values: 0.125 -> 13, 0.375 -> 38, 0.625 -> 63, 0.245 (float32 0.2450000048) -> 25
  S  the builder stops (fail closed) on: an altered image or documents file (pins); and, with the pins re-pointed so the later checks are
     reached: the image MD5 against the volume list; a label field; NaN; +infinity; a negative value; each of the other four ISIS special
     codes; a value at a pixel centred north of 70 S; a plane that differs from GPT's
Usage: python3 -I phase1/moonsci/minirf/test_build_minirf.py --src <dir with the two retained files> [--file <page file .bin.gz>]
"""
import argparse, array, base64, gzip, hashlib, importlib.util, json, math, os, shutil, struct, sys, tempfile
from decimal import Decimal, ROUND_HALF_UP

HERE = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(); ap.add_argument('--src', required=True)
ap.add_argument('--file', default=os.path.join(HERE, '..', '..', '..', 'assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz'))
a = ap.parse_args()
npass = nfail = 0
def ok(name, cond, info=''):
    global npass, nfail
    if cond: npass += 1
    else: nfail += 1; print('FAIL', name, str(info)[:300])

IMG, DOCS = 'lsz_xxxxx_3cp_pfu_90s000_v1.img', 'minirf-docs-labels-2026-11-28.json'
ISHA = 'bacf596e90c1cd9ede8f0fc78003189336738a09f7cb28b793fba54840897131'
PLANE = '12bda4ca6e9f065b9a514a07824f62d7a3a1a2430e0c3aeb8940ad03252ebe64'
LURL = 'https://pds-geosciences.wustl.edu/lro/lro-l-mrflro-4-cdr-v1/lromrf_0005/data/sar/mosaics/lsz_xxxxx_3cp_pfu_90s000_v1.lbl'
NP, HDR, SENT = 1294, 192, 65535
SC, S0, L0, RK = 0.94760470075467, 647.5, 647.5, 1737.4

gz = open(a.file, 'rb').read(); raw = gzip.decompress(gz)
img = open(os.path.join(a.src, IMG), 'rb').read(); docs_b = open(os.path.join(a.src, DOCS), 'rb').read()
ok('inputs are the pinned retained files', hashlib.sha256(img).hexdigest() == ISHA)
label = next(base64.b64decode(it['base64']) for it in json.loads(docs_b)['items'] if it['url'] == LURL)

# ---------------- H ----------------
ok('H raw size 192 + 2 x 1294^2', len(raw) == HDR + 2 * NP * NP, len(raw))
ok('H gzip header mtime 0, deflate', gz[:4] == b'\x1f\x8b\x08\x00' and gz[4:8] == bytes(4), gz[:10].hex())
hd = struct.unpack_from('<4sHHHHHHHHHHII', raw, 0)
ok('H integer fields: MRFC, version 1, header 192, 1294 x 1294, scale 100, sentinel 65535, colours 25 and 85, range 2-120, 1,284,859 values, payload 3,348,872',
   hd == (b'MRFC', 1, 192, 1294, 1294, 100, 65535, 25, 85, 2, 120, 1284859, 3348872), hd)
dd = struct.unpack_from('<ddddd', raw, 32)
ok('H float64 geometry exactly 0.94760470075467, 647.5, 647.5, 1737.4, -70.0', dd == (0.94760470075467, 647.5, 647.5, 1737.4, -70.0), dd)
ok('H reserved 72..95 zero', raw[72:96] == bytes(24))
ok('H archive image sha256', raw[96:128].hex() == ISHA)
ok('H archive label sha256 (recomputed here from the documents file)', raw[128:160] == hashlib.sha256(label).digest(), raw[128:160].hex())
ok('H payload sha256', raw[160:192] == hashlib.sha256(raw[HDR:]).digest())

# ---------------- P ----------------
pl = array.array('H'); pl.frombytes(raw[HDR:])
if sys.byteorder != 'little': pl.byteswap()
ok('P plane sha256 equals GPT’s independent plane', hashlib.sha256(raw[HDR:]).hexdigest() == PLANE)
vals = [v for v in pl if v != SENT]
ok('P 1,284,859 values, range 2-120', len(vals) == 1284859 and min(vals) == 2 and max(vals) == 120, (len(vals), min(vals), max(vals)))
le, ge = sum(v <= 25 for v in vals), sum(v >= 85 for v in vals)
ok('P clipped counts 3,148 (<= 25) and 13,724 (>= 85); 1,267,987 between', le == 3148 and ge == 13724 and len(vals) - le - ge == 1267987, (le, ge))
ok('P 416 values above 1.00 after rounding', sum(v > 100 for v in vals) == 416)

# ---------------- I ----------------
fu = array.array('I'); fu.frombytes(img); ff = array.array('f'); ff.frombytes(img)
if sys.byteorder != 'little': fu.byteswap(); ff.byteswap()
bad = above1 = fdiff = 0; firstbad = None
HUN = Decimal('0.01')
for k in range(NP * NP):
    if fu[k] == 0xFF7FFFFB: want = SENT
    else:
        x = ff[k]; above1 += x > 1
        want = int((Decimal(x) * 1).quantize(HUN, rounding=ROUND_HALF_UP) * 100)
        fdiff += math.floor(abs(x) * 100 + 0.5) != want
    if pl[k] != want:
        bad += 1
        if firstbad is None: firstbad = (k, pl[k], want)
ok('I every position equals an independent pure-Python exact-decimal single rounding (null -> 65535)', bad == 0, (bad, firstbad))
ok('I 594 archive values above 1 (kept)', above1 == 594, above1)
ok('I the float64 formula agrees with exact decimal rounding at every value (0 differences)', fdiff == 0, fdiff)

# ---------------- G ----------------
def centre(S, L):
    x, y = (S - S0) * SC, (L0 - L) * SC
    return -90 + math.degrees(2 * math.atan(math.hypot(x, y) / (2 * RK))), math.degrees(math.atan2(x, y)) % 360
def lookup(lat, lng, normalise=True):
    if normalise: lng = ((lng % 360) + 360) % 360
    r = 2 * RK * math.tan(math.radians(90 + lat) / 2); t = math.radians(lng)
    Sf, Lf = r * math.sin(t) / SC + S0, L0 - r * math.cos(t) / SC
    return math.floor(Sf + 0.5), math.floor(Lf + 0.5), Sf
out_cells = out_bad = 0
for L in range(1, NP + 1):
    for S in range(1, NP + 1):
        if centre(S, L)[0] > -70.0:
            out_cells += 1; out_bad += pl[(L - 1) * NP + S - 1] != SENT
ok('G 361,000 cells centred north of 70 S, all holding the sentinel', out_cells == 361000 and out_bad == 0, (out_cells, out_bad))
ok('G the four pixels sharing the pole are null', all(pl[(L - 1) * NP + S - 1] == SENT for S, L in ((647, 647), (647, 648), (648, 647), (648, 648))))
ok('G at the pole the half-up rule picks (648, 648)', lookup(-90, 0)[:2] == (648, 648) and lookup(-90, 123)[:2] == (648, 648))
sm = [lookup(-80, g) for g in (359.99, 0, 0.01)]
ok('G GPT’s seam table at 80 S: 359.99 -> (647, 327); 0 and 0.01 -> (648, 327)', [s[:2] for s in sm] == [(647, 327), (648, 327), (648, 327)]
   and abs(sm[0][2] - 647.4440073) < 1e-6 and sm[1][2] == 647.5 and abs(sm[2][2] - 647.5559927) < 1e-6, sm)
ok('G 360 and -360 give the 0 lookup after normalisation', lookup(-80, 360)[:2] == lookup(-80, -360)[:2] == (648, 327))
raw360 = lookup(-80, 360, normalise=False)
ok('G without normalisation 360 falls on the other side of the tie (S < 647.5, so the guard matters)', raw360[2] < 647.5 and raw360[:2] == (647, 327), raw360)
mx = 0.0
for L in range(1, NP + 1):
    for S in range(1, NP + 1):
        if pl[(L - 1) * NP + S - 1] == SENT: continue
        la, lo = centre(S, L); r = 2 * RK * math.tan(math.radians(90 + la) / 2); t = math.radians(lo)
        mx = max(mx, math.hypot(r * math.sin(t) / SC + S0 - S, L0 - r * math.cos(t) / SC - L))
ok('G forward/inverse round trip over every valid centre below 1e-9 pixels (self-consistency, not alignment)', mx < 1e-9, mx)

# ---------------- R and S: the builder itself ----------------
spec = importlib.util.spec_from_file_location('bm', os.path.join(HERE, '..', 'build_minirf.py')); bm = importlib.util.module_from_spec(spec); spec.loader.exec_module(bm)
def put(b, S, L, word): b = bytearray(b); struct.pack_into('<I', b, 4 * ((L - 1) * NP + S - 1), word); return bytes(b)
def putf(b, S, L, f): return put(b, S, L, struct.unpack('<I', struct.pack('<f', f))[0])
VAL = next((S, L) for L in range(400, 900) for S in range(400, 900) if fu[(L - 1) * NP + S - 1] != 0xFF7FFFFB)
ties = {}
for f, want in ((0.125, 13), (0.375, 38), (0.625, 63), (0.245, 25)):
    plane = bm.make_plane(putf(img, *VAL, f))[0]; ties[f] = int(plane[VAL[1] - 1, VAL[0] - 1])
ok('R ties half away from zero: 0.125 -> 13, 0.375 -> 38, 0.625 -> 63, 0.245 -> 25', ties == {0.125: 13, 0.375: 38, 0.625: 63, 0.245: 25}, ties)
def stops(fn):
    try: fn(); return False
    except SystemExit as e: return str(e).startswith('STOP')
corner = next((S, L) for L in (1, 2) for S in (1, 2))      # (1, 1) is centred north of 70 S
mk = {'NaN': lambda b: putf(b, *VAL, float('nan')), '+inf': lambda b: putf(b, *VAL, float('inf')), 'negative': lambda b: putf(b, *VAL, -0.01),
      'LOW_REPR_SAT': lambda b: put(b, *VAL, 0xFF7FFFFC), 'LOW_INSTR_SAT': lambda b: put(b, *VAL, 0xFF7FFFFD),
      'HIGH_INSTR_SAT': lambda b: put(b, *VAL, 0xFF7FFFFE), 'HIGH_REPR_SAT': lambda b: put(b, *VAL, 0xFF7FFFFF),
      'value north of 70 S': lambda b: putf(b, *corner, 0.5)}
for nm, f in mk.items():
    ok('S make_plane stops on ' + nm, stops(lambda: bm.make_plane(f(img))))
with tempfile.TemporaryDirectory() as d:
    def run(i_bytes, d_bytes, repin=True):
        open(os.path.join(d, IMG), 'wb').write(i_bytes); open(os.path.join(d, DOCS), 'wb').write(d_bytes)
        saved = dict(bm.SRC)
        if repin: bm.SRC = {'img': (IMG, hashlib.sha256(i_bytes).hexdigest()), 'docs': (DOCS, hashlib.sha256(d_bytes).hexdigest())}
        try: return stops(lambda: bm.build(d))
        finally: bm.SRC = saved
    ok('S intact inputs build', not run(img, docs_b, repin=False))
    ok('S altered image stops at its pin', run(putf(img, *VAL, 0.5), docs_b, repin=False))
    ok('S altered documents file stops at its pin', run(img, docs_b[:-1] + b' ', repin=False))
    ok('S with the pins re-pointed, an altered image stops at the volume MD5 list', run(putf(img, *VAL, 0.5), docs_b))
    pkg = json.loads(docs_b)
    for it in pkg['items']:
        if it['url'] == LURL:
            t = base64.b64decode(it['base64']).replace(b'647.5 <pixel>', b'647.0 <pixel>', 1)
            it['base64'] = base64.b64encode(t).decode(); it['bytes'] = len(t); it['sha256'] = hashlib.sha256(t).hexdigest()
    ok('S with the pins re-pointed, a changed label projection offset stops', run(img, json.dumps(pkg).encode()))
    saved = bm.PLANE_SHA; bm.PLANE_SHA = '0' * 64
    ok('S a plane that differs from GPT’s stops', run(img, docs_b, repin=False)); bm.PLANE_SHA = saved

print(f'test_build_minirf: {npass} passed, {nfail} failed')
sys.exit(1 if nfail else 0)
