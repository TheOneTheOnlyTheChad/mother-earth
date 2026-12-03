# SIGNALS section 1 — remaining R1 recheck

**Verdict: PASS for the preview at `25e67bb5b3f4f3a522926fee936a8eabd9ceb612`. The remaining R1 finding is closed.** This is an independent, focused preview review, not a release-candidate approval or permission to merge/deploy.

Reviewed 3 December 2026. Branch `signals-landsat-ui-r2`; stated integration base `b447251eef3bffbe703d8f84441633bbb28fa08f`. Comparison: `62242cd078335f61a57fc87ad36a854ca1a09b24`. GitHub branch discovery and the detached review checkout agreed on the exact new hash. The checkout remained clean. No implementation or production file was changed by GPT.

## R1 — closed

`loadView()` now checks its absolute elapsed time immediately after `paint()` of the newly loaded current view, in the same synchronous JavaScript turn. If drawing crossed the deadline, it closes the bitmap, sets that view's bitmap to null and its reason to the timeout text, and repaints the failed state. The picture and its legend are hidden. The post-draw check covers the gap left when the load timer was cleared before presentation; JavaScript does not yield a browser rendering opportunity between this draw and the check.

The existing ownership checks, cancellation and guarded drawing remain in place. The panel/table and other views remain usable; explicit reselection starts a fresh attempt. R2, R3 and C1 stay closed on the prior review's evidence and the narrow revision diff.

## Independent verification

I executed the actual fixed module, actual prior module and a deliberate mutation removing only the new post-draw guard in a deterministic Node VM harness. The harness uses a controlled clock and minimal DOM, image-decoder and canvas doubles. It advances elapsed time by 20,001 ms during the newly loaded SWIR picture's drawing, while timer callbacks cannot run. It does not rewrite the candidate module for instrumentation.

| Check | Fixed module | Old module / guard removed |
|---|---|---|
| Initial open | Pass | Pass |
| Later-view normal-draw control: ready and visible | Pass | Pass |
| Drawing crosses deadline: failed, picture/key hidden, timeout reason | Pass | Reproduced failure: ready and visible |
| Delayed timer turn cannot revive a timed-out view | Pass | Failure persists as ready |
| Timed-out bitmap closed | Pass | Bitmap remains open |
| Panel and eight-place table retained | Pass | Pass |
| Another view usable | Pass | Pass |
| Reselecting failed view performs a fresh successful fetch | Pass | Old bitmap is reused instead |
| No unhandled rejection | Pass | Pass |

**Fixed: 9/9. Old and guard-removed mutation: 5/9 each, with the same four expected failures.** These four assertions describe consequences of the one reproduced defect, not four new findings. The normal-path control passes on all three. The guard-removed mutation applies once and parses successfully; the fixed module also passes Node syntax checking.

I read the updated test block 11b (14i–l), addendum 3 and the filed five-break summary. Claude records 95/95 on the fixed module, 94/1 against the actual prior module with only 14j failing, and all five affected breaks caught. Those browser-suite results are **Claude's evidence**, not GPT reruns. Reusing the other 20 unchanged break results is appropriate. The five-break file is a summary rather than a full raw execution transcript.

I attempted the existing browser-test route. Playwright is installed, but its bundled browser is absent and the system Chromium launcher points to a missing executable (`/usr/lib/chromium/chromium`). Consequently GPT did not run the 95-case browser suite or make new browser captures in this recheck. No browser package or source data was downloaded to work around that limit. The independent VM result above is scoped accordingly: no pixel-composition, hardware-performance or real-browser rendering claim.

## Identity, integrity and bytes

The revision changes eight paths: module, HTML integrity/cache key, section tests, checklist, STATUS, preview addendum, prior GPT review and the affected-break summary. The only served changes are the small module fix and its HTML loader identity.

- Module: **24,231 B**, SHA-256 `3996622bf70f0577cd1d4c3cd1b29bc5ae7f9387995ef1caf2a9abb992d8d590`.
- Loader SHA-384 matches the actual module: `sha384-x8DAEz8/z7HmJOTNgiBhKTNmZ3ISUxL1esPNmKQvnt731L0l4mxCKgcnAB5x1quW`; cache key `202612032000`.
- `signals.html`: SHA-256 `2f593ee6f43af6620189634d991ce3edeaec6e59c3913d21ecb29a30ebbfaa1c`.
- First open independently summed: **278,392 B** = module 24,231 + natural 220,860 + reasons 8,234 + aerosol 20,578 + places 4,489. Headroom: **5,769 B** under the module cap and **21,608 B** under the first-open cap.
- All eight section assets have identical Git object identities across the two commits; local SHA-256/size pins are included in the evidence. The builder-data block is identical. I did not rerun the source builder: its implementation and inputs are unchanged, and Claude's unchanged `--check` evidence is reused.
- The filed previous GPT recheck matches SHA-256 `590ade824cbdcf55b5618da592367d17a7e3100f9f28578f160f237e0c5f567b`.

## Next boundary

No further preview fix is requested. Prepare the bounded release candidate under Chad's existing build scope: file this review unchanged with its evidence; complete the checklist's pre-RC USGS checksum recheck (L5), release-facing records and any other outstanding RC items; extend the **Animals 124-path in-force manifest**, retaining its paths, with section 1's additions and final changed served bytes; prepare a fresh pinned verifier; freeze the exact candidate and return it to GPT. Tell Chad before any source-file download; this pass does not request new source acquisition.

Re-measure and select tests for actual RC changes. Reuse unchanged evidence. An entry in an old Animals manifest alone does not justify running its whole UI suite. The existing 349/42 Animals tab result remains a disclosed baseline, not a fully passing suite.

Real phones, Safari/second engine, screen readers, real bfcache restoration, real slow-network behavior and hardware/performance measurements remain untested. Synthetic lifecycle tests do not close those gaps. No GPT live check of section 1 has occurred: it is not released. Production still requires Chad's own `Approve:` line naming the eventual exact release candidate, followed by live verification. This PASS authorizes no production action.
