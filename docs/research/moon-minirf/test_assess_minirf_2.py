"""Focused checks for assess_minirf_2.py (GPT rev 1 review R3): fail-closed inputs and tie-aware ranks.

Usage: python3 -I test_assess_minirf_2.py <minirf source dir> <ldem_75s_240m.img>
Each case builds a temporary input folder (copies; altered where stated), runs the assessment and checks
the exit status and the failure message. The intact case runs twice and must give byte-identical output.
"""
import hashlib, os, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, 'assess_minirf_2.py')
SRC, LDEM = sys.argv[1], sys.argv[2]
FILES = ['minirf-docs-labels-2026-11-28.json', 'lsz_xxxxx_3cp_pfu_90s000_v1.img',
         'lsz_xxxxx_3s1_pfu_90s000_v1.img', 'global_cpr_32ppd_lines-16-every-32.bin']
results = []
def run(src, ldem, out):
    p = subprocess.run([sys.executable, '-I', SCRIPT, src, ldem, out], capture_output=True, text=True)
    return p.returncode, (p.stdout + p.stderr)
def case(name, alter=None, ldem_alter=None, expect_fail=True, expect_text='FAIL (closed)'):
    with tempfile.TemporaryDirectory() as d:
        for f in FILES:
            shutil.copy(os.path.join(SRC, f), d)
        ldem = LDEM
        if alter:
            alter(d)
        if ldem_alter:
            ldem = os.path.join(d, 'ldem.img'); shutil.copy(LDEM, ldem); ldem_alter(ldem)
        rc, txt = run(d, ldem, os.path.join(d, 'out.json'))
        ok = (rc != 0 and expect_text in txt) if expect_fail else rc == 0
        results.append((name, ok, rc, txt.strip().splitlines()[-1][:120] if txt.strip() else ''))
def flip(path, off):
    b = bytearray(open(path, 'rb').read()); b[off] ^= 1; open(path, 'wb').write(bytes(b))
def trunc(path, n):
    b = open(path, 'rb').read(); open(path, 'wb').write(b[:-n])
case('CPR one bit flipped', lambda d: flip(os.path.join(d, FILES[1]), 3_000_000))
case('S1 one bit flipped', lambda d: flip(os.path.join(d, FILES[2]), 100))
case('global sample truncated by 4 bytes', lambda d: trunc(os.path.join(d, FILES[3]), 4))
case('documents package altered', lambda d: flip(os.path.join(d, FILES[0]), 5000))
case('documents package not JSON', lambda d: open(os.path.join(d, FILES[0]), 'w').write('{'), expect_text='')
case('LOLA DEM truncated', ldem_alter=lambda p: trunc(p, 2))
case('CPR file missing', lambda d: os.remove(os.path.join(d, FILES[1])), expect_text='')
# selftest (average ranks, scipy value, ordinal differs)
p = subprocess.run([sys.executable, '-I', SCRIPT, '--selftest'], capture_output=True, text=True)
results.append(('rank selftest', p.returncode == 0 and 'selftest PASS' in p.stdout, p.returncode, p.stdout.strip()))
# intact twice, byte-identical
with tempfile.TemporaryDirectory() as d:
    r1 = run(SRC, LDEM, os.path.join(d, 'a.json')); r2 = run(SRC, LDEM, os.path.join(d, 'b.json'))
    h1 = hashlib.sha256(open(os.path.join(d, 'a.json'), 'rb').read()).hexdigest()
    h2 = hashlib.sha256(open(os.path.join(d, 'b.json'), 'rb').read()).hexdigest()
    results.append(('intact twice, identical output', r1[0] == 0 and r2[0] == 0 and h1 == h2, r1[0], h1))
fails = 0
for name, ok, rc, msg in results:
    print(('PASS ' if ok else 'FAIL ') + name + ' | rc=' + str(rc) + ' | ' + msg)
    fails += not ok
print('%d checks, %d failed' % (len(results), fails))
sys.exit(1 if fails else 0)
