# Sun step 2 — release-input validation and bounded implementation proposal

Rev 2 · 30 Nov 2026 · Claude · **docs only, for GPT's recheck.** No production feature build, merge, deployment, hub change, bulk acquisition or new spending. Sky and Tides stay unchanged.

**Builds on:**
- GPT's spec rev 1 (filed unchanged);
- Chad's scope (`SUN-SCOPE-AND-SEQUENCE.md`);
- assessments A rev 2 and B rev 2.1, passed (`reviews/2026-11-30-sun-step1-rev2-gpt-recheck.md`).

**Answers** GPT's review of rev 1, `reviews/2026-11-30-sun-step2-proposal-gpt-review.md` (R1–R5); the map is in §8.

**Chad's goes, in his own words:**
- step 2: "Go: Sun step 2. Pursue C1 with the provisional 193/195 Å, 1 June 2012 and μ ≥ 0.25 choices. Complete gates 1–4 for the actual intended release inputs, using bounded fetches with a durable checkpoint per file. Bring brightness and seam-treatment examples into the proposal. Pursue B as P2. Check O1 plasma timing/averaging and investigate O2 through source documentation. If the gap cause remains unestablished, record that explicitly without guessing. Return the validation evidence and a bounded implementation proposal for GPT review. Assessment and proposal only; no production feature build, merge, deployment, hub change, bulk acquisition or new spending. Sky and Tides remain unchanged."
- rev 2: "Go: Sun step 2 rev 2: answer GPT's R1–R5; regenerate the imagery evidence and examples from the retained files; no new acquisition. Docs only; no build."

**Evidence:**
- `docs/research/sun-a/step2/`: the corrected `assess_sun_a_4.py` and its outputs. Rev 1's outputs are kept in `superseded-v3/` as history.
- `docs/research/sun-b/step2/`.

**Retained on the Mac:**
- `_source-data/sun-reference-a/step2-release-inputs/` (SHA256SUMS);
- `_source-data/sun-parker-b/step2/` (SHA256SUMS).

No new acquisition was made in rev 2.

## 0. Bottom line

- **R1, a real defect, fixed.**
  - **Cause:** rev 1's script chose STEREO processing by looking for "euvi" in the file name. The files are `…n4euA/B.fts`, so the baseline subtraction never ran, even though the output said it had.
  - **Fix:** `assess_sun_a_4.py` takes processing from a pinned table that must also match each file's own header (`INSTRUME` SECCHI, `DETECTOR` EUVI, `OBSRVTRY` STEREO_A/B, `WAVELNTH` 195; or `TELESCOP` SDO/AIA, 193). Anything unknown stops the run, and one pixel per image is checked numerically.
  - **Regenerated:** all four examples, the overlap figures and the orientation evidence.
  - **Corrected overlap ratios:** EUVI-A and EUVI-B now need × 2.71 and × 2.45 to match AIA (rev 1: × 1.30 and × 1.20).
  - **Unchanged:** the mask, coverage and join positions are byte- or value-identical. Selection is geometric, and no accepted pixel is zero or below after the correction (0 in each image).
- **Choosing an appearance (D3):** do it from the corrected examples (`sun-reference-examples-rev2.png`, 2048 × 1024 each), not rev 1's.
- **Orientation (R3):**
  - **Region list:** checked against NOAA's region list (SRS 153).
  - **Mirror control:** a copy of each image mirrored east–west no longer lines up with its neighbour. The correlation drops from 0.24–0.40 to −0.05–0.03, so no image is mirrored.
  - **Join shifts** are reported as single fitted shifts per overlap (largest component 1.58°). They are not a bound on local registration error, which this check does not measure.
  - **Known-shift control:** shifts of known size are recovered exactly, which fixes the sign convention.
- **Rights (R4), from the direct sources:**
  - **STEREO:** non-commercial use needs no authorisation, with the credit "Courtesy of STEREO/SECCHI consortium".
  - **SDO:** images are not copyrighted, non-commercial use needs no formal permission, and the credit line is requested.
  - **SDO Rule 9:** says producers of value-added data products must notify the PI and label them as distinct. Whether our display texture counts, and whether to notify, is **Chad's decision (D9)**. Nobody has been contacted.
- **B (R2):** conclusions are narrowed to the sampled intervals. The chart wording for every missing row is "SPC plasma values unavailable in this hourly product". The cause is still not established (Chad allowed this).
- **Build contract (R5):** now covers:
  - texture and mask loading as a pair;
  - no colour bleed into gaps;
  - mode-switch deadlines and late results;
  - the cursor's hour for every slider stop, including 27 Dec 00:00;
  - pinned build versions and a reviewed served manifest.

## 1. A — the intended release inputs (gates 2 and 3)

| File (archive) | Size / sha256 | Time used (DATE-OBS) | What it is | Processing (pinned table, header-verified) |
|---|---|---|---|---|
| `AIA20120601_0006_0193.fits` (JSOC `jsoc1.stanford.edu/data/aia/synoptic/2012/06/01/H0000/`) | 1,166,400 B, `99450a21…de34` | 00:06:09.22 (T_OBS 00:06:09.72, not used) | JSOC README: level 1.5 from definitive level 1, 1024² at 2.4″/px, values in DN per original 0.6″ pixel | ÷ EXPTIME 0.992236 s → DN/s |
| `20120601_000530_n4euA.fts` (SSC `…/secchi/L0/a/img/euvi/20120601/`) | 8,409,600 B, `78e22175…c5a0` | 00:05:30.831 | SECCHI level 0.5 (`secchi_reduce`, `euvi_point`), bias not removed | (DN − BIASMEAN 725.277) ÷ 8.00386 s |
| `20120601_000530_n4euB.fts` (SSC `…/L0/b/…`) | 8,409,600 B, `2c6c760f…35bf` | 00:05:52.218 | as A | (DN − BIASMEAN 689.432) ÷ 8.00764 s |

**Time span:** 38.39 s, using DATE-OBS throughout. Both EUVI files sit in one retained tar (16,822,272 B, `f88ca219…c4e3`) with their sums. Their pixels equal the step-1 sunpy samples exactly.

**Numerical check, one fixed on-disc pixel per image:**

| Image | Raw DN | Calculation | Result (DN/s) |
|---|---|---|---|
| AIA | 127.5 | ÷ 0.992236 | 128.498 |
| EUVI-A | 1982.0 | (1982 − 725.277) ÷ 8.00386 | 157.015 |
| EUVI-B | 1004.0 | (1004 − 689.432) ÷ 8.00764 | 39.283 |

**Zero or below after processing:**
- whole images: AIA 2.0 %, EUVI-A 8.1 %, EUVI-B 7.9 % of pixels, essentially the off-disc sky;
- accepted map pixels (μ ≥ 0.25 on the adopted sphere): 0 in each image.

**R1's gap rule:** such samples would be **kept** and shown at the display floor, because they are measurements, not unseen directions. Only geometric non-coverage is a gap. The mask therefore carries only "unsampled" and "source image".

**Gate 3, calibration level:**
- EUVI is level 0.5, with the stated bias removed and divided by exposure. No flat field, vignetting or degradation correction is applied, because those live in SolarSoft IDL's `secchi_prep`, which is not used.
- AIA is the archive's level 1.5 synoptic product.
- The page says "EUV pictures for viewing; not calibrated brightness", and no physical value is read from these pixels.

**Resolution:**
- AIA's disc radius is about 394 px, about 6.9 px per degree at disc centre.
- The 2048-wide texture is 5.7 px per degree at the equator.
- Away from disc centre, foreshortening lowers the real resolution, and the μ ≥ 0.25 cut does not remove that.

A 2048 texture is a reasonable display size; it creates no new detail.

## 2. A — orientation and joins (gate 1), from the corrected arrays

**Map:** 2048 × 1024 (0.176°/px), with the adopted 695,700 km sphere, μ ≥ 0.25 and the largest-μ image per pixel. Nothing is blended or filled.
- **Coverage:** 94.61 % of the sphere (AIA 30.72 %, A 31.89 %, B 32.00 %).
- **Bands** (90–80° S to 80–90° N): 3.61 / 43.08 / 88.51 / 100 / 89.41 / 41.42 / 6.49 %.
- **Equatorial joins:** 92.37°, 214.19° and 331.26° Carrington.

**2a. NOAA regions** (SRS 153, valid 31 May 24:00 UTC, NCEI copy, `551bc4e9…ed0f`). For each region: the brightest smoothed EUV point within ±8° of its listed Carrington position, with the same search run at three controls.

| Region | Kind | SRS lat, Lo | Seen by | Offset (lon, lat) | Peak above band median (log₁₀) | E–W mirrored about the viewing image's centre | Latitude flipped | Lon + 180° |
|---|---|---|---|---|---|---|---|---|
| 1490 | spots | S13, 309 | AIA | +3.45°, +1.84° | 1.26 | 0.54 | 0.48 | 0.50 |
| 1492 | spots | S13, 284 | AIA | +0.68°, +3.07° | 1.24 | 1.26 | 0.46 | 0.68 |
| 1495 | spots | S12, 254 | AIA | −0.96°, −1.80° | 1.31 | 1.25 | 0.59 | 0.25 |
| 1493 | spots | N15, 208 | EUVI-B | +4.26°, −0.85° | 1.04 | 0.97 | 0.76 | 0.71 |
| 1494 | spots | S16, 204 | EUVI-B | −4.40°, −2.02° | 0.73 | 0.94 | 1.02 | −0.05 |
| 1488 | plage | N12, 346 | EUVI-A | −5.42°, −0.84° | 0.83 | 0.88 | 0.45 | 0.01 |
| 1489 | plage | S30, 345 | EUVI-A | −7.94°, +7.76° (box edge: not located) | 0.48 | 0.18 | 0.32 | 0.21 |

**What 2a shows:**
- Five spot regions sit near listed positions, and all seven listed positions beat the 180° control.
- Six beat the latitude flip. 1494's flipped point lands 4° from region 1493.
- The region-by-region east–west control is **not decisive**: mirroring about a disc centre moves a region near that centre only a little, and here onto other active regions (1492 mirrors to 261.7°, near 1495 at 254°).

East–west orientation is therefore shown by **2c** below, not by 2a. 2a is a coarse consistency check, not a precision measurement.

**2b. One fitted shift per overlap** (phase correlation of high-pass log maps; both images μ ≥ 0.25; |lat| < 60°).

The convention is fixed by a **known-shift control**: a copy of the AIA panel moved by (+6, 0), (−9, +3) and (0, −4) pixels is recovered as exactly minus each applied shift (−1.055° / 0; +1.582° / −0.527°; 0 / +0.703°), at correlation 0.995–0.998. So a reported shift of (dlon, dlat) means the second image's structures lie at (−dlon, −dlat) relative to the first.

| Pair | Fitted shift (lon, lat) | Correlation at zero → at fitted shift |
|---|---|---|
| AIA vs EUVI-A | +0.879°, +0.352° | 0.131 → 0.370 |
| AIA vs EUVI-B | −1.582°, −0.527° (magnitude ≈ 1.67°) | 0.154 → 0.399 |
| EUVI-A vs EUVI-B | 0.000°, −0.352° | 0.184 → 0.237 |

Each row is **one estimated shift over a whole overlap**, at low correlation. It does not bound the displacement of individual structures, any particular stretch of a join, or the physical registration error, and none of those are measured. No image is shifted to force agreement.

**2c. East–west mirror control for the overlaps.** Each second image is reflected about its own observer's central meridian and the correlation is repeated:

| Pair | Correlation at best shift: true orientation | Mirrored |
|---|---|---|
| AIA vs EUVI-A | 0.370 | 0.030 |
| AIA vs EUVI-B | 0.399 | −0.013 |
| EUVI-A vs EUVI-B | 0.237 | −0.054 |

Mirrored, the pairs stop matching. With 2a's latitude and 180° controls, this supports **no mirror, flip or 180° error in any image**.

## 3. A — rights and credits (gate 4)

| Source | Direct terms (read 30 Nov 2026) | Applies to us as |
|---|---|---|
| **STEREO** (`stereo-ssc.nascom.nasa.gov/gallery/copyright.shtml`) | STEREO images or data for public education and non-commercial purposes are strongly encouraged and need no expressed authorisation; credit "Courtesy of STEREO/[instrument] consortium." or the short form "STEREO (NASA)" | A non-commercial personal control centre; credit "Courtesy of STEREO/SECCHI consortium". The original FITS stay on Chad's Mac; the page serves only our derived texture and mask |
| **SDO** (`sdo.gsfc.nasa.gov/data/rules.php`) | SDO images and movies are not copyrighted unless noted; non-commercial and public-education uses need no formal permission; credit "Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams." | Same use, same credit |
| SDO Rule 4 | Browse products are not for science analysis or publication without the PI's permission | Not a browse product (a JSOC level 1.5 synoptic image), and our use is display, not analysis. It does not endorse the picture's calibration |
| SDO Rules 5–7 | Acknowledge sources in publications and reports; give access information; send manuscripts to the PI | Not a publication. Sources and access details are on the Sources page anyway |
| **SDO Rule 9** | Users producing value-added data products must notify the PI and clearly label them as distinct from the PI's original product | Our texture is a reprojected, joined display image, labelled as ours and distinct. Whether it counts as a "value-added data product" needing PI notification is **open (D9)**. Not contacted |
| SECCHI acknowledgement | The published consortium acknowledgement (NRL, LMSAL, NASA GSFC, RAL, Univ. of Birmingham, MPS, CSL, IOTA, IAS) | Shown on Sources alongside the STEREO credit |

Permission to display is not a scientific endorsement of the calibration, and the page says so (§1).

## 4. B — O1 and O2, as supported (R2)

**Request bundle** (unchanged): `sun-step2-b-o1-o2-responses.tar`, 4,927,488 B, `a0762e9d…2252`, holding five response bodies and a MANIFEST.

**O1, supported for the four tested hours on 20 Dec 2024** (`plasma_hourly_check_3.py`; GPT reran it on Python 3.9 to ≤ 2 × 10⁻⁹):
- **Start-of-hour mean** over records whose good-quality velocity, density and thermal-speed values are all present reproduces COHO. Worst residuals: 0.046 km/s (velocity component) and 0.027 cm⁻³ (density).
- **ProtonSpeed** is |mean velocity|.
- **Temperature:** the mean of per-record m_p·w²/(2k) is closer to COHO (0.11–0.13 %) than the value from the hour's mean w (3.9–5.8 % low). This does not prove the exact constants, the per-variable population or the global pipeline. For example, hour 02:00 has 8,095 valid thermal speeds against 8,092 jointly valid records.

None of this is claimed as the rule for every hour of the archive. Temperature stays off the page.

**O2, what the sampled responses establish, and only that:**
- **24 Dec 11:00–12:00:** SPC level 3 returned HAPI status 1201, "no data for time range".
- **22 Dec 12:00–14:00:** 1,013 level-3 records, the last at 12:13:00.41 UTC (that row has flag 1 and fill densities).
- **24 Dec 11:00–11:10:** level 2 returned one row timed 22 Dec 12:13:00.41, outside the requested range, and no row inside it.

**Not established:**
- that the whole 97-hour gap has no level-3 records;
- that quality rejection plays no part anywhere in it;
- that level 2 ends on 22 Dec;
- when records restart, or whether 26 Dec 14:00 is a full hour (not sampled).

The cause of the gap is not established.

**Page wording for every missing COHO plasma row:** "SPC plasma values unavailable in this hourly product."

**Edge-hour note:** in the sampled density and flag fields, records before the gap run from 12:00:00 to 12:13:00 on 22 Dec. So the 22 Dec 12:00 hourly value is labelled "partial hour (about 13 min of records sampled)". This is an observation of that query, not a verified exposure for every variable. The minimum-sample rule (O6) is unknown and stated as such.

**Credits for B:**
- SWEAP's acknowledgement in the SPC data records: "We acknowledge the NASA Parker Solar Probe Mission and the SWEAP team led by J. Kasper…";
- FIELDS (PI Bale), with its exact line to be read at build;
- N.E. Papitashvili, CDAWeb, and the DOI with access date (SPASE, per GPT's reading).

## 5. Bounded implementation proposal (for GPT's recheck; build only on Chad's go)

**Scope:** `sun.html` and its Parker panel. Sky and Tides are unchanged. No hub, collector, retention or spending change.

### 5.1 Reference Sun (A)

**Offline build:** `phase1/sunref/build_sun_reference_2012.py`, which is `assess_sun_a_4.py` reduced to the build.
- **Pinned environment** (recorded in the builder and checked at start): Python 3.13, sunpy 7.0.3, reproject 0.21.0, astropy 8.0.3, numpy, scipy, Pillow. Exact versions are written to `SOURCE.json`, and `--check` refuses a different set.
- **Inputs:** the four pinned files, plus the processing table and header assertions above.
- **Outputs:**
  - `assets/sun/sun-ref-2012-06-01-euv.jpg` (2048 × 1024, JPEG q88; 269–274 kB at the corrected D3a options);
  - `assets/sun/sun-ref-2012-06-01-mask.png` (2048 × 1024, 8-bit indexed: 0 unsampled, 1 AIA, 2 EUVI-A, 3 EUVI-B);
  - `assets/sun/SOURCE.json` (inputs, shas, processing, credits, time convention, observers, μ, coverage, gate evidence references, environment).
- **`--check`:** rebuilds and compares bytes.
- **Builder tests:**
  - a wrong-sha input → refuse;
  - a header that does not match the table → refuse;
  - an unknown instrument → refuse;
  - a mask of the wrong size or with unknown values → refuse;
  - an output gap must be exactly the geometric non-coverage.

**Page** (`sun.html`, plus a new `sunref.js`; `sunglobe.js`'s `sunB0`/`fitDisc`/`buildTexture` untouched, and the Tides builder must reproduce `assets/tides/sun-2026-11-25.jpg` byte for byte):
- **Mode switch:** two radio buttons, "Reference (EUV, 1 June 2012)" and "Recent Earth-facing picture". The default is D7.
- **Pair validation:** the texture and mask load together and are checked as a pair (both 2048 × 1024; mask values in {0, 1, 2, 3}; mask sha as listed in `SOURCE.json`) before anything is shown. If either is missing, corrupt or the wrong size: plain body plus "Reference picture unavailable", with explanatory text kept.
- **Gaps cannot bleed:** the mask is read as categories (nearest-neighbour; never filtered), and the composite is made on a canvas where every unsampled texel is set to the plain colour **after** JPEG decoding. The globe texture is then built from that canvas. Colour cannot reach a gap through JPEG or bilinear filtering, because gap texels are rewritten after decoding. At the gap boundary the GPU's own filtering blends at most one texel, which the test measures.
- **Join marking (D3b):** drawn only where two **sampled** neighbours come from different images (corrected `ex3`; 4,056 join texels), never into gaps. Coverage boundaries are not drawn as joins. The optional "which spacecraft" overlay uses the mask colours.
- **Mode changes are asynchronous:**
  - one in-flight load per mode, with a total deadline of 15 s for load, validation and preparation;
  - a generation counter: any result that arrives after the user has switched away is discarded and its objects disposed by the loader that created them;
  - retry only on the user's next selection.
  
  Recent mode keeps its existing 3-hour expiry, measured against file time with the page's existing wall-clock guard. It expires correctly even while hidden or loading, and showing it re-checks expiry first.
- **Labels and readout:**
  - "Reference composite — not the Sun now";
  - instruments and passbands, 1 June 2012, a 38-s span (DATE-OBS);
  - joined from three spacecraft;
  - the brightness treatment (D3a), false colour;
  - "corona at about 1.5 million K; the recent mode shows the visible surface";
  - "EUV pictures for viewing; not calibrated brightness".
- **Orientation control:** "Earth-facing side" in reference mode turns to Carrington longitude 272.86°, Earth's view at 00:06 UTC on 1 June 2012, and is labelled so. Reset restores the documented default mode and camera, and never moves the Parker slider.
- **Without WebGL:** text only.

### 5.2 What Parker measured (B, P2)

**Pinned data:** `assets/sun/parker-coho-2024-12-22_27.json`, built by `phase1/sunref/build_parker_coho.py` from retained S1.
- **Rows:** hourly, **22 Dec 00:00 to 27 Dec 00:00 inclusive (121 rows)**, so the slider's endpoint has a row.
- **Per row:**
  - B (|mean vector|, nT), ProtonSpeed (km/s) and protonDensity (cm⁻³), each with its own status: `value`, `unavailable in this hourly product` or `partial hour (about 13 min of records sampled)` for 22 Dec 12:00 plasma;
  - the bin start and end (UTC).
- **Metadata:** DOI, request URL, sha, access date, credits.
- **Display window:** the display covers 22–27 Dec only, so it **excludes the 29 Dec gap** in the retained ten-day input. The builder's tests still exercise that gap as input, and nothing on the page claims to show it.
- **Builder tests:** a wrong sha → refuse; a fill value → gap status; a missing row → refuse; the partial-hour flag is present.

**Cursor contract** (`parkerdata.js`; `craft.js` unchanged unless one export is needed, which the build reports):
- For slider time t (10-minute stops, UTC), the bin is **floor(t to the hour)**, so 22 Dec 00:00 to 27 Dec 00:00 maps to rows 0–120, and 27 Dec 00:00 maps to its own row.
- **The hour on the orbit (D8):**
  - (i) **arc:** from bin start to bin end, clipped at the trajectory's last sample (27 Dec 00:00). For the final row the arc collapses to that point, labelled "hour continues beyond the checked path".
  - (ii) **start point:** labelled "start of hour".
- **Readout:** each series shows its own status (value, unavailable, partial), and missing values are breaks, never zero or bridged.
- **Current-position mode:** archived values are never attached to the current marker, and the charts say "historical example: 22–27 Dec 2024".
- **If the data file fails:** the orbit and slider stay, and the charts show "Measurements unavailable". Nothing is extrapolated beyond 22–27 Dec.

### 5.3 Records, tests and release path

- **Sources:**
  - reference imagery with STEREO/SECCHI and SDO credits and the display-not-calibration note;
  - recent imagery unchanged;
  - Parker data with the SWEAP, FIELDS and COHO credits;
  - all kept apart from calculated positions.
  
  **REGISTER** gets new entries for the JSOC AIA synoptic, SSC SECCHI EUVI and COHO hourly products. Narrow Animals pin maintenance for `sun.html` and `sources.html` goes in its own commit.
- **New suites:**
  - **`sun-reference-ui`:**
    - modes, labels and pair validation (missing, corrupt or wrong-sized mask);
    - no gap bleed (sampled at gap texels after render);
    - rotation through 0/360;
    - join marking clipped to sampled pixels;
    - delayed image or mask in both switch directions;
    - late result discarded, one failing of the pair;
    - recent expiry while hidden or loading;
    - keyboard and focus, reduced motion, 360 px width, no WebGL.
  - **`parker-data-ui`:**
    - bin selection at all 721 slider stops, including both ends;
    - per-series statuses and breaks, and the partial hour;
    - never on the current marker;
    - data-file failure.
- **Reruns:** existing sunglobe, Moon (shared `craft.js`), Sky, Tides (byte rebuild) and Animals. Carried baseline exceptions are compared on main the same day, and testing is on the frozen candidate.
- **Release:** branch preview → GPT → release candidate with a **reviewed served-file manifest** (live expected hashes come only from that manifest) → GPT → Chad's own Approve line naming the commit → merge, manifest check and records.
- **Measured and reported at build:** actual bytes and request counts on `sun.html`, texture and graphics allocations, and render observations with their platform limits. The idle render loop stays as is (deferred by Chad). No real-device, Safari or screen-reader claim unless done.

## 6. Decisions for Chad (after GPT's recheck)

- **D3a, brightness:**
  - `ex1`: each image on its own stretch;
  - `ex2`: disclosed normalisation, EUVI × 2.71 and × 2.45, the corrected median overlap ratios to AIA.
  
  Corrected sheet: `sun-reference-examples-rev2.png`.
- **D3b, joins:** none; thin lines (`ex3`); or a which-spacecraft toggle (`ex4`).
- **D7, default mode:** Reference (the spec's proposal) or Recent (today's behaviour).
- **D8, the hour on the orbit:** arc or start point.
- **D9 (new), SDO Rule 9:**
  - (a) treat the texture as a labelled display image, not a distributed data product, and do not notify;
  - (b) Chad sends the AIA PI a short courtesy note himself.
  
  Rule 9's wording: "must notify the PI" for value-added data products.

**My lean:** `ex2` now that the correction makes the panels match well, with the which-spacecraft toggle; the Reference default; the arc; and D9 (a) with clear labelling, or (b) if Chad prefers to be safe. These are Chad's calls.

## 7. Still open (stated, not resolved)

- **A:**
  - EUVI not level 1;
  - local registration accuracy not measured (single fitted shifts only);
  - plage 1489 not located;
  - only the trialled date and wavelength;
  - D9 open.
- **B:**
  - O2 cause not established, and conclusions limited to the sampled intervals;
  - restart not sampled;
  - O6 minimum-sample rule unknown;
  - temperature reduction not proven (temperature not shown);
  - the position-longitude offset unexplained.
- **Carried from the Moon:** idle render loop, startup picking, intermittent picture checks, and no real-device, Safari or screen-reader verification.

## 8. GPT's findings and where they are answered

| Finding | Answer |
|---|---|
| R1, EUVI bias never ran | §0, §1: header-verified pinned table, unknown instruments stop, numerical pixel check; all dependent evidence regenerated (`assess_sun_a_4.py`); non-positive samples kept, not masked (0 on the map); mask and coverage unchanged and stated |
| R2, O2 beyond sampled intervals | §4: sampled facts only; "not rejected as bad" and "first full hour" withdrawn; chart wording; partial hour as an observation of the query |
| R3, registration wording | §2: one fitted shift per overlap, no bound claimed; known-shift control; east–west mirror control (overlaps); the region-by-region east–west control reported as not decisive |
| R4, rights | §3: STEREO copyright notice and SDO rules quoted, with applicability; Rule 9 put to Chad as D9; no contact |
| R5, contracts | §5: texture/mask pair, post-decode gap rewrite, joins clipped, async deadline and generation counter, expiry while hidden, 121 rows to 27 Dec 00:00, 29 Dec gap scoped out, data-file failure, pinned build environment, reviewed manifest |
| Minor | DATE-OBS named as the time used; the resolution statement qualified; cross-references fixed |

## Change log

- Rev 2 (30 Nov 2026): answers R1–R5. `assess_sun_a_4.py` replaces `assess_sun_a_3.py`, whose outputs are moved to `superseded-v3/`.
- Rev 1 (30 Nov 2026): first issue.
