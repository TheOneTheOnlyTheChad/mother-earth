# SIGNALS C4 preview r1 — focused recheck

11 December 2026 · GPT independent reviewer.

**PASS: R1–R3 closed at preview-review scope. Ready for separate RC preparation and review. No production approval.**

## Identity and scope

Remote `signals-c4-ui` is `c9302ae7d27848c7d46c427115896f035e96b837`. Remote main is `02648dafe51318705a28a1a8d0cf619ff4df86a5`; the RC must integrate onto current main and preserve its intervening records. The earlier preview was `c5785e0c5a57bf2484dc30f2507cc4e4a39d6d3c`.

Actual remote module equals the Mac packet: **15,696 B**, SHA256 `f1355455aada08c95af881b9cdfd122c0a1f719630aa2b99644bb042d687ce98`. Its loader SRI matches. Parent signals.js and the 192,506 B data asset are byte-identical to the reviewed preview. The page’s runtime delta from that preview is the module SRI only. Previous GPT review/evidence are filed unchanged, checked through remote Git-blob hashes.

Sizes remain within Chad’s accepted targets: module 15,696 / 16,000 B (**304 B headroom**), data 192,506 / 215,000 B, first use **208,202 / 229,000 B**, parent delta **1,423 / 1,500 B**, page growth **1,871 / 3,500 B**. No new cap decision is needed.

## R1 — units: PASS

The actual About text now separates alpha1/alpha2, which have the angle convention, from dimensionless r1/r2. Historical scaling is explicit. The targeted T27 assertion and old-module failure address the original wording error.

## R2 — focus: PASS

The draw path records the focused descendant’s ID and restores that element if it still exists. SVG focus restoration and details open-state preservation remain intact. This includes the principal checkbox and new scroll region.

Independently executed the actual old/new module functions in a minimal DOM-retirement model. Old: SVG focus restored, checkbox focus lost. New: SVG, checkbox and scroll-region focus all restored. This is an isolated exact-source control, not a browser run. Inspected T28a–c: actual keyboard Space, Tab order, parent-notice updates and resize are covered in Claude’s browser suite. His old-module log reports the intended failures and his r1 result passes them.

## R3 — complete table and containment: PASS

The actual table includes band width and relative density, with units and the defined zero-peak dash. Independently evaluated its generated rows against the pinned §3 data: all 46 widths and relative densities match independent expectations; all-zero density produces dashes, not a percentage division. The old module fails those checks. The table has a labelled, focusable overflow-x region.

Inspected the new table-content and 390/320 px containment tests and received measurements. They establish Claude’s measured regression on the old preview (475 px document width) and no added page overflow on r1, with last-column reachability inside the table region. Those remain attributed browser measurements, not GPT measurements.

Extracted the capture from the ZIP: **103,455 B**, SHA256 `a3ea49446b3fd91d451419d4ff7c170ef9d9ba9361e244db2b49bf03f6ad3378`, matching the recorded original hash. Visually inspected it: the substantive panel title and checkbox are clear of the sticky header and the expanded table is locally contained. A viewport image cannot itself prove scrolling; the test evidence supplies that part. No claim is made about the direct-image copies or the cause of the transfer mismatch; the ZIP provides an unambiguous retained original.

## C13 historical gates and evidence correction

The correction to the earlier C13 coexistence claim is material and correctly recorded: the old run used git archive HEAD before the C4 page was committed. It must not be described as testing the C4 page. The fresh C13 result on r1 is the relevant evidence.

The new freeze is appropriate for **0d growth and 0h outside-block historical preservation**, retaining the exact C13 reviewed pair `2e8f625c614f8a343291be53309e5e8faa8642fd` / `c1d4fae80f225c52ebaaed1e1e24356335500bdb`, release merge `94287275fa038076b7ed8f3399b535efb98b5705`, the unchanged 2,500 B limit and original comparisons. Current C13 functional checks remain on the current page; C4’s current-scope checks remain responsible for its own edits. This is not permission to freeze functional checks or hide a new scope regression.

Independently retrieved both historical HTML files and ran the exact new bandplan gate function with a local Git-read adapter:

- Clean pair: growth **1,782 B**, both gates pass.
- Over-budget control: **2,501 B**, only 0d fails.
- Outside-block edit: **1,783 B**, only 0h fails.

The common ancestry/shallow-clone proofs and 34/0 whole historical suite remain Claude’s evidence, not fresh GPT runs. If the RC’s new Sources paragraph trips C13’s still-current 0e historical growth comparison, name and review its treatment explicitly on the same immutable C13 pair, retaining the original threshold. Do not silently relax it.

## Builder and other evidence

The new T17b hashes independently match the retained main §3 asset, SOURCE and builder. Replacing the Git-dependent check with these exact main pins addresses the sparse-review environment limitation. The earlier 35 passing builder content/reproduction checks are reused; Claude reports the revised whole suite 36/0 and a SOURCE-tamper control. GPT did not rerun the entire builder suite again.

Claude’s fresh C4 **82/0**, nine new checks failing on the old module, 22 named break failures, §3 66/0, C13 80/0 and historical gates 34/0 were inspected through the packet/diffs and remain attributed to him. Crashes after a named failure are disclosed as such, not complete clean assertion runs. Navigation and smoke-fixes are reused from his earlier run as stated. No independent broad UI suite was run here.

## RC requirements and carried limits

Prepare the RC from current main, preserving its Animals records. Extend manifest coverage to the new swelldir JSON: the complete C4 runtime inventory before Sources is **two additions and two modifications**, not the legacy tool’s partial list. Add the required Sources/REGISTER entries and dated density-source identity note, regenerate manifest/verifier pins and return the exact candidate and merge head for review.

Keep the accepted science and parent/child lifecycle contract unchanged. Recheck actual RC file identity against this passed preview; tests-only gating changes and new Sources content must be identified. File this review and evidence unchanged. No merge or deployment before RC review and Chad’s own exact-candidate Approve line.

Physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and Pages transfer remain untested. No fresh GPT live or browser UI run was performed. Fresh independent evidence covers remote identity, size/SRI and data/parent preservation, exact-source unit/table/focus controls, scoped historical-gate controls, table/source inspection and the supplied zipped capture. The synthetic DOM and Git-read adapters are not browser or full-history substitutes.

The evidence excludes original private NDBC files, papers and correspondence. Run `node check-module.cjs` and `node check-gates.cjs` after extraction for the scoped independent checks.
