# SIGNALS C1: GOES-18 SUVI imagery paired with the §10 X-ray curve. Assessment rev 1 (docs only)

12 Dec 2026 · Claude. Branch `signals-c1-assessment` from main `dc14c9b0297a93db4e74a92027b59f41c82ad618`. Workflow `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3, docs-only adaptation. For GPT's review, then Chad's decisions.

**This assessment did not download, build, contact anyone or change anything served.** All source facts below come from NOAA's own pages, read in this thread: listings, documentation PDFs and HTTP `HEAD` responses (headers only). PDFs were read in the browser's memory, and none was saved. No SUVI file content (FITS bytes or header) has been read; every statement that depends on file contents is marked **to verify at acquisition**. Times are SAST unless marked UTC.

## 0. Chad's go (12 Dec 2026, verbatim scope)
> select C1 next: GOES-18 SUVI imagery paired with the existing §10 X-ray curve. Go ahead with the bounded docs-only assessment under workflow v1.3. Establish the source and reuse terms, suitable wavelength channel, verified spacecraft/timestamps, proposed frames, image processing, and how image selection links honestly to the XRS cursor. Cover independent failure handling, payload budgets and meaningful acceptance checks. Identify the exact proposed files and download sizes for my decision. Keep the 18 December XRS re-release dependency explicit and explain how it affects acquisition, build and release sequencing. Return the assessment and numbered decisions for GPT review before acquisition or implementation. Carry all remaining SIGNALS work and limits unchanged; Unified Workspace stays parked.

## 1. Summary
- **Feasible, with two findings that shape it.**
  1. **Reuse terms:** NOAA's SUVI L2 ReadMe (November 2026) says "Do not redistribute these files" and asks for users to be referred to NCEI. The catalogue record gives no licence; it calls the work a "U.S. Government Work" and gives a citation and DOI. So the FITS files must never be hosted, and showing derived renderings needs an explicit decision (D4).
  2. **Known radiometric fault covering our date:** from about 17:00 UTC on 21 May 2025, the L1b physical units are wrong, the composite weighting "will not operate correctly", and 94 Å is the worst affected (about 1.8× too bright). 11 Nov 2025 is inside this period. So the images can be shown only as relative-brightness pictures, never as measurements, and each frame needs a visual audit before release (D5, D9).
- **Source:** GOES-18 SUVI Level-2 high-dynamic-range composites (science set, file version `v1-0-2`), now at NOAA's archive host `archive.data.noaa.gov/satellite-spaceweather/` after the SUVI migration to SPOT. The old `data.ngdc.noaa.gov` SUVI paths redirect today (§3.2).
- **Same spacecraft as the curve:** the X-ray curve is GOES-18 XRS. SUVI on GOES-18 gives the same vantage point and the same UTC time system, with no light-travel offset between the two.
- **Channel recommended: 131 Å.** In a flare, Darnel et al. (2022, Table 4) attribute 131 Å emission mainly to Fe XXI (0.45), Fe XXIII (0.31) and Fe XX (0.14), at log T 7.0–7.2. Outside flares, Fe VIII (log T 5.6) dominates. So 131 Å shows the hot flare plasma when it is there, and it is less affected than 94 Å by the units fault.
- **Frames:** all 60 four-minute composites from 08:00 to 12:00 UTC exist in every channel. In 131 Å they total **97,289,280 B** (1,615,680–1,635,840 B each). Recommended: all 60 (F-a), so every X-ray minute has the one window that contains it. Smaller options are in §8.
- **Link to the cursor:** the selected X-ray minute shows the composite whose four-minute window contains it. The readout states the window and the input exposure times taken from the file's metadata (to verify at acquisition). There is no interpolation and no implied cause.
- **18 Dec XRS re-release:** acquisition and the preview can go ahead now, because they don't depend on it. The release-candidate freeze must wait for a recorded recheck of NOAA's XRS bytes after 18 Dec (§13).

## 2. What §10 shows now (released 3 Dec, merge `112731a` of `ece7f0f`; carried unchanged)
- **Data:** the pinned `assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json` (16,255 B), from NOAA NCEI XRS L2 science 1-minute averages and the flare summary, data version **v2-2-2** (GOES-18).
  - Window: 08:00–12:00 UTC, 240 minute records; stamps are record starts.
  - Five markers: X5.1 start 09:49, peak 10:04 and end 10:17; M1.4 peak 08:09; C6.8 peak 08:38.
- **Module:** `signals-solar.js` (24,991 B against Chad's 30,000 B cap; first open 41,246 B against 50,000 B, in 2 requests).
  - It holds one selected minute `S.sel` (0–239). The keyboard (arrows, Page Up/Down, Home/End) and pointer move it, and an `aria-live` readout shows the minute in UTC and SAST.
  - The selection starts at the X5.1 peak.
- **Rights already used for §10:** each XRS NetCDF file says "These data may be redistributed and used without restriction." SUVI's terms are different (§4).
- **Re-release note (X15):** NCEI's XRS ReadMe (dated 16 Nov 2026), Table 4, lists v2-2-2 as "initial release 6 Oct 2026, re-release 18 Dec 2026". The released files are pinned, and the server's bytes are rechecked before any rebuild.
  - **Read in this thread (12 Dec; no clock reading kept):** `HEAD` on `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc` gives 300,960 B, Last-Modified 16 Nov 2026 07:51:01 GMT, and `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc` gives 45,953 B, Last-Modified 16 Nov 2026 07:54:20 GMT. Both equal the retained copies' recorded size and server date. Not re-released yet.
  - The XRS directory on `data.ngdc.noaa.gov` still lists normally. Only SUVI has moved (§3.2).

## 3. Source
### 3.1 The product
- **SUVI L2 Composite Images:** high-dynamic-range images, one channel each, built by NCEI as a weighted average of the co-aligned L1b exposures in a **four-minute observation window**.
  - **Exposures:** long (1 s) and short-flare (0.005 s, with an extra filter). 94 Å and 131 Å also take a short exposure (0.005 s) without the extra filter.
  - **Weighting:** from lookup tables, favouring the long exposures at low and moderate signal and the short ones in bright regions and flares.
  - **Geometry and format:** 1280 × 1280 pixels at 2.5″ per pixel; centred, cosmic-ray-cleaned, rotated so that solar north is up; FITS.
  - Sources: the L2 Full Maturity ReadMe (November 2026) and the NCEI guide for SDO/AIA users (4 Dec 2024), pp. 4–5.
- **Science versus operational set:** the guide (p. 6) separates the operational L2 files (`ncei.noaa.gov/data/goes-r-series-l2-operational-space-weather-products/`) from the L2 data "produced using the latest algorithms", which are "more suitable for scientific purposes". Those were linked at the `data.ngdc` tree, which is now migrated to `archive.data.noaa.gov`. The `dn_…_v1-0-2.fits` files below come from that migrated tree.
- **Maturity:** SUVI L1b is at Full Validation Maturity for GOES-18 (review held 30 Nov 2023), per the L2 ReadMe. "Incremental product improvements may still be occurring."
- **Citation (catalog.data.gov record):** Darnel, Jonathan; Seaton, Daniel; Hsu, Vicki (2018): GOES-R Series Level 2 Solar Ultraviolet Imager (SUVI) Products. NOAA National Centers for Environmental Information. DOI 10.25921/D60Q-G238. The record's metadata date is 2 Dec 2025, updated 6 Dec 2025.
- **Instrument paper:** Darnel, J. M. et al. (2022), "The GOES-R Solar UltraViolet Imager", Space Weather 20(4), e2022SW003044. CC BY according to NOAA's repository record (`repository.library.noaa.gov/view/noaa/39478`), read in full text in the browser for Table 4.

### 3.2 Where the files are now (migration)
- **NCEI alerts page, read 12 Dec:** "GOES-R SUVI Data Migration" (active 17 Nov – 14 Dec 2026). All GOES-R SUVI data "have been migrated to the Space Weather Portal (SPOT)", and the direct links were updated.
- **Today's behaviour:**
  - The legacy path `data.ngdc.noaa.gov/…/goes18/l2/data/suvi-l2-ci131/2025/11/11/` redirected the browser to the SPOT home page.
  - From a script, the same request failed (cross-origin redirect).
  - NCEI's SUVI product page now links GOES-18 SUVI to `https://archive.data.noaa.gov/satellite-spaceweather/index.html#GOES-R/GOES-18/SUVI/` (an S3 browser). The files are fetched at `https://archive.data.noaa.gov/satellite-spaceweather/GOES-R/GOES-18/SUVI/<product>/2025/11/11/<file>`.
- **SPOT summary movies:** SPOT lists L2 movies for GOES-18 SUVI, but for 2025-11-11 it shows "No static plots available". So a frame-by-frame look before acquisition was not possible.
- **Consequence:** the host has changed since §10 was built. The REGISTER entry and Sources must name the archive host and the SUVI DOI, and the acquisition record must state the host actually used.

### 3.3 Availability, 08:00–12:00 UTC on 11 Nov 2025 (HEAD only, 12 Dec 2026)
| Channel | Files | Size range (B) | Total (B) |
|---|---|---|---|
| ci094 | 60 / 60 | 1,491,840 – 1,514,880 | 89,959,680 |
| **ci131** | **60 / 60** | **1,615,680 – 1,635,840** | **97,289,280** |
| ci171 | 60 / 60 | 1,782,720 – 1,788,480 | 107,098,560 |
| ci195 | 60 / 60 | 1,883,520 – 1,892,160 | 113,241,600 |
| ci284 | 60 / 60 | 1,730,880 – 1,739,520 | 104,172,480 |
| ci304 | 60 / 60 | 1,745,280 – 1,771,200 | 105,917,760 |

- **Exact 131 Å list:** `reviews/evidence/2026-12-12-signals-c1-assessment/suvi-ci131-g18-20251111-0800-1200-head.txt`, one line per file with name, `Content-Length` and `ETag`. Read 12 Dec 2026, 04:42:05 UTC (06:42:05 SAST); sha256 `2b6ceddb30ca8cce9963ac579c6d74a1e39f126fba0186cc1fd8ce5e3b9f02fe`, computed identically in the browser and in the workspace.
- **Last-Modified:** 7 Nov 2026 11:50:10–11:50:26 GMT for all of them.
- **Windows** start on multiples of four minutes (`s…080000Z_e…080400Z`, …). So every one-minute XRS record lies entirely inside exactly one window.
- **ETags** are 32 hexadecimal characters. That they equal each file's MD5 is an **inference**, to check at acquisition (§12).
- **Flare-location reports** (`suvi-l2-flloc`, NetCDF, about 114 KB each) exist for 57 windows that day, including 08:08–08:20, 08:40 and every window from 10:00. There are none for 09:48–09:56, although the X5.1 was rising from 09:49. That is NOAA's classifier output, not a statement about the Sun. Not proposed for use (D14).

## 4. Reuse terms
| Source | What it says |
|---|---|
| SUVI L2 Full Maturity ReadMe (Nov 2026), p. 6 | "Do not redistribute these files." Refer all users to the NCEI distribution site; acknowledge GOES data where possible |
| SUVI L1b Full Maturity ReadMe, p. 4 | The same sentence |
| catalog.data.gov, SUVI L2 record | "No license information was provided"; "Cite as: Darnel; Seaton; Hsu (2018)… DOI 10.25921/D60Q-G238"; use constraints disclaim warranty; work by U.S. Government employees "is considered a U.S. Government Work" |
| Comparison | §10's XRS files carry "may be redistributed and used without restriction". SUVI's terms are **not** the same and must not be borrowed from XRS |

**What follows, as an interpretation for GPT's review and Chad's decision (not a legal opinion):**
- **Never redistribute the FITS files.**
  - Keep them privately on the Mac under `_source-data/signals-suvi/`.
  - Never put them in Git or any release, and don't link to Mother Earth copies.
  - Link users to NCEI's SUVI page and the archive.
- **Derived renderings:** a downscaled, display-stretched, lossy picture made from a file is not the file, and the catalogue calls the data a U.S. Government Work. Showing such renderings, credited and cited with a link to NCEI, is consistent with "refer all users to the NCEI site", but NOAA doesn't say so in terms.
  - **Option (a):** proceed on that reading, with the wording in §11 and no numeric radiance.
  - **Option (b):** Chad first sends NCEI's SUVI contacts (listed in the ReadMe) a short question, drafted to him first, and C1 waits for the reply.
  - **Recommendation:** (a), unless GPT reads the terms differently. Any later NCEI statement overrides it, and the evidence principle applies (WORKING-RULES §4): withdraw if told otherwise.
- **Credit line (proposed):** "Images: NOAA GOES-18 Solar Ultraviolet Imager (SUVI), Level 2 131 Å composites, NOAA NCEI (Darnel, Seaton & Hsu 2018, doi:10.25921/D60Q-G238). Shown as processed pictures by Mother Earth; not NOAA's files; no NOAA endorsement implied."

## 5. Known issues that bind the design (NOAA's own lists)
1. **Units fault from about 17:00 UTC, 21 May 2025** (L1b known issue 3; L2 composite issue 3): "the reported physical units in the L1b data are known to be wrong"; 94 Å is "too bright by about a factor of 1.8"; for composites, "the compositing algorithm based on lookup tables will not operate correctly". For L1b, the ReadMe says not to take INSTRESP or the units "at face value". **11 Nov 2025 is inside this period.**
   - **Design response:**
     - no radiance value is shown anywhere;
     - brightness is stated as relative, on one fixed display scale across all frames (§9);
     - a visual audit of every proposed frame is made before freezing (D9);
     - the page states the issue in one sentence with its source.
2. **"Degraded" composites:** when only one L1b input is available, mainly in 131 Å, 171 Å and 284 Å, "no true high dynamic range image can be produced" and the file is marked degraded in its metadata. **To verify at acquisition:** read the keyword per frame and label degraded frames.
3. **Imperfect cosmic-ray removal;** fast-moving structures can produce artefacts (for example "two CME fronts").
4. **Geometry:** a roll-angle error of about ±0.25° with a 24-hour period; the Sun-centre keywords can be wrong during special operations. Nothing here measures positions, so both are disclosed only.
5. **Intercalibration between SUVIs** is not finalised (up to about 35 % difference). One instrument is used throughout.

## 6. Channel choice
Darnel et al. (2022), Table 4, gives the fraction of emission by ion for coronal hole, quiet corona, active region and flare (FL) conditions:

| Channel | Flare (FL) | Non-flare (AR) |
|---|---|---|
| 94 Å | Fe XVIII 0.89 (log T 6.9) | Fe X 0.25, Fe XVIII 0.24, Fe XIV 0.14 … |
| **131 Å** | **Fe XXI 0.45 (7.1), Fe XXIII 0.31 (7.2), Fe XX 0.14 (7.0)** | **Fe VIII 0.78 (5.6)** |
| 171 Å | Fe IX 0.75 | Fe IX 0.89 |
| 195 Å | Fe XXIV 0.34, Fe XII 0.16 … | Fe XII 0.58 |

- **131 Å** is the channel whose flare emission comes from the hottest ions and whose quiet emission comes from cool plasma, so the X-ray peak should be most visible in it. NOAA treats 94 Å and 131 Å as "most sensitive to high-temperature solar plasma" (paper, imaging-sequence section).
- **94 Å** is the most affected by the units fault (1.8×), so it is not recommended.
- **171 Å or 195 Å** show the surrounding loops better and could be a later context option. That would double the frames and the budget (D2).
- **Page wording, from the table and not beyond it:** "131 Å shows very hot flare plasma (around 10 million K) when a flare is under way, and much cooler plasma otherwise." Two conditions apply to the 10 million K figure: the "approximately" stays with it, and the log T values are characteristic peak temperatures from the paper, not a temperature measurement.

## 7. Spacecraft and timestamps
- **Same spacecraft:** GOES-18 for both instruments, so both are seen from the same place and stamped in UTC by the same ground system. No light-travel correction applies between them; both are observation times at GOES-18.
- **XRS:** one-minute averages stamped at the record start, `[t, t+60 s)` (pinned SOURCE).
- **SUVI L2 file names** carry the window start and end (`s…Z_e…Z`, UTC; AIA guide p. 7). A composite **is not an instant**: it combines the channel's L1b exposures taken within the window.
  - In NOAA's regular four-minute sequence (AIA guide, Table 2), the three 131 Å exposures fall at about 01:20–01:40 into the window, if the window starts with the sequence.
  - Hourly calibration sequences replace other slots, not 131 Å, according to that table.
  - **To verify at acquisition (all from the file header):**
    - the window keywords;
    - the times of the contributing L1b exposures, if recorded (the ReadMe says L2 metadata "captures the entire processing pipeline" including L1b metadata);
    - the degraded flag;
    - the units and the rotation and centring state.
  - If exposure times are not in the header, the page states the window only. It never shows an invented instant.
- **Light travel from the Sun (about 8.2 minutes)** applies equally to both instruments. No offset between the curve and the image comes from it.

## 8. Proposed frames (131 Å, GOES-18, 11 Nov 2025)
| Option | Windows | Files | Download (B) | What the cursor does |
|---|---|---|---|---|
| **F-a (recommended)** | 08:00–12:00, all 60 | 60 | **97,289,280** | every X-ray minute shows its containing window |
| F-b | 09:36–10:40 (X5.1 from 13 min before start to 23 min after end), 16 windows | 16 | 26,017,920 | outside 09:36–10:40 the panel says "No image selected for this minute (images cover 09:36–10:40 UTC)" |
| F-c | 09:44–10:24, 10 windows | 10 | 16,277,760 | as F-b, for 09:44–10:24 |
| Optional, not recommended | the 10:04 flare-location report | 1 | 113,678 | — (D14) |

- **Why F-a:** the curve covers four hours with three flares (M1.4, C6.8, X5.1). Partial coverage would leave most cursor positions without an image, and that invites the reader to think the gaps mean something.
- **Download cost:** 97.3 MB, once, kept privately. For scale, §1 Landsat was about 563 MB.
- **Exact file names:** `dn_suvi-l2-ci131_g18_s20251111T<HHMM>00Z_e20251111T<HHMM+4>00Z_v1-0-2.fits` for HHMM = 0800, 0804, … 1156, at `https://archive.data.noaa.gov/satellite-spaceweather/GOES-R/GOES-18/SUVI/suvi-l2-ci131/2025/11/11/`. All are listed with their sizes and ETags in the evidence file.

## 9. Image processing (proposed; every step stated on the page and in SOURCE.json)
1. Read the primary HDU with astropy, applying BSCALE/BZERO. Record the header keywords used (window, exposure times if present, degraded, units, CRPIX/CDELT/rotation state) in SOURCE.json for each frame.
2. Leave values at or below 0 at the floor. No interpolation, sharpening or deconvolution (NOAA performs no PSF deconvolution).
3. **One fixed display mapping for all frames:** log₁₀ brightness clipped to [L, H], chosen once from the whole selected set. Proposed: L = the 1st percentile of all on-disk pixels across the 60 frames; H = the 99.99th percentile, or the maximum if that clips the flare core in any frame. This is a display decision, not radiometry; D6 records the values.
   - No per-frame autoscale, so a frame that is brighter on screen really is brighter in the file, within the units caveat.
   - Report, per frame, the fraction of pixels clipped at H.
4. Resample the 1280 × 1280 full disk to 640 × 640 by 2 × 2 area mean (exactly 5″ per displayed pixel). Greyscale, no colour table, so that no false-colour meaning is added. D7 covers whether to add a native-resolution crop.
5. Encode as lossy WebP with one fixed quality across all frames, chosen at preview to meet the budget. Record each frame's sha256 and size.
6. **Build reproducibility:** the builder runs from the private FITS files and the pinned mapping, `--check` rebuilds byte-identically in the same environment, and the environment versions are recorded, as for §10.

## 10. Linking to the X-ray cursor
- **Rule:** for the selected X-ray minute i (00 ≤ i < 240, minute t = 08:00 + i), show window k = ⌊i/4⌋, which starts at 08:00 + 4k. Every minute maps to the one window that contains it. No nearest-neighbour choice, no interpolation, no morphing between frames.
- **Readout, beside the image:** "SUVI 131 Å composite, window 10:04–10:08 UTC (12:04–12:08 SAST)". Then, only if verified from the header: "made from exposures at 10:05:20–10:05:40 UTC". Then: "X-ray minute 10:04–10:05". The visible time difference is what keeps the pairing honest.
- **Wording:** "same moments, two instruments on the same satellite". Nothing claims that a pixel caused the X-rays, and nothing locates the flare in X-rays: XRS has no imaging.
- **Direction of control:** one-way. The X-ray cursor drives the image. The image has no controls of its own that move the cursor (D8), which keeps the released §10 interaction model unchanged apart from a read-only signal.
- **Bridge:** `signals-solar.js` gains a minimal read-only publication of `S.sel` (an event on the `#solar` section). It never accepts writes. This is the only edit to the released module; caps stay at 30,000 / 50,000 B (headroom 5,009 B; the edit is measured at preview).
- **Keyboard and screen readers:** the image has alt text naming the channel and window. Its readout is a separate polite live region, updated after the image has loaded, so a fast key run announces the final state, not every step.

## 11. Page placement and failure handling
- **Placement:** inside §10, below the X-ray chart. A separate button, "Show the Sun's appearance (GOES-18 SUVI 131 Å, about N KB for the first picture)", is enabled only once the X-ray view is shown. Nothing loads before that press.
- **Code:** a separate lazy module `signals-suvi.js` with its own SRI pin, plus `assets/signals/suvi/index-R1.json` (frame list with sizes and sha256) and `assets/signals/suvi/frames/ci131-<HHMM>.webp`.
- **Independent failure:**
  - If the imagery fails (module, index, a frame's hash or size, a timeout), the X-ray chart, readout and tables carry on unchanged. The image panel says which part failed and offers Try again.
  - If the X-ray view fails, the imagery button stays disabled and says why.
  - A frame whose fetched bytes don't match the index sha256 is refused, not shown.
- **Request discipline:**
  - only the selected window's frame is fetched, after a short settle (proposed 150 ms) so key repeats don't fetch every frame;
  - an in-flight request for a frame no longer selected is aborted, and a late response is never shown (stale-adopt rejected);
  - no prefetch beyond the selected frame (D11 may allow ±1);
  - no polling.
- **Lifecycle:** it retires on section change, on page hide and on pagehide, and restores the idle state on pageshow, following §10's and the overview's patterns.
- **Text alternatives:** a details table lists every window with its time, the degraded flag, the clipped fraction and an "audited" mark. It also says which frames, if any, are withheld and why.

## 12. Acquisition plan (only after Chad's go; announced as below)
- **Files (F-a):** the 60 names in the evidence file, 97,289,280 B in total, from `archive.data.noaa.gov` (HTTPS, anonymous).
- **Route:** the workspace shell cannot reach the host. Download in Chad's Chrome (he clicks "Allow multiple downloads" once), or one by one through the pane if Chrome refuses. Save into `~/Downloads`, then move to `~/Documents/Mother Earth/_source-data/signals-suvi/` (PRIVATE, never committed).
- **Checks, recorded in `CHECKPOINTS.md` and `SHA256SUMS` beside the files:**
  - the size equals `Content-Length`;
  - the MD5 equals the ETag (if it does not, record that the ETag isn't an MD5, without failing);
  - the FITS opens and has 1280 × 1280 primary data;
  - the header window equals the file name;
  - instrument and spacecraft keywords say SUVI and GOES-18;
  - degraded flag, units and exposure-time keywords are read and listed.
- **Also recorded:** a header dump of the keywords used (names and values only, no image data) goes in the private folder, and a public provenance summary (names, sizes, hashes, keyword values) goes into the assessment's results document for GPT.
- **No account, no contact, no use of SPOT's ordering system.**

## 13. The 18 Dec XRS re-release: dependency and sequencing
- **What it is:** NCEI's XRS ReadMe lists a re-release of the same version, v2-2-2, on 18 Dec 2026. §10's data were built from the retained 16 Nov copies (§2).
- **Acquisition:** independent. SUVI is a different product on a different host, so the SUVI download may go ahead before or after 18 Dec.
- **Build and preview:** may go ahead on the **pinned** XRS derivative. The pairing reads only the minute index and times from the released §10 JSON. It recomputes nothing from XRS values.
- **Before freezing an RC (a hard gate):**
  1. Re-read NOAA's XRS files for 11 Nov 2025: `HEAD`, and if anything differs, a fresh download announced to Chad. Compare them with the retained bytes.
  2. **If unchanged:** record the check (date, sizes, server dates, hashes if downloaded) and freeze.
  3. **If changed:**
     - stop C1 at preview;
     - record the differences;
     - put a separate §10 data decision to Chad: rebuild the pinned derivative or keep v2-2-2 with a dated note. That is its own reviewed step;
     - C1's RC is then rebased on whatever §10 state Chad chooses.
     - C1 never carries an XRS data change.
- **Release:** only after that gate is recorded and Chad's Approve line names the exact candidate.
- **Timing:** Chad is in Durban until 27 Dec. Any download needs him at the Mac, so the 18 Dec recheck is likely to happen in a later thread anyway. No reminder or scheduled task is set without his word.

## 14. Payload budgets (provisional targets, to be measured at preview; caps are Chad's decision)
| Item | Target |
|---|---|
| `signals-suvi.js` | ≤ 12,000 B |
| `index-R1.json` | ≤ 8,000 B |
| One frame (640 × 640 WebP) | ≤ 45,000 B (aim 30–40 KB) |
| First use (module + index + one frame) | ≤ 65,000 B, 3 requests |
| All 60 frames on disk (served, never fetched together) | ≤ 2,700,000 B |
| `signals-solar.js` bridge edit | ≤ 400 B, keeping the 30,000 B cap |
| `signals.html` growth (button, loader, static text, table shell) | ≤ 3,000 B |
| Repo growth from FITS | 0 (private) |

The X-ray-only first open (§10's 50,000 B cap) is unchanged, because the imagery loads only on its own press.

## 15. Acceptance checks (preview and RC)
1. **No early load:** no SUVI request before the imagery button; the X-ray view's requests and bytes are unchanged (§10 suite).
2. **Mapping:** for every i in 0–239 the shown window is ⌊i/4⌋. Tested at all 240 minutes. A break that maps to the nearest window or i/4 rounded must fail.
3. **Times:** each frame's window and (if available) exposure times in the readout equal the header values in SOURCE.json. The file-name window equals the header window for all 60.
4. **Integrity:** each frame's sha256 and size equal the index. A one-byte change is refused; a stale index is refused.
5. **Display mapping:** one fixed [L, H] for all frames, recorded. A break that autoscales per frame must fail (checked by the pixel statistics of two known frames).
6. **Independence:** with any imagery failure the X-ray chart, readout and tables are intact, and with an X-ray failure the imagery stays disabled. Both shown by controls.
7. **Request discipline:** a fast key run causes at most one completed frame fetch per settle, aborted fetches are never displayed, and there is no polling.
8. **Lifecycle:** section change, hidden page, pagehide and pageshow behave as in §10.
9. **Wording:** no radiance numbers; the units caveat is present; the credit line and the NCEI link are present; nothing says "caused" or locates X-rays.
10. **Visual audit (D9):** every frame was inspected at full resolution by Claude, and the audit list (frame, verdict, note) is filed. GPT reviews the audit sheet and a sample of frames. Withheld frames are listed with a reason.
11. **Budgets:** measured sizes and request counts within Chad's caps.
12. **Release boundary:** a manifest extended from the in-force C4 175-path base adds only the SUVI module, index and frames, plus the changed `signals.html`, `signals-solar.js` and `sources.html`. The private-exclusion check shows no FITS in Git or the export.
13. **The 18 Dec gate (§13)** is recorded before the RC freeze.
14. **Narrow screens and accessibility:** the image fits at 390 px with no page overflow, alt text is present, and the live region is announced once per settle. Devices (V1–V4) stay deferred as before.

## 16. Decisions for Chad (after GPT's review). Recommendations are Claude's, not decisions
| # | Decision | Recommended |
|---|---|---|
| **D1** | Product and source: GOES-18 SUVI L2 science composites (`dn_…_v1-0-2`) from NCEI's archive host, not L1b, not the operational L2 set, not GOES-19 | as stated |
| **D2** | Channel: 131 Å only; or 131 Å plus 171 Å as a later context option; or 94 Å | **131 Å only** |
| **D3** | Frames: F-a (60, 97,289,280 B), F-b (16, 26,017,920 B) or F-c (10, 16,277,760 B) | **F-a** |
| **D4** | Reuse: (a) show derived renderings only, with FITS private, credit, citation and NCEI link; or (b) Chad first asks NCEI's SUVI team (drafted to him first) and C1 waits | **(a)**, subject to GPT's reading of the terms |
| **D5** | Radiometry: no numeric radiance; relative brightness on one fixed scale; the 21 May 2025 units issue stated with its source | as stated |
| **D6** | Display mapping: fixed log₁₀ range [L, H] from the whole set (1st and 99.99th percentiles, adjusted only to avoid clipping the flare core), greyscale | as stated; L and H recorded at preview |
| **D7** | Geometry: (a) full disk only, 640 × 640 at 5″ per pixel; or (b) also a native-resolution crop around the flaring region (about doubles the frames' bytes; the crop centre needs a stated basis) | **(a)** for this slice |
| **D8** | Control: one-way (X-ray cursor drives the image; a read-only bridge in `signals-solar.js`); or two-way (image controls move the cursor) | **one-way** |
| **D9** | Visual audit gate: every frame inspected; frames with compositing artefacts are **withheld with a reason**, never replaced or repaired; degraded frames are shown with a label | as stated |
| **D10** | Architecture: separate lazy `signals-suvi.js`, index and frames, a button inside §10 after the X-ray view, independent failure; §10's caps unchanged | as stated |
| **D11** | Budgets: the §14 targets as provisional caps, to be measured; no prefetch, or ±1 neighbour | **§14 targets; no prefetch** |
| **D12** | 18 Dec sequencing: acquisition and preview now on the pinned XRS; a hard recheck gate before the RC freeze; any XRS change is a separate §10 decision | as stated |
| **D13** | Acquisition: the 60 files (or the D3 choice) through Chrome with Chad at the Mac; kept privately in `_source-data/signals-suvi/`; the §12 checks | as stated |
| **D14** | The flare-location product: not used in this slice | **not used** |

## 17. What this assessment did and did not do
- **Did (12 Dec 2026, Claude, in the browser pane and with web tools):**
  - read NCEI's alerts page, its SUVI product page, the SPOT SUVI overview and summary pages, and the S3 browser listings for `suvi-l2-ci131` and `suvi-l2-flloc`;
  - made `HEAD` requests for 360 SUVI files (60 per channel) and for 2 XRS files;
  - read the L2 and L1b Full Maturity ReadMes and the guide for SDO/AIA users, in browser memory;
  - read Darnel et al. (2022) in full text in browser memory for Table 4;
  - read the catalog.data.gov record through a summarising fetch (discovery only; its quoted fields are short);
  - re-read the §10 records, module and SOURCE.json.
- **Did not:** download or save any data file or PDF; read FITS contents or headers; contact anyone; create an account; build; change any served file.
- **Unverified until acquisition:** header keywords (window, exposure times, degraded flag, units), whether the ETag is the MD5, the actual appearance of each frame (artefacts, saturation), and real sizes after rendering.

## 18. Carried unchanged
- **Remaining SIGNALS items:** C5–C7, C9–C12 and C14–C16, each on Chad's go; C3b optional. All limits (START-HERE §6.3).
- **C4 items:** the principal-checkbox reset and the `11fcc552` message slip.
- **Owner decisions:** O1–O3 and O5–O8 open (O4 resolved); ATAP only after 15 Jan 2027.
- **Rechecks and parked work:** the NOAA GOES XRS recheck on 18 Dec (now also §13's gate); Unified Workspace parked.
- **Served and live state:** no served file changed. The C4 175-path manifest and verifier stay in force.
