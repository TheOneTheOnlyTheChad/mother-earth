# SIGNALS section 9 (magnetic field): branch preview `signals-magnetic-ui`, for GPT's preview review

4 Dec 2026 · Claude · page only. Not merged and not deployed. No hub change. No source downloaded. No account and no correspondence. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Authority:** Chad's go (4 Dec): build the bounded branch preview from assessment rev 2 (GPT recheck PASS) and D1–D11, using the retained Hermanus May 2024 file. Run the focused builder/UI and affected shared Signals checks, measure the sizes, and return the frozen preview for GPT's review. The ionosphere stays separate; no Animals pin extension and no automatic broad packs.
- **Branch:** `signals-magnetic-ui`, from main `98aaa27` (records commit filing GPT's rev 2 recheck PASS). **The frozen candidate is the commit that carries this file**; see `git log -1 -- reviews/2026-12-04-signals-magnetic-ui-preview.md`.
- **Contract:** `docs/concepts/SIGNALS-SECTION9-ASSESSMENT-AND-PROPOSAL.md` rev 2: §7 (display, separation rules, loading and failure contract, validation set) and §10 (D1–D11 as accepted).

## 1. What was built

| File | What it is | Bytes | sha256 |
|---|---|---:|---|
| `phase1/signals/build_magnetic.py` | Builder. Reads only the retained A1 file (`SIGNALS_MAGNETIC_SRC`), pinned by size and sha256. Pins the header (IAGA-2002, HER, `XYZG`, `1-minute`, `Definitive`, publication 2025-07-01, provider coordinates). Requires 4,320 regular minutes (date, time, DOY), refuses sentinels (≥ 88,888 in any column, including the never-stored fourth) and values finer than 0.1 nT. Encodes X, Y, Z as delta-coded integer tenths, applies the page's rules to its own output, and has `--check` (byte-identical rebuild and module block). Fixture mode (tests only) skips the pin and refuses to write into `assets/`. | — | `7e2274dd…0c5c` |
| `assets/signals/magnetic/her-2024-05-10-12-min.json` | Data. Fixed keys; identity (`source` incl. state, licence, raw sha256 and the `publicationState=definitive` request); interval; cadence 60 s; units nT; encoding `delta-int-0.1nT`; n 4,320; component names; provider position; per-component summary (first, last, min, max); `x`, `y`, `z`. **No fourth-column values.** | 38,500 | `d413cb51…6fb9` |
| `assets/signals/magnetic/SOURCE.json` | Record (not read by the page). Raw file and request; the header; GIN modification time; R2 state wording; licence and credit; H-minimum index; changes from the source; not used (the fourth column, the quasi-definitive file, one-second data). | 3,407 | `6ebac182…6866` |
| `signals-magnetic.js` | Module, loaded on Open and SRI-pinned: §7.3 contract, three equal panels, readout, keys, pointer, leave. | **13,635** | `a7be7096…ea73` |
| `phase1/signals/magnetic_sri.mjs` | Stamps and checks the loader's cache key and SRI. Key `202612041700`. | — | `2434c33b…8ea5` |
| `signals.html` | Catalogue entry 9 live and linked: "available: magnetic field, historical record (one station); ionosphere not yet assessed". The section text: what it is, where, how to read it, the R2 processing-state note, a three-row static table and an H line, "what this is and isn't", and the credit. Also the section's CSS and its loader (the section 7 loader pattern). | +7,718 vs main | — |
| `sources.html` | `#signals-magnetic` (what it is, source, processing state including the XYZ comparison, what the numbers mean, what Mother Earth changed, files, credit and terms) and a table-of-contents link. | +5,894 vs main | — |
| `phase1/signals/test_build_magnetic.py` | Builder tests (§3.2). | — | `b39a39fb…a384` |
| `phase1/signals-magnetic-ui.test.cjs` | UI suite with 33 break definitions (§3.1). | — | `269a3fa4…6c5f` |
| `phase1/signals-ui.test.cjs` 1e, `phase1/signals-sound-ui.test.cjs` 1c | Catalogue-control pins extended by `#magnetic`, with dated wording as for sections 7 and 8. | — | — |

**REGISTER:** not changed in the preview. As with section 7, the entry is written at the release candidate.

### 1.1 Display (D1–D11 as accepted)

- **One panel.** Hermanus X (north), Y (east) and Z (down) in nT, 10–12 May 2024 UTC, one value a minute, drawn as source values with no smoothing.
- **Scale.** The three traces share a time axis and have **equal 120 px plot heights and equal 600 nT spans** (D4).
  - Each window's lower edge is the range centre minus 300 nT, floored to 10 nT.
  - Gridlines every 100 nT; absolute axis labels.
  - "600 nT tall" is stated in each panel and in the caption.
- **Default selection (D7).** Index **1591**, 11 May 2024 02:31 UTC. The module computes it as the minimum of X² + Y² (the first such minute if tied). The readout labels it "Lowest horizontal intensity (H, computed from X and Y) in this interval". The static text adds that it is not the lowest value of every component.
- **Readout.** UTC with SAST (with the SAST date where it differs), minute k of 4,320, and X, Y and Z to 0.1 nT. The values are formatted from the stored integers, so they are never re-rounded. Arrow keys move one minute, Page Up/Down one hour, Home/End go to the ends; a pointer click selects the minute under it.
- **Not present.** No audio, spectrum, map, index overlay, causal link or fourth column. The ionosphere is marked separate.
- **Wording.**
  - The processing state uses the R2 form.
  - The G5 context is one sentence citing USGS, which attributes the G5 classification to NOAA SWPC, and says the rating is not computed from these values.
  - The text includes the Nyquist ceiling, the coverage caveat and the unstated minute alignment.
  - The credit is INTERMAGNET template 2, with CC BY-NC 4.0.

### 1.2 Loading and failure contract (rev 2 §7.3, as implemented)

- **Lifecycle (as section 7):**
  - nothing is fetched before Open;
  - one generation and one AbortController per Open;
  - one overall 15 s deadline, rechecked before reveal;
  - the hidden, inert build and draw happen before reveal;
  - `pagehide` releases everything.
- **The loader:** gen-checked script load with SRI, its own 15 s deadline, and `pagehide` retirement.
- **Order of checks:** capped read (Content-Length, then streamed total) → exact length and sha256 → parse → schema and decoding → build and draw.
- **Terminal, with no retry button:** integrity and schema failures. **Retryable, with "Try again":** network, timeout and draw failures.
- **Schema:**
  - exact key order;
  - `source` equal to the pinned identity (includes the raw sha256 and the `definitive` request);
  - interval, cadence, units, encoding, n, components and position equal to the pinned values;
  - summary keys in order;
  - `x`, `y`, `z` each exactly 4,320 entries, every entry `Number.isSafeInteger` (null, booleans, strings, fractions and unsafe values rejected, never coerced);
  - every cumulative value safe;
  - decoded first, last, min and max equal to the summary (consistency, not a checksum);
  - each range fits its 600 nT window.
- **Gaps:** there is no gap encoding. Any non-integer entry fails as a schema error.

## 2. Measured sizes (against D9; rev 2 §6 estimates)

| Measure | Measured | D9 cap / estimate | |
|---|---:|---:|---|
| Data file | **38,500 B** (gzip 13,877 B, level 9, mtime 0) | ≤ 42,000 B (est. ≈ 40 KB) | within |
| Module | **13,635 B** (gzip 5,990 B) | ≤ 18,000 B (est. 16–18 KB) | within |
| First open (module + data, 2 requests; suite run 16:55 UTC) | **52,135 B** raw | ≤ 60,000 B (est. ≈ 58 KB) | within |
| Static `signals.html` growth vs main `98aaa27` | **+7,718 B** (53,099 → 60,817) | est. ≤ 8,000 B | within the estimate |
| `sources.html` growth | +5,894 B | — | disclosed |

Transfer sizes over the network were not measured. The preview runs on a local static server, so live transfer is observed only at release.

## 3. Tests (focused, by the testing rule)

### 3.1 UI suite `phase1/signals-magnetic-ui.test.cjs`

- **Final run: 108 passed, 0 failed,** on the final module (16:55:03–16:55:56 UTC). Evidence: `reviews/evidence/2026-12-04-signals-magnetic-ui-preview/magnetic-ui.txt`.
- **Independent expectations:** the retained raw file (sha256-pinned, parsed in the suite) and the GPT-passed rev 2 results. Not the data file the page loads.
- **Covered:**
  - pins and SRI;
  - all 12,960 decoded values equal the raw file;
  - nothing fetched before Open; exactly module + data on Open; budgets;
  - wording, required and forbidden;
  - the default H-minimum readout;
  - eight readouts against the raw file;
  - End, Home, Page and arrow limits;
  - three panels with equal heights, every point of all three traces at its minute and raw value on the 600 nT scale (±0.06 px), and inside its panel;
  - pointer; no page errors;
  - leave and reopen;
  - integrity (tamper; overrun not read to the end);
  - **25 schema failures**: identity fields, counts, null / boolean / string / fractional / unsafe entries, unsafe decoded value, summaries, a trace taller than 600 nT, the extra fourth-column key, not JSON. Each is terminal with no retry;
  - a re-encoded valid positive control;
  - HTTP 503, then Try again;
  - the 15 s deadline and a clock pushed past it before reveal;
  - a drawing failure (state never passes through "ready"; Try again works);
  - leave during the data load (aborted, not adopted);
  - leave while the module is pending, released before and after return;
  - a second Open cancelling the first;
  - no overflow at 390 px.
- **Breaks:** **33 deliberate breaks defined** (25 module, 8 page). Every one fails the suite. Evidence: `breaks.txt`.
  - **Run 1 (all 33, against the first preview module):** 30 caught first time.
    - `autoscale` did not apply (a pattern error in the break). It was fixed and caught on rerun.
    - **`draw-failure-ready` and `unequal-heights` were not caught at first, and that is disclosed.** For `draw-failure-ready`, the resize observer's redraw hit the failure after reveal and masked the swallowed error. For `unequal-heights`, the break moved a panel instead of changing its height.
    - Both were fixed in the tests only. New check **12c** records every state and requires that "ready" never appears during a drawing failure. The height break now changes the third panel's height. Both are caught on rerun.
  - **Run 2 (final module):** after the 390 px axis-label fix in `draw()` (the end label is dropped on narrow screens, and the axis footnote is shorter), `autoscale`, `unequal-heights`, `draw-failure-ready` and `budget-over` were rerun: all caught.
  - **Reused:** the other 29 break results. Their code is unchanged.

### 3.2 Builder `phase1/signals/test_build_magnetic.py`

- **Result: 38 passed, 0 failed** (16:58:32–16:58:33 UTC). `--check` OK: 2 files identical.
- **Own reader:** fixed IAGA-2002 columns and exact fractions, not the builder's split and Decimal.
- **Covered:**
  - every decoded value against the source;
  - summaries;
  - the 600 nT fit;
  - H minimum at 1591 (11 May 02:31, 10,434.75 nT);
  - the known extremes;
  - no fourth-column values;
  - identity and pins.
- **Fixtures, each of which fails the build:** sentinels in X, Z and the fourth column; a missing minute; a duplicated minute; a value finer than 0.1 nT; a quasi-definitive header; IAGA code HBK; `Reported HDZF`. A tampered or truncated source is refused by the pinned build. The unmodified copy builds.
- **Builder breaks, each of which fails the tests:**
  - **`no-sentinel`:** fails the fixture checks.
  - **`swap-xy`:** fails the X and Y source comparisons. It replaced an earlier `g-as-z` break, which the builder's precision rule caught before the tests could; disclosed.
  - **`absolute`:** the builder's own self-check (the page's decoding rules) refuses it.
  - **`header-unchecked`:** fails the header fixtures.
- Evidence: `builder-tests.txt`.

### 3.3 Affected shared Signals suites

`signals.html` changed (catalogue, section, CSS, loader), so the Signals page suites were run serially (16:45–16:54 UTC; `suites.txt`):

| Suite | Result |
|---|---|
| `signals-magnetic-ui` | 108 / 0 |
| `signals-ui` | 66 / 0 (1e pin extended) |
| `signals-nav` | 3,886 / 0 |
| `signals-sound-ui` | 86 / 0 (1c pin extended) |
| `signals-spectral-ui` | 87 / 0 |
| `signals-landsat-ui` | 95 / 0 |
| `signals-seismic-ui` | 71 / 0 |
| `signals-solar-ui` | 76 / 0 |
| `signals-schumann-ui` | 98 / 0 |
| `signals-infrasound-ui` | 122 / 0 |
| `signals-animals-ui` (section 5) | **107 / 1: 19b, the historical whole-page growth gate (+7,718 B)** |

- **19b is a disclosed historical gate.** It was not raised or used as validation, and its failure evidence is kept (testing rule, START-HERE §2).
- **After the final module change,** `signals-ui` (66 / 0) and `signals-sound-ui` (86 / 0) were rerun. The other page suites are unaffected by the module's bytes.
- **All nine SRI checks are OK.**
- **Not run:** Animals-tab suites (Animals and its dependencies are untouched; no pins extended); broad packs.

## 4. Screenshots (local Chromium, sticky header unpinned for the capture)

- `reviews/evidence/2026-12-04-signals-magnetic-ui-preview/section9-closed.png`: before Open.
- `section9-open.png`: after Open, at 1200 px.
- `section9-open-390px.png`: the chart at 390 px.

## 5. Carried limits and open items

- **Not tested:** real phones, Safari or a second engine, screen readers, real bfcache (leave is synthetic `pagehide`/`pageshow`), slow real networks, hardware.
- **Source qualifications (assessment rev 2 O1–O7):**
  - SANSA's archive terms are an unpublished provider interpretation;
  - the fourth column's origin;
  - minute alignment not stated;
  - coordinate differences between sources;
  - no DOI, and the individual review record not verified;
  - the G5 context is secondary;
  - gap-free does not mean uninterrupted, and the Nyquist frequency is a ceiling.
- **Selection:** the default is the computed H minimum. It is a selection aid, not an event marker.
- **Test debt (unchanged):** 19b (historical); `smoke-fixes`; the two stale Animals tamper definitions.

## 6. For GPT

Review the frozen candidate (this commit) against assessment rev 2 §7 and D1–D11. Evidence:
- `reviews/evidence/2026-12-04-signals-magnetic-ui-preview/`: `magnetic-ui.txt`, `breaks.txt`, `builder-tests.txt`, `suites.txt` and three PNGs;
- the retained raw file on the Mac: `~/Documents/Mother Earth/_source-data/signals-magnetic/` (`SHA256SUMS`).

No merge, deployment or release candidate is prepared. Chad's own Approve line would be needed for production, after GPT's preview and RC reviews.
