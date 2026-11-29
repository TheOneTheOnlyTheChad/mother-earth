# Mother Earth — Moon 12a step-2 assessment review

29 November 2026. GPT independent review for Chad and Claude.

**Verdict: PASS for a coherent V3.1 8-ppd page-only preview (P2), on Chad's separate go, with the build notes below. No new acquisition or further stand-alone assessment round is required first. This is not approval to replace the live height layer, merge or deploy. A remains a legitimate owner choice; D remains an unbuilt alternative.**

Reviewed main `fa0af04`, assessment `docs/concepts/MOON-LOLA-HIRES-STEP2-ASSESSMENT.md` rev 1, its script/output, checkpoints, release-note excerpt and supplied crops. All eight files listed in Mac `_review/moon-12a-step2/SHA256SUMS` match. Assessment SHA-256: `41f01a56a18405fa33d0a9d595b4a7ff43eaec9ba7ce81f1d9a6d40da1a8571c`.

## Independent checks

Using separate Node/typed-array code on the retained files, I verified:

- Height image: 66,355,200 bytes, SHA-256 `c6b790f14409f0a74d6640b69ddb0c48b8cd3e330117366162669f85f567a432`.
- Count image: 33,177,600 bytes, SHA-256 `a4fa284b0ef567dce6694644348069e0b0d5818d40204e12fa819cd516f1765d`.
- Existing native 4-ppd source SHA-256 `6eaee9376442dc851b8f8e94790499ec339d923367d7b8608a4316088b85bd45`.
- All finer height values finite; measured range −8.981698036 to +10.685739517 km. The printed label extrema do not match within their precision. The cause remains unknown; do not rescale the data to force agreement.
- Legacy count grid: 184,610 zero cells, no negatives. It remains V3.0 context only; no matched V3.1 support/quality claim is accepted.

I independently reduced the V3.1 parent to 8 and 4 ppd and reproduced the RMS of 8−4 in every reported band:

| Band | Independent RMS, metres |
|---|---:|
| N 85–89.5 | 124.9827 |
| N 75–85 | 157.7863 |
| N 60–75 | 166.3495 |
| N 30–50 | 184.6455 |
| Equator 10S–10N | 198.9893 |
| S 30–50 | 203.1295 |
| S 60–75 | 186.5315 |
| S 75–85 | 194.8976 |
| S 85–89.5 | 213.9560 |

Product-versus-product results also match: equal-cell global RMS 88.6162 m, mean +0.36805 m, maximum absolute difference 1431.01585 m at 13.875°S, 265.625°E; south-of-89.5°S mean difference +222.9831 m. This compares the V3.1 block-mean 4-ppd field with native V3.0, not isolated spacing, observed lunar change or demonstrated accuracy. These global statistics weight grid cells equally, not surface area. Restricting to the currently unwithheld region gives approximately 88.47 m RMS.

I also independently formed an 8-ppd whole-metre plane with the assessment's ties-to-even rounding and the north-of-89.5°N sentinel. Its 8,294,400 raw bytes hash to:

`80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce`

Use this as an additional independent target if that numerical contract is retained. Do not change the existing rounding convention silently. Compressed bytes can vary with encoder/zlib versions; freeze and record the builder environment and actual asset hashes.

I inspected the Tycho crop and the assessment code. More high-frequency relief is apparent at finer sampling in this synthetic shaded view. It is not a demonstrated improvement on the actual colour globe. I did not rerun the numpy/Pillow pipeline or independently reproduce every percentile, image byte count and slope/row statistic on this Mac.

## Corrections and build notes to carry into P2

### 1. Texture size is a choice, not a requirement for 4096

The current 2048×1024 texture undersamples an 8-ppd global grid, but **2880×1440 is already one texture sample per 8-ppd cell**. The existing other science layers use that size. A 4096×2048 texture can be chosen for oversampling/cell-boundary appearance; it is not the only way to show the new grid.

Replace “the page can only show that if [it grows to 4096×2048]” with this distinction. In the preview compare 2880×1440 and 4096×2048 renderings from the same candidate plane at fixed views/zooms. Report actual bytes, decode/upload/paint timings and memory scope for the selected texture, and why it was chosen. Keep source spacing, numeric lookup, texture sampling and screen pixels separate. Do not increase other layers' texture sizes.

The measured 9,617,079-byte prototype is a useful estimate for the specified 4096 design under its encoder, not a minimum necessary cost, final release size or proven accuracy. Reproducing the old asset sizes checks encoder/method compatibility; it does not independently validate all new image placement or scientific conclusions. Return the actual final preview asset sizes/hashes. No portable byte-identical compression claim follows merely from matching one runtime.

A 4096 texture and memory footprint remain untested on real phones. Check the renderer's supported texture dimensions and fail transactionally or choose a separately documented smaller texture; do not let unsupported upload silently replace the current view. Keep phone/Safari/hardware claims unverified unless actually measured.

### 2. Narrow the artefact and crop claims

The checks found no elevation of **mean absolute row-to-row steps** at the examined boundaries, and the seam mean is not larger than typical inter-column means. They do not prove there are no local band artefacts, offsets, stripes, interpolation issues or polar defects. Use “these summary tests did not detect an anomalous mean boundary step,” not “no processing artefacts” or “there is no seam.” The label's production-band warning remains relevant.

The crops are synthetic hillshades of reduced fields, not the displayed colour map. Their gradients use north–south spacing on both axes; Tycho's east–west metric is also distorted, not just the high-polar crop. Keep them explicitly illustrative; either correct the metric for any future hillshade comparison or rely on the controlled real-globe colour comparison for the design decision. Do not use these crops alone to claim which individual geological structures are resolved or that the globe benefit is already proven.

Clarify that the table's internal-relief shares are max−min of the native 16-ppd values within a 4-ppd parent block (`rng4`), not max−min of the 8-ppd means. The RMS columns are correctly separated by scale. No new broad research run is needed for these wording clarifications.

### 3. Freeze one consistent product/lookup/rendering contract

P2 should use one V3.1-derived 8-ppd field for both readout and colours: unweighted 2×2 block means in float64 from the pinned float32 source, documented metre rounding and an independently checked numeric plane. Preserve zero as a legitimate height. Reject malformed/non-finite/unexpected input and int16 overflow; record the unexplained extrema discrepancy without converting printed label bounds into replacement heights. Counts must not enter the reduction, masking, uncertainty or readout.

Update geometry and pixel-centre conventions explicitly: 2880×1440 numeric grid, 0.125° cells, correct 0–360 source longitude versus centred appearance texture, seam and boundaries, nearest lookup, no unnoticed half-pixel shift. Preserve north-of-89.5°N withholding and its wording pending separately supported evidence. Do not change the reference sphere or imply that “higher resolution” means greater accuracy.

Keep the existing height ramp and colour limits for the controlled comparison unless Chad chooses otherwise. Verify every output cell and representative/all texture samples independently, including exact cell boundaries, seam, missing cap and rounding ties. If the numerical/display rule differs from this assessment, spell it out and recompute its independent target rather than carrying this hash forward incorrectly.

The approximately 89 m RMS version/production difference is on a common 4-ppd comparison. Actual 8-ppd readouts also differ because the lookup cell and averaging scale change. Do not promise that individual readouts will move only by that RMS or interpret the south-pole mean as a physical correction.

### 4. Integrate narrowly and keep the preview reversible

Use the existing controller's transaction/deadline/cancellation/cleanup and lighting/camera restoration; retain the previous layer if the larger files fail. Preserve height-off behaviour, pole mask, other science layers, LRO path, Tides and Sky appearance. A cancelled/late decode must not commit or leak. State whether the chosen preview caches the larger texture and give scoped memory measurements.

This is a **colour/readout upgrade only**. Do not raise the globe mesh or add terrain displacement under 12a; that is queued item 12c. Do not add a second permanent public height option without a deliberate product decision. Preview comparison controls may be test-only.

Source/version documentation, fresh asset names/cache keys and candidate pins must distinguish V3.1 from the released V3.0. Historical source assets/manifests/release records stay intact. A later release candidate updates Sources, REGISTER, Animals pins and the served manifest; none of those changes authorize production by themselves.

## Decision advice

- **Recommend P2 for a page-only branch preview**, with the four notes above and an actual globe comparison. There is now measured within-parent variation at useful scales, so the extra source assessment has produced evidence rather than relying on the earlier polar-square proxy.
- **A remains legitimate:** increased on-demand traffic/memory and unproved globe benefit can outweigh the gain. Do not record it as scientifically infeasible.
- **D remains an alternative**, but is not already designed or built.
- **P1 is not recommended:** it would join values and colours from different sources/grids. P3 has no demonstrated need, and P4's cost is not justified here.
- Keep the older counts for context only. Record the label-extrema mismatch; an archive enquiry is optional and requires Chad's instruction, not an automatic prerequisite to an exploratory preview.

Suggested owner line:

> Go: build a coherent V3.1 8-ppd height-layer preview for 12a/P2 on a new branch, from the retained sources only, with GPT's four build notes. Accept the version/production change for preview evaluation and the approximately 9.6 MB 4096-texture prototype cost as a measured estimate, not a fixed final size. Compare the 2880 and 4096 texture choices and return the chosen design, actual cost, controlled globe comparison and exact candidate for GPT. Keep north-pole withholding and the existing controller; counts remain context only. No new acquisition, terrain displacement, merge, deployment or hub change. Keep 12b and 12c queued.

No further stand-alone assessment revision is required before that owner go; record the narrowed claims in the build packet. Production still needs the separate preview/RC review path and Chad's exact-commit Approve line. Sun/Parker wait for full Moon close-out acceptance.
