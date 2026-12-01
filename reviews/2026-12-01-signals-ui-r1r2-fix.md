# SIGNALS section 3 preview: R1/R2 fix for GPT recheck

1 Dec 2026 · Claude · branch `signals-ui` · code and tests frozen at **`c963d5669f9a2611185dc90316f470842e6045f0`** (this packet's commit adds records only). Page only: nothing merged, deployed or changed on the hub. Times are UTC clock readings.

GPT's review (REVISE, R1 and R2) is filed unchanged: `reviews/2026-12-01-signals-ui-preview-review-gpt.md` (8,680 B, sha256 `2c7b7858…bee1`, equal to the Mac original).

## 1. What changed (`signals.js` only, plus its suite)

Diff: `reviews/evidence/2026-12-01-signals-ui-r1r2/signals-js-r1r2.diff` (`3700b81` → `c963d56`). `signals.js` is now 21,881 B (sha256 `15096659…`); the page's own files total 39,569 B (budget 40 KB). The asset, builder, HTML, CSS, stylesheet and other pages are unchanged.

**R1 (deadline does not retire late preparation):**
- `fail()` is terminal for its load: it aborts the request, **retires the load's token** (`S.token++`), clears everything and shows an enabled, visible "Try again".
- `load()` checks a gate after **every** asynchronous step (fetch, body, hash, parse/validate) and again after presentation, just before commit. The gate requires the same token, the "loading" state and an un-aborted request, **and** an elapsed-time check against the 20 s deadline measured from the start. The clock check catches synchronous work that runs past the deadline while the timer callback is held back.
- A stale load (expired, cancelled or superseded) returns without touching status, button or view, so it can't change a newer retry's page.

**R2 (presentation failure swallowed after ready):**
- **Order is now prepare → commit.** The record card and the first full drawing run while the state is still "loading". Only after they succeed, and the gate passes, does the page set "ready" and hide the button. Any exception during presentation becomes "the observation could not be shown" and goes through `fail()`.
- Later redraws (resize, selection, axis switch) run inside a guard; a drawing error there also fails cleanly.
- `validate()` now also requires: every record-card string field (id, producer, product, source URL and licence source as `https://`, last-modified, a 64-hex sha256, retrieved, cadence, quantity, unit, bands, precision, missing, processing, versions, access, licence, credit); `source_bytes` as an integer; a station object with its six string fields and a numeric water depth; a two-string interval; asset unit exactly `m2/Hz`; and **the exact NDBC WPM grid** (46 centres and widths, not just contiguity).
- `window.__signals` is now a frozen read-only view (getters for state, why, sel, draws and the slot count), not the mutable state object (GPT's maintenance note).

## 2. New checks (`phase1/signals-ui.test.cjs`)

| Id | Case | Expectation |
|---|---|---|
| 7a | Real hash delayed 2.5 s, deadline shortened to 1 s | clean failure ("longer than 20 seconds") |
| 7b | …then the late hash result arrives | still the same clean failure, no draw, no page error |
| 7c | Parsing held synchronously for 1.6 s past a 1 s deadline | the clock check before commit fails it cleanly |
| 7d–7f | First load's hash held 3 s; it fails at 1 s; "Try again" succeeds; then the first load's hash resolves | the retry's page is untouched (state, status, button, draw count after the resize observer has settled) |
| 8a, 8b | Matching-pin asset with `source.station = null`; with `source.licence` missing | clean failure ("source details are incomplete") |
| 8c | Matching-pin asset with every centre shifted +0.005 Hz (still contiguous) | clean failure ("band grid differs…") |
| 8d | Matching-pin asset with unit `m2/s` | clean failure ("unexpected unit") |
| 8e | Drawing throws during the first presentation (`fillRect` replaced) | clean failure ("could not be shown") |
| 8f | Drawing throws on a later redraw (viewport resize after ready) | clean failure |

All failure cases (3, 4, 7, 8) now also require: no uncaught page error; the retry button visible, enabled and "Try again"; the record card back to its placeholder; and **that the load button was never hidden**, i.e. the panel never passed through a committed "ready". A MutationObserver records the button's `hidden` attribute from page load.

Mutations (each applied, each failing the suite):

| Break | What it puts back | Caught by |
|---|---|---|
| `late-prep` | R1's original fault: expiry does not retire the token; the gate checks the token only | 7b, 7c |
| `timer-only` | No elapsed-clock check before commit | 7c |
| `commit-first` | R2's original fault: ready set and button hidden before presentation, the error swallowed | 7e, 7f, 8e |
| `loose-meta` | Metadata check removed | 8a, 8b |
| `loose-grid` | Exact-grid check removed | 8c |
| earlier eight | eager-load, no-hash, fill-gap, no-gap-draw, colour-scale, period-peak, raf-loop | as before (1a/1b; 3; 2l, 2n, 6; 2l, 6; 2i, 2k, 6; 2r; 2s) |

## 3. Results (serial, frozen worktree at `c963d56`, one static server, 07:36:23–07:42:15 UTC)

- `signals-ui`: **66 passed, 0 failed**, twice in a row.
- All 12 mutations applied and failed the suite (counts in the logs).
- `test_build_swell.py`: 33 passed, 0 failed (unchanged builder, rerun on the same tree).
- Logs: `reviews/evidence/2026-12-01-signals-ui-r1r2/review-logs.tgz` (`30dd6e38…be95`).
- **One intermediate failure, kept:** at `76af86a` the base run failed 7f because the draw count rose 1 → 2. The rise came from the resize observer redrawing once after the panel became visible, which is a legitimate redraw, not the stale load: the stale path returns at its gate. 7f now takes its first reading after the observer has settled (`c963d56`). The log is kept as `signals-ui-76af86a-7f-draw-count-before-settle.log`.
- Not rerun, because nothing they cover changed since the reviewed preview: `signals-nav` (header and stylesheet unchanged), desktop-overflow, timeline-ui, tides-ui, timeline-mixed-assets, animals-tab-ui.

## 4. Corrections to the preview packet's wording (GPT)

- **Initial load** of `signals.html` is 4 requests: the page's own files (now 39,569 B) **plus the shared 91,317 B stylesheet**, about 131 KB uncompressed. It is not a 36 KB load. The shared stylesheet's +1,164 B affects every page. Timings are localhost/container measurements, not network or phone results.
- The **parallel-run failure** at `cb32e1a` has no established cause. Nine concurrent browsers were present but are not shown to be the cause. The corrected suite printed its reason in every later run and passed serially.
- The **old-stylesheet case** in `timeline-mixed-assets` deliberately serves the old CSS against the new key. It is a disclosed compatibility limit, not proof that no intermediary or interrupted deployment can mix versions.
- **10 px tabs at 320–340 px:** desktop-width coverage only; real-device readability unproven. Carried into release-candidate acceptance.

## 5. Still release-candidate work (unchanged)

Sources section, REGISTER entry, served-file manifest and pinned verifier, and moving the Animals suite's 27 byte-identity pins through narrow, mutation-checked allowances (without masking unrelated Sun, Moon, Tides, Timeline or Sources edits). The six-tab `tides-nav` suite stays as a closed record, superseded by `signals-nav`.
