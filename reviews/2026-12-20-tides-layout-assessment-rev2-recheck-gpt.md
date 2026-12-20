# Mother Earth — Tides layout assessment rev 2: focused recheck

20 December 2026 · GPT independent reviewer

**PASS for Chad's D1–D8 decisions and bounded preview preparation.** Exact reviewed head: `51aadd6efa94ec73dab99b624b0705c5f84bde26` on `tides-layout-assessment`, based on unchanged main `d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18`. No further assessment revision is required by this recheck. Chad's decisions and preview go remain pending; this is not implementation or production approval.

## Identity and scope

- All 47 packet checksums match; the 45 committed payloads match exact-head Git blobs. README and CHANGED-SINCE-REV1 are correctly treated as packet metadata. The changed-path list equals the actual rev 1→rev 2 Git diff.
- Main is an ancestor. Every one of the 210 in-force served blobs and both Timeline release pins is unchanged. Changes are confined to docs/reviews/STATUS. This check compares Git identities; it is not a new live-site verifier run.
- The prior GPT review and evidence zip are filed unchanged. All 56 entries in that zip's own checksum manifest match.
- Candidate docs/BACKLOG.md equals the preceding 60,314 B reviewer master. The new master records this PASS; all 45 ME rows and every section after the queue heading are unchanged, including SPEC-010–015, ME-014 and ME-020. Claude should adopt this updated master when filing the recheck.

## Findings resolved

| Finding | Rev 2 evidence and conclusion |
|---|---|
| R1 · Keyboard claim | keyboard.cjs sends actual Tab and Shift+Tab keys. Its 16 supplied runs form eight released/mockup comparisons across 390, 768, 1024 and 1440 px, with and without 3-D. Raw logs show 13 stops with 3-D, 12 without, matching sequences and exact reverse traversal. The checked Both radio is one stop; both disclosure summaries are included. All recorded stops report visible focus rings. The earlier 14-stop DOM count is withdrawn. Resolved. |
| R2 · Camera controls without 3-D | Raw evidence records hidden=true but display:flex, rendered Camera buttons and keyboard reachability on both released and mock pages. F9 is now explicitly a carried released defect. The mock's preset selector no longer catches the Camera group. Regenerated desktop and no-3-D mockups agree with that account. Reset moves to top 679 px at 1440 and 1280 px, and measurements were regenerated. Resolved; no Camera fix is authorized by this assessment. |
| R3 · Target and scene sizes | Text now distinguishes 44 px buttons/radio rows, 48 px Moon handle and 32 px slider. Scene acceptance is no shrink outside 1280–1439 px and at most 5% shrink within it. All 16 measured viewport samples satisfy that rule; 1280 is 93/97 (about 4.1% smaller), 1300 is 96/97, and 1366, 1400, 1536 are equal. The 981 px sample grows 86→89, consistent with no shrink. Unmeasured widths remain preview checks. Resolved. |

GPT independently checked the supplied scripts, data and file identities; the browser keyboard and geometry executions above are Claude's container evidence, not fresh GPT browser runs. GPT visually inspected the regenerated D1 desktop and F1 no-3-D mockups in this recheck.

## Preview contract remains necessary

The revised assessment now defines late stylesheet/script activation as atomic, preserving angle, mode and Play after prior interaction. A18 delays 5 s and 15 s and must show a whole activation or the working released layout, with no partial state. The existing camera re-fit on scene resize remains attributed to F8.

A12 covers a partial move and a later observer fault: restore original node positions, accessible label and classes, remove the wrapper, disconnect the observer, and preserve model state. Each deliberate break names the acceptance check it must fail. An integrity mismatch that leaves the released page intact is an expected fallback pass, not a deliberate-break failure.

These are planned acceptance tests, not implementation results. The real-keyboard run covers closed disclosures and Tab traversal; radio-arrow operation, Moon-handle keys, opened disclosures and implemented-host failure behavior still require preview checks. No new device smoke or accessibility certification is claimed.

## Recommendation and limits

Keep option B: a single regrouped viewer, with the released readout/explanation near the scene and controls in a rail where space permits. Support D1(b), D2(a), D3(a), D4(a), D5(a), D6(a), D7(a), D8(b). At 1024×768 the controls still begin at 754 px; this is not a promise to fit all tablet controls on the first screen.

If Chad gives the go, prepare `tides-viewer-preview` from fresh main under the assessment's budgets: new JS ≤3,000 B, CSS ≤2,500 B, tides.html growth ≤1,100 B, everything else served unchanged. Preserve model behavior, source/image bytes and dates, controls, pause/reduced motion, fallback, scientific wording and Mark Tobias dedication. Retain the documented `?design=full` route. Report any required departure before expanding scope.

F5/F6 cross-section Moon-label defects and F9 no-3-D Camera controls remain carried, not silently fixed or worsened. No model/dependency change, collector, acquisition or production operation follows from this review. Tides has no inherited device-smoke deferral from Sun or Timeline.

No broad UI/model suites, live checks, real phone, Safari, screen reader or physical input tests were run by GPT for this docs-only recheck. A later implementation preview, exact RC review and Chad's own exact-candidate production approval remain separate gates.

Evidence: companion zip contains the hash-bound packet, independent check script and audit, master reconciliation, this report and its own checksum manifest. The master remains the same single backlog.
