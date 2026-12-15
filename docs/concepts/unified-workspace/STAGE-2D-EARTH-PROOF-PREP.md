# Unified Workspace Stage 2.d — Earth Layers/card proof: preparation (before any Earth code)

**Go:** Chad, 15 Dec 2026: "Go with Stage 2.d's bounded Earth Layers/card proof only. Before coding, complete the desktop readiness check, width-matched runtime preservation contract, expected change list and affected-test matrix. Preserve existing data modules, freshness rules, credits, bare-Earth start, layer semantics and readings while layers are off. Extend expected-mode checks to both `/` and `/index.html`. Return the proof to GPT before shared-header or wider integration."
**Branch:** `uw-stage2d-earth`, from `6db20a99` (the Stage 2.c recheck GPT passed). The records-only corrections are at `8b76e6af`. The Earth page files (`index.html`, `app.js`, `layers.js`, `style.css`, `sources.html`) are byte-identical to `6db20a99` and to main for this preparation.
**Not in scope:** shared header, presets or persistence, a new attribution or disclosure decision, feed repair, hub/collector/Worker change, source acquisition, merge, deployment.

## 1. Desktop readiness check (live page, read-only)

Built-in browser pane on Chad's Mac. The viewport was **emulated at 1280 × 800** (dpr 2) on the public page, 15 Dec 2026 **03:53–03:54 UTC (05:53–05:54 SAST)**. Text and state only; nothing was switched on. This adds to the earlier phone-layout check (592 px, 02:51 UTC). It does not replace it, and neither is an assistive-technology pass.

| Item | Observed at 1280 px |
|---|---|
| Footer `#credits` | displayed (`display: block`), in the viewport (bottom band, y 640–800). The NSIDC and NASA GIBS links are visible, and the LANCE acknowledgement is present. The phone copy `.credits.m` is not displayed (`none`), as designed. |
| Imagery label `#imgdate` | long form visible: "Imagery: 13 Dec 2026 (NASA GIBS, VIIRS NOAA-21) — dated, not live · dark areas: low sunlight or no imagery; cause of gaps not established". The short phone form is hidden. |
| GIBS request | exactly one: `VIIRS_NOAA21_CorrectedReflectance_TrueColor`, `TIME=2026-12-13` (= now − 36 h, UTC date) |
| Sea-ice card | visible and in view. State "fresh copy". Source line "NSIDC Sea Ice Index · retrieved 46 min ago". Details closed. No citation text on the card. |
| Layers | none on at load (bare start) |
| `sources.html#seaice` | the anchor scrolls to the top of the viewport (scrollY 2819). Two visible table cells hold the full 2025 citation (Stafford, DOI `10.7265/a98x-0f50`). The Sources imagery rows say "VIIRS NOAA-21" and image date 2026-12-13. |

So the desktop shows source identity on the card, the full citation in Sources, and the footer credit, matching the phone finding. Attribution placement stays the open question.

## 2. Width-matched runtime preservation contract

`PRESERVATION-CONTRACT-EARTH.md` / `.json`, built by `phase1/uw/proof/earth-contract.py` from four released-page censuses (`phase1/uw/proof/earth-census.cjs`). The censuses ran at 1280, 1000 and 390 px on `/index.html`, and at 1280 px on `/`. Each walked the same 11 states:
- bare load;
- Layers panel open;
- earthquakes on from the panel;
- fires and ships on from their cards;
- buoys requested while the hub has none (unavailable: on, not drawn);
- day/night pressed and refused (no imagery in the test; the card says why);
- panel with layers on;
- Switch everything off;
- the sea-ice Details opened;
- a separate load with the earthquake and sea-ice feeds failing (HTTP 500);
- earthquakes switched on while their feed is failed (on, unknown, not drawn).

The hub is answered by `earth-fixtures.cjs`, in the hub shapes recorded by `freshness-wording-ui`. Snapshot and cells come from one build per page context, so the page's own pairing check pairs them.

**Contents:**
- **175 controls**, each with the states it is visible in at each width.
- **335 text blocks** (74 marked caveat K, 62 marked credit/source C), each with the states it is visible in at each width.
- **Per-state layer state:** switches on/busy, the Key's drawn list, every card's state word, the Layers label. These are identical across the three widths.
- **13 behaviour rows (EA-B1–B13):** bare start, one authority per layer, requested ≠ drawn, readings while off, reading-only products, freshness/withholding, switch-off-all, panel keyboard, lazy optional loads, imagery caveat, credits in place, selection/search/place, both routes.

**Route check:** `/` and `/index.html` are identical after clock normalisation (0 text and 0 control differences). Census page errors: 0 at every width.

**Not exercised by the census** (left to the existing suites in §4): globe-click record inspection, search, place view, the Sky zoom-out, orbital browsing, and optional-layer loads with data.

## 3. Expected change list (for the proof)

**Behaviour the proof adds, only at `index.html?uw=proof` or `/?uw=proof`:**
- **P1 — banner:** "Internal proof (Unified Workspace Stage 2.d)", with a link to the released page, placed at the top of the Layers panel and of the Readings sheet. No layout shift of the globe.
- **P2 — one state line per Layers-panel row.** It is read from the layer's existing authority: the card switch's `aria-checked` and `aria-busy`, the Key's drawn list (`ME.keyState().drawn`, the same tally the legend uses), and the card's own state word, quoted verbatim. The four states are: *Off*, *Loading*, *On the globe*, and *On — nothing drawn* (with the reason left to the card). For off layers that have a reading card, it adds "its reading stays on its card". The line is tied to the row by `aria-describedby`.
- **P3 — the same state line on each switchable card**, directly under its switch, so both entry points show the same state for the same layer.
- **P4 — "Show its card" per panel row.** It closes the panel, opens the Readings sheet if it is collapsed, scrolls to the card and focuses its heading. Nothing is switched, and no hash or history entry is added.
- **P5 — a "Readings only — no map layer" group at the end of the panel** for Kp, CO₂ and sea ice: each shows its card's state word and a "Show its card" button. **No switch** is added for them.
- **What stays the same:**
  - the existing rows, their order, groups, labels, mirroring and Switch-everything-off;
  - the panel's opening focus (first row) and Escape behaviour;
  - all card text, credits, Details, values and state words;
  - the bare start; the footer and its phone copy; the imagery label.
- **Writing rule:** the host writes only its own nodes (marked `data-uw`), presses nothing except through the existing row or switch, dispatches no synthetic page events, and calls no module function except the read-only `ME.keyState()` and `ME.layers.state()`.

**Files expected to change:**

| File | Change |
|---|---|
| `index.html` | **one** gate block before `</body>`. With the gate removed the file must be byte-identical to `6db20a99` (checked by `earth-confine.mjs`). |
| `uw-earth.js`, `uw-earth.css` | new proof host (SRI-pinned, cache keys stamped in `phase1/uw/expected-keys.json` with `page: index.html`) |
| `phase1/uw/proof/expect-mode.cjs` | rev 3: Earth on `/` and `/index.html`, per-page hosts, `UW_EXPECT_PAGES`, forcing suite-served bodies |
| `phase1/uw/proof/forced-proof-server.py` | Earth on `/` and `/index.html` |
| `phase1/uw/proof/expect-selftest/*` | 15 new rev 3 controls (27 in all) |
| `phase1/uw/proof/earth-*.{cjs,py,mjs}` | census, fixtures, contract, preserve check, confinement |
| `phase1/uw/proof/pins-faults.sh`, `animals-confine.mjs`, `moon-confine.mjs` | Earth rows; the later-stage file list |
| docs and evidence | this file, the contract, the proof report, the run receipts |

**Files that must not change** (checked byte-identical to `6db20a99`): `app.js`, `layers.js`, `style.css`, `sources.html`, every data/feature module the Earth page loads (`aircraft.js`, `arts.js`, `dustrgb.js`, `nightlights.js`, `oceanheat.js`, `soil.js`, `wind.js`, `sky.js`, `skyscene.js`, `craft.js`, `parkerdata.js`), `phase1/worker.js`, all other pages and their modules, the Moon and Animals proof hosts, and `REGISTER.md` after the records commit.

## 4. Affected-test matrix (curated before any long batch)

Static inventory (§4 of the readiness doc): 40 suites open the Earth page; 4 of them only as part of cross-page flows. The proof touches the Layers panel and the cards of switchable layers, so every Earth-primary suite can see its nodes. Below, "B" means run in both modes under expected mode rev 3: released (`UW_EXPECT=released`) and proof (`UW_EXPECT=proof`, `UW_FORCE_PROOF=1`), both with `UW_EXPECT_PAGES=earth`. The released run comes first, so baseline failures are kept apart from new ones.

| Tier | Suites | Why | Run |
|---|---|---|---|
| A — the proof's own surfaces | bare-earth-ui, layer-switches-ui, legend-active-ui, key-drawn-ui, ux-round1, mobile-pass, desktop-overflow | the Layers panel, switch semantics, Key/legend drawn state, structure, phone sheet, overflow | B |
| A — card state and wording | freshness-wording-ui, quakes-ships-status-ui, fire-status-ui, optional-layers-status-ui, status-notes-ui, fires-wording-ui, smoke-fixes | card state words, withheld/down lines, run notes (the proof adds a line under each switch) | B |
| B — layer features (modules unchanged; card gains the line) | drifters-ui, plastic-ui, night-lights-ui, wind-ui, dustrgb-ui, oceanheat-ui, soil-ui, orbital-browser, terminator-ui, terminator-behaviour, buoy-temp-ui, osmc-reliability-ui, nature-context-ui, kept-ui, arts-ui, backdrop-layer | lazy loads, limits, exclusions and failure states as released | B |
| C — untouched by the proof (no node added there) | search-ui, place-ui, sky-ui, sky-zoom-ui, sky-moon-texture-ui, cell-perf-ui | record inspection, search limits, place, Sky, cell drawing | B (cheap; shows no effect) |
| D — cross-page flows | animals-tab-ui, timeline-ui, timeline-mixed-assets, skycraft-ui | Earth is only a navigation target; no Earth assertion is about the panel or cards. animals-tab-ui is reused from the 2.c recheck (82/82 per mode), with no Earth change since. | not rerun; stated |

**Proof-specific checks (new):**
- `earth-preserve`: the proof census is compared with the released contract at 1280, 1000 and 390 px and on `/`. Every control, every text block and every per-state layer state must match. The host's own nodes are listed separately.
- The P1–P5 behaviour rows, including keyboard and focus return.
- Named faults: a state line read from the wrong source, a missing reading-only switch guard (a switch invented for Kp), the panel row's mirror broken, a card caveat hidden, focus not returned, a hash added, and P4 switching a layer.
- `earth-confine`: the files and gate rules above.
- Expected-mode self-test (27 controls) and the forced/hostless controls on the Earth suites.
- Cost: requests and bytes added on `?uw=proof`, and the requests and bytes on the released page (must be 0 added).

**Reuse, stated:** Moon and Animals receipts are not rerun. Their pages and hosts are unchanged on this branch (`moon-confine`/`animals-confine` check that), and expect-mode rev 3 keeps the rev 2 rules for them (the self-test keeps all 12 rev 2 controls).
