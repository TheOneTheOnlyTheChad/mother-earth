# Sun step 2 — release-input validation and bounded implementation proposal

Rev 1 · 30 Nov 2026 · Claude · **docs only, for GPT's review.** No production feature build, merge, deployment, hub change, bulk acquisition or new spending. Sky and Tides stay unchanged.

**Builds on:**
- GPT's spec rev 1 (filed unchanged);
- Chad's scope (`SUN-SCOPE-AND-SEQUENCE.md`);
- assessments A rev 2 and B rev 2.1, both passed by GPT's recheck (`reviews/2026-11-30-sun-step1-rev2-gpt-recheck.md`).

**Chad's go (30 Nov 2026, his own words):**

> "Go: Sun step 2. Pursue C1 with the provisional 193/195 Å, 1 June 2012 and μ ≥ 0.25 choices. Complete gates 1–4 for the actual intended release inputs, using bounded fetches with a durable checkpoint per file. Bring brightness and seam-treatment examples into the proposal. Pursue B as P2. Check O1 plasma timing/averaging and investigate O2 through source documentation. If the gap cause remains unestablished, record that explicitly without guessing. Return the validation evidence and a bounded implementation proposal for GPT review. Assessment and proposal only; no production feature build, merge, deployment, hub change, bulk acquisition or new spending. Sky and Tides remain unchanged."

**Evidence:** `docs/research/sun-a/step2/` and `docs/research/sun-b/step2/`.

**Retained on the Mac:**
- `_source-data/sun-reference-a/step2-release-inputs/` (SHA256SUMS);
- `_source-data/sun-parker-b/step2/` (SHA256SUMS).

**Fetching:** every fetch went through the browser pane on Chad's Mac. Each file was hashed in the page, saved, re-hashed on the Mac and listed in a sums file before use. Downloads copies are in `~/Downloads/_to_delete/`.

## 0. Bottom line

- **A: the four gates are met for the intended release inputs, with limits stated.**
  - The release inputs are mission-archive files of the trialled moment, spanning **38.4 s**:
    - the JSOC AIA 193 Å synoptic image of 00:06:09 (level 1.5, 1024²);
    - the STEREO Science Center EUVI-A and -B 195 Å files of 00:05:30 and 00:05:52. These are **pixel-identical** to the sunpy samples trialled in step 1.
  - Orientation and joins check out against NOAA's region list and the image overlaps: no mirror, no flip, no gross misplacement, apparent offsets within 1.6° at the joins.
  - **Calibration level:** EUVI is level 0.5 with a disclosed bias and exposure step, not level 1. AIA is level 1.5.
  - **Rights:** SDO images are not copyrighted, with a requested credit line, and the SECCHI acknowledgement is published.
- **Brightness and joins:** four 2048 × 1024 examples are attached for Chad to compare: own stretch, disclosed normalisation, normalisation with join lines, and a which-spacecraft key. As JPEG they are 213–248 kB.
- **B, O1 settled:** plasma hours are also **the plain mean of the hour starting at the tag**, over the SPC records with all good-quality values present.
  - ProtonSpeed is |mean velocity|, and density is the mean density.
  - Temperature is the **mean of per-record m_p·w²/(2k)**, within 0.13 %; computing it from the mean w misses by 4–6 %.
  - Four hours were reproduced. Worst start-rule residuals: 0.046 km/s, 0.027 cm⁻³. Centred-rule residuals run to 38.7 km/s and 5.7 cm⁻³.
- **B, O2 not established.**
  - Across the gap, the SPC level-3 product has **no records at all**; the archive answers "no data for time range". It is not a case of records rejected as bad.
  - SPC's level-3 and level-2 records on 22 Dec end at **12:13:00 UTC**.
  - SPC's documentation says its level-2 product covers periods when the instrument was on and taking ion data in the solar wind. Nothing read says **why** those hours are absent (instrument mode, power, downlink or processing).
  - So the page says "no Solar Probe Cup data in the released archive for these hours", with no cause given.
- **New honesty point:** the last plasma hour before the gap, 22 Dec 12:00, is built from only **13 minutes** of records. The product publishes no minimum-sample rule, so the chart must show this.
- **Proposal (§4):**
  - a pinned reference texture and its mask, built offline;
  - a two-mode switch in `sun.html`, with no change to the `sunglobe.js` functions Tides uses;
  - three linked historical charts (field, speed, density) from a pinned file of under 20 kB;
  - no hub, collector or retention change.
  
  Chad's decisions are listed in §5.

## 1. A — the intended release inputs (gates 2 and 3)

| File (archive) | Size / sha256 | Time (UTC) | What it is | Processing for the map |
|---|---|---|---|---|
| `AIA20120601_0006_0193.fits` (JSOC, `jsoc1.stanford.edu/data/aia/synoptic/2012/06/01/H0000/`) | 1,166,400 B, `99450a21…de34` | T_OBS 00:06:09.72; EXPTIME 0.992 s; QUALITY 0 | JSOC's README: level 1.5 made from definitive level 1, reduced to 1024² at 2.4″/px by averaging 4×4 cells; values are DN per original 0.6″ pixel | ÷ EXPTIME → DN/s |
| `20120601_000530_n4euA.fts` (SSC, `stereo-ssc.nascom.nasa.gov/data/ins_data/secchi/L0/a/img/euvi/20120601/`) | 8,409,600 B, `78e22175…c5a0` | DATE-OBS 00:05:30.831; EXPTIME 8.004 s | SECCHI level 0.5 (history: `secchi_reduce`, `euvi_point`; BIASMEAN 725.3 DN, DATAMIN 686): pointing set, bias not removed, no flat field | (DN − BIASMEAN) ÷ EXPTIME → DN/s |
| `20120601_000530_n4euB.fts` (SSC, `…/L0/b/…`) | 8,409,600 B, `2c6c760f…35bf` | DATE-OBS 00:05:52.218; EXPTIME 8.008 s | as A | as A |

Both EUVI files are retained in one tar (16,822,272 B, `f88ca219…c4e3`) with their sums. Both EUVI files' pixels equal the step-1 sunpy samples exactly (`np.array_equal`), so the samples were compressed copies of these archive files.

**Gate 3, calibration level, stated plainly:**
- **EUVI** is level 0.5. Level 1 needs `secchi_prep` (SolarSoft IDL), which this project does not run. We remove the stated bias and divide by exposure, and do no flat-field, vignetting or degradation correction.
- **AIA** is the archive's own level 1.5 synoptic product; the 4096² level-1 export is not used.

Both are disclosed on the page as "EUV pictures for viewing; not calibrated brightness". **No physical value is read from these pixels.**

**AIA resolution versus the texture:**
- AIA's disc radius is about 394 px (946″ at 2.4″/px), about 6.9 px per degree at disc centre;
- the 2048-wide texture is 5.7 px per degree at the equator.

The synoptic product therefore does not limit a 2048 × 1024 texture. A 4096² level-1 export is not needed, and would need a JSOC export registration, which the spec asks us not to seek.

**Saturation:** pixels at 16383 DN are below 1 × 10⁻⁵ of each image (EUVI-A 8.1 × 10⁻⁶, EUVI-B 6.7 × 10⁻⁶, AIA 0).

## 2. A — orientation and joins (gate 1), from the release inputs (`assess_sun_a_3.py`)

The map is 2048 × 1024 (0.176°/px) on the adopted 695,700 km sphere, with μ ≥ 0.25 and the largest-μ image per pixel; nothing is blended or filled.
- **Coverage:** 94.61 % of the sphere (AIA 30.72, A 31.89, B 32.00), with partial high-latitude bands as in step 1 (3.6 / 43.1 / 88.5 / 100 / 89.4 / 41.4 / 6.5 %).
- **Equatorial joins:** at Carrington longitude 92.4°, 214.2° and 331.3°.

**1a. NOAA regions.** The check is against NOAA/USAF Solar Region Summary 153 (issued 1 Jun 00:30 UTC, valid 31 May 24:00 UTC, 5–6 min before the images; NCEI archive copy, 831 B, `551bc4e9…ed0f`, in the evidence). For each listed region the script finds the brightest smoothed EUV point within ±8° of its stated Carrington position.

| Region | Kind | SRS lat, Lo | Seen by | Offset (lon, lat) | Peak above band median (log₁₀) | Same search, latitude flipped | Same search, longitude + 180° |
|---|---|---|---|---|---|---|---|
| 1490 | spots | S13, 309 | AIA | +3.45°, +1.84° | 1.00 | 0.31 | 0.36 |
| 1492 | spots | S13, 284 | AIA | +0.68°, +3.07° | 0.98 | 0.29 | 0.50 |
| 1495 | spots | S12, 254 | AIA | −0.96°, −1.80° | 1.05 | 0.41 | 0.19 |
| 1493 | spots | N15, 208 | EUVI-B | +4.26°, −0.85° | 0.90 | 0.56 | 0.60 |
| 1494 | spots | S16, 204 | EUVI-B | −4.40°, −2.02° | 0.55 | 0.87² | 0.04 |
| 1488 | plage | N12, 346 | EUVI-A | −5.42°, −0.84° | 0.71 | 0.33 | 0.09 |
| 1489 | plage | S30, 345 | EUVI-A | −7.94°, +7.76° (search-box edge) | 0.34 | 0.25 | 0.15 |

² 1494's latitude-flipped position (N16, 204) lies 4° from region 1493 (N15, 208), so that control lands on a real region.

**What 1a shows:**
- Six of seven listed positions are brighter than their latitude-flipped controls, and all seven are brighter than the 180°-shifted controls.
- The five spot regions are found within 4.4° in longitude and 3.1° in latitude.
- The two plage-only regions are weaker and further off; 1489's maximum sits at the search-box edge, so it is not located.

EUV loops stand above and beside sunspots, so offsets of a few degrees are expected. **This shows no mirror, flip or gross misplacement in any of the three images. It is not a positional-accuracy measurement.**

**1b. Joins.** In each overlap (both μ ≥ 0.25, |lat| < 60°), I took the phase correlation of high-pass log images:

| Pair | Best shift (lon, lat) | Correlation at zero shift → at best shift |
|---|---|---|
| AIA vs EUVI-A | +0.70°, +0.35° | 0.113 → 0.312 |
| AIA vs EUVI-B | −1.58°, −0.53° | 0.161 → 0.414 |
| EUVI-A vs EUVI-B | 0.00°, −0.35° | 0.216 → 0.290 |

The apparent offsets at the joins are at most 1.6°. The correlations are low, as expected when coronal structure is seen from viewpoints about 117° apart: emission above the adopted sphere projects to different places. **No correction is proposed.** The offsets are stated as a limit of the adopted-sphere convention.

The contact sheet (`ex1`–`ex4`) shows structures continuing across the joins, with no visible tears beyond the brightness step.

## 3. A — rights and credits (gate 4)

- **SDO/AIA:** SDO's rules page says SDO images are not copyrighted unless noted, and asks for the credit "Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams." (`sdo.gsfc.nasa.gov/data/rules.php`).
- **STEREO/SECCHI:** the published SECCHI acknowledgement reads "The SECCHI data are produced by an international consortium of the NRL, LMSAL and NASA GSFC (USA), RAL and University of Birmingham (UK), MPS (Germany), CSL (Belgium), and IOTA and IAS (France)." This is the wording used in SECCHI's SPASE records and its published papers. I found no restriction on public reuse with credit. The STEREO project data management plan was not read in full.
- **NOAA SRS:** used only as a check, not shown.
- **Retention:** the files are pinned and kept on the Mac. A page would serve only our derived texture and mask, not the FITS files.

## 4. B — O1 and O2 (`docs/research/sun-b/step2/`)

**Request bundle:** one saved tar, `sun-step2-b-o1-o2-responses.tar` (4,927,488 B, `a0762e9d…2252`), holding five exact HAPI response bodies with a MANIFEST of URLs, server dates, sizes and shas. Each body re-hashes equal to its in-page fetch, and four were fetched twice with identical bytes.

**O1, plasma timing and averaging** (`plasma_hourly_check_3.py`; standard library; pinned inputs; Python 3.13 and 3.9.25 agree to 4 × 10⁻¹³ relative):
- **Inputs:** SPC L3i `general_flag`, `vp_fit_RTN_gd`, `np_fit_gd`, `wp_fit_gd`, 19 Dec 23:00 – 20 Dec 04:00 (62,725 records, 4,846,724 B), against COHO S1.

| Hour (20 Dec) | Records / flag 0 / used | Start rule: worst residual | Centred rule |
|---|---|---|---|
| 00:00 | 11,235 / 5,066 / 5,058 | VT 0.024 km/s; N 0.003 cm⁻³ | VR +9.3 km/s, N −5.74 |
| 01:00 | 8,240 / 8,135 / 8,120 | VR 0.044; N 0.027 | VR +1.0, N −3.58 |
| 02:00 | 8,239 / 8,103 / 8,092 | VT 0.037; N 0.027 | VR +3.0, N −0.05 |
| 03:00 | 8,240 / 8,125 / 8,109 | VR 0.046; N 0.007 | VR −14.0, N −0.73 |

- **Speed:** COHO ProtonSpeed is |mean (VR, VT, VN)|, within 0.046 km/s.
- **Temperature:** the mean over records of m_p·w²/(2k_B) (CODATA 2018 constants) agrees within **0.11–0.13 %**. The value from the hour's mean w is 3.9–5.8 % low. So COHO's temperature is the hour-mean of per-record radial temperatures. The remaining 0.12 % is consistent with a difference in constants or rounding, cause not shown. Temperature stays out of the page.
- **Records used:** all four hours used records whose good-quality values were present. Hour 00 used 5,058 of 11,235 records, so the source has many records without good-quality values.

**O2, the gap:**
- `PSP_SWP_SPC_L3I` for 24 Dec 11:00–12:00 returned HAPI status 1201, "OK - no data for time range" (86 B, `5d71c138…`).
- For 22 Dec 12:00–14:00 it returned 1,013 records, **the last at 12:13:00.41 UTC**, with flags 0 (875) and 1 (138).
- `PSP_SWP_SPC_L2I` (the level-2 currents) for 24 Dec 11:00–11:10 returned one row timed 22 Dec 12:13:00.41. That row lies **outside the requested range**, as a server quirk, and there are no rows inside it. Level-2 SPC also has no records in the sampled gap hour.

What the documentation says:
- the L2 product description states that the data set covers all periods when the instrument was turned on and taking data in the solar wind in ion mode;
- L3 describes fill during maneuvers and in other listed conditions.

Nothing read says why there are no records from 22 Dec 12:13 to 26 Dec about 13:00. The SWEAP encounter-specific release notes were not found for this period.

**Recorded:** the cause is **not established**. The page says "No Solar Probe Cup data in the released archive for these hours", and gives no reason.

**Consequence for the edge hours:**
- COHO's 22 Dec 12:00 row averages only about 13 minutes of records (12:00–12:13).
- At the far end, 26 Dec 14:00 is the first full valid hour after the gap. Where the records restart was not sampled.

The chart marks edge hours as "partial hour" where known. The product publishes no minimum-sample rule (O6 stays open).

**Credits for B:**
- SWEAP's published acknowledgement: "We acknowledge the NASA Parker Solar Probe Mission and the SWEAP team led by J. Kasper…", in the SPC data records;
- FIELDS (PI Bale), with its exact line to be read at build;
- N.E. Papitashvili, CDAWeb and the DOI with access date (SPASE, per GPT's reading).

## 5. Bounded implementation proposal (for GPT's review; build only on Chad's go)

**Scope:** `sun.html` and its Parker panel. Sky and Tides are unchanged. No hub, collector, retention or spending change.

### 5.1 Reference Sun (A)

- **Offline build (not served):** `phase1/sunref/build_sun_reference_2012.py`, which is `assess_sun_a_3.py` reduced to the build. It:
  - takes the four pinned inputs;
  - writes `assets/sun/sun-ref-2012-06-01-euv193-195.jpg` (2048 × 1024, JPEG q88, about 213–248 kB depending on D3a);
  - writes `assets/sun/sun-ref-2012-06-01-mask.png`, the source ID and unsampled mask (about 14 kB);
  - writes `assets/sun/SOURCE.json`: inputs, shas, processing, credits, time span, observer longitudes, μ, coverage, and the gate results by reference.
  
  sunpy and reproject are needed only for this build, on the container, and never on the page. `--check` rebuilds and compares bytes.
- **Page (`sun.html`, `sunglobe.js`):**
  - **Mode switch** with two radio buttons, "Reference (EUV, 1 June 2012)" and "Recent Earth-facing picture". The default is **Chad's choice (D7)**: the spec proposes Reference.
  - **Reference mode** loads the pinned texture. Unsampled pixels are plain from the mask, and no stripes are drawn. A label and readout give:
    - "Reference composite — not the Sun now";
    - instruments and passbands, the date and the 38-s span;
    - "joined from three spacecraft", the brightness note and false colour;
    - "the corona at about 1.5 million K; the recent mode shows the visible surface".
  - **Recent mode** is exactly today's: freshness, mask, stripes, "file updated", 3-h expiry.
  - "Earth-facing side" in reference mode turns to Carrington longitude 272.86°, Earth's view on 1 June 2012 at 00:06 UTC, and is labelled so.
  - Reset restores the documented default mode and camera, and the mode switch never touches the Parker slider.
  - **New code only:** `sunB0`, `fitDisc` and `buildTexture` are not edited. The Tides builder must reproduce `assets/tides/sun-2026-11-25.jpg` byte for byte.
  - **Failure paths:** reference fails → plain body with explanation; recent expired → as today; no WebGL → text.
- **Join treatment (D3):** chosen from the four examples (§6), with an optional "which spacecraft" toggle using the mask.

### 5.2 What Parker measured (B, P2)

- **Pinned data:** `assets/sun/parker-coho-2024-12-22_27.json` (about 10–15 kB).
  - Built by `phase1/sunref/build_parker_coho.py` from retained S1.
  - Hours from 22 Dec 00:00 to 26 Dec 23:00 (120 rows, the example's window).
  - Fields: B (|mean vector|, nT), ProtonSpeed (km/s), protonDensity (cm⁻³), and a status per row: `ok`, `no SPC data in released archive`, or `partial hour (≈13 min)` for 22 Dec 12:00.
  - Records the DOI, request URL, sha, access date and credits.
- **Page (`sun.html`, a new small `parkerdata.js`; `craft.js` unchanged unless the slider hook needs one exported function, which the build would report):**
  - three small SVG charts sharing a cursor tied to the existing slider;
  - gaps drawn as breaks, never zero or bridged;
  - labels:
    - "Strength of the hour's average field (nT) · FIELDS · hourly";
    - "Proton speed (km/s) · SPC · hourly";
    - "Proton density (cm⁻³) · SPC · hourly".
- **Hour on the orbit (D8):** (i) an arc from the start to the end of the hour, or (ii) a point at the start labelled "start of hour", with the hour in the readout. Archived values never attach to the current-position marker. Outside 22–27 Dec, "position unavailable".

### 5.3 Records, tests and release path

- **Sources:** three new entries (reference imagery, recent imagery unchanged, Parker data) kept apart from calculated positions. **REGISTER:** new entries for JSOC AIA synoptic, SSC SECCHI EUVI and COHO hourly. Animals pin maintenance for `sun.html` and `sources.html`.
- **Tests:** new `sun-reference-ui` and `parker-data-ui` suites. They cover:
  - modes, labels and mask;
  - rotation through 0/360;
  - keyboard and focus;
  - reduced motion and 360 px width;
  - no WebGL, gaps and the partial hour;
  - cursor sync, never on the current marker.
  
  Also rerun: existing sunglobe, Moon (shared `craft.js`), Sky, Tides (byte rebuild) and Animals. The carried baseline exceptions are compared the same day on main.
- **Cost:** about 230 kB texture + 14 kB mask + about 15 kB data, loaded only on `sun.html`. Render cost is measured, and the carried idle-loop limit still applies.
- **Path:** branch preview → GPT review → release candidate → GPT → Chad's own Approve line naming the commit → merge, served-file manifest check and records.

## 6. Decisions for Chad (after GPT's review)

- **D3a, brightness:**
  - `ex1` (each image on its own stretch: contrast is honest per instrument, brightness steps at the joins);
  - `ex2` (a disclosed normalisation: one stretch, EUVI × 1.30 and × 1.20, the median overlap ratios to AIA, with the EUVI panels flatter).
- **D3b, joins:** none; thin lines (`ex3`); or a which-spacecraft toggle (`ex4` key).
- **D7, default mode:** Reference (the spec's proposal) or Recent (today's behaviour).
- **D8, the hour on the orbit:** arc or start point.

**My lean:** `ex1` with the which-spacecraft toggle, the Reference default, and the arc. These are Chad's calls.

## 7. Still open (stated, not resolved)

- **A:**
  - not level 1 for EUVI;
  - apparent offsets up to 1.6° at the joins;
  - the plage region 1489 not located;
  - the trialled date and wavelength only. 304 Å and 6 Feb 2011 are unassessed.
- **B:**
  - O2 cause not established;
  - O6 minimum-sample rule unknown;
  - the restart time inside 26 Dec 13:00–14:00 not sampled;
  - the 0.12 % temperature constant difference not explained (temperature not shown);
  - the position-longitude offset unexplained (step 1).
- **Carried from the Moon:** idle render loop, startup picking, intermittent picture checks, and no real-device, Safari or screen-reader verification.

## Change log

- Rev 1 (30 Nov 2026): first issue, for GPT's review.
