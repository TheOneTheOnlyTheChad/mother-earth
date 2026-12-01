"""Builder tests (Sun step 2 rev 2 §5.1 and §5.2). Usage: python3 test_builders.py SUN_INPUT_DIR COHO_CSV
Each case must refuse (SystemExit with 'refused') or produce the stated result."""
import hashlib, io, shutil, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import numpy as np
from PIL import Image
import build_sun_reference_2012 as R
import build_parker_coho as P

SRC, COHO = Path(sys.argv[1]), sys.argv[2]
fails = 0
def case(name, fn, want_refuse=True, check=None):
    global fails
    try:
        out = fn(); ok = (not want_refuse) and (check(out) if check else True); why = 'no refusal' if want_refuse else ''
    except SystemExit as e:
        ok = want_refuse and str(e).startswith('refused'); why = str(e)
    fails += not ok
    print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else f'  [{why}]'))

tmp = Path(tempfile.mkdtemp())
for f in R.PINS: shutil.copy(SRC / f, tmp / f)
# reference builder
bad = tmp / 'bad'; bad.mkdir(); [shutil.copy(SRC / f, bad / f) for f in R.PINS]
b = bytearray((bad / '20120601_000530_n4euA.fts').read_bytes()); b[-1] ^= 1; (bad / '20120601_000530_n4euA.fts').write_bytes(b)
case('R wrong-sha input is refused', lambda: R.build(bad))
hdr = tmp / 'hdr'; hdr.mkdir(); [shutil.copy(SRC / f, hdr / f) for f in R.PINS]
from astropy.io import fits
with fits.open(hdr / '20120601_000530_n4euB.fts', mode='update') as h:
    (h[1] if len(h) > 1 and h[0].data is None else h[0]).header['OBSRVTRY'] = 'STEREO_A'
pins = dict(R.PINS); pins['20120601_000530_n4euB.fts'] = hashlib.sha256((hdr / '20120601_000530_n4euB.fts').read_bytes()).hexdigest()
case('R header not matching the table is refused (EUVI-B labelled STEREO_A)', lambda: R.build(hdr, pins=pins))
exp = {k: v for k, v in R.EXPECT.items() if k != 'AIA20120601_0006_0193.fits'}
case('R unknown instrument (no processing entry) is refused', lambda: R.build(tmp, expect=exp))
exp2 = {k: dict(v) for k, v in R.EXPECT.items()}; exp2['AIA20120601_0006_0193.fits']['kind'] = 'HMI'
case('R unknown processing kind is refused', lambda: R.build(tmp, expect=exp2))
geo = np.load(Path(__file__).parents[2] / 'docs/research/sun-a/step2/source_id_and_mask_2048x1024.npy') >= 0
def png(a, mode='L'):
    o = io.BytesIO(); Image.fromarray(a[::-1], mode=mode).save(o, 'PNG'); return o.getvalue()
good = np.where(geo, 1, 0).astype(np.uint8)
case('R a correct mask passes check_mask', lambda: R.check_mask(png(good), geo), want_refuse=False)
case('R mask of the wrong size is refused', lambda: R.check_mask(png(good[:, :1024]), geo[:, :1024]))
u = good.copy(); u[500, 500] = 7
case('R mask with an unknown value (7) is refused', lambda: R.check_mask(png(u), geo))
g = good.copy(); i = np.argwhere(~geo)[0]; g[tuple(i)] = 1
case('R mask whose gaps differ from the geometric non-coverage by one texel is refused', lambda: R.check_mask(png(g), geo))
case('R real build: gaps equal the geometric non-coverage and --check bytes match the committed assets',
     lambda: R.build(tmp), want_refuse=False,
     check=lambda f: all((Path(__file__).parents[2] / 'assets/sun' / n).read_bytes() == b for n, b in f.items()))
# Parker builder
pb = tmp / 'coho.csv'; raw = Path(COHO).read_bytes(); pb.write_bytes(raw[:-1] + b' ')
case('P wrong sha is refused', lambda: P.build(str(pb)))
lines = raw.decode().splitlines(); miss = tmp / 'PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv'
miss.write_text('\n'.join(l for l in lines if not l.startswith('2024-12-24T05')) + '\n')
case('P a missing row is refused', lambda: P.build(str(miss), pin=hashlib.sha256(miss.read_bytes()).hexdigest()))
import json
from datetime import datetime, timezone
def ser(b): return json.loads(b)['series']
case('P fill values become "unavailable"; the 29 Dec 14:00-22:00 gap in the retained input is exercised (9 rows u)',
     lambda: P.build(COHO, t0=datetime(2024, 12, 29, 12, tzinfo=timezone.utc), n=12), want_refuse=False,
     check=lambda b: ser(b)['speed']['status'] == 'vv' + 'u' * 9 + 'v' and ser(b)['field']['status'] == 'v' * 12)
case('P the released window: 121 rows, partial-hour flag at 22 Dec 12:00 for speed and density, 97 u each, field all values',
     lambda: P.build(COHO), want_refuse=False,
     check=lambda b: all(ser(b)[k]['status'][12] == 'p' and ser(b)[k]['status'].count('u') == 97 and len(ser(b)[k]['values']) == 121 for k in ('speed', 'density'))
     and ser(b)['field']['status'] == 'v' * 121 and json.loads(b)['time']['n'] == 121)
# Sun additions A: the HAPI parameter-order evidence and the temperature series
info = Path(P.INFO).read_bytes()
bi = tmp / 'info_bad_sha.json'; bi.write_bytes(info + b' ')
case('P (A) a HAPI info file that is not the pinned one is refused', lambda: P.build(COHO, info=str(bi)))
j = json.loads(info); j['parameters'][15], j['parameters'][14] = j['parameters'][14], j['parameters'][15]
sw = tmp / 'info_swapped.json'; sw.write_bytes(json.dumps(j).encode())
case('P (A) a HAPI order with protonTemp not at column 15 is refused (even when its sha is accepted)',
     lambda: P.build(COHO, info=str(sw), info_pin=hashlib.sha256(sw.read_bytes()).hexdigest()))
case('P (A) a temperature column shift (speed column read as temperature) is caught: the output differs from the committed file and the 22 Dec 12:00 value is not 182,754 K',
     lambda: P.build(COHO, col={'temp': (11, 0)}), want_refuse=False,
     check=lambda b: b != (Path(__file__).parents[2] / 'assets/sun/parker-coho-2024-12-22_27.json').read_bytes() and ser(b)['temp']['values'][12] != 182754)
case('P (A) temperature: published integers; q only at 22 Dec 12:00; 97 u in the same rows as density; 182,754 K and 198,392 K',
     lambda: P.build(COHO), want_refuse=False,
     check=lambda b: ser(b)['temp']['status'][12] == 'q' and ser(b)['temp']['status'].count('q') == 1 and ser(b)['temp']['status'].count('u') == 97
     and [c == 'u' for c in ser(b)['temp']['status']] == [c == 'u' for c in ser(b)['density']['status']]
     and ser(b)['temp']['values'][12] == 182754 and ser(b)['temp']['values'][110] == 198392 and all(isinstance(v, int) for v in ser(b)['temp']['values'] if v is not None))
case('P real build equals the committed file', lambda: P.build(COHO), want_refuse=False,
     check=lambda b: (Path(__file__).parents[2] / 'assets/sun/parker-coho-2024-12-22_27.json').read_bytes() == b)
print(f'builders: {fails} failed')
sys.exit(1 if fails else 0)
