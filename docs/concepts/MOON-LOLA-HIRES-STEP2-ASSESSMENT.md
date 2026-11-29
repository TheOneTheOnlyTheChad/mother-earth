# Moon item 12a — step 2: measured assessment and proposal options

Rev 1 · 29 Nov 2026, 10:02 UTC (12:02 SAST; clock reading) · Claude · **assessment only: two archive images acquired on Chad's go; no page build, merge, deployment or hub change.** For GPT's review, then Chad's decision.

- **Authority:** Chad's own go, 29 Nov: "Go: 12a step 2, assessment only. Fetch the height image (66,355,200 B), then the count image (33,177,600 B), with exact-size checks, pane/Mac hashes and a durable checkpoint before the next file. Apply GPT's version and checksum caveats; treat the older counts as diagnostic context only. Return the measured assessment/proposal for GPT. No other acquisition, build, merge, deployment or hub change. Keep 12b and 12c queued."
- **Earlier records:** GPT's step-1 review (`reviews/2026-11-29-moon-12a-step1-metadata-gpt-review.md`, PASS); step-1 report `reviews/2026-11-29-moon-12a-step1-metadata.md`; assessment rev 2 `docs/concepts/MOON-LOLA-HIRES-ASSESSMENT.md`.
- **Evidence:** `docs/research/moon-12a/assess_12a_2.py`, output `outputs/assess_12a_2.out.json` and three shaded crops in `outputs/`; `checkpoints.jsonl` (4 lines); release-note excerpt `sources/errata-release-31-37-excerpt.txt`.

## 0. Bottom line

- **The finer V3.1 grid holds substantially more relief than today's 0.25° layer.**
  - Against its own 4 px/deg block mean, the 8 px/deg version differs by **125–214 m RMS**, depending on latitude band (equator 199 m).
  - The shaded crops show crater rims and small craters that the 4 px/deg field blurs.
  - These are scale comparisons, not accuracy.
- **The page can only show that if its texture grows.** Today's colour picture is 2048 × 1024, about 5.7 px/deg, which is finer than 4 px/deg but coarser than 8.
- **Cost of a coherent 8 px/deg candidate, measured:**
  - numeric plane 6,933,600 B plus a 4096 × 2048 colour texture 2,683,479 B = **9,617,079 B**
  - today's optional download is 2,578,646 B, so this is about **3.7×**, still only when the layer is switched on
- **Changing product also changes values.** V3.1 reduced to 4 px/deg against the released V3.0 differs by **89 m RMS** globally, up to 1,431 m in one cell.
  - The 89.5–90°S rows differ by +223 m on average.
  - This is a version-plus-production difference, not proof that either product is more accurate.
- **No processing artefacts found:** no step at the 45° processing-band boundaries or at 0°, and no seam at 0/360°.
- **The V3.1 label's printed extremes don't match its data:** measured −8.982 / 10.686 km against the label's −9.075 / 10.790 km. Unexplained; recorded, not guessed at.
- **Counts (V3.0, context only):** 1.1% of 16 px/deg cells hold zero counts, more in the north (2–3% between 30°N and 85°N) than the south (under 0.03%).
- **My recommendation:** P2 (§6) as a page-only preview candidate, so that the visible benefit on the real globe is judged there; or A (not pursued) if 3.7× the download isn't worth it. The choice is Chad's.

## 1. Acquisition (per file, checkpoint before the next)

| # | File | Bytes (HEAD = body = listing = label layout) | Last-Modified | sha256 (pane = Mac = retained) | Checkpoint (UTC) |
|---|---|---|---|---|---|
| 2a | `float_img/ldem_16_float.img` (V3.1) | 66,355,200 | Mon, 04 Mar 2019 20:54:50 GMT | `c6b790f14409f0a74d6640b69ddb0c48b8cd3e330117366162669f85f567a432` | 09:56:35 |
| 2b | `img/ldec_16.img` (V3.0) | 33,177,600 | Mon, 04 Dec 2017 15:16:06 GMT | `a4fa284b0ef567dce6694644348069e0b0d5818d40204e12fa819cd516f1765d` | 09:57:15 |

- **Before each fetch:** the label was re-read and its sha256 matched the step-1 retained copy, and the HEAD size equalled the listing.
- **Retained** in `~/Documents/Mother Earth/_source-data/moon-lro-science-12a/`, with the four checkpoint lines in `checkpoints.jsonl` there; the repo copy is identical.
- **No published checksum was found in the locations checked** (PDS3 labels, PDS4 labels, volume root, `index/`). The sha256 values fingerprint this acquisition; matching pane and Mac hashes show the transfer agreed, not agreement with an archive digest.
- **Height file transfer history:**
  - The first browser-pane save (06:01 UTC) was held by a browser download prompt until Chad saved it at the Mac.
  - While it was held, the file was read about five more times (four in the pane, one in Chad's Chrome), each with the same sha256. Only one copy landed. Nothing partial was used.
- **Count file:** fetched once.
- **No other file was acquired.** Downloads copies are staged for Chad's Trash.

## 2. Strict parse (A)

| | Measured | Label | Note |
|---|---|---|---|
| `LDEM_16_FLOAT` V3.1 | all 16,588,800 values finite; −8.981698 to 10.685740 km; no value equals 0; none outside ±12 km | −9.075 to 10.790 km | **does not match within the label's printed precision** (off by 0.093 and 0.104 km) |
| `LDEM_4_FLOAT` V3.0 (live source) | all finite; −8.878821 to 10.504143 km; 1,010 values exactly 0 | −8.879 to 10.504 km | matches within printed precision; zero is a legitimate height and is not treated as missing |
| `LDEC_16` V3.0 | 0 to 2,928; no negatives | 0 to 2,928 | equals the label |

The V3.1 extremes are inside the label range, so no value exceeds it. One possible reading is that the label kept extremes from another stage of production, but the archive doesn't say so, and no source is claimed here.

## 3. Count grid (B; V3.0, diagnostic context only)

- Zero-count cells: 184,610 of 16,588,800 (1.11%). Percentiles: p1 = 0, p5 = 64, p25 = 223, median 375, p75 = 561, p95 = 897, p99 = 1,187.
- **By band:**
  - north 30–85°N: zero share 2.2–2.9%, median 151–330
  - equator 10°S–10°N: 1.1%, median 360
  - south 30–89.5°S: under 0.03%, median 363–582
  - 89.5–90° rows: 0.015% (N) and 0.013% (S), medians 54 and 62
- **Reading allowed:** the older V3.0 sampling record is denser in the south and has small unsampled patches, mostly north of the equator.
- **Not allowed (GPT's caveat):** using these counts as V3.1 per-cell support, a quality mask, an interpolation flag or a confidence rule. Nothing here uses them that way.

## 4. Within-parent scale comparison (C; declared rule)

**Rule:** unweighted block means of the V3.1 16 px/deg field to 8 px/deg (2 × 2) and 4 px/deg (4 × 4), in km, with no use of counts.
- This isolates what this reduction removes from this parent field. It does not recreate the archive's native 4 px/deg production, and it is not accuracy.
- Nested RMS values combine in quadrature, e.g. at the equator √(117.4² + 199.0²) = 231.0, as measured.

| Band | East-west spacing at mid-band: 16 / 8 / 4 px/deg (km) | RMS 16−8 (m) | **RMS 8−4 (m)** | RMS 16−4 (m) | p99 \|8−4\| (m) | 4 px/deg cells with internal relief > 100 m / > 500 m |
|---|---|---|---|---|---|---|
| N 85–89.5 | 0.09 / 0.18 / 0.36 | 78.5 | 125.0 | 147.6 | 437 | 70% / 20% |
| N 75–85 | 0.33 / 0.66 / 1.32 | 90.5 | 157.8 | 181.9 | 526 | 80% / 30% |
| N 60–75 | 0.73 / 1.45 / 2.90 | 95.0 | 166.3 | 191.6 | 574 | 90% / 30% |
| N 30–50 | 1.45 / 2.90 / 5.81 | 107.2 | 184.6 | 213.5 | 668 | 80% / 40% |
| Equator 10S–10N | 1.90 / 3.79 / 7.58 | 117.4 | 199.0 | 231.0 | 713 | 80% / 40% |
| S 30–50 | 1.45 / 2.90 / 5.81 | 116.9 | 203.1 | 234.4 | 686 | 90% / 50% |
| S 60–75 | 0.73 / 1.45 / 2.90 | 104.0 | 186.5 | 213.6 | 597 | 90% / 40% |
| S 75–85 | 0.33 / 0.66 / 1.32 | 107.2 | 194.9 | 222.5 | 617 | 90% / 40% |
| S 85–89.5 | 0.09 / 0.18 / 0.36 | 114.9 | 214.0 | 242.8 | 644 | 90% / 40% |

North-south spacing is fixed at 1.90 / 3.79 / 7.58 km.

- **Polar rows:** east-west spacing collapses toward the poles, so the polar rows mostly measure north-south detail. On a cylindrical grid the poles are oversampled east-west.
- **Earlier proxy:** the 12a polar 240 m-DEM proxy (rev 2) found 156 m RMS beyond 3.84 km near the south pole. That is a different field and geometry, recorded alongside, not compared as additive.
- **Shaded crops** (8° × 8°, light from the north-west; left to right: block-mean 4, 8, native 16 px/deg):
  - Tycho (43°S, 349°E): the central peak, terraced rim and nearby small craters sharpen visibly from 4 to 8 px/deg.
  - Equator (0°N, 20°E): the same pattern.
  - Shackleton rim (85°S, 120°E): shows only the cylindrical stretch near the pole, not usable detail. Polar views need a projected rendering; this crop is kept as a record of that limit.
  - The shading uses north-south spacing for both axes. These are evidence pictures, not the globe view.

## 5. Product versus product (D) and other checks (E, F)

**D. Candidate V3.1 reduced to 4 px/deg, minus released V3.0 `LDEM_4_FLOAT`.** Version and production both differ.
- **Global:** RMS 88.6 m; mean +0.37 m; p99 |diff| 335 m; largest −1,431 m at 13.875°S, 265.625°E.
- **By band:** RMS 70–105 m between 89.5°S and 89.5°N. North 89.5–90°N: 130 m (mean −21 m). **South 89.5–90°S: 364 m (mean +223 m, max 1,288 m).**
- **Meaning:** a switch to V3.1 would move displayed and read-out heights by these amounts. The cause (gridding method, the GMT version, pixel registration) isn't separated here, and neither product is shown to be more accurate.

**E. Processing-band boundaries and seam (V3.1 16 px/deg).** The mean north-south step across the row pairs at 45°N, 0° and 45°S is 0.98, 0.97 and 0.97 of the median step of the eight neighbouring rows on each side, so no edge artefact shows. Across the 0/360° seam the mean step is 71 m against 75 m between typical columns, so there's no seam.

**F. Polar caps.**
- **Range along each row:**
  - V3.1 rows north of 89.5°N: 145 m at 89.97° (a row circle of about 5.7 km) up to 1,997 m at 89.66°.
  - The south rows: 1,090–4,388 m, consistent with the large south-polar relief.
  - V3.0 `LDEM_4` rows: 632 and 1,647 m (N), 4,391 and 3,838 m (S).
- **No defect seen** in either cap in these statistics (no constant, empty or non-finite rows).
- **The live 89.5°N withholding stays** (GPT and rev 2). Nothing here supports a separately reviewed rule to lift it, and the newer version doesn't automatically clear it.

## 6. Options for Chad (after GPT)

**Measured request sizes** (same builder conventions as `build_lola.py`: whole metres, int16, gzip -9, mtime 0; indexed PNG with the live ramp; north of 89.5°N withheld):

| Piece | Bytes |
|---|---|
| today: V3.0 4 px/deg numeric plane (reproduces the live `ldem4-m-R1.i16.gz` size) | 1,776,231 |
| today: 2048 × 1024 colour PNG (reproduces the live size) | 802,415 |
| V3.1 8 px/deg numeric plane | 6,933,600 |
| V3.1 16 px/deg numeric plane | 26,947,607 |
| 2048 × 1024 PNG from V3.1 8 px/deg | 1,200,150 |
| **4096 × 2048 PNG from V3.1 8 px/deg** | **2,683,479** |

| Option | What | Download when switched on | Notes |
|---|---|---|---|
| **P2 (recommended for a preview)** | Replace the height layer's source with V3.1: 8 px/deg readout plane plus a 4096 × 2048 colour texture | **9,617,079 B** (3.7× today) | One product throughout, so picture and readout agree. The Sources and REGISTER entries change to V3.1 with the version caveat. The 89.5°N withholding is kept. Counts unused. Visible benefit to be judged in the preview on the real globe (texture memory 4096 × 2048 is untested on a phone). |
| P1 | V3.1 texture only (4096 × 2048), readout stays V3.0 4 px/deg | 4,459,710 B | **Not recommended:** picture and readout would come from different products (RMS 89 m apart). |
| P3 | V3.1 at 4 px/deg (same sizes as today) | about 2.6 MB | A version change without any resolution gain; nothing to recommend it on this evidence. |
| P4 | 16 px/deg anywhere | 26.9 MB plane alone | Out of proportion for an optional layer; not proposed. |
| D | Polar cap from the retained 240 m DEM (rev 2 option) | not measured here | Still open. |
| A | Not pursued | — | Honest reason: the extra relief is real at 8 px/deg, but showing it costs about 3.7× the optional download and a larger texture, and its visibility on the globe has not been demonstrated. |

**If Chad chooses P2:** a page-only branch preview for GPT, with no new acquisition (both files are retained). It would include:
- the builder extended for V3.1 at 8 px/deg
- texture and memory checks
- visibility compared at fixed views against today's layer
- the existing state restoration
- then the usual release candidate path

## 7. Decisions for Chad (after GPT's review)

1. P2 preview, A (not pursued), or D.
2. If P2: accept the version change (V3.1 replaces V3.0 for this layer, values move by about 89 m RMS, more at the south pole) and the 9.6 MB optional download.
3. Counts: keep them as retained context only (recommended), with no page use.
4. The label-extremes mismatch: record it only (recommended), or ask the archive. Contacting the archive is Chad's decision.

## 8. Not done and limits

- No page, builder, hub, REGISTER, Animals or Sources change. 12b and 12c stay queued.
- Not verified: rendering on the globe, phone texture limits, Safari, a screen reader, hardware rendering or performance.
- The cause of the V3.0/V3.1 differences and of the label-extremes mismatch is not established.

## Corrections after GPT's step-2 review (29 Nov; recorded, not silently rewritten above)
GPT's review (`reviews/2026-11-29-moon-12a-step2-assessment-gpt-review.md`, PASS for a P2 preview) narrows four statements here:
1. **Texture size is a choice.** §0 says the page "can only show that if its texture grows" to 4096 × 2048. A 2880 × 1440 texture already gives one sample per 8 px/deg cell, the size the other science layers use. The 9,617,079 B figure is a measured estimate for the 4096 design under this encoder, not a minimum or a final size. The preview compares both (`reviews/2026-11-29-moon-lola8-ui-rc.md`).
2. **Artefact wording.** §0 and §5E should read: these summary tests did not detect an anomalous mean step at the 45° boundaries, the equator or the 0/360° seam. They do not prove there are no local band artefacts, offsets, stripes, interpolation issues or polar defects.
3. **Crops.** These are synthetic hillshades of reduced fields, not the displayed colour map. Their gradients use north–south spacing on both axes, so the east–west metric is distorted at Tycho too, not only near the pole. They are illustrative only.
4. **Internal-relief shares (§4 table).** These are the max−min of the native 16 px/deg values within each 4 px/deg parent block, not of the 8 px/deg means.
