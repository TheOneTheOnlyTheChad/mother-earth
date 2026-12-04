# SIGNALS section 8 — independent branch-preview review

4 December 2026 · GPT · **PASS for RC preparation. No blocking revision.**

Branch `signals-schumann-ui`, frozen **`8898ac53ca29aac1c584fb2c1070eaec5169b344`**, from main `03b8e64`. All 20 changed paths in the supplied Mac review copy match the frozen Git blobs. Preview record SHA256: `a2fb1ada01b997f9c8d0c53c6cd716626ec84fff927297799f9f60355842f838`.

The preview implements Chad's D1–D9 choices: three historical Nagycenk peak-frequency panels, supplied UT labels, separate missing intervals, source-resolution readouts, static schematic and explanation, and no amplitude/model/event/long-term expansion. Sources and qualifications remain consistent with the reviewed assessment. This is a preview pass, not production approval.

## Data, delivery and static growth

Independently compared all 1,584 values/nulls with the retained three source files: every entry matches. Null indices remain 469, 470 and 475 in each mode. The final schema name adds three bytes to the assessment's draft; no number changed.

| Item | Measured raw bytes | Agreed limit |
|---|---:|---:|
| Data JSON | 9,655 | 11,000 |
| Module | 13,195 | 16,000 |
| First open, module plus data | 22,850 | 27,000 |

Data SHA256: `6ae49fab8d2e8803290b5d7726ad4538a559fbedcdb908290a5796374b00d6cd`. Module SHA256: `e3dd90041740a15dc41932becdede8d2a50f8703d5d73955ef9a0cba1b53f5f6`. The module SRI check passes. The builder enforces source size/SHA256/MD5 and its schema, rather than only reporting comparison booleans. Its focused suite passes **32/32** in my rerun, including source-tamper and gap controls.

**Static growth: I recommend accepting the disclosed increase.** `signals.html` grows from 33,912 to 42,492 B: **+8,580 B**, or **1,580 B above the 7,000 B estimate**. The estimate was separate from the lazy-load caps. The additional static wording, table and diagram preserve useful content before load and after failure. No trimming is required for this preview pass. Chad should record acceptance of this actual growth with the RC go. `sources.html` adds 4,523 B.

The historical `signals-animals-ui` 19b whole-page growth gate still fails, as disclosed. This is not a new Animals functional failure or a reason to raise that gate. Keep it attributed and carried; do not describe the shared run as universally green.

## Direct browser checks and failure controls

The in-app browser reached my local frozen preview and rendered the three panels. I checked first/end readouts, keyboard movement, a missing label at 19 February 18:30 and the valued 19:30 label between the gaps. Each rendered mode has **525 points and three continuous pieces**. At a 390-pixel viewport the document remains 390 pixels wide, with no horizontal page overflow. Navigating away and back leaves a fresh unloaded view, and Open works again. That return reloaded the page; it is not evidence of real bfcache restoration.

Local-only fault fixtures confirmed:

- An unchanged-length bad hash, re-pinned invalid value, and a chunked stream exceeding the pinned byte count all leave the view empty and hidden, preserve static content and offer no retry.
- HTTP 503 offers Try again, and a subsequent successful response loads the chart.
- A drawing exception withdraws the chart, preserves static content and offers a working retry.
- Advancing the elapsed clock past 15 seconds during the data digest prevents reveal and offers retry. This verifies the pre-reveal elapsed-time check, not real slow-network performance.

Code inspection and Claude's existing controls cover generation ownership before module activation, pending-load cancellation and late-result rejection. I reused those results instead of rerunning all break packs or unrelated suites.

**Test 12b hardening is accepted.** A missing Try again button now produces a failed assertion instead of a harness click error. It does not turn a failure into a pass. Claude's frozen evidence records the ordinary suite at **98/98**, and the corrected `draw-failure-ready` control at **96 pass / 2 fail**, without the earlier harness error. The other 24 control results remain Claude's reused evidence.

I also isolated that drawing mutation in the browser pane: with ResizeObserver disabled in both test fixtures to isolate the initial draw, swallowing the exception reports Loaded with zero chart paths and no retry; the frozen code reports Drawing failed, hides the view and offers retry. In an initial trial with normal ResizeObserver, its later redraw caught the mutation before my delayed observation; that trial alone did not distinguish the initial faulty commit. Both trials are disclosed in the evidence.

## Attribution and limits

My attempted full headless UI-suite rerun could not launch a browser: the bundled Chromium executable is absent and installed Chrome exited during headless launch (SIGABRT/EPERM). The working browser pane supplied the direct checks above. **98/98 is Claude's result, not a GPT rerun.** Shared Signals suites, the three adjacent section 2 loader controls and the remaining deliberate breaks are also Claude's frozen evidence. I inspected their definitions/results and the affected shared-file diff; I did not repeat a broad regression sweep.

One nonblocking visual detail: at 390 px, the long x-axis caption clips at the chart edge. The date ticks, source-label explanation above the chart and complete readout remain available. It can be shortened during later polish; this does not hold the preview or require another review cycle.

Real phones, Safari/another engine, a screen reader, real bfcache restoration and real slow networks remain untested. No source download, paper reread, provider correspondence, live-site verification, merge, deployment or hub change was performed. Prior paper/source evidence remains valid and attributed.

## Next step

File this review unchanged. On Chad's go, prepare the bounded RC with the planned REGISTER entry and release-manifest directory, record actual static-growth acceptance, and return the exact frozen RC for review. Reuse unchanged evidence; rerun only checks affected by RC changes or a concrete failure. Do not start Animals cleanup or extend unrelated pins. Production still requires Chad's own Approve line naming the final candidate after RC review.

Evidence clock: **10:20:35 SAST / 08:20:35 UTC, 4 December 2026**. Companion: `SIGNALS-SCHUMANN-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-04.zip` (frozen identities, builder rerun, independent source/size check, browser observations, local fault fixture and headless-launch limitation). No article image or source download is included.
