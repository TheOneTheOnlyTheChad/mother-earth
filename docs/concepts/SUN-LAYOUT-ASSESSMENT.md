# Sun: tiles and one central viewer: layout assessment (docs only, for GPT's review)

**Rev 2.1, 18 Dec 2026 · Claude** (rev 2 plus the clarifications recorded from GPT's focused PASS, §12; rev 2 content is otherwise unchanged). Branch `sun-layout-assessment` from main `8bfffe226cab505643e2e196088f78ed8c3b78b8`. Docs and records only: no served file, hub, Worker or setting changes. Nothing was acquired, built, activated, merged or deployed.

**Rev 2** answers GPT's rev 1 review (`reviews/2026-12-18-sun-layout-assessment-rev1-review-gpt.md`, **REVISE**, filed unchanged with its evidence zip; sha256 `0b0051ef…f01b` and `163c02fa…6b3f` equal his originals). Changes:
- **R1:** the drawn picture's scientific caveats now follow the globe itself, not the selected tile (§3.4; checks in §7.2–§7.3).
- **R2:** the picture choice, spacecraft colouring and globe buttons stay in their released containers, so the native radio group and the module's failure hiding are unchanged (§3.4, §5).
- **R3:** the full-page link has a real, always-current `href` (§4.1, §4.5).
- His answers to §10 are recorded in §10, and his small record and test clarifications are applied (§2, §4.4, §7, §8).
- Rev 1 (`f4046ae8`) stays in Git.

**Chad (18 Dec, rev 2), verbatim:** "File GPT’s review and evidence unchanged. Revise the assessment and acceptance cases for R1–R3, incorporating his answers and small record clarifications. Keep it docs only and return the exact revised head for focused recheck. No broad test reruns or acquisition needed. Build stays on HOLD until the assessment passes and I give my decisions and go."

**Chad (18 Dec), verbatim:** "Go ahead with the docs-only Sun layout assessment on a new branch from main `8bfffe226cab505643e2e196088f78ed8c3b78b8`. Inventory the released Sun views, controls, dates, sources, anchors and resource loading/unloading. Assess tiles and a central viewer around the actual Sun content—globe, reference image, Parker and WISPR—using the Moon and SIGNALS lessons. Cover: What selecting a tile changes, and what requires an explicit Show action. Keeping explanations separate from what is actually displayed, with truthful loading, unavailable and failure states. Dates, keys, caveats and readouts remaining attached to the displayed content. Keyboard focus, phone order, resizing, history, URL time and full-page fallback. Resource retention, proposed size budgets and focused acceptance checks. Treat `sun-isois-proto` and carried findings as background only. No build, acquisition, prototype activation, merge or deployment. Leave C1 and Unified Workspace unchanged. Fix the duplicated handover Access block with the next records commit. Return the assessment, exact branch/commit, evidence, recommendations and owner decisions for GPT’s review, then HOLD."

Inputs read: the released code (`sun.html`, `sunglobe.js`, `sunref.js`, `craft.js`, `parkerdata.js`, `wisprstill.js`, `sunref.css`); the Moon assessment rev 2.1 and preview record rev 3; the SIGNALS tiles assessment rev 2; the Sun handover of 1 Dec (§5–§6) and `SUN-CHECKLIST.md` rev 2. The Moon and SIGNALS documents are used as lessons, not as a template. Evidence is in `reviews/evidence/2026-12-18-sun-layout-assessment/`.

## 0. Bottom line
- **The idea fits the Sun, but the Sun is not a smaller Moon.** The Moon page has one common globe carrying several independently dated layers and readouts (rev 2 correction: rev 1 said "one time base"). The Sun page has **two independent scenes**, and each has its own time base:
  - **the Sun globe:** a reference composite dated 1 June 2012, or a recent hub picture at most three hours old;
  - **the Parker drawing:** a dated example (22–27 Dec 2024, 10-minute steps) or a predicted current position from the hub.

  It also has two dated extras: hourly measurements tied to the drawing's slider, and one fixed WISPR still (24 Dec 2024 11:50:47 UTC). Neither the Moon host nor the SIGNALS host is a drop-in.
- **Recommended shape (D1, D2):** six tiles in two rails of three and one central viewer.
  - Left rail, *The Sun*: Reference picture, Recent picture, Which spacecraft.
  - Right rail, *Parker Solar Probe*: Where Parker flew, What Parker measured, What Parker saw.
  - The viewer shows **one stage at a time** (globe, Parker drawing or WISPR still), with a **scene key** under it and an **inspector** for the selected tile.
  - **Rev 2: each stage is a released section moved whole**, so its controls, dates, readouts and scientific caveats travel with what is displayed:
    - the globe stage is all of `#sun-globe`;
    - the drawing stage is `#craft-view` plus `#pd-state`, `#pd-read` and the measurement caveat;
    - the still stage is all of `#wispr-still`.

    Inspectors hold orientation and the drawn-state line; the four charts are the only released content that lives in an inspector.
  - Mission and Sources stay below the viewer, never hidden.
  - A new, Sun-only host. `craft.js` stays unchanged, because the Moon page shares it.
- **Tiles never fetch and never change what is drawn.** Choosing a picture stays the released radio group, kept whole above the globe (rev 2, R2), never split across inspectors. The globe's reference picture keeps its released default load.
  - WISPR is the one awkward case. On the released page it loads when scrolled near, but in a viewer it would load when its tile is selected. **D4:** an explicit "Show the image (39 KB)", or accepting selection-equals-scroll as a disclosed exception.
- **The full-page link** (rev 2, R3) is a real `sun.html?…&design=full` link, kept current after every time change, so copying it or opening it in a new tab gives the same view.
- **Released findings that matter for the layout**, none of them caused by it (§1.6):
  - **F1:** in Reference mode the recent hub picture (203 KB) is still fetched and prepared at startup.
  - **F2:** eight released sentences say "above" or "below", and three of them would become false in a viewer (D6).
  - **F3:** the globe sizes itself only at startup and on window resize, so a hidden-at-start globe needs a resize entry point.
  - **F4:** `sun.html` loads its five scripts without SRI.
- **Budgets proposed (D7):** host JS ≤ 14,000 B, CSS ≤ 5,000 B, `sun.html` growth ≤ 3,000 B, supporting module changes ≤ 1,800 B (rev 2; counted and reported per file). No change to `craft.js`. If readable code exceeds a cap at preview, the measured revision comes back to Chad rather than trimmed explanations.
- **Memory (D8):** keep the released retention (everything loaded stays; the expired recent texture is already freed) and measure it before release, released page and viewer alike, as for the Moon.

## 1. Inventory (main `8bfffe22`)
### 1.1 Page structure and measured layout
Measured in the built-in browser pane on the live site on 18 Dec 2026, at about 11:52–11:56 SAST (desktop Chromium; one observation each; evidence `layout-and-requests.json`).

| Block (id) | 1440 × 900: top / height (px) | 390 × 844: top / height (px) |
|---|---|---|
| Header, lede | 0–236 | 0–346 |
| `#sun-globe` (options, state, globe, readouts, buttons, two caveat paragraphs) | 236 / 1,716 (globe 560 × 560 at 431) | 346 / 2,047 (globe 320 × 320 at 567) |
| `#craft-view` Parker drawing, slider, readout list | 1,978 / 1,314 | 2,419 / 1,315 |
| `#parker-data` four hourly charts | 3,317 / 1,280 | 3,760 / 1,346 |
| `#wispr-still` | 4,624 / 207 (image not yet loaded) | 5,131 / 290 |
| `#craft-missions`, `#craft-sources` | 4,857 / 253; 5,136 / 942 | 5,447 / 469; 5,942 / 2,118 |
| Document height | 6,172 | 8,155 (no horizontal overflow) |

On desktop, the Parker drawing starts about 2.2 screens down and the charts about 3.7 screens down. On a phone, they start about 2.9 and 4.5 screens down. That separation, more than total length, is the usability problem a viewer can solve.

### 1.2 Views, controls, dates and sources (as released)
| Content | What is drawn | Controls | Dates shown | Source | Owner |
|---|---|---|---|---|---|
| **Sun globe: Reference** (default, D7 of 30 Nov) | 2048 × 1024 EUV composite on a globe.gl sphere; unsampled texels plain, enforced in the shader from a categorical mask | Mode radios; **Show which spacecraft** (Reference ready only) with a four-swatch key; Earth-facing side (on 1 June 2012), Far side, E/W/N/S 15°, Zoom in/out, **Reset**; drag, pinch, Ctrl+wheel | `#sg-state` "Reference composite — not the Sun now"; `#sg-times` "Observed 1 June 2012, 00:05:30 to 00:06:09 UTC…"; `#sg-read` centre of view, Carrington longitude, which spacecraft | SDO/AIA 193 Å + STEREO-A/B EUVI 195 Å; Sources `#sunreference` | `sunglobe.js` + `sunref.js` |
| **Sun globe: Recent** | Latest SDO HMI continuum from the hub, wrapped on the Earth-facing side; rest plain and striped; masked beyond ρ 0.97 | the same buttons; "Earth-facing side" | `#sg-times` "File updated at … (age). Retrieved by our hub at … The file does not state when the Sun was observed."; **expires at 3 h** (hub clock, scheduled deadline, 15 s tick) → "No recent picture" | NASA/SDO HMI via hub `/snapshot/sunface/`; Sources `#sunglobe` | `sunglobe.js` |
| **Parker drawing** | Flat SVG of the orbit from above the Sun's north pole; marker at the selected sample; the measured hour drawn as an arc | ◀ / range / ▶, `<output>`; "View a dated example" when the time is unsupported | `#craft-state` "Historical snapshot — 24 Dec 2024, 12:00 UTC" or "Predicted position — …"; `#craft-read` list (time, distance, height, trajectory segment, hub read, snapshot range) | JPL Horizons via hub: example `craft-sun-2024-12-R1` (sha pinned), current read `/snapshot/skycraft/` | `craft.js` (shared with `moon.html`) |
| **What Parker measured** | Four hourly SVG charts (field, proton speed, density, radial temperature) with gaps shaded and a cursor at the selected hour | none of its own: it follows the slider (`me:craft-select`) | `#pd-state`, `#pd-read` (selected hour and its values, or "not attached" for a predicted position); static caveats (22–27 Dec 2024; SPC gap 22 Dec 13:00–26 Dec 13:00; partial 12:00 hour) | NASA SPDF COHOWeb; Sources `#sunparkerdata` | `parkerdata.js` |
| **What Parker saw** | One WISPR inner-camera still, north arrow and "Sun (off the edge)" label | none | caption "24 Dec 2024 11:50:47 UTC (mid-exposure)"; "does not change with the hour above" | WISPR L3, pinned SDAC copy, NRL equivalence unverified; Sources `#sunwispr` | `wisprstill.js` |
| **Mission, Sources** | text | Parker mission toggle (single, pressed) | Horizons data sheet revised 3 Nov 2026; fit to tracking data through 29 Sep 2026 | as listed | `sun.html` |

### 1.3 How the parts are coupled today
- **Globe ↔ everything else: no coupling.** The globe ignores `?t=` and the slider. Its date is 1 June 2012 (Reference) or "now, at most 3 h old" (Recent).
- **Drawing → charts:** `craft.js` announces each selection (`window.ME.craftSelection`, event `me:craft-select`). `parkerdata.js` moves its chart cursor, writes `#pd-read` and draws the hour arc on the drawing through `window.ME.craftXY`. With a predicted (hub) position, no row is selected and nothing is drawn on the orbit.
- **WISPR: no coupling** by design. It is fixed at 24 Dec 2024 11:50:47 UTC, about 9 minutes before the drawing's default sample.
- **Shared code:** `craft.js` and `style.css` also serve `moon.html`, whose viewer depends on `craft.js` ids (`#craft-range`, `#craft-example`, `#craft-controls`). Any `craft.js` change touches the Moon viewer and its pins.

### 1.4 Anchors, links and URL
- **In-page ids:** `#sun-globe`, `#craft-view`, `#craft-controls`, `#parker-data`, `#wispr-still`, `#craft-missions`, `#craft-sources`. No page in the repository links to any of them (searched: every `*.html` and `*.js` outside `reviews/`, `docs/` and `phase1/`). Inbound links are plain `sun.html` from the header tabs and menus, plus Sky's **Explore the Sun**, which sets `sun.html?t=YYYY-MM-DDT00:00:00Z` (`skyscene.js:481`) and `sessionStorage['me.sky.out']`.
- **Outbound:** `sources.html#sunglobe`, `#sunreference`, `#sunparkerdata`, `#sunwispr`; Horizons.
- **`?t=`** (owned by `craft.js`):
  - A time covered by the hub read or the example opens that exact sample.
  - Any other time stays on screen, unsupported, with "View a dated example".
  - Without `?t`, the example opens at its default (24 Dec 2024 12:00 UTC).
  - Each slider move rewrites `?t` with `replaceState`.
  - Observed: `?t=2026-12-18T09:00:00Z` opened "Predicted position — 18 Dec 2026, 09:00 UTC" (hub read, 193 hourly samples), and the charts said they are not attached to it.
- **Back to Earth** (`#craft-back`): `history.back()` when the visitor arrived from the Sky in this tab, otherwise `index.html`.

### 1.5 Loading and unloading as released
| Resource | When | Size (transfer or body) | Released retention |
|---|---|---|---|
| `sun.html`, `style.css`, `sunref.css`, five scripts (no SRI) | page open | 16,401 + 92,447 + 3,777 B; scripts 78,867 B raw (31,068 B gzip -9) | page lifetime |
| globe.gl 2.45.0 from unpkg | page open (async; 12 s limit) | 1,774,253 B decoded | page lifetime |
| Hub `/catalogue/skycraft/craft-sun-2024-12-R1` + `/snapshot/skycraft/meta` + the named snapshot | page open (`craft.js`) | 26,074 + 1,203 + 8,901 B | page lifetime |
| Parker COHO JSON | page open | 4,905 B | page lifetime |
| **Reference pair**: `SOURCE.json`, EUV JPEG, mask PNG | when the globe is ready, in Reference mode (default) | 4,312 + 268,968 + 6,334 B; two 2048 × 1024 canvases and two textures | kept for the page lifetime once committed; a load abandoned by a mode change or a 15 s deadline is disposed |
| **Recent**: `/snapshot/sunface/meta`, then the picture | **page open, whatever the mode** (F1); meta re-read about every 10 min for the page lifetime | meta ~0.5 KB; picture 202,978 B (18 Dec); one 2048 × 1024 canvas, and a texture once Recent is shown | the picture's canvas stays while valid; its texture is freed when it expires or is replaced |
| WISPR JSON + WebP | when the panel comes within 400 px of the screen (IntersectionObserver), once | 3,105 + 36,106 B | object URL revoked after decoding; the image stays on screen |
| Timers | `setInterval` 15 s (globe tick), 1 s (header clock), deadline timer per recent picture | — | page lifetime |
| Render loop | globe.gl, continuous (idle pausing deferred, S12) | — | page lifetime |

At first load at 1440 px: 19 resources, with WISPR not yet requested. Default-scene optional data is about 279 KB (reference) plus 203 KB (recent, F1).

### 1.6 Findings in the released page that bear on a viewer (none caused by this assessment)
- **F1, recent prefetch in Reference mode.** `refresh()` runs at startup and `prepare()`s the newest valid picture whichever mode is selected (`sunglobe.js` 174–190, 211). It is the released design: the age rule runs in both modes, and switching to Recent is instant. The cost is about 203 KB and one 2048 × 1024 canvas on every visit, even when Recent is never chosen. **Not changed by the layout; D5 asks whether to defer it later as its own module change.**
- **F2, positional wording.** Eight released sentences refer to page position:
  1. `sun.html` 82: "the spacecraft drawing below is a separate view";
  2. `sun.html` 122: WISPR "does not change with the hour above";
  3. `sun.html` 146: "kept apart from the calculated positions above";
  4. `sunglobe.js` 128: "The spacecraft drawing below does not need it";
  5. `parkerdata.js` 125: "The drawing above shows a position outside 22–27 December 2024";
  6. `parkerdata.js` 145: "The drawing above shows a predicted current position";
  7. `parkerdata.js` 126: "Choose a time in 22–27 December 2024 with the slider above";
  8. `parkerdata.js` 151: "The orbit and the slider above are unaffected".

  In the proposed viewer, 1, 2 and 4 become false. 5–8 are written into `#pd-read`, so they stay true only if `#pd-read` sits below the drawing and its slider (§3.4). 3 stays true because Sources stays below. This is D6.
- **F3, globe sizing.** `sunglobe.js` sizes the globe from `el.clientWidth` at start, and on window `resize` with a 120 ms debounce. A globe that starts inside a hidden stage, or whose container changes without a window resize, is wrong-sized (0 × 0 at start). A small `SunGlobe.resize()` is needed, as `MoonGlobe.resize` was.
- **F4, no SRI on Sun scripts.** The five scripts use version queries only. A host bootstrap would carry SRI, as the Moon one does; adding SRI to the released scripts is out of scope and noted only.
- **Carried and background only (unchanged):** B/IS☉IS private on `sun-isois-proto` `95115389`; the ~0.85° longitude offset against SPDF; `SunGlobe._probe()` in page code; idle render pausing (S12); phone, Safari, screen-reader and GPU checks (S13); Sun handover §5 items. None are inputs to the layout beyond being preserved.

## 2. Lessons carried from Moon and SIGNALS, and what differs for the Sun
| Lesson (source) | For the Sun |
|---|---|
| Tiles select an inspector; only Show buttons load (Moon D4) | Holds. The released "Show" equivalents are the mode radios (Recent, Reference retry) and the Show-which-spacecraft checkbox. WISPR has no Show yet (D4). |
| Requested versus drawn (Moon preview R1) | The globe reports drawn state in `#sg-globe[data-map]` (`plain`, `reference`, `recent:<id>`); the modes are `SunGlobe.mode()` and `refState()`. The host reports **drawn** state only and adds a getter/event instead of reading attributes (§3.5). |
| Focus survives dynamic updates (Moon R2) | Stage words update in place (written by the modules); when an acted-on control disappears (a globe failure hiding `#sg-opts`, WISPR settling), focus goes to the visible stage heading. |
| The full-page link keeps `?t=` and the query (Moon R3) | Same. `?t=` matters even more here, because it carries Sky's date. |
| Viewer before tiles in the DOM; jump and back links on phones (SIGNALS) | Same. |
| Cap under-estimate (Moon 16,000 → 18,000 B) | The estimate is from measured analogues, with a stated range (§6). |
| Texture count growth (Moon 1 → 9 → 17 on exact main) | Measure the Sun's texture count on main and on the preview; report, don't fix (D8). |
| Hidden redraw (Moon A9, SIGNALS D-2) | The globe hidden behind another stage, and charts and drawing hidden and shown again, must redraw at the right size. |
| **Differs:** one common globe with several independently dated layers and readouts (Moon) versus **three separate scenes with four time bases** (Sun) | The scene key is **per stage**. Only the visible stage's dates are shown beside it; the others' dates never appear near it (§3.4). |
| **Rev 2 (GPT R1–R2):** moving pieces out of a released section separates caveats from what they qualify and breaks the module's own grouping and hiding | Stages are released sections **moved whole** (§3.4). The host moves containers, never their children, apart from the three named Parker elements (§3.4). |
| **Differs:** Moon's host doesn't start without a globe (A6) | On the Sun, the Parker content doesn't need the globe. The viewer should still start, with the globe stage showing its released "unavailable" message (D9). |

## 3. Proposed layout
### 3.1 Tiles, groups and labels
| Rail | Tile (fragment) | Kind chip | Date on the tile (describes only the tile's content) | Stage |
|---|---|---|---|---|
| **The Sun** | Reference picture (`#reference`) | Observed, composite | 1 June 2012 | Globe |
| | Recent picture (`#recent`) | Observed | updated hourly · at most 3 h old | Globe |
| | Which spacecraft (`#spacecraft`) | Method | 1 June 2012 | Globe |
| **Parker Solar Probe** | Where Parker flew (`#parker`) | Calculated or predicted | 22–27 Dec 2024 · or a current time | Drawing |
| | What Parker measured (`#measured`) | Measured | 22–27 Dec 2024, hourly | Drawing |
| | What Parker saw (`#wispr`) | Observed | 24 Dec 2024 11:50:47 UTC | WISPR still |

Below the viewer, never hidden: **Mission on this page** and **Sources and method**. A subject bar above the viewer reads "The Sun · 6 views · Mission and sources · All on one page" (`#all`). Six tiles, three per rail, follow the content's real grouping (Moon D2 lesson: don't regroup to even the counts).

**Rejected:** four separate chart tiles, because the charts share one cursor and one hour, and splitting them invites reading one as independent. A combined Globe + Parker side-by-side stage was rejected too: it would put a 2012 or today date next to a 2024 date in one scene and halve the globe on desktop.

### 3.2 Desktop (≥ 1200 px)
- Viewer centred, 560 px stage (the released globe size), with rails of three tiles each side, as SIGNALS and Moon. The scene key sits directly under the stage, and the inspector under the scene key.
- **Stage heights (rev 2: whole released sections, measured as released at 1440 × 900):**
  - globe stage 1,716 px (the 560 px globe at 195 px into it);
  - drawing stage about 1,314 px for `#craft-view`, plus `#pd-state`, `#pd-read` and the measurement caveat (about 400–500 px, to be measured);
  - still stage about 600–800 px once the image shows (560 × about 597 px image plus caption and caveat).

  The stage is not forced to one height. A switch may shift what sits below the stage, but nothing above it. The released picture and drawing sit at the top of each stage, so the visible change on switching is immediate. The long text is below, where it was.
- Intermediate (900–1199 px): rails stack above the viewer as one wrapped row of six (Moon §3.3 pattern). Thresholds are stated against actual inner width.

### 3.3 Phone (< 900 px)
- Order: subject bar → **viewer** (stage, scene key, inspector) → "Choose another view ↓" → tiles in two labelled groups → "Back to the viewer ↑" → Mission → Sources.
- The globe keeps its released phone size (320 px at 390 wide; `ALT` 2.6 below 720 px).
- Tiles are one tap from the jump link (SIGNALS lesson). On a 390 × 844 phone the viewer would sit directly under the subject bar. **Rev 2.1 (GPT):** whole-section stages are longer, so stage heights, first-tile and jump-link positions, the charts' position and layout shift are measured at preview. No reduction in phone scrolling is claimed before that measurement; compactness is a stated trade-off for Chad.

### 3.4 What each stage shows, and what stays attached to it (rev 2, R1 and R2)
**Principle (rev 2):** what is displayed travels with its controls, dates, readouts and **scientific caveats**. Each stage is a **released section moved whole**, with its ids, its order and the module's own grouping and hiding intact. Inspectors hold host orientation and the drawn-state line, and only the four charts as released content.

The host moves **containers only**. The three exceptions are named Parker elements (`#pd-state`, `#pd-read` and the measurement caveat paragraph), and none of them is hidden or emptied by `parkerdata.js` as a group. Nothing is copied.

| Stage | Moved whole (released order kept) | Scene key: the part of the stage under the picture or drawing | Inspectors that use this stage |
|---|---|---|---|
| **Globe** | **All of `#sun-globe`:** heading; `#sg-opts` (the "Picture on the globe" fieldset with both radios, and `#sg-craftrow` with the checkbox and `#sg-key`); `#sg-state`; `#sg-why`; `#sg-globe`; `#sg-read`; `#sg-times`; `#sg-ctl` (nine buttons incl. Reset); **both** caveat paragraphs (Reference composite; Recent Earth-facing picture); `<noscript>` | `#sg-state`, `#sg-why`, `#sg-read`, `#sg-times` and the two caveat paragraphs, in released order under `#sg-ctl` | **Reference picture**, **Recent picture**, **Which spacecraft**. Each holds: one host sentence saying what the tile is (no science claims of its own); the drawn-state line "On the globe now: …" from the module snapshot (§3.5); a pointer to the released control ("Choose with *Picture on the globe*, above the globe" or "Use *Show which spacecraft*, above the globe"); and its Sources link. No radio, checkbox or caveat lives in an inspector. |
| **Drawing** | **All of `#craft-view`:** heading, `#craft-state`, `#craft-unavail`, `#craft-stage`, `#craft-controls`, `#craft-read`, `<noscript>`. Then, moved from `#parker-data`: `#pd-state`, `#pd-read` and the measurement caveat paragraph (hourly averages; the SPC gap; the partial 12:00 hour; "measurements made at the spacecraft … no value is attached to a current position") | `#craft-state`, `#craft-unavail`, `#craft-read`, then `#pd-state`, `#pd-read`, measurement caveat | **Where Parker flew:** host orientation and the Horizons/Sources pointer. **What Parker measured:** the `#parker-data` heading and `#pd-charts` (the four charts with their cursors and gap shading). |
| **WISPR still** | **All of `#wispr-still`:** heading, `#ws-state`, `#ws-fig` (image, overlay, caption with its date), the WISPR caveat paragraph, `<noscript>` | `#ws-state`, the caption and the caveat | **What Parker saw:** host orientation and the drawn-state line; under D4(a) the Show button sits **in the stage**, next to `#ws-state`, not in the inspector (§3.6) |

**Why both globe caveats stay visible (R1).** The released page shows both paragraphs at all times. Which picture is drawn is told by the module's own `#sg-state` line just above them ("Reference composite — not the Sun now", "The Sun · drag to turn…" with the recent file time, "No recent picture", "Loading the reference picture…", "Reference picture unavailable", "Sun globe unavailable").

Keeping both visible, in released order, means:
- the drawn picture's qualifications are always on screen with it: extended-corona light wrapped on a sphere as a viewing convention, display-scaled false colour, gaps, the spacecraft key; or near side only, striped outside view, limb withheld, three-hour limit;
- a selected inspector can never substitute another picture's explanation for the displayed one.

**Rejected alternatives:**
- collapsing or hiding the non-drawn paragraph, because it needs host-written labels and a host hide that could go stale (the R1 failure class);
- reordering by drawn mode, because it causes layout shift on every mode change.

**Stage states (R1):**
- **plain, loading or failed:** `#sg-state` and `#sg-times` say so in the module's words, and both caveats stay;
- **globe failure:** the module hides `#sg-globe`, `#sg-ctl`, `#sg-opts`, `#sg-read` and `#sg-times` and shows `#sg-why`, exactly as released, because the containers are intact (R2). The caveats stay, as on the released page;
- **spacecraft colouring:** the key `#sg-key` stays inside `#sg-craftrow`, which the module shows only when the reference is ready.

Rules:
1. **A tile's date describes only its own content.** The About line names the tile only. Scene-key dates come from the stage's module text. No tile date is placed where it could read as the stage's date.
2. **The drawn picture's caveats stay with the globe** (rev 2, R1): both released caveat paragraphs are part of the globe stage and are never in, or controlled by, an inspector. The host writes no science text of its own.
3. **Selected-hour values stay with the drawing, with their caveat.** `#pd-read` and the measurement caveat sit under the drawing, so the arc on the orbit and the values read for it are qualified wherever the charts are. GPT's answer to Q3: `#pd-read` already explains the arc and the last partial hour; no second arc legend is needed unless the preview shows a gap. Moving the caveat with it is Claude's application of R1 to the Parker values, offered for GPT's recheck.
4. **Combined dates are never implied.** The globe stage never shows Parker's time. The drawing stage never shows the picture's date. The still's stage states that it doesn't follow the drawing's time.
5. **Late results don't move the selection.** A reference load finishing, a recent picture arriving or expiring, or WISPR decoding while another tile is selected updates that stage's scene key and tile badge. It is announced once in a polite live region if its stage is visible; S doesn't change.
6. **Visibility belongs to the modules** (rev 2, R2). The host never hides, disables or re-shows a module-owned element. It hides only its own stage and inspector wrappers. A module that hides one of its own containers (a globe failure; `#sg-craftrow` before the reference is ready; `#craft-stage` and `#craft-controls` without a selection; `#ws-fig` before or after failure) is obeyed unchanged.

### 3.5 State contract (the Sun version of Moon §3.6; rev 2 per GPT's Q5 answer)
| Part | Values | Owner (unchanged) | Read by the host from |
|---|---|---|---|
| **S** selected tile | one of 6 | host | — |
| **T** visible stage | globe, drawing, still (derived from S) | host | — |
| **G** globe | a coherent snapshot from `SunGlobe.drawn()`: `available` (false after any globe failure, with `reason`); `requested` mode; `committed` map (`plain`, `reference`, `recent:<id>`); `reference` state (idle, loading, ready, failed, with the module's reason); `recent` state (shown, none, expired, could-not-place); `craft` colouring actually on (only true when the reference is committed and the checkbox is on) | `sunglobe.js` | `SunGlobe.drawn()` read once at host start (so a commit or failure before subscription is never missed), then the event `me:sun-map` |
| **C** craft selection | example sample, hub sample, unsupported time, none; time | `craft.js` (unchanged) | released `ME.craftState()` and `me:craft-select` |
| **W** WISPR | not-requested, loading, shown, failed (terminal per page, as released) | `wisprstill.js` | `WisprStill.state()` and an event on change (D4(a)); `#wispr-still[data-ready]` stays as released |
| **P** pending | reference load in flight (cancelled by a mode change, as released); WISPR load | modules | the snapshots above |

**`SunGlobe.drawn()` and `me:sun-map` (module-owned, counted in §6):**
- **Defined before every early return.** `sunglobe.js` returns early when there is no WebGL, and its later `Object.assign` never runs then, so a failure snapshot must still be readable.
- **Fired only after the module has written its own words** (`#sg-state`, `#sg-times`, `#sg-why`) for that change: at the end of `applyMap`, `tick`, `fail`, a reference commit or failure, expiry and a recent commit. **Rev 2.1 (GPT):** this is the controlling rule. In the released code a bare `applyMap()` can run before `tick()`, so no intermediate snapshot is emitted there. Deduplicate at the complete state transition, and keep the initial read; A4(g) must catch the incoherent-order variant.
- **Fired only when the snapshot differs from the last one fired.** The 15 s tick doesn't fire an unchanged snapshot, and the host announces a change once.
- **"Committed" and "drawn"** mean the module's committed material state, not proof of a GPU upload.
- **No host science calculations;** no change to `craft.js`.

Badges on tiles reflect **committed** state only: "on the globe" for Reference or Recent when committed; "loading", "unavailable", "expired" as reported. A Recent picture that expires while the drawing stage is visible changes its badge within the module's own deadline, with no reload; its words in `#sg-state` are already correct when the globe stage is shown again.

### 3.6 What selecting a tile changes, and what needs an explicit Show (rev 2)
| Action | Changes S/T | Changes G/C/W | Requests attributable to the action |
|---|---|---|---|
| Tile click, fragment, "About", chooser links | yes | **no** | **none** (baseline and already in-flight page activity excluded; §7) |
| Mode radio Reference / Recent (the released fieldset `#sg-opts`, above the globe in the globe stage; never in an inspector) | no | yes: the released `setMode` | the released reference load if not yet committed; Recent uses the already-prepared picture (F1) |
| "Show which spacecraft" (released `#sg-craftrow`, above the globe) | no | colouring only | none |
| Globe buttons, drag, Reset (stage) | no | the view; Reset also restores the mode to Reference and the colouring to off, as released | a reference reload only if it had failed (released) |
| Slider, ◀ ▶, "View a dated example" | no | C | none (all loaded at open) |
| **WISPR Show** (D4) | no | W | D4(a): exactly the released two files, once per page |

**D4(a), explicit WISPR Show (recommended; GPT agrees if tiles-never-load is adopted):**
- **Gate before the observer can fire.** The host bootstrap in `sun.html` sets `window.ME_WISPR_DEFER = true` (unless `design=full`) **before** `wisprstill.js` runs. With the flag set, `wisprstill.js` installs no IntersectionObserver. Instead it:
  - writes a truthful not-requested state into `#ws-state` ("Not loaded. Show the image (39 KB)" with the button **inside the WISPR stage**, next to its state, so the stage never says "loading…" for a load that hasn't started);
  - exposes `WisprStill.load()` and `WisprStill.state()`.
- **`load()` is idempotent.** A second Show, or Show during loading, does nothing new. The states are not-requested, loading, shown and failed. A load that completes while another stage is selected updates the stage and its tile badge without moving S.
- **No new retry.** The released `settled` rule is terminal per page: after "Image unavailable", Show isn't offered again on that page. The deadline, decode and object-URL protections are unchanged.
- **Full page and fallback keep scroll loading.** `?design=full` never sets the flag. If the host fails to start after the flag was set, its fallback calls `WisprStill.auto()`, which installs the released observer, so the full page behaves as released.
- **D4(b), not recommended:** keep the released observer, and selecting the tile triggers the load (disclosed exception).

The Moon's choice D9 (no reset) doesn't apply. The Sun's **Reset is released behaviour** and is preserved unchanged in the globe stage.

## 4. Routing, history, URL time and fallback
### 4.1 Fragments
- **Views:** `#reference`, `#recent`, `#spacecraft`, `#parker`, `#measured`, `#wispr`. An unknown or empty fragment, or none, gives the default (D3).
- **Released ids:**
  - `#sun-globe` → the globe stage, with the inspector of the **mode currently drawn** (never switching it);
  - `#craft-view` → Where Parker flew;
  - `#craft-controls` → Where Parker flew with `#craft-range` focused;
  - `#parker-data` → What Parker measured;
  - `#wispr-still` → What Parker saw;
  - `#craft-missions`, `#craft-sources` → scroll to those blocks.
- **`#all`** (typed or arrived at) → `location.replace()` to the current full-page URL of §4.5. The visible link itself is a real link (§4.5); it doesn't depend on `#all` routing.
- **A fragment never changes G, C or W and never loads**, at startup or later.

### 4.2 History
- Tile, scene key "About this", chooser and Sources jumps use `replaceState(history.state, '', url)` and keep the query.
- Slider moves keep `craft.js`'s released `replaceState` of `?t`.
- A fragment typed by hand adds the browser's own entry, which `hashchange` handles (Moon rev 2.1 exception).
- Sky → Sun → any number of host moves and slider moves → Back to Earth returns to the Sky, with `history.length` unchanged.

### 4.3 URL time
`?t=` belongs to the drawing only, and `craft.js` stays its only owner (it rewrites `?t` with `replaceState` before it announces a selection). The globe never follows it. Arriving with `?t` (from Sky, or a copied link) keeps the default stage unless D3(b): the drawing reflects `?t` the moment its stage is shown. Every in-page move keeps `?t`. The full-page link carries the current `?t` as §4.5 says; the host keeps no time of its own.

### 4.4 Full-page fallback and failure states
- **`?design=full`** is the released page.
- **Fallback:** the released page stands on any of the following:
  - no script;
  - a CSS or SRI failure in the host bootstrap;
  - a host start fault, including one after DOM moves, which restores the released order.
- **Globe failure** (no WebGL, globe.gl blocked or late, start fault):
  - `sunglobe.js` hides `#sg-globe`, `#sg-ctl`, `#sg-opts`, `#sg-read` and `#sg-times` and writes "Sun globe unavailable" and its reason in `#sg-why`. Because the containers are moved whole (§3.4), the mode radios, spacecraft colouring and globe buttons all go with them, consistently, early or late.
  - **The viewer still starts (D9).** The host starts on its own bootstrap and **never waits for the globe** to be ready. It reads `SunGlobe.drawn()` once at start, then `me:sun-map`. A failure before or after the host starts sets the three globe tiles to "unavailable". The reason stays visible in the globe stage, and the drawing and WISPR stages stay fully usable.
  - Reset and reference retry need the globe, so they go with it; while the globe works, they behave as released.
- **Each module keeps its own released messages:**
  - craft: "Position unavailable for this time", plus the example button;
  - charts: "Measurements unavailable";
  - WISPR: "Image unavailable";
  - Reference: its failure text, with the released retry by re-choosing Reference.

  Retries exist **only where released**: Reference by re-choosing; the craft example button for an unsupported time. The charts and WISPR settle once per page, as released, and no retry is added.

  The host never writes a module's state words and never clears another stage's failure.

### 4.5 The full-page link (rev 2, R3)
- **A real link:** the subject bar's "All on one page" is `<a href="sun.html?…&design=full…">`. Its `href` is computed from `location` and is **always current**: open-in-new-tab, copy-link address and an ordinary click all use the same URL. None of them depends on hover, focus or a click handler running first.
- **Updated at every change of the URL's time or query:**
  - host start (initial `?t`, valid or not, kept verbatim);
  - every `me:craft-select`, whether a dated example, a hub sample, "View a dated example", a slider step, ◀ ▶ or an unsupported time (`craft.js` has already rewritten `?t` by then, so the host reads `location` and keeps no time copy);
  - every host `replaceState` and `hashchange`;
  - `pageshow`.

  This uses the existing post-selection event, with no change to `craft.js`.
- **Query:** every unrelated parameter is kept in order. `design` is set to `full` (replacing any existing value).
- **Fragment:** host view fragments are deliberately translated to the released block they open:
  - `#reference`, `#recent` and `#spacecraft` → `#sun-globe`;
  - `#parker` → `#craft-view`;
  - `#measured` → `#parker-data`;
  - `#wispr` → `#wispr-still`.

  Released block ids are kept, and anything else is dropped.
- **Same-tab click:** an ordinary unmodified click may still use `location.replace(href)`, so the Sky → Sun → Back to Earth history policy holds. Modified clicks (new tab or window) are left to the browser.
- **Arrival:** the full page opens at the same `?t` (an unsupported time stays unsupported, with its released "View a dated example"), with no viewer.

## 5. Keyboard, focus, resizing (rev 2, R2)
- **Tab order:** subject bar → globe stage in released order (`#sg-opts` radios and checkbox, then the globe buttons) or the drawing stage (slider, ◀ ▶) or the still stage (Show) → scene key → inspector → (phone) jump link → tiles → Mission → Sources. Tiles are links. Selecting one moves focus to the inspector heading. Hidden stages and inspectors use `hidden`, so nothing inside them is focusable.
- **The native radio group stays whole** in `#sg-opts`. Arrow keys move between Reference and Recent from wherever the group is focused, which works whichever inspector is selected, because the group is not in an inspector. A mode change never switches the inspector (S), and the checked radio always equals the module's requested mode. The module's released listeners (change, click retry) are untouched.
- **Live regions:** `#sg-read` stays `aria-live="off"`. `#pd-read` stays polite (released). The host adds one polite region for committed changes it learns from `me:sun-map` and WISPR state (rule 5). It never announces slider steps or unchanged ticks.
- **Resizing:** when the host shows the globe stage after it was hidden, or changes its container width, it calls `SunGlobe.resize()` (F3). The drawing and the charts are SVG with viewBox and need no call. The WISPR image scales by CSS.

## 6. Budgets and retention
| Item | Analogue (measured) | Estimate | **Proposed cap (D7)** |
|---|---|---|---|
| Host JS `sun-tiles.js` | Moon host 17,827 B (11 tiles, 5 modules); SIGNALS host 30,928 B (14 subjects, loading) | 9,000–12,500 B (6 tiles, 3 stages, 3 modules, no science state) | **≤ 14,000 B** |
| Host CSS | Moon 4,138 B; SIGNALS 8,195 B | 3,000–4,500 B | **≤ 5,000 B** |
| `sun.html` growth (SRI bootstrap, subject bar, ids) | Moon +1,304 B | 1,200–2,200 B | **≤ 3,000 B** |
| Supporting module changes (rev 2): `SunGlobe.resize`; `SunGlobe.drawn()` defined before the early returns, with a deduplicated `me:sun-map`; WISPR defer flag, `load()`, `state()`, `auto()`, its not-requested words and Show button (D4(a)); D6 wording | Moon +723 B | 1,000–1,600 B (rev 1 said 500–900; R2, R3 and D4(a) details add to it) | **≤ 1,800 B total, reported per file** (rev 1 proposed 1,000); `craft.js` +0; `parkerdata.js` changes only for D6 wording |
| New network on open | — | the host JS and CSS only | equal to released plus host |

- **Retention (D8):** keep the released policy. The reference pair stays once committed (two canvases and two textures). The recent picture's canvas stays while valid, and its texture is freed on expiry. The WISPR image stays. Charts and drawing are SVG. No eviction code is proposed: the Sun's optional data is small (≈ 520 KB). The concern is decoded 2048 × 1024 canvases and textures, plus the globe rendering while hidden.
- **Before release**, a bounded measurement on an exact export of main and on the preview: open, Recent, Reference, spacecraft on and off, drawing, measured, WISPR, back to globe, the whole sequence twice. Report requests, three.js texture count, canvases, backing store and heap, labelled single desktop-Chromium observations.
- **Render while hidden:** the globe keeps rendering while its stage is hidden. That is released behaviour (the page renders it off-screen while scrolled away), and idle pausing stays deferred (S12). The measurement records whether frames continue when hidden.

## 7. Preservation and acceptance
### 7.1 Preservation map
Every released element exists once, with its id and handler:
- the mode radios and the Show-which-spacecraft checkbox with its key;
- the nine globe buttons, including Reset, plus drag, pinch and Ctrl+wheel;
- the drawing, slider, ◀ ▶, `<output>` and "View a dated example";
- the readout list, the four charts and their caveats;
- the WISPR figure, overlay and caption;
- Mission, Sources, Back to Earth, the header tabs and menu, and the clock.

Served science text is byte-identical except the D6 wording (if chosen).

### 7.2 Acceptance criteria (for a later preview, after decisions; rev 2)
- **A1 Preservation:** as §7.1. The three stages are the released sections moved whole, apart from the three named Parker elements (§3.4). There are no copied controls or duplicate ids, and no module behaviour change beyond the counted entry points.
- **A2 No silent loading.** Requests are **attributed by triggering action** against a recorded baseline. Requests already in flight at open, and the released periodic ones (the recent meta re-read), are excluded and listed.
  - Tile, fragment, `hashchange`, About, chooser and Sources actions trigger **zero** requests and no change to G, C or W.
  - WISPR Show triggers exactly its two files, once.
  - D4(b), if chosen instead, is counted and asserted exactly.
- **A3 Routing and time:**
  - each §4.1 fragment and released id behaves as stated;
  - `?t=` and other parameters survive every move;
  - `history.length` is unchanged by host moves;
  - the full-page link meets §4.5 (K11).
- **A4 State honesty (R1).** After every step of §7.3:
  - the About line, the inspector's "On the globe now" line, badges and the stage's own words match G, C and W as committed;
  - **the drawn picture's scientific caveat is visible with the globe**, not only its date or "not the Sun now".

  BREAK modes (each must fail the suite):
  - (a) a badge from the requested mode;
  - (b) **the drawn mode's caveat paragraph hidden or moved into an inspector** (rev 2 replaces rev 1's wording; it now matches §3.4);
  - (c) `#pd-read` or the measurement caveat detached from the drawing;
  - (d) a tile date placed in the stage;
  - (e) the expiry not reflected while another stage is visible;
  - (f) `SunGlobe.resize` not called on reveal;
  - (g) `me:sun-map` fired before the module's words are written, or the initial `drawn()` read skipped.
- **A5 Failures, with retries only where released.** These are injected:
  - reference failure (retry by re-choosing Reference);
  - recent hub failure (no picture, the module's words);
  - globe library failure, early and late (§4.4);
  - example failure (the craft words; "View a dated example" where released);
  - chart file failure ("Measurements unavailable", terminal);
  - WISPR failure ("Image unavailable", terminal; no Show offered again).

  Each keeps its released words, leaves the other stages working and doesn't move S. For D4(a), also record:
  - not-requested;
  - loading;
  - late completion while another stage is selected;
  - a repeated Show (idempotent);
  - failure;
  - full-page and host-fallback scroll loading (`auto()`).
- **A6 Fallback:** CSS or SRI failure, a fault before and after DOM moves, and `?design=full` each give the released page, including WISPR scroll loading. **Rev 2.1 (GPT), WISPR start order:**
  - On fallback, release `ME_WISPR_DEFER` even if `wisprstill.js` hasn't initialized yet, so that its later initialization chooses released scroll loading.
  - If it has initialized, call its idempotent `auto()`. Repeated fallback or `auto()` calls must not install duplicate observers or restart an in-flight, shown or terminally failed load.
  - Exercised before and after WISPR initialization, including CSS, SRI and host start failure. A missing API never strands WISPR deferred. The released deadline, decode and object-URL ownership are kept.
- **A7 Layout:** no horizontal overflow at 1440, 1280, 1024, 390 and 360 px, and at 899/900 and 1199/1200. The globe is square at its released size (560 desktop, 320 at 390) after hide and show and after resize. Layout shift on tile switch is stated.
- **A8 Keyboard and focus (R2):**
  - from **either** globe inspector, Tab reaches the radio group and arrow keys select the other mode;
  - the checked radio equals the requested mode and the committed map follows it;
  - the inspector doesn't change;
  - no hidden input ever receives focus;
  - focus survives scene-key updates (Moon R2).
- **A9 Hidden redraw:** the globe at the right size, the charts and arc, and the drawing after hide and show; no errors.
- **A10 Measured:** sizes against §6 caps; the memory sequence with its disposition.
- **A11 Carried:** the released Sun suites (`sun-globe`, `sun-reference-ui`, `parker-data-ui`, `wispr-still-ui`, `skycraft-ui`) run on `?design=full`, with known exceptions disclosed. **Moon is untouched** (`craft.js` unchanged), so the Moon suites are rerun only if a shared file changes. Real phone, Safari, screen reader and bfcache remain limits.

### 7.3 Named acceptance cases (rev 2)
Hub-dependent cases use **pinned fixtures**, served by the test harness in place of the hub: a sunface pointer and picture with a fixed `file_updated`; a skycraft snapshot whose range includes the chosen predicted sample; and a separate unsupported-time case. A real "current" snapshot moves on, so a dated live read isn't used as a test.

| Case | Sequence | Must hold |
|---|---|---|
| **K1** (R1) | Open; Reference commits → select **Recent** tile | Globe still Reference; `#sg-state` "Reference composite — not the Sun now" and the 2012 times; **the Reference caveat paragraph visible in the globe stage** (corona light, viewing convention, false colour, gaps); Recent inspector "On the globe now: Reference" with a pointer to the radios; 0 attributed requests |
| **K1b** (R1) | Choose Recent (fixture picture) → select **Reference** tile | Globe Recent; `#sg-state`/`#sg-times` give the file time and age; **the Recent caveat paragraph visible** (near side only, striped outside view, limb withheld, three-hour limit); the Reference inspector doesn't present the 2012 caveat as describing the globe ("On the globe now: Recent picture") |
| **K1c** (R1) | Reference committed → select **Which spacecraft** → tick the checkbox (above the globe) → untick | `#sg-key` shown and hidden by the module inside `#sg-craftrow`; colouring state in the snapshot matches; the Reference caveat (incl. its "Show which spacecraft" sentence) visible throughout |
| **K1d** (R1) | Throttle the reference load → select Recent tile while loading → the reference commits late | S stays Recent; `#sg-state` goes from "Loading the reference picture…" to "Reference composite — not the Sun now"; one polite announcement; caveats visible throughout |
| **K2** | Choose Recent → select What Parker saw | Stage is the still; the Recent tile's badge says on the globe; the still's stage carries only 24 Dec 2024; no 2026 or 2012 date beside the still |
| **K3** | Recent drawn (fixture) → drawing stage visible → the picture reaches 3 h (clock injected) | Recent badge "expired"; on returning to the globe stage, "No recent picture" and its note, already written; the texture freed (`recentTexLive()` false) |
| **K4** | Open with `#parker` (globe hidden at start) → select Reference | Globe 560 × 560 (desktop) and 320 × 320 (390 px); drag and buttons work; reference committed by the released default load |
| **K5** | Slider to 23 Dec 06:10 → select What Parker measured → Where Parker flew | `?t=2024-12-23T06:10:00Z` kept; `#pd-read` and the measurement caveat under the drawing name the 06:00–07:00 hour throughout; arc drawn; `history.length` unchanged |
| **K6** | Sky Explore the Sun (`?t=…T00:00:00Z`, unsupported fixture) → tiles → Back to Earth | Drawing says unsupported with "View a dated example"; Back lands on the Sky; `history.length` equals its value on arrival |
| **K7** | Open `sun.html?t=<a sample inside the pinned snapshot fixture>#measured` | Drawing "Predicted position — <that time>"; `#pd-read` says not attached; no arc; 0 requests attributed to the fragment |
| **K8** | Reference loading (throttled) → choose Recent → choose Reference | The released cancel; no stale reference shown; `#sg-state` truthful at each step |
| **K9** (R2, D9) | (a) globe library blocked before the host starts; (b) the globe fails after the host has started and Recent is selected | In both: viewer runs; `#sg-opts` (radios, checkbox, key), `#sg-ctl`, `#sg-read` and `#sg-times` hidden by the module together; `#sg-why` reason visible; the globe tiles say "unavailable"; drawing and WISPR fully usable; no orphaned control visible or focusable |
| **K10** (D4(a)) | Select What Parker saw → (wait) → Show → Show again → switch to the globe before it decodes → return | 0 requests before Show; `#ws-state` says not loaded (never "loading…" before Show); exactly 2 requests after; the second Show is a no-op; the late decode updates the badge and the stage; an injected failure gives "Image unavailable" with no Show again; `?design=full` loads on scroll as released |
| **K11** (R3) | Open `sun.html?t=2020-01-01T00:00:00Z&x=1#measured` (unsupported time plus an extra parameter) → read the link `href` (no hover or focus) → "View a dated example" → read `href` → three slider steps, reading `href` after each → open the link as a new tab → also follow it with a plain click | Every read matches `location` with `design=full` and the translated fragment (`#parker-data`), `x=1` kept, and the current `?t` (first the unsupported time verbatim, then each new sample); the new tab and the same-tab arrival both open the full page at the selected time with no viewer; the same-tab click adds no history entry |
| **K12** (R2) | Focus the Recent radio from the Reference inspector; press Arrow Left/Right; then do the same from the Which spacecraft inspector | The other mode is checked and requested; the committed map follows; S unchanged; Tab never lands on a hidden input |

**Negative controls** (each must make the suite fail):
- the radio group split across inspectors, or one radio in a hidden inspector (K12, A8);
- `#sg-opts` children moved out of their container, so a globe failure leaves one visible (K9);
- a stale `href` with an otherwise correct click handler (K11);
- the drawn mode's caveat hidden (K1, K1b);
- `me:sun-map` without an initial `drawn()` read, where a pre-subscription commit is missed (K1d, K9a).

## 8. Scope and estimate
- **Preview, after decisions:** one Sun-only host (JS and CSS), an SRI bootstrap in `sun.html`, the counted entry points in `sunglobe.js` and `wisprstill.js`, the D6 wording, a test-harness hub fixture (pinned sunface and skycraft responses), and a focused suite (A1–A11, K1–K12, BREAK modes and negative controls).
- **Untouched:** `craft.js`, `parkerdata.js` behaviour, the hub, other pages, C1, Unified Workspace, `sun-isois-proto`.
- **Preview until GPT's reviewed PASS, then the RC** (rev 2 wording: the number of review rounds follows the evidence).

## 9. Decisions for Chad (after GPT's review)
**Chad (18 Dec), verbatim:** "I agree with all the recommendations"

**Decided:** D1–D10 as recommended below. That includes D3(a), D4(a), D5(a) and D7's caps, with supporting-module changes ≤ 1,800 B total. The preview build waits for Chad's explicit go.

| D | Question | Recommendation |
|---|---|---|
| **D1** | Adopt tiles, one central viewer with three stages (globe, drawing, WISPR still), a per-stage scene key and an inspector | Yes, as §3 |
| **D2** | Tiles and groups: 3 *The Sun* + 3 *Parker Solar Probe*; charts as one tile | As §3.1 |
| **D3** | Default selection on open: (a) Reference picture always; (b) Reference, but Where Parker flew when `?t` is present (Sky's date is about Parker) | **(a)**: the released page opens on the globe, and the Sky arrives at the Sun; the drawing is one tile away and keeps `?t` |
| **D4** | WISPR: (a) an explicit "Show the image (39 KB)" in the still's stage, gated before the observer can fire, idempotent, terminal on failure as released (§3.6); the full page keeps scroll loading; (b) selection loads it (released on-view rule, disclosed exception) | **(a)** (GPT agrees, given tiles-never-load) |
| **D5** | F1, the recent prefetch in Reference mode: (a) keep as released in this change; (b) defer the recent fetch until Recent is chosen (module change, later, separate review) | **(a)** now; (b) recorded as a separate later item |
| **D6** | F2 wording: replace the positional words with position-free text (e.g. "the spacecraft drawing is a separate view"; "it does not change with the drawing's time"; "The spacecraft drawing does not need it"; "The drawing shows…", "with the drawing's slider", "The orbit and the slider are unaffected") | Yes: exact text in the preview for GPT; served text change counted |
| **D7** | Caps: host JS ≤ 14,000 B, CSS ≤ 5,000 B, `sun.html` growth ≤ 3,000 B, module changes ≤ 1,800 B (rev 2); `craft.js` +0 | As stated, remeasured at preview; a readable implementation over a cap comes back as a measured revision, never by trimming explanations |
| **D8** | Retention and memory: keep released retention; bounded measurement before release with disposition; no eviction code | Yes |
| **D9** | Globe failure: viewer still starts (globe tiles "unavailable"; the host never waits for the globe; §4.4) or fall back to the full page | Viewer still starts (GPT agrees) |
| **D10** | Idle render pausing | Not in this change; stays deferred (S12) |

## 10. GPT's answers to the rev 1 questions (recorded, rev 2)
GPT's own wording is in his review. Here is where each answer is applied:
1. **Three stages with their own keys: yes**, with R1 corrected (§3.4).
2. **D4(a): yes, if tiles-never-load is adopted.** Gate the observer before it can fire, make Show idempotent, distinguish not-requested, loading and failed, keep the deadline, decode and object-URL protections, and add no retry (§3.6, K10).
3. **`#pd-read` under the drawing is sufficient**, with no second arc legend unless the preview shows a gap (§3.4 rule 3). Claude also keeps the measurement caveat with it, as R1's principle applied to Parker; GPT may reject that as unnecessary.
4. **D6 wording stays in this layout change**, position-free, with an exact diff and every changed module counted. The full page gets the same wording (§9 D6).
5. **Getter plus event: yes.** A coherent module-owned snapshot, read initially, then notified after the words are written, deduplicated, with no host science and no `craft.js` change (§3.5).

GPT also stated he supports D1–D10 as recommended, once R1–R3 are closed. These are his recommendations, not Chad's decisions or a build approval.

### Questions for GPT's focused recheck (rev 2)
1. Does keeping **both** globe caveat paragraphs visible in released order (rather than showing only the drawn one) close R1, given that `#sg-state` names what is drawn just above them?
2. Is moving the measurement caveat with `#pd-read` into the drawing stage acceptable, or should it stay with the charts as in rev 1?
3. Is the `ME_WISPR_DEFER` bootstrap flag plus `auto()` on host fallback the right gating for D4(a)?

## 11. Records
- Branch `sun-layout-assessment` from `8bfffe22`; rev 1 at `f4046ae8`. GPT's rev 1 review `reviews/2026-12-18-sun-layout-assessment-rev1-review-gpt.md` and evidence `reviews/evidence/2026-12-18-sun-layout-assessment-rev1-review-gpt/` (filed unchanged). Evidence: `reviews/evidence/2026-12-18-sun-layout-assessment/` (live layout and request measurements, file sizes and hashes, source line references, the served comparison at branch start).
- No served file changed. The 206-path pins `c158d77f…a012` and `0ba4f2b2…079a` remain in force.
- C1, Unified Workspace and `sun-isois-proto` untouched.

## 12. GPT's focused recheck: PASS (rev 2.1 record)
- **GPT, 18 Dec:** **PASS: R1, R2 and R3 closed at the assessment-contract level** for head `898c79b6`. In his words, this is "not a preview PASS, an owner decision or a build/release approval". Filed unchanged:
  - `reviews/2026-12-18-sun-layout-assessment-rev2-recheck-gpt.md` (sha256 `b40e79fa…902a`);
  - `reviews/evidence/2026-12-18-sun-layout-assessment-rev2-recheck-gpt/` (zip `cc1a8794…eaec`);
  - both equal to his originals; all 6 zip members pass its SHA256SUMS.
- **His answers:**
  - both globe caveats visible in released order closes R1;
  - the measurement caveat stays with `#pd-read` in the drawing stage;
  - `ME_WISPR_DEFER` with idempotent `load`, `state` and `auto` is appropriate.
- **Clarifications recorded** (no further assessment recheck needed for them; their outcomes are tested in the preview):
  1. **WISPR start order** (A6 above).
  2. **Coherent state events** (§3.5 above).
  3. **Measured layout trade-off** (§3.3 above): measure the actual stage heights, chooser reach and shift; no compactness claims before measurement.
  4. **D7:** the supporting-module cap is now **proposed at ≤ 1,800 B total** (rev 1: 1,000 B). Host JS ≤ 14,000 B, CSS ≤ 5,000 B, `sun.html` growth ≤ 3,000 B and `craft.js` unchanged all stand as before. GPT's acceptance doesn't adopt the cap: it is Chad's D7 decision. Per-file growth is reported, and any measured overrun comes back rather than trimmed explanations.
- **GPT's recommendations (not decisions):** D1 yes; D2 3+3; D3(a); D4(a); D5(a); D6 position-free wording; D7 the rev 2 caps; D8 bounded exact-main/preview memory measurement with disposition; D9 independent start; D10 deferred.
- **HOLD** for Chad's D1–D10 decisions and explicit preview build go. No merge or deployment is authorized.
- **Chad decided D1–D10 as recommended (18 Dec, §9).** The preview build still waits for his explicit go.

