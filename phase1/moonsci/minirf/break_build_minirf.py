#!/usr/bin/env python3
"""Mutation check for test_build_minirf.py: each mutant builder writes a page file to a temporary path; the tests must FAIL on every one.
Every mutant also has the builder's own plane-hash and source-range stops switched off, so it is the TESTS that must notice (not vacuous).
Usage: python3 -I phase1/moonsci/minirf/break_build_minirf.py --src <dir with the two retained files>
"""
import argparse, os, subprocess, sys, tempfile

ap = argparse.ArgumentParser(); ap.add_argument('--src', required=True); a = ap.parse_args()
HERE = os.path.dirname(os.path.abspath(__file__))
BUILDER = os.path.join(HERE, '..', 'build_minirf.py'); TEST = os.path.join(HERE, 'test_build_minirf.py')
src = open(BUILDER).read()
OFF = [("    if sha(pb) != PLANE_SHA:\n", "    if False:\n"), ("    if {k: st[k] for k in EXPECT} != EXPECT:\n", "    if False:\n")]
MUT = {
    'truncate': ('h = np.floor(np.abs(x) * 100 + 0.5) * np.sign(x)', 'h = np.floor(np.abs(x) * 100) * np.sign(x)'),
    'twostage': ('h = np.floor(np.abs(x) * 100 + 0.5) * np.sign(x)', 'h = np.floor((np.floor(np.abs(x) * 1000 + 0.5) + 5) / 10) * np.sign(x)'),
    'flipped': ("plane = np.where(shown, h, SENT).astype('<u2')", "plane = np.where(shown, h, SENT).astype('<u2')[::-1].copy()"),
    'transposed': ("plane = np.where(shown, h, SENT).astype('<u2')", "plane = np.where(shown, h, SENT).astype('<u2').T.copy()"),
    'shiftcol': ("plane = np.where(shown, h, SENT).astype('<u2')", "plane = np.roll(np.where(shown, h, SENT).astype('<u2'), 1, axis=1)"),
    'nullzero': ("plane = np.where(shown, h, SENT).astype('<u2')", "plane = np.where(shown, h, 0).astype('<u2')"),
    'colourhigh86': ("CLO, CHI, st['min']", "CLO, CHI + 1, st['min']"),
    'version2': ("MAGIC, VERSION, HDR, NP", "MAGIC, VERSION + 1, HDR, NP"),
    'S0': ("struct.pack_into('<ddddd', hd, 32, SCALE_KM, S0, L0", "struct.pack_into('<ddddd', hd, 32, SCALE_KM, S0 + 0.5, L0"),
    'reserved': ("hd[96:128] = bytes.fromhex(SRC['img'][1])", "hd[96:128] = bytes.fromhex(SRC['img'][1]); hd[80] = 1"),
    'labelhash': ("hd[128:160] = hashlib.sha256(lbl_b).digest()", "hd[128:160] = hashlib.sha256(raw['img']).digest()"),
}
caught = 0
for name, (x, y) in MUT.items():
    s = src
    for p, q in OFF + [(x, y)]:
        assert s.count(p) == 1, 'mutation pattern missing: ' + name + ' / ' + p[:40]
        s = s.replace(p, q)
    with tempfile.TemporaryDirectory() as d:
        b = os.path.join(d, 'build_minirf_mut.py'); out = os.path.join(d, 'out.bin.gz')
        open(b, 'w').write(s)
        r = subprocess.run([sys.executable, '-I', b, '--src', a.src, '--out', out], capture_output=True, text=True)
        if r.returncode != 0 or not os.path.exists(out):
            print(f'{name}: NOT CAUGHT (the mutant builder refused, so the tests were never asked: {(r.stdout + r.stderr).strip()[-120:]})'); continue
        t = subprocess.run([sys.executable, '-I', TEST, '--src', a.src, '--file', out], capture_output=True, text=True)
        last = t.stdout.strip().splitlines()[-1] if t.stdout.strip() else ''
        if t.returncode != 0: caught += 1; print(f'{name}: caught ({last})')
        else: print(f'{name}: NOT CAUGHT ({last})')
print(f'break_build_minirf: {caught}/{len(MUT)} mutants caught')
sys.exit(0 if caught == len(MUT) else 1)
