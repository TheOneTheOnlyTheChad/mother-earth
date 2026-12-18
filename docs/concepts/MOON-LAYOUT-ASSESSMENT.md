# Moon: views and one central viewer: layout assessment (docs only, for GPT's review)

Rev 2.1, 18 Dec 2026 · Claude. Times are SAST. Branch `moon-layout-assessment` from main `44a5f9ea05a123a4577ea877dbab51cd00ca2085`.

**Revision history.** Rev 1 (`718806b8`, 17 Dec). Rev 2 (`ddeead98`, 18 Dec): GPT's focused recheck **PASS** (`reviews/2026-12-18-moon-layout-assessment-rev2-recheck-gpt.md`, filed unchanged with its evidence zip). **Rev 2.1 (18 Dec)** applies only GPT's two wording clarifications (A2/D4 and A3/§4.2; marked "rev 2.1") and records Chad's decisions (§9). **Rev 2 (18 Dec)** answers GPT's REVISE R1–R2 only (`reviews/2026-12-18-moon-layout-assessment-rev1-review-gpt.md`, filed unchanged with its evidence zip): R1, the scene and inspector state contract (§3.5–§3.6) and its acceptance cases; R2, the routing and link contract (§4) and its acceptance cases; memory measurement and preview details as GPT answered (§5, A7, D6, D7); one wording correction in §1.3 (the Apollo 11 locator is a ring, not a footprint). Nothing else changes: still docs-only, with no new data and no served change.

**Chad (18 Dec), verbatim:** "Bro, GPT’s review is REVISE for R1–R2 only. Read his review and evidence directly from GPT’s Mother Earth folder and file them unchanged. Revise the assessment’s active-scene/context rules and routing contract, adding the named acceptance cases. Return a new exact docs commit for focused recheck. Keep this docs-only; owner decisions and the branch-build go follow the recheck."

**Chad (17 Dec), verbatim:** "Go ahead with the docs-only Moon layout assessment for GPT, on a fresh branch from current main. Moon is next, then Sun. Assess how the tile and central-viewer approach could serve the Moon page: Inventory the existing views, controls, dates, sources, anchors and resource loading/unloading. Recommend tile groupings, labels, default view and viewer behaviour on desktop and mobile. Explain how existing functionality stays accessible, including links, loading states and failures. Identify what can be reused from SIGNALS, what needs adapting, and any performance or lifecycle concerns. Include a clear proposed layout, acceptance criteria, decisions needing my input, and the exact assessment commit for GPT's review. Keep it proportionate to this layout change. Use the paused Moon proof branch as background only. No build, new data downloads, merge or deployment. Keep SIGNALS closed, C1 public blocked and Unified Workspace paused."

## 0. Bottom line
- **The Moon page is one long column built around one globe.** At 1440 × 900 the page is 6,972 px tall, and the globe's 17 visible buttons (plus 15 that appear only while their feature is on) sit in a stack under it. At 390 px the page is 12,570 px tall, and the LRO drawing starts 2,767 px down.
- **The SIGNALS pattern fits, with one big adaptation.** SIGNALS hosts fourteen *independent* subjects, so its host can hide, pause and release whole modules. On the Moon nearly every view is a *mode of the same globe*: one WebGL context, one coordinator (`MoonScience`) that already allows one map at a time, and two overlays (LRO path, laser pass) that combine with any map. So the Moon viewer is **the globe plus an inspector**. A tile chooses **which inspector is open**; the explicit Show and Off buttons choose **what the globe shows**. A **scene key** under the globe always carries the shown map's key and every overlay's dated readout, whichever inspector is open (rev 2, R1). The host doesn't swap whole modules.
- **Proposed:** 11 tiles in two rails (*The surface*; *South pole*; *LRO and close looks*). The default is today's evenly lit picture. Tile selection changes the route with `replaceState`, so the released Sky round trip (Back to Earth → `history.back()`) keeps working. Loading stays explicit: a tile never fetches; the existing Show buttons, now labelled with their sizes, still do. `?design=full` keeps today's page and is the fallback.
- **No new data and no science change.** Every layer, legend, caveat, readout and failure state is reused as released.
- **Cost:** about the size of the SIGNALS D-1 proof plus D-2 polish (host ≈ 12–16 KB, CSS ≈ 5–6 KB). Two concerns are carried, not created: whatever a visit loads stays in memory (unmeasured), and the globe redraws all the time (idle pausing was never delivered).
- **Nine decisions for Chad (§9)**, after GPT's focused recheck.

## 1. Inventory (main `44a5f9ea`)
Measured by Claude in the built-in browser pane on the live site, 17 Dec, 20:4x SAST (desktop Chromium, emulated sizes, single observations). Code read from main.

### 1.1 Page structure and measured layout
| Block | Content | 1440 × 900 (top, height) | 390 × 844 (top, height) |
|---|---|---|---|
| Header (shared) | tabs, clock, menu | 0 | 0 |
| `#craft-main` heading | Back to Earth, "The Moon · spacecraft", premise | 56 | – |
| `#moon-globe` | globe 560 × 560 (320 × 320 on phone), then `#mg-ctl` (15 visible buttons; 9 more appear only while their layer is on), five legends, `#mg-lroc-ctl` + LROC panel, `#mg-pts-ctl` + laser-pass readout | 236, 1,968 | 346, 2,395 |
| `#craft-view` | LRO drawing (2-D canvas, `craft.js`), time slider ◀ ▶, then the CRaTER toggle, chart and 145-row table | 2,230, 1,144 | 2,767, 1,212 |
| `#craft-missions` | the mission list (one mission) | 3,399, 253 | 4,005, 421 |
| `#craft-sources` | Sources and method | 3,678, 3,199 | 4,452, 8,023 |
| Page | content column 860 px centred; one column at every width | 6,972 | 12,570 |

### 1.2 Views, controls, dates and sources
Chips are the page's own labels; "Calculated" marks what Mother Earth computes. Sizes are served file sizes (`assets/moon/…`).

| # | View (proposed tile) | Released controls | Date or period | Data fetched on first use | Source (Sources anchor) |
|---|---|---|---|---|---|
| 1 | **Picture** (default) | drag; Near/Far side; W/E/N/S 15°; Zoom in/out | reference map | `lroc_color_2k.jpg` 457,942 B (on load) | NASA SVS (`#moonglobe`) |
| 2 | **Lit as now** + **As seen from Earth now** | `#mg-lit`; `#mg-earth` (shown only while lit) | device clock, current UTC minute | `moon-light-2026-06-R1.json` 82,330 B | `#moonlight` · Calculated |
| 3 | **Height (LOLA)** | `#mg-height`, Read at centre, legend, polar cap | 2009–2016, V3.1 at 8 px/deg | `ldem8-v31-m-R1.i16.gz` 6,933,600 B + `ldem8-v31-colour-R1.png` 2,127,537 B | `#moonheight` · Measured |
| 4 | **Temperature (Diviner)** | `#mg-temp`, noon/midnight radios, Read at centre | 2009–2015 (GCP) | `gcp-tbol-nm-R1.bin.gz` 720,037 B | `#moontemp` · Measured |
| 5 | **Neutron record (LEND)**, south pole | `#mg-lend`, Turn to south pole, Read at centre | 2011–2016 average | `lend-alds-2011-2016-R1.bin` 144,160 B | `#moonlend` · Measured |
| 6 | **Far-UV albedo (LAMP)**, south pole | `#mg-lamp`, Turn, Read | Sept 2009 – Sept 2010 | `lamp-lya-albedo-s-2009-2010-R1.bin.gz` 233,360 B | `#moonlamp` · Measured |
| 7 | **Radar CPR (Mini-RF)**, south pole | `#mg-minirf`, Turn, Read | archived mosaic (dates as on the page) | `minirf-cpr-s-32ppd-R1.bin.gz` 1,032,247 B | `#moonminirf` · Measured |
| 8 | **LRO's dated path** | `#mg-lro` on the globe; the LRO drawing and slider in `#craft-view` (`?t=` in the URL) | 10–11 June 2026 (published trajectory) | `craft-moon-me-2026-06-R1.json` 39,267 B (on load, used by the globe overlay) + hub `/catalogue/skycraft/<rev>` | `#skycraft` · Calculated |
| 9 | **CRaTER event counts** | `#cr-toggle`, chart, Retry, 145-row table | 10 June 2026 (+ 11 June 00:00–00:10) | `crater-good-2026-06-10-R1.json` 3,908 B | `#mooncrater` · Observed |
| 10 | **One laser pass (LOLA)** | `#mg-pts`, prev/next frame, next return, Read nearest centre, Turn to pass | 4 Aug 2013 | `lolapts2-132161507-s28-R1.bin.gz` 81,554 B | `#moonlolapts` · Observed |
| 11 | **Apollo 11 site (LROC)** | `#mg-lroc`, area/site radios, descent-stage pointer (off), Retry | archived NAC images (dates on the panel) | `a11-area-4m.jpg` 359,687 B, mask 6,002 B, `a11-site-0p5m.jpg` 223,227 B | `#moonlroc` · Observed |
| – | Mission list, Sources and method | `#craft-mission-0`; the long Sources section | – | – | – |

Also served but referenced by no released page: `ldem4-m-R1.i16.gz` and `ldem4-colour-R1.png` (the 26 Nov height, superseded by 12a; older verifiers still list them). Recorded, not changed.

### 1.3 How the parts are coupled today
- **One map at a time.** `moonsci.js`'s `MoonScience` owns maps 3–7. The lighting state is saved once on entering science mode and restored on leaving. Each request takes a new token and aborts the previous one, so only the latest can commit. On failure or cancel the shown map stays. Height and the south-pole maps lock the lighting buttons.
- **Overlays combine.** The LRO path (8) and the laser pass (10) draw on top of whatever map is shown. The Apollo 11 panel (11) is separate from the globe; while it is open, a locator ring marks the place on the globe (not the image footprint; rev 2 wording correction).
- **Time.** `craft.js` owns the selected minute. The globe's LRO overlay follows its selection and 120-sample window, and CRaTER (9) follows `craftSelection`. The slider rewrites `?t=` with `replaceState`.
- **Back to Earth.** If the visitor arrived from the Sky zoom-out, it calls `history.back()` (check: `sessionStorage me.sky.out`, same-origin referrer, `history.length > 1`).

### 1.4 Anchors and links
- **Inbound:** `moon.html` with no fragment, from the header tabs on every page and the Sky's Explore link on `index.html`; `?t=<ISO>` for a chosen LRO minute. **No inbound fragments exist today.**
- **In-page:** five `href="#craft-sources"` links in captions.
- **Outbound:** `sources.html#skycraft`, `#moonlight`, `#moonheight`, `#moontemp`, `#moonlroc`, `#moonlend`, `#moonlamp`, `#moonminirf`, `#moonlolapts`, `#mooncrater` (the picture's own entry, `sources.html#moonglobe`, is not linked from the page).

### 1.5 Loading and unloading as released
| Resource | Starts | Kept | Released |
|---|---|---|---|
| globe.gl 2.45.0, picture texture, `craft-moon-me` JSON, hub skycraft catalogue | page load | page lifetime | page leave only |
| each map (3–7): grid plus texture object URL | its Show button | **page lifetime, by design** ("no second request on re-entry" per file); switching maps keeps the earlier ones | failed or cancelled attempts revoke their URLs; committed ones are never released |
| laser pass | its button | page lifetime | the pass's three.js objects are disposed when it's switched off; the data stays cached |
| Apollo 11 images, CRaTER JSON | their buttons | cached | – |
| render loop | globe.gl | continuous (216–269 draws per 5 s measured 26 Nov); `visibilitychange` only re-ticks the lighting | never paused (close-out §3) |
| timers | clock 1 s (shared header); laser-pass poll and LROC wait timer while starting | – | cleared by their modules |

Carried findings that touch layout (close-out §6.2): picking during globe.gl's ~1.2 s intro spin; intermittent moon-lit G10/G15 and sky-texture 8b/8c checks; 12c harness texture count 1 → 4 (untriaged); 12a memory not measured; idle render loop.

### 1.6 Background only: the paused Stage 2.b proof (`uw-stage2b-moon` `739f456c`)
It regrouped the same elements by **moving** them, calling no module function and dispatching no synthetic events. Its section bar used buttons, not hash links, so `history.back()` still reached the Sky. It had a modal "chooser" sheet below 768 px and a `moon-shift` check (no toggle may shift the layout more than the released page, +2 px), and GPT passed it as a bounded internal proof. Lessons kept: **move, don't rebuild**; **protect the Sky return**; **measure layout shift on every toggle**; and a test that assumes the globe stays on screen needs its viewport stated. None of its code is used as a base.

## 2. What SIGNALS gives, and what must change
| SIGNALS released pattern | On the Moon |
|---|---|
| Bootstrap only after the stylesheet loads and passes SRI; any start fault → full page with an honest notice; `?design=full` | **Reuse as is.** |
| Tiles are `<a href="#id">` in two balanced rails; evidence chip and time text always visible; `aria-current` | **Reuse** (labels in §3). |
| Subject bar with At a glance / All sections | **Adapt:** "The Moon · 11 views · All on one page". |
| Each subject is its own module; the host hides, pauses and releases modules (adapters in 19 modules; cap of 3) | **Doesn't fit.** The globe is shared. The host never hides `#mg-globe`, and a tile never changes the scene: it opens an inspector (§3.6). Overlays persist across tiles. The SIGNALS retention cap doesn't apply to maps on one globe (§5). |
| A tile pushes a history entry; chooser and skip links are intercepted for focus and scroll without hash history | **Change tiles to `replaceState`** (D3): a pushed entry would make Back to Earth's `history.back()` land on the previous tile, not the Sky. **Reuse** the chooser/skip interception for every layout-only jump (§4.2). |
| No hash → welcome panel, nothing fetched | **Change:** no hash → the **Picture** view, exactly as the page opens today (globe and picture already load on page load). |
| Phone: viewer first, tiles below, jump link | **Reuse.** |
| Status line computed from tracked state | **Reuse,** as the scene key's summary line (§3.6). |
| D-2 lesson: panels hidden with `display:none` must not redraw as failed | **Applies** to the CRaTER chart, LROC figure and legends whose resize observers may fire at zero size. |
| Harness lessons: `route.fallback()`, BREAK modes proven to bite, hidden-pane timing not claimed | **Reuse.** |

## 3. Proposed layout
### 3.1 Tiles, groups and labels
Left rail, **The surface** (4): 1 *Picture* · Reference · "evenly lit" · 2 *Lit as now* · Calculated · "your clock, this minute" · 3 *Height* · Measured · LOLA 2009–2016 · 4 *Temperature* · Measured · Diviner 2009–2015 (noon/midnight chosen in the inspector).

Left rail, **South pole** (3): 5 *Neutron record* · LEND 2011–2016 · 6 *Far-UV albedo* · LAMP 2009–2010 · 7 *Radar CPR* · Mini-RF.

Right rail, **LRO, the spacecraft** (2): 8 *Where LRO flew* · Calculated · 10–11 June 2026 · 9 *CRaTER counts* · Observed · 10 June 2026.

Right rail, **Close looks** (2): 10 *One laser pass* · Observed · 4 Aug 2013 · 11 *Apollo 11 site* · Observed · LROC.

Then a plain link tile, **Mission and sources ↓**, to `#craft-sources`. That's 7 left and 4 + 1 right. The left rail's two groups and the right rail's two match the page's two halves (the surface record and the spacecraft). Balancing the counts by moving *Lit as now* right is an option (D2).

### 3.2 Desktop (≥ 1200 px)
```
[ shared header                                                              ]
[ Back to Earth   The Moon · 11 views · All on one page                       ]
| THE SURFACE   | ┌──────────────────── viewer ───────────────────┐ | LRO       |
| 1 Picture  ◀  | │ ABOUT: selected view · chip · its date        │ | 8 Where   |
| 2 Lit as now  | │ ┌──────────────┐  ┌────────────────────────┐  │ | 9 CRaTER  |
| 3 Height      | │ │ globe 560    │  │ inspector (≥280 px)    │  │ | CLOSE     |
| 4 Temperature | │ │ (unchanged)  │  │ on the globe now? y/n  │  │ | 10 Laser  |
| SOUTH POLE    | │ └──────────────┘  │ Show (size) / Off      │  │ | 11 Apollo |
| 5 Neutron     | │ turn/zoom row     │ Read · Turn · options  │  │ |           |
| 6 Far-UV      | │ ON THE GLOBE (scene key) │ key under globe │  │ | Mission & |
| 7 Radar       | │  summary · map key · overlay readouts    │  │  │ | sources ↓ |
|               | │  combined-date notes · Off / Cancel      │  │  │ |           |
|               | │ [view-specific stage, if any]             │  │ |           |
|               | └───────────────────────────────────────────────┘ |           |
[ Mission · Sources and method (unchanged, below)                             ]
```
- Rails 232 px. At 1440 the viewer is about 928 px: the globe keeps its released 560 px and the inspector gets about 340 px. At 1280 the inspector is about 180 px, too narrow, so it moves under the globe at viewer widths below 880 px (a container rule).
- **Inspector:** the selected view's existing controls (Show/Off, Read at centre, Turn to the south pole, noon/midnight, laser-pass steps, LRO path toggle) and its Sources link, **moved, not copied** (ids and listeners unchanged), plus a line saying whether that view is on the globe now.
- **Scene key (under the globe, always visible):** the elements that describe what *is* on the globe, moved there whichever inspector is open: the shown map's legend (`#mg-*-leg`: scale, units, missing and withheld keys, its notes) and readout (`#mg-*-read`), `#mg-lit-read`, `#mg-lro-read`, `#mg-pts-leg`/`#mg-pts-read`, `#mg-lroc-loc`, and the combined-date notes `#mg-both` and `#mg-pts-both`. The modules keep showing and hiding these exactly as released; the host only gives them one fixed place (§3.6).
- **View-specific stage under the globe:** *Where LRO flew* shows the existing LRO drawing and slider (`#craft-stage`, `#craft-controls`); *CRaTER counts* shows the drawing plus the CRaTER chart and table; *Apollo 11 site* shows the existing LROC panel. Everything else shows nothing there.

### 3.3 Intermediate (900–1199 px)
Rails 184 px; the inspector sits under the globe; the globe is capped at 520 px.

### 3.4 Phone (< 900 px)
Order: subject bar with **"Choose another view ↓"**, then the viewer (About line, globe 320 px, turn/zoom row, scene key, inspector, view stage), then the 11 tiles in the same order, then Mission and Sources. The Picture view's inspector is short, so the tiles start about 1,000–1,200 px down (an estimate, to be measured), against today's 2,767 px to the LRO drawing. No modal sheet (unlike 2.b): the tiles are the chooser.

### 3.5 Selection behaviour
- **A tile selects an inspector. It never changes the scene** and starts no request: no map, lighting, overlay or locator changes, and no cached map is applied (D4).
- **The About line and the inspector describe the selected view only.** When that view isn't on the globe, the inspector says so first ("Not on the globe now"), with its Show button and size ("Show height (about 9.1 MB)"). Its title, chip and date are never placed so they read as describing the globe; the scene key does that (§3.6).
- **A view that's already on** (for example after "Show height") opens with "On the globe now" and its Off button.
- **Leaving a map's inspector leaves the map on the globe** (D5; GPT recommends keeping persistence), and its key stays in the scene key.
- **Explicit loads keep their released rules.** A Show press starts the load; a later Show for another map supersedes it; a late answer that was cancelled or superseded changes nothing. Switching inspectors isn't a Show and cancels nothing.
- Focus moves to the About title; hidden inspectors use `hidden` and aren't focusable.

### 3.6 Scene and inspector state contract (rev 2, R1)
The host keeps five separate parts and never lets one stand in for another.

| Part | Values | Owner (unchanged) | Shown in |
|---|---|---|---|
| **S** selected inspector | one of the 11 views | host (layout only) | About line, `aria-current` tile, the inspector |
| **M** active map | none, height, temperature noon or midnight, LEND, LAMP, Mini-RF | `MoonScience` | scene key: the map's legend and readout |
| **L** lighting | evenly lit, Lit as now, Lit as now + As seen from Earth; locked while a map is shown | `moonglobe.js` | scene key: `#mg-lit-read`; `#mg-both` when combined with the LRO path |
| **O** overlays and locator | LRO dated path; one laser pass; Apollo 11 locator ring | `moonglobe.js`, `moonpts.js`, `moonlroc.js` | scene key: `#mg-lro-read`, `#mg-pts-leg`/`#mg-pts-read`, `#mg-lroc-loc`; `#mg-pts-both` |
| **P** pending operation | the map load in flight (`MoonScience`'s `pend`), or none | `MoonScience` | scene key summary: "Loading height…" with **Cancel** |

Rules:
1. **S never implies M, L or O.** No tile title, chip or date is placed so it reads as describing the globe. The scene key's summary is computed only from M, L, O and P, each item with its own date (for example "Height · LOLA 2009–2016 · lighting off (locked)", "LRO path · 10–11 June 2026", "Laser pass · 4 Aug 2013").
2. **The shown map's interpretation stays with the globe.** Its single legend element (scale, units, missing and withheld keys, "not live" note, detailed caveats) and its readout live in the scene key, never inside a hidden inspector. There are no duplicates, copies or second ids. The inspector keeps the map's controls and a pointer, "Key under the globe".
3. **Combined dates.** `#mg-both` (current lighting with the 2026 path) and `#mg-pts-both` (the 2013 pass with the 2026 path) sit in the scene key next to the items they relate. The modules still decide when they show.
4. **Ways back.** Each scene key item has:
   - **About this**, which selects its inspector (layout only, `replaceState`);
   - the released **Off**: for a map, its Show/Hide button's released action, reached through a small public entry point rather than a synthetic click; for an overlay, its released toggle.

   P has **Cancel**, which is `MoonScience`'s released cancel.
5. **A load finishing under another inspector** updates M and the scene key (the released module un-hides its legend and readout), and the scene key's polite live region announces it once ("Height is now on the globe"). S doesn't change. A failure shows in that map's readout in the scene key with its released message and retry; the previous map stays and S doesn't change.
6. **"Return to the plain picture" (D9).** Recommended: **omit it from this change.** The Picture inspector lists what's on the globe, using the scene key's Off and Cancel controls, and adds no new operation. If Chad wants a reset, it's a new operation defined exactly:
   1. cancel P;
   2. run `MoonScience`'s leave, which restores the saved lighting;
   3. turn the lighting off and close the Earth view;
   4. turn off the LRO path, the laser pass and the Apollo 11 locator.

   The craft time and `?t=` stay. It needs public entry points in three modules (counted in D7), and it's labelled "Turn everything off" so it isn't mistaken for the ordinary map Off. That Off stays the released `MoonScience` leave, which restores whatever lighting was on before the map.

## 4. Routing, links and fallback (rev 2, R2)
### 4.1 Fragments
- **New view fragments:** `#picture`, `#lit`, `#height`, `#temperature`, `#neutron`, `#farUV`, `#radar`, `#lro`, `#crater`, `#laser`, `#apollo11`. **No `#temperature-midnight` alias** (GPT's preferred option): `#temperature` opens the Temperature inspector and the released noon/midnight radios keep showing the mode actually on the globe (or, with temperature off, the mode it will open in). The host never sets the radios.
- **Released block ids keep working:** `#moon-globe` → Picture; `#craft-view` → Where LRO flew; **`#craft-controls` → Where LRO flew, with the slider (`#craft-range`) focused**; `#craft-missions` and `#craft-sources` → scroll to those blocks (below the viewer, never hidden).
- **`#all`** → `location.replace()` to the same URL with `design=full` added (other query parameters kept, fragment dropped): the released page, with no new history entry.
- **Unknown or empty fragment** → Picture, no error.
- **A fragment selects an inspector, never a load or a scene change** (D4), on first load and after startup.

### 4.2 Every way of moving, and its history effect
| Trigger | Host action | History |
|---|---|---|
| Tile click (`<a href="#height">`) | intercepted; select S | `replaceState(history.state, '', url)`, keeping the query (`?t=`, `design`, `cap`) and `history.state` |
| Phone "Choose another view ↓", and "Back to the viewer ↑" under the tiles | intercepted; scroll and focus (SIGNALS chooser/skip lesson) | none |
| Scene key "About this" | select S | `replaceState` as above |
| `#craft-sources` caption links (5) and the subject bar's Mission and Sources link | intercepted; scroll to and focus the heading | none (rev 1 note: on the released page these native links add an entry; the full page keeps that released behaviour) |
| **Dynamic LRO links** generated by `moonglobe.js` in `#mg-lro-read`: "the spacecraft drawing" (`#mg-lro-go`, href `#craft-view`) and "change the time" (`#mg-lro-time`, href `#craft-controls`) | a **capture-phase** listener on the scene key selects S = Where LRO flew and un-hides its stage **synchronously**, before the released bubbling handler runs. That handler then finds `#craft-example` or `#craft-range` visible and focuses it as released. The host calls `preventDefault()` in any case, so no native hash navigation happens, and it focuses the stage heading only if the released handler found no target. The original link, control and handler are used; nothing is cloned, no click is simulated and no map loads. | `replaceState` |
| Fragment typed or changed after startup (`hashchange`) | select S from the new fragment | the browser's own entry is left as is (the host can't remove it); Back and Forward across such entries select S again via `hashchange` and never change the scene |
| Back to Earth | unchanged released handler | unchanged (`history.back()` reaches the Sky when arrived from it) |
| `?design=full`, and any fallback | released page, no host | released behaviour throughout |

A tile, scene key, chooser, Sources jump or LRO link adds **no** history entry, so Sky → Moon → any number of **host-controlled** in-page moves → Back to Earth returns to the Sky. (Rev 2.1: a fragment the visitor types or changes by hand can add a browser entry, as the `hashchange` row says; then the unchanged `history.back()` need not go straight to the Sky. This change makes no promise there and adds no new Sky-return mechanism.)

### 4.3 Fallback and failures
- **Fallback:** with no script, a stylesheet or SRI failure, or a host start fault (including one after DOM moves, which restores the released order), the released page stands. "Nothing hidden" means **nothing newly hidden by the host**: the released page still hides unloaded legends, readouts and panels as it always has. If the globe can't start (no WebGL, globe.gl blocked), `moonglobe.js` already hides `#mg-ctl` as a group and says so; the host then doesn't start (A6).
- **Failure states unchanged.** Each map keeps its own message and retry, shown in the scene key (§3.6 rule 5). CRaTER and LROC keep their Retry buttons. The scene key reports failures from tracked state and never clears another view's failure.

## 5. Performance and lifecycle
- **No new network or data.** The first load stays exactly as released: globe.gl, the picture texture, `craft-moon-me`, the hub catalogue, the seven Moon scripts and three stylesheets, plus the new host (≈ 12–16 KB) and CSS (≈ 5–6 KB). The proposed caps are D7.
- **Memory (carried, made more likely; GPT's answer adopted).** Every loaded map stays for the page lifetime. Tiles make trying several maps easier: loading all five is about 11.3 MB transferred, several decoded grids (height alone 1440 × 2880 int16, about 8.3 MB) and textures up to 2880 × 1440. This is **unmeasured today** (12a note). Before release, a **bounded measurement with an explicit disposition** (D6):
  - **Sequence:** the same on the released page and on the preview: every map, temperature noon and midnight, LRO path, laser pass, Apollo 11 area and site. Then the whole sequence repeated, to tell a stable retained cache from growth on each cycle.
  - **Report:** requests, decoded arrays, retained texture and object-URL counts where available, and browser heap and process figures with their limits. Compressed sizes and `MAX_TEXTURE_SIZE` are not runtime memory.
  - **Disposition:** if the preview adds unexplained growth, allocation failures or context loss, that finding is resolved or brought to Chad before release. A stable result supports keeping the released caching policy, with total device memory carried as uncertain.
  - No eviction code, arbitrary ceiling or GPU-total proof is required up front.
- **Globe size.** Derived from the available container width with the square aspect kept. When the host changes the container size after the globe has started, the **existing** renderer is resized (`moonglobe.js` sizes itself only at startup and on window resize, so this needs a small public resize entry point, counted in D7). No second globe, and no change to the texture geometry.
- **Render loop.** It stays continuous. The layout doesn't add a second globe or canvas loop. Idle pausing stays a separate decision (D8), not bundled here.
- **Intro spin.** Tiles may be clicked during globe.gl's ~1.2 s intro spin; selection must not depend on globe picking. The carried picking defect stays out of scope.
- **Hidden panels.** Moving the LROC panel and the CRaTER chart under `hidden` must not trigger failed redraws (D-2 lesson); preview checks are included. An inspector switch is not a new Show request: the released late-result, cancel and failure rules stand.
- **bfcache and pagehide:** existing handlers are unchanged and no global events are simulated. A real-browser bfcache check stays a carried limit, as for SIGNALS.
- **Layout shift:** each toggle may shift the layout no more than the released page does (+2 px), as in the 2.b `moon-shift` check.

## 6. Preservation map (all released behaviour stays reachable)
| Released | Where it lives in the viewer |
|---|---|
| Globe, drag, Near/Far side, 4 turns, zoom | viewer stage on every tile (turn/zoom row) |
| Lit as now, As seen from Earth now | tile 2 inspector |
| Each map's Show, Read at centre, Turn to south pole, noon/midnight | tiles 3–7 inspectors |
| The shown map's legend (scale, units, missing and withheld keys, notes) and readout | scene key, whichever inspector is open (§3.6) |
| `#mg-lit-read`, `#mg-lro-read`, `#mg-pts-leg`/`#mg-pts-read`, `#mg-lroc-loc`, `#mg-both`, `#mg-pts-both` | scene key |
| Pending map load and its cancel | scene key summary with Cancel (released `MoonScience` cancel) |
| LRO path toggle | tile 8 inspector, and its Off in the scene key |
| LRO drawing, slider, `?t=` | tile 8 and tile 9 stage |
| Dynamic "the spacecraft drawing" and "change the time" links in `#mg-lro-read` | scene key; routed per §4.2 (reveal the stage, then the released handler focuses the original control) |
| `#craft-controls`, `#craft-view`, `#moon-globe` fragments | §4.1 aliases |
| CRaTER toggle, chart, Retry, table | tile 9 |
| Laser pass and its 5 controls | tile 10 inspector (its legend, readout and date note in the scene key) |
| LROC panel, radios, pointer, Retry | tile 11 stage |
| `#craft-sources` caption links, Mission list, Sources and method | below the viewer, unchanged |
| Back to Earth (Sky return) | unchanged (no entries added by the host, §4.2) |
| Whole page as released | `?design=full`, `#all`, and every fallback |

## 7. Acceptance criteria (for the build preview, after decisions)
- **A1 Preservation:** every row of §6 works with its released ids and handlers. Each element exists once, with no copied controls or duplicate ids. No module behaviour changes beyond the public entry points named in §3.6 and §5. Served science text, legends and caveats are byte-identical.
- **A2 No silent loading:** the **in-page inspector and navigation actions** (selecting any tile, opening a view fragment, `hashchange`, "About this", and the chooser, Sources and LRO links) cause **zero additional optional-data requests** and no scene change. (Rev 2.1: `#all` and `?design=full` are a full-page navigation with normal startup and state, checked separately under K8; they are not scene-preserving inspector actions.) This is measured separately from the released baseline load (globe.gl, picture, `craft-moon-me`, hub catalogue) and from any explicit load already in flight. Each Show press makes exactly its released requests (no second request on re-entry).
- **A3 Routing:** each §4.1 fragment selects its inspector; the released block ids, `#craft-controls` and `#all` behave as §4.1. `?t=`, the other query parameters and `history.state` survive every in-page move. No **host-controlled layout navigation** in §4.2 changes `history.length` (rev 2.1: manual fragment changes are the stated exception). The full-page path is checked separately and keeps its released behaviour.
- **A4 State honesty:** after every step of the cases below, the About line, inspector "on the globe now?" line, scene key summary, visible legend and readouts match the actual S, M, L, O and P. **BREAK modes:** at least (a) the scene key not updated on a late commit; (b) the shown map's legend left inside a hidden inspector; (c) the About line or date describing S while M differs; (d) a combined-date note dropped. Each must fail the focused checks.
- **A5 Failures:** an injected failure for each map, CRaTER and LROC keeps its truthful message and retry, leaves the previous map, doesn't change S, and never relabels another view.
- **A6 Fallback:** a stylesheet or SRI failure, a host fault before and after DOM moves, or a missing globe each leave the released page, with nothing newly hidden by the host.
- **A7 Layout:** no horizontal overflow at 1440, 1280, 1024 and 390 px, at 360 px, and at **both sides of 900 and 1200 px** (899/900, 1199/1200), with gaps, padding and the inspector stacking threshold stated against actual inner width. The globe stays square, at its released size at ≥ 1200 px, and the existing renderer resizes when its container changes. Toggle layout shift is no worse than released (+2 px). Phone tiles are one tap away from the jump link.
- **A8 Keyboard and focus:** tiles, About line, scene key, inspector and stage are in a sensible order. Focus moves to the About title on selection, and to `#craft-range` or `#craft-example` after the LRO links. Hidden inspectors aren't focusable.
- **A9 Hidden redraw:** no CRaTER, LROC or legend failure after hide and show; each redraws on return.
- **A10 Measured, not claimed:** first-load transfer equal to released plus the host; the §5 memory sequence reported with its disposition (D6); timing figures labelled as single desktop-Chromium observations.
- **A11 Carried:** existing Moon suites rerun with their known intermittents disclosed. Real phone, Safari, screen reader and real bfcache remain untested limits.

### 7.1 Named acceptance cases (rev 2)
| Case | Sequence | Must hold |
|---|---|---|
| **K1** (R1) | Show height → wait for commit → select the Temperature tile | Globe still shows height; the scene key shows the height legend (−9 to +11 km scale, withheld north-cap key, notes) and readout; Temperature's inspector says "Not on the globe now" with Show (720 KB); nothing in the About line or near the globe gives a temperature period as the shown map; zero requests |
| **K2** (R1) | Lit as now on → Show height → ordinary Off (Hide height) | Released result: height off, Lit as now restored (saved lighting), the lighting lock released |
| **K2b** (R1, only if D9 takes the reset) | Lit as now on → Show height → LRO path on → "Turn everything off" | P cancelled, map off, evenly lit, Earth view closed, LRO path, laser pass and locator off; `?t=` unchanged. If D9 omits it, no such control exists |
| **K3** (R1) | Show height (loading) → select LEND → late success | S stays LEND; height commits; the scene key updates and announces it once |
| **K3b** (R1) | the same, with an injected failure | S stays LEND; height's failure message and retry show in the scene key; the previous scene stays |
| **K3c** (R1) | Show height (loading) → select LEND → scene key Cancel | The released cancel; a later late answer changes nothing |
| **K4** (R1) | Lit as now on → LRO path on → laser pass on → select Apollo 11 | The scene key lists current-minute lighting, the 10–11 June 2026 path and the 4 Aug 2013 pass with their own dates, and shows `#mg-both` and `#mg-pts-both` as the modules decide |
| **K5** (R2) | LRO path on → select Height (LRO stage hidden) → click "change the time" in the scene key | S becomes Where LRO flew; the stage is visible; `#craft-range` is focused by the released handler; `history.length` unchanged; `?t=` kept; zero requests |
| **K5b** (R2) | The same with "the spacecraft drawing" when no dated position is selected | Stage revealed and `#craft-example` focused; no history entry |
| **K6** (R2) | Open `moon.html#temperature-midnight` with temperature off; then Show temperature (noon), and change the fragment to `#temperature-midnight` | First: unknown fragment, so the Picture inspector opens; nothing else changes. Second: S becomes Picture; the radio still shows noon, the map stays noon, zero requests |
| **K7** (R2) | Sky → Moon (via Explore) → "Choose another view" → three tile changes → a `#craft-sources` caption link → "Back to the viewer" → Back to Earth | Lands on the Sky; `history.length` equals its value on arrival |
| **K8** (R2) | `?design=full`, and each fallback trigger | The released page and its native link behaviour, checked separately |

## 8. Scope and estimate
One feature branch: `moon-tiles.js`, `moon-tiles.css`, a bootstrap in `moon.html`, small public entry points in the modules (map Off and Cancel from the scene key, a globe resize, and the reset only if D9 takes it; **no module science change**), and a focused suite with BREAK modes. It is similar in size to the SIGNALS D-1 proof plus D-2 polish, in one preview round. Then the usual RC, manifest and verifier, and Chad's Approve line. **Sun is a separate later decision** and isn't designed here.

## 9. Decisions for Chad (after GPT's focused recheck)
**Chad (18 Dec), verbatim:** "I accept D1–D8 as recommended in rev 2 and choose D9: omit the reset. Go ahead with the bounded Moon layout preview on a fresh feature branch from current main. Follow the revised state, routing, loading, size-budget and memory-measurement requirements. Return the exact preview commit and focused test evidence for GPT review. No merge or deployment yet."

**Decided:** D1–D8 as recommended below; **D9: omit the reset.** GPT's recommendations are noted beside them; they were reviewer advice, not decisions.
| D | Question | Recommendation |
|---|---|---|
| D1 | Adopt the viewer (globe, scene key and inspector; tiles open inspectors) for the Moon page | Yes, as §3 (GPT: adopt once R1–R2 are closed) |
| D2 | Tile groups and labels, 7 left / 4 + 1 right | As §3.1 (GPT: keep the meaningful grouping; don't move lighting only to even the counts) |
| D3 | History: `replaceState` with the §4.2 link contract, or `pushState` | `replaceState` (GPT agrees) |
| D4 | In-page inspector and navigation actions (tiles, view fragments, links) never fetch or apply a map; Show buttons load, labelled with sizes. `#all` / `?design=full` is a full-page navigation (rev 2.1) | Yes (GPT agrees) |
| D5 | Leaving a map's inspector keeps the map on the globe, with the scene key, or turns it off | Keep it on, under the §3.6 contract (GPT agrees) |
| D6 | Memory: the bounded pre-release measurement in §5 with an explicit disposition; no eviction code up front | Yes (GPT's answer) |
| D7 | Caps: host JS ≤ 16,000 B, CSS ≤ 6,000 B, `moon.html` growth ≤ 4,000 B. **Supporting module changes** (the public entry points) are counted and reported with their transfer cost too, so moving code between files can't hide the total | As stated, remeasured at preview (GPT: reasonable) |
| D8 | Idle render pausing | Not in this change; carried (GPT agrees) |
| **D9** (new) | "Return to the plain picture": omit, or add the exact "Turn everything off" operation of §3.6 rule 6 | **Omit** for this change; the scene key's Off and Cancel controls are enough |

## 10. Questions for GPT's focused recheck
1. R1: does §3.6 (five state parts, the scene key holding the shown map's key and the overlay readouts, rules 1–6) and do K1–K4 close it?
2. R2: do §4.1–§4.2 (no midnight alias, the capture-phase LRO link routing, the history table) and K5–K8 close it?
3. Are the A2 wording (selection-caused optional requests only) and the A4 BREAK modes the right gates?

## 11. Records
- **Served change:** none. Rev 1 added this document; rev 2 revises it and files GPT's rev 1 review unchanged as `reviews/2026-12-18-moon-layout-assessment-rev1-review-gpt.md` (sha256 `6445fdde…80ff`) and its evidence zip unchanged in `reviews/evidence/2026-12-18-moon-layout-assessment-rev1-review-gpt/` (sha256 `1299dcda…10ce`), both equal to the originals in GPT's folder. 0 of 204 served paths changed against manifest `d9e7780b…2cc`.
- **Evidence (rev 2 adds code reading only):** `moonsci.js` (request, cancel, leave, radio sync), `moonglobe.js` (dynamic LRO links and handler; window-only resize), `moon.html` ids of the legends, readouts and date notes. No browser run, measurement or download for rev 2. Rev 1's measurements in §1.1 (Claude, built-in browser pane, live site, 17 Dec; emulated viewports reset afterwards) and the code reading of main `44a5f9ea`. No download, acquisition, contact, build, merge or deployment.
- **Unchanged:** SIGNALS closed; C1 public carried as blocked; Unified Workspace paused (`uw-stage2b-moon` read as background only).
