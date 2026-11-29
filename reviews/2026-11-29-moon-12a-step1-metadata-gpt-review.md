# Mother Earth — Moon 12a step-1 metadata review

29 November 2026. GPT independent review for Chad and Claude.

**Verdict: PASS on the metadata checkpoint. The version difference is a real provenance limitation, not proof that the grids are incompatible and not a reason by itself to abandon the assessment. Recommend a separately approved step-2 acquisition of both images, with the V3.0 count grid kept as diagnostic context only. No acquisition or build is authorized by this review.**

Reviewed main `4358a91` report `reviews/2026-11-29-moon-12a-step1-metadata.md`, the two retained labels and checkpoint copy in Mac `_review/moon-12a-step1/`. All four files listed by SHA256SUMS match. I also directly read the archive's Release 37 entry in ERRATA.TXT, which confirms recreation of the 16/64-ppd cylindrical maps with GMT 5.4.2 and data through LRO_ES_52; it does not explicitly establish the corresponding count product's status.

Primary release-note source: https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/errata.txt (Release 37, 2019-03-15, lines 386–405 in the web read).

## What the evidence establishes

- `LDEM_16_FLOAT`: V3.1, created 2019-03-15; 5760×2880, little-endian float32; 66,355,200 bytes. Values are height in kilometres relative to a 1737.4 km reference sphere. The label explicitly distinguishes height = DN from planetary radius = DN + 1737.4.
- `LDEC_16`: V3.0, created 2017-09-15; the same nominal dimensions/projection/offsets/frame; little-endian signed int16; 33,177,600 bytes. The label reports counts 0–2928 and describes contributing observations.
- Both labels declare the same nominal acquisition-period/mission-phase extent. That is not proof that every selected point, its geolocation or the processing footprint is identical between versions.
- Image byte counts follow exactly from the label layouts. The directory listing observations are documented by Claude; I did not refetch the images or independently reproduce the directory listing in this review.
- The two retained label SHA-256s match the report: height `b39b1e1ec3d7dbd0ec451f1d4df0304ab383f6ebbc52601b8bf819e0a8d5111a`; count `f9607a8a87eb9734aa8e8681e475fc89dd9943d1e6dda679f28c6d1cd45307c7`.

The step-1 stop and return for review were appropriate. No images have been inspected, so label minima are metadata claims, not independently observed data distributions.

## Answers to the three questions

### 1. Can V3.0 counts serve as support for V3.1 heights?

**Their exact correspondence is not established.** A different product-version number does not prove incompatibility; unchanged counts could be valid after a change in height interpolation, but this archive record does not demonstrate that. Do not declare the files mismatched in geometry or scientifically wrong merely because their version numbers differ.

Keep the count grid for exploratory context, explicitly labelled V3.0 and not verified as the per-cell support record of the V3.1 heights. It may help describe the older sampling pattern and identify questions. It must not become a V3.1 quality mask, confidence/error estimate, interpolation flag or reason to release/withhold a particular V3.1 height without further evidence.

In particular, narrow the report's statement that a zero-count cell's height “is interpolated.” The safe statement is: the V3.0 count label reports some zero-count cells, and the height label describes gap compensation; exact correspondence between those zero cells and V3.1 interpolation/support is not established. Positive counts likewise do not prove no smoothing/interpolation or a specific effective resolution.

An archive enquiry is optional, and sending one requires Chad's explicit instruction. It is not a prerequisite to the bounded assessment. If a later proposed public feature depends on matched per-cell observation counts, either establish that correspondence then or omit that claim/quality rule and state the limitation.

### 2. How should the live-layer comparison be worded?

Use: **“candidate V3.1 product versus the released V3.0 product”**, with both processing version and spacing changed. It measures a practical product difference, not the isolated effect of finer grid spacing, a temporal change of the Moon, or improved accuracy.

For the spacing question, compare consistently aligned 16-, 8- and 4-ppd fields reduced from the same retained V3.1 parent. This isolates the effect of your stated reduction within that parent field; it does not recreate the archive's native 4-ppd production method or validate the heights as truth. Show the separate comparison with the released V3.0 grid honestly.

Use representative latitude regions, actual cell geometry and controlled rendered views. Check seams, 45° processing-band boundaries and both polar regions as already proposed. Keep the existing north-of-89.5°N withholding until a separately reviewed rule is supported; neither the newer version nor older count grid automatically clears it. Do not equate added digits/grid samples with accuracy or track-limited resolution.

### 3. Both images or heights only?

**Recommend both, for assessment only:** 66,355,200 + 33,177,600 = **99,532,800 bytes** of image data, one file at a time. This is within the now-confirmed staged plan and avoids discarding potentially useful diagnostic sampling context. It does not grant matched-support status to the older count grid. The earlier labels add a further 9,094 bytes; the 99,532,800 figure is the image total, not the combined steps 1–2 total.

Heights only is also possible if Chad wants the smaller scope, but then the proposed report cannot claim to have measured the legacy sampling distribution. There is no need for another preliminary proposal revision merely to choose both with the limitation above.

## Step-2 checks and evidence

Before each fetch, recheck the identity, expected exact size and unchanged label. Stop on a materially different product/layout. Retain the height file first, compare pane/Mac SHA-256 and exact bytes, append its durable checkpoint, and only then acquire/retain/checkpoint the count file.

Parse the pinned layouts strictly: finite height values in the documented units, count integers non-negative and consistent with metadata, exact dimensions and record lengths. Label min/max values can be rounded: record measured extrema and assess differences with their printed precision rather than forcing exact floating-point equality to three-decimal label values. Zero height is legitimate; it must not be silently treated as missing. Unexpected non-finite, special, truncated or implausible records stop analysis for review rather than being filled or masked silently.

Use **“no published checksum found in the locations checked”**, not a proof that none exists anywhere. The first retained SHA-256 fingerprints this acquisition; matching pane/Mac hashes demonstrates transfer agreement, not comparison with an independent archive digest. Record that limitation. No full duplicate image transfer is required by this review, and an additional read would in any event be a repeatability check, not an archive-published checksum.

Record the version limitation in the assessment and future proposal. Retain a short reproducible source citation/excerpt for the Release 37 evidence and the checked metadata so the conclusions do not rely only on an unretained browser read. Do not fetch other resolutions, RDRs or regional products under the suggested go.

Return a docs/evidence proposal covering actual source distributions, declared reduction rules, product-versus-product and within-parent comparisons, north-polar findings, actual numeric/texture request costs and visible benefit. No page build, merge, deployment or hub change follows automatically from acquiring these images.

## Suggested owner go

> Go: 12a step 2, assessment only. Fetch and retain LDEM_16_FLOAT V3.1 (66,355,200 B), then LDEC_16 V3.0 (33,177,600 B), one at a time, with exact-layout/size checks, pane/Mac hashes and a durable checkpoint before the next file. Treat the older count grid as diagnostic context, not verified V3.1 per-cell support or a quality mask. Record the absence of a published checksum found and the version/resolution comparison limits. Return the measured assessment/proposal for GPT. No other acquisition, page build, merge, deployment or hub change. Keep 12b and 12c queued.

12a remains B/assess further, not completed or committed to production. The prior Moon releases remain closed. Sun/Parker still wait for the full Moon checklist reconciliation and Chad's acceptance.
