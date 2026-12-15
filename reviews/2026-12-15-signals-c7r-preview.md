# SIGNALS C7 radar branch preview: Sentinel-1A beside the §1 Landsat views, for GPT's review

15 Dec 2026 · Claude · branch `signals-c7r-build` from `signals-c7radar-assessment` `69be0286` (main `3b0b531d`). **Preview only: no merge, no deployment, no new acquisition, no contact.** C1 untouched; the C6 manifest and verifier stay in force. Unified Workspace stays paused. The build commit is `9bf13f25`; the head carrying this record is given in the hand-back, because a file cannot hold its own commit sha.

## 0. Chad's go (15 Dec 2026, his words)
"GPT’s A1 results review is PASS, with the VH size decision remaining mine. I accept the results and the three recommended caps above. Freeze VV at −23.72…+1.98 dB and VH at −45.07…−7.06 dB, with separate labelled scales and the clipping/noise qualifications preserved. File GPT’s review and evidence unchanged, then build the bounded branch preview with both views at q80, VV first and VH loaded on selection. Measure all individual and combined budgets and return the tested preview for GPT. No new acquisition, merge or deployment. Unified Workspace stays paused; C1 stays protected."

The decisions are recorded in assessment rev 2.3 (`docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md`). The original §8.7 VH result (253,062 B over 240,000 B) stays recorded as a failure under the original cap.

## 1. Bottom line
- **What was built:** a lazy "Compare with Sentinel-1A radar" panel in §1, below the Landsat view and the Sentinel-2C panel. It is enabled by the existing read-only `sg:landsat` host event.
  - **VV loads first; VH loads only when chosen.**
  - Each view has its own labelled grey scale and its own reasons underlay.
  - The panel carries the §6 time wording, the "how radar sees" note and the A1 qualification (zeros included, decibels after averaging, residual upward bias, "noise-corrected mean ≤ 0" wording).
  - The readout gives both views' dB and the VH zero-valued share at the eight §1 places.
  - Credit as assessment §10.
  - **No change** to `signals-landsat.js`, `signals-s2pair.js` or their data.
- **Every cap is met, measured in the browser:**

| Item | Measured | Cap | |
|---|---:|---:|---|
| First use (module + table + VV + VV reasons) | **251,988 B in 4 requests** | ≤ 275,000 B, 4 | within |
| Selecting VH (picture + its reasons) | **255,000 B in 2 requests** | ≤ 268,000 B, 2 (Chad) | within |
| Same-page reopen (table + VV + VV reasons; module not refetched) | **237,179 B in 3 requests** | ≤ 280,000 B, ≤ 3 (Chad) | within |
| VH after a reopen | 255,000 B in 2 requests | ≤ 268,000 B | within |
| Back to a cached view | 0 requests | — | |
| Module `signals-s1pair.js` | 14,809 B | ≤ 15,000 B | within (191 B headroom) |
| VV picture (q80) | 234,252 B | ≤ 240,000 B | within |
| VH picture (q80) | 253,062 B | ≤ 260,000 B (Chad) | within |
| Reasons VV / VH | 1,762 / 1,938 B | ≤ 8,000 B each | within |
| Table `places.json` | 1,165 B | ≤ 8,000 B | within |
| `SOURCE.json` | 3,550 B | ≤ 6,500 B | within |
| `signals.html` growth | +2,102 B | ≤ 2,500 B | within |
| `sources.html` growth | +2,221 B | ≤ 2,500 B | within |

- **Fresh-page reopen** is the same as first use.
- The largest possible single lifecycle is VV first use followed by choosing VH: 251,988 + 255,000 = 506,988 B in 6 requests. No cap names that combined figure; it is given for information.
- **Tests:**
  - builder **14/0**: a byte-for-byte `--check` from the acquired files, plus all 10 builder breaks failing;
  - UI **59/0**, with **all 19 UI and loader breaks failing**;
  - every other SIGNALS suite that can run here passes, with the same counts as the base (§5.1);
  - C6's three page-growth assertions are frozen on C6's reviewed pair, raised as **P1** (test-only).

## 2. Reviews filed unchanged (byte-identical to the copies in GPT's folder)
| File | sha256 |
|---|---|
| `reviews/2026-12-15-signals-c7r-a1-run-review-gpt.md` (PASS) | `c0d6e02ae80cf363edf29d7c04012f69402596f014a2db8870394f590bfddccd` |
| `reviews/evidence/2026-12-15-signals-c7r-a1-run-review-gpt/SIGNALS-C7R-A1-RUN-REVIEW-EVIDENCE-2026-12-15.zip` | `af5ddc6623f4177eae208cf2229cf012ce9403dcd7ab74d1f7fb8ba8bd4cba16` |

**GPT's carry-forwards, and where each is met:**
- **VV first, VH only on selection; no preload; no VH-first initial load:** UI tests 2b and 2f; breaks `vh-first` and `preload-vh`.
- **Separate visible scales, with "equal greys ≠ equal dB":** tests 2e and 2i; breaks `same-scale` and `no-scale-warning`.
- **Numbers from derived data, not decoded pictures:** the readout reads `places.json`, which the builder computes from the A1 values (test 2l).
- **Qualifications** (upstream clipping, 33 h, non-positive means, layover, offset not an accuracy): test 2n.
- **Lifecycle and request totals measured, not summed:** §1 table.
- **Original VH cap failure recorded, not rewritten:** assessment rev 2.3.
- **"No sea holes" wording replaced:** the panel and Sources say 79 water cells remain excluded as "noise-corrected mean ≤ 0", and the A1 report keeps the qualified wording.

## 3. What changed
| Path | Change | Bytes | sha256 |
|---|---|---:|---|
| `signals-s1pair.js` | **new**, lazy; loader key `202612151501`, SRI `sha384-E+ZV07zJa7tEBkmqX3qdneypNpuorWT+5y+uH2Zi6PHn0xQ1x6LKkJFOPkmaeBpw` | 14,809 | see SRI |
| `assets/signals/s1pair/vv-60m.webp` | **new**, 827 × 1,139 RGBA, q80 | 234,252 | `65cdb76b…6411` |
| `assets/signals/s1pair/vh-60m.webp` | **new**, q80 | 253,062 | `f4ae7272…1fe6` |
| `assets/signals/s1pair/reasons-vv-60m.png`, `reasons-vh-60m.png` | **new**, 4-bit palette, codes 1–5 | 1,762; 1,938 | `a02e8bdb…405f`; `bacd7d1c…0ab4` |
| `assets/signals/s1pair/places.json` | **new**: eight places (60 m cell, VV and VH dB or reason, zero shares), frozen ranges, clipping shares, offset | 1,165 | pinned in the module |
| `assets/signals/s1pair/SOURCE.json` | **new**: inputs, grid, method (A1), ranges, qualifications, assets, encoder, licence | 3,550 | — |
| `signals.html` | §1: `#s1` panel after the `.s2-pair` block, and its inline loader after the Sentinel-2C loader. **Outside these two insertions the page equals `3b0b531`** (test 0g) | +2,102 | |
| `sources.html` | new paragraph `#signals-em-s1` (product, method, qualifications, ranges, offset, files, full §10 credit including the precautionary DEM wording and liability sentence, no endorsement). **Outside it the page equals `3b0b531`** (test 0h) | +2,221 | |

**Manifest dry run (not a release manifest):**
- `release_manifest.mjs` was run against the in-force C6 manifest on a clean export of `9bf13f25`.
- Result: **199 paths: added 7, changed 2, removed 0**, matching the table above. sha256 `7cfbfccb1df5af6691de5c41f1165fb656a64bf3710d0c7cbba92a7e41f15017` (`reviews/evidence/2026-12-15-signals-c7r-preview/c7r-preview-manifest-dry-run.json`).
- Its coverage is extended to `assets/signals/s1pair/` (as for C5, C6 and C7).

**Not served:**
- `phase1/signals/build_s1pair.py`;
- `phase1/signals/test_build_s1pair.py`;
- `phase1/signals/s1pair_sri.mjs`;
- `phase1/signals-s1pair-ui.test.cjs`;
- the records.

**The acquired radar files stay private on the Mac.** For the build, the six needed rasters were copied into Claude's container and checked against the pinned list's size and MD5 on every builder run; they were never committed.

## 4. The builder (`build_s1pair.py`)
- **Method:** exactly A1, as accepted.
  - The C kernel is read byte for byte from the accepted A1 script (both pinned) and compiled.
  - Classification: MASK 0 no data, MASK 2 shadow, not finite, negative stops the build, zero valid, positive valid.
  - f ≥ 0.5 on positive + zero area; linear mean, then dB; mean ≤ 0 is excluded.
- **Display:** the frozen ranges; grey = round((dB − lo) ÷ (hi − lo) × 255), clipped; excluded cells have alpha 0 and RGB 0; WebP q80 with lossless alpha, method 6.
- **Checks on what it wrote:** exact size; alpha 0 ⇔ a non-zero reason in the view's **own** underlay.
- **Cross-checks against the pinned A1 run JSON:**
  - exclusions and reasons in the 938,025-cell population (VV 1,053; VH 1,132);
  - the frozen ranges equal the rounded p0.5 and p99.5 percentiles;
  - the q80 sizes equal the A1 measurement (234,252 and 253,062 B).
- **Places:** each §1 Landsat pixel centre maps to the 60 m cell holding it (centre-in-cell asserted).
- **`--check`:** rebuilds and requires every asset, and the module's builder block, to be byte-identical.
- **Environment:** Python 3.13 (container), Pillow 12.3.0, NumPy 2.2.6, rasterio 1.4.4 / GDAL 3.10.3, pyproj 3.7.1.
- **Breaks, each failing:**
  - `positive-only` (r1's rule)
  - `log-before-mean`
  - `zero-is-reason`
  - `r1-ranges`
  - `q89`
  - `shared-reasons`
  - `place-off-by-one`
  - `mask2-valid`
  - `cell-area-mean`
  - `alpha-kept`

  `nan-as-zero` was tried and dropped as an **equivalent mutant**. These inputs have no non-finite value in MASK 1 (non-finite values occur only under MASK 2, already shadow), so its output is byte-identical. A1's fixtures cover that classification. The disclosure is in the builder.

## 5. Tests (container Chromium 158 via Playwright 1.63.0, this tree, served at 127.0.0.1:8899)
**`signals-s1pair-ui` 59/0.** The blocks cover:
- the host-gated button and no fetch before the click;
- first use and its exact request set;
- exact composition (picture where opaque, its own reasons underneath; recomputed in the page from the committed files);
- both scales and labels;
- VH on selection (2 requests), the cached return (0 requests) and the memory bound (≤ 2 view bitmaps, no open reasons bitmap);
- readout values and the mark on the 60 m cell;
- the wording;
- tamper, schema, VH 404 (VV kept with its label and scale), one retry on a network failure only;
- deadlines (late module, late body, late draw, late reveal, late VH decode);
- release, same-page reopen (VV first again), re-evaluation, new host generation;
- canvases released;
- loader pagehide;
- layout at 1,400 and 390 px.

**The 19 UI breaks, each failing:**
- `eager-load`
- `vh-first`
- `preload-vh`
- `no-hash`
- `shared-reasons`
- `same-scale`
- `no-scale-warning`
- `no-noise-wording`
- `no-release`
- `reasons-leak`
- `late-pick-adopted`
- `previous-lost`
- `second-eval`
- `mark-off`
- `no-final-deadline` (caught by 9b, added for it)
- `canvas-kept`
- `budget-over`
- `loader-enabled-early`
- `loader-no-pagehide`

### 5.1 Every other SIGNALS suite, this tree against the base (`3b0b531`), the same container
| Suite | Base | This tree |
|---|---|---|
| bandplan 80/0 · c8-solar-ids 29/0 · gw 179/0 · infrasound 122/0 · iono 38/0 · landsat 95/0 · overview 46/46 · radio 35/0 · radioastro 57/57 · s2pair 89/0 · schumann-longterm 111/0 · seismic-compare 91/0 · solar 76/0 · soundscape 80/0 · spectral-oli 85/0 · spectral 87/0 · swelldir 82/0 · ui 66/0 | pass | **pass, identical counts** |
| **seismic-modes (C6)** | 104/0 | **101/3 by construction → 104/0 after freezing (P1)** |
| historical gates | pass | **66/0** (was 63; three new gates, three new fault controls) |
| animals, seismic, seismic-targeted, sound (need `pngjs`); magnetic (private input file); nav, schumann (local font files); iono-activated and iono-disabled (private inputs) | cannot run here | cannot run here (same) |

**P1 (test-only, raised for GPT): C6's three page-growth assertions frozen as historical gates.**
- `signals-seismic-modes-ui` measured "this tree against `7f74e26`" (C6's preview base): insertions only inside §6, `signals.html` growth ≤ 2,500 B and `sources.html` growth ≤ 3,000 B.
- They fail by construction once a later release adds to either page. Here they measured 4,569 B and 4,560 B, which is C6's own growth plus the radar panel's.
- As earlier previews did for their predecessors (C7 froze C5's 15; C6 froze C7's 0g/0h), they now measure **C6's reviewed pair**: served candidate `12b9297`, base `7f74e26`, merge `bf914a9` (first parent `7c15571`, second parent the RC head `0767ffc`).
- They live in `phase1/signals/historical-gates.cjs` with the **same predicates and caps**: 2,467 B and 2,339 B on that pair, as GPT's C6 preview review recorded. There are three new `HIST_FAULT` controls, each failing exactly its own gate.
- The shallow-clone control now expects fourteen gates.
- The suite prints this tree's growth against `7f74e26` for information only.
- **No C6 served file, data file or live check changed.**

Logs: `reviews/evidence/2026-12-15-signals-c7r-preview/logs/` (every suite above), `breaks/` (each of the 19 UI breaks failing), and the manifest dry run.

## 6. Limits (carried)
- **Untested:** phones, Safari/iPhone, VoiceOver, real bfcache (the pagehide test is synthetic), slow networks, Pages transfer. Timings are indicative only; there was no GPT live run.
- **The pictures:** lossy WebP q80 of 60 m area means on fixed, separate dB scales, with about 0.5 % clipped at each end. Pixel greys are not data; the readout gives the derived values.
- **Science qualifications as A1:**
  - the mean of the provider's zero-clipped values, with an unknown residual upward bias;
  - "noise-corrected mean ≤ 0" is a non-positive return near the noise floor, not a measured level;
  - layover is not masked;
  - about 33 h from Landsat;
  - the 10.6 m offset is a relative diagnostic, never applied.
