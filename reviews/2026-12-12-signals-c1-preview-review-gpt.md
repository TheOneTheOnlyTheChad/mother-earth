# SIGNALS C1 — independent private-preview review

12 December 2026 · GPT reviewer for Chad

**REVISE** at **`c2c81add199b7145e68d75784aaa5eb2dd499631`**, branch `signals-c1-build`, base `c20defa86e18829235bc75bf48f76a160ddde8ae`. The image pipeline passes; five lifecycle/contract findings need correction. The protected preview can remain available for private review. This is not public activation approval.

Main independently remains **`dc14c9b0297a93db4e74a92027b59f41c82ad618`**. The candidate was obtained from GitHub into an isolated reviewer checkout; it is clean and matches the named remote head. The thirteen changed paths contain implementation, tests and records, with no private image/index payload tracked.

## Positive results and scope

**I could use the signed-in preview.** Claude's packet says GPT cannot sign in, but Chad's existing Chrome Access session was available through GPT's own browser tool. No account, grant or policy was changed. Fresh manual checks: open the XRS parent; imagery becomes available; open the image at 10:04–10:08 with the exposure caption and minute interval; keyboard PageDown selects 09:54 and the 09:52–09:56 image; ArrowRight to 09:55 updates the same-window interval correctly. I inspected the canvas role/label and 640×640 dimensions. This is a bounded desktop functional check, not a fresh all-sixty browser walk, mobile/device audit or network benchmark.

**Private image integrity passes independently.** The retained index is 25,569 B with SHA256 `69073b8a1cbafed1b853c5c467b1b29f1ae8a0e7f6d57ea77dfa1aabb103da9c`, equal to the module pin. All 60 private frames match their indexed lengths and SHA256 values, and every container has a 640×640 lossless VP8L image. Using native macOS ImageIO, I decoded every WebP and its frozen v1 grayscale PNG reference and compared raw channel values without colour conversion: **24,576,000 pixels compared; zero differences; opaque output**. No image or pixel array was written to reviewer evidence. The raw-FITS-to-v1 proof is reused from the previous independent reviews; the full builder was read, not rerun here.

**Privacy checks support keeping the private preview.** In a separate signed-out in-app browser, direct navigation to a frame and the index reached Cloudflare Access's login page; no asset was shown. Five unauthenticated shell requests returned Cloudflare 403/error 1010, which is an edge block, not proof that the Worker's JWT gate ran. I separately exercised the committed Worker offline with generated test RSA keys and mocked certificates/storage: **15/15 authorization/routing probes pass**, including missing/malformed/tampered assertions, wrong issuer/audience, expired/missing expiry, future nbf, wrong algorithm/kid, missing config, forbidden writes and valid private-object access. Rejections did not reach content fetches. No production cookie or token was extracted or used in those probes.

The Worker verifies RS256, issuer, audience and expiry before touching R2 or the repository, consistent with Cloudflare's documented validation model: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/. I did not independently inspect the live account-members policy, bucket public-access setting, deployed Worker byte identity or COMMIT environment value in the dashboard; those remain Claude's recorded checks. The fresh signed-out redirects and signed-in viewer checks complement that evidence, rather than proving every setting.

The bridge diff adds guarded read-only snapshots/notifications without altering parent data. JS syntax checks and Python AST checks pass. Claude reports the 57/0 new UI suite, nine fault controls, 17/0 transform fixtures and the unchanged-parent suites. I read the supplied test code and logs; I did **not** independently run those suites. This host lacks Playwright/NumPy/Pillow/Astropy, and the bundled-dependency lookup failed. Focused independent probes below use the unmodified candidate module in a small Node VM/DOM harness; these are deterministic behavior simulations, not measurements of native browser memory.

## Required corrections

### R1 — bound decoding across superseded attempts (high)

`signals-suvi.js:109–148`, especially the unguarded `createImageBitmap` at line 133. Aborting a fetch/token does not cancel an already running decode. Moving to another window starts another frame path, with no semaphore or coalescing queue for the previous decode.

**Reproduction:** hold each bitmap promise's completion and select five further windows, allowing each 150 ms settle. The unmodified module starts **six decode calls** with six unreleased simulated bitmaps, while its `decoded` counter says **0** because it increments only after the await resolves. Releasing them after pagehide closes all six, which is good eventual cleanup but does not satisfy the bounded-work requirement. A serial all-sixty walk cannot expose this.

**Fix:** explicitly bound outstanding decode work and retained decoded resources, retain only the latest queued selection, discard stale results and release every bitmap. Preserve the 20 s deadline while waiting. Extend C24 with a real-browser wrapper that holds completions after native decoding; assert the two-frame bound throughout rapid selection, retirement, timeout and reopening. Count resources before the await boundary, not just after it resolves.

### R2 — check the deadline after canvas preparation, immediately before commit (medium)

`signals-suvi.js:135–143`. The last elapsed-time/ownership/visibility checks precede canvas creation, context acquisition and `drawImage`. These synchronous preparation steps can outlast the deadline while preventing the timeout callback from running; the code then clears the timer and commits.

**Reproduction:** the independent harness advances the clock by 21,000 ms during `drawImage`. The module enters **showing** and attaches the image instead of failing. The provided C17 tests jump the clock during hash/decode only, omitting the assessment's preparation case.

**Fix:** finish canvas preparation, then check elapsed time, current ownership and visibility/section immediately before the synchronous display commit. Add the preparation fault control and prove no image is attached on expiry. Keep the existing hash/decode tests.

### R3 — late module initialization must respect the current section (medium)

`signals.html` SUVI loader and `signals-suvi.js:150–187`. The child starts with `S.left = false`; `open()` resets it to false, and only a future hashchange sets it true. If the module finishes loading after the user already navigated away, that earlier section-leave event was missed. Parent readiness is still true.

**Reproduction:** initialize the unmodified module with `location.hash = '#radio'`, representing a held module completing after departure, and invoke the loader's `open()` continuation. It requests the index/frame and enters **showing** off-section.

**Fix:** retire/cancel the loader attempt on section leave, and derive section visibility from current authoritative state before starting work and before committing. Do not rely only on events observed since module initialization. Test held module completion after departure, then return under the documented resume/new-press policy; also cover an explicit open invoked off-section.

### R4 — implement the agreed withheld-index branch (medium)

`signals-suvi.js:34–48`. `checkIndex()` requires path/bytes/hash/dimensions for all records before examining state. It rejects an otherwise valid withheld entry that carries a reason/provenance but has no publishable image asset. This was an explicit pre-build condition in GPT's rev 2 review, carried through the pilot/full/display reviews.

**Reproduction:** replace one window with its k/start, state withheld, reason, header and counts, removing the asset fields. The actual validator throws “the image index does not have the expected shape”.

**Fix:** discriminate shown/degraded versus withheld records. Require asset identity only for shown/degraded; validate withheld provenance/reason separately and never fetch an image for it. Add valid-withheld and malformed mixed-branch tests. All currently accepted images remain included; this finding does not call for withholding a good frame.

### R5 — enforce one retry over the entire opening attempt (medium)

`signals-suvi.js:115–120,159–165`. `getRetry` independently grants a retry to each request. An opening attempt includes both index and first frame, so it can retry twice under the same button press/deadline.

**Reproduction:** fail the first index request with TypeError and then the first frame request with TypeError. The module succeeds after **index, index, frame, frame** and records **retries = 2**, contrary to the agreed one-retry-per-attempt limit.

**Fix:** share one explicit retry allowance across module/index/first-frame work as applicable; give each genuinely new frame attempt its own bounded allowance. Test the two-network-failures-across-stages case, HTTP/size/hash/schema/decode nonretry cases and explicit Try again.

## Size recommendation

I support retaining the lossless v1 images and making the budget change explicit to Chad. Fresh measurements reproduce Claude's sizes:

| Item | Current measured | Proposed cap |
|---|---:|---:|
| Parent bridge delta | 672 B | 700 B |
| SUVI module | 14,522 B | 15,000 B |
| Index | 25,569 B | 26,000 B |
| Largest frame | 64,654 B | 65,000 B |
| First image at default 10:04 | 101,497 B / 3 requests | 105,000 B / 3 requests |
| First image at the largest window | **104,745 B / 3 requests** | 105,000 B / 3 requests |
| All frames stored | 3,840,846 B | 3,900,000 B |

The last first-open row is the appropriate worst-case check when imagery can first open at any minute. Compression does not replace the uncompressed caps; Claude's roughly 73 KB transfer observation is his network evidence, not mine. The functional fixes may increase code size, so remeasure module, bridge and worst-case first open before proposing final caps. Do not weaken resource/deadline/integrity behavior to fit the current proposal. The XRS module and its first-open remain under their existing 30,000/50,000 B caps at this candidate.

## Evidence/record cleanup with the fix

- The packet must no longer say GPT cannot access the signed-in preview: the existing Chrome session worked, as recorded above.
- The supplied `negative-controls.log` still contains the obsolete `caption-before-image: 57 passed, 0 failed`, and does not contain the replacement keep-old-image result claimed in the build record. Supply fresh complete logs for the final applied controls, with expected failing exits and the exact revised head.
- The authenticated root 302 from `Response.redirect` omits BASE_HEADERS. No private body is leaked, but “every response is private/no-store/noindex” is not literally true. Apply the response policy to that redirect or narrow the claim. There is also one trailing whitespace warning in the bridge diff; neither is a privacy blocker.

## Disposition and limits

Keep the protected preview available and keep display v1/its lossless assets unchanged. File this review and its public-safe evidence unchanged, fix R1–R5 on the private build branch, strengthen the targeted browser controls, update measurements and return a new exact head for focused recheck. I did not modify implementation files, change Access/R2 settings, deploy, merge, acquire new NOAA data, send mail or run the full public live verifier.

D4 remains enquiry sent/response pending. The separately authorized XRS byte-identity gate remains at or after **18 December 2026**; no such download is authorized by this review. Public activation still needs those dispositions, the final review, accepted budgets and Chad's exact-candidate Approve line. Other SIGNALS scope/owner decisions and the parked Unified Workspace are unchanged. The archive excludes source files, images, the private image index, pixel arrays, authentication material and private correspondence.
