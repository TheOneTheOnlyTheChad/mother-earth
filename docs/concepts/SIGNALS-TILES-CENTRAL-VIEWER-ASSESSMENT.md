# SIGNALS: subject tiles and one central viewer: design assessment

**Rev 2, 17 Dec 2026** · Claude. **For GPT's focused review, then Chad's decision. No implementation, no served change, no merge or deployment.** Branch `signals-design-assessment` from main `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`. The in-force served comparison is unchanged: GloTEC's manifest `e90e809c…7b46` (202 paths) and verifier `ae1fabb4…4481`.

- **Rev 1** (commit `4d8e086e`) is preserved byte-for-byte as `docs/concepts/signals-design/SIGNALS-TILES-CENTRAL-VIEWER-ASSESSMENT-REV1.md`. Its mockups are in `docs/concepts/signals-design/mockups/rev1/`; only their asset paths were re-pointed after the move, and the PNGs are unchanged.
- **GPT's rev 1 review** (direction supported; REVISE R1–R3) is filed unchanged: `reviews/2026-12-17-signals-design-assessment-rev1-review-gpt.md` (`24ba2c3d…8e45`), with its evidence ZIP in `reviews/evidence/2026-12-17-signals-design-assessment-rev1-review-gpt/` (`56f9a35f…2cdb`). Both equal the Mac originals.

### What changed from rev 1

| GPT finding | Where addressed |
|---|---|
| R1: balanced desktop tile rails on both sides; viewer-first phone with tiles below; intermediate widths; no-hash initial view; DOM, focus and Back/Forward order | §2, §5, mockups |
| R2: a safe route for unported subjects in the first proof; adapt radar; the preview flag is not a deployment safeguard; review extracted old host code | §6, §9 |
| R3: thermal-resolution and uncertainty context wherever temperature shows; two dated entries on the Ionosphere tile | §3, §2.1, mockups |
| D8: a subject-count cap is not a memory budget | §6, §10 |
| Load line must come from tracked state | §2.1, §6 |
| D9: port selectively, not the whole paused branch | §9, §10 |

## 0. What governs this, and what doesn't

| | Source | Standing |
|---|---|---|
| **Owner direction (Chad, 17 Dec, first instruction, verbatim)** | "let's select a bounded SIGNALS design assessment—not implementation yet. Propose subject tiles/cards like the Earth page, with one central viewer for the selected experience. Use the saved satellite worked example for the first detailed mockup, and show how an audio/replay subject fits. Preserve scientific context, existing capabilities, links, deliberate loading and lifecycle safeguards. File GPT's brief, then add 'SIGNALS current feeds and bounded history' to the research backlog, parked for later investigation. Assess freshness, permissions, usefulness, retention and measured costs when selected; don't start collection or automation now. Unified Workspace remains paused and C1 protections remain intact. Return the layout and scoped proposal for GPT review before building." | Governs |
| **Owner direction (Chad, 17 Dec, second instruction, verbatim)** | "the direction is right. Please file GPT's review and revise the assessment/mockups for balanced desktop tile rails and viewer-first phone layout, with tiles below. Address the scoped-proof lifecycle and context findings in his review. Record the intention to adapt the successful SIGNALS pattern to other pages later; Unified Workspace stays paused. Return rev 2 for focused review before implementation. R12 stays parked." Recorded as `reviews/2026-12-17-signals-design-owner-steering.md` | Governs rev 2 |
| Owner direction (Chad, 16 Dec) | `reviews/2026-12-16-signals-experience-direction-gpt.md`: make phenomena beyond ordinary perception tangible and explorable, with a clear path to the measurements and their limits | Governs |
| GPT's recommendations | Brief `reviews/2026-12-17-signals-tiles-and-central-view-brief-gpt.md`; rev 1 review (above); satellite worked example `reviews/2026-12-16-signals-satellite-worked-example-DESIGN-PROPOSAL-gpt.md` | GPT's proposals, not owner approvals |
| Unified Workspace rev 3 §15 and §17 | `docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md` | Design input only. **The programme stays paused.** |
| Stage 2.a Signals host proof | branch `uw-stage2a-proof` `8108fe39` (GPT PASS for its bounded scope, 14 Dec) | Prior evidence; selective reuse is D9 |

**Not in scope, and unchanged:**
- any served file;
- acquisition, collection, schedules or automation (**R12 stays parked**);
- provider contact; hub, Worker or Cloudflare changes;
- the other seven pages (see §11 for the recorded later intention, which authorises nothing now);
- the paused Unified Workspace branches;
- **C1:** the protected private preview `504a4ded`, the Access-protected Worker and the private R2 are untouched. No tile, slot or code path exposes them, and its public gates are unchanged.
- GloTEC's globe layer stays on the Earth page; this design only links to it.

## 1. The released page, inventoried (main `d5a9e2f7`)

Unchanged from rev 1 and confirmed by GPT. `signals.html` is 140,670 B: a catalogue list, the collapsible four-panel overview, then 16 sections on one long scroll. Each section has a static description, a status line and one or more **Open** buttons. A small inline loader adds the section's SRI-pinned module (15–20 s deadline, generation counter) **only when Open is pressed**, then calls `open(t0)`. There are 23 lazy module files (465,605 B in total); `signals.js` (23,304 B) holds the menu and §3 swell.

| No. | Anchor | Section | Opens (released, abridged) | Modules | Sound |
|---|---|---|---|---|---|
| 1 | `#em` | Landsat 9 Cape Town, four views | band comparison (4 files, about 254 KB); Sentinel-2C; Sentinel-1A radar | landsat, s2pair, s1pair | — |
| 2 | `#spectral` | Spectral fingerprints | spectra (about 26 KB); OLI overlay | spectral, spectral-oli | — |
| 3 | `#swell` | Ocean swell, buoy 41025 | observation (about 80 KB); directions (about 193 KB) | signals.js, swelldir | — |
| 4 | `#sound` | Underwater sound, NRS11 | recording (3 files, about 0.54 MB); whole day | sound, soundscape | yes |
| 5 | `#calls` | Animal calls | four recordings | animals | yes |
| 6 | `#seismic` | Türkiye M7.8 at Sutherland | recording; second station (C5); Tohoku ringing (C6) | seismic, seismic-compare, seismic-modes | yes |
| 7 | `#infrasound` | BGR IS26 | detections (about 2 KB) | infrasound | — |
| 8 | `#schumann` | Nagycenk | 11 days; 21 years | schumann, schumann-longterm | — |
| 9 | `#magnetic` | Hermanus, May 2024 | measurements (about 39 KB) | magnetic | — |
| 9 | `#glotec` | GloTEC explanation (model; frame on the Earth page) | none (text and links) | — | — |
| 9 | `#ionosphere` | GR13L ionogram, Grahamstown | ionogram (2 files, about 25 KB) | iono | — |
| 10 | `#solar` | GOES-18 X5.1 flare | X-ray record (about 16 KB) | solar | — |
| 11 | `#radio` | Human-made radio (reference) | diagrams; band chart | radio, bandplan | — |
| 12A | `#radioastro` | MeerKAT Galactic Centre | radio image (about 185 KB) | radioastro | — |
| 12B | `#gw` | GW150914 | detector data and four labelled clips | gw | yes |
| — | `#overview` | Timescales at a glance | figure (about 13 KB) | overview | — |

Inbound links from `index.html` and `sources.html` use 15 of the 16 ids (all but `#overview`).

**Lifecycle today:** every module cleans up on browser `pagehide`; the audio modules pause on `visibilitychange`. Most export only `open()` and a read-only state, so none can yet be told by a host to pause or release. Stage 2.a added `pause/resume/release` for landsat, s2pair, sound, soundscape and gw. GPT independently confirmed that **those five files on main still equal their 2.a merge-base versions**. `s1pair` (C7 radar) postdates 2.a.

## 2. Layout

**Choose a signal → explore it in the central viewer → inspect its evidence.** Mockups (static; released pictures read-only; module-drawn panels are labelled stand-ins) are in `docs/concepts/signals-design/mockups/`:

| File | Shows |
|---|---|
| `signals-desktop-1440-satellite.png` | 1440 px: two balanced rails, satellite near-infrared view, Kirstenbosch Garden selected |
| `signals-desktop-1440-audio.png` | 1440 px: underwater sound loaded and paused |
| `signals-desktop-1280-thermal.png` | 1280 px: the surface-temperature view with its full context |
| `signals-mid-1024-satellite.png` | 1024 px (intermediate): narrower rails, picture above controls |
| `signals-phone-390-satellite.png` | 390 px: viewer first, tiles below |
| `signals-phone-390-welcome.png` | 390 px: no subject chosen (no hash) |

### 2.1 Desktop (≥ 1200 px)
- **Header unchanged.** Under it is one **subject bar**: "Signals · 14 subjects · At a glance · All sections, one page". This gives At a glance and All sections one shared, discoverable position, as GPT asked.
- **Three columns:** a left rail and a right rail, each 232 px, either side of a dominant central viewer. At 1440 px the viewer is 928 px wide; at 1280 px it is 768 px. In both, the picture keeps its 826 × 1138 aspect at 600 px high (436 px wide) beside a ≥ 280 px control column.
- **Balanced, stable rails:**
  - left: 7 tiles: *Light and materials* (1, 2), *Ocean* (3, 4, 5), *Solid Earth and air* (6, 7);
  - right: 7 tiles: *Fields and upper air* (8, 9 magnetic, 9 ionosphere), *Sun and space* (10, 12A, 12B), *Human-made* (11).
  - The order never changes when another subject is selected, and the numbers stay on every tile. This split is a starting proposal for 14 subjects, not a fixed future count; a 15th subject would join its domain group, and the groups would be rebalanced only as a deliberate, reviewed change.
- **Compact tiles:** number, display-font name, an evidence chip (Observed / Modelled / Reference) and its time text on a visible line, never only on hover. The selected tile has an accent edge and `aria-current`. Every tile is an `<a href="#id">`.
- **Ionosphere tile (R3):** two separate entries, each with its own class and time:
  - **Observed** · Ionogram · 2 May 2024 · Grahamstown;
  - **Modelled** · GloTEC frame · 15 Dec 2026 12:05 UTC · on the Earth page.

  No single date or class describes both. `#ionosphere` and `#glotec` both select this subject (`#glotec` scrolls to its block), and the explicit `index.html#glotec` link stays.
- **Viewer:**
  - title, context row (evidence chip, time status, instrument, UTC and SAST where it matters, place) and a two-line premise;
  - the stage (visual plus controls, "what you're seeing", the readout for the active view, quality, comparisons);
  - collapsed disclosures for the tables and methods, then Sources & Details, credit, and a **status line computed from the host's tracked state** (§6), never a static sentence.

### 2.2 Intermediate (about 900–1199 px)
- Rails narrow to 184 px with the same order and content; names drop to 14 px and the time text may wrap to two lines but stays visible.
- The viewer stacks the picture above its controls when its own width is under 700 px (a container rule, so it follows the space actually available). The picture keeps its aspect, capped at 560 px high.
- The 1024 px mockup shows this: viewer 608 px, picture 406 × 560.

### 2.3 Phone (< 900 px): viewer first, tiles below
- **DOM and visual order:** subject bar (with a **"Choose another signal ↓"** jump link), then the viewer, then the heading "Choose another signal" and the 14 tiles in the same order (left rail's seven, then the right's). Phone tiles show their one-line invitation.
- **Disclosures stay collapsed by default**, so methods and tables never push the chooser pages down. In the 390 px mockup the tiles start about 2,100 px down, behind the collapsed disclosures, and the jump link reaches them in one tap.
- **No hash (R1, D7):** the viewer shows a **welcome panel** that chooses no source. It has a short premise, a key to the evidence chips and time labels ("none of these subjects is live"), and the overview's own **Show the figure (about 13 KB)** button, which is deliberate as released. The tiles follow. No default subject is selected silently, and nothing is fetched. Desktop shows the same welcome in the central viewer.
- **No persisted state:** the layout keeps no user state across visits (no storage); the hash is the only state.

## 3. Worked subject 1: Cape Town beyond visible light

Follows GPT's worked example; every value comes from the released `places.json` and module text.
- **Context:** Observed · Historical · one overpass · not live · Landsat 9 · 25 Nov 2025, 08:35:58 UTC / 10:35:58 SAST · Cape Town and the peninsula. The full heading "Electromagnetic frequencies" and `#em` stay as the subtitle.
- **View buttons:** the four released views in a 2 × 2 group beside (desktop) or under (phone) the picture.
- **Readout per view (R3):** the selected-place box shows only the quantities of the active view.
  - **Near infrared** (1440 mockup): band 4 0.0479 and band 5 0.4390 reflectance for Kirstenbosch Garden. Note: one 30 m product pixel, not the 60 m cell average; not a plant-health diagnosis. A pointer says the surface temperature appears in its own view with its notes.
  - **Surface temperature** (1280 mockup): 35.6 ± 2.4 °C, with the following beside it:
    - "± is the **USGS estimated uncertainty**, not a proven error bound";
    - thermal is measured at about **100 m** and resampled by USGS to 30 m; the value is one 30 m product pixel and the picture shows 60 m cells; neither grid adds independent thermal detail;
    - the historical time;
    - the released fixed colour scale 280–335 K (6.9–61.9 °C), surface-skin temperature, not air temperature;
    - aerosol hatching applies to the optical views only.
- **Quality:** yellow hatching for USGS high-aerosol areas (on by default, optical views), with the released wording. Excluded cells keep their reasons.
- **Comparisons:** Sentinel-2C (about 14 min later) and Sentinel-1A radar (about 33 h later) each open only when chosen and keep their own time, grid and basis.
- **Not implied:** no new data, no arbitrary-pixel inspection, no wavelength slider, no crossfade or interpolation, no change detection.

## 4. Worked subject 2: an audio and replay subject (Underwater sound)

- **Before opening:** title, Observed · Historical recording · 60 s · not live, NRS11 at about 500 m, 15 Nov 2020 12:06 UTC (nominal); the released mode choice and **Show the recording (3 files, about 0.54 MB)**: "Nothing is fetched and nothing plays until you ask."
- **After opening** (1440 mockup, paused at 0:18 after a subject switch and a return):
  - the module's spectrogram fills the visual area with the player under it;
  - the transformation label is part of the player: "Original recording · original speed · recorded digital level";
  - the state wording reads "Paused at 0:18 (you left this subject; it doesn't resume by itself). Stop rewinds to 0:00";
  - "What to listen for" is carried from the released panel, including **source not identified**;
  - cursor readout, credit, and "The whole day" fetched only when chosen.
- **The same frame fits:**
  - gravitational waves: two traces, four clips labelled original and +400 Hz;
  - seismic: the ×800 audio and its labelled P excerpt, with C5 and C6 as secondary views;
  - animal calls: four recordings, each labelled with its processing;
  - swell and solar replays: a time cursor over a dated record.

  The transformation always travels with the control, and selection never plays.

## 5. Routing, history and focus

- **The hash is the route.** All 16 released ids select their subject. `#glotec` selects Ionosphere and scrolls to its block; `#overview` opens At a glance.
- **No hash:** the welcome panel (§2.3).
- **`#all`:** the readable all-sections view, which is today's long page.
- **History:** a tile pushes one history entry, so Back and Forward move between subjects. Secondary views inside a subject create no entries.
- **Progressive enhancement:** with no script, or if the host fails to start, every section shows exactly as released.
- **Focus:** on selection, focus moves to the viewer heading. Hidden subjects use `hidden`, so nothing inside them is focusable. The jump link reaches the tiles. Because the viewer precedes the tiles in the DOM on every width, desktop tab order is viewer → left rail → right rail, while the eye sees the left rail first. This mismatch is the main accessibility trade-off of the two-rail layout (**question 1 for GPT**). The alternatives are a "skip to subjects" link at the top of the page, or putting the tiles first in the DOM on all widths, which would break viewer-first on phone.

## 6. Lifecycle and state policy

**Proposed for the complete design (UW rev 3 §17.2 shape):**

| Question | Decision |
|---|---|
| What starts a request? | Only a subject's existing Open buttons. Tile selection never fetches or plays. |
| Leaving during load | The host calls `pause()`, which cancels through the loader's existing cancel and a generation bump. A late result can't commit, and the button returns to its released "not loaded" text. Cancelling a load is distinct from pausing ready audio. |
| Audio and animation | Outgoing audio **pauses with the playhead kept**; it stays paused on return. **Stop (rewind) stays a separate, unchanged action.** Timers and observers stop. One audio at a time. |
| What is retained | A **provisional** cap of up to 3 loaded subjects. This is a subject count, not a memory budget (GPT D8). Before the complete preview's budget is accepted, measure worst-case retained resources with secondary views counted: decoded images, audio buffers and canvases. A lower cap on constrained devices stays possible. |
| What is released | Beyond the cap, the least recently used inactive subject calls `release()` (secondary views first): audio elements emptied, canvases dropped, buffers freed, timers and observers cleared. |
| Return | Redraw at the visible size; restore view and selection. A released subject says so and offers a working Open. |
| Keyboard | Hidden subjects are not focusable; the active inspector and visible controls are. |
| Failure | Each viewer keeps its own truthful failure state and retry. One failure never clears or relabels another. Host start failure leaves the released page. |
| Status line | Computed from the host's tracked states (loading / ready / paused / released per viewer, playing count). It is a derived claim and is tested as one. |
| Browser leave and bfcache | Existing `pagehide` handlers unchanged; no simulated global events. A foreground real-browser bfcache check is a gate before release. |

**First proof (D-1), answering R2:**
- **Hosted subjects:** satellite (landsat, s2pair and **s1pair, adapted fresh**), underwater sound (sound and soundscape) and gravitational waves (gw).
- **Unported subjects and All sections are never hidden by the host.** Their tiles are ordinary links to the **unflagged full page at that anchor** (`signals.html#seismic`), opened in the same tab. The browser's normal page teardown (`pagehide`) runs the released cleanup. No unported module ever enters a host-hide path.
- **Route-exit checks:**
  - leave each hosted subject during load and during playback → no late commit, no audio, zero pending requests;
  - follow an unported tile with audio playing in a hosted subject → teardown pauses it;
  - Back from the full page → returns to the flagged host;
  - host start failure → the released page.
- **Where the proof lives:** `?design=tiles` only chooses the proof inside the preview. It is **not a deployment safeguard**. D-1 stays on its review branch and a local server, or another surface Chad approves; it is never published on main because of the flag.
- **Old host code:** anything taken from `uw-stage2a-proof` is re-reviewed as extracted, against current code, and the focused lifecycle and fault checks rerun, including radar and the new routing. Old receipts are not current proof.
- **Scope of the evidence:** a three-subject proof is evidence for those three only, not for the remaining modules.

## 7. Preservation mapping

| Kept | Proven by |
|---|---|
| All 16 anchors, inbound links, numbering | route tests per id and from each linking page |
| Open buttons' text, sizes, deadlines, SRI and integrity pins | existing per-section suites in viewer mode **and** full-page mode |
| Every fact, caveat, credit and acknowledgement placement, including the per-view placement of the thermal and ionosphere context | statement-to-placement map (2.a method) |
| Evidence class and time status; nothing labelled live | tile and context-row fixtures |
| Zero requests on tile selection; no auto audio; pause on leaving; one audio at a time | request-count and audio-lifecycle suites with fault controls |
| Four-panel overview distinctions | `signals-overview-ui` unchanged |
| Phone (320 / 390), intermediate (1024), desktop (1280 / 1440), keyboard, screen-reader names | renders and focus-order tests |

The baseline is the existing suites: `signals-ui` 66/0, `signals-nav` 3886/0, `signals-overview-ui` 46/46, `signals-iono-activated` 55/0, `historical-gates` 66/0, and the per-section suites with their carried exceptions (handover §8). The mockups are not render, lifecycle, performance or accessibility results.

## 8. Budgets

The tight caps are unchanged:
- `signals.html` has 17 B spare;
- `sources.html` 28 B;
- module caps within 14–304 B (C7 14, C6 121, C5 128, C7 radar 191, C4 304).

The preview measures and proposes figures; no increase is assumed, and GPT's review grants none. Performance and retained-resource claims will name the tested environment.

## 9. Scope and estimate

| Stage | Contents | Estimate (Claude's, not measured) | Gate |
|---|---|---|---|
| D-0 (this, rev 2) | assessment, mockups, filing, R12 parked | done | GPT focused review → Chad |
| **D-1 proof** | fresh SIGNALS-only branch from main; host, both rails, viewer and phone order behind `?design=tiles` on the branch only; three hosted subjects (§6) with the five reviewed lifecycle adaptations **selectively ported** (not the paused programme, its records or routes) and s1pair adapted fresh; unported tiles go to the full page; focused lifecycle, route-exit and fault checks; measured retained resources for the three | 1–2 working sessions; a full run of the affected suites takes about 1.5 h (I'll warn first) | GPT preview review |
| D-2 complete preview | the remaining 11 subjects and the overview; lifecycle for about 18 more modules; full a11y and route tests; measured worst-case retention; proposed caps | 2–3 sessions | GPT review; Chad's budget decisions |
| D-3 RC and release | manifest, verifier, budgets; tiles become the default page, with `#all` kept | 1 session | GPT final review; **Chad's Approve line** |

## 10. Decisions for Chad (after GPT's focused review)

| ID | Decision | Recommendation |
|---|---|---|
| D1 | Layout: balanced two-rail desktop, intermediate narrowing, viewer-first phone with tiles below | yes (your 17 Dec direction) |
| D2 | Domain grouping with numbers kept; the 7 + 7 split | yes (GPT: grouping asserts no causality) |
| D3 | Compact tiles on desktop (time text always visible); invitations on phone | yes |
| D4 | Deliberate loading unchanged; static labels only (no data thumbnails) | yes |
| D5 | Leaving pauses with the playhead kept; stays paused on return; Stop still rewinds | yes (GPT agreed) |
| D6 | Phone view buttons under the picture | yes |
| D7 | No hash: welcome panel, no default subject, no fetch | yes |
| D8 | Up to 3 subjects as a provisional cap, finalised only from measured retained resources | yes |
| D9 | Selective port of the five reviewed adaptations onto a fresh SIGNALS-only branch; s1pair fresh; re-review and rerun | yes |
| D10 | First build step D-1 (three subjects, branch-only preview) | on your separate go after GPT |

## 11. Later: adapting the pattern to other pages (recorded intention only)

Chad's intention, recorded 17 Dec: **prove the pattern on SIGNALS first, then adapt what works page by page** (Moon, Sun, Timeline and possibly others).
- The transferable part is the pattern: subject selection, one main experience, accessible evidence, deliberate loading and a sound lifecycle contract. The viewer itself must suit each page (Timeline may need a wide timeline; Moon and Sun have their own controls).
- Each page would be its own assessed scope and decision.
- This record **does not resume Unified Workspace** (paused and preserved), does not approve changes to any other page, and builds no site-wide framework ahead of the SIGNALS proof.

## 12. Questions for GPT (focused)

1. The desktop tab order (viewer before rails) versus visual order (§5): acceptable with the jump and skip links, or is another structure needed?
2. Is 7 + 7 by domain the right balance, or should the rails split by tile height so their columns end level?
3. Is the per-view readout (temperature only in the thermal view) the right answer to R3, or should the NIR view also carry a short temperature line with its caveats?
4. The two-entry Ionosphere tile: clear enough, or should GloTEC be its own small tile that links to the Earth page?
5. D-1's same-tab full-page route for unported subjects: does Back into a flagged host need any restoration beyond the hash?

## 13. Records

- GPT brief (`53364fee…43ff`) and rev 1 review (`24ba2c3d…8e45`, evidence `56f9a35f…2cdb`) filed unchanged.
- Owner steering recorded: `reviews/2026-12-17-signals-design-owner-steering.md`.
- R12 **SIGNALS current feeds and bounded history** stays parked (`docs/RESEARCH-BACKLOG.md`).
- Tracked separately from the closed SIGNALS completion programme. C1 public stays carried as blocked.
