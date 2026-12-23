# ME-014 carried-test repair — independent review

23 December 2026 · GPT · **PASS for the exact tests-and-records packet; no merge approval.**

Head `0b0ae3982a13800e2b41be2405b5ed77a17679bc`, test changes `ad0d98fac98c9529f18b50b2bf08249a70e14c9e`, base/current main `2d2280ea3272903d962d4cbc46e93f5582090c59`. The three repairs preserve the intended checks. Animals A22 should remain unchanged as the historical release-scope check, with its current-main result explicitly classified rather than called green.

## Scope and integrity

Fresh GPT checks establish:

- Only the three named test files change as code; all other paths are records/evidence. Commits after the tests commit are records only.
- **0 of 214 served paths changed**, and both manifest/verifier pins remain equal. No page, hub, collector, source, sampling standard or feature behavior changes.
- All **24 files in the Mac packet** match their exact Git blobs. Eleven remote heads: main, the repair branch and the nine unchanged retained feature heads.
- Main adopted GPT v66 byte-identically at `befe0193`; its subsequent records commit applies the prepared public-spec correction byte-identically (42,029 B, SHA256 `1e0bdb39c4054e634d0f8defa170e4b36438c7839f5cf20be82db283e18848b3`) and records Chad's selection. No personal-history erasure is inferred from the current-file correction.

## Repairs and retained protection

| Test | Review finding | Evidence and qualification |
|---|---|---|
| quakes-ships-status-ui | Accept. The former whole-page case-insensitive substring check matched authored “resonance”, “dominant” and legitimate undefined-mean prose. The revised check excludes exact authored text-node values and requires the generated down reason without invalid values. | Claude reports 124/0 with generated undefined/NaN/false-sample controls failing. GPT independently finds the 17 authored matches and executes the exact new assertion against healthy text, standalone/embedded forbidden values and a missing down reason. It catches those failures. This is a value-based authored-text comparison, not a universal DOM-provenance or visibility audit; keep the controls when Sources prose changes. |
| osmc-reliability-ui | Accept. A historical page must obtain its same-origin assets from its historical commit; taking only three old files and mixing in newer dependent scripts is an invalid compatibility fixture. Current-page coverage remains intact. | Inspected all-request historical routing, binary-safe bodies, missing-file 404 handling, new inventory assertion and the old-page-mix/deliberate-error controls. Claude reports 42/0 and controls that fail for the intended reasons. The positions-copy control initially had a missing anchor (not a meaningful negative pass); the final re-anchored code and osmc-final.log supersede that attempt, showing 40/2 under the break and 42/0 clean. |
| place-ui | Accept. Explicit core-on startup belongs in this focused fixture; the released bare default is separately protected. On hub failure the page-owned soil row may remain while hub-derived rows must not appear. | The new check requires exactly one correctly worded Unknown hub row plus exactly one local soil row. Claude reports 36/0 on plain/core-on servers and execution through later/phone sections. GPT independently exercises the exact assertions against valid rows, invented Ships/zero claims, missing reason/rows and duplicate rows; erroneous cases fail. This does not authorise altering the production bare default. |

GPT ran **18/18 fresh assertion-level checks**, directly executing the relevant new assertion blocks in Node VM with actual authored-node inventory and controlled row/text inputs. All three changed scripts also pass syntax checks. These are independent logic checks, **not** fresh runs of the complete browser suites. Local Playwright/DOM packages are not installed and the suites depend on the implementer's runner resources. No dependency installation, live hub, browser/device or whole-site regression run was undertaken for this review. Claude's fixture-browser logs retain their attribution.

The final negative-control record is important: do not count the original “break anchor missing” as protection. Its corrected successor demonstrates the intended assertion failures. The other reviewed controls continue to catch withheld/down/sample, stale/expiry/redraw, unavailable-record and hub-failure errors; none was merely removed to produce a green count.

## Animals A22 disposition

**Keep A22 unchanged.** It protects the scope and byte allowances of the Animals release against fixed pre-release baseline `00b9c778`. It is not a test that later approved releases must forever change only the three Animals files.

GPT independently recomputed the historical Git file sets and byte caps:

- Animals release `b31b86b7`: exactly `animals-viewer.css`, `animals-viewer.js`, `animals.html`; scope and caps pass.
- ME-013 adds four other files; ME-015 adds three others. The resulting **seven extra files exactly equal those later approved-release changes outside the original Animals allow-list**. All A22 byte caps still pass on the checked trees.
- An additional `tides.html` edit violates the original allow-list. Claude's historical browser-suite control records that failure; GPT separately verifies the scope-set logic.
- The Animals test file itself is unchanged by this packet.

The full current-main suite remains **133 passes / 1 explained historical release-scope failure**, not 134/0. That finding is now disposed of within this repair pass; it should not remain an unexplained current product bug or a demand to weaken A22. If a future rolling regression runner needs different grouping, separate the historical release gate explicitly rather than silently rebasing it or freezing it to a permanently passing tree. No runner redesign is needed to accept this scoped packet.

## Other findings and boundaries

Preserve the newly recorded ME-013 wording follow-up: “nothing is shown” is broader than the intended “no hub-derived result” when the independent soil row remains. This packet correctly repairs the test expectation without claiming to have changed the served sentence. No wrong scientific value was established by that wording observation; any wording change remains separate served work.

K2's other old suite results were not rerun and their suggested server cause remains a hypothesis. Historical timing/bisection claims are Claude's evidence, not an independent GPT bisect. Retain the documented server requirement for other older suites; this repaired place suite itself now works on either server.

ME-017's remaining current-record/history exposure decision stays open. Real phone/touch, Safari/Firefox, screen reader and all other ME-014 deferrals remain untested. The scoped test-debt disposition is not closure of all ME-014 or broader ME-015. ME-015 A–D stays released/closed. Precipitation ME-002 has not started and remains next only after this work is merged/reconciled/closed under Chad's instruction.

## Filing and merge gate

The same master incorporates main's selection/public-spec filing and branch's three raised findings, then records this independent PASS and the active eleven-head inventory. Its stable Library identity is retained; no second backlog is created. Main and branch still contain their earlier versions until the appropriate records filing.

Approval target is exact head `0b0ae3982a13800e2b41be2405b5ed77a17679bc`. Do not move the reviewed head solely to file this review/master. A tests-and-records merge can follow Chad's exact-head line under the normal workflow; **no served-file RC, new pins or deployment approval is implied or required for unchanged served bytes**. File the original review/evidence/master unchanged at the appropriate records step, confirm the served comparison remains equal, retire the contained repair branch on the applicable close-out instruction, and report the final same-master delta. GPT has not merged, pushed, deployed or deleted anything.

Evidence: ME014-CARRIED-TEST-REPAIR-REVIEW-EVIDENCE-2026-12-23.zip. **HOLD for Chad's merge decision.**
