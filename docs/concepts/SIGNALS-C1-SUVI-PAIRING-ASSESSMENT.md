# SIGNALS C1: GOES-18 SUVI imagery paired with the §10 X-ray curve. Assessment rev 2 (docs only)

12 Dec 2026 · Claude. Branch `signals-c1-assessment` from main `dc14c9b0297a93db4e74a92027b59f41c82ad618`. Workflow `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3, docs-only adaptation.

- **Rev 2** answers GPT's review of rev 1 at `710bd272` (REVISE R1–R6, docs only). The review is filed unchanged as `reviews/2026-12-12-signals-c1-assessment-review-gpt.md`, with its evidence ZIP. It goes back to GPT for a focused recheck of R1–R6, then to Chad's decisions.
- **Nothing was downloaded, built or contacted.** All source facts come from NOAA and catalogue pages and documents read in this thread in the browser pane, in memory, plus HTTP `HEAD` requests (headers only). Nothing was saved apart from:
  - the public evidence files under `reviews/evidence/2026-12-12-signals-c1-assessment/`;
  - one private clause extract on the Mac (§4.1).
- **No SUVI file content (FITS data or header) has been read.** Anything that depends on file contents is marked **to verify** and belongs to the proposed pilot (D15), which is a decision, not acquisition authority.
- **Times** are SAST unless marked UTC.

## 0. Chad's instructions
- **Go (12 Dec):**
  > select C1 next: GOES-18 SUVI imagery paired with the existing §10 X-ray curve. Go ahead with the bounded docs-only assessment under workflow v1.3. Establish the source and reuse terms, suitable wavelength channel, verified spacecraft/timestamps, proposed frames, image processing, and how image selection links honestly to the XRS cursor. Cover independent failure handling, payload budgets and meaningful acceptance checks. Identify the exact proposed files and download sizes for my decision. Keep the 18 December XRS re-release dependency explicit and explain how it affects acquisition, build and release sequencing. Return the assessment and numbered decisions for GPT review before acquisition or implementation. Carry all remaining SIGNALS work and limits unchanged; Unified Workspace stays parked.
- **Revision instruction (12 Dec):**
  > Revise the assessment against the six findings and return the exact head for focused recheck. Include the proposed staged feasibility pilot as a decision, not acquisition authority. No download, build or provider contact yet. Carry everything else unchanged.

## 0a. Where each review finding is answered
| GPT finding | Answered in |
|---|---|
| R1 source-use evidence; catalogue and paper licences | §4 (reconciled evidence), §1, D4 |
| R2 feasibility conditional on the affected product; wording; pilot | §5, §6, §9 (wording), §10, D3/D15 |
| R3 read-only bridge; atomic image, caption and minute | §11.1–§11.3, checks C10–C15 |
| R4 deadline, integrity and resource contract | §12, checks C16–C24 |
| R5 numerical transform; budget assertions | §9, §14, checks C25–C27 |
| R6 byte identity at the XRS re-release gate | §2, §13, D12, check C28 |
| Other: current-state summaries | START-HERE §5, checklist §1, HANDOVER.md, PROJECT-INDEX (records commit) |

## 1. Summary
- **Direction:** pair §10's GOES-18 X-ray curve with GOES-18 SUVI 131 Å Level-2 composites on the same satellite. Each X-ray minute shows the one four-minute composite window that contains it. The image is presented as **an illustrative image of NOAA's archived product, with known processing limitations**, not a measurement.
- **Two open conditions decide whether C1 can go ahead as intended:**
  1. **Source use (R1).** NOAA's current SUVI ReadMes say "Do not redistribute these files". The catalogue's display layer shows a CC0 URL and "non-public", but the NCEI source record it harvests carries neither (§4). Nothing here clears or forbids derived images. **D4 is an unresolved source-use decision**; the options are in §4.4.
  2. **Product usability (R2).** NOAA lists a units fault from about 21 May 2025 that also makes the composite weighting "not operate correctly". 11 Nov 2025 is inside that period, and nothing shows a fix. Whether the composites still explain the flare visually can only be judged from the files. So the recommendation is a **private five-file feasibility pilot (D15, 8,133,120 B) before any full acquisition (D3)**. The pilot is a decision for Chad, not authority to download.
- **Frames available (HEAD only):** all 60 composites for 08:00–12:00 UTC exist in every channel; 131 Å totals 97,289,280 B. That availability does not establish that 60 usable images exist (§8).
- **18 Dec XRS re-release (R6):** the RC freeze waits for the actual XRS files (346,913 B) to be re-downloaded on Chad's go and found **byte-identical by sha256** to the retained copies. Matching size and date headers are not enough (§13).

## 2. What §10 shows now (released 3 Dec, merge `112731a` of `ece7f0f`; carried unchanged)
- **Data:** the pinned `assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json` (16,255 B), built from NOAA NCEI XRS L2 science 1-minute averages and the flare summary, data version v2-2-2 (GOES-18).
  - 240 one-minute records, 08:00–12:00 UTC; stamps are record starts.
  - Five markers: X5.1 start 09:49, peak 10:04, end 10:17; M1.4 peak 08:09; C6.8 peak 08:38.
- **Module:** `signals-solar.js`, 24,991 B against Chad's 30,000 B cap.
  - X-ray first open: 24,991 + 16,255 = 41,246 B in 2 requests, against Chad's 50,000 B cap.
  - It keeps `S = { state, why, gen, ctl, D, sel, marks, retries }` with states `idle | loading | ready | failed`.
  - `open()` retires (`gen++`) and clears, then loads under a 20 s deadline. On commit it sets `S.sel` to the X5.1 peak, index **124**.
  - `fail()` retires and clears. `pagehide` retires, clears and returns to `idle`.
  - `select(i)` sets `S.sel` and updates the readout.
  - The page loader in `signals.html` retires pending script callbacks with its own counter.
  - `window.__sgSolarState` exposes read-only getters for tests only.
- **Rights used for §10:** each XRS NetCDF file says "These data may be redistributed and used without restriction." SUVI's terms are different and are not borrowed (§4).
- **Re-release (X15):** NCEI's XRS ReadMe (dated 16 Nov 2026), Table 4, lists v2-2-2 as "initial release 6 Oct 2026, re-release 18 Dec 2026".
  - **Today's reading (12 Dec, Claude, `HEAD` only):** `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc` reports 300,960 B, Last-Modified 16 Nov 2026 07:51:01 GMT; `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc` reports 45,953 B, Last-Modified 16 Nov 2026 07:54:20 GMT. These **match the retained copies' recorded size and server date headers; the contents were not rehashed**.
  - Rev 1 called this "unchanged"; that word is withdrawn (R6).

## 3. Source
### 3.1 The product
- **SUVI L2 Composite Images:** high-dynamic-range images, one channel each. NCEI builds them as a weighted average of the co-aligned L1b exposures in a **four-minute observation window**:
  - long exposures (1 s) and short-flare exposures (0.005 s, with an extra filter);
  - for 94 Å and 131 Å, also a short exposure (0.005 s) without the extra filter;
  - weights come from lookup tables, favouring the long exposures at low signal and the short ones in bright regions and flares.
- **Geometry:** 1280 × 1280 pixels, nominally 2.5″ per pixel; centred, cosmic-ray-cleaned and rotated so that solar north is up.
- **Format:** FITS.
- **Sources:** L2 Full Maturity ReadMe (§4.1); NCEI guide for SDO/AIA users (4 Dec 2024), pp. 4–5. GPT notes the guide predates the 2025 fault, so it cannot clear the affected composites.
- **Science versus operational set:** the guide (p. 6) points to the operational L2 files at `ncei.noaa.gov/data/goes-r-series-l2-operational-space-weather-products/`, and to L2 data "produced using the latest algorithms" at the `data.ngdc` tree. That tree has now migrated to `archive.data.noaa.gov`. The `dn_…_v1-0-2.fits` files listed below come from the migrated tree. Which algorithm or lookup-table version made them is **to verify** from the headers (D15).
- **Maturity:** SUVI L1b is at Full Validation Maturity for GOES-18 (review 30 Nov 2023), per the L2 ReadMe.

### 3.2 Where the files are (migration)
- **NCEI alerts page, read 12 Dec:** "GOES-R SUVI Data Migration" (17 Nov – 14 Dec 2026). All GOES-R SUVI data "have been migrated to the Space Weather Portal (SPOT)", and the direct links were updated.
- **Today, `data.ngdc.noaa.gov/…/goes18/l2/data/suvi-l2-ci131/…`:** in the browser it redirected to the SPOT home page; from a script it failed on a cross-origin redirect.
- **New links:** NCEI's SUVI product page now points GOES-18 SUVI to `https://archive.data.noaa.gov/satellite-spaceweather/index.html#GOES-R/GOES-18/SUVI/`. The files are at `…/satellite-spaceweather/GOES-R/GOES-18/SUVI/<product>/2025/11/11/<file>`.
- **SPOT summary movies:** "No static plots available" for 2025-11-11.
- **XRS** is not in the migration alerts and still lists on `data.ngdc.noaa.gov`.

### 3.3 Availability, 08:00–12:00 UTC on 11 Nov 2025 (`HEAD` only, 12 Dec 2026)
| Channel | Files | Size range (B) | Total (B) |
|---|---|---|---|
| ci094 | 60 / 60 | 1,491,840 – 1,514,880 | 89,959,680 |
| **ci131** | **60 / 60** | **1,615,680 – 1,635,840** | **97,289,280** |
| ci171 | 60 / 60 | 1,782,720 – 1,788,480 | 107,098,560 |
| ci195 | 60 / 60 | 1,883,520 – 1,892,160 | 113,241,600 |
| ci284 | 60 / 60 | 1,730,880 – 1,739,520 | 104,172,480 |
| ci304 | 60 / 60 | 1,745,280 – 1,771,200 | 105,917,760 |

- **131 Å list:** `reviews/evidence/2026-12-12-signals-c1-assessment/suvi-ci131-g18-20251111-0800-1200-head.txt` (name, `Content-Length`, `ETag`; read 04:42:05 UTC; sha256 `2b6ceddb30ca8cce9963ac579c6d74a1e39f126fba0186cc1fd8ce5e3b9f02fe`, computed identically in the browser and the workspace). GPT independently checked the arithmetic and all 240 minute-to-window mappings.
- **Last-Modified** 7 Nov 2026 for all files. Windows start on multiples of four minutes.
- **ETag as MD5:** that the 32-hex ETags are MD5s is an inference, to check in the pilot.
- **Flare-location reports** (`suvi-l2-flloc`, about 114 KB each): 57 windows that day, including 08:08–08:20, 08:40 and every window from 10:00, but none for 09:48–09:56. This is NOAA's classifier output; it is not used (D14).

## 4. Source-use evidence (R1)
### 4.1 The current ReadMes (product-specific terms)
| Document | Location | Bytes | sha256 | Last-Modified |
|---|---|---|---|---|
| L2 Full Maturity ReadMe ("GOES-16 through GOES-19 SUVI Level-2 (L2) Data Release… November 2026") | `https://archive.data.noaa.gov/satellite-spaceweather/GOES-R/docs/SUVI/GOES-R_SUVI_L2_Full_Maturity_ReadMe.pdf` | 148,063 | `3f7eaac76be6bcbadf14918d6980c2278efc7b1f84400c7d6a83759b0bee35b3` | Fri, 13 Nov 2026 19:50:48 GMT |
| L1b Full Maturity ReadMe (same series, November 2026) | `…/GOES-R_SUVI_L1b_Full_Maturity_ReadMe.pdf` | 115,721 | `f8ed34b48af9af2378f08534bf9789d5958d5121169a091145298d03904e8da7` | Fri, 13 Nov 2026 19:51:43 GMT |

- **How they were read:** fetched into browser memory at 12 Dec 05:00:54 UTC, hashed from the received bytes, and their text read with pdf.js 4.4.168. They were not saved.
- **Private clause extract (not in Git):** `~/Documents/Mother Earth/research/signals-c1/2026-12-12-suvi-readme-clauses-PRIVATE.txt` (4,782 B, sha256 `c90dee97435252440bb82c1ee0646c1d44048ab3b2c217f57d64047ae55a416b`). It holds the title lines, the known-issue sections and the data-use sections, as extracted, with the URLs, sizes, hashes and dates above. It was rebuilt byte-identically in the workspace from the browser's compressed copy and checked by sha256.
- **Reproducing:** anyone can fetch the two URLs and compare sha256. A later NOAA edit will show up as a different hash.
- **GPT's access limit:** GPT's tools could not open these PDFs (`ERR_BLOCKED_BY_CLIENT`). Claude's pane could. This is recorded as an access difference, not a difference in content.
- **The relevant clauses, quoted only as needed:**
  - **Data-use policy**, identical in both ReadMes under "Acknowledgement & data use policy": "Do not redistribute these files." It then asks for all users to be referred to the NCEI distribution site (`ncei.noaa.gov/products/goes-r-solar-ultraviolet-imager-suvi/`). It asks for GOES data to be acknowledged with the AAS facility keyword "where possible".
  - **Scope:** both documents are titled for GOES-16 through GOES-19. The policy section has no date, spacecraft or channel qualifier. Whether "these files" means the distributed files or also covers products derived from them is **not stated**.

### 4.2 The catalogue (reconciled)
| Record | Read (UTC, 12 Dec) | What it shows |
|---|---|---|
| `catalog.data.gov/dataset/goes-r-series-solar-ultraviolet-imager-suvi-level-2-products` (HTML 165,040 B, sha256 `5dd4f5dc977739531c412a8be3f26709ac6d24a305659150fa3ab528632f897a`) | 05:00:20 | **Display layer** ("Access & Use"): License `https://creativecommons.org/publicdomain/zero/1.0/`; Access Level `non-public`; "Catalog Last Checked December 11, 2026 at 10:58 PM"; "Dataset Last Updated September 01, 2018". The DCAT "Complete Metadata" on the page repeats `license` CC0 and `accessLevel non-public`. |
| Its harvested source, `catalog.data.gov/harvest_record/a7c1fd61-886b-4f20-a994-ef6637ea4b82/raw` (NCEI ISO 19115-2, 61,768 characters of text, sha256 of the text `6c2f643e6862c3e7d6595479b66dd9c3f8242bfeebccb92354aa2d1ceb8572f5`) | between 05:00:20 and 05:00:54 (no exact reading kept) | fileIdentifier `gov.noaa.ncei.swx:suvi-l2-goesr`; dateStamp `2026-09-04T21:06:06`; edition "Version 8.1". Three `MD_LegalConstraints`, each coded `otherRestrictions`: the citation ("Cite this when SUVI L2 data is used as a source: Darnel; Seaton; Hsu (2018)… https://doi.org/10.25921/D60Q-G238"), a distribution-liability disclaimer and a user-responsibility disclaimer. **No CC0, no licence and no redistribution clause** appear in the source record. |
| `…-level-2-products2` (cited in rev 1 from a cached summary of unknown date) | 05:00:20 | **HTTP 404** now. Rev 1's "No license information was provided" and its catalogue dates came from that cached copy and **are withdrawn**. |
| The catalogue API (`/api/3/action/package_show`) | 05:00:12 | HTTP 404 for both names; the old API route is not available. |

- **Reconciliation (facts):**
  - The CC0 and "non-public" appear in the catalogue's own DCAT and display transform. They are **not** in the NCEI ISO source record that the catalogue says it harvested.
  - GPT's "rights: otherRestrictions" corresponds to the ISO restriction codes.
  - GPT's snapshot was "last checked 8 September 2026"; today's page says 11 Dec 2026. The field values GPT reports (CC0, non-public, otherRestrictions) match today's page.
  - Neither the catalogue nor the ISO record mentions the ReadMe's redistribution sentence.
- **What does not follow:** these fields are inconsistent with each other and with the ReadMe. **No finding that raw or derived use is cleared, or that it is forbidden, follows from them.** Rev 1's argument (a format change plus the U.S.-Government-Work wording makes renderings acceptable) is **withdrawn as a recommendation**. Converting a file's format does not by itself show permission.

### 4.3 The instrument paper (separate from data use)
- Darnel et al. (2022), "The GOES-R Solar UltraViolet Imager", Space Weather 20(4), e2022SW003044.
- **Repository record:** `repository.library.noaa.gov/view/noaa/39478` shows "Rights Information: CC BY".
- **The PDF itself:** `…/noaa_39478_DS1.pdf`, 4,957,747 B, sha256 `a5824eee950ddc829e13c57c88e4d3e54b29cf78481ebe0da580b0cf20e859f8`, read in memory 12 Dec. Its first-page notice says the article is "open access" under "the Creative Commons Attribution-NonCommercial License", permitting use "provided the original work is properly cited and is not used for commercial purposes".
- **The discrepancy is recorded.** Mother Earth only cites the paper and quotes a few values from Table 4. It doesn't republish it. The paper's licence does not decide the SUVI data question.

### 4.4 D4: unresolved source-use decision (options, not a recommendation to publish)
- **(a) Keep raw files private and ask first.** Chad sends NCEI's SUVI team a short question, drafted to him first and sent only on his word. The question: may a personal, non-commercial site show downscaled, display-processed images derived from the GOES-18 SUVI L2 131 Å composites of 11 Nov 2025, credited and cited with a link to NCEI, without hosting the files? C1's public release waits for the reply. The private pilot (D15) can proceed meanwhile if Chad chooses.
- **(b) Decide without asking**, on a stated reading of "these files" as the distributed files only. This carries the risk that NOAA reads it more widely. If C1 then went ahead, anything published would be withdrawn on any NCEI statement to the contrary (evidence principle, WORKING-RULES §4).
- **(c) Close C1 as presented**, or keep it as a links-only pairing: the X-ray cursor links to NOAA's own archive window or SPOT, with no images hosted.
- **Fixed in every option:** the FITS files stay private (`_source-data/signals-suvi/`, never in Git, never published), and users are referred to NCEI.
- **Claude's view, for GPT and Chad:** (a) is the only option that settles the question. The workflow allows the pilot first, so the question can say whether the product is usable at all. Rev 2 makes no recommendation to publish.

## 5. Known issues and their applicability (R2)
1. **Units and compositing fault.** L2 ReadMe, "Composite Images" issue 3, applying to all spacecraft (only issue 1 is under "All GOES-16 L2 products"):
   - Text: "Starting around 17:00 UTC on 21 May 2025, the reported physical units in the L1b data are known to be wrong…". "This also impacts the Composite Images." 94 Å is "too bright by about a factor of 1.8". "Until this is resolved, the compositing algorithm based on lookup tables will not operate correctly."
   - The L1b ReadMe (issue 3) adds that neither INSTRESP nor the physical units "should be taken at face value".
   - **Applicability:**
     - **Spacecraft and channel:** not limited by the text, so by its wording it applies to GOES-18 and to 131 Å. The text names 94 Å only as the worst affected; how strongly 131 Å is affected is not stated.
     - **Period:** 11 Nov 2025 is after 21 May 2025.
     - **Version:** the composites (`v1-0-2`) were last modified 7 Nov 2026. The ReadMes, last modified 13 Nov 2026, still say "Until this is resolved". No statement anywhere shows that `v1-0-2` was regenerated after a fix.
     - **Conclusion:** treat the fault as applying.
   - **Consequence:** the fault changes the HDR weighting's **inputs**, not only the label on the radiance. A fixed display scale and a visual inspection **cannot** establish that brightness relationships within a frame or between frames are physically preserved.
     - The page makes **no** physical brightness comparison: not "brighter than", not "x times", not "relative brightness".
     - It shows illustrative images of the archived product, with the fault stated and sourced.
2. **Degraded composites:** with one L1b input there is no true HDR image, and the file is marked "degraded" in its metadata. This happens mainly in 131 Å, 171 Å and 284 Å. **To verify** the keyword name and the values per frame (pilot).
3. **Cosmic-ray residue; artefacts from fast-moving structures** (for example "two CME fronts").
4. **Geometry:** roll error about ±0.25°, 24-hour period; the Sun-centre keywords can be wrong after special operations. No positions are measured, so this is disclosed only.
5. **Intercalibration between SUVIs** is not final (up to about 35 %). One instrument is used throughout.

## 6. Channel choice (R2 wording)
- **Darnel et al. (2022), Table 4, as the paper presents it:** the fractional contribution of ions to each channel under modelled coronal-hole, quiet-corona, active-region and flare conditions. These are model fractions, not measurements of this flare.
  - 131 Å, flare column: Fe XXI 0.45 (log T 7.1), Fe XXIII 0.31 (7.2), Fe XX 0.14 (7.0).
  - 131 Å, active-region column: Fe VIII 0.78 (log T 5.6).
  - 94 Å, flare column: Fe XVIII 0.89.
  - 171 Å, flare column: Fe IX 0.75.
  - 195 Å, flare column: Fe XXIV 0.34 and Fe XII 0.16.
- **131 Å is proposed** as the channel whose modelled flare emission comes from the hottest ions, while 94 Å is the one NOAA names as worst affected by the fault.
- **No guarantee:** whether 131 Å actually shows this event well cannot be known before the pilot. If it does not, the pilot reports that to Chad; no channel is switched silently.
- **Page wording, if C1 goes ahead:** "In a model of flare conditions, most of this channel's light comes from iron at roughly 10–16 million kelvin; outside flares it is dominated by much cooler iron." Cited to the paper, with "model" kept in the sentence.

## 7. Spacecraft and timestamps
- **Same spacecraft:** both instruments are on GOES-18, so both see from the same vantage point and use the same UTC system. No light-travel correction applies between them.
- **XRS:** one-minute averages, `[t, t+60 s)`.
- **SUVI L2:** window start and end are in the file name. A composite combines the channel's exposures within the window; **it is not an instant**.
  - NCEI's regular sequence table (AIA guide, Table 2) places 131 Å exposures about 01:20–01:40 into a sequence that starts at the window start.
  - Whether the headers carry the contributing exposure times is **to verify** (pilot).
  - If they do not, the page states the window only.

## 8. Frames, the pilot and full coverage (R2, D3, D15)
| Option | Windows (UTC start) | Files | Bytes | Purpose |
|---|---|---|---|---|
| **D15 pilot (proposed decision)** | **08:00, 09:48, 10:04, 10:16, 10:36** | **5** | **8,133,120** (1,618,560 + 1,621,440 + 1,635,840 + 1,632,960 + 1,624,320) | background, rise, peak, end, decay: private feasibility only |
| F-a | all 60, 08:00–11:56 | 60 | 97,289,280 | full coverage of the four-hour curve |
| F-b | 09:36–10:36 (16) | 16 | 26,017,920 | X5.1 only |
| F-c | 09:44–10:20 (10) | 10 | 16,277,760 | X5.1 core |

### 8.1 The D15 pilot (a decision for Chad; not acquisition authority)
- **What:** the five files above, downloaded only on Chad's explicit go with him at the Mac, kept privately in `_source-data/signals-suvi/pilot/`. They are never committed, published or shared beyond Claude and GPT reading them on the Mac.
- **Checks:**
  1. The size equals `Content-Length`. Is the MD5 equal to the ETag?
  2. The FITS opens. Record the primary data shape and type, and the BSCALE/BZERO/BLANK keywords.
  3. Header: instrument and spacecraft, channel, window keywords, the contributing exposure times if present, the degraded flag (name and value), the units keyword, algorithm and lookup-table identifiers if present, and the WCS and Sun-centre keywords.
  4. Appearance at full resolution, with the planned transform (§9) and with a neutral reference stretch. Look for: seams, ghost or double structures, saturation blooming, blocks of missing data, and whether the flare region and its evolution are visible at all.
  5. **Write down what a visual audit can establish:** gross artefacts, missing data, whether the event is visible, whether the time order is plausible. **And what it cannot:** correct HDR weighting, radiometric relationships, brightness comparisons across regions or times, the effective resolution.
- **Output:** a pilot results document for GPT's review. It includes header keyword tables and short descriptions; images are shown only on the Mac, never in Git. It then goes back to Chad **before any full-acquisition or build go**.
- **If the fault defeats the intended explanation** (for example the flare region is mangled or invisible): return a scoped alternative to Chad (another channel, the operational set, L1b images, another product, links only, or closing C1). Nothing is switched silently: not the date, the product or the spacecraft.
- **Download cost:** 8,133,120 B. Nothing else is fetched.

### 8.2 Full coverage (D3, after the pilot)
- The rev 1 recommendation of F-a stands **as a direction only**: a containing window for every minute.
- 60 existing files do not guarantee 240 usable minutes. The all-frame audit (C29) and explicit withholding (D9) still apply, and a withheld window gives a "no usable image for this window" state with its reason.
- **D3 is decided only after the pilot results.**

## 9. Image processing (R5: an exact transform)
1. **Input:** the primary HDU, read with astropy (`io.fits`; version recorded), with BSCALE/BZERO applied and BLANK respected for integer data. The result is floating point, in the file's nominal physical units. Those units are known to be wrong (§5) and are used only as input values, never shown.
2. **Validity mask:** a pixel is valid if the value is finite, is not BLANK and is > 0. NaN, BLANK, 0 and negative values are invalid. There is no interpolation or replacement.
3. **2 × 2 aggregation, in linear units:** each output pixel is the arithmetic mean of the **valid** input pixels in its 2 × 2 block (1280 → 640).
   - A block with no valid pixels is **invalid** and carries a per-frame count.
   - Logs are taken only after aggregation, never averaged.
   - Nominal output sampling is 5″ per pixel. That is a sampling interval, not a proved effective resolution.
4. **Population for the display range:** all valid aggregated pixels of all frames **included in the build** (the pilot: its five frames; a release: every non-withheld frame), within a fixed circular aperture of radius 1.10 R☉ about the header Sun centre. The radius comes from the header's solar-radius keyword if present, else the WCS and the standard solar angular radius for the date; the method used is recorded.
5. **Display range:** L and H are the 1st and 99.99th percentiles of that population, **in linear input units** (NumPy, linear interpolation). They are recorded as numbers in the index provenance.
   - **Degenerate cases:** if fewer than 1,000 population pixels exist, or if H ≤ L, the build stops with an error. No fallback.
6. **Tone map (fixed for all frames):** t = (log₁₀ x − log₁₀ L) / (log₁₀ H − log₁₀ L), clipped to [0, 1]; then 8-bit value = ⌊255 t + 0.5⌋.
   - Invalid output pixels are 0 and are counted, so on screen they are indistinguishable from clipped-low pixels. The per-frame text gives both counts.
   - Greyscale; no colour table.
7. **Clipped fractions per frame:** within the 1.10 R☉ aperture, the share of valid aggregated pixels with x ≤ L (low) and x ≥ H (high).
8. **Encoding:** lossy WebP at one fixed quality for every frame, chosen at preview. Record the libwebp/Pillow versions and each output's sha256 and size. Lossy encoding means no pointwise claims.
9. **Reproducibility:** the builder's `--check` reproduces the outputs byte-identically in the recorded environment, as for §10.
10. **Fixture proof (computed in the workspace, 12 Dec; L = 1, H = 100):**

| Block (linear) | Valid | Linear mean | t | 8-bit |
|---|---|---|---|---|
| [1, 4, 9, 16] | 4 | 7.5 | 0.437531 | **112** (averaging logs instead would give 4.899 → 88; must not happen) |
| [NaN, −1, 0, 4] | 1 | 4.0 | 0.301030 | **77** |
| [NaN, NaN, 0, −2] | 0 | — | — | **invalid (0), counted** |
| [0.5 × 4] | 4 | 0.5 | clipped to 0 | **0**, counted low |
| [200, 300, 100, 400] | 4 | 250 | clipped to 1 | **255**, counted high |
| a population with H ≤ L | — | — | — | **build error** |

These become unit tests (C25).

### 9.1 Wording on the page (R2)
- **Use:**
  - "Illustrative image of NOAA's archived SUVI 131 Å composite for the window 10:04–10:08 UTC, processed for display by Mother Earth (fixed logarithmic stretch, 2 × 2 averaging, lossy compression)."
  - "Not a measurement: NOAA reports a fault, from May 2025, in the calibration and image combining behind these composites."
  - "This X-ray minute lies inside this image's four-minute window."
- **Never:** "same moments", "brighter means more emission", any brightness ratio or comparison, any radiance value, any claim about where the X-rays came from.

## 10. Linking to the X-ray cursor
- **Rule:** for the selected X-ray minute i (0–239; minute = 08:00 + i), show window k = ⌊i/4⌋, which starts at 08:00 + 4k. There is no nearest-neighbour choice and no interpolation.
- **Control:** one-way. The X-ray cursor drives the image, and the image never moves the cursor (D8). The parent stays authoritative (§11).

## 11. Read-only bridge and atomic panel state (R3)
### 11.1 Bridge (the only change to `signals-solar.js`; modelled on the reviewed C4 `__swellBridge`)
- **Global:** a frozen `window.__solarBridge = { snapshot(), on(fn), off(fn) }`. There is no write method, and the parent ignores anything else.
- **`snapshot()`** returns a frozen object in **every** parent state, never touching absent data:
  - `generation`: `S.gen`;
  - `state`: `idle | loading | ready | failed`;
  - `sel`: the index, or `null` unless ready;
  - `minute_start_utc`: an ISO string, or `null`;
  - `n`: 240 when ready, else 0;
  - `source`: `{ id, sha256 }`, or `null`.
- **Notifications** `fn(type, snap)`, sent after the parent's own state change and drawing, each listener inside try/catch so a listener can never break §10:
  - `ready`: at commit, after `S.state = 'ready'`;
  - `selection`: in `select(i)`, after the readout updates;
  - `failed`: in `fail()`;
  - `cleared`: in `open()`'s retire-and-clear at the start of a new load (the state is then `loading`), and in the `pagehide` release (the state is then `idle`).
  - The snapshot passed equals `snapshot()` at that moment.
- **Initial state:** `on(fn)` returns `snapshot()` synchronously. A child started while §10 is already ready begins from it without waiting for an event (check C10).
- **Generation:** it changes on every `open()`, `fail()` and `pagehide` retirement, because each calls `retire()` (`S.gen++`). A selection does not change it.
- **Cleanup:** the child calls `off(fn)` when it retires or goes idle, and on pagehide. Listener sets never grow across reopen cycles (check C15).
- **Size:** measured at preview against a ≤ 600 B target (§14). The 30,000 B module cap is kept.

### 11.2 Child states (`signals-suvi.js`)
| Child | Entered when | Leaves to |
|---|---|---|
| idle | page start; after retirement; after pagehide | loading (button pressed, parent ready) |
| loading | button: module, index, then the first frame | showing, failed, retired |
| showing | a frame committed for the current parent generation and selection | pending (selection moves to another window), retired, failed |
| pending | selection moved to a window other than the one shown | showing, failed, retired |
| failed | any step error or the deadline (§12) | loading or pending (Try again), retired |
| retired → idle | parent `failed`, `cleared`, a new generation, or `state ≠ ready` | idle |

- **Ownership:** the child stores `{ token, parentGeneration, window k }` per attempt. Every async step checks `alive()`: the token is current, the parent generation is unchanged, the parent is ready, and `⌊snapshot().sel/4⌋` still equals k. A stale completion draws nothing, and its decoded image is released (§12.4).
- **Parent failure or reopen:** on `failed` or `cleared`, or a generation change, the child aborts everything, removes the image, caption and minute text, calls `off`, and goes idle. After §10 is ready again, the imagery button works again. There is no automatic reload.
- **Section leave:** in-flight work is aborted (to pending). A committed image stays only while it matches the parent's current window. Coming back re-requests the window if needed.
- **Hidden page (`visibilitychange`):** in-flight work is aborted. On becoming visible, the current window is re-requested if the parent is still ready with the same generation.
- **Pagehide / pageshow:** the child goes idle and releases everything. After a back-forward-cache restore, the parent's own `pagehide` handler has already returned §10 to idle, so the child stays idle until both are opened again.
- **Pending module callbacks:** the page loader for `signals-suvi.js` uses its own counter, like §10's loader. A late `onload` or `onerror` after retirement or pagehide does nothing.

### 11.3 Atomic image, caption and minute (no false matches)
- **Three parts, one unit:** the image, the window caption ("Window 10:04–10:08 UTC") and the minute line ("X-ray minute 10:05 lies inside this window") are committed in **one** synchronous step, for one window k.
- **Selection moves within the same window:** only the minute line changes, synchronously in the same `selection` handler. Image and caption stay, because they still match.
- **Selection moves to another window:** synchronously, before any fetch:
  - the image is hidden: its `img` element is removed and the box shows a neutral placeholder of the same size;
  - the caption becomes "Loading the image for 10:08–10:12 UTC…";
  - the minute line becomes "X-ray minute 10:09 (image loading)".
  - There is no moment when an image is shown with another window's caption or minute.
- **On failure:** no image, and the caption names the failure and the window. It never shows an older image.
- **Screen readers:** the live region (`aria-live="polite"`) announces only committed states and the final failure, once per settle.

## 12. Deadline, integrity and resources (R4)
### 12.1 One absolute deadline per attempt
- **Opening attempt:** **20 s** from the button press (§10's contract). It covers the module request, the index request, its bounded read, sha256, parse and validation, then the first frame's settle, request, bounded read, sha256, decode, dimension check and commit.
- **Frame attempt:** 20 s from the selection change that starts it, including the settle delay (150 ms), request, bounded read, sha256, decode and commit.
- **Immediately before committing** (§11.3), the child rechecks ownership (`alive()`), visibility (`document.visibilityState === 'visible'` and §10 still the current section) and elapsed time (`performance.now() − t0 < 20000`). Any failing check cancels the commit:
  - elapsed time → failed ("it took longer than 20 seconds");
  - ownership → retired or pending;
  - visibility → pending, re-requested on return.
- The clock is also checked after each await. A timer alone is not trusted, because synchronous work can delay it.

### 12.2 Integrity
- **Index pin:** the module carries the index's name, size and sha256 as builder data (like §10's `PINS`). An index with other bytes is refused. That is how a stale or substituted index is recognised.
- **Bounded read:** the index is read with a cap of 1.25 × its pinned size (§10's `readCapped`).
- **Index schema** `me-signals-suvi-index-1`. It must contain all of these, or it is refused:
  - the source block (DOI, product, version, host, retrieval date);
  - the transform block (L, H, aperture method, versions);
  - exactly the expected list of windows (those the build includes: start 08:00 + 4k, strictly increasing, k unique);
  - per window: `path` matching `^frames/ci131-(\d{4})\.webp$`, with the digits equal to the window start; `bytes` (1 ≤ bytes ≤ the frame cap); a 64-hex `sha256`; `w = h = 640`; `state ∈ {shown, degraded, withheld}`; a `reason` required for `withheld`; the header values used.
  - No absolute URLs, `..` or other directories.
- **Each frame:**
  - requested only by its index path, relative to `assets/signals/suvi/`;
  - read with a cap equal to its indexed `bytes`; the body must be exactly that length;
  - sha256 must equal the index;
  - decoded with `createImageBitmap` (or `img.decode()`, chosen at preview); the decoded dimensions must be 640 × 640.
  - Any mismatch fails the attempt. Nothing partial is shown.
- **Withheld windows** are never requested. Their state is "No usable image for this window (reason)".

### 12.3 Cancellation and retry
- **One AbortController per attempt.** A new window, retirement, a hidden page or pagehide aborts the fetch. Stale results from the read, hash or decode are discarded by token.
- **Automatic retry:** at most one, on a network failure (`TypeError`) only, never on HTTP status, size, hash, schema or decode errors. It must start before the deadline. Then a "Try again" button.
- **Settle:** a fast key run starts at most one attempt per 150 ms of quiet. Earlier ones are cancelled before they fetch.

### 12.4 Resources
- **At most one displayed image and one pending attempt.** When a new image commits, the previous ImageBitmap is `close()`d and the previous object URL revoked. A discarded stale decode is released at once.
- **No decoded-frame cache.** The browser's HTTP cache may keep the bytes, which is outside the module's control and not relied on. Walking all 60 windows holds at most two decoded frames at any time (check C24).
- **Retirement** releases everything and removes listeners and the bridge subscription.

## 13. The 18 Dec XRS re-release gate (R6)
- **Today:** header match only (§2).
- **Gate, at or after 18 Dec, before any C1 RC is frozen:**
  1. **Announce and get Chad's go,** then download both XRS source files: `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc` and `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc`, **346,913 B** together (300,960 + 45,953), from `data.ngdc.noaa.gov`. Use whatever host NCEI lists then, and record a host change. They go into a dated private folder; the retained originals are not overwritten.
  2. **Compute sha256** of the downloaded bodies and compare with the retained, pinned hashes: avg1m `81394ea3cb5c88ab79408c4517e626ab33a6a885ab9cac660418e16d8f87050a`; flsum `cc36df6bb93f85f30cd31f94df111b630dc3ea0d11a1cb75d64800202411d47f`.
     - Equal `Content-Length` or Last-Modified headers **never** satisfy the gate.
     - No other digest mechanism is relied on: NOAA publishes none for these files that has been established.
  3. **Identical:** record it (time, host, sizes, hashes) and the gate passes.
  4. **Different:** C1 stops at preview, and the differences are recorded. A separate §10 data decision goes to Chad: rebuild the pinned derivative under its own review, or keep v2-2-2 with a dated note. C1 never carries an XRS data change.
- **Control (C28):** the gate script is fed a fixture file with the same size and the same Last-Modified as the pinned avg1m but one changed byte. It must report "changed". It is also fed the retained file itself, and must report "identical".
- **Sequencing:**
  - The pilot and a preview may proceed on the pinned XRS derivative. The pairing uses only the minute index and times from the released §10 JSON.
  - The RC freeze and release wait for the recorded gate and Chad's exact-candidate Approve line.
  - Chad is in Durban until 27 Dec. The download needs him at the Mac, so the gate may fall in a later thread. No reminder or scheduled task is set without his word.

## 14. Payload budgets (R5 corrections; provisional targets, measured at preview; caps are Chad's)
| Item | Target |
|---|---|
| `signals-solar.js` bridge delta | ≤ 600 B. It **does change the X-ray first open**: 41,246 B now, at most 41,846 B with the bridge, still under the 50,000 B cap. The module stays under its 30,000 B cap. Still 2 requests and no SUVI request. The actual delta is measured; no byte-identity claim |
| `signals-suvi.js` | ≤ 12,000 B |
| `index-R1.json` (carries provenance; there is no separate SUVI SOURCE.json) | ≤ 14,000 B |
| One frame (640 × 640 WebP) | ≤ 45,000 B |
| Imagery first use (module + index + one frame) | ≤ 71,000 B in **3** requests (12,000 + 14,000 + 45,000) |
| All frames on disk (served, never fetched together) | ≤ 60 × 45,000 = 2,700,000 B |
| `signals.html` growth (button, loader, static text, table shell) | ≤ 3,000 B |
| `sources.html` growth (SUVI entry with citation and fault note) | ≤ 1,500 B |
| FITS in Git or the export | 0 B |

- **Manifest membership:** `signals-suvi.js`, `assets/signals/suvi/index-R1.json`, every non-withheld `assets/signals/suvi/frames/ci131-HHMM.webp`, plus the changed `signals.html`, `signals-solar.js` and `sources.html`. It is extended from the in-force C4 175-path base.
- The rev 1 figures (index 8,000 B, first use 65,000 B) are superseded by the table above.

## 15. Acceptance checks (preview and RC)
**§10 unchanged in behaviour**
- **C1.** The X-ray view's request count stays 2. Its bytes are measured with the bridge, against the 50,000 B cap. No SUVI request before the imagery button.
- **C2.** The existing §10 suite passes with the bridge in place. Its fixed-module expectations are re-pinned only for the measured delta, after review.

**Mapping and wording**
- **C3.** At all 240 minutes, the shown window is ⌊i/4⌋. Fault controls (nearest window; rounding i/4) must fail.
- **C4.** The caption window equals the index window, which equals the file-name window, which equals the header window. Exposure times appear only if verified in the header.
- **C5.** The page contains none of the forbidden phrases (§9.1): no radiance numbers, no brightness comparison, no "same moments". The fault sentence, the credit and the NCEI link are present.

**Independence**
- **C6.** Any imagery failure leaves the X-ray chart, readout and tables intact.
- **C7.** With §10 failed or idle, the imagery button is disabled with its reason.
- **C8.** A listener that throws leaves §10 ready and drawn.
- **C9.** A child error never calls into the parent.

**Bridge and state (R3)**
- **C10.** The imagery is opened after §10 is ready, without moving the cursor: it shows window ⌊124/4⌋ = 31 (10:04–10:08) from the initial snapshot, with no event needed.
- **C11.** Selection changes during the module or index load: the committed image matches the selection at commit, not at start.
- **C12.** §10 fails, then retries, while an old image is shown and a frame request is in flight. The image, caption and minute are removed. The old request's completion draws nothing. After §10 is ready again, a new press works.
- **C13.** Leave the section and return, then reopen explicitly: no stale image. The window equals the current selection.
- **C14.** Atomicity: during a cross-window move the DOM never contains an image whose caption window differs from the minute's window. Sampled after every task, with a controlled frame delay.
- **C15.** Ten §10 reopen cycles leave exactly one or zero listeners; `off` is called on retirement.

**Deadline, integrity and resources (R4)**
- **C16.** A late module `onload` after pagehide or retirement does nothing.
- **C17.** Deadline exceeded during the hash, during decode and during preparation (each simulated) → failed. Nothing shown.
- **C18.** Corrupt index (one changed byte) → refused. Oversized index (cap + 1) → refused unread past the cap. Schema faults (missing window, wrong order, bad path `../x`, absolute URL, wrong dimensions, `withheld` without a reason) → each refused.
- **C19.** Frame corrupt (one byte), oversized, truncated, or the wrong dimensions after decode → refused.
- **C20.** Selection moves after decode but before commit → discarded and released; the current window is loaded.
- **C21.** Retry happens once on a network failure, never on HTTP, size, hash or decode errors; Try again works.
- **C22.** Hidden page: in-flight work aborts, and the window is re-requested on visible.
- **C23.** Teardown: after pagehide, no bitmaps open (counted through an instrumented wrapper in the test build only), no object URLs live, no listeners.
- **C24.** Walking all 60 windows by keyboard holds at most two decoded frames at any time.

**Transform (R5)**
- **C25.** The fixture table in §9 holds exactly: the 2 × 2 linear mean before the log (112, not 88), the invalid-pixel cases, clipping, and a degenerate range → build error.
- **C26.** One fixed (L, H) for all frames, stored in the index. A per-frame autoscale control must fail (checked by the pixel statistics of two known frames).
- **C27.** Budgets and request counts as in §14, measured.

**Gate, audit and release**
- **C28.** The XRS byte-identity gate, including its same-size/same-date changed-content control (§13).
- **C29.** The visual audit: every included frame inspected at full resolution and logged (frame, verdict, note). GPT reviews the log and a sample. Withheld windows are listed with reasons.
- **C30.** Release boundary: a manifest extended from the C4 175-path base adds only the §14 members. The private-exclusion check shows no FITS, no pilot files and no clause extract in Git or the export.
- **C31.** 390 px fit, alt text, and one live-region announcement per settle. Devices (V1–V4) stay deferred.

## 16. Decisions for Chad (after GPT's recheck). Recommendations are Claude's, not decisions
| # | Decision | Claude's recommendation |
|---|---|---|
| **D1** | Product: GOES-18 SUVI L2 science-set composites (`dn_…_v1-0-2`) from NCEI's archive host | as stated, subject to the pilot |
| **D2** | Channel: 131 Å (no guarantee before the pilot) | 131 Å for the pilot |
| **D3** | Frames: decided **after** the pilot (F-a full coverage as the direction; F-b or F-c as alternatives) | defer |
| **D4** | Source use: (a) ask NCEI first (drafted to Chad, sent on his word), (b) decide on a stated reading, or (c) links only or close; FITS private in every case (§4.4) | **(a)**; no recommendation to publish without it |
| **D5** | No numeric radiance and no brightness comparison of any kind; illustrative-image wording with the fault stated (§9.1) | as stated |
| **D6** | The §9 transform (validity, linear 2 × 2 mean, aperture population, linear-unit percentiles, log tone map, fixed for all frames) | as stated; L and H recorded at build |
| **D7** | Full disk only, 640 × 640 | as stated |
| **D8** | One-way control; parent authoritative | as stated |
| **D9** | Visual audit; withhold with reason, never repair; label degraded frames; record what the audit cannot establish | as stated |
| **D10** | Architecture: lazy `signals-suvi.js`, index with provenance, frames; the §11 bridge and states | as stated |
| **D11** | Budgets as in §14; no prefetch | as stated |
| **D12** | The XRS gate: sha256 byte identity of the two files (346,913 B), downloaded at or after 18 Dec on Chad's go; header equality never sufficient; the C28 control | as stated |
| **D13** | Full acquisition (if D3 chooses frames): a separate, explicitly sized go after the pilot | separate go |
| **D14** | Flare-location product not used | as stated |
| **D15** | **Private feasibility pilot:** 5 files (08:00, 09:48, 10:04, 10:16, 10:36), 8,133,120 B, with the §8.1 checks; results to GPT and Chad before any D3/D13 or build go. **A decision, not acquisition authority:** the download itself needs Chad's explicit go with him at the Mac | **yes, as the next step** |

## 17. What this revision did and did not do
- **Did (12 Dec 2026, Claude):**
  - re-read the two current ReadMes in browser memory and recorded their sizes, sha256 and server dates;
  - wrote one private clause extract to the Mac (§4.1);
  - read the live catalogue record, its harvested ISO source and the dead `…products2` address;
  - read the paper PDF's first-page licence notice and the repository record;
  - re-read `signals-solar.js`, the §10 loader and the C4 bridge design;
  - computed the transform fixtures in the workspace.
- **Did not:** download or save any SUVI or XRS data file or any PDF; read FITS content; contact anyone; create an account; build anything; change any served file.
- **Still unverified until the pilot:** the header keywords (windows, exposure times, degraded flag, units, algorithm identifiers), whether the ETag equals the MD5, how the frames actually look, and the real output sizes.

## 18. Carried unchanged
- **Remaining SIGNALS items:** C5–C7, C9–C12 and C14–C16, each on Chad's go; C3b optional. All limits (START-HERE §6.3).
- **C4 items:** the principal-checkbox reset; the `11fcc552` slip.
- **Owner decisions:** O1–O3 and O5–O8 open; O4 resolved. ATAP only after 15 Jan 2027.
- **Rechecks:** the NOAA GOES XRS recheck on 18 Dec, now with §13's byte-identity gate.
- **Parked:** Unified Workspace.
- **Served state:** no served file changed. The C4 175-path manifest and verifier stay in force.

## Revision history
- **Rev 2 (12 Dec 2026):** answers GPT's R1–R6:
  - the source-use evidence reconciled, and D4 made an unresolved decision;
  - the catalogue record corrected, and the paper's licence discrepancy recorded;
  - the product's usability made conditional, with the D15 pilot;
  - the bridge, atomic panel state, deadline, integrity and resource contracts;
  - the exact transform with fixtures, and corrected budgets;
  - the XRS byte-identity gate.
- **Rev 1 (12 Dec 2026, `710bd272`):** first assessment. Superseded in the places listed in §0a.
