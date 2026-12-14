# Preservation contract — Stage 2 scope (CP2 corrections R3, 14 Dec 2026)

Replaces the catch-all coverage rules **for the Stage 2 proof surfaces** (CP2 §8.1a–d: Signals host with §1/C7, §3/C4, §4; Moon Choose; Animals None; Earth Layers). Every row is explicit; nothing is assigned by a catch-all. Controls and statements on all other surfaces carry the status **unreviewed** and are curated, with this same row format, before the build stage that touches them (CP2 §8 steps 2–4). `CONTROL-COVERAGE.md` and `STATEMENT-MAP.md` are kept with dated correction notes; their 887/887 and 205 figures are not preservation evidence.

Machine-readable: `preservation-contract-stage2.json`. Check: `reviews/evidence/2026-12-14-unified-workspace-cp2-corrections/scripts/preserve_check.cjs`.

**Columns.** ID · surface · source location · locator (id, or role + accessible name where the control has no id) · state at the census · destination · semantics · level (P preserved as is / F may be re-formed / K must keep its meaning and stay visible at its level) · dynamic (exists only after a viewer opens) · named check.

**New finding (lazy census, a new check, not a repeat):** opening §1, C7, §3, C4 and §4 creates **31 controls that do not exist at page load** (26 without an id: the four Landsat views, eight place buttons, swell radios, links). The CP1/CP2 census could not see them. Id-less controls are located by role and accessible name; Stage 2 must not depend on ids it adds itself to make these rows pass.

**Failure examples (run, not described):** `preserve-check-positive.json` = PASS (31 dynamic controls, 96 distinct statements; 12 statements present only in another view state, e.g. the whole-day §4 view and the Sentinel-2 "no thermal band" note — their visible check needs the view step, listed for the Stage 2 harness). `preserve-check-negative-control.json` = **FAIL** on exactly the two deliberate faults: the lost dynamic control `#sd-play` (PC-S27) and the removed caveat "Nothing plays until you press Play." (K).

## Controls and behaviours

| ID | Surface | Source | Locator | State | Semantics | Level | Dynamic | Check |
|---|---|---|---|---|---|---|---|---|
| PC-S01 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Natural colour" | enabled | as labelled: Natural colour | P | yes | preserve_check: open em-open, then role/name 'Natural colour' present with the same state |
| PC-S02 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Near infrared" | enabled | as labelled: Near infrared | P | yes | preserve_check: open em-open, then role/name 'Near infrared' present with the same state |
| PC-S03 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Shortwave infrared" | enabled | as labelled: Shortwave infrared | P | yes | preserve_check: open em-open, then role/name 'Shortwave infrared' present with the same state |
| PC-S04 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Thermal: surface temperature" | enabled | as labelled: Thermal: surface temperature | P | yes | preserve_check: open em-open, then role/name 'Thermal: surface temperature' present with the same state |
| PC-S05 | Signals §1 Landsat | created by the module after `#em-open` opens | #em-ovt | checked | overlay of the eight places on/off (default on) | P | yes | preserve_check: open em-open, then selector #em-ovt present with the same state |
| PC-S06 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Table Mountain plateau" | enabled | as labelled: Table Mountain plateau | P | yes | preserve_check: open em-open, then role/name 'Table Mountain plateau' present with the same state |
| PC-S07 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Atlantic off Sea Point" | enabled | as labelled: Atlantic off Sea Point | P | yes | preserve_check: open em-open, then role/name 'Atlantic off Sea Point' present with the same state |
| PC-S08 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "False Bay centre" | enabled | as labelled: False Bay centre | P | yes | preserve_check: open em-open, then role/name 'False Bay centre' present with the same state |
| PC-S09 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Cape Town CBD" | enabled | as labelled: Cape Town CBD | P | yes | preserve_check: open em-open, then role/name 'Cape Town CBD' present with the same state |
| PC-S10 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Mitchells Plain (Cape Flats)" | enabled | as labelled: Mitchells Plain (Cape Flats) | P | yes | preserve_check: open em-open, then role/name 'Mitchells Plain (Cape Flats)' present with the same state |
| PC-S11 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Sea off Cape Point" | enabled | as labelled: Sea off Cape Point | P | yes | preserve_check: open em-open, then role/name 'Sea off Cape Point' present with the same state |
| PC-S12 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Kirstenbosch Garden" | enabled | as labelled: Kirstenbosch Garden | P | yes | preserve_check: open em-open, then role/name 'Kirstenbosch Garden' present with the same state |
| PC-S13 | Signals §1 Landsat | created by the module after `#em-open` opens | button named "Muizenberg, beach sand (land pixel)" | enabled | as labelled: Muizenberg, beach sand (land pixel) | P | yes | preserve_check: open em-open, then role/name 'Muizenberg, beach sand (land pixel)' present with the same state |
| PC-S14 | Signals §1 C7 S2 pair | created by the module after `#s2-open` opens | #s2-bt | enabled | shows the Sentinel-2C product boundary | P | yes | preserve_check: open em-open → s2-open, then selector #s2-bt present with the same state |
| PC-S15 | Signals §1 C7 S2 pair | created by the module after `#s2-open` opens | a named "Sources & Details" | enabled | as labelled: Sources & Details | P | yes | preserve_check: open em-open → s2-open, then role/name 'Sources & Details' present with the same state |
| PC-S16 | Signals §3 Swell | created by the module after `#sw-open` opens | #sw-slider | enabled | selects the half-hour record; C4 follows it | P | yes | preserve_check: open sw-open, then selector #sw-slider present with the same state |
| PC-S17 | Signals §3 Swell | created by the module after `#sw-open` opens | role=radio named "f" | checked | as labelled: f | P | yes | preserve_check: open sw-open, then role/name 'f' present with the same state |
| PC-S18 | Signals §3 Swell | created by the module after `#sw-open` opens | role=radio named "T" | unchecked | as labelled: T | P | yes | preserve_check: open sw-open, then role/name 'T' present with the same state |
| PC-S19 | Signals §3 Swell | created by the module after `#sw-open` opens | #swd-open | enabled | as labelled: Show wave directions for this record (one more file, about 193 KB) | P | yes | preserve_check: open sw-open, then selector #swd-open present with the same state |
| PC-S20 | Signals §3 Swell | created by the module after `#sw-open` opens | a named "https://www.ndbc.noaa.gov/data/swden/Oct/41025.txt" | enabled | as labelled: https://www.ndbc.noaa.gov/data/swden/Oct/41025.txt | P | yes | preserve_check: open sw-open, then role/name 'https://www.ndbc.noaa.gov/data/swden/Oct' present with the same state |
| PC-S21 | Signals §3 Swell | created by the module after `#sw-open` opens | a named "source" | enabled | as labelled: source | P | yes | preserve_check: open sw-open, then role/name 'source' present with the same state |
| PC-S22 | Signals §3 C4 swell direction | created by the module after `#swd-open` opens | #swd-prin | unchecked | principal-direction overlay (default off) | P | yes | preserve_check: open sw-open → swd-open, then selector #swd-prin present with the same state |
| PC-S23 | Signals §3 C4 swell direction | created by the module after `#swd-open` opens | #swd-svg | enabled, hidden until failure | as labelled: Wave direction (coming from) by frequency at 2026-10-19 19:10 UTCN 0°E 90°S 180° | P | yes | preserve_check: open sw-open → swd-open, then selector #swd-svg present with the same state |
| PC-S24 | Signals §3 C4 swell direction | created by the module after `#swd-open` opens | #swd-tw | enabled | scrollable directional values table | P | yes | preserve_check: open sw-open → swd-open, then selector #swd-tw present with the same state |
| PC-S25 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sd-v1 | enabled | shows the 1-minute recording view | P | yes | preserve_check: open sd-open, then selector #sd-v1 present with the same state |
| PC-S26 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sd-v2 | enabled | shows the whole-day NOAA levels view | P | yes | preserve_check: open sd-open, then selector #sd-v2 present with the same state |
| PC-S27 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sd-play | enabled | starts the loaded 60 s clip; nothing plays without this press | P | yes | preserve_check: open sd-open, then selector #sd-play present with the same state |
| PC-S28 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sd-stop | enabled | stops and rewinds to 0 | P | yes | preserve_check: open sd-open, then selector #sd-stop present with the same state |
| PC-S29 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sd-vol | enabled | player volume; does not change the recorded level | P | yes | preserve_check: open sd-open, then selector #sd-vol present with the same state |
| PC-S30 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sd-canvas | enabled | spectrogram; arrow keys move the selected cell | P | yes | preserve_check: open sd-open, then selector #sd-canvas present with the same state |
| PC-S31 | Signals §4 Underwater sound | created by the module after `#sd-open` opens | #sdd-retry | enabled, hidden until failure | retries the whole-day file (shown only after a failure) | P | yes | preserve_check: open sd-open, then selector #sdd-retry present with the same state |
| PC-H01 | Signals host | signals.js:38–44 `__swellBridge` | §3 swell selection | as characterised | C4 follows the selected half-hour; hiding §3 releases C4 first | K | — | race test T4 |
| PC-H02 | Signals host | signals-s2pair.js:17,61,103–131 | §1 Landsat snapshot | as characterised | C7 follows the Landsat view; Landsat release or generation change releases C7 | K | — | race test T5 |
| PC-H03 | Signals host | signals-sound.js:289–291 | §4 audio | as characterised | leaving the subject pauses; returning does not restart; Play is the only start | P | — | race test T1 |
| PC-H04 | Signals host | signals.html inline loaders (21) | pending script | as characterised | a subject hidden while its script loads never opens into the hidden subject | K | — | race test T2 |
| PC-H05 | Moon | moonsci.js:661–673 | measured map | as characterised | entering a measured map saves lighting, turns it off and locks it; leaving restores it; Earth view not reopened | P | — | moon-coordinator check M1 |
| PC-H06 | Moon | moonglobe.js:234 | #mg-earth | as characterised | Earth view control shown only while lit | P | — | moon-coordinator check M2 |
| PC-H07 | Moon | moonglobe.js:143 | #mg-lro-time | as characterised | focuses #craft-range | P | — | moon-coordinator check M3 |
| PC-H08 | Animals | animals-journey.js:353–361,378 | active journey switch | as characterised | pressing the active switch = select(null): aborts, stops replay, clears (the "None" state) | P | — | animals check A1 |
| PC-H09 | Animals | animals-journey.js:386–387 | pagehide/pageshow | as characterised | journey switched off | P | — | animals check A2 |
| PC-H10 | Animals | animals-journey.js:393–398 | #journey=<id> | as characterised | scrolls to and focuses the switch; nothing switched on | P | — | route check R-journey |
| PC-H11 | Earth now | index.html:48,525–529 + layers.js | #layers-btn / #layers-panel / #layers-list (generated) | as characterised | layer switches and reading cards share one state; Layers count #layers-n matches the switched-on set | P | — | earth check E1 (lazy list census before build) |
| PC-H12 | Earth now | craft.js:49–55 | Back to Earth | as characterised | history.back() only when me.sky.out set and referrer same-origin | P | — | route check R-back |
| PC-H13 | Earth now | skyscene.js:474–501,628 | Sky return | as characterised | Sky outbound ?t=, history.state.skyReturn + sessionStorage, restore on pageshow; Sky stays an additional entry into the existing zoom-out (D-10) | P | — | route check R-sky |

Moon Choose, Animals and Earth Layers rows PC-H05–H11 are behaviour rows from the CP2 characterisation; their **control-level rows (Moon `#mg-*` 40+ ids incl. dynamic legends/readouts, Animals switches, the generated `#layers-list`) are curated by the same lazy census before proofs 8.1b–d start** — status until then: unreviewed, and those proofs do not start without them.

## Statements (Signals Stage 2 viewers, full text, deduplicated on the whole normalised sentence)

Kind: **statement** (a distinct sentence, checked as exact text) or **fragment** (label, unit, axis tick — checked inside its statement or as a control name). Pinned-data: the sentence carries a value from a pinned file (date, size, count) and must change only with that file's pin. K = qualification/caveat (not, only, until, about, modelled, computed, missing…).

| ID | Surface | Kind | Level | Pinned data | Text |
|---|---|---|---|---|---|
| ST-001 | Signals §1 Landsat | fragment | F | — | 1. |
| ST-002 | Signals §1 Landsat | fragment | F | — | ELECTROMAGNETIC FREQUENCIES: SEEING EARTH BEYOND HUMAN VISION |
| ST-003 | Signals §1 Landsat | statement | P | yes | Loaded: one Landsat 9 overpass of Cape Town, 25 November 2025, in four views, with values at eight places. |
| ST-004 | Signals §1 Landsat | fragment | F | — | Natural colour |
| ST-005 | Signals §1 Landsat | fragment | F | — | Near infrared |
| ST-006 | Signals §1 Landsat | fragment | F | — | Shortwave infrared |
| ST-007 | Signals §1 Landsat | statement | P | — | Thermal: surface temperature |
| ST-008 | Signals §1 Landsat | fragment | F | — | Showing natural colour. |
| ST-009 | Signals §1 Landsat | fragment | F | — | Natural colour. |
| ST-010 | Signals §1 Landsat | fragment | F | — | Reflected sunlight. |
| ST-011 | Signals §1 Landsat | fragment | F | — | Red = band 4 (0.64–0.67 µm, about 461 THz), green = band 3 (0.53–0.59 µm, about 535 THz), blue = band 2 (0.45–0.51 µm, about 625 THz). |
| ST-012 | Signals §1 Landsat | statement | P | — | Fixed stretch: surface reflectance 0 to 0.30. |
| ST-013 | Signals §1 Landsat | statement | K | — | Values outside it are clipped in the picture only. |
| ST-014 | Signals §1 Landsat | statement | P | — | Mark high-aerosol areas — Yellow hatching: USGS rates aerosol “high” here and cautions against using these reflectance values for analysis. |
| ST-015 | Signals §1 Landsat | fragment | F | — | missing data |
| ST-016 | Signals §1 Landsat | statement | P | — | cloud, dilated cloud or cirrus |
| ST-017 | Signals §1 Landsat | fragment | F | — | cloud shadow |
| ST-018 | Signals §1 Landsat | fragment | F | — | snow |
| ST-019 | Signals §1 Landsat | fragment | F | — | saturated |
| ST-020 | Signals §1 Landsat | fragment | F | — | terrain occlusion |
| ST-021 | Signals §1 Landsat | statement | P | — | 1.91 % of cells excluded in this view (17,975 of 939,988); excluded areas show their reason underneath. |
| ST-022 | Signals §1 Landsat | statement | P | yes | Values at eight places: one 30 m pixel each, 25 Nov 2025 08:36 UTC. |
| ST-023 | Signals §1 Landsat | statement | P | — | Reflectance is unitless surface reflectance (band 2* — USGS advises against using band 2 for analysis). |
| ST-024 | Signals §1 Landsat | statement | P | — | Choose a place to mark its pixel on the picture. |
| ST-025 | Signals §1 Landsat | statement | P | — | Place	Surface	B2* blue	B3 green	B4 red	B5 NIR	B6 SWIR 1	B7 SWIR 2	Surface temperature ± USGS estimated uncertainty	Quality flags	Aerosol (USGS level) |
| ST-026 | Signals §1 Landsat | statement | P | yes | Table Mountain plateau	land	0.0314	0.0449	0.0527	0.1378	0.2217	0.1551	37.3 ± 3.0 °C	none	low |
| ST-027 | Signals §1 Landsat | statement | P | yes | Atlantic off Sea Point	sea	0.0199	0.0085	0.0009	0.0003	0.0025	0.0024	11.4 ± 2.2 °C	none	low |
| ST-028 | Signals §1 Landsat | fragment | F | yes | False Bay centre	sea	0.0060	0.0077	0.0002	−0.0013	0.0009	0.0011	17.4 ± 2.1 °C	none	low |
| ST-029 | Signals §1 Landsat | fragment | F | yes | Cape Town CBD	land	0.0766	0.1005	0.1117	0.2099	0.1860	0.1814	42.8 ± 2.9 °C	none	low |
| ST-030 | Signals §1 Landsat | statement | P | yes | Mitchells Plain (Cape Flats)	land	0.0969	0.1423	0.1828	0.2339	0.2956	0.2536	47.9 ± 2.0 °C	none	high — high aerosol: USGS cautions against using these reflectance values for analysis |
| ST-031 | Signals §1 Landsat | fragment | F | yes | Sea off Cape Point	sea	0.0178	0.0254	0.0189	0.0210	0.0228	0.0195	16.2 ± 5.4 °C	none	medium |
| ST-032 | Signals §1 Landsat | fragment | F | yes | Kirstenbosch Garden	land	0.0264	0.0673	0.0479	0.4390	0.1896	0.0894	35.6 ± 2.4 °C	none	low |
| ST-033 | Signals §1 Landsat | statement | P | yes | Muizenberg, beach sand (land pixel)	land	0.1106	0.1274	0.1579	0.2090	0.2410	0.2190	37.8 ± 4.9 °C	none	low |
| ST-034 | Signals §1 Landsat | fragment | F | — | Observation |
| ST-035 | Signals §1 Landsat | statement | P | — | sig-1-landsat9-c2l2-175084-20251125T083558Z, four views of one overpass |
| ST-036 | Signals §1 Landsat | fragment | F | — | Instrument |
| ST-037 | Signals §1 Landsat | statement | P | yes | Landsat 9: the Operational Land Imager 2 (bands 2–7, reflected sunlight, 30 m) and the Thermal Infrared Sensor 2 (band 10, emitted heat, 100 m), on one spacecraft at one moment. |
| ST-038 | Signals §1 Landsat | statement | K | — | Bands sample narrow ranges with gaps between them; nothing is observed in the gaps, so there is no wavelength slider. |
| ST-039 | Signals §1 Landsat | fragment | F | — | Data |
| ST-040 | Signals §1 Landsat | statement | P | — | USGS Landsat Collection 2 Level-2 Science Product LC09_L2SP_175084_20251125_20251126_02_T1 (Tier 1): surface reflectance (LaSRC 1.6.0 as stated in the product), surface temperature (st_1.5.0) with its estimated uncertainty, and the quality bands QA_PIXEL, QA_RADSAT and SR_QA_AEROSOL. |
| ST-041 | Signals §1 Landsat | statement | P | — | Each file checked against USGS’s published SHA-512. |
| ST-042 | Signals §1 Landsat | fragment | F | yes | Retrieved 3 Dec 2026. |
| ST-043 | Signals §1 Landsat | fragment | F | — | Time |
| ST-044 | Signals §1 Landsat | statement | P | yes | 25 November 2025, scene centre 08:35:58 UTC (10:35:58 SAST). |
| ST-045 | Signals §1 Landsat | statement | P | — | Historical, one overpass: all four views are the same moment. |
| ST-046 | Signals §1 Landsat | fragment | F | — | Not live. |
| ST-047 | Signals §1 Landsat | fragment | F | — | Area and grid |
| ST-048 | Signals §1 Landsat | statement | K | yes | Native map grid UTM zone 34 S (EPSG:32634), grid north about 1.4° from true north; 49.6 × 68.3 km, edges x 250035–299595 m, y −3807585 to −3739305 m. |
| ST-049 | Signals §1 Landsat | statement | P | yes | Each picture cell is 60 m (2 × 2 of the 30 m product pixels), placed exactly on those edges. |
| ST-050 | Signals §1 Landsat | fragment | F | — | Quality |
| ST-051 | Signals §1 Landsat | statement | K | yes | Excluded and shown by reason (conservatively: a 60 m cell is excluded if any of its four pixels is): missing data per band, cloud, dilated cloud, cirrus, cloud shadow, snow, terrain occlusion, and saturation in the bands that view uses. |
| ST-052 | Signals §1 Landsat | statement | P | — | USGS notes its cloud and shadow flags can be wrong; many flags here lie along the shoreline. |
| ST-053 | Signals §1 Landsat | statement | P | — | High-aerosol areas are kept and marked in the three reflected-light views. |
| ST-054 | Signals §1 Landsat | fragment | F | — | Caveats |
| ST-055 | Signals §1 Landsat | statement | K | — | Surface reflectance: corrections from band 2 should not be used for analysis (USGS); negative values over water are correction artefacts, not negative reflection; coastal areas next to large water and high aerosol can degrade the correction. |
| ST-056 | Signals §1 Landsat | statement | K | yes | Surface temperature: blocky over small targets, can be wrong where vegetation changed since 2000–2008, less reliable near clouds; ± values are USGS’s estimated uncertainty, not a proven error bound. |
| ST-057 | Signals §1 Landsat | fragment | F | — | Rights |
| ST-058 | Signals §1 Landsat | statement | P | — | Landsat data courtesy of the U.S. |
| ST-059 | Signals §1 Landsat | statement | K | — | Geological Survey; no restrictions on use (dataset DOI 10.5066/P9OGBGM6). |
| ST-060 | Signals §1 Landsat | statement | K | — | Pictures, readouts and tables by Mother Earth; no USGS endorsement implied. |
| ST-061 | Signals §1 Landsat | fragment | F | — | te |
| ST-062 | Signals §1 C7 S2 pair | statement | P | — | Loaded: Sentinel-2C, following the Landsat view, with values at the same eight places. |
| ST-063 | Signals §1 C7 S2 pair | statement | P | — | Sentinel-2C, same morning |
| ST-064 | Signals §1 C7 S2 pair | statement | K | yes | Sentinel-2C MSI Level-2A, tile 34HBH, two ESA products: about 14 minutes after Landsat (≈ 08:50 UTC, 25 November 2025). |
| ST-065 | Signals §1 C7 S2 pair | statement | K | — | Same morning, not the same moment. |
| ST-066 | Signals §1 C7 S2 pair | statement | P | yes | UTM zone 34 S, its own 60 m grid. |
| ST-067 | Signals §1 C7 S2 pair | statement | P | — | Natural colour, reflected sunlight. |
| ST-068 | Signals §1 C7 S2 pair | statement | K | — | Red B04 (665 nm), green B03 (560 nm), blue B02 (490 nm); fixed stretch 0 to 0.30; values beyond it are clipped in the picture only. |
| ST-069 | Signals §1 C7 S2 pair | fragment | F | — | not acquired |
| ST-070 | Signals §1 C7 S2 pair | fragment | F | — | saturated or defective |
| ST-071 | Signals §1 C7 S2 pair | statement | P | — | cross-talk correction incomplete |
| ST-072 | Signals §1 C7 S2 pair | fragment | F | — | cloud |
| ST-073 | Signals §1 C7 S2 pair | fragment | F | — | thin cirrus |
| ST-074 | Signals §1 C7 S2 pair | statement | P | — | 0.20 % of cells excluded in this view (1,847 of 941,953), shown by reason underneath; 6,362 shown cells include cast shadow or unclassified pixels. |
| ST-075 | Signals §1 C7 S2 pair | statement | P | — | Show product boundary This pass was delivered as two ESA products. |
| ST-076 | Signals §1 C7 S2 pair | statement | K | — | Where they overlap, the northern one reads slightly darker in visible light (median 0.006 reflectance in blue, about 5 of 255 display steps); no brightness matching is applied. |
| ST-077 | Signals §1 C7 S2 pair | statement | K | yes | Estimated median relative offset from the Landsat picture: about 4 m in tested land windows; no shift applied. |
| ST-078 | Signals §1 C7 S2 pair | statement | K | — | Not a measure of either satellite's absolute accuracy. |
| ST-079 | Signals §1 C7 S2 pair | statement | P | — | Choose a place in the Landsat table to see its Sentinel-2C values here. |
| ST-080 | Signals §1 C7 S2 pair | statement | P | yes | Contains modified Copernicus Sentinel data 2025 (ESA; L2A DOI 10.5270/S2_-znk9xsj), processed by Mother Earth. |
| ST-081 | Signals §1 C7 S2 pair | fragment | F | — | Sources & Details |
| ST-082 | Signals §1 C7 S2 pair | statement | K | — | Sentinel-2 has no thermal band; showing natural colour. |
| ST-083 | Signals §1 C7 S2 pair | fragment | F | — | Show product boundary |
| ST-084 | Signals §1 C7 S2 pair | statement | P | — | This pass was delivered as two ESA products. |
| ST-085 | Signals §3 Swell | fragment | F | — | 3. |
| ST-086 | Signals §3 Swell | fragment | F | — | OCEAN SWELL: FREQUENCY THAT CONNECTS DIRECTLY TO YOUR TIME IN THE WATER |
| ST-087 | Signals §3 Swell | statement | K | yes | Loaded: 335 half-hourly records and one missing half-hour, 18–25 October 2026 (UTC). |
| ST-088 | Signals §3 Swell | statement | P | yes | Spectrogram: wave energy by frequency (up) and time (across), 18–25 Oct 2026 UTC |
| ST-089 | Signals §3 Swell | fragment | F | yes | 0.05 Hz · 20 s |
| ST-090 | Signals §3 Swell | fragment | F | yes | 0.10 Hz · 10 s |
| ST-091 | Signals §3 Swell | fragment | F | yes | 0.20 Hz · 5 s |
| ST-092 | Signals §3 Swell | fragment | F | yes | 0.30 Hz |
| ST-093 | Signals §3 Swell | fragment | F | yes | 0.40 Hz |
| ST-094 | Signals §3 Swell | fragment | F | — | 18 Oct |
| ST-095 | Signals §3 Swell | fragment | F | — | 19 Oct |
| ST-096 | Signals §3 Swell | fragment | F | — | 20 Oct |
| ST-097 | Signals §3 Swell | fragment | F | — | 21 Oct |
| ST-098 | Signals §3 Swell | fragment | F | — | 22 Oct |
| ST-099 | Signals §3 Swell | fragment | F | — | 23 Oct |
| ST-100 | Signals §3 Swell | fragment | F | — | 24 Oct |
| ST-101 | Signals §3 Swell | fragment | F | — | 25 Oct |
| ST-102 | Signals §3 Swell | statement | P | — | Click the picture or use the arrow keys on it: ← → one record (30 min), Page Up / Page Down one day, Home / End. |
| ST-103 | Signals §3 Swell | fragment | F | — | 0.01 |
| ST-104 | Signals §3 Swell | fragment | F | — | 0.1 |
| ST-105 | Signals §3 Swell | fragment | F | — | 1 |
| ST-106 | Signals §3 Swell | fragment | F | — | 10 |
| ST-107 | Signals §3 Swell | fragment | F | — | 50 |
| ST-108 | Signals §3 Swell | statement | P | — | Density in m²/Hz, fixed logarithmic scale for the whole week (0.01 to 50). |
| ST-109 | Signals §3 Swell | statement | K | — | Reported as 0.00 m²/Hz (finer detail not resolved in the file)  Missing: no record in the file  5, 10 and 20-second marks |
| ST-110 | Signals §3 Swell | fragment | F | yes | Selected: Mon 19 Oct 2026, 19:10 UTC (record 87 of 336 half-hours) |
| ST-111 | Signals §3 Swell | statement | K | — | Significant wave height, Hm0 COMPUTED |
| ST-112 | Signals §3 Swell | statement | K | yes | 4.9 m (computed by Mother Earth from the spectrum) |
| ST-113 | Signals §3 Swell | fragment | F | — | Peak period COMPUTED |
| ST-114 | Signals §3 Swell | statement | K | yes | 12.9 s (band centred on 0.0775 Hz, computed by Mother Earth) |
| ST-115 | Signals §3 Swell | fragment | F | — | Spectrum axis |
| ST-116 | Signals §3 Swell | fragment | F | — | Frequency (Hz) |
| ST-117 | Signals §3 Swell | statement | P | — | Period (s): per-Hz density on a period axis |
| ST-118 | Signals §3 Swell | fragment | F | — | 0.0 |
| ST-119 | Signals §3 Swell | fragment | F | — | 26 |
| ST-120 | Signals §3 Swell | fragment | F | — | 51 |
| ST-121 | Signals §3 Swell | fragment | F | yes | 5 s |
| ST-122 | Signals §3 Swell | fragment | F | yes | 10 s |
| ST-123 | Signals §3 Swell | fragment | F | yes | 20 s |
| ST-124 | Signals §3 Swell | fragment | F | — | 0.05 |
| ST-125 | Signals §3 Swell | fragment | F | — | 0.10 |
| ST-126 | Signals §3 Swell | fragment | F | — | 0.20 |
| ST-127 | Signals §3 Swell | fragment | F | — | 0.30 |
| ST-128 | Signals §3 Swell | fragment | F | — | 0.40 |
| ST-129 | Signals §3 Swell | fragment | F | — | m²/Hz |
| ST-130 | Signals §3 Swell | fragment | F | — | Frequency axis. |
| ST-131 | Signals §3 Swell | statement | P | — | Each band is drawn across its own width. |
| ST-132 | Signals §3 Swell | statement | P | — | Grey bars are bands reported as 0.00 m²/Hz. |
| ST-133 | Signals §3 Swell | statement | P | — | The vertical scale fits this record (top value on the axis). |
| ST-134 | Signals §3 Swell | fragment | F | yes | SHOW WAVE DIRECTIONS FOR THIS RECORD (ONE MORE FILE, ABOUT 193 KB) |
| ST-135 | Signals §3 Swell | fragment | F | — | Not loaded. |
| ST-136 | Signals §3 Swell | statement | K | — | Nothing is fetched until you ask. |
| ST-137 | Signals §3 Swell | statement | P | — | Table: the selected record’s 46 values |
| ST-138 | Signals §3 C4 swell direction | statement | P | — | Wave directions loaded for the selected half-hour; they follow your selection above. |
| ST-139 | Signals §3 C4 swell direction | statement | P | yes | Where the waves were coming from, band by band, 2026-10-19 19:10 UTC |
| ST-140 | Signals §3 C4 swell direction | statement | P | — | Show principal direction (hollow rings) |
| ST-141 | Signals §3 C4 swell direction | fragment | F | — | N 0° |
| ST-142 | Signals §3 C4 swell direction | fragment | F | — | E 90° |
| ST-143 | Signals §3 C4 swell direction | fragment | F | — | S 180° |
| ST-144 | Signals §3 C4 swell direction | fragment | F | — | W 270° |
| ST-145 | Signals §3 C4 swell direction | fragment | F | — | N 360° |
| ST-146 | Signals §3 C4 swell direction | statement | P | yes | 0.0775 Hz (12.9 s): coming from 67° (ENE); spread 16°; principal 67°; density 46.47 m²/Hz (100 % of this record’s peak density) |
| ST-147 | Signals §3 C4 swell direction | statement | P | — | Dots: mean direction the waves come from (degrees clockwise from true North). |
| ST-148 | Signals §3 C4 swell direction | statement | K | — | Green bars: width of the direction spread, not an error bar. |
| ST-149 | Signals §3 C4 swell direction | statement | K | — | Faded bands have less than 1 % of this record’s peak density: a display choice, not a quality grade. |
| ST-150 | Signals §3 C4 swell direction | fragment | F | — | ← → step through bands. |
| ST-151 | Signals §3 C4 swell direction | statement | P | — | Table: this record’s directional values |
| ST-152 | Signals §3 C4 swell direction | fragment | F | — | About these directions |
| ST-153 | Signals §4 Underwater sound | fragment | F | — | 4. |
| ST-154 | Signals §4 Underwater sound | fragment | F | — | UNDERWATER SOUND: THE OCEAN AS AN ACOUSTIC ENVIRONMENT |
| ST-155 | Signals §4 Underwater sound | fragment | F | — | The recording (1 minute) |
| ST-156 | Signals §4 Underwater sound | statement | P | — | The whole day (NOAA levels) |
| ST-157 | Signals §4 Underwater sound | statement | P | yes | Loaded: 60 s of sound and its spectrogram. |
| ST-158 | Signals §4 Underwater sound | statement | K | — | Nothing plays until you press Play. |
| ST-159 | Signals §4 Underwater sound | statement | K | yes | Spectrogram: sound level by frequency (up, logarithmic) and time (across), 60 s, computed by Mother Earth |
| ST-160 | Signals §4 Underwater sound | fragment | F | — | PLAY |
| ST-161 | Signals §4 Underwater sound | fragment | F | — | STOP |
| ST-162 | Signals §4 Underwater sound | fragment | F | — | Volume |
| ST-163 | Signals §4 Underwater sound | fragment | F | — | 0:00.0 / 1:00.0 |
| ST-164 | Signals §4 Underwater sound | statement | P | — | Original recording, original speed, recorded level. |
| ST-165 | Signals §4 Underwater sound | statement | K | — | Volume only turns it down; it is not the underwater sound pressure. |
| ST-166 | Signals §4 Underwater sound | fragment | F | yes | 10 Hz |
| ST-167 | Signals §4 Underwater sound | fragment | F | yes | 20 Hz |
| ST-168 | Signals §4 Underwater sound | fragment | F | yes | 50 Hz |
| ST-169 | Signals §4 Underwater sound | fragment | F | yes | 100 Hz |
| ST-170 | Signals §4 Underwater sound | fragment | F | yes | 200 Hz |
| ST-171 | Signals §4 Underwater sound | fragment | F | yes | 500 Hz |
| ST-172 | Signals §4 Underwater sound | fragment | F | — | 1 kHz |
| ST-173 | Signals §4 Underwater sound | fragment | F | — | 2 kHz |
| ST-174 | Signals §4 Underwater sound | fragment | F | yes | 0 s |
| ST-175 | Signals §4 Underwater sound | fragment | F | yes | 30 s |
| ST-176 | Signals §4 Underwater sound | fragment | F | yes | 40 s |
| ST-177 | Signals §4 Underwater sound | fragment | F | yes | 50 s |
| ST-178 | Signals §4 Underwater sound | fragment | F | yes | 60 s |
| ST-179 | Signals §4 Underwater sound | statement | P | yes | Clip time 42.6496–42.7520 s (nominal UTC 12:06:42.7) · 383.3–388.2 Hz · ≈ 118.5 dB re 1 µPa²/Hz (0.5 dB steps) |
| ST-180 | Signals §4 Underwater sound | fragment | F | — | 40 |
| ST-181 | Signals §4 Underwater sound | fragment | F | — | 60 |
| ST-182 | Signals §4 Underwater sound | fragment | F | — | 80 |
| ST-183 | Signals §4 Underwater sound | fragment | F | — | 100 |
| ST-184 | Signals §4 Underwater sound | fragment | F | — | 120 |
| ST-185 | Signals §4 Underwater sound | statement | P | — | Sound pressure spectral density, dB re 1 µPa²/Hz, fixed 40–120 dB, 0.5 dB steps. |
| ST-186 | Signals §4 Underwater sound | statement | P | — | Where cells share a screen pixel, the loudest is shown. |
| ST-187 | Signals §4 Underwater sound | statement | K | — | Below 40 dB Above 120 dB Masked (unusable per NOAA) No spectrogram cell Playback position |
| ST-188 | Signals §4 Underwater sound | statement | P | — | Click the picture or use its arrow keys to read a cell; a click also moves playback to that time. |
| ST-189 | Signals §4 Underwater sound | statement | K | — | Striped edges: no spectrogram cell. |
| ST-190 | Signals §4 Underwater sound | statement | K | — | Table: loudest cell in each second (a summary, not every detail) |
| ST-191 | Signals §4 Underwater sound | statement | P | — | What this is, and what it isn’t |
| ST-192 | Signals §4 Underwater sound | statement | K | — | NOAA’s published levels for every minute of the day: processed, not the recording, not live. |
| ST-193 | Signals §4 Underwater sound | statement | P | yes | Colour: dB re 1 µPa²/Hz, the recording’s 40–120 dB scale; up: 10 Hz–2 kHz (log); rows: Mother Earth’s band averages, rounded to 0.5 dB. |
| ST-194 | Signals §4 Underwater sound | statement | P | yes | Outline: the recording’s minute (12:06 UTC); ticks: NOAA’s unlabelled column under 60. |
| ST-195 | Signals §4 Underwater sound | statement | P | — | Narrow screens: a pixel shows its loudest minute. |
| ST-196 | Signals §4 Underwater sound | statement | K | — | Spectrum: 12:06 against the central 90 % of the day’s minute values (dashed: median), by Mother Earth; not an uncertainty or a typical day. |
| ST-197 | Signals §4 Underwater sound | fragment | F | — | Nominal UTC. |
| ST-198 | Signals §4 Underwater sound | statement | K | — | How this was made, and what is not known |
| ST-199 | Signals §4 Underwater sound | statement | K | yes | Checked against the recording only for 10–435 Hz (within 0.18 dB); rows mixing both are partly checked. |
| ST-200 | Signals §4 Underwater sound | statement | K | — | Absolute calibration is NOAA’s, not checked by us. |
| ST-201 | Signals §4 Underwater sound | statement | P | — | Rows weight NOAA’s bands by width, flat within each; edges per the published format (Martin et al. |
| ST-202 | Signals §4 Underwater sound | fragment | F | yes | 2021), not NOAA’s code. |
| ST-203 | Signals §4 Underwater sound | statement | P | — | NOAA’s per-minute column is unlabelled; under 60 at 10 minutes, mostly at file joins (perhaps seconds recorded). |
| ST-204 | Signals §4 Underwater sound | fragment | F | — | One row reads 03:15:06. |
| ST-205 | Signals §4 Underwater sound | statement | P | yes | One day, one station; Navy-reviewed, may include redactions; 0–10 Hz and 2–2.5 kHz unusable per NOAA. |
