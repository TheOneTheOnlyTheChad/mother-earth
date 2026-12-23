#!/usr/bin/env python3
"""Checks for imerg_proof.py on SYNTHETIC files (not NASA data). Expected values are worked out here cell by cell with math.sin, not with the
tool's own code. BREAK=missing-as-zero|transpose|flat-area|cutoff-loose must each fail. Run: python3 phase1/precip/imerg_proof.test.py"""
import math, os, sys, tempfile
import h5py, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import imerg_proof as T
B = os.environ.get('BREAK', ''); npass = nfail = 0
def ok(n, c, got=''):
    global npass, nfail
    if c: npass += 1
    else: nfail += 1; print('FAIL ', n, got)
NAME = '3B-HHR-E.MS.MRG.3IMERG.20261221-S233000-E235959.1410.V07C.HDF5'; F = T.FILL
START = int((T.dt.datetime(2026, 12, 21, 23, 30, tzinfo=T.dt.timezone.utc) - T.EPOCH).total_seconds())
def make(d, name=NAME, p=None, units='mm/hr', fill=F, tb=(START, START + 1799), latflip=False, shape=None, extra=None, head=None):
    f = os.path.join(d, name)
    with h5py.File(f, 'w') as h:
        h.attrs['FileHeader'] = np.bytes_(head or f'AlgorithmID=3IMERGHH;\nFileName={name[:-5]}.RT-H5;\nProductVersion=07B;\n'); g = h.create_group('Grid'); a = np.zeros((1, 3600, 1800), 'f4') if p is None else p[None]
        if shape: a = a.reshape(shape)
        s = g.create_dataset('precipitation', data=a, compression='gzip', compression_opts=1); s.attrs['units'] = np.bytes_(units); s.attrs['_FillValue'] = np.float32(fill)
        for k, v in (extra or {}).items(): s.attrs[k] = v
        la = (-89.95 + .1 * np.arange(1800)).astype('f4'); g['lat'] = la[::-1] if latflip else la; g['lon'] = (-179.95 + .1 * np.arange(3600)).astype('f4'); g['time_bnds'] = np.array([tb], 'i4')
    return f
agg = T.aggregate
if B == 'missing-as-zero': agg = lambda p, v, n=10, cutoff=.75: T.aggregate(np.where(v, p, 0), np.ones_like(v), n, cutoff)
if B == 'transpose': agg = lambda p, v, n=10, cutoff=.75: tuple(x[::-1] for x in T.aggregate(p, v, n, cutoff))
if B == 'flat-area': agg = lambda p, v, n=10, cutoff=.75: tuple(np.where(np.isfinite(x), y, x) for x, y in zip(T.aggregate(p, v, n, cutoff), (np.nan_to_num(np.where(v, p, 0).reshape(360, 10, 180, 10).sum((1, 3)) / np.maximum(v.reshape(360, 10, 180, 10).sum((1, 3)), 1)).T, T.aggregate(p, v, n, cutoff)[1])))
if B == 'cutoff-loose': agg = lambda p, v, n=10, cutoff=.75: T.aggregate(p, v, n, .5)
def refuse(n, why, **k):
    with tempfile.TemporaryDirectory() as d:
        try: T.read(make(d, **k)); ok(n, False, 'accepted')
        except T.Refused as e: ok(n, why in str(e), str(e))
area = lambda j: math.sin(math.radians(-90 + (j + 1) / 10)) - math.sin(math.radians(-90 + j / 10))

p = np.zeros((3600, 1800), 'f4')
p[1980:1990, 560:570] = 4                       # lon 18..19 E, lat 34..33 S: all 4
p[0:10, 900:910] = F                            # lon 180..179 W, lat 0..1: all missing
p[10:20, 900:910] = 2; p[10:13, 900:910] = F    # 30 % of columns missing -> 70 % valid: unusable
p[20:30, 900:910] = 2; p[20:22, 900:910] = F    # 80 % valid: usable, the mean is of the valid part = 2
p[3590:3600, 1790:1800] = 1; p[3590:3600, 1790:1795] = F   # last cell, 89..90 N: southern half missing -> small polar half valid
p[100, 1700] = .01                              # one trace source cell at 80.0..80.1 N
p[200:210, 1790:1795] = 6                       # 89..89.5 N only: unequal areas
with tempfile.TemporaryDirectory() as d:
    D = T.read(make(d, p=p)); R = T.report(D)
    ok('interval is [23:30, next-day 00:00), exactly 30 min', R['interval_utc'] == ['2026-12-21T23:30:00+00:00', '2026-12-22T00:00:00+00:00'] and D['tinfo']['normalised_by_s'] == 1, R['interval_utc'])
    ok('zero, positive and missing counted apart', R['cells']['missing'] == int((p == F).sum()) and R['cells']['zero'] == int((p == 0).sum()) and R['cells']['positive'] == int((p > 0).sum()), R['cells'])
    r, s = agg(D['p'], D['valid'])
ok('shape is [180 lat, 360 lon]', r.shape == (180, 360), r.shape)
ok('Cape Town cell (row 56, col 198) is 4 mm/h', abs(r[56, 198] - 4) < 1e-6 and s[56, 198] == 1, r[56, 198])
ok('its mirror in the north is a valid zero', r[123, 198] == 0 and s[123, 198] == 1, r[123, 198])
ok('all missing: no value, share 0', np.isnan(r[90, 0]) and s[90, 0] == 0, (r[90, 0], s[90, 0]))
ok('70 % valid: below the cutoff, no value', np.isnan(r[90, 1]) and abs(s[90, 1] - .7) < 1e-9, (r[90, 1], s[90, 1]))
ok('80 % valid: mean of the valid part, not diluted', abs(r[90, 2] - 2) < 1e-6 and abs(s[90, 2] - .8) < 1e-9, (r[90, 2], s[90, 2]))
num = sum(area(j) for j in range(1795, 1800)); den = sum(area(j) for j in range(1790, 1800))
ok('polar cell: half the rows but only a quarter of the area is valid', abs(s[179, 359] - num / den) < 1e-9 and .24 < num / den < .26 and np.isnan(r[179, 359]), (s[179, 359], num / den))
ok('polar cell: unequal areas weight the mean', abs(r[179, 20] - 6 * (1 - num / den)) < 1e-5, (r[179, 20], 6 * (1 - num / den)))
ok('a trace stays above zero', 0 < r[170, 10] < .03 and abs(r[170, 10] - .01 * area(1700) / 10 / sum(area(j) for j in range(1700, 1710))) < 1e-9, r[170, 10])
q = np.zeros((3600, 1800), 'f4'); q[0:5, 900:905] = F; _, sq = agg(q, q != F)
ok('a real near-miss, 0.749995, is refused though it rounds to 75 %', .7499 < sq[90, 0] < .75 and round(sq[90, 0] * 100) == 75 and np.isnan(agg(q, q != F)[0][90, 0]), sq[90, 0])   # exactly at the cutoff: imerg_measure.test.py
refuse('Late run refused', 'file name', name=NAME.replace('HHR-E', 'HHR-L')); refuse('V07B refused', 'file name', name=NAME.replace('V07C', 'V07B')); refuse('V08 refused', 'file name', name=NAME.replace('V07C', 'V08A'))
refuse('accumulation in mm refused', 'units', units='mm'); refuse('rounded fill refused', 'fill', fill=-9999.9 + .5); refuse('scale factor refused', 'scale', extra={'scale_factor': .1})
refuse('lat-lon order refused', 'shape', shape=(1, 1800, 3600)); refuse('north-first latitudes refused', 'latitudes', latflip=True)
refuse('hour-long bounds refused', 'span', tb=(START, START + 3600)); refuse('bounds from another slot refused', 'start', tb=(START + 1800, START + 3600))
refuse('a file name ending at 00:00:00 refused', 'end', name=NAME.replace('E235959', 'E000000'))
refuse('header that says 07C refused', 'ProductVersion', head='AlgorithmID=3IMERGHH;\nFileName=' + NAME[:-5] + '.RT-H5;\nProductVersion=07C;\n'); refuse('header naming another file refused', 'FileName', head='AlgorithmID=3IMERGHH;\nFileName=' + NAME[:-5].replace('V07C', 'V07B') + '.RT-H5;\nProductVersion=07B;\n')
refuse('an all-missing file refused as no data', 'no data', p=np.full((3600, 1800), F, 'f4'))
with tempfile.TemporaryDirectory() as d: Z = T.report(T.read(make(d))); ok('an all-zero file is valid and reads as zero', Z['cells']['zero'] == 6480000 and Z['cells']['min_positive'] is None and Z['grid_0.5deg']['zero'] == 259200, Z['cells'])
n = np.zeros((3600, 1800), 'f4'); n[5, 5] = -1; refuse('a negative that is not the fill refused', 'neither', p=n)
print(f'imerg_proof (synthetic){" [BREAK=" + B + "]" if B else ""}: {npass} passed, {nfail} failed'); sys.exit(1 if nfail else 0)
