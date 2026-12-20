# Tides: layout assessment against the viewer family (docs only, for GPT's review)

**Rev 2, 20 Dec 2026 · Claude.** Answers GPT's rev 1 review (REVISE, docs only; supports option B and D1–D8), filed unchanged as `reviews/2026-12-20-tides-layout-assessment-review-gpt.md` (sha256 `d5bb30d2…1778`, equal to the Mac original) with its evidence zip `reviews/evidence/2026-12-20-tides-layout-assessment-review-gpt/TIDES-LAYOUT-ASSESSMENT-REVIEW-EVIDENCE-2026-12-20.zip` (sha256 `b1c33d91…6e50`; its own `SHA256SUMS-GPT.json` 56/56 OK). R1 (keyboard), R2 (no-3-D Camera group) and R3 (target and scene-size contract) are answered with new bounded evidence and corrected text; what changed is listed in §12. The layout, option B, D1–D8 and the caps are unchanged (Chad, 20 Dec). `docs/BACKLOG.md` = GPT's latest master, adopted unchanged (60,314 B, `33b3aeb0…31d6`). Rev 1 was `7b3be734`.

**Chad (20 Dec), verbatim, on the review:**
> GPT supports option B and the recommended decisions, with R1–R3 corrections detailed in his review. File the review/evidence unchanged, correct the assessment and acceptance plan on the same docs branch, and return the revised exact head for focused recheck.
>
> Keep the layout and caps. Unsupported measured claims can become explicit preview gates; the existing camera limitation can be carried without expanding scope.
>
> Adopt GPT’s latest 60,314 B master backlog, preserving all specs and the recorded Sun branch retirement. Hold implementation pending recheck and my preview go.

**Rev 1, 20 Dec 2026 · Claude.** Branch `tides-layout-assessment` from main `d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18` (rechecked with `git ls-remote` before branching). Docs and records only: no served file, model, image, hub, Worker or setting changes. Nothing was acquired, built, merged or deployed. The 210-path pins (manifest `670a11ea…9c11`, verifier `9239ce6b…f711`) stay in force: a clean-export `--check` on main gave "equal: 210 paths; added 2, changed 2, removed 0".

**Chad (20 Dec), verbatim (the opener, item 6):**
> Then the assessment (my go, 20 Dec): Tides layout assessment, docs only, on a docs branch. Assess the released Tides page against the visual family used for SIGNALS, Moon, Sun and Timeline. Read the released code and records, not the old proposal as the implementation: tides.html, tides.js, tides-model.js, tides.css, assets/tides/ (SOURCE.json and the two dated reference images); docs/concepts/TIDES-EXPLORER-*; reviews/2026-11-25-tides-*; docs/archive/project-2026-12-10/reviews/2026-11-25-tides-close-out.md. Use docs/concepts/TIMELINE-LAYOUT-ASSESSMENT.md as the pattern. Recommend useful control grouping, viewer layout and progressive disclosure; keeping the existing layout is a valid outcome. Preserve the tide model and its stated limits, the controls and keyboard behaviour, the cross-section and fallbacks, reduced motion and pause, the untimed/not-a-prediction meaning, the reference-image dates and credits, and the Mark Tobias dedication. Return annotated desktop/tablet/phone mockups, numbered proposed decisions, affected files, byte budgets and acceptance/failure checks for GPT. Then HOLD for GPT's review and my decision. Implementation remains a later decision.

And the handover's §10 (Chad, 20 Dec): "Preserve the tide model, controls, reference-image provenance, dedication and fallbacks. Return annotated desktop/tablet/phone mockups, proposed decisions, affected files, budgets and acceptance checks for GPT. Implementation remains a later decision."

Where each point is answered: control grouping → §3.2–§3.3 (D3); viewer layout → §3 (D1, D2, D4); progressive disclosure → §3.4 (D6); what is preserved → §6; mockups → §11 and `reviews/evidence/2026-12-20-tides-layout-assessment/mockups/`; decisions → §9; files and budgets → §7; acceptance and failure checks → §8.

**Inputs read:** the released code at `d8f0b4d8`: `tides.html` (23,390 B), `tides.js` (32,357 B), `tides-model.js` (7,761 B), `tides.css` (6,572 B), `assets/tides/SOURCE.json` and the two dated pictures (`earth-2026-06-22.jpg` 574,096 B, `sun-2026-11-25.jpg` 332,048 B); `phase1/tides/build_tides.mjs` (`--check` passes on main: "cross-section and 3 image records agree"); `docs/concepts/TIDES-EXPLORER-SPEC-GPT-rev1.md` and `TIDES-EXPLORER-PROPOSAL.md` (for decisions and limits, not as the implementation); `reviews/2026-11-25-tides-rc.md`, `-nav-rc.md`, `-release-rc.md`, `-dedication-rc.md` and the GPT reviews beside them; the close-out `docs/archive/project-2026-12-10/reviews/2026-11-25-tides-close-out.md`; the family: `docs/concepts/TIMELINE-LAYOUT-ASSESSMENT.md` rev 2 (the pattern) and the released hosts `signals-tiles.*`, `moon-tiles.*`, `sun-tiles.*`, `timeline-tiles.*` with their bootstraps; the current handover, `docs/WORKING-RULES.md`, `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 and `docs/BACKLOG.md` (whose current-work line already names this assessment; no row or queue is added here).

## 0. Bottom line
- **Tides is already a one-viewer page, and it should stay one.** It has one subject (one computed model), one stage (the 3-D scene), one alternative drawing of the same model (the cross-section), one set of controls and one explanation. The family's tiles exist to choose between several subjects or datasets; Tides has none to choose between. **Tile rails are not recommended** (option C, measured in §3.1: they would duplicate the four presets and the five "How this works" points, draw Earth 16 % smaller at 1440 px and 31 % smaller at 1280 px, and still leave the controls below the first screen).
- **The released arrangement is sound but has one measured weakness at each size** (§1.5):
  - **desktop:** the controls start below the first screen at common laptop sizes (754 px on 1024 × 768, 773 px on 1280 × 800, 831 px on 1440 × 900, where only the slider label shows);
  - **tablet and phone:** the readout and explanation sit **after the whole cross-section**, 732 px below the first preset button at 768 × 1024 and **803 px** below it at 390 × 844. Pressing a preset never shows what it means on the same screen.
- **Recommended (option B): keep the page and its order of meaning, regroup it as one viewer in the family's frame** (§3.2):
  - **"What you see now"**: the released readout and explanation, moved **whole** into one block next to the scene (left rail from 1280 px; top of the right column at 981–1279 px; **directly under the scene** up to 980 px). No new words.
  - **Controls**: released controls, labels, order and keys (buttons and radio rows 44 px tall; the slider 32 px, as released). They move into a **right rail from 1280 px**, so everything you press is on the first screen; under the scene below that, as released.
  - **Cross-section**: unchanged, beside the scene from 981 px (as released), after the controls on narrower screens (as released). **Without 3-D it takes the scene's place at every width**, so the released status line "The cross-section below is the same model" becomes true on desktop too (released finding F3).
  - **Scene**: untouched. The drawn Earth keeps its released on-screen size at 1440 px and above, and is 4 % smaller at exactly 1280–1439 px (measured, §3.1).
  - **Above the viewer** the model line and lede stay first, unchanged. **Below** it, "How this works" and "Sources and method" stay closed `<details>`, and the dedication stays the last line of the page.
- **One DOM order serves every width**: scene → what you see now → controls → cross-section. **Real keyboard runs (rev 2, R1)** give the same sequence on the released page and the mockup: **13 Tab stops** with 3-D, 12 without (the Moon handle hides), Shift+Tab the exact reverse, every stop visible with a focus ring, at 390, 768, 1024 and 1440 px (`keyboard-runs.json`). Screen-reader reading order matches the phone's visual order (§5).
- **At 1024 × 768 the controls still begin at 754 px, as released:** in the 981–1279 px band the gain is the explanation beside the scene; the first-screen controls gain starts at 1280 px.
- **Measured on container mockups** (the released page with a proposed stylesheet and an 884 B host injected; not the page):
  - at 1440 × 900 the presets (351 px), modes, Play, Overhead/Angled and Reset (679 px), the explanation (ends 520 px) and the cross-section (552 px) are all on the first screen;
  - at 390 × 844 the explanation sits directly under the scene (886–1110 px), and the span from the readout's top to the last preset's bottom is 450 px, inside the 750 px under the sticky header.
- **How (D7):** an optional, SRI-loaded host (`tides-viewer.css` and `tides-viewer.js`), started by a small bootstrap in `tides.html`, with `tides.html?design=full` as the released page and the fallback, as on the other four pages. **`tides.js`, `tides-model.js`, `tides.css`, `style.css`, the pictures and `SOURCE.json` stay byte-identical**, and the model is not touched. Budgets (§7.4): host JS ≤ 3,000 B, host CSS ≤ 2,500 B, `tides.html` ≤ +1,100 B, everything else +0. The host fetches nothing; no request on any control.
- **Keeping the released layout (option A) remains a valid choice.** Its cost is the two measured gaps above. Option B's cost is two new served files, a bootstrap and the usual preview, RC and live-check cycle.
- **Decisions needed: D1–D8 (§9).** Recommendation: D1(b), D2(a), D3(a), D4(a), D5(a), D6(a), D7(a), D8(b). Two released cosmetic findings in the cross-section labels (F5, F6) are raised for a separate decision, not fixed here.

## 1. Inventory (main `d8f0b4d8`)
### 1.1 Page structure
`tides.html` is the header (the same tabs and Menu as the other pages, **no UTC clock on purpose**: nothing on the page is timed), then `<main id="td-main" class="tdmain">` (max-width 1320 px) in this order:
1. `h2#td-h` "How the Moon and Sun shape the tides".
2. `p#td-model`: the **Computed** chip and "Idealised tide model · Bulges exaggerated · Body sizes and distances not to scale · Not a tide prediction".
3. `p.td-lede`: "The pale blue surface is a model: … It is not measured water and says nothing about any coast."
4. `div.td-grid` (two columns above 980 px: `"scene side" / "ctl side"`; one column below):
   - `section#td-box` "Model scene: Earth, Moon and Sun": `#td-scene` (globe.gl), the Earth and Sun tags, the **Moon handle** `button#td-handle` (`aria-describedby="td-readout"`), and the state line `p#td-3d`;
   - `section.td-ctl` "Controls": slider `#td-slider` (0–359, step 1, spoken value), four presets (`role=group` "Moon phase presets"), the three-way radio group "Whose pull is counted", Play, Overhead/Angled (`role=group` "Camera"), Reset, "Illustrative cycle: N %", and the phase-names note;
   - `aside.td-side` "Cross-section and explanation": `figure.td-fig` (the cross-section SVG `#td-xsec`, `aria-labelledby="td-xsec-t td-readout"`, pre-rendered between `TIDES-XSEC` markers by `build_tides.mjs`, with its key), `p#td-readout`, `p#td-explain`, and a `<noscript>` line.
5. `p#td-status` (polite live region, visually hidden).
6. `details#td-how` "How this works" (five numbered points, then "What is left out on purpose"), closed.
7. `details#td-sources` "Sources and method" (the model rule and `tides-model-R1`; drawing constants written by the build; scale; light; **the pictures: reference images, not live**, with the Earth (GIBS, 22 June 2026), Moon (SVS CGI Moon Kit, 2025 version) and Sun (SDO HMI, file updated 25 November 2026 14:00 UTC; "the file does not state when the Sun was observed") lines and credits; four NOAA reading links; the link to `sources.html#tides`), closed.
8. `p.dim` "Dedicated to my friend Mark Tobias", the last child of `<main>`.

Scripts: `tides-model.js?v=202612260100` then `tides.js?v=202612260100`, neither with SRI (F7). Stylesheets: `style.css?v=202612311200` (shared) then `tides.css?v=202612260100` (page-scoped, every rule under `body.tides`).

### 1.2 Measured layout (released)
**Method.** Claude, 20 Dec, container Chromium (SwiftShader WebGL) on an exact `git archive` export of `d8f0b4d8`. globe.gl 2.45.0 was answered from the local copy, as the released `tides-ui` suite does. The page's two fonts were answered from local `@fontsource` copies (so wrapping is close to the live page, not proven identical). Everything else was blocked. Raw data: `released-layout.json`, `released-layout-details.json`. Scripts: `scripts/measure1.cjs`, `scripts/measure2.cjs`. "rE" is the module's own on-screen radius of Earth's model surface (`TIDES.tagGeom().rE`), used as the measure of how large the scene draws.

| Viewport | Scene top · w × h | Controls top | First preset | Readout top | Explanation ends | Cross-section top | Page height | rE |
|---|---|---|---|---|---|---|---|---|
| 360 × 780 | 430 · 338 × 359 | 892 | 1,000 | **1,833** | 2,079 | 1,433 | 2,340 | 53 |
| 390 × 844 | 406 · 368 × 388 | 879 | 988 | **1,791** | 2,015 | 1,369 | 2,276 | 58 |
| 600 × 844 | 352 · 566 × 388 | 807 | 895 | 1,679 | 1,815 | 1,239 | 2,076 | 81 |
| 768 × 1024 | 263 · 734 × 420 | 749 | 837 | **1,569** | 1,705 | 1,129 | 1,966 | 87 |
| 900 × 900 | 263 · 866 × 414 | 743 | 831 | 1,563 | 1,656 | 1,123 | 1,918 | 86 |
| 980 × 900 | 242 · 946 × 414 | 723 | 811 | 1,526 | 1,619 | 1,103 | 1,881 | 86 |
| 981 × 900 | 242 · 549 × 522 | 831 | 919 | 682 | 906 | 251 | 1,493 | 86 |
| 1024 × 768 | 242 · 592 × 445 | **754** | 843 | 682 | 906 | 251 | 1,364 | 93 |
| 1280 × 800 | 242 · 848 × 464 | **773** | 861 | 682 | 906 | 251 | 1,383 | 97 |
| 1440 × 900 | 242 · 888 × 522 | **831** | 919 | 682 | 906 | 251 | 1,441 | 109 |
| 1920 × 1080 | 242 · 888 × 620 | 929 | 1,017 | 682 | 906 | 251 | 1,539 | 129 |

Opened, "How this works" is 684 px tall at 1440 px and 1,405 px at 390 px; "Sources and method" is 1,294 px and 2,477 px. Measured heights (`keyboard-runs.json`, all four widths, released and mockup alike): every button 44 px, each radio row 44 px (the native radio itself 18 px), the Moon handle 48 px, **the slider 32 px**. This assessment does not propose enlarging the slider. No horizontal overflow from 360 to 1920 px. Without WebGL (`released-no3d-layout.json`): the state line replaces the scene; at 1440 px the cross-section is **beside** it (top 251 px, right column), at 768 px and 390 px it comes **after the controls** (709 px and 980 px).

### 1.3 Delivered behaviour (as released; all preserved, §6)
- **Model** `tides-model-R1`: value = P2(cos angle to the Moon) + 0.46 × P2(cos angle to the Sun); a body switched off counts zero; the two parts are added before drawing; drawn radius 1.15 + 0.12 × value Earth radii, the same in every mode and angle; relative shape only, no heights, no place, no clock. Stated simplifications: equator in the orbit plane, fixed Sun direction, no lag, friction, basins, declination, changing distances, solid-Earth response or self-gravity; Earth does not turn; playback speed means nothing.
- **Scene:** one globe.gl 2.45.0 scene loaded with a 12 s limit; Earth, Moon and Sun lit by one directional light from the model Sun direction (the Sun self-lit); the model surface moved on the CPU from the model; orbit ring and reference circle; labels placed clear of the bodies; camera presets Overhead/Angled, bounded orbit, **no zoom; the wheel always scrolls the page**; vertical swipes scroll the page on touch (`touch-action: pan-y`, GPT R5 fix).
- **Rendering on demand:** the library loop runs only while something moves and pauses shortly after (`TIDES.renders()` counts frames). **Hidden tab pauses Play and it stays paused** on return. **Reduced motion:** nothing moves until Play is pressed; camera moves are instant.
- **Controls and keys:** slider (arrow keys native, spoken value "90°, first quarter"); Moon handle (pointer drag in the orbit plane with pointer capture; Arrow keys ±1°, Shift ±10°, Home 0°); four presets (`aria-pressed`); three modes (radios); Play/Pause; Overhead/Angled; Reset (angle, mode, camera, Play off). Every input goes through `setDeg`/`setMode`; the same state by every route (T6). The polite status line speaks only when a change has ended, never per frame.
- **Words:** readout "Moon at N° from the Sun's direction · phase · high-to-low difference N% of the model's largest"; explanation sentences chosen by state, with exact geometry claimed only within 0.5° of a preset (GPT R2); the neap share 37 % generated from the model.
- **Fallbacks:** no WebGL, library blocked, library late (12 s) or scene build failure → the state line explains why, the scene and handle hide, and the state line says "the cross-section below is the same model and every control still works". `no3d()` also sets `hidden` on the Camera group `#td-view-ctl`, **but it still renders**: its class `.td-btns` sets `display:flex`, which overrides the `hidden` attribute, so Overhead and Angled stay visible and reachable by Tab while doing nothing useful (F9; measured, rev 2); each picture can fail alone and its body is drawn plain and named ("Earth (image unavailable)"); without JavaScript the pre-rendered cross-section (new Moon, both pulls), the explanation and the sources remain.
- **Pictures:** reference images, not live, not part of the calculation; dates and credits in "Sources and method" and in `SOURCE.json`, served unchanged and hash-checked by `build_tides.mjs --check`.
- **Untimed:** no clock, no date, no timer, no fetch while the page is open; the only requests are the page's own files, fonts, globe.gl and the three pictures.

### 1.4 Not delivered (this layout does not deliver them)
- Tidal-force arrows, the small Earth-view phase icon, wheel and pinch zoom (left out of the first slice, proposal D5).
- R7 / SPEC-005/Q, observed coastal water level against predicted tide: separate, not started. No observed feed or prediction appears here.
- The Sun reference-globe investigation: a separate workstream.
- The `sources.html`/REGISTER wording narrowing raised at the Tides close-out ("no tide observations or live feeds are fetched"): not part of this assessment.

### 1.5 Released findings that bear on the layout (none caused by this assessment)
- **F1 (desktop):** the controls start below the first screen at 1024 × 768 (754 px), 1280 × 800 (773 px) and 1440 × 900 (831 px: only "Moon position" shows). The Moon handle in the scene works without scrolling; the presets, modes, Play, camera and Reset do not.
- **F2 (≤ 980 px):** the readout and explanation come after the whole cross-section: 732 px below the first preset at 768 × 1024, 803 px at 390 × 844, 833 px at 360 × 780. On a 390 × 844 phone (750 px under the sticky header) a preset and its explanation are never on one screen.
- **F3 (no-3-D wording):** "The cross-section below is the same model" is true up to 980 px, where the cross-section follows; from 981 px it is beside the state line, not below it.
- **F4 (Tides header):** the header is the shared one and outside this layout (no clock on this page, the two-cell first row at ≤ 720 px from `tides.css`). At 768 px the shared tab row is tight (screenshot `released-768x1024-full.png`); that is the shared header's, not this assessment's.
- **F5 (cross-section label, cosmetic):** at new Moon and full Moon the cross-section's "Moon" label is written over the model surface line (label at x = ∓1.52, the surface reaches 1.325). In `tides-model.js` `xsec()`.
- **F6 (cross-section label, cosmetic):** at first quarter the label's baseline is at y = 2.06, outside the viewBox (bottom 2.05), so its lowest pixels are clipped (`mockups/D2-1440-first-quarter.png`). Same function.
- **F9 (no-3-D Camera group, released limitation; rev 2, R2):** without 3-D, `#td-view-ctl` has `hidden = true` but computed `display: flex` (188–215 × 44 px), and Tab reaches Overhead and Angled at every measured width (`keyboard-runs.json`, `released-no3d *`). Released since 25 Nov; shown in `F1-1440-no3d` and `F2-390-no3d`. **Carried as a released limitation** (Chad, 20 Dec: "the existing camera limitation can be carried without expanding scope"). A fix (one rule such as `body.tides #td-view-ctl[hidden]{display:none}`) would be a separate, bounded behaviour change for Chad's decision with its own visibility and focus checks; it is not part of D1–D8, and the preview must neither fix nor worsen it silently.
- **F7:** `tides.html` loads `tides-model.js` and `tides.js` without SRI, as `sun.html` and `timeline.html` did before their viewers. The proposed bootstrap adds SRI for the host files only, as on those pages.
- **F8:** `tides.js`'s `ResizeObserver` re-applies the current camera preset after any size change of the scene (released behaviour: a window resize resets a hand-turned camera). Any layout that changes the scene's width at a breakpoint inherits this; it changes no angle, mode or Play state.

F5 and F6 are in the model file's SVG generator and its pre-rendered default (`build_tides.mjs --check`). Changing them is a display change to a file this assessment must not touch, so they are **raised for a separate small decision** (§9, note under D8), not proposed here.

## 2. The family, and what differs for Tides
| Family trait (where it comes from) | For Tides |
|---|---|
| Subject tiles choose what the viewer shows (SIGNALS 14 subjects, Moon 11 views, Sun 6, Timeline 4 lists) | **No equivalent.** Tides has one subject. The only candidate "tiles" are the four presets and three modes, which are controls that already exist, or the five "How this works" points, which are text. Turning either into tiles duplicates them (option C, §3.1). |
| One central viewer: a stage plus an inspector beside or under it (Moon "About this view", Sun inspector) | **Already true in substance:** the scene is the stage and the side column is an inspector. Recommended: make the inspector say *what you see now* first (readout and explanation), then the cross-section. |
| Tiles select and never load or fetch (Moon D4, Sun D4); Timeline tiles never move the time window (D8) | The host fetches nothing and never changes the model state. Only the released controls change the angle, mode, Play and camera. |
| Released sections moved **whole**, never split from their caveats (Sun R1/R2) | The readout and explanation move together as released nodes; the cross-section moves with its key and note; the model line and lede stay above the viewer. |
| Viewer optional, SRI-loaded, `?design=full` is the released page and the fallback (all four pages) | Proposed the same way (D7). |
| Phone: viewer first, then what you choose from; jump links (SIGNALS, Sun) | Phone order: scene → what you see now → controls → cross-section. No jump links needed: nothing is far once the text sits under the scene (D2). |
| Hosts keep the module's own words; the host writes no science (Moon R1, Timeline D5) | The host writes no words. Its only text change, proposed under D8, is the aside's accessible name (to a word the page already uses). |
| Kind chips (Measured, Calculated, Reference) | Already present: the **Computed** chip in the model line; "reference images, not live" in Sources. Unchanged. |
| **Differs:** the other stages are globes or an axis that change subject | Tides' stage never changes subject; what changes is the model state, driven by controls that must stay next to it. |

## 3. Proposed layout
### 3.1 Options compared (measured on container mockups)
**A. Keep the released layout.** No change. F1 and F2 stay.

**B. One viewer, regrouped (recommended).** The released nodes stay; one block "what you see now" holds the readout and explanation; grid placement by width (§3.2). Mockups `D1`–`D4`, `T1`, `T2`, `P0`–`P3`, `F1`, `F2`.

**C. Family tile rails (not recommended).** Left rail "How this works" (five tiles), right rail "The pictures: reference images, not live" (Earth 22 June 2026, Moon 2025 version, Sun file updated 25 Nov 2026) and "Sources and method", all in released words. Mockup `C1`. It duplicates content that is already one click away, adds a selection state that is not the model state, and costs scene width.

Measured (`mockup-B-layout.json`, `mockup-C-layout.json`, `released-layout.json`; rE as in §1.2):

| | A (released) | B (recommended) | C (tile rails) |
|---|---|---|---|
| 1440 × 900: Earth drawn radius rE | 109 | **109** | 92 (−16 %) |
| 1280 × 800: rE | 97 | 93 (−4 %) | 67 (−31 %) |
| 1300 / 1366 / 1400 / 1536 px: rE (rev 2) | 97 / 93 / 109 / 104 | 96 / 93 / 109 / 104 | not measured |
| 1920 × 1080: rE | 129 | 129 | not measured |
| 1440 × 900: controls top / Reset top | 831 / 1,055 | **242 / 679** | 831 / not on screen |
| 1440 × 900: explanation ends | 906 (cut) | **520** | 883 |
| 1440 × 900: cross-section top | 251 | 552 (key partly below 900) | 251 |
| 1024 × 768: readout top / explanation ends | 682 / 906 | **251 / 498** | not measured |
| 768 × 1024: readout top vs first preset | 1,569 vs 837 | **756 vs 1,001** | n/a |
| 390 × 844: readout top vs first preset | 1,791 vs 988 | **886 vs 1,240** | n/a |
| 390 × 844: readout top → last preset bottom | last preset ends 1,084, readout at 1,791: never on one screen | **886 → 1,336: 450 px** | n/a |
| Page height 1440 / 390 | 1,441 / 2,276 | 1,196 / 2,284 | n/a |
| New served files | 0 | 2 (host CSS, JS) | 2+ |

Why B keeps the scene's size: the module fits the camera so the span from the Sun to the far side of the Moon's ring fills the box (`FRAME` 395 × 290 scene units, plus 30 margin). The picture is limited by height whenever the box is wider than 425/320 ≈ 1.33 × its height. B widens `main` (1320 → up to 1680 px, as on the Moon and Sun pages) so the centre column stays above that ratio from 1440 px; at 1280 px it is 594 × 464 (1.28), hence −4 %.

### 3.2 Placement by width (D1, D2, D4)
One DOM order: `#td-box` (scene) → `div.tdv-say` (the released `#td-readout` and `#td-explain`, moved whole) → `section.td-ctl` → `aside.td-side` (the cross-section figure). Placement is CSS grid only:

| Band | Grid | First screen (measured on the mockup) |
|---|---|---|
| **≥ 1280 px** | three columns: what you see now and the cross-section (left, 280–320 px) · scene (centre) · controls (right, 270–300 px) | 1440 × 900: everything but the last lines of the cross-section's key and of the phase-names note (`D1`, `D2`). 1280 × 800: scene, explanation, presets, modes, Play, camera, Reset (ends 723 px) (`D3`). |
| **981–1279 px** | two columns as released: scene with the controls under it (left) · what you see now, then the cross-section (right) | 1024 × 768: scene, readout, explanation, top of the cross-section; controls start at 754 px as released (`T1`). |
| **≤ 980 px** | one column: scene → what you see now → controls → cross-section | 768 × 1024: scene, readout, explanation, presets (`T2`). 390 × 844: scene first (95 % on the first screen, unchanged), explanation directly under it (`P1`, `P2`). |

Why the explanation goes on the **left** from 1280 px: it keeps one DOM order for every width (§5). Controls on the left would make Tab go centre (Moon handle) → left (controls) while the eye goes left → centre. That is the alternative D2(b), achievable with CSS only, but it puts the visual and focus orders apart.

### 3.3 Control grouping (D3)
The released grouping is already the right one: Moon position (slider), Moon phase presets (group), Whose pull is counted (fieldset), then Play / Camera (group) / Reset, the illustrative cycle and the phase-names note. Recommended: **keep the groups, their labels, their order and their 44 px targets**. In the right rail (≥ 1280 px) only the arrangement changes: presets 2 × 2, the three modes one per row, buttons wrapping. The exact wrapping is set at preview within these constraints (released labels, order, targets; no row count promised). **The preset 2 × 2 grid must target the presets group only** (`.td-ctl .td-row.td-btns[role=group]`), never `#td-view-ctl`: the rev 1 mockup's selector also caught the Camera group (`display: grid` in `keyboard-runs.json`, mock 1440), which would change it at ≥ 1280 px and, like `flex`, override `hidden` (F9). No visible group headings are added: the released `aria-label`s stay as they are, and new visible words would need Chad's wording.

### 3.4 Progressive disclosure (D6)
- **Always visible, above the viewer:** the heading, the model line with the Computed chip and "Not a tide prediction", and the lede. They state what the page is before anything moves, and stay first in reading order.
- **In the viewer:** the scene, what you see now, the controls, the cross-section with its key. Nothing in the viewer is collapsed: each is either the model or a direct statement about its current state.
- **On demand, below the viewer:** "How this works" and "Sources and method", released `<details>`, closed by default as released. Their content, including the image dates and credits, is unchanged.
- **Last:** the dedication.
- Considered and not recommended: collapsing the cross-section's key or the phase-names note (they qualify what is drawn: the family keeps caveats with what they qualify); opening "How this works" by default (684 px at 1440, 1,405 px at 390, measured).

### 3.5 Without 3-D (D5)
When the module sets `#td-box[data-three="none"]`, the host adds `tdv-flat` and the cross-section takes the scene's place directly under the released state line at every width (`F1-1440-no3d`, `F2-390-no3d`; `mockup-B-no3d-layout.json`: at 1440 the cross-section is at 318 px under the state line at 243 px; at 390, 498 px under 407 px). This makes the released sentence "The cross-section below is the same model" true at every width (F3) without changing a word. Picture failures keep the scene and are unchanged.

## 4. Routing, history and fallback
- **Tides keeps no history and no fragments:** `tides.js` has no `pushState`, `replaceState` or `hashchange`, and the state is not in the address. Nothing changes here. The host adds none.
- **`tides.html?design=full`** is the released page exactly: the bootstrap returns before loading anything.
- **Host failure:** if the host stylesheet or script fails to load or fails its SRI check, or the host throws, the released page stays or is restored (moved nodes back in their released places, `tdv-*` classes removed), as on the other four pages. All host CSS is scoped to `body.tides.tdv-on`, so a stylesheet that loads without its script changes nothing.
- **Order of start:** the host does not wait for the 3-D scene. If it starts first, the module's `ResizeObserver` fits the camera to the new box once (F8), before any input. Neither file waits for the other.
- **Slow or late host (rev 2):** the bootstrap loads the stylesheet, then the script, with no timeout of its own. Whenever the script runs, the host checks that the nodes it needs are present, then moves them and adds `tdv-on` in one synchronous step, so the visitor never sees a half state; until then the released layout is in use and fully working. A late activation after the visitor has used the controls keeps angle, mode and Play (the host never touches the model state); the scene's width change triggers the module's existing camera re-fit once (F8, released behaviour, attributed, not promised away). Tested by A18.
- **Teardown (rev 2):** on any host fault, in reverse order: disconnect the observer, move nodes back to their recorded places, restore the aside's released `aria-label`, remove `div.tdv-say` and the `tdv-*` classes. A fault partway through a move restores what was moved. Tested by A12 and its breaks.
- **Visible link to `?design=full` (D7, as part of the implementation choice):** not recommended. Nothing is hidden or moved off the page, so the family words "All on one page" would not be accurate, and other words would be new. The address stays the documented fallback.

## 5. Keyboard and focus
- **Tab order is unchanged (measured with real key presses, rev 2):** from a non-tabbable start point before the heading, Tab gives Moon handle → slider → New Moon → First quarter → Full Moon → Last quarter → the radio group (one stop, on the checked "Both") → Play → Overhead → Angled → Reset → "How this works" → "Sources and method": **13 stops**. Without 3-D the handle is hidden: **12 stops**, Overhead and Angled still included (F9). Shift+Tab gives the exact reverse. Identical on the released page and the mockup at 390 × 844, 768 × 1024, 1024 × 768 and 1440 × 900, with and without 3-D; every stop visible, matching `:focus-visible` and drawing a ring (`keyboard-runs.json`, script `scripts/keyboard.cjs`). The links inside the closed `<details>` are not stops until opened, as released. Rev 1's "14 stops" was a DOM enumeration (all three radios, truncated), not a keyboard run; it is withdrawn.
- **Keys unchanged:** the slider's native keys; the handle's Arrow ±1°, Shift ±10°, Home 0°; Space/Enter on buttons; arrow keys within the radio group. The host adds no key handler.
- **Focus is never moved by the host,** and no focused element is reparented (only the readout and explanation move, once, at start).
- **Accessible names:** `#td-handle` `aria-describedby="td-readout"` and `#td-xsec` `aria-labelledby="td-xsec-t td-readout"` resolve by id and keep working after the move. The aside's accessible name "Cross-section and explanation" would no longer match its content once the explanation moves out (D8).
- **Screen-reader order** follows the DOM: scene, what you see now, controls, cross-section. That is the phone's visual order and a sensible order at every width.

## 6. What must be preserved (map)
| Preserve (Chad) | Where it lives | Under option B |
|---|---|---|
| The tide model and its stated limits | `tides-model.js` (`tides-model-R1`), "How this works", "Sources and method", the model line | Files byte-identical; text unchanged; model line above the viewer at every width |
| The controls and keyboard behaviour | `tides.js`, `.td-ctl`, `#td-handle` | Same elements, labels, order, keys, targets; tab order identical (§5); `tides.js` byte-identical |
| The cross-section and fallbacks | `#td-xsec`, `TIDES-XSEC` block, `no3d()`, image fallbacks, `<noscript>` | Cross-section unchanged and moved only by grid; in the scene's place without 3-D; all fallback wording unchanged; without JS the host never runs |
| Reduced motion and pause | `tides.js` (`reduced()`, `visibilitychange`, `kick`/`stopLoop`) | Unchanged; host adds no transition, animation or timer |
| Untimed, not a prediction | header without clock; model line; lede; "Playback speed means nothing" | Unchanged; no clock or date added; host adds no words |
| Reference-image dates and credits | "Sources and method"; `assets/tides/SOURCE.json`; `sources.html#tides`; REGISTER | Unchanged; pictures and records byte-identical; `build_tides.mjs --check` must still pass |
| The Mark Tobias dedication | last `p.dim` in `<main>` | Unchanged and still the last line of the page (mockups `D4`, `P2`) |
| Shared files | `style.css`, header | +0; header untouched |

## 7. Implementation proposal (for a later branch preview, after decisions)
### 7.1 Reusable patterns
- The SRI bootstrap with `?design=full`, stylesheet first, script on its load, `back(why)` on any failure: `sun.html` and `timeline.html`.
- Move and restore of released nodes (`moved[]`, reverse-order restore, `made[]` removal): `sun-tiles.js`.
- Scoping every host rule under a body class set by the host: all four hosts.

### 7.2 Files
| File | Change |
|---|---|
| `tides-viewer.css` | **New.** Grid placement by band, the "what you see now" block, the right-rail arrangement of the released controls, `main` width under the host, the `tdv-flat` placement. Every rule under `body.tides.tdv-on`. |
| `tides-viewer.js` | **New.** Creates `div.tdv-say` after `#td-box`; moves `#td-readout` and `#td-explain` into it whole; watches `#td-box[data-three]` and sets `tdv-flat`; sets the aside's accessible name per D8; adds `tdv-on`; restores everything on failure in the order of §4 (observer, nodes, label, wrapper, classes). No fetch, no timer, no key or pointer handler, no words. |
| `tides.html` | **Bootstrap only**, outside the generated `TIDES-XSEC`, `TIDES-NEAP` and `TIDES-DRAW` regions: about 900–1,100 B, as `timeline.html`'s +1,009 B. New cache keys for the two host files, never reused. |
| `tides.js`, `tides-model.js`, `tides.css`, `style.css`, `assets/tides/*`, `assets/moon/lroc_color_2k.jpg`, `sources.html`, `REGISTER.md` | **+0, byte-identical.** |
| `phase1/tides-viewer.test.cjs` | **New** focused suite (§8.1) with named `BREAK=` modes. |
| Records | `docs/concepts/TIDES-VIEWER-PREVIEW.md` (preview), later an RC record with a manifest (added 2, changed 1, removed 0: 212 paths) and a pinned verifier, as for the other viewers. |

### 7.3 Loading and lifecycle
- Requests: the released set plus **two same-origin host files** (about 4–5 KB together) on a normal load; none with `?design=full`; **none on any control, resize or state change**. No third-party addition.
- Memory and work: DOM only; one `MutationObserver` on one attribute of one element. The 3-D loop, pause and render counter are the module's, unchanged.
- The host starts once and never re-runs. It does not touch the scene element, the canvas or the camera.

### 7.4 Budgets (D7)
| Item | Cap | Basis |
|---|---|---|
| `tides-viewer.js` | ≤ 3,000 B | Mockup 884 B; add restore, failure handling, the D8 label and comments. Moon's 16,000 → 18,000 B lesson: the cap is a planning cap, not proof of fit. |
| `tides-viewer.css` | ≤ 2,500 B | Mockup 1,541 B |
| `tides.html` | ≤ +1,100 B, all outside the generated regions | `timeline.html` +1,009 B; `sun.html`'s bootstrap similar |
| Every other served file | +0 | §7.2 |
| Requests | +2 same-origin at load; +0 per interaction | §7.3 |

### 7.5 Bounded preview sequence
1. Branch `tides-viewer-preview` from main: the two host files, the bootstrap, the focused suite. Docs record `TIDES-VIEWER-PREVIEW.md` with measured screenshots at 360, 390, 600, 768, 980, 981, 1024, 1279, 1280, 1440, 1920 px and without WebGL.
2. GPT's preview review; revisions on the branch.
3. RC with manifest and pinned verifier; GPT's RC review; Chad's exact-candidate Approve line; merge, live check; close-out. **None of this is authorised by this assessment.**

## 8. Validation plan
### 8.1 Acceptance cases (focused suite, on the preview)
- **A1 placement:** at every measured band the four blocks are where §3.2 says (rectangles), the DOM order is scene → say → controls → aside, and nothing overflows horizontally from 320 to 1920 px.
- **A2 first screen:** at 1440 × 900 the presets, the three modes, Play, Overhead, Angled, Reset, the readout and the explanation are above 900 px. At 1280 × 800 the presets, modes, Play, camera buttons, Reset, readout and explanation are above 800 px. At 390 × 844 the readout's top is within 30 px below the scene box (21 px on the mockup), and the span from the readout's top to the last preset's bottom is ≤ 480 px (450 px on the mockup).
- **A3 scene size (no-shrink rule, rev 2):** rE ≥ the released value at every width except 1280–1439 px, where rE ≥ 0.95 × released. Measured on the mockup at 16 widths (`mockup-B-layout.json`, `mockup-B-extra-layout.json`): equal or larger everywhere outside that band (981 px: 89 against 86, a larger scene, not a defect); inside it 1280 px 0.96, 1300 px 0.99, 1366 and 1400 px 1.00. Other widths are inferred from the fit rule in §3.1 and must be measured at preview at least at 981, 1024, 1279, 1280, 1366, 1440, 1920 px.
- **A4 keyboard (preview gate):** real Tab and Shift+Tab runs on the released page and the preview at 390, 768, 1024, 1440 px, with and without 3-D, give identical sequences of focused elements (id or preset value, radio checked state, accessible name): 13 and 12 stops as measured in rev 2; every stop visible with a focus ring. Then Arrow keys in the radio group move the checked radio and the mode, and the handle's keys work, as released. Pointer, screen-reader and real-device behaviour are separate (§8.4).
- **A5 keys and state:** the released T6 equivalence on the viewer: preset, slider keys and handle keys reach exactly 90° with identical surfaces; wrap 0 → 359 → 0; drag never moves the camera; the wheel scrolls the page.
- **A6 words:** readout and explanation text byte-identical to the released page for 0°, 45°, 90°, 135°, 180°, 270° × three modes; `aria-describedby` and `aria-labelledby` resolve to the moved readout.
- **A7 no 3-D:** no WebGL, library blocked, library late: the released state line text unchanged; the cross-section directly under it at every band; **the model controls** (slider, presets, modes, Play, Reset) still drive the cross-section, readout and explanation. The 3-D-only camera buttons stay exactly as released (visible and focusable, F9, carried): the preview neither hides them nor changes them.
- **A8 pictures:** each picture blocked alone gives the released message and plain body; the layout is unchanged.
- **A9 motion:** with reduced motion nothing moves until Play; the host's elements have no transition or animation (computed style); no host timer exists.
- **A10 pause:** hidden tab stops Play and it stays stopped; `TIDES.renders()` is constant over 3 s idle, before and after the host starts.
- **A11 `?design=full`:** no host request; the released `tides-ui` suite passes there as on main.
- **A12 failure and teardown:** SRI mismatch on either host file, a missing host file, a host that throws after moving only the readout (partial move), and an observer callback that throws later, each end with the released DOM order, the aside's released accessible name, no `tdv-*` class, the observer disconnected, and angle, mode and Play state unchanged. An SRI failure that leaves the released page is the **expected** fallback (pass); a fallback that leaves moved nodes or classes is the failure.
- **A18 late or slow host:** host stylesheet and script delayed 5 s and 15 s, after the visitor has already moved the slider, chosen a mode and pressed Play: the host either activates whole (angle, mode and Play kept; at most F8's camera re-fit) or stays out entirely; never a half state. The stylesheet arriving without the script changes nothing (all rules under `.tdv-on`).
- **A13 network:** requests = the released set + the two host files; none after load on any control or resize.
- **A14 meaning:** the model line, lede, Sources' picture lines and credits, and the dedication are byte-identical nodes; the dedication is the last child of `<main>`; there is no clock element.
- **A15 resize:** crossing 980/981 and 1279/1280 keeps angle, mode, Play and camera preset (F8's re-fit allowed); no console errors.
- **A16 touch:** a vertical swipe on the scene scrolls the page at 390 px with the host on (released T9 method, CDP touch).
- **A17 build:** `node phase1/tides/build_tides.mjs --check` passes; `tides.js`, `tides-model.js`, `tides.css`, `style.css` hashes equal main's.

### 8.2 Failure checks (named breaks, each tied to the assertion it must fail)
| Break | What it does | Must fail |
|---|---|---|
| `say-not-moved` | host skips the move | A1, A2 |
| `ctl-before-scene` | host moves the controls before the scene | A1, A4 |
| `flat-ignored` | no `tdv-flat` | A7 |
| `full-ignored` | bootstrap loads the host under `?design=full` | A11, A13 |
| `throw-no-restore` | host throws after a partial move and skips restore | A12 |
| `label-kept` | teardown leaves the D8 label | A12 |
| `observer-leak` | teardown leaves the observer connected | A12 |
| `half-late` | late host applies the class before moving nodes | A18 |
| `transition-added` | host CSS adds a transition | A9 |
| `width-kept` | `main` stays 1320 px | A3 (1440) |
| `camera-grid` | preset grid selector also matches `#td-view-ctl` | A7 (camera group changed), A4 |
| `host-fetch` | host requests anything | A13 |

`sri-wrong` is not a break: a wrong hash must produce the released page, which is A12's expected pass.

### 8.3 Released suites on the preview
`tides-ui.test.cjs` on `?design=full` (must pass as on main) and on the viewer where layout-independent; `tides-model.test.mjs` and `tides-load-compare.cjs` reused (files unchanged; attributed as reused, not rerun, unless the preview touches them); `tides-nav.test.cjs` not rerun (header unchanged; its 448 failures stay carried, per the Moon close-out). Selected tests only, per `docs/WORKING-RULES.md` §5.

### 8.4 Known limits (carried, not solved here)
Container Chromium with SwiftShader and local copies of the page's fonts, so positions are close to, not identical with, the live page. No real phone, Safari, screen reader, trackpad pinch or real network (as for every Tides record since 25 Nov). These stay recorded limits until Chad chooses device checks (ME-014).

## 9. Decisions for Chad (after GPT's review)
| # | Decision | Options | Recommendation |
|---|---|---|---|
| D1 | Overall shape | (a) keep the released layout · **(b) one viewer, regrouped (§3.2)** · (c) family tile rails | **(b).** (a) is valid if F1/F2 are acceptable; (c) costs scene size and duplicates controls and text (§3.1). |
| D2 | Where "what you see now" sits, and DOM order | **(a) one DOM order (scene → say → controls → cross-section); text left, controls right from 1280 px** · (b) controls left from 1280 px by CSS only (focus order differs from visual order) | **(a)** |
| D3 | Control grouping | **(a) keep the released groups, labels, order and targets; rail arrangement only** · (b) add visible group headings (new words, Chad's wording) | **(a)** |
| D4 | Cross-section placement with 3-D | **(a) beside the scene from 981 px, after the controls below (as released)** · (b) always after the controls | **(a)** |
| D5 | Without 3-D | **(a) cross-section in the scene's place at every width** · (b) as released | **(a)**: it makes the released "below" true (F3) |
| D6 | Progressive disclosure | **(a) as released: model line and lede above; viewer open; "How this works" and "Sources and method" closed below; dedication last** · (b) open "How this works" by default | **(a)** |
| D7 | Implementation route and budgets | **(a) optional SRI host, `?design=full` fallback, no visible link, budgets §7.4** · (b) edit `tides.html`/`tides.css` directly (no new files, no fallback; released suites' layout pins move) · (c) as (a) with a visible link (new or inaccurate words) | **(a)** |
| D8 | The aside's accessible name once the explanation moves out | (a) keep "Cross-section and explanation" (then half inaccurate) · **(b) host sets "Cross-section", a word the page already uses; restored on fallback** | **(b)**: an accessibility label only, no visible text |

**Raised, not decided here:** F5 and F6 (cross-section "Moon" label over the surface at new and full Moon; clipped at first quarter) are display defects in `tides-model.js`'s SVG generator. A fix would change a model-file line and the pre-rendered default, so it needs its own small decision and GPT check. It is independent of D1–D8 and of whether the layout proceeds.

## 10. Records
- **Branch** `tides-layout-assessment` from `d8f0b4d8`; this file `docs/concepts/TIDES-LAYOUT-ASSESSMENT.md` (rev 1, this commit); STATUS entry 20 Dec. `docs/BACKLOG.md` unchanged: its current-work line already names this assessment, and no row or queue is added (the master stays GPT's).
- **Evidence** `reviews/evidence/2026-12-20-tides-layout-assessment/`:
  - released page: `released-1440x900-first.png`, `released-1024x768-first.png`, `released-768x1024-full.png`, `released-390x844-full.png`, `released-no3d-1440x900-first.png`, `released-no3d-390x844-full.png`; `released-layout.json`, `released-layout-details.json`, `released-no3d-layout.json`;
  - mockup measurements: `mockup-B-layout.json`, `mockup-B-no3d-layout.json`, `mockup-C-layout.json`;
  - **mockups** `mockups/` (annotated PNG, released words only, rendered from the released page with the proposed stylesheet and host injected in the container; not the page): `R1-1440-released`, `R2-768-released`, `R3-390-released` (the released page, annotated with F1/F2); `D1-1440-initial`, `D2-1440-first-quarter`, `D3-1280-initial`, `D4-1440-full`; `T1-1024-initial`, `T2-768-full`; `P0-600-full`, `P1-390-initial`, `P2-390-full`, `P3-360-full`; `F1-1440-no3d`, `F2-390-no3d`; `C1-1440-option-c-tiles` (option C for comparison);
  - scripts `scripts/`: `measure1.cjs`, `measure2.cjs`, `measure3.cjs`, `anno.cjs`, `compose.py`, `frames.json`, `fonts.css.js`, `cmp.py`, and the mockup sources as text (`tides-viewer.mock.css.txt`, `tides-viewer.mock.js.txt`, `tiles-option.mock.js.txt`; kept as `.txt` so nothing under `reviews/` is a loadable stylesheet or script).
- **Served comparison:** 0 served paths changed (clean-export `--check` against the 210-path manifest, recorded in STATUS).
- **Rev 2 additions:** `keyboard-runs.json` (real Tab/Shift+Tab runs, released and mockup, 4 widths, with and without 3-D, plus each run's Camera-group state and control heights; script `scripts/keyboard.cjs`); `released-extra-layout.json` and `mockup-B-extra-layout.json` (rE at 1300, 1366, 1400, 1536 px). GPT's review and zip filed unchanged (above); `docs/BACKLOG.md` = GPT's 60,314 B master.
- C1, Unified Workspace, `sun-isois-proto` and the other retained branches untouched. No hub, Worker, R2 or setting change.

## 11. Mockup index (what each frame shows)
| Frame | Viewport | Shows |
|---|---|---|
| `R1-1440-released` | 1440 × 900 | Released first screen: controls at 831 px, explanation cut at the fold (F1) |
| `R2-768-released` | 768 × 1024, full | Released order: readout 732 px below the first preset (F2) |
| `R3-390-released` | 390 × 844, full | Released phone: readout 803 px below the first preset (F2) |
| `D1-1440-initial` | 1440 × 900 | Recommended: text left, scene centre, controls right; all on one screen |
| (all no-3-D frames) | | Show the released Camera group still visible (F9, carried) |
| `D2-1440-first-quarter` | 1440 × 900 | Same after pressing "First quarter": readout and neap explanation update beside the scene; F6 visible in the cross-section |
| `D3-1280-initial` | 1280 × 800 | Recommended at the three-column threshold (rE −4 %) |
| `D4-1440-full` | 1440 × 900, full | Below the viewer: the two closed `<details>` and the dedication |
| `T1-1024-initial` | 1024 × 768 | 981–1279 px band: text at the top of the right column |
| `T2-768-full` | 768 × 1024, full | One column: scene → text → controls → cross-section |
| `P0-600-full`, `P2-390-full`, `P3-360-full` | full | Phone and small tablet order |
| `P1-390-initial` | 390 × 844 | Phone first screen (unchanged from released) |
| `F1-1440-no3d`, `F2-390-no3d` | no WebGL | The cross-section directly under the released state line |
| `C1-1440-option-c-tiles` | 1440 × 900 | Option C for comparison: tile rails cost scene width; controls still below the fold |

## 12. Changes from rev 1 (GPT's rev 1 review)
| Item | Change |
|---|---|
| R1 keyboard | Rev 1's "14 stops" (a DOM enumeration of all three radios, truncated before the second summary) withdrawn. Real Tab and Shift+Tab runs added on the released page and the mockup at four widths, with and without 3-D: 13 stops (12 without 3-D), identical, exact reverse, focus visible (§0, §5, `keyboard-runs.json`). A4 is now a real-keyboard preview gate. |
| R2 Camera group | §1.3 corrected: `no3d()` sets `hidden`, but `.td-btns{display:flex}` keeps Overhead and Angled visible and focusable (measured). New F9, carried as a released limitation on Chad's instruction; any fix is a separate decision. A7 now distinguishes the model controls from the 3-D-only camera buttons. §3.3: the preset grid must not match `#td-view-ctl` (the rev 1 mockup's selector did; break `camera-grid`). |
| R3 targets | "Every control target ≥ 44 px" narrowed to what was measured: buttons and radio rows 44 px, handle 48 px, native radio 18 px, slider 32 px (§0, §1.2). No enlargement proposed. |
| R3 scene size | A3 is now a no-shrink rule with the 1280–1439 px tolerance (≥ 0.95); 981 px's larger scene (89 against 86) passes. Four more widths measured (1300, 1366, 1400, 1536 px); measured and inferred widths separated; preview gate widths named. |
| R3 1024 × 768 | Bottom line now states that the controls still start at 754 px there; the gain in that band is the explanation beside the scene. |
| Preview clarifications | Late or slow host behaviour and the teardown order (§4); A12 extended (partial move, later observer fault, label, observer, state); new A18 (late activation after use); each named break tied to the assertion it must fail; an SRI fault producing the released page is an expected pass, not a break (§8.2). |
| Records | GPT's review and zip filed unchanged; `docs/BACKLOG.md` = GPT's 60,314 B master (ME-001 records the `sun-completion-assessment` retirement; SPEC-010–015 kept). Packet README wording corrected: every packet file except README and SHA256SUMS equals its Git blob. |
| Mockups regenerated | All 16 frames and the mockup measurements rerun with the corrected preset-grid selector (Camera group keeps its released `flex`); the rail is shorter (Reset at 679 px instead of 731 px at 1440 and 1280 px); every other number is unchanged. Annotations now state the measured heights and F9. |
| Unchanged | Option B, D1–D8 and their recommendations, the caps (§7.4), the affected-file boundary, F5/F6 as separate questions. No served file, model, image or setting change. |
