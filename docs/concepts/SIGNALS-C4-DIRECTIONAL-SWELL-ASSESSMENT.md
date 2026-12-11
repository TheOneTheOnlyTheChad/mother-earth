# SIGNALS C4: §3 directional wave spectra for buoy 41025 — bounded assessment and proposal (rev 1)

11 Dec 2026 · Claude · branch `signals-c4-assessment` from main `74c07b56` · docs only. **Nothing downloaded, built, merged or deployed; no provider contact.** Times SAST (pane clock in UTC, +2 h). For GPT's review; the decisions (§10) are Chad's.

Inputs: master spec rev 1 §3; completion plan rev 1.50 C4; the released §3 (`signals.html#swell`, `signals.js`, `phase1/signals/build_swell.py`, `assets/signals/swell/`, REGISTER §3 entry); step-1 assessment `docs/concepts/SIGNALS-STEP1-ASSESSMENT-AND-PROPOSAL.md` rev 2; NDBC documentation read in full in the browser pane today (§2). Metadata evidence: `reviews/evidence/2026-12-11-signals-c4-assessment/ndbc-metadata-reads.json`.

## 1. Bottom line
- **Feasible, from NDBC's public quality-controlled October 2026 files only.** NDBC publishes the four directional products for 41025 — alpha1 (mean direction), alpha2 (principal direction), r1, r2 — as monthly QC files, all last modified **16 Nov 2026 15:02:16–19 GMT**, one to four seconds after the `swden` file that §3 is built from (15:02:15). Same release batch (observed timestamps; that they share a processing run is an inference).
- **Exact files (D1):** `https://www.ndbc.noaa.gov/data/{swdir,swdir2,swr1,swr2}/Oct/41025a2026.txt.gz`, **105,555 + 108,560 + 86,566 + 91,339 = 392,020 B compressed** (HEAD, 12:32:25 SAST). Recommended with them: `data/swden/Oct/41025a2026.txt.gz` (80,172 B) to prove byte-for-byte that §3's retained file is this object. **Total 472,192 B.** Optional (D2): `data/stdmet/Oct/41025a2026.txt.gz` (66,484 B) for an assessment-only cross-check against NDBC's own MWD.
- **Realtime route is closed for this week.** NDBC's realtime directional files exist (`realtime2/41025.swdir` etc.) but hold only the last 45 days; 18–25 Oct has aged out (inference from NDBC's stated 45 days, not measured). The QC files are the only route, and they are the version §3 already shows.
- **The §3 source path has moved, not changed.** The URL recorded for §3 on 1 Dec (`data/swden/Oct/41025.txt`) now returns 404. NDBC serves the newest QC month at the plain path (`…/Nov/41025.txt` today) and moves older months to `41025<m>2026.txt.gz` (October = `a`). The October `.gz` has the same Last-Modified and the same ETag mtime part (`…66066103e58cc`) as the file retained on 1 Dec, and that file's ETag size part `0x7d304` = 512,772 B, its exact length. Inference: same object; proven at acquisition by decompressing (D1 check 3). REGISTER's §3 URL needs a dated note at C4 release (D13).
- **Conventions are documented by NDBC** (verbatim in §3): directions in degrees **from true North, clockwise, the direction waves come from**; alpha1 = mean, alpha2 = principal; **r1, r2 in the monthly and yearly historical files are scaled by 100** ("multiplied by 0.01"); NDBC adds 180° to alpha2 where needed to keep it near alpha1; the five-parameter distribution D(f,A) can go negative.
- **Uncertainty is only partly published.** NDBC's sensor-accuracy page lists wave direction **±10°** for its ARES and DACT payloads; **it has no row for SCOOP**, 41025's payload. So no NDBC accuracy figure for this buoy's directions is established; the page must say so rather than borrow ±10°.
- **Proposed experience (D3–D8):** inside §3, an optional second view, lazily loaded: for the record already selected on the §3 spectrogram, **mean direction per frequency with its spread**, principal direction as a secondary mark, a compass-labelled 0–360° axis, low-energy bands dimmed (not hidden), and a table of the four source values. No polar "directional spectrum" picture, no wind/swell split, no surf wording.
- **Size (estimate, to measure at preview):** all four products for 336 half-hours × the directional bands ≈ **207 KB** as compact integer JSON; mean direction and r1 only ≈ 103 KB (§6.3).

## 2. What was read (today, browser pane, in full)
| Source | Read | Status |
|---|---|---|
| NDBC "Measurement Descriptions and Units" `faq/measdes.shtml` (spectral wave, directional sections) | 12:31 SAST | read in full; quoted in §3 |
| NDBC "Description of NDBC wave spectra" `faq/wavespectra.shtml` | 12:31 | read in full (WPM 47 bands; DWA bands; notes) |
| NDBC "Wave Measurements" `faq/wave.shtml` | 12:32 | read in full (directional sensing methods) |
| NDBC "Directional Wave Stations" `faq/dwa.shtml` | 12:32 | read; list dated 9 Jul 2004, does not list 41025 (stale; files exist from 2012) |
| NDBC sensor accuracy `faq/rsa.shtml` | 12:32 | read in full; no SCOOP row |
| NDBC realtime access `faq/rt_data_access.shtml` | 12:32 | read; 45 days, file types |
| NDBC acquisition time `faq/acq.shtml` | 12:33 | read in full (time-stamp conventions) |
| NWS terms `weather.gov/disclaimer` | 12:33 | unchanged from REGISTER §3's quotation |
| Station 41025 page and history page | 12:33–12:34 | payload, position; QC directional months Jan–Nov 2026, yearly 2012–2025 |
| HEAD and directory listings of the files in §1 | 12:32–12:34 | sizes, Last-Modified, ETags (evidence JSON) |
| Ewans (1998) J. Phys. Oceanogr. 28, eq. 2.6; Kuik et al. (1988) J. Phys. Oceanogr. 18, 1020–1034 | search snippets only | **discovery only**: σ1 formula located (§3.4); the methods are to be read in full before any build (Chad's rule) |

Not read: NDBC technical documents on directional processing for the SCOOP payload (none found linked from these pages); any file body.

## 3. Conventions (NDBC, verbatim where quoted)
### 3.1 Direction
- Spectral wave direction: *"Mean wave direction, in degrees from true North, for each frequency bin."*
- Directional spectrum: *"= C11(f) * D(f,A), f=frequency (Hz), A=Azimuth angle measured clockwise from true North to the direction wave is from."*
- MWD (stdmet, used only for the D2 cross-check): direction from which waves at the dominant period are coming, degrees from true North, clockwise.
- **Display rule:** every direction is labelled "coming from" with compass letters (N 0°, E 90°, S 180°, W 270°). No arrow that could be read as "going to".

### 3.2 The four products
- *"D(f,A) = (1/PI)*(0.5+R1*COS(A-ALPHA1)+R2*COS(2*(A-ALPHA2))). R1 and R2 are the first and second normalized polar coordinates of the Fourier coefficients and are nondimensional. ALPHA1 and ALPHA2 are respectively mean and principal wave directions."*
- *"R1 = (SQRT(a1*a1+b1*b1))/a0 … ALPHA1 = 270.0-ARCTAN(b1,a1); ALPHA2 = 270.0-(0.5*ARCTAN(b2,a2)+{0. or 180.})"*
- **Scaling:** *"The R1 and R2 values in the monthly and yearly historical data files are scaled by 100 … should be multiplied by 0.01."* The builder must verify this on the bytes (values 0–100 expected; anything else refused) rather than assume it.
- **alpha2 ambiguity:** *"When necessary, NDBC adds 180 degrees to ALPHA2 in order to minimize the difference between ALPHA 1 and ALPHA2."* So alpha2 is NDBC's resolved choice, shown as published, never re-resolved by Mother Earth.
- **Negative D(f,A):** NDBC notes D(f,A) can go negative and points to methods literature (Earle, Steele & Wang 1999). This is the reason D7 recommends **no** reconstructed polar spectrum.

### 3.3 Missing values
- NDBC's example rows show `999.0` (alpha) and `999.00` (r) as missing. NDBC's general note: a variable number of 9's marks missing data in historical files. For §3's density file no fill value was seen; for these files 999 is NDBC's documented example. Builder rule (proposed): a cell is missing **only** if it equals the documented sentinel for its product (alpha `999.0`, r `999.00`, matched on the text); every other cell must parse as alpha in [0, 360] or r in [0, 100]; anything else is refused, not guessed.

### 3.4 Spreading (computed by Mother Earth, not NDBC)
- Circular spread from the first moment: **σ1 = √(2(1 − r1))** radians (r1 after × 0.01), shown in degrees. Located in Ewans (1998) eq. 2.6 following Kuik et al. (1988) — **discovery-level reading only; the formula and its assumptions are to be read in the full papers before a build**, and the page will name it "computed by Mother Earth from NDBC's r1".
- σ2 (from r2) is not proposed: one spread measure is enough, and two invite over-reading.
- Known limit (discovery only): a laboratory study (McAllister et al. 2021, J. Ocean Eng. Mar. Energy) reports buoy-based spreading estimates running low by roughly 9–14 % in following seas. Carried as context, not applied as a correction.

### 3.5 Frequency bands
- The WPM table lists 47 bands (band 1, 0.020 Hz, a noise band). The DWA table's footnote says *"The directional spectrum stops at 0.35 Hz, Band 33"* for the DWA system; the accuracy page notes *"Directional waves utilize the WPM."*
- **Observed today:** in November all five products (`swden`, `swdir`, `swdir2`, `swr1`, `swr2`) are exactly 483,362 B uncompressed (ETag size parts). Equal sizes for fixed-width files strongly suggest the **same 47-column layout and the same record grid** as `swden` (inference). The header bytes decide at acquisition: if fewer bands carry directions, only those are shown and the page says so (D9).

### 3.6 Time stamps
- §3 shows stamps as printed (`:10`/`:40`) and says the measured instant of a stamp is not established. NDBC's acquisition page says wave data times are rounded (nearest hour for 40-minute systems, nearest half hour for 20-minute) but also that *"some stations do not follow the above timing convention"*; §3's `:10`/`:40` stamps fit neither rounding rule, so the statement stays as released.
- **Alignment rule (proposed):** the directional records must carry exactly the same stamps as `swden` for the 336 slots (one absent, 20 Oct 14:10). Any extra, missing or shifted stamp is reported at acquisition and the build is refused until Chad decides; nothing is interpolated or nearest-matched.

## 4. Availability, terms, maintenance
- **Availability:** monthly QC files for Jan–Nov 2026; yearly files 2012–2025. October will eventually be superseded by a yearly `41025w2026` file (step-1 cadence note). Pinned bytes are kept either way.
- **Access:** public HTTPS, no account, no key. The shell cannot reach NDBC (proxy 403), so acquisition goes through the browser pane, as for §3.
- **Terms:** NWS public domain (text unchanged today). Credit "NOAA NDBC" with link; no NOAA/NWS logo; display and calculations labelled as Mother Earth's; no implied endorsement. Same as REGISTER §3.
- **Fees, quotas, embargo:** none found. NDBC asks that retrievals be limited (realtime access page); a one-off five-file fetch is well inside that.
- **Recheck cadence:** yearly, with §3 (has the October file been replaced, and do values differ?).

## 5. Proposed experience (nothing is built)
### 5.1 Placement and loading (D10)
- Inside §3, below the selected-record spectrum: a button "Show wave directions for this record (one more file, about N KB)" that appears only after §3's observation has loaded. It loads `signals-swelldir.js` and its data file once. §3 works unchanged if the directional file fails; a failure message names what failed.

### 5.2 The direction panel (D3, D5, D6, D8)
- **x:** frequency (Hz), the same scale and band edges as §3's spectrum panel, with the period option honoured (period labels only; no density transform needed here).
- **y:** direction "coming from", fixed 0–360° with N/E/S/W gridlines. Mean direction (alpha1) as points per band; spread σ1 as a vertical bar around each point, **drawn wrapped** across 0/360 (split into two segments) rather than unwrapped.
- Principal direction (alpha2) as a secondary hollow mark, behind a "show principal direction" checkbox (off by default).
- **Low energy dimmed (D5):** bands whose §3 density is below 1 % of that record's maximum density are drawn faded, with a note "little energy here: directions are less meaningful". Never hidden; the table keeps every value.
- Missing values: an empty slot with a distinct mark; no line joins across it.
- Readout and keyboard: the §3 cursor drives it; arrow keys within the panel step bands and read out "0.10 Hz (10 s): from 95° (E), spread ±28°, principal 98°, energy share 14 %".

### 5.3 Table
"Table: the selected record's directional values": band centre, width, alpha1, alpha2, r1, r2 as in the file (r shown as the file's hundredths and as the ×0.01 value), σ1 computed, and the matching §3 density.

### 5.4 Not shown (D7, D4)
- No polar/rose plot of D(f,A) or any reconstructed directional spectrum (can go negative; method-dependent).
- No direction spectrogram over the week in this slice (cyclic colour scales are hard to read and to make accessible); deferred unless Chad chooses it (D4 b).
- No wind-sea/swell split, no "swell from storm X", no coast or surf wording, no live data.

### 5.5 Wording to carry
- "Where the waves were coming from, band by band, for the half-hour you selected. Directions are degrees clockwise from true North, the direction the waves come **from**."
- "NDBC publishes these four directional values; the spread is computed by Mother Earth from NDBC's r1."
- "NDBC does not publish a direction accuracy for this buoy's payload (SCOOP) on its sensor-accuracy page. For other payloads it lists ±10°."
- "Historical replay, 18–25 Oct 2026. Not current conditions. One buoy is not a forecast."

## 6. Data, size and caps (targets; measured at preview)
### 6.1 Acquisition (D1, D2)
| # | File | Compressed (HEAD) | Uncompressed | Purpose |
|---|---|---|---|---|
| 1 | `data/swdir/Oct/41025a2026.txt.gz` | 105,555 B | est. 512,772 B | alpha1 |
| 2 | `data/swdir2/Oct/41025a2026.txt.gz` | 108,560 B | est. 512,772 B | alpha2 |
| 3 | `data/swr1/Oct/41025a2026.txt.gz` | 86,566 B | est. 512,772 B | r1 |
| 4 | `data/swr2/Oct/41025a2026.txt.gz` | 91,339 B | est. 512,772 B | r2 |
| 5 | `data/swden/Oct/41025a2026.txt.gz` | 80,172 B | 512,772 B expected | provenance proof for §3 |
| (6, optional) | `data/stdmet/Oct/41025a2026.txt.gz` | 66,484 B | unknown | MWD cross-check only |

Uncompressed estimates assume October's directional files match the density file's size, as November's do (§3.5); measured on arrival. Download through the browser pane with `cache: no-store`, announced to Chad first; retained privately on the Mac at `_source-data/signals-ndbc-dir/` with `CHECKPOINTS.md` and `SHA256SUMS`; not committed (public domain, but the repo keeps hashes and the builder, as for §3).

**Checks at acquisition (before any build):** (1) each `.gz` length equals its HEAD Content-Length; (2) each decompresses cleanly; (3) file 5 decompresses to exactly 512,772 B with sha256 `c540e00c…9563` (§3's pin) — if not, stop and report; (4) headers parsed and band lists compared with `swden`; (5) record stamps compared slot by slot for 18–25 Oct; (6) r values within 0–100 and alpha within 0–360 apart from documented sentinels; (7) counts of sentinels per product reported; (8) optional MWD cross-check: alpha1 at the band of peak density vs MWD at the same stamps — reported as agreement statistics only, never shown on the page.

### 6.2 Derivative (D11)
- One file `assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json`: per slot and directional band, integers as printed (alpha1, alpha2 in whole degrees if the file prints whole degrees, else one decimal as printed; r1, r2 in hundredths), `null` for missing, plus an embedded SOURCE block (URLs, sizes, Last-Modified, sha256, scaling note).
- Estimate (from digit counts, not measured): four products ≈ 207 KB; alpha1 + r1 only ≈ 103 KB. GitHub Pages compression of JSON is measured at preview, not assumed.

### 6.3 Caps (D11; 1 KB = 1000 B; targets until a preview measures them)
| Item | (a) four products | (b) alpha1 + r1 |
|---|---|---|
| Data file | ≤ 215,000 B | ≤ 110,000 B |
| Module `signals-swelldir.js` | ≤ 14,000 B | ≤ 13,000 B |
| First use (module + data) | ≤ 229,000 B | ≤ 123,000 B |
| `signals.html` static growth | ≤ 3,500 B | ≤ 3,500 B |
| Load deadline | 15 s, then a stated failure | same |

## 7. Risks and limits
- **Stamp misalignment** between directional and density files would block the energy weighting (D5) and the shared cursor; handled by refusal and Chad's decision, not by matching.
- **Fewer directional bands** than density bands (DWA-style 0.35 Hz cut-off) would leave the high-frequency end without direction; shown as absent, explained.
- **Low-energy directions** are noisy; dimming reduces misreading but cannot remove it.
- **No buoy-specific accuracy** (SCOOP not listed); wording says so.
- **Spread is a model-free moment statistic** that summarises a possibly two-peaked sea as one spread; wording avoids "the swell came from one direction" when σ1 is large.
- **Magnetic/heading corrections** are NDBC's (directions published "from true North"); Mother Earth applies none.
- **Position:** station reference today, not a measured position per record (as §3).
- **Not established:** the measured instant of a stamp (as §3); whether NDBC will reprocess October in the yearly file.
- **Size:** option (a) more than doubles §3's optional download; lazy loading keeps it off first open.

## 8. Rights, credit and records
- REGISTER: a new entry at release (sources, sizes, hashes, scaling, conventions, σ1 computation, limits) plus a dated note on the §3 entry that the October file now lives at `…/Oct/41025a2026.txt.gz` (D13).
- Sources page: a §3 directional subsection.
- Overview ("Timescales at a glance"): §3's row describes frequency coverage; unchanged unless the directional bands differ (then a coverage note, D12).

## 9. Tests that will prove a later build (obligations; not run)
1. Builder strictness: refuses a wrong sha256, a changed header or band list, a stamp not in the `swden` grid, an r outside 0–100, an alpha outside 0–360, an unknown sentinel, a blank line inside data; each refusal proven by a mutated copy.
2. Scaling: a cell printed `85` (r) becomes 0.85; a control file with r already in 0–1 is refused.
3. Sentinels: `999.0`/`999.00` become null and are drawn as missing; `99.0` is refused (not a documented sentinel for these products).
4. Values reproduce the source: for every slot and band, the asset equals the parsed file (exhaustive comparison).
5. σ1: unit tests at r1 = 1 → 0°, r1 = 0 → 81.0° (√2 rad), and a mid value; wrap drawing across 0/360 checked on a constructed case.
6. Direction convention: a constructed record with alpha1 = 90 is labelled "from E" and drawn at 90°.
7. Dimming: threshold applied per record from §3's densities; a band at 0.99 % dims, at 1.01 % does not.
8. Loading: §3 unaffected when the directional file 404s, is truncated, has a wrong hash or times out (each forced); the button never appears before §3 loads; repeated clicks fetch once.
9. Accessibility: keyboard stepping, readout text, table present, focus order; 390 px and 1280 px renders.
10. Caps measured; `signals-ui`, `signals-nav`, `smoke-fixes` (affected shared suites) rerun; new checks shown to fail on main's head; carried failures disclosed.
11. Served-path comparison against the C13 173-path manifest: only the expected added/changed paths.

## 10. Decisions for Chad (Claude's recommendations; GPT reviews first)
| # | Decision | Options | Recommended |
|---|---|---|---|
| D1 | Acquisition | (a) the four directional `.gz` + `swden` `.gz` (472,192 B); (b) the four only (392,020 B) | **(a)**: proves §3's provenance for 80 KB more |
| D2 | MWD cross-check | (a) also fetch `stdmet` Oct (66,484 B), assessment only; (b) skip | **(a)**: an independent check that alpha1 is parsed and oriented correctly |
| D3 | What the panel shows | (a) alpha1 with σ1 bars, alpha2 optional; (b) alpha1 only; (c) all four as lines | **(a)** |
| D4 | Week view | (a) none in this slice; (b) direction-by-time picture | **(a)** |
| D5 | Low-energy bands | (a) dim below 1 % of the record's peak density; (b) hide; (c) show all equally | **(a)** |
| D6 | Spread | (a) σ1 from r1, labelled as Mother Earth's; (b) none, r1 in the table only | **(a)**, after the full-paper reading |
| D7 | Reconstructed D(f,A) polar plot | (a) no; (b) yes, with a named method | **(a)** |
| D8 | Axis | (a) fixed 0–360° "coming from", wrapped bars; (b) per-record centred ±180° | **(a)**: one fixed frame across records |
| D9 | Bands | show exactly the bands the files carry; absent ones stated | **yes** |
| D10 | Placement | (a) second lazy view inside §3 after the observation loads; (b) separate section | **(a)** |
| D11 | Payload and caps | (a) four products, §6.3 (a) caps; (b) alpha1 + r1, §6.3 (b) caps | **(a)**: the deliverable names mean and principal direction; table shows the source values |
| D12 | Overview row | unchanged unless directional coverage differs | **yes** |
| D13 | REGISTER §3 URL note | add a dated note at C4 release (records only) | **yes** |

## 11. Records and served-path check
- This branch adds only this document and the evidence JSON; **0/173 served paths changed** (checked against the C13 manifest before push).
- No source bytes, no private material; nothing to keep private beyond the usual rules.
- Next steps, each on Chad's word: GPT's review → revisions → Chad's D1–D13 and a separate download go (announced, at the Mac) → acquisition checks reported → branch preview go.

## 12. Sources
- NOAA NDBC: `faq/measdes.shtml`, `faq/wavespectra.shtml`, `faq/wave.shtml`, `faq/dwa.shtml`, `faq/rsa.shtml`, `faq/rt_data_access.shtml`, `faq/acq.shtml`, `station_page.php?station=41025`, `station_history.php?station=41025`, `data/{swden,swdir,swdir2,swr1,swr2,stdmet}/Oct/` (all read 11 Dec 2026).
- NWS `weather.gov/disclaimer` (read 11 Dec 2026).
- Discovery only, to be read in full: Kuik, van Vledder & Holthuijsen (1988), J. Phys. Oceanogr. 18(7), 1020–1034, doi:10.1175/1520-0485(1988)018<1020:AMFTRA>2.0.CO;2; Ewans (1998), J. Phys. Oceanogr. 28 (March 1998); Earle, Steele & Wang (1999), Ocean Engineering 26(12), 1421–1434 (cited by NDBC); McAllister et al. (2021), J. Ocean Eng. Mar. Energy, doi:10.1007/s40722-021-00218-7.

## Revisions
- **rev 1** (11 Dec 2026): first assessment, on Chad's go of 11 Dec.
