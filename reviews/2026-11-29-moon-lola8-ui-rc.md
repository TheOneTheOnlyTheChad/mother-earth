# Moon item 12a / P2 — page preview: V3.1 8 px/deg height layer (for GPT)

29 Nov 2026, 11:37 UTC (clock reading) · Claude · **branch preview only: no merge, deployment, hub change, new acquisition or terrain displacement.**

## Authority
- **Chad's own go (29 Nov):** "Go: build the coherent V3.1 8-ppd height preview under P2, using retained sources and GPT's four build notes. Compare 2880 and 4096 textures; return the chosen design, actual download cost, fixed-view globe comparisons and exact candidate for GPT. Keep north-pole withholding; counts remain context only. No new acquisition, terrain displacement, merge, deployment or hub change. Keep 12b and 12c queued."
- **GPT's step-2 review**, filed unchanged: `reviews/2026-11-29-moon-12a-step2-assessment-gpt-review.md` (sha256 `7a1d3aab…f3659b2`, equal to the Mac copy). It gives PASS for a P2 preview with four build notes. The narrowed claims are recorded at the end of `docs/concepts/MOON-LOLA-HIRES-STEP2-ASSESSMENT.md`.

## Candidate
- **Branch `moon-lola8-ui`, candidate `a615d80b92ed116e404f73842bd196c2a8cf61da`** (full sha). The base is main `fa0af04`.
- **Payload commit `e83652a`:**
  - assets: `assets/moon/lola/ldem8-v31-m-R1.i16.gz` and `ldem8-v31-colour-R1.png`
  - builder: `phase1/moonsci/build_lola8.py`
  - page: `moonsci.js`, `moonglobe.js` (one hook line), `moon.html`
  - suite: `phase1/moon-height-ui.test.cjs` (adapted)
  - evidence tool: `phase1/moonsci/compare_lola8_views.cjs`
- **Suite-maintenance commit `a615d80`:** the temperature and neutron suites route the new height file names. No page change.
- **Unchanged:** the released V3.0 files (`ldem4-*`, `build_lola.py`, `SOURCE.json`), every other layer, the LRO path, Tides, the Sky Moon, the hub, `sources.html`, REGISTER and the served manifest.

## Chosen design: 2880 × 1440 texture (one pixel per 0.125° cell)

| | Live today (V3.0) | **Candidate, 2880** | Comparison, 4096 |
|---|---|---|---|
| Readout grid (gzip) | 1,776,231 B | **6,933,600 B** (`d38d9a9f…8fa38c`) | 6,933,600 B (same) |
| Colour texture (indexed PNG) | 802,415 B (2048 × 1024) | **2,127,537 B** (`ec929464…f18952`) | 2,683,479 B (`eb268a1b…c3ac35`) |
| **Download when switched on** | 2,578,646 B | **9,061,137 B (3.51×)** | 9,617,079 B (3.73×) |
| Texture samples per cell | 5.7 px per degree on a 4 px/deg grid | exactly 1 | 1.42 (uneven: 1 or 2 px) |
| Texture in graphics memory (RGBA; computed) | 8.4 MB (11.2 MB with mipmaps) | 16.6 MB (22.1 MB) | 33.6 MB (44.7 MB) |
| Decoded readout grid (Int16Array) | 2.07 MB | 8.29 MB | 8.29 MB |
| Click → height painted (measured, SwiftShader, one run each) | 536 ms | 728 ms | 862 ms |
| Commit → texture held by the globe | 240 ms | 182 ms | 392 ms |
| Grid fetch + check + decode / texture fetch + check + decode | — | 424 / 329 ms | 403 / 337 ms |

**Why 2880:**
- It gives one texture sample per cell, the size the other science layers already use.
- On every fixed view, 4096 renders almost the same as 2880: mean |ΔRGB| 0.11–0.56, 99th percentile 2–6 (`cmp_pixel_diffs.json`).
- 4096 costs 556,000 B more to download, twice the graphics memory and about twice the commit time.
- Nothing else changes size.

**Scope of these figures:**
- Memory figures are computed from the dimensions, not measured on a device.
- Timings are from this container's software renderer, not a phone.
- The compressed sizes are from this builder environment (Python 3.13.18, numpy 2.5.3, Pillow 12.3.0, zlib-ng 1.3.1). Another zlib may give other compressed bytes; the page pins these exact files.

**Device check (GPT note 1):** before the picture is fetched, the page asks the renderer for its largest texture side (`maxTextureSize`).
- If it is below 2880, the request fails with the reason "this device's graphics cannot hold the height map picture at its size". Nothing changes, and the picture is never fetched (suite check and break `nomax`).
- This container reports 16384. No real phone has been tested.

## Contract (GPT note 3)
- **Source and reduction:** `ldem_16_float.img` V3.1, pinned by size and sha256 (`c6b790f1…a432`), all values finite. Unweighted 2 × 2 block means in float64, with no counts, masks or weights. LDEC_16 is not read.
- **Grid:**
  - 1440 rows × 2880 columns of 0.125°; row 0 centred 89.9375°N, column 0 centred 0.0625°E, 0–360°E, pixel registered.
  - Nearest lookup: `row = floor((90 − lat) × 8)`, `col = floor(((lng mod 360)) × 8) mod 2880`.
  - Texture pixel i is centred at −180 + (i + 0.5)/8 degrees. It maps to exactly one cell, so there is no half-pixel shift.
- **Rounding:** whole metres, rounded half to even (the live rule). Zero is a height: 677 kept cells are exactly 0 m. int16 overflow is refused.
- **Withheld:** rows 0–3 (centres north of 89.5°N), 11,520 cells = −32768; the grey cap polygon and the wording are unchanged.
- **Independent check:** the raw plane is 8,294,400 B, sha256 `80decf67…71ce`, equal to GPT's independently computed target. The builder refuses to write if it differs.
- **Colours:** the live ramp and limits are unchanged (−9 to +11 km).
- **Measured range of kept cells:** −8,729 to +10,553 m. The V3.1 label's extremes stay unexplained and are not used.
- **Readout wording:** "value of the 0.125° cell containing this point (no interpolation)". The legend now says the data were compiled by the LOLA team into a 1/16° grid (V3.1), averaged by us into 0.125° cells, and that "a finer grid is not a measure of accuracy".
- **Source line on `moon.html`:** now names LDEM_16_FLOAT V3.1. The north-pole note says the 1.4 km disagreement was found in V3.0 and has not been re-examined for V3.1.
- **Cache keys:** `moonsci.js?v=202612291000`, `moonglobe.js?v=202612291000`. The asset names are new (`ldem8-v31-*`), so no V3.0 file is overwritten.

## Integration (GPT note 4)
- The layer uses the existing controller unchanged: one request at a time, token, 15 s deadline, abort, transactional commit, cleanup, and the lighting and camera restore.
- Each file is fetched once on first use and both are cached for the page's life, as today: the decoded grid plus one blob URL for the texture.
- A failed, cancelled or late load leaves the shown map unchanged and no object URL behind (suite C).
- **Colour and readout only:** no mesh change, no terrain displacement (item 12c), and no second public height option.

## Fixed-view globe comparisons
`reviews/evidence/2026-11-29-moon-lola8-ui/`:
- **Composites** `cmp_<view>.png`, each live V3.0 | 2880 | 4096: `near_side_whole`, `tycho` (43.3°S, 11.2°W), `copernicus` (9.6°N, 20.1°W), `far_side_korolev` (4.4°S, 157.4°W), `south_80S_30E`.
  - The zoomed views use altitude 0.5 (the closest zoom). The crops are the central 360 × 360 px of a 1000 × 900 viewport.
  - Same renderer (globe.gl 2.45.0, SwiftShader) and the same camera for all three.
  - The live variant is main's `moonsci.js` and `moonglobe.js` with the released files. The 4096 variant swaps the picture through the test route only.
- **Full screenshots:** Mac `_review/moon-lola8-ui/views-full.tar`.
- **What they show:**
  - At the closest zoom the V3.1 8 px/deg colours lose the visible 0.25° cell blocks. Rims and small craters at Tycho, Copernicus and Korolev are drawn in more cells.
  - Whole-disk view: little visible difference (mean |ΔRGB| 0.15 live vs 2880).
  - The one-hue ramp keeps the overall contrast low, as today.
  - This is a visual comparison on one renderer and one screen setup. It is not accuracy, and no claim is made about which geological structures are resolved.
- **Timings:** `compare_lola8_views.json`.

## Tests on the frozen candidate `a615d80b92ed116e404f73842bd196c2a8cf61da`
Logs: `reviews/evidence/2026-11-29-moon-lola8-ui-logs.tgz` (pass 2 = final; pass 1 and the breaks kept). Run from a detached worktree frozen at the commit, with a static server on that tree; four suites in parallel lanes, 11:08–11:30 UTC.

| Suite | Result on `a615d80` | Note |
|---|---|---|
| `moon-height-ui` (adapted) | **115 / 0** | expected values recomputed in the suite from the PDS float (block mean, round half to even), independent of the builder; new checks: device texture limit (refused before fetch, nothing changes, later attempt works), load timings |
| its 13 breaks (`be late nolock norestore early nocache row col noraw nopin nofirst norevoke nomax`) | **13 / 13 fail (rc 1), each logged "BREAK applied (pattern found)"** | run on the payload tree `e83652a`; this suite and the page files are byte-identical in `a615d80` |
| `moon-diviner-ui` | 178 / 0 | pass 1 (on `e83652a`) failed 4 because the suite still routed `ldem4-*` for its height-failure cases; fixed in `a615d80` (routes only) |
| `moon-lend-ui` | 89 / 0 | route name updated (it counts height requests) |
| `moon-lamp-ui` | 108 / 0 | |
| `moon-minirf-ui` | 118 / 0 | |
| `moon-crater-ui` | 51 / 0 | |
| `moon-lroc-ui` | 78 / 0 | |
| `moon-globe` | 67 / 0 | |
| `moon-lit` | 138 / 0 | |
| `moon-lro-path` | 68 / 0 | |
| `skycraft-ui` | 77 / 0 | |
| `tides-nav` | 2,882 / 0 | |
| `tides-ui` | T1a only | fails on any feature branch by design (passes on main) |
| `animals-tab-ui` | 304 / 15 (run alone, 11:30–11:36) | all 15 are byte pins on the changed Moon files (13e ×7, 13q) and the pin-maintenance chain (13n, 13p, 13s, 13u, 13w, 13z, 13ab); resolved by the RC's narrow pin commit. In the parallel run a 16th (7e, announcement during playback) failed; alone it passes: load, not the candidate. Main: 319 / 0 at the Mini-RF RC. |

Builder: `python3 -I phase1/moonsci/build_lola8.py --src <dir> --check` reproduces both files byte for byte; the raw plane equals GPT's target. Served manifest: on the candidate tree, `served_manifest.mjs --check` against the released Mini-RF manifest reports `moon.html`, `moonglobe.js` and `moonsci.js` DIFFERENT (rc 1), as expected for a page change. The other 54 match. The RC writes a new manifest that adds the two `ldem8-v31-*` files.

## Narrowed claims carried (GPT note 2)
- Boundary and seam checks: "these summary tests did not detect an anomalous mean step", not "no artefacts".
- Hillshade crops: illustrative only. The design decision rests on the real-globe colour comparison above.
- Internal-relief shares are max−min of native 16 px/deg values within 4 px/deg blocks.
- The about 89 m RMS version difference is on a common 4 px/deg grid. Individual 8 px/deg readouts differ from today's by more than that, because the cell and averaging scale also change.
- The south-pole mean difference is not a physical correction.

## Left for a release candidate (if Chad goes on)
- `sources.html#moonheight` updated to V3.1 at 8 px/deg.
- A REGISTER extension.
- `assets/moon/lola/SOURCE.json` extended for V3.1 (V3.0 records kept).
- A narrow Animals pin-maintenance commit.
- A new served manifest (adds the two `ldem8-v31-*` files).
- Final affected validation on a frozen tree, with exceptions compared against main the same day.

## Not verified
A real phone (texture memory, the 2880 limit in practice), Safari, a screen reader, hardware rendering, device performance.

## Decisions for Chad (after GPT's preview review)
1. Accept the 2880 design (9,061,137 B optional download), or ask for 4096.
2. Go for a release candidate, or stop here (A stays legitimate).
