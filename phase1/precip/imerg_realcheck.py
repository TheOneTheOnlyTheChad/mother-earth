#!/usr/bin/env python3
"""ME-002 source proof: checks on the ONE REAL granule that do not lean on our reader. Usage: imerg_realcheck.py GRANULE.HDF5 OPENDAP.csv
1. pinned size and SHA-256; 2. every cell against pyfive (pure Python, no HDF5 library); 3. 49 cells against values NASA's OPeNDAP server returned;
4. 1-degree cells recomputed one source cell at a time with math.sin; 5. renamed, cut and damaged copies must be refused.
BREAK=transpose|shift-one|north-first must each fail."""
import hashlib, math, os, re, subprocess, sys, tempfile
import h5py, numpy as np, pyfive
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); import imerg_proof as T
SHA, SIZE = '003149e2bdf34d3dc9fd83bf57f49b1a6350b6e3de8c4ada6c71dc73b0d69735', 6879366
B = os.environ.get('BREAK', ''); path, csv = sys.argv[1:3]; n = [0, 0]
def ok(name, c, got=''): n[0 if c else 1] += 1; print('ok  ' if c else 'FAIL', name, got)
raw = open(path, 'rb').read(); ok('size and SHA-256 are the pinned ones', len(raw) == SIZE and hashlib.sha256(raw).hexdigest() == SHA)
d = T.read(path); p = d['p']
if B == 'transpose': p = p.T.reshape(p.shape)
if B == 'shift-one': p = np.roll(p, 1, 0)
if B == 'north-first': p = p[:, ::-1]
v = p != T.FILL
with pyfive.File(path) as f: q = np.asarray(f['Grid/precipitation'][0])
ok('all 6,480,000 cells bit-identical to the second decoder', q.shape == p.shape and np.array_equal(q.view('u4'), p.view('u4')))
I0, J0 = 2290, 664; rows = [l.split(',') for l in open(csv) if l.startswith('/Grid/precipitation')]; got = []
for l in rows:
    i = int(re.findall(r'\[(\d+)\]', l[0])[1]); got += [(I0 + i, J0 + k, float(x)) for k, x in enumerate(l[1:])]
ok('49 cells equal the provider server (its 2 decimals)', len(got) == 49 and all(abs(float(p[i, j]) - x) < 1e-5 for i, j, x in got), f'max {max(x for *_, x in got)} at {d["lon"][2293]:.2f}E {d["lat"][667]:.2f}')
r, s = T.aggregate(p, v)
area = lambda j: math.sin(math.radians(-90 + (j + 1) / 10)) - math.sin(math.radians(-90 + j / 10))
for i, j, name in ((229, 66, 'the wettest 1-degree cell, 49-50E 24-23S'), (198, 56, 'Cape Town cell'), (210, 60, 'Durban cell'), (99, 115, 'Miami cell'), (0, 89, 'just east of the dateline'), (359, 89, 'just west of the dateline'), (248, 178, '68-69E 88-89N, partly missing'), (214, 179, '34-35E 89-90N, 0.749995 valid, just below the cutoff')):
    a = g = t = 0.
    for x in range(i * 10, i * 10 + 10):
        for y in range(j * 10, j * 10 + 10):
            w = area(y); t += w
            if q[x, y] != T.FILL: g += w; a += w * float(q[x, y])
    want = a / g if g / t >= .75 else None; mine = float(r[j, i]) if np.isfinite(r[j, i]) else None
    ok(name, (want is None) == (mine is None) and (want is None or mine is None or abs(want - mine) < 1e-9) and abs(g / t - s[j, i]) < 1e-9, f'{want if want is None else round(want, 4)} mm/h, valid area {g / t:.6f}')
name = os.path.basename(path)
with tempfile.TemporaryDirectory() as t:
    amt = os.path.join(t, 'edit.h5'); open(amt, 'wb').write(raw)
    with h5py.File(amt, 'r+') as h: h['Grid/precipitation'].attrs['units'] = np.bytes_('mm')
    allu = open(amt, 'rb').read()
    for why, nm, data in (('renamed V07B', name.replace('V07C', 'V07B'), raw), ('renamed Late run', name.replace('HHR-E', 'HHR-L'), raw), ('renamed to the previous half hour', name.replace('S233000-E235959.1410', 'S230000-E232959.1380'), raw), ('renamed to end at 00:00:00', name.replace('E235959', 'E000000'), raw), ('cut to 3,000,000 bytes', name, raw[:3000000]), ('units changed to an amount', name, allu)):
        g = os.path.join(t, nm); open(g, 'wb').write(data); R = subprocess.run([sys.executable, os.path.join(HERE, 'imerg_proof.py'), g], capture_output=True, text=True)
        ok('refused: ' + why, R.returncode == 2 and R.stdout.startswith('REFUSED'), R.stdout.strip()[:110].replace(t, ''))
print(f'imerg_realcheck{" [BREAK=" + B + "]" if B else ""}: {n[0]} passed, {n[1]} failed'); sys.exit(1 if n[1] else 0)
