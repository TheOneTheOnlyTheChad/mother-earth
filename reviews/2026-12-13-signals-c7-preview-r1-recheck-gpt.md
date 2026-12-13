# SIGNALS C7 preview r1 — focused recheck

13 December 2026 · GPT independent reviewer · **PASS R1–R3; ready for RC preparation.** One bounded page-note clarification below must be included before freezing the RC, then checked in the final RC review. No approval to merge or deploy.

Candidate `4653b5f1e4e892529c5bed63efbdc0d02a360d3d`, signals-c7-build, over reviewed preview `a2bdf81764f1e8e0d970446af98ddfd540af85a8`. Remote head agrees; main remains `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`. Assessment rev 2.4 records Chad’s q89 decision with existing caps.

## Findings closed

**R1 closed.** clear resets the failed-follow note, initial open sets wanted view before the first render, labels guard the lookup, and a same-view follow clears the old switch controller. Independently ran the actual revised module in the same minimal Node VM fixture used to discover the bug: natural ready → SWIR 404 → same-generation event (failure note preserved) → pagehide → reopen natural succeeds. The new-host-generation variant also succeeds. Read the new browser regression blocks 19/20 and their checks for labels, picture/reasons, requests, bitmap state, following NIR and errors. Their full Chromium execution remains Claude’s evidence.

**R2 closed.** Builder uses the complete SHA256 `d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712` by equality. Independently extracted and executed the actual load() function with only rasterio import stubs, and confirmed a one-byte-changed list is rejected before source reads; independently matched the full digest to the committed list. No raster decode was attempted.

**R3 closed as corrected accounting.** The amended specification distinguishes the ≤2 view + 1 transient reasons ImageBitmap bound (approximately 11.3 MB) from logical graphics buffers including canvases (approximately 18.8 MB steady and 26.4 MB during a swap). It explicitly excludes overhead and delayed collection and is not a heap measurement or a 12 MB total-panel guarantee. The code now zeros retired panel/replaced canvases and discarded late compositions. This resolves the misleading total-memory claim; browser memory measurements are not claimed.

**Mutation count is acceptable as disclosed.** Removing only note reset need not break behavior because early label initialization and the guarded lookup independently prevent the error. My offline removal control also reopens successfully. This supports describing it as a redundant-defence mutant for these paths; do not turn 28/29 into 29/29 or claim universal behavioral equivalence from the tested cases. The whole-fix reversal being caught by both browser regressions is useful evidence, attributed to Claude.

## Page note: clarify before RC freeze

Yes, narrow “values are shown as ESA delivered them”. D11 requires disclosure and no inter-product brightness matching; it does not require ambiguous wording about processed RGB pixels. Replace that clause with **“no brightness matching is applied.”** Add or retain a nearby/Sources explanation that readouts derive from ESA values and display images are 3×3 means, fixed-stretch/clipped and lossily encoded. This is a wording clarification of the adopted decision, not a scientific change, new owner decision or reason to rerun the raster build. Restamp SRI and remeasure affected byte totals; verify the final wording and pins at RC review.

## Checks and identity

- All seven committed runtime asset pins match file bytes and hashes; module SRI matches its loader.
- Module 14,991 B; independently summed first open 262,062 B. Existing later-view and reopen assets are byte-identical; same-page reopen remains 247,071 B. The module has 9 B headroom, so remeasure after the note edit.
- Fresh manifest --check: equal 187 paths; added 9, changed 3, removed 0.
- Git diff confirms all s2pair assets, the Landsat host module, sources.html and both historical-gate files are unchanged from the prior reviewed head. Prior independent historical-gates52/0 result is reused with this identity qualification; not rerun here.
- Derived pictures stay q89 as Chad adopted; D11/D12 and D6 deferral unchanged.

Read the full module delta, builder identity change and fixtures, added browser regressions, assessment amendments and preview record. No full Playwright or raster-builder suite independently rerun; this reviewer environment lacks those dependencies. Claude’s UI89/0, builder38/0, 20/20 builder breaks, 28/29 UI breaks and other suites remain attributed to Claude. No phone/Safari/accessibility/heap/network-performance coverage added. No source download, provider contact, image rebuild, merge or deploy performed.

Next: file this review/evidence unchanged; prepare the RC with the bounded note clarification, REGISTER entry, exact clean-export manifest and pinned verifier, and release/rollback record. Return the exact RC head for GPT’s final review. Public production still needs Chad’s own exact-candidate Approve line. C1 and other carried decisions stay unchanged.
