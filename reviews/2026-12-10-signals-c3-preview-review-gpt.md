# SIGNALS C3 preview — independent GPT review

10 December 2026, SAST. **REVISE R1–R2.** Data/provenance direction passes. The preview is not ready for an RC; the HTML cap also remains Chad's decision. No production action is approved by this review.

## Identity and scope

- Reviewed `signals-c3-ui` at `55e11a22c964947671dba2f92f3c2a25980ffce8`, based on `cb4e0fe9086890abd90a3306d7a4bce445fb2e7b`.
- Remote main checked as `a4acc88169f36306ed45c571d3477b56d094fdb4`, with the same base as its parent. Its four changed files are Markdown tracking records; no preview payload is on main.
- Read the complete packet: preview record, module, builder, tests, signals/sources diff, SOURCE, fault log and all three screenshots. All 11 SHA256SUMS entries match. Seventeen inspected packet/reconstructed/main files match their remote Git blob IDs. The integrity helper was read separately from its exact committed raw URL.
- Reconstructed only the public payload in scratch, applied the supplied diff and reproduced the new data. All five preview served-file blobs match GitHub: `signals.html`, `sources.html`, module, data and SOURCE. The implementation mirror and production were not edited.

## Independent findings that passed

- Separate Decimal comparison: all **5,472 shown values** equal the retained source tokens; exactly both members of **12 identical month-pairs** are represented by 24 null rows, with reciprocal paired-month reasons. The result is **228 shown months**. No computed yearly strip, model values or amplitude were added.
- Builder reproduced the data at **36,969 B**, SHA-256 `606f92302fcdde9774efdb95256088c889d5c54da360fdd9944d13d954458bb2`. The supplied builder suite ran afresh in GPT's scratch export: **269 passed, 0 failed**, including its three breaks and source/export tampering controls.
- Initial-load schema/hash/size logic, final deadline check and timer ownership were reviewed. GPT's small Node VM check exercised clean navigation, step buttons, initial/resize drawing faults and immediate close/reopen timeout. Those controls behaved as expected; user-driven redraw faults exposed R1 below.
- Scientific wording keeps the unknown monthly weighting/completeness and hour-label basis visible, labels withholding as Mother Earth's exclusion, distinguishes monthly summaries from a waveform/spectrum, and qualifies hourly standard deviations. Source/licence records are consistent with the previously reviewed input. No new upstream source read or scientific acquisition was needed.
- Both C2 pins remain equal and all **165 local main payload paths** match the in-force manifest. No new full live verifier was run. Reused full live evidence remains **Claude: `manifest_ok: true`, 165/165, 05:10:35–05:11:27 SAST, 10 December**.

## R1 — user-driven redraw errors leave a ready chart with a stale readout

**Required fix, `signals-schumann-longterm.js` around `setWin`/`select`/`mark` (lines 147–170).**

Initial `build()/draw()` and ResizeObserver redraws are protected. `setWin()` and the window-crossing branch of `select()` call `draw()` without error containment; other user paths call `mark()` unprotected. An exception can occur after selection/window state changes but before the visible readout is updated.

GPT reproduced this using the unchanged module in a minimal DOM VM, by making the SVG `innerHTML` setter throw during a subsequent redraw:

1. Load at narrow width, select December 2000, then press Right across the window edge. Internal selection becomes January 2001/window 2, but the module remains **ready**, the view stays visible and the readout still reports December 2000. The exception escapes the listener.
2. Load January 1994 and click Later with the same injected redraw fault. Internal window/selection advances to January 2001; the displayed readout remains January 1994, again while marked ready.

Controls establish that the injected method is reached: the same fault during initial draw and a resize withdraws the view with `kind: draw`; clean window crossing and step-button updates succeed. These are code-level fault demonstrations, not claims of a naturally observed browser failure.

Guard every user-driven redraw/readout path so an error uses the drawing-failure withdrawal contract: clear grid/readout, leave no ready claim and retain static explanation. Add focused browser faults for a window-button redraw and a keyboard window crossing, proven to fail on `55e11a2`; cover a readout update fault as appropriate. Keep the module cap unless Chad separately changes it; comments or local refactoring can supply room without changing other sections.

## R2 — restore the eleven existing-loader message changes and correct the scope record

**Required fix in `signals.html` and the preview record.**

The supplied diff also shortens failure messages in **eleven existing loaders**: Signals Animals, solar, Landsat, infrasound, the released Schumann view, magnetic, ionosphere, spectral, gravitational waves, radio and radio astronomy. Each changes “its code could not be fetched or did not match its fingerprint” to “its code failed to load or match its fingerprint”.

These are not needed for C3 and are not disclosed in the change table. In particular, the claim that the released February load block's contents are unchanged is false for its error message. No functional defect in the replacement wording is alleged; the problem is unnecessary scope and inaccurate preservation evidence.

Restore all eleven original messages. Keep the new C3 loader's message as appropriate. Do not expand regression testing merely to justify these unrelated edits. Add a focused comparison showing the old inline loaders remain byte-identical to the frozen base, apart from any explicitly reviewed necessary change. The released `signals-schumann.js` and data can remain untouched.

## Judgement on the three requested points

### Four step buttons: keep

They are a sensible implementation of D3's touch/keyboard/readout goal and make precise inspection possible when cells are about 3.62 × 9.94 CSS px. Their events use the same bounded selection functions. Record them as an implementation refinement. The supplied screenshots show readable controls and reasons; real-device comfort and VoiceOver remain untested. They do not cure R1 by themselves.

### Static HTML cap: needs Chad's decision, using the corrected scope

| Item | Measured | Accepted cap | Result |
|---|---:|---:|---|
| Data | 36,969 B | 38,000 B | 1,031 B spare |
| Module | 13,994 B | 14,000 B | 6 B spare |
| C3 first use (module + data) | 50,963 B | 52,000 B | 1,037 B spare |
| HTML growth at reviewed head | 4,294 B | 3,500 B | 794 B over |
| HTML growth after restoring all eleven messages, with nothing else changed | **4,448 B** | 3,500 B | **948 B over** |

The eleven rewordings save 154 B. Consequently, a 4,300 B allowance would not cover the corrected C3-only change. I support keeping the qualifications, safe loader and useful controls. **My recommendation is to propose a 4,500 B static-growth cap if the revised final measurement fits it**, with no changes to the other caps. That is a recommendation for Chad, not an accepted increase. Remeasure after R1/R2; do not silently turn the test green with `CAP_HTML`.

The claim that the only alternatives are raising the cap or cutting qualification is too narrow: local markup/CSS refactoring is also possible. No need to sacrifice the agreed caveats just to preserve an estimate.

### February loading finishes hidden: acceptable disclosed asymmetry, with a bounded follow-through

I do not require reopening the released February module solely to add a close API. It exposes only `open()`, uses its own IDs/state and has its existing deadline. Hiding that block while its explicitly requested work finishes is a reasonable narrow tradeoff, given the goal of preserving its released module/data.

Record it accurately: **C3 outgoing work is cancelled; old February work may finish hidden**. Do not call it cancellation in both directions or imply that no old-view resources can finish after switching. Claude's test 11k covers late February module success while C3 is ready. Before RC, extend that focused boundary check to a delayed February data completion/failure, then return to February and verify its ready/retry state remains usable without changing C3. No broad suite or old-module redesign is requested. If actual cancellation of February becomes desired, assess that separately rather than dispatching a synthetic global pagehide to imitate a view switch.

## Small test/record corrections

- Freeze test comparisons to **`cb4e0fe9086890abd90a3306d7a4bce445fb2e7b`**, not moving `main`. The new suite currently uses `git show main:signals.html` and `git diff main` for growth/preservation. Current main's served bytes are equal, so this did not change today's measurement; an immutable base keeps later evidence meaningful.
- Correct the integrity helper's usage comments: they still name `schumann_sri.mjs`, rather than `schumann_longterm_sri.mjs`.
- The builder-test header promises changed-pair/new-pair source mutations which are not actually performed by that script. It does run the three explicit builder breaks, changed-byte and bad-export checks. Align the header with the executed coverage; no extra source mutation is necessary merely to match that description.
- Keep the UI result as **91/1**, not green, until the accepted cap and corrected implementation agree. The 23 fault headings exist and intended checks are listed; `eager-load` still aborts on its disclosed harness timeout. Some mutations also trip the near-full module cap, so retain the intended behavioural failures separately. GPT reviewed the fault log, not a fresh 23-control browser run.

## Evidence attribution, access limits and next step

Claude's fresh Chromium results are reused as filed: C3 UI 91/1, section 8 153/0, catalogue 66/0, Sources smoke 114/0, 23 controls. GPT freshly ran the builder suite and the eight VM scenarios/checks, compared source values and blob identities, and visually inspected the three supplied screenshots. GPT did not run the full C3 browser suite, measure browser latency, or perform a new UI/live smoke. Starting a new loopback server was blocked by this session's filesystem/network sandbox (`PermissionError` on bind); the browser connection itself works for remote reads. No elevated permission was requested or workaround used.

Fix R1/R2; update the record and scoped controls; return the corrected candidate and exact measured HTML-growth proposal. Chad can then decide the static cap on the concrete result. Preview/RC review and Chad's exact-candidate production approval still follow. No merge, deployment, account, download, email or unrelated cleanup was performed.

Evidence: `SIGNALS-C3-PREVIEW-REVIEW-EVIDENCE-2026-12-10.zip` contains this report, independent VM script/results, raw-value/scope/blob checks, builder-run log and a SHA-256 manifest. It contains no raw source input, paper, correspondence or private catalog.
