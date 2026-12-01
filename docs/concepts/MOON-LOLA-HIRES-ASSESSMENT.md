# Moon item 12a — higher-resolution LOLA grids: assessment

Rev 2 · 29 Nov 2026, 05:31 UTC (clock reading; rev 1 05:19) · Claude · **docs only: no acquisition, build, merge, deployment or hub change.** For GPT's recheck, then Chad's classification.
Evidence: `docs/research/moon-12a/assess_12a_1.py` and `outputs/assess_12a_1.out.json` (retained sources only; unchanged since rev 1).
Review: GPT's rev 1 review, filed unchanged as `reviews/2026-11-29-moon-12a-assessment-rev1-gpt-review.md` (sha256 `9ac896a0…aaad31`, equal to the Mac copy): calculations PASS; interpretation and acquisition/cost wording to revise (points 1–4, answered in §7).

**Chad's go (29 Nov, relaying GPT's recommendation):** "File GPT's release review unchanged, then assess 12a first: higher-resolution LOLA grids. Docs only, reuse retained sources where possible, and explain what extra detail the current globe could actually show. Return the assessment for GPT review before any new acquisition or build. Keep 12b and 12c queued for their own bounded assessments. Then reconcile the full Moon checklist for my acceptance before Sun/Parker."
**Chad (29 Nov, relaying GPT's review):** revise docs only, with no acquisition or build; keep 12b and 12c queued.

## 0. Bottom line

- **This is an initial feasibility assessment, not proof of a global visual benefit and not an acquisition or build go.**
- **The globe's own spacings, as measured or read from the code:** the live height readout grid is 0.25° (about 7.58 km north–south; east–west 7.58 km × cos latitude, so about 1.32 km at 80°S); its colour picture is 2048 × 1024 (about 5.3 km a pixel at the equator); the other science layers use 2880 × 1440 textures (about 3.79 km rows). One closest-zoom setup measured on 26 Nov gave about 1.45 km a screen pixel. That figure belongs to that setup (box size, device pixel ratio, position on the globe, rendering); **no universal screen limit follows from it**, and texture sampling, source-cell spacing and screen pixels are separate limits.
- **What the retained polar data show, as a proxy only.** On the retained 240 m south-polar map (76–88°S), square 3.84 km block means vary by 266 m RMS about square 7.68 km block means; 1.92 km blocks by 308 m. These are **variation about an artificial square-block baseline**, not hidden detail in or an error of the released height map (whose 0.25° cells are much narrower east–west near the pole), and not a forecast of a global upgrade. Polar terrain only.
- **Nested scales combine in quadrature:** the 1.92 km field adds **about 156 m RMS beyond the 3.84 km field** (GPT, from unrounded values); 3.84 km holds about 74% of the variance seen at 1.92 km (descriptive, not an imaging or accuracy score).
- **Whether any of this is visible on the colour ramp is a hypothesis, not measured.** It needs a rendered, controlled comparison.
- **Recommended classification: B, "assess further"** (GPT's preference too): a global 8 px/deg candidate from `LDEM_16_FLOAT` V3.1, examined through a bounded acquisition (§5) only on Chad's go, then a proposal with measured source quality, latitude comparisons and measured payload before any build. **D** (polar cap from retained data) and **A** (not pursued, honest reason in §4) are legitimate owner decisions.

## 1. What the page has now (read from the code and records)

| Element | Grid or texture | Spacing |
|---|---|---|
| Appearance picture `lroc_color_2k.jpg` | 2048 × 1024 | about 5.3 km a pixel at the equator |
| Height readout grid `ldem4-m-R1.i16.gz` | 1440 × 720, 0.25° | 7.58 km north–south; east–west × cos latitude (1.83 km at 76°S, 1.32 km at 80°S, 0.26 km at 88°S) |
| Height colour picture `ldem4-colour-R1.png` | 2048 × 1024 | about 5.3 km at the equator |
| Temperature, LEND, LAMP, Mini-RF textures | 2880 × 1440 | 8 px/deg, about 3.79 km rows (not a uniform surface footprint) |
| One closest-zoom setup (`ALT_MIN = 0.5`), measured 26 Nov | — | about 1.45 km a screen pixel in that setup only |

- Live height layer: LOLA `LDEM_4_FLOAT` V3.0, data 2009-07-13 to 2016-11-29; values north of 89.5°N withheld; first-use download 2,578,646 B (grid 1,776,231 B gzip + colour picture 802,415 B). Grid neighbour differences: median 136 m, 95th percentile 1,101 m (`assess_12a_1.py`).
- A feature can need several samples to be resolved, and variation smaller than a pixel still affects a displayed average, so finer source data are not shown to have no effect merely because their spacing is below one screen pixel.

## 2. Products (from records; not re-fetched today)

- `LDEM_16_FLOAT` V3.1 (created 2019-03-15), 66,355,200 B (5760 × 2880 float32), 1/16°; `LDEM_64_FLOAT` 1,061,683,200 B; same data period as LDEM_4. Release 31 (2017-09-15) brought the improved global grids with count grids at 4, 16, 64, 128, 256 and 512 ppd; no later release replaces them (SAMPLES §1 and §4, read 26 Nov 2026; not rechecked today).
- Polar: `LDEM_75S_240M` (retained, 29,062,688 B; used for LAMP D6), 75–90°S at 240 m.
- **Not established here:** the count grid's documented meaning at 16 ppd, the share of zero-count or mixed-support cells, the effective (track-limited) resolution anywhere, the equatorial gain, and whether V3.1 changes the north-polar discrepancy behind today's 89.5°N withholding. A count grid characterises contributing measurements; it does not by itself establish effective resolution or show that a positive-count cell is free of interpolation or smoothing.

## 3. Measured proxy (`assess_12a_1.py`; GPT reproduced the counts and the 3.84 and 1.92 km RMS independently)

Over 9,240 square blocks of 7.68 km wholly inside 76–88°S on the 240 m polar stereographic map; nested equal-support block means. **Baseline: square 7.68 km blocks, not the live 0.25° cells** (at 80°S a live cell is about 7.58 km north–south by 1.32 km east–west, so the square baseline smooths far more east–west terrain than the live grid does there). No direct comparison with the live grid was made.

| Finer field | RMS about 7.68 km means | Increment over the next coarser field (quadrature) | 99th pct | 7.68 km blocks with internal range > 500 m | Median slope |
|---|---|---|---|---|---|
| 3.84 km | 265.5 m | 265.5 m (over 7.68 km) | 828 m | 44.4% | 4.7° |
| 1.92 km | 307.9 m | **156.0 m** (over 3.84 km) | 1,011 m | 70.1% | 5.5° |
| 0.24 km (the map itself) | 324.0 m | 100.8 m (over 1.92 km) | 1,069 m | 86.5% | 7.5° |
| 7.68 km (baseline) | — | — | — | — | 3.8° |

- Variance shares (descriptive): 3.84 km holds about 74.3% of the variance present at 1.92 km and about 67.1% of that at 240 m; 1.92 km holds about 90.3% of that at 240 m (from the recorded, rounded 324.0 m).
- **Withdrawn from rev 1:** "266 of 308 m arrives by 3.84 km" (amplitudes compared as if additive) and "finer than about 1.9 km adds little and is not visible" (no measurement supports a visibility cutoff).

## 4. Options

- **A — not pursued.** Honest reason if chosen: additional benefit at the current view has not been demonstrated, and the live layer already gives the intended large-scale readout. Not "infeasible", not "no finer detail exists", not "the screen cannot show it".
- **B — global 8 px/deg candidate (recommended to assess further).** Hypothesis: `LDEM_16_FLOAT` reduced by 2 × 2 block means (our averaging, to be stated) to a 2880 × 1440 colour texture like the other science layers, with a 0.125° readout grid. Not shown to be the best spacing. Whether it **replaces** the 0.25° layer or **sits beside** it is a later decision and changes the cost comparison (§6). Next step only on Chad's go: the bounded acquisition in §5, then a proposal.
- **C — global 16 px/deg.** Not recommended now, on expected payload and undemonstrated benefit; not ruled impossible. A 5760 × 2880 texture is larger than 4096 px, which some devices may not accept (no device limit measured). The numeric lookup need not share the texture's size: a native 16 ppd lookup could sit under a smaller rendering texture.
- **D — south-polar height cap from the retained 240 m map.** No acquisition. Still needs a defined grid, a rendering comparison, positioning and coverage, and an integration proposal before it could be built.
- **E — regional panels (like LROC Apollo 11).** Outside this item unless Chad asks for another regional view.

## 5. Bounded acquisition plan for B (a plan only; nothing is fetched until Chad's go)

Host: PDS Geosciences Node, the browser pane route already used for LDEM_4 (`https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/cylindrical/`). Files land in `~/Downloads`, are hashed on the Mac, then moved to `_source-data/moon-lro-science-12a/`.

**Step 1 — metadata only (listings and labels; no image data).** Read the `float_img/` and `img/` directory listings and fetch the two labels. Record name, bytes, Last-Modified and sha256 for each; read the labels for product version, layout, scaling, missing values, the count grid's meaning and any checksum. Look for an archive MD5 list for the volume (none was recorded for LDEM_4 on 26 Nov). Each label retained and checkpointed before the next file.

| # | File (expected) | Expected size | Source of the expectation | Cap |
|---|---|---|---|---|
| 1a | `float_img/ldem_16_float.lbl` | about 5 kB | LDEM_4 label 5,125 B | 64 kB |
| 1b | `img/ldec_16.lbl` | about 4 kB | LDEC_4 label 3,942 B | 64 kB |

**Step 2 — the two image files, one at a time, only if step 1 matches.** Before each fetch, the listing size must equal the label's record layout; any mismatch stops the plan and comes back to GPT and Chad.

| # | File (expected) | Expected size | Source of the expectation | Cap | Check |
|---|---|---|---|---|---|
| 2a | `float_img/ldem_16_float.img` | 66,355,200 B | directory listing (SAMPLES §4) = 5760 × 2880 × 4 | exactly the listed size | sha256 in the pane and on the Mac; archive MD5 if one exists; label min/max |
| 2b | `img/ldec_16.img` | 33,177,600 B (**inferred**: 5760 × 2880 int16, as LDEC_4 is 1440 × 720 int16; not yet read from a listing) | to be confirmed in step 1 | exactly the listed size | as 2a; counts non-negative |

- **Total for steps 1–2:** about 99.5 MB if the count grid's size is as inferred; the plan stops if either listing differs from its label.
- **Procedure per file:** fetch → hash in the pane → download → hash on the Mac → append a checkpoint line to `docs/research/moon-12a/checkpoints.jsonl` → only then the next file. A failed or mismatched file is refetched whole; nothing partial is used.
- **No other acquisition** (no LDEM_64, no RDR, no north-polar product). No hub or page change.
- **After the acquisition (docs and evidence only):** the count grid's documented meaning and zero or mixed-support cells; representative latitude comparisons of LDEM_16 against today's LDEM_4 on the actual latitude–longitude grids (equator, mid-latitude, near each pole); the north-polar question (keep today's 89.5°N withholding unless the evidence supports a separately reviewed rule; a newer version is not assumed to fix it); measured compressed sizes for a candidate readout plane and colour texture. Returned as a proposal for GPT before any build.

## 6. Cost wording

- **The rev 1 "about 7 MB" is only the numeric plane** (2880 × 1440 int16, 8,294,400 B raw) scaled by today's grid's gzip ratio: about 7.1 MB. It excludes a header and the new colour texture, is not a measured first-use download, and finer data need not compress the same way. Not measured.
- **Replace or add?** If B replaced today's height layer, first use would be the new plane and texture instead of today's 2,578,646 B; if it sat beside it, both could be fetched. Decided in a later proposal, with measured sizes.
- C's 16 ppd plane at today's ratio would be about 28 MB (estimate, plane only).

## 7. GPT's rev 1 points and where they are answered

| Point | Answer |
|---|---|
| 1. No universal display limits; colour-ramp argument a hypothesis | §0, §1: the 1.45 km figure tied to its setup; texture, source and screen limits separate; visibility "a hypothesis, not measured"; the readout claim withdrawn |
| 2. Square polar proxy ≠ live grid; polar only | §0, §3: baseline named as artificial; east–west widths of the live cells; no live-grid comparison; no global forecast |
| 3. Nested RMS in quadrature | §3: increments 265.5 / 156.0 / 100.8 m; variance shares; rev 1 claims withdrawn |
| 4. Concrete acquisition and cost | §5 (two products plus labels, sizes, caps, checks, per-file checkpoints, metadata first); §6 (plane only, replace or add); §4 C (lookup ≠ texture, device limits unmeasured); §2 and §5 (count grid meaning, north-polar withholding kept) |

## 8. Decisions for Chad (after GPT's recheck)

- **12a classification:** B "assess further" (recommended), D, or A with the reason in §4.
- **If B:** a go for §5 step 1 (metadata only) and then for step 2 if step 1 matches; or one go for both, with the stop rule in §5.

## 9. Verification limits

- Proxy on polar terrain only, square blocks, nested means; sizes for B and C are estimates of numeric planes only; the closest-zoom figure is one setup from 26 Nov; no rendering comparison and no device testing; archive holdings and labels not rechecked today; LDEC_16's size inferred.

## Change log

- Rev 1 (29 Nov 2026, 05:19 UTC): assessment from retained sources; no acquisition.
- Rev 2 (29 Nov 2026, 05:31 UTC): GPT's rev 1 review answered (points 1–4): universal display limits removed; square polar proxy kept apart from the live grid; nested RMS in quadrature (156 m increment); bounded two-product acquisition plan with metadata first; numeric-plane estimate separated from page cost. Docs only; no acquisition.
