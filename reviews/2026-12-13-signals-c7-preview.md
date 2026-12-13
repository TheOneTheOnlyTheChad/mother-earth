# SIGNALS C7 branch preview — Sentinel-2C beside the §1 Landsat views, for GPT's review

13 Dec 2026 · Claude · branch `signals-c7-build` from `signals-c7-assessment` `6f381b6ec0207d6f3b213da36050c648d5a9ea80` (assessment rev 2.3; main `1338ff1e`). **Preview only: no merge, no deployment, no new download, no contact.** C1 untouched; the C5 manifest and verifier stay in force. The head is given in the hand-back and the next STATUS entry, because a file cannot hold its own commit sha. Times SAST.

## 0. Chad's go (13 Dec 2026, his words)
"GPT's science recheck passes. File its review and evidence unchanged. Go ahead with the C7 branch preview under assessment rev 2.3 at `6f381b6ec0207d6f3b213da36050c648d5a9ea80`. I accept the per-view reasons and planning caps: first open ≤275,000 B, later view ≤252,000 B, same-page reopen ≤260,000 B. Keep D11/D12 as adopted, with no brightness normalization or alignment shifts. D6 stays deferred. No new downloads, merge or public deployment. Return the preview for GPT's review."

## 1. Bottom line
- **Built D1–D12 as adopted:** a lazy "Compare with Sentinel-2C" panel inside §1 that follows the Landsat view through a read-only host event (thermal → natural with its line). It has per-view reasons underlays, the exact N/S boundary toggle, the D11 note, readouts naming their product, and the estimated-offset wording. ESA values are shown as delivered: no normalisation, blending or shift. D6 is not built.
- **Every accepted cap is met, measured in the browser:**
  - first use 4 requests, **262,069 B** (≤ 275,000);
  - later view NIR 213,461 B and SWIR 230,548 B, 2 requests each (≤ 252,000);
  - same-page reopen 3 requests, **247,071 B** (≤ 260,000);
  - module 14,998 B (≤ 15,000);
  - table 6,016 B (≤ 8,000) with the **exact** boundary, not simplified;
  - reasons 3,411–7,288 B (≤ 12,000);
  - `SOURCE.json` 4,792 B (≤ 6,500);
  - `signals.html` +2,119 B and `sources.html` +1,629 B (each ≤ 2,500).
- **One deviation, raised as P1 (§7):** WebP quality **q89**, not the assessment's "q90 as §1". At q90 the natural view is 256,466 B, which breaks the 240,000 B view cap and takes first use to 280,903 B, over Chad's 275,000 B. q89 is the smallest step that keeps every accepted cap. Nothing else changed to fit.
- **§1 host:**
  - bridge added: +765 B, module 24,996 B (≤ 30,000);
  - its data inventory is unchanged (same four files, byte-identical);
  - cold natural first open is 279,157 B (≤ 300,000);
  - the §1 suite passes 95/0.
- **Tests:**
  - builder 36/0 (31 fixtures, plus a byte-for-byte `--check` from the 44 files and cross-checks against science r2);
  - **all 20 builder breaks fail it**;
  - UI suite **77/0**; **all 24 UI, host and loader breaks fail it**;
  - **every other SIGNALS suite that can run here passes, except one carried failure that fails identically on main** (§5.2);
  - four release-time gates that measured this tree are frozen on their reviewed pairs (P5).
- **GPT's science r2 recheck filed unchanged.**

## 2. GPT's review filed unchanged (byte-identical to the copies in GPT's folder)
| File | Bytes | sha256 |
|---|---|---|
| `reviews/2026-12-13-signals-c7-science-r2-recheck-gpt.md` (PASS) | 5,674 | `939daa11ac562d564461b8aa4b5a36f9ea697ed267510d9e79b81622054604eb` |
| `…/2026-12-13-signals-c7-science-r2-recheck-gpt/SIGNALS-C7-SCIENCE-R2-RECHECK-EVIDENCE-2026-12-13.zip` | 32,436 | `5fa38dbfc5a7117ae0cf65f3837e20551fff100b7ef303c1dbc923217de87bfc` (internal SHA256SUMS 6/6 OK) |

**GPT's carry-forwards, and where each is met:**
- **View and reasons fetched together and committed atomically; never a new view on old reasons:** §3.4 and tests 4g, 4i, 15b.
- **Stale-generation protection and the 20 s deadline:** tests 10–14, 15, 16f.
- **Bitmap bounds:** §3.4 and tests 4m, 12b, 13d, 16a.
- **The boundary fits its table cap, not simplified:** the exact per-column split, 2,480 steps in 6,016 B.
- **Planning caps measured, not summed by hand:** §4.
- **D6 and Sentinel-1:** not built.

## 3. What changed

### 3.1 Served paths
| Path | Change | Bytes | sha256 |
|---|---|---|---|
| `signals-s2pair.js` | **new** module, lazy, SRI `sha384-fNxf4VbfHhvw5659Hd1zPaJShb9KGoYnY8zoYfXYMc7jJpu5Dbb53CNKF5ULS36f`, key `202612130720` | 14,998 | `41ba787d…7d58` |
| `assets/signals/s2pair/natural-60m.webp` | **new**, 827 × 1,139 RGBA | 237,624 | `05c4f75c…142d` |
| `assets/signals/s2pair/nir-60m.webp` | **new** | 210,050 | `9485cf27…207b` |
| `assets/signals/s2pair/swir-60m.webp` | **new** | 223,260 | `167f78cf…40a1` |
| `assets/signals/s2pair/reasons-natural-60m.png` | **new**, 4-bit palette, codes 1–7 | 3,431 | `ce503c2a…31ca` |
| `assets/signals/s2pair/reasons-nir-60m.png` | **new** | 3,411 | `6232ee56…988c` |
| `assets/signals/s2pair/reasons-swir-60m.png` | **new** | 7,288 | `c3f6696a…64b2` |
| `assets/signals/s2pair/places.json` | **new**: eight places (20 m child, product, DN, reflectance, SCL, 60 m means and per-view reason), exact boundary, classes | 6,016 | `039deb99…bcd9` |
| `assets/signals/s2pair/SOURCE.json` | **new**: inputs, grid, scaling, rules, counts, overlap statistics, registration, assets, encoder, licence | 4,792 | `8c4eef04…a3c1` |
| `signals-landsat.js` | **bridge** (§3.3); data, drawing and lifecycle unchanged | 24,996 (+765) | `e1a73681…a9d1` |
| `signals.html` | §1: `#em-view` and a new `#s2` panel wrapped in `.s2-pair`; inline loader; host loader key/SRI restamped (`202612130700`, `sha384-3FIxEEkU…1nGC`). **Outside this insertion and the host loader line the page equals main** (test 0h) | 133,618 (+2,119) | `f7c2dba0…4d0e` |
| `sources.html` | new paragraph `#signals-em-s2` (products, rules, D11 statistics, offset wording, files, credit and terms) | 260,321 (+1,629) | `020452e2…e497` |

**§1's eight Landsat data files are byte-identical to main** (test 0i).

**Manifest dry run (not a release manifest):**
- `phase1/signals/release_manifest.mjs` was run against the in-force C5 manifest on a clean export of this tree.
- Result: **187 paths: added 9, changed 3, removed 0**, exactly the table above (`c7-preview-manifest-dry-run.json`).
- The tool covers SIGNALS asset folders by name, so it would have left out the new folder. **Coverage is extended now** (`assets/signals/s2pair/`), following C5's precedent, so the RC needs no separate tool change.

### 3.2 Not served
- `phase1/signals/build_s2pair.py` (builder);
- `phase1/signals/test_build_s2pair.py`;
- `phase1/signals/s2pair_sri.mjs`;
- `phase1/signals-s2pair-ui.test.cjs`;
- this record and its evidence.

**Data stay private.** The 44 ESA files remain on the Mac (`_source-data/signals-sentinel2-c7/`). For the build they were copied as a working set into Claude's own container, verified there 44/44 against ESA's SHA3-256 (and re-verified by every builder run), and never committed. They are removed at close-out with the other container scratch. Git holds only the derived pictures, underlays and tables.

### 3.3 The host bridge (assessment §7.1)
- `signals-landsat.js` dispatches `sg:landsat` on `document` with a **frozen** snapshot `{gen, state, view, vstate, sel, released}`. The same object is kept as `__sgLandsatState.snapshot`, so a late module starts from it.
- **Sent:**
  - on open (`loading`; needed for the "Waiting for Landsat…" state);
  - after the commit;
  - after every later render of the committed view (view loads, switches, toggles);
  - after a place selection;
  - on failure;
  - on `pagehide` (`released: true`).
- Nothing is emitted while the host is still preparing its first view, so the panel never sees a half-built host.
- **The panel never writes host state.**

### 3.4 The panel (`signals-s2pair.js`)
- **States (§7.2):**
  - the inline loader shows the host-state texts before the module exists;
  - after it loads, the module keeps them;
  - **a host release or any new host generation retires the panel at once:** abort, close bitmaps, `gen++`, then "Released; open again to reload".
- **One attempt, one deadline (§7.4):**
  - the 20 s runs from the click (covering module, bodies, hashes, schema, decode with exact 827 × 1,139 checks, drawing and the reveal) or from receipt of a host event for an automatic view change;
  - one retry per file, on a network failure only;
  - a crossing at any point fails the attempt and discards the hidden figure.
- **Atomic views:**
  - each view is drawn, with **its own** reasons underneath, into a fresh off-screen canvas, which replaces the shown one only when complete;
  - label, legend, alt text, excluded share and readout are updated in the same step;
  - on failure the previous complete view stays **with its own label**, and the status names the failed view and why, until a new attempt starts.
- **Memory:**
  - at most **two decoded view bitmaps** (current plus one cached; the other is closed before a third is decoded);
  - the reasons bitmap exists only while composing and is closed immediately;
  - the reasons **bytes** (hash-checked, 3–7 KB) stay cached, so returning to a cached view makes no request;
  - two canvases exist only during a swap;
  - this keeps the "≤ about 12 MB decoded" bound with per-view underlays.
- **Readout:**
  - for the place selected in Landsat: the 20 m child holding the Landsat pixel's centre, with its product, class, DN and reflectance per band;
  - the 60 m cell mean beside it, labelled; "—" with the reason when the cell is excluded in this view;
  - the mark sits on that child.
- **D11:**
  - "Show product boundary" is a real button with `aria-pressed`, off by default, drawing the exact split;
  - the note text is as in assessment §6.2;
  - credit and Sources link are given;
  - the offset reads "about 4 m in tested land windows; no shift applied", never "agree within".
- **Layout:** two equal columns at ≥ 1,100 px (`minmax(0, 1fr)`); stacked below that, with no horizontal overflow at 390 px. In the side-by-side layout §1's wide place table scrolls inside its own column (its existing `overflow-x: auto`).

### 3.5 The builder (`build_s2pair.py`)
- **Inputs:** all 44 Set A files are checked against ESA's checksums. Offset and quantification are read per band from each product's `MTD_MSIL2A.xml` and must be the documented −1000 / 10000. Mask grids, layer counts, binary QUALIT and the DETFOO domain (0–12) are validated; an unknown SCL code stops the build.
- **Rules:** exactly assessment rev 2.3 §3.3–§3.5.
- **Outputs:**
  - views `assets/signals/s2pair/{natural,nir,swir}-60m.webp`;
  - per-view reasons `reasons-{view}-60m.png`;
  - `places.json` and `SOURCE.json`.
- **Checks on what it wrote:** exact dimensions; for each view, **alpha 0 ⇔ a non-zero reason in that view's own underlay**; the boundary decodes back exactly.
- **Cross-checks against science r2 (pinned by sha256):**
  - shown cells inside the crop 936,183 / 936,193 / 932,815;
  - overlap medians and populations per band;
  - registration correction −3.0 m east and −3.0 m north, recomputed from the filed windows.
- **`--check`** rebuilds and requires every asset and the module's builder block to be byte-identical.
- **Environment:** Python 3.13 (container), Pillow 13.0.0, NumPy 2.5.3, rasterio 1.4.4 with GDAL 3.10.3 (JP2OpenJPEG), scikit-image 0.26.0. The WebP bytes depend on the Pillow/libwebp version; `SOURCE.json` records it.

## 4. Measurements (Claude, container Chromium via Playwright 1.63.0, fresh, this tree)
| Item | Measured | Cap | |
|---|---|---|---|
| First use (module + natural + its reasons + table) | **4 requests, 262,069 B** | ≤ 275,000 B (Chad) | within |
| Later view NIR (view + its reasons) | 2 requests, 213,461 B | ≤ 252,000 B (Chad) | within |
| Later view SWIR | 2 requests, 230,548 B | ≤ 252,000 B (Chad) | within |
| Back to a cached view / thermal fallback to a cached natural | 0 requests | — | |
| Same-page reopen after release | **3 requests, 247,071 B**; module not refetched | ≤ 260,000 B (Chad) | within |
| Fresh-page reopen | as first use: 4 requests, 262,069 B | ≤ 275,000 B | within |
| Module | 14,998 B | ≤ 15,000 B | within (2 B) |
| Views | 237,624 / 210,050 / 223,260 B | ≤ 240,000 B | within |
| Reasons | 3,431 / 3,411 / 7,288 B | ≤ 12,000 B | within |
| Table (with exact boundary) | 6,016 B | ≤ 8,000 B | within |
| `SOURCE.json` | 4,792 B | ≤ 6,500 B | within |
| `signals.html` / `sources.html` growth | 2,119 / 1,629 B | ≤ 2,500 / ≤ 2,500 B | within |
| §1 host module / cold natural first open | 24,996 B / 279,157 B (5 requests) | ≤ 30,000 / ≤ 300,000 B | within |
| Fault and retry traffic | counted by the tests (5a, 7b, 8a, 9a), not inside the caps | — | |

Compressed transfer on Pages is not measured (not assumed).

## 5. Test results (fresh, this tree; logs in `reviews/evidence/2026-12-13-signals-c7-preview/logs/`)

**Builder** (`SIGNALS_S2_SRC=… python3 phase1/signals/test_build_s2pair.py`): **36/0.**
- 31 fixtures on the pure core (assessment §3.5 and rev 2.3):
  - cloud child → cell excluded;
  - straddling cell with one child not acquired → "not acquired";
  - the guard;
  - N cloud stands over S clear;
  - every band from the source product;
  - SCL 0 → not acquired; SCL 12 and 255 stop the build;
  - QUALIT 3 at one 10 m pixel moves the source; in both products → none;
  - QUALIT 7 in B11 excludes SWIR only, and the source map is unchanged;
  - QUALIT 8 at one 10 m pixel of B02 excludes natural (any-of-four);
  - QUALIT read from the source product only;
  - marks; precedence; DN 65535;
  - S supplies the south;
  - offset once; mean of nine; round-half-even; any-of-nine; any-of-four;
  - exact boundary round trip, and an island holds;
  - registration sign on a known translated fixture (content 2 px east → correction west, within the Hann-window bias of 0.05 px);
  - a textureless pair → "inconclusive";
  - the 827 × 1,139 grid.
- Then `--check` against the committed assets and module block, and the science r2 cross-checks.

**Builder break sweep:** see §5.1.

**UI suite** (`phase1/signals-s2pair-ui.test.cjs`): **77/0.**
- **Static (0a–0j):** pins and SRIs; module and asset caps; page growths; page outside the insertion equals main; §1 data files equal main; table shape.
- **Host bridge (1b, 1f, 1g):** loading → ready events; the frozen retained snapshot; selection and release events.
- **§1 first open unchanged (1c, 1d).**
- **§7.2 states, and nothing fetched before the button (1a, 1e, 1h, 2a, 3a).**
- **First use:**
  - exactly 4 requests ≤ 275,000 B (4b, 4c);
  - in-page independent composition: canvas = picture where opaque, = **its own** reasons where transparent, for natural, NIR and SWIR (4d, 4g, 4i);
  - label and alt text (4e).
- **Following:**
  - 2 requests per later view ≤ 252,000 B (4f, 4h);
  - a cached view costs 0 (4j);
  - thermal → natural with its line, and back (4k, 4l).
- **Memory bounds (4m).**
- **Readout and mark on the right child (4n, 4o).**
- **Boundary off by default, then drawn at the exact split (4p, 4q); D11 note, offset wording and credit (4r).**
- **Faults:**
  - tamper → failed (5a);
  - schema tamper (6a);
  - later-view 404 keeps the previous view and label; no retry on HTTP; the message survives later host events (7a–7c);
  - one network failure → retry, two → failed (8a, 9a).
- **Deadlines:**
  - late module (10a, 10b);
  - leaving while the module loads (10c, 10d);
  - late body or hash (11a, 11b);
  - late decode, closed (12a, 12b);
  - crossing while composing (13a) and **after the panel is built, before the reveal (13b)**;
  - a view change whose decode outlives its deadline: kept, and the late bitmap is closed and never cached (13c, 13d);
  - an automatic view change past its deadline (14a, 14b).
- **Rapid switching:** the label never runs ahead of the picture; a superseded view is never shown (15a, 15b).
- **Release:**
  - pagehide closes every bitmap (16a);
  - same-page reopen 3 requests ≤ 260,000 B (16b);
  - a second module evaluation exits and keeps one controller and one listener (16c, 16d);
  - **a new host generation without pagehide retires the panel at once** (16f, 16g).
- **Layout:** side by side at 1,400 px; stacked with no overflow at 390 px (18a, 18b).
- No page errors (4s).

**UI break sweep:** see §5.1.

**Existing suites on this tree:** see §5.2.

### 5.1 Break sweeps
**Builder (20 breaks, `builder-break-sweep.sh`): all 20 fail the builder test.** Logs: `logs/builder-break-sweep-summary.txt`.
- **Caught by the fixtures (the real-data check then reports itself skipped):**
  - `offset-none`, `offset-twice`;
  - `mean-loses-child`, `per-band-fallback`, `scl-chooses-source`;
  - `scl-kept`, `granule-dropped`, `detfoo-ignored`, `scl0-opaque`, `unknown-scl-accepted`;
  - `qualit14-ignored`, `qualit58-kept`, `qualit-changes-source`, `qualit-other-product`, `flag-all4`;
  - `sign-reversed`.
- **Caught by the real-data `--check`, each for the intended reason:**
  - `b08-for-b8a` (an unpinned input);
  - `drop-edge` ("20 m window is not 3,417 × 2,481");
  - `warped` ("picture is not 827 × 1,139");
  - `shared-underlay` ("excluded cells and its reasons underlay disagree").

**UI, host and loader (24 breaks, `ui-break-sweep.sh`): all 24 fail the UI suite.** Logs: `logs/ui-break-sweep-summary.txt`.
- **Module (19):**
  - `eager-load`, `no-hash`, `shared-reasons`, `label-early`, `late-follow-adopted`, `no-release`;
  - `keep-old-pics`, `reasons-leak`, `no-final-deadline`, `previous-lost`, `second-eval`, `mark-on-cell`;
  - `boundary-on`, `no-d11-note`, `agree-within`, `retry-any`, `no-thermal-line`, `note-lost`, `budget-over`.
- **Host (3):** `host-no-select-event`, `host-mutable-snapshot`, `host-no-release-event`.
- **Loader (2):** `loader-enabled-early`, `loader-no-pagehide`.

A break counts as caught only if the suite ran and reported at least one failed assertion. An edit that does not apply exits 2 and counts as **not** caught.

### 5.2 Existing suites
| Suite | This tree | Note |
|---|---|---|
| `signals-s2pair-ui` (new) | **77/0** | |
| builder `test_build_s2pair.py` (new) | **36/0** | |
| `signals-landsat-ui` | 95/0 | host first open measured 279,157 B |
| `signals-nav` | 3,886/0 | |
| `signals-ui` | 66/0 | |
| `smoke-fixes` (with `serve-core-on.py`) | 114/0 | |
| `historical-gates` | **52/0** (was 44/0) | four gates frozen, see P5 |
| `signals-schumann-longterm-ui` | 111/0 | 0h now historical |
| `signals-soundscape-ui` | 80/0 | 0g now historical |
| `signals-seismic-compare-ui` | 91/0 | 15 now historical |
| `signals-spectral-oli-ui` | 84/1 | **0d carried:** fails identically on main (17,062 B there; 19,181 B here); 0e now historical |
| `signals-animals-ui` | 108/0 | |
| `signals-bandplan-ui` | 80/0 | |
| `signals-c8-solar-ids` | 29/0 | |
| `signals-gw-ui` | 179/0 | |
| `signals-infrasound-ui` | 122/0 | |
| `signals-iono-ui` | 38/0 | |
| `signals-overview-ui` | 46/46 | |
| `signals-radio-ui` | 35/0 | |
| `signals-radioastro-ui` | 57/57 | |
| `signals-schumann-ui` | 153/0 | |
| `signals-seismic-ui` | 80/0 | |
| `signals-seismic-targeted` | 53/0 | |
| `signals-solar-ui` | 76/0 | |
| `signals-sound-ui` | 87/0 | |
| `signals-spectral-ui` | 87/0 | |
| `brand-ui` | 2,204/0 | |
| `freshness-wording-ui` | 156/0 | |

**Not run:**
- `signals-iono-activated` and `signals-magnetic-ui` need private inputs not in this container (C7 changes no §9 file and no §9 asset);
- `signals-iono-disabled`, by design on an activated tree;
- `kept-ui` (World View checks against the live hub; fails identically on main);
- Animals.

**Container setup, not code:** `pngjs` and the `@fontsource` faces plus `globe.gl` that some suites read from `/home/claude/spike` were installed for these runs.

## 6. Found and fixed during the build (disclosed)
- **A failed view's message was lost on the next host event.** The suite caught it (7a): a place selection re-labelled "Showing natural colour" and erased "the SWIR view couldn't be loaded". The failure note is now part of the label state; it is tested (7c) and has its own break (`note-lost`).
- **My first UI break sweep was invalid.** While making the manifest dry-run export I ran `git stash -u` / `git stash pop`, which briefly removed the untracked test file, so most runs failed with "module not found". The sweep also counted any non-zero exit as "caught". Both are fixed:
  - the sweep now counts a break as caught only when the suite ran and reported failed assertions;
  - it was rerun in full.
- **The valid sweep found four tests that didn't exercise their path:**
  - the host release was only tested together with the page's own `pagehide`, which the panel also hears;
  - the final deadline was only crossed while composing, where an earlier check catches it;
  - a late decode after a view-change deadline was never tested;
  - the loader's own `pagehide` was only checked after the late module had already replaced the text.

  Added tests 16f/16g, 13b, 13c/13d and 10c/10d. Every break now fails the suite.
- **A late module still runs.** The loader removes the script element at the deadline, but a browser still evaluates a removed script that was already fetching. The late module therefore defines its controller, but fetches nothing, shows nothing and leaves the failure message (10b). The §1 loader has the same property.
- **The 20 m registration fixture** reads −1.95 px for a 2 px shift on a 128 px window (Hann-window bias). The fixture checks sign and magnitude within 3 m; the science r2 windows (256 px) give exact 0.05-cell steps.

## 7. Points for decision
- **P1 — WebP quality (Chad, with GPT).** The assessment says q90 "as §1". Measured from the builder's own arrays:

| Quality | Natural | NIR | SWIR | First use |
|---|---|---|---|---|
| q90 (spec) | 256,466 | 225,610 | 238,250 | 280,903 B: over 275,000 |
| **q89 (built)** | 237,624 | 210,050 | 223,260 | **262,069 B** |
| q88 | 229,080 | 198,018 | 215,152 | ≈ 253,500 B |

  - **Options:**
    - (a) keep **q89**, with all accepted caps unchanged (built; recommended);
    - (b) q90 with raised caps (view ≤ 260,000 B, first use ≤ 285,000 B, same-page reopen ≤ 270,000 B).
  - Either is reproducible from the same builder (one constant, `WEBP_Q`).
  - Readout values come from the table, not the picture, so the choice affects only picture appearance.
- **P2 — Bridge emissions (GPT).** The host emits on `loading` and after every render of the committed view, not only "after each committed render". `loading` is what drives "Waiting for Landsat…" (§7.2). The extra emissions are idempotent for the panel.
- **P3 — Memory wording (GPT).** "One underlay" is met as "the reasons bitmap is closed once composed; its hash-checked bytes stay cached" (§3.4). Two canvases coexist only during a swap.
- **P5 — Four release-time gates frozen (GPT), tests only.** C7 legitimately changes `signals.html` and §1. Four gates still measured *this tree* against an old base, so they failed by construction:
  - C3 0h and C8 0g: every loader of the old base byte-identical; the §1 loader's SRI is restamped;
  - C5 15: page growth since `9cb17b1`, now 4,297 B;
  - C2 0e: "section 1 unchanged".

  Each now runs in `phase1/signals/historical-gates.cjs` on its own reviewed pair, read from Git objects, with the assertion and cap unchanged and a fault control. This is the treatment the C5 preview gave C4's 0g/0j (T1), and before that the C4 preview gave C13's.
  - C3 0h on `8a86c9d`/`cb4e0fe` (14 loaders);
  - C8 0g on `bba73d2`/`be06388` (15 loaders);
  - C5 15 on `f5aa961`/`9cb17b1` (2,178 B);
  - C2 0e on `05ef230`/`e4e3e75`.

  The gate test is 52/0: each new fault control fails exactly its own gate, and the shallow-clone control covers twelve gates. It can be split out if preferred.
- **P4 — Layout (GPT).** In the two-column layout §1's place table scrolls sideways in its column. Alternative: the grid only for the figures (needs a different host structure; not done).

## 8. Limits (carried)
- **Not tested:** physical phones, Safari/iPhone, VoiceOver, a real back-forward cache (events are synthetic), slow real networks, Pages compression.
- **Science limits as assessment §8:**
  - two instruments and processings;
  - about 14 minutes apart;
  - no thermal band;
  - SCL is a classification;
  - the registration is diagnosed and not applied;
  - the D11 inter-product difference is disclosed, not explained;
  - historical, not live.
- **RC work, not done here:** REGISTER entry, the real manifest and pinned verifier from a clean export, the manifest-tool note text, the release record. Production needs Chad's own "Approve: …" line naming the exact candidate commit.
- **Carried and untouched:**
  - C1 protected private preview; the C5 pins;
  - all other SIGNALS items; O1–O3, O5–O9;
  - ATAP follow-up only after 15 Jan 2027, drafted to Chad first;
  - the XRS re-release recheck on or after 18 Dec.
