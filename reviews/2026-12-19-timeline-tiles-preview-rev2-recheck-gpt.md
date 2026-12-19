# Timeline tiles preview rev 2 — independent GPT recheck

**PASS for RC preparation at `b2ed7442b2ef8707aeee91b342a06dcad0bb3816`. R1 is resolved.** This is a focused preview recheck, not an RC review, release approval, deployment or a new design assessment. Chad's accepted D1–D10 and byte limits remain in force.

Reviewed 19 December 2026, SAST. Branch `timeline-tiles-preview`; prior preview `1ee7d2aa8d8d65ba4cc20d995c603df87dbe23d9`; remote main remains `d0185dfada57064bf80c71770af8ed38c5194d86`. Fresh `ls-remote` confirmed both current heads. Main is an ancestor of the candidate. No implementation file or remote ref was changed by GPT.

## Identity, scope and budgets

- All **53 packet payload hashes** verify. The **52 committed payload files** match exact-head Git blob identities; README is packet metadata. The separately committed nested evidence checksum list verifies **42 entries** and matches its Git blob.
- The original GPT preview review and evidence zip are filed unchanged. All **98** entries in the zip's internal checksum list verify.
- Current release pins, R4 catalogue and shared stylesheet match main. Within the 208 existing served paths only `timeline.html` and `timeline.js` change; the two additional served paths are `timeline-tiles.js` and `timeline-tiles.css`. No catalogue/Worker/hub/R2 change is introduced.
- The generated HTML region differs only in its build ID. Module BUILD, page `?v=` and generated `data-build` agree at `202612192100`. Both host SRI values match their files. GPT did not rerun the generator; Claude reports its check passing.

| File | Independently checked bytes/change | Limit | Result |
|---|---|---|---|
| timeline.js | 78,004 B; +1,143 B | ≤ +1,200 B | PASS |
| timeline.html | 74,923 B; +1,009 B outside generated region | ≤ +1,800 B | PASS |
| timeline-tiles.js | 11,671 B | ≤ 14,000 B | PASS |
| timeline-tiles.css | 3,161 B | ≤ 5,500 B | PASS |
| style.css | 92,447 B; +0 | +0 | PASS |

Identities and checks are reproduced by `check.py` and retained in `audit.json` in the review evidence. No live-site verifier was run for this undeployed preview.

## R1 — fallback ordering repaired

`applyMode()` now checks `window.ME_TL` after `place()` returns and clears the cached inline flag when the host has retired. The nested teardown/reapplication can therefore restore the released mode without the interrupted outer call subsequently reinstating inline mode. The repair retains the chosen breakpoints and the released path when no host is present.

Fresh GPT execution extracts the exact **hk, applyMode and teardown** functions and runs them on a minimal DOM model:

- **14/14 candidate cases pass:** ordinary sheet/inline/panel controls; the existing inline-hook failure control; place-before/place-after faults on open and across the four tested breakpoint transitions.
- Fault outcomes check parent/mode, role, lock/inert state, panel-open state, list visibility and observer/listener retirement in the model.
- A repair-specific mutation removes only the new reset line. It exposes **six** stale-inline failures (before/after at 1024, 1440→1024 and 1024→800). The sheet and already-non-inline cases remain passing controls.

This is independent synchronous code execution, **not a browser, CSS geometry, visual, focus or accessibility test**. Its source hashes bind it to this exact candidate. GPT did not repeat the earlier unsuccessful headless-browser startup attempt or rerun Claude's complete Playwright suite.

The committed Playwright tests now exercise `place()` itself throwing before and after movement, then assert the end state after the entire call returns. They cover entry open at 1024 and 1440→1024, 1024→800, 1024→1440 and 1024→600. The final parent/classes/role, panel or sheet state, restored lists and host removal are asserted, followed by Close, reopen, Changed-in and Back. The earlier inline-hook control is retained. This answers the review's specific coverage gap.

Claude's exact-head logs report:

| Evidence | Result / attribution |
|---|---|
| Focused suite | 317 passed, 0 failed; 116 host and 201 released assertions |
| New `place-cached-inl` mutation | 305 passed, 18 failed, with named final-mode/Close failures in cached-inline cases |
| Remaining deliberate breaks | All hit named failures; some fault runs intentionally stop after those failures |
| Main negative control | Host 0 passed / 117 failed; released 199 passed / 0 failed |
| Released suites, host off/on | Same named carried failures as rev 1; host-on adds the six old-panel assertions superseded by accepted D3(d) |

These broad browser runs are **Claude's evidence reviewed by GPT**, not new GPT browser runs. The changing host/released tag populations reflect the different paths; retagging the eight released-state/precondition checks is supported by their assertions. No claim of a fully green released regression set is made. In particular mixed-assets 7/11, travel 208/1 and finds 276/3 remain disclosed.

## Smaller review notes addressed

**Navigation targets:** the CSS now gives the new full-page, jump and back links an inline-flex 44 px minimum height, including the phone override. Claude's measurements cover all 12 widths: full-page 117×44; jump 55×44 and back 212×44 when shown. The code and committed measurements support the correction; GPT did not independently measure them in a browser.

**Retirement:** teardown disconnects its MutationObserver and removes the named capturing focusout listener. Remaining global callbacks retain their dead guards. This addresses the identified active observer/listener work; it is not a heap, power, leak-free or performance certification.

**Layout evidence:** the preview record explicitly retains §§1–7 as rev 1 history unless §0 supersedes them. Those older screenshots/layout positions are reused evidence, not fresh rev 2 geometry measurements. Keep their date/revision attribution, especially because the navigation-height adjustment changes CSS. D9(b), retained released toolbar and unresolved phone first-screen issue remain accepted qualifications, not newly fixed capabilities.

## RC gates and records

Prepare an RC from this passing code with the new served manifest/verifier and clean-export checks. The expected inventory is 210 served paths, subject to the actual manifest tooling; do not silently add unrelated served changes. Return the exact RC head and pinned identities for independent review.

Run the carried fresh-cache and old-cache reload/navigation delivery checks, including `?design=full`, and verify the changed module is actually executing. Cover relevant mismatched page/module/host combinations and fail-closed fallback. Hash/SRI agreement alone does not establish delivery. The host query keys still match the earlier private preview while the SRI values changed; attribute any old-preview-cache case accurately. No public previous host release is implied.

Real phone, Safari, screen reader, physical wheel, true browser zoom and live Pages verification remain untested here. Sun's earlier device deferral does not grant a Timeline deferral. Keep the prior limitations visible and resolve any owner decision at the appropriate release/close-out gate.

### One backlog, with concurrent specs preserved

Candidate `docs/BACKLOG.md` is 55,291 B, SHA256 `1868ea458af50e681606d71a299ab76610947a3b0bc313202d1aa87237558f40`. It contains SPEC-013, but not the later SPEC-014 disturbance and SPEC-015 stock-change intakes. This is a concurrent-record reconciliation, not a code blocker.

GPT updates **ME-045 only** in the latest reviewer master, preserving ME-010/SPEC-013/014/015, ME-020 and all unrelated rows. Claude should adopt that latest register during RC records preparation, then change only the selected row as needed. Do not replace it with the older preview copy. File this recheck and evidence unchanged and verify hashes.

**Next: RC preparation, then GPT's exact-RC review, then Chad's own exact-candidate Approve line before production.** No new owner design decision or byte departure is requested. Main and existing production remain unchanged by this review.
