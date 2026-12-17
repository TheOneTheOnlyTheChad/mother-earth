#!/usr/bin/env python3
"""Builds the static SIGNALS tiles + central viewer mockups (design review only, 17 Dec 2026).
Writes four HTML files beside this script. They use released assets read-only via relative paths;
no module code is loaded and nothing is served by the site. Run from anywhere: python3 build_mockups.py"""
import html, pathlib
HERE = pathlib.Path(__file__).resolve().parent
A = '../../../../../assets/signals'   # repo-relative path to the released assets

BANNER = ('<div class="mockbanner">MOCKUP for design review (17 Dec 2026): static picture of a proposed layout, '
          'not the released page. Released pictures are used read-only; panels marked “drawn by the existing module” are stand-ins.</div>')
HEADER = '''<header class="top"><h1>Mother Earth</h1><div class="promise">Signals · measured, not imagined</div>
<nav class="tabs"><a>Earth now</a><a>Timeline</a><a>Moon</a><a>Sun</a><a>Tides</a><a>Animals</a><a class="cur">Signals</a></nav>
<span class="menu">Menu</span></header>'''

# (group, number, anchor, short label, evidence class, time chip, one-line invitation)
TILES = [
 ('Light and materials', '1', 'em', 'Beyond visible light', ('obs', 'Observed'), 'Dated image · 25 Nov 2025', 'Cape Town in four measured views from one overpass'),
 ('Light and materials', '2', 'spectral', 'Spectral fingerprints', ('ref', 'Reference'), 'Laboratory spectra', 'How three materials reflect light, band by band'),
 ('Ocean', '3', 'swell', 'Ocean swell', ('obs', 'Observed'), 'Replay · 18–25 Oct 2026', 'A week of wave energy at one buoy'),
 ('Ocean', '4', 'sound', 'Underwater sound', ('obs', 'Observed'), 'Recording · 15 Nov 2020', 'One minute under the sea, at its own speed'),
 ('Ocean', '5', 'calls', 'Animal calls', ('obs', 'Observed'), 'Recordings', 'Four marine voices, each labelled with its processing'),
 ('Solid Earth and air', '6', 'seismic', 'Seismic waves', ('obs', 'Observed'), 'Recording · 6 Feb 2023', 'An earthquake arriving at Sutherland, and Earth ringing'),
 ('Solid Earth and air', '7', 'infrasound', 'Infrasound', ('obs', 'Observed'), 'Detections · Feb 2013', 'Air pressure waves below hearing, at one station'),
 ('Fields and upper air', '8', 'schumann', 'Schumann resonances', ('obs', 'Observed'), 'Records · 2023; 1994–2014', 'The resonant cavity between ground and ionosphere'),
 ('Fields and upper air', '9', 'magnetic', 'Magnetic field', ('obs', 'Observed'), 'Record · 10–12 May 2024', 'A geomagnetic storm measured at Hermanus'),
 ('Fields and upper air', '9', 'ionosphere', 'Ionosphere', ('obs', 'Observed', 'mod', 'Modelled'), 'Ionogram · 2 May 2024', 'Radio echoes from the upper atmosphere; GloTEC model on the globe'),
 ('Sun and space', '10', 'solar', 'Solar X-rays', ('obs', 'Observed'), 'Replay · 11 Nov 2025', 'An X5.1 flare in two X-ray bands'),
 ('Sun and space', '12A', 'radioastro', 'Radio sky', ('obs', 'Observed'), 'Image · one field', 'The Galactic Centre at 1.28 GHz'),
 ('Sun and space', '12B', 'gw', 'Gravitational waves', ('obs', 'Observed'), 'Replay · 14 Sep 2015', 'The first detection, in two detectors'),
 ('Human-made', '11', 'radio', 'Human-made radio', ('ref', 'Reference'), 'Explanation only', 'How a 1090 MHz aircraft message is sent and decoded'),
]

def rail(selected, compact=False):
    out = ['<nav class="rail" aria-label="Signals subjects">',
           '<div class="all"><a href="#overview">At a glance: all timescales</a><a href="#all">All sections ↓</a></div>']
    grp = None
    for g, n, a, name, ev, tm, inv in TILES:
        if g != grp:
            out.append(f'<div class="grp">{html.escape(g)}</div>'); grp = g
        sel = ' sel' if a == selected else ''
        cur = ' aria-current="true"' if sel else ''
        out.append(f'<a class="tile{sel}" href="#{a}"{cur}><span class="n">{n}</span><span class="name">{html.escape(name)}</span>'
                   '<span class="chips">' + ''.join(f'<span class="chip {ev[i]}">{ev[i+1]}</span>' for i in range(0, len(ev), 2)) + f'<span class="chip time">{html.escape(tm)}</span></span>'
                   + ('' if compact and not sel else f'<span class="inv">{html.escape(inv)}</span>') + '</a>')
    out.append('</nav>')
    return '\n'.join(out)

def page(title, body, narrow=False):
    cls = ' class="narrow"' if narrow else ''
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{html.escape(title)}</title><link rel="stylesheet" href="mock.css"></head><body{cls}>{BANNER}{HEADER}{body}</body></html>')

# Kirstenbosch Garden: places.json row 816, col 425 on the 30 m crop; the 60 m picture is 826 x 1138, so x 212.5/826, y 408/1138
KX, KY = 212.5 / 826 * 100, 408 / 1138 * 100

SAT_VIEWER = f'''
<section class="viewer" aria-labelledby="v-h">
 <div class="vh"><h2 id="v-h">Cape Town beyond visible light</h2><span class="anchor">1 · Electromagnetic frequencies · link: signals.html#em</span></div>
 <div class="ctx"><span class="chip obs">Observed</span><span class="chip time">Historical · one overpass · not live</span>
  <span>Landsat 9 · 25 Nov 2025, 08:35:58 UTC / 10:35:58 SAST · Cape Town and the peninsula</span></div>
 <p class="premise">One satellite overpass seen four ways. Three views are sunlight reflected in bands your eyes can’t see; the fourth is a surface temperature retrieved from emitted heat.</p>
 <div class="stage">
  <div class="pic">
   <img src="{A}/landsat/nir-60m.webp" alt="Near-infrared view of Cape Town (mockup uses the released picture)">
   <span class="mk" style="left:{KX:.2f}%;top:{KY:.2f}%"></span><span class="lbl" style="left:calc({KX:.2f}% + 14px);top:calc({KY:.2f}% - 8px)">Kirstenbosch Garden</span>
   <span class="credit">Landsat 9 C2 L2 courtesy of the U.S. Geological Survey · picture by Mother Earth · 60 m display cells</span>
  </div>
  <div class="ctl">
   <div class="seg" role="group" aria-label="View"><button aria-pressed="false">Natural colour</button><button aria-pressed="true">Near infrared</button><button aria-pressed="false">Shortwave infrared</button><button aria-pressed="false">Surface temperature</button></div>
   <div class="box"><h3>What you’re seeing</h3>
    <p>Near-infrared reflectance is shown as <b>red</b>. Red = band 5 (0.85–0.88 µm), green = band 4, blue = band 3. Plants reflect strongly in band 5, so vegetated ground looks red here.</p>
    <p class="dim small">Reflected sunlight, not heat. Red is an assigned display colour. Switching views changes what was measured, not the time.</p></div>
   <div class="box"><h3>Selected place</h3>
    <select class="sel-in" aria-label="Reference place"><option>Kirstenbosch Garden</option></select>
    <div class="read" style="margin-top:6px"><span>Band 4 (red) reflectance</span><b>0.0479</b><span>Band 5 (NIR) reflectance</span><b>0.4390</b>
     <span>Surface temperature</span><b>35.6 ± 2.4 °C <span class="dim small">USGS estimate</span></b></div>
    <p class="dim small" style="margin-top:4px">One 30 m product pixel, not the 60 m cell average. Different reflectance by band at this place; not a plant-health diagnosis.</p></div>
   <div class="box"><h3>Quality</h3>
    <div class="legend"><span class="sw" style="background:repeating-linear-gradient(45deg,#fff3 0 2px,transparent 2px 5px)"></span>High-aerosol areas marked (on) · correction may be degraded</div>
    <div class="legend"><span class="sw" style="background:#2b3442"></span>Excluded cells keep their reason: cloud, shadow, missing, saturated…</div></div>
   <div><span class="btn">Compare with Sentinel-2C · 14 min later</span> <span class="btn">Compare with Sentinel-1A radar · 33 h later</span>
    <p class="dim small">Each opens only when chosen; each keeps its own time, grid and measurement basis.</p></div>
   <details><summary>All eight reference places <span class="dim">(table: bands 2–7, temperature, flags)</span></summary></details>
   <details><summary>Bands, wavelengths, frequencies and processing <span class="dim">(stretches, masks, hashes)</span></summary></details>
   <div><a href="#">Sources &amp; Details ↗</a> · <a href="#">REGISTER entry ↗</a></div>
   <div class="loadline">Loaded when you chose it: 4 files, about 254 KB (code about 22 KB). Nothing else on this page is loading or playing.</div>
  </div>
 </div>
</section>'''

SOUND_VIEWER = f'''
<section class="viewer" aria-labelledby="v-h">
 <div class="vh"><h2 id="v-h">Underwater sound: one minute at Cordell Bank</h2><span class="anchor">4 · Underwater sound · link: signals.html#sound</span></div>
 <div class="ctx"><span class="chip obs">Observed</span><span class="chip time">Historical recording · 60 s · not live</span>
  <span>NOAA NRS11 hydrophone, about 500 m deep off California · 15 Nov 2020, 12:06 UTC (nominal)</span></div>
 <p class="premise">Hear one minute of the ocean at its original speed and recorded level, and see how that sound is spread over frequency.</p>
 <div class="modes" role="group" aria-label="View"><button aria-pressed="true">The recording (1 minute)</button><button aria-pressed="false">The whole day (NOAA levels)</button></div>
 <div class="astage">
  <div>
   <div class="spec"><img src="{A}/sound/nrs11-20201115T120600Z-60s-grid-R1.png" alt="Stand-in: the released spectrogram grid (colours here are not the page's scale)">
    <span class="yl">10 Hz – 2 kHz (log) · 40–120 dB re 1 µPa²/Hz · drawn by the existing module</span><span class="cur"></span></div>
   <div class="player" style="margin-top:8px"><span class="btn primary">▶ Play</span><span class="btn">■ Stop</span><span class="t">0:18 / 1:00</span><span class="bar"><i></i></span><span class="dim small">Volume</span></div>
   <p class="small" style="margin:6px 0 0"><b>Original recording · original speed · recorded digital level.</b> <span class="dim">Paused. Leaving this subject pauses it; it never starts on its own.</span></p>
  </div>
  <div class="ctl">
   <div class="box"><h3>What to listen for</h3><p>Repeated downward-sweeping tones near 300–1,200 Hz. <b>Source not identified:</b> NOAA gives no annotation, and Mother Earth doesn’t guess at animals or vessels.</p>
    <p class="dim small">Levels include recorder and mooring noise and aren’t comparable with in-air dB. The place is the recorder, not the source of any sound. (Wording carried from the released panel.)</p></div>
   <div class="box"><h3>At the cursor (0:18)</h3><div class="read"><span>Loudest band</span><b>shown by the module</b><span>Level</span><b>dB re 1 µPa²/Hz</b></div>
    <p class="dim small">Keyboard: arrow keys move the readout one second.</p></div>
   <details><summary>How this was made, and what is not known <span class="dim">(calibration, checks, FLAC)</span></summary></details>
   <details><summary>Spectrogram values as a table</summary></details>
   <div><a href="#">Sources &amp; Details ↗</a> · Credit: NOAA NCEI, NRS (doi:10.7289/V5M32T0D)</div>
   <div class="loadline">Loaded when you chose it: 3 files, about 0.54 MB. “The whole day” fetches its own file only when chosen.</div>
  </div>
 </div>
</section>'''

def desktop(selected, viewer):
    return f'<div class="shell">{rail(selected, compact=True)}\n{viewer}</div>'

files = {
 'signals-tiles-satellite.html': page('SIGNALS mockup: satellite (desktop)', desktop('em', SAT_VIEWER)),
 'signals-tiles-audio.html': page('SIGNALS mockup: underwater sound (desktop)', desktop('sound', SOUND_VIEWER)),
 'signals-narrow-satellite.html': page('SIGNALS mockup: satellite (narrow)',
     '<div class="shell"><div class="backbar"><a href="#">← All signals</a><span class="dim">1 of 14 · Light and materials</span></div>' + SAT_VIEWER + '</div>', narrow=True),
 'signals-narrow-chooser.html': page('SIGNALS mockup: chooser (narrow)',
     '<div class="shell"><p class="premise" style="margin:0 0 8px">Measured phenomena beyond ordinary perception. Choose a signal to explore it; nothing loads or plays until you ask.</p>'
     + rail('', compact=False) + '</div>', narrow=True),
}
for name, text in files.items():
    (HERE / name).write_text(text, encoding='utf-8')
    print(name, len(text.encode()))
