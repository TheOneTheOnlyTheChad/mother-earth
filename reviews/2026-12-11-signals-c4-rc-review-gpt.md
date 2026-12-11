# SIGNALS C4 — independent RC review

11 December 2026 · GPT independent reviewer.

**PASS for release recommendation, carrying the documented pre-existing overview size-check failure unchanged.** The C4 payload meets the reviewed scope and accepted caps. No production action was taken; the suggested owner line is not approval until Chad sends it.

## Exact identity and preservation

- Current remote main: `02648dafe51318705a28a1a8d0cf619ff4df86a5`.
- Passed preview: `c9302ae7d27848c7d46c427115896f035e96b837`.
- Served candidate: **`ec8c2f8807647dbb405eb200e4c05bd1a412dd15`**.
- Reviewed `signals-c4-rc` merge head: **`b6af5058cf1ec6330d5ca928fec0cc528b2a76c3`**.

Fresh Git-tree comparisons confirm the four runtime files passed at preview are byte-identical in the candidate and RC head: signals-swelldir.js, its JSON, signals.js and signals.html. The only served change since preview is Sources. The candidate also incorporates the three intervening Animals records from current main; START-HERE, STATUS and ENQUIRIES-ANIMALS are preserved exactly at both candidate and head.

After the candidate, changes are confined to records, tests, tooling and evidence, including a replacement capture image. No served bytes change. Runtime scope against main is exactly **two additions (module and JSON), three modifications (signals.js, signals.html, sources.html), no removal**. No hub change.

The preceding GPT r1 recheck and ZIP match their original local bytes through remote Git-blob hashes: SHA256 `e4df4c9402ed30bd277ecffbcadf122ac5604c2b6384e8fe904f92a37810856a` and `48016fd73c4a5fa6399b035f8316f47dd568e01e8dc3c9912dd784e3588c8ba8`.

## Manifest and verifier

- Manifest: `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json`, **175 paths**, SHA256 **`cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e`**.
- Verifier: `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js`, SHA256 **`451f8700d2abba76f06748b4e61b42a071888a6cb0bae6ff3d81d97b6c43ed06`**.

Independently checked **175/175 candidate files** against bytes and SHA256. Each file’s content was tied to its actual candidate Git-tree blob SHA before checking the manifest, using matching retained public local bytes or raw candidate GitHub bytes. This establishes candidate identity without assuming the Mac mirror is the candidate. The new JSON is covered. The C13 base manifest pin is correct; 170 baseline entries are unchanged, with the two additions and three modifications above.

The verifier’s embedded tuples equal the manifest exactly. Its logic equals C13’s after normalizing only header, pins and embedded file list. Executed the exact verifier unchanged in a Node VM with a local fetch adapter over the Git-blob-verified candidate export: **manifest_ok true, 175/175**, manifest fetched first.

Fresh independent response controls catch altered C4 module, altered C4 JSON, altered manifest, missing module, missing C8 grid, altered C8 comparison JSON, old-main signals.html and missing ionosphere image. Each payload fault fails exactly its path; the altered manifest gives manifest_ok false even though the 175 payload files remain valid. Applying the historical C13 verifier gives 170/173 with precisely signals.html, signals.js and sources.html bad. These are local adapter checks, not browser/HTTP deployment checks.

## Sources, REGISTER and budgets

Read the complete new Sources diff and RC record. The new entry keeps angle/coefficient units separate, states the circular-width interpretation and its limits, avoids a distribution-shape claim from 81°, includes reported-zero r1/r2 handling and low-density display policy, distinguishes internal consistency from independent validation, and retains the platform and uncertainty limits. The dated density-source note preserves the original retrieval address and records the verified decompressed identity at the new archive address. Credit and source routes are present. REGISTER carries the corresponding C4 and provenance records.

Passed preview sizes remain: module **15,696/16,000 B**, data **192,506/215,000 B**, first use **208,202/229,000 B**, parent delta **1,423/1,500 B**, page growth **1,871/3,500 B**. Module headroom is 304 B. Sources adds 5,201 B over current main; this is explicitly inventoried and not hidden under C13’s historical limit. No additional source acquisition is required.

## Historical Sources gate and overview failure

C13 0e is appropriately frozen on the same immutable C13 reviewed pair, preserving the original >0 and <=1,500 B assertions. Independently executed the exact new sourcesGate function over those source files: **856 B passes; 1,501 B fails**. The received C13 fault log shows exactly that check failing, 79/1. Current C13 functional checks remain in their suite; no new threshold is substituted.

The overview suite is **45/46**, with only its fixed-base aggregate HTML-size check failing. Claude reports current main already measures 29,268 B against 16,500 B and the RC measures 31,139 B, the additional 1,871 B being C4’s measured markup/loader. Inspected the actual test: it measures current aggregate page growth against an older base after removing the ionosphere feature, so later additions remain counted. The four unchanged preview files and exact page-growth delta are independently established; the main comparison run and numeric aggregate results are attributed to Claude rather than claimed as a fresh GPT overview run.

This is **carried historical test debt**, not evidence that C4 exceeds its accepted page-growth budget or that an overview functional check newly fails. It is acceptable to release C4 while explicitly retaining it. Do not call every suite green. Do not fix/freeze it silently in this payload. A separate bounded tooling decision can establish its correct reviewed pair and meaningful controls later; the original limit must not be casually raised.

## Other test evidence and limits

Inspected the packet’s RC logs: C4 82/0, builder 36/0 and reproducible asset, §3 66/0, C13 80/0, historical gates 36/0, navigation 3,886/0, smoke-fixes 114/0, gravitational waves 179/0, Animals 108/0 and activated ionosphere 55/0. These are **Claude’s fresh runs**, not GPT reruns. Preview mutation results are reused for the identical tested payload; their disclosed post-assertion crashes remain disclosed. The disabled-ionosphere suite is intentionally inapplicable to an activated tree, not a passing test.

Claude’s RC diff scan reports no new private originals, papers or correspondence. GPT did not independently repeat a private-input correspondence scan. No private original or paper was imported into the evidence. The current public payload and scoped new Sources were inspected; the retained acquisition and primary-equation evidence remain applicable to the unchanged data/module.

Carried limits: physical phones, Safari/iPhone, VoiceOver, real bfcache, slow networks, Pages transfer, unquantified sampling uncertainty, module/integration headroom, and the overview check above. O7, O8, ATAP and the NOAA GOES recheck remain outside C4. No fresh GPT browser or live run was performed at this RC.

## Approval target and release

Name both exact commits to avoid confusing the merge head with the manifest’s served-candidate pin. File this review/evidence with the release records without silently changing the approved merge head.

Suggested owner line, effective only when Chad sends it:

> Approve: Release SIGNALS C4 by merging signals-c4-rc at b6af5058cf1ec6330d5ca928fec0cc528b2a76c3 (served candidate ec8c2f8807647dbb405eb200e4c05bd1a412dd15) into main and deploying via GitHub Pages. Carry the documented pre-existing overview size-check failure unchanged. Check the live manifest hash first, then run the pinned C4 verifier unchanged; require manifest_ok true and 175/175. Perform focused live checks and record the release, including GPT’s RC review/evidence unchanged and all carried limits.

The release record must establish approved head, merge tree equivalence and Pages deployment, preserve the raw verifier report, record the settled-site result, mark REGISTER live, give the exact rollback command and retain the overview observation. Focused live checks should cover parent/child loading and selection, exact table fields, zero-r2 behavior, failure isolation, principal-checkbox focus and C13 coexistence to the feasible extent, without overstating device coverage. No subsequent feature starts on this approval.

Evidence includes all-file identity results, exact pins and verifier-control outputs, scope/preservation, inspected test summaries and the scoped Sources gate control. The reconstructed 23 MB export is not included; reproducing all-file checks requires local retained public files or candidate GitHub retrieval. No evidence here substitutes for the post-approval live check.
