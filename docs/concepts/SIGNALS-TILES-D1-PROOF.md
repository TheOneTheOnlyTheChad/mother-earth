# SIGNALS tiles and central viewer: D-1 proof (branch only), for GPT's review

Rev 4 (layout review fixes), 17 Dec 2026 · Claude. Rev 1 was reviewed at `9f4076e5`; §8 records the R1 correction (GPT recheck PASS at `34fa62a7`); §9 records the central-viewer layout step on branch `signals-tiles-layout` (GPT review: REVISE L1, L2, F1); **§10 records those fixes**. **Branch `signals-tiles-proof`, from main `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`. Not a release candidate. No merge, no main publish, no deployment.** The GloTEC pins in force on main are unchanged: manifest `e90e809c…7b46`, verifier `ae1fabb4…4481`.

## 0. Authority and inputs
- **Chad (17 Dec, verbatim):** "Bro, go ahead with D-1 only: the branch-only three-subject proof described in rev 2, carrying GPT's review conditions. Compact the phone welcome, simplify normal status text, and implement/test the viewer and subject skip links. Measure retained resources and byte costs, and return the exact preview with focused lifecycle, routing and fault evidence for GPT. No main publish or expansion to other pages; R12 stays parked and all existing protections remain."
- **Design:** `docs/concepts/SIGNALS-TILES-CENTRAL-VIEWER-ASSESSMENT.md` rev 2 (on branch `signals-design-assessment` `2dd13794`).
- **GPT's rev 2 recheck** (PASS to proceed to D-1, with refinements 1–4 as acceptance conditions) is filed unchanged: `reviews/2026-12-17-signals-design-assessment-rev2-recheck-gpt.md` (`d996c086…0120`), with its evidence ZIP (`ff6e8c2e…1222`). Both equal the Mac originals.
- **Unchanged:** Unified Workspace stays paused (its branches are untouched; this is a fresh SIGNALS-only branch). R12 stays parked. C1 and its protections are untouched. GloTEC stays a dated frame. No acquisition, provider contact or infrastructure change.

## 1. How to see it
Serve the branch (`python3 -m http.server` in the repo root) and open `signals.html?design=tiles`. Without `?design=tiles` the page is the released page: the host isn't requested, and every section shows as on main (proven by A1–A4).

The flag only selects the preview **on this branch**. It is not a deployment safeguard, and this branch is not published.

## 2. What was built

### Files (proof-local manifest against GloTEC's 202 paths)
2 added, 7 changed, 0 removed: `reviews/evidence/2026-12-17-signals-tiles-proof/proof-local-manifest.json` (`997c089b…f5f`).

| File | Change | Bytes (main → branch) |
|---|---|---|
| `signals-tiles.js` | **new**: the host | 17,992 |
| `signals-tiles.css` | **new**: the layout | 4,185 |
| `signals.html` | loader cancel hooks for the six hosted loaders; flag bootstrap; re-pins; one corrected code-size sentence (§6) | 140,670 → 145,615 (+4,945) |
| `signals-landsat.js` | ported lifecycle adapter | 24,996 → 26,489 |
| `signals-s2pair.js` | ported lifecycle adapter | 14,986 → 15,998 |
| `signals-s1pair.js` | **new** radar lifecycle adapter | 14,809 → 15,936 |
| `signals-sound.js` | ported lifecycle adapter | 27,851 → 29,790 |
| `signals-soundscape.js` | ported zero-size redraw guard | 14,964 → 15,343 |
| `signals-gw.js` | ported lifecycle adapter | 30,456 → 32,843 |

### Selective port (GPT D9)
- **What was taken:** only the five module adaptations (landsat, s2pair, sound, soundscape, gw) and their loader cancel hooks, applied as a patch from `uw-stage2a-proof` (merge base `2142b685`). Those five files on main equal that merge base, so the patch applied without fuzz.
- **What was left out:** the swell/swell-directions hooks and the `signals.js` change (swell isn't hosted in D-1), the 2.a host, its records, routes and mockups.
- **Re-reviewed as extracted:** the comments now say "Tiles-host lifecycle adapter (ported 17 Dec 2026 from the paused UW Stage 2.a proof; re-reviewed)". The loader registry is renamed `__sgLoaders`. Everything was rerun against current code (§4).
- **Radar adapter, new:** `signals-s1pair.js` gets `pause/resume/release` on the Sentinel-2 contract:
  - a load in progress is cancelled to a usable state;
  - a pending VV/VH switch is cancelled with the wanted view kept and fetched again on return;
  - a pick while paused does nothing.

  Its loader gets the same cancel hook.

### Host (`signals-tiles.js`)
- **Layout:** two rails of 7 tiles in stable domain order, with the central viewer between them. Below 1200 px the rails narrow to 184 px. Below 900 px the viewer comes first, with "Choose a signal" and the tiles below it.
- **Hosted subjects (3):** §1 satellite with Sentinel-2C and radar, §4 underwater sound with the whole day, §12B gravitational waves. Their released `<section>` elements are **moved** into the viewer, so every listener and every word stays.
- **Every other subject, At a glance and All sections** are ordinary links to the **released full page** (`signals.html#seismic` and so on), followed in the same tab. The browser's own page teardown then runs their released cleanup. **No unported module is ever hidden by the host.** An unported anchor typed on the flagged page also goes to the full page (H13).
- **Start guard:** if anything is already running (an audio element, an unported module, a pending loader, or a hosted module not idle), the host does not start, and the released page stays with a notice (I2). If the host file fails to load or fails its fingerprint, the released page stays with a notice (I1).
- **Lifecycle:** the host calls only `open/pause/resume/release` and each loader's `cancel`. It never dispatches a synthetic lifecycle event, never fetches subject data and never starts sound.
- **Retention cap:** provisional, 3 subjects (`cap=1|2` in the URL exists only to test eviction).

### Refinements from GPT's recheck
1. **Compact phone welcome:** a "Start here" panel with two sentences, a "Choose a signal ↓" link and an optional, closed "Reading the tiles" key. At 390 × 844 the first tile is at 539 px, so it is on the first screen (E1). The welcome shows no duplicate jump link and no diagnostics (E3b). No default subject is chosen and nothing is fetched (B1–B3).
2. **Skip links and keyboard order:** "Skip to viewer" and "Choose a signal" are the first two focusable elements and appear on focus. The viewer is a labelled `<section>` and each rail is a labelled `<nav>`. Choosing a tile focuses the subject's heading, and the next Tab reaches its first control. There is no positive `tabindex` and no duplicated tile trees.
3. **Status text:** one short state beside the subject title, derived from the modules' own getters, on events, with no timers or polling. The states are Not loaded · Loading… · Ready · Playing · Paused at m:ss · Released: open again to reload · Couldn't load: see below. Per-view states and retained subjects are in a closed **Details** disclosure. The modules' own wording (sizes before Open, transformation labels, caveats) is unchanged.
4. **Precise promises:**
   - selecting a hosted subject fetches no subject data or module and starts no sound (C3, C4);
   - an unported link is a normal document navigation, so its document requests are expected (H4, H5);
   - Back restores the hash, focus and truthful state, resumes nothing and revives no request (H6–H12), tested both through a **real back/forward-cache restore** and through the reload path.

## 3. Evidence: the focused suite
`phase1/signals-tiles-proof.test.cjs`: **128 passed, 0 failed** (`reviews/evidence/2026-12-17-signals-tiles-proof/logs/signals-tiles-proof.log`).

| Group | Covers |
|---|---|
| A (4) | the unflagged page is the released page |
| B (start) | start: welcome, 14 tiles, 7 + 7, hosted vs full-page links, the ionosphere's two dated entries, nothing fetched, unported sections hidden and never moved |
| C (7 × 3) | selection: route, heading focus, no fetch, no audio, "Not loaded", only that section shown, one selected tile |
| D (× 1440 and 390) | Tab and Shift+Tab, both skip links, the phone jump link (moves focus and scrolls), full Tab walk viewer → left rail → right rail, never into hidden content |
| E | phone welcome at a real 390 × 844 viewport; no overflow at 390 px |
| F0–F23, F′ | lifecycle (detail below) |
| G | eviction with `cap=1`: released, recorded, "Released" with a working Open |
| H | Back/Forward among subjects, unported exit with sound playing, real bfcache restore, reload path, unported hash |
| I | host fingerprint mismatch; something already running |

**Lifecycle detail (F):**
- leaving during **code** load cancels the loader, so the late code opens nothing (F0);
- leaving during **data** load cancels it with no late commit and truthful "stopped" wording (F1–F2);
- satellite with both comparisons ready → hidden views paused and kept ready (F3–F7);
- a radar VH switch pending while hidden is cancelled and fetched fresh on return (F8–F10);
- sound playing → leaving pauses it and keeps its position; return stays paused, with "Paused at 0:0x"; Stop still rewinds (F11–F18);
- a gravitational-wave clip pauses on leaving, nothing resumes and nothing overlaps (F19–F22);
- leaving the whole day during its load leaves nothing loading or committed (F′1).

**Back/forward cache:** Playwright disables the back/forward cache by default (`--disable-back-forward-cache`), and its headless shell can't use it. H6–H11 therefore run in the **full Chromium build with that switch removed**, where `pageshow.persisted` is true (H9a). The reload path runs with the cache disabled (H12).

**Fault controls:** 15 deliberate breaks, each re-pinned so it loads. **15/15 make the suite fail** (`logs/break-*.log`):

| Break | Result |
|---|---|
| host-no-pause | 3 failed |
| host-no-cancel | 4 failed |
| host-eager-open | 10 failed |
| host-resume-plays | 7 failed |
| host-hides-unported | 12 failed |
| host-no-focus | 8 failed |
| host-no-cap | 3 failed |
| skip-missing | 4 failed |
| status-static | 9 failed |
| no-busy-guard | 1 failed |
| restore-not-released | 1 failed |
| sound-no-pause | 5 failed |
| landsat-pause-keeps-load | 1 failed |
| s1-pause-noop | 2 failed |
| gw-resume-plays | 1 failed |

## 4. Evidence: existing suites (unflagged page; branch against main where they differ)

| Suite | Branch | Main | Difference |
|---|---|---|---|
| signals-ui | 66/0 | (handover 66/0) | — |
| signals-nav | 3886/0 | (handover 3886/0) | — |
| signals-overview-ui | 46/46 | (46/46) | — |
| signals-iono-activated (HEAD) | 55/0 | (55/0) | the activation tooling still rebuilds byte-identically |
| historical-gates | 66/0 | (66/0) | — |
| glotec-ui | 100/0 | (100/0) | — |
| signals-landsat-ui | 95/0 | 95/0 | — |
| signals-sound-ui | 87/0 | 87/0 | — |
| signals-s2pair-ui | 88/1 | 89/0 | **0d module ≤ 15,000 B: 15,998** |
| signals-s1pair-ui | 52/7 | 55/4 | carried on main: 0e–0h (C7 radar RC-time growth gates). New: **0c module ≤ 15,000 B: 15,936**; 0b and 0i (the loader's version pin and the "Landsat/S2 unchanged" byte gate), which change by design |
| signals-soundscape-ui | 78/2 | 80/0 | **0e module ≤ 15,000 B: 15,343**; 0i (frozen §4 byte-identity), which changes by design |
| signals-gw-ui | 178/1 | 179/0 | **1h module ≤ 30,500 B: 32,843** |

Logs are in `reviews/evidence/2026-12-17-signals-tiles-proof/logs/`, with `MAIN-*` logs beside them.

**Environment note:** during this work the clone briefly became shallow because of bounded fetches of the paused branches. The historical gates then reported "unavailable", and they say so honestly. After `git fetch --unshallow` every historical gate passes. This was not a defect.

## 5. Measured costs and retained resources
`measure-costs.json` and `measure.json`, from headless Chromium against a local `http.server` with no compression. The figures describe that environment only.

**Bytes:**
- **Unflagged (released) page:** +4,945 B of HTML (the loader hooks and the 0.6 KB bootstrap). Each module is +379 to +2,387 B, fetched only when that section is opened, as today.
- **Flagged page, host overhead:** 22,177 B (JS 17,992 + CSS 4,185), before any subject.

**First open, per subject (bytes over the wire, including module code):**

| Subject | Bytes | Breakdown |
|---|---|---|
| Satellite | 796,834 in 13 requests | Landsat 280,650; Sentinel-2C 263,069; radar 253,115 |
| Underwater sound | 542,336 in 3 requests | Play adds 0 |
| Gravitational waves | 75,765 in 4 requests | +15,106 for the first clip |

**Retained resources:**

| State | Audio elements | Canvases | Canvas pixels | JS heap |
|---|---|---|---|---|
| Released page, idle | — | — | — | 0.67 MB |
| Flagged host, idle | — | — | — | 0.76 MB |
| Satellite with both comparisons | 0 | 8 | 6.63 Mpx | +1.11 MB |
| Underwater sound (loaded and played) | 1 | 2 | 0.29 Mpx | +1.15 MB |
| Gravitational waves (loaded and played) | 1 | 2 | 0.06 Mpx | +1.09 MB |
| **All three retained** | 2 | 10 | **6.90 Mpx** | +1.69 MB |
| **`cap=1` after all three** | 1 | 2 | **0.06 Mpx** | +1.62 MB |

- The JS heap barely moves because the module code stays loaded. The decoded pictures sit in canvases, not in the JS heap.
- At 4 B per pixel, 6.90 Mpx would be about 27.6 MB of canvas backing. **That figure is computed, not measured.** Process, GPU and decoded-media memory were not measured.
- The satellite subject dominates retention.
- 3 stays **provisional** (GPT D8). For D-2 I'd propose that the cap counts canvas pixels (or releases satellite comparisons first) rather than subjects alone, and that it be measured on a real phone.

## 6. Disclosures and limits
- **Four module caps are exceeded**, and these are Chad's decisions; nothing is assumed:

  | Module | Bytes | Current cap | Earlier limit Chad accepted for the paused 2.a proof only |
  |---|---|---|---|
  | s2pair | 15,998 | 15,000 | 16,500 |
  | s1pair | 15,936 | 15,000 | none |
  | soundscape | 15,343 | 15,000 | 16,000 |
  | gw | 32,843 | 30,500 | 33,000 |

  Proposed replacements, to decide at RC, not now: s2pair 16,500 · s1pair 16,500 · soundscape 16,000 · gw 33,000.
- **One released sentence corrected:** the satellite Open status said "the first time also loads this section's code, about 22 KB". That was already an understatement on main (24,996 B). It now says "about 26 KB" (26,489 B).
- **Inside the viewer, the released section layouts are unchanged.** The mockups' picture-beside-controls stage is not built: the satellite picture is still full-width under its view buttons, and the sound player sits above its spectrogram, as released. Rearranging module internals touches module drawing and measurement, so I left it to a reviewed D-2 decision. This is the main experiential gap the proof shows (renders in the evidence folder).
- **Released behaviour kept:** the whole-day view closes when you leave `#sound` (its released `hashchange` rule). It is therefore not retained across subject switches, and on return it shows "Stopped: you left this section."
- **Not tested:** real phones, Safari or Firefox, screen readers, touch, slow networks, compressed transfer, real GPU memory. Desktop tests ran in headless Chromium. No accessibility certification is claimed.
- **Proof scope:** three subjects; this is not evidence for the remaining 11 modules.

## 7. What's next (each step on Chad's decision)
- GPT reviews this exact preview.
- Then Chad decides:
  - **D-2** (the remaining 11 subjects and the overview, about 18 more lifecycle adapters, the viewer's internal layout, measured retention policy, cap proposals);
  - or changes to the proof first.
- An RC and Chad's exact-candidate Approve line come only after D-2.

## 8. Rev 2: GPT's D-1 review R1 (partial start does not restore the released page)

**GPT's review** (REVISE R1) is filed unchanged: `reviews/2026-12-17-signals-tiles-d1-proof-review-gpt.md` (`b72ba1d5…07b7`), with its evidence ZIP `reviews/evidence/2026-12-17-signals-tiles-d1-proof-review-gpt/` (`861da76e…1e0b`). Both equal the Mac originals.

**Chad (17 Dec, verbatim):** "GPT confirms the improvement but found one reproducible startup-recovery defect. File his review and evidence, fix R1, add the partial-initialization failure checks and return the exact patched head for focused recheck. Keep the three-subject scope; no D-2 expansion or main publish yet. After that pass, we'll select the central-viewer layout work for these three experiences."

**Defect, confirmed.** GPT's injection (a throw just before `viewer.append(diag)`, with the host re-pinned to the injected copy) left these results:

| | Reviewed `9f4076e5` | Patched |
|---|---|---|
| Visible sections | **0** | **17** |
| Hosted sections in the document | none (left inside the detached viewer) | all three |
| Notice | "The page below is the released page" | "…, so this is the released page" (now true) |

Record: `reviews/evidence/2026-12-17-signals-tiles-proof-r1/reproduce-r1.json`; script `reproduce-r1-on-9f4076e5.cjs` beside it.

**Fix (`signals-tiles.js` only, plus its pin in `signals.html`):**
- Before the first DOM change, the host records `#sg-main`'s children in order, with their visibility and marks, and the body classes and title.
- Everything from the first DOM change to the first route and the exported state runs under one guard. On any failure, `undo()` restores the released page exactly:
  - original children are put back in their original order, visibility and classes;
  - the skip links, subject bar, viewer and rails are removed;
  - headings get back the tabindex state they started with;
  - the host global is removed;
  - the notice is now true.
- Every host listener (hash change, page show, skip links, status refresh, details) is inert unless setup completed. After a failure, anchors and Back therefore never trigger hiding.
- Setup counts as successful only after its handlers and the first route are in place (`live` is set immediately before the first route).

**New checks: J, partial start failure.** A fault is injected at six setup stages, with the host re-pinned each time:

| Stage | Where the fault is |
|---|---|
| before-mutation | before any DOM change |
| partial-move | after the first section has moved |
| after-hide | after the originals were hidden |
| after-insertion | after the host was inserted |
| before-route | at `#em` |
| after-route | at `#sound` |

Each stage requires:
- an honest notice;
- every host addition removed;
- the original order of `#sg-main` (compared with the unflagged page);
- every section visible and unmarked;
- one copy of each section, with no leftover focus targets;
- nothing loading or playing;
- anchors working with no host reaction;
- the released Open action working (Landsat loads).

**Results at `f2f1bc7e`:**
- Focused suite **176 passed, 0 failed**. That is 128 before, plus 48 in J (8 checks × 6 stages).
- **17/17 deliberate breaks fail.** The two new ones:
  - `no-undo` (the old catch behaviour) fails 24 checks;
  - `handlers-not-inert` fails the anchor check after the late-stage fault.

  The other 15 fail as before.
- Logs: `reviews/evidence/2026-12-17-signals-tiles-proof-r1/logs/`.

**Unflagged regression after the pin change:** signals-ui 66/0; signals-overview-ui 46/46; signals-iono-activated (HEAD) 55/0; historical-gates 66/0; signals-landsat-ui 95/0; signals-sound-ui 87/0; glotec-ui 100/0. The module files are unchanged since rev 1, so rev 1's module-suite results and the four disclosed cap overruns stand as recorded.

**Receipts refreshed with code identity** (GPT note 3):
- `measure.json` and `measure-costs.json` in the r1 evidence folder both carry `codeIdentity` (HEAD `f2f1bc7e`; sha256 of `signals-tiles.js` `21fcce7d…cf4d`, `signals-tiles.css` `21d6be7c…30e3`, `signals.html` `abcf3c70…fc0b`; worktree clean).
- The host is now **19,062 B JS + 4,185 B CSS** (23,247 B).
- Rev 1's 11-byte mismatch came from `measure.json` being written before the welcome fix: 17,981 B then, 17,992 B at `9f4076e5`. Both receipts are now regenerated from one identified commit.

**Carried, not part of R1** (for the layout step): the subject bar can sit partly under the sticky header after route-focus scrolling (GPT note 2); the canvas-pixel inventory is not a full memory measure (note 4); the four cap overruns (note 5).

## 9. Rev 3: central-viewer layout step (same three subjects)

**Branch** `signals-tiles-layout`, from `signals-tiles-proof` `34fa62a7` (GPT R1 recheck PASS). Code commit `49a8dcc6`. Main is unchanged (`d5a9e2f7`). Nothing is published or deployed.

**GPT's R1 recheck** (PASS; one non-blocking note N1) is filed unchanged: `reviews/2026-12-17-signals-tiles-d1-r1-recheck-gpt.md` (`aa83de7d…b2013`), with its evidence `reviews/evidence/2026-12-17-signals-tiles-d1-r1-recheck-gpt/` (`237d67fe…d625`). Both equal the Mac originals.

**Chad (17 Dec, verbatim):** "GPT's focused recheck passes R1. File his review and evidence unchanged. Go ahead with central-viewer layout work for the same three subjects only. Bring the pictures/plots, controls, player and selected readout together as designed. Include the queued-callback cleanup and header-overlap fix, preserve the reviewed safeguards and scientific context, and return the exact branch preview with focused checks. No expansion to the other eleven subjects or main publish yet."

**What changed** (`signals-tiles.js` 19,062 → 22,426 B; `signals-tiles.css` 4,185 → 7,787 B; `signals.html` pins only; no module file changed):

- **Satellite.** While no comparison is open, the picture sits beside its view buttons, the "Showing…" line, the released "Marked:" place line, a new readout, and the legend with its band text, aerosol, reasons and exclusions.
  - The picture's width is capped so the whole picture fits the window below the header, with its 826 × 1138 aspect kept. *(Corrected in §10, GPT F1: this is a height cap; it did not by itself put the picture on screen.)*
  - The eight-place table and the record card follow underneath, full width.
  - **The selected-place readout** shows the selected place's values for the active view only, copied verbatim from the module's own table row and header text. No new data and no computation; the full table stays below.

    | View | Columns shown |
    |---|---|
    | Natural colour | B2*, B3, B4, aerosol, quality |
    | Near infrared | B5, B4, B3, aerosol, quality |
    | Shortwave infrared | B7, B6, B4, aerosol, quality |
    | Surface temperature | "Surface temperature ± USGS estimated uncertainty", quality |

  - In the thermal view, the released text beside the picture keeps "measured at 100 m … resampled to 30 m … Neither grid adds independent thermal detail … not air temperature".
  - With Sentinel-2C open, the released side-by-side pair applies, each picture capped to the window height. The radar comparison stays below as released.
- **Underwater sound.** The spectrogram has the player (with its "Original recording, original speed, recorded level" label) directly under it, and the cursor readout and colour legend beside it. Tables and "What this is, and what it isn't" stay as released disclosures underneath.
- **Gravitational waves.** The strain chart keeps the full viewer width. The labelled clip player (original and "+400 Hz (transformed)") sits beside the whitened spectrogram under it.
- **Introduction compacted, not removed.** Each hosted section's opening paragraphs and its "Where"/"How to read it" notes move, unchanged, into an "About this signal" block after the stage and comparisons, before the credit line. These are DOM moves, so reading order equals visual order. The evidence/time tag line stays under the heading.
- **Narrow viewers** (under 680 px, including 1024 px windows and phones): one column in the released order, with the picture height capped.
- **Header overlap fixed** (GPT note 2). On a subject change, and from "Skip to viewer", the page scrolls so the subject bar sits fully below the sticky header.
- **N1 fixed.** Rollback cancels a queued status frame, and the frame itself rechecks liveness.
- All reviewed safeguards are kept: deliberate loading, lifecycle pause/resume/release, cancellation, the start guard, and the full-page fallback with exact restore. The rollback also restores each section's original child order and removes the "About" blocks.

**New checks (K) and N1:**
- **K0:** every released text in each hosted section is present on the flagged page, compared as a sorted multiset with the unflagged page before loading. The introduction appears once, after the stage, before the credit.
- **K1–K9 at 1440 × 900 and 1280 × 800:**
  - the picture sits beside its buttons, the aspect is kept and the marker layer matches;
  - the whole picture fits below the header *(height only; replaced by a position-aware K3 in §10)*;
  - the Kirstenbosch readout sits beside the picture;
  - the near-infrared readout shows only that view's bands (0.4390, 0.0479);
  - the thermal readout shows "35.6 ± 2.4 °C" under the table's own uncertainty heading, equals the table cell, and keeps the 100 m and not-air-temperature context beside the picture;
  - after a subject switch the picture is redrawn beside its controls;
  - with Sentinel-2C open, both pictures show with no sideways scroll;
  - no page errors.
- **K10–K12:** the sound player sits directly under the spectrogram, the readout beside it, and the transformation label stays.
- **K13–K14:** the gravitational-wave player sits beside the spectrogram, and the chart keeps full width.
- **K15–K16 at 1024 and 390:** one column, aspect kept, no sideways scroll.
- **K17 at 1440 × 900, 1280 × 720, 1024 and 390, for all three subjects:** the bar is below the header and its links are really clickable (hit-tested).
- **J (N1):** no page error after rollback, at all six stages.

**Results at `49a8dcc6`:**
- Focused suite **233 passed, 0 failed**.
- **22/22 deliberate breaks fail**: the 17 earlier ones plus five new: `layout-css-off` (15 failed), `pick-wrong-column` (4), `about-stays` (3), `header-covers-bar` (12), `n1-late-update` (1).
- Unflagged regression: signals-ui 66/0, signals-iono-activated (HEAD) 55/0, historical-gates 66/0, glotec-ui 100/0.
- Proof-local manifest against GloTEC's 202 paths: added 2, changed 7, removed 0 (`aeeafaa2…d5c9`), the same scope as rev 1.
- Evidence is in `reviews/evidence/2026-12-17-signals-tiles-layout/`:
  - logs;
  - `measure.json` and `measure-costs.json`, both with `codeIdentity` (HEAD `49a8dcc6`, file hashes);
  - eight renders (1440 satellite near infrared and thermal; 1280 with Sentinel-2C; 1440 sound paused; 1440 gravitational waves; 1024 satellite; 390 satellite; 390 sound).

**Measured** (headless Chromium, local server):
- Host overhead is 30,213 B (JS 22,426 + CSS 7,787) on the flagged page only.
- With all three subjects retained: 10 canvases, 6.81 Mpx (a computed canvas inventory, not process or GPU memory); JS heap +1.65 MB.

**Disclosures:**
- **The readout duplicates displayed values** from the module's table (same text, same row). If the table ever changed, both would show the same thing. K6c checks they are equal.
- **The phone sound view keeps the released order** (player above the spectrogram). The side-by-side arrangement applies only above 680 px of viewer width.
- **The Sentinel-2C comparison keeps its released side-by-side layout and the radar its released panel.** They aren't rearranged beyond the height cap.
- **Carried and unchanged:** the four module cap overruns (no module file changed in this step); canvas pixels are not a complete memory measure; no real phone, Safari, screen reader or production network was tested.

## 10. Rev 4: GPT's layout review (L1, L2, F1)

**Branch** `signals-tiles-layout`, on top of `f0dfbde9`. Code commit `fe447e6b`. Main is unchanged (`d5a9e2f7`). Nothing is published or deployed.

**GPT's layout review** (REVISE L1 and L2; F1 to qualify or complete) is filed unchanged: `reviews/2026-12-17-signals-tiles-layout-review-gpt.md` (`1b57ccae…b901`), with its evidence ZIP in `reviews/evidence/2026-12-17-signals-tiles-layout-review-gpt/` (`d105b100…3b57`). Both equal the Mac originals.

**Chad (17 Dec, verbatim):** "Bro, keep the improved layout and the same three-subject scope. File GPT's review and evidence, address L1/L2, and resolve the viewport-fit claim/test in F1. Return the exact patched head for focused recheck; no expansion or main publish yet."

**What changed** (`signals-tiles.js` 22,426 → 26,216 B; `signals-tiles.css` 7,787 → 8,195 B; `signals.html` pins only, `v=202612171300`; no module, data or reference set changed):

- **L1: reference place beside its readout.** A compact "Reference place (one of eight, from the table below)" list now sits under the view buttons, beside the picture.
  - It lists the table's own eight places, with the same names in the same order. Choosing one presses that place's button in the table, so the marker, table row, "Marked:" line and caution text all come from the module's own `select()`. Nothing is fetched or computed.
  - The list always shows the table's selected row: a choice made in the table updates it, and returning from another subject keeps the place (the module's pause keeps it).
  - No place is chosen for the visitor. Until one is chosen, the readout says: "No place marked yet. Choose a reference place to mark its 30 m pixel on the picture and show its values here."
  - It is a native dropdown, chosen over eight buttons because the buttons wrapped to about 250 px in the 1280 px side column. It is keyboard-operable as standard.
  - On phones and narrow viewers the list comes above the picture and the readout directly after it; the table and the "Marked:" line stay below, as released.
  - The full table stays as the evidence.
- **L2: essential context stays with the experience.**
  - Only the explanatory introduction moves into "About this signal" (the opening paragraph and, for gravitational waves, "How to read it").
  - Each section's **"Where:" line stays where it was released**: after the dated tag line, before the stage, unchanged. It gives the instrument or recorder, the place, and what the place is. For sound: "NOAA Ocean Noise Reference Station NRS11, Cordell Bank, off California; hydrophone at a nominal 500 m depth (sea floor 550 m), about 37.88 N 123.44 W. This is the recorder, not the source of any sound."
  - This one rule applies to all three viewers. The satellite keeps its Landsat 9 / overpass time line, and GW keeps its detectors-not-the-source line. The GW player's own strain-as-sound and transformation labels, and the satellite's thermal 100 m and not-air-temperature legend, stay where they were.
  - Measured at 1280 × 720 with the sound panel loaded, the line sits 137 px above the spectrogram (with the panel's date/class caption between). It isn't inside the figure grid; this is disclosed.
- **F1: viewport fit, completed and qualified.**
  - The picture's width remains capped so its height fits the window below the header. That cap alone doesn't put it on screen, as GPT measured (top 322, bottom 852 at 1280 × 720).
  - So **once, after the visitor presses Open, when the first picture is drawn**, the page moves the least distance that puts the whole picture on screen below the header.
  - It doesn't move if the visitor scrolled while it loaded. View switches, place choices, subject returns and resizes never move the page; there it is only a height cap.
  - At 1280 × 720 after Open: picture 182–712, view buttons 190–290, place list 298–377, readout 444–519, all on screen.
  - At that size the satellite's "Where:" line ends partly under the header (45–115) and can be read by scrolling up. At 1440 × 900 it stays fully visible (65–135).

**New checks (focused suite):**
- **K3, now position-aware**, at 1440 × 900, 1280 × 800 and 1280 × 720: after Open, the picture's top is at or below the header and its bottom within the window, and the view buttons are visible. The old height-only K3 is replaced.
- **K15b** at 1024 × 768 and 390 × 844: after Open the whole picture is on screen, with the place list above it and the readout directly after it.
- **K4c:** choosing a place and switching view don't move the page.
- **K24:** a visitor who scrolls during loading is left where they are (data held by a route gate).
- **K19:** the list offers the table's eight places, with the same names and order, beside the picture under the view buttons.
- **K19b:** nothing is chosen initially, and the readout prompt is shown.
- **K20:** a keyboard choice (first place) sets the module's selection, the table row, the marker and the readout.
- **K20b:** a choice fetches nothing.
- **K21:** a second place in the thermal view gives agreement between list, marker, table row and readout, with its °C cell.
- **K22:** a choice in the table is reflected in the list and readout.
- **K23:** returning from another subject keeps the place in the list, table and readout.
- **K18 (statement-to-placement)**, for each subject: exactly one "Where:" line, a direct child of the section, after the date line, before the stage, not in About.
- **K18b:** the sound line holds NRS11, Cordell Bank, the 500 m depth and "This is the recorder, not the source of any sound." word for word.
- **K0** text preservation is kept. K0b now requires at least one moved paragraph, not two.
- **New breaks (8):** `places-missing`, `places-off-by-one`, `places-not-synced`, `no-place-prompt`, `where-moved`, `fit-off`, `fit-ignores-visitor`, `fit-every-draw`.

**Results at `fe447e6b`:**
- Focused suite **279 passed, 0 failed** (was 233).
- **30/30 deliberate breaks fail**: the 22 earlier ones plus eight new.
  - `places-missing`: an exception at K19 stops the run (1 failed).
  - `places-off-by-one`: 18 failed. `places-not-synced`: 3. `no-place-prompt`: 3. `where-moved`: 3 (K18 for all three subjects). `fit-off`: 5 (K3 at three sizes, K15b at two).
  - `fit-ignores-visitor` and `fit-every-draw`: 1 each (K24).
- Unflagged regression: signals-ui 66/0, signals-iono-activated (HEAD) 55/0, historical-gates 66/0, glotec-ui 100/0.
- **Proof-local manifest** against GloTEC's 202 paths: added 2, changed 7, removed 0 (`d7551229…9bd3`). The scope is the same as at the layout step; only `signals.html` (pins) and the two host files differ from that step.
- **Measured** (`measure-costs.json` and `measure.json`, both with `codeIdentity` HEAD `fe447e6b`, clean worktree):
  - host overhead **34,411 B** (JS 26,216 + CSS 8,195), up 4,198 B;
  - all three subjects retained: 10 canvases, 6.81 Mpx (unchanged inventory); JS heap +1.67 MB.
- Evidence is in `reviews/evidence/2026-12-17-signals-tiles-layout-fixes/`:
  - logs (focused, 30 break logs, four regression logs);
  - the receipts;
  - the manifest;
  - `measure-and-render.cjs`;
  - nine renders taken at the position the visitor is left in, with no scroll reset:
    - 1280 × 720 satellite after Open, and in thermal with Kirstenbosch;
    - 1440 near infrared with Sea Point;
    - 1280 with Sentinel-2C;
    - 1280 × 720 sound with its Where line;
    - 1440 gravitational waves;
    - 1024 after Open;
    - 390 after Open, and with a place chosen.

**Disclosures:**
- **The list duplicates the table's place names**, and a choice there acts through the table's own buttons. K19 checks the names and order are identical.
- **The one fit after Open scrolls the page by itself.** It is limited to the first picture after a deliberate Open, and to the least distance, and is skipped if the visitor scrolled. At 1280 × 720 this puts the satellite "Where:" line partly under the header.
- **Carried and unchanged:**
  - the four module cap overruns (no module changed);
  - canvas pixels are not a complete memory measure;
  - no real phone, Safari, Firefox, screen reader or production network was tested;
  - the phone sound view keeps the released player-above-spectrogram order.
