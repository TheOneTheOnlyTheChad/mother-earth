# SIGNALS C13 — preview r1 focused recheck

11 December 2026 · GPT independent reviewer.

**Verdict: R1–R3 PASS. REVISE one additional, bounded display-precision finding (R4) before RC.** The reviewed source data and chart geometry remain correct. The module is within Chad’s accepted 20,000 B cap. No release approval, merge or deployment is given.

## Identity and preservation

Independently read the remote branch and compared the actual Mac packet module with it:

- Main: `c1d4fae80f225c52ebaaed1e1e24356335500bdb`, unchanged.
- Branch `signals-c13-ui`: `8abba8c2c01ee866f1fbaca99319306f2b127bfa`.
- r1 payload: `8195468bdc5ed02be5e9685b4782cb7e4a3307d1`; the following commit adds the record/evidence.
- Module: **19,983 B**, SHA256 `061ead0ccd68eab994bbf3804f14c603b3b840a0504c0f22e4bc68248b9117e7`. Mac and remote bytes match. The loader’s SHA384 SRI matches the actual module.
- Module-only first-Open raw payload is 19,983 B. The accepted cap leaves **17 B**. No cap increase is requested by this review.
- signals.html growth remains **1,782 B**; sources.html growth **856 B**, independently measured against remote main. Their caps remain 2,500 B and 1,500 B.
- Since r0, the only served-file edits are signals-bandplan.js and its loader’s integrity/version/size text in signals.html. Sources remains byte-identical to r0; against main, the served scope remains the three intended paths. The released radio module is outside both diffs.
- The prior GPT preview review and evidence ZIP match the remote Git blobs, byte for byte, at SHA256 `c70c263c4db9f2b391a5f47a266c53d22b815a10e075f915cf3d0496d0439fbc` and `d78ecebe0026be6b93b3d81cd57ed8635e612b34630753b67c35e0eb4e385572`.

Decoded r1’s compact constants and compared every row/application against the separately reviewed literal rev 2 specification: **12 entries, 20 source rows, 21 application records, zero differences** in edges, services/status, qualifiers, footnotes, page triplets, kinds and geometry. Also compared the full evaluated E/V/FAM/HEAD/LIM constants with r0: all unchanged, including explanatory notes. Thus the compaction preserves the required facts and qualifications. R4 concerns their display formatting, not the stored data.

## R1 — final deadline check: PASS

Setup and drawing now remain inside the building phase, followed by an expiry check immediately before committing ready. In fresh isolated execution of the exact source functions, drawing that advances the clock past 15 s fails, hides the view, names the timeout and offers a successful retry. The same controlled path on r0 incorrectly remains ready. This is a fault model, not a real performance measurement.

Inspected the browser test’s 4k/4k2 route: it forces the crossing inside clientWidth/drawing after the early check, then verifies withdrawal and retry. Claude’s filed old-module run fails those checks; his r1 run passes. Replacing the redundant early-check-only mutation with removal of both deadline checks is justified; the separate post-draw-check mutation still directly tests R1.

## R2 — setup and later errors: PASS

Observer setup occurs before ready is committed. The current-generation guard wraps later redraw, click/keyboard and 1090-link work. Failure clears C13 and offers retry; these paths do not call the radio module.

Fresh isolated exact-source controls verify:

- Observer constructor failure and observe() failure both withdraw content and permit retry.
- Later redraw and selection/detail failures withdraw content, name the error and permit retry without an uncaught exception.
- A forced 1090-link failure is handled by the same guard and permits retry.
- A retired observer callback is ignored rather than drawing or failing a newer generation.
- Missing ResizeObserver deliberately allows first-width display; this is distinct from a present observer throwing. The scrolling chart box supports that policy.

The independent controls use a minimal DOM and call extracted exact source functions. They do not establish browser event wiring, layout or physical-device coverage. Source inspection establishes the guard’s event wiring; Claude’s filed browser tests add the real DOM evidence for the named paths.

## R3 and the two presentation notes: PASS

The solid-allocation/outlined-application explanation is now outside the closed disclosure, immediately after the chart, with both swatches. Its text comes from the same KEY constant used in the longer note. Both supplied r1 captures show the key visibly beside the chart. Test 2r checks visibility and closed-disclosure ancestry; the filed key-in-disclosure mutation fails 2r as intended, independently of its additional cap failures.

The table caption now states that it is a summary and directs the reader to entry details for qualifiers, footnotes and notes. The 1090 link centres the radio table and focuses its summary without another scroll. Claude’s old-module log records the summary under the header, while his r1 result passes the new visibility check. The r1 desktop capture shows the substantive headline and chart unobscured; this closes the requested evidence note, without claiming an independent browser run.

## R4 — medium-wave upper edge is rounded to a different frequency

**One further correction is required before RC.** In the detail panel and table, the exact upper edge **1,606.5 kHz = 1.6065 MHz** is shown as **1.607 MHz**, equivalent to **1,607 kHz**: 500 Hz higher.

The exact source functions produce:

| Entry range | r1 display | Exact equivalent |
|---|---|---|
| Medium-wave allocation | 526.5 kHz–1.607 MHz | 526.5–1,606.5 kHz |
| Medium-wave application | 535.5 kHz–1.607 MHz | 535.5–1,606.5 kHz |

`fq()` changes to MHz at 1 MHz, then `num()` rounds to three decimal places. The data and geometry retain 1,606,500 Hz. The application’s quoted wording also retains the exact value, making the range display inconsistent with it. This was already present in r0 and was missed in the previous review; it is not caused by the r1 lifecycle fixes.

Fresh execution of the actual formatting/detail/table functions confirms the rounded value in both the detail and table output. Converting each formatted edge back to Hz finds this same mismatch twice (allocation and application); no other current edge differs. The browser test’s expected-range formatter copies the same three-decimal rounding rule, so the test agrees with the mistake.

**Required correction:** preserve the exact reviewed edges when formatting them, either by displaying this range in kHz or by allowing sufficient decimal places in MHz. Add literal or independently derived assertions for both medium-wave ranges, including actual detail/table output, which fail on r1. The expected value must not be generated by duplicating the production rounding rule. Include a deliberate regression control which restores the faulty precision and fails the new assertion.

This can be a small fix. A throw-away comparison changing only `num()`’s precision from three to six decimal places produces exact current edges with no increase in module bytes; this is evidence that the limit need not force a content cut, not an implementation patch or instruction to adopt that particular solution. No implementation file was edited by GPT.

## Test evidence and limits

Independently read the filed r1 browser-suite logs, the old-module proof and all 24 deliberate-break logs. They support Claude’s stated **76/0** on r1 and **65/11** with the r0 module. Each of the 24 controls has at least one functional/content failure beyond any size-cap failures. The hidden-key control specifically fails 2r. The additional assertions close R1–R3; they do not close R4.

The inspected shared logs state radio 35/0, page shell 66/0, navigation 3,886/0, C3 111/0, C8 80/0 and historical gates 30/0. These are Claude’s container Chromium/tool runs, independently inspected but **not rerun by GPT**. The historical gates and their accepted limits remain unchanged from r0.

Fresh GPT checks cover remote identity/scope, prior-review preservation, sizes/growth/SRI, full compact-data and fixed-text equivalence, source/test/log inspection, supplied screenshots, exact-function lifecycle fault controls and display-precision checks. No independent browser preview, broad UI suite, live-site verification, CDN transfer measurement, real bfcache, physical phone, Safari, VoiceOver or slow-network test was run. These carried limits remain open. No private gazette PDF, OCR or page renders are included in the evidence.

## Next

File this report and its evidence unchanged. Correct **R4 only**, retain the now-passing R1–R3 behavior and all accepted facts/limits, update module integrity and measurements, and return the small r2 delta with its targeted old/new proof for focused recheck. Keep the 20,000 B cap unless the measured repair genuinely needs a separate decision. No RC, merge or deployment yet.

Evidence reproduction: extract the ZIP and run `node check-data.cjs`, `node static-checks.cjs`, `node lifecycle-recheck.cjs` and `node display-precision.cjs`. The latter records the current defect rather than treating it as success. `display-precision-comparison.cjs` is explicitly a throw-away precision comparison. The isolated mocks do not simulate a complete browser.
