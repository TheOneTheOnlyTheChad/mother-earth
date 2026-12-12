# SIGNALS C5 branch preview — independent GPT review

12 December 2026 (SAST). **Verdict: REVISE — two focused fixes before RC.** The normal comparison view works; §6 byte identity, P2’s reduced reopen traffic, T1’s historical-gate treatment and the completed reproduction evidence are supported as qualified below. P1’s 18,000-B module cap is recommended to Chad, not recorded as owner-approved by this review.

## Reviewed identity

- Branch `signals-c5-build`, head **`c99790c64f4bf1c8aa2d28c1d5dc4327c2c41fd7`**; code commit `bfc7d1a6`; from acquisition head `ac1e1dee5a2ee8f8dcbfd43a3cef819161dc1dc4`.
- Remote main remains `9cb17b1bd8ba563cc15d6936be70e4741d397068`; candidate/main independently checked.
- Packet ZIP: 93,331 B, sha256 **`fc17e7cf382e4ff7b53e0f57fa8e7d358a023da666c1b239254e18e8b4ccb611`**. Archive integrity passes; packet evidence equals Git and its SHA256SUMS pass.
- Review record: `reviews/2026-12-12-signals-c5-preview.md`.

## Requested confirmations

| Item | Result |
|---|---|
| First-open payload | Four files total **76,656 B**: module 17,455; SUR 28,800; MBAR 28,800; JSON 1,601. Below 78,800 B. File sums, pins, SRI, source and VM behavior checked; Claude’s browser suite measures the network inventory. |
| One 20-second deadline | Correct absolute-click structure in loader and module, including checks before and after preparation. Independent simulated preparation overrun fails without reveal. R1 below concerns controller identity across repeated module execution, which the normal deadline tests do not cover. |
| §6 preserved | Parent module and all six SUR derivatives byte-identical to main; parent SRI/cache key checks pass. All old SOURCE values remain unchanged; additions are the MBAR input pins and block. Existing first-open module/data assets preserved, while HTML necessarily changes. |
| P2 reopen traffic | Accept the adjustment: first use four requests /76,656 B; reopen reuses loaded code and fetches/hashes three data files /59,201 B. No reason to refetch the module merely to force a count of four. Update assessment, records and button/status wording so “four files” is explicitly first use, not a false description of reopen. Retry traffic stays separately accounted. |
| T1 historical C4 gates | Accept `ec8c2f8807647dbb405eb200e4c05bd1a412dd15` over `74c07b56fbecb54d74a8c0238d0ee8e4ae56898c`. Growth is **1,871 B**, cap 3,500 unchanged. Original strip comparison preserved. Candidate is an ancestor of RC head `b6af5058`, with identical signals.html; release record identifies the approved served candidate. Independent historical harness **44/0**, including missing-history and fault controls. |
| Reproduction v2 | Completed at the evidence level: every one of the 12 published top-level science groups equals the original JSON, excluding run/environment. Script now contains bin-loop, record, response, SUR/served-MBAR identity and published-output checks. Its fresh execution remains Claude’s run; I did not run ObsPy here. |

## R1 — Make module initialization idempotent across late duplicate execution

**Priority: high.** `signals-seismic-compare.js` always allocates a new closure/state, adds listeners and replaces `window.__sgSeismicCompare` and its state export when evaluated. There is no one-controller guard.

The loader correctly removes callbacks and attempts to retire a script on timeout/leave. That does not make repeated evaluation safe when an old dynamic script finishes after a replacement load. The code’s own late-script contract assumes such completion must be harmless. Current tests cover a single late module, not overlap between two module instances.

I executed the **unmodified** module in an independent minimal-DOM VM probe:

1. Open A and hold its three hash completions.
2. Evaluate the module again (late/duplicate evaluation B).
3. Close via the current exported controller B: view is hidden and state idle.
4. Release A’s hashes: **the old A load reveals the view after Close**, while the current exported B state still says idle.

A second probe starts with a ready A view: reevaluation replaces its exported ready state with idle while leaving the view shown. These are controller-identity failures, not merely cosmetic counters.

**Fix:** ensure one live comparison controller per page. Repeated module execution must return before creating state/listeners or replacing exports; preserve the existing controller. Keep per-load generation/deadline checks. An equivalent explicit single-registration design is fine.

Add a targeted test for late old-module evaluation during a replacement load, held hashes, Close/pagehide, and subsequent reopen. Require that the controller is not replaced, no retired completion can reveal, and reopen has one working handler/controller. Also test reevaluation when ready. This should fail on the reviewed code. My probes model evaluation overlap; I did not force that network race in Chrome.

## R2 — Subtract trigger times before rounding

**Priority: medium (records/science calculation).** Builder `assoc()` rounds each relative trigger timestamp to three decimals, then `cross` subtracts those rounded values. SOURCE and its builder test therefore encode **240.38 s**, while the acquisition and completed reproducer correctly give **240.37 s**.

From the retained full timestamps:

`01:28:52.919536 − 01:24:52.544538 = 240.374998 s → 240.37 s`.

Subtract the full-precision timestamps/offsets first, round only the reported difference, and change the fixture expectation. This does not require source acquisition or a change to the served waveform. Retain full-precision prediction values in provenance if claiming they are preserved; the served comparison marks themselves are rounded to centiseconds, which is fine for this display. Update affected SOURCE pins/byte measures and evidence consistently.

## P1 and remaining preparation

I recommend accepting **module ≤18,000 B**, while retaining the aggregate **≤78,800-B** first-use cap. Current module exceeds the 14,000-B planning cap by 3,455 B; the existing test uses the proposed 18,000 B, so its pass is not proof that the original module cap was met. Chad owns acceptance of that exception. Re-measure after the fixes; do not spend aggregate headroom without checking the total.

P2 is an acceptable implementation refinement, subject to consistent user-facing wording and records. T1 need not be split out: it preserves reviewed historical assertions and retains the current functional checks. It does not create a budget for future page growth. The existing C4 principal-checkbox reset and commit-message slip remain carried, untouched.

The acquisition and R5 PASS reviews are now filed unchanged. No further assessment or acquisition cycle is requested. Return a focused preview recheck for R1/R2, P2 wording, revised byte totals and relevant affected checks before RC work.

## Fresh GPT checks and coverage limits

- Exact remote identities; packet/evidence identities; original §6 asset and SOURCE preservation; file sizes and SRI checks.
- Independent VM probes: baseline, three-data-file reopen, deadline during drawing preparation, repeated-evaluation state replacement and stale reveal after Close. Probe script/results are included.
- Native Chrome local smoke on the exact worktree: comparison loaded without opening parent; both plots/labels/table present; End-key bin readout; own-scale toggle with explicit warning; Close/reopen succeeded and restored shared scale. Temporary tab closed and local server stopped. No screenshot artifact retained.
- Fresh historical harness: **44 passed, 0 failed**. Separate new-gate probes: baseline 0g/0j pass; over-cap control gives 3,501 B and only 0g fails; outside-panel mutation only 0j fails. A gate runner returns result objects, so these direct probes have process exit 0; the failing assertion is in the result, as expected.
- Independent JSON comparison: all 12 reproduced science groups match the original. No independent NumPy/ObsPy/TauP processing run. No Playwright UI suite rerun (dependency unavailable); Claude’s 76/0 and 26-break sweep remain attributed to him.

No provider data request, account use, email, merge, deployment, live verifier, physical-phone, Safari or screen-reader test was performed. C1 and its public gates remain untouched. Main’s existing unrelated failures remain carried as disclosed; this review does not certify them or widen scope to repair them.
