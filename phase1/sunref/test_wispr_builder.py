"""Builder tests for the WISPR still (Sun additions C). Usage: python3 test_wispr_builder.py FITS
Each case must refuse (SystemExit with 'refused') or produce the stated result."""
import hashlib, io, sys, tempfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import build_wispr_still as W
FITS = sys.argv[1]; ROOT = Path(__file__).parents[2]; fails = 0
def case(name, fn, want_refuse=True, check=None):
    global fails
    try:
        out = fn(); ok = (not want_refuse) and (check(out) if check else True); why = 'no refusal' if want_refuse else ''
    except SystemExit as e:
        ok = want_refuse and str(e).startswith('refused'); why = str(e)
    fails += not ok; print(('PASS ' if ok else 'FAIL ') + name + ('' if ok else f'  [{why}]'))
tmp = Path(tempfile.mkdtemp()); bad = tmp / 'bad.fits'; raw = bytearray(Path(FITS).read_bytes()); raw[-1] ^= 1; bad.write_bytes(raw)
case('C a FITS that is not the pinned file is refused', lambda: W.build(str(bad)))
case('C a sidecar date that is not the header\'s is refused (DATE-AVG expected one second later)', lambda: W.build(FITS, expect=dict(W.EXPECT, **{'DATE-AVG': '2024-12-24T11:50:48.507'})))
case('C the outer camera is refused (DETECTOR expected 2)', lambda: W.build(FITS, expect=dict(W.EXPECT, DETECTOR=2)))
case('C a different calibration identifier is refused (the older VERS_CAL=20200915)', lambda: W.build(FITS, expect=dict(W.EXPECT, VERS_CAL='20200915')))
case('C real build: north -9.62 deg at the centre, not mirrored, Sun to the left, and the committed WebP and sidecar reproduced byte for byte',
     lambda: W.build(FITS), want_refuse=False,
     check=lambda r: (ROOT / 'assets/sun/wispr/wispr-inner-20241224T115047.webp').read_bytes() == r[0] and (ROOT / 'assets/sun/wispr/wispr-inner-20241224T115047.json').read_bytes() == r[1]
     and b'"north_at_centre_deg_from_up": -9.62' in r[1] and b'"mirrored": false' in r[1] and b'"sun_side": "left"' in r[1])
print(f'wispr builder: {fails} failed'); sys.exit(1 if fails else 0)
