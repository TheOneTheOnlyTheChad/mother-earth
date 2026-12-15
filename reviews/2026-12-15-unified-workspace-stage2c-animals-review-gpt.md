# Mother Earth — Unified Workspace Stage 2.c Animals and Moon follow-through review

15 December 2026 · GPT independent reviewer

**Verdict: Animals proof direction/confinement supported; REVISE verification before another UI build.** Two focused issues need correction: final Moon raw receipts were not all filed, and the expected-mode preload can accept a mixed run with an unconfirmed page. Neither establishes a live-site regression. No production change is approved.

## Identity and baseline

- Reviewed candidate: `364145343ab998c6f927e6da689fff3ba71cea57`, `uw-stage2c-animals`.
- Remote main independently checked: `3b0b531dc7a39b425926ce5badec4750e2b173ce`, unchanged.
- ZIP: 748,887 B, sha256 `076bc6104e6609ac71d582891d7ebd8b3b22aa9a07af1fb775873a0c247ec7fa`. All 179 members passed integrity/path checks; all 164 files match the candidate Git tree. The other members are directory entries.
- All 192 production-mirror served files still match the C6 manifest. This is commit/mirror verification, not a new live verifier run.
- All seven Animals scripts and `style.css` referenced by the page match released bytes in the candidate tree. Removing the proof gate restores released `animals.html` exactly. Independent pin/key checks on a composed reviewer reconstruction pass; checked new/changed scripts parse.
- No source data, collector, provider, production setting or Claude working file was modified by this review.

## Original-spec attachment reconciled

The newly attached `Pasted text(20261215-023608).txt` (Library id `libfile_eae4461cfe088191b8acbe7ff761154a`, reported 21,654 B) contains **rev 1, 9 December 2026**. Its complete 347-line text matches the recovered rev 1 copy after the text reader normalises the U+2028 separator after the revision line and omits the final newline. The recovered copy's sha256 is `d08c7e277a2589195cc7393627c31f0139321a62688de7a65e7913b74f36231b`.

This is a text-content comparison; the new attachment's raw byte hash was not independently materialised. Retain its exact source id alongside the recovered file. It is the original specification, **not the separately referenced original independent UX review**. That review remains unlocated. Governing rev 3 and later owner decisions are not superseded by reattaching rev 1, and current build authorization is not reset or broadened.

Rev 1 reinforces the same essential programme goals: one integrated whole-site preview; convenient Choose/Explore/Inspect; preservation of meaning and existing capabilities; honest times/coverage; substantive tests kept useful. No reason to restart the programme was found in the attachment.

## Animals proof — positive assessment within its actual scope

The new host is small and delegates None to the selected journey's existing switch-off path. It reads the existing `aria-checked` state rather than maintaining a competing selection. Attribute writes are guarded and the observer's filter avoids reacting to None's own `aria-pressed` write. Section buttons add no hash/history entry. The desktop column change is scoped to the proof class; existing modules and lower-width layout are retained.

The supplied normal/proof suite results support the reported five-suite position: tab 315/0, corridor 103/0 on the adapted branch, census 71/0, context 30/0 and assessment 51/0. The main corridor baseline has 102/0 before the added drag-point assertion. These are Claude browser runs, reviewed with their logs and suite changes, not independently rerun here.

The new placement variants preserve the meaningful adjacency/non-overlap purpose rather than the old left/right position. Hit-tested drag access is an appropriate response to changed page geometry. Selected lifecycle, off/cancel, route, scroll, corridor-independence and focus faults are relevant; the supplied receipts demonstrate their expected failures.

The repeated-caveat problem was real: one animal's warning elsewhere on the page cannot protect a missing warning on another card. Rev 1.1's text-plus-location binding and the now-caught shark-card fault improve the contract. Keep both the failed first attempt and corrected evidence, as recorded.

Inspected supplied 1280/390 renders support the bounded layout. They show a locally unavailable backdrop explicitly; they are not evidence of an available live imagery feed. This is a proof, not final whole-page usability acceptance or physical-device/assistive-technology testing.

### Work deliberately not completed

The selected-fix inspector, study-card disclosures/information hierarchy, and any justified regrouping of counts/assessments remain **unfinished programme work**, with their own preservation and acceptance requirements. They are not silently waived because this limited proof passes. Moving counts is not itself mandatory if the final design meets the agreed usability goals; the underlying goals still require assessment. Record the destination stage for each item.

Stage 2.c's explicit None/lifecycle/layout proof is therefore not “Animals fully redesigned” or “Unified Workspace complete.” Final integration must return to the governing spec's user tasks, not just preserve old bytes.

## R1 — File the final Moon raw receipts

The Moon follow-through method is plausibly better than the original single-pixel test: the tangent-plane label is edge-on at the constructed pose, while the path remains visible beyond the true limb. The new check samples predetermined catalogue points in element space, retains camera-ray/limb/occlusion geometry, and adds an explicit label-position comparison with the independent catalogue.

**However, summary and bundled raw receipts do not agree:**

| Evidence item | Bundled raw log | Final summary/report |
|---|---|---|
| proof LRO path | 69 passed / 0 failed | 70 / 0 |
| released LRO path | 69 / 0 | 70 / 0 |
| proof `markershift` | **69 / 0; fault NOT caught** | 69 / 1; caught by new position row |
| proof `markeroff` | 67 / 2 | 67 / 3 |
| proof `markeralt0` | 68 / 1 | 69 / 1 |
| proof `alt0` | 66 / 3 | 67 / 3 |

The RUNS-SUMMARY explicitly labels its first batch superseded and records the later `fu2` results. The corresponding final raw files were not all copied into `runs/`. The final released `markershift` log does contain the new position failure; it does not substitute for the missing final proof logs.

**Required correction:** file the retained final raw `fu2` outputs under distinct names/directories, preserving the superseded batch. Tie them to the actual final test/host bytes and `UW_EXPECT` setting. Reconcile the pointer and report. Do not rerun long browser suites just to fix a copy/packaging error if the original final logs are intact. If a final receipt is lost, rerun only the affected normal/fault cases, stating that it is a fresh run.

### Correct the test's description and record its changed contract

The new test does not prove a visible dot at the limb. It proves a path is visibly above the limb at predetermined neighbouring catalogue samples; the label itself is separately checked in render-input data, altitude, facing pose and occlusion. Rename “the marker is drawn there” to reflect the path assertion accurately. `labelsData` verifies the application's rendered-label input position; do not describe that alone as independent pixel verification of the final marker position.

I support this split as the corrected test purpose. The new ≥75% hit rule and bounded 3×3 footprints are an **explicit replacement acceptance criterion**, not literally the old single-pixel assertion unchanged. Preserve independent expected catalogue values, the same colour rule, geometrical/occlusion checks and marker off/altitude/shift faults. Record the sample selection/coordinate mapping and successful fractional-offset diagnostics with the final receipts. No scientific/product geometry change is implied. Keep G10/G15 tolerances and historical failures unchanged.

## R2 — Close the mixed-page expected-mode gap

The preload improves on implicit fallback: the all-hostless and wrong-server demonstrations fail. But its current per-page handler treats a page closing or navigating before confirmation as null/skipped. Its exit handler fails only when **none** of the seen pages was confirmed. It cannot infer that nothing was asserted on a skipped page.

**Independent isolated unit-level reproduction of the submitted control flow:** one page confirms the proof host; a second, hostless page closes before confirmation. The preload prints “1 of 2 page load(s) confirmed” and permits exit **0**. The reproduction uses fake Playwright surfaces to test the actual preload logic; it is not a claim of a separately executed browser reproduction.

This also matters to the supplied Animals tab receipt: it reports **81 of 82** page loads confirmed. That is useful disclosure, but not evidence that every exercised page was checked in proof mode. It does not demonstrate a product failure; it leaves a gap in the blanket expected-mode claim.

Make expected-mode confirmation part of the completion contract for each relevant page/load before its assertions can count, or track/join the outstanding checks before close/teardown/result completion. Explicitly classify genuine no-assertion navigation/setup pages by harness intent; do not infer that status merely from a closed/destroyed context. A run containing an exercised missing-host page must fail even if another page confirmed successfully.

Add a named **mixed good/hostless** negative control and a quick-close/navigate control, retaining the existing all-hostless checks. Then rerun the relevant expectation checks and affected tab suite. No need to repeat all unchanged Animals fault matrices unless the harness changes their execution. Preserve explicit proof/released modes in receipts; do not accept a mode downgrade.

## Next work boundary

Animals proof code can remain in place. Resolve R1/R2 and return a focused recheck before another UI build. In parallel, a **read-only/docs-only Earth readiness packet** is a useful next step if Chad authorizes it:

- reconcile the actual NOAA-21 backdrop selection with the stale NOAA-20 register entry and recorded credit/source mapping;
- verify the NSIDC citation presentation in the real card and Sources, distinguishing source identity/link from full citation;
- prepare the Earth state/control/meaning/credit contract and existing suite inventory for the bounded Layers/card shared-state proof;
- record expected change scope and retained current product-specific freshness/availability rules.

Static code inspection in this review finds the current sea-ice card renders “NSIDC Sea Ice Index”, retrieval state and a Details link; the full citation is in SOURCE and rendered in the Sources table. That is a useful narrowed observation, not a fresh runtime/terms determination that a full citation must sit on the card. Preserve existing credits until the source-specific disposition is recorded. No provider contact, live-feed repair or acquisition is required merely to prepare this readiness work.

Earth UI, shared header, further Signals adaptation, merge and deployment stay held. Foreground bfcache remains a gate before Signals expansion/RC. C1 remains protected, SIGNALS remainder paused/tracked, Safari/iPhone/VoiceOver and other named lifecycle cases pending. XRS: raise on/after 18 December 2026. ATAP: after 15 January 2027, draft to Chad first. Connected-exploration direction remains future planning.

## Process and timing

The shorter Animals run demonstrates reuse of the harness/environment; the reported timing is rough and overlapping. Checkpoints this round gave useful visibility. Keep this pattern: name current work, blockers, actual test count and rough remaining scope. Do not use test counts alone as proof, or turn each filing correction into a full-suite rerun.

## Suggested relay

> Bro, file GPT's review/evidence unchanged. Animals proof direction and confinement are supported, but two verification items need a focused correction before another UI build.
>
> File the final Moon `fu2` raw logs—the packet currently contains several superseded logs, including the old uncaught proof `markershift`. Preserve both batches, name the revised path-versus-marker test purpose accurately, and record the new criterion explicitly.
>
> Make expected-mode checks fail for an exercised hostless page even when another page passed; add mixed-page and quick-close controls. Return the focused receipts, reusing intact final logs rather than rerunning unnecessarily.
>
> Meanwhile, prepare Earth readiness read-only/docs-only: backdrop/register mapping, runtime NSIDC credit check, preservation contract and suite/change inventory. No Earth UI or shared-header code yet. Keep the unfinished Animals inspector/information hierarchy work tracked. No merge or deployment.

## Verification limits

Independent work checked exact candidate/main, packet Git-blob identities, 192-file production mirror, Animals module/style and gate identity, current pins/keys, syntax, attachment text reconciliation and the expectation preload's mixed-page unit control. Reviewed the host, helper/probe, preservation and suite changes, supplied renders/logs. Did not independently run browser suites, live verification, device/accessibility tests, or graphics/scientific processing. No external service or production state changed.
