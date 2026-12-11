# SIGNALS C13 — preview review and size recommendation

11 December 2026 · GPT independent reviewer. **Size recommendation: option (a), 20,000 B raw for the module and module-only first Open. Preview verdict: REVISE R1–R3 before RC.** Raising the disclosed size target does not resolve the implementation findings below. No production approval, merge or deployment is given.

## Identity and scope

GitHub independently confirms `signals-c13-ui` at `c6d810ecf48a78d2c866cdde4ace124460e85ef1`, including preview payload `2d3bcab693188b43ab121b66d30fba5e0327b41f`. Main remains `c1d4fae80f225c52ebaaed1e1e24356335500bdb`. The only served-payload changes in the remote diff are signals.html, sources.html and the new signals-bandplan.js; remaining changes are C13 assessment/review/evidence and affected tests/tooling. The released signals-radio.js is absent from that diff.

The Mac module matches its remote Git blob (`39b888ea02449e7e9d2f4a1f10d6648061538532`): **19,505 B**, SHA256 `223d37d2ab89e765e576bacafb89ac3c98c6e39e309a858e8b8f6402c82cc16b`. Independently measured growth: signals.html **1,782 B**, sources.html **856 B**, both within their agreed limits. The reviewed HTML pins this module with SRI.

## Size decision

I recommend **20,000 B for both C13's raw module and module-only first-Open payload**, with the other limits unchanged. This is an appropriate bounded target for the measured feature, not a general cap increase for Signals.

Independently measured the data block at **5,639 B**, fixed family/headline/limitation text at **1,436 B**, CSS at **1,000 B**, and the whole module at 19,505 B. The data representation has already been materially compacted while preserving its logical fields. The remaining code provides the chart, list, chooser, detail panel, table, links and lifecycle. I found no reason to delete required source facts or qualifications to force the earlier estimate.

Local gzip level 9 produces **8,166 B**. That is an environment-specific compression measurement, not an observed CDN/browser transfer. Use uncompressed bytes for the accepted caps and integrity records. The first Open should still make only the one module request, with no provider or hub request.

Claude reports a minifier produces 16,208 B. I did not rerun it. It would still exceed both old targets and introduce a new build pattern for a relatively small saving. A manual compaction pass also risks consuming review effort for little practical benefit. Keep the current readable source approach; any site-wide build/minification strategy can be considered in the separately selected whole-site programme.

At the current bytes, 20,000 B leaves **495 B**. Measure again after the fixes. Preserve necessary content and error handling; if the repaired version cannot fit, report its actual size for a bounded decision. The future workspace draft is not authorization to widen or redesign C13 now.

## Data and historical-gate checks

Decoded the preview's actual compact V/E constants and compared them with the independently reviewed rev 2 literal specification. **All twenty source rows and twenty-one application records match** in edges, services/status, qualifiers, footnotes, page triplets, application kind and geometry. E7 remains a point; application gaps and crossing extents are preserved. Labels and explanatory-note paraphrases were separately read. No new source download was needed.

The radio, C3 and C8 growth-gate freeze is appropriate in principle: those historical changes should retain their exact reviewed candidate/base pairs rather than fail because a later feature adds page content. The inspected code retains the old limits and adds pair/ancestor proof. The separate C13 growth checks remain current. Claude's 30/0 proof-suite result and reported affected-suite results remain attributed to him; GPT did not rerun those suites.

## R1 — deadline can be crossed during synchronous drawing and still succeed

`open()` checks `left()` before appending content and calling `draw()`. It then draws, clears the timer and marks the view ready without another deadline check. If synchronous drawing crosses the deadline, the expired timer cannot run until the JavaScript stack returns; clearing it first allows an over-deadline success.

Fresh isolated execution of the exact lifecycle/open source functions with controlled draw duration proves the path: a draw that advances the clock to **16,001 ms** still returns **ready**, leaves content visible and reports “Shown”. A throw-away comparison adding a post-draw expiry check produces **failed**, withdraws content and offers Try again. This is a control-model reproduction, not a claim that ordinary drawing currently takes sixteen seconds.

Fix: include all initial construction/drawing/setup in the shared deadline and verify expiry immediately before committing success. Add a meaningful test which crosses the deadline inside drawing/commit work after the existing check. Existing test 4f delays the requestAnimationFrame callback before that check; it does not exercise this later route. Prove the new check fails on this preview and passes on the repaired version.

## R2 — construction or interaction errors can leave a false ready state

The module sets `S.state = 'ready'` before constructing/observing the ResizeObserver. A subsequent exception reaches the catch block, but `alive()` requires state building, so the catch returns without failure handling. The chart remains labelled Shown. In addition, the observer calls `draw()` directly and the click/selection path calls `select()` directly; subsequent draw/detail exceptions escape without withdrawing invalid content or offering retry.

Fresh isolated exact-function controls reproduce:

- an observer-construction exception after ready is silently swallowed, with the view still ready;
- a forced resize-draw exception escapes, with the view still ready;
- a forced detail-construction exception escapes, with the view still ready and the selection already changed.

These are controlled fault cases, not observations of ordinary user actions crashing. They demonstrate gaps in the promised failure behavior and tests.

Fix: order initial setup and the success commit so errors cannot bypass failure handling; guard current-generation post-load redraw and selection/detail work too. A failure should retire only C13's current work, withdraw its invalid view, give a truthful message and a functioning retry, without touching radio or other modules. Handle missing/failed observer setup deliberately. Add separate controls for the late setup, redraw and selection paths, with assertions on state, visibility, prompt status and retry, not merely the absence of an uncaught exception.

## R3 — the allocation/application key is not visible with the chart

The always-visible caption explains the narrow-band caret and the 1090 marker, but not what filled allocation bars and outlined application bars mean. That explanation exists only in LIM[0], inside a default-closed disclosure. The supplied screenshots show the disclosure closed. This hides an essential distinction for reading the graph.

Move a concise allocation/application key next to the chart, visible whenever it is shown. Reuse the existing wording rather than duplicating it. Keep the longer interpretation in the disclosure. Update the test to assert that the key is visibly rendered outside closed disclosures; checking textContent alone is insufficient. This is part of C13's existing honest-reference contract, not the future whole-site redesign.

## Presentation notes and recheck scope

- The table contains range and service/status summaries; qualifiers and footnotes are in selected details. Clarify that relationship in its caption/access route, or include the missing fields in the table if it is intended as the complete alternative. Do not imply the summary alone is a complete regulatory statement.
- The supplied 1280 px screenshot has the fixed site header over part of the headline. It does not establish an unobscured desktop reading experience. Supply a normal unobscured viewport capture at recheck and check the actual link/focus scroll behavior; I did not independently reproduce a header-overlap bug.
- The supplied 390 px capture demonstrates the long list/detail layout and visible tick choices. It is not evidence of physical-phone, Safari or assistive-technology coverage.

**Evidence attribution and limits:** fresh GPT work comprises remote identity/scope, size/growth and local compression measurements, compact-data equivalence, source/test/gate inspection, provided-screenshot inspection and isolated exact-function lifecycle fault controls. No independent real-browser preview run, broad UI suite, CDN performance measurement, physical-phone, Safari, VoiceOver or real bfcache check was performed. Claude's reported 64/0 with cap overrides, nineteen caught controls and shared-suite results are his evidence; the findings identify additional cases they do not establish.

The evidence package includes the exact reviewed module, reviewed literal data, independent checking scripts/results and identity/size records. It excludes the private gazette PDF/OCR/renders and supplied screenshots. Run `node check-data.cjs` and `node lifecycle-controls.cjs` in the extracted package to reproduce the scoped checks with built-in Node facilities.

**Next:** file this review and evidence unchanged; record Chad's cap decision; fix R1–R3 with checks that fail on the old payload; return a measured preview r1 for focused recheck. Keep all other caps, source qualifications and the released radio payload protected. No RC or production step before the preview recheck passes.
