#!/usr/bin/env python3
"""Tests for build_animals.py (SIGNALS section 5). Needs the retained inputs:
   SIGNALS_ANIMALS_SRC=<staged _source-data/signals-animals/> SIGNALS_SOUND_SRC=<staged _source-data/signals-sound/> python3 test_build_animals.py
Each refusal case changes one input or gate in memory (or in a temporary copy) and expects the builder to refuse."""
import os, sys, io, json, shutil, tempfile, hashlib, subprocess, importlib
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
A = os.environ['SIGNALS_ANIMALS_SRC']; S = os.environ['SIGNALS_SOUND_SRC']
passed = failed = 0


def ok(name, cond, info=''):
    global passed, failed
    if cond: passed += 1
    else: failed += 1; print('FAIL', name, str(info)[:300])


def fresh():
    for m in ('build_animals', 'animals_step1_check'): sys.modules.pop(m, None)
    return importlib.import_module('build_animals')


def refuses(fn, needle):
    try: fn()
    except SystemExit as e: return needle in str(e), str(e)
    return False, 'no refusal'


def tampered_copy(name, edit):
    d = tempfile.mkdtemp(); [shutil.copy(os.path.join(A, f), d) for f in os.listdir(A)]
    p = os.path.join(d, name); b = open(p, 'rb').read(); nb = edit(b); open(p, 'wb').write(nb)
    return d + '/', hashlib.sha256(nb).hexdigest()


# 1. the committed assets and module block reproduce byte for byte
r = subprocess.run([sys.executable, os.path.join(HERE, 'build_animals.py'), A, S, '--check'], capture_output=True, text=True)
ok('1 --check: every asset and the module data block reproduce', r.returncode == 0 and 'CHECK OK' in r.stdout, r.stdout + r.stderr)
BA = fresh(); files, block = BA.build(A, S)
ok('2 ten files (5 FLAC, 4 PNG, SOURCE.json)', sorted(n.split('.')[-1] for n in files) == ['flac'] * 5 + ['json'] + ['png'] * 4, sorted(files))
src = json.loads(files['SOURCE.json'])
ok('3 SOURCE.json has no contact fields', not any(k in files['SOURCE.json'].decode() for k in ('EMAIL', 'PHONE', '@noaa.gov', '@nps.edu', 'CONTACT_NAME')))
ok('4 filter gate includes exactly 4,000 Hz (dense sweep)', src['filter']['measured']['gain_db_at_4000'] <= -60 and src['filter']['measured']['sweep_points_stopband'] >= 200001, src['filter']['measured'])
ok('5 playback upsampling gates met (flat to 900 Hz, ≤ −60 dB from 1 kHz)', src['playback_upsampling_A']['measured']['ripple_db_0_900'] <= 0.001 and src['playback_upsampling_A']['measured']['max_gain_db_1000_2000_dense'] <= -60, src['playback_upsampling_A'])
ok('6 A and 6x playback copies at 4,000 samples/s; B at 8,000; C and D at 48,000', [src['recordings'][k]['audio']['rate'] for k in 'ABCD'] == [4000, 8000, 48000, 48000] and src['recordings']['A']['x6']['rate'] == 4000)

# 7. a changed input byte is refused (pin)
d, _ = tampered_copy('SanctSound_CI01_05_plainfinmidshipman_20200607T041302Z.wav', lambda b: b[:-1] + bytes([b[-1] ^ 1]))
res = refuses(lambda: fresh().build(d, S), 'sha256 mismatch'); ok('7 tampered clip byte: refused by its pin', res[0], res[1])


def with_repin(name, edit, needle, label):
    d, h = tampered_copy(name, edit); BA = fresh(); BA.CK.PINS[name] = h
    res = refuses(lambda: BA.build(d, S), needle); ok(label, res[0], res[1])


# 8-12. metadata and corroboration assertions (the file is re-pinned so the assertion is what is tested)
with_repin('SanctSound_CI02_04.json', lambda b: b.replace(b'"Good"', b'"Compromised"', 1), 'quality', '8 deployment quality changed: refused')
with_repin('SanctSound_MB01_01_sound_clips-metadata.json', lambda b: b.replace(b'"PROCESSING_STATEMENT": ["VALUE", ""]', b'"PROCESSING_STATEMENT": ["VALUE", "x"]', 1), 'processing fields', '9 clip processing statement no longer empty: refused')
with_repin('NOAA-Navy-SanctSound_CI01_03_dolphins_1h.xml', lambda b: b.replace(b'Whistle and Moan Detector', b'Whistle Detector', 1), 'method phrase', '10 detection method phrase changed: refused')
with_repin('SanctSound_MB01_01_bluewhale.csv', lambda b: b.replace(b'2018-11-23T20:33:48.360Z', b'2018-11-23T20:33:49.360Z', 1), 'A detections', '11 blue-whale detection time changed: refused')
with_repin('SanctSound_CI01_03_dolphins_1h.csv', lambda b: b.replace(b'2019-09-04T07:00:00.000Z,0', b'2019-09-04T07:00:00.000Z,1', 1), 'D hour', '12 dolphin hour rows changed: refused')
with_repin('SanctSound_CI01_05.json', lambda b: b.replace(b'"DEPLOY_LAT": "34.0463"', b'"DEPLOY_LAT": "34.1463"', 1), 'position', '13 deployment position changed: refused')

# 14-16. gates
BA = fresh(); BA.FILTER_GATES['stop_db_max'] = -70.0; res = refuses(lambda: BA.build(A, S), 'filter stopband'); ok('14 stricter stopband gate (−70 dB at 4 kHz): refused', res[0], res[1])
BA = fresh(); BA.UP_GATES['stop_db_max'] = -120.0; res = refuses(lambda: BA.build(A, S), 'upsampling stopband'); ok('15 stricter playback-upsampling gate: refused', res[0], res[1])
BA = fresh(); BA.BUDGET['B'] = (300000, 57000); res = refuses(lambda: BA.build(A, S), 'over budget'); ok('16 audio over its byte gate: refused', res[0], res[1])

# 17. --check notices a drifted module data block
BA = fresh(); tmp = tempfile.mkdtemp(); mod = os.path.join(tmp, 'signals-animals.js')
open(mod, 'w', encoding='utf-8').write(open(BA.MODULE, encoding='utf-8').read().replace('"lo_db":-120.0', '"lo_db":-121.0', 1)); BA.MODULE = mod
sys.argv = ['x', A, S, '--check']
try: BA.main(); code = 0
except SystemExit as e: code = e.code
ok('17 --check: an edited data block differs', code == 1)

print(f'test_build_animals: {passed} passed, {failed} failed'); sys.exit(1 if failed else 0)
