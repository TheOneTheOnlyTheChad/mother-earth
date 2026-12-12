# SIGNALS C1: full private acquisition and audit (60 GOES-18 SUVI 131 Å composites), for GPT's review

> **12 Dec 2026, after GPT's full review (PASS for retained files and audit; REVISE on the display freeze; filed as `reviews/2026-12-12-signals-c1-full-review-gpt.md`):** the D6 freeze below is **withdrawn**; Chad then chose the set maximum, frozen as **C1-SUVI-DISPLAY-v1** (H = 2480.972; see `SIGNALS-C1-D6-COMPARISON.md` §7). Chad asked for a private comparison of 99.99th, 99.999th and set maximum before deciding; see `SIGNALS-C1-D6-COMPARISON.md`. Timing wording corrected against the shipped local XRS JSON (§4a, §7). The 99.99th mapping is kept here as a record, not as the frozen choice.

12 Dec 2026 · Claude. Branch `signals-c1-assessment`. Times are UTC unless marked SAST.

- **Private and public:** the FITS files and every image made from them stay **PRIVATE on Chad's Mac**. This document and its public evidence hold only file identities, header values and numbers.
- **Still open:** D4 (source use). The NCEI question is drafted privately and **not sent**.
- **Not done, and not authorised by this go:** publication, website build, XRS download or deployment.

## 0. Chad's go (12 Dec 2026, verbatim)
> Bro, GPT's pilot review passes and I accept the recommendations with its qualifications. File unchanged: SIGNALS-C1-PILOT-REVIEW-2026-12-12.md, SIGNALS-C1-PILOT-REVIEW-EVIDENCE-2026-12-12.zip. D4(a): prepare the NCEI question as a draft for me. Do not send it yet. D3/D13: go ahead with the remaining 55 listed files, 89,156,160 B only. Reuse the five verified pilot files. Keep FITS and renders private, verify and audit all 60, then return the full results for GPT review before any website build. D6(a): accept the fixed global 99.99th-percentile clipping policy. Recompute L/H from the final accepted set, freeze one mapping and disclose clipping per frame. Apply GPT's HDU, saturation-wording and timing-interval corrections, and carry all prior pre-build conditions. No publication, website build, XRS download or deployment is authorised by this go.

Later, on hearing of the duplicate download (§2): "yeah go ahead and you can delete any duplicates so we are clean".

GPT's pilot review is filed unchanged:
- review: `reviews/2026-12-12-signals-c1-pilot-review-gpt.md`, sha256 `cb259a4f4aec1bf37a110b45c218b3a8f0931b07142d28801def4053485b22cf`;
- evidence ZIP: `reviews/evidence/2026-12-12-signals-c1-pilot-review-gpt/…EVIDENCE-2026-12-12.zip`, sha256 `080f9bdba627828489b4fd21e9e64789a904d17f1fcab7b902ea0c714e265050`.

## 1. Bottom line
- **The files:** all 60 are intact, identical in product, algorithm and quality metadata, and none is degraded. No frame is withheld.
- **The pictures:** they show a coherent sequence. A smaller brightening in the same active-region area appears at 08:08–08:20. The first clearly bright main-event kernel in these sampled images is at 10:00 (the X5.1 began at 09:49 in the XRS record); the images are brightest at 10:04, and a bright loop arcade then fades slowly to 11:56.
- **Brightness mapping:** recomputed over the full accepted set under D6(a) (**freeze withdrawn 12 Dec pending Chad's D6 comparison decision**): **L = 0.0142314, H = 110.223** in the file's input units. This is a lower H than the pilot's 355.1 because the full set has far more quiet-Sun pixels.
- **Owner flag (GPT asked for this check):** on this 99.99th mapping, the flare core is clipped to white in 18 frames. The worst is 168 of 142,868 aperture pixels (0.12 %) at 10:12.
  - From about 10:04 to 10:24 the clipped area **hides the internal structure of the brightest part of the arcade**. The arcade's outline and position stay visible.
  - D6(a) is applied as approved, and Chad decides whether that is acceptable (§6).
- **Overrun, my error:** the 55 files were transferred **twice** from NOAA's server, 178,312,320 B against the approved 89,156,160 B. The duplicate set was byte-identical and has been deleted (§2).

## 2. Acquisition, and the overrun
- **Source and method:** the same as the pilot (`archive.data.noaa.gov`, anonymous HTTPS, fetched inside Chad's Chrome). The workspace and Mac shells are refused this host by their allowlists. Chad was told before the downloads.
- **What went wrong:** my first in-page script was reported to me as timed out after 45 s. In fact it ran to completion, and its 55 downloads started at 06:07 UTC. Chrome held them unseen at its multiple-download prompt, so `~/Downloads` looked empty. I wrongly took the timeout as a failure and ran a second script, 06:09:45–06:11:16 UTC. That run checked every response's size and ETag before saving and reported 55/55 matching.
  - When Chad accepted the prompt, both runs saved: 110 files, the second set with " (1)" names.
  - **Server transfer: 178,312,320 B**, double the approved amount. No file outside the list was fetched.
- **Cleanup:**
  - both sets matched the ETag list exactly (MD5 = ETag, 55/55 each);
  - one set was copied into the private folder and re-verified there;
  - all 110 were deleted from `~/Downloads` on Chad's word.
- **Lesson carried:** a browser call that reports a timeout is checked in the page before anything is re-run. A later acquisition should go through one script with a completion flag on the page, as the second run did.
- **Private store:** `~/Documents/Mother Earth/_source-data/signals-suvi/pilot/` now holds all 60 files, **97,289,280 B**, with no duplicates (no two files share an MD5).

## 3. Integrity and structure (all 60)
| Check | Result |
|---|---|
| Size equal to the listed size | 60/60 |
| MD5 equal to the listed server ETag | 60/60 |
| FITS `CHECKSUM`/`DATASUM`, all HDUs (astropy 8.0.3) | no warnings in any file |
| sha256 | `reviews/evidence/2026-12-12-signals-c1-full/c1-full-60-sha256.txt`. Mac `SHA256SUMS-60` and the workspace list agree (digest of the sorted list `553e1b66…a63e`) |
| Layout | 60/60: **HDU 0 empty**; HDU 1 `COMPRESSED_IMAGE`, float32, 1280 × 1280; HDU 2 binary table with 3 source rows. The builder must read HDU 1 and fail on any other layout (GPT pilot review) |
| Non-finite pixels | 0 in all frames |
| Pixels ≤ 0 | 256,794–403,087 per frame, almost all off the disk. **None inside the 1.10 R☉ aperture after 2 × 2 aggregation**: every aggregated aperture pixel is valid in every frame |
| Composite pixels at or above `SAT_THR` | 0 in every frame. This is the file's nominal threshold; it **does not** show that no input exposure saturated, and NOAA's calibration warning still applies |

**Header keywords:**
- **Identical in all 60:**
  - instrument: `TELESCOP` G18, `INST_ID` FM3, `WAVELNTH` 131, `EXPTIME` 1.0;
  - product: `VERSION` 1-0-2, `PRODSITE` NCEI-SPADES-RETRO, `PROD_ENV` NCEI Science, `DATA_SRC` Non-Realtime;
  - algorithm: `MRG_MTHD` ci_std_merge, `WGHTFILE` suvi-G18-l2_wghts-LUT_v5.h5, `GIT_HASH` bc45e8ae…6bd6;
  - quality: `DEGRADED` False, `EMPTY` False, `ECLIPSE` 0, `YAW_FLIP` 0;
  - exposures: `NUM_IMGS` 3, `N_LONG`/`N_SHORT`/`N_SH_FL` 1/1/1, all sources `suvi-l1b-fe131`;
  - geometry: `CRPIX1/2` 640.5, `CDELT1` 2.5″, `CROTA` 0; `BUNIT` W m-2 sr-1.
- **Varying:** `DIAM_SUN` 775.417–775.446 px; `SAT_THR` 27,661–27,710.
- **File generation time (`DATE`):** 2025-11-12 02:18:49 to 02:22:39, all after NOAA's 21 May 2025 fault began.
- **Every frame:** `DATE-BEG` equals the window start in the file name.
- **Full per-frame table (public, no contact data):** `reviews/evidence/2026-12-12-signals-c1-full/c1-full-60-frames.csv`.

## 4. Exposure timing (checked in each window, not extrapolated)
- **Source tables:** in all 60, the three source L1b file names start at **+8 s, +18 s and +28 s** after the window start, at the file names' one-second resolution.
- **Header spans:** `DATE-OBS` to `DATE-END` run from **08:00:08.000–08:00:28.037** (first window) to **11:56:08.722–11:56:28.757** (last). The offset drifts by about 0.7 s over four hours, and every window was checked.
- **Caption and readout:** these use each window's own `DATE-OBS`–`DATE-END` span from the index, with offsets to XRS bins as exact labelled intervals (bin start or whole bin), per GPT's pilot review.

## 4a. Timing against the shipped XRS record (no new download)
- Every SUVI exposure span (+8 to +28 s) falls inside a single XRS 1-minute bin: the bin that starts at the window start. Per-window spans and that bin's XRS-B value: `reviews/evidence/2026-12-12-signals-c1-d6-comparison/c1-suvi-xrs-timing.csv`. The source is the already shipped JSON above; no XRS file was downloaded.
- Events in that record: M1.4 08:02 / 08:09 / 08:13; C6.8 08:33 / 08:38 / 08:43; **X5.1 09:49 / 10:04 / 10:17** (start / peak / end).
- The 10:04 image is exposed inside the X5.1 peak bin. The 09:48 image is exposed one minute before the X5.1 start; 09:52 and 09:56 are inside the event's early rise but show no clearly bright kernel in these images.
- The separate XRS byte-identity gate (at or after 18 Dec) is unchanged.

## 5. Mapping (D6(a)), computed 12 Dec 2026; freeze withdrawn pending the D6 comparison
- **Accepted set:** all 60 windows; withheld: none. No frame failed integrity, layout, quality flags, source count or the visual audit (§7).
- **Transform:** exactly as in assessment §9, with the source HDU pinned as above:
  - valid pixels are finite and > 0;
  - 2 × 2 mean of valid pixels;
  - aperture radius 1.10 × `DIAM_SUN`/2 about `CRPIX`;
  - log tone map, 8-bit ⌊255t + 0.5⌋;
  - rows flipped for north up.
- **Range:** population **8,572,080** (60 × 142,868; no invalid aperture pixels). L = 1st percentile = **0.014231356270611286**; H = 99.99th percentile = **110.22343499296167** (NumPy linear interpolation). Recorded in `c1-full-transform.json`.
- **Clipped high (aperture pixels > H)** in 18 frames:

| Window | Pixels | Fraction of aperture |
|---|---|---|
| 08:08 | 1 | 0.0007 % |
| 10:00 | 2 | 0.0014 % |
| 10:04 | 91 | 0.064 % |
| 10:08 | 117 | 0.082 % |
| 10:12 | **168** | **0.118 %** |
| 10:16 | 158 | 0.111 % |
| 10:20 | 117 | 0.082 % |
| 10:24 | 78 | 0.055 % |
| 10:28 | 42 | 0.029 % |
| 10:32 | 33 | 0.023 % |
| 10:36 | 20 | 0.014 % |
| 10:40 | 10 | 0.007 % |
| 10:44 | 7 | 0.005 % |
| 10:48–11:00 | 3 each | 0.002 % |
| 11:04 | 2 | 0.0014 % |
| all other frames | 0 | 0 |

- **Clipped low (valid < L):** 0.04 %–1.29 % per frame, in the CSV. This is the darkest coronal-hole and limb-edge pixels.
- **Disclosure:** the per-frame clipping goes into the index and the page's frame table, as approved.

## 6. Owner flag: what the frozen clipping hides
- **What I compared (private image `renders-full60/core_fixed_vs_own.png`):** for 10:04–10:24, a 60 × 60 aggregated-pixel core crop on the frozen mapping, beside the same crop on its own range.
  - The frozen mapping shows the arcade as a white, flat-topped band. Its outline, position and evolution are clear.
  - The own-range view shows bright internal strands or ribbons inside that band. **On the frozen mapping those strands are not visible.**
  - The clipped area is one connected patch, up to 168 aggregated pixels (about 13 × 13, or roughly 65″ across).
- **Numbers for the decision** (same population; quiet-disk median given in 8-bit display level):

| H choice | H | Frames clipped | Most pixels clipped | Quiet-disk median level |
|---|---|---|---|---|
| 99.99th (D6(a); not frozen) | 110.2 | 18 | 168 | 39 |
| 99.995th | 201.0 | 10 | 89 | 36 |
| 99.999th | 552.8 | 6 | 32 | 33 |
| set maximum | 2,481.0 | 0 | 0 | 29 |

- **My read, for Chad to decide:**
  - D6(a) does what it was chosen for: the rest of the Sun stays legible.
  - The cost at 10:04–10:24 is the arcade's inner detail, not its existence or shape.
  - A higher percentile (for example 99.999th) keeps most of that detail for a small darkening of the rest (quiet disk 39 → 33 of 255).
  - Superseded: Chad asked for a private three-way comparison before freezing (`SIGNALS-C1-D6-COMPARISON.md`).

## 7. Visual audit of all 60 (Claude, private renders)
- **Inspected:**
  - a full-disk contact sheet of all 60 on the frozen mapping (`sheet_all60.png`);
  - a 200 × 200 aggregated-pixel crop around the flare region for all 60 (`sheet_crops60.png`, plus 2× crops of each);
  - the core comparison (§6).
- **Sequence:**
  - **08:00–08:04:** quiet active region.
  - **08:08–08:20:** a compact brightening in the same active-region area, about 2′ (≈ 110″) from the later flare core. The brightest pixel is near +444″, +281″ from Sun centre at 08:08–08:16, against about +341″, +326″ for the 10:04 core; this carries the stated ±1 px and roll caveats. The already shipped local XRS JSON (`assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json`, sha256 `119e0586…35ca`) records an **M1.4 flare, start 08:02, peak 08:09, end 08:13**. The SUVI 08:08 exposures (08:08:08–08:08:28) fall in the XRS bin 08:08, one minute before that peak. The **temporal** overlap is supportable; attributing this particular spatial brightening to that event remains **unconfirmed**, because XRS is a whole-Sun measurement. The same record lists a C6.8 (08:33–08:43, peak 08:38).
  - **08:24–09:56:** quiet.
  - **10:00:** the first clearly bright main-event kernel in these sampled images. The XRS record gives the X5.1 start as 09:49, peak 10:04, end 10:17; 10:00 is not the event's physical start.
  - **10:04–10:12:** very bright core with straight streaks radiating from it.
  - **10:12–10:36:** a bright curved loop arcade.
  - **10:40–11:56:** the arcade slowly fades and broadens.
  - The order is plausible against the XRS flare as summarised by NOAA. It is not checked against the curve itself, for the same reason.
- **Artefacts:**
  - no seams, block or tile boundaries, doubled or ghosted structures, or missing blocks on the disk, in any of the 60 at these scales;
  - the frame-to-frame change (median |Δlog₁₀| on the disk) is 0.029–0.037 for every pair, except **10:04 at 0.067**, which is **consistent with** the flare's rise in the XRS record; a large image difference is not independent proof of a real change free of compositing artefacts;
  - no frame jumps in pointing or exposure.
- **Streaks:** visible at 10:04–10:12, as in the pilot. Their cause is still not established; the wording stays descriptive.
- **Cannot be established by looking** (unchanged from the pilot): HDR weighting correctness, radiometry, effective resolution, subtle merge artefacts, and physical meaning of brightness.

## 8. Corrections applied (GPT pilot review)
- **HDU:** §3 above, and pilot §7. Data come from the `COMPRESSED_IMAGE` extension; the layout is verified, with fail-closed handling.
- **Saturation wording:** narrowed here and in the pilot doc to "no composite pixel reaches the file's nominal saturation threshold", which says nothing about the input exposures.
- **Timing intervals:** the pilot §4 example now gives exact labelled intervals, to bin start and to the whole bin. Each window's span comes from its own header.
- **Early frames:** "not apparent" wording, not "no flare".
- **Pilot numbers superseded:** the pilot's five-frame L/H is superseded by §5. The pilot doc carries a note saying so.

## 9. D4: NCEI question (draft, not sent)
- **Location:** a private draft is on the Mac at `research/signals-c1/2026-12-12-ncei-question-DRAFT-PRIVATE.md`. It is not in Git, and no addressee is chosen; Chad picks the contact.
- **What it says:**
  - Mother Earth is Chad's personal, non-commercial control centre and a base for building other things;
  - it is accessible during development, and access is to be restricted later;
  - raw FITS files stay private, and only downscaled, display-processed images would be shown, with credit, the DOI and links to NCEI;
  - it names the known L2 issue and the header's "experimental product" note.
  - rev 2 (GPT's corrections): the display area is described as the 1.10-solar-radius aperture including the near-limb corona, not "cropped to the solar disk"; sign-off "Ta / Chad".
- **What it asks:**
  - whether derived display images are acceptable under the ReadMe's "do not redistribute these files";
  - what credit wording NCEI prefers;
  - whether NCEI would advise against these composites because of the fault, and if so what to use instead;
  - whether the files may change or be withdrawn.
- **Status:** D4 stays unresolved; public image hosting waits on it.

## 10. Carried before any website build
- **The source:** read HDU 1 with layout checks; pin the `DIAM_SUN` aperture and the north-up flip; keep per-window exposure spans and boolean `DEGRADED` flags in the index.
- **The prior review's conditions:**
  - the withheld-index schema branches;
  - the resume, latest-minute and return rules;
  - the resource-bound proof under held decodes;
  - provisional, measured byte budgets.
- **The mapping:** not frozen. Chad decides from the private three-way comparison (`SIGNALS-C1-D6-COMPARISON.md`); per-frame clipping disclosed whatever is chosen.
- **Gates still in place:**
  - D4 source use;
  - the XRS byte-identity check (346,913 B, at or after 18 Dec, on Chad's go);
  - GPT's review of these results before any build go.
- **Unchanged:** all other SIGNALS items, limits and owner decisions. Unified Workspace stays parked. The C4 manifest and verifier remain in force; no served file changed.

## 11. Private material and cleanup
- **On the Mac only** (`_source-data/signals-suvi/pilot/`):
  - 60 FITS files and `SHA256SUMS-60`;
  - the pilot's `SHA256SUMS`, `ETAGS.txt` and `renders/`;
  - `remaining55.md5`;
  - `CHECKPOINTS.md`, updated;
  - `renders-full60/`: 60 full-disk frames, 60 crops, 2 sheets, the core comparison, the CSV and `transform.json`;
  - `c1-full-renders-PRIVATE.zip`, sha256 `f677910507a5f1fe94c5bca9f2c122cd551a20dffc605a1ac680da9fd283c702`.
- **GPT can read these there.**
- **Workspace copies:** the staged FITS and generated renders are deleted after this commit.
