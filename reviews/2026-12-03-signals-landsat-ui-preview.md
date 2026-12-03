# SIGNALS section 1 (Electromagnetic frequencies, Landsat 9 Cape Town): branch preview for GPT review

3 Dec 2026 · Claude · branch `signals-landsat-ui` (from main `dc30bed`, assessment rev 2.3). **Page only; not merged, not deployed; no hub change; no new source bytes; no provider contact.** Times are UTC unless marked SAST. Record written 14:02 UTC (clock reading).

## 0. Bottom line

- **Built as Chad accepted (D1–D9, D11, D8 caps):**
  - one Landsat 9 C2 L2 overpass, `LC09_L2SP_175084_20251125_20251126_02_T1`, 25 Nov 2025 08:35:58 UTC;
  - four 60 m views (natural 4-3-2, NIR 5-4-3, SWIR 7-6-4, thermal ST_B10) on the product's UTM 34 S grid;
  - conservative quality exclusion with a reasons underlay;
  - D11 Mark: high-aerosol overlay drawn `source-atop` over opaque optical pixels only, never on thermal;
  - eight-place table with all six bands, ST ± ST_QA, QA flags and aerosol level.
- **Measured (local, uncompressed, in the page suite):**
  - module `signals-landsat.js`: **21,846 B** (cap 30,000; gzip about 9.0 KB);
  - first open: **276,007 B** (cap 300,000) = the module + `natural-60m.webp` 220,860 + `reasons-60m.png` 8,234 + `aerosol-high-60m.png` 20,578 + `places.json` 4,489;
  - other views on demand: NIR 204,140, SWIR 231,258, thermal 80,406. The pictures don't compress further under gzip (WebP/PNG).
  - Nothing is fetched before Open.
- **Tests (all on the final tree):**

| Check | Result |
|---|---|
| Builder `--check` (8 files + module block) | byte-identical |
| `test_build_landsat.py` | **21/21** (7 builder breaks stop the build) |
| Page suite `signals-landsat-ui` | **72/72** |
| Page break sweep | **17/17 caught** (16 module, 1 loader) (§4) |
| Shared: `signals-ui` · `signals-sound-ui` · `signals-animals-ui` · `signals-seismic-ui` · `signals-seismic-targeted` · `signals-solar-ui` · `signals-nav` | **66/66 · 86/86 · 108/108 · 71/71 · 53/53 · 76/76 · 3,886/0** |
| SRI checks, sections 1, 4, 5, 6, 10 | all OK |

- **One fix found by looking, after the suite first passed:** in the withheld state, the picture legend (aerosol toggle with empty text, reasons key, exclusion count) still showed with no picture under it. It is now hidden whenever no picture is shown. A test (8b2) and a break (`legend-on-withheld`) were added. Screenshots are re-taken after the fix.

## 1. Chad's go

- Chad (3 Dec), his own lines: "I accept D1–D9 and D11 as stated in rev 2.3, including Mark and the 30,000 B module / 300,000 B first-open caps. Go: build the bounded section 1 branch preview for GPT review. Measure actual bytes and verify canvas composition, loading and failure behaviour. No production release."

## 2. Inputs and builder

- **Inputs:** the 12 retained source files only (Mac `_source-data/signals-landsat/`, staged read-only). Each is checked against its USGS SHA-512 pin before reading.
- **Builder:** `phase1/signals/build_landsat.py` reads MTL.txt by group path and asserts the Level-2 constants. It writes:
  - the four RGBA WebPs (q90, lossless alpha, method 6);
  - the reasons palette PNG (classes 1–6);
  - the 1-bit aerosol overlay (58,996 cells);
  - `places.json` and `SOURCE.json`;
  - the module's `BEGIN/END BUILDER DATA` block (pins, cividis stops, per-view excluded counts, overlay count).
- **Views and overlay** are byte-identical to the rev 2 evidence files.
- **Difference from the rev 2 evidence:** reasons class 6 (terrain occlusion) is drawn (160,160,160), not 0,0,0. The rev 2 colour was invisible on the dark page. Class arrays are equal.
- **Excluded cells (60 m, of 939,988):** natural 17,975 · NIR 17,948 · SWIR 17,991 · thermal 17,938.

## 3. Composition, loading and failure (what the page suite checks)

- **Composition, checked independently per view.** In the page, the test recomposes reasons underlay → picture → overlay (`source-atop`, only if optical and toggled on). It does this from the served files with its own code, then compares every canvas pixel.
  - Marked counts: natural 55,453 · NIR 55,480 · SWIR 55,470 (overlay cells that fall on opaque picture pixels).
  - Thermal: zero marked; the overlay is never drawn.
  - Toggle off: the picture equals the unmarked composition.
- **Marker:** centre at ((col+0.5)/2, (row+0.5)/2) in 60 m cells. Checked for all eight places.
- **Pending:** an optical view is held ("Loading … and aerosol marking…") until both its picture and the overlay are ok. The suite holds the overlay response to prove this.
- **Overlay failures** (HTTP, hash, decode):
  - all optical views are withheld, with the reason;
  - no picture or picture legend is shown;
  - the table, with its caution, stays;
  - thermal is still shown, with its colour bar.
- **Reasons underlay failure:** the view is shown, the note "Quality reasons not loaded…" appears, and excluded cells stay transparent.
- **View failure:** that view fails with its reason; other views still load.
- **places.json tampered:** the whole panel fails.
- **Lifecycle:**
  - module loader held (no double load);
  - `pagehide` resets generation and state;
  - one retry, on a network TypeError only;
  - capped reads at 1.25× pinned size;
  - sha256 checked before decode.
- **Narrow:** at 360 px, no horizontal overflow (an unbreakable `dd` was fixed with `overflow-wrap`).
- **Wording:**
  - historical, one overpass, not live;
  - the band 2 caveat in the table caption;
  - the Mitchells Plain high-aerosol caution in the row and in the selection text.

## 4. Break sweep (each must fail the suite)

| Break | Fails |
|---|---|
| eager-load · no-hash · mark-misplaced · legend-stale · no-under-note · no-leave-reset · live-wording · band2-caveat-dropped · budget-over · loader-no-pagehide (HTML) | 1 each |
| overlay-below | 5 |
| union-on-top | 6 |
| overlay-on-thermal | 4 |
| ready-before-overlay | 12 |
| overlay-fail-shows | 12 |
| no-caution | 4 |
| legend-on-withheld | 3 |

- **Dropped as unobservable:**
  - `partial-panel`: the module never builds a partial panel to observe;
  - builder `stqa-positive`: no ST_QA = 0 occurs inside the crop, so it cannot change any output (documented in the test).

## 5. Evidence

`reviews/evidence/2026-12-03-signals-landsat-ui-preview/`: screenshots (JPEG q78, headless Chromium) of the `#em` panel:
- `desktop-1280-{natural,nir,swir,thermal}.jpg`;
- `narrow-360-natural.jpg`;
- `overlay-failed-withheld.jpg` (aerosol file forced to 404).

The capture script is `capture-screenshots.cjs`.

## 6. Shared-suite baseline changes

Two shared tests pin which catalogue lines carry controls. They now include `#em`, as each earlier section did at its preview:
- `signals-ui` 1e;
- `signals-sound-ui` 1c.

Before the change, `signals-sound-ui` was confirmed 86/86 with this branch's edits stashed.

## 7. Files

| File | Bytes | sha256 |
|---|---|---|
| `signals-landsat.js` (new) | 21,846 | `3ce86cfa…6fc3` |
| `signals.html` (catalogue line 1 live, `#em` section, loader with SRI `sha384-4R67XWSi…fCTE`) | — | `02626038…11bd` |
| `sources.html` (`#signals-em` and shortcut) | — | `21d94bfb…1547` |

- Also changed or new:
  - `assets/signals/landsat/` (8 files; bytes and sha256 in `SOURCE.json`);
  - `phase1/signals/build_landsat.py`;
  - `phase1/signals/landsat_sri.mjs`;
  - `phase1/signals/test_build_landsat.py`;
  - `phase1/signals-landsat-ui.test.cjs`;
  - REGISTER entry (marked branch preview, not released).

## 8. Limits and not done (for the RC, if GPT passes this)

- **Not run:**
  - Safari, a real phone, a screen reader;
  - a real back/forward-cache restore (pagehide is exercised in Chromium only);
  - a slow-network run beyond the held-response tests.
- **Served-file manifest** not extended at preview. *(Corrected 3 Dec, per GPT's integrated-preview review: the in-force base is Animals' reviewed **124-path** release manifest, not the older 106-path section 10 manifest. An eventual RC extends that base, keeps all its paths, adds the section 1 module and assets, and gets a fresh pinned verifier.)*
- **USGS checksum recheck** (checklist L5) before freezing any candidate.
- **No production release.** A release needs Chad's own "Approve: …" line naming the exact candidate commit.

---

## Addendum, 16:47 UTC (clock reading): integration onto main `b447251` (Chad's go; GPT's integration refinements)

- **Base.** Main `b447251eef3bffbe703d8f84441633bbb28fa08f` was confirmed with `git ls-remote` before starting; it had no later commits.
  - Animals is live and closed out (release merge `e0de2e5`).
  - Main gained 182 changed paths since `dc30bed`. Its served-side changes are Animals files plus `sources.html` and `style.css`.
- **Branch.** New branch `signals-landsat-ui-r2`: `origin/main` plus a `--no-ff` merge of `7084b18` (merge commit `b98ea3a`).
  - `signals-landsat-ui` is preserved unchanged at `7084b1846e75eeb4ad4d088e8f74fb37211aee78`.
- **Overlaps resolved:**
  - `STATUS.md` was the one conflict. Both sides' entries were kept, newest first.
  - `REGISTER.md` and `sources.html` merged cleanly.
- **Combined diff against `b447251`:** the same 28 paths as `7084b18` against `dc30bed`. Each path's changed lines are identical, by a checksum of the `+`/`-` lines per file.
- **Layout check on `style.css`:** main's `style.css` change only adds Animals card classes (`.an-assess`, `.as-sec`, `.as-h`, `.as-note`). None appears in `signals.html`, `signals-landsat.js` or `signals.css`.
- **Reused, because unchanged:**
  - source sample and USGS pins;
  - builder and assets: `--check` byte-identical (8 files + module block), builder tests 21/21;
  - the module and `signals.html`, byte-identical to `7084b18` (sha256 `3ce86cfa…6fc3`, `02626038…11bd`);
  - the six screenshots. Fresh captures on the integrated tree match them pixel for pixel after the same JPEG step (max difference 0).
- **Breaks not rerun:** no section 1 code, page, test or asset changed in the integration, so no break's code or assumptions changed. The 17/17 sweep of `7084b18` stands.
- **Fresh measurements:**
  - module **21,846 B**;
  - first open **276,007 B** (measured in the page suite);
  - SRI checks OK for sections 1, 4, 5, 6 and 10 (section 1 `sha384-4R67XWSi…fCTE`);
  - `sources.html` is now sha256 `4494a8af…8f60`: Animals' and section 1's changes, each once.
- **Checks run on the integrated tree:**

| Suite | Result |
|---|---|
| `signals-landsat-ui` | 72/72 |
| `signals-ui` | 66/66 |
| `signals-sound-ui` | 86/86 |
| `signals-animals-ui` | 108/108 |
| `signals-seismic-ui` | 71/71 |
| `signals-seismic-targeted` | 53/53 |
| `signals-solar-ui` | 76/76 |
| `signals-nav` | 3,886/0 |
| `animals-assessment-ui` (warranted by `sources.html`) | 51/51 |
| `animals-census-ui` | 71/71 |
| `animals-tab-ui` | **349 passed, 42 failed** |

- **The animals-tab-ui failures are a baseline, not a regression:**
  - they are identical to plain main `b447251`, run in a separate worktree (349/42, same FAIL set by first 120 characters);
  - they match the Animals release record (349/42);
  - they are historical byte-identity pins (moon/sun/index/`sources.html`) that later releases had already moved past;
  - they are preserved and disclosed, not extended.
- **Test tools added to scratch only:** `globe.gl@2.45.0` and `pngjs` (npm, test harness). There were no source downloads.
- **Status:** not merged to main, not deployed. Neither `7084b18` nor this candidate is approved for release.

---

## Addendum 2, 17:37 UTC (clock reading): GPT integrated-preview review R1–R3 and C1 fixed

- **GPT's review:** `SIGNALS-SECTION1-INTEGRATED-PREVIEW-REVIEW-2026-12-03.md`, filed unchanged as `reviews/2026-12-03-signals-landsat-integrated-preview-review-gpt.md`.
  - sha256 `60352c18…778f`, equal to the Mac copy and to the sha Chad relayed.
  - Its evidence zip is filed unchanged (`2902104a…3f05`).
  - Verdict: REVISE R1–R3, plus C1.
- **What changed:** `signals-landsat.js` (lifecycle only), the loader's cache key and integrity in `signals.html`, and the section 1 page suite. Nothing else changed: data, assets, builder, stretches, layering, wording and the failure rules for withheld views all stay as they were.

**Fixes**

- **R1, deadlines:**
  - The initial open checks the absolute 20 s deadline again after synchronous preparation, immediately before reveal. Preparation that crosses it fails the open, even while the timer cannot run.
  - Each view load now owns an AbortController, linked to the panel's, and a deadline from its own start (initial natural: from the open's start).
  - Expiry is final: the request is aborted, and the view is recorded as failed ("it took longer than 20 seconds") with no picture or legend. A late response is closed, never adopted, because ownership and the deadline are checked after decode.
  - Choosing the view again starts a fresh load. Leaving the page aborts and closes everything.
- **R2, aerosol checkbox:**
  - Each explicit open resets marking on.
  - The checkbox is built from, and re-synced on every draw to, the same state that composes the picture and the legend.
  - A toggle persists across view switches within one open.
- **R3, drawing failures:**
  - Every draw after the first open (view loads, view switches, the toggle) goes through a guard.
  - The picture is hidden for the whole draw and shown only after a complete one.
  - A drawing or context failure fails that view only, with the reason "this view could not be drawn". It closes that view's bitmap, so choosing it again retries.
  - The table and the other views stay usable, and nothing escapes as an unhandled error.
  - The first open still fails the whole panel on a drawing error, as before.
- **C1, bitmaps:**
  - Leaving the page now closes the reasons bitmap.
  - An aerosol bitmap that arrives after cancellation is closed.
  - An error while preparing the overlay closes its bitmap, and counts as an overlay failure (withheld views) rather than escaping.

**New tests** (controlled clock, timers and decoder injected before the page's scripts; no slow real-network waits)

| Test | What it covers |
|---|---|
| 13a | Initial drawing crossing 20 s with the timer delayed: open fails, not revealed |
| 14a–e | Held later view: fails at its deadline, no picture or legend, table kept; late response not adopted; another view loads; reselection retries and succeeds; no page errors |
| 14f–h | Held decoder: fails at its deadline; the late bitmap is closed, not adopted; leaving during a later load leaves the panel idle with every bitmap closed |
| 15a–b | Off survives view switches (checkbox, legend, pixels); off → leave → reopen gives marking on, checked, with legend and per-pixel composition agreeing (synthetic pagehide, **not** a real bfcache restore) |
| 16a–f | Draw failure on a new view; missing canvas context on a toggle redraw; draw failure on a view switch; other views still usable; no unhandled errors |
| 17a–b | No bitmap left open after leaving, including one decoded after cancellation |

**Breaks**

- 8 new: `no-final-deadline`, `no-view-deadline`, `late-adopt`, `overlay-flag-kept`, `checkbox-hardcoded`, `no-paint-guard`, `c1-under-leak`, `c1-aero-leak`. The `legend-stale` target was updated for `paint()`.
- **Full sweep: 25/25 caught** (24 module, 1 loader): `reviews/evidence/2026-12-03-signals-landsat-r1-fixes/break-sweep.txt`.
- Three of my break edits were faulty on the first sweep, so those runs proved nothing. They were rewritten and rerun:
  - `no-view-deadline` and `no-paint-guard` produced a syntax error; they are now valid mutations.
  - `checkbox-hardcoded` alone was masked by the R2 reset. It now restores the reported defect whole: flag kept plus hard-coded checkbox.

**Measured**

- Module **23,878 B** (cap 30,000; gzip 9,650).
- First open **278,039 B** (cap 300,000).
- Assets unchanged.
- Builder `--check`: 8 files plus module block byte-identical.
- New module sha256 `518c4db2…7382`, SRI `sha384-GQrxWW9t…OEos`, cache key `202612031900`.
- `signals.html` sha256 `95511eda…c45a`; only the loader's key and integrity changed.

**Checks**

| Suite | Result |
|---|---|
| `signals-landsat-ui` | 91/91 |
| `signals-ui` | 66/66 |
| `signals-sound-ui` | 86/86 |
| `signals-animals-ui` | 108/108 |
| `signals-seismic-ui` | 71/71 |
| `signals-seismic-targeted` | 53/53 |
| `signals-solar-ui` | 76/76 |
| `signals-nav` | 3,886/0 |
| `animals-tab-ui` (only because `signals.html` is in Animals' manifest) | 349/42, the disclosed baseline count, unchanged |

- SRI checks OK for sections 1, 4, 5, 6 and 10.
- Screenshots re-taken on the fixed module are pixel-identical to the filed evidence, so they are reused.

**Reused unchanged:** source data and pins, builder tests (21/21, builder untouched), assets and composition evidence.

**Still untested:** Safari, real phones, screen readers, a real bfcache restore, slow real networks, and hardware performance.

**Status:** not merged, not deployed. Neither `7084b18`, `4e56b25` nor this commit is approved for release.

---

## Addendum 3, 17:52 UTC (clock reading): GPT R1–R3/C1 recheck — remaining R1 drawing boundary fixed

- **GPT recheck:** `SIGNALS-SECTION1-PREVIEW-R1-FIXES-RECHECK-2026-12-03.md`, filed unchanged as `reviews/2026-12-03-signals-landsat-r1-fixes-recheck-gpt.md` (sha256 `590ade82…567b`, equal to Chad's relayed sha).
  - R2, R3 and C1 are closed.
  - REVISE only R1's later-view presentation: the timer was cleared before `paint()`, so a drawing that crossed 20 s could still leave the view revealed.
- **Fix (`loadView`):** after drawing a newly loaded current view, the absolute deadline from that load's start is checked again, in the same synchronous run, so no frame is shown in between. If drawing crossed it:
  - the bitmap is closed;
  - the view is recorded failed ("it took longer than 20 seconds") and redrawn as failed, with picture and legend hidden;
  - the table and other views stay usable;
  - choosing the view again retries.
- **Tests (block 11b):**
  - 14i: negative control. The same later-view path without crossing the deadline shows the view.
  - 14j: decode in time, drawing crosses 20 s with the timer delayed. The view fails, picture and legend hidden, table kept.
  - 14k: other views still usable.
  - 14l: no page errors.
- **Proof against the old commit:** the new suite run against the actual `62242cd` module (separate worktree) gives **94 passed, 1 failed: only 14j** (`vstate: ready`, picture shown). The control 14i passes there too.
- **Breaks (affected only):** new `no-draw-deadline` caught (94/1). Rerun because they touch this code, all caught:

| Break | Result |
|---|---|
| `no-view-deadline` | 87/2 |
| `late-adopt` | 94/1 |
| `no-final-deadline` | 94/1 |
| `no-paint-guard` | 91/4 |

  - Evidence: `reviews/evidence/2026-12-03-signals-landsat-r1-fixes/break-rerun-r1b.txt`.
  - The other 20 breaks touch unchanged code; their addendum 2 results stand.
- **Measured:**
  - module **24,231 B** (gzip 9,748; cap 30,000);
  - first open **278,392 B** (cap 300,000);
  - module sha256 `3996622b…d590`, SRI `sha384-x8DAEz8/…1quW`, cache key `202612032000`;
  - `signals.html` sha256 `2f593ee6…aa1c`, with only the loader key and integrity changed.
- **Checks:**
  - `signals-landsat-ui` **95/95**;
  - builder `--check` byte-identical;
  - SRI OK for sections 1, 4, 5, 6 and 10;
  - loader neighbours `signals-ui` 66/66 and `signals-solar-ui` 76/76.
- **Reused unchanged:** data, assets, builder, composition and screenshot evidence, and the other shared-suite and Animals results from addendum 2.
- **Status:** not merged, not deployed, not approved for release.
