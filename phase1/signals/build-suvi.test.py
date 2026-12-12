#!/usr/bin/env python3
"""C25/C26: transform fixture proof for build-suvi.py (assessment rev 2, section 9 item 10; L = 1, H = 100)."""
import importlib.util, os, sys
import numpy as np

spec = importlib.util.spec_from_file_location('b', os.path.join(os.path.dirname(__file__), 'build-suvi.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
ok = fail = 0
def check(name, cond):
    global ok, fail
    if cond: ok += 1
    else: fail += 1; print('FAIL', name)

blk = lambda v: np.array(v, dtype=np.float64).reshape(2, 2)
nan = np.nan
cases = [([1, 4, 9, 16], 7.5, 112), ([nan, -1, 0, 4], 4.0, 77), ([0.5] * 4, 0.5, 0), ([200, 300, 100, 400], 250.0, 255)]
for v, mean, u8 in cases:
    a = B.aggregate(blk(v))
    check(f'mean {v}', abs(a[0, 0] - mean) < 1e-12)
    u, lo, hi = B.tone(a, 1.0, 100.0)
    check(f'8-bit {v}', int(u[0, 0]) == u8)
check('log-of-mean, not mean-of-logs (112, not 88)', int(B.tone(B.aggregate(blk([1, 4, 9, 16])), 1.0, 100.0)[0][0, 0]) != 88)
a = B.aggregate(blk([nan, nan, 0, -2]))
u, lo, hi = B.tone(a, 1.0, 100.0)
check('all-invalid block -> NaN, 0, not counted low or high', np.isnan(a[0, 0]) and u[0, 0] == 0 and not lo[0, 0] and not hi[0, 0])
check('low clip counted', bool(B.tone(B.aggregate(blk([0.5] * 4)), 1.0, 100.0)[1][0, 0]))
check('high clip counted', bool(B.tone(B.aggregate(blk([200, 300, 100, 400])), 1.0, 100.0)[2][0, 0]))
for name, pop in [('H <= L', np.full(2000, 5.0)), ('population < 1000', np.linspace(1, 10, 999))]:
    try: B.display_range(pop); check(f'degenerate {name} raises', False)
    except B.BuildError: check(f'degenerate {name} raises', True)
L, H = B.display_range(np.linspace(1, 1000, 5000))
check('range: H is the maximum, L the 1st percentile', H == 1000.0 and abs(L - np.percentile(np.linspace(1, 1000, 5000), 1)) < 1e-12)
# C26: one fixed (L, H) for every frame; a per-frame autoscale would give two different maps for the same value
f1, f2 = np.array([[5.0, 20.0], [20.0, 50.0]]), np.array([[5.0, 20.0], [20.0, 90.0]])
u1 = B.tone(f1, 1.0, 100.0)[0]; u2 = B.tone(f2, 1.0, 100.0)[0]
check('fixed map: equal values map equally across frames', u1[0, 1] == u2[0, 1])
auto = lambda f: B.tone(f, float(f.min()), float(f.max()) if f.max() > f.min() else float(f.min()) * 10)[0]
check('autoscale control differs (the fault this guards against)', auto(f1)[0, 1] != auto(f2)[0, 1])
print(f'build-suvi fixtures: {ok} passed, {fail} failed'); sys.exit(1 if fail else 0)
