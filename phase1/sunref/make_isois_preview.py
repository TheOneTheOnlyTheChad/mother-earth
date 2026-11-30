"""Writes the git-ignored local preview page sun-isois-preview.html = sun.html + the private IS☉IS section and script (Sun additions B).
The committed sun.html is never changed by this. Usage: python3 make_isois_preview.py"""
from pathlib import Path
root = Path(__file__).parents[2]; s = (root / 'sun.html').read_text()
sec = '''  <section id="isois-data" class="pdata" aria-labelledby="is-h">
    <h3 id="is-h">Energetic protons at Parker (private prototype)</h3>
    <p id="is-state" class="cstate" role="status">loading…</p>
    <p id="is-read" class="pdread" aria-live="polite"></p>
    <div id="is-chart"></div>
    <p class="cscale"><span>PRIVATE PROTOTYPE — not published. IS☉IS EPI-Hi High Energy Telescope, side A (looking sunward along the nominal Parker spiral), protons 11.3–13.5 MeV, hourly records from release 27. Each record is matched to the hour above that it overlaps by more than half; its own mid-time is given in the readout. The orbit shows that hour, not Parker’s position at the record’s exact mid-time. Team flags are shown under Mother Earth’s display rule; gaps are left as gaps. Thanks to the Integrated Science Investigation of the Sun (IS☉IS) Science Team (PI: David McComas, Princeton University).</span></p>
  </section>

'''
a = '  <section id="wispr-still"'
assert s.count(a) == 1
s = s.replace(a, sec + a).replace('</head>', '<style>body.craft .isw{stroke:var(--plane);stroke-width:1;opacity:.7}body.craft .isc{fill:var(--warn)}</style>\n</head>', 1)
s = s.replace('<script src="wisprstill.js', '<script src="isoisdata.js?v=proto"></script>\n<script src="wisprstill.js', 1)
(root / 'sun-isois-preview.html').write_text(s); print('wrote sun-isois-preview.html (git-ignored)')
