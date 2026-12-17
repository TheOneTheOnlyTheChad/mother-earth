#!/usr/bin/env python3
"""Re-pin the D-1 tiles proof: sha384 SRI and ?v= for every module whose bytes changed, in signals.html.
Run from the repo root. Prints each file's size and pin. Only touches the script/link tags named below."""
import base64, hashlib, re, sys
V = sys.argv[1] if len(sys.argv) > 1 else '202612170900'
FILES = ['signals-landsat.js', 'signals-s2pair.js', 'signals-s1pair.js', 'signals-sound.js', 'signals-soundscape.js', 'signals-gw.js',
         'signals-tiles.js', 'signals-tiles.css',
         # D-2: modules given pause/resume/release (or a close(msg) passthrough or a state getter)
         'signals-spectral.js', 'signals-animals.js', 'signals-seismic.js', 'signals-seismic-compare.js', 'signals-seismic-modes.js',
         'signals-infrasound.js', 'signals-schumann.js', 'signals-magnetic.js', 'signals-iono.js', 'signals-solar.js',
         'signals-radioastro.js', 'signals-radio.js', 'signals-bandplan.js']
html = open('signals.html', encoding='utf-8').read()
for f in FILES:
    b = open(f, 'rb').read()
    sri = 'sha384-' + base64.b64encode(hashlib.sha384(b).digest()).decode()
    pat = re.compile(r"(\.(?:src|href)=')" + re.escape(f) + r"\?v=[0-9]+(';\w+\.integrity=')sha384-[A-Za-z0-9+/=]+(')")
    html, n = pat.subn(lambda m: m.group(1) + f + '?v=' + V + m.group(2) + sri + m.group(3), html)
    if n != 1: sys.exit(f'{f}: expected one tag, found {n}')
    print(f, len(b), sri)
# D-2 R1: build_iono.py writes the overview loader with the ionogram's key, so the overview's ?v= follows it (its SRI is unchanged)
html, n = re.subn(r"(s\.src='signals-overview\.js\?v=)[0-9]+(')", lambda m: m.group(1) + V + m.group(2), html)
if n != 1: sys.exit(f'signals-overview.js: expected one tag, found {n}')
# D-2: signals.js (section 3, a plain script tag without SRI) gets the same ?v=
html, n = re.subn(r'src="signals\.js\?v=[0-9]+"', 'src="signals.js?v=' + V + '"', html)
if n != 1: sys.exit(f'signals.js: expected one tag, found {n}')
open('signals.html', 'w', encoding='utf-8').write(html)
