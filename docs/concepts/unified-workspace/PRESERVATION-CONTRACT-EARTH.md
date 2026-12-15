# Earth preservation contract — Stage 2.d (runtime, width-matched; curated before any Earth coding, 15 Dec 2026)

Built by `phase1/uw/proof/earth-contract.py` from the released-page censuses (`phase1/uw/proof/earth-census.cjs`): the real `index.html` and its released modules in Chromium, globe.gl 2.45.0 and satellite.js 6.0.2 local, fonts blocked, NASA GIBS imagery aborted (the page shows its own imagery failure text), the hub answered by `earth-fixtures.cjs` (earthquakes, fires, ships, Kp, CO₂, sea ice answer; forest answers empty; every other hub path 404, so those layers show their own unavailable states). Widths 1280 px, 1000 px, 390 px; the same 11 states operated in order at each: S0 opened (bare Earth); S1 Layers panel open; S2 Earthquakes switched on from the panel; S3 Fires and Ships switched on from their cards; S4 Drifting buoys requested (hub has none: unavailable); S5 Day/night pressed (refused here: no imagery in this test, the card says why); S6 Layers panel open with layers on; S7 Switch everything off; S8 Sea ice details opened (reading-only product); F0 hub fails earthquakes and sea ice; F1 Earthquakes switched on while its feed failed.

Level P = preserved as is: identity, state and meaning in every state and width listed (placement may change). Statements marked **K** (caveat/qualification) and **C** (credit/source) must stay **visible** where listed. Only clock values are normalised (times, dates, "N min ago"), in the contract and in the proof check alike. Not exercised by the census (covered by the existing suites in the test matrix): globe-click record inspection, search, place view, Sky zoom-out, orbital browsing, optional-layer loads with data.

Counts: 175 controls; 13 behaviour rows; 335 text blocks (74 K, 62 C). Census page errors: 1280 px 0, 1000 px 0, 390 px 0.

**Route check (1280 px, same states):** `/` vs `/index.html` — text only on /index.html: 0, only on /: 0; controls only on /index.html: 0, only on /: 0. Identical after clock normalisation.

## Behaviour rows

| ID | Behaviour | Rule | Check |
|---|---|---|---|
| EA-B1 | bare-Earth start | no layer switch on, nothing drawn (Key: none), "Layers · none on", "Choose layers to explore." shown; nothing saved between visits | census S0 at every width; bare-earth-ui |
| EA-B2 | one authority per layer | the card switch is the layer state; a Layers-panel row presses that switch and mirrors its aria-checked/disabled/busy (layers.js); nothing else sets a layer | census S2–S3 (panel row and card switch give the same switch state); bare-earth-ui no-mirror/row-direct |
| EA-B3 | requested ≠ drawn | a switch can be on while nothing is drawn (feed unavailable, unknown, withheld, loading); the Key and legend count only what the last render drew (drawnLayers) | census S4 (buoys on, unavailable, not drawn) and F1 (earthquakes on, feed failed, not drawn); key-drawn-ui, legend-active-ui |
| EA-B4 | readings while off | reading cards keep their value, state word, observation line and source line while their map layer is off | census S0/S7 card state words and values; freshness-wording-ui |
| EA-B5 | reading-only products stay reading-only | Kp, CO₂ and sea ice have no switch and are never drawn; their cards carry the reading, state, source and comparison | census controls (no switch for card-swpc/co2/seaice); this contract |
| EA-B6 | freshness and withholding | each card’s state word and reason come from ME.freshness and the page’s own pairing/withholding rules, unchanged; a failed feed reads unknown with its reason | census F0/F1; freshness-wording-ui, status-notes-ui, optional-layers-status-ui, quakes-ships-status-ui, fire-status-ui |
| EA-B7 | switch everything off | presses every switch that is on; changes nothing else | census S7; bare-earth-ui |
| EA-B8 | panel keyboard | Layers opens a dialog, focus goes to its first row; Escape closes and returns focus to the opener | bare-earth-ui; this proof’s own keyboard rows |
| EA-B9 | lazy optional loads and limits | optional layers fetch only when switched on; mutual exclusions and resource limits as released | optional-layers-status-ui, night-lights-ui, wind-ui, dustrgb-ui, oceanheat-ui, soil-ui (unchanged modules) |
| EA-B10 | imagery date and dark-area caveat | the image label names its date, NASA GIBS, VIIRS NOAA-21 and "dated, not live", with the dark-area caveat | census text (#imgdate) at every width; backdrop-layer |
| EA-B11 | credits stay with their cards and footer | card source lines, Details links, the footer (desktop) and its phone copy in the sheet stay where they are | census statements marked C at every width |
| EA-B12 | selection, search and place | map-record inspection, search limitations and place view unchanged | search-ui, place-ui (unchanged; the proof adds no record view) |
| EA-B13 | both routes | / and /index.html are the same page; the proof gate and expected-mode check apply to both | census at 1280 on / ; expect-mode rev 3 controls |

## Layer state per state (1280 px; 1000 and 390 px in the JSON — identical unless noted)

| State | Layers button | switches on (busy) | Key: drawn | card state words (usgs, firms, ships, drifters, swpc, co2, seaice) |
|---|---|---|---|---|
| S0 | Layers · none on | — | — | current · current · current · off · fresh copy · fresh copy · fresh copy |
| S1 | Layers · none on | — | — | current · current · current · off · fresh copy · fresh copy · fresh copy |
| S2 | Layers · 1 on | tgl-usgs | usgs | current · current · current · off · fresh copy · fresh copy · fresh copy |
| S3 | Layers · 3 on | tgl-usgs, tgl-firms, tgl-ships | usgs, firms, ships | current · current · current · off · fresh copy · fresh copy · fresh copy |
| S4 | Layers · 4 on | tgl-usgs, tgl-firms, tgl-ships, tgl-drifters | usgs, firms, ships | current · current · current · unknown · fresh copy · fresh copy · fresh copy |
| S5 | Layers · 4 on | tgl-usgs, tgl-firms, tgl-ships, tgl-drifters | usgs, firms, ships | current · current · current · unknown · fresh copy · fresh copy · fresh copy |
| S6 | Layers · 4 on | tgl-usgs, tgl-firms, tgl-ships, tgl-drifters | usgs, firms, ships | current · current · current · unknown · fresh copy · fresh copy · fresh copy |
| S7 | Layers · none on | — | — | current · current · current · off · fresh copy · fresh copy · fresh copy |
| S8 | Layers · none on | — | — | current · current · current · off · fresh copy · fresh copy · fresh copy |
| F0 | Layers · none on | — | — | unknown · current · current · off · fresh copy · fresh copy · unknown |
| F1 | Layers · 1 on | tgl-usgs | — | unknown · current · current · off · fresh copy · fresh copy · unknown |

Switch states, drawn list and Layers label identical at all three widths: **yes**.

## Controls

| ID | Control | Role | Name | Visible in (1280 / 1000 / 390) |
|---|---|---|---|---|
| EA-C001 | `#exp-btn` | button | Explore▸ | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C002 | `#find-firms` | button | Highest FRP in this snapshot | — / — / — |
| EA-C003 | `#find-usgs` | button | Highest magnitude in this feed | — / — / — |
| EA-C004 | `#insp-x` | button | Close | — / — / — |
| EA-C005 | `#key-btn` | button | Key · 0 layers | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C006 | `#layers-btn` | button | Layers · none on | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C007 | `#layers-close` | button | Close | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C008 | `#layers-off` | button | Switch everything off | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C009 | `#layers-open-hint` | button | Layers | F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 / — |
| EA-C010 | `#menu-btn` | button | Menu | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C011 | `#nl-a` | input | First night (UTC date) | — / — / — |
| EA-C012 | `#nl-b` | input | Second night (UTC date) | — / — / — |
| EA-C013 | `#nl-go` | button | Compare the two nights | — / — / — |
| EA-C014 | `#nl-here` | button | Use the centre of the globe view | — / — / — |
| EA-C015 | `#nl-lat` | input | Latitude | — / — / — |
| EA-C016 | `#nl-lng` | input | Longitude | — / — / — |
| EA-C017 | `#nl-span` | select | Box size0.5° (about 55 km)1°2°5°10° | — / — / — |
| EA-C018 | `#search-q` | input | Search loaded records or coordinates | — / — / — |
| EA-C019 | `#sheet-btn` | button | Readings ▾ | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C020 | `#sky-tab-deep` | tab | Deep Time | — / — / — |
| EA-C021 | `#sky-tab-now` | tab | Now | — / — / — |
| EA-C022 | `#tgl-air` | switch | Aircraft — newest count per area | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C023 | `#tgl-airdots` | switch | Aircraft — positions in the newest snapshot | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C024 | `#tgl-arts` | switch | Show the list by present-day country | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C025 | `#tgl-drifters` | switch | Drifting buoys — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C026 | `#tgl-dustrgb` | switch | Dust RGB — latest frame | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C027 | `#tgl-firms` | switch | Fire detections — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C028 | `#tgl-forest` | switch | Forest disturbance — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C029 | `#tgl-night` | switch | Day/night now — computed | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C030 | `#tgl-nl` | switch | Night lights — newest complete night | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C031 | `#tgl-oh` | switch | Ocean heat — <DAY> snapshot | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C032 | `#tgl-plastic` | switch | Microplastic samples — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C033 | `#tgl-ships` | switch | Ships — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C034 | `#tgl-sky` | switch | Show the two clocks | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C035 | `#tgl-soil` | switch | Organic-soil emissions (modelled) — 2021–2024 average | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C036 | `#tgl-usgs` | switch | Earthquakes — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C037 | `#tgl-wind` | switch | Wind — newest model field | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C038 | `#tgl-zoom` | button | Zoom out to the Moon and Sun | — / — / — |
| EA-C039 | `#wind-go` | button | Read | — / — / — |
| EA-C040 | `#wind-lat` | input | Latitude, degrees north | — / — / — |
| EA-C041 | `#wind-lng` | input | Longitude, degrees east | — / — / — |
| EA-C042 | `#zoom-a` | button | Earth | — / — / — |
| EA-C043 | `#zoom-b` | button | + Moon | — / — / — |
| EA-C044 | `#zoom-back` | button | Back to Earth | — / — / — |
| EA-C045 | `#zoom-c` | button | + Sun | — / — / — |
| EA-C046 | `#zoom-in` | button | Zoom in, toward Earth | — / — / — |
| EA-C047 | `#zoom-moon` | a | Explore the Moon | — / — / — |
| EA-C048 | `#zoom-out` | button | Zoom out, toward the Moon and Sun | — / — / — |
| EA-C049 | `#zoom-reframe` | button | Re-frame | — / — / — |
| EA-C050 | `#zoom-sun` | a | Explore the Sun | — / — / — |
| EA-C051 | `a “Animals” in #` | a | Animals | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C052 | `a “Animals” in #menu-list` | menuitem | Animals | — / — / — |
| EA-C053 | `a “EUMETSAT” in #credits` | a | EUMETSAT | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C054 | `a “EUMETSAT” in #sheet-scroll` | a | EUMETSAT | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C055 | `a “Earth now” in #` | a | Earth now | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C056 | `a “Full details on Sources & Details →” in #arts-scope` | a | Full details on Sources & Details → | — / — / — |
| EA-C057 | `a “Full details on Sources & Details →” in #sky-scope` | a | Full details on Sources & Details → | — / — / — |
| EA-C058 | `a “Full details on Sources & Details →” in #zoom-strip` | a | Full details on Sources & Details → | — / — / — |
| EA-C059 | `a “Full rules on Sources & Details →” in #exp-body` | a | Full rules on Sources & Details → | — / — / — |
| EA-C060 | `a “Full rules on Sources & Details →” in #night-scope` | a | Full rules on Sources & Details → | — / — / — |
| EA-C061 | `a “Full rules on Sources & Details →” in #orb-scope` | a | Full rules on Sources & Details → | — / — / — |
| EA-C062 | `a “Global Nature Watch” in #credits` | a | Global Nature Watch | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C063 | `a “Global Nature Watch” in #sheet-scroll` | a | Global Nature Watch | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C064 | `a “How coverage is graded →” in #legend` | a | How coverage is graded → | — / — / — |
| EA-C065 | `a “LANCE” in #credits` | a | LANCE | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C066 | `a “LANCE” in #sheet-scroll` | a | LANCE | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C067 | `a “Moon” in #` | a | Moon | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C068 | `a “Moon” in #menu-list` | menuitem | Moon | — / — / — |
| EA-C069 | `a “NASA FIRMS” in #credits` | a | NASA FIRMS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C070 | `a “NASA FIRMS” in #sheet-scroll` | a | NASA FIRMS | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C071 | `a “NASA GIBS” in #credits` | a | NASA GIBS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C072 | `a “NASA GIBS” in #sheet-scroll` | a | NASA GIBS | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C073 | `a “NASA/JPL Horizons” in #credits` | a | NASA/JPL Horizons | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C074 | `a “NASA/JPL Horizons” in #sheet-scroll` | a | NASA/JPL Horizons | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C075 | `a “NOAA / NESDIS Center for Satellite Applications and Research” in #c` | a | NOAA / NESDIS Center for Satellite Applications and Research | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C076 | `a “NOAA / NESDIS Center for Satellite Applications and Research” in #s` | a | NOAA / NESDIS Center for Satellite Applications and Research | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C077 | `a “NOAA Coral Reef Watch” in #credits` | a | NOAA Coral Reef Watch | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C078 | `a “NOAA Coral Reef Watch” in #sheet-scroll` | a | NOAA Coral Reef Watch | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C079 | `a “NOAA GML” in #credits` | a | NOAA GML | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C080 | `a “NOAA GML” in #sheet-scroll` | a | NOAA GML | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C081 | `a “NOAA OSMC” in #credits` | a | NOAA OSMC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C082 | `a “NOAA OSMC” in #sheet-scroll` | a | NOAA OSMC | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C083 | `a “NOAA SWPC” in #credits` | a | NOAA SWPC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C084 | `a “NOAA SWPC” in #sheet-scroll` | a | NOAA SWPC | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C085 | `a “NSIDC” in #credits` | a | NSIDC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C086 | `a “NSIDC” in #sheet-scroll` | a | NSIDC | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C087 | `a “Resource Watch” in #credits` | a | Resource Watch | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C088 | `a “Resource Watch” in #sheet-scroll` | a | Resource Watch | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C089 | `a “Signals” in #` | a | Signals | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C090 | `a “Signals” in #menu-list` | menuitem | Signals | — / — / — |
| EA-C091 | `a “Sources & Details →” in #air-scope` | a | Sources & Details → | — / — / — |
| EA-C092 | `a “Sources & Details →” in #credits` | a | Sources & Details → | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C093 | `a “Sources & Details →” in #dustrgb-scope` | a | Sources & Details → | — / — / — |
| EA-C094 | `a “Sources & Details →” in #nl-scope` | a | Sources & Details → | — / — / — |
| EA-C095 | `a “Sources & Details →” in #oh-scope` | a | Sources & Details → | — / — / — |
| EA-C096 | `a “Sources & Details →” in #sheet-scroll` | a | Sources & Details → | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C097 | `a “Sources & Details →” in #soil-scope` | a | Sources & Details → | — / — / — |
| EA-C098 | `a “Sources & Details →” in #wind-scope` | a | Sources & Details → | — / — / — |
| EA-C099 | `a “Sources & Details” in #menu-list` | menuitem | Sources & Details | — / — / — |
| EA-C100 | `a “Sources and how each figure was traced →” in #sky-deep` | a | Sources and how each figure was traced → | — / — / — |
| EA-C101 | `a “Space-Track.org” in #credits` | a | Space-Track.org | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C102 | `a “Space-Track.org” in #sheet-scroll` | a | Space-Track.org | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C103 | `a “Sun” in #` | a | Sun | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C104 | `a “Sun” in #menu-list` | menuitem | Sun | — / — / — |
| EA-C105 | `a “The Metropolitan Museum of Art Open Access” in #credits` | a | The Metropolitan Museum of Art Open Access | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C106 | `a “The Metropolitan Museum of Art Open Access” in #sheet-scroll` | a | The Metropolitan Museum of Art Open Access | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C107 | `a “The OpenSky Network, https://opensky-network.org” in #air-scope` | a | The OpenSky Network, https://opensky-network.org | — / — / — |
| EA-C108 | `a “Tides” in #` | a | Tides | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C109 | `a “Tides” in #menu-list` | menuitem | Tides | — / — / — |
| EA-C110 | `a “Timeline” in #` | a | Timeline | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C111 | `a “Timeline” in #menu-list` | menuitem | Timeline | — / — / — |
| EA-C112 | `a “USGS” in #credits` | a | USGS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C113 | `a “USGS” in #sheet-scroll` | a | USGS | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C114 | `a “World View” in #menu-list` | menuitem | World View | — / — / — |
| EA-C115 | `a “aisstream.io” in #credits` | a | aisstream.io | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C116 | `a “aisstream.io” in #sheet-scroll` | a | aisstream.io | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C117 | `a “details” in #card-co2` | a | details | — / — / — |
| EA-C118 | `a “details” in #card-drifters` | a | details | — / — / — |
| EA-C119 | `a “details” in #card-firms` | a | details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C120 | `a “details” in #card-forest` | a | details | — / — / — |
| EA-C121 | `a “details” in #card-plastic` | a | details | — / — / — |
| EA-C122 | `a “details” in #card-seaice` | a | details | S8 / S8 / S8 |
| EA-C123 | `a “details” in #card-swpc` | a | details | — / — / — |
| EA-C124 | `a “details” in #card-usgs` | a | details | — / — / — |
| EA-C125 | `a “details” in #mode-ships` | a | details | — / — / — |
| EA-C126 | `a “details” in #sheet-scroll` | a | details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C127 | `button[button] “Aircraft — count per area” in #layers-list` | switch | Aircraft — count per area | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C128 | `button[button] “Aircraft — positions” in #layers-list` | switch | Aircraft — positions | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C129 | `button[button] “Burned” in #soil-comp` | radio | Burned | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C130 | `button[button] “Day/night” in #layers-list` | switch | Day/night | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C131 | `button[button] “Debris” in #orb-tgls` | switch | Debris | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C132 | `button[button] “Drained” in #soil-comp` | radio | Drained | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C133 | `button[button] “Drifting buoys” in #layers-list` | switch | Drifting buoys | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C134 | `button[button] “Dust RGB imagery” in #layers-list` | switch | Dust RGB imagery | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C135 | `button[button] “Earthquakes” in #layers-list` | switch | Earthquakes | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C136 | `button[button] “Fire detections” in #layers-list` | switch | Fire detections | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C137 | `button[button] “Forest disturbance” in #layers-list` | switch | Forest disturbance | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C138 | `button[button] “Jet-stream height” in #wind-levels` | radio | Jet-stream height | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C139 | `button[button] “Microplastic samples — dated” in #layers-list` | switch | Microplastic samples — dated | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C140 | `button[button] “Near ground” in #wind-levels` | radio | Near ground | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C141 | `button[button] “Night lights” in #layers-list` | switch | Night lights | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C142 | `button[button] “Ocean heat” in #layers-list` | switch | Ocean heat | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C143 | `button[button] “Orbital objects — debris” in #layers-list` | switch | Orbital objects — debris | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C144 | `button[button] “Orbital objects — payloads” in #layers-list` | switch | Orbital objects — payloads | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C145 | `button[button] “Orbital objects — rocket bodies” in #layers-list` | switch | Orbital objects — rocket bodies | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C146 | `button[button] “Organic-soil emissions (modelled)” in #layers-list` | switch | Organic-soil emissions (modelled) | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C147 | `button[button] “Payloads” in #orb-tgls` | switch | Payloads | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C148 | `button[button] “Rocket bodies” in #orb-tgls` | switch | Rocket bodies | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C149 | `button[button] “Ships” in #layers-list` | switch | Ships | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C150 | `button[button] “Stratosphere” in #wind-levels` | radio | Stratosphere | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C151 | `button[button] “Wind by height” in #layers-list` | switch | Wind by height | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-C152 | `button[submit] “Search” in #search-form` | button | Search | — / — / — |
| EA-C153 | `summary “Cell outlines — coverage key” in #legend` | summary | Cell outlines — coverage key | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-C154 | `summary “Compare two nights for one place” in #nl-cmp` | summary | Compare two nights for one place | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C155 | `summary “Dated samples · 2011–2024” in #ps-plastic` | summary | Dated samples · 2011–2024 | — / — / — |
| EA-C156 | `summary “Details” in #card-co2` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C157 | `summary “Details” in #card-drifters` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C158 | `summary “Details” in #card-forest` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C159 | `summary “Details” in #card-plastic` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C160 | `summary “Details” in #card-seaice` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C161 | `summary “Details” in #card-ships` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C162 | `summary “Details” in #card-swpc` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C163 | `summary “Details” in #card-usgs` | summary | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C164 | `summary “Details” in #sky-scope` | summary | Details | — / — / — |
| EA-C165 | `summary “How this is drawn” in #zoom-strip` | summary | How this is drawn | — / — / — |
| EA-C166 | `summary “Search scope & limitations” in #exp-body` | summary | Search scope & limitations | — / — / — |
| EA-C167 | `summary “What this is and is not” in #arts-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C168 | `summary “What this is and is not” in #dustrgb-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C169 | `summary “What this is and is not” in #night-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C170 | `summary “What this is and is not” in #nl-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C171 | `summary “What this is and is not” in #oh-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C172 | `summary “What this is and is not” in #orb-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C173 | `summary “What this is and is not” in #soil-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C174 | `summary “What this is and is not” in #wind-scope` | summary | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-C175 | `summary “What this shows and does not show” in #air-scope` | summary | What this shows and does not show | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |

## Statements (K = caveat/qualification, C = credit/source)

| ID | Where | K | C | Text | Visible in (1280 / 1000 / 390) |
|---|---|---|---|---|---|
| EA-S001 | # |  |  | ANIMALS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S002 | # |  |  | EARTH NOW | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S003 | # |  |  | MOON | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S004 | # |  |  | MOTHER EARTH | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S005 | # |  |  | SIGNALS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S006 | # |  |  | SUN | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S007 | # |  |  | TIDES | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S008 | # |  |  | TIMELINE | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S009 | #air-key |  |  | 100+ | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S010 | #air-key |  |  | 1–4 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S011 | #air-key |  |  | 20–49 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S012 | #air-key |  |  | 50–99 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S013 | #air-key |  |  | 5–19 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S014 | #air-key | K |  | aircraft per 4° cell (bands provisional) · no colour = no count, not an empty sky | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S015 | #air-note |  |  | How many aircraft the OpenSky Network's volunteer receivers had recently heard in each 4° cell, as of one OpenSky snapshot. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S016 | #air-scope | K |  | What this shows and does not show | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S017 | #airdots-note | K |  | One plain dot for each aircraft in the same OpenSky snapshot, where it last reported a position. A dot carries nothing else: no identity, no height, no directio | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S018 | #arts-note | K |  | 479 objects retained from a seeded 2,000-record sample of 59,137 Met records with typed geography. This filtered view draws from four departments; it does not r | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S019 | #arts-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S020 | #bare-hint |  |  | Choose layers to explore. | F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 |
| EA-S021 | #c-co2 |  |  | +2.34 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S022 | #c-co2 |  |  | +25.69 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S023 | #c-co2 |  |  | 428.64 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S024 | #c-co2 | K | C | NOAA's comparison, week of not provided: week average 428.64 is +2.34 vs 1 yr ago · +25.69 vs 10 yr ago · +150.83 since 1800 — the source's comparison, not ours | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S025 | #c-co2 |  |  | not provided | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S026 | #c-seaice |  |  | -1.35 vs the 1981–2010 average of 16.38 for this day of year (below the 10th percentile) | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S027 | #c-seaice |  |  | -1.58 vs the 1981–2010 average of 10.53 for this day of year (below the 10th percentile) | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S028 | #c-seaice | K | C | Arctic -1.58 vs the 1981–2010 average of 10.53 for this day of year (below the 10th percentile) · Antarctic -1.35 vs the 1981–2010 average of 16.38 for this day | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S029 | #c-seaice |  |  | comparison: unknown | F0,F1 / F0,F1 / F0,F1 |
| EA-S030 | #card-air | K |  | AIRCRAFT OBSERVED OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S031 | #card-air |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S032 | #card-air |  |  | POSITIONS OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S033 | #card-arts |  |  | CATALOGUED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S034 | #card-arts | K |  | MET CATALOGUE SAMPLE — PLACES OF MAKING CATALOGUED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S035 | #card-arts | K |  | what the Met's catalogue states, dated — not observed, not computed; nothing drawn on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S036 | #card-co2 |  |  | CO₂ | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S037 | #card-co2 |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S038 | #card-co2 |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S039 | #card-co2 | K |  | OBSERVED index — one station, not a map layer | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S040 | #card-co2 |  |  | ppm · daily mean | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S041 | #card-drifters |  |  | DRIFTING BUOYS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S042 | #card-drifters |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S043 | #card-drifters |  |  | buoys · latest fix each, last 24 h | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S044 | #card-dustrgb | K |  | DUST RGB IMAGERY OBSERVED OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S045 | #card-dustrgb |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S046 | #card-firms |  |  | FIRE DETECTIONS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S047 | #card-firms | K | C | One detection per pass, not one fire; cloud may hide detections. NASA: not for tactical or local-scale decisions. details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S048 | #card-firms |  |  | details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S049 | #card-firms |  |  | detections · today so far (UTC) | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S050 | #card-forest |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S051 | #card-forest |  |  | FOREST DISTURBANCE | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S052 | #card-forest |  |  | alert pixels (10 m) · first detected in each cell's own window | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S053 | #card-nl | K |  | NIGHT LIGHTS OBSERVED OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S054 | #card-nl |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S055 | #card-optional |  |  | COMPUTED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S056 | #card-optional |  |  | DAY/NIGHT COMPUTED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S057 | #card-optional | K |  | Off when the page opens. Each switch loads and shows only its own layer. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S058 | #card-orb | K |  | calculated from published orbital elements — not observed; markers enlarged, not to scale | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S059 | #card-plastic |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S060 | #card-plastic | K |  | MICROPLASTIC SAMPLES — DATED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S061 | #card-plastic |  |  | surface samples · 2011–2024 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S062 | #card-seaice |  |  | Antarctic | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S063 | #card-seaice |  |  | Antarctic extent | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S064 | #card-seaice |  |  | Arctic | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S065 | #card-seaice |  |  | Arctic extent | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S066 | #card-seaice | K |  | Area with ≥15% ice concentration; two numbers, not a map layer; polar-cap imagery not shown. details | S8 / S8 / S8 |
| EA-S067 | #card-seaice |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S068 | #card-seaice |  |  | M km² | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S069 | #card-seaice |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S070 | #card-seaice | K |  | OBSERVED index — per hemisphere, not a map layer | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S071 | #card-seaice |  |  | SEA ICE | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S072 | #card-seaice |  |  | details | S8 / S8 / S8 |
| EA-S073 | #card-ships |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S074 | #card-ships |  |  | SHIPS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S075 | #card-sky | K |  | How far away are the Moon and Sun, and how does that change with the timescale? Calculated distances; drawn on the globe only in the zoom-out view. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S076 | #card-soil |  |  | MODELLED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S077 | #card-soil | K |  | ORGANIC-SOIL EMISSIONS MODELLED OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S078 | #card-swpc |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S079 | #card-swpc |  |  | KP INDEX | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S080 | #card-swpc |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S081 | #card-swpc | K |  | OBSERVED index — planetary, not a map layer | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S082 | #card-swpc |  |  | planetary Kp · 0–9 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S083 | #card-usgs |  |  | Details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S084 | #card-usgs |  |  | EARTHQUAKES | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S085 | #card-usgs |  |  | M2.5+ · last 24 h | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S086 | #card-wind |  |  | MODELLED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S087 | #card-wind | K |  | WIND BY HEIGHT MODELLED OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S088 | #clock |  |  | <TIME>UTC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S089 | #clock |  |  | UTC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S090 | #credits |  | C | Data: USGS · NASA FIRMS · NOAA SWPC · NOAA GML · NSIDC · aisstream.io · orbital element sets Space-Track.org (US Space Force 18th/19th Space Defense Squadrons)  | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S091 | #credits |  | C | EUMETSAT | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S092 | #credits |  | C | Global Nature Watch | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S093 | #credits |  | C | LANCE | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S094 | #credits |  | C | NASA FIRMS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S095 | #credits |  | C | NASA GIBS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S096 | #credits |  | C | NASA/JPL Horizons | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S097 | #credits |  | C | NOAA / NESDIS Center for Satellite Applications and Research | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S098 | #credits |  | C | NOAA Coral Reef Watch | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S099 | #credits |  | C | NOAA GML | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S100 | #credits |  | C | NOAA OSMC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S101 | #credits |  | C | NOAA SWPC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S102 | #credits |  | C | NSIDC | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S103 | #credits |  | C | Resource Watch | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S104 | #credits |  | C | Sources & Details → | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S105 | #credits |  | C | Space-Track.org | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S106 | #credits |  | C | The Metropolitan Museum of Art Open Access | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S107 | #credits |  | C | USGS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S108 | #credits |  | C | aisstream.io | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S109 | #dustrgb-note | K |  | A false-colour infrared composite from Meteosat. Updated twice daily — not continuous. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S110 | #dustrgb-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S111 | #ev-drifters |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S112 | #ev-drifters | K |  | OBSERVED each buoy's own latest fix — different times | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S113 | #ev-firms |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S114 | #ev-firms | K |  | OBSERVED per satellite pass — one detection per pass, not one fire | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S115 | #ev-forest |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S116 | #ev-forest | K |  | OBSERVED satellite-derived alerts — interpreted by the source, not ground-verified | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S117 | #ev-plastic |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S118 | #ev-plastic | K |  | OBSERVED dated samples — not current positions | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S119 | #ev-ships |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S120 | #ev-ships | K |  | OBSERVED sampled 60 s, terrestrial AIS only | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S121 | #ev-usgs |  |  | OBSERVED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S122 | #ev-usgs | K | C | OBSERVED events in the USGS catalogue | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S123 | #exp-btn |  |  | EXPLORE | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S124 | #exp-chev |  |  | ▸ | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S125 | #imgdate | K | C | Imagery <DAY> NOAA-21 · not live | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S126 | #imgdate | K | C | Imagery: <DAY> (NASA GIBS, VIIRS NOAA-21) — dated, not live · dark areas: low sunlight or no imagery; cause of gaps not established | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S127 | #key-btn |  |  | Key · 0 layers | — / — / F0,F1,S0,S1,S7,S8 |
| EA-S128 | #key-btn |  |  | Key · 1 layer | — / — / S2 |
| EA-S129 | #key-btn |  |  | Key · 3 layers | — / — / S3,S4,S5,S6 |
| EA-S130 | #key-n |  |  | 0 layers | — / — / F0,F1,S0,S1,S7,S8 |
| EA-S131 | #key-n |  |  | 1 layer | — / — / S2 |
| EA-S132 | #key-n |  |  | 3 layers | — / — / S3,S4,S5,S6 |
| EA-S133 | #layers-btn |  |  | Layers · 1 on | F1,S2 / F1,S2 / F1,S2 |
| EA-S134 | #layers-btn |  |  | Layers · 3 on | S3 / S3 / S3 |
| EA-S135 | #layers-btn |  |  | Layers · 4 on | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S136 | #layers-btn |  |  | Layers · none on | F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 |
| EA-S137 | #layers-close |  |  | Close | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S138 | #layers-h |  |  | LAYERS | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S139 | #layers-list | K |  | ANALYSED AND MODELLED | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S140 | #layers-list |  |  | Aircraft — count per area | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S141 | #layers-list |  |  | Aircraft — positions | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S142 | #layers-list |  |  | COMPUTED | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S143 | #layers-list |  |  | Day/night | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S144 | #layers-list |  |  | Drifting buoys | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S145 | #layers-list |  |  | Dust RGB imagery | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S146 | #layers-list |  |  | Earthquakes | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S147 | #layers-list |  |  | Fire detections | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S148 | #layers-list |  |  | Forest disturbance | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S149 | #layers-list | K |  | Microplastic samples — dated | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S150 | #layers-list |  |  | Night lights | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S151 | #layers-list |  |  | OBSERVED | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S152 | #layers-list |  |  | Ocean heat | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S153 | #layers-list |  |  | Orbital objects — debris | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S154 | #layers-list |  |  | Orbital objects — payloads | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S155 | #layers-list |  |  | Orbital objects — rocket bodies | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S156 | #layers-list | K |  | Organic-soil emissions (modelled) | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S157 | #layers-list |  |  | Ships | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S158 | #layers-list |  |  | Wind by height | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S159 | #layers-n |  |  | 1 on | F1,S2 / F1,S2 / F1,S2 |
| EA-S160 | #layers-n |  |  | 3 on | S3 / S3 / S3 |
| EA-S161 | #layers-n |  |  | 4 on | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S162 | #layers-n |  |  | none on | F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 |
| EA-S163 | #layers-note | K |  | The Earth is shown bare until you switch a layer on. The page starts bare each time: your choices are not saved. | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S164 | #layers-off |  |  | Switch everything off | S1,S2,S6,S7 / S1,S2,S6,S7 / S1,S2,S6,S7 |
| EA-S165 | #layers-open-hint |  |  | Layers | F0,S0,S1,S7,S8 / F0,S0,S1,S7,S8 / — |
| EA-S166 | #leg-firms |  |  | fire detection (per pass) | S3,S4,S5,S6 / S3,S4,S5,S6 / — |
| EA-S167 | #leg-firms |  |  | · | S3,S4,S5,S6 / S3,S4,S5,S6 / — |
| EA-S168 | #leg-none | K |  | No layer data is drawn on the globe right now. | F0,F1,S0,S1,S7,S8 / F0,F1,S0,S1,S7,S8 / — |
| EA-S169 | #leg-ships |  |  | vessel (last sample) | S3,S4,S5,S6 / S3,S4,S5,S6 / — |
| EA-S170 | #leg-ships |  |  | · | S3,S4,S5,S6 / S3,S4,S5,S6 / — |
| EA-S171 | #leg-usgs |  |  | earthquake | S2,S3,S4,S5,S6 / S2,S3,S4,S5,S6 / — |
| EA-S172 | #legend | K |  | Cell outlines — coverage key | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / — |
| EA-S173 | #m-arts |  | C | Source: Met Open Access CSV of <DAY> (commit e394878) · view prepared <DAY> | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S174 | #m-co2 |  | C | NOAA GML · Mauna Loa, Hawaii · retrieved <AGE> ago | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S175 | #m-drifters |  | C | NOAA OSMC · GTS | F0,F1,S0,S1,S2,S3,S7,S8 / F0,F1,S0,S1,S2,S3,S7,S8 / F0,F1,S0,S1,S2,S3,S7,S8 |
| EA-S176 | #m-drifters | K | C | NOAA OSMC · GTS · retrieved unknown · no snapshot from the hub | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S177 | #m-drifters | K |  | no snapshot from the hub | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S178 | #m-firms |  | C | NASA FIRMS · VIIRS NOAA-20 · world · retrieved <AGE> ago | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S179 | #m-forest | K | C | Global Nature Watch · integrated alerts · last run <AGE> ago · no cell has answered yet — the sweep has not started | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S180 | #m-forest | K |  | no cell has answered yet — the sweep has not started | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S181 | #m-plastic |  | C | Oceaneye · published by NOAA NCEI | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S182 | #m-seaice |  | C | NSIDC Sea Ice Index · retrieved <AGE> ago | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S183 | #m-seaice | K | C | NSIDC Sea Ice Index · retrieved unknown · no snapshot from the hub | F0,F1 / F0,F1 / F0,F1 |
| EA-S184 | #m-seaice | K |  | no snapshot from the hub | F0,F1 / F0,F1 / F0,F1 |
| EA-S185 | #m-ships | K | C | aisstream.io · retrieved <AGE> ago · about every 30 min while the home Mac is awake and online (launchd; verified by two unattended samples, <DAY>) — gaps when  | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S186 | #m-swpc |  | C | NOAA SWPC · retrieved <AGE> ago | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S187 | #m-usgs |  | C | USGS · retrieved <AGE> ago | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S188 | #m-usgs | K | C | USGS · retrieved unknown · no snapshot from the hub | F0,F1 / F0,F1 / F0,F1 |
| EA-S189 | #m-usgs | K |  | no snapshot from the hub | F0,F1 / F0,F1 / F0,F1 |
| EA-S190 | #menu-btn |  |  | MENU | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S191 | #n-plastic | K | C | 1,145 Oceaneye surface-water samples published by NOAA NCEI, 2011–2024; newest <DAY>. Markers show tow-start locations on their sampling dates — not plastic's c | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S192 | #night-note | K |  | Current sunlight geometry—not observation coverage. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S193 | #night-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S194 | #night-time | K |  | This browser did not expose what the overlay needs to draw; it has not been turned on. | S5,S6,S7,S8 / S5,S6,S7,S8 / S5,S6,S7,S8 |
| EA-S195 | #nl-cmp |  |  | Compare two nights for one place | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S196 | #nl-note |  | C | Light measured at night by the NOAA-20 satellite, for one UTC date. Drawn in place of the true-colour picture while it is on. Light as measured at the satellite | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S197 | #nl-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S198 | #nl-status |  |  | Off. Switch on to load the newest complete night frame. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S199 | #o-air |  |  | Off. Switch on to load the newest aircraft counts. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S200 | #o-airdots |  |  | Off. Switch on to load the positions in the newest snapshot. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S201 | #o-arts |  |  | off — switch on to load the list | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S202 | #o-co2 | K |  | daily mean for <DATE> (preliminary), Mauna Loa, Hawaii | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S203 | #o-drifters | K |  | no snapshot from the hub | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S204 | #o-drifters |  |  | off — switch on to load the latest fixes | F0,F1,S0,S1,S2,S3,S7,S8 / F0,F1,S0,S1,S2,S3,S7,S8 / F0,F1,S0,S1,S2,S3,S7,S8 |
| EA-S205 | #o-dustrgb |  |  | Off. Switch on to load the latest Dust RGB frame. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S206 | #o-firms |  | C | VIIRS NOAA-20, world; passes since <TIME> UTC that NRT has processed (~2–3 h behind) | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S207 | #o-forest |  |  | 0 of 559 tropical land cells answered, each with its own first-detection date and query time; dataset versions none resolved | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S208 | #o-plastic |  |  | off — switch on to load the samples | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S209 | #o-seaice | K |  | daily extent for <DATE> (~1 day latency) | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S210 | #o-seaice |  |  | no snapshot yet | F0,F1 / F0,F1 / F0,F1 |
| EA-S211 | #o-ships | K |  | sample ended <TIME> UTC; 1 Class A + 0 Class B; socket connected 59 s of 60 s | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S212 | #o-sky |  |  | off — switch on to load the distances | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S213 | #o-soil | K |  | Off. Switch on to load the modelled 4° table. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S214 | #o-swpc |  |  | interval <TIME>–<TIME> UTC, began <AGE> ago; 3-hourly product, timestamped at the interval start | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S215 | #o-usgs |  |  | feed generated <TIME> UTC, <AGE> old at retrieval | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S216 | #o-usgs |  |  | no snapshot yet | F0,F1 / F0,F1 / F0,F1 |
| EA-S217 | #o-wind | K |  | Off. Switch on to load the newest modelled wind field. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S218 | #oh-card |  |  | ANALYSED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S219 | #oh-card |  |  | OCEAN HEAT ANALYSED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S220 | #oh-note | K | C | Sea surface temperature and its difference from NOAA's 1991–2020 normal for this day of year. Satellite-based, with gaps filled by NOAA. A dated snapshot, not l | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S221 | #oh-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S222 | #opt-h |  |  | OPTIONAL LAYERS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S223 | #orb-h |  |  | COMPUTED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S224 | #orb-h | K |  | ORBITAL OBJECTS COMPUTED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S225 | #orb-note | K |  | Computed positions of catalogued objects in orbit, from published orbital elements—not observed. Each layer is off until you switch it on. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S226 | #orb-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S227 | #orb-tgls |  |  | DEBRIS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S228 | #orb-tgls |  |  | PAYLOADS | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S229 | #orb-tgls |  |  | ROCKET BODIES | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S230 | #s-air |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S231 | #s-airdots |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S232 | #s-co2 |  |  | FRESH COPY | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S233 | #s-drifters |  |  | OFF | F0,F1,S0,S1,S2,S3,S7,S8 / F0,F1,S0,S1,S2,S3,S7,S8 / F0,F1,S0,S1,S2,S3,S7,S8 |
| EA-S234 | #s-drifters |  |  | UNKNOWN | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S235 | #s-dustrgb |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S236 | #s-firms |  |  | CURRENT | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S237 | #s-forest |  |  | UNKNOWN | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S238 | #s-nl |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S239 | #s-plastic |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S240 | #s-seaice |  |  | FRESH COPY | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S241 | #s-seaice |  |  | UNKNOWN | F0,F1 / F0,F1 / F0,F1 |
| EA-S242 | #s-ships |  |  | CURRENT | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S243 | #s-soil |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S244 | #s-swpc |  |  | FRESH COPY | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S245 | #s-usgs |  |  | CURRENT | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S246 | #s-usgs |  |  | UNKNOWN | F0,F1 / F0,F1 / F0,F1 |
| EA-S247 | #s-wind |  |  | OFF | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S248 | #sheet-arrow |  |  | ▾ | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S249 | #sheet-btn |  |  | READINGS ▾ | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S250 | #sheet-scroll |  |  | AIRCRAFT | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S251 | #sheet-scroll |  |  | Counts per area, and positions as plain dots, from the OpenSky Network, about ten times a day. Off on load: switch on “Aircraft” under Optional layers. details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S252 | #sheet-scroll |  | C | Data: USGS · NASA FIRMS · NOAA SWPC · NOAA GML · NSIDC · aisstream.io · orbital element sets Space-Track.org (US Space Force 18th/19th Space Defense Squadrons)  | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S253 | #sheet-scroll |  | C | EUMETSAT | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S254 | #sheet-scroll |  | C | Global Nature Watch | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S255 | #sheet-scroll |  | C | LANCE | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S256 | #sheet-scroll |  | C | NASA FIRMS | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S257 | #sheet-scroll |  | C | NASA GIBS | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S258 | #sheet-scroll |  | C | NASA/JPL Horizons | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S259 | #sheet-scroll |  | C | NOAA / NESDIS Center for Satellite Applications and Research | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S260 | #sheet-scroll |  | C | NOAA Coral Reef Watch | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S261 | #sheet-scroll |  | C | NOAA GML | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S262 | #sheet-scroll |  | C | NOAA OSMC | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S263 | #sheet-scroll |  | C | NOAA SWPC | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S264 | #sheet-scroll |  | C | NSIDC | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S265 | #sheet-scroll |  |  | OPTIONAL | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S266 | #sheet-scroll |  | C | Resource Watch | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S267 | #sheet-scroll |  | C | Sources & Details → | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S268 | #sheet-scroll |  | C | Space-Track.org | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S269 | #sheet-scroll |  | C | The Metropolitan Museum of Art Open Access | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S270 | #sheet-scroll |  | C | USGS | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S271 | #sheet-scroll |  | C | aisstream.io | — / — / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S272 | #sheet-scroll |  |  | details | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S273 | #sky-card-h |  |  | COMPUTED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S274 | #sky-card-h | K |  | THE SKY ON TWO CLOCKS COMPUTED | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S275 | #sky-h |  |  | SKY | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S276 | #soil-comp |  |  | Burned | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S277 | #soil-comp |  |  | Drained | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S278 | #soil-note | K |  | Modelled, not measured: greenhouse-gas emissions from drained and burned organic soils, as yearly averages for 2021–2024, summed per 4° cell. A dated model, not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S279 | #soil-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S280 | #sstkey-drifters | K |  | Water temperature at each buoy's latest reported fix (°C). Fix times vary. Not compared with normal. | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S281 | #sstkey-drifters-sw |  |  | below 0 → 30 °C and above | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S282 | #sstkey-drifters-sw | K |  | below 0 → 30 °C and above · Temperature unavailable | S4,S5,S6 / S4,S5,S6 / S4,S5,S6 |
| EA-S283 | #tgl-air |  |  | Aircraft — newest count per area | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S284 | #tgl-airdots |  |  | Aircraft — positions in the newest snapshot | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S285 | #tgl-arts |  |  | Show the list by present-day country | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S286 | #tgl-drifters |  |  | Drifting buoys — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S287 | #tgl-dustrgb |  |  | Dust RGB — latest frame | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S288 | #tgl-firms |  |  | Fire detections — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S289 | #tgl-forest |  |  | Forest disturbance — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S290 | #tgl-night | K |  | Day/night now — computed | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S291 | #tgl-nl |  |  | Night lights — newest complete night | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S292 | #tgl-oh |  |  | Ocean heat — <DAY> snapshot | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S293 | #tgl-plastic |  |  | Microplastic samples — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S294 | #tgl-ships |  |  | Ships — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S295 | #tgl-sky |  |  | Show the two clocks | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S296 | #tgl-soil | K |  | Organic-soil emissions (modelled) — 2021–2024 average | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S297 | #tgl-usgs |  |  | Earthquakes — show on the globe | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S298 | #tgl-wind |  |  | Wind — newest model field | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S299 | #u-ships | K |  | vessel identities in a 60 s AIS sample | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S300 | #v-arts |  |  | – | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S301 | #v-co2 |  |  | 428.88 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S302 | #v-drifters |  |  | – | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S303 | #v-firms |  |  | 2 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S304 | #v-forest |  |  | – | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S305 | #v-ice-n |  |  | 8.95 | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S306 | #v-ice-n |  |  | – | F0,F1 / F0,F1 / F0,F1 |
| EA-S307 | #v-ice-s |  |  | 15.02 | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S308 | #v-ice-s |  |  | – | F0,F1 / F0,F1 / F0,F1 |
| EA-S309 | #v-plastic |  |  | – | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S310 | #v-ships |  |  | 1 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S311 | #v-swpc |  |  | 2.00 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S312 | #v-usgs |  |  | 2 | S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 / S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S313 | #v-usgs |  |  | – | F0,F1 / F0,F1 / F0,F1 |
| EA-S314 | #wind-key |  |  | 0 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S315 | #wind-key |  |  | 10 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S316 | #wind-key |  |  | 100 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S317 | #wind-key |  |  | 130 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S318 | #wind-key |  |  | 160 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S319 | #wind-key |  |  | 20 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S320 | #wind-key |  |  | 200 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S321 | #wind-key |  |  | 250 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S322 | #wind-key |  |  | 30 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S323 | #wind-key |  |  | 300 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S324 | #wind-key |  |  | 400+ | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S325 | #wind-key |  |  | 45 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S326 | #wind-key |  |  | 5 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S327 | #wind-key |  |  | 60 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S328 | #wind-key |  |  | 80 | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S329 | #wind-key |  |  | km/h · one scale for all three heights (provisional) | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S330 | #wind-key |  |  | no model value | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S331 | #wind-levels |  |  | Jet-stream height | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S332 | #wind-levels |  |  | Near ground | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S333 | #wind-levels |  |  | Stratosphere | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S334 | #wind-note | K | C | Modelled wind from NOAA's global forecast model, at three heights. A model's picture of the air at one moment, not a measurement at each place. | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
| EA-S335 | #wind-scope | K |  | What this is and is not | F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 / F0,F1,S0,S1,S2,S3,S4,S5,S6,S7,S8 |
