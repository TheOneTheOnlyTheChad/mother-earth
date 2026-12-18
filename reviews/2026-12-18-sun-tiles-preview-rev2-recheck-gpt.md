# Sun viewer preview rev 2 — focused GPT recheck

18 December 2026 · independent focused review

**PASS for preview R1, R2 and E1 on `65b6e72f1bb59c466669e4043023e7cbe63d20fd`.** The preview may proceed to RC preparation. The changed-module cache URLs must be corrected and verified on the RC before final approval. This PASS is not permission to merge or deploy.

## Identity, scope and sizes

- Branch: `sun-tiles-preview`; main remains `8bfffe226cab505643e2e196088f78ed8c3b78b8` in fresh remote reads.
- All **16** packet checksum entries pass. The packet host, CSS and preview record equal the named commit. Both host/CSS SHA384 fingerprints match `sun.html`.
- Since reviewed head `ad85809d35eb33059b6367bca82cf18e7cd29caf`, only `sun-tiles.js`, `wisprstill.js` and `sun.html`’s host SRI/version lines change among the served files. Unchanged stage layout, Sun science assets and other module logic are reused from the prior review. Shared `craft.js` is unchanged.
- GPT’s prior review and zip are filed byte-identical: `c5aacb34b507f71f37973ad47f92499685ec690822d0bde46e35edf2af92851b` and `31ee0f50aee914d9366270642a96cc26f8479e0f7baa8199593f3f232907a590`.
- Independently measured: host **13,308/14,000 B**; CSS **3,206/5,000 B**; HTML growth **1,130/3,000 B**; supporting modules **2,176/2,200 B**, leaving **24 B**. That total is sunglobe +1,068, WISPR +1,104 and Parker wording +4. Chad’s accepted 2,200 B cap and retained phone layout are recorded; they are no longer pending owner choices.

## Findings closed

| Item | Resolution and evidence |
| --- | --- |
| **R1: focus dropped to body after Show/control disappearance** | WISPR records whether Show owns focus before removal and moves it to `#ws-h`. Host recovery now uses the last focused element and its stage, handling body or hidden-control loss without moving a reader working elsewhere. Native Chrome independently confirms Enter during loading and after success at `ws-h`, and Space activation/success at `ws-h`. Claude’s added cases cover terminal failure, completion on another stage, late globe failure and the explicitly emulated blur-to-body path. |
| **R2: delayed measurement failure did not repaint the badge** | A MutationObserver is restricted to the module-owned `#parker-data[data-ready]` transition, with the host’s dead guard. It repaints without changing module behavior or selection. Native Chrome observed the held request go from loading to “Measurements unavailable” with the badge automatically “unavailable,” without a preview click. Claude’s controlled cases cover both selected and off-stage failure, focus and drawing preservation. |
| **E1: retained backing-store accounting missing** | The new script and JSON account for instrumented off-DOM canvases, large typed arrays, ImageBitmaps, document images and scene map sources. I audited the arithmetic and compared all three modes at each point: recorded backing patterns match main/full/viewer, and cycle 1 equals cycle 2. The record distinguishes measured byteLength from dimension-derived estimates and excludes real GPU/decode-cache claims. E1 is closed within that bounded method. |

### Test attribution

Claude’s supplied final suite is **173/0**; the new block is **15/0**. The same block against the reviewed head is **7 passed/8 failed**, covering the five WISPR focus assertions, emulated body-blur failure and both late badge assertions. Three new negative controls fail as intended: focusdrop **10/5**, nofocusrescue **14/1**, nochartobs **13/2**. I read the changed test block and logs; I did not rerun the headless suite or negative controls.

The unmodified hidden-radio case passes even on old code in that Chromium. The body case is deliberately emulated there and labelled accurately; it is not Safari or general cross-browser evidence. GPT’s native WISPR reproduction from rev 1 and recheck here are separate observations.

The 173-check run precedes the final host cache-query bump. Its host/module logic is the patched logic; the later query-only change is disclosed. Fresh GPT browser checks used the final exported HTML and its matching SRI. Final RC checks must use the final candidate’s actual URLs.

## Memory: what the added evidence establishes

The retained objects observed in Claude’s instrumented headless comparison have matching type/size patterns in all three modes:

- Three 2048×1024 off-DOM canvases plus one 1×1 canvas: **25,165,828 B**, dimension-derived as width × height × 4.
- Large observed Uint8Array views: **2,097,152 B** and **33,554,432 B**, using measured byteLength.
- No live ImageBitmaps observed by the hook after forced GC.
- Dimension-derived document-image and current scene-map sizes, with WISPR appearing after cycle 1 in each mode.
- Textures **4 → 5 → 5**, with similar second-cycle heap growth; backing patterns remain unchanged from cycle 1 to cycle 2.

This answers the missing accounting. It is an instrumented constructor/WeakRef observation, not an exhaustive native allocator survey. Equal type/size patterns across separate browser runs do not establish identical object identities. The canvas and image estimates are not actual resident/GPU bytes; the scene traversal lists current mapped sources rather than pricing all five renderer textures. Do not sum potentially overlapping representations into a physical-memory total. No new memory run was made by GPT, and no cache eviction or idle-render repair is requested.

## Required RC cache correction and record wording

The record correctly flags that `sunglobe.js`, `wisprstill.js` and `parkerdata.js` still have main’s old query versions. **Its assertion that an old globe module will cause a full-page fallback is incorrect.** The host tolerates a missing `SunGlobe.drawn()` by storing a null snapshot; it can start successfully and therefore avoid the bootstrap timeout fallback.

I verified a controlled old-response composition in native Chrome. The harness serves main’s three module bodies only at their unchanged old version URLs, while serving the new host and HTML:

- the globe commits Reference, but the viewer stays active, its reference badge is blank and its line remains **“On the globe now: starting.”**;
- selecting WISPR loads the image through the old observer without the new Show button, while the host continues to report **“The still now: not loaded.”**

This is controlled cache-composition evidence, not a measurement of production cache frequency or lifetime. It shows why the RC requirement is mandatory, rather than a cosmetic version bump.

**Before RC review:**

1. Bump all three changed-module URLs in `sun.html` to versions distinct from main. Include that intentional HTML difference in the RC’s served comparison against the passed preview.
2. Test the RC with old responses primed/available under the old URLs and with fresh responses: it must request the new module URLs, receive coherent APIs/state, retain explicit WISPR Show and avoid the stale-label composition. Cover the real `?design=full` navigation too.
3. Correct the record’s fallback claim. Also replace the remaining “both caveat paragraphs, as R1 requires” wording: R1 requires the displayed content’s scientific context; keeping both entire blocks visible is the chosen preservation design accepted in the assessment.
4. Rerun `wispr-still-ui` on the exact RC as proposed. Reuse unchanged other suites, layout, screenshots and old break results with their original head/actor. There is no reason to repeat the thirteen unchanged breaks or the memory sequence solely for cache-query and record changes.

These are RC preparation requirements; no additional preview revision loop is needed solely for those version/record updates. If RC preparation changes executable behavior beyond the passed patch, review that delta and run the appropriate focused checks.

## Independent browser scope and preservation

Native desktop Chrome at approximately 14:56–15:00 SAST; real UI actions with read-only DOM observations, transcribed in the evidence. Exact preview host/CSS/markup, module logic and existing assets were used; only HUB origins were redirected to loopback fixtures as in the first review. The old-response composition intentionally substitutes exact main module bodies at old URLs, with the same origin redirection.

Initial controlled terminal-failure/chart attempts reused browser-cached fixture responses; they are not credited as failure checks. A fresh no-store local origin was used for the held-chart and old-module composition observations. The held chart could have hit its module timeout before explicit server release; GPT claims the observed asynchronous failure/badge transition, not a specifically verified HTTP 503. Claude’s explicit gated 503 checks supply that separate evidence. Space was already at shown state when read, so only Enter is independently labelled “during loading.”

Temporary tabs were closed, no viewport override was applied, and both task-local servers were ended through their command sessions. No production, hub, Worker, cache setting, provider acquisition or shared-code operation was performed. C1, Unified Workspace, `sun-isois-proto` and the carried Sun/Moon limits remain unchanged.

## Next step

File this recheck and evidence unchanged, make the RC cache/record corrections, prepare the release candidate with its manifest/pinned verifier and bounded exact-candidate evidence, then return it for GPT’s final RC review. No merge or deployment until Chad’s own exact-candidate Approve line after that review.

## Evidence

Companion zip: exact reviewed packet text/diffs/logs, source/identity/fingerprint checks, new test and memory scripts, supplied negative-control logs, audited memory comparison, qualified native browser observations, response-control server and request log, and this report. Provider image/audio bytes and private prototype contents are excluded. Every member is hash-checked and zip integrity verified.

This is a focused preview recheck. It adds no real phone, Safari, screen-reader, GPU/performance, bfcache, live production or broad-regression coverage.
