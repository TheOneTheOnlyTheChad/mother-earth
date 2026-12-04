# SIGNALS section 8 (Schumann resonances, Nagycenk peak frequencies 10–20 Feb 2023): branch preview for GPT review

4 Dec 2026 · Claude · branch `signals-schumann-ui` (from main `03b8e64`, assessment rev 2.1). **Page only; not merged, not deployed; no hub change; no new source bytes; no provider contact.** Times are UTC unless marked SAST.

## 0. Bottom line

- **Built as Chad decided (D1–D9, assessment rev 2.1, his go 4 Dec):**
  - D1: Nagycenk (NCK) Ez peak frequencies of modes 1–3, 10–20 February 2023, one value per 30-minute source UT label, 528 labels per mode, in three stacked panels sharing the time axis, each with its own fixed Hz axis (7.70–8.10, 13.75–14.50, 19.30–20.10);
  - the source's three missing labels (19 Feb 18:30, 19:00, 21:30 UT; indices 469, 470, 475) are separate breaks: each mode is drawn as three pieces (labels 1–469, 472–475, 477–528), and the four valued labels 19:30–21:00 are drawn;
  - D2: no amplitude; D3: plotted at the source labels, not shifted, with the rev 2 caption; D4: no daily-cycle view; D5: a static inline illustrative diagram (Earth, lower ionosphere, lightning, schematic path, station; no wavelength or mode shape); D6: no model files; D7: no 15 Feb interpretation; D8: no long-term series;
  - D9 caps: data ≤ 11,000 B, module ≤ 16,000 B (estimate / preview target), first open ≤ 27,000 B.
- **Data file:** `assets/signals/schumann/nck-2023-02-10-20-freq.json`, **9,655 B** (2,516 B gzip), sha256 `6ae49fab8d2e8803290b5d7726ad4538a559fbedcdb908290a5796374b00d6cd`. Built by `phase1/signals/build_schumann.py` from the retained files, whose size, sha256 and Zenodo MD5 it **enforces** (a mismatch stops the build). It is the assessment's rev 2 draft (9,652 B) with the final schema name `me-signals-schumann-1` (+3 B). Every value equals `float(token)` of its source text; `null` only where the source says `nan`.
- **Measured (local, uncompressed):** first open = module + one file = **22,850 B in 2 requests** (cap 27,000):
  - module `signals-schumann.js`: **13,195 B** (5,611 B gzip; target 16,000);
  - data file: **9,655 B** (cap 11,000).
  - Nothing is fetched before Open.
  - **Static growth, outside the lazy cap by contract:** `signals.html` +8,580 B against main `03b8e64` (33,912 → 42,492 B). **This is over the assessment's estimate of ≤ 7,000 B by 1,580 B** (the estimate was not a cap; the excess is the required wording, the three-row table with the gap and uncertainty notes, and the inline SVG with its styles). `sources.html` +4,523 B (new `#signals-schumann` entry and its index link).
- **Contract (assessment §8.3, the complete section 2 lifecycle) implemented:** data pin (length + sha256) in the module, module SRI in the loader; a body longer than the pinned length is not read to the end; hash, then parse, then schema; one 15 s deadline from the click over module, fetch, checks and drawing, rechecked just before reveal; a generation token taken before the module script is inserted and checked on load before the module activates, after each await and before reveal; leave/close/`pagehide` aborts fetches and drops late results; integrity, size or schema failure is terminal (no retry button); network failure or timeout offers "Try again"; a drawing failure withdraws chart and readout and never shows ready. The intro, explanation, diagram, table, gap and uncertainty notes and the "what this is" list are static HTML.
- **Tests:**

| Check | Result |
|---|---|
| `phase1/signals-schumann-ui.test.cjs` (new) | **98/98** |
| Deliberate breaks (19 module + 6 page) | **25/25 fail the suite** (details §5) |
| `phase1/signals/test_build_schumann.py` (new) | **32/32** (incl. 2 builder breaks and 2 tampered-source cases) |
| `build_schumann.py --check --module` | identical (2 files + module block) |
| Shared Signals suites (§6) | all pass except the disclosed historical gate `signals-animals-ui` 19b (107/108, +8,580 B) |

## 1. Chad's go and GPT's recheck

- GPT's focused recheck of assessment rev 2 at `45f0500`: PASS, R1 and R2 closed; D2 tidy applied as rev 2.1 at `03b8e64` (`reviews/2026-12-04-signals-section8-assessment-rev2-recheck-gpt.md`).
- Chad, 4 Dec 2026: "I accept D1–D9 as recommended in section 8 assessment rev 2.1. Go: build the bounded section 8 branch preview (page only; no merge, deployment or hub change). Measure actual sizes against the agreed caps and return the frozen preview to GPT for review."

## 2. Inputs

- Retained Mac `_source-data/signals-schumann/` (unchanged since the assessment): `NCK_f1/f2/f3_2023_02_10-20.txt` (5,662 B each) and `zenodo-13220677-export.json` (22,180 B); hashes in assessment §2. The builder read a read-only staged copy.
- No new download, no provider contact.

## 3. What was built

| File | What |
|---|---|
| `phase1/signals/build_schumann.py` (new) | Builder: pins (size, sha256, Zenodo MD5 also checked against the export's file list), layout parse (header, 48 labels, trailing tabs, token format), `nan` → `null`, exact values, range check, page schema rules on its own output, cap 11,000 B, `SOURCE.json`, `--check`, `--stamp-module`. Breaks `zero-for-gap`, `fill-gap`. |
| `phase1/signals/test_build_schumann.py` (new) | 32 checks with its own parser (csv module): tokens, null placement, valid runs, ranges, size, pins, `--check`; both breaks fail; a one-byte change (sha256) and a truncated file (size) stop the build. |
| `assets/signals/schumann/nck-2023-02-10-20-freq.json`, `SOURCE.json` (new) | Data (9,655 B) and its record (not fetched by the page). |
| `signals-schumann.js` (new) | Lazy module: checks, lifecycle, three-panel SVG chart, readout, keyboard and pointer. |
| `signals.html` | Catalogue entry 8 live and linked ("available: historical record (one station)"); section 8 panel between sections 6 and 10 (number order); its loader, placed **before** section 2's loader so section 2's last-occurrence loader breaks still land in section 2; scoped styles. SRI/cache key `202612040932`. |
| `sources.html` | `#signals-schumann`: what it is, source and paper (Herein, M.), how the station measures, what the numbers mean, what Mother Earth changed, files, credit and terms (CC BY 4.0 dataset; article licensed separately, nothing reproduced). |
| `phase1/signals/schumann_sri.mjs` (new) | Stamps/checks the loader's cache key and SRI. |
| `phase1/signals-schumann-ui.test.cjs` (new) | 98 checks, 25 break definitions. |
| `phase1/signals-ui.test.cjs` 1e, `phase1/signals-sound-ui.test.cjs` 1c | Catalogue-control pins extended with `#schumann` (the same two pins section 2's preview updated). |

**Readout:** "10 Feb 2023, 00:00 UT (source label; label 1 of 528). Mode 1: 7.967 Hz; Mode 2: 14.24 Hz; Mode 3: 19.65 Hz." Mode 1 to 0.001 Hz, modes 2 and 3 to 0.01 Hz (the source's resolution); a missing label reads "no value in the source". Left/right one label, Page Up/Down one day, Home/End; pointer selects the nearest label.

**Not in this build:** amplitude, model curves, spectra, spectrograms, audio, daily-cycle overlay, event interpretation, long-term series, REGISTER entry and release-manifest directory (both at the RC, as in earlier sections).

## 4. Values checked against the stored file (from the suites)

- Static table = min/max/mean recomputed by the suite from the data file (7.725 / 8.042 / 7.899; 13.81 / 14.46 / 14.156; 19.33 / 20.07 / 19.806 Hz).
- Readouts at labels 1, 48, 49, 255, 469, 470 (gap), 471 (gap), 472, 475, 476 (gap), 477, 528 match the data file at source precision; gap text at the three missing labels.
- Each mode: exactly 3 line pieces and 525 points; first point at label 1 and its value; third piece starts at label 477.
- Builder: every value equals its source token; nulls exactly at 469, 470, 475 in all three modes.

## 5. Deliberate breaks (each must fail the suite; `reviews/evidence/2026-12-04-signals-schumann-ui-preview/breaks.txt`)

All 25 applied (pattern found) and failed the suite. Module: `eager-load` (5 FAIL lines), `no-hash` (2), `no-schema` (10), `gaps-unchecked` (3), `range-unchecked` (2), `basis-unchecked` (1), `stale-adopt` (3), `no-abort` (1), `no-cap` (1), `no-prereveal-check` (1), `retry-after-integrity` (11), `join-gaps` (6), `precision-3dp` (10), `label-shifted-15min` (12), `caption-start-hour` (2), `partial-panel` (2), `draw-failure-ready` (2; see note), `no-leave-reset` (4), `budget-over` (1). Page: `loader-no-pagehide` (6), `loader-no-gen-check` (4), `static-table-hidden` (16), `wording-sole-cause` (2), `diagram-wavelength` (2), `sd-as-error-bars` (1).

- Note: in the first run `draw-failure-ready` produced one FAIL line and then a harness error (test 12b clicked a hidden button). 12b now asserts instead of clicking when no Try again button exists; the suite was rerun (98/98) and that break rerun (2 FAIL lines, no harness error). The other 24 results are reused: the edit only changes behaviour when the Try again button is missing.
- These are the targeted controls GPT's review asked for (malformed values, gap placement, precision, time label, size, lifecycle, wording). As GPT noted, the whole new suite failing against main's page (which has no section 8) is not evidence for any single control, and is not offered as such.

## 6. Shared dependencies (`reviews/evidence/2026-12-04-signals-schumann-ui-preview/suites.txt`)

Reason: `signals.html` (shared by every Signals section) and `sources.html` changed; the catalogue gained a control; a loader was inserted before section 2's. Plain suites only (no other break packs), plus section 2's three page breaks because a loader now sits next to its own.

| Suite | Result |
|---|---|
| `signals-ui` (catalogue pin 1e extended with `#schumann`) | **66/66** |
| `signals-nav` | **3,886/3,886** |
| `signals-sound-ui` (catalogue pin 1c extended with `#schumann`) | **86/86** |
| `signals-spectral-ui` | **87/87** |
| `signals-spectral-ui` page breaks `loader-no-pagehide`, `loader-no-gen-check`, `static-table-in-module` (rerun: a loader now sits before section 2's) | all three still apply inside section 2 and fail (6, 4, 14 FAIL lines) |
| `signals-landsat-ui` | **95/95** |
| `signals-animals-ui` | **107/108**: 19b, the disclosed historical whole-page growth gate (≤ 3,500 B against `origin/main`), reports **+8,580 B** (section 2 reported +8,529 B). Kept unchanged, not raised, not offered as validation; no Animals cleanup or pin extension (standing rule). |
| `signals-seismic-ui` | **71/71** |
| `signals-solar-ui` | **76/76** |
| Loader SRI checks (landsat, sound, animals, seismic, solar, spectral, schumann) | all OK |

Not run (no shared code or asset changed): Animals feature suites, other pages' suites, other sections' break packs and builders.

## 7. Evidence

- `reviews/evidence/2026-12-04-signals-schumann-ui-preview/`: `breaks.txt`, `suites.txt`, `schumann-ui.txt` (the 98/98 run), `builder-tests.txt`, `section8-open.png` (cursor on 19 Feb 19:30 UT, a valued label between the gaps) and `section8-closed.png` (local Chromium screenshots, 1100 px wide, page header hidden for the capture; not real devices).

## 8. Not done / open for the RC

- Real phones, Safari or a second engine, screen readers, real bfcache (synthetic `pagehide`/`pageshow` only), slow real networks, hardware.
- REGISTER entry (Zenodo record, recheck cadence: re-read the file list and MD5s yearly and before any rebuild) and the release-manifest tool's directory list (`assets/signals/schumann/`): at the RC.
- Static `signals.html` growth over its estimate (§0): for GPT and Chad to accept or ask to trim.
