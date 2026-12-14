# Unified Workspace & Usability — proposal, Checkpoint 2 (complete proposal rev 1, with Checkpoint 1 corrections)

> **Correction, 14 Dec 2026 (after GPT's CP2 review, REVISE):** read with `UW-PROPOSAL-CHECKPOINT-2-CORRECTIONS.md`, which governs where they differ. Withdrawn here: the "two-line export" and "21 loaders untouched" claims (§2, §4.1 → R1/R2); catch-all coverage as preservation evidence (→ R3); credit statuses (→ R4); "cold" measurement labels, the heap figure as all-viewers, combined maintenance rows and the imagery "previous day" row (§6, §7 → R5). D-10 Sky: Chad supports an additional entry into the existing zoom-out, preserving current behaviour.

Rev 1 · 14 Dec 2026 · Claude · **docs, measurements and labelled non-production mockups only.** Governing spec: `docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`. Branch `unified-workspace-proposal`. Supersedes Checkpoint 1's layouts and inventory where they differ (Checkpoint 1 stays as filed, with a dated correction note). **No implementation, functional preview build, acquisition, provider contact, collector/infrastructure change or deployment.** The build waits for GPT's review of this proposal, Chad's design decisions and his separate bounded build go.

GPT's Checkpoint 1 review (`reviews/2026-12-14-unified-workspace-cp1-review-gpt.md`, 13,775 B, `a71099b4…c428`; evidence zip `c15c9256…72b`) is filed unchanged. Its verdict: PASS for direction and a first inventory; REVISE before accepting layouts and preservation.

## 0. How R1–R4 and the small corrections are resolved
| Finding | Resolution | Where |
|---|---|---|
| **R1** narrow layouts put a long chooser between visual and reading; Sources at 1024 px; Tides wrapping; capability hidden by `.collapse` | Phone order is now **selector → visual → reading → (sheet)**: the full Choose list is a sheet opened from a one-line selector, shown in collapsed and **open** states (Earth, Moon, Animals, Signals). Nothing is hidden by `display:none`: every chooser action stays in the sheet or bar. Sources has its own two-column layout from 768 px (index beside the text) and a collapsed index on phones. Tides puts its controls **directly under the scene**, reading beside it; no wrapped labels or clipped buttons (render check: 0 clipped controls, 0 overflow at all 28 renders). Timeline's axis is now **full width** with lists and the selected entry below. The mockup label is a band above the page, not over content. | §3; `mockups/renders/` |
| **R2** existing off/compatibility/return behaviour | Animals has an explicit **None** (default) with the existing `select(null)` semantics. Moon's lighting is a conditional group: "As seen from Earth now" appears only while lit; both lock while a measured map is shown and the earlier lighting is restored on exit (Earth view not reopened). Apollo 11 site keeps its own image panel; laser-pass stepping kept. **Back to Earth** keeps its contextual `history.back()` return and the Sky stop/focus/`?t=` behaviour, and stays at the top of Moon and Sun. Signals secondary views keep their real dependencies (C7 needs the §1 host; C4 follows the §3 selection; C5/C6 independent with their own close). **Moon, Sun, Animals, Timeline and Earth "modes" become in-page section bars over pages that stay fully rendered**; only Signals gets a show/hide host. | §2, §4; inventory MO-03…MO-09, SU-07, AN-03, AN-10, EN-11, SG-04/06/09 |
| **R3** misleading mockup controls/labels | Sea ice, Kp and CO₂ appear only as readings ("Readings without a map"), never as switches. Each visual carries its own provenance label (live screenshot, local screenshot, ILLUSTRATION, PLACEHOLDER). The Sources text is labelled an **excerpt**. | §3 |
| **R4** anchor census ≠ functional evidence | The 108 references are now **classified** (static ids 96, script-created ids 7, dynamic `#journey=` routes 4, template 1) and **each was navigated** in a browser (local; external hosts blocked): 102 of 103 id targets rendered in view, 1 rendered below the fold (`timeline.html#e-pliny-ep-6-16-debate`, top 984 px at 900 px height); the 4 `#journey=` routes focused their switch with nothing switched on; the template is not navigable. `?t=` checked live once on Moon (exact sample opened). Sky's `history.state.skyReturn` round trip, Back/Forward and focus after the redesign remain **functional-suite tasks** (§9). | `linkcheck.json`, `CLASSIFIED-ROUTES.md` |
| Drift count | Six records commits from `d1dc4468` to `2142b685` (not five). | §1 |
| "887 controls" | 887 **recorded**, 643 **visible** at 1440 px. | §1 |
| `png/` holding JPGs | Rev 1 renders moved to `mockups/rev1/`; rev 2 renders are in `mockups/renders/` (JPEG). | — |
| Authority paths | Inventory authorities now cite exact paths where changed rows were edited; the remaining short forms are listed in §12 as an open tidy. | inventory |
| Decision impact | Every inventory row carries a `decisions` field; D rows are only those whose destination depends on an open choice. | inventory |

## 1. Baseline (corrected)
- Main `2142b685a5c3fefaf52021a29381bc327b33fb36`; branch point of this proposal. Six records-only commits after GPT's `d1dc4468`; 0 served paths changed (manifest `--check` equal 192 at `170cc8f8` and `d8fd242e`; GPT independently matched all 192 served files in the Mac mirror and found 0 manifest paths touched by `170cc8f8…d8fd242e`).
- In force: C6 manifest `8b74855d…fcb0` (192 paths), verifier `7871219b…3334`.
- Census: 887 recorded controls, 643 visible at 1440 px; every recorded control is assigned to an inventory entry by rule (`CONTROL-COVERAGE.md`: 887/887, 0 unassigned).
- Hub read-only, 14 Dec 05:33 UTC (`hub-status-readonly-2026-12-14.json`): collector 0.6.25; `down`: opensky-bbox (last 31 Oct), history:drifter-fixes (3 Dec), firms:recovery (03:45 UTC today); `degraded`: ships; OpenSky last ok 7 Dec (Chad's travel pause). These are observations, not diagnoses; no repair is proposed.

## 2. Architecture for the build (rev 3 §3, §17)
1. **Static multi-page site stays.** No framework, no global store, no single-application rewrite.
2. **One shared presentation layer**: a new stylesheet `workspace.css` (tokens under `--uw-`, components under `.uw-` classes only, no element-wide selectors), plus a small `workspace.js` for the page bar, the narrow-screen selector/sheet and focus handling. Every page loads both with SRI and cache pins.
3. **One real show/hide host: the Signals explorer.** Everything else uses **in-page section bars** (Moon: Surface | Spacecraft; Sun: Sun globe | Parker; Animals: Journeys | Corridor | Counts; Timeline: Deep time | Lists | What changed): the bar jumps to and marks the section in view; nothing is hidden, so no WebGL globe or chart is ever revealed at zero size, and Moon's in-page links between the globe and the spacecraft slider keep working.
4. **Earth "Sky" stays provisional (D-10):** the bar item would call the same existing entry as the two-clocks card's button (`#tgl-zoom` → skyscene). No new Sky lifecycle is introduced; its existing polling stop/start, `?t=` links, `history.state.skyReturn` and focus return are preserved exactly. If Chad does not take D-10, the card button stays the only entry.
5. **Existing module code is not rewritten.** Where the Signals host needs a component-level call that today exists only inside a `pagehide` or `visibilitychange` handler, the module gains a two-line export that calls that same existing code (§4.1). Scientific processing, validation, integrity pins and payload limits are untouched.

## 3. Layouts rev 2 (labelled non-production mockups)
`mockups/*.html` + `mock.css` (built by `mockups/build.py`); renders `mockups/renders/<page>-{desktop,intermediate,phone}.jpg` and chooser-open states `index-open`, `moon-open`, `animals-open`, `signals-open` at phone width. 28 renders; render check: 0 horizontal overflow and 0 clipped controls at every width.

| Width | Rule |
|---|---|
| ≥ 1280 px | Choose · Explore · Inspect columns where the page has a chooser; Tides: scene with controls directly under it, reading beside; Timeline: lanes bar, full-width axis, then lists and the selected entry side by side; Sources: index column beside the text. |
| 768–1279 px | Choose becomes a wrapped bar above the visual (all groups present); Inspect beside the visual (300 px); Sources keeps its two columns (230 px index). |
| < 768 px | Header keeps the seven tabs in one row plus **Sources** and **Menu** buttons (D-01: one action, with its own current-page state). Each page: one-line selector → visual → reading → disclosures. The selector opens the full chooser as a sheet (Close returns focus to the selector). Sources: collapsed index above the text. |

## 4. Lifecycle and state policies (rev 3 §17)
### 4.1 Signals explorer host
**Host interface (minimal):** `select(subject, {fromHistory})` shows one subject's section and hides the previous one; per viewer it calls `deactivate` on the outgoing and `reveal` on the incoming. These map to code that already exists in each module:
- `pause(reason)` for the four audio viewers (`signals-sound.js` §4, `signals-animals.js` §5, `signals-seismic.js` §6, `signals-gw.js` §12B): the existing `visibilitychange` pause (keeps position, sets "Paused…" text; e.g. signals-sound.js:290), exported with a subject-specific message. **Pause, not stop-and-rewind**; no automatic restart on return.
- `release()` for any viewer **still loading** when its subject is left: the existing `pagehide` release path (retire generation, clear view, state `idle`, "Open" offered again; e.g. signals-sound.js:291–296), exported unchanged. A late answer cannot commit (existing generation checks).
- `reveal()`: one redraw at the visible size through the module's existing draw path (the same function its `ResizeObserver` calls). **Engineering dependency:** each module's resize path must ignore a zero-size measurement; checked per module in Stage 2, before any viewer is hidden.

| Viewer (inventory) | Starts a request | Leaving during load | Audio / animation on leave | Retained when left ready | Released | Return | Focus | Failure |
|---|---|---|---|---|---|---|---|---|
| Overview C0 (SG-03) | Open | release | — | DOM | — | as left | subject heading | existing |
| §1 Landsat (SG-04) | Open | release | — | data + canvases | on release | redraw at size | heading | existing |
| C7 Sentinel-2C (SG-04) | Open, **only when §1 is ready** | release | — | follows §1 | released when §1 releases | follows §1 view/place | heading | existing |
| §2 spectra + C2 overlay (SG-05) | Open; overlay switch | release | — | data | on release | redraw | heading | existing (B5 withheld) |
| §3 swell (SG-06) | Open | release | — | data, selected record | on release | redraw, same record | heading | existing |
| C4 directions (SG-06) | its button, **reads §3 record** | release | — | data | own `close` | follows §3 record | heading | existing |
| §4 recording + C8 day (SG-07) | Open; view buttons | release | **pause**, position kept | data, audio element | on release | redraw; no autoplay | heading | existing |
| §5 calls (SG-08) | clip Play | release | **pause** (shared player) | decoded clips | on release | no autoplay | heading | existing |
| §6 seismic (SG-09) | Open | release | **pause** | data, audio | on release | redraw; no autoplay | heading | existing |
| C5, C6 (SG-09) | own Open | release | — (C6 no audio) | data | own `close` | reopen 3 requests (measured) | heading | existing |
| §7, §8 (+C3), §9 magnetic, §10 (SG-10…14) | Open; view buttons | release | — | data | on release | redraw | heading | existing |
| §9 ionosphere (SG-13) | Open | release | — | image | on release | as left | heading | existing; SANSA wording stays beside the image |
| §11 + C13, §12A (SG-15, 16) | Open | release | — | DOM/image | on release | redraw | heading | existing |
| §12B GW (SG-17) | Open; clips on first Play | release | **pause** | data, clips | on release | no autoplay | heading | existing |

**History (D-02, D-04):** a fresh visit with no address shows the Overview. `signals.html#<subject>` opens that subject (deep link wins). Each deliberate subject change is one `pushState` with the existing section id as the hash; repeating the current subject adds nothing; secondary views add nothing. Back/Forward re-select the subject from the address, move focus to its heading, and never restart audio. No-script and print show **All sections** (today's page).

**Retention bound:** all Signals viewers opened at once measured 8.9 MB JS heap with 16 canvases and 2 audio elements (live, 14 Dec); decoded data of all first opens totals about 2.3 MB. The proposal keeps ready viewers (no reload on return) and releases only in-flight loads; Stage 2 measures canvas/GPU memory and decides whether an upper bound (for example the six most recently used viewers) is needed.

### 4.2 Other pages (no hidden viewers)
| Page | State owner (existing) | Policy in the redesign |
|---|---|---|
| Earth now | `app.js` layer state; each layer's own loader; polling per product | Layers panel and reading-card switches operate the same state (duplicate-control test). Requested, loading, available and drawn stay distinct. No polling change. Sky: existing skyscene lifecycle and return (provisional D-10). Bare start kept (D-09). |
| Timeline | `timeline.js`: entry selection via `pushState`; axis window per history entry (`history.state.win`, saved on pagehide) | Unchanged. Section bar uses plain in-page links (no new history entries beyond today's fragment behaviour). |
| Moon | `moonglobe.js` camera/lighting; `moonsci.js` map coordinator (save → lock → restore); `craft.js` time and `?t=` | Unchanged semantics; Choose regroups the same controls (§3). Map textures follow existing behaviour (measured first-choice bytes: height 2.13 MB, temperature 2.85 MB, Mini-RF 1.49 MB, LROC 0.73 MB, LAMP 0.69 MB, LEND 0.50 MB). |
| Sun | `sunglobe.js`, `craft.js` | Unchanged; section bar only. |
| Tides | `tides.js` (rAF loop stops when idle and on `visibilitychange`) | Unchanged; layout only. |
| Animals | `animals-journey.js` (`select(null)`, abort, pagehide off, `#journey=` focus) | Unchanged semantics; None made visible; section bar for Corridor and Counts. |
| Sources | static | Grouped index; "Back to the viewer" links are ordinary links to the existing anchors. |

## 5. Dependency and risk map (rev 3 Appendix A on this baseline)
| Shared thing | Consumers | Risk | Treatment and proof |
|---|---|---|---|
| `style.css` (92 KB) | all 8 pages (cache query `202612311200`; Animals `…1300`) | a shared rule restyles viewer internals | new rules only in `workspace.css` under `.uw-`; `style.css` edits limited to removals proven unused; per-page visual diff and the page suites |
| `signals.html` inline loaders with SRI (21 pinned loaders) | Signals | host change breaks a pin or a loader | host added as a separate pinned file; loader lines untouched; `signals-nav` (3,886), `signals-ui`, per-section suites |
| Module ids (e.g. C8's `sdd-` after the `sx-` collision) | Signals | new host ids collide | host ids `uw-*`; `signals-c8-solar-ids`-style uniqueness check across the page |
| `pagehide` / `visibilitychange` handlers | 20 Signals modules, Animals, Tides, Timeline | host must not fake page events | host calls the exported `pause()`/`release()` only; a test fails if the host dispatches `pagehide`/`pageshow`/`visibilitychange` |
| History | Timeline (`pushState` + window), Sky (`skyReturn`), Signals (new), Animals (`#journey=`) | two owners fight over `history.state` | Signals writes only `{uwSubject}` and preserves other keys; Sky/Timeline code unchanged; round-trip tasks in §9 |
| Credits | every page; REGISTER says no source states a placement (line 6), except named wordings | a required credit moves into a disclosure | `CREDIT-MAP.md`: current placement kept unless the row allows a change; SANSA, OpenSky, LANCE, STAR, EUMETSAT wordings checked verbatim |
| Fonts | Google Fonts CSS (Barlow Condensed 500–700, IBM Plex Mono 400–500) | D-03 adds IBM Plex Sans | measure real font bytes and `document.fonts` load in Stage 2; budget §7 |
| Tests (96 suites in `phase1/`) | per page | layout/DOM assertions break legitimately | assertion-purpose/replacement register per changed check (rev 3 §21.1); historical gates stay on their pairs |

## 6. Time, coverage, cadence and maintenance inventory (rev 3 §8.1)
Columns: **evidence** · **time shown** · **source and update mechanism** · **expected cadence / freshness rule** · **fallback** · **state 14 Dec** (R = recorded in records; F = fresh read-only check today) · **maintenance / recheck**. Freshness thresholds are the hub's `stale_after_s` (F). No repair, polling or schedule change is implied.

| Product (page) | Evidence | Time shown | Source / mechanism | Cadence · freshness | Fallback | State 14 Dec | Maintenance |
|---|---|---|---|---|---|---|---|
| Earthquakes (Earth) | observed | last 24 h window, feed generated time | USGS 2.5_day GeoJSON via hub, 5 min | 5 min · stale 900 s | last snapshot | F: ok 05:30 UTC, 51 records | REGISTER USGS |
| Fire detections (Earth) | observed | today so far (UTC) | NASA FIRMS VIIRS NRT via hub | hub schedule (REGISTER FIRMS) · stale 2,400 s | last snapshot | F: firms ok 05:30; **firms:recovery down 03:45** | REGISTER FIRMS (LANCE wording) |
| Ships (Earth) | observed | 60 s AIS sample | aisstream.io via Mac collector → hub | ~30 min while the Mac is awake · stale 10,800 s | retained sample | F: **degraded** 05:27 (2,626 records) | mac-0.3.5; carried watch items |
| Forest disturbance (Earth) | observed | alert window | GFW integrated alerts via hub | sweep · stale 14,400 s | last snapshot | F: ok 05:11; page PARTIAL | REGISTER GFW (credit + API terms) |
| Kp (Earth, reading) | observed | 3-hourly index | NOAA SWPC via hub | polled 5 min (REGISTER notes 3-hourly product) · stale 7,200 s | fresh copy | F: ok 05:07 | REGISTER SWPC action note |
| CO₂ (Earth, reading) | observed | daily mean | NOAA GML via hub | stale 7,200 s | fresh copy | F: ok 05:07 | REGISTER GML |
| Sea ice (Earth, reading) | observed | daily extent vs 1981–2010 | NSIDC v4 via hub, 4×/day | source daily · stale 28,800 s | fresh copy | F: ok 03:07 | REGISTER NSIDC (citation gap noted 4 Nov) |
| Drifting buoys (Earth, optional) | observed | latest fixes | NOAA OSMC via hub | stale 14,400 s | last snapshot | F: drifters ok 05:07; **history:drifter-fixes down since 3 Dec** | osmc-reliability records |
| Microplastic (Earth, optional) | observed, dated | 2011–2024 samples | NOAA NCEI via hub, daily | source quarterly · stale 259,200 s | last snapshot | F: ok 13 Dec 21:07 | REGISTER NCEI |
| Organic-soil emissions (optional) | modelled | 2021–2024 average | Zenodo pinned (Glen et al. 2026) | static; Zenodo check monthly then quarterly | — | R | nature-context handover (monthly check due ~25 Dec) |
| Day/night (optional) | computed | now | computed in page | each minute | — | R | — |
| Ocean heat (optional) | analysed | 9 Nov 2026 snapshot | NOAA CRW pinned snapshot | dated; review cadence per release record | — | R | REGISTER CRW (STAR credit) |
| Dust RGB (optional) | observed | latest frame | EUMETSAT via hub | hub schedule (REGISTER EUMETSAT) | last frame | F: ok 13 Dec 18:07 | REGISTER EUMETSAT credit form |
| Wind by height (optional) | modelled | newest model field | NOAA GFS via hub, hourly check | GFS run every 6 h | last field | F: ok 05:07 with 0 records (meaning not established) | REGISTER GFS |
| Aircraft counts/positions (optional) | observed | newest snapshot | OpenSky via Mac collector, ≤10 req/day | ~10/day · stale 600 s | last snapshot | F: last ok 7 Dec (travel pause accepted); opensky-bbox down since 31 Oct | OpenSky terms §4(i) attribution |
| Night lights (optional) | observed | newest complete night | NASA GIBS | daily | — | R | REGISTER GIBS |
| Orbital objects (optional) | computed | element sets | Space-Track via hub | stale 28,800 s | last set | F: ok 03:42 (32,671 records) | REGISTER orbital |
| Two clocks / Sky (optional) | computed | daily Horizons values | pinned catalogue `sky-2026-11-R1` | dated | — | R | REGISTER Horizons |
| Met catalogue sample (optional) | catalogued | fixed snapshot | Met Open Access, pinned | static | — | R | REGISTER Met (CC0) |
| Imagery backdrop (Earth) | observed | previous day ("dated, not live") | NASA GIBS | daily | none | F: 12 Dec imagery shown on 14 Dec | REGISTER GIBS |
| Timeline catalogue (Timeline) | source statements | dated entries | hub catalogue route, pinned revision tl-2026-11-R4 | static revision | list without axis | R | quarterly re-check of finds (REGISTER) |
| Moon appearance and 6 measured maps, LROC site, LOLA pass, CRaTER | observed archive / looking view | archive periods as labelled | pinned PDS/SVS products in `assets/moon/` | static; recheck at each build and yearly (REGISTER per product) | per-viewer failure states | R | REGISTER PDS entries |
| LRO trajectory (Moon) | calculated | dated sample, `?t=` | pinned `craft-moon-2026-06-R1` | static | — | F: `?t=` exact sample opened | REGISTER SPICE/Horizons |
| Sun reference composite | observed, dated | 1 June 2012 | pinned AIA/STEREO | static | — | R | REGISTER JSOC/STEREO |
| Sun recent picture | observed | latest hourly | SDO HMI via hub (sunface) | hourly | last image | F: ok 05:07 | REGISTER SDO |
| Parker trajectory / data / WISPR | calculated / measured / observed | 22–27 Dec 2024; 24 Dec 2024 | pinned (skycraft via hub; COHOWeb; WISPR) | dated | — | F: skycraft ok 05:07 | REGISTER SPDF/WISPR |
| Tides model | computed | any chosen angle | in page; two pinned pictures | — | — | R | REGISTER Tides |
| Animal journeys ×4, corridor, census, IUCN card | observed / modelled / assessment | 2007–2014; corridor vintage; 1979–2019; edition 2026-2 | pinned datasets | static; IUCN every six months (next 3 Jun 2027) | per-viewer failure | R | REGISTER entries; ENQUIRIES-ANIMALS |
| Signals: 14 subjects + C2–C8, C13 | observed historical / reference / derived | each section's dated interval | pinned files in `assets/signals/` | static | per-viewer failure | F: first-open bytes measured (§7) | START-HERE §6.3 rechecks (EarthScope yearly; NOAA GOES **18 Dec** recheck; ScienceBase, ICASA, Zenodo yearly; SARAO, NRS/HMD before rebuild) |

**Presentation proposal from this inventory:** every reading or viewer shows (Level A) its evidence type and the time it represents; the inspector's "Evidence" panel shows retrieval time, expected cadence, freshness rule and the source's maintenance line (Level B/C). A regularly updated product and a fixed historical example are distinguished by the evidence chip and a cadence line ("updates about every 5 min" vs "fixed historical example, 6 Feb 2023").

## 7. Measurements and proposed budgets (rev 3 §21.2)
Live, read-only, browser pane, 14 Dec 05:20–05:45 UTC (`measurements-live-2026-12-14.json`; conditions there). Encoded = compressed body bytes (a cold transfer's payload); decoded = raw bytes. Cross-origin hosts (hub, unpkg, GIBS, Google Fonts) expose no sizes and are counted only.

| Page (same-origin, cold page) | Requests | Encoded | Decoded | + cross-origin requests |
|---|---|---|---|---|
| Earth now | 15 | 197,172 | 601,633 | hub 11, GIBS 1, unpkg 1, fonts 1 |
| Timeline | 4 | 61,942 | 243,672 | hub 1, fonts 1 |
| Moon | 16 | 1,034,704 | 1,269,452 | hub 1, unpkg 1, fonts 1 |
| Sun | 13 | 338,917 | 476,461 | hub 5, unpkg 1, fonts 1 |
| Tides | 9 | 1,409,301 | 1,527,063 | unpkg 1, fonts 1 |
| Animals | 21 | 105,405 | 334,310 | GIBS 1, unpkg 1, fonts 1 |
| Signals | 5 | 68,402 | 259,354 | fonts 1 |
| Sources | 4 | 154,785 | 464,189 | hub 8, fonts 1 |

First deliberate open (Signals, encoded/decoded): Overview 4,608/13,432; §1 261,080/279,157; C7 248,969/262,057; §2 15,269/44,596; §3 25,212/79,960; C4 74,446/208,202; §4 523,377/540,397; §6 148,447/199,845; C5 62,298/77,073; C6 28,034/42,447; §7 7,749/19,394; §8 8,447/23,493; §9 magnetic 20,156/52,135; ionosphere 22,068/25,445; §10 14,308/41,246; §11 5,465/13,199; C13 8,430/19,983; §12A 191,470/201,705; §12B 47,279/73,378. Warm reopen: C5 3 requests 59,201 decoded; C6 3 requests 26,568 (both equal to their release records). Moon and Animals first-choice bytes in §4.2 and the JSON. Not measured: §5 clips, C8, C3, C2, audio playback, Earth layer payloads (cross-origin), canvas/GPU memory.

**Proposed budgets (against this baseline; existing per-feature caps stay historical and unchanged):**
| Item | Budget | Measured how |
|---|---|---|
| Shared `workspace.css` + `workspace.js` | ≤ 18,000 B encoded together, ≤ 60,000 B decoded; 2 requests per page | Resource Timing, cold |
| Page HTML growth per page | ≤ 6,000 B decoded (Sources ≤ 10,000 B for the grouped index) | file size diff |
| IBM Plex Sans (D-03) | ≤ 2 font files, ≤ 60,000 B encoded; loaded with `display=swap`; verified with `document.fonts` | Resource Timing + `document.fonts.check` |
| Signals page cold load | no additional data requests; Overview content still lazily opened | request count = baseline + 2 |
| Signals subject switch to a ready viewer | 0 requests; redraw ≤ 100 ms (indicative, foreground Chrome, named machine) | Performance marks |
| Returning to a released viewer | equals today's first open (table above) | Resource Timing |
| Hidden subjects | 0 running timers/rAF loops, 0 playing media | host inventory check |
| Moon/Sun/Animals/Timeline/Tides | no new requests; section bar adds no listeners per scroll beyond one IntersectionObserver | listener count |

## 8. Implementation order (after the build go)
1. **Stage 2 proofs (internal checkpoints, reviewed before spreading):**
   a. Signals host with four real cases: §4 audio (pause on leave, no restart), §3 → C4 dependency, §1 → C7 dependency, and deep links/history (`#ionosphere`, Back/Forward).
   b. Moon Choose regrouping over the existing coordinator (lighting lock/restore, Earth view not reopened).
   c. Animals None with `select(null)` semantics.
   d. Earth Layers panel + reading-card switch on one state.
2. Shared shell (`workspace.css/js`, header with Sources, page bar, selector/sheet) on Tides first (least change), then Sun, Moon, Animals, Timeline, Earth now.
3. Signals explorer across all 14 subjects + Overview; All sections mode.
4. Sources & Details grouped index and back-to-viewer links.
5. Whole-candidate checks, measurements against §7, manifest/verifier regeneration, SRI/cache pins on every page that loads a changed shared file.

## 9. Acceptance tasks and deliberate faults (rev 3 §21)
**One task per page (functional, real browser):**
- Earth now (current product): switch Earthquakes on from the Layers panel → it is drawn → its card shows the same state and the card switch agrees; switch off from the card → legend drops it; Readings keep Kp/CO₂/Sea ice with no switch.
- Timeline (historical): select End-Cretaceous on the axis → inspector shows its age type and qualification → Evidence link reaches its sources → Back restores the previous entry and axis window.
- Moon (archive + calculated): Lit as now on → choose Height → lighting off and locked, legend and centre readout shown → back to Appearance → lighting restored, Earth view not reopened; `moon.html?t=2026-06-10T12:00:00Z` opens that sample.
- Sun (dated reference vs recent): switch picture → heading and evidence change ("not the Sun now" only on the reference); Parker gap label exact.
- Tides (model): drag Moon to 90° → reading changes; banner always visible.
- Animals (historical record): open → None; choose zebra → replay; choose None → request aborted/replay stopped/objects cleared; `animals.html#journey=zebra-botswana-Z3866` focuses the switch with nothing on.
- Signals (historical + reference): fresh visit shows Overview; `#ionosphere` opens 9b with the SANSA wording beside the image; play §4 → choose §3 → audio paused, position kept → Back → §4 shown, still paused; open §3, select a record, open C4 → C4 follows the record; choose §1 before it is ready → C7 unavailable until ready.
- Sources: grouped index reaches every existing anchor; "Back to the viewer" returns to the subject; Find and print cover everything; no-script shows all.
- Sky round trip (Earth ↔ Moon/Sun): stop B → Explore the Moon → Back to Earth → stop B restored and the Moon link focused.

**Deliberate faults that must each fail their intended check:** stale result replaces a new selection; outgoing audio keeps playing; hidden viewer revealed at zero size; host dispatches `pagehide`; direct link lands on a hidden subject; a Level A statement from `STATEMENT-MAP.md` missing at 390 px; a required wording (SANSA, LANCE, OpenSky, STAR, EUMETSAT) altered; card switch and panel switch disagree; Moon map leaves lighting unlocked; Animals None leaves a request running; duplicate listeners after 10 subject cycles.

**Preservation evidence:** `CONTROL-COVERAGE.md` (887/887 assigned), `STATEMENT-MAP.md` (205 qualification statements from the served HTML, each with its inventory row and Level A rule), `CREDIT-MAP.md` (91 REGISTER entries; 8 with stated wording or placement), the inventory's per-row proofs, and the existing suites with an assertion-purpose/replacement register.

## 10. Browser and device matrix (rev 3 §21.3)
| Layer | Environment | Who |
|---|---|---|
| Automated | Headless Chromium (cloud) at 1440/1024/390 and 200 % text; keyboard paths; fault controls | Claude |
| Real desktop | Chrome on Chad's MacBook (foreground, extension); built-in browser pane | Claude |
| Real desktop, second engine | Safari on the MacBook | Chad at the device (V1) |
| Physical phone | iPhone Safari (Chad's iPhone Air) | Chad at the device (V1) |
| Back/Forward restore (real bfcache) | Chrome and Safari, real navigation | Chad + Claude (V3) |
| Assistive technology | VoiceOver on macOS and iOS | Chad at the device (V2) |
Every unavailable environment stays a named carried limitation, not a pass.

## 11. Convention for future features (rev 3 §22)
A new feature joins Mother Earth by declaring, in its spec: the page and section bar (or Signals subject) where it is discovered; its Choose controls with their semantics (switch, radio with None where off is allowed, subject); its Explore visual and Inspect fields (value, units, time represented, place, evidence type, Level A qualification); its time/cadence/freshness/maintenance row for §6's inventory; its credit row with placement requirements; its lifecycle row (§4.1 columns) and, if it lives in the Signals host, its `pause`/`release`/`reveal` exports; its first-open and reopen bytes; and its acceptance task. A new primary tab is not added; new subjects join an existing page's chooser or the Signals families.

## 12. Decisions
**Chad (14 Dec 2026), as relayed:** "I support visible Sources navigation, subject history without audio restart, sans for prose, Overview on an unaddressed Signals visit, one Sources document, keeping Back to Earth, and no new remembered presets. Apply GPT's qualifications. Phone credit disclosure stays conditional on source terms; Sky as a page mode stays provisional until its lifecycle and return behaviour are specified."

| ID | State | Qualifications applied |
|---|---|---|
| D-01 Sources in header | supported | one action on phones with its own current-page state (§3) |
| D-02 Signals history | supported | deep links first; deduplicated; secondary views add no history; focus to heading; no audio restart (§4.1) |
| D-03 Sans for prose | supported | real faces and loading verified; cost within §7 budget |
| D-04 Overview first | supported | only on an unaddressed visit; Overview still opened deliberately (no auto-fetch of viewers) |
| D-05 Phone credit disclosure | conditional | current visible placement kept until each source's row in `CREDIT-MAP.md` allows a change |
| D-06 One Sources document | supported | Find, print, no-script and anchors kept; intermediate layout in §3 |
| D-07 Back to Earth | supported (preservation) | contextual return, `?t=` and focus preserved (MO-09, SU-07) |
| D-09 No remembered presets | supported | existing browser/history restoration and Sky return unaffected |
| D-10 Sky page mode | provisional | §2 item 4 specifies it as an alias of the existing entry; Chad's decision once GPT has reviewed that specification |

**Still open for Chad:** D-10 (after review). No other owner decision is needed for the proposal; engineering choices above are Claude/GPT's.

**Open items carried (not blocking the review):** the original independent UX review is still not located; Earth layer payloads (cross-origin) and canvas/GPU memory unmeasured; zero-size resize guards to be checked per Signals module; authority short forms in untouched inventory rows to be expanded to exact paths; untested devices V1–V3.

## 13. Programme record (continuity)
| Item | Value |
|---|---|
| Governing spec | rev 3 (`563c8aef…819c`); revs 1–2 historical |
| Baseline | main `2142b685`; C6 pins `8b74855d…` / `7871219b…` |
| Proposal head | branch `unified-workspace-proposal` (this commit; reported in the reply and STATUS) |
| Known-good checkpoint | Checkpoint 1 head `d5065941` (docs only); production unchanged on C6 |
| Reviews | GPT CP1 review filed unchanged (REVISE; direction PASS) |
| Decisions | §12 |
| Inventory coverage | 93 capability rows; 887/887 controls assigned; 205 statements mapped; 91 REGISTER credit rows |
| Tests actually run | local census and direct-link navigation (108 refs, classified); live read-only measurements and hub status; mockup render checks (28 renders, 0 overflow, 0 clipped). No site suites run (no site code changed). |
| Open findings | §12 open items |
| Next review boundary | GPT review of this Checkpoint 2; then Chad's D-10 and his bounded build go for Stage 2 |
