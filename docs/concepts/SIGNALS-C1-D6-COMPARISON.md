# SIGNALS C1: D6 display comparison (99.99th, 99.999th, set maximum), for Chad's decision

> **Decided 12 Dec 2026: Chad chose "set maximum".** Frozen as **C1-SUVI-DISPLAY-v1**: L = 0.014231356270611286, H = 2480.9722595214844, with everything else as in §1 (`reviews/evidence/2026-12-12-signals-c1-d6-frozen/c1-display-v1-transform.json`). Re-audit on v1 is in §7.

12 Dec 2026 · Claude. Branch `signals-c1-assessment`.

- **Private and public:** every image is **PRIVATE on Chad's Mac**; this document holds numbers only.
- **Status:** **C1-SUVI-DISPLAY-v1 is frozen** (set maximum, Chad's decision 12 Dec 2026). GPT's focused recheck passed it at `52961e2` (`reviews/2026-12-12-signals-c1-display-v1-recheck-gpt.md`); keep it unchanged.
- **Not done, and not authorised by this go:** downloads, email, website build or publication.

## 0. Chad's instruction (12 Dec 2026, verbatim)
> Bro, GPT passes the retained files and audit. Please file its review and evidence unchanged. Before freezing D6, prepare a private comparison of the current setting, fixed global 99.999th percentile and fixed global maximum. Show matching full disks and core crops, including 10:12. Keep every other processing choice identical. We favour preserving detail with minimal manipulation. Apply GPT's timing and draft corrections. The existing local XRS data can support a timing comparison without another download. Return the comparison for our decision. No further downloads, email sending, website build or publication yet.

GPT's full review is filed unchanged:
- review: `reviews/2026-12-12-signals-c1-full-review-gpt.md`, sha256 `3824d7ee8ab1d34f4f239e8b1605304ccbb7897f390206ff1cd5cea84ae7e095`;
- evidence ZIP: `reviews/evidence/2026-12-12-signals-c1-full-review-gpt/…EVIDENCE-2026-12-12.zip`, sha256 `a0be3236bb14650cab5bc70c1d574eb519c7f8bf6a89259224e1b9f6971e3cda`.

## 1. What was held identical, and what changed
- **Source:** the same 60 retained FITS files, re-checked against the public sha256 list (60/60).
- **Held identical across all three choices** (`c1-d6-comparison.json`):
  - L = 1st percentile = 0.014231356270611286, over the same population of 8,572,080;
  - validity (finite and > 0) and the 2 × 2 mean of valid pixels;
  - the 1.10 R☉ aperture, which keeps the near-limb corona;
  - the log₁₀ tone formula and 8-bit ⌊255t + 0.5⌋ rounding;
  - the north-up flip, 640 × 640 output and PNG encoding;
  - no sharpening, denoising, local contrast, colour or per-frame balancing.
- **The only variable is H.** One H serves all 60 frames for each choice:

| Choice | H (stored input units) | Frames with pixels above H | Worst frame | Quiet-disk median display level (0–255) |
|---|---|---|---|---|
| 99.99th (D6(a) as computed) | 110.22343499296167 | 18 | 168 px at 10:12 | 39 |
| 99.999th | 552.8199925534802 | 6 (10:04 32, 10:08 23, 10:12 19, 10:16 6, 10:20 5, 10:24 1) | 32 px at 10:04 | 33 |
| Set maximum | 2480.9722595214844 | **0** | none | 29 |

- **Per-frame clipping** for all three choices, all 60 frames: `reviews/evidence/2026-12-12-signals-c1-d6-comparison/c1-d6-clipping-three-mappings.csv`. The low clip at L is the same for all three.
- **The 10:12 core** (60 × 60 aggregated pixels):

| Choice | Pixels at 255 | Distinct levels | Median level | 99th-percentile level |
|---|---|---|---|---|
| 99.99th | 168 | 190 | 121 | 255 |
| 99.999th | 19 | 196 | 103 | 243 |
| Set maximum | 0 | 179 | 90 | 213 |

## 2. Private comparison images (Mac, `_source-data/signals-suvi/pilot/d6-comparison/`)
- **`fulldisk_compare_<time>.png`:** the three choices side by side at 640 × 640 each (the intended display scale) for:
  - 08:12, early brightening;
  - 09:00, quiet;
  - 10:04, peak core;
  - 10:12, the worst case;
  - 10:16;
  - 11:00 and 11:40, late arcade.
- **`region_compare.png`:** the same 200 × 200 region at 1×, seven times × three choices.
- **`core_compare.png`:** the same 60 × 60 core at 4× (nearest neighbour), seven times × three choices.
- **`sheet_crops60_<choice>.png`:** all 60 frames' region crops for each choice, for the full-sequence look.
- **`frames_<choice>/`:** every frame for every choice.
- **Archive:** `c1-d6-comparison-PRIVATE.zip`, sha256 `d7ba17ccbefd72f6eb7dac8d8afb356dfb6950ec95f45f16a51241d02bd73c6c`.

## 3. What the images show (Claude's inspection)
- **99.99th:** at 10:04–10:20 the arcade core is a flat white band. Its outline is clear, but its internal loops are gone. The rest of the Sun is the brightest of the three.
- **99.999th:** at 10:12 and 10:16 the arcade's internal loops are visible. At 10:04 the innermost core is still a small white patch (32 px). The quiet Sun is slightly darker than at 99.99th.
- **Set maximum:**
  - no deliberate clipping at the top. The internal loop structure is visible at 10:04, 10:12 and 10:16, and the 10:04 core shows gradation rather than a flat patch;
  - the quiet Sun is darker again (median level 29 against 39), but the active regions, coronal holes, limb and near-limb corona are still clearly legible at display scale;
  - 08:12 and the late arcade look almost the same across the three choices.
- **Common to all three:** at display scale, the full disks differ mainly in the flare core and slightly in the overall darkness. No new gross artefacts were apparent in the inspected renders for any choice; an unchanged formula alone does not guarantee that (GPT recheck).

## 4. Recommendation (for Chad's decision)
- **Set maximum (H = 2,481.0)**, as the one fixed global mapping. It fits "preserve detail, minimal manipulation" best:
  - no top clipping in any frame;
  - the same formula as before, with nothing added;
  - the cost is a modestly darker quiet Sun.
- This is the same first candidate GPT proposed, and I've now seen it rendered.
- **No extra midtone stretch is proposed:** the darker set stays legible at display scale. If Chad wants brighter midtones, a single fully specified global stretch would be shown privately first, per GPT.
- **What stays disclosed whatever is chosen:**
  - the maximum is an observed value, not a calibrated physical maximum;
  - log compression, 2 × 2 aggregation, 8-bit rounding and the low cut at L still apply;
  - zero top clipping does not mean lossless;
  - display brightness is illustrative only, under NOAA's calibration warning.
- **After Chad's choice:** version the chosen transform, re-audit all 60 frames on it, and return to GPT.

## 5. Timing and draft corrections applied (GPT full review)
- **Timing:**
  - the full results doc now says "first clearly bright main-event kernel in these sampled images" for 10:00, and gives the XRS record's X5.1 times: start 09:49, peak 10:04, end 10:17;
  - the 08:08–08:20 brightening overlaps in time with the M1.4 (08:02 / 08:09 / 08:13), but attributing it to that event in space is unconfirmed;
  - the 10:04 image-difference jump is "consistent with" the event, not independent proof.
  - A per-window timing table against the already shipped local XRS JSON is in `c1-suvi-xrs-timing.csv`. All 60 exposure spans fall inside a single XRS 1-minute bin. No XRS file was downloaded.
- **NCEI draft (private, still not sent):** rev 2 on the Mac.
  - The display area is now described as the 1.10-solar-radius aperture, including the near-limb corona.
  - The sign-off is "Ta / Chad".
  - The recipient is still to be chosen with Chad. D4 is unresolved.

## 6. Carried
- **Gates:** D4 source use; the XRS byte-identity gate (at or after 18 Dec); GPT's review before any build go.
- **Build conditions:** the HDU-1 layout check; per-window exposure spans; the withheld-index schema; the resume and latest-minute rules; the held-decode resource-bound proof; provisional byte budgets.
- **No further SUVI download:** GPT's review covers retaining the complete acquisition.
- **Unchanged:** all other SIGNALS items. Unified Workspace stays parked. The C4 pins stay in force; no served file changed.
- **Workspace copies:** the staged FITS and renders are deleted after this commit.

## 7. Re-audit of all 60 frames on C1-SUVI-DISPLAY-v1 (12 Dec 2026)
- **Frames:** all 60 rendered on v1, each 640 × 640, uint8.
  - Their PNG sha256 are in `reviews/evidence/2026-12-12-signals-c1-d6-frozen/c1-display-v1-frames-png-sha256.txt`.
  - The images themselves are private on the Mac (`d6-comparison/frames_max/`).
- **Top clipping:** none. One pixel in the whole set reaches 255: the set-maximum pixel itself, at 10:04.
- **Peak display levels:** 10:00 → 193, 10:04 → 255, 10:08 → 240, 10:12 → 237, 10:16 → 237, 10:20 → 229.
- **Inspected:** four full-disk sheets covering all 60 frames (private, `reaudit-v1/`) and the all-60 region-crop sheet on v1.
- **Sequence:** as in the full results.
  - The 08:08–08:16 compact brightening is visible.
  - The first clearly bright main-event kernel is at 10:00.
  - The core keeps internal gradation at 10:04–10:20, and the loop arcade fades to 11:56.
  - Quiet Sun, coronal holes, limb and near-limb corona are legible at display scale in every frame.
- **Artefacts:** none seen. No seams, block edges, doubled features, missing blocks or jumps, and no frame needs withholding.
- **Limits, unchanged:**
  - the display is illustrative;
  - no radiometry, HDR-weighting correctness or effective-resolution claim;
  - the streaks' cause is not established;
  - NOAA's calibration warning applies.
- **Next:** GPT's focused review of v1 and this re-audit. A build still needs Chad's separate go, with D4 and the XRS byte-identity gate still open.
