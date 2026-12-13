# SIGNALS C7 branch preview — GPT review

13 December 2026 · **REVISE** · Candidate `a2bdf81764f1e8e0d970446af98ddfd540af85a8`, signals-c7-build. Base assessment `6f381b6ec0207d6f3b213da36050c648d5a9ea80`, rev 2.3. Remote main remains `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`; remote build head agrees with the candidate. No merge, release or production action approved.

## R1 — failed-view note survives reset and breaks reopening

`signals-s2pair.js` clear(), lines 55–58, resets `S.view` and `S.want` but not the failed-follow note `S.nw`. A failed SWIR fetch sets that note. After pagehide or a new host generation, opening again reaches swapIn → labels before open sets S.want to the new view. labels sees the stale note and evaluates `VW[S.want][0]` with S.want empty, throwing a TypeError. Repeated initial opens can remain broken until a page refresh.

Independently reproduced against the actual unmodified module in a Node VM with minimal DOM/canvas/decode fixtures: natural ready → SWIR HTTP 404 (natural retained) → pagehide → ready host generation 2 → reopen fails with “Cannot read properties of undefined (reading '0')”. A control adding only failed-note reset to clear() permits reopening. No implementation file was changed.

Required: reset transient follow/failure state on retirement/new open, initialize label inputs before rendering, and make label lookup robust for the actual state domain. Add a browser regression covering failed later view → pagehide → successful reopen, and failed later view → new host generation → successful reopen. Verify labels, reasons, requests, bitmaps and no page error. Keep the existing same-generation failed-view-note preservation test; resetting on every host event would reintroduce the earlier bug.

## R2 — builder truncates the acquisition-list identity

`phase1/signals/build_s2pair.py` defines LIST_SHA as only `d2ed9bff` and load() line 206 uses `sha(L).startswith(LIST_SHA)`. The approved downloader/list contract pins the complete SHA256 `d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712`. Use that complete digest with equality and a focused rejection check. Individual provider checksums remain useful, but come from this same list, so the shorter prefix is not an equivalent root identity check. No source download is needed.

## R3 — qualify memory accounting; the 12 MB claim excludes canvases

Closing the reasons ImageBitmap immediately and keeping its small verified bytes is sensible. However the statement that this keeps approximately 12 MB decoded is not an overall comparison-panel memory bound. One 827×1139 RGBA backing store is 3,767,812 B. Two view ImageBitmaps plus one temporary reasons ImageBitmap are approximately 11.3 MB, but the displayed image, boundary and marker canvases add three backing stores. A swap also creates a new composed canvas while the old one is displayed. The identified logical pixel buffers can therefore reach approximately 26.4 MB, before decoder, graphics/browser overhead, encoded data or delayed collection. This is code-derived accounting, not a measured heap peak.

Required: distinguish the ImageBitmap-count bound from total panel graphics storage in the assessment and preview record. Count canvas buffers explicitly, release retired canvases deliberately where applicable, and state a realistic scope/limit rather than asserting a 12 MB total. If the 12 MB was intended to cover total graphics storage, raise the deviation for Chad instead of claiming it is met. The current test instruments bitmap counts, not total backing storage.

## P1 recommendation — q89 acceptable for this display, owner decision still needed

Recommend q89 with the accepted byte caps unchanged. It is a one-setting encoding change, with the fixed scientific stretch, source selection, alpha exclusions, quantitative tables and D11/D12 decisions preserved. It is **not** lossless or numerically exact image reproduction; q90 is also lossy. No direct q89/q90 pixel comparison was independently performed, so no claim of imperceptibility or equal error is made. Chad can instead retain q90 and accept the explicitly proposed raised caps. Record his decision and amend the assessment before freezing an RC.

Clarify broad “ESA values shown exactly as delivered” wording: raw DN and converted reflectance readouts retain the source data; pictures are 3×3 averages, stretched/clipped to 8-bit and lossily encoded. Do not imply the rendered RGB pixels are ESA’s unmodified quantitative values.

## Other reviewed points

- **P2 bridge:** the scoped host diff adds retained frozen snapshots and notifications; the extra loading/committed-render emissions support the lifecycle contract. No Landsat data asset changed. No further independent blocker identified in that diff.
- **P4 layout:** equal minmax columns and an internally scrolling host table are acceptable for this preview. Supplied screenshot visually inspected; actual browser/phone usability not independently exercised.
- **P5 historical gates:** supported. The four moved assertions retain their original reviewed pairs and semantics. The current C7 suite independently checks its new served scope and byte caps. Fresh independent historical-gates harness: **52/0, exit 0**, including all four new fault controls, wrong pair/ancestor controls and shallow-history controls. Historical checks are not a future global page-growth budget.
- **Manifest:** fresh --check against the C7 dry-run file yields **equal: 187 paths; added 9, changed 3, removed 0**. This is branch verification, not public live verification.
- **Payload:** seven committed asset hashes and SOURCE metadata agree; both loader SRIs match. Independently calculated first open 262,069 B and same-page reopen 247,071 B. Module is 14,998 B, leaving only two bytes under its cap; remeasure totals after the fix without dropping guards.
- **Reasons:** independently decoded all three palette PNGs with Python stdlib, checked dimensions/domain and exclusion totals: natural 1,847, NIR 1,837, SWIR 5,229 over the full 941,953-cell display grid. These correctly differ from fully-inside-crop counts. Place-table DN-to-reflectance conversions and child/cell indices check out; boundary codec covers all 2,481 child columns.

## Evidence and limits

Full module, builder, bridge/loader diffs, historical-gate changes, tests and preview record reviewed at the named head. Supplied natural desktop screenshot inspected. Actual-module offline reopening probe and its one-change control run; local asset/PNG/table/SRI checks run; historical-gates and manifest checks run. Reviewer checkout remained clean.

No Playwright/Chromium suite independently run: those packages are unavailable in this reviewer Node environment. No numpy/Pillow/rasterio/scikit-image rebuild independently run. Claude’s UI 77/0, builder 36/0, 44 caught breaks and other browser regressions remain attributed to Claude, not presented as reviewer runs. The VM probe does not decode WebP pixels or prove browser rendering. No source imagery was copied, provider contacted, data downloaded, public browser opened, or deployment performed by GPT.

Next: file this review and evidence unchanged; fix R1/R2 and resolve R3 wording/accounting; obtain Chad’s P1 encoding decision; return exact head, focused regression evidence and remeasured budgets. Science decisions D11/D12, D6 deferral, C1 protection and public release approval gates carry unchanged.
