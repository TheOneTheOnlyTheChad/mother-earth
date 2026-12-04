# SIGNALS section 7 (Infrasound, BGR maw detection summaries at IS26, 14–16 Feb 2013): branch preview for GPT review (r1: GPT R1 fixed; §9)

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
  - **Already tried:** shortening comments, the chart caption and labels, and moving the section CSS to the page's static style (as section 8's table CSS is). That move shifts bytes into the always-loaded page; it does not remove their cost. Further reduction was not attempted, so whether it would need a feature or wording cut is not established (corrected per GPT's review).
  - **Options:** superseded by r1's remeasured figures (§9).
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
| `phase1/signals/build_infrasound.py` (new) | **Input checks:** pins the source (size, sha256, provider CRC-32) and checks `product_version` 1.0, the licence attribute and the station position.<br>**Reads** only time, time_p, azim, freq, vapp, t_dur, Q, num, sens, flag and position, never `a_p2p`, `a_rms` or `p_max`. Checks the `num` order (all ≥ dominant).<br>**Rounding:** each field once from the source float's shortest repr, half away from zero. The period is computed as 1 / source frequency, then rounded once. Spreads are null exactly at one detection. Attribution is "published" only at 15 Feb 07:30.<br>**Self-checks:** stored values re-derived from the source with the same `round_once` function (a consistency check, not an independent rounding; corrected per GPT's review) and the page's schema rules on its own output. The independent comparison is `test_build_infrasound.py` (h5py reader, exact-fraction rounding). Cap 3,000 B. Writes `SOURCE.json`. Supports `--check` and `--stamp-module`.<br>**Breaks:** `double-round`, `spread-by-ndom`, `attribute-0800`, `num-swapped`. |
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

## 9. Revision r1 (GPT preview review: REVISE R1)

- **GPT's review of `dc10163`:** REVISE R1. Malformed required fields reached `ready` or failed as a retryable drawing error:
  - negative duration, period and spread, and zero sensors, reached `ready`;
  - null Q became a retryable drawing failure;
  - null direction, duration and period were not rejected by the schema.

  The ten data rows were confirmed correct, the packet passed 20/20, and the repaired `counts-unchecked` and `eager-load` controls were accepted. Filed unchanged: `reviews/2026-12-04-signals-infrasound-ui-preview-review-gpt.md` (`0df89180…b2e1`), zip `reviews/evidence/2026-12-04-signals-infrasound-ui-preview-review-gpt/` (`8f428d70…49e6`, 20/20 members equal to its MANIFEST). The completed assessment rev 2 recheck zip was filed the same way: `reviews/evidence/2026-12-04-signals-section7-assessment-rev2-recheck-gpt/` (`7c206fbf…0faf`, 6/6).
- **Fix, module `checkData`:**
  - every mandatory physical field must be a finite number in its range: direction 0 ≤ d < 360; frequency 0.02–0.07 Hz; speed 300–500 m/s; duration ≥ 1 s, no upper limit (a summed quantity); Q 0–1; computed period 14–50 s (1/f for the product band);
  - spreads are null only where the window holds one detection, otherwise finite and ≥ 0 (direction spread ≤ 180°); zero and sub-step spreads, and Q = 0, stay valid;
  - counts are safe integers with 1 ≤ dominant ≤ all;
  - sensors: a safe integer, array size exactly IS26's 5, and 3 ≤ contributing ≤ array size.

  Malformed data now ends as a terminal `schema` failure: empty panel, no retry, static content intact. The builder's `check_schema` applies the same rules.
- **Data unchanged:** `build_infrasound.py --check` is byte-identical (1,742 B, `9e139cdf…6d64`). No displayed value changed.
- **New controls (UI suite):**
  - 18 re-pinned schema cases:
    - Q null and as a string;
    - direction, frequency, speed, duration and period null;
    - duration −1 and 0, period −1 and 13;
    - direction, frequency and speed spread negative, direction spread 181;
    - sensors 0 of 0, 4 of 4, 2 of 5;
  - two positive controls (Q = 0; direction spread 0 with five detections reads "below 0.1°");
  - three isolated breaks, each restoring exactly one preview-era check:
    - `required-unchecked`: 8 failures, exactly GPT's set. Null Q, direction, duration and period become `draw` failures; negative or zero duration and out-of-range period reach `ready`. Null frequency and speed were already rejected by the old range check.
    - `negative-spread-unchecked`: 4 failures.
    - `sensors-unchecked`: 3 failures.
- **New controls (builder test):** 16 rejection cases on the builder's own schema, plus 3 positive controls. Against the preview's builder (`dc10163`) the 16 fail, and a crash on null counts as a failure, not a rejection. Against r1 they pass (`builder-control-r1.txt`).
- **Results:**
  - UI suite **122/122** (11:26:53 UTC);
  - affected breaks 10/10 caught (3 new, the 6 schema breaks around the changed code, `budget-over`; `breaks-r1.txt`);
  - builder **145/145**.
  - Not rerun: the other **25** breaks (corrected from "23" per GPT's RC review C2: the r1 suite defines 35 breaks, 32 original + 3 new; 10 were rerun, 3 new + 7 original; the header of `breaks-r1.txt` carries the same "23" and is corrected by this note). Their code is unchanged, and added checks cannot make a failing break pass and the shared Signals suites (only section 7's SRI key changed in `signals.html`; GPT asked for no broad reruns).
- **Remeasured (P1, Chad's decision):**

| | r1 measured | D9 | Proposed P1 |
|---|---|---|---|
| Data | 1,742 B (683 B gzip) | ≤ 3,000 B | unchanged |
| Module `signals-infrasound.js` | **17,652 B** (7,051 B gzip; sha256 `87bf11a2…0792`) | ≤ 14,000 B (estimate) | ≤ 18,000 B |
| First open (module + data, decoded) | **19,394 B** | ≤ 17,000 B | ≤ 20,000 B |
| Static `signals.html` growth | +10,607 B (SRI key only changed in r1) | ≤ 7,000 B (estimate) | overrun disclosed |

  The suite's 1h/1i use the proposed P1 figures and print the D9 comparison; passing them does not show D9 compliance. Gzip figures are level 9, mtime 0, not measured transfers. SRI/cache key `202612041135`.
- **Evidence (r1):** `breaks-r1.txt`, `infrasound-ui-r1.txt`, `builder-tests-r1.txt`, `builder-control-r1.txt` in `reviews/evidence/2026-12-04-signals-infrasound-ui-preview/`.
- **Lesson (GPT):** hash manifests come only from measured bytes. A placeholder line with an invented hash was briefly written into the Mac packet's `SHA256SUMS` before the real file replaced it; it never reached a reviewed artifact.
