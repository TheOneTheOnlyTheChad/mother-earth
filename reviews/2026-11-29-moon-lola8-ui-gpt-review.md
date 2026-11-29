# Moon 12a / P2 — V3.1 8-ppd height preview: GPT review

29 November 2026 · Independent preview review for Chad and Claude.

**Verdict: PASS for preparing a release candidate, on Chad’s go.** Reviewed candidate: `a615d80b92ed116e404f73842bd196c2a8cf61da`, branch `moon-lola8-ui`, based on `fa0af04`. This is not a release approval. Nothing was merged, deployed, downloaded from PDS or changed on the live site during this review.

I support the **2880 × 1440 texture** and coherent V3.1-derived 8-ppd readout. The fixed views establish a useful close-up improvement in this renderer, with little whole-disk change. Chad still decides whether that benefit warrants **9,061,137 B on first use**, versus 2,578,646 B today. Option A remains legitimate; no further standalone assessment round is needed before the RC.

## 1. Material and independent verification

Read the preview packet `reviews/2026-11-29-moon-lola8-ui-rc.md`, candidate diff, builder, comparison tool and results, adapted height suite, and delivered validation logs. All **13 entries** in the Mac delivery’s SHA256SUMS match their files. The logs archive was inspected separately, including the final Animals-alone run and all 13 height-break logs.

Fetched `moonsci.js`, `moonglobe.js`, the height suite, the existing palette builder and both new assets directly from GitHub at the full candidate commit. The asset sizes and pins match the packet and the runtime constants:

| Item | Bytes | SHA-256 |
|---|---:|---|
| Compressed grid | 6,933,600 | `d38d9a9f3d76a7f36f01e70f12089d0adefab1115372e0e736300488598fa38c` |
| Colour PNG | 2,127,537 | `ec9294644236832fcbac9540dded41d89ba5a6c5f817377ff5e9489971f18952` |
| Uncompressed grid | 8,294,400 | `80decf67aaa0dea0b62db44ec56a6fdcbfa3de2391a101952ed6d74bf81971ce` |

Independently reduced the retained, hash-checked LDEM_16_FLOAT V3.1 source with JavaScript float64 arithmetic, unweighted 2 × 2 means, metres rounded half to even, and the existing north-pole withholding. **All 4,147,200 candidate integers match**, including the withheld rows. This reruns the independent reference rather than merely comparing a stated hash.

Decoded the candidate’s indexed PNG with an independent standard-library PNG/zlib reader. **All 4,147,200 pixel indices** match the expected colour index from the numeric cell, with the correct 180° image-column rotation and grey withheld palette entry. This checks the colour-bin and cell mapping; it is not a fresh calibration of the inherited palette or a graphics-hardware test.

Ran the actual candidate `moonsci.js` in an independent DOM/image/controller fixture, using its real files and pins. Verified:

- every height cell centre reads its corresponding integer;
- 0°, 360°, −360° and 720° agree, the west side of zero selects the adjacent column, and the 89.5°N boundary separates withheld and available cells correctly;
- insufficient, zero, missing-like and non-finite reported texture limits refuse the picture before its fetch; retry at a sufficient limit succeeds;
- HTTP failure, bad picture bytes and image decode failure leave science mode off, release created URLs and allow retry;
- cancellation or the request deadline during held image decode prevents a late commit and releases the late resource;
- a texture-limit refusal or late decode while replacing an already-shown LEND map preserves that map and its texture; leaving it still restores lighting;
- nothing is fetched while off, and cached height reopening makes no further requests.

These fixture checks exercise the production state and validation code, with mocked image decoding and globe hooks. They do not reproduce GPU upload, real browser painting or memory pressure. Claude’s supplied Playwright/SwiftShader runs provide the separate browser evidence; I did not rerun the full browser sweep.

## 2. Design decision

The chosen 2880 texture has exactly one sample per 8-ppd cell. The builder gives the picture and the readout the same rounded V3.1-derived field, retains zero as a height, checks source identity and finite values, refuses overflow, and does not read LDEC_16. The existing ramp remains fixed at −9 to +11 km. No source values were shifted to reconcile the label’s extrema, and no terrain displacement was added.

The fixed-view setup uses identical recorded camera positions for the three variants. The Tycho composite visibly reduces the coarse-cell appearance; the 2880 and 4096 results are very close. The reported five-view mean absolute RGB differences of 0.11–0.56 between those two textures support choosing the smaller one for this preview. Those image differences are renderer- and view-dependent, not a measure of geological accuracy or universal visual equivalence.

The download arithmetic is correct: **9.06 MB decimal, 3.51 times today’s first-use height download**. The incremental cost is about 6.48 MB. It remains optional, not a page-load cost.

Keep timing claims scoped. The comparison recorded 728 versus 862 ms from click to painted image, and 182 versus 392 ms from the sampled post-commit point to texture readiness, in **one run per variant**. The latter is not an isolated GPU upload benchmark. It supports reporting those observations, not a general claim that 4096 always takes twice as long. The dimensions imply about twice the RGBA texture storage for 4096; the memory table is calculated storage, not measured total GPU/process/peak memory. The parallel suite’s roughly 3.2-second load timings also show why the isolated measurements should not become promises.

Checking `maxTextureSize` is a useful refusal path. Passing that check establishes a dimension limit only; it does not guarantee allocation success or acceptable performance on a phone. The packet correctly leaves real phone, Safari, screen reader and hardware rendering unverified.

## 3. Validation record

The final supplied height run is **115/0**. All **13** break logs record a found pattern, behavioural failures and exit code 1. They ran on `e83652a`; the height suite and page files are unchanged in `a615d80`, whose additional changes only update sibling suites’ height routes. This is an adequately disclosed scope.

The final supplied Moon/Sky/craft/Tides-navigation results are consistent with the packet. The Animals-alone log has **304 passes and 15 failures**, all in the historical byte-pin or maintenance-chain checks listed in the packet. These are expected preview failures requiring RC maintenance, not a green Animals run. The additional playback-announcement failure in the parallel run disappears in the alone run. Tides T1a remains a branch-scope exception. Keep these distinctions in the RC record.

The three changed served files differing from the released manifest is expected. The released manifest is a historical record, not a candidate manifest. No additional blocker is identified here.

## 4. Required RC follow-through

On Chad’s go, prepare the RC with this 2880 design and unchanged numeric contract:

1. Reconcile fresh main explicitly; preserve other workstreams’ changes and the historical V3.0 assets and records.
2. Update `sources.html#moonheight`, REGISTER and `assets/moon/lola/SOURCE.json`. Record source V3.1, our 2 × 2 reduction to 0.125° cells, whole-metre half-even rounding, the actual file sizes/hashes and the changed readout scale. Do not imply improved accuracy or describe the common-4-ppd 89 m RMS product difference as the change at every 8-ppd readout. Counts remain legacy context only and do not supply masks or confidence. Keep north-pole withholding and distinguish its historical V3.0 justification from untested V3.1 agreement.
3. Add the narrow Animals pin maintenance and prove it catches tampering, while preserving prior protections and their scope. Keep the sibling height-route maintenance visible in the exact RC file list.
4. Write a new served manifest covering the changed served files and both new assets. Preserve earlier release manifests. Run affected checks on a frozen candidate; explain actual exceptions from logs and compare any unexplained failures with current main. A new broad assessment is unnecessary.
5. Carry the device/performance limitations and single-run timing qualifications above. Release still requires the separate GPT release review and Chad’s own Approve line naming the final exact commit, followed by a live comparison built from that reviewed manifest and a bounded functional check.

12b and 12c remain queued. This PASS does not approve either of them or close the full Moon specification.

## Suggested owner instruction

> Go: prepare the Moon 12a P2 release candidate from `moon-lola8-ui` at `a615d80b92ed116e404f73842bd196c2a8cf61da`, keeping the 2880 × 1440 design and accepting its 9,061,137 B optional first-use download. Complete GPT’s RC follow-through and return the exact candidate for release review. No merge, deployment, hub change, new acquisition or work on 12b/12c.
