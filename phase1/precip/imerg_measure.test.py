#!/usr/bin/env python3
"""Checks for the trial frame in imerg_measure.py and the half-hour label rule (GPT review R1). SYNTHETIC data. Frames are unpacked here byte by byte with
struct, not with the tool's decode(). BREAK=missing-as-zero|trace-to-zero|partial-lost|strict-cutoff must each fail. Run: python3 phase1/precip/imerg_measure.test.py"""
import datetime as dt, math, os, struct, sys
import numpy as np
sys.path.insert(0, os.environ.get('TOOLS') or os.path.dirname(os.path.abspath(__file__))); import imerg_measure as M, imerg_proof as T
B = os.environ.get('BREAK', ''); n = [0, 0]; nan = float('nan')
def ok(name, c, got=''):
    n[0 if c else 1] += 1
    if not c: print('FAIL ', name, got)
def attempt(f, *a):
    try: return f(*a), None
    except T.Refused as e: return None, 'refused: ' + str(e)
    except Exception as e: return None, f'crashed: {type(e).__name__}: {e}'
def unpack(b, cells):                                                                  # independent of the tool: (rate or None, share)
    out = []
    for i in range(cells):
        k = struct.unpack_from('<H', b, 2 * i)[0]; s = b[2 * cells + i]
        if B == 'missing-as-zero' and s == 0: s = 100
        if B == 'trace-to-zero' and k == 1: k = 0
        if B == 'partial-lost' and s: s = 100
        out.append((None if s == 0 else k * 0.004, s))
    return out
# R1.1 frames with no positive rate
z, why = attempt(M.encode, np.zeros((360, 720)), np.ones((360, 720)))
ok('all-zero 0.5-degree frame encodes', z is not None, why)
ok('... to 777,600 bytes, every cell a complete zero', z is not None and len(z) == 777600 and set(unpack(z, 259200)) == {(0.0, 100)})
_, why = attempt(M.encode, np.full((180, 360), nan), np.zeros((180, 360))); ok('all-missing frame is refused as no data', bool(why) and why.startswith('refused: no data'), why)
_, why = attempt(M.encode, np.full((180, 360), nan), np.full((180, 360), .7)); ok('data everywhere below the cutoff is also no data', bool(why) and why.startswith('refused: no data'), why)
r = np.full((180, 360), nan); s = np.zeros((180, 360)); r[0, 0] = 0; s[0, 0] = 1
b, why = attempt(M.encode, r, s); u = b and unpack(b, 64800); ok('one valid zero among missing: one zero, the rest missing', b is not None and u[0] == (0.0, 100) and set(u[1:]) == {(None, 0)}, why)
# every state at once
r = np.array([[nan, 0, .0001, .02, 5.0], [0, .0001, 5.0, .0019, 200.0]]); s = np.array([[0, 1, 1, 1, 1], [.8, .9999999, .75, 1, 1]])
b, why = attempt(M.encode, r, s); u = unpack(b, 10) if b else [(None, None)] * 10
ok('missing stays missing', u[0] == (None, 0), u[0]); ok('zero stays zero', u[1] == (0.0, 100), u[1])
ok('tiny positives never become zero', u[2][0] == .004 and u[8][0] == .004, (u[2], u[8])); ok('trace keeps its value', abs((u[3][0] or 0) - .02) < 1e-9, u[3])
ok('a partly covered zero is both zero and partial', u[5] == (0.0, 80), u[5]); ok('a partly covered trace is both; 99.99999 % is not complete', u[6] == (.004, 99), u[6]); ok('a partly covered rate is both', abs((u[7][0] or 0) - 5) < 1e-9 and u[7][1] == 75, u[7])
ok('200 mm/h fits', abs((u[9][0] or 0) - 200) < 1e-9, u[9])
_, why = attempt(M.encode, np.array([[300.0]]), np.ones((1, 1))); ok('a rate above the code range is refused, not clipped', bool(why) and why.startswith('refused'), why)
_, why = attempt(M.encode, np.array([[-1.0, 1.0]]), np.ones((1, 2))); ok('a negative rate is refused, not read as zero', bool(why) and why.startswith('refused'), why)
_, why = attempt(M.encode, np.zeros((1800, 3600)), np.ones((1800, 3600))); ok('a frame over 800,000 decoded bytes is refused', bool(why) and why.startswith('refused') and '800000' in why, why)
# exactly at the cutoff: 15 of 20 equal-width columns are valid in every row, so the valid area is 15/20 = 3/4 whatever the row areas are
def cell(extra_missing=0, extra_valid=0, at=900):
    v = np.zeros((3600, 1800), bool); v[0:15, at:at + 20] = True
    if extra_missing: v[0, at] = False
    if extra_valid: v[15, at] = True
    a, sh = T.aggregate(np.where(v, np.float32(2), T.FILL), v, 20); a, sh = a[at // 20, 0], sh[at // 20, 0]
    if B == 'strict-cutoff' and sh <= .75: a = nan
    return a, sh
for at, where in ((900, 'equator'), (0, 'South Pole'), (1780, 'North Pole'), (560, '34-32 S')):
    a, sh = cell(at=at); ok(f'exactly 15/20 valid is usable, {where}', math.isfinite(a) and abs(a - 2) < 1e-9 and abs(sh - 15 / 20) < 1e-12, (a, repr(sh)))
    ok(f'one source cell less is not usable, {where}', not math.isfinite(cell(extra_missing=1, at=at)[0])); ok(f'one source cell more is usable, {where}', math.isfinite(cell(extra_valid=1, at=at)[0]))
# R1.2 the file name's end must be the last second of its half hour
def label(day, a, e, minute):
    t = dt.datetime.strptime(day + a, '%Y%m%d%H%M%S').replace(tzinfo=dt.timezone.utc); q = int((t - T.EPOCH).total_seconds())
    return attempt(T.interval, f'3B-HHR-E.MS.MRG.3IMERG.{day}-S{a}-E{e}.{minute:04d}.V07C.HDF5', (q, q + 1800))
for a, e, m in (('233000', '235959', 1410), ('000000', '002959', 0), ('113000', '115959', 690)): R, why = label('20261221', a, e, m); ok(f'S{a}-E{e} accepted', R is not None and R[1] - R[0] == dt.timedelta(minutes=30), why)
R, why = label('20261231', '233000', '235959', 1410); ok('New Year midnight ends on 1 Jan', R is not None and R[1] == dt.datetime(2027, 1, 1, tzinfo=dt.timezone.utc), why)
for e in ('000000', '235958', '232959', '002959'): R, why = label('20261221', '233000', e, 1410); ok(f'S233000-E{e} refused', bool(why) and why.startswith('refused') and 'end' in why, why or 'accepted')
print(f'imerg_measure (synthetic){" [BREAK=" + B + "]" if B else ""}: {n[0]} passed, {n[1]} failed'); sys.exit(1 if n[1] else 0)
