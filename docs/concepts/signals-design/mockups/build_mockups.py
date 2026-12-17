#!/usr/bin/env python3
"""Builds the static SIGNALS tiles + central viewer mockups, rev 2 (design review only, 17 Dec 2026).
Writes HTML beside this script; released assets are used read-only by relative path; no module code is loaded
and nothing here is served by the site. Rev 1 is preserved unchanged in ./rev1/ (only its asset paths were
re-pointed after the move). Run: python3 build_mockups.py"""
import html, pathlib
HERE = pathlib.Path(__file__).resolve().parent
A = '../../../../assets/signals'

BANNER = ('<div class="mockbanner">MOCKUP rev 2 for design review (17 Dec 2026): a static picture of a proposed layout, not the released page. '
          'Released pictures are used read-only; panels marked “drawn by the existing module” are stand-ins; status lines show what tracked state would report.</div>')
HEADER = '''<header class="top"><h1>Mother Earth</h1><div class="promise">Signals · measured, not imagined</div>
<nav class="tabs" aria-label="Views"><a>Earth now</a><a>Timeline</a><a>Moon</a><a>Sun</a><a>Tides</a><a>Animals</a><a class="cur" aria-current="page">Signals</a></nav>
<span class="menu">Menu</span></header>'''
SGBAR = '''<div class="sgbar"><b>Signals</b><span class="dim">14 subjects</span><a href="#overview">At a glance: all timescales</a><a href="#all">All sections, one page</a>
<span class="sp"></span><a class="jump" href="#subjects">Choose another signal ↓</a></div>'''

# (side, group, number, anchor, label, entries[(evidence class, evidence label, time text)], phone invitation)
O, M, R = ('obs', 'Observed'), ('mod', 'Modelled'), ('ref', 'Reference')
TILES = [
 ('l', 'Light and materials', '1', 'em', 'Beyond visible light', [(*O, 'Image · 25 Nov 2025')], 'Cape Town in four measured views from one overpass'),
 ('l', 'Light and materials', '2', 'spectral', 'Spectral fingerprints', [(*R, 'Laboratory spectra')], 'How three materials reflect light, band by band'),
 ('l', 'Ocean', '3', 'swell', 'Ocean swell', [(*O, 'Replay · 18–25 Oct 2026')], 'A week of wave energy at one buoy'),
 ('l', 'Ocean', '4', 'sound', 'Underwater sound', [(*O, 'Recording · 15 Nov 2020')], 'One minute under the sea, at its own speed'),
 ('l', 'Ocean', '5', 'calls', 'Animal calls', [(*O, 'Recordings · four')], 'Four marine voices, each labelled with its processing'),
 ('l', 'Solid Earth and air', '6', 'seismic', 'Seismic waves', [(*O, 'Recording · 6 Feb 2023')], 'An earthquake arriving at Sutherland, and Earth ringing'),
 ('l', 'Solid Earth and air', '7', 'infrasound', 'Infrasound', [(*O, 'Detections · Feb 2013')], 'Air pressure waves below hearing, at one station'),
 ('r', 'Fields and upper air', '8', 'schumann', 'Schumann resonances', [(*O, 'Records · Feb 2023; 1994–2014')], 'The resonant cavity between ground and ionosphere'),
 ('r', 'Fields and upper air', '9', 'magnetic', 'Magnetic field', [(*O, 'Record · 10–12 May 2024')], 'A geomagnetic storm measured at Hermanus'),
 ('r', 'Fields and upper air', '9', 'ionosphere', 'Ionosphere', [(*O, 'Ionogram · 2 May 2024 · Grahamstown'), (*M, 'GloTEC frame · 15 Dec 2026 12:05 UTC · on the Earth page')],
  'One station’s radio echoes; the GloTEC model is explained here and shown on the Earth page'),
 ('r', 'Sun and space', '10', 'solar', 'Solar X-rays', [(*O, 'Replay · 11 Nov 2025')], 'An X5.1 flare in two X-ray bands'),
 ('r', 'Sun and space', '12A', 'radioastro', 'Radio sky', [(*O, 'Image · one field')], 'The Galactic Centre at 1.28 GHz'),
 ('r', 'Sun and space', '12B', 'gw', 'Gravitational waves', [(*O, 'Replay · 14 Sep 2015')], 'The first detection, in two detectors'),
 ('r', 'Human-made', '11', 'radio', 'Human-made radio', [(*R, 'Explanation only')], 'How a 1090 MHz aircraft message is sent and decoded'),
]

def rail(side, selected):
    lab = 'Signals subjects: light, ocean, solid Earth and air' if side == 'l' else 'Signals subjects: fields, Sun and space, human-made'
    out = [f'<nav aria-label="{lab}" class="rail {side}" {"id=subjects" if side == "l" else ""}>']
    grp = None
    for s, g, n, a, name, entries, inv in TILES:
        if s != side: continue
        if g != grp: out.append(f'<div class="grp">{html.escape(g)}</div>'); grp = g
        sel = a == selected
        rows = ''.join(f'<span class="row"><span class="chip {c}">{l}</span><span class="tm">{html.escape(t)}</span></span>' for c, l, t in entries)
        out.append(f'<a class="tile{" sel" if sel else ""}" href="#{a}"{" aria-current=\"true\"" if sel else ""}><span class="n">{n}</span>'
                   f'<span class="name">{html.escape(name)}</span>{rows}<span class="inv">{html.escape(inv)}</span></a>')
    out.append('</nav>')
    return '\n'.join(out)

def page(title, viewer, selected, mode=''):
    body = (f'{SGBAR}<div class="shell"><main class="viewer" aria-labelledby="v-h">{viewer}</main>'
            f'<h2 class="tilehead" id="choose">Choose another signal</h2>{rail("l", selected)}{rail("r", selected)}</div>')
    cls = f' class="{mode}"' if mode else ''
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{html.escape(title)}</title><link rel="stylesheet" href="mock.css"></head><body{cls}>{BANNER}{HEADER}{body}</body></html>')

KX, KY = 212.5 / 826 * 100, 408 / 1138 * 100   # Kirstenbosch Garden on the 826 x 1138 picture (places.json row 816, col 425 on the 30 m crop)

SAT_HEAD = '''<div class="vh"><h2 id="v-h">Cape Town beyond visible light</h2><span class="anchor">1 · Electromagnetic frequencies · signals.html#em</span></div>
 <div class="ctx"><span class="chip obs">Observed</span><span class="chip time">Historical · one overpass · not live</span>
  <span>Landsat 9 · 25 Nov 2025, 08:35:58 UTC / 10:35:58 SAST · Cape Town and the peninsula</span></div>
 <p class="premise">One satellite overpass seen four ways. Three views are sunlight reflected in bands your eyes can’t see; the fourth is a surface temperature retrieved from emitted heat.</p>'''

def sat_pic(view):
    f = {'nir': 'nir-60m.webp', 'thermal': 'thermal-60m.webp'}[view]
    return (f'<div class="pic"><img src="{A}/landsat/{f}" alt="{ "Near-infrared" if view == "nir" else "Surface temperature"} view of Cape Town (released picture)">'
            f'<span class="mk" style="left:{KX:.2f}%;top:{KY:.2f}%"></span><span class="lbl" style="left:calc({KX:.2f}% + 14px);top:calc({KY:.2f}% - 8px)">Kirstenbosch Garden</span>'
            '<span class="credit">Landsat 9 C2 L2 courtesy of the U.S. Geological Survey · picture by Mother Earth · 60 m display cells</span></div>')

def seg(view):
    b = [('natural', 'Natural colour'), ('nir', 'Near infrared'), ('swir', 'Shortwave infrared'), ('thermal', 'Surface temperature')]
    return '<div class="seg" role="group" aria-label="View">' + ''.join(f'<button aria-pressed="{"true" if k == view else "false"}">{t}</button>' for k, t in b) + '</div>'

TAIL = '''<div><span class="btn">Compare with Sentinel-2C · 14 min later</span> <span class="btn">Compare with Sentinel-1A radar · 33 h later</span>
    <p class="dim small">Each opens only when chosen and keeps its own time, grid and measurement basis.</p></div>
   <details><summary>All eight reference places <span class="dim">(table: bands 2–7, temperature, flags)</span></summary></details>
   <details><summary>Bands, wavelengths, frequencies and processing <span class="dim">(stretches, masks, hashes)</span></summary></details>
   <div><a href="#">Sources &amp; Details ↗</a> · <a href="#">REGISTER entry ↗</a></div>
   <div class="loadline">Status (read from tracked state): this subject loaded, 4 files, about 254 KB (code about 22 KB) · other subjects loading: 0 · playing: 0</div>'''

SAT_NIR = SAT_HEAD + f'''
 <div class="stage">{sat_pic("nir")}
  <div class="ctl">{seg("nir")}
   <div class="box"><h3>What you’re seeing</h3>
    <p>Near-infrared reflectance is shown as <b>red</b>. Red = band 5 (0.85–0.88 µm), green = band 4, blue = band 3. Vegetation reflects strongly in band 5, so it shows red here.</p>
    <p class="dim small">Reflected sunlight, not heat. Red is an assigned display colour. Switching views changes what was measured, not the time.</p></div>
   <div class="box"><h3>Selected place · this view</h3>
    <select class="sel-in" aria-label="Reference place"><option>Kirstenbosch Garden</option></select>
    <div class="read" style="margin-top:6px"><span>Band 4 (red) reflectance</span><b>0.0479</b><span>Band 5 (NIR) reflectance</span><b>0.4390</b></div>
    <p class="dim small" style="margin-top:4px">One 30 m product pixel, not the 60 m cell average. Different reflectance by band at this place; not a plant-health diagnosis. Its surface temperature appears in the Surface temperature view, with its resolution and uncertainty notes.</p></div>
   <div class="box"><h3>Quality</h3>
    <div class="legend"><span class="sw" style="background:repeating-linear-gradient(45deg,#ffe60099 0 2px,transparent 2px 5px)"></span>Yellow hatching (on): USGS rates aerosol “high”; reflectance there not for analysis</div>
    <div class="legend"><span class="sw" style="background:#5a5a5a"></span>Excluded cells keep their reason: cloud, shadow, missing, saturated…</div></div>
   {TAIL}
  </div></div>'''

SAT_THERMAL = SAT_HEAD + f'''
 <div class="stage">{sat_pic("thermal")}
  <div class="ctl">{seg("thermal")}
   <div class="box"><h3>What you’re seeing</h3>
    <p>Surface-skin temperature retrieved by USGS from emitted heat (band 10, 10.6–11.19 µm). <b>Not air temperature.</b></p>
    <div class="cbar" aria-hidden="true"></div><div class="cbl"><span>280 K (6.9 °C)</span><span>307.5 K</span><span>335 K (61.9 °C)</span></div>
    <p class="dim small">Fixed colour scale. Aerosol hatching applies to the optical views only and is not drawn here.</p></div>
   <div class="box"><h3>Selected place · this view</h3>
    <select class="sel-in" aria-label="Reference place"><option>Kirstenbosch Garden</option></select>
    <div class="read" style="margin-top:6px"><span>Surface temperature</span><b>35.6 ± 2.4 °C</b></div>
    <p class="small" style="margin:4px 0 0">± is the <b>USGS estimated uncertainty</b>, not a proven error bound.</p>
    <p class="dim small">Thermal measured at about <b>100 m</b> and resampled by USGS to 30 m; this value is one 30 m product pixel; the picture shows 60 m cells. Neither grid adds independent thermal detail. Historical: 25 Nov 2025, 08:35:58 UTC.</p></div>
   {TAIL}
  </div></div>'''

SOUND = f'''<div class="vh"><h2 id="v-h">Underwater sound: one minute at Cordell Bank</h2><span class="anchor">4 · Underwater sound · signals.html#sound</span></div>
 <div class="ctx"><span class="chip obs">Observed</span><span class="chip time">Historical recording · 60 s · not live</span>
  <span>NOAA NRS11 hydrophone, about 500 m deep off California · 15 Nov 2020, 12:06 UTC (nominal)</span></div>
 <p class="premise">Hear one minute of the ocean at its original speed and recorded level, and see how that sound is spread over frequency.</p>
 <div class="modes" role="group" aria-label="View"><button aria-pressed="true">The recording (1 minute)</button><button aria-pressed="false">The whole day (NOAA levels)</button></div>
 <div class="astage">
  <div>
   <div class="spec"><img src="{A}/sound/nrs11-20201115T120600Z-60s-grid-R1.png" alt="Stand-in: the released spectrogram grid (colours here are not the page's scale)">
    <span class="yl">10 Hz – 2 kHz (log) · 40–120 dB re 1 µPa²/Hz · drawn by the existing module</span><span class="cur"></span></div>
   <div class="player" style="margin-top:8px"><span class="btn primary">▶ Play</span><span class="btn">■ Stop</span><span class="t">0:18 / 1:00</span><span class="bar"><i></i></span><span class="dim small">Volume</span></div>
   <p class="small" style="margin:6px 0 0"><b>Original recording · original speed · recorded digital level.</b> <span class="dim">Paused at 0:18 (you left this subject; it doesn’t resume by itself). Stop rewinds to 0:00.</span></p>
  </div>
  <div class="ctl">
   <div class="box"><h3>What to listen for</h3><p>Repeated downward-sweeping tones near 300–1,200 Hz. <b>Source not identified:</b> NOAA gives no annotation, and Mother Earth doesn’t guess at animals or vessels.</p>
    <p class="dim small">Levels include recorder and mooring noise and aren’t comparable with in-air dB. The place is the recorder, not the source of any sound. (Wording carried from the released panel.)</p></div>
   <div class="box"><h3>At the cursor (0:18)</h3><div class="read"><span>Loudest band</span><b>shown by the module</b><span>Level</span><b>dB re 1 µPa²/Hz</b></div>
    <p class="dim small">Keyboard: arrow keys move the readout one second.</p></div>
   <details><summary>How this was made, and what is not known <span class="dim">(calibration, checks, FLAC)</span></summary></details>
   <div><a href="#">Sources &amp; Details ↗</a> · Credit: NOAA NCEI, NRS (doi:10.7289/V5M32T0D)</div>
   <div class="loadline">Status (read from tracked state): this subject loaded, 3 files, about 0.54 MB · “The whole day” not loaded (fetches its own file only when chosen) · playing: 0</div>
  </div>
 </div>'''

WELCOME = '''<div class="vh"><h2 id="v-h">Signals</h2><span class="anchor">signals.html (no subject chosen)</span></div>
 <p class="premise">Measured phenomena beyond ordinary perception: pictures, sounds and records from real instruments, each with its date, place and limits.
 Choose a signal from the tiles. Nothing loads or plays until you press its Open button.</p>
 <div class="box welcome"><h3>Reading the tiles</h3><div class="keys">
  <span class="chip obs">Observed</span><span>measured by an instrument</span>
  <span class="chip mod">Modelled</span><span>a model’s estimate, informed by observations</span>
  <span class="chip ref">Reference</span><span>laboratory reference or explanation, not a measurement of this place</span>
  <span class="tm">Image · Replay · Recording · Record</span><span>a dated historical example, with its date. None of these subjects is live.</span></div></div>
 <div class="box"><h3>At a glance</h3><p>Four panels comparing the frequencies, observing bands, sampling intervals and record lengths behind every subject.</p>
  <span class="btn">Show the figure (about 13 KB)</span></div>
 <div class="loadline">Status (read from tracked state): nothing loaded · nothing playing</div>'''

files = {
 'signals-desktop-1440-satellite.html': page('SIGNALS rev 2: satellite, near infrared (1440)', SAT_NIR, 'em'),
 'signals-desktop-1440-audio.html': page('SIGNALS rev 2: underwater sound (1440)', SOUND, 'sound'),
 'signals-desktop-1280-thermal.html': page('SIGNALS rev 2: satellite, surface temperature (1280)', SAT_THERMAL, 'em'),
 'signals-mid-1024-satellite.html': page('SIGNALS rev 2: satellite (1024, intermediate)', SAT_NIR, 'em', 'mid'),
 'signals-phone-390-satellite.html': page('SIGNALS rev 2: satellite (phone)', SAT_NIR, 'em', 'narrow'),
 'signals-phone-390-welcome.html': page('SIGNALS rev 2: no subject chosen (phone)', WELCOME, '', 'narrow'),
}
for name, text in files.items():
    (HERE / name).write_text(text, encoding='utf-8')
    print(name, len(text.encode()))
