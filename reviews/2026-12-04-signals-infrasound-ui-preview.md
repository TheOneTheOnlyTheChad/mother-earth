# SIGNALS section 7 (Infrasound, BGR maw detection summaries at IS26, 14–16 Feb 2013): branch preview for GPT review

4 Dec 2026 · Claude · branch `signals-infrasound-ui` from main `62bef71`. Page only. Not merged or deployed; no hub change; no new source bytes. Times are UTC clock readings from tool output (SAST = UTC + 2).

## 0. Bottom line

- **Built as accepted (D1–D11):** catalogue entry 7 is live and linked ("available: historical detections (one station)"). The section 7 panel sits between sections 6 and 8 (number order). It shows BGR's maw summaries for IS26, 144 half-hour windows from 14 Feb 00:00 to 17 Feb 00:00 UTC (10 entries).
  - **Chart:** time against arrival direction (0–360°, N/E/S/W). Each entry is a bar spanning its 30-minute window, ending at its label. Spread lines appear where the window holds two or more detections and the spread is nonzero.
  - **State strip:** 144 cells marking entry, no detection, or no data.
  - **Compass:** shows the selected entry's arrival direction and carries the "bearing alone does not determine the source or its distance" caption.
  - **Readout:** keyboard and pointer, with Shift+arrow jumping between detections.
  - **Static content** (no loading needed): the intro, "how to read it", the sources note, a 10-row table at display precision, the window-state line, "what this is and isn't", and the credit.
  - **Sources:** `#signals-infrasound`.
  - **Not shown:** amplitude, period at maximum amplitude, audio, map, source location, automatic labels.
- **Values:** the builder rounds each field once from the source file (half away from zero). The page shows stored values at their stored decimals and never rounds again. The data file equals the GPT-passed rev 2 table entry for entry (§4).
- **Sizes against D9:**

| | Measured | D9 | |
|---|---|---|---|
| Data file | 1,742 B (683 B gzip) | ≤ 3,000 B | within |
| Section code `signals-infrasound.js` | **17,224 B** (6,894 B gzip) | ≤ 14,000 B (estimate) | **over by 3,224 B** |
| First open (module + data, 2 requests) | **18,966 B** | ≤ 17,000 B | **over by 1,966 B** |
| Static `signals.html` growth | **+10,607 B** | ≤ 7,000 B (estimate) | **over by 3,607 B** |
| `sources.html` growth | +4,751 B | — | — |

- **P1 (Chad's decision):** the module and first open exceed D9.
  - **Why:** the full section 2/8 lifecycle plus the schema rules (steps, spread availability, counts, attribution), chart, strip, compass and the required readout wording.
  - **Already trimmed:** comments, shortened caption and labels, and the section CSS moved to the page's static style (as section 8's table CSS is). Going further means removing a feature or the wording.
  - **Options:** accept caps of module ≤ 17,500 B and first open ≤ 19,500 B (the suite uses these, pending your answer), or name what to cut.
  - **Static growth** is an estimate overrun (the 10-row, 12-column table, its caption and the moved CSS), disclosed as in section 8.
- **Tests:**
  - Section 7 suite: **101/101**.
  - Deliberate breaks: **32/32 caught**, one after adding a test (§5).
  - Builder: **126/126**, including 4 builder breaks and 2 tamper controls.
  - Shared Signals suites pass with two catalogue pins extended (as for sections 2 and 8).
  - `signals-animals-ui` 19b: the disclosed historical page-size gate (+10,607 B).

## 1. Chad's decisions and GPT's recheck

- Chad, 4 Dec: "I accept D1–D11 as recommended in assessment rev 2.1. Go: build the bounded section 7 branch preview".
- Assessment rev 2.1 at main `62bef71`: GPT's focused recheck PASS, R1 and R2 closed (`reviews/2026-12-04-signals-section7-assessment-rev2-recheck-gpt.md`). GPT's nonblocking notes are carried into the build:
  - "below …" labels in the static table;
  - decimal validation of quantised values: the module's `onStep` uses a 1e-9 tolerance on `v / step`, not a binary remainder.

## 2. Inputs

- The retained file only: `_source-data/signals-infrasound/IS26_2013_maw_20-70mHz_30min.nc` (997,890 B, sha256 `91c90098…0d30`, CRC-32 `f554a88d` = the provider's ZIP index). The builder read a read-only staged copy.
- No new download, no provider contact.
- Expected values in the UI suite come from `reviews/evidence/2026-12-04-signals-infrasound-assessment/infrasound-assessment-results-rev2.json` (the GPT-passed, source-derived table), not from the data file the page loads.

## 3. What was built

| File | What |
|---|---|
| `phase1/signals/build_infrasound.py` (new) | **Input checks:** pins the source (size, sha256, provider CRC-32) and checks `product_version` 1.0, the licence attribute and the station position.<br>**Reads** only time, time_p, azim, freq, vapp, t_dur, Q, num, sens, flag and position, never `a_p2p`, `a_rms` or `p_max`. Checks the `num` order (all ≥ dominant).<br>**Rounding:** each field once from the source float's shortest repr, half away from zero. The period is computed as 1 / source frequency, then rounded once. Spreads are null exactly at one detection. Attribution is "published" only at 15 Feb 07:30.<br>**Self-checks:** every stored value against an independent single rounding, and the page's schema rules on its own output. Cap 3,000 B. Writes `SOURCE.json`. Supports `--check` and `--stamp-module`.<br>**Breaks:** `double-round`, `spread-by-ndom`, `attribute-0800`, `num-swapped`. |
| `phase1/signals/test_build_infrasound.py` (new) | 126 checks, using its own reader (h5py, not netCDF4) and its own rounding (exact fractions, not Decimal).<br>Covers every displayed field of all ten entries, the four premature-rounding cases (16 Feb 20:30 speed 491, not 492; 14 Feb 07:00 duration 229; periods 14 and 15), spread availability, window states 10/134/0, the published entry, pins and `--check`.<br>All 4 builder breaks fail. A one-byte change (sha256) and a truncated file (size) stop the build. |
| `assets/signals/infrasound/is26-2013-02-14-16-maw.json`, `SOURCE.json` (new) | Data (1,742 B, sha256 `9e139cdf…6d64`) and its record (not fetched by the page). Entries are arrays in the order of `columns`. |
| `signals-infrasound.js` (new) | Lazy module, 17,224 B (sha256 `995dedfc…5b57`).<br>**Schema checks:** keys, identity, time axis, rounding rule and steps, columns, flags, entry labels against the pinned list, ranges, counts (dominant ≤ all), sensors, spread availability by `n_all`, values on their steps, no entry in a no-data window, attribution.<br>**Lifecycle** as sections 2 and 8. Also the chart, state strip, compass and readout. |
| `signals.html` | Catalogue entry 7 live and linked; the section 7 panel between sections 6 and 8; its loader placed before section 8's (and so before section 2's). SRI/cache key `202612041044`. Section 7 styles in the page's static `<style>`. |
| `sources.html` | `#signals-infrasound`: what it is; source (product DOI, file, byte-range retrieval and CRC check; method paper); how the summaries are made; what the numbers mean (incl. the `num` order note, the amplitude exclusion and the 24.8 s discrepancy); what Mother Earth changed (selection, single rounding, computed period, withheld spreads, attribution); files; credit and terms. TOC link added. |
| `phase1/signals/infrasound_sri.mjs` (new) | Stamps/checks the loader's cache key and SRI. |
| `phase1/signals-infrasound-ui.test.cjs` (new) | 101 checks; 32 break definitions (23 module, 9 page). |
| `phase1/signals-ui.test.cjs` 1e, `phase1/signals-sound-ui.test.cjs` 1c | Catalogue-control pins extended with `#infrasound` (the same two pins the section 2 and section 8 previews updated). |

**Default view:** the published entry (window 63, 15 Feb 07:00–07:30 UTC) is selected. Readout: "Arrived from 54.8° (north-east); spread 1.7°. Centre frequency 0.066 Hz; spread 0.002 Hz; period 15 s, computed by Mother Earth from the source frequency. Apparent speed 331 m/s; spread 4 m/s. Total duration of the dominant detections 585 s. Detections from the dominant direction 5, in the window 5. Q 0.94 (the window's maximum). Up to 5 of 5 sensors contributed to the dominant detections. Published attribution: arrival from the Chelyabinsk fireball of 15 February 2013, about 3,280 km away (Hupe et al. 2022)."

**Keys:**
- Left/right: one window.
- Shift+arrow: previous or next detection.
- Page Up/Down: one day.
- Home/End: first and last window.
- Pointer: selects the window under the click.

## 4. Values checked (from the suites)

- **Data versus the GPT-passed rev 2 table:** all 10 entries and every field (`t`, direction and spread, frequency and spread, speed and spread, duration, Q, period, counts, sensors, attribution): 0 differences.
- **Static table:** all ten rows equal the expectations formatted from the rev 2 results (test 1d).
- **Readouts:** all ten entries equal exact expected strings (test 3b). In particular:
  - 15 Feb 08:00: 1 of 2, keeps its 6.4° spread, frequency spread "below 0.001 Hz", unattributed;
  - 16 Feb 20:00: speed spread "below 1 m/s";
  - 16 Feb 20:30: speed 491 m/s, spreads "not available (one detection)";
  - a window without a detection reads "No detection in this band (0.02–0.07 Hz)";
  - a re-pinned no-data fixture reads "No data: fewer than three sensors were available." (9x).
- **Drawing:** each bar spans exactly its window (x within 0.11 px of the window start, end within 0.2 px). Spread lines appear only at 07:30, 08:00 and 20:00. The strip shows 10 entry / 134 none / 0 no data. The compass arrow is at 54.8° for the published entry.

## 5. Deliberate breaks (each must fail the suite; `reviews/evidence/2026-12-04-signals-infrasound-ui-preview/breaks.txt`)

- **Run 1:** all 32 applied (each log shows "BREAK applied"; none exited 2), 10:41:54–10:51:28 UTC, three in parallel. **31 failed the suite.**
- **`counts-unchecked` passed in run 1.** Its only schema case (counts swapped at 08:00) was also caught by the spread-availability rule.
  - Fix: a schema case violating only the count order was added (15 Feb 07:30, dominant 6 of 5).
  - Rerun: `counts-unchecked` fails (100 passed, 1 failed). The clean suite is 101/101.
  - The other 31 were not rerun: adding a check cannot make a failing break pass.
- **`eager-load` in run 1** was detected by 4 named failures, then a harness timeout: test 10b clicked a button the break had hidden.
  - Fix: 10b now records a failure instead of waiting, as 12b does.
  - Rerun: 94 passed, 5 failed, completed.
- **Module breaks:**
  - load and integrity: `eager-load`, `no-hash`, `no-schema`, `no-cap`;
  - schema rules: `step-unchecked` (store 0.1 m/s), `spread-unchecked`, `counts-unchecked`, `attribution-unchecked`, `nodata-unchecked`;
  - lifecycle: `stale-adopt`, `no-abort`, `no-prereveal-check`, `retry-after-integrity`, `partial-panel`, `draw-failure-ready`, `no-leave-reset`;
  - display: `spread-by-ndom`, `zero-not-below`, `round-in-page`, `span-from-label`, `nodata-as-none`, `published-everywhere`;
  - size: `budget-over`.
- **Page breaks:**
  - loader: `loader-no-pagehide`, `loader-no-gen-check`;
  - static table: `static-table-hidden`, `static-zero-spread`, `static-reround` (491 → 492);
  - wording: `wording-strongest`, `wording-span-removed`, `wording-spread-error`, `wording-source-line`.
- **Builder:** `double-round`, `spread-by-ndom`, `attribute-0800`, `num-swapped` each stop the build (test_build 19).

## 6. Shared dependencies (`reviews/evidence/2026-12-04-signals-infrasound-ui-preview/suites.txt`)

**Selection and order:** `signals.html` (catalogue, a new panel and loader) and `sources.html` changed. These are the Signals suites that load those pages, the same pack the section 8 preview ran. Run serially from 10:53:10 UTC.

| Suite | Result |
|---|---|
| `signals-ui` | 66/66 (pin 1e extended) |
| `signals-nav` | 3,886/3,886. The first run stopped before testing: this fresh workspace lacked the documented test-kit fonts. Rerun after installing the START-HERE fresh-container kit, 10:58:16–11:00:43 UTC. |
| `signals-sound-ui` | 86/86 (pin 1c extended) |
| `signals-spectral-ui` | 87/87 |
| `signals-landsat-ui` | 95/95 |
| `signals-seismic-ui` | 71/71 |
| `signals-solar-ui` | 76/76 |
| `signals-schumann-ui` | 98/98. Its 0e (section 8 loader before section 2's) still holds. |
| `signals-animals-ui` | 107/108: **19b**, the historical whole-page gate (≤ 3,500 B growth), now +10,607 B. Disclosed, as in sections 2 and 8; no Animals cleanup or pin extension. |

- SRI stamps: all eight Signals modules check OK.
- **Not run:** Animals functional checks (Animals untouched); other site suites (no shared code changed); broad regression packs.

## 7. Evidence

- `reviews/evidence/2026-12-04-signals-infrasound-ui-preview/`: `breaks.txt`, `suites.txt`, `infrasound-ui.txt`, `builder-tests.txt`, `section7-closed.png`, `section7-open.png` (desktop Chromium, 1200 px).

## 8. Not done / open for the RC

- **P1:** the module and first-open caps (§0), for Chad.
- **At the RC, as in earlier sections:**
  - REGISTER entry (commercial standing "with attribution"; review cadence D11);
  - the release manifest extending the 139-path base with `assets/signals/infrasound/`;
  - the pinned verifier;
  - a BGR Last-Modified recheck before freezing (D11).
- **Not tested:** real phones, Safari or a second engine, screen readers, real bfcache (leaving is synthetic `pagehide`/`pageshow`), slow networks.
