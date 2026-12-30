# ME-052 · Night sky navigation preview · Independent review

30 December 2026 SAST · GPT reviewer for Chad · **REVISE** · HOLD

| Reference | Identity |
|---|---|
| night-sky-nav-preview | `2f172e1fcce33944bd49fca43b8dc7c0d92c85e1` |
| Previous preview | `a68969937c23799f95e24714a58fadd0818adc92` |
| main | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| Preview record | 10,100 B · SHA-256 `2ce1e39a2357621a3e31a6b184d4cc4cf9c60f23f3ecdabade392ea552af297a` |

Two focused checks remain. I accept the navigation design and the Animals exception. Neither finding below establishes a user-facing failure by itself. Keep the preview scoped to this work.

## R1 · Complete the accessibility comparison

In `reviews/evidence/2026-12-29-night-sky-nav-preview/`, I counted 25 completed cases in `audit-main.txt` and 54 in `audit-preview.txt`. Main ends waiting for `#menu-btn` after Night sky at 1280, closed. The old page has no Menu. The unconditional click in `phase1/nightsky-nav/audit.cjs` prevents two further valid closed cases and all 24 cases for Tides, Animals, Signals and Sources. Section 5's nine-page comparison is unsupported.

| Evidence | Why it matters |
|---|---|
| Sun, 1280, Menu open | Clean on main, one target-size finding on preview. Identify the element. |
| Night sky, 390, Menu open | Two target-size findings name the Moon and Sun tabs. The capture shows Menu overlaying tabs. Determine what is covered and whether controls are usable when exposed. |
| Earth now, 390, both states | landmark-one-main appears in the preview rows only. The missing main landmark already exists in the base markup. Explain the reporting difference separately. |
| Signals, 1280, and Sources, 390, Menu open | Three and five target-size findings respectively. Both baseline rows are missing. |

The dedicated Night sky accessibility result of 31/31 supports the Back landmark repair. It cannot settle the open-Menu findings.

**Recheck.** Run the same audit on the two exact trees. Expect 51 completed main cases plus three explicit N/A rows for the absent old Night sky Menu, and 54 completed preview cases. Fail unexpected missing buttons, duplicates, incomplete runs and errors. Show that the truncated baseline is rejected. Retain affected selectors and counts, compare matching states and assess new controls directly. For flagged tabs check coverage, hit area and keyboard focus with Menu open and after dismissal, including touch emulation. Explain harmless overlap with evidence or correct a genuine regression. Update §5 accordingly.

## R2 · Prove usable focus through the 440 px change

The lower-edge recovery is a useful improvement. In an isolated event probe of the actual `index.html` NS-NAV script, a 440 → 441 change requested nearest scrolling for the element at (60, 431) at widths 320, 667 and 720. It did nothing at 721 or with Menu open. This checks the handler's decision only. It has no visibility check on the focused reading control.

In `short.test.cjs` lines 50–54 and `engines.test.cjs` lines 33–34, a centered Ships switch can retain its ID while the measured element is elsewhere. Any positive clipped height of the element sampled 12 px from the bottom passes the reading check. Production samples 9 px from the bottom. A fragment of a container can pass even if the reader cannot see the switch. The separate open-Menu resize check at line 62 scrolls Sources into view before measuring it.

**Recheck.** At widths 320 and 667, take a visible, keyboard-focused reading switch deep in the sheet across 440 ↔ 441 in both directions. Measure immediately after layout settles, before scrolling or refocusing by script. Record visible bounds within the viewport and scroller, an unobscured hit and focus indication, then operate the switch by keyboard with controlled data. Include an edge over a card gap and check Sources in the open Menu before assistance. Separate passive reading and keyboard cases. Reject a deliberate same-ID, clipped-focus case. If the edge and a previously visible keyboard control compete, protect the control. Keep the zoom-out rotation guard.

I accept best-effort passive reading recovery for this preview. The reported six stable recrossings and up to 264 px drift over eleven varied changes measure different sequences. A 10 px gap can lose the anchor, and moving above 720 px can lose place as on main. Describe the retained element accurately. Exact line retention is unproved.

## Other decisions

- **Faults 1–3.** Reading recovery remains subject to R2. I accept the narrowed rotation guard and labelled Back navigation. The retained sky-zoom-ui summary is 351/0. The 640 × 400 zoom-out path through close and focus return is reported working. The 320 × 256 size warning is appropriate.
- **Fault 4 · Animals accepted.** At widths up to 539.98 CSS px, the 50vh cap changes from 420 to 390 px. The 240 px minimum stays. The difference is zero through 780 px high, 10 px at 800 and 30 px at 840 or taller. At 390 × 844 this recovers the reported 24 px shortfall for the journey link. A16 passes and the model, assets and viewer scripts stay unchanged. Keep this narrow exception.
- **Historical suites accepted for preview.** I counted 304 tab-order, 304 Menu-order and 184 height failures in signals-nav, accounting for all 792. Tides T1a, viewer A14/A17 and Animals A22 reflect dated file sets, header equality or old byte limits. A22 adds a cap failure within an already failing section. ME-013 combines old release gates with four 900 px Moon positions. The supplied 14,491 sampled element comparisons across seven pages and five widths show a 38 px vertical shift with unchanged dimensions and horizontal position. The old Night sky site assumptions are superseded by the focused delivery suite. Preserve historical guards.
- **Evidence limits.** Equal totals alone cannot establish identical failing assertions. The Timeline and Animals 13f comparisons rely in part on Claude's summaries. Retain concise assertion differences for those carried failures and clean results for the focused recheck. No broad rerun requested.
- **Coverage.** Engine logs support Firefox 155.0 and Playwright WebKit 26.6 at 711/0 each and WebKitGTK at 705/0. Count 27 caught fault runs as 21 Chromium cases plus two repeated across three engines. Real browser zoom, zoom-out, the full resize sequence and older suites remain Chromium-only. Emulated touch and fractional-width results do not establish device behaviour. Safari itself, physical phones and tablets, moving toolbars and screen readers remain open under ME-014. Preserve the mixed-cache horizontal scroll and existing narrow-page and desktop jump limits.
- **Workflow v1.4 practice 14 accepted.** Give Chad each message for GPT as one complete fenced copy-and-paste block, replacing the whole block when updated. The working rules and opener template agree.

## Independent scope and limits

I checked remote main and preview, the last commit's tests and records only, packet checksums, bundle ancestry and the 92 files in the changed archive against bundle objects. This was a targeted object comparison, not a full bundle restore. The filed rev 2 review matches my 8,051 B original. Master v99 matches and stays current.

All 218 pinned base files matched. The local preview differs on exactly nine HTML pages and style.css. All 11 extra local files matched the mirror, including the soil JSON. Reversing the header, script and key edits returned the original HTML on all nine pages. Tab and Menu order match. Growth totals 12,156 B. Earth now adds 648 B, the other seven shared pages 459 B each, style.css 3,390 B, and Night sky totals 9,627 B. All fit individually.

I ran the amended builder in private scratch. The 87,933 B walkthrough matches SHA-256 `e50b3fa573bd2b33d7b41d4ccfe2ae0fbf114f90862418afa67790881e457f17`. Five malformed variants failed without output. I inspected source, captures and retained results. Browser rendering, globe, zoom, touch and engine runs are Claude's. I did no independent browser suite or live run.

**HOLD.** Return a focused preview recheck on a named head when Chad directs. No release preparation, merge or deployment authorised. Rain remains preparation only, unarmed, T0 null. No readiness work, tests, alerts, monitors, temporary Worker, arming or start. ME-017 remains private and unapplied.
