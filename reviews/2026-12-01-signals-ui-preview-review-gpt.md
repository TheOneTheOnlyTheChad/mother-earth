# SIGNALS section 3 branch preview — independent review
1 December 2026 · GPT

**REVISE — two loading/failure-state defects reproduced. The normal scientific display and builder checks are sound, but this preview is not yet cleared to advance to a release candidate.** No release action is authorised.

Candidate: `signals-ui` at `3700b8117abace289a088b110bf1b1f6bd22dfd9`; code freeze `132e33a`; base main `c05744cdac7b9abb2f9595491a33dc7f44aea196`.

## Actual review evidence

All **19 packet checksum entries** pass. Retrieved the named Git branch. The supplied Signals HTML, JS, CSS, builder and builder tests equal their Git blobs and are unchanged from the stated code freeze. Read the actual loader/rendering code, strict builder, test harness, packet, metadata and relevant detailed logs.

Exported the committed 79,960-byte asset and independently reran the builder suite on the retained source: **33 passed, 0 failed**, with all 11 refusal mutations reported applied. No new source download.

Inspected the supplied narrow and period screenshots and opened the frozen page in local desktop Chrome. Normal loading shows 4.9 m and 12.9 s at 19 October 19:10 UTC. Period mode retains m²/Hz and explains it. Keyboard Home, PageUp twice and 28 right-arrow steps reaches 20 October 14:10 UTC, announces no record and shows Missing rather than an invented zero.

I did not rerun the full browser/nav/regression sweep or conduct a real-phone, Safari, screen-reader or performance measurement. Supplied performance numbers remain Claude's container measurements, not results from this independent review.

Two independent Node VM reproductions exercised the actual loader with a minimal DOM harness. These are logic tests, not full-browser failure reproductions:
- Deadline harness: only shorten the 20 s constant to 20 ms; fetch/body resolve immediately with the actual committed asset; delay the real SHA256 result 100 ms. At 45 ms state is failed and view hidden; at 200 ms state is ready, view visible and load button hidden.
- Metadata harness: change only source.station to null, re-pin those test bytes as the supplied malformed-asset tests do, and use the real digest. Result: ready, visible view and hidden load button despite the record-card render exception.

## Required corrections

### R1 — Deadline expiry does not invalidate late preparation

In `load()`, the timeout calls `ctl.abort(); fail(token,...)`, but does not invalidate the generation or prevent the later commit. After the body, `hex(buf)` is asynchronous. If the deadline fires during that digest, the token still matches; validation continues and the page subsequently sets ready and reveals the observation. The caught-error state check does not guard this successful late path.

The supplied “late-wins” break only exercises a delayed response/body. It does not prove the advertised deadline across hash/parse/preparation.

**Fix:** make expiry and cancellation terminal for that load; check token, loading state and abort status after asynchronous preparation and before commit. Use an absolute elapsed-time deadline check immediately before committing so synchronous parsing/validation that runs across the deadline cannot beat a delayed timer callback. A stale completion must not change status, button or view belonging to a newer retry.

**Evidence:** retain the slow-body case; add delayed digest, expiry before commit, and retry while an earlier preparation is unresolved. Restore this old fault as a mutation and require failure at the corresponding late-preparation assertion. Keep the timing deadline scoped as promised; no need for a new feature.

### R2 — Render/metadata failure is swallowed after ready is set

Validation checks source.id, but not the metadata fields immediately consumed by `renderCard()`. A matching-pin asset with source.station=null passes it. The loader then sets ready, shows the panel and hides the load button. `renderCard()` throws; the catch returns because the state is no longer loading. The result is a partial ready view without a working retry, rather than the promised clean failure.

A correctly pinned current asset avoids this particular malformed input, but the required shape-validation/failure contract and the supplied matching-pin malformed tests explicitly cover such cases.

**Fix:** validate the required record-card fields/types and the exact supported band grid/unit; ensure exceptions during initial presentation cannot leave a ready partial panel. Separate preparation from commitment or roll back cleanly on presentation failure. An aborted/superseded load must still leave newer work alone.

**Evidence:** add a matching-pin missing/null station or required metadata case, and an injected initial-render exception; require failed state, hidden/cleared charts, explanatory status, enabled visible retry and no unhandled error. Also check a uniformly shifted contiguous band grid: contiguity alone is not the declared WPM grid, while drawing uses fixed F0/F1. The current asset is correct; this is defensive validation for the advertised malformed-input handling.

## Judgement on the supplied exceptions

### Animals pins — acceptable preview debt, mandatory RC gate

The 27 byte-comparison failures are consistent with the declared shared-header change. They are not a passing regression suite and must be corrected through narrow, independently reviewed allowances/baselines before RC clearance. Keep the parked Animals feature branches intact. Include scope checks and deliberate mutations so new navigation allowances do not mask unrelated Sun, Moon, Tides, Timeline or Sources edits.

The historical six-tab Tides navigation suite is superseded for this new seven-tab scope; retain its closed record rather than presenting its expected failures as current feature failures.

### Mixed old stylesheet — recorded compatibility limit

A new, never-used stylesheet query key is a reasonable mitigation against ordinary browser caching returning the old stylesheet for the new page. A test that deliberately supplies the old CSS despite that key tests an unsupported mixed-version combination.

This is not a new preview blocker by itself. Keep the failure disclosed, verify the new CSS key on every affected page and use the new pinned live manifest after release. Do not describe cache-key mitigation as proof that arbitrary intermediaries, interrupted deployments or forced asset mixes can never produce old CSS. The RC should show the exact test case and whether it deliberately overrides the requested version.

### Parallel-load failure — cause unproven

The failed log does not retain a reason. Nine concurrent browsers are context, not proof of cause. It is fair to say the failure did not recur in the serial runs; it is not established that concurrency alone caused it. Keep the old log, improve diagnostic output, and run the corrected final UI/failure lanes serially on the exact freeze. The confirmed R1/R2 defects must not be classified as flakiness.

### Small header text and cost

10 px navigation at 320–340 px is disclosed and has desktop width coverage, not proven real-device readability. Carry that limitation into RC acceptance. The screenshot's fixed-header overlay on the chart crop is not by itself evidence of a new layout defect.

The own-page total 36,350 B and optional asset 79,960 B fit the stated budgets. Initial transfer also includes the **91,317 B shared stylesheet**; it should not be described as a 36 KB total initial load. The shared stylesheet's 1,164-byte addition affects all pages. Keep measured localhost/container timings separate from network and phone performance.

## Other observations and next step

The normal display preserves all twelve catalogue names and 12A/12B, one on-demand data request, source metadata, the visible missing slot, reported zero, the chosen density units and fixed spectrogram colours. The strict builder and source provenance remain good foundations.

`window.__signals = S` exposes mutable state; its “read-only window for tests” comment is inaccurate. Correct the comment or expose a read-only snapshot interface. This is a small maintenance note, not a release blocker by itself.

Sources, REGISTER, the final served manifest/verifier and Animals pin maintenance remain explicitly unbuilt RC work. They must be reviewed at that stage; this review does not waive them.

**Next: fix R1 and R2 on the branch, add their targeted tests/mutations, rerun the affected UI lanes on a clean frozen tree and return the bounded recheck packet. No new scientific acquisition or broad unrelated test sweep is required for this correction.**

