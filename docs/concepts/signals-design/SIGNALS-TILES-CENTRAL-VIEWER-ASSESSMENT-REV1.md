# SIGNALS: subject tiles and one central viewer: design assessment

Rev 1, 17 Dec 2026 · Claude. **Bounded design assessment for GPT's review, then Chad's decision. No implementation, no served change, no merge or deployment.** Branch `signals-design-assessment` from main `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`. The in-force served comparison is unchanged: GloTEC's manifest `e90e809c…7b46` (202 paths) and verifier `ae1fabb4…4481`.

## 0. What governs this, and what doesn't

| | Source | Standing |
|---|---|---|
| **Owner direction (Chad, 17 Dec, verbatim)** | "let's select a bounded SIGNALS design assessment—not implementation yet. Propose subject tiles/cards like the Earth page, with one central viewer for the selected experience. Use the saved satellite worked example for the first detailed mockup, and show how an audio/replay subject fits. Preserve scientific context, existing capabilities, links, deliberate loading and lifecycle safeguards. File GPT's brief, then add 'SIGNALS current feeds and bounded history' to the research backlog, parked for later investigation. Assess freshness, permissions, usefulness, retention and measured costs when selected; don't start collection or automation now. Unified Workspace remains paused and C1 protections remain intact. Return the layout and scoped proposal for GPT review before building." | Governs this assessment |
| Owner direction (Chad, 16 Dec) | `reviews/2026-12-16-signals-experience-direction-gpt.md`: make phenomena beyond ordinary perception tangible and explorable, with a clear path to the measurements and their limits | Governs (confirmed by Chad) |
| GPT's recommendations | `reviews/2026-12-17-signals-tiles-and-central-view-brief-gpt.md` (filed unchanged, sha256 `53364fee…43ff`, equal to the Mac original) and the satellite worked example `reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md` | GPT's proposals, **not** owner approvals; used as inputs |
| Owner direction (Chad, 16 Dec) | `reviews/2026-12-16-chad-direction-current-state-and-history-gpt.md` | Standing context (relevant to R12, not to this layout) |
| Unified Workspace rev 3 §15 and §17 | `docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md` | Design input only; **the programme stays paused** and nothing here resumes it |
| Stage 2.a Signals host proof | branch `uw-stage2a-proof` `8108fe39` (GPT PASS for its bounded scope, 14 Dec) | Prior evidence; reusing any of it is Chad's decision **D9** (§9) |

**Not in scope, and unchanged:** any served file; acquisition, collection, schedules or automation (R12 is parked); provider contact; hub, Worker or Cloudflare changes; the other seven pages; Sources & Details beyond keeping its links; the paused Unified Workspace branches; **C1** (protected private preview `504a4ded`, Access-protected Worker and private R2 untouched; no tile, slot or code path exposes it; its public gates are unchanged, and if they clear it would come in as a secondary view of Solar X-rays under its own release decision).

## 1. The released page, inventoried (main `d5a9e2f7`)

`signals.html` is 140,670 B: a catalogue list (`#sg-list`), the collapsible four-panel overview, then 16 sections on one long scroll. Each section has a static description, status line and one or more **Open** buttons. A small inline loader adds the section's module script (SRI-pinned, 15–20 s deadline, generation counter) **only when Open is pressed**, then calls the module's `open(t0)`. There are 23 module files (465,605 B in total), all lazy; `signals.js` (23,304 B) holds the menu and §3 swell.

| Catalogue | Anchor | Section | What opens (released button text, abridged) | Module(s) | Sound |
|---|---|---|---|---|---|
| 1 | `#em` | Electromagnetic: Landsat 9 Cape Town, four views | band comparison (4 files, about 254 KB); Compare with Sentinel-2C; Compare with Sentinel-1A radar | landsat, s2pair, s1pair | — |
| 2 | `#spectral` | Spectral fingerprints (3 USGS samples) | spectra (about 26 KB), OLI band overlay | spectral, spectral-oli | — |
| 3 | `#swell` | Ocean swell, buoy 41025 | observation (about 80 KB); wave directions (about 193 KB) | signals.js, swelldir | — |
| 4 | `#sound` | Underwater sound, NRS11 | recording (3 files, about 0.54 MB); whole day (NOAA levels) | sound, soundscape | yes |
| 5 | `#calls` | Animal calls (4 recordings) | four call buttons | animals | yes |
| 6 | `#seismic` | Seismic: Türkiye M7.8 at Sutherland | recording (5 files); second station (C5); Earth ringing after Tohoku (C6) | seismic, seismic-compare, seismic-modes | yes (seismic) |
| 7 | `#infrasound` | Infrasound, BGR IS26 | detections (about 2 KB) | infrasound | — |
| 8 | `#schumann` | Schumann, Nagycenk | 11 days; 21 years | schumann, schumann-longterm | — |
| 9 | `#magnetic` | Magnetic field, Hermanus | measurements (about 39 KB) | magnetic | — |
| 9 | `#glotec` | GloTEC explanation (model; the frame itself is on the Earth page) | none (text and links; `index.html#glotec` shows the switch, never enables) | — | — |
| 9 | `#ionosphere` | One GR13L ionogram, Grahamstown | ionogram (2 files, about 25 KB) | iono | — |
| 10 | `#solar` | GOES-18 X-rays, X5.1 flare | X-ray record (about 16 KB) | solar | — |
| 11 | `#radio` | Human-made radio (reference only) | six diagrams; band chart | radio, bandplan | — |
| 12A | `#radioastro` | MeerKAT Galactic Centre | radio image (about 185 KB) | radioastro | — |
| 12B | `#gw` | GW150914, H1 and L1 | detector data (about 43 KB) and four labelled clips | gw | yes |
| — | `#overview` | Timescales at a glance (four panels) | figure (about 13 KB) | overview | — |

Inbound links from `index.html` and `sources.html` use 15 of the 16 ids (all but `#overview`; `#glotec`, `#swell` and `#schumann` twice). **Every anchor stays valid** (§4).

**Lifecycle today.** Every module cleans up on browser `pagehide`. The audio modules (sound, animals, seismic, gw) and some visual ones pause on `visibilitychange`, and gw pauses other `<audio>` when one starts. **Most modules export only `open()` and a read-only state.** None can yet be told "you are now hidden, pause" or "release your resources" by a host. That per-viewer contract is the main engineering dependency of any tiles design (UW rev 3 §17.1 forbids simulating global events). Stage 2.a already added and tested `pause/resume/release` for landsat, s2pair, sound, soundscape and gw (§9 D9); **those five module files are byte-identical on main today** to the 2.a merge base, so that work still applies. `s1pair` (C7 radar) did not exist then.

## 2. Proposed experience

**Choose a signal → explore it in the central viewer → inspect its evidence** (GPT's framing, adopted).

**Mockups** (static; released pictures read-only; module-drawn panels shown as labelled stand-ins): `docs/concepts/signals-design/mockups/`:
- `signals-tiles-satellite.png`: desktop 1440, satellite subject, near-infrared selected, Kirstenbosch Garden selected
- `signals-tiles-audio.png`: desktop 1440, underwater sound loaded and paused
- `signals-narrow-satellite.png`: 390 px, the satellite subject
- `signals-narrow-chooser.png`: 390 px, the subject chooser

The mockup HTML and its generator `build_mockups.py` sit beside them.

### 2.1 Desktop layout (≥ 1024 px)
- **Header unchanged** (page tabs, menu).
- **Left rail, 284 px**: the Earth page's column width and card language (`.card` border, display-font uppercase name, a selected state with an accent edge). Tiles are **grouped by physical domain** so the 14 subjects scan quickly: *Light and materials* (1, 2) · *Ocean* (3, 4, 5) · *Solid Earth and air* (6, 7) · *Fields and upper air* (8, 9 magnetic, 9 ionosphere) · *Sun and space* (10, 12A, 12B) · *Human-made* (11). The programme number stays on every tile, so the catalogue's structure isn't lost (**D2**: grouping vs plain numeric order).
- **Each tile**: number, short label, an **evidence chip** (Observed / Modelled / Reference) and a separate **time chip** (Dated image · Replay · Recording · Record · Detections · Reference: never "live"). The one-line invitation shows on the selected tile only, which keeps the whole rail within about one screen (**D3**). No thumbnails in the first round: a thumbnail would mean fetching a picture per tile, breaking deliberate loading. Tiles are links (`<a href="#em">`), so they work without script, open in a new tab and keep Back/Forward.
- **Above the tiles**: "At a glance: all timescales" (the four-panel overview, kept as a subject of its own) and "All sections ↓" (the readable all-sections view, §4).
- **Central viewer**: subject title, context row (evidence chip, time status, instrument, UTC and SAST where it matters, place), a two-line premise, then the **stage**: the main visual with its controls, a "what you're seeing / listening for" box, the selected readout, quality, comparisons, then disclosures for tables and methods, Sources & Details links, credit, and a **load line** saying what was fetched and that nothing else is loading or playing.

### 2.2 Narrow layout (< 1024 px; the mockups are at 390 px)
A **sequence, not squeezed columns** (GPT): the chooser is a full-width list of the same tiles (invitations shown); choosing one shows the viewer with "← All signals" and "n of 14 · group". Both are hash routes, so the phone Back button returns to the chooser. The view buttons sit as a 2 × 2 grid under the picture (alternative: above it; **D6**). Touch targets ≥ 44 px as today.

### 2.3 What a tile does, and doesn't do
Selecting a tile **routes and reveals**. It shows the subject's static description and its **unchanged Open button(s)**. It does not fetch, start a module or play anything. Opening keeps today's button text, sizes and deadlines. Opening one subject's viewer never starts another's. This keeps deliberate loading exactly as released (**D4** records that no change to deliberate loading is proposed).

## 3. Worked subject 1: Cape Town beyond visible light (satellite)

Follows GPT's worked example; every value comes from the released `places.json` and SOURCE records.
- **Title / context:** "Cape Town beyond visible light"; Observed · Historical · one overpass · not live; Landsat 9 · 25 Nov 2025, 08:35:58 UTC / 10:35:58 SAST · Cape Town and the peninsula. The full scientific heading ("Electromagnetic frequencies…") and the `#em` link stay visible as the subtitle.
- **Stage:** the picture is fitted to the viewer height without distortion (released 826 × 1138 px, 60 m display cells), with the selected place marked. Beside it:
  - the four released views as buttons (Natural colour · Near infrared · Shortwave infrared · Surface temperature) with the active one unmistakable;
  - **"What you're seeing"** with the released band-to-colour mapping text, plus "reflected sunlight, not heat; red is an assigned colour; switching views changes what was measured, not the time";
  - **Selected place:** one of the existing eight, with its short readout, e.g. Kirstenbosch Garden: band 4 0.0479, band 5 0.4390, surface temperature 35.6 ± 2.4 °C (USGS estimate; one 30 m product pixel, not the 60 m cell; thermal about 100 m independent resolution resampled);
  - **Quality:** high-aerosol marking on by default for the optical views, excluded cells keep their reasons;
  - **Comparisons:** Sentinel-2C (about 14 min later) and Sentinel-1A radar (about 33 h later), each opening only when chosen, each with its own time, grid and basis;
  - disclosures for the full eight-place table and the band/wavelength/frequency/processing detail; Sources & Details; credit on the picture.
- **Not implied:** no new data, no arbitrary-pixel inspection, no wavelength slider (the instrument has discrete bands with gaps), no crossfade or interpolation between views, no change detection between the comparisons.
- **What changes for the visitor:** the picture, controls and readout sit together in one view instead of being spread over a long scroll. **What doesn't:** every released fact, view, mask, reference value, credit and caveat; the module's validation and pins.

## 4. Worked subject 2: an audio and replay subject (Underwater sound)

- **Before opening:** title "Underwater sound: one minute at Cordell Bank"; Observed · Historical recording · 60 s · not live; NOAA NRS11, about 500 m deep, 15 Nov 2020 12:06 UTC (nominal). The released mode choice (The recording / The whole day) and the released **Show the recording (3 files, about 0.54 MB)** with "Nothing is fetched and nothing plays until you ask."
- **After opening (mockup state):** the module's spectrogram fills the visual area, the player sits directly under it, and the **transformation label is part of the player**: "Original recording · original speed · recorded digital level." Beside it: "What to listen for", carried from the released panel (downward-sweeping tones near 300–1,200 Hz, **source not identified**; levels include recorder and mooring noise; the place is the recorder), the cursor readout with its keyboard step, the methods disclosure, credit and load line. "The whole day" fetches its own file only when chosen.
- **The same frame fits the other sound and replay subjects:**
  - Gravitational waves: the two traces in the visual area, the four clips in the player with "original" and "+400 Hz" labels;
  - Seismic: the recording with the ×800 audio and its separately labelled P excerpt, with C5 and C6 as secondary views;
  - Animal calls: four recordings, each with its processing label, the blue whale's 4 kHz playback variant labelled;
  - Swell and solar replays: a time cursor over a dated record.

  In every case **the transformation travels with the control**, and selection never plays.
- **Leaving an audio subject (proposal, D5):** outgoing audio **pauses** and keeps its playhead; it never resumes by itself on return; another subject's audio cannot overlap. Today's `visibilitychange` behaviour (pause) is unchanged. Today's in-module "Stop" (stop and rewind) is unchanged. A host-initiated pause is a **new** per-viewer action and gets its own tests (UW rev 3 §17.2 distinguishes pause, stop-and-rewind, reset, hide and release).

## 5. Routing, links and history

- **The hash is the route.** `#em`, `#sound`, … select that subject; all 16 released ids keep working, including inbound links from other pages.
- **Mappings:**
  - `#glotec` selects **Ionosphere** and scrolls to the GloTEC explanation block. The magnetic field stays its own tile, as UW rev 3 §15 required.
  - `#overview` opens At a glance.
  - `#all`, or no script, gives the **readable all-sections view**: essentially today's long page, which stays the fallback.
- **No hash** shows the chooser on narrow screens; on desktop it shows the overview or a short welcome (**D7**).
- **History:** selecting a tile pushes one history entry, so Back and Forward move between subjects. Comparisons inside a subject (Sentinel-2C, C5, the whole day) do not create entries.
- **Progressive enhancement:** with script disabled or the host failing, every section is shown as released. The host only hides and reveals what is already in the document.

## 6. Lifecycle and state policy (UW rev 3 §17.2 shape, proposed)

| Question | Proposed decision |
|---|---|
| What starts a request? | Only the subject's existing Open buttons. Tile selection never fetches or plays. |
| Leaving during load | The host calls the viewer's `pause()`, which cancels the load (the loader's existing cancel plus the generation bump). A late result can't commit, and the Open button returns to "not loaded" with the released wording. |
| Audio and animation | Outgoing audio pauses (playhead kept); timers and observers stop; no automatic restart. |
| What is retained | Up to **3** loaded subjects (selection, view, chosen place, playhead, decoded data). The cap was proven in 2.a (**D8**: 3, or release on every switch). |
| What is released | Beyond the cap, the least recently used inactive subject calls `release()`: audio elements emptied, canvases dropped, buffers freed, timers and observers cleared. Secondary views are released before their parent. |
| Return | Redraw at the visible size (no measuring of hidden containers); restore view and selection; a released subject shows "Released to keep at most three subjects loaded…" and a working Open. |
| Keyboard and focus | Hidden subjects are `hidden` (not just off-screen), so nothing inside is focusable. On selection, focus moves to the viewer heading; the tile carries `aria-current`. |
| Failure | Each viewer keeps its own truthful failure state and retry. A failure in one never clears or relabels another. |
| Browser leave / bfcache | The existing `pagehide` handlers stay as they are. The host doesn't simulate global events. A foreground real-browser bfcache check is a gate before release (carried from 2.a). |

**Per-viewer work this implies:**
- landsat, s2pair, sound, soundscape and gw: reuse the reviewed 2.a exports (if D9 allows);
- s1pair, signals.js swell, swelldir, spectral, spectral-oli, animals, seismic, seismic-compare, seismic-modes, infrasound, schumann, schumann-longterm, magnetic, iono, solar, radio, bandplan, radioastro, overview: add the smallest `pause/resume/release` each needs. About 19 modules.

Each module's validation, pins, deadlines and scientific processing stay byte-for-byte in meaning; only lifecycle entry points are added. Because the module bytes change, their SRI pins and the served manifest change.

## 7. Preservation mapping (what must survive, and how it's checked)

| Kept | How it's proven at preview and RC |
|---|---|
| All 16 anchors, inbound links, catalogue numbering | route tests for each id, and from each linking page |
| Every Open button's text, file counts and sizes, deadlines, SRI and integrity pins | existing per-section suites run in viewer mode **and** all-sections mode |
| Every released fact, caveat, credit and acknowledgement placement | statement-to-placement map (method from 2.a `STATEMENT-MAP.md`) |
| Evidence classes and time status ("never live" for historical) | tile and context-row fixtures |
| Deliberate loading: zero requests on tile selection | request-count assertions per tile |
| No audio on selection; one audio at a time; pause on leaving | audio lifecycle suite (2.a pattern) with fault controls |
| The four-panel overview's distinctions | `signals-overview-ui` unchanged |
| Narrow screens, keyboard, screen-reader names | 320 / 390 / 1280 / 1440 renders, focus-order tests |

The existing suites are the baseline: `signals-ui` 66/0, `signals-nav` 3886/0, `signals-overview-ui` 46/46, `signals-iono-activated` 55/0, `historical-gates` 66/0, plus the per-section suites listed in the handover §8 with their carried exceptions.

## 8. Budgets

`signals.html`'s growth allowance from the GloTEC release has **17 B spare** and `sources.html` 28 B. A host adds markup, about 4–6 KB of host script and CSS, and lifecycle code in about 19 modules. Several modules sit within 14–304 B of their current caps (C5 128 B, C6 121 B, C7 14 B, C7 radar 191 B, C4 304 B). **Every one of those caps would need Chad's new limits at RC.** The preview would measure first and propose figures, not assume them (as with the 2.a accepted limits).

## 9. Scope options and estimate

| Stage | Contents | Estimate (Claude's, not measured) | Gate |
|---|---|---|---|
| **D-0 (this)** | assessment, mockups, filing, R12 parked | done | GPT review → Chad |
| **D-1 proof** | host and tiles behind `signals.html?design=tiles`; three subjects end-to-end (satellite with S2 and radar, underwater sound with the whole day, gravitational waves); every other subject listed and routable but shown as its released section; released page unchanged without the flag | 1 working session, plus focused tests; a full run of the affected suites takes about 1.5 h | GPT preview review |
| **D-2 complete preview** | all 14 subjects and the overview; lifecycle for about 19 more modules; narrow chooser; a11y; route tests | 2–3 working sessions; the full suite set is long (I'll warn first) | GPT review, Chad's budget decisions |
| **D-3 RC and release** | manifest, verifier, budgets; tiles as the default page with `#all` kept | 1 session | GPT final review, **Chad's Approve line** |

**Recommended:** D-1 first. It proves the two hardest transitions (picture with comparisons; audio) against the real modules before committing to all 19 lifecycle extensions.

## 10. Decisions for Chad (after GPT's review)

| ID | Decision | Recommendation |
|---|---|---|
| D1 | Approve this layout direction (rail of tiles + one central viewer; narrow chooser → viewer) | yes, subject to GPT |
| D2 | Tiles grouped by domain, with programme numbers kept, vs plain numeric order | grouped |
| D3 | Invitation line on the selected tile only (desktop), all tiles (narrow) | yes |
| D4 | Deliberate loading unchanged: tile selection never fetches | yes (no change proposed) |
| D5 | Leaving an audio subject pauses and keeps the playhead; never auto-resumes | yes |
| D6 | Narrow view buttons under or over the picture | under (mockup), open to GPT |
| D7 | No-hash desktop landing: the overview vs a short welcome with the tiles | short welcome |
| D8 | Keep up to 3 loaded subjects (LRU), or release on every switch | 3 |
| D9 | Reuse the reviewed Stage 2.a lifecycle exports and host pattern from `uw-stage2a-proof` (cherry-picked onto a new SIGNALS-only branch from main; **Unified Workspace stays paused**, its branches untouched), or rebuild from main | reuse: the five modules are byte-identical on main, and that work passed GPT |
| D10 | First build step: D-1 proof (three subjects) | yes, on Chad's separate go |

## 11. Questions for GPT

1. Does the domain grouping (D2) risk implying physical connections between subjects in the same group? An alternative is a neutral grouping by *what you do*: see, hear, replay, read.
2. Is the GloTEC explanation right inside the Ionosphere subject (anchor `#glotec`), or should it be its own small tile given it's a model shown on another page?
3. Is a host-initiated pause with the playhead kept (D5) acceptable alongside the released stop-and-rewind, or should leaving rewind for consistency?
4. Is the 3-subject retention cap (D8) still right now that C6 and C7 radar add heavier secondary views?
5. Anything in the mockups that reads as live, as ordinary sight or hearing, or as a diagnosis?

## 12. Records

- Brief filed unchanged: `reviews/2026-12-17-signals-tiles-and-central-view-brief-gpt.md` (`53364feeab75f3ac082c6930219e86acd513f5b31ef80b1ebbb5f878fd8143ff`).
- Research backlog: **R12 SIGNALS current feeds and bounded history**, parked (`docs/RESEARCH-BACKLOG.md`). It starts only on Chad's selection.
- This assessment is tracked **separately from the closed SIGNALS completion programme**; it reopens nothing in it. C1 public stays carried as blocked.
