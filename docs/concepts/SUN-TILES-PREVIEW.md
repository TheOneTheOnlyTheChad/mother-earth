# Sun viewer (tiles host): branch preview record, for GPT's review

**Rev 2, 18 Dec 2026 · Claude** (rev 1 was the reviewed head `ad85809d`; GPT's review: REVISE R1, R2, E1). Branch `sun-tiles-preview` from main `8bfffe226cab505643e2e196088f78ed8c3b78b8`, built to `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` rev 2.1 (GPT focused PASS; branch `sun-layout-assessment` at `ae3bb7fd`). Preview only: no merge, deployment, hub, Worker or setting change. Evidence: rev 2 in `reviews/evidence/2026-12-18-sun-tiles-preview-rev2/`; rev 1 in `reviews/evidence/2026-12-18-sun-tiles-preview/` (made on `ad85809d`, reused where §R2.7 says so). GPT's review is filed unchanged: `reviews/2026-12-18-sun-tiles-preview-review-gpt.md` (sha256 `c5aacb34…`) with `reviews/evidence/2026-12-18-sun-tiles-preview-review-gpt/` (zip sha256 `31ee0f50…`; its 26 members check against its SHA256SUMS).

**Chad (18 Dec), verbatim:**
- "I agree with all the recommendations" (D1–D10 as recommended, recorded in the assessment §9).
- "Yes go ahead now and when you are done Gpt can review as we normally do".
- After GPT's review: "happy with gpts's recommendation: File GPT’s review and evidence unchanged. Fix preview R1/R2, add regressions and negative controls proving they fail on the reviewed head, then rerun the focused viewer suite once. Complete E1’s missing memory accounting and qualify the record wording. Recheck sizes and fingerprints; return the exact patched preview for focused review. Reuse unchanged evidence with attribution. No merge or deployment."
  - Recorded as Chad's choice on GPT's two owner recommendations: **D7's supporting-module cap is 2,200 B** if the final patched measurements fit it (they do: +2,176 B, §5), and **the phone jump-link layout stays as built**, with its measured length disclosed (§6).

## R2. What rev 2 changes (GPT preview review R1, R2, E1)
1. **R1, focus when an acted-on control disappears.**
   - `wisprstill.js`: if the Show button has focus when it is pressed (Enter, Space or click), focus moves to the still's own heading (`#ws-h`, `tabindex=-1`) as the button is removed, so it never falls to the body during loading, after success or after failure.
   - `sun-tiles.js`: the host remembers the last focused element. When the globe reports failure, or the still finishes, and focus is on the body or on a hidden control, it moves focus to that stage's heading **only if the last focused element was inside that stage and is now hidden**. A reader working in another stage keeps their focus.
2. **R2, a late chart failure repaints its badge.** `sun-tiles.js` observes `#parker-data`'s `data-ready` attribute (the module's own released state) and repaints the badges when it changes. No click or other event is needed; `parkerdata.js` is unchanged by this.
3. **New checks** (15, in the suite; `ONLY=new` runs them alone):
   - WISPR Show by Enter and by Space: focus on `#ws-h` while loading and after success (4); Show then failure: focus on `#ws-h` (1); the still finishing while Reference is selected: focus stays on the viewer heading (1);
   - a focused Recent radio, then a late globe failure: focus on `#sg-h` (1); the same where the browser blurs the hidden control to the body, emulated (1: this Chromium keeps focus on the hidden radio, so the body path needs the emulation); a late globe failure while the drawing is selected: focus not moved (1);
   - a chart 503 held back until after start, with Measured selected and with Reference selected: the module's "Measurements unavailable", the badge "unavailable" with no click, and selection, focus and drawing unchanged (3 each, 6).
4. **Proof they fail on the reviewed head** (`negative-controls/`):

| Run | Result |
|---|---|
| Patched files | **15 / 0** (`new-checks-on-patch.log`) |
| `REVIEWED_HEAD=ad85809d` (that commit's `sun-tiles.js` and `wisprstill.js` served) | **7 / 8**: the five WISPR focus checks, the emulated blur-to-body check and both "badge becomes unavailable" checks fail (`reviewed-head-ad85809d.log`) |
| break `focusdrop` (module focus move removed) | 10 / 5: the five WISPR focus checks |
| break `nofocusrescue` (host rescue skips the body again) | 14 / 1: the emulated blur-to-body check |
| break `nochartobs` (no `data-ready` observer) | 13 / 2: both badge checks |

   On the reviewed head the plain hidden-radio check passes: there, focus stays on the hidden radio, which rev 1's rescue already handled. Its failure mode is the body case, which the emulated check covers.
5. **Focused suite, once, on the patched files: 173 passed, 0 failed** (`rev2/suite-final.log`: rev 1's 158 plus the 15). The 16 break anchors all still match the patched files (checked; rev 1's 13 break runs were not repeated and stay attributed to `ad85809d`). The run was made before the host's cache-busting version was bumped (`v=202612181500` → `202612181900`, the only later change; the SRI hashes are unchanged).
6. **E1:** retained backing-store accounting added to the memory sequence and rerun in all three modes (§6). The memory wording is now limited to what was measured, and §4 says how the full-page server differs from a `?design=full` navigation.
7. **Reused from rev 1, made on `ad85809d`, not rerun:** the released Sun suites (§4), the layout and phone measurements (§6), the 13 break runs and the screenshots. Their inputs are unchanged except `sun-tiles.js` and `wisprstill.js`, whose rev 2 additions act only on focus and on the badge repaint; the released suites run the full page, where the host isn't loaded and the Show button doesn't exist. `wispr-still-ui` was not rerun against rev 2's `wisprstill.js` for that reason; it is a candidate for the RC run.

## 0. Bottom line
- **Built as decided:**
  - six tiles in two rails of three, and one central viewer showing one stage at a time (globe, Parker drawing, WISPR still), with the inspector under it;
  - each stage is a released section moved whole;
  - tiles never load or change what is drawn;
  - an explicit WISPR Show;
  - a real, always-current full-page link;
  - the viewer still starts if the globe fails;
  - `?design=full` is the released page, and the fallback.
- **Focused suite (rev 2): 173 passed, 0 failed** (`phase1/sun-tiles-preview.test.cjs`, A1–A11, K1–K12 and the rev 2 R1/R2 checks). Rev 1 on `ad85809d`: 158/0.
  - Rev 1 (`ad85809d`): all **13 deliberate breaks fail it**, each at a named check; rev 2 adds three more (§R2.4).
  - The three structural breaks (`caveat`, `pdread`, `orphan`) were also run in full: their behavioural checks fail too (K1/K1c/K1d; K5; K9a/K9b). `split` was caught structurally (A1); see §3.
- **Released Sun suites on the full page** (rev 1, `ad85809d`, reused): `sun-globe` 103/0, `sun-reference-ui` 120/0, `parker-data-ui` 52/0, `wispr-still-ui` 22/0.
  - Two of them had one-line test updates for the D6 wording and for serving the full page (§4).
  - `skycraft-ui` stops at the same Moon-page step on **exact main** as on this branch: a carried issue from the released Moon viewer, not this change.
- **Memory (rev 2, single headless desktop SwiftShader run):** on the metrics measured (JS heap, DOM nodes, requests, three.js texture count, frames, and now retained canvas, array, bitmap and decoded-image backing stores), exact main, the full page and the viewer show the same pattern.
  - Texture count is 4 → 5 → 5, and the heap is +0.2 MB on the second cycle in all three.
  - Retained backing stores are the same objects, by size, in all three: about 24 MiB of off-DOM canvases (dimension-derived), a 2 MiB mask and a 32 MiB globe.gl buffer (measured), stable across cycles. The viewer adds none.
  - The viewer adds about 140 DOM nodes and only its own two files (§6). GPU and real-device memory are not measured or claimed.
- **Caps (D7, cap now 2,200 B by Chad's choice):** supporting-module changes **+2,176 B / 2,200 B**, met (rev 1: +2,072 B; R1 added 104 B to `wisprstill.js`). Host JS 13,308 / 14,000 B, CSS 3,206 / 5,000 B, `sun.html` +1,130 / 3,000 B; `craft.js` and `moon.html` unchanged.
- **The measured layout trade-off (GPT asked for it to be measured, not claimed):**
  - On desktop the Parker drawing and charts are one tile away: the charts start at 2,362 px instead of 3,542 px, and the drawing at the top of the viewer instead of 1,978 px down.
  - **On a 390 px phone the tiles start at 2,862 px, after the whole globe section** (released drawing: 2,419 px). The "Choose another view ↓" link at 361 px reaches them in one tap. §6 has the numbers; Chad keeps this layout as built (above).

## 1. What was built
| File | What | Size |
|---|---|---|
| `sun-tiles.js` (new) | Sun-only host. It builds the subject bar, the viewer and two rails, and moves the released sections whole: `#sun-globe` → globe stage; `#craft-view`, `#pd-state`, `#pd-read` and the measurement caveat → drawing stage; `#wispr-still` → still stage; `#parker-data` (heading and charts) → the What Parker measured inspector. It reads `SunGlobe.drawn()` once at start, then listens to `me:sun-map`, `me:craft-select` and `me:wispr`. It restores the released order on any start fault. | 13,308 B (gzip 4,814; rev 1: 12,914) |
| `sun-tiles.css` (new) | Page-scoped to `body.st-on`. ≥ 1200 px: rails either side; 900–1199 px: the rails as one row above the viewer; < 900 px: DOM order (viewer, then tiles). Badges sit in a fixed spot, so a badge never changes a tile's height (§3, the A7 finding). | 3,206 B |
| `sun.html` | An SRI bootstrap placed **before** the module scripts. It sets `ME_WISPR_DEFER` (unless `design=full`), loads the host stylesheet and then the host script, and falls back (`__stFallback`: releases the deferral, calls `WisprStill.auto()`) on a stylesheet, script or SRI failure, or after 15 s. Also the D6 wording (3 sentences). | +1,130 B |
| `sunglobe.js` | `SunGlobe.drawn()` and `SunGlobe.resize()`, defined before the early returns. `me:sun-map` is queued to the end of the current turn (so it fires after the module's words), deduplicated, and fired from `tick`, `applyMap` and `fail`. An `expired` flag. D6 wording (1 sentence). | +1,068 B |
| `wisprstill.js` | With `ME_WISPR_DEFER`: no observer; "Not loaded." with a "Show the image (39 KB)" button in the still stage; `WisprStill.load()` (idempotent), `state()`, `auto()` (released scroll loading, no duplicate observer, never restarts); a `me:wispr` event; the terminal failure rule unchanged. Rev 2: Show moves focus to `#ws-h` when it had it. | +1,104 B (rev 1: +1,000) |
| `parkerdata.js` | D6 wording only: 5 strings, including one not in the assessment's F2 list ("an arc on the orbit above" → "on the orbit"; it stayed true in the drawing stage, and it was changed for consistency). | +4 B |
| `phase1/sun-tiles-preview.test.cjs`, `phase1/sun-tiles-memory.cjs` (new) | The focused suite (pinned hub fixtures: Parker example, the skycraft read from `skycraft-fixture.mjs` for 12–20 Nov 2026, a painted sunface picture) and the memory comparison | — |
| `phase1/parker-data-ui.test.cjs`, `phase1/wispr-still-ui.test.cjs` | One-line test updates (§4) | — |

**Unchanged:** `craft.js`, `style.css`, `sunref.js`, `sunref.css`, the hub and every other page. No other page loads the four changed Sun files, so the Moon suites weren't rerun (assessment A11).

## 2. Requirements as built (assessment rev 2.1)
- **§3.4 (R1, R2): stages are whole sections.**
  - Both globe caveat paragraphs stay under the globe in released order, whatever tile is selected.
  - `#sg-opts` (both radios, `#sg-craftrow`, `#sg-key`) and `#sg-ctl` stay in their containers, so a globe failure hides them together, as released.
  - The host hides only its own stage wrappers and never a module element.
- **§3.5:** `drawn()` returns `available`, `reason`, `requested`, `committed` (from `data-map`), `reference`, `refReason`, `recent` (`ready`, `none`, `expired`, `could-not-place`; rev 2.1's "shown" is named `ready` here, because a prepared picture is valid but not necessarily drawn) and `craft`. Badges use **committed** state only.
- **§3.6, D4(a):** 0 WISPR requests until Show; then exactly 2; a second Show does nothing; failure is terminal and no Show is offered again. The full page and fallback keep scroll loading.
- **§4.5 (R3):** `#st-full` is a real `href`, rebuilt from `location` at start, on every `me:craft-select`, host `replaceState`, `hashchange` and `pageshow`. The query is kept verbatim (only `design` is replaced). Host fragments are translated (`#measured` → `#parker-data` and so on). An unmodified click uses `location.replace`; modified clicks are left to the browser.
- **D3(a):** Reference opens first. **D9:** the host starts on `DOMContentLoaded` and never waits for the globe.
- **Rev 2.1 clarifications:**
  - **WISPR start order:** fallback releases the deferral before or after `wisprstill.js` initializes; it was tested both ways.
  - **Coherent events:** the A4(g) check fails if an event is fired before the words are written.
  - **Measured layout:** §6.

## 3. Focused test evidence
Rev 1 `suite-final.log` (`ad85809d`): **158 passed, 0 failed** (about 2 minutes, headless Chromium with SwiftShader, one run). Highlights:
- **A1:** every released id exactly once; stages are whole sections; science text identical between the full page and the viewer.
- **A2:** six tile clicks, six fragment changes and the Mission/Sources jump cause zero requests and no change to G, C or W.
- **A3:** every view fragment and released id behaves as stated; `?t` and `x=1` are kept; tile moves add no history entries; `#craft-controls` focuses the slider; `#all` opens the full page.
- **K1 to K1d (R1):**
  - **K1:** Reference drawn and Recent selected: the Reference caveat stays visible.
  - **K1b:** Recent drawn and Reference selected: the Recent caveat stays visible.
  - **K1c:** spacecraft colouring on and off, shown by the module.
  - **K1d:** a reference load committing late while Recent is selected: status words, badge and one announcement, all coherent.
- **K2:** the still shows only its own date.
- **K3:** a picture expiring while the drawing shows (a real 14 s fixture): badge "expired", "No recent picture" already written, texture freed.
- **K4:** a globe hidden at start, then revealed: the renderer fills its box. Measured time to the correct size: 32 ms at 1440 px and 382 ms at 390 px (SwiftShader frames).
- **K5:** slider at 23 Dec 06:10: `#pd-read` and the measurement caveat stay under the drawing, the arc is drawn, `?t` is kept.
- **K6:** Sky with an unsupported time, then tiles, then Back to Earth: the browser lands on the Sky with `history.length` unchanged.
- **K7:** a predicted sample from the pinned fixture: charts not attached, no arc, parker badge "predicted".
- **K8:** the released cancel.
- **K9 (a and b):** the globe fails before or after the host starts. The controls are hidden together by the module, the reason is visible, tiles say "unavailable", the drawing and WISPR still work, and no hidden control holds focus.
- **K10:** WISPR Show (§2).
- **K11:** an unsupported time plus `x=1`. The `href` is read without hover or focus at start, after "View a dated example" and after three slider steps. A new tab and a same-tab click both arrive at the full page at the selected time; the same-tab click adds no history entry.
- **K12:** arrow keys move between the two radios from either globe inspector, and S stays unchanged. **A8:** tabbing never lands on a hidden control.
- **A5:**
  - a reference failure, with the released retry by re-choosing;
  - a recent hub failure;
  - example and chart failures, the chart failure terminal with the badge "unavailable";
  - the globe unaffected throughout.
- **A6:** a stylesheet 404 before WISPR initializes, a wrong script fingerprint, and a host fault after the moves all give the released page with the released order. WISPR loads on scroll, and a repeated fallback or `auto()` adds nothing. Fallback during an in-flight Show doesn't restart it.
- **A7:** no horizontal overflow at 1440, 1280, 1200/1199, 1024, 900/899, 390 and 360 px. The viewer's top is unchanged by stage switches. The globe is square at its released size.

**Deliberate breaks** (`breaks/summary.txt`; `STOP_FIRST`, run on the final files):

| Break | Caught by |
|---|---|
| `badge` (badge from the requested mode) | K1d |
| `caveat` (drawn caveat moved into an inspector) | A1; full run also K1, K1c, K1d |
| `pdread` (`#pd-read` left with the charts) | A1; full run also K5 ×2 |
| `tiledate` (the tile's date in the stage) | A4(d) |
| `noexpiry` (globe changes ignored off-stage) | K3 |
| `noresize` | K4 |
| `syncemit` (event before the words) | A4(g) |
| `noinitial` (initial `drawn()` skipped) | K9a |
| `split` (one radio in an inspector) | A1 (both radios together and visible); the suite stops before K12 because the radio can't be reached |
| `orphan` (fieldset out of `#sg-opts`) | A1; full run also K9a, K9b |
| `stalehref` | K11 |
| `push` | A3 |
| `fetch` (tile starts the WISPR load) | A2 |

The three full runs (`*-full.log`) were made one revision earlier: the module comments were then longer, and the code was identical.

**Found and fixed during the build, each disclosed:**
1. Badges at 900–1199 px changed a tile's height and shifted the viewer down (A7). Badges now sit in a fixed spot.
2. Resizing the globe on reveal needed the next frame as well as an immediate call, because globe.gl applies it late under SwiftShader. K4 now waits for the outcome and records the time.
3. A4(d) had no check, so `tiledate` first passed. The check was added and now catches it.
4. A harness fragility: the fake hub read the page's clock during a navigation and crashed two break runs. It now uses the test machine's clock, and those breaks were rerun clean.

## 4. Released Sun suites (A11), on the full page
Rev 1 evidence, made on `ad85809d`. Served by `fullpage-server.cjs`: the tree, with the viewer bootstrap removed from `sun.html`. **This is not byte-identical to a `?design=full` navigation**, which serves the full `sun.html` and lets the bootstrap return early (no host files load, `ME_WISPR_DEFER` not set). The two are expected to behave the same, because the bootstrap's only effects are skipped under `design=full`; the memory runs (§6) and K11 navigate `?design=full` itself.

| Suite | Result | Note |
|---|---|---|
| `sun-globe` | **103 / 0** | unchanged test |
| `sun-reference-ui` | **120 / 0** | unchanged test |
| `parker-data-ui` | **52 / 0** | one regex updated for the D6 wording ("the orbit and the slider are unaffected") |
| `wispr-still-ui` | **22 / 0** | it serves `sun.html` from disk, so its route now strips the bootstrap (the full page); one regex updated for the D6 wording ("does not change with the drawing’s time") |
| `skycraft-ui` | stops on the Moon page (`#craft-prev` not reachable) | **identical on exact main `8bfffe22`** (`skycraft-ui-on-main.log`): the released Moon viewer hides the LRO controls by default. Carried, not caused here |

## 5. Sizes and budgets (D7)
| Item | Cap | Measured | |
|---|---|---|---|
| Host JS `sun-tiles.js` | 14,000 B | **13,308 B** (rev 1: 12,914) | met |
| Host CSS | 5,000 B | **3,206 B** | met |
| `sun.html` growth | 3,000 B | **+1,130 B** | met |
| Supporting-module changes (total) | 2,200 B (Chad, 18 Dec; was 1,800 B) | **+2,176 B** (`sunglobe.js` +1,068, `wisprstill.js` +1,104, `parkerdata.js` +4) | met, 24 B headroom |
| `craft.js` | +0 | +0 | met |

Fingerprints, gzip sizes and SRI (recomputed and matched in `sun.html`): `rev2/sizes-and-fingerprints.tsv`.

**Cache URLs (corrected in the RC, `reviews/2026-12-18-sun-tiles-rc.md`):** this preview loads `sunglobe.js`, `wisprstill.js` and `parkerdata.js` with main's version strings, though all three change. Rev 2 of this record said that an old cached `sunglobe.js` would make the viewer fall back to the released page. **That was wrong** (GPT's rev 2 recheck): the host stores a null snapshot when `SunGlobe.drawn()` is missing and starts anyway, so an old module beside the new host gives a running viewer with stale state lines ("On the globe now: starting.", "The still now: not loaded.") and no Show button. The RC gives the three modules new version strings, and checks fresh and old-cache loading.

**Rev 1's over-cap options** (decided: (a)):
- **(a) Recommended:** set the supporting-module cap at **2,200 B** (128 B headroom).
  - The R1, R2 and R3 contract and the WISPR start-order rule GPT asked for are what cost the extra code.
  - gzip transfer is +803 B for `sunglobe.js` and `wisprstill.js` together (+396 and +407).
- **(b)** Ask for a compaction pass. The only candidates are the snapshot's two reason fields (about 90 B, which the host doesn't read) and denser code. Both make the modules harder to read for little gain.

## 6. Memory (D8) and layout, measured (single desktop-Chromium observations)
**Memory** (rev 2, `rev2/memory.json`; the same sequence twice: Recent, Reference, spacecraft on and off, drawing, measurements, WISPR, back to the globe; forced GC; one headless desktop SwiftShader run per mode):

| | after load | after cycle 1 | after cycle 2 |
|---|---|---|---|
| exact main: JS heap / textures / DOM nodes / requests | 6.23 MB / 4 / 695 / 20 | 7.17 / 5 / 708 / 22 | 7.38 / 5 / 708 / 22 |
| full page (`?design=full` navigation) | 6.24 / 4 / 698 / 20 | 7.19 / 5 / 711 / 22 | 7.36 / 5 / 711 / 22 |
| viewer (patched) | 6.29 / 4 / 806 / 22 | 7.34 / 5 / 846 / 24 | 7.54 / 5 / 846 / 24 |

**Retained backing stores (E1)**, after forced GC; identical in all three modes at every point except the WISPR picture, which appears after cycle 1 in all three:

| Item | Size | How known | Where from |
|---|---|---|---|
| Off-DOM canvases: 3 × 2048×1024 and 1 × 1×1 | 25,165,828 B (24 MiB) | dimension-derived (w × h × 4) from live canvases | the reference composite and mask working canvases (`sunref.js`) and the recent prepared canvas and 1×1 blank (`sunglobe.js`); attributed by size and source reading, not per object |
| `Uint8Array` 2,097,152 B | 2 MiB | measured (`byteLength`) | the reference mask (`sunref.js`, `W × H`) |
| `Uint8Array` 33,554,432 B | 32 MiB | measured | inside globe.gl 2.45.0 (allocation stack in the library; same in main) |
| ImageBitmaps | 0 | measured | none live after GC |
| Decoded images 120×120 and (after cycle 1) 960×1024 | 3,989,760 B | dimension-derived (natural size × 4); the decode cache isn't observable | a page image and the WISPR still |
| Globe textures in the scene: one 2048×1024 map | 8,388,608 B | dimension-derived; GPU memory not claimed | the current globe map (the renderer counts 5 textures in all) |
| The document's WebGL canvas | — | not in the WeakRef count (three.js makes it with `createElementNS`) | counted among DOM nodes |

- **Disposition (E1):** the viewer retains no backing store that the released page doesn't; both retain the same set, and it doesn't grow between cycles. About 26 MiB of the released page's own retained buffers (the off-DOM working canvases and mask) are a released-page design choice, unchanged here; reducing them would be a separate released change, which GPT did not ask for. This is one headless desktop observation: real-device, GPU and decode-cache memory are not measured or claimed.

- **Disposition (heap and counts):**
  - Stable, with no unexplained growth, context loss or page errors.
  - The texture count doesn't grow between cycles (4 → 5 → 5: the recent picture's texture stays while it is valid, as released).
  - The viewer's extra requests are its own two files; its extra DOM is the bar, rails and inspector.
  - Browser-process RSS ranges 858–917 MB across the three and isn't a page measurement.
- **Rendering while hidden:** the globe draws about 60 frames a second both when shown (120 in 2 s) and when its stage is hidden (120 in 2 s). The full page does the same when the globe is scrolled away. Idle pausing stays deferred (D10).

**Layout** (rev 1, `layout-measure.json`, made on `ad85809d` and reused: the rev 2 changes don't move layout; top positions in px from the page top):

| Width | Viewer top | Globe stage height | Drawing stage height | Charts top (Measured) | First tile | Document (globe / still) |
|---|---|---|---|---|---|---|
| 1440 | 253 | 1,710 | 1,859 | 2,362 (released 3,542) | 270 (rail) | 3,176 / 2,351 (released 6,172) |
| 1024 | 423 | 1,710 | 1,835 | 2,508 | 270 (row above) | 3,562 / 2,736 |
| 390 | 390 | 2,079 | 2,536 | 3,216 (released `#parker-data` section at 3,760) | **2,862** (jump link at 361) | 6,116 / 4,820 (released 8,155) |
| 360 | 441 | 2,201 | 2,664 | 3,416 | 3,035 | 6,625 / 5,213 |

**Reading:**
- On desktop and tablet, every view is one click from the top of the page.
- On phones the whole-section globe stage is long (both entire caveat blocks stay visible: R1 requires the displayed content's scientific context, and keeping both whole blocks is the preservation design accepted in the assessment), so the tiles come after it. The jump link reaches them in one tap, and the drawing is two taps from the top (jump, tile) instead of about 2,400 px of scrolling. Without the jump link, though, the tiles are further down than the released drawing was.

## 7. Limits and carried items
- **Rev 2 focus checks** run in one desktop Chromium; the body path of a hidden focused control is emulated (§R2.3). No screen reader was used.
- **Untested here:** real phone, Safari, screen reader, slow network, GPU performance, bfcache; one desktop-Chromium observation each for timings and memory.
- **Carried, unchanged:**
  - F1, the recent prefetch in Reference mode (D5(a));
  - the ~0.85° longitude offset;
  - `SunGlobe._probe()` in page code;
  - idle pausing (S12);
  - the Sun handover §5 items;
  - `skycraft-ui` on the Moon page (§4).
- **Not in this preview:** a release candidate, manifest or verifier (they come at the RC step); merge; deployment.
- C1, Unified Workspace and `sun-isois-proto` are untouched.

## 8. For GPT, then Chad
- **For GPT:**
  1. Do the stages, scene and inspector behaviour, and the K-case evidence meet the assessment's contract?
  2. Is the full-page `href` approach sound?
  3. Is the WISPR deferral and fallback sound?
- **For GPT's focused review of rev 2:** do the R1 and R2 fixes and their checks close the findings, and does the E1 table and disposition answer E1?
- **Chad's decisions, recorded:** D7 cap 2,200 B (met); phone layout kept as built.

## 9. Records
- Branch `sun-tiles-preview` (this commit; rev 1 was `ad85809d`). The assessment is on `sun-layout-assessment`.
- Rev 2 evidence: `reviews/evidence/2026-12-18-sun-tiles-preview-rev2/`: `suite-final.log`, `new-checks-on-patch.log`, `negative-controls/` (reviewed head and three breaks), `memory.json`, `sizes-and-fingerprints.tsv`.
- GPT's review: `reviews/2026-12-18-sun-tiles-preview-review-gpt.md` and `reviews/evidence/2026-12-18-sun-tiles-preview-review-gpt/`, unchanged.
- Rev 1 evidence (`ad85809d`): `reviews/evidence/2026-12-18-sun-tiles-preview/`:
  - logs;
  - `breaks/`;
  - `memory.json`, `layout-measure.json`, `sizes-and-fingerprints.tsv`;
  - `fullpage-server.cjs`;
  - five screenshots (`shot-*.png`).
- Main (`8bfffe22`), the 206 served pins (rechecked on an export of main: "equal: 206 paths; added 2, changed 5, removed 0"), the hub and Cloudflare are unchanged.
