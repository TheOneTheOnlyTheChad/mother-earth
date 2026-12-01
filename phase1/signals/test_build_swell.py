#!/usr/bin/env python3
"""Tests for build_swell.py. Expected values are derived independently from the raw source text
(plain string handling, not the builder's parser), then compared with the committed asset.
  SIGNALS_SRC=<retained ndbc-41025-swden-2026-10-qc.txt> python3 phase1/signals/test_build_swell.py
Refusal breaks: each mutates a copy of the source, proves the mutation applied (bytes changed), and
requires the builder's parser to refuse it. Exit 1 on any failure."""
import os, sys, json, math, hashlib, pathlib, subprocess, tempfile, shutil
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build_swell as B

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC = pathlib.Path(os.environ.get('SIGNALS_SRC', ''))
ASSET = ROOT / 'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json'
passed = failed = 0
def ok(name, cond, info=''):
    global passed, failed
    if cond: passed += 1
    else: failed += 1; print('FAIL', name, str(info)[:300])

raw = SRC.read_bytes()
meta = json.loads((ROOT / 'assets/signals/swell/SOURCE.json').read_text())
ok('source sha256 equals the SOURCE.json pin', hashlib.sha256(raw).hexdigest() == meta['source_sha256'])
asset_bytes = ASSET.read_bytes(); A = json.loads(asset_bytes)

# independent expectations from raw text
lines = [l for l in raw.decode('ascii').splitlines()[1:] if l.strip()]
by_stamp = {}
for l in lines:
    f = l.split(); by_stamp['%s-%s-%sT%s:%sZ' % tuple(f[:5])] = f[5:]
win = sorted(k for k in by_stamp if '2026-10-18T00:10Z' <= k <= '2026-10-24T23:40Z')
ok('335 source records in the window', len(win) == 335, len(win))
# slot grid
import datetime as dt
t0 = dt.datetime.strptime(A['slot0'], '%Y-%m-%dT%H:%MZ')
slots = [(t0 + dt.timedelta(minutes=A['step_min'] * i)).strftime('%Y-%m-%dT%H:%MZ') for i in range(A['nslots'])]
ok('336 slots from 18 Oct 00:10 every 30 min', A['nslots'] == 336 and A['step_min'] == 30 and A['slot0'] == '2026-10-18T00:10Z' and slots[-1] == '2026-10-24T23:40Z')
ok('rows = slots', len(A['s']) == 336)
nulls = [slots[i] for i, r in enumerate(A['s']) if r is None]
ok('exactly one absent slot, 20 Oct 14:10 UTC, kept as null', nulls == ['2026-10-20T14:10Z'], nulls)
ok('every window record is in its slot', all(slots[i] in by_stamp for i, r in enumerate(A['s']) if r is not None) and set(win) == {s for s, r in zip(slots, A['s']) if r is not None})
# values reproduce source text (band 1 dropped)
mism = [(s, j) for s, r in zip(slots, A['s']) if r is not None for j, v in enumerate(r) if v != float(by_stamp[s][j + 1])]
ok('all 46 x 335 values equal the printed source values (band 1 dropped)', not mism, mism[:3])
ok('band 1 in source is 0.00 in every window record', all(by_stamp[s][0] == '0.00' for s in win))
ok('46 centres 0.0325-0.485 Hz', len(A['freq']) == 46 and A['freq'][0] == 0.0325 and A['freq'][-1] == 0.485)
ok('widths per NDBC table', A['bw'] == [0.005] * 13 + [0.010] * 26 + [0.020] * 7)
edges_ok = all(abs((A['freq'][i] + A['bw'][i] / 2) - (A['freq'][i + 1] - A['bw'][i + 1] / 2)) < 1e-9 for i in range(45))
ok('band edges contiguous 0.030-0.495 Hz', edges_ok and abs(A['freq'][0] - A['bw'][0] / 2 - 0.030) < 1e-9 and abs(A['freq'][-1] + A['bw'][-1] / 2 - 0.495) < 1e-9)
nine = [(s, j) for s in win for j, c in enumerate(by_stamp[s]) if c == '9.99']
ok('three 9.99 cells in the source window', len(nine) == 3, nine)
ok('the three 9.99 cells survive in the asset', all(A['s'][slots.index(s)][j - 1] == 9.99 for s, j in nine))
zeros_src = sum(c == '0.00' for s in win for c in by_stamp[s][1:])
zeros_asset = sum(v == 0 for r in A['s'] if r for v in r)
ok('reported-zero count equal (source 0.00 cells, band 1 excluded)', zeros_src == zeros_asset and zeros_src == 1944, (zeros_src, zeros_asset))
mx = max((float(c), s, j) for s in win for j, c in enumerate(by_stamp[s][1:]))
ok('maximum 46.47 m2/Hz at 19 Oct 19:10, 0.0775 Hz', mx[0] == 46.47 and mx[1] == '2026-10-19T19:10Z' and A['freq'][mx[2]] == 0.0775, mx)
hm = {s: 4 * math.sqrt(sum(v * w for v, w in zip(r, A['bw']))) for s, r in zip(slots, A['s']) if r}
best = max(hm, key=hm.get)
ok('computed Hm0 maximum 4.91 m at 19 Oct 19:10', best == '2026-10-19T19:10Z' and round(hm[best], 2) == 4.91, (best, hm[best]))
ok('computed Hm0 minimum 1.63 m', round(min(hm.values()), 2) == 1.63)
ok('SOURCE.json embedded unchanged', A['source'] == meta)
ok('no NaN/negative/>=999 in the asset', all(math.isfinite(v) and 0 <= v < 999 for r in A['s'] if r for v in r))
ok('asset size within the 85 KB budget', len(asset_bytes) <= 85000, len(asset_bytes))
# --check reproduces; a tampered asset fails --check
r = subprocess.run([sys.executable, str(ROOT / 'phase1/signals/build_swell.py'), str(SRC), '--check'], capture_output=True, text=True)
ok('--check reproduces the committed asset', r.returncode == 0, r.stdout + r.stderr)

# refusal breaks
def mutate(name, fn):
    m = fn(raw)
    if m == raw:
        print(f'BREAK {name} did not apply'); sys.exit(2)
    print(f'BREAK applied (pattern found): {name}')
    try:
        B.parse(m, None if name != 'wrong-hash' else meta['source_sha256'])
        ok(f'break {name} refused', False, 'parser accepted it')
    except B.Refused as e:
        ok(f'break {name} refused', True)
L = raw.split(b'\n')
def rep_line(i, f): L2 = list(L); L2[i] = f(L2[i]); return b'\n'.join(L2)
mutate('wrong-hash', lambda b: b.replace(b'46.47', b'46.48', 1))
mutate('short-row', lambda b: rep_line(5, lambda l: l.rsplit(b' ', 2)[0]))
mutate('non-numeric', lambda b: rep_line(5, lambda l: l[:-4] + b'MM  '))
mutate('ge-999', lambda b: rep_line(5, lambda l: l.replace(b'  0.00', b'999.00', 1)))
mutate('negative', lambda b: rep_line(5, lambda l: l.replace(b'  0.00', b' -0.01', 1)))
mutate('duplicate-time', lambda b: b'\n'.join(L[:6] + [L[5]] + L[6:]))
mutate('out-of-order', lambda b: b'\n'.join(L[:5] + [L[6], L[5]] + L[7:]))
mutate('changed-header', lambda b: rep_line(0, lambda l: l.replace(b'.0775', b'.0780')))
mutate('off-grid-time', lambda b: rep_line(5, lambda l: l[:14] + b'15' + l[16:]))
mutate('nan-cell', lambda b: rep_line(5, lambda l: l.replace(b'  0.00', b'   nan', 1)))
# tampered asset fails --check
tmp = tempfile.mkdtemp(); bak = pathlib.Path(tmp) / 'a.json'; shutil.copy(ASSET, bak)
try:
    ASSET.write_bytes(asset_bytes.replace(b'46.47', b'46.48', 1))
    print('BREAK applied (pattern found): asset-tamper')
    r = subprocess.run([sys.executable, str(ROOT / 'phase1/signals/build_swell.py'), str(SRC), '--check'], capture_output=True, text=True)
    ok('break asset-tamper fails --check', r.returncode != 0)
finally:
    shutil.copy(bak, ASSET); shutil.rmtree(tmp)
ok('asset restored', ASSET.read_bytes() == asset_bytes)
print(f'test_build_swell: {passed} passed, {failed} failed')
sys.exit(1 if failed else 0)
