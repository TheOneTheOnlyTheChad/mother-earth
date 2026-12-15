# SIGNALS C7 radar (Sentinel-1): bounded docs-only assessment

**Rev 2.2, 15 Dec 2026** · Claude · **docs and retained metadata only.** Branch `signals-c7radar-assessment` from main `3b0b531d`; rev 1 was `1fd64791`, rev 2 `13b23263`. **Rev 2.1** adds one retained body only: the full-field CDSE OData response (`bodies/cdse-odata-s1-exactcrop-full.json`, 107,273 B, sha256 identical to rev 1's in-page digest), saved by Chad from a browser save dialog. No other change.
- **Rev 2.2 (decisions and carried clarifications; docs only):** GPT's focused recheck of rev 2.1 at `d4d50106` is **PASS** (R1–R3), filed unchanged: `reviews/2026-12-15-signals-c7radar-assessment-r21-recheck-gpt.md` (sha256 `07470fdf…36c3`) with evidence `reviews/evidence/2026-12-15-signals-c7radar-assessment-r21-recheck-gpt/SIGNALS-C7-RADAR-ASSESSMENT-R21-RECHECK-EVIDENCE-2026-12-15.zip` (`7f017dd2…0d07`). **Chad, 15 Dec 2026 (verbatim): "GPT’s focused recheck is PASS. I accept D0–D12 for the bounded radar route and constraints."** He authorised preparation of the acquisition packet only (script, pinned list, run instructions) for GPT's review; the acquisition go is separate, after GPT checks the exact command. GPT's four implementation clarifications are carried into §5.2, §5.3, §7 and §8.2 (marked "rev 2.2"). The packet: `phase1/signals/fetch_c7r_deafrica.py`, `phase1/signals/c7r-acquisition-list.json` (built by `phase1/signals/build_c7r_list.py`) and `docs/concepts/SIGNALS-C7R-ACQUISITION-RUN.md`. For GPT's focused recheck, then Chad's decisions.
- **Rev 2.3 (Chad's decisions after A1, 15 Dec 2026; docs only):** GPT's A1 results review (PASS; the VH size decision left to Chad) filed unchanged: `reviews/2026-12-15-signals-c7r-a1-run-review-gpt.md` (`c0d6e02a…dccd`) and evidence zip (`af5ddc66…cba16`). **Chad, verbatim:** "GPT’s A1 results review is PASS, with the VH size decision remaining mine. I accept the results and the three recommended caps above. Freeze VV at −23.72…+1.98 dB and VH at −45.07…−7.06 dB, with separate labelled scales and the clipping/noise qualifications preserved. File GPT’s review and evidence unchanged, then build the bounded branch preview with both views at q80, VV first and VH loaded on selection. Measure all individual and combined budgets and return the tested preview for GPT. No new acquisition, merge or deployment. Unified Workspace stays paused; C1 stays protected."
  - **Method:** §5.2–§5.3 as amended by A1 (`docs/concepts/SIGNALS-C7R-METHOD-AMENDMENT-A1.md`, accepted at `cfe12e2`).
  - **D5 ranges frozen:** VV −23.72…+1.98 dB, VH −45.07…−7.06 dB, each on its own labelled scale.
  - **§9 caps replaced by Chad (three only):** VH picture 240,000 → **260,000 B**; selecting VH (picture + reasons) 248,000 B / 2 → **268,000 B / 2**; same-page reopen 260,000 B / ≤ 3 → **280,000 B / ≤ 3**. The original §8.7 VH result (253,062 B over 240,000 B) stays recorded as a failure under the original cap; it is not rewritten as a pass. Every other §9 cap is unchanged.
  - **WebP quality:** q80 for both views (the last step of the §8.7 ladder).
  - **Loading:** VV first; VH only on selection.

- **Governing record:** Chad's bounded-finish scope decision, `reviews/2026-12-15-signals-bounded-finish-scope-decision.md` on branch `signals-scope-decision` (`ea57ee16`; pointer fix `4a5e23f5`; **not merged into main**; GPT checked `ea57ee16` and agreed). Also master spec §1 ("Explain what is reflected, emitted or actively transmitted"; radar "can be deferred without blocking the first comparison"), plan §C7 and the Sentinel-2 assessment `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` rev 2.5.
- **GPT's review of rev 1** (filed unchanged): `reviews/2026-12-15-signals-c7radar-assessment-review-gpt.md` (sha256 `c09afbab…28eb`) with evidence `reviews/evidence/2026-12-15-signals-c7radar-assessment-review-gpt/SIGNALS-C7-RADAR-ASSESSMENT-REVIEW-EVIDENCE-2026-12-15.zip` (`a17cd8c5…91ad`). Verdict: direction and feasibility PASS; REVISE R1–R3 before acquisition approval.
- **Chad (15 Dec):** the ≈ 33-hour difference is acceptable for teaching different measurement types, provided it is explicit. The recommended set includes ANGLE: **14 files, 414,752,512 B (≈ 396 MiB)**.
- **Nothing was downloaded:** no imagery, mask, angle, GRD, DEM or range read. Retained: small catalogue, listing and metadata bodies (§12, RESPONSES.md). No account, provider contact, build, merge or deployment. Unified Workspace paused; C1 protected; C6 pins in force.

## Rev 2 changes (GPT R1–R3)
| GPT item | Where | Change |
|---|---|---|
| R1 rights and credit | §10 | Read in full (not summaries): the Sentinel legal notice (PDF, 115,881 B, sha256 `fa2955ff…fa64`), the COP-DEM GLO-30 licence (PDF, 113,786 B, `9cd37d37…51bd`) and Yuan et al. 2022 (open access, CC BY). The credit is now split into **required** (Sentinel notice), **precautionary** (DEM wording) and **courtesy/citation** (DE Africa, paper). No rights condition stays open as a gate |
| R2 evidence bodies | §12, `RESPONSES.md`, `bodies/` | 11 small bodies retained with complete request definitions and a source-to-claim map: 10 fetched by GPT (attributed; 9 of them hash-identical to Claude's in-page digests of the same requests, the Planetary Computer collection by GPT only) and 1 by Claude. The OData product list is a new retained request (`$select=Name`). Claims whose bodies weren't retained are removed or qualified. `c7r_geometry.py` now **parses the retained bodies** and is labelled a recomputation, not a fresh catalogue check |
| R3 processing and stop rules | §5, §8 | Explicit target transform and CRS convention; source-cell **polygon** overlap for area weighting; validity order before log10; valid-area denominator; exclusion-reason precedence; the 5 % trigger's population; a predeclared seam rule with a visual hold; registration features fixed in advance, with **inconclusive = hold**; ANGLE characterises geometry only (not a layover mask); layover vs foreshortening worded correctly for a terrain-flattened product; display ranges are styling, frozen before preview with clipping reported; a fixed size/quality failure rule |
| Wording | §0, §6 | "Land barely changes" replaced: a different-day comparison of measurement types, not change detection |
| Grid correction (found while answering R3) | §3, §5 | Rev 1 said the display grid was Landsat's (826 × 1138). The released Sentinel-2C pictures use **Sentinel-2's own 60 m grid, 827 × 1139 cells** (`assets/signals/s2pair/SOURCE.json`). The radar target is that grid |
| Size | §4, D3 | ANGLE included: 14 files, 414,752,512 B everywhere |

## 0. Bottom line
- **Recommendation: build, bounded**, via **Digital Earth Africa's `s1_rtc`** (anonymous; γ⁰ terrain-flattened with the Copernicus DEM; CEOS CARD4L NRB metadata), for the nearest pass: **Sentinel-1A, 26 Nov 2025, 17:33:58–17:34:52 UTC (19:34 SAST), +32 h 58 min after Landsat 9**. Two greyscale views (VV, VH).
- **What it adds:** §1 shows light **reflected** (Landsat, Sentinel-2) and **emitted** (Landsat thermal); radar is the **actively transmitted** case the master spec names.
- **The comparison is of measurement types on different days, not change detection.** Land cover may look similar, but soil and vegetation moisture, surface conditions, the sea surface and tide, and anything moving can differ between the observations. The page says so.
- **Defer** if Chad prefers, or if a stop rule in §8 triggers. Deferral is a valid finish.

## 1. What exists (retained catalogue bodies)
- **CDSE OData, exact crop, 11 Nov – 10 Dec 2025** (`bodies/cdse-odata-s1-exactcrop-names.json`; full fields `…-full.json`): 56 Sentinel-1 products, **all Sentinel-1A** (IW RAW/SLC/GRDH/GRDH COG/OCN/ETA; WV). No Sentinel-1C or 1D product intersects the crop in this query (a fact about this query, not about the missions).
- **CDSE STAC `sentinel-1-grd`** (`bodies/gpt-cdse-grd.json`, query box 18.3…18.84 E, −34.39…−33.76; no next page): 8 GRD COG frames on five dates, all ascending:

| Date (2025) | Frames (UTC) | Rel. orbit | Start minus Landsat 9 (25 Nov 08:35:57.99) |
|---|---|---|---|
| 14 Nov | 17:33:59–17:34:53 | 29 | −255.0 h |
| 21 Nov | 17:26:12–17:26:37 | 131 | −87.2 h |
| **26 Nov** | **17:33:58–17:34:52** | **29** | **+32.97 h** |
| 3 Dec | 17:26:11–17:26:36 | 131 | +200.8 h |
| 8 Dec | 17:33:57–17:34:51 | 29 | +321.0 h |

- **Crop timing:** the crop straddles the two 26 Nov frames (boundary 17:34:27.32). Per-pixel times aren't established; the page uses "about 17:34 UTC".
- **Date proposed (D1):** 26 Nov 2025.

## 2. Routes compared
| Route | Account | Processing for us | Bytes for the crop | Verdict |
|---|---|---|---|---|
| **R1 Digital Earth Africa `s1_rtc`** (bucket `deafrica-sentinel-1`, af-south-1) | none (registry: no AWS account required; anonymous listing retained) | γ⁰ RTC with Copernicus DEM GLO-30 (2021) and EGM2008; thermal noise removal; Range-Doppler terrain correction; 2×2 block average; EPSG:4326, 0.0002°; MASK; ANGLE | **14 files, 414,752,512 B** (exact, listings) | **recommended** |
| R2 CDSE GRD + own processing | Chad's existing CDSE account | none | VV+VH COGs of both frames 2,098,856,427 B (whole; `gpt-cdse-grd.json`), plus annotations and DEM | not recommended: a new SAR chain to build and review |
| R3 Planetary Computer `sentinel-1-rtc` | **a new Planetary Computer account** (collection body: account required for SAS tokens) | γ⁰ RTC by Catalyst with PlanetDEM | not sized here (search body not retained) | not recommended: account change; third-party DEM |
| R4 CDSE openEO `sar_backscatter` | Chad's CDSE account, signing in a processing client | on demand | small | fallback only; not a persisted, citable product |
| R5 CDSE Sentinel-1 monthly mosaics | — | composite | — | rejected: not one acquisition |

R1's product and method are published (Yuan et al. 2022, *Remote Sensing* 14(2):351, doi:10.3390/rs14020351, CC BY); its metadata names the two source GRDs (`…07C36A_0489`, `…07C36A_99A1`), which also appear in the CDSE OData list.

## 3. Geometry and coverage (recomputed from retained bodies, `c7r_geometry.py`)
- **CRS convention:** §1's released crop is recorded in EPSG:32634 with negative northings (x 250035…299595, y −3807585…−3739305). The same zone-34 south coordinates in EPSG:32734 carry the 10,000,000 m false northing: y 6192415…6260695 (as the Sentinel-2 assessment §2.2 records). The radar is defined in EPSG:32734.
- **Coverage:** the two tiles' valid-data polygons cover **100.0 %** of the crop (37.55 % S34E018, 62.45 % S35E018); the S34E018 data edge clears the crop's NE corner by ≈ 9.9 km. Polygons are not proof of valid pixels; the MASK decides (§8).
- **Target grid (D6): the released Sentinel-2C 60 m picture grid:** EPSG:32734, affine `(60, 0, 250020, 0, −60, 6260740)`, **827 × 1139** cells, edges x 250020…299640, y 6192400…6260740. **938,025 cells lie fully inside the crop** (columns 1–825, rows 1–1137); 941,953 touch it. The radar and Sentinel-2C pictures then share one grid exactly.
- **Source cells:** 0.0002° ≈ 18.46 m (E–W) × 22.18 m (N–S) at the crop, ≈ 8.8 source cells per 60 m target cell.
- **Seam:** the crop crosses the tiles' shared edge at −34.0°; both tiles come from the same datatake, source GRDs and processing run (`userdata.json` identical, `0f5859c0…fc15`). Checked under §8.3.

## 4. Proposed acquisition (only on Chad's separate go; command reviewed by GPT first)
| Tile | File | Bytes | Listed ETag |
|---|---|---|---|
| S34E018 | `s1_rtc_07C36A_S34E018_2025_11_26_VV.tif` | 91,008,809 | `ae3a1293de6527b1d3229ce35a8e730a` |
| | `…_VH.tif` | 94,367,407 | `5414b7551cd1f94e05267b36b8ba0c4f` |
| | `…_MASK.tif` | 130,640 | `5eb6ccc5d4bd6903c17df830d29d7833` |
| | `…_ANGLE.tif` (science checks only, never served) | 6,248,370 | `cbfc6d972b670052577b9c04cc9e76e3` |
| | `…_metadata.json`, `…_metadata.xml`, `…_userdata.json` | 4,416 + 21,527 + 3,110 | (already retained, §12) |
| S35E018 | `s1_rtc_07C36A_S35E018_2025_11_26_VV.tif` | 106,569,427 | `41e7bc0ff0b1f87136093c4aa88e6c66` |
| | `…_VH.tif` | 114,120,916 | `e1f3947736c17c993dd4eee14747b4e3` |
| | `…_MASK.tif` | 130,479 | `e02d054b6051b89edace7f0af6164f61` |
| | `…_ANGLE.tif` (science checks only) | 2,118,716 | `f3d38007d2f3116d2728815e46271989` |
| | `…_metadata.json`, `…_metadata.xml`, `…_userdata.json` | 4,225 + 21,360 + 3,110 | (already retained) |
| **Recommended set (D3)** | **14 files** | **414,752,512 B (≈ 396 MiB)** | |

- Not proposed: the AREA files (152,798,691 B together).
- The six metadata files are already retained (§12). The downloader would fetch all 14 and require them to be byte-identical to the retained copies; its transfer ceiling covers the whole request plan, including any retry, and is stated separately when the command is reviewed.
- **Packet (for GPT's review; not run):** `phase1/signals/fetch_c7r_deafrica.py`, `phase1/signals/c7r-acquisition-list.json` and `docs/concepts/SIGNALS-C7R-ACQUISITION-RUN.md`. Plan 414,752,512 B in 14 files; per-request deadlines 121–577 s (sum 3,349 s); run deadline 3,600 s. *Downloader r2 (after GPT's REVISE R1–R2):* hard deadlines enforced at every blocking step and before the file is kept; each attempt reserves size + 1 B; failed attempts are charged their full reservation and never released; transfer ceiling **528,873,443 B** (every reservation once plus one repeat reservation of the largest file; r1 said 528,873,428 B). *Downloader r3 (after GPT's r2 recheck, R1a/R1b):* no GET once the allowance has passed, also after the intent write and after setup; DNS, connect and TLS each bounded by the time left; an absolute watchdog stops any blocking step, header parsing included, at the deadline. Accounting, list and ceiling unchanged.
- **Route:** anonymous HTTPS GET, `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/s1_rtc/<tile>/2025/11/26/07C36A/<file>`. One reviewed Terminal command Chad runs himself (as for C6/C7), saving into `~/Documents/Mother Earth/_source-data/signals-sentinel1-c7r/` (private, never in Git). Sequential, with write-ahead and outcome checkpoints, size check, and MD5 = ETag where the ETag is a plain 32-hex MD5; any mismatch holds.
- **Timing:** at Chad's convenience. He is travelling, and nothing else waits on it.

## 5. Processing contract (frozen before any preview; changes need GPT and Chad)
**5.1 Inputs per polarisation P ∈ {VV, VH}.** The two tiles' P, MASK and (for checks only) ANGLE, read over the windows that cover the crop (S34E018 columns 1407–4179, rows 3821–5000; S35E018 the same columns, rows 0–1952; half-open; recomputed from the headers at build).

**5.2 Source-cell validity, in this order; the first that applies is the cell's reason:**
1. **no data:** MASK = 0;
2. **radar shadow:** MASK = 2 ("invalid, in/near radar shadow");
3. **not a number:** P not finite;
4. **non-positive:** P ≤ 0 (log10 undefined);
5. otherwise **valid** (MASK = 1, finite, P > 0).

Any MASK value other than 0, 1 or 2 stops the build. Validity is per polarisation; a cell can be valid in VV and not in VH.

*Rev 2.2 (GPT recheck clarification):* per-pixel validity comes from the provider MASK alone. The catalogue valid-data polygons are a footprint and coverage constraint, not evidence of valid measurements, and they never decide a pixel's validity. They are used only to report coverage. Any MASK = 1 pixel lying more than one source cell outside its tile's polygon is reported as information, not excluded.

**5.3 Area weighting.** Each source cell is the quadrilateral of its four corners (pixel-centre convention, edges at k × 0.0002°), transformed exactly to EPSG:32734. It is **not** a transformed centre point. For each target cell T (3,600 m²), let wᵢ be the area of each source cell's intersection with T:
- valid fraction f = Σ wᵢ over valid cells / 3,600 m²;
- if f ≥ 0.5, the value is γ⁰_T = Σ wᵢ·Pᵢ / Σ wᵢ over valid cells, **in linear power**, then 10·log₁₀(γ⁰_T) dB;
- if f < 0.5, the cell is **excluded**. *Rev 2.2 (GPT recheck clarification):* its reason is chosen **only from the invalid and uncovered contributions**, never from a larger valid one. The candidates are the four invalid reasons of 5.2 plus **not covered**: target area that no source cell of either tile intersects, computed as 3,600 m² minus the summed intersection area of all source cells. The reason is the candidate with the largest area; ties go to the order not covered, no data, radar shadow, not a number, non-positive.

Over a cell (≈ 18 m), curvature makes the corner-transform error negligible (sub-millimetre; checked at build). The implementation may use exact polygon clipping or an equivalent exact area computation. It is verified against fixtures:
- known overlaps;
- a cell whose valid area is the largest single part but below 0.5, which must take an invalid reason;
- a partly uncovered cell, whose uncovered area must be counted.

**5.4 Display (styling, not data acceptance).**
- Greyscale: a fixed dB range per polarisation maps linearly to 0–255; values outside the range clip.
- The ranges are chosen once from §8.5 percentiles over all valid crop cells and frozen before the preview. Clipping shares (low and high, per polarisation) are reported.
- Changing a range never changes a §8 acceptance threshold.

**5.5 Readout.** At the existing Landsat places: the target cell's γ⁰ in dB for VV and VH, or its exclusion reason.

**5.6 ANGLE** is read for the §8.6 characterisation only. It is never served, and it never excludes or changes a value.

## 6. Page experience (proposed)
- **Where:** a third lazy panel in §1, "Compare with Sentinel-1A radar", after the Sentinel-2C panel, enabled by the existing read-only `sg:landsat` event like the Sentinel-2C loader. No change to `signals-landsat.js` (24,996 / 30,000 B) or `signals-s2pair.js` (14,986 / 15,000 B).
- **Views:** VV and VH, separately, greyscale; per-view exclusion reasons; the places readout.
- **"How radar sees" note:**
  - the satellite **transmits** C-band microwaves at **5.405 GHz (wavelength ≈ 5.55 cm)** and measures the returning echo, so sunlight and cloud don't matter (this pass was in the evening);
  - smooth water sends the beam away (dark); rougher surfaces, vegetation and buildings send more back (brighter);
  - this product is **terrain-flattened**, which evens out the brightness differences caused by slopes, but slopes facing the satellite are still compressed (**foreshortening**) and steep ones can fold over (**layover**). Layover isn't masked in this product; areas in or near **radar shadow** are left out.
- **Time wording (explicit):** "Sentinel-1A observed about 33 hours after Landsat 9, on the evening of 26 November 2025 (≈ 17:34 UTC, 19:34 SAST). This compares kinds of measurement, not a change over time: land cover may look similar, but moisture, vegetation, the sea surface and tide, and anything moving can differ between the two observations."
- **Not shown:** no colour composite, change detection, wind or ship inference, or audio.

## 7. Limits to carry
- Different day and time (≈ 33 h); not simultaneous with Landsat or Sentinel-2. Not change detection.
- Derived product (DE Africa / Sentinel Hub processing of ESA GRDs); no ESA checksum for the derived files.
- Layover not masked (shadow only); ANGLE characterises geometry but is not a validated layover mask.
- Geolocation as recorded in the CARD4L file: EasternBias −4.4, NorthernBias −0.2, StDev 0.5 each, rRMSE 4.4 and 0.2. The fields carry no unit (presumably metres). Our registration check (§8.4) is a diagnostic.
- Radiometric accuracy as recorded: Absolute = 1, Relative = 0.1. No unit in the fields (presumably dB); not independently verified.
- *Rev 2.2 (GPT recheck clarification):* the geolocation and radiometric fields above stay qualified as recorded values with unstated units. The page makes **no public accuracy claim** from them, and no acquisition or processing test promotes "presumably" into a measured accuracy.
- γ⁰ is a normalised, unitless echo strength (shown in dB). It depends on the viewing geometry (incidence 29.7–45.5° across the swath).
- Speckle remains (the product has no speckle filter; the 2×2 block average and ≈ 8.8-cell aggregation reduce it).

## 8. Science checks and stop rules (after acquisition; results to GPT and Chad before any preview)
Each rule is fixed now. A **HOLD** stops work until GPT reviews and Chad decides. A **defer trigger** means the recommendation becomes "defer", which Chad confirms.

1. **Files:** sizes, ETag/MD5 and byte identity of the six metadata files with §12's retained copies. GeoTIFF headers: EPSG:4326, 0.0002°, 5000 × 5000, float32 (VV, VH) and uint8 (MASK, ANGLE). Any mismatch → HOLD.
2. **Valid share:** over the **938,025 target cells fully inside the crop**, count excluded cells (§5.3) for VV and VH separately, with reasons, plus their union.
   - **Defer trigger: more than 5 % excluded in VV or in VH**, implemented as the fraction excluded / 938,025 > 0.05. That is **46,902 cells or more**; 46,901 does not trigger (rev 2.2, per GPT).
   - A VV/VH difference in the excluded set larger than 1 % of the population → HOLD (unexpected for one product).
3. **Seam at −34.0°:** both tiles' 5000 × 5000 grids share the edge at −34.0° exactly (checked from the headers; a gap or overlap → HOLD).
   - **Statistic:** for each polarisation, the median of |dB(S34 last row) − dB(S35 first row)| over columns where both cells are valid within the crop's columns.
   - **Control:** the same statistic for 100 adjacent row pairs inside each tile (rows spaced evenly through the window), giving 200 control medians.
   - **Rule:** the seam median must not exceed the control medians' 99th percentile. **And** the 60 m display across the seam is inspected (Claude, then GPT) before the preview. **A visible or unexplained step → HOLD**, even if the number passes. A number above the control limit → HOLD; it may be genuine scene content, which has to be shown before passing.
4. **Registration diagnostic (relative to Landsat 9; never applied as a shift):**
   - **Features, fixed in advance:** edges, not brightness, because radar and optical respond differently. Landsat 9 B5 reflectance and radar VV dB, both on the 30 m Landsat crop grid. The radar is area-weighted onto that grid (§5.3 rules), for this diagnostic only. Each gets a fixed 3 × 3 mean then a Sobel gradient magnitude.
   - **Usable cells:** Landsat QA clear land **and** VV valid, eroded 120 m. Water is left out, because the sea surface, tide and dam levels can differ between the dates.
   - **Windows and confidence:** the C7 science r2 method unchanged (`reviews/evidence/2026-12-13-signals-c7-science/r2/c7_science_checks_r2.py`, `run_windows`/`summarise`): 256-cell tiled windows with ≥ 70 % usable, phase correlation with max lag 3 cells, "confident" at peak ratio ≥ 2 within the lag.
   - **Cross-modal tolerance:** windows are consistent within **0.5 cell (15 m)** of the median, fixed now because it's looser than C7's 0.2 cell for optical-to-optical.
   - **Measured:** ≥ 4 confident windows, of which ≥ 4 consistent. Report the median correction and length.
   - **Defer trigger:** measured length > 60 m (one display cell).
   - **Inconclusive** (fewer than 4 confident, or fewer than 4 consistent) → **HOLD**. It is never read as "below 60 m". Proceeding needs GPT's review and Chad's explicit decision, and the page would then say "relative alignment not established"; otherwise defer.
   - No parameter is tuned after seeing the result. Any change is a new, recorded revision with the earlier result kept.
5. **Value ranges:** the 0.5th and 99.5th percentiles of valid dB over the 938,025 cells per polarisation, plus land and water separately (Landsat QA). These set the §5.4 display ranges, frozen before the preview with clipping shares reported. They are styling, not acceptance.
6. **Geometry characterisation (ANGLE; information only):** the distribution of local incidence over valid crop cells, and the share of cells with local incidence < 15°, where foreshortening is strongest and layover becomes possible. Reported with the page's layover wording. Not used to mask.
7. **Size and quality:** each view encodes as lossy WebP at **q89** (as Sentinel-2C), then q85, then q80, stopping at the first that meets its cap (§9). If q80 still exceeds the cap, or a reviewer finds a q-level unacceptable (banding, speckle smeared), work **stops** and Chad chooses: defer, or raise that cap. There's no further recompression, resizing or tiling to squeeze under a cap.

## 9. Proposed page budgets (targets for Chad's decision; measured at preview)
Reference: Sentinel-2C at q89 (natural 237,624 B, NIR 210,050 B, SWIR 223,260 B; reasons PNGs 3,411–7,288 B; module 14,986 B).

| Item | Proposed cap |
|---|---|
| Radar module (`signals-s1pair.js`, new, lazy) | ≤ 15,000 B |
| Pinned JSON (places readout, ranges, credit) | ≤ 8,000 B |
| Each view picture (VV, VH) | ≤ 240,000 B |
| Each reasons underlay | ≤ 8,000 B |
| First use (module + JSON + VV + VV reasons) | ≤ 275,000 B in 4 requests |
| Second view (VH + its reasons) | ≤ 248,000 B |
| Same-page reopen | ≤ 260,000 B in ≤ 3 requests |
| `signals.html` growth | ≤ 2,500 B |
| `sources.html` growth | ≤ 2,500 B |
| `SOURCE.json` | ≤ 6,500 B |

The §1 host, its first open and the Sentinel-2C panel stay unchanged; the manifest extends from the in-force C6 pins.

## 10. Rights and credit (read in full; disposition)
**Documents read in full** (text extracted in the browser pane from the PDFs; the PDFs are not stored in Git; sha256 of the fetched bytes given):
- *Legal notice on the use of Copernicus Sentinel Data and Service Information* (EC DG DEFIS), `https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice`: 2 pages, 115,881 B, `fa2955ff48a1d82e77fc7296d63681670ecdb9d2811a0505ae60d0683b62fa64`. Linked as the governing terms by both DE Africa's specification and the AWS registry entry.
- *Licence for the use of the Copernicus WorldDEM-30* (COP-DEM-GLO-30-F), `https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf`: 3 pages, 113,786 B, `9cd37d37ea654bbcaf0a2e059e6a3a5b5f76072824d8dd860ccf274ada8951bd`. No version or date printed.
- Yuan et al. 2022, *An Operational Analysis Ready Radar Backscatter Dataset for the African Continent*, *Remote Sensing* 14(2):351 (CC BY). Read for the method: RTC "minimizes backscatter variation from changing observation geometries due to terrain"; shadow mask from normalised scattering area < 0.05, dilated by one pixel; no speckle filter.
- DE Africa specification and AWS registry entry (as rev 1; their licence lines point to the Sentinel notice, not to a separate content licence).

**Disposition:**

| Source | Status | Wording for Sources and the panel |
|---|---|---|
| **Copernicus Sentinel data** (the radar measurements, modified by DE Africa and by us) | **Required.** The notice grants reproduction, distribution, communication to the public and adaptation. "Where the Copernicus Sentinel Data … have been adapted or modified", the user must give the notice "Contains modified Copernicus Sentinel data [Year]" | "Contains modified Copernicus Sentinel data 2025." |
| **Copernicus DEM GLO-30** (used upstream by DE Africa's terrain correction) | **Precautionary, not established as required.** Article 6(a)–(c) attach to communicating or distributing the WorldDEM-30 itself, "modified or not". Mother Earth receives and shows no elevation data; whether a radar picture terrain-corrected with it counts as "adapted or modified" DEM is not established. Including the wording is a choice, and is labelled as such | "Terrain correction by Digital Earth Africa produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved." plus "The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30." |
| **No endorsement** | Required by DEM Article 6(d) if that licence applies; kept regardless as good practice | No logos; no wording that implies ESA, the EU, DLR, Airbus or DE Africa endorse Mother Earth |
| **Digital Earth Africa `s1_rtc`** (processing) | **Citation requested** (AWS registry "How to cite"); not a licence condition | "Sentinel-1 RTC (`s1_rtc`), Digital Earth Africa, accessed [date] from https://registry.opendata.aws/deafrica-sentinel-1; method: Yuan et al. 2022, doi:10.3390/rs14020351." |
| **Mother Earth's own processing** | Our statement | "Resampling to 60 m, dB pictures and readouts by Mother Earth." |

Separation is kept: radar data (Copernicus) → processing and DEM provenance (DE Africa, Copernicus DEM) → Mother Earth's display. No unresolved condition remains that would gate acquisition; if GPT finds one, it becomes a gate. This is a reading of the published texts, not a legal opinion, and no provider was contacted.

## 11. Decisions for Chad (after GPT's recheck)
| ID | Decision | Recommended |
|---|---|---|
| D0 | Build or defer | **Build, bounded**; defer is valid |
| D1 | Date | 26 Nov 2025, S1A, relative orbit 29, ≈ 17:34 UTC |
| D2 | Route | R1 DE Africa `s1_rtc`, anonymous |
| D3 | Files | **14 files, 414,752,512 B (≈ 396 MiB)**: VV, VH, MASK, ANGLE and three metadata files per tile; ANGLE for checks only, never served |
| D4 | Views | VV and VH, greyscale, separately; no composite |
| D5 | Display ranges | from §8.5 percentiles, frozen before preview, clipping reported |
| D6 | Grid and resampling | Sentinel-2C 60 m grid (827 × 1139, EPSG:32734); §5.2–5.3 validity, polygon area weighting, f ≥ 0.5 |
| D7 | Time wording | as §6 |
| D8 | Budgets | §9 caps |
| D9 | Stop rules | §8 as written (5 % per polarisation; seam rule with visual hold; registration > 60 m defers, inconclusive holds; size ladder q89 → q85 → q80, then stop) |
| D10 | Credit | §10 disposition, including the precautionary DEM wording |
| D11 | Acquisition | one Chad-run Terminal command after GPT reviews it; timing at Chad's convenience |
| D12 | Evidence | as now: small bodies retained in Git (§12); the imagery stays private on the Mac |

## 12. Retained evidence (`reviews/evidence/2026-12-15-signals-c7radar-assessment/`)
- `RESPONSES.md`: every request in full, who fetched it, bytes, sha256, and which claims rest on it.
- `bodies/`: 12 retained bodies.
  - 10 fetched by GPT on 15 Dec (from its review evidence): both tile listings, both tiles' `metadata.json`, `metadata.xml` and `userdata.json`, and the CDSE GRD STAC response (these 9 are hash-identical to Claude's in-page digests of the same requests); and the Planetary Computer collection (GPT only; Claude did not hash its own read).
  - 2 fetched by Claude: the CDSE OData product list with `$select=Name`, and the same request with all fields (saved through Chad's browser save dialog; sha256 equal to rev 1's in-page digest; the same 56 names).
- `c7r_geometry.py` with `c7r_geometry.out.txt`: a deterministic recomputation from those bodies (not a fresh catalogue query).

Historical catalogue responses may change later; the retained bodies are what this assessment relied on.

## 13. Next
GPT's focused recheck of R1–R3. Then Chad's D0–D12. If build: GPT reviews the acquisition command → Chad's acquisition go → §8 checks → preview → RC → Chad's Approve line. If defer: plan §9 records C7 radar as deferred by Chad. Nothing here authorises acquisition, an account change, provider contact, implementation, merge or deployment.
