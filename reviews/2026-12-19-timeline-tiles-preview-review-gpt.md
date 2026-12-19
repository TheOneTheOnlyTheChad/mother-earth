# Timeline tiles preview — independent GPT review

**REVISE before RC preparation. One blocking finding: R1, placement-hook failure can undo its own fallback.** Keep the agreed layout; this is a bounded error-path repair on the existing preview branch, not another design assessment.

Reviewed: `timeline-tiles-preview` at **1ee7d2aa8d8d65ba4cc20d995c603df87dbe23d9**, based on main **d0185dfada57064bf80c71770af8ed38c5194d86**. Date: 19 December 2026, SAST. Chad's D1–D10 decisions and preview instruction are recorded in the candidate. No merge or deployment is authorised by this review.

## Exact identity and scope

- Remote main and preview matched those heads. Main is an ancestor of the preview.
- All **81 packet files** match their SHA256 list. All **80 committed payload files** also match their Git blob identities; the README is packet metadata. This includes the source, test, measurements, logs and 23 screenshots.
- Across the current 208-path served manifest, only **timeline.html and timeline.js** change. The only additional served files are **timeline-tiles.js and timeline-tiles.css**. Current release pins, shared stylesheet and R4 catalogue are unchanged. All other changed paths are the expected documentation/review evidence and the focused test.
- In the generated HTML region, the only change is the build ID. Catalogue SHA remains **74b1f8b165283b98023876fbd9e64b876bea17030973bfbc4ebea5f3ec8900ca**.
- Both new host SRI values match their actual files. File sizes independently match the record: host JS **11,514 B**, CSS **3,007 B**, page **+1,009 B**, module **+998 B**, shared CSS **+0**. All agreed caps hold.
- GPT's rev 2 recheck and evidence zip are filed byte-identically to the originals. All **28** entries in that zip's own checksum list verify.

The audit is reproduced by `reviewer/2026-12-19-timeline-tiles-preview-review/check.py`; detailed identities are in `audit.json`. These are Git/file checks, not a new live-site verifier or a rerun of Claude's builder.

## R1 — a later hook failure leaves the retired inline layout active

Affected code: **timeline.js:96–106**, with the catch at **85–86** and host teardown in **timeline-tiles.js:85–95**.

`applyMode()` saves `inl = true` after a successful inline hook, then calls `place()`. If `place()` throws, `hk()` retires the host and calls its fallback. Teardown calls `MeTimeline.reapply()` with no host, which correctly restores the released panel. But control then returns to the original, interrupted `applyMode()` call. That call still holds `inl = true`: it removes `tlpanel`, reinstates `tlinline` and clears `body.dopen`.

The final state is therefore inconsistent: **ME_TL cleared, host nodes gone, detail under BODY, but detail marked tlinline and no panel margin**. The host stylesheet no longer supplies an active `body.tv-on` inline rule, and the released `.tlpanel` geometry is not selected. A subsequent resize may repair it; the fallback must already be correct without needing another action.

The existing K11 test throws from **inline()**, before the saved mode becomes true. It demonstrates that earlier failure path, not a failure of **place()** itself. The test comment “fault while placing” should be made precise.

### Independent reproduction and its limits

`fallback-order-probe.cjs` extracts and executes the exact candidate **hk, applyMode and teardown** functions against a minimal DOM model. It retains the candidate source hashes. Results in `fallback-order-results.json`:

| Case | Required end state | Result |
|---|---|---|
| No fault | Active inline entry | PASS control |
| inline() throws | Released panel after teardown | PASS control |
| place() throws before moving | Released panel after teardown | **FAIL: tlinline, no dopen** |
| place() performs its move, then throws | Released panel after teardown | **FAIL: tlinline, no dopen** |

This is fresh functional execution of the synchronous ordering, **not a browser/CSS/visual reproduction**. The source sequence explains both results directly. An attempted isolated native headless Chrome run did not expose a DevTools endpoint within its startup deadline, so it produced no page assertions and is not counted as browser coverage. The attempt and cleanup are recorded separately; this is not a claim that every browser surface is unavailable.

### Required repair and evidence

Prevent an interrupted mode application from overwriting the released state after a hook tears the host down. Re-evaluate or stop using the cached host mode after that failure; choose the smallest readable repair within the existing limits. Do not change the scientific data or the chosen breakpoints.

Extend the real Playwright fault checks to throw from **place itself**, both before and after its normal placement operation, with an inline entry open. Include a cross-breakpoint placement/resize path. Assert the final parent, mode classes, role, panel margin, inert/lock state, full list restoration and removal of host nodes after the entire call has returned. Then exercise Close/Back and Changed-in on the released path. Keep the inline-throw control and a deliberate break that specifically catches the new repair.

Return a revised exact head, byte measurements and focused/fault/regression evidence proportionate to the change. Do not call this fixed solely because teardown was reached or because the hooks were cleared.

## Assessment of the rest

The built direction follows the accepted design: one wide axis, four list tiles, inline entries above the list at 721–1199, panel from 1200 and modal sheet through 720. In the three supplied frames inspected visually (**390-initial**, **1024-tile-while-open**, **1440-initial-full**), source/coverage information stays with the axis and the inline list remains readable below its entry. The other supplied frames were identity-checked; I do not claim visual inspection of all 23.

The three disclosed implementation refinements are reasonable:

- Saving the selected list into newly created module history entries preserves the intended return context.
- A list switch while an entry/change step is current can retain that step's URL, while merging only tile state. This protects reload and direct-link semantics.
- The one-tick Chrome focus rescue is a bounded implementation choice with an explicit other-engine limitation. Its broader browser behaviour is untested and remains so.

**D9(b)** is already authorised by the accepted decision: when measured compaction gives no benefit, keep the released toolbar. No extra byte departure or design approval is needed for that fallback. Keep the disclosed **29–80 px lower explorer** and unresolved first-phone-screen limitation visible; this release must not be described as fixing those issues.

## Evidence attribution and follow-up notes

Claude's hash-bound logs report **237/0** (86 host, 151 released assertions), **14 deliberate breaks** hitting named checks, and the main negative control **101 host failures / 147 released passes**. Those are Claude's runs; GPT has not rerun the full suite or all breaks. The test counts differ between candidate and negative-control paths, so retain the actual tagged counts rather than implying one fixed assertion population.

The released-suite table retains carried failures: e.g. mixed-assets **7/11**, travel **208/1** and finds **275/4 on main versus 276/3** under the build-key comparison. Host-off agrees apart from the explained main-versus-main key artefact; host-on adds the six old-panel layout assertions expected under D3(d). Do not relabel all suites as clean. No unrelated repair is requested here.

Carry these bounded checks into the revision/RC record:

1. **New navigation targets:** K15 measures toolbar controls and tiles, but not the new Lists, Back-to-timeline and All-on-one-page links. Their CSS uses text-link sizing without an explicit 44 px target. Measure the new links against the assessment's target-size contract at phone widths and correct any shortfall; do not shrink text or claim a real-device pass. This is not an independently measured browser failure in this review.
2. **Cache delivery at RC:** verify fresh load and an old-cache reload/navigation deliver the changed timeline.js as well as the host pair. Include `?design=full`. SRI on the new host files alone is not evidence that the altered module was delivered. Current preview hash/SRI checks passed; the fresh/old-cache RC evidence is still future work.
3. **Teardown retention:** when touching fallback, check that host observers/listeners do not keep doing work after retirement. In particular the MutationObserver and focusout listener are retained in the current code. This review makes no heap-growth or measured performance claim.

## Single backlog reconciliation and next gate

Claude used the master current when his preview began. His candidate backlog matches that pre-soil master except for ME-045. The concurrent **SPEC-013 soil-stock refresh in ME-010** is newer and must be preserved when syncing; it is not a second queue or an implementation selection.

GPT updates **ME-045** in the latest master with this REVISE and leaves ME-010/SPEC-013 and every unrelated row intact. Claude should read that latest master, file this review/evidence unchanged, apply the bounded R1 repair on the same preview branch, record the new checks and return for recheck. No new assessment round or owner design decision is requested. If a cap actually must change, report the measured departure first.

Main, production pins, catalogue, hub/R2, Sun, Moon, SIGNALS, blocked C1/B and paused Unified Workspace remain unchanged. Real phone, Safari, screen reader, physical wheel and true browser zoom remain untested; Sun's earlier deferral is not a new Timeline device-test decision. **Hold RC preparation, merge and deployment pending this preview recheck.**
