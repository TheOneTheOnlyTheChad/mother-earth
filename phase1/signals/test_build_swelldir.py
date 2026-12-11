#!/usr/bin/env python3
"""Tests for build_swelldir.py (C4 assessment rev 4 §9 T1–T5, T17–T18). Expectations come from the raw text by plain
string handling, not from the builder's parser. Refusal cases mutate a copy and prove the mutation changed the bytes.
  SIGNALS_DIR_SRC=<dir with the four retained .gz> SIGNALS_SRC=<retained §3 swden .txt> python3 -I phase1/signals/test_build_swelldir.py
Exit 1 on any failure."""
import os, sys, json, gzip, hashlib, pathlib, copy
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build_swelldir as B

ROOT = pathlib.Path(__file__).resolve().parents[2]
DIR, DEN = os.environ.get('SIGNALS_DIR_SRC', ''), os.environ.get('SIGNALS_SRC', '')
passed = failed = 0
def ok(name, cond, info=''):
    global passed, failed
    if cond: passed += 1
    else: failed += 1; print('FAIL', name, str(info)[:300])
def refused(name, fn, expect=''):
    try: fn(); ok(name, False, 'not refused')
    except B.Refused as e: ok(name, expect in str(e), str(e))

texts, dens = B.load(DIR, DEN)
ASSET = (ROOT / 'assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json').read_bytes(); A = json.loads(ASSET)
ok('T0a committed asset is byte-identical to a fresh build', B.encode(B.build(texts, dens)) == ASSET)
ok('T0b asset size within the provisional 215,000 B target', len(ASSET) <= 215000, len(ASSET))

# ---- T5 lossless, exhaustive, from raw text
import datetime as dt
def raw_rows(text):
    return {' '.join(l.split()[:5]): l.split()[6:] for l in text.split('\n')[1:] if l.strip()}
slots = [(dt.datetime(2026, 10, 18, 0, 10) + dt.timedelta(minutes=30 * i)).strftime('%Y %m %d %H %M') for i in range(336)]
bad = 0
for prod, key in B.KEY.items():
    R = raw_rows(texts[prod])
    for i, s in enumerate(slots):
        if s not in R: bad += A[key][i] is not None; continue
        bad += [int(c) for c in R[s]] != A[key][i]
ok('T5 every stored value equals the printed value (4 × 336 × 46, exhaustive); absent slot null in all four', bad == 0 and all(A[k][124] is None for k in B.KEY.values()), bad)
ok('T5b scale recorded once per product: alpha 1, r 0.01', A['source']['scale'] == {'a1': 1, 'a2': 1, 'r1': 0.01, 'r2': 0.01})
ok('T5c no missing spellings seen in this sample', all(v == {} for v in A['source']['missing_spellings_seen'].values()))
ok('T26a the real zero-r2 cell is kept as printed (21 Oct 14:40, 0.0525 Hz: r2 = 0, alpha2 printed)', A['r2'][173][4] == 0 and isinstance(A['a2'][173][4], int))

# ---- T1 refusals by mutated copies
def mut(prod, f):
    t = copy.deepcopy(texts); new = f(t[prod]); assert new != t[prod], 'mutation did not apply'; t[prod] = new; return t
first = lambda s: s.split('\n')[1]
refused('T1b header label rounded (.0325 -> .033)', lambda: B.build(mut('swdir', lambda s: s.replace(' .0325', '  .033', 1)), dens), 'header labels differ')
refused('T1c header labels reordered', lambda: B.build(mut('swr1', lambda s: s.replace('.0325  .0375', '.0375  .0325', 1)), dens), 'header labels differ')
refused('T1d DWA-style header (T18)', lambda: B.build(mut('swr2', lambda s: s.replace('.0325', '.03  ', 1)), dens), 'header labels differ')
refused('T1e stamp off the density grid', lambda: B.build(mut('swdir2', lambda s: s.replace('2026 10 18 00 10', '2026 10 18 00 11', 1)), dens), 'stamps differ')
refused('T1f extra stamp (the absent half-hour filled)', lambda: B.build(mut('swdir', lambda s: s.replace('2026 10 20 14 40', '2026 10 20 14 10', 1)), dens), 'stamps differ')
refused('T1g unknown representation (decimal where integers are printed)', lambda: B.build(mut('swdir', lambda s: s.replace(first(s), first(s)[:16] + first(s)[16:].replace(' 256', '25.6', 1), 1)), dens), 'representation')
refused('T1h alpha out of range, not a documented spelling (361)', lambda: B.build(mut('swdir', lambda s: s.replace(first(s), first(s)[:16] + first(s)[16:].replace(' 256', ' 361', 1), 1)), dens), 'outside')
refused('T1i r out of range (101)', lambda: B.build(mut('swr2', lambda s: s.replace(first(s), first(s)[:16] + first(s)[16:].replace('  99', ' 101', 1), 1)), dens), 'outside')
refused('T1j blank line inside data', lambda: B.build(mut('swr1', lambda s: s.replace('\n2026 10 02', '\n\n2026 10 02', 1)), dens), 'blank line')
refused('T1k negative value', lambda: B.build(mut('swr1', lambda s: s.replace(first(s), first(s)[:16] + first(s)[16:].replace('  54', ' -54', 1), 1)), dens), 'representation')
refused('T1l density text not §3\'s pin', lambda: B.load(DIR, '/dev/null'), 'density text does not match')
# T1a for real: a tampered .gz copy
import tempfile, shutil
with tempfile.TemporaryDirectory() as td:
    for p in B.PINS: shutil.copy(pathlib.Path(DIR) / B.NAME.format(p), td)
    f = pathlib.Path(td) / B.NAME.format('swdir'); b = bytearray(f.read_bytes()); b[100] ^= 1; f.write_bytes(bytes(b))
    refused('T1a a tampered .gz is refused by its pin', lambda: B.load(td, DEN), '.gz does not match')

# ---- T2 legitimate values accepted (constructed cells)
for prod, c in [('swdir', '0'), ('swdir', '99'), ('swdir', '359'), ('swdir', '360'), ('swr1', '0'), ('swr1', '1'), ('swr1', '99'), ('swr1', '100')]:
    try: v = B.cell(c, prod, 'T2'); ok(f'T2 {prod} {c} accepted as printed', v == int(c), v)
    except B.Refused as e: ok(f'T2 {prod} {c} accepted', False, e)
# 99.0 is a legitimate value in a decimal-printing product; here the recorded representation is integer, so it is refused as a
# representation change (not as a sentinel), and a decimal product would need its own reviewed representation rule.
refused('T2b 99.0 in an integer-printed product is a representation change, not a sentinel', lambda: B.cell('99.0', 'swr1', 'T2'), 'representation')

# ---- T3 scaling once (the builder stores printed hundredths; the page scales by 0.01 exactly once)
ok('T3a printed r 85 and 99 are stored as 85 and 99 with scale 0.01 → 0.85 and 0.99', B.cell('85', 'swr1', 'x') * A['source']['scale']['r1'] == 0.85 and B.cell('99', 'swr1', 'x') * 0.01 == 0.99)
small = B.build(mut('swr1', lambda s: s.replace(first(s), first(s)[:16] + ''.join(f'{1:>7}' for _ in range(47)), 1)), dens)
ok('T3b a record of small printed r values (all 1) is not treated as pre-normalised: stored 1, scale still 0.01', small['source']['scale']['r1'] == 0.01)
ws = B.encode(dict(A, r1=[[v * 100 if v is not None else None for v in r] if r else None for r in A['r1']]))
ok('T3c a wrong-scale mutation (×100) changes the asset bytes (caught by the pinned output)', ws != ASSET)

# ---- T4 documented missing spellings only, per product
ok('T4a 999 and 999.0 are null for alpha; 999 and 999.00 for r', B.cell('999', 'swdir', 'x') is None and B.cell('999.0', 'swdir2', 'x') is None and B.cell('999.00', 'swr2', 'x') is None)
refused('T4b 999.00 is not an alpha spelling', lambda: B.cell('999.00', 'swdir', 'x'), 'representation')
def set_cell(text, stamp, col, val):   # col 0 = the 0.020 Hz noise band, col 1 = 0.0325 Hz
    out = []
    for l in text.split('\n'):
        if l.startswith(stamp): f = l.split(); f[5 + col] = val; l = ' '.join(f)
        out.append(l)
    return '\n'.join(out)
m = B.build(mut('swr1', lambda s: set_cell(s, '2026 10 21 14 40', 1, '999')), dens)
ok('T4c missing r1 (documented 999) becomes null for r1 only; alpha1, alpha2, r2 of that cell untouched', m['r1'][173][0] is None and m['a1'][173][0] == A['a1'][173][0] and m['a2'][173][0] == A['a2'][173][0] and m['r2'][173][0] == A['r2'][173][0], m['r1'][173][:2])
ok('T4d the documented spelling is counted in the asset record', m['source']['missing_spellings_seen']['swr1'] == {'999': 1}, m['source']['missing_spellings_seen'])

# ---- T17 check 2 path: an altered density copy is refused, §3 untouched
with tempfile.NamedTemporaryFile(delete=False) as tf:
    b = bytearray(pathlib.Path(DEN).read_bytes()); b[2000] ^= 1; tf.write(bytes(b))
refused('T17 an altered density text is refused (no rebuild of §3 happens here)', lambda: B.load(DIR, tf.name), 'density text does not match')
os.unlink(tf.name)
# §3's released files, pinned to their bytes on main 74c07b56 (works outside a git checkout; GPT's preview review, 11 Dec)
S3 = {'assets/signals/swell/ndbc41025-2026-10-18_24-R1.json': '1fb5fd1bf36798847e1e41c5eebbac3c90456a87c360974c972cb7fb390ab6bb',
      'assets/signals/swell/SOURCE.json': '213043ce3e4fbd1b99dc5c18835de71c8bf74866ea7e8dc9dad933ecdba112c4',
      'phase1/signals/build_swell.py': '14238ab326b893c0986dcd97cfd9d155296fa4d6d3e145ae7942d6b5839636db'}
bad3 = [f for f, h in S3.items() if not (ROOT / f).exists() or hashlib.sha256((ROOT / f).read_bytes()).hexdigest() != h]
ok('T17b §3 asset, SOURCE and builder are byte-identical to main (pinned hashes; no git needed)', not bad3, bad3)

print(f'test_build_swelldir: {passed} passed, {failed} failed'); sys.exit(1 if failed else 0)
