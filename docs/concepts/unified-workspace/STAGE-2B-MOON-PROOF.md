# Unified Workspace — Stage 2.b Moon proof (14 Dec 2026), for GPT's review

**Go:** Chad, 14 Dec 2026: "Once those checks pass, go with Stage 2.b Moon proof only, completing its preservation rows before coding. Return that proof and the gate receipts to GPT before proceeding further." Internal proof only. No merge, no deployment, nothing beyond Moon (no Animals, Earth or shared header).

**Branch:** `uw-stage2b-moon` (pushed; not merged). It branches from `f99814e5`, the Stage 2.a gate head.
1. `99e74b47`: the preservation contract and the expected-changed-files list, committed before any Moon code.
2. `f569931e`: the proof host and its checks.
3. `625dfb92` and `74bb991b`: fixes for defects the checks found (section 3).
4. The evidence commit that adds this report.

Every receipt below is from the final tree (`74bb991b`; `uw-moon.js` 202612142005, `uw-moon.css` 202612142012) unless marked otherwise.

**The candidate for review is `4e7e2a5c`.** It adds a one-line ledger fix to `74bb991b`: `phase1/uw/expected-keys.json` now records the stylesheet's current key. The receipts were produced with that line already in place, but `74bb991b` had not committed it. A clean checkout of `4e7e2a5c` was re-verified, with these results:
- `stamp --check`, `keys-check` and `moon-confine` pass;
- the 2.a confinement passes;
- `pins-faults` passes 34 of 34.

No served file differs between `74bb991b` and `4e7e2a5c`.

**Stage 2.a gate receipts:** these are on `uw-stage2a-proof` at `8108fe39` (`reviews/evidence/2026-12-14-unified-workspace-stage2a-gates/GATE-RECEIPTS.md`) and are returned alongside this proof.

## 1. What was built

`moon.html?uw=proof` loads a regrouped Moon page. Without `?uw=proof` the page is the released page; the only addition is one inline gate script that returns at once. The proof is built from two new files, `uw-moon.js` (9,404 B) and `uw-moon.css` (6,799 B). Both are loaded with SRI and keyed in `expected-keys.json`.

**The regrouping moves existing elements and never recreates them.** Ids, listeners and module code paths are therefore the released ones.

**At 1280 px and wider, three columns:**
- **Left:** Lighting, "Measured map — one at a time" and "Spacecraft on the globe", followed by Sites and passes (Apollo 11, laser pass).
- **Centre:** the globe, its centre reading, Turn and zoom, and "For the map shown" (read-centre, temperature variant, pole buttons).
- **Right:** legends and readings.

**768–1279 px, one column:** the globe stays first, as on the released page. Below it, in order:
1. centre reading;
2. Turn and zoom;
3. the chooser, shown in place;
4. tools;
5. sites;
6. legends and readings (the released page's order, so a pressed control never moves).

**Below 768 px:** a "Choose: …" button above the globe opens the same chooser as a modal sheet.
- Close and Escape both close it, and focus returns to the button.
- Choosing a map closes the sheet.
- The button's line names what the globe shows, for example "Height (LOLA)" or "Appearance · lit as now · LRO path".

**Section bar** (Surface · Spacecraft · Mission · Sources):
- The buttons scroll to their section and focus its heading.
- They do not use hash links and add no history entries, so Back to Earth's `history.back()` still reaches the Sky.

**Not changed:**
- All seven Moon modules and the four stylesheets that `moon.html` loads are byte-identical to the released base `b0b73a45`.
- `moon.html` with its gate block removed is byte-identical to the released file.
- No other page and no Signals file has changed since the 2.a gate tree.

All three points are checked by `phase1/uw/proof/moon-confine.mjs` (deterministic: full sha256 against `git cat-file` blobs, with no diff text) and by its fault controls MC0–MC4.

## 2. Preservation (contract rev 1.1, curated before coding)

**Contract.** `PRESERVATION-CONTRACT-MOON.md/.json` comes from a census of the released page through 22 operated states (S0–S11). It has:
- 65 control rows;
- 133 text blocks, including 79 caveats (K) and 51 credit-bearing blocks (C);
- 9 behaviour rows.

Rev 1.1 is the only revision. It keys controls without an id by name plus nearest id ancestor, so that equal-named links are no longer merged. It was recorded before the proof was assessed, and no meaning changed.

**Checker:** `moon-preserve.cjs` walks the same 22 states by operating the page as a visitor would. On phones it goes through the chooser. For every contract row in every state it checks:
- state: disabled, pressed or checked;
- whether the row is visible, or reachable through the chooser;
- whether each caveat and credit is visible.

It also checks behaviours B6a, B6b, B7 and B8, plus a new liveness row: the page must still answer.

| Run (final tree `74bb991b`) | Result |
|---|---|
| released @1280 | PASS (0 failed) |
| proof @1280 · @1000 · @390 | PASS · PASS · PASS (0 failed each) |

**Fault controls.** Each fault must fail the check. Receipts: `evidence/…/faults/`. All were rerun on the final tree.

| Fault | Caught by |
|---|---|
| observer-loop (a script loop that freezes the page) | liveness row: "page unresponsive at S2" |
| hidden-caveat (the height reading hidden) | MO-S051, MO-S052 |
| disabled-control (Lit as now disabled) | MO-C11, MO-C12 and lighting statements in many states |
| wrong-action (height button's listener lost) | MO-C11…C14 and height statements |
| hash-bar (the section bar writes `location.hash`) | MO-B8 |
| non-modal (sheet opened with `show()`) | not by preserve, by design; caught by the sheet check below |

**Phone sheet check** (`moon-sheet.cjs`; 320 and 390 px, each at 100 % and 200 % text): PASS on all four. It checks:
- the sheet is modal and focus moves inside it;
- Close is at least 44×44 px and fully visible;
- every control is at least 44 px tall;
- Tab and Shift+Tab stay inside the sheet;
- the page behind is inert;
- the last control is reachable;
- Escape closes the sheet and focus returns to the button;
- choosing a map closes the sheet, the map comes on and lighting locks.

The faults non-modal and no-focus-return fail it in every configuration.

**Globe unavailable** (globe.gl blocked; `moon-globe-fail.cjs`): PASS. The proof shows exactly the released page's control set; its only additions are the section bar and the proof banner's link.

**Globe size and overflow** (`moon-shots.cjs`): the globe is 560 px at 1280 and 1000, and 319.8 px at 390, the same as released, with no horizontal overflow at any width. Renders: `evidence/…/shots/`.

## 3. Defects the checks found in the proof, all fixed before this report

1. **Page freeze.** The chooser-label observer wrote `hidden` on every run. Writing `hidden` always sets the attribute, which the observer itself watches, so the microtasks never ended and the proof page froze on load. The released page was never affected. The fix writes only on change. The new liveness row and the observer-loop fault keep this class of defect caught.
2. **Ordering rules had no effect.** In the one-column layouts, the order rules on `.uwm-sites` and `.uwm-inspect` lost to `#moon-globe>*` on specificity, so those groups kept document order. They are now written as `#moon-globe>.class`.
3. **Globe pushed off the first screen at 768–1279 px.** The in-place chooser sat above the globe there. The globe now comes first, as on the released page, and the phone section bar stays on one row.
4. **A pressed control moved away from the pointer.** The existing suite `moon-lit` A7 caught this in proof mode, deterministically (3 of 3 runs; the clean base passed 3 of 3).
   - Cause: at 768–1279 px the legends and readings sat between the globe and the chooser. Pressing Lit as now made its reading appear above the button and pushed the button down by 189 px.
   - The same happened to Apollo 11 (52 px) and the laser pass (395 px).
   - Fix: the order at those widths is now globe, centre reading, turn and zoom, chooser, tools, sites, then legends and readings, which is the released page's order.
   - New check `moon-shift.cjs`: for every globe toggle, pressed on and off at 1000 and 1280 px, the proof's shift must not exceed the released page's (+2 px). It passes; its fault, the readings placed above, fails it.
5. **The section bar is no longer sticky.** A sticky bar would slide over the top of the globe when the page is scrolled to it. This was a precaution found while diagnosing defect 4.

These five defects are why `uw-moon.css` went through several keys; each restamp took a fresh key.

## 4. Existing suites (unchanged test files)

The suites ran in three ways, all served on `127.0.0.1:8899` (the sky suites and `moon-lit` require that port):
- **Clean base:** detached `99e74b47` worktree.
- **Proof branch, released mode:** plain `moon.html`.

The proof-forced and released-mode columns are from the final tree `74bb991b`. The clean-base column is from the detached worktree.
- **Proof branch, proof forced on:** `forced-proof-server.py` rewrites only the gate condition in the `moon.html` response, so the unchanged suites open the proof layout.

**Environment.** The source-data files the suites need were staged read-only from the Mac (`ldem_16_float.img`, the 2013 LOLA RDR orbit with its label and format), and astronomy-engine 2.1.19 was installed for the test harness. Earlier "environment" failures are therefore now real runs.

| Suite | Clean base | Released mode | Proof forced |
|---|---|---|---|
| moon-crater-ui | 51/0 | 51/0 | 51/0 |
| moon-diviner-ui | 178/0 | 178/0 | 178/0 |
| moon-globe | 67/0 | 67/0 | 67/0 |
| moon-height-ui | 120/0 | 120/0 | 120/0 |
| moon-lamp-ui | 108/0 | 108/0 | 108/0 |
| moon-lend-ui | 89/0 | 89/0 | 89/0 |
| moon-lit | 138/0 | 138/0 (an earlier run: 137/1, G10 — intermittent, below) | full run stops at E8 (below); sections A–D, F, G run separately: 104/0 |
| moon-lolapts-lifecycle | 41/41 | 41/41 | 41/41 |
| moon-lolapts-ui | 125/125 | 125/125 | 125/125 |
| moon-lro-path | 68/0 | 68/0 | stopped: see below |
| moon-lroc-ui | 78/0 | 78/0 | 77/1 (J3, placement) |
| moon-minirf-ui | 117/1 | 117/1 | 117/1 (same baseline row) |
| moon-light (mjs) | 27/0 | 27/0 | 27/0 |
| skycraft-ui | 77/0 | 77/0 | 77/0 |
| sky-zoom-ui | 351/0 | 351/0 | 351/0 |
| sky-ui | 79/0 | 79/0 | 79/0 |
| sky-moon-texture-ui | 197/0 | 197/0 | 197/0 |

### Baseline (present on the clean base)

- **minirf F** checks Sources-page wording ("included in", not "copied into"). It fails identically on the clean base. `sources.html` is untouched by the proof.
- **moon-lit G10 / G15 are intermittent pixel comparisons.** After a failed sunlight table, the check compares the "evenly lit" picture with an earlier frame. State and reason are always right; only the pixel count differs.
  - In the one interleaved series (base and branch run alternately, so both saw the same load), the proof branch in released mode failed 1 of 3 runs and the clean base failed 2 of 3.
  - **Every run of section G, all series:**
    - Proof branch, released mode: a G10/G15 failure in 5 of 9 (the final full released-mode run passed).
    - Clean base: a G10/G15 failure in 2 of 5.
  - The earlier series were not interleaved; logs are in `evidence/…/moon-lit-flake/`.
  - In released mode the proof branch serves the same module bytes; `moon.html` differs only by a gate that returns at once.
  - I classify this as a pre-existing flake. The rate difference is not established either way; GPT may want a longer interleaved series.

### Proof-mode results that need GPT's decision (test files unchanged; nothing is skipped)

- **moon-lit E8: "phone width" Earth view.**
  - What happens: at 700 px the suite clicks `#mg-earth` directly. In the proof that control lives inside the closed chooser sheet, so the click times out and the suite stops.
  - Behaviour coverage: `moon-preserve` @390 operates lighting, Earth view and lock/restore through the chooser and passes.
  - Remaining coverage: sections A–D, F and G, run separately in proof mode on the final tree, pass 104/0 (`evidence/…/moon-lit-proof/`). A7 failed there before defect 4 was fixed.
- **moon-lro-path, drag and pixel probe at 1100 px.**
  - What happens: the proof column is taller, about 150 px from the proof banner and section bar plus the in-place chooser's headings and notes, so at 1100×1400 the LRO reading falls below the screen. Clicking or focusing a control below the globe therefore scrolls the page. The suite then uses stale viewport coordinates, so its drag misses and a pixel clip falls outside the viewport.
  - What this is: an operating assumption of the test (globe still on screen), not lost behaviour. LRO path on/off and "change the time" focus are covered by preserve S9, B6b.
- **moon-lroc-ui J3.**
  - What it asserts: that the Apollo 11 toggle sits after the LRO readout and before the locator line (released DOM order).
  - What the proof does: it keeps the purpose "outside the globe controls, in its own row" (`inCtl:false`, own container), but the row now lives in "Sites and passes".
  - Status: an intended placement change. The contract's level P allows placement to change, but this suite pins placement.

**Options for these three** (I have not changed any test):
- (a) keep the suites as released-page tests and accept the preserve/sheet checks as the proof-mode equivalents;
- (b) add proof-mode variants that reach controls through the chooser and re-take coordinates after scrolling;
- (c) change the layout so these controls stay on the first screen.

## 5. Measurements (opening view, three runs per cell, `moon-measure.cjs`)

| | Requests | Bytes from this origin | loadEventEnd (median) |
|---|---|---|---|
| released @1280 | 16 | 1,270,330 | 450 ms |
| proof @1280 | 18 (+2) | 1,286,533 (+16,203) | 318 ms |
| released @390 | 16 | 1,270,329 | 312 ms |
| proof @390 | 18 (+2) | 1,286,532 (+16,203) | 300 ms |

Load times on this two-core sandbox vary from run to run by more than the proof's difference (released @1280: 356–500 ms; proof @1280: 314–390 ms), so they show no measurable cost but are not a benchmark.

The two extra requests are `uw-moon.css` and `uw-moon.js`, with nothing else added; gzipped they are about 2.1 kB and 3.7 kB. Remote imagery hosts are blocked in this sandbox in both modes alike.

**The globe starts lower in proof mode,** by about 150 px at 768 px and wider and about 225 px at 390 px. Of that, the dashed proof banner accounts for about 90 px and exists only in the proof. The section bar and the phone "Choose" button account for the rest.

## 6. Pins, keys, confinement

- `stamp --check` and `keys-check` both pass. The `moon.html` entries are `uw-moon.js` 202612142005 and `uw-moon.css` 202612142012.
- **Earlier keys** were used only in the working tree, and each restamp took a new key:
  - `uw-moon.js`: 2001;
  - `uw-moon.css`: 2002, 2003, 2004, 2006, 2007, 2008, 2009, 2010, 2011.
- **`pins-faults.sh`: 34 of 34 controls behave as expected.** These are the 2.a controls kept unchanged, plus:
  - Moon M0–M6: missing or duplicated script and stylesheet integrity, a changed byte, an extra reference, an old key in `keys-check`, and reuse of the current key;
  - Moon confinement MC0–MC4.
- The 2.a approved-files confinement (`diff-confine.mjs`) still passes on this branch.

## 7. Still tracked, not done here

- Foreground bfcache verification in a real browser, before the Signals host spreads.
- The Landsat `loader-no-pagehide` fault pattern (pre-existing; test maintenance).
- NOAA-20/21 imagery versus the register, and whether the NSIDC credit is visible on the sea-ice card, both before any Earth layout work.
- Safari, iPhone and VoiceOver passes.
- §5 6× and C5/C6.
- NOAA XRS recheck on or after 18 Dec 2026.
- ATAP follow-up only after 15 Jan 2027, drafted to Chad first.

**Held:** Stage 2.c/d (Animals, Earth, shared header), merge and deployment.
