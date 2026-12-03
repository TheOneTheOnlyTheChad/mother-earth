# SIGNALS section 10 (Solar frequencies, GOES-18 X-rays): branch preview for GPT review

3 Dec 2026 · Claude · branch `signals-solar-ui` (from main `3a1f4e9`, assessment rev 2). **Page only; not merged, not deployed; no hub change; no new source bytes; no provider contact.** Times are UTC unless marked SAST.

## 0. Bottom line

- **Built as Chad's go and GPT's rev 2 PASS recommend (D1–D5):**
  - GOES-18 science-quality XRS 1-minute data v2-2-2, from the retained bytes;
  - 11 Nov 2025, 08:00 ≤ t < 12:00 UTC (240 minutes);
  - both bands, with the class ladder for XRS-B only;
  - five flare markers: X5.1 start/peak/end, and the M1.4 and C6.8 peaks;
  - GOES-19 documented in Sources only;
  - no imagery.
- **Encoding as reviewed (R1):**
  - every value is the shortest decimal that reads back as the file's float32, asserted for all 480 values;
  - each minute's XRS-B level is stored by the builder from the native value;
  - flare classes are NOAA's, verbatim.
  - **Some values need 9 significant figures, so the doc's "up to 8" is corrected to "up to 9"** (assessment §7.1), and the builder and tests check this.
- **Measured (local, uncompressed):** first open is the module plus one file, **40,916 B in 2 requests**:
  - module `signals-solar.js`: **24,661 B** (9,805 B gzip);
  - data file: **16,255 B** (4,358 B gzip).
  - Nothing is fetched before Open.
- **Tests:**

| Check | Result |
|---|---|
| Builder `--check` (with the module block) | 2 files byte-identical |
| Builder breaks `BREAK=sig4`, `BREAK=class-from-rounded` | both stop the build |
| `test_build_solar.py` | **32/32** |
| Page suite `signals-solar-ui` | **63/63**; **21/21** page mutations fail it (§5), plus the 2 builder controls above *(corrected in r1: this line first said 23 page breaks)* |
| Shared dependencies: `signals-ui` · `signals-sound-ui` · `signals-animals-ui` · `signals-seismic-ui` · `signals-seismic-targeted` · `signals-nav` | **66/66 · 86/86 · 108/108 · 71/71 · 53/53 · 3,886/0** (§6) |
| SRI checks, sections 4, 5, 6 and 10 | all OK |

- **Proposed for Chad at the release candidate:** caps of 30,000 B for the module and 50,000 B for first open (the suite enforces them now).

## 1. Chad's go and GPT's recheck

- **Chad (3 Dec, his own lines):** "GPT assessment rev 2 PASS; R1 and R2 closed. Go: build the section 10 branch preview using the recommended D1–D5: GOES-18 science-quality data; 11 Nov 2025, 08:00–12:00 UTC; both bands; five flare markers; GOES-19 documented in Sources only; imagery later. Use the existing retained inputs and revised display/lifecycle contract. Correct "up to 8" to "up to 9 significant figures." Measure actual module and first-open bytes. Run the feature and affected shared-dependency checks. No blanket sweep or automatic Animals pin extension. Return the exact preview commit and evidence for GPT review. No merge, deployment or hub change."
- **GPT's rev 2 recheck (PASS)** *(corrected in r1)*: GPT had saved it, `SIGNALS-SECTION10-ASSESSMENT-REV2-RECHECK-2026-12-03.md` (6,876 B, `2c1f46a2…0ec6`); it is filed unchanged with r1 as `reviews/2026-12-03-signals-section10-assessment-rev2-recheck-gpt.md`.

## 2. Inputs

- **The three retained NetCDF files only** (Mac `_source-data/signals-goes/`, staged read-only). The builder checks size and sha256 before reading:
  - `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc`: 300,960 B, `81394ea3…050a`;
  - `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc`: 45,953 B, `cc36df6b…d47f`;
  - `sci_xrsf-l2-avg1m_g19_d20251111_v2-2-2.nc` (cross-check only): 301,307 B, `010ac577…7b`.
- **No downloads.** The ReadMe's re-release note (6 Oct 2026 initial, 18 Dec 2026 re-release) is carried to the RC as a pre-freeze recheck.

## 3. What was built

**Assets** (`assets/signals/solar/`; builder `phase1/signals/build_solar.py`):

| File | Bytes | sha256 | Loaded |
|---|---|---|---|
| `goes18-xrs-20251111T0800-240m-R1.json` (schema `me-signals-solar-xrs-1`) | 16,255 | `119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca` | on Open |
| `SOURCE.json` (inputs, environment, encoding, controls, quality, markers, GOES-19 cross-check, rights, caveats) | 6,788 | `1751dbdd67c9cb6e4e1355970a4861dbf8b38d045b9c8807338bd21b6519efc3` | not loaded by the page |

- **Derivative contents (§8.2 of the assessment):**
  - per channel: flux, flag, num and excluded mask (240 each);
  - XRS-B: `b_level`;
  - per minute: `electron_correction_flag` and `xrs_primary_chan`;
  - the flag-bit meanings from the file's attributes;
  - all ten flare-summary rows, with POST_EVENT fills kept as null and the spacecraft named on each row.
- **Size against the rev 2 trial:** 16,255 B, against the trial's 15,553 B. The difference is the flag-bit meanings, source fields and per-row spacecraft the page now reads.
- **Builder:**
  - **Strict reading:** it checks the inputs pinned by sha256; the time units (`seconds since 2000-01-01 12:00:00 UTC`); 1,440 one-minute records from 00:00; 240 consecutive records in the window; the dtypes and flag meanings as reviewed; and the 1-AU factor's meaning.
  - **Round trip and precision:** it asserts the round trip for every value, at most 9 significant figures, and an identical re-read.
  - **Levels and controls:** it checks the levels against the 08:18 (C3.5, where 4 figures would give C3.6) and 10:14 (X2.9) controls and the X5.1 peak minute.
  - **NOAA's classes:** each NOAA class must equal the truncation of its own peak value, and equal the 1-minute file's value at that minute.
  - **Reproducible:** `--check` reproduces both files and the module's data block byte for byte.
- **Module** `signals-solar.js` (lazy, SRI `sha384-VTY6DE4D…pyRA`, cache key `202612031000`):
  - **Lifecycle:** section 6's contract, as reviewed:
    - nothing before Open; one generation per Open;
    - 20 s deadline, body cap 1.25 × pinned size, 10 s preparation limit;
    - abort on leave; stale completions rejected;
    - one retry on a network failure only;
    - hash, then schema, before anything is shown; built hidden and inert, committed at the end;
    - any failure clears the view; pagehide releases it and offers Open again.
  - **Chart:** an SVG redrawn on resize.
    - **Axis:** a fixed log axis, 10⁻⁹–10⁻³ W m⁻².
    - **Lines:** solid between good minutes, dashed where NOAA interpolated, nothing across eclipse, bad, unknown, fill or floor minutes; a floor tick at the axis bottom.
    - **Ladder and markers:** an XRS-B ladder (A–X) with its own heading, and the five markers, with start and end dashed.
  - **Readout** (keyboard ←/→, Page Up/Down 10 min, Home/End; pointer):
    - the minute start in UTC and SAST;
    - both values to 4 figures, marked ≈;
    - the **stored** XRS-B level;
    - each channel's flag, seconds used and the names of the dropped seconds' flags;
    - electron correction; sensors; any flare-list row at that minute.
  - **Tables:** the flare list (10 rows) and every minute (240 rows) with quality; plus a "What this is, and what it isn't" list and a source card.
- **Page edits:**
  - `signals.html`: catalogue entry 10 is live (`#solar`, "available: historical replay (X-rays)"), with the section shell and its loader. Other sections and loaders are unchanged.
  - `sources.html`: `#signals-solar` (7 paragraphs, with the GOES-19 cross-check and all input and derivative sha256) plus the shortcut link.
  - `REGISTER.md`: entry headed "branch preview, not live".
  - Checklist row 10.
  - Assessment §7.1: "up to 9".
- **Suite maintenance:** `signals-ui` 1e and `signals-sound-ui` 1c now list `#solar` among the catalogue controls, as each section has done before.

## 4. Readouts checked against the stored values (from the suite)

- **10:04 (default selection):** "XRS-B ≈ 5.157 × 10⁻⁴ W m⁻² · XRS-B level X5.1 · XRS-A ≈ 1.644 × 10⁻⁴ … sensors A2, B2 · NOAA flare list: flare peak X5.1".
- **08:18:** the readout rounds to "≈ 3.600 × 10⁻⁶" but shows **"XRS-B level C3.5"**. The page does not reclassify the rounded number; the `class-from-rounded` break turns it into C3.6 and fails.
- **10:14:** "≈ 3.000 × 10⁻⁴" with "XRS-B level X2.9".
- **10:50:** "XRS-B quality: good, 59 of 60 s used, dropped seconds carried: particle spike". The minute stays on the line: all 239 adjacent pairs are drawn in each channel, with none dashed.
- **Synthetic copy** (re-pinned, test 14): one B minute interpolated, one bad, one at the floor, and an A minute with flag 255.
  - The interpolated minute gives 2 dashed segments.
  - The bad and floor minutes are gaps, with a floor tick.
  - The A flag-255 minute is a gap named "quality unknown".
  - The readouts name each state.

## 5. Deliberate breaks (each must fail the suite; logs in evidence)

| Break | What it does | Failed checks |
|---|---|---|
| `eager-load` | opens on load | one generation per Open; request count |
| `no-hash` | skips the fingerprint | tampered file |
| `schema-mismatch` | skips the schema | bad `b_level` |
| `stale-adopt` | late result adopted after leaving | not adopted; aborted |
| `no-abort` | leave doesn't abort | request aborted |
| `no-cap` | reads any body size | oversized body |
| `retry-on-any` | retries HTTP and size errors | oversized and HTTP 503 not retried |
| `class-from-rounded` | level from the 4-figure readout | 08:18, 10:14 |
| `ladder-on-A` | ladder for both channels | B-only wording; ladder heading |
| `excluded-minute-dropped` | drops minutes with dropped seconds | segment counts; 10:50 |
| `join-gaps` | joins across bad or unknown minutes | gap counts |
| `interp-solid` | interpolated drawn solid | dashed counts |
| `auto-axis` | axis 10⁻⁸–10⁻³ | decade labels and positions |
| `nine-markers` | start/end for all flares | refused as "five markers" (the suite then stops with an error after 17 failures) |
| `end-as-emission-over` | flare end called the end of emission | wording |
| `primary-wording` | "primary" for the spacecraft | wording |
| `au-normalised-claim` | claims 1-AU normalisation | wording |
| `partial-panel` | failure leaves the view | failure while drawing |
| `no-leave-reset` | pagehide does nothing | release on leave |
| `live-wording` | "Live" | wording |
| `budget-over` | module padded past its cap | module budget |

## 6. Shared dependencies

- **Run, as listed in §0:** the section 3–6 page suites and `signals-nav`, chosen because `signals.html` and `sources.html` changed. All pass. Results are in `reviews/evidence/2026-12-03-signals-solar-ui-preview/`.
- **Environment note:** the first runs of the sound, animal-calls and seismic suites stopped at `require('pngjs')`, which was missing from this workspace. `pngjs` was added to the test tooling folder (not the repository), and those four suites were run again. The logs are from the second runs.
- **Not run:** `animals-tab-ui`.
  - This environment lacks `globe.gl@2.45.0`, so the suite stops before any check (no log kept).
  - Its historical preservation pins list the exact changed files of past Signals releases, so expect pin mismatches against this branch. That is a carried, disclosed condition, not a regression in Animals. *(Corrected in r1: no Animals pin step is planned for the RC; the standing rule does not require one.)*
- **Not run (unaffected):** the hub, other pages' suites and a whole-site sweep.

## 7. Evidence

`reviews/evidence/2026-12-03-signals-solar-ui-preview/` holds:
- `signals-solar-ui.log`, `breaks.log`;
- `builder-check.log`, `test_build_solar.log`, `sri-check.log`, `python-env.txt`;
- the shared-suite logs;
- screenshots (before and after Open, at 1280 and 390 px), taken with the sticky header made static for the shot only (`screenshots.cjs`).

The rev 2 measurement script and trial stay on the Mac (`_source-data/signals-goes/check-rev2/`).

## 8. Open for the RC (not done here)

- Chad: the module and first-open caps (proposed 30,000 / 50,000 B).
- Before freezing: recheck NOAA's server bytes and version for the three files (the ReadMe's 18 Dec re-release note) and record the date.
- The frozen manifest and the pinned live verifier, at the RC as usual. *(Corrected in r1: no Animals pin step.)*
