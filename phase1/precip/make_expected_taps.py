#!/usr/bin/env python3
"""ME-002 preview: expected readouts for named taps, straight from NASA's file. Independent of our reader, aggregation, encoder and page:
pyfive (pure Python) reads the file; each 0.5-degree cell is averaged one source cell at a time with math.sin. Usage: make_expected_taps.py GRANULE.HDF5 OUT.json"""
import json, math, sys
import numpy as np, pyfive
with pyfive.File(sys.argv[1]) as f: p = np.asarray(f['Grid/precipitation'][0])
A = [math.sin(math.radians(-90 + (j + 1) / 10)) - math.sin(math.radians(-90 + j / 10)) for j in range(1800)]
def cell(row, col):
    n = g = t = 0.
    for x in range(col * 5, col * 5 + 5):
        for y in range(row * 5, row * 5 + 5):
            v = float(p[x, y]); t += A[y]
            if v > -9000: g += A[y]; n += A[y] * v
    s = 1.0 if g == t else g / t
    if s < .75: return {'estimate': 'none', 'coverage': 'insufficient', 'mean': None, 'share': s}
    m = n / g; return {'estimate': 'zero' if m == 0 else 'trace' if m < .03 else 'rate', 'coverage': 'complete' if s == 1 else 'partial', 'mean': m, 'share': s}
rc = lambda la, lo: (min(359, math.floor((la + 90) * 2)), math.floor(((lo + 180) % 360) * 2) % 720)
T = {'Cape Town': (-33.92, 18.42), 'Durban': (-29.86, 31.02), 'Miami': (25.77, -80.19), 'wettest cell, off Madagascar': (-23.25, 49.25), 'open Pacific': (0.25, -150.25), 'west of the dateline': (-7.75, 179.75), 'east of the dateline': (-7.75, -179.75),
     'exactly +180': (-7.75, 180), 'exactly -180': (-7.75, -180), 'North Pole point': (90, 10), 'South Pole point': (-90, 10), 'Svalbard': (78.25, 15.6), 'Antarctic coast': (-66.25, 24.25)}
def find(test, name):
    for row in range(359, -1, -1):
        for col in range(0, 720):
            if test(cell(row, col)): T[name] = (-90 + row / 2 + .25, -180 + col / 2 + .25); return
find(lambda c: c['estimate'] == 'none', 'no usable estimate'); find(lambda c: c['coverage'] == 'partial', 'partly sampled'); find(lambda c: c['estimate'] == 'trace' and c['coverage'] == 'complete', 'trace'); find(lambda c: c['estimate'] == 'zero' and c['coverage'] == 'complete', 'complete zero')
out = {}
for k, (la, lo) in T.items(): row, col = rc(la, lo); out[k] = {'tap': [la, lo], 'row': row, 'col': col, **cell(row, col)}
json.dump(out, open(sys.argv[2], 'w'), indent=1); [print(k, v['estimate'], v['coverage'], v['mean'], round(v['share'], 6)) for k, v in out.items()]
