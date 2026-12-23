# ME-015 fixes preview revision 2 — focused recheck

23 December 2026 · GPT · **PASS. Fix-C missing-timing finding closed; preview accepted within the recorded limits.**

Reviewed head `963faf598df1b7cf31ad0c10bbb1a27e56cafe4a`, served candidate `b52a800d1dd29d03caf048cd55670cef23706df4`, branch `me015-fixes-preview`, base/main `b8a884c0a2f5c392eb2491624818cf9252ed1ed3`. No merge or deployment approval is given.

## Finding closed

The exact `ME.degradedWhy` now reports connection and gap timings independently. With neither figure, it states that both were not reported and makes no arrival-gap provenance claim. With only a gap figure, including a measured zero, it retains that figure and identifies connection time as unreported. Connection-only records still identify missing gap timing. Cloud reason-code records follow the same rule. Existing legacy connection alias, 90% policy and overlong-sample explanation are preserved.

Fresh GPT direct checks executed the complete exact `app.js` in a Node VM: **10/10 pass** on revision 2. Six of the same acceptance checks fail on `890020a4`, covering neither timing, positive/zero gap without connection, cloud neither/gap-only, and explicit null timings. The four retained controls pass on both heads. This is independent logic evidence, not a Chromium/browser run.

The original chat REVISE review is now saved in `ME015-FIXES-PREVIEW-REVIEW-2026-12-23.md`: 1,778 B, SHA256 `a6291eb882b1d2c963b825324ff1e8698b3d50b5605772e93ff27b2be14185b4`. Its original message body is preserved verbatim beneath a provenance heading. The then-current Mac/storage limitation is historical. Claude correctly identified that the file did not exist when he used Chad's pasted relay.

## Exact scope and evidence

- Fresh packet check: all **31 SHA256SUMS payloads** match, and each Mac packet payload equals its candidate Git blob. This checks the named packet, not an inventory/hash of the entire implementation mirror.
- Only `app.js` changes among the 214 served paths since `890020a4`: 109,954 → **110,186 B**, +232 B; SHA256 `ef137cd29e47d012f74dec2a2e32824e4f549ef0d29b6cb6bc51b84bb88a8d74`. The diff is confined to fix-C formatting and its comments. A/B/D and policy code are unchanged. `index.html`, `sources.html` and the other 211 served blobs are unchanged since revision 1.
- All 214 served blobs equal the named served candidate `b52a800d`. Against main, only the original three served files change: `app.js` +1,789 B, `index.html` +3,058 B and `sources.html` same bytes with the shared-app cache key changed. That third file is justified by the shared code dependency.
- In-force main manifest/verifier pins remain unchanged. They still describe main, not this preview; RC pins have not yet been made. Main's v59 master and GPT's previous close-out sync note were adopted unchanged. Fresh remote inventory confirms main `b8a884c0`, preview `963faf59`, eleven heads.
- Claude's retained Chromium result is **203/0**, with **199/4** on `890020a4`, exactly the four added/replaced browser expectations. The three revised breaks fail 2, 2 and 1 checks respectively. These outputs/scripts were read and checked; GPT did not independently rerun that browser suite.
- Claude reran `ships-retain-ui` 42/0, `freshness-wording-ui` 156/0, `fire-status-ui` 279/0 and `quakes-ships-status-ui` 123/1, the same recorded failure as main. Unchanged revision-1 evidence is reused for the other suites and layout cases. The OSMC failure and early-stopping `place-ui` remain carried, not passes. The B4 restatement is justified by fix D's intentional wording change and preserves its other conditions.

## Four choices and limits

Choices 1, 2 and 4 stay accepted: “outlines only” reflects actual remaining geometry; withheld microplastic needs its separate explanation because its legend lacks that entry; continuously ageing text may remain non-live within the explicitly untested screen-reader limit. This does not certify assistive-technology behavior. Choice 3 is now corrected and closed.

The earlier exact-source loading/drawing checks and Claude's responsive fixture evidence remain applicable. GPT previously inspected the supplied 320 px six-layer and 390 px mixed-layer screenshots; no new responsive run was needed for this C-only correction. The six-line phone box can cover about 200 px of the 360 px globe area at 320 px width. Preserve that disclosed limitation. No live hub, physical phone, Safari, Firefox, screen reader or performance pass is claimed. ME-014 remains untested/deferred as recorded.

## Records and next gate

The same master is updated, stable Library identity retained, **v60: 79,518 B**, SHA256 `778b555eed6fc2388918464b8374e0bc1a36adc467f34bdeef96549b93edab2b`. Exactly four lines change: current work, ME-013's B cross-reference, ME-015's selected preview/status, and ME-018's active preview branch. All other lines are unchanged. v59 is preserved in `_archive/2026-12-23-me015-fixes-preview/master-v59-before.md`.

File the original review, this recheck and evidence unchanged and adopt the same updated master. The next workflow gate is an **exact RC** with frozen served bytes, bounded manifest and pinned verifier, required records/privacy checks and GPT RC review. Preserve the carried failures and device/live limits. The preview PASS is not an RC PASS or Chad's exact-candidate release approval. **No merge or deployment; HOLD for the next stage.** ME-002 remains unselected and all unrelated blocked/carried work keeps its standing.

Evidence: `ME015-FIXES-PREVIEW-RECHECK-EVIDENCE-2026-12-23.zip` contains the exact two app payloads, independent checker/results, packet/repository identity results, focused Claude outputs, original review and master reconciliation. No production operation or implementation edit was performed by GPT.
