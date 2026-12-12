# SIGNALS C1: D15 feasibility pilot results (five GOES-18 SUVI 131 Å composites), for GPT's review

> **12 Dec 2026, after GPT's pilot review (PASS, filed as `reviews/2026-12-12-signals-c1-pilot-review-gpt.md`):** saturation wording narrowed, the early-frame wording narrowed, and the §4 time offset replaced with exact labelled intervals. The empty-primary-HDU correction is added to §7. The full 60-frame results are in `SIGNALS-C1-FULL-RESULTS.md`; the five-frame L/H in §5 is superseded there and is not frozen.

12 Dec 2026 · Claude. Branch `signals-c1-assessment`, on top of assessment rev 2 at `b3be6f51`, which GPT's recheck passed. Times are SAST unless marked UTC.

- **Private and public material:** the FITS files and every image made from them are **PRIVATE on Chad's Mac**. This document and its public evidence hold only file identities, header values and numbers; no image is in Git.
- **D4 (source use) remains unresolved.** Nothing here is published, deployed or contacted.

## 0. Chad's go (12 Dec 2026, verbatim scope)
> Go ahead with D15 only: acquire the five GOES-18 SUVI L2 131 Å v1-0-2 files for 11 November 2025, windows starting 08:00, 09:48, 10:04, 10:16 and 10:36 UTC—8,133,120 B total. Keep the FITS files and diagnostic renders private. Perform the header, integrity and visual checks in §8.1, then return the pilot results for GPT review before any full acquisition or website build. D4 remains unresolved. No provider contact, publication, XRS download or deployment is authorised by this go. Carry GPT's pre-build clarifications forward.

GPT's rev 2 recheck (PASS for the owner decisions and the bounded pilot) is filed unchanged as `reviews/2026-12-12-signals-c1-assessment-r2-recheck-gpt.md`, with its evidence ZIP.

## 1. Bottom line
- **The pilot shows the product is usable as an illustrative picture of this flare.**
  - In all five windows the event is visible where it should be: the later compact bright core is not apparent at 08:00 or 09:48; a compact very bright core at 10:04, a bright loop arcade at 10:16, and fading by 10:36.
  - No frame is marked degraded, and each combines exactly three exposures (long, short, short-flare).
  - No composite pixel reaches the file's nominal saturation threshold (`SAT_THR`). This does not show that no input exposure saturated.
  - At the inspected scales there are no seams, doubled structures or missing blocks.
- **It does not show that the radiometry or NOAA's exposure weighting is correct.** NOAA's fault notice still applies (§6), and the page wording stays illustrative only.
- **New facts that change the assessment:**
  - The headers give the **actual exposure times**: three exposures at about 8, 18 and 28 s after the window start. This corrects rev 2's assumption of about 01:20–01:40 into the window. The page can state the exposures, not just the window.
  - A NOAA comment in every header calls the file "an experimental product", which "should not be expected to be archived at any NOAA site". That bears on stability and on D4.
- **Decisions this pilot informs** (§8): D4 (ask NCEI; the pilot now gives a concrete basis for the question), D3/D13 (full acquisition size), D6 (how to treat the flare core on the fixed display range), and corrections to rev 2 §7/§9/§12.

## 2. Acquisition and integrity
- **Source:** `https://archive.data.noaa.gov/satellite-spaceweather/GOES-R/GOES-18/SUVI/suvi-l2-ci131/2025/11/11/`, anonymous HTTPS.
  - The workspace and Mac shells are both refused this host by their network allowlists, so the files were fetched in Chad's Chrome: 05:13:58–05:14:04 UTC, measured.
  - Chrome held them at its download prompt until Chad allowed them. They were in `~/Downloads` by 05:24 UTC and were then moved to `~/Documents/Mother Earth/_source-data/signals-suvi/pilot/` (PRIVATE).
- **Checks, all five files:**
  - size equal to the listed `Content-Length`;
  - **MD5 equal to the server ETag**, which settles rev 1's inference for these files;
  - FITS `CHECKSUM`/`DATASUM` verified by astropy 8.0.3, with no warnings;
  - sha256 recorded: `reviews/evidence/2026-12-12-signals-c1-pilot/pilot-fits-sha256.txt`.
- **Disclosure:** Claude's first ETag check showed the 10:36 file as a mismatch. That was Claude's transcription error: the checkpoint file had the 10:24 window's ETag on the 10:36 line. The evidence list (`suvi-ci131-g18-20251111-0800-1200-head.txt`) gives `2acaf99e…`, which equals the file's MD5. The line was corrected and re-checked, and all five match.
- **Total downloaded:** 8,133,120 B, exactly as approved. Nothing else was fetched; no XRS file was downloaded.
- **Analysis location:** copies were staged into this session's private cloud workspace for analysis (Claude Science compute; astropy 8.0.3, NumPy 2.5.3, Pillow 13.0.0) and are deleted after use (§9). The Mac's compute VM cannot see the Mother Earth folders.

## 3. File structure and header facts (all five identical unless shown)
- **HDUs:**
  - 0: an empty primary;
  - 1: `COMPRESSED_IMAGE`, a tile-compressed 1280 × 1280 float32 image in `W m-2 sr-1` (`BUNIT`);
  - 2: a table of the source L1b file names.

| Keyword | Value | Meaning for C1 |
|---|---|---|
| `TELESCOP` / `INST_ID` / `ORB_SLOT` | G18 / FM3 / GOES-West | same spacecraft as the §10 XRS curve |
| `WAVELNTH` | 131 | channel confirmed |
| `VERSION` / `PROD_ENV` / `DATA_SRC` / `PRODSITE` / `L1BPROD` | 1-0-2 / NCEI Science / Non-Realtime / NCEI-SPADES-RETRO / WCDAS | science set, produced retrospectively from operational L1b |
| `DATE` (file made) | 2025-11-12T02:18:49 to 02:21:21 | made **after** the 21 May 2025 fault began; no sign of a later fix |
| `MRG_MTHD` / `WGHTFILE` | ci_std_merge / `suvi-G18-l2_wghts-LUT_v5.h5` | the lookup-table weighting NOAA says "will not operate correctly" while the fault stands |
| `GIT_HASH` | bc45e8aed4d004bdf1a00d71dc8320a7b0e19bd6 | identical in all five |
| `NUM_IMGS` / `N_LONG` / `N_SHORT` / `N_SH_FL` | 3 / 1 / 1 / 1 | full input set in every window |
| `DEGRADED` / `EMPTY` | False / False | **the degraded flag is `DEGRADED` (boolean)**; no pilot frame is degraded |
| `ECLIPSE` / `YAW_FLIP` | 0 / 0 | no eclipse; upright |
| `DATE-BEG` | window start, for example 2025-11-11T10:04:00.000 | equals the file-name window in all five |
| `DATE-OBS` / `DATE-END` | earliest / latest exposure, for example 10:04:08.380 / 10:04:28.415 | **actual exposure span:** 08:00:08.000–08:00:28.037; 09:48:08.330–09:48:28.367; 10:04:08.380–10:04:28.415; 10:16:08.416–10:16:28.453; 10:36:08.478–10:36:28.513 UTC |
| Table HDU (sources) | three L1b files per window, starting at about +08 s, +18 s and +28 s | the exposures that make each composite |
| `EXPTIME` | 1.0 | the long exposure's time (as stated) |
| `CRPIX1/2`, `CDELT1/2`, `CROTA`, `PC` | 640.5, 640.5 / 2.5″ / 0.0 / identity | centred, north-up in WCS terms; display needs the usual row flip (FITS row 1 is south) |
| `DIAM_SUN` | 775.417–775.437 px | the solar diameter for the aperture (§5), so no fallback was needed |
| `SAT_THR` | about 27,665–27,710 W m⁻² sr⁻¹ | nominal saturation threshold; **no composite pixel at or above it in any frame** (says nothing about the input exposures) |
| `IMG_MAX` | 3.27 (08:00), 9.29 (09:48), 3,147.3 (10:04), 1,134.3 (10:16), 310.0 (10:36) | maximum values in the file's units, which NOAA says are wrong; **not shown on any page**, and recorded here only as file facts |
| `DOI` | https://doi.org/10.25921/D60Q-G238 | matches the catalogue citation |

- **NOAA's header comment, in all five, summarised:**
  - the file is a weighted average of operational L1b files;
  - it was made in non-real time and "may have only one source file which might cause errors";
  - it "should be considered an experimental product" and "should not be expected to be archived at any NOAA site".
  - The comment also gives a contact address, which is not reproduced here.
- **Full keyword table (public):** `reviews/evidence/2026-12-12-signals-c1-pilot/pilot_header_keywords.csv` (no contact data).
- **Full header dumps:** private (`renders/headers/` in the pilot folder).

## 4. Timing against the X-ray curve
- **Exposures:** each composite's three exposures fall at about 8–28 s after its window start.
- **10:04 window:** its exposures (10:04:08–10:04:28) lie inside XRS minute 10:04–10:05, the X5.1 peak minute in NOAA's flare summary.
- **09:48 window:** its exposures end at 09:48:28, before NOAA's 09:49 flare start. The flare's absence there is therefore consistent and not a fault.
- **Consequence for the design:** the caption can state "made from exposures at 10:04:08–10:04:28 UTC". For the other three minutes of a window, the readout can say so: for example, for the 10:04 image (exposures 10:04:08–10:04:28 UTC), the **start** of XRS bin 10:06 lies 1 min 32 s to 1 min 52 s after the exposure span, and the **whole** 10:06–10:07 bin lies 1 min 32 s to 2 min 52 s after it. Any offset shown must say whether it is to the bin start or the whole bin (GPT pilot review).
  - This is more precise and more honest than the window alone.
  - It replaces rev 2 §7's guess (about 01:20–01:40 into the window), which was wrong for these files.

## 5. The §9 transform, applied (private renders)
- **Aperture:** radius 1.10 R☉ about the header Sun centre, with R☉ = `DIAM_SUN`/2. After 2 × 2 aggregation the centre is (319.5, 319.5) and the aperture holds 142,868 pixels per frame.
- **Population:** valid aggregated pixels inside the aperture, across the five frames: **714,340**.
- **Display range (linear input units, NumPy linear percentiles):**
  - L (1st percentile) = **0.0158039**;
  - H (99.99th percentile) = **355.123**.
  - Recorded in `pilot-transform.json`. The population is ≥ 1,000 and H > L, so this is not a degenerate case.

| Window | Invalid 2 × 2 blocks | Clipped low | Clipped high |
|---|---|---|---|
| 08:00 | 59,277 | 1.677 % | 0 |
| 09:48 | 59,040 | 1.707 % | 0 |
| 10:04 | 55,511 | 0.152 % | **0.0329 %** |
| 10:16 | 55,643 | 0.255 % | **0.0175 %** |
| 10:36 | 57,340 | 1.210 % | 0 |

- Invalid blocks are 2 × 2 blocks with no positive finite value. They lie mostly off the disk: 256,794–386,428 native pixels per frame are ≤ 0, and none is non-finite.
- **Flare core on the fixed range:** at 10:04 and 10:16 the core exceeds H, so a few dozen aggregated pixels display as white and are clipped. At 10:04 only 38 native pixels exceed half of the frame maximum.
  - Setting H to the set maximum (3,147) instead would darken every other frame.
  - This is a display choice for D6 (§8). Neither option is a radiometric statement.
- **Location, for the record only (not for the page):**
  - the brightest pixel at 10:04 is at native row 770, column 776 (0-based);
  - in the header WCS that is about +341″, +326″ from Sun centre, about 0.49 R☉: the north-west quadrant;
  - this carries the stated ±1 pixel and ±0.25° roll caveats;
  - no active-region identification is claimed.

## 6. What the visual audit established, and what it cannot
**Inspected (private renders in `renders/`):** full-disk renders on the fixed range (`fixed_*`, `sheet_fixed.png`); a per-frame neutral stretch for comparison (`perframe_*`); 400 × 400 native-pixel crops around the flare at 2× zoom (`crop_fixed_*`, `sheet_crop.png`); and 120 × 120 native-pixel core crops on each frame's own high range (`core_highrange_*`, `sheet_core.png`).

**Established (Claude's inspection):**
1. **The event is visible.** The later compact bright core is not apparent at 08:00 or 09:48 (this is not a claim that there was no flare anywhere on the Sun). A compact, very bright core with an emerging bright structure at 10:04. A bright, elongated loop or ribbon arcade at 10:16. A dimmer arcade at 10:36. The time order is plausible against the XRS curve.
2. **No gross artefacts at these scales:** no seams, tile or block boundaries, doubled or ghosted structures, or blocks of missing data on the disk.
3. **No visible step or ring in the core** at the brightness where the merge might switch between exposures. Sampled rows through the peak rise and fall without plateaus.
4. **No composite pixel reaches the file's nominal saturation threshold.** This does not establish that no input CCD exposure saturated; the composite combines exposures and NOAA's calibration warning still applies.
5. **Straight bright streaks** radiate from the flare core at 10:04 and 10:16. They are an image feature to disclose. Their cause is not established from NOAA's documents read here, so the page would call them "bright streaks around the flare in the image", with no explanation unless a source is found.

**Cannot be established by looking:**
- whether NOAA's exposure weighting (LUT v5, under the fault notice) assigned correct relative brightness inside a frame or between frames;
- radiometric values or ratios;
- that "brighter on screen" means more emission;
- the effective resolution;
- whether subtle merge artefacts exist below what these renders show;
- how the other 55 windows look.

These limits keep D5 and D9 as written: illustrative wording only, and an all-frame audit with withholding at any full build.

## 7. Corrections to assessment rev 2 found by the pilot (to apply at the next assessment revision, before any build)
- **Image HDU (GPT pilot review):** the primary HDU is empty. The builder reads the `COMPRESSED_IMAGE` extension (HDU 1 here), checks its logical type and shape (float32, 1280 × 1280) and the source table, and fails on any other layout. It must not assume primary-HDU data.
- **§7 timing:** replace the "about 01:20–01:40 into the window" expectation with the header facts: `DATE-OBS`/`DATE-END` and the source table give the actual exposure span. The caption and readout use them (§4).
- **§5 item 2 and §12.2:** the degraded keyword is `DEGRADED` (boolean). The index records it per window.
- **§9:** the aperture radius comes from `DIAM_SUN` (present in all five), so no fallback was needed here. The row flip for north-up display is part of the transform record. The flare-core clipping choice joins D6 (§8).
- **§3.1 / §4 / D4:** add NOAA's own header note ("experimental product… should not be expected to be archived at any NOAA site"). Pin the exact files by sha256 and keep them privately, which is already the plan. Any later rebuild re-checks NOAA's current versions.
- **GPT's pre-build clarifications, carried unchanged:** the withheld-index schema branches; the resume and latest-minute rules; the resource-bound proof under held decodes; pinning the header names, WCS/aperture and transform/codec details; the 600 B and 14,000 B figures as provisional targets.

## 8. Decisions this informs (for Chad after GPT's review; Claude's recommendations, not decisions)
| # | Question | Claude's recommendation |
|---|---|---|
| D4 | Source use. The pilot confirms the product shows the event, so the NCEI question can be concrete | **(a) ask NCEI first**: a short draft goes to Chad (no names or addresses in Git) and is sent only on his word. The public release waits for the answer |
| D3 / D13 | Full acquisition | **F-a, all 60 windows, 97,289,280 B** (the five pilot files count towards it: 55 more files, 89,156,160 B), only on a separate go. The all-frame audit decides any withholding |
| D6 | Flare core on the fixed range | **(a)** keep H = 99.99th percentile (core clipped white in 2 frames, about 0.03 % of aperture pixels; disclosed in the frame table), or (b) H = set maximum (core intact, rest darker). Recommend **(a)**: it keeps the rest of the Sun legible, and nothing on the page is a measurement |
| Timing wording | Readout | use the exposure span from the headers (§4) |

## 9. Private material and cleanup
- **On the Mac, never committed or published:** `_source-data/signals-suvi/pilot/` holds:
  - the five FITS files;
  - `SHA256SUMS`, `ETAGS.txt`, `CHECKPOINTS.md`;
  - `renders/`: 18 PNG renders and 3 sheets, `transform.json`, the keyword CSV and 5 full header dumps (28 files);
  - `pilot-renders-PRIVATE.zip` (1,908,933 B, sha256 `fde0d6f2e5a796d081e40c7b0d3093ecf8ef4d60aa381fae8d60f3ec0af61072`).
- **GPT can read these at that path.**
- **Workspace copies** (staged FITS and generated renders) are deleted after this commit, and the deletion is reported in the reply. `~/Downloads` holds none of the files: Chrome's temporary file was resolved into the moved files.

## 10. Carried unchanged
- D4 unresolved. No provider contact, publication, XRS download or deployment.
- The XRS byte-identity gate (346,913 B, at or after 18 Dec, on Chad's go).
- All other SIGNALS items, limits and owner decisions. Unified Workspace parked.
- The C4 175-path manifest and verifier stay in force; no served file changed.
