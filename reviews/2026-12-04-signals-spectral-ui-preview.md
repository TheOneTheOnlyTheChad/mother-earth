# SIGNALS section 2 (Spectral fingerprints, three USGS laboratory spectra): branch preview for GPT review

4 Dec 2026 · Claude · branch `signals-spectral-ui` (from main `58f6a8f`, assessment rev 2.1). **Page only; not merged, not deployed; no hub change; no new source bytes; no provider contact.** Times are UTC unless marked SAST.

## 0. Bottom line

- **Built as Chad decided (D1–D7, assessment rev 2.1):**
  - three USGS Spectral Library Version 7 splib07a Beckman spectra: Kaolinite CM9 (BECKb), Hematite GDS27 (BECKa), Lawn grass GDS91 green (BECKa), absolute reflectance;
  - displayed 0.25–3.0 µm, each curve only between its real first and last channels, deleted channels as gaps;
  - error band available, off by default, labelled "USGS standard deviation of the mean; not total uncertainty";
  - no band overlay;
  - 2003 descriptions shown, labelled "superseded in Version 7";
  - caps: data 26,500 B, module 18,500 B (target), first open 45,000 B.
- **Data file:** `assets/signals/spectral/usgs-splib07a-beck-3.json`, **26,115 B**, byte-identical to the assessment's complete-file measurement (`measure_schema.py`), sha256 `5df38d22…8350`. Built from the retained zip (MD5 and sha256 checked first) by `phase1/signals/build_spectral.py`.
- **Measured (local, uncompressed):** first open = module + one file = **40,339 B in 2 requests** (cap 45,000):
  - module `signals-spectral.js`: **14,224 B** (5,925 B gzip; target 18,500);
  - data file: **26,115 B** (7,960 B gzip; cap 26,500).
  - Nothing is fetched before Open.
- **Contract (§8.4) implemented:** data pin (length + sha256) in the module, module SRI in the loader; a body longer than the pinned length is not read to the end; hash, then parse, then schema; one 15 s deadline from the click over module, fetch, checks and drawing, with a second check just before reveal; one generation per Open, aborted on leave; "Try again" after timeout, network or drawing failure, none after an integrity or schema failure; the intro, disclaimer, sample table and feature table are static HTML and stay through every failure.
- **Tests:**

| Check | Result |
|---|---|
| Builder `--check` (with the module block) | 2 files identical (data byte for byte; SOURCE.json except its environment line) |
| Builder breaks `BREAK=zero-for-deleted`, `BREAK=err-on-deleted` | both stop the build |
| `test_build_spectral.py` | **27/27** |
| Page suite `signals-spectral-ui` | **80/80**; **21/21** page and loader breaks fail it (§5) |
| Shared Signals suites (`signals.html` changed): `signals-ui` · `signals-nav` · `signals-sound-ui` · `signals-solar-ui` · `signals-landsat-ui` · `signals-seismic-ui` · `signals-seismic-targeted` | **66/66 · 3,886/0 · 86/86 · 76/76 · 95/95 · 71/71 · 53/53** (two catalogue pins updated, §6) |
| `signals-animals-ui` | **107/108**: test 19b (section 5's own gate on `signals.html` growth against main, ≤ 3,500 B) fails at +8,521 B because of section 2's agreed static text (§6). Disclosed; test kept |
| SRI checks, sections 1, 2, 4, 5, 6 and 10 | all OK |

## 1. Chad's go and GPT's recheck

- **Chad (4 Dec, his own lines):** "I accept D1–D7 as recommended in assessment rev 2.1: the three Beckman samples, 0.25–3.0 µm display with real endpoints and gaps, error band available but off by default, no band overlay, clearly labelled 2003 descriptions, and caps of 26,500 B data / 18,500 B module / 45,000 B first open. Go: build the bounded section 2 branch preview from the retained sources. Follow the reviewed data and lifecycle contract, use focused checks, and return the frozen candidate and evidence for GPT review. Branch preview only; production remains separately approved."
- **GPT's rev 2.1 recheck (PASS, R1 and R2 closed)** is filed unchanged: `reviews/2026-12-04-signals-section2-assessment-rev21-recheck-gpt.md` (3,747 B, `37f5fa54…7d70`), evidence zip `reviews/evidence/2026-12-04-signals-section2-assessment-rev21-recheck-gpt/` (`812906be…5b97`).

## 2. Inputs

- **Only the retained zip** `ASCIIdata_splib07a.zip` (Mac `_source-data/signals-spectral/`, staged read-only): 21,812,828 B, ScienceBase MD5 `bfe74068…0a17`, sha256 `d2326457…a91c`, all checked by the builder before any member is read. Members are read from the zip itself; each header line must name the expected record (5976, 4865, 21373; wavelengths record 18).
- **No downloads.**

## 3. What was built

**Assets** (`assets/signals/spectral/`; builder `phase1/signals/build_spectral.py`):
- `usgs-splib07a-beck-3.json` (26,115 B): the assessment §8.4 representation exactly (compact ASCII JSON, fixed key order, no trailing newline; schema `me-signals-spectral-1`; ids `kaolinite-cm9`, `hematite-gds27`, `grass-gds91`; integer records; reflectance and stdmean to 5 dp, null where deleted; wavelengths to 4 dp).
- `SOURCE.json`: inputs, member hashes, deleted counts, valid ranges, changes from the source. Not read by the page.
- The builder applies the page's schema rules to its own output, checks every value against the source to 5 dp, enforces the 26,500 B cap, and stamps the module's PINS block (data name, length, sha256, null counts 10/6/23).

**Module** `signals-spectral.js` (lazy, SRI-pinned, cache key `202612040600`):
- Lifecycle as §0. State exposed read-only as `window.__sgSpectralState` (state, why, kind, gen, sel, band) for tests.
- One SVG graph: reflectance factor 0–1 against wavelength 0.25–3.0 µm (linear), gridlines, a line only between consecutive valid channels, a dot at every valid channel, clipped to the plot area (hematite's first valid channel, 0.2481 µm, lies just left of the axis and is said so). Error band: one polygon per valid run of two or more channels, ±1 standard deviation of the mean, off by default.
- Readout (keyboard: ← → one channel, Page Up / Page Down ten, Home / End; pointer: nearest channel): channel number, wavelength (4 dp) and frequency in THz (299.792458 ÷ λ µm), each sample's reflectance (3 dp) with its standard deviation of the mean (4 dp), "deleted by USGS (no measurement)" at a deleted channel, "no error estimate" for a zero error on a valid channel (none in these data).
- Styles are injected by the module (scoped to `#spectral`); `signals.css` and `style.css` are unchanged.

**Page** `signals.html`:
- Catalogue item 2 is now live and links to `#spectral` ("available: laboratory reference spectra").
- New section `#spectral` after section 1: tags (Reference · laboratory measurements · "Not live, not a place"), intro, the identification disclaimer (`#sf-disclaimer`), Open button and status, the view, the sample table (open by default), the seven-row feature table (§7.2 values), "What this is, and what it isn't", credit.
- A small inline style (left-aligned tables, horizontal scroll inside the table box on narrow screens) and the loader (15 s, generation, pagehide ownership), modelled on the section 10 and section 1 loaders.
- The tag uses the existing `ev cat` style (dotted outline) with the text "Reference", to avoid a shared CSS change.

**Sources** `sources.html#signals-spectral` (and a link in the contents line); **REGISTER** entry (branch preview, not released).

## 4. Values checked against the stored file (from the suite)

- Static feature table equals the minima recomputed from the data file (7 rows: 2.1650 / 0.342, 2.2050 / 0.288, 1.4135 / 0.446, 0.8710 / 0.231, 0.6792 / 0.038, 1.4535 / 0.142, 1.9350 / 0.042).
- Readouts at channels 1, 8, 121, 301 and 480 and the default channel (2.2050 µm, 136.0 THz) equal the stored values; channel 239 (0.8350 µm) reads kaolinite "deleted by USGS"; hematite's 0.2481 µm channel is reachable.
- Line pieces = valid runs (kaolinite 3, hematite 1, grass 3); dots = valid channels (470, 474, 457); the first kaolinite point sits at its real wavelength and value.
- Error band polygons = runs of two or more channels; off by default.

## 5. Deliberate breaks (each must fail the suite; `reviews/evidence/2026-12-04-signals-spectral-ui-preview/breaks.txt`)

Module (18): `eager-load`, `no-hash`, `no-schema`, `err-on-deleted-allowed`, `null-count-unchecked`, `stale-adopt`, `no-abort`, `no-cap`, `no-prereveal-check`, `retry-after-integrity`, `join-gaps`, `band-default-on`, `band-label-spread`, `thz-off`, `partial-panel`, `draw-failure-ready`, `no-leave-reset`, `budget-over`. Page/loader (3): `loader-no-pagehide`, `loader-no-gen-check`, `static-table-in-module`. **All 21 fail the suite.**

Disclosed from the runs:
- `loader-no-pagehide` and `loader-no-gen-check` **passed** in the first serial run. Cause: their patterns occur three times in `signals.html` (sections 10 and 1 share the loader code), and the harness edited the first occurrence, not section 2's loader. The harness now edits the last occurrence, with a guard that it lands in section 2's loader; both then fail the suite (6 and 4 FAIL lines). Every module pattern occurs exactly once, so the module results are unaffected.
- `eager-load` detected the break in the first run (2 FAIL lines) and then hit a harness error; its rerun on the final harness completed (7 FAIL lines).
- `thz-off` restores a real bug found while building: the frequency readout was first written 1,000× too high (299792.458 instead of 299.792458); it was fixed before the suite and this break proves the suite would catch it.
- Builder: `BREAK=zero-for-deleted` and `BREAK=err-on-deleted` stop the build (`test_build_spectral.py` 14).

## 6. Shared dependencies (`reviews/evidence/2026-12-04-signals-spectral-ui-preview/suites.txt`)

- `signals.html` changed, so the shared Signals suites ran serially. Two catalogue pins were updated, as with every earlier section: `signals-ui` 1e and `signals-sound-ui` 1c now expect `#spectral` after `#em`. They fail on main, where section 2 has no link.
- `signals-seismic-ui` and `signals-seismic-targeted` first errored because the local static server stopped (its 30-minute background limit); after a restart both passed (71/71, 53/53).
- **`signals-animals-ui` 19b fails (107/108):** a section 5 preview gate that `signals.html` grows by at most 3,500 B against `origin/main`. Section 2 adds 8,521 B, mostly the static sample and feature tables that the contract (§8.4) puts in the page so they survive any failure. The test is kept, not edited; it compares against main and passes again once main contains section 2. Flagged for GPT and Chad.
- The shared suites ran before the last module change (a wording fix in the drawing-failure message and a new cache key); that change touches only section 2's module string and loader stamp, so their results are reused. The section 2 suite and builder tests were rerun after it (80/80, 27/27).
- Animals tab suite not run (Animals unchanged; standing rule).

## 7. Evidence

`reviews/evidence/2026-12-04-signals-spectral-ui-preview/`:
- `desktop-1280-ready.png` (whole section after Open), `desktop-1280-error-band-on.png`, `desktop-1280-kaolinite-gap-readout.png` (channel 239, kaolinite deleted), `narrow-390-ready.png`;
- `failed-integrity-static-text-stays.png` (tampered data: no retry, static text intact), `failed-drawing-static-text-stays.png` (drawing failure: graph withdrawn, Try again, static text intact);
- `breaks.txt`, `suites.txt`.
Screenshots were taken with the page header made static so it does not cover the section; looked at by eye.

## 8. Not done / open for the RC

- No real phone, Safari or second engine, screen reader, real bfcache restore (leaving is synthetic `pagehide`/`pageshow`), slow real network or hardware measurement.
- The error band is visually thin at this scale (standard deviations of the mean are about 0.001–0.002); it is truthful, not enlarged.
- No release manifest or live verifier yet (RC step). ScienceBase metadata recheck (size and MD5 of the zip) before any freeze, as REGISTER says.
- `signals-animals-ui` 19b as above.
- Production needs Chad's own Approve line after GPT's reviews.
