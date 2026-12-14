# Builds the eight NON-PRODUCTION layout mockups (static HTML; no scripts; texts taken from the released pages).
import os
D = os.path.dirname(os.path.abspath(__file__))
TABS = [('index','Earth now'),('timeline','Timeline'),('moon','Moon'),('sun','Sun'),('tides','Tides'),('animals','Animals'),('signals','Signals')]
def head(cur, purpose, title):
    t = ''.join(f'<a href="{k}.html"{" aria-current=page" if k==cur else ""}>{n}</a>' for k,n in TABS)
    ev = ' aria-current=page' if cur=='sources' else ''
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MOCKUP · {title}</title><link rel="stylesheet" href="mock.css"></head><body>
<div class="mockflag">LAYOUT MOCKUP · NON-PRODUCTION · NOT FUNCTIONAL · visuals are screenshots of the released site</div>
<header class="top"><div class="brand"><span class="mark" aria-hidden="true"></span><h1>Mother Earth</h1></div>
<div class="purpose">{purpose}</div><nav class="tabs" aria-label="Pages">{t}</nav><a class="evid" href="sources.html"{ev}>Sources</a>
<div class="clock">05:12:40 <small>now · UTC</small></div><div class="menu">Menu</div></header>'''
def picker(t):
    return f'<div class="picker">{t}</div>'
def sw(name, color, on=False, st='', stc=''):
    return f'<div class="sw{" on" if on else ""}"><span class="box"></span><span class="dot" style="background:{color}"></span><span class="nm">{name}</span><span class="st {stc}">{st}</span></div>'
def radio(name, on=False):
    return f'<div class="radio{" on" if on else ""}"><span class="r"></span>{name}</div>'
END = '</body></html>'
pages = {}

# ---------- Earth now ----------
pages['index'] = head('index','What is happening on Earth now: observations, what differs from its own comparison period, and what remains unknown.','Earth now') + f'''
<div class="pagebar"><div><h2>Earth now</h2><p>Choose layers to draw on the globe. Every reading shows when it was observed, where it applies and how we know. Readings stay visible when a layer is off.</p></div>
<div class="modes" role="tablist"><button aria-selected="true">Globe</button><button>Sky: Earth · Moon · Sun</button></div></div>
'''+picker('Layers · 1 on ▾')+f'''<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · layers</p>
<div class="grp"><h3>Hazards &amp; events</h3><div class="grpinline">{sw('Earthquakes','var(--quake)',True,'CURRENT','ok')}{sw('Fire detections','var(--fire)',False,'CURRENT','ok')}{sw('Forest disturbance','var(--forest)',False,'PARTIAL','warn')}</div></div>
<div class="grp"><h3>Ocean &amp; ice</h3><div class="grpinline">{sw('Drifting buoys','var(--drift)')}{sw('Ocean heat · 9 Nov snapshot','#ff7a59')}{sw('Microplastic samples · dated','#cedeec')}<span class="collapse">{sw('Sea ice (reading only)','var(--ice)')}</span></div></div>
<div class="grp"><h3>Air &amp; space</h3><div class="grpinline">{sw('Wind by height · model','var(--model)')}{sw('Dust RGB · latest frame','#d9a066')}{sw('Orbital objects','var(--space)')}</div></div>
<div class="grp"><h3>Human activity</h3><div class="grpinline">{sw('Ships','var(--ship)',False,'DEGRADED','warn')}{sw('Aircraft · counts / positions','var(--plane)')}{sw('Night lights','#ffe08a')}</div></div>
<div class="grp collapse"><h3>Land &amp; context</h3>{sw('Organic-soil emissions · model','#b48c5a')}{sw('Day/night now · computed','#8899aa')}{sw('Two clocks · Met catalogue','#aab6c6')}</div>
<div class="grp collapse"><h3>Find</h3><div class="card">Search places and records · <span class="note">scope &amp; limits ▸</span><br>Highest magnitude in this feed · Highest FRP in this snapshot</div>
<div class="btn">Switch everything off</div></div>
</aside>
<section class="zone explore"><p class="zlabel">Explore · globe</p>
<div class="stage tall"><img src="img/earth-globe-live.png" alt="Earth globe as shown live on 14 Dec 2026" style="width:360px">
<div class="overlay ov-tl">Imagery 12 Dec 2026 · NASA GIBS, VIIRS NOAA-21 · dated, not live</div>
<div class="overlay ov-br"><b>Drawn now</b><br><span style="color:var(--quake)">●</span> Earthquakes M2.5+ · last 24 h · 51 events<br><span class="note">Cell outlines — coverage key ▸</span></div>
<div class="overlay ov-tr phone-hide" style="top:46px">Drag to turn · scroll or pinch to zoom<br><span class="note">Zoom shows the same data larger; it adds no detail</span></div></div>
<div class="credits">Data: USGS · NASA FIRMS · NOAA SWPC · NOAA GML · NSIDC · aisstream.io · Space-Track.org · NOAA OSMC · Global Nature Watch · NASA GIBS · EUMETSAT · NOAA Coral Reef Watch · LANCE … <a href="#">all credits</a> · <a href="#">Sources &amp; Details →</a></div>
</section>
<aside class="zone inspect"><p class="zlabel">Inspect · readings and selection</p>
<div class="modes" style="display:flex;margin:0 0 8px"><button aria-selected="true">Readings</button><button>Selected item</button></div>
<div class="card"><div class="h"><span style="color:var(--quake)">○</span>Earthquakes<span class="st ok">CURRENT</span></div><span class="chip">observed</span> <span class="note">events in the USGS catalogue</span><div class="val">51 <span class="note">M2.5+ · last 24 h</span></div><div class="note">feed generated 04:54 UTC · retrieved 3 min ago · USGS</div><div class="disc">Details · Evidence →</div></div>
<div class="card"><div class="h"><span style="color:var(--fire)">○</span>Fire detections<span class="st ok">CURRENT</span></div><span class="chip">observed</span> <span class="note">per satellite pass</span><div class="qual">One detection per pass, not one fire; cloud may hide detections.</div></div>
<div class="card"><div class="h"><span style="color:var(--ship)">○</span>Ships<span class="st warn">DEGRADED</span></div><span class="chip">observed</span> <span class="note">sampled 60 s, terrestrial AIS only</span></div>
<div class="card"><div class="h"><span style="color:#c58bff">○</span>Kp index<span class="st">FRESH COPY</span></div><span class="chip">observed</span> <span class="note">planetary, not a map layer</span></div>
<p class="note">+ Forest disturbance (PARTIAL) · CO₂, Sea ice (FRESH COPY) · optional-layer cards (OFF until switched on; same state as their switches). States as read live, read-only, 14 Dec 2026 04:58 UTC.</p>
</aside></main>{END}'''

# ---------- Timeline ----------
pages['timeline'] = head('timeline','What written and physical sources state, with their dates as given.','Timeline') + f'''
<div class="pagebar"><div><h2>Timeline</h2><p>What written and physical sources state, with their dates as given. Each entry says whether it is the source's statement, our conversion, our model, a present-day reference or a gap. No lines or arrows connect entries.</p></div>
<div class="modes"><button aria-selected="true">Deep time</button><button>List</button><button>What changed</button></div></div>
'''+picker('Lanes: 2 of 4 · Jump to entry ▾')+f'''<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · lanes and entries</p>
<div class="grp"><h3>Lanes</h3><div class="grpinline">{sw('Earth systems and life · no entries yet','#7f8da3')}{sw('Mass extinctions (5)','var(--bad)',True)}{sw('Humans and human relatives (4)','var(--accent)',True)}{sw('Human history · no dated entries yet','#7f8da3')}</div></div>
<div class="grp collapse"><h3>Jump to</h3><div class="subj">End-Ordovician</div><div class="subj">Frasnian–Famennian</div><div class="subj">End-Permian</div><div class="subj">End-Triassic</div><div class="subj on">End-Cretaceous</div><div class="subj">Dinaledi Chamber · Omo I · Xiahe 2 · La Ferrassie</div></div>
</aside>
<section class="zone explore"><p class="zlabel">Explore · deep-time axis (illustration of the existing axis)</p>
<div class="stage" style="min-height:300px;display:block;padding:18px">
<svg viewBox="0 0 800 220" width="100%" role="img" aria-label="Illustrative axis"><g font-family="IBM Plex Mono" font-size="10" fill="#aab6c6">
<rect x="0" y="20" width="800" height="18" fill="#1b2433"/><text x="6" y="33">ICS chart v2026-06 · Phanerozoic</text>
<g fill="#ff5a3c"><rect x="120" y="70" width="6" height="40"/><rect x="250" y="70" width="6" height="40"/><rect x="430" y="70" width="6" height="40"/><rect x="520" y="70" width="6" height="40"/><rect x="700" y="62" width="8" height="48" fill="#ffb347"/></g>
<text x="110" y="128">E-Ord</text><text x="236" y="128">F–F</text><text x="412" y="128">E-Perm</text><text x="506" y="128">E-Tri</text><text x="676" y="128" fill="#ffb347">E-Cret ←</text>
<line x1="0" y1="160" x2="800" y2="160" stroke="#3a475c"/><text x="0" y="178">~445 Ma</text><text x="720" y="178">66 Ma</text></g></svg>
<div class="ctrlbar"><span class="btn">◀ Older plotted entry</span><span class="btn">Newer plotted entry ▶</span><span class="btn">Look in the whole timeline</span></div></div>
<div class="credits">Chart: ICS International Chronostratigraphic Chart v2026-06 (CC BY 4.0). Episode sources as cited in each entry.</div>
</section>
<aside class="zone inspect"><p class="zlabel">Inspect · selected entry</p>
<div class="insp"><div class="lab">Selected entry · mass extinction</div><div class="t">End-Cretaceous mass extinction</div>
<dl class="kv"><dt>Age</dt><dd>~66.0 Ma (event age, as stated)</dd><dt>Uncertainty</dt><dd>as stated by the source</dd><dt>Statement</dt><dd><span class="chip ref">source statement</span></dd></dl>
<div class="qual">Event age, not the age of a particular find. Overlap in time does not establish shared place or contact.</div>
<div class="disc">Account and image · sources for these sentences</div><a class="evlink" href="#">Evidence: sources and revision history →</a></div>
</aside></main>
<section class="below"><div><h4>Dated entries (5)</h4><div class="list"><div class="row"><span>~445–443 Ma</span><span>End-Ordovician mass extinction</span><span>#e-big5-end-ordovician</span></div><div class="row"><span>~66.0 Ma</span><span>End-Cretaceous mass extinction</span><span>#e-big5-end-cretaceous</span></div></div></div>
<div><h4>Dated finds (4)</h4><div class="list"><div class="row"><span>find age</span><span>Omo I, Omo-Kibish Formation</span><span>#f-omo-1</span></div></div></div><div><h4>Dates without a year (1)</h4><div class="list"><div class="row"><span>24 Aug (Julian)</span><span>Cloud over the Bay of Naples</span><span>#e-pliny-ep-6-16</span></div></div></div></section>{END}'''

# ---------- Moon ----------
pages['moon'] = head('moon','The Moon: its surface from archived LRO records, and the spacecraft from its published trajectory.','Moon') + f'''
<div class="pagebar"><div><h2>The Moon</h2><p>Explore the surface with one map at a time and independent overlays, or follow the Lunar Reconnaissance Orbiter along its dated path. Positions are calculated; nothing here is observed by Mother Earth.</p></div>
<div class="modes"><button aria-selected="true">Surface</button><button>Spacecraft (LRO)</button></div></div>
'''+picker('Surface map: Appearance · Overlays: none ▾')+f'''<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · surface map (one at a time)</p>
<div class="grp"><div class="grpinline">{radio('Appearance (picture)',True)}{radio('Height · LOLA, 2009–2016')}{radio('Temperature · Diviner (noon | midnight)')}{radio('Neutron record · LEND, south of 80°S')}{radio('Far-UV albedo · LAMP, south of 80°S')}{radio('Radar CPR · Mini-RF, south of 70°S')}</div></div>
<div class="grp"><h3>Overlays &amp; sites</h3><div class="grpinline">{sw('Lit as now · computed','#ffe08a')}{sw("LRO's dated path",'var(--space)')}{sw('Apollo 11 site · LROC, 22 Jan 2011','#cedeec')}{sw('One laser pass · LOLA, 4 Aug 2013','#7fd3ff')}</div></div>
</aside>
<section class="zone explore"><p class="zlabel">Explore · Moon globe</p>
<div class="stage"><img src="img/moon-globe.png" alt="Moon globe, released page" style="width:400px">
<div class="overlay ov-tl">Appearance picture · a looking view, not a measurement · opens evenly lit (not how the Moon is lit today)</div>
<div class="overlay ov-br">Legend appears here for the active measured map (existing scales)</div></div>
<div class="ctrlbar"><span class="btn">Near side</span><span class="btn">Far side</span><span class="btn">◀ 15° W</span><span class="btn">15° E ▶</span><span class="btn">▲ N</span><span class="btn">▼ S</span><span class="btn">Zoom in</span><span class="btn">Zoom out</span><span class="btn">South pole</span></div>
<div class="credits">Moon picture and maps: NASA / LRO teams (LROC, LOLA, Diviner, LEND, LAMP, Mini-RF) as credited in Sources.</div>
</section>
<aside class="zone inspect"><p class="zlabel">Inspect · reading at the centre of view</p>
<div class="insp"><div class="lab">Centre of view · 0° 0° · near side</div><div class="t">Appearance picture</div>
<dl class="kv"><dt>Picture</dt><dd>holds about 5 km to a pixel at the equator; it blurs up close</dd><dt>Evidence</dt><dd><span class="chip ref">looking view · not a measurement</span></dd><dt>Reading</dt><dd>Choose a measured map (height, temperature, neutron, far-UV, radar) to read its value at the centre here, with its units, date range and legend.</dd></dl>
<div class="qual">Not live, and not measured at the spacecraft position shown on this page.</div>
<div class="disc">How to read this view · zoom does not add detail</div><a class="evlink" href="#">Evidence: Sources #moonglobe →</a></div>
<p class="note">No value is invented in this mockup: the inspector shows the existing readout of the active map.</p>
</aside></main>{END}'''

# ---------- Sun ----------
pages['sun'] = head('sun','The Sun: a dated reference composite, a recent Earth-facing picture, and Parker Solar Probe\'s dated case study.','Sun') + f'''
<div class="pagebar"><div><h2>The Sun</h2><p>Each picture keeps its own time and evidence label. The default reference composite is from 1 June 2012; it is not the Sun now.</p></div>
<div class="modes"><button aria-selected="true">Sun globe</button><button>Parker Solar Probe · 22–27 Dec 2024</button></div></div>
'''+picker('Picture: Reference composite (1 June 2012) ▾')+f'''<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · picture on the globe</p>
<div class="grp"><div class="grpinline">{radio('Reference composite · EUV, 1 June 2012',True)}{radio('Recent Earth-facing picture · hourly')}</div></div>
<div class="grp"><h3>Overlay</h3>{sw('Show which spacecraft','#aab6c6')}</div>
</aside>
<section class="zone explore"><p class="zlabel">Explore · Sun globe</p>
<div class="stage"><img src="img/sun-globe.png" alt="Sun globe, released page" style="width:400px">
<div class="overlay ov-tl"><b>Reference composite — not the Sun now</b> · EUV · 1 June 2012</div></div>
<div class="ctrlbar"><span class="btn">Earth-facing side 1 June 2012</span><span class="btn">Far side</span><span class="btn">◀ 15°</span><span class="btn">15° ▶</span><span class="btn">Zoom in</span><span class="btn">Zoom out</span><span class="btn">Reset</span></div></section>
<aside class="zone inspect"><p class="zlabel">Inspect · this picture</p>
<div class="insp"><div class="lab">Picture</div><div class="t">Reference composite</div>
<dl class="kv"><dt>Observed</dt><dd>1 June 2012 (whole-Sun EUV composite)</dd><dt>Evidence</dt><dd><span class="chip">observed · dated</span></dd><dt>Colour</dt><dd>false colour; projection and coverage gaps explained</dd></dl>
<div class="qual">Not the Sun now. The corona in extreme ultraviolet is not the visible surface.</div>
<div class="disc">False colour, projection and gaps</div><a class="evlink" href="#">Evidence: Sources #sunreference →</a></div>
<div class="insp"><div class="lab">Parker case study (other mode)</div><div class="note">Trajectory time, hourly SPC/field values with "SPC values missing in this product; reason not stated" gaps, and the WISPR picture of 24 Dec 2024 — each with its own date.</div></div>
</aside></main>{END}'''

# ---------- Tides ----------
pages['tides'] = head('tides','How the Moon and Sun shape the tides: an idealised model of the mechanism.','Tides') + f'''
<div class="pagebar"><div><h2>How the Moon and Sun shape the tides</h2><p>The pale blue surface is a model: an ocean covering the whole Earth, land included, pulled only by the Moon and the Sun. Move the Moon and watch the shape change.</p></div></div>
<div class="banner"><span class="chip model">computed</span> Idealised tide model · Bulges exaggerated · Body sizes and distances not to scale · <b>Not a tide prediction</b> · not measured water</div>
<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · Moon and pull</p>
<div class="grp"><h3>Moon position</h3><div class="card">0° from the Sun's direction ── slider ──</div><div class="grpinline"><span class="btn">New Moon</span><span class="btn">First quarter</span><span class="btn">Full Moon</span><span class="btn">Last quarter</span></div></div>
<div class="grp"><h3>Pull shown</h3><div class="grpinline">{radio('Both',True)}{radio('Moon only')}{radio('Sun only')}</div></div>
<div class="grp"><h3>View</h3><div class="grpinline"><span class="btn pri">Play</span><span class="btn">Overhead</span><span class="btn">Angled</span><span class="btn">Reset</span></div></div>
</aside>
<section class="zone explore"><p class="zlabel">Explore · model scene</p>
<div class="stage"><img src="img/tides-canvas.png" alt="Tides model scene, released page"></div>
<p class="note">Drag the Moon to move it; drag the space around it to look from another side. The Sun's grey half is outside its picture's view, not shadow.</p></section>
<aside class="zone inspect"><p class="zlabel">Inspect · cross-section and reading</p>
<div class="insp"><div class="lab">Moon at 0° · new Moon</div><div class="t">Spring tides</div><span class="v">100%</span><span class="u">of the model's largest high-to-low difference</span>
<div class="disc">Moon and Sun in line: the two stretches add up …</div><div class="disc">How this works</div><div class="disc">Sources and method</div></div>
<p class="note">Dedication to Mark Tobias kept where it is on the released page.</p>
</aside></main>{END}'''

# ---------- Animals ----------
pages['animals'] = head('animals','Animals: recorded journeys, published corridors, and dated counts and assessments.','Animals') + f'''
<div class="pagebar"><div><h2>Animals</h2><p>Three kinds of evidence, each with its own view: one animal's recorded journey, a published modelled corridor, and population counts with a conservation assessment.</p></div>
<div class="modes"><button aria-selected="true">Journeys</button><button>Corridor</button><button>Counts &amp; assessment</button></div></div>
<div class="banner"><b>Dated archive.</b> Recorded journeys, dated counts and one published corridor. None of it is a live feed.</div>
'''+picker('Journey: Plains zebra Z3866 ▾')+f'''<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · one journey at a time</p>
<div class="grp"><h3>Land</h3>{radio('Plains zebra Z3866 · 2007–2008',True)}</div>
<div class="grp"><h3>Sea</h3><div class="grpinline">{radio('White shark tag 118845 · 2012–2013')}{radio('False killer whale tag 98364 · 2013–2014')}</div></div>
<div class="grp"><h3>Air</h3>{radio('Waved albatross 3275-30662 · 2008')}</div>
</aside>
<section class="zone explore"><p class="zlabel">Explore · globe and replay</p>
<div class="stage"><img src="img/earth-globe-live.png" alt="globe placeholder (released Earth imagery)" style="width:330px;opacity:.85">
<div class="overlay ov-tl">Backdrop picture keeps its own date; it is not matched to this journey<br><span class="note">Mockup image: the Earth now globe stands in for the Animals globe</span></div></div>
<div class="ctrlbar"><span class="btn pri">Play</span><span style="flex:1;min-width:120px;border-top:2px solid var(--line-strong)"></span><span class="btn">1 day/s ▾</span><span class="btn">Journey area</span></div>
<p class="note">Replay time (recorded) 25 Oct 2007 08:01:53 UTC. The line joins recorded fixes; the path between fixes was not recorded. Fixes more than 3 hours apart are not joined (display rule).</p></section>
<aside class="zone inspect"><p class="zlabel">Inspect · selected fix and study</p>
<div class="insp"><div class="lab">Selected fix · recorded</div><div class="t">Plains zebra Z3866</div>
<dl class="kv"><dt>Fix time</dt><dd>25 Oct 2007 08:01:53 UTC</dd><dt>Fixes</dt><dd>13,045 recorded, 25 Oct 2007 – 22 Oct 2008</dd><dt>Study</dt><dd>7 animals tracked; 1 shown</dd><dt>Evidence</dt><dd><span class="chip">observed · GPS</span> <span class="chip hist">dated record</span></dd></dl>
<div class="qual">Replay time is not today. Not a live position. Location uncertainty: not supplied by the dataset.</div>
<div class="disc">Study, credit, licence and what was left out</div><a class="evlink" href="#">Evidence: Sources #animals →</a></div>
</aside></main>{END}'''

# ---------- Signals ----------
subj = [('0','Overview · timescales'),('1','Light from Earth · Landsat, Sentinel-2'),('2','Spectral fingerprints'),('3','Ocean swell'),('4','Underwater sound'),('5','Animal calls'),('6','Seismic waves'),('7','Infrasound'),('8','Schumann resonances'),('9a','Magnetic field'),('9b','Ionosphere'),('10','Solar X-rays'),('11','Human-made radio'),('12A','Radio astronomy'),('12B','Gravitational waves')]
fam = [('Overview',['0']),('Light & matter',['1','2']),('Ocean & sound',['3','4','5']),('Solid Earth',['6']),('Atmosphere & near space',['7','8','9a','9b','10']),('Radio & beyond',['11','12A','12B'])]
sd = dict(subj)
sl = ''.join(f'<div class="grp"><h3>{f}</h3>' + ''.join(f'<div class="subj{" on" if n=="3" else ""}"><span class="n">{n}</span>{sd[n]}</div>' for n in ns) + '</div>' for f,ns in fam)
pages['signals'] = head('signals','Signals · measured, not imagined: phenomena beyond ordinary perception and how instruments reveal them.','Signals') + f'''
<div class="pagebar"><div><h2>Signals</h2><p>Measured phenomena beyond ordinary perception: select a signal, see where it was observed, inspect what the instrument measured, and read its source and limits. Frequency is a rate, not a kind of energy: equal frequencies in different subjects do not mean a physical connection.</p></div>
<div class="modes"><button aria-selected="true">Explorer</button><button>All sections</button></div></div>
'''+picker('Subject: 3 · Ocean swell ▾ (14 subjects)')+f'''<main class="ws">
<aside class="zone choose"><p class="zlabel">Choose · 14 subjects</p>{sl}</aside>
<section class="zone explore"><p class="zlabel">Explore · 3 · Ocean swell</p>
<h3 style="font:700 20px/1.1 var(--display);letter-spacing:.03em;text-transform:uppercase;margin:0 0 6px">3. Ocean swell: frequency that connects directly to your time in the water</h3>
<div class="strip"><span class="chip">observed</span>Historical replay, 18–25 October 2026 (UTC) · Not current conditions · One buoy, not a forecast</div>
<div class="vtabs"><span class="on">Wave energy (spectrogram)</span><span>Wave directions · C4</span></div>
<img src="img/swell-spectrogram.png" alt="Spectrogram, released §3" style="width:100%;border:1px solid var(--line)">
<p class="note">Click the picture or use the arrow keys: ← → one record (30 min), Page Up / Down one day. Density m²/Hz, fixed logarithmic scale 0.01–50.</p>
<img src="img/swell-spectrum.png" alt="Selected spectrum, released §3" style="width:100%;max-width:720px;border:1px solid var(--line)">
<div class="credits">Credit: NOAA NDBC. Display and calculations by Mother Earth. Public domain data (NWS); no endorsement by NOAA is implied.</div>
</section>
<aside class="zone inspect"><p class="zlabel">Inspect · selected record</p>
<div class="insp"><div class="lab">Selected · record 87 of 336 half-hours</div><div class="t">Mon 19 Oct 2026, 19:10 UTC</div>
<dl class="kv"><dt>Hm0</dt><dd><b>4.9 m</b> <span class="chip model">computed</span></dd><dt>Peak period</dt><dd><b>12.9 s</b> <span class="chip model">computed</span></dd><dt>Where</dt><dd>NOAA buoy 41025, Diamond Shoals, off Cape Hatteras (35.026 N 75.380 W; depth 61 m)</dd><dt>Evidence</dt><dd><span class="chip">observed</span> <span class="chip hist">historical replay</span></dd></dl>
<div class="qual">Position is the station's reference position today, not a measured position for each half-hour. One buoy offshore is not a picture of a coast or a surf report.</div>
<div class="disc">Table: the selected record's 46 values</div><div class="disc">What this is, and what it isn't</div><a class="evlink" href="#">Evidence: Sources #signals-swell →</a></div>
<p class="note">Selecting a subject never starts audio. Leaving a subject pauses its audio; returning does not restart it.</p>
</aside></main>{END}'''

# ---------- Sources & Details ----------
groups = [('Status',['Full status report']),('Timeline',['Timeline (entry sources live with each entry; chart credit)']),('How we know',['What each layer measures','Windows & cadence','Observation vs retrieval','Coverage','Comparisons','What is kept','Classification','Search','Everything here (place)','Limitations','Every rule in force']),('Earth now layers',['Imagery','Day/night','Drifting buoys','Ocean heat','Dust RGB','Night lights','Wind','Organic-soil','Microplastic','Orbital','Met catalogue','Sky / two clocks']),('Moon',['Globe','Height','Temperature','Detailed site','Event counts','Neutron','Far-UV','Radar CPR','Laser returns']),('Sun',['Globe','Reference','Parker measured','Parker saw']),('Tides',['Tides']),('Animals',['Animals']),('Signals',['Swell','Swell directions','Underwater sound','Animal calls','Seismic','Solar X-rays','EM bands','Spectral','Infrasound','Schumann','Schumann 21 years','Magnetic','Ionosphere','Radio','Radio astronomy','Gravitational waves'])]
nav = ''.join(f'<div class="grp"><h3>{g}</h3>' + ''.join(f'<div class="subj{" on" if (g=="Signals" and i=="Ionosphere") else ""}">{i}</div>' for i in items) + '</div>' for g,items in groups)
pages['sources'] = head('sources','Sources & Details: the evidence centre — status, rules, sources, credits, permissions and limits.','Sources & Details') + f'''
<div class="pagebar"><div><h2>Sources &amp; Details</h2><p>Every source, method, licence, permission condition and limitation, grouped by page. Operational status is kept separate from the source records.</p></div>
<div class="modes"><button aria-selected="true">Grouped</button><button>Print / whole page</button></div></div>
'''+picker('On this page: Signals › Ionosphere ▾')+f'''<main class="ws" style="grid-template-columns:var(--choose) minmax(0,1fr)">
<aside class="zone choose"><p class="zlabel">Choose · on this page</p><div class="grpinline" style="display:block">{nav}<p class="note">Abbreviated in this mockup: the real grouped index lists all 92 existing anchors (rev 3 §16; inventory SD-02). On desktop the index stays in view (sticky) while the entry scrolls.</p></div></aside>
<section class="zone explore"><p class="zlabel">Read · Signals: ionosphere</p>
<div class="read"><h3 style="font:700 20px/1.15 var(--display);text-transform:uppercase;letter-spacing:.03em">Signals: Ionosphere — one ionogram from Grahamstown/Makhanda, 2 May 2024 (observed; historical example)</h3>
<p><span class="chip">observed</span> <span class="chip hist">historical example</span> · <a href="#">← Back to the viewer (Signals 9b)</a></p>
<p><b>Acknowledgement (required wording, kept exactly):</b> Ionogram: Grahamstown/Makhanda ionosonde (GR13L), operated by the South African National Space Agency (SANSA). Data accessed via the Global Ionospheric Radio Observatory (GIRO) and the Lowell GIRO Data Center (LGDC), University of Massachusetts Lowell. Used with permission for noncommercial educational purposes.</p>
<p>Original source page: LGDC ionogram, GR13L, 2024-05-02T10:25 · Displayed autoscaled values are labelled "autoscaled — not manually verified".</p>
<p class="note">Entry text unchanged from the released page; only its grouping, navigation and "back to the viewer" link are new.</p></div></section>
</main>{END}'''

for k,v in pages.items():
    open(os.path.join(D, k + '.html'), 'w').write(v)
print('ok', list(pages))
