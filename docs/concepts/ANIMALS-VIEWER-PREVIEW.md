# Animals viewer: branch preview record (for GPT's preview review)

**Rev 2, 20 Dec 2026 · Claude.** This revision answers GPT's preview review (REVISE, focused evidence and records; R1–R3), filed unchanged:
- **The review:** `reviews/2026-12-20-animals-viewer-preview-review-gpt.md` (sha256 `78f0f6ec…d099`).
- **Its evidence zip:** `reviews/evidence/2026-12-20-animals-viewer-preview-review-gpt/` (sha256 `f12138a5…e627`; its own `SHA256SUMS-GPT.json` 98/98 OK). Both are byte-identical to the Mac originals.
- **The backlog:** `docs/BACKLOG.md` = GPT's refreshed master, unchanged (61,978 B, sha256 `efa5c5f0…5ce8`).

**No served file changed in rev 2:** `animals-viewer.js`, `animals-viewer.css` and `animals.html` are byte-identical to rev 1 at `7290e919`. Only the suite and the records changed. The screenshots and the rev 1 evidence are reused unchanged. Changes are in §6.

**Chad (20 Dec), verbatim, on the review:**
> GPT’s preview review requests three bounded additions from the approved acceptance plan:
> 1. Complete cold and settled keyboard runs. Make the truncation fault reproduce the actual old forward-count limit—the current minus-five version tests a different shortcut.
> 2. Exercise speed, “Journey area” and the claimed Retry recovery paths through the moved controls.
> 3. Check the accessibility tree at 390 px; focusable DOM order alone doesn’t establish reading order.
>
> Qualify the legacy suites’ early stops: later assertions remain unexecuted. File GPT’s review/evidence unchanged, adopt the refreshed master, and return on the same preview branch. Reuse unchanged screenshots and evidence. No layout rewrite requested; HOLD before RC.

**Rev 1, 20 Dec 2026 · Claude.** Branch `animals-viewer-preview`, started from the assessment head `eff29b6b4970872de76ceded0ae2d7a336f74875`, which contains main. Fresh main was checked before branching: `00b9c778794133c601b0285830cae11fe61882a7` (`git ls-remote`; 14 heads plus HEAD). This is a branch preview only. No RC, merge, deployment, data acquisition, collector work or provider contact.

**Chad (20 Dec), verbatim:**
> I accept the Animals layout recommendations D1(a)–D9(a), revised D10, and D11(a) in assessment rev 3 at `eff29b6b4970872de76ceded0ae2d7a336f74875`.
> Go ahead with the bounded Animals viewer branch preview.
> First file GPT’s PASS review and evidence unchanged, verify their hashes, and adopt his latest single master backlog (61,772 B). Update only ME-046 for this selection.
> Check fresh main, create the preview branch, and implement the reviewed option B:
> * Tiles select what to inspect and read; the original switches control activation.
> * Nothing selected or switched on at startup.
> * Preserve the complete shared introduction, scientific qualifications, source links and dated archive meaning.
> * Keep journey and corridor state independent.
> * Keep the phone jump link and the accepted scrolling trade-offs.
> * Preserve all existing data, models, released modules, requests and failure behavior.
>
> Accepted byte caps: new JS ≤12,000 B; new CSS ≤4,000 B; `animals.html` ≤+1,100 B; every other served file +0. Report any necessary departure before proceeding beyond it; keep the implementation readable.
> Run the assessment’s acceptance checks and named fault controls, including complete keyboard traversal, late-host focus cases and retirement recovery for original controls. Compare relevant released suites against exact main and distinguish existing failures from new ones. Keep real-cache delivery checks for RC.
> Return the exact preview head, implementation record, actual screenshots, measurements, test evidence and hash-checked GPT packet. Record device/browser limitations honestly.
> Then HOLD for GPT’s preview review. This authorizes the branch preview only—no RC, merge, deployment, new data acquisition, collector or provider contact.

## 0. Records filed first
- **GPT's rev 3 PASS**, filed unchanged:
  - review: `reviews/2026-12-20-animals-layout-assessment-rev3-recheck-gpt.md` (sha256 `be22868e32c8ef87f9d6ce51bd3ac653a956695de32ed2e6a23493ef2a5175b5`);
  - evidence zip: `reviews/evidence/2026-12-20-animals-layout-assessment-rev3-recheck-gpt/ANIMALS-LAYOUT-ASSESSMENT-REV3-RECHECK-EVIDENCE-2026-12-20.zip` (sha256 `ec47688de45c54b080fc4978efc63da0f2a19d266b4763e708ac5dd8ffabeb55`; its own `SHA256SUMS-GPT.json` 26/26 OK);
  - both are byte-identical to the Mac originals.
- **`docs/BACKLOG.md`:** GPT's master (61,772 B, sha256 `c3cc5354…bd17`) with **only the ME-046 row** changed for this selection. The diff against the master is that one row; the file is now 61,751 B.

## 1. What was built (option B, decisions D1(a)–D9(a), D10 revised, D11(a))

| File | Bytes | Cap | sha256 |
|---|---|---|---|
| `animals-viewer.js` (new) | **10,879** | 12,000 | `4f7d0302438b71cd6282118e6e52b7e0a912e3a665b14181508235ca7d5b2cda` |
| `animals-viewer.css` (new) | **2,002** | 4,000 | `6edcd79d5d5e362308a76554d38668239d82ffbfa003992acbff738514ce9fe3` |
| `animals.html` | 25,043 (**+753**) | +1,100 | `8becf7acec78ccb4d21f3e2a41c987c407f9274c892d4334b1e5c7a83642f9a2` |
| every other served file | +0 | +0 | byte-identical to main (A22) |

- **Bootstrap** (in `animals.html`, after the released scripts): skips `?design=full`; loads the stylesheet with SRI, and on its `load` loads the host with SRI. Both use key `?v=202612201500`. The pattern is the same as the Tides viewer.
- **Host (`animals-viewer.js`)**, as the assessment §3–§4 and §7.3 specify:
  - **Startup:** the late rule, with the narrowed focus exception (§7.3).
  - **Moves:** live regions into a container the host never hides; the status line and replay bar above the corridor legend (D5); the integrity line above the tiles.
  - **Tiles:** six, plus three group headings. Names and states come live from released text and attributes, through the exact word map (§3.7).
  - **Inspector:** the released journeys and corridor panels, one row at a time.
  - **Reading view:** the whole `.an-doc`, `#cor-about`, `#an-census` and `#as-penguin`, by the §3.4 table.
  - **Phone link:** points to `#anv-choose` while the host runs (D9).
  - **Navigation:** one transition function for fragments and same-fragment link clicks (§4).
  - **Retirement:** restores only host-owned changes. Focus goes from a tile to its released counterpart; a focused released control stays focused.
  - **Hiding:** only with the class `anv-x`.
  - **Never:** fetches, timers, URL writes, or switching anything on.
- **CSS:** scoped under `body.anv-on`; tiles at least 44 px tall, with visible focus, pressed, active, busy and failure styles.
- **Departures from the assessment:** none needed. One clarification: the host exposes `window.__anv = {state, why, sel, teardown}`.

## 2. Test evidence
**Where the tests ran:** container Chromium (Playwright) with SwiftShader WebGL. Released tree built from main `00b9c778` by `git archive`.

**Substitutions in the test servers:**
- globe.gl 2.45.0 from a local copy, fonts from @fontsource;
- **for the NASA GIBS backdrop and regional-picture requests, a stand-in picture** (the Tides Earth reference image). The page's backdrop line still names NASA. Screenshots zoomed into a journey area therefore show a blurred stand-in, not NASA imagery.

### 2.1 Acceptance suite `phase1/animals-viewer.test.cjs` (A1–A22)
- **Result: 116 passed, 0 failed** (full run; `reviews/evidence/2026-12-20-animals-viewer-preview/tests/acceptance-full.txt`, measurements `acceptance-measurements.json`).
- **Highlights:**
  - **A1 requests:** startup requests under `assets/animals/` equal released (11 files). There is no display file before a switch press, and choosing tiles requests nothing new.
  - **A2a no lost or cloned elements:** none of the 408 released `main` elements present at `DOMContentLoaded` is lost or cloned by the host; the disconnected set equals `?design=full`'s, because the modules rebuild some blocks themselves.
  - **A2a text:** every released id element carries the same text as `?design=full`.
  - **A2b required visible content:** all four states pass (8, 13, 4 and 4 items).
  - **A3–A5 tiles and switches:** tiles show exactly their row and reading and never switch anything on. One journey at a time holds through the tiles. Zebra and the corridor stay on together while tiles change.
  - **A6 replay above the legend** at 1440, 1024, 768 and 390 px (replay 667 / 652 / 757 / 779; legend 823 / 823 / 913 / 982).
  - **A7 navigation:** every §4 row at 1440 and 390 px, including the repeated-link and phone-link cases, Back/Forward and the census Escape return. Nothing ever switched on, and there were no page errors.
  - **A8 late host:** nine cases (the eight rev 3 cases plus a focused card link with no fragment). Only the matching initial `#journey=` focus allows the host to start; module state, focus and its visibility are unchanged in every case.
  - **A9 failures:**
    - journey-list checksum: the integrity line with Retry sits above the tiles, visible with counts chosen;
    - a journey file failing: "not shown" (failure style), then "replay" after Retry;
    - corridor record: "unavailable";
    - census list: "Population counts · Census counts · not shown" with Retry;
    - a census delayed 3 s: "checking" (busy), then the verified title and "ready";
    - assessment failure, no WebGL and backdrop failure: each identical to `?design=full`.
  - **A10 announcements:** live regions are never under a host-hidden node, and a switch announcement is still produced with counts chosen.
  - **A11 regional context:** with IntersectionObserver it is requested only once its block is in view; without it, at startup, as released.
  - **A12 return to the page (emulated persisted pagehide/pageshow):** the journey goes off, a shown corridor stays shown, the tiles repaint and the chosen tile is kept.
  - **A13 keyboard (rev 1: settled pass only; cold pairs added in rev 2, §6):** both directions to their own BODY boundary at 1440, 1024, 768 and 390 px, after the page settles. Overview 15 / 15 / 16 / 16 stops, zebra chosen 27 / 27 / 28 / 28. Each reverse pass is exact; all seven header links are reached both ways; every stop is visible and draws a focus indicator.
  - **A14 released controls:** Play/Pause, the slider's arrow keys and the corridor disclosure work as released.
  - **A15 order (a DOM-order proxy, not the accessibility tree):** at 390 px, focusable elements in DOM order never jump up the page. The accessibility-tree check is A15T, added in rev 2 (§6).
  - **A16 layout** at 360–1920 px:
    - tiles at least 44 px; no horizontal overflow;
    - all tiles on the first screen from 1024 × 768;
    - the chosen switch on the first screen from 1280 × 800;
    - the phone link where released, and on the first screen at 390 × 844.
  - **A17 globe box:** equals released at seven widths.
  - **A18 `?design=full`:** no host, no class, released stage.
  - **A19 fail-closed:** SRI mismatch (JS or CSS), a missing host file, or a throw during start all leave the released page. A later callback fault retires the host, leaving module state as the modules left it.
  - **A20 retirement:**
    - the DOM shape equals `?design=full`, and focus moves from a tile to its released switch;
    - a focused **journey switch, corridor switch, census chart button and open census detail** each stay focused and visible after direct retirement (`__anv.teardown`), and each still works (the switch press works, the chart opens, Escape closes the detail);
    - **census Retry, rev 1:** proved focus and visibility only, not operation. Rev 2's A9R presses it after retirement and the census recovers (§6).
  - **A21 no host activity:** host-attributed fetches 0 and timers 0.
  - **A22 bytes:** caps met; served files changed against main are exactly `animals-viewer.css`, `animals-viewer.js` and `animals.html`.

### 2.2 Named fault controls (25 breaks)
Each break was run alone, with only its sections, and each failed its named checks. Raw outputs are in `tests/breaks/`.

| Break | Must fail | Failed |
|---|---|---|
| tile-switches-on | A3 | A3 |
| default-tile | A3 A2 | A2b A3 |
| drop-caveat | A2 | A2b |
| drop-intro-para | A2 | A2b |
| snapshot-names | A9 | A9 |
| substring-style | A9 | A9 |
| two-rows | A3 | A3 |
| tile-turns-off-corridor | A5 | A5 |
| replay-under-legend | A6 | A6 |
| no-refocus | A7 | A7 |
| no-same-link | A7 | A7 |
| jump-to-panel | A7 | A7 |
| ignore-late | A8 | A8 |
| any-switch-focus-exempt | A8 | A8 |
| integrity-in-panel | A9 | A9 |
| live-in-panel | A10 | A10 |
| hide-with-hidden-attr | A20 | A20 |
| reset-corridor-on-show | A12 | A12 |
| remove-cards | A2 | A2a A2b |
| no-focus-recovery | A20 | A20 |
| eager-context | A11 | A11 |
| host-fetch | A21 | A21 |
| oversize | A22 | A22 |
| count-body (harness) | A13 | A13 |
| truncate-reverse (harness; rev 1: minus five; renamed `shortened-reverse` in rev 2) | A13 | A13 |

**Two break definitions were corrected during the run** and are recorded here:
- **`eager-context`:** its first form scrolled cards into view and back in one task, which no observer could see; the suite passed, so the break was weak. It now leaves the context block in view, and is caught.
- **`no-focus-recovery`:** its edit text referred to a variable renamed in the host fix below, so it was corrected to the current code, and is caught.

### 2.3 Fixes made during the run (before the full run)
- **Host:** on retirement, a focused released control inside the rail (a journey switch or the corridor switch) was treated as host-made and lost focus. A20 caught this for the journey and corridor switches. The host now treats only tiles as host-made controls, which is the counterpart rule in the assessment.
- **Test harness:**
  - **keyboard starting point:** after a tile click, Chromium keeps that tile as the sequential-focus starting point, so the traversal started mid-page. The harness now resets the starting point to the document before each direction.
  - **A2a:** compares lost elements with `?design=full`, because the modules rebuild the corridor record and the census grid after `DOMContentLoaded`; it also compares per-element text instead of container text.
  - **A16:** the phone link criterion is "where released" at every width, and "on the first screen" at 390 × 844. At 360 × 780 the released link is at 747–792 px, beyond the 780 px screen, in the released page too.
  - **A22:** uses the file trees, so the new untracked files are counted.
- After these changes the full run gave 116/0.

### 2.4 Released suites against exact main

| Suite | main `00b9c778` | preview, host on | preview, `?design=full` |
|---|---|---|---|
| animals-assessment-ui | 51 / 0 | 51 / 0 | 51 / 0 |
| animals-census-ui | 71 / 0 | 13 / 2 (stops at 2a) | 71 / 0 |
| animals-context-ui | 30 / 0 | 1 / 2 (stops at 1a) | 30 / 0 |
| animals-corridor-ui | 102 / 0 | 1 / 4 (stops at 1b) | 102 / 0 |
| animals-tab-ui | 314 / **1** (13f) | 15 / 2 (stops at 1c) | 314 / **1** (13f) |

- **Existing failure:** `animals-tab-ui` 13f expects 17 rows in the Earth now Layers list; it fails identically on main. It is not related to Animals.
- **Host on:** the released suites stop at the first released node the host hides until its tile is chosen: census charts (2a), the zebra context block (1a), the corridor card text (1b), the four journey switches (1c). That first stop is an intended visibility difference. **Every later assertion in those suites was not executed with the host on, so these runs prove nothing about the behaviour those assertions cover.** The new suite checks a bounded set of host-on equivalents (A2b, A3, A9, A9R, A11, A14, A14b), not every later legacy assertion.
- **With `?design=full`**, the preview gives results identical to main for all five suites.
- **Method:** the `?design=full` runs used temporary copies of the suites with only the page address changed, deleted after the run. Raw outputs are in `tests/released-suites/`.
- **Not run:** `signals-animals-ui` (a different page, untouched).

## 3. Actual screenshots and measurements
`reviews/evidence/2026-12-20-animals-viewer-preview/screenshots/` (17 PNGs of the real preview page; no annotations), with `preview-layout.json`.

| Frame | Tiles | Chosen switch | Replay | Reading starts | Chosen card | Page |
|---|---|---|---|---|---|---|
| P01 1440 × 900 overview | 171–552 | — | — | 832 | — | 1,677 |
| P02 1440, zebra on | 171–552 | 730 | 667 | 980 | 1,544 | 3,792 |
| P03 1440, corridor + zebra | 171–552 | 741 (corridor) | 667 (legend 823) | 1,129 | — | 1,739 |
| P04 1440, counts | 171–552 | — | — | 677 | — | 3,431 |
| P05 1280 × 800, zebra on | 171–552 | 730 | 613 | 980 | 1,544 | 3,792 |
| P06 1024 × 768, zebra | 227–692 | **888** (D11) | — | 1,091 | 1,654 | 3,902 |
| P07 768 × 1024 overview | 853–1,111 (link 755) | — | — | 1,336 | — | 2,182 |
| P08 390 × 844 overview | 875–1,234 (link 777) | — | — | 1,514 | — | 2,861 |
| P09 390, zebra chosen | 875–1,234 | 1,412 | — | 1,614 | 2,547 | 5,947 |
| P10 390, zebra on | 1,080–1,439 | 1,617 | 779 | 1,889 | 2,822 | 6,222 |
| P11 390, shark chosen | 875–1,234 | 1,412 | — | 1,631 | 2,565 (experimental note 2,167) | 6,995 |
| P12 360 × 780 overview | 845–1,221 (link 747) | — | — | 1,519 | — | 2,998 |
| P13 1440, no WebGL, shark | 171–552 | 730 | — | 928 | 1,492 | 4,378 |
| P14 390, no WebGL | 807–1,166 (link 709) | — | — | 1,446 | — | 2,793 |
| R1 1440 `?design=full` | — | 293 (zebra) | — | — | 5,488 | 15,197 |
| R2 390 `?design=full` | — | 997 | — | — | 12,658 | 27,352 |

**Further measurements:**
- **Globe box:** identical to released, for example 729 × 486 at 136 (1440 × 900) and 366 × 420 at 283 (390 × 844).
- **Mockup comparison:** the screenshot figures match the rev 2 mockup measurements, except the tile group top at 1024 × 768 (227 here; 192 was the rev 2 rail container's top).
- **P10:** once the zebra is on at 390 px, the replay bar sits under the globe and pushes the tiles down (1,080).
- **P15:** the 1440 overview as a full page (1,677 px).

## 4. Limits (honest)
- **Untested devices and browsers:** no phone, Safari, Firefox, screen reader, real GPU, touch hardware, physical wheel or trackpad, or true browser zoom (ME-014). Every result is from headless container Chromium.
- **Back/forward cache:** emulated with synthetic persisted `pagehide`/`pageshow` events, not a native restore.
- **Real-cache delivery** (a cached old `animals.html` with the new host, or the reverse) is not tested. It is kept for the RC, as Chad asked.
- **Stand-in imagery:** the NASA backdrop and regional picture are stand-ins in the container.
- **Not run:** no live (Pages) check; nothing is published.
- **Carried and not fixed:** the released findings (F1–F7 of the assessment) and the 42 carried `animals-tab-ui` failures recorded at 3 Dec (today 1 on main: 13f).

## 5. Files on this branch
- **Served:** `animals-viewer.js`, `animals-viewer.css`, `animals.html`.
- **Tests:** `phase1/animals-viewer.test.cjs` (sha256 `170e6c72…3556`).
- **Records:**
  - this file; `STATUS.md`;
  - `docs/BACKLOG.md` (ME-046 only);
  - GPT's rev 3 PASS and zip;
  - evidence `reviews/evidence/2026-12-20-animals-viewer-preview/`: `tests/`, `screenshots/`, `preview-layout.json`, `scripts/shots.cjs` with `harness.cjs`, `serve.cjs` and `fonts.css.js`.
- **HOLD** for GPT's preview review. No RC, merge or deployment.

## 6. Rev 2: GPT preview review R1–R3
**Suite result:** `phase1/animals-viewer.test.cjs` gives **134 passed, 0 failed** (`tests/rev2/acceptance-full-rev2.txt`, `tests/rev2/acceptance-measurements-rev2.json`).
- The rev 1 result (116/0) stays as recorded for the rev 1 suite.
- 134 = the 116 rev 1 checks with A13 widened from 8 to 16 checks, plus 10 new: A13L 1, A14b 2, A9R 4, A15T 3.
- No served file changed. The suite ran against the same host bytes as rev 1.

**R1 · Keyboard: cold and settled pairs.**
- **Each pair:** for each width (1440, 1024, 768, 390) and state (overview, zebra chosen), one cold pair straight after load and one settled pair after scrolling through the page and waiting.
- **Every traversal:** runs from the BODY boundary to its own BODY boundary, with BODY never counted.

| State | Cold, forward / backward (1440, 1024, 768, 390) | Settled (exact reverse) |
|---|---|---|
| overview | 15/15, 15/15, 16/16, 16/16 | 15, 15, 16, 16 |
| zebra chosen | 22/27, 22/27, 23/28, 23/28 | 27, 27, 28, 28 |

- **Cold pass checks:** both directions complete; every forward control (counted by occurrence) also appears backward; all seven header links in both directions; every stop visible with a focus indicator.
- **The cold differences:** in the zebra state, five controls are added by the zebra regional context, which loads when the forward pass brings it into view: "By month (13 rows)", "How these figures were made" and three source or licence links.
- **A13L, deterministic lazy arrival (new):**
  - **Setup:** the context file's answer is delayed 4 s, so its controls arrive between the passes. The context was requested during the forward pass, and its controls were absent then.
  - **Result:** the backward pass is complete, contains every forward control and all header links, and adds 5 controls (22/27).
- **Fault controls:**
  - **`forward-count-cap`:** the real old error, the backward loop capped at the forward count. It **fails A13L**: the header links are cut off.
  - **`shortened-reverse`:** the rev 1 minus-five control, renamed as a different generic truncation. It fails A13.
  - **`count-body`:** still fails A13.
  - Raw outputs: `tests/rev2/breaks/`.

**R2 · Moved controls and Retry recovery.**
- **A14b (new), at 1440 × 900 and 390 × 844,** with the corridor on and the zebra replaying:
  - **speed:** the speed select (the released control, moved into the globe column) changed the released replay speed from 86,400 to 3,600;
  - **"Journey area":** with the view moved away (55°N, 100°W), it re-centred on the journey (−20.1, 24.4; the journey box centre within 2°), with every sampled displayed fix (522, every 25th) inside the globe box. That is the released 18l expectation, reused;
  - **unchanged:** the journey choice and the corridor stayed as they were.
- **A9R (new), failing-then-good fixtures from the pinned files** (no provider retrieval):
  - **journey list:** the first two answers are bad (the startup list and the first switch press), later ones good. The integrity line's Retry (above the tiles) recovers, and the shark then replays, its tile reading "replay". Rev 1's A9 proved only a visible Retry.
  - **corridor record:** the first manifest answer is HTTP 500. "Retry the corridor record" in the inspector recovers (tile "unavailable" → "off", record shown), and the corridor then switches on ("shown").
  - **census, host on:** the first list answer is bad. Retry recovers: the tile goes from "Population counts · not shown" to the verified title · ready, with 22 charts.
  - **census Retry after retirement** (direct `__anv.teardown`): Retry stays focused, and Enter recovers the census on the released page.
- **Still untested:** retirement triggered by a later callback fault while focus is on a released control. A19 proves the later-fault route with focus elsewhere; A20 uses direct teardown.

**R3 · A15T accessibility tree (new), 390 × 844.**
- **Method:** the full browser accessibility tree is read through the Chrome DevTools Protocol (`Accessibility.getFullAXTree`), walking non-ignored nodes in tree order. Positions come from `DOM.getBoxModel`, using the parent element for text nodes.
- **What it checks:**

| State | Expected, in tree order and visual order |
|---|---|
| overview | group "Choose what to show" → heading "Animal journeys — one at a time" → heading "Recorded animal journeys" → the text "A journey here is a set of positions…" → heading "Replay time is not today" |
| zebra chosen | group → switch "Plains zebra…" → heading "Recorded animal journeys" → the shared paragraph → heading "Plains zebra, northern Botswana…" → heading "Replay time is not today" |
| counts chosen | group → heading "Population counts" → heading "African penguin: conservation assessment" |

- **Host-hidden content excluded:**
  - no switch at the overview;
  - with the zebra chosen, no white-shark switch and no "Population counts" heading;
  - with counts chosen, no switch and no journeys heading.
- **Live regions:** `#an-say`, `#cor-say` and `#cen-say` are in the tree, not hidden, with `live: polite`.
- **Result:** all three states pass.
- **Kept separately:** A15, the DOM-order proxy, now labelled as such.
- **Limit:** this is the browser's accessibility tree in headless Chromium, not a screen reader. VoiceOver and the other screen readers stay untested (ME-014).

**Records.** The legacy suites' early stops are qualified in §2.4: later assertions were not executed with the host on. The existing main failure `animals-tab-ui` 13f is unchanged and unrelated.

**Evidence (rev 2):** `reviews/evidence/2026-12-20-animals-viewer-preview/tests/rev2/`. The screenshots, released-suite outputs and rev 1 test outputs are reused unchanged.

**HOLD** for GPT's recheck. No RC, merge or deployment; real-cache delivery checks belong to the RC.
