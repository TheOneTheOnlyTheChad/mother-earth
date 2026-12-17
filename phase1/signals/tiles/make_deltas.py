#!/usr/bin/env python3
"""Write phase1/signals/tiles/reviewed-deltas.json: for each module the SIGNALS tiles release changes, the exact reviewed
edits as [old, new] text pairs against its released file at BASE (main before the release). Applying them in order to the
released file must give the candidate file exactly; each old text occurs exactly once when applied. Suites use it as the
current successor of their frozen-file identity gates: "this module is its released file plus only the reviewed delta".
Run from the repo root:  python3 phase1/signals/tiles/make_deltas.py <base-commit>"""
import difflib, json, subprocess, sys
BASE = sys.argv[1] if len(sys.argv) > 1 else 'd5a9e2f74c6c878aeb0cf33ee468426ddb01deaa'
FILES = ['signals.js', 'signals-landsat.js', 'signals-s2pair.js', 'signals-s1pair.js', 'signals-sound.js', 'signals-soundscape.js', 'signals-gw.js',
         'signals-spectral.js', 'signals-animals.js', 'signals-seismic.js', 'signals-seismic-compare.js', 'signals-seismic-modes.js',
         'signals-infrasound.js', 'signals-schumann.js', 'signals-magnetic.js', 'signals-iono.js', 'signals-solar.js',
         'signals-radioastro.js', 'signals-radio.js', 'signals-bandplan.js']
def apply(text, pairs):
    for old, new in pairs:
        if text.count(old) != 1: raise SystemExit(f'not unique: {old[:60]!r}')
        text = text.replace(old, new)
    return text
out = {'note': 'Reviewed SIGNALS tiles lifecycle deltas (D-1, D-2, D-2 R1) against each module as released at base. See make_deltas.py.', 'base': BASE, 'files': {}}
for f in FILES:
    a = subprocess.run(['git', 'show', f'{BASE}:{f}'], capture_output=True, check=True).stdout.decode('utf-8')
    b = open(f, encoding='utf-8').read()
    al, bl = a.splitlines(keepends=True), b.splitlines(keepends=True)
    pairs = []
    for tag, i1, i2, j1, j2 in reversed(difflib.SequenceMatcher(None, al, bl, autojunk=False).get_opcodes()):
        if tag == 'equal': continue
        c = 1
        while True:   # widen with unchanged context lines until the old text is unique in the released file
            lo, hi = max(0, i1 - c), min(len(al), i2 + c)
            old = ''.join(al[lo:hi]); new = ''.join(al[lo:i1]) + ''.join(bl[j1:j2]) + ''.join(al[i2:hi])
            if a.count(old) == 1: break
            c += 1
        pairs.append([old, new])
    if apply(a, pairs) != b: raise SystemExit(f'{f}: deltas do not rebuild the candidate')
    out['files'][f] = pairs
    print(f, len(pairs), 'edits')
open('phase1/signals/tiles/reviewed-deltas.json', 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
