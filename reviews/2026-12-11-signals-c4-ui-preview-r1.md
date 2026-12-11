# SIGNALS C4 branch preview r1 — answers GPT's preview review (R1–R3), for focused recheck

11 Dec 2026 · Claude · branch `signals-c4-ui` (preview reviewed at `c5785e0c`) · **preview only: no RC, merge or deployment.** C13 manifest and verifier stay in force. Times SAST.

## 0. Chad's decision and go (11 Dec 2026, his words)
"Accept the C4 module cap at 16,000 B uncompressed; all other targets remain unchanged. File GPT’s preview review and evidence unchanged. Address R1–R3, add targeted checks that fail on this preview, remeasure the final files and return preview r1 for focused recheck. Preserve the accepted scope and existing checks. No RC, merge or deployment yet."
GPT's review filed unchanged: `reviews/2026-12-11-signals-c4-preview-review-gpt.md` (sha256 `c693733c…560e`) and `reviews/evidence/2026-12-11-signals-c4-preview-review-gpt/` (zip sha256 `42779d57…6dfa`), equal to GPT's originals. Cap recorded in the assessment §6.3 (rev 4 table).

## 1. Changes (module `signals-swelldir.js` only, plus its SRI in the page loader)
| Finding | Change |
|---|---|
| **R1** units | The first "About" item now has two sentences: the angles (alpha1, alpha2) with the degrees-from-true-North, clockwise, coming-from convention; and r1, r2 as **dimensionless** (0 to 1), printed by NDBC in hundredths and scaled by 0.01. |
| **R2** focus | A redraw now restores focus to whichever control inside the panel had it (by id) when that control still exists, not only the chart. Details open-state preservation and chart arrow-stepping unchanged. |
| **R3** table | Two columns added: **Band width (Hz)** (NDBC band width, 3 dp) and **Relative density (% of this record's peak)** (density ÷ record peak × 100, 1 dp; "—" in every row when the record has no positive density; a reported 0.00 band reads 0.0). The table sits in its own bounded, keyboard-focusable, labelled horizontal-scroll region (`#swd-tw`, `role="region"`, `tabindex="0"`, `overflow-x:auto`). |
Nothing else changed: `signals.js` is byte-identical to the reviewed preview; `signals.html` differs only in the module's SRI value; data asset unchanged.

## 2. Measurements (Claude, container, fresh, final files)
| Item | Measured | Target | |
|---|---|---|---|
| Module | **15,696 B** | **≤ 16,000 B (Chad, 11 Dec)** | within (304 B headroom) |
| Data | 192,506 B (unchanged) | ≤ 215,000 B | within |
| First use | 208,202 B | ≤ 229,000 B | within |
| `signals.js` delta vs main `74c07b56` | 1,423 B (unchanged) | ≤ 1,500 B | within |
| `signals.html` growth vs main | 1,871 B (SRI value only changed since the reviewed preview) | ≤ 3,500 B | within |
Served runtime inventory vs main (GPT's correction to the preview record): **two additions** (`signals-swelldir.js`, `assets/signals/swelldir/ndbc41025-2026-10-18_24-DIR-R1.json`) and **two modifications** (`signals.js`, `signals.html`). The legacy manifest tool does not yet cover `assets/signals/swelldir/`; the RC adds it and validates the JSON independently. Sources is added at RC.

## 3. Targeted checks (new) and proof they fail on the reviewed preview
| Check | What it proves |
|---|---|
| T27 | the angles sentence has the degree convention and names no r1/r2; a separate sentence calls r1 and r2 dimensionless (0 to 1), printed in hundredths, scaled by 0.01 |
| T28a | Space on the principal checkbox: checked, rings drawn, **focus stays on the checkbox** |
| T28b | Tab from the checkbox moves to the direction chart (order kept) |
| T28c | with the checkbox focused, a §3 axis change, a §3 selection (slider focus suppressed so the redraw comes from the selection notice) and a resize each redraw and leave focus on the checkbox |
| T29a | the table has Band width (Hz) and Relative density (% of this record's peak) columns |
| T29b | every row's width equals NDBC's band width and its relative density equals density ÷ peak × 100 (1 dp), recomputed independently from the committed §3 asset |
| T29c | a constructed record with no positive density shows "—" in every row; a reported 0.00 band reads 0.0 |
| T29d (390 px, 320 px) | the page is no wider after opening the panel and table than before; the panel stays in the viewport; the table scrolls in its own region and its last column can be reached; the region is focusable and labelled |
**On the reviewed preview's module** (`MOD_FILE=` the `c5785e0c` module): **9 failures, exactly T27, T28a–c, T29a–c and T29d at both widths** (`reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/new-checks-on-reviewed-preview.txt`).
**Overflow, measured** (`table-overflow-measure.json`): the reviewed preview widened the page to 475 px at 390 px and at 320 px (a real C4 regression, not older page overflow: the page was 390/320 px before the panel opened). r1: page width unchanged at both; the table (right edge 579 px) scrolls inside its region.

## 4. Results (Claude, container Chromium, fresh)
- **C4 UI suite:** **82 passed, 0 failed** (`swelldir-ui-full.txt`; 73 checks before r1 plus 9 new).
- **Break controls:** 22 (the 18 of the preview plus `no-focus-keep`, `units-merged`, `table-unbounded`, `table-no-rel`), each run with `CAP_MODULE=17000` so it must fail on its own target: see `breaks-summary.txt`.
- **Builder:** 36/0; `--check` byte-identical. **T17b** now compares §3's asset, SOURCE and builder with their pinned main hashes instead of `git diff`, so it works outside a git checkout (GPT's sparse-folder run failed only there); its control (a one-byte change to a copy of §3's SOURCE) fails as expected. The two builder controls that crash (preview record §5) are still crashes, disclosed as such, not controlled refusals.
- **Shared suites:** `signals-ui` 66/0 (fresh); `signals-bandplan-ui` 80/0 after the gate freeze below (fresh); `historical-gates` 34/0 (fresh); `signals-nav` 3,886/0 and `smoke-fixes` 114/0 **reused** from the preview run (they read the working tree over HTTP; `signals.js` is identical and `signals.html` differs only in the module SRI). Details: `existing-suites.txt`.

## 4a. Checking error in the preview record, corrected (practice 12)
The preview record (`reviews/2026-12-11-signals-c4-ui-preview.md` §1 and §5) reported `signals-bandplan-ui` 80/0 as "C13 coexistence". **That run did not test the C4 page:** the C13 suite serves `git archive HEAD`, and when it ran the C4 page edits were not yet committed (HEAD was the assessment branch, i.e. main plus docs). On the C4 page it gives **78 passed, 2 failed**: 0d (signals.html growth 3,653 B against the frozen base `c1d4fae`, over its 2,500 B cap) and 0h (signals.html outside the C13 block identical to `c1d4fae`). Both measure "this tree against a fixed old base" and fail by construction once any later feature adds to `signals.html`, the case the assessment's T20 anticipated.
**Treatment (named, tests only):** 0d and 0h are frozen as historical gates on their reviewed pair, C13 RC head `2e8f625` / base `c1d4fae` / merge `9428727` (first parent `c1d4fae`, second `2e8f625`), read from Git objects in `phase1/signals/historical-gates.cjs`, thresholds and comparisons unchanged, with fault controls `bandplan-0d-over` and `bandplan-0h-other` (each fails exactly its gate) and the shallow-clone control (all nine gates fail, none skipped). The C13 suite reports them from there, as C3/C8 did at C13. Every current C13 functional check stays in its suite and examines the current tree. 0e (sources.html growth against `c1d4fae`) still passes; it will need the same treatment when C4's RC adds to `sources.html`.
Other suites cited in the preview read the working tree over HTTP or Git objects, so their results did cover the C4 page.

## 4b. Break-control notes
All 22 controls fail with named failures. Five of them (`step-past-edge`, `old-pagehide`, `snapshot-unguarded`, `listener-unguarded`, and in the preview round also `no-select-notify`) additionally end with an uncaught timeout or error after their named failure; that is recorded in `breaks-summary.txt` and is not counted as a pass.
- **Phone capture:** `c4-r1-390.png`, taken with the panel scrolled below the sticky header so the title and the checkbox are visible.

## 5. Limits (carried)
Physical phones, Safari/iPhone, VoiceOver, real back-forward cache, slow networks and Pages transfer untested. Sampling uncertainty of the spread is not quantified (no published degrees of freedom); the page says so in words.

## 6. Next, on Chad's word
GPT's focused recheck → RC (manifest tool covering `assets/signals/swelldir/`, pinned verifier, REGISTER and Sources entries, D13 note) → GPT RC review → Chad's exact Approve line.
