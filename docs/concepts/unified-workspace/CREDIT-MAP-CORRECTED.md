# Credit map — corrected (CP2 corrections R4, 14 Dec 2026)

> **Correction, 14 Dec 2026 (GPT corrections recheck):** every status below is a **token match for discovery, not a verified use**. Counterexamples: the Argo GDAC row matched **Argos** satellite animal fixes (a different system); the CNEOS row matched the word "fireball" in a published Chelyabinsk infrasound interpretation, which is not use of the Fireball API or catalogue. Both are reclassified **unresolved**; "stale register headings" is not established and REGISTER is not edited from this map. Credits keep their current blocks and wording; each touched surface's rows are reviewed against actual usage before any credit is moved.


Built by `credit_map.py` from REGISTER.md and the served `*.html`/`*.js` at the branch head. Supersedes `CREDIT-MAP.md` (kept, with a dated correction note). Columns are separated: **current uses** (where served files use the source), **current credit wording** (credit-like lines at those uses, file:line), **required wording / citation** (REGISTER text, full), **placement determination** (none — REGISTER line 6 is an open question), **open questions**. Status comes from the served files, not from REGISTER headings. A row with no served occurrence is *unknown — review*, never *not on a page*. Matching is by identifiers; every row is open to correction.

Rows: 91; served use found: 67; unknown: 24; stale "not on a page" headings: 5.

## C01 · USGS — Earthquake Hazards Program, GeoJSON feed `2.5_day`

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-context.js, app.js, index.html, signals-landsat.js, signals-seismic-compare.js, signals-seismic.js, signals-spectral-oli.js, signals-spectral.js, signals.html, sources.html (80 lines)
- **Current credit wording (as served):**
  - `animals-context.js:65` — need(l.provenance && l.provenance.credit === 'Source: Hansen/UMD/Google/USGS/NASA' && l.provenance.licence === 'CC BY 4.0', 'the loss credit or licence is missing');
  - `animals-context.js:123` — ions ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for local-scale or tactical decisions.');
  - `app.js:315` — usgs: { name: 'USGS', url: 'https://earthquake.usgs.gov/', credit: 'Credit: U.S. Geological Survey', terms: 'U.S. public domain' },
  - `index.html:107` — <footer class="credits" id="credits" aria-label="Data sources and acknowledgments">Data: <a href="https://earthquake.usgs.gov/" target="_blank" rel="noopener">USGS</a> · <a href="https://firms.modaps.eosdis.nasa.gov/" target="_blank" rel="noopener">NASA FIRMS</a> · <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOA
  - `signals-landsat.js:41` — ogical Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals.html:167` — ourtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied. <a href="sources.html#signals-em">Sources &amp; Details</a></p>
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (verbatim)::* "When using information from USGS information products, publications, or websites, we ask that proper credit be given. Credit can be provided by including a citation such as the following: Credit: U.S. Geological Survey".
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C02 · NOAA GML — Mauna Loa CO₂ daily/weekly CSV

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** app.js, index.html (6 lines)
- **Current credit wording (as served):**
  - `app.js:320` — co2: { name: 'NOAA GML', url: 'https://gml.noaa.gov/ccgg/trends/', credit: 'Lan, X., Tans, P. and Thoning, K.W.: Trends in globally-averaged CO2 determined from NOAA Global Monitoring Laboratory measurements. NOAA GML.', terms: 'freel
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C03 · NOAA SWPC — planetary K-index JSON

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** app.js, index.html, sources.html (7 lines)
- **Current credit wording (as served):**
  - `app.js:319` — swpc: { name: 'NOAA SWPC', url: 'https://www.swpc.noaa.gov/', credit: 'NOAA Space Weather Prediction Center', terms: 'U.S. public domain' },
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C04 · NASA FIRMS — VIIRS NOAA-20 NRT area CSV

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-context.js, app.js, index.html, sources.html (10 lines)
- **Current credit wording (as served):**
  - `animals-context.js:123` — src.append('Sources: fire detections ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for loc
  - `app.js:316` — firms: { name: 'NASA FIRMS', url: 'https://firms.modaps.eosdis.nasa.gov/', credit: 'We acknowledge the use of data and/or imagery from NASA\'s Land, Atmosphere Near real-time Capability for Earth observations (LANCE), part of NASA\'s Ea
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (verbatim, required form)::* "We acknowledge the use of data and/or imagery from NASA's Land, Atmosphere Near real-time Capability for Earth observations (LANCE) (https://earthdata.nasa.gov/lance), part of NASA's Earth Science Data and Information System (ESDIS)." → on the page footer (done 30 Oct 2026).
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C05 · NASA GIBS — WMS imagery (VIIRS true colour; NOAA-21 since 8 Nov 2026, NOAA-20 before)

- **Heading corrected 15 Dec 2026 (records only):** reconciled with the REGISTER heading. This row previously read "VIIRS NOAA-20 true colour". The current backdrop is `VIIRS_NOAA21_CorrectedReflectance_TrueColor`, named through `app.js` `IMG_LAYER` (the credit at `app.js:324` and the label at `index.html:552` take the satellite from it). `animals-globe.js:17` holds its own matching constant, a second place to maintain, currently matching. Night lights (`nightlights.js`) and FIRMS remain NOAA-20. The status, lines and open questions below are unchanged.

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-globe.js, app.js, index.html, nightlights.js, sources.html, tides.html (25 lines)
- **Current credit wording (as served):**
  - `app.js:324` — gibs: { name: 'NASA GIBS', url: 'https://earthdata.nasa.gov/gibs', credit: `Imagery: NASA GIBS, VIIRS ${IMG_LAYER.sat} true colour`, terms: 'open; dated; not live' },
  - `index.html:107` — alerts, UMD/GLAD and WUR, CC BY 4.0) · imagery <a href="https://earthdata.nasa.gov/gibs" target="_blank" rel="noopener">NASA GIBS</a> · Collection data: <a href="https://github.com/metmuseum/openaccess" target="_blank" rel="noopener">The Metropolitan Museum of Art Open Access</a> (CC0), source CSV of 2 Nov 2026 (commit e394878) · Moon and
  - `index.html:552` — { const full = 'Imagery: ' + IMG_LABEL + ' (NASA GIBS, VIIRS ' + IMG_LAYER.sat + ') — dated, not live · dark areas: low sunlight or no imagery; cause of gaps not established';
  - `nightlights.js:210` — const nightWording = date => { const dt = dayText(date), full = `Imagery: night lights ${dt} (NASA GIBS, VIIRS ${NL.SAT}) — light measured at night on that UTC date, not live · patterned areas: no data`;
  - `sources.html:149` — <p><b>Credit and terms.</b> NASA GIBS, under the acknowledgment in this page's footer. NASA: not for tactical decisions or local-scale conditions. NASA does not endorse Mother Earth.</p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C06 · NSIDC — Sea Ice Index v4 (G02135), daily extent + 1981–2010 climatology, NOAA mirror

- **Status:** served use found (specific identifier)
- **Pages/files using it:** app.js, index.html, sources.html (11 lines)
- **Current credit wording (as served):**
  - `app.js:321` — org/data/g02135', credit: 'Fetterer, F., Knowles, K., Meier, W. N., Savoie, M., Windnagel, A. K. & Stafford, T. (2025). Sea Ice Index. (G02135, Version 4). [Data Set]. Boulder, Colorado USA. National Snow and Ice Data Center. https://doi.org/10.7265/a98x-0f50. Daily sea-ice extent, Northern and Southern Hemispheres, and the 1981–2010 dail
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C07 · NOAA NCEI Marine Microplastics — Oceaneye surface samples (Accession 0276422) + Oceaneye original (SEANOE 10.17882/86630)

- **Status:** served use found (specific identifier)
- **Pages/files using it:** app.js, index.html, sources.html (7 lines)
- **Current credit wording (as served):**
  - `app.js:322` — plastic: { name: 'Oceaneye via NOAA NCEI', url: 'https://www.ncei.noaa.gov/products/microplastics', credit: 'NOAA NCEI Marine Microplastics (Nyadjro et al. 2018; Nyadjro et al. 2023, Scientific Data, doi:10.1038/s41597-023-02632-y); dataset NCEI Accession 0276422 (Faure, Saini, Potter, Galgani, de Alencastro, Hagmann 2023); ori
  - `index.html:948` — rows.push(['Original source', `Oceaneye's microlitter data 2011-2020 (SEANOE 10.17882/86630, CC BY 4.0), file ${esc(o.file)}${o.also_in_file ? ' (also in ' + esc(o.also_in_file) + ')' : ''}, sample ${esc(o.sample)}; checked against NOAA's ${esc(ca.date)}, ${ca.lat}, ${ca.lng}, ${ca.value} on this
  - `index.html:956` — rows.push(['At the source', `<a href="https://www.ncei.noaa.gov/products/microplastics" target="_blank" rel="noopener">NOAA NCEI Marine Microplastics</a> · <a href="https://doi.org/10.17882/86630" target="_blank" rel="noopener">Oceaneye original (SEANOE)</a>`]);
  - `sources.html:176` — refresh the hub re-checks each published value from scratch against Oceaneye's original file (<a href="https://doi.org/10.17882/86630" target="_blank" rel="noopener">SEANOE 10.17882/86630</a>, 2011–2020, CC BY 4.0), held once and pinned to its SHA-256. The calculation checked is: pieces counted in the &lt; 5 mm size class ÷ (tow distance
  - `sources.html:178` — ye's original file is CC BY 4.0; NCEI's archive record for the accession states no licence, recorded as unstated. Cite: NOAA NCEI Marine Microplastics — Nyadjro, E., et al. (2018), The NOAA NCEI Global Marine Microplastics Data Collection (1972-present), and Nyadjro, E. S., et al. (2023), <i>Scientific Data</i> 10, doi:10.1038/s41597-023-
- **Required wording / citation / terms (REGISTER):**
  - *Licences as found::* NCEI compiled database product — CC0 (database paper; data.gov licence field CC0 1.0, with "otherRestrictions" and access level "non-public" listed inconsistently). NCEI archive 0276422 — use/access constraints **blank (unstated)**. SEANOE original (2011–2020) — **CC BY 4.0**; Oceaneye asks to be co-author on *articles* based on unpublished data. ArcGIS items — distribution-liability disclaimer only.
  - *Citation (on the page)::* Nyadjro et al. (2018) collection + Nyadjro et al. (2023) paper; Faure, Saini, Potter, Galgani, de Alencastro, Hagmann (2023) NCEI Accession 0276422; Hagmann & Potter (2022) SEANOE doi:10.17882/86630.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C08 · OpenSky Network — states API

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** aircraft.js, app.js, index.html, sources.html (9 lines)
- **Current credit wording (as served):**
  - `aircraft.js:33` — CREDIT: 'The OpenSky Network, https://opensky-network.org' };
  - `index.html:378` — <p><b>Credit.</b> Data: <a href="https://opensky-network.org" target="_blank" rel="noopener">The OpenSky Network, https://opensky-network.org</a>. Matthias Schäfer, Martin Strohmeier, Vincent Lenders, Ivan Martinovic and Matthias Wilhelm, “Bringing up OpenSky: A large-scale ADS-B sensor network for research”, ACM/IE
  - `sources.html:573` — row(['<a id="aircraft"></a>Aircraft', '<a href="https://opensky-network.org/" target="_blank" rel="noopener">OpenSky Network</a>', 'hobbyist use within credits; a public-facing website must additionally feed the network; aggregated counts per area may be hosted (reply 9 Nov 2026), and aircraft positions may be shown on the map
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (carried in every snapshot)::* "The OpenSky Network, https://opensky-network.org". On the page and Sources, beside it (terms §4(i)): Matthias Schäfer, Martin Strohmeier, Vincent Lenders, Ivan Martinovic and Matthias Wilhelm, "Bringing up OpenSky: A large-scale ADS-B sensor network for research", ACM/IEEE International Conference on Information Processing in Sensor Networks, April 2014. The link to the live layer was sent to OpenSky on the ticket on 17 Nov 2026 (in the email of that day; exact sent text not on record).
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C09 · aisstream.io — AIS WebSocket stream (ships)

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** app.js, index.html (7 lines)
- **Current credit wording (as served):**
  - `app.js:317` — ships: { name: 'aisstream.io', url: 'https://aisstream.io/', credit: 'AIS via aisstream.io', terms: 'free API, server-side use only; no licence page published — redistribution scope not established' },
- **Required wording / citation / terms (REGISTER):**
  - *Attribution::* none required by the site; we credit "AIS via aisstream.io" in the footer and carry a citation string in the envelope.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C10 · Global Forest Watch — Integrated Deforestation Alerts (`gfw_integrated_alerts`, GLAD-L + GLAD-S2 + RADD)

- **Status:** served use found (specific identifier)
- **Pages/files using it:** index.html (1 lines)
- **Current credit wording (as served):**
  - `index.html:966` — forest: ['https://data-api.globalforestwatch.org/dataset/gfw_integrated_alerts', 'GFW Data API record for the integrated alerts dataset (JSON: licence, citation, versions; no page per alert)'],
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C11 · CelesTrak — General Perturbations (GP) element sets, `gp.php` (satellites) — ⚠️ DRAFT, not on the page

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** app.js, sources.html (6 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C12 · The Met — Open Access collection data, `MetObjects.csv` — ✅ operative sentence filed 7 Nov 2026; on the page (fixed snapshot) since 9 Nov 2026

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-corridor.js, app.js, arts.js, index.html, moon.html, signals-seismic.js, signals.html, sources.html (33 lines)
- **Current credit wording (as served):**
  - `index.html:107` — ener">NASA GIBS</a> · Collection data: <a href="https://github.com/metmuseum/openaccess" target="_blank" rel="noopener">The Metropolitan Museum of Art Open Access</a> (CC0), source CSV of 2 Nov 2026 (commit e394878) · Moon and Sun distances: <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a>
  - `moon.html:264` — s divided by a modelled night-time illumination (Gladstone et al. 2012, JGR Planets, doi:10.1029/2011JE003913, describe the method; whether this archived file used the same model version is not stated in the archive). Shown: <b>our</b> arithmetic mean of the qualifying 240 m values (finite, quality code 0) in each 960 m block of 4 × 4 pix
  - `sources.html:163` — >. World Resources Institute Land &amp; Carbon Lab with OpenGeoHub and the European Commission's Joint Research Centre. The method is described in the associated paper in <i>Frontiers in Environmental Science</i> (2026), <a href="https://doi.org/10.3389/fenvs.2026.1761716" target="_blank" rel="noopener">doi:10.3389/fenvs.2026.1761716</a>.
  - `sources.html:200` — <p><b>Terms and credit.</b> The Met releases its collection data under CC0 1.0: download, share, modify and distribute for any purpose, including commercial use, without permission. Attribution is not required; credit given: Collection data: The Me
  - `sources.html:401` — MD5 matched; retrieved 1 December 2026), read with NOAA’s metadata for the product (quality bands, method and citation; the metadata file itself is not published here). Mother Earth averages NOAA’s bands into 160 logarithmic rows from 10 Hz to 2 kHz, weighting each band by the width it shares with a row and treating the level as flat with
  - `sources.html:572` — a id="met"></a>Met catalogue sample', '<a href="https://github.com/metmuseum/openaccess" target="_blank" rel="noopener">The Metropolitan Museum of Art Open Access</a>', 'CC0 1.0 (collection data; commercial use yes; attribution not required); fixed snapshot, source CSV of 2 Nov 2026 (commit e394878); media excluded', 'Collection data: The
- **Required wording / citation / terms (REGISTER):**
  - *Attribution::* not required. The README asks users to consider attributing or citing the Met's CC0 datasets.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C13 · Argo GDAC — core profile files (T/S/P), Coriolis GDAC, dataset DOI 10.17882/42182 — research only, not on the page

- **Status:** unresolved — token match only (GPT recheck counterexample); not a verified use
- **Pages/files using it:** animals-journey.js, animals.html, animals.js, sources.html, timeline.html (18 lines)
- **Current credit wording (as served):**
  - `sources.html:372` — arget="_blank" rel="noopener">CC BY 4.0</a>; this credit line is composed by Mother Earth from the record. Positions by Argos satellite when the fin is at the surface; each fix carries a quality class with a nominal error (under 250 m for class 3 to over 1,500 m for class 0; classes A and B have no estimate). These are nominal estimates,
- **Required wording / citation / terms (REGISTER):**
  - *Licence (SEANOE DOI record)::* the Licence section links to https://creativecommons.org/licenses/by/4.0/ (CC BY 4.0).
  - *Licence scope (Interpretation, labelled)::* the licence is on the dataset's DOI record, whose additional-access section links https://data-argo.ifremer.fr/ (the GDAC). Not embedded per file (not required). Whether it is meant for the live, changing collection as well as the DOI snapshots is not stated in words; the record's link to the live server is the evidence.
  - *Attribution (CC BY 4.0 + the source's request), with any shown profile::* - credit (verbatim, SEANOE): "These data were collected and made freely available by the international Argo project and the national programs that contribute to it.";
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C14 · NASA Ozone Watch — daily Antarctic ozone-hole area + SH minimum ozone (to3areas_2026_toms+omi+omps.txt and to3mins_2026_toms+omi+omps.txt only) — research only, not on the page

- **Status:** no served use found (unknown — review)
- **Pages/files using it:** — (0 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Credit (verbatim, Ozone Watch footer)::* "Please credit all material to "NASA Ozone Watch" unless otherwise noted." **Provider's suggested wording (reply):** "Data are courtesy of the NASA Ozone Watch website ( https://ozonewatch.gsfc.nasa.gov)" — "should be sufficient". Our transformations identified (project practice; modification notices not addressed separately by the provider).
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C15 · NASA/JPL CNEOS — reported fireballs: catalogue (Fireball API v1.2) and lightcurve files — research only, not on the page

- **Status:** unresolved — token match only (GPT recheck counterexample); not a verified use
- **Pages/files using it:** signals-infrasound.js, signals.html, sources.html (3 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Attribution::* provider-stated (SSD FAQ): cite SSD with retrieval date, page title and URL; identify modifications; no implied endorsement. Project choice: credit NASA/JPL CNEOS and the underlying U.S. Government sensor reports.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C16 · The Latin Library — Pliny, *Letters* Book 6, `pliny.ep6.html` — Timeline entry — on the page since 9 Nov 2026 (linked only)

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** timeline.html (2 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C17 · EGU General Assembly 2021 abstract EGU21-16222 (D'Auria, De Micco, Di Pasquale), doi 10.5194/egusphere-egu21-16222 — Timeline date note — on the page since 9 Nov 2026 — ⚠️ ABSTRACT WITHDRAWN 8 Mar 2021, shown on the page

- **Status:** served use found (specific identifier)
- **Pages/files using it:** timeline.html (1 lines)
- **Current credit wording (as served):**
  - `timeline.html:183` — <p><a href="https://doi.org/10.5194/egusphere-egu21-16222" target="_blank" rel="noopener">doi 10.5194/egusphere-egu21-16222 <span aria-hidden="true">↗</span><span class="sr"> (opens in a new tab)</span></a> · licence: CC BY 4.0 (publisher’s pages,
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C18 · ICS International Chronostratigraphic Chart, `chart.ttl` — GitHub tag `v2026-06.5` (commit `44d1043ecf29`) — Timeline deep-time axis — not on the page (branch candidate `timeline-deep-rc`)

- **Status:** served use found (specific identifier) — **REGISTER heading says not on a page, but served files use it by a specific identifier — heading label stale**
- **Pages/files using it:** timeline.html, timeline.js (10 lines)
- **Current credit wording (as served):**
  - `timeline.html:59` — <p class="credit">Chart: ICS International Chronostratigraphic Chart v2026-06 (CC BY 4.0). Episode sources as cited in each entry (CC BY 4.0 unless stated). Values reformatted by Mother Earth. <a href="https://stratigraphy.org/chart/" target="_blank" rel="noopene
- **Required wording / citation / terms (REGISTER):**
  - *Licence::* CC BY 4.0. **Citation (as the chart gives it):** Cohen K, Harper D, Gibbard P, Car N. The ICS international chronostratigraphic chart this decade. Episodes 2025;48:105-115. https://doi.org/10.18814/epiiugs/2025/025001
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C19 · Timeline Big Five — episode sources (six articles, one line each) — Timeline deep-time axis — not on the page (branch candidate `timeline-deep-rc`)

- **Status:** served use found (specific identifier) — **REGISTER heading says not on a page, but served files use it by a specific identifier — heading label stale**
- **Pages/files using it:** timeline.html (2 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C20 · Timeline end-Cretaceous story — account sources and one NASA image — **on the Timeline page since 24 Nov 2026 (catalogue `tl-2026-11-R3`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** timeline.html (4 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Credit on the page::* "Image: NASA/JPL (PIA03379)" with a link to the record and to the guidelines. The caption says it is a rendering of elevation measurements, not a photograph of the crater.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C21 · Timeline Humans and human relatives — five articles, four dated finds — **on the page since 25 Nov 2026 (catalogue `tl-2026-11-R4`; release merge `49d91bc`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** timeline.html (7 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C22 · NASA/JPL Horizons (Solar System Dynamics) — Moon and Sun geocentric range and range rate, daily — **live: Two Clocks card (since 10 Nov 2026 10:43 UTC); proposed: derived zoom-out scene positions (not live)**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** craft.js, index.html, moon.html, skyscene.js, sources.html, sun.html (21 lines)
- **Current credit wording (as served):**
  - `index.html:107` — (commit e394878) · Moon and Sun distances: <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (calculated). Dust RGB imagery: contains modified <a href="https://user.eumetsat.int/catalogue/EO:EUM:DAT:0869" target="_blank" rel="noopener">EUMETSAT</a> Meteosat data 2026 (Dust RGB - MTG - 0 deg
  - `moon.html:247` — s now conducting an extended mission as a communication relay/south pole observing in a low-maintenance orbit.” Source: NASA/JPL Horizons data sheet for LRO, revised 7 Oct 2026; checked 13 Nov 2026.</p></li>
  - `sources.html:571` — s"></a>Moon and Sun distances (Sky card)', '<a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (Solar System Dynamics)', 'SSD: data considered public domain; no endorsement implied; modifications identified; fixed export retrieved 10 Nov 2026 (revision sky-2026-11-R1)', 'Calculated orbital di
  - `sun.html:131` — was checked. The trajectory source says its solution is “Fit to post-launch tracking data through 2026-Sep-29”. Source: NASA/JPL Horizons data sheet for Parker Solar Probe, revised 3 Nov 2026; checked 13 Nov 2026.</p></li>
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* "Calculated orbital distances · NASA/JPL Horizons", with the SSD citation (retrieval date, page title, URL) in Sources, and our modifications stated (daily 00:00 UTC samples selected; values rounded for display).
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C23 · ERFA (liberfa/erfa) — code and coefficients only, no data — **incorporated on branch `sky-zoom-rc` (`phase1/sky/earth_orient.py`), not on main or live**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):**
  - `sources.html:219` — <p><b>Code credit.</b> The precession and sidereal-time code is transcribed from ERFA (a library derived from SOFA, rather than SOFA itself; BSD-3-Clause, © NumFOCUS Foundation), with its notices retained in the generator.</p>
- **Required wording / citation / terms (REGISTER):**
  - *Licence::* BSD-3-Clause. `LICENSE` at commit `1a8044cde5b7…` (sha256 `b1858f9a…`), read 10 Nov 2026 via raw.githubusercontent.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C24 · NOAA Coral Reef Watch — CoralTemp v3.1 daily SST, 5 km SSTA (1991–2020 baseline) and daily 1991–2020 climatology; files from the NOAA/NESDIS STAR server — **not on the page** (release candidate on branch; preview `ocean-heat-rc`)

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** index.html, oceanheat.js, sources.html (9 lines)
- **Current credit wording (as served):**
  - `index.html:107` — t: <a href="https://coralreefwatch.noaa.gov/product/5km/index_5km_ssta_clim19912020.php" target="_blank" rel="noopener">NOAA Coral Reef Watch</a> (CoralTemp v3.1 and SST anomaly, 1991–2020 baseline; methods article DOI 10.3390/rs12233856), files from the <a href="https://www.star.nesdis.noaa.gov/" target="_blank" rel="noopener">NOAA / NES
  - `oceanheat.js:230` — const credit = ['Source', `NOAA Coral Reef Watch (files from the NOAA / NESDIS Center for Satellite Applications and Research) — <a href="https://coralreefwatch.noaa.gov/product/5km/index_5km_sst.php" target="_blank" rel="noopener">CoralTemp v3.1<
  - `sources.html:132` — terms.</b> Data: <a href="https://coralreefwatch.noaa.gov/product/5km/index_5km_sst.php" target="_blank" rel="noopener">NOAA Coral Reef Watch CoralTemp v3.1</a> and <a href="https://coralreefwatch.noaa.gov/product/5km/index_5km_ssta_clim19912020.php" target="_blank" rel="noopener">SST anomaly, 1991–2020 baseline</a>; credit and courtesy t
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* - "NOAA Coral Reef Watch", on the card date line, the inspector method row, Sources and the footer;
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C25 · EUMETSAT — "Dust RGB - MTG - 0 degree" (collection `EO:EUM:DAT:0869`), pictures from the EUMETView map service, layer `mtg_fd:rgb_dust` — Dust RGB imagery layer — **hub collecting since 13 Nov 2026; not on the page** (release candidate on branch `dustrgb-rc`)

- **Status:** served use found (specific identifier) — **REGISTER heading says not on a page, but served files use it by a specific identifier — heading label stale**
- **Pages/files using it:** aircraft.js, dustrgb.js, index.html, layers.js, sources.html, wind.js (25 lines)
- **Current credit wording (as served):**
  - `index.html:107` — r">NASA/JPL Horizons</a> (calculated). Dust RGB imagery: contains modified <a href="https://user.eumetsat.int/catalogue/EO:EUM:DAT:0869" target="_blank" rel="noopener">EUMETSAT</a> Meteosat data 2026 (Dust RGB - MTG - 0 degree, CC BY 4.0). Ocean heat: <a href="https://coralreefwatch.noaa.gov/product/5km/index_5km_ssta_clim19912020.php" ta
  - `sources.html:140` — <p><b>Credit and terms.</b> Contains modified EUMETSAT Meteosat data 2026. EUMETSAT lists this product as "Free and unrestricted - CC-BY-4.0" (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). EUM
- **Required wording / citation / terms (REGISTER):**
  - *Licence (catalogue entry, verbatim)::* "Free and unrestricted - CC-BY-4.0". Licence text: https://creativecommons.org/licenses/by/4.0/
  - *Credit (the guide's form, adapted; shown in the layer's Sources section and the footer)::* "Contains modified EUMETSAT Meteosat data 2026", with the product name "Dust RGB - MTG - 0 degree", "CC BY 4.0", and links to the catalogue entry and the licence. No EUMETSAT logo. Sources says EUMETSAT does not endorse Mother Earth.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C26 · NASA/JPL Horizons — spacecraft vectors for the Moon and Sun pages (extension of the Horizons entry above) — Parker Solar Probe **daily hub collection enabled 13 Nov 2026 (one manual capture that day; first scheduled run 14 Nov 2026 05:07 UTC); shown on `sun.html` once released**; LRO **stored for a study, not shown**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, parkerdata.js, signals.html, skyscene.js, sources.html, sun.html, sunglobe.js, sunref.js, tides.html, timeline.html, wisprstill.js (47 lines)
- **Current credit wording (as served):**
  - `index.html:107` — (commit e394878) · Moon and Sun distances: <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (calculated). Dust RGB imagery: contains modified <a href="https://user.eumetsat.int/catalogue/EO:EUM:DAT:0869" target="_blank" rel="noopener">EUMETSAT</a> Meteosat data 2026 (Dust RGB - MTG - 0 deg
  - `moon.html:247` — s now conducting an extended mission as a communication relay/south pole observing in a low-maintenance orbit.” Source: NASA/JPL Horizons data sheet for LRO, revised 7 Oct 2026; checked 13 Nov 2026.</p></li>
  - `sources.html:571` — s"></a>Moon and Sun distances (Sky card)', '<a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (Solar System Dynamics)', 'SSD: data considered public domain; no endorsement implied; modifications identified; fixed export retrieved 10 Nov 2026 (revision sky-2026-11-R1)', 'Calculated orbital di
  - `sun.html:131` — was checked. The trajectory source says its solution is “Fit to post-launch tracking data through 2026-Sep-29”. Source: NASA/JPL Horizons data sheet for Parker Solar Probe, revised 3 Nov 2026; checked 13 Nov 2026.</p></li>
  - `tides.html:131` — mber 2026, 14:00 UTC (the file does not state when the Sun was observed). Wrapped on a sphere by us, as on the <a href="sun.html">Sun page</a>, with the Earth-facing side toward Earth. The plain, striped part is outside that picture’s view: it is not filled in. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.</li>
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* "Predicted position · NASA/JPL Horizons" (current read) and "Calculated position · NASA/JPL Horizons" (dated example), with the SSD citation in Sources. No endorsement implied.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C27 · NASA PDS — LRO SPICE data set `LRO-L-SPICE-6-V1.0` (NAIF node) — definitive trajectory kernel `lrorg_2026074_2026166_v01.bsp` — **dated example on `moon.html` once released (10–11 June 2026)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (52 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):**
  - *Citation and licence (GPT's extraction, relayed by Chad 13 Nov 2026; not read by Claude)::* PDS DOI `10.17189/1520116`; NASA's Open Data record for `LRO-L-SPICE-6-V1.0` points to **U.S. Government Works** in its licence field (dataset-level metadata).
  - *Attribution (our display)::* "Calculated position · NASA/GSFC FDF definitive trajectory (NASA PDS)"; archive link and product name in the page's sources and in Sources.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C28 · NASA/GSFC Space Physics Data Facility — `PSP_HELIO1HR_POSITION` (HelioWeb hourly ephemeris, via CDAWeb), DOI `10.48322/ecnj-rx61` — **cross-product check only; not displayed**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** sources.html, sun.html (2 lines)
- **Current credit wording (as served):**
  - `sources.html:227` — <p><b>Cross-product check.</b> NASA/GSFC Space Physics Data Facility, PSP_HELIO1HR_POSITION (<a href="https://doi.org/10.48322/ecnj-rx61" target="_blank" rel="noopener">DOI 10.48322/ecnj-rx61</a>; data provided by N. E. Papitashvili and CDAWeb; access
  - `sun.html:141` — <li><b>Cross-product check:</b> compared with NASA/GSFC SPDF’s hourly product PSP_HELIO1HR_POSITION (DOI 10.48322/ecnj-rx61; data provided by N. E. Papitashvili and CDAWeb, accessed 13 Nov 2026). Distance from the Sun agrees within that product’s rounding; longitude around the Sun differs by up to
- **Required wording / citation / terms (REGISTER):**
  - *Citation and licence (GPT's extraction, relayed by Chad 13 Nov 2026)::* the SPASE record assigns DOI `10.48322/ecnj-rx61` to the hourly product and identifies `10.48322/41s1-hx58` as the deprecated daily product; it lists **CC0 1.0** and requests credit to Natalia E. Papitashvili, the data providers and CDAWeb, with the access date.
  - *Credit as shown (page and Sources)::* NASA/GSFC Space Physics Data Facility, PSP_HELIO1HR_POSITION, DOI 10.48322/ecnj-rx61; data provided by N. E. Papitashvili and CDAWeb; accessed 13 Nov 2026.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C29 · NASA — statement of Parker Solar Probe's closest approach (24 Dec 2024) — **cited sentence on `sun.html` once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-context.js, animals-globe.js, animals.html, app.js, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlroc.js, moonsci.js, nightlights.js, parkerdata.js, signals.html, skyscene.js, sources.html, sun.html, sunglobe.js, sunref.js, tides.html, timeline.html, wisprstill.js (196 lines)
- **Current credit wording (as served):**
  - `animals-context.js:65` — need(l.provenance && l.provenance.credit === 'Source: Hansen/UMD/Google/USGS/NASA' && l.provenance.licence === 'CC BY 4.0', 'the loss credit or licence is missing');
  - `animals-context.js:123` — src.append('Sources: fire detections ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for loc
  - `app.js:316` — firms: { name: 'NASA FIRMS', url: 'https://firms.modaps.eosdis.nasa.gov/', credit: 'We acknowledge the use of data and/or imagery from NASA\'s Land, Atmosphere Near real-time Capability for Earth observations (LANCE), part of NASA\'s Ea
  - `app.js:324` — gibs: { name: 'NASA GIBS', url: 'https://earthdata.nasa.gov/gibs', credit: `Imagery: NASA GIBS, VIIRS ${IMG_LAYER.sat} true colour`, terms: 'open; dated; not live' },
  - `index.html:552` — { const full = 'Imagery: ' + IMG_LABEL + ' (NASA GIBS, VIIRS ' + IMG_LAYER.sat + ') — dated, not live · dark areas: low sunlight or no imagery; cause of gaps not established';
  - `moon.html:144` — f archive cells, so points on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sou
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C30 · NASA Scientific Visualization Studio — "CGI Moon Kit" colour map `lroc_color_2k.jpg` — **shown as the Moon globe on `moon.html` once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, skyscene.js, sources.html, sun.html, tides.html, tides.js, timeline.html (52 lines)
- **Current credit wording (as served):**
  - `moon.html:198` — <span>Appearance map from NASA’s Scientific Visualization Studio, made from Lunar Reconnaissance Orbiter data: tuned for looks, not measurement. Poleward of 70° it is filled from a lower-resolution map.</span>
  - `moon.html:257` — <li><b>Moon globe:</b> colour map <code>lroc_color_2k.jpg</code> (2025 version) from NASA’s Scientific Visualization Studio, “CGI Moon Kit”. Our copy is served from this site, unchanged. Credit: NASA’s Scientific Visualization Studio.</li>
  - `sources.html:240` — <p><b>Credit.</b> NASA's Scientific Visualization Studio. No endorsement by NASA is implied.</p>
  - `sources.html:364` — NASA’s Global Imagery Browse Services (GIBS), part of NASA’s Earth Science Data and Information System (ESDIS). NASA’s Scientific Visualization Studio. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams. No endorsement by NASA is implied. Hashes, dates and our changes for each picture: <code>assets/tides/SOURCE.json</code> in t
- **Required wording / citation / terms (REGISTER):**
  - *Credit asked by the source page::* "NASA's Scientific Visualization Studio". Shown on `moon.html` (under the globe and in Sources and method) and in `sources.html`.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C31 · NASA Solar Dynamics Observatory — HMI continuum "latest" browse image `latest_1024_HMIIC.jpg` — **hourly hub collection enabled 14 Nov 2026; shown as the Sun globe on `sun.html` once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, parkerdata.js, signals.html, sources.html, sun.html, sunglobe.js, sunref.js, tides.html, timeline.html, wisprstill.js (36 lines)
- **Current credit wording (as served):**
  - `sources.html:337` — <p><b>Credit.</b> Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams. No endorsement by NASA is implied.</p>
  - `sources.html:343` — <p><b>Credit.</b> Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams. Courtesy of STEREO/SECCHI consortium. The SECCHI data are produced by an international consortium of the NRL, LMSAL and NASA GSFC (USA), RAL and University of Birmingham
  - `sources.html:364` — , part of NASA’s Earth Science Data and Information System (ESDIS). NASA’s Scientific Visualization Studio. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams. No endorsement by NASA is implied. Hashes, dates and our changes for each picture: <code>assets/tides/SOURCE.json</code> in this site’s repository.</p>
  - `sun.html:144` — <li><b>Sun globe:</b> one picture, NASA/SDO HMI continuum (<code>latest_1024_HMIIC.jpg</code>), fetched hourly by our hub and served unchanged; wrapped on the globe by us. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.</li>
  - `sun.html:145` — he image that saw it most directly; brightness scaled and false-coloured by us for viewing, not calibrated. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams. Courtesy of STEREO/SECCHI consortium. <a href="sources.html#sunreference">Details</a></li>
- **Required wording / citation / terms (REGISTER):**
  - *Credit asked, and shown::* "Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams." — on `sun.html` (Sources and method) and in `sources.html`.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C32 · NAIF generic kernels — lunar frame kernel `moon_de440_250416.tf`, lunar orientation PCK `moon_pa_de440_200625.bpc`, leap seconds `naif0012.tls` — **used offline to make the Moon-fixed LRO catalogue; not fetched by the page or the hub**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* "Moon orientation: JPL DE440 via NAIF" beside the overlay; kernel names and the toolkit in `sources.html#moonglobe` and `moon.html` Sources.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C33 · NASA/JPL Solar System Dynamics — DE440 ASCII ephemeris `header.440` and one record of `ascp01950.440` — **independent check only; not displayed**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):**
  - `sources.html:209` — ed. The data provided on this site are considered public domain." No NASA/Caltech/JPL endorsement is implied. Citation: NASA/JPL Solar System Dynamics. Data retrieved on 2026 November 10. Horizons System (API). <a href="https://ssd.jpl.nasa.gov" target="_blank" rel="noopener">https://ssd.jpl.nasa.gov</a>. Our modifications: daily 00:00 UT
  - `sources.html:229` — <p><b>Credit.</b> NASA/GSFC Flight Dynamics Facility and NASA PDS (NAIF); NASA/JPL Solar System Dynamics. Data retrieved 13 Nov 2026 (examples) and daily (current read). No endorsement by NASA, Caltech or JPL is implied.</p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C34 · NASA/JPL Horizons — Moon sub-observer point seen from LRO and the Moon's barycentric velocity (extension of the Horizons entry) — **independent check only; not displayed**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** craft.js, index.html, moon.html, skyscene.js, sources.html, sun.html (21 lines)
- **Current credit wording (as served):**
  - `index.html:107` — (commit e394878) · Moon and Sun distances: <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (calculated). Dust RGB imagery: contains modified <a href="https://user.eumetsat.int/catalogue/EO:EUM:DAT:0869" target="_blank" rel="noopener">EUMETSAT</a> Meteosat data 2026 (Dust RGB - MTG - 0 deg
  - `moon.html:247` — s now conducting an extended mission as a communication relay/south pole observing in a low-maintenance orbit.” Source: NASA/JPL Horizons data sheet for LRO, revised 7 Oct 2026; checked 13 Nov 2026.</p></li>
  - `sources.html:571` — s"></a>Moon and Sun distances (Sky card)', '<a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (Solar System Dynamics)', 'SSD: data considered public domain; no endorsement implied; modifications identified; fixed export retrieved 10 Nov 2026 (revision sky-2026-11-R1)', 'Calculated orbital di
  - `sun.html:131` — was checked. The trajectory source says its solution is “Fit to post-launch tracking data through 2026-Sep-29”. Source: NASA/JPL Horizons data sheet for Parker Solar Probe, revised 3 Nov 2026; checked 13 Nov 2026.</p></li>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C35 · Mother Earth — Moon-fixed LRO catalogue `craft-moon-me-2026-06-R1` (derived from `craft-moon-2026-06-R1`) — **shown on `moon.html` when "Show LRO's dated path" is on, once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** aircraft.js, animals-assessment.js, animals-census.js, animals-context.js, animals-corridor.js, animals-globe.js, animals-journey.js, animals.html, animals.js, app.js, arts.js, craft.js, dustrgb.js, index.html, layers.js, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, nightlights.js, oceanheat.js, signals-animals.js, signals-bandplan.js, signals-gw.js, signals-infrasound.js, signals-iono.js, signals-landsat.js, signals-magnetic.js, signals-radio.js, signals-radioastro.js, signals-s2pair.js, signals-schumann-longterm.js, signals-schumann.js, signals-seismic-compare.js, signals-seismic-modes.js, signals-seismic.js, signals-solar.js, signals-sound.js, signals-soundscape.js, signals-spectral.js, signals-swelldir.js, signals.html, signals.js, sky.js, skyscene.js, soil.js, sources.html, sun.html, tides-model.js, tides.html, tides.js, timeline.html, timeline.js, wind.js (273 lines)
- **Current credit wording (as served):**
  - `animals-assessment.js:4` — * the date Mother Earth last checked it. A dated record kept by hand, not a feed. The citation ends "Accessed on" that same
  - `app.js:553` — empty sky. OpenSky permits this for a hobbyist site that feeds the network (replies of 30 Oct, 9 Nov and 17 Nov 2026); Mother Earth contributes a receiver. Credit: The OpenSky Network, https://opensky-network.org. Matthias Schäfer, Martin Strohmeier, Vincent Lenders, Ivan Martinovic and Matthias Wilhelm, “Bringing up OpenSky: A large-sca
  - `index.html:351` — ou can tell where you are. It is a fixed reference line from Natural Earth (1:50 million, public domain), simplified by Mother Earth. It is not live data and not part of NOAA's model.</p>
  - `signals-landsat.js:41` — of the U.S. Geological Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals-radioastro.js:3` — * (CC BY-NC 4.0); cropped, 2×2 averaged, asinh-stretched and 8-bit encoded by Mother Earth (phase1/signals/build_radioastro.py).
  - `signals-s2pair.js:84` — <p class="dim">Contains modified Copernicus Sentinel data 2025 (ESA; L2A DOI 10.5270/S2_-znk9xsj), processed by Mother Earth. <a href="sources.html#signals-em-s2">Sources &amp; Details</a></p>`;
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* "Calculated from NASA/GSFC's definitive trajectory" with the time, and "Moon orientation: JPL DE440 via NAIF".
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C36 · NAIF generic kernels — planetary ephemeris `de440s.bsp` and a wider range of `moon_pa_de440_200625.bpc` (extension of the NAIF generic kernels entry) — **used offline to make the sunlight table; not fetched by the page or the hub**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* "Sun, Earth and Moon positions and Moon orientation: JPL DE440 via NAIF" in the lighting readout; kernel names in `sources.html#moonlight`.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C37 · NASA/JPL Solar System Dynamics — DE440 ASCII ephemeris, records 873–891 of `ascp01950.440` (extension of the DE440 ASCII entry) — **independent check only; not displayed**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):**
  - `sources.html:209` — ed. The data provided on this site are considered public domain." No NASA/Caltech/JPL endorsement is implied. Citation: NASA/JPL Solar System Dynamics. Data retrieved on 2026 November 10. Horizons System (API). <a href="https://ssd.jpl.nasa.gov" target="_blank" rel="noopener">https://ssd.jpl.nasa.gov</a>. Our modifications: daily 00:00 UT
  - `sources.html:229` — <p><b>Credit.</b> NASA/GSFC Flight Dynamics Facility and NASA PDS (NAIF); NASA/JPL Solar System Dynamics. Data retrieved 13 Nov 2026 (examples) and daily (current read). No endorsement by NASA, Caltech or JPL is implied.</p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C38 · NASA/JPL Horizons — Moon from the Earth's centre: illuminated fraction, sub-observer and sub-solar points (extension of the Horizons entry) — **independent check only; not displayed**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** craft.js, index.html, moon.html, skyscene.js, sources.html, sun.html (21 lines)
- **Current credit wording (as served):**
  - `index.html:107` — (commit e394878) · Moon and Sun distances: <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (calculated). Dust RGB imagery: contains modified <a href="https://user.eumetsat.int/catalogue/EO:EUM:DAT:0869" target="_blank" rel="noopener">EUMETSAT</a> Meteosat data 2026 (Dust RGB - MTG - 0 deg
  - `moon.html:247` — s now conducting an extended mission as a communication relay/south pole observing in a low-maintenance orbit.” Source: NASA/JPL Horizons data sheet for LRO, revised 7 Oct 2026; checked 13 Nov 2026.</p></li>
  - `sources.html:571` — s"></a>Moon and Sun distances (Sky card)', '<a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener">NASA/JPL Horizons</a> (Solar System Dynamics)', 'SSD: data considered public domain; no endorsement implied; modifications identified; fixed export retrieved 10 Nov 2026 (revision sky-2026-11-R1)', 'Calculated orbital di
  - `sun.html:131` — was checked. The trajectory source says its solution is “Fit to post-launch tracking data through 2026-Sep-29”. Source: NASA/JPL Horizons data sheet for Parker Solar Probe, revised 3 Nov 2026; checked 13 Nov 2026.</p></li>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C39 · NASA Scientific Visualization Studio — "Moon Phase and Libration, 2026" hourly table `mooninfo_2026.json` — **test-only corroboration; never loaded by the page; not displayed**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** index.html, moon.html, moonglobe.js, skyscene.js, sources.html, tides.html (13 lines)
- **Current credit wording (as served):**
  - `moon.html:198` — <span>Appearance map from NASA’s Scientific Visualization Studio, made from Lunar Reconnaissance Orbiter data: tuned for looks, not measurement. Poleward of 70° it is filled from a lower-resolution map.</span>
  - `moon.html:257` — <li><b>Moon globe:</b> colour map <code>lroc_color_2k.jpg</code> (2025 version) from NASA’s Scientific Visualization Studio, “CGI Moon Kit”. Our copy is served from this site, unchanged. Credit: NASA’s Scientific Visualization Studio.</li>
  - `sources.html:240` — <p><b>Credit.</b> NASA's Scientific Visualization Studio. No endorsement by NASA is implied.</p>
  - `sources.html:364` — NASA’s Global Imagery Browse Services (GIBS), part of NASA’s Earth Science Data and Information System (ESDIS). NASA’s Scientific Visualization Studio. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams. No endorsement by NASA is implied. Hashes, dates and our changes for each picture: <code>assets/tides/SOURCE.json</code> in t
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C40 · Mother Earth — sunlight table `moon-light-2026-06-R1` — **read by `moon.html` when "Lit as now" is on (released 15 Nov 2026)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** aircraft.js, animals-assessment.js, animals-census.js, animals-context.js, animals-corridor.js, animals-globe.js, animals-journey.js, animals.html, animals.js, app.js, arts.js, craft.js, dustrgb.js, index.html, layers.js, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, nightlights.js, oceanheat.js, signals-animals.js, signals-bandplan.js, signals-gw.js, signals-infrasound.js, signals-iono.js, signals-landsat.js, signals-magnetic.js, signals-radio.js, signals-radioastro.js, signals-s2pair.js, signals-schumann-longterm.js, signals-schumann.js, signals-seismic-compare.js, signals-seismic-modes.js, signals-seismic.js, signals-solar.js, signals-sound.js, signals-soundscape.js, signals-spectral.js, signals-swelldir.js, signals.html, signals.js, sky.js, skyscene.js, soil.js, sources.html, sun.html, tides-model.js, tides.html, tides.js, timeline.html, timeline.js, wind.js (272 lines)
- **Current credit wording (as served):**
  - `animals-assessment.js:4` — * the date Mother Earth last checked it. A dated record kept by hand, not a feed. The citation ends "Accessed on" that same
  - `app.js:553` — empty sky. OpenSky permits this for a hobbyist site that feeds the network (replies of 30 Oct, 9 Nov and 17 Nov 2026); Mother Earth contributes a receiver. Credit: The OpenSky Network, https://opensky-network.org. Matthias Schäfer, Martin Strohmeier, Vincent Lenders, Ivan Martinovic and Matthias Wilhelm, “Bringing up OpenSky: A large-sca
  - `index.html:351` — ou can tell where you are. It is a fixed reference line from Natural Earth (1:50 million, public domain), simplified by Mother Earth. It is not live data and not part of NOAA's model.</p>
  - `signals-landsat.js:41` — of the U.S. Geological Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals-radioastro.js:3` — * (CC BY-NC 4.0); cropped, 2×2 averaged, asinh-stretched and 8-bit encoded by Mother Earth (phase1/signals/build_radioastro.py).
  - `signals-s2pair.js:84` — <p class="dim">Contains modified Copernicus Sentinel data 2025 (ESA; L2A DOI 10.5270/S2_-znk9xsj), processed by Mother Earth. <a href="sources.html#signals-em-s2">Sources &amp; Details</a></p>`;
- **Required wording / citation / terms (REGISTER):**
  - *Attribution (our display)::* "Sun, Earth and Moon positions and Moon orientation: JPL DE440 via NAIF".
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C41 · NOAA/NCEP Global Forecast System (GFS) — wind at three heights (modelled; optional layer) — **hourly hub collection enabled 16 Nov 2026; shown as "Wind by height" on the page once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** index.html, sources.html, wind.js (7 lines)
- **Current credit wording (as served):**
  - `sources.html:158` — <p><b>Credit and terms.</b> NOAA/NCEP GFS, from NOAA Open Data Dissemination on AWS (<a href="https://registry.opendata.aws/noaa-gfs-bdp-pds/" target="_blank" rel="noopener">registry entry</a>, read 16 Nov 2026): the data are open to the public; NOAA request
- **Required wording / citation / terms (REGISTER):**
  - *Credit, and why it is kept::* what Mother Earth shows is modified, so the attribution request does not strictly reach it; the credit "NOAA/NCEP GFS" is kept all the same, always together with the disclosure that Mother Earth resamples the grids (the value at each whole degree, to 1°) and quantises them (to 0.1 m/s), and that they are not original, unaltered NOAA data.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C42 · Natural Earth — 1:50m coastline, version 5.1.2 — **static reference outline drawn with Wind; not live data; on the page once released**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-globe.js, index.html, sources.html, wind.js (6 lines)
- **Current credit wording (as served):**
  - `index.html:351` — a thin outline of the world's coasts is drawn over it so you can tell where you are. It is a fixed reference line from Natural Earth (1:50 million, public domain), simplified by Mother Earth. It is not live data and not part of NOAA's model.</p>
  - `sources.html:160` — not live data and not part of NOAA's model: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> 1:50 million coastline, version 5.1.2, public domain ("No permission is needed to use Natural Earth"). Mother Earth simplified it: lines smaller than about 0.4° across are left out, the rest are thinned
  - `sources.html:375` — <p><b>Land map used for the two sea journeys.</b> Natural Earth 1:10m land polygons, public domain (<a href="https://github.com/nvkelso/natural-earth-vector/tree/ca96624a56bd078437bca8184e78163e5039ad19" target="_blank" rel="noopener">the pinned copy</a>). Used only whe
  - `wind.js:30` — // Natural Earth 1:50m coastline (public domain), simplified by Mother Earth: assets/coast-50m.bin. A reference line, not live data.
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C43 · Movebank Data Repository — "Migratory Burchell's zebra (Equus burchellii) in northern Botswana", doi `10.5441/001/1.f3550b4f` — recorded journey of one animal — **dated archive; shown on the Animals page once released**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):**
  - `sources.html:370` — n search of greener pastures: using satellite images to predict the effects of environmental change on zebra migration. Movebank Data Repository. <a href="https://doi.org/10.5441/001/1.f3550b4f" target="_blank" rel="noopener">doi:10.5441/001/1.f3550b4f</a>. Licence <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blan
  - `sources.html:374` — om: The Environmental-Data Automated Track Annotation (Env-DATA) System--Linking animal tracks with environmental data: Movebank Data Repository. <a href="https://doi.org/10.5441/001/1.3hp3s250" target="_blank" rel="noopener">doi:10.5441/001/1.3hp3s250</a>. Licence <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blan
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C44 · Zenodo — "Satellite tracking data of white sharks in the southwest Indian Ocean (2012-2014)", version 1.0.0, doi `10.5281/zenodo.5575189` — recorded journey of one animal — **dated archive; shown on the Animals page once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** signals-schumann-longterm.js, signals-schumann.js, signals.html, soil.js, sources.html (15 lines)
- **Current credit wording (as served):**
  - `signals-schumann-longterm.js:9` — const SOURCE = '{"doi":"10.5281/zenodo.13220677","version":"2.0","file":"NCK_f1_1994-2014.txt","licence":"CC-BY-4.0","station":"NCK 47.6N 16.7E","component":"Ez","mode":1}';
  - `signals-schumann.js:16` — const SOURCE = '{"doi":"10.5281/zenodo.13220677","version":"2.0","licence":"CC-BY-4.0","station":"NCK 47.6N 16.7E","component":"Ez"}';
  - `signals.html:478` — ta: Sátori, G., Bozóki, T., Prácser, E. (2024), Modeled and measured SR frequency data (Ez, NCK, Hungary), version 2.0, Zenodo, doi:10.5281/zenodo.13220677, licence CC BY 4.0. Values reformatted by Mother Earth (text to JSON); numbers unchanged, except the 21-year view’s 24 withheld months. <a href="sources.html#signals-schumann">Sources
  - `soil.js:47` — if (m.version !== '1.0.1' ¦¦ m.doi !== '10.5281/zenodo.22137130') return 'unexpected product version';
  - `soil.js:147` — al. (2026). Global organic soil disturbance and greenhouse gas emissions, 2001 to 2024: model outputs (version 1.0.1). Zenodo. doi:10.5281/zenodo.22137130 · CC BY 4.0 · summed by Mother Earth from the 1 km maps into 4° cells. <a class="more" href="sources.html#soil">details</a>`],
  - `sources.html:163` — , N. (2026). Global organic soil disturbance and greenhouse gas emissions, 2001 to 2024: model outputs (version 1.0.1). Zenodo.</b> <a href="https://doi.org/10.5281/zenodo.22137130" target="_blank" rel="noopener">doi:10.5281/zenodo.22137130</a>. World Resources Institute Land &amp; Carbon Lab with OpenGeoHub and the European Commission's
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C45 · US IOOS Animal Telemetry Network — false killer whale, ptt id 98364, deployment `573c6646d76c5c52816a4b92` — recorded journey of one animal — **dated archive; shown on the Animals page once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-journey.js, animals.html, sources.html (10 lines)
- **Current credit wording (as served):**
  - `animals.html:96` — <a class="an-more small" href="#false-killer-whale-hawaii-98364">Study, credit, licence and what was left out ↓</a>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C46 · Natural Earth — 1:10m land polygons, repository commit `ca96624a56bd078437bca8184e78163e5039ad19` (VERSION 5.2.0-pre) — **build-time land test for the two sea journeys; not shipped, not drawn**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-globe.js, index.html, sources.html, wind.js (6 lines)
- **Current credit wording (as served):**
  - `index.html:351` — a thin outline of the world's coasts is drawn over it so you can tell where you are. It is a fixed reference line from Natural Earth (1:50 million, public domain), simplified by Mother Earth. It is not live data and not part of NOAA's model.</p>
  - `sources.html:160` — not live data and not part of NOAA's model: <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> 1:50 million coastline, version 5.1.2, public domain ("No permission is needed to use Natural Earth"). Mother Earth simplified it: lines smaller than about 0.4° across are left out, the rest are thinned
  - `sources.html:375` — ys.</b> Natural Earth 1:10m land polygons, public domain (<a href="https://github.com/nvkelso/natural-earth-vector/tree/ca96624a56bd078437bca8184e78163e5039ad19" target="_blank" rel="noopener">the pinned copy</a>). Used only when the files are built, to leave out fixes that fall on land and to refuse lines that would cross it. A coarse ma
  - `wind.js:30` — // Natural Earth 1:50m coastline (public domain), simplified by Mother Earth: assets/coast-50m.bin. A reference line, not live data.
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C47 · Movebank Data Repository — "Galapagos Albatrosses", doi `10.5441/001/1.3hp3s250` — recorded movements of one bird — **dated archive; shown on the Animals page once released**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** sources.html (2 lines)
- **Current credit wording (as served):**
  - `sources.html:370` — n search of greener pastures: using satellite images to predict the effects of environmental change on zebra migration. Movebank Data Repository. <a href="https://doi.org/10.5441/001/1.f3550b4f" target="_blank" rel="noopener">doi:10.5441/001/1.f3550b4f</a>. Licence <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blan
  - `sources.html:374` — om: The Environmental-Data Automated Track Annotation (Env-DATA) System--Linking animal tracks with environmental data: Movebank Data Repository. <a href="https://doi.org/10.5441/001/1.3hp3s250" target="_blank" rel="noopener">doi:10.5441/001/1.3hp3s250</a>. Licence <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blan
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C48 · Dryad — "Data from: The conservation status and population decline of the African penguin deconstructed in space and time", doi `10.5061/dryad.vx0k6djp7`, version of 3 Mar 2021 — colony counts 1979 to 2019 — **dated population evidence; shown on the Animals page once released**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** sources.html (1 lines)
- **Current credit wording (as served):**
  - `sources.html:376` — nd population decline of the African penguin deconstructed in space and time [Dataset]. Dryad. <a href="https://doi.org/10.5061/dryad.vx0k6djp7" target="_blank" rel="noopener">doi:10.5061/dryad.vx0k6djp7</a> (version of 3 Mar 2021). The record reads "License: Public domain", linking to <a href="https://creativecommons.org/publicdomain/zer
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C49 · IUCN — The IUCN Red List of Threatened Species, edition 2026-2 — global categories for five species — **hand-kept dated record; live on the Animals page since 3 Dec 2026 (merge `e0de2e5`, candidate `4ef860f`, served files equal to GPT-reviewed `357c6a6`; Chad's Approve line; verified 124/124 live; record `reviews/2026-12-03-animals-assessment-release-record.md`)**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-assessment.js, sources.html (6 lines)
- **Current credit wording (as served):**
  - `animals-assessment.js:5` — * successful-check date, as IUCN's citation guidance asks; a failed attempt moves neither.
  - `animals-assessment.js:38` — if (r.url !== `https://www.iucnredlist.org/species/${id[1]}/${id[2]}` ¦¦ !str(r.doi_url) ¦¦ !r.doi_url.startsWith('https://dx.doi.org/10.2305/IUCN.UK.') ¦¦ !r.doi_url.includes(`.T${id[1]}A${id[2]}.`)) return false;
  - `animals-assessment.js:72` — // IUCN's citation format ends with the user's own access date. Ours is the last SUCCESSFUL check: never the reader's clock,
  - `sources.html:378` — <p><b>Conservation assessments (five cards).</b> Source: The IUCN Red List of Threatened Species, under its <a href="https://www.iucnredlist.org/terms/terms-of-use" target="_blank" rel="noopener">Terms and Conditions of Use</a>, version 3.1 (June 2024). Shown, in words only: the g
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C50 · U.S. Geological Survey — Ungulate Migrations of the Western United States, Volume 6, doi `10.5066/P1ETBSYE`, layer "California Mule Deer East Walker Migration Corridors" — published corridor classes — **dated product; shown on the Animals page once released**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-corridor.js, app.js, signals-landsat.js, signals-seismic.js, signals.html, sources.html (15 lines)
- **Current credit wording (as served):**
  - `animals-corridor.js:195` — ', 'cor-note'), a = el('a', '', m.record.release_title); a.href = m.record.url; a.rel = 'noopener'; src.append('Source: U.S. Geological Survey, ', a, `, doi ${m.record.doi}. Layer: ${m.record.layer_title}. Licence as the record words it: ${m.record.licence_as_on_record}. The layer's metadata also says: "${m.metadata_quotes.use}" No endors
  - `app.js:315` — usgs: { name: 'USGS', url: 'https://earthquake.usgs.gov/', credit: 'Credit: U.S. Geological Survey', terms: 'U.S. public domain' },
  - `signals-landsat.js:41` — ['Rights', 'Landsat data courtesy of the U.S. Geological Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals.html:167` — <p class="dim">Credit: Landsat 9 Collection 2 Level-2 image courtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied. <a href="sources.html#signals-em">Sources &amp; Details</a></p>
  - `signals.html:224` — <p class="dim">Credit: U.S. Geological Survey, USGS Spectral Library Version 7 Data (Kokaly and others, 2017; doi:10.5066/F7RR1WDJ), public domain; Landsat 8 OLI band values and responses as supplied in the same release (s07LSAT8). Graph, band
  - `sources.html:377` — <p><b>East Walker mule deer corridor, eastern California.</b> Source: U.S. Geological Survey, Ungulate Migrations of the Western United States, Volume 6, layer "California Mule Deer East Walker Migration Corridors". <a href="https://doi.org/10.5066/P1ETBSYE" target="_blank" rel="noopener">
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C51 · EUMETSAT — "GeoColour RGB - MTG - 0 degree" (collection `EO:EUM:DAT:0913`), pictures from the EUMETView map service, layer `mtg_fd:rgb_geocolour` — Earth from Space — **filed before any picture is stored; hub not collecting; not on the page** (branch `earth-from-space-rc`)

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** dustrgb.js, index.html, sources.html (11 lines)
- **Current credit wording (as served):**
  - `index.html:107` — t="_blank" rel="noopener">NASA/JPL Horizons</a> (calculated). Dust RGB imagery: contains modified <a href="https://user.eumetsat.int/catalogue/EO:EUM:DAT:0869" target="_blank" rel="noopener">EUMETSAT</a> Meteosat data 2026 (Dust RGB - MTG - 0 degree, CC BY 4.0). Ocean heat: <a href="https://coralreefwatch.noaa.gov/product/5km/index_5km_ss
  - `sources.html:140` — <p><b>Credit and terms.</b> Contains modified EUMETSAT Meteosat data 2026. EUMETSAT lists this product as "Free and unrestricted - CC-BY-4.0" (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>). EUMETSAT does not end
- **Required wording / citation / terms (REGISTER):**
  - *Licence (catalogue entry, "Data policy", verbatim)::* "Free and unrestricted - CC-BY-4.0". Licence text: https://creativecommons.org/licenses/by/4.0/
  - *Credit asked for by the catalogue entry (verbatim)::* "When GeoColour imagery and animation are used outside of EUMETView, both EUMETSAT and NASA should be given credit."
  - *Credit as shown (in the record the hub serves, and on the page and in Sources when released)::* "Contains modified EUMETSAT Meteosat data" with the year, the product name "GeoColour RGB - MTG - 0 degree", "CC BY 4.0", links to the catalogue entry and the licence; "Night-time background: NASA Black Marble (a static layer; not current city lights)". No EUMETSAT or NASA logo. Sources says neither endorses Mother Earth.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6); source states required wording — confirm the visible credit carries it verbatim

## C52 · NASA FIRMS — MODIS standard processing (`MODIS_SP`) area archive, grid cells 17_50 and 17_51 (20–28° E, 18–22° S), 25 Oct 2007 to 22 Oct 2008 — historical regional land context for the zebra journey — **dated archive; aggregated counts on the Animals page since 25 Nov 2026 (release `64e9cf59`)**

- **Status:** organisation named only — review (may be another product)
- **Pages/files using it:** animals-context.js, app.js, index.html, sources.html (10 lines)
- **Current credit wording (as served):**
  - `animals-context.js:123` — src.append('Sources: fire detections ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for loc
  - `app.js:316` — firms: { name: 'NASA FIRMS', url: 'https://firms.modaps.eosdis.nasa.gov/', credit: 'We acknowledge the use of data and/or imagery from NASA\'s Land, Atmosphere Near real-time Capability for Earth observations (LANCE), part of NASA\'s Ea
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C53 · Hansen/UMD/Google/USGS/NASA — Global Forest Change 2000–2025, version 1.13, tiles 10S_020E and 20S_020E (`lossyear`, `treecover2000`, `datamask`) — historical regional land context for the zebra journey — **dated product; aggregated areas on the Animals page since 25 Nov 2026 (release `64e9cf59`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-context.js, sources.html (6 lines)
- **Current credit wording (as served):**
  - `animals-context.js:65` — need(l.provenance && l.provenance.credit === 'Source: Hansen/UMD/Google/USGS/NASA' && l.provenance.licence === 'CC BY 4.0', 'the loss credit or licence is missing');
  - `animals-context.js:123` — urces: fire detections ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for local-scale or tactical decisions.');
  - `sources.html:371` — "https://storage.googleapis.com/earthenginepartners-hansen/GFC-2025-v1.13/download.html" target="_blank" rel="noopener">Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, version 1.13</a>, tiles 10S_020E and 20S_020E, where tree cover in 2000 was at least 30 %. Source: Hansen/UMD/Google/USGS/NASA. Licence <a href="https://creativ
- **Required wording / citation / terms (REGISTER):**
  - *Licence and credit::* CC BY 4.0; credit "Source: Hansen/UMD/Google/USGS/NASA", shown with the figure and in Sources.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C54 · WRI Land & Carbon Lab et al. — "Global organic soil disturbance and greenhouse gas emissions, 2001 to 2024: model outputs", version 1.0.1 (Zenodo record 22137130, DOI 10.5281/zenodo.22137130; concept 22137129) — Organic-soil emissions (modelled) optional layer and Everything-here row — **dated model; on the page since 25 Nov 2026 (release merge `01c789c`, from `soil-release-rc` `f8e3eda`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** index.html, soil.js (8 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Licence and credit::* data and documentation CC BY 4.0 (read in full); model code GPL-3.0-only (not used). Preferred attribution as given on Sources. The creators and WRI do not endorse Mother Earth.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C55 · Tides explorer (`tides.html`) — a computed model of the tide-generating mechanism, with two pinned reference pictures — **computed model; own page; released 25 Nov 2026 (merge `54642c5`, 18:55:54 UTC push; 37 served files hash-verified 18:58:16 UTC)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals.html, sources.html, sun.html, tides-model.js, tides.html, tides.js, timeline.html (20 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C56 · NASA PDS — LOLA gridded topography `LDEM_4_FLOAT`, product version V3.0 (LRO-L-LOLA-4-GDR-V1.0) — Moon height optional layer on `moon.html` — **measured, compiled 2009–2016; dated product; live on `moon.html` since 26 Nov 2026 (merge `d6a26b6`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (54 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C57 · NASA PDS — LOLA gridded topography `LDEM_16_FLOAT`, product version V3.1 (LRO-L-LOLA-4-GDR-V1.0), reduced by us to 0.125° — Moon height optional layer on `moon.html` (12a / P2) — **measured, compiled 2009–2016; dated product; live on `moon.html` since 29 Nov 2026 (merge `33b5c3c`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (54 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:260` — <li><b>Height (optional):</b> LOLA gridded topography <code>LDEM_16_FLOAT</code>, product version V3.1, data set LRO-L-LOLA-4-GDR-V1.0 (PDS4 <code>urn:nasa:pds:lro_lola_rdr:data_gridded:ldem_16_float::1.0</code>), LOLA Science Team, NASA GSFC; bundle DOI <a href="https://doi.org/
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C58 · NASA PDS — LRO Diviner Global Cumulative Product (`tbol`), LRO-L-DLRE-5-GCP-V1.0 — Moon temperature optional layer on `moon.html` — **measured, compiled 2009–2015; dated product; live since 26 Nov 2026 (merge `0622e80`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (57 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:261` — <li><b>Temperature (optional):</b> Diviner Global Cumulative Product, data set LRO-L-DLRE-5-GCP-V1.0, field <code>tbol</code> (“Bolometric average calibrated brightness temperature”), Diviner team, UCLA; bundle DOI <a href="https://doi.org/10.17189/wj0s-w188" target="_blank" rel="noopener">10.17189/wj0s-w188</a> (Paige, Sullivan &am
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C59 · NASA PDS — LROC NAC orthophotos of the Apollo 11 landing site (M150368601), LRO-L-LROC-5-RDR-V1.0 — Moon detailed-site optional panel on `moon.html` — **observed 22 Jan 2011; dated product; live since 27 Nov 2026 (merge `8e7d262`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (52 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C60 · NASA PDS — LRO CRaTER Level 2 secondary science (`GOOD` event counter), collection `urn:nasa:pds:lro-crater:data-der-sec` v2.4, release 67 — Moon event-count optional chart on `moon.html` — **archived instrument counts, 10 June 2026 (+ 11 June 00:00–00:10 UTC); dated product; live since 27 Nov 2026 (merge `ba41c8a`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (54 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. Field <code>GOOD</code> (“Good Ev
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C61 · NASA PDS — LRO LEND averaged science product `lend_rdr_alds_20111211` (south pole), field `CSETN_RATE` — Moon south-polar neutron record, optional map on `moon.html` — **archived detector values, 2011-12-11 to 2016-09-14 average; dated product; **LIVE since 28 Nov 2026** (merge `25993bf` of `moon-lend-ui` at `5ed9d70`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (56 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — b> LEND (Lunar Exploration Neutron Detector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <c
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C62 · NASA PDS — LRO LAMP Gridded Data Record `LRO-L-LAMP-5-GDR-V1.0` (volume `LROLAM_2001`), south-polar cumulative Lyman-α albedo — Moon south-polar far-UV albedo, optional map on `moon.html` — **archived, illumination-model-dependent estimates, night side, Sept 2009 – Sept 2010; dated product; **LIVE since 28 Nov 2026** (merge `bc657d0` of `moon-lamp-ui` at `83fff72`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (54 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C63 · NASA PDS — LRO Mini-RF Calibrated Level 3 Data Set `LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0` (volume `LROMRF_0005`), south polar circular polarization ratio mosaic, 32 ppd — Moon south-polar radar CPR, optional map on `moon.html` — **archived radar mosaic (label dates 2009-07-19 to 2011-01-11); dated product; **LIVE since 29 Nov 2026** (merge `ad0dff9` of `moon-minirf-ui` at `0930fa7`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (54 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources.html#moonminirf">Details</a></p>
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — south polar circular polarization ratio mosaic <code>LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C64 · NASA PDS — LOLA Reduced Data Record `LOLARDR_132161507.DAT` (orbit 18700, 4 Aug 2013, product version V1.04; LRO-L-LOLA-3-RDR-V1.0), thinned by us to every 28th laser frame — Moon "one pass of laser returns" optional markers on `moon.html` (12b) — **measured, archived laser record of one orbit, 4 Aug 2013 about 16:12–16:58 UTC; dated product; **LIVE since 30 Nov 2026** (merge `3685c6f` of `moon-lolapts-ui` at `f7584e5`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, mooncrater.js, moonglobe.js, moonlight.js, moonlroc.js, moonpts.js, moonsci.js, signals.html, sources.html, sun.html, tides.html, timeline.html (53 lines)
- **Current credit wording (as served):**
  - `moon.html:144` — on either side read adjacent cells, and a difference between them is not a wrap error. Data: NASA/JHU APL Mini-RF team, NASA PDS Geosciences Node, LRO Mini-RF Calibrated Level 3 Data Set (LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0, DOI 10.17189/1520645); public domain. Archived record, not live. <a href="#craft-sources">Sources</a> · <a href="sources
  - `moon.html:232` — me correction. The time chosen in the drawing selects a group; it does not place an event on the path. Archived record (NASA PDS release 67), not a live reading. Source: Spence (2026), LRO CRaTER Level 2 secondary science, DOI <a href="https://doi.org/10.17189/2c1t-ph72" target="_blank" rel="noopener">10.17189/2c1t-ph72</a>. <a href="sour
  - `moon.html:262` — _APOLLO11_M150368601_50CM</code> and <code>NAC_DTM_APOLLO11_M150368601_2M</code>, data set LRO-L-LROC-5-RDR-V1.0 in the NASA PDS (Imaging Node), from one observation, M150368601, on 22 January 2011, 20:48:53–20:49:11 UTC. PDS data products are in the public domain (LROC’s terms). Credit: NASA/GSFC/Arizona State University. Shown: a 512 m
  - `moon.html:263` — etector) averaged science product <code>urn:nasa:pds:lro_lend:data_science_averaged:lend_rdr_alds_20111211::1.0</code>, NASA PDS Geosciences Node; LRO LEND Data Bundle, Mitrofanov, I. (2022), DOI <a href="https://doi.org/10.17189/p89b-8w72" target="_blank" rel="noopener">10.17189/p89b-8w72</a>. Field <code>CSETN_RATE</code> (collimated ep
  - `moon.html:265` — LSZ_XXXXX_3CP_PFU_90S000_V1</code>, 32 pixels per degree, data set LRO-L-MRFLRO-5-CDR-MOSAIC-V1.0 (volume LROMRF_0005), NASA PDS Geosciences Node, DOI <a href="https://doi.org/10.17189/1520645" target="_blank" rel="noopener">10.17189/1520645</a>; NASA/JHU APL Mini-RF team. S band, 12.6 cm; polar stereographic, about 948 m grid spacing at
  - `moon.html:266` — <li><b>CRaTER event counts (optional):</b> LRO’s Cosmic Ray Telescope for the Effects of Radiation, NASA PDS (Planetary Plasma Interactions Node), Level 2 secondary science collection <code>urn:nasa:pds:lro-crater:data-der-sec</code> v2.4, release 67; Spence, H.E. (2026), DOI <a href="https://doi.org/10.17189/2c1t-ph72
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C65 · JSOC (Stanford) — SDO/AIA 193 Å synoptic image `AIA20120601_0006_0193.fits` (level 1.5, 1024 × 1024), 1 June 2012 — one of three inputs to the Sun page's reference composite — **observed 1 June 2012; dated product; **LIVE since 30 Nov 2026** (merge `6e2e41a` of `sun-ref-ui` at `9dac16c`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** sources.html, sun.html, sunref.js (5 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C66 · STEREO Science Center — STEREO-A and STEREO-B SECCHI/EUVI 195 Å images `20120601_000530_n4euA.fts`, `20120601_000530_n4euB.fts` (level 0.5), 1 June 2012 — two of three inputs to the Sun page's reference composite — **observed 1 June 2012; dated product; **LIVE since 30 Nov 2026** (merge `6e2e41a` of `sun-ref-ui` at `9dac16c`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** sources.html, sun.html (2 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C67 · NASA SPDF COHOWeb — `PSP_COHO1HR_MERGED_MAG_PLASMA` (DOI 10.48322/19ed-kz70), hourly, 22–27 Dec 2024 — "What Parker measured" charts on `sun.html` — **measured by the spacecraft; dated record; **LIVE since 30 Nov 2026** (merge `6e2e41a` of `sun-ref-ui` at `9dac16c`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, parkerdata.js, signals.html, sources.html, sun.html, sunglobe.js, sunref.js, tides.html, timeline.html, wisprstill.js (31 lines)
- **Current credit wording (as served):**
  - `parkerdata.js:4` — *   NASA SPDF COHOWeb hourly product PSP_COHO1HR_MERGED_MAG_PLASMA (DOI 10.48322/19ed-kz70). 121 rows, 22 Dec 00:00 to 27 Dec 00:00 UTC.
  - `sources.html:347` — <p><b>Source.</b> NASA Space Physics Data Facility, COHOWeb hourly merged product <code>PSP_COHO1HR_MERGED_MAG_PLASMA</code> (DOI 10.48322/19ed-kz70), read through CDAWeb; built from the FIELDS fluxgate magnetometer and the SWEAP Solar Probe Cup (SPC). Our copy of the response (20–30 December 2024) is kept,
  - `sources.html:350` — Temp</code> values, in kelvin, as published (no reduction of our own). Per the product’s metadata (SPASE record for DOI 10.48322/19ed-kz70), it comes from SPC’s level-3 “proton most probable thermal speed, radial component, from 1-dimensional Maxwellian fitting, only good quality”: the protons’ temperature along the Sun–spacecraft line at
  - `sun.html:146` — <li><b>What Parker measured:</b> NASA SPDF COHOWeb hourly merged product PSP_COHO1HR_MERGED_MAG_PLASMA (DOI 10.48322/19ed-kz70), from the Parker Solar Probe FIELDS and SWEAP/SPC teams; data provided by N. E. Papitashvili and CDAWeb; values as published, rounded as published. These are measure
  - `tides.html:131` — mber 2026, 14:00 UTC (the file does not state when the Sun was observed). Wrapped on a sphere by us, as on the <a href="sun.html">Sun page</a>, with the Earth-facing side toward Earth. The plain, striped part is outside that picture’s view: it is not filled in. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.</li>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C68 · NASA/NRL WISPR level 3 — one inner-camera picture, 24 Dec 2024 11:50:47 UTC — "What Parker saw" on `sun.html` — **observed by the spacecraft; dated picture; **LIVE since 1 Dec 2026** (merge `c9c565a` of `sun-wispr-rc` at `bd81e54`; verified 71/71)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, craft.js, index.html, moon.html, parkerdata.js, signals.html, sources.html, sun.html, sunglobe.js, sunref.js, tides.html, timeline.html, wisprstill.js (26 lines)
- **Current credit wording (as served):**
  - `tides.html:131` — mber 2026, 14:00 UTC (the file does not state when the Sun was observed). Wrapped on a sphere by us, as on the <a href="sun.html">Sun page</a>, with the Earth-facing side toward Earth. The plain, striped part is outside that picture’s view: it is not filled in. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.</li>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C69 · NOAA NDBC — station 41025 (Diamond Shoals, NC), spectral wave density, quality-controlled monthly file, October 2026 — SIGNALS section 3 "Ocean swell" on `signals.html` — **observed; dated record, 18–24 Oct 2026 UTC (historical replay); live since 1 Dec 2026 (merge `2dc0942`, candidate `c7a4016`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-swelldir.js, signals.html, signals.js, sources.html, sun.html, tides.html, timeline.html (41 lines)
- **Current credit wording (as served):**
  - `signals-swelldir.js:130` — + `<li>Historical replay, 18–25 Oct 2026. Not current conditions. One buoy is not a forecast. Credit: NOAA NDBC; display and calculations by Mother Earth; no NOAA endorsement implied.</li></ul></details>`;
  - `signals.html:293` — <p class="dim">Credit: NOAA NDBC. Display and calculations by Mother Earth. Public domain data (NWS); no endorsement by NOAA is implied. <a href="sources.html#signals-swell">Sources &amp; Details</a></p>
  - `sources.html:386` — <p><b>Credit and terms.</b> NOAA NDBC. NWS/NOAA information is in the public domain unless specifically noted otherwise (<a href="https://www.weather.gov/disclaimer" target="_blank" rel="noopener">weather.gov disclaimer</a>); no endorsement by NOAA
  - `sources.html:394` — <p><b>Credit and terms.</b> NOAA NDBC; public domain as above; no endorsement by NOAA is implied, and the display and calculations are Mother Earth’s. Built by <code>phase1/signals/build_swelldir.py</code> into <code>assets/signals/swelldir/ndbc410
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C70 · NOAA NDBC — station 41025 (Diamond Shoals, NC), spectral wave direction data (alpha1, alpha2, r1, r2), quality-controlled monthly files, October 2026 — SIGNALS section 3 wave directions (C4) on `signals.html` — **observed; dated record, 18–24 Oct 2026 UTC (historical replay); live since 11 Dec 2026 (merge `fbafe04`, candidate `ec8c2f8`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-swelldir.js, signals.html, signals.js, sources.html, sun.html, tides.html, timeline.html (41 lines)
- **Current credit wording (as served):**
  - `signals-swelldir.js:130` — + `<li>Historical replay, 18–25 Oct 2026. Not current conditions. One buoy is not a forecast. Credit: NOAA NDBC; display and calculations by Mother Earth; no NOAA endorsement implied.</li></ul></details>`;
  - `signals.html:293` — <p class="dim">Credit: NOAA NDBC. Display and calculations by Mother Earth. Public domain data (NWS); no endorsement by NOAA is implied. <a href="sources.html#signals-swell">Sources &amp; Details</a></p>
  - `sources.html:386` — <p><b>Credit and terms.</b> NOAA NDBC. NWS/NOAA information is in the public domain unless specifically noted otherwise (<a href="https://www.weather.gov/disclaimer" target="_blank" rel="noopener">weather.gov disclaimer</a>); no endorsement by NOAA
  - `sources.html:394` — <p><b>Credit and terms.</b> NOAA NDBC; public domain as above; no endorsement by NOAA is implied, and the display and calculations are Mother Earth’s. Built by <code>phase1/signals/build_swelldir.py</code> into <code>assets/signals/swelldir/ndbc410
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C71 · NOAA NCEI Passive Acoustic Data — NOAA Ocean Noise Reference Station NRS11 (Cordell Bank), deployment 2019–2021, raw audio file `NRS11_20201115_111523.flac` — SIGNALS section 4 "Underwater sound" on `signals.html` — **observed; dated recording, nominal 15 Nov 2020 12:06:00–12:07:00 UTC (historical); live since 1 Dec 2026 (merge `7e2cc53`, candidate `437a362`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-sound.js, signals.html, sources.html, sun.html, tides.html, timeline.html (35 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Credit (as requested)::* "NOAA OAR Pacific Marine Environmental Laboratory, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.7289/V5M32T0D [access date]"; the HMD product (used for the calibration comparison) with its 2023 citation on the Sources page. No NOAA logo; excerpt and spectrogram labelled as Mother Earth's; no endorsement implied. *(10 Dec 2026: the HMD day file is also displayed by C8, the whole-day view; see the next entry. This section 4 entry is otherwise unchanged.)*
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C72 · NOAA NCEI — Hybrid Millidecade Spectra at 1 Minute Resolution, NRS (v3), file `NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv` — NOAA's published per-minute levels for 15 Nov 2020 at NRS11 — SIGNALS section 4, C8 "The whole day (NOAA levels)" view on `signals.html` — **processed provider product; dated record, 1,440 minutes of 15 Nov 2020 UTC (historical); live since 10 Dec 2026 (merge `0154dae` of RC head `bba73d2`, candidate `7a0bd17`, Chad's Approve line; pinned verifier 172/172 with manifest_ok; `reviews/2026-12-10-signals-c8-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, app.js, index.html, moon.html, signals-overview.js, signals-solar.js, signals-sound.js, signals-soundscape.js, signals.html, sources.html, sun.html, tides.html, timeline.html (62 lines)
- **Current credit wording (as served):**
  - `app.js:322` — plastic: { name: 'Oceaneye via NOAA NCEI', url: 'https://www.ncei.noaa.gov/products/microplastics', credit: 'NOAA NCEI Marine Microplastics (Nyadjro et al. 2018; Nyadjro et al. 2023, Scientific Data, doi:10.1038/s41597-023-02632-y); dataset NCEI Acces
  - `index.html:956` — rows.push(['At the source', `<a href="https://www.ncei.noaa.gov/products/microplastics" target="_blank" rel="noopener">NOAA NCEI Marine Microplastics</a> · <a href="https://doi.org/10.17882/86630" target="_blank" rel="noopener">Oceaneye original (SEANOE)</a>`]);
  - `signals-sound.js:28` — source Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA NCEI. doi:10.7289/V5M32T0D. Accessed 1 Dec 2026.']];
  - `signals-soundscape.js:9` — const SRC = '{"doi":"10.25921/tr4q-xa94","file":"NRS11_H5R6.1.5000_20201115_DAILY_MILLIDEC_MinRes_v3.csv","station":"NRS11","date":"2020-11-15"}';
  - `signals.html:320` — <p class="dim">Credit: NOAA NCEI, NRS (doi:10.7289/V5M32T0D); day view: NRS Hybrid Millidecade Spectra (doi:10.25921/tr4q-xa94). Spectrogram and excerpt by Mother Earth; no NOAA endorsement implied. <a href="sources.html#signals-sound">Sources
  - `signals.html:336` — class="dim">Credit: NOAA Office of National Marine Sanctuaries and U.S. Navy, SanctSound (doi:10.25921/saca-sp25), via NOAA NCEI. Spectrograms and derivatives by Mother Earth; no NOAA endorsement implied. <a href="sources.html#signals-animals">Sources &amp; Details</a></p>
- **Required wording / citation / terms (REGISTER):**
  - *Credit (as requested)::* "NOAA OAR Pacific Marine Environmental Laboratory and Cooperative Institute for Marine Ecosystem and Resources Studies, National Marine Fisheries Service, NOS Office of National Marine Sanctuaries, and DOI NPS Natural Resource Stewardship and Science Directorate. (2023) Hybrid Millidecade Spectra at 1 Minute Resolution Recorded at the Ocean Noise Reference Station Network (NRS). NOAA National Centers for Environmental Information. https://doi.org/10.25921/tr4q-xa94. [access date]", on the Sources page with access date 1 Dec 2026; short credit beside the view. Day picture and percentiles labelled as Mother Earth's; no NOAA logo; no endorsement implied.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C73 · NOAA NCEI Passive Acoustic Data — SanctSound (NOAA ONMS and U.S. Navy) example sound clips: blue whale MB01_01 (and NOAA's 6× version), humpback whale song CI02_04, plainfin midshipman CI01_05, dolphins CI01_03 — SIGNALS section 5 "Animal calls" on `signals.html` — **observed; dated example clips, nominal 2018–2020 UTC (historical); live since 2 Dec 2026 (merge `42fe011`, candidate `302a370`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (33 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Credit (as requested)::* - "NOAA Office of National Marine Sanctuaries and U.S Navy. 2021. SanctSound Raw Passive Acoustic Data. NOAA National Centers for Environmental Information. https://doi.org/10.25921/saca-sp25".
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C74 · EarthScope (NSF NGF) — Global Seismograph Network II, station SUR (Sutherland), channel 00.BHZ, 6 Feb 2023 01:05–02:25 UTC (processing input; shown 01:15–02:15) with USGS ComCat us6000jllz — SIGNALS section 6 "Seismic frequencies" on `signals.html` — **observed; dated recording (historical); live since 2 Dec 2026 (merge `6b6ec58`, candidate `6aa7ce4`, Chad's Approve line; verified 99/99 live; record `reviews/2026-12-02-signals-seismic-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-seismic.js, signals.html, sources.html, sun.html, tides.html, timeline.html (40 lines)
- **Current credit wording (as served):**
  - `signals-seismic.js:24` — ['Rights', 'CC BY 4.0 (EarthScope’s licence for NSF facility data; no separate licence found for network II). Changes by Mother Earth: response removal, band-limiting, envelopes, spectrogram and spectra, speed-up and normalisation.'],
  - `signals-seismic.js:25` — ['Data citation', 'EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. doi:10.7914/SN/II. Data were accessed from the NSF NGF data archive operated by EarthSc
  - `signals.html:361` — <p class="dim">Credit: EarthScope Consortium, Global Seismograph Network II (doi:10.7914/SN/II), via the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260); CC BY 4.0. Earthquake: USGS ComCat. Processing and pictures by
  - `sources.html:422` — <p><b>Credit and terms.</b> EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. <a href="https://doi.org/10.7914/SN/II" target="_blank" rel="noopener">doi:10.7914/SN/I
- **Required wording / citation / terms (REGISTER):**
  - *Credit (as requested)::* "EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. https://doi.org/10.7914/SN/II", and "Data were accessed from the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260)." In full on the Sources page (`sources.html#signals-seismic`); the section's credit line names EarthScope, the GSN DOI, NSF NGF and USGS and links Sources & Details. Changes stated; no logo; no endorsement implied.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C75 · EarthScope (NSF NGF) — Global Seismograph Network II, station MBAR (Mbarara, Uganda), channel 00.BHZ, 6 Feb 2023 01:05–02:25 UTC (processing input; shown 01:15–02:15) — SIGNALS section 6 comparison view "A second station" (C5) on `signals.html` — **observed; dated recording (historical); live since 12 Dec 2026 (merge `d3f35f3`, candidate `f5aa961a`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-seismic.js, signals.html, sources.html, sun.html, tides.html, timeline.html (40 lines)
- **Current credit wording (as served):**
  - `signals-seismic.js:24` — ['Rights', 'CC BY 4.0 (EarthScope’s licence for NSF facility data; no separate licence found for network II). Changes by Mother Earth: response removal, band-limiting, envelopes, spectrogram and spectra, speed-up and normalisation.'],
  - `signals-seismic.js:25` — ['Data citation', 'EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. doi:10.7914/SN/II. Data were accessed from the NSF NGF data archive operated by EarthSc
  - `signals.html:361` — <p class="dim">Credit: EarthScope Consortium, Global Seismograph Network II (doi:10.7914/SN/II), via the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260); CC BY 4.0. Earthquake: USGS ComCat. Processing and pictures by
  - `sources.html:422` — <p><b>Credit and terms.</b> EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. <a href="https://doi.org/10.7914/SN/II" target="_blank" rel="noopener">doi:10.7914/SN/I
- **Required wording / citation / terms (REGISTER):**
  - *Credit::* as Sutherland's entry above (GSN II DOI 10.7914/SN/II; NSF NGF data archive operated by EarthScope Consortium, NSF award 2435260). The section's credit line names both stations; the Sources entry `sources.html#signals-seismic-mbar` gives the MBAR files, processing and limits.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C76 · EarthScope (NSF NGF) — Global Seismograph Network II, station SUR (Sutherland), channel 00.LHZ (1 sample/s), half-open windows [2011-03-11T12:00Z, 2011-03-16T12:00Z) and [2011-03-03T12:00Z, 2011-03-08T12:00Z), with USGS ComCat official20110311054624120_30 (Tohoku, M9.1); reference tables REM1D (Moulik & Ekström 2025) and Ding & Shen (2013) — SIGNALS section 6 view "Earth ringing for days after Tohoku 2011" (C6, Earth's normal modes) on `signals.html` — **observed; two dated 120-hour records (historical); live since 13 Dec 2026 (merge `bf914a91` of RC head `0767ffc5`, candidate `12b9297a`, Pages #1428); live manifest matched; pinned verifier 192/192 with manifest_ok in foreground Chrome on 14 Dec; GPT post-merge PASS (record `reviews/2026-12-13-signals-c6-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-seismic.js, signals.html, sources.html, sun.html, tides.html, timeline.html (40 lines)
- **Current credit wording (as served):**
  - `signals-seismic.js:24` — ['Rights', 'CC BY 4.0 (EarthScope’s licence for NSF facility data; no separate licence found for network II). Changes by Mother Earth: response removal, band-limiting, envelopes, spectrogram and spectra, speed-up and normalisation.'],
  - `signals-seismic.js:25` — ['Data citation', 'EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. doi:10.7914/SN/II. Data were accessed from the NSF NGF data archive operated by EarthSc
  - `signals.html:361` — <p class="dim">Credit: EarthScope Consortium, Global Seismograph Network II (doi:10.7914/SN/II), via the NSF NGF data archive operated by EarthScope Consortium (NSF award 2435260); CC BY 4.0. Earthquake: USGS ComCat. Processing and pictures by
  - `sources.html:422` — <p><b>Credit and terms.</b> EarthScope Consortium. (1986). Global Seismograph Network - II [Data set]. International Federation of Digital Seismograph Networks. <a href="https://doi.org/10.7914/SN/II" target="_blank" rel="noopener">doi:10.7914/SN/I
- **Required wording / citation / terms (REGISTER):**
  - *Credit::* as Sutherland's BHZ entry (GSN II, doi:10.7914/SN/II; NSF NGF data archive operated by EarthScope Consortium, NSF award 2435260). Earthquake: USGS ComCat. The Sources entry `sources.html#signals-seismic-modes` gives files, processing, test, result and limits.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C77 · NOAA NCEI — GOES-R XRS Level 2 science-quality data v2-2-2: GOES-18 1-minute averages and flare summary, 11 Nov 2025 (GOES-19 1-minute averages as a cross-check) — SIGNALS section 10 "Solar frequencies" on `signals.html` — **observed; dated record, 11 Nov 2025 08:00–12:00 UTC (historical replay); live since 3 Dec 2026 (merge `112731a`, candidate `ece7f0f`, Chad's Approve line; verified 106/106 live twice; record `reviews/2026-12-03-signals-solar-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, app.js, index.html, moon.html, signals-overview.js, signals-solar.js, signals-sound.js, signals.html, sources.html, sun.html, tides.html, timeline.html (60 lines)
- **Current credit wording (as served):**
  - `app.js:322` — plastic: { name: 'Oceaneye via NOAA NCEI', url: 'https://www.ncei.noaa.gov/products/microplastics', credit: 'NOAA NCEI Marine Microplastics (Nyadjro et al. 2018; Nyadjro et al. 2023, Scientific Data, doi:10.1038/s41597-023-02632-y); dataset NCEI Acces
  - `index.html:956` — rows.push(['At the source', `<a href="https://www.ncei.noaa.gov/products/microplastics" target="_blank" rel="noopener">NOAA NCEI Marine Microplastics</a> · <a href="https://doi.org/10.17882/86630" target="_blank" rel="noopener">Oceaneye original (SEANOE)</a>`]);
  - `signals-sound.js:28` — source Stewardship and Science Directorate. 2014. NOAA Ocean Noise Reference Station Network Raw Passive Acoustic Data. NOAA NCEI. doi:10.7289/V5M32T0D. Accessed 1 Dec 2026.']];
  - `signals.html:320` — <p class="dim">Credit: NOAA NCEI, NRS (doi:10.7289/V5M32T0D); day view: NRS Hybrid Millidecade Spectra (doi:10.25921/tr4q-xa94). Spectrogram and excerpt by Mother Earth; no NOAA endorsement implied. <a href="sources.html#signals-sound">Sources
  - `signals.html:336` — class="dim">Credit: NOAA Office of National Marine Sanctuaries and U.S. Navy, SanctSound (doi:10.25921/saca-sp25), via NOAA NCEI. Spectrograms and derivatives by Mother Earth; no NOAA endorsement implied. <a href="sources.html#signals-animals">Sources &amp; Details</a></p>
  - `signals.html:587` — <p class="dim">Credit: NOAA NCEI, GOES-R XRS Level 2 science-quality 1-minute averages and flare summary, data version 2-2-2 (GOES-18). Display, readouts and tables by Mother Earth; no NOAA endorsement implied. <a href="sources.html#signals-so
- **Required wording / citation / terms (REGISTER):**
  - *Credit::* NOAA NCEI, GOES-R XRS Level 2 science-quality 1-minute averages and flare summary, data version 2-2-2 (GOES-18); references Woods et al. (2024) doi:10.1029/2024JA032925 and Machol et al. (2026) doi:10.1029/2026JA035181; no endorsement implied.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C78 · SANSA Space Science (GR13L operator), via GIRO and the Lowell GIRO Data Center (LGDC) — one ionogram: Grahamstown/Makhanda ionosonde GR13L, 2 May 2024 10:25:00 UT — SIGNALS section 9, ionosphere part, on `signals.html` — **one historical image, used with permission; live since 8 Dec 2026 (merge `dd93a33`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (34 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C79 · Derived summary (no new source) — SIGNALS shared overview "Timescales at a glance" on `signals.html` — **frequencies, observing bands, sampling intervals and record lengths of the released sections, from their existing REGISTER rows; live since 8 Dec 2026 (merge `66d8d11`; ionosphere row live with merge `dd93a33`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (33 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C80 · Reference only (no data source) — SIGNALS section 11 "Human-made radio": how a 1090 MHz aircraft message is sent, received and checked, on `signals.html` — **reference explanation with six illustrative diagrams; no measurements, no receiver data; **live since 6 Dec 2026**: merge `16b50a0` of Chad-approved `b232e15f` (payload `df7da73`); pinned verifier manifest_ok true, 155/155**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-bandplan.js, signals-overview.js, signals-radio.js, signals.html, sources.html, sun.html, tides.html, timeline.html (40 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C81 · ICASA — National Radio Frequency Plan 2026 (ICASA Notice 4044 of 2026, Government Gazette 55046, 24 July 2026) — SIGNALS section 11, C13 "Where some radio bands sit in South Africa's frequency plan" (band chart) on `signals.html` — **reference only: selected official allocations, not measurements; **live since 11 Dec 2026** (merge `9428727`, Pages #1394; live verifier 173/173 with manifest_ok; release record `reviews/2026-12-11-signals-c13-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-bandplan.js, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (38 lines)
- **Current credit wording (as served):**
  - `signals.html:625` — <p class="dim">Sources: J. Sun, The 1090 Megahertz Riddle (2021; cited, not copied); FAA AIM 4-5-7; readsb v3.16.17; ICASA radio frequency plan 2026. Text and diagrams by Mother Earth. <a href="sources.html#signals-radio">Sources &amp; Details</a></p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C82 · SARAO — The 1.28 GHz MeerKAT Galactic Center Mosaic, version 1.0 (Heywood et al. 2022, doi:10.48479/fyst-hj47), total intensity — SIGNALS section 12A "Radio astronomy" on `signals.html` — **observed; one historical continuum image from observations in May–July 2018; live since 7 Dec 2026 (merge `c1c69c7` of approved `2622f9f`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-radioastro.js, signals.html, sources.html, sun.html, tides.html, timeline.html (38 lines)
- **Current credit wording (as served):**
  - `signals-radioastro.js:2` — ent rev 2.1 (GPT PASS); Chad's D1–D12, 7 Dec 2026. Source: SARAO, The 1.28 GHz MeerKAT Galactic Center Mosaic v1.0, doi:10.48479/fyst-hj47
  - `signals.html:659` — <p class="dim">Credit: Heywood et al. (2022), The 1.28 GHz MeerKAT Galactic Center Mosaic, 1.0, SARAO, doi:10.48479/fyst-hj47; Heywood et al. 2022, The Astrophysical Journal 925, 165. The MeerKAT telescope is operated by the South African Radio Astronomy Observatory, which is a facility of the National Research Foundation, an
  - `sources.html:496` — Hz MeerKAT Galactic Center Mosaic, version 1.0, South African Radio Astronomy Observatory, doi:<a href="https://doi.org/10.48479/fyst-hj47" target="_blank" rel="noopener">10.48479/fyst-hj47</a> (release issued 10 January 2022), file <code>MeerKAT_Galactic_Centre_1284MHz-StokesI.fits</code> (852,356,160 bytes; ETag <code>243351a1dc736c38c6
- **Required wording / citation / terms (REGISTER):**
  - *Licence and credit::* the release page: "This work is licensed under a Creative Commons Attribution-NonCommercial 4.0 International License"; cite Heywood et al. (2022) and include the standard MeerKAT acknowledgement (both on the page and in the Sources entry); changes made stated (cropped, 2 × 2 averaged, asinh-stretched, 8-bit encoded).
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C83 · GWOSC — LIGO Hanford (H1) and Livingston (L1) strain around GW150914, GWTC-1 strain release R1 (event version GW150914-v3, doi:10.7935/82H3-HH23), 4096 Hz — SIGNALS section 12B "Gravitational waves" (12A radio astronomy separate) on `signals.html` — **observed; one dated event, 14 Sep 2015 09:50:45.4 UTC (GPS 1126259462.4), historical replay; live since 5 Dec 2026 11:50 UTC (merge `787b49b` of `22b8809`, payload `5c743f2`; pinned verifier 154/154 with manifest_ok; `reviews/2026-12-05-signals-gw-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-gw.js, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (39 lines)
- **Current credit wording (as served):**
  - `signals.html:698` — ce of the LIGO Scientific Collaboration, the Virgo Collaboration, and KAGRA. Data: GWOSC strain release for GWTC-1, doi:10.7935/82H3-HH23, licence CC BY 4.0; model: Abbott et al. 2016, Physical Review Letters 116, 061102, Figure 1. Processed by Mother Earth. <a href="sources.html#signals-gw">Sources &amp; Details</a></p>
  - `sources.html:512` — ode> and <code>L-L1_GWOSC_4KHZ_R1-1126259447-32.hdf5</code> (4096 samples a second, 32 s), doi:<a href="https://doi.org/10.7935/82H3-HH23" target="_blank" rel="noopener">10.7935/82H3-HH23</a>; the release’s 4096 s files were used only to estimate the noise and are not served. Retrieved anonymously from gwosc.org on 5 December 2026. Every
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C84 · INTERMAGNET — Hermanus (HER) one-minute definitive magnetic-field values, 10–12 May 2024 (SANSA Space Science, via the INTERMAGNET data portal, BGS Edinburgh GIN) — SIGNALS section 9 "Earth's magnetic field" (magnetic part; the ionosphere part not assessed) on `signals.html` — **observed; dated one-minute values, 10 May 2024 00:00 – 12 May 2024 23:59 UTC (historical); live since 4 Dec 2026 17:58 UTC (merge `73d4b11` of `1808aeb`, payload `da51e97`; Pages #1313; pinned verifier 145/145 with manifest_ok; `reviews/2026-12-04-signals-magnetic-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-magnetic.js, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (41 lines)
- **Current credit wording (as served):**
  - `signals-magnetic.js:13` — "HER","station":"Hermanus, South Africa","institute":"South African National Space Agency (SANSA) Space Science","via":"INTERMAGNET data portal (BGS Edinburgh GIN)","licence":"CC-BY-NC-4.0","state":"definitive","publication_date":"2025-07-01","request":"https://imag-data.bgs.ac.uk/GIN_V1/GINServices?Request=GetData&format=iaga2002&testObs
  - `signals.html:486` — <p class="sg-where" id="sm-state"><b>Processing state:</b> definitive one-minute values, as distributed by INTERMAGNET and supplied by SANSA (published 1 July 2025). They are not part of the most recent INTERMAGNET reference data set with a DOI, which covers 1991–2020; the individual review record for this station and year wa
  - `signals.html:515` — ed at Hermanus. We thank the South African National Space Agency (SANSA) Space Science for supporting its operation and INTERMAGNET for promoting high standards of magnetic observatory practice (www.intermagnet.org). Data: INTERMAGNET data portal (BGS Edinburgh GIN), licence CC BY-NC 4.0. Mother Earth selected one station, three days and
  - `sources.html:481` — ovider has completed its adjustments and declares no further changes. These values are distributed as definitive by the INTERMAGNET portal; they are not included in the currently listed INTERMAGNET reference data set with a DOI (<a href="https://doi.org/10.5880/INTERMAGNET.1991.2020" target="_blank" rel="noopener">IRDS 2020</a>, covering
  - `sources.html:485` — ed at Hermanus. We thank the South African National Space Agency (SANSA) Space Science for supporting its operation and INTERMAGNET for promoting high standards of magnetic observatory practice (<a href="https://www.intermagnet.org" target="_blank" rel="noopener">www.intermagnet.org</a>). Data downloaded through INTERMAGNET are licensed <
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C85 · BGR — Very low frequency ("maw") data products of the IMS infrasound stations, v1.0 (doi:10.25928/bgrseis_bblf-ifsd): station IS26, 14–16 Feb 2013 — SIGNALS section 7 "Infrasound" on `signals.html` — **observed; dated detection summaries, 30-minute windows ending at their labels, 14 Feb 00:00 – 17 Feb 00:00 UTC 2013 (historical); live since 4 Dec 2026 13:32 UTC (merge `75b27dd` of `3304c7f`, payload `88b368b`; pinned verifier 142/142 with manifest_ok; `reviews/2026-12-04-signals-infrasound-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-infrasound.js, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (36 lines)
- **Current credit wording (as served):**
  - `signals-infrasound.js:12` — const SOURCE = '{"doi":"10.25928/bgrseis_bblf-ifsd","product":"maw 0.02-0.07 Hz, 30 min","version":"1.0","licence":"CC-BY-4.0","station":"IS26 48.85N 13.71E 1110 m"}';
  - `signals.html:405` — S., Mialle, P., Very low frequency data products of the International Monitoring System’s infrasound stations, BGR, doi:10.25928/bgrseis_bblf-ifsd (station IS26, 2013, v1.0), CC BY 4.0; method: Hupe et al. (2022), Earth Syst. Sci. Data 14, 4201–4230, doi:10.5194/essd-14-4201-2022. Mother Earth selected one station and three days, kept the
  - `sources.html:456` — g System’s infrasound stations, Federal Institute for Geosciences and Natural Resources (BGR), <a href="https://doi.org/10.25928/bgrseis_bblf-ifsd" target="_blank" rel="noopener">doi:10.25928/bgrseis_bblf-ifsd</a>, product version 1.0; file <code>IS26_2013_maw_20-70mHz_30min.nc</code> (997,890 bytes), taken by byte range from BGR’s whole-
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C86 · Zenodo record 13220677 v2.0 — Sátori, Bozóki, Prácser (2024), "Modeled and measured SR frequency data (Ez, NCK, Hungary)": measured NCK peak frequencies of Schumann-resonance modes 1–3, 10–20 Feb 2023 — SIGNALS section 8 "Schumann resonances" on `signals.html` — **observed; dated record, 30-minute source UT labels, 10–20 Feb 2023 (historical); live since 4 Dec 2026 08:48 UTC (merge `20cefc9` of `74efdd7`, payload `8898ac5`; pinned verifier 139/139 with manifest_ok; `reviews/2026-12-04-signals-schumann-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (33 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C87 · Zenodo record 13220677 v2.0, file `NCK_f1_1994-2014.txt` — published monthly means of the hourly NCK mode-1 Schumann-resonance peak frequency for each UT hour, 1994–2014 — SIGNALS section 8, C3 "21 years at one station" view on `signals.html` — **observed summaries; dated record, monthly × UT hour, 1994-01 to 2014-12 (historical); release candidate `signals-c3-rc`, not live**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals-schumann-longterm.js, signals.html, sources.html, sun.html, tides.html, timeline.html (35 lines)
- **Current credit wording (as served):**
  - `signals-schumann-longterm.js:9` — const SOURCE = '{"doi":"10.5281/zenodo.13220677","version":"2.0","file":"NCK_f1_1994-2014.txt","licence":"CC-BY-4.0","station":"NCK 47.6N 16.7E","component":"Ez","mode":1}';
  - `sources.html:474` — f="https://doi.org/10.5281/zenodo.13220677" target="_blank" rel="noopener">doi:10.5281/zenodo.13220677</a>), file <code>NCK_f1_1994-2014.txt</code> (62,894 bytes, sha256 <code>2e8bf7bfe41c5f7f470b33f178d415bb9e910c97ba59774f6caca5b811fad991</code>, MD5 as listed by Zenodo). Hourly values come from the method above (52 windows of 35.8 s pe
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C88 · USGS — Spectral Library Version 7 Data (splib07a, ASCII), three Beckman spectra: Kaolinite CM9, Hematite GDS27, Lawn grass GDS91 green — SIGNALS section 2 "Spectral fingerprints" on `signals.html` — **reference; laboratory measurements (USGS, published 2017); live since 4 Dec 2026 05:52 UTC (merge `7886f89` of `ab5bb21`, payload `2f2bb09`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-context.js, animals.html, app.js, index.html, moon.html, signals-landsat.js, signals-overview.js, signals-seismic-compare.js, signals-seismic.js, signals-spectral-oli.js, signals-spectral.js, signals.html, sources.html, sun.html, tides.html, timeline.html (111 lines)
- **Current credit wording (as served):**
  - `animals-context.js:65` — need(l.provenance && l.provenance.credit === 'Source: Hansen/UMD/Google/USGS/NASA' && l.provenance.licence === 'CC BY 4.0', 'the loss credit or licence is missing');
  - `animals-context.js:123` — ions ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for local-scale or tactical decisions.');
  - `app.js:315` — usgs: { name: 'USGS', url: 'https://earthquake.usgs.gov/', credit: 'Credit: U.S. Geological Survey', terms: 'U.S. public domain' },
  - `index.html:107` — <footer class="credits" id="credits" aria-label="Data sources and acknowledgments">Data: <a href="https://earthquake.usgs.gov/" target="_blank" rel="noopener">USGS</a> · <a href="https://firms.modaps.eosdis.nasa.gov/" target="_blank" rel="noopener">NASA FIRMS</a> · <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOA
  - `signals-landsat.js:41` — ogical Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals.html:167` — ourtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied. <a href="sources.html#signals-em">Sources &amp; Details</a></p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C89 · USGS — Spectral Library Version 7, resampled to Landsat 8 OLI (splib07b `s07LSAT8`), the same three Beckman samples — SIGNALS §2 band overlay (C2) on `signals.html` — **reference; laboratory values resampled by USGS (published 2017); live since 9 Dec 2026, merge `5d5d293`**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-context.js, animals.html, app.js, index.html, moon.html, signals-landsat.js, signals-overview.js, signals-seismic-compare.js, signals-seismic.js, signals-spectral-oli.js, signals-spectral.js, signals.html, sources.html, sun.html, tides.html, timeline.html (111 lines)
- **Current credit wording (as served):**
  - `animals-context.js:65` — need(l.provenance && l.provenance.credit === 'Source: Hansen/UMD/Google/USGS/NASA' && l.provenance.licence === 'CC BY 4.0', 'the loss credit or licence is missing');
  - `animals-context.js:123` — ions ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for local-scale or tactical decisions.');
  - `app.js:315` — usgs: { name: 'USGS', url: 'https://earthquake.usgs.gov/', credit: 'Credit: U.S. Geological Survey', terms: 'U.S. public domain' },
  - `index.html:107` — <footer class="credits" id="credits" aria-label="Data sources and acknowledgments">Data: <a href="https://earthquake.usgs.gov/" target="_blank" rel="noopener">USGS</a> · <a href="https://firms.modaps.eosdis.nasa.gov/" target="_blank" rel="noopener">NASA FIRMS</a> · <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOA
  - `signals-landsat.js:41` — ogical Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals.html:167` — ourtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied. <a href="sources.html#signals-em">Sources &amp; Details</a></p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C90 · USGS — Landsat 9 Collection 2 Level-2 Science Product LC09_L2SP_175084_20251125_20251126_02_T1 (surface reflectance bands 2–7, surface temperature with ST_QA, QA_PIXEL, QA_RADSAT, SR_QA_AEROSOL, MTL.txt) — SIGNALS section 1 "Electromagnetic frequencies" on `signals.html` — **observed; one dated overpass, 25 Nov 2025 08:35:58 UTC (historical); live since 3 Dec 2026 (merge `049d1a3` of `272413f`, pushed 18:15:58 UTC; pinned verifier 133/133 with manifest_ok; `reviews/2026-12-03-signals-landsat-release-record.md`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals-context.js, animals.html, app.js, index.html, moon.html, signals-landsat.js, signals-overview.js, signals-seismic-compare.js, signals-seismic.js, signals-spectral-oli.js, signals-spectral.js, signals.html, sources.html, sun.html, tides.html, timeline.html (111 lines)
- **Current credit wording (as served):**
  - `animals-context.js:65` — need(l.provenance && l.provenance.credit === 'Source: Hansen/UMD/Google/USGS/NASA' && l.provenance.licence === 'CC BY 4.0', 'the loss credit or licence is missing');
  - `animals-context.js:123` — ions ', a(C.FIRMS_URL, 'NASA FIRMS (MODIS)'), '. ' + C.LANCE + ' Tree-cover loss: ', a(C.HANSEN_URL, 'Hansen/UMD/Google/USGS/NASA Global Forest Change 2000–2025, v1.13'), ` (${l.provenance.credit}), `, a(C.CCBY_URL, 'CC BY 4.0'), '. Not for local-scale or tactical decisions.');
  - `app.js:315` — usgs: { name: 'USGS', url: 'https://earthquake.usgs.gov/', credit: 'Credit: U.S. Geological Survey', terms: 'U.S. public domain' },
  - `index.html:107` — <footer class="credits" id="credits" aria-label="Data sources and acknowledgments">Data: <a href="https://earthquake.usgs.gov/" target="_blank" rel="noopener">USGS</a> · <a href="https://firms.modaps.eosdis.nasa.gov/" target="_blank" rel="noopener">NASA FIRMS</a> · <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">NOA
  - `signals-landsat.js:41` — ogical Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied.']];
  - `signals.html:167` — ourtesy of the U.S. Geological Survey (dataset DOI 10.5066/P9OGBGM6). Pictures, readouts and tables by Mother Earth; no USGS endorsement implied. <a href="sources.html#signals-em">Sources &amp; Details</a></p>
- **Required wording / citation / terms (REGISTER):** none recorded
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

## C91 · ESA Copernicus — Sentinel-2C MSI Level-2A, tile 34HBH, datatake GS2C_20251125T082311_006383_N05.11 (baseline 05.11), two products of one pass: `S2C_MSIL2A_20251125T082311_N0511_R121_T34HBH_20251125T140511.SAFE` (northern) and `…T34HBH_20251125T123314.SAFE` (southern) — SIGNALS section 1 comparison panel "Compare with Sentinel-2C" (C7) on `signals.html` — **observed; one dated pass, 25 Nov 2025, tile-average sensing times 08:50:01.8 and 08:50:08.4 UTC (historical); live since 13 Dec 2026 (merge `2dd1f034` of RC head `70f025a4`, candidate `769964d8`)**

- **Status:** served use found (specific identifier)
- **Pages/files using it:** animals.html, index.html, moon.html, signals-overview.js, signals.html, sources.html, sun.html, tides.html, timeline.html (33 lines)
- **Current credit wording (as served):** none found at the matched lines — review
- **Required wording / citation / terms (REGISTER):**
  - *Credit::* "Contains modified Copernicus Sentinel data 2025" (ESA), processed by Mother Earth; L2A DOI 10.5270/S2_-znk9xsj. On the panel and in `sources.html#signals-em-s2`; no ESA endorsement implied.
- **Placement determination:** none — REGISTER line 6 (4 Nov 2026) is an open question, not a determination; current placement is kept
- **Open questions:** placement (REGISTER line 6)

