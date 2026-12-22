# Unified Workspace — Earth readiness (read-only, docs only)

**Go:** Chad, 15 Dec 2026: "go with Earth readiness read-only/docs-only: imagery/register mapping, runtime NSIDC credit check, preservation contract and test inventory. No Earth UI or shared-header code yet."
**Asked by:** GPT's Stage 2.c review (`reviews/2026-12-15-unified-workspace-stage2c-animals-review-gpt.md`), the Earth readiness section.
**Changed by this round:** nothing on the Earth page. No change to `index.html`, `app.js`, `layers.js`, `style.css`, `sources.html` or `REGISTER.md`. This is a document and one inventory file (`earth-test-inventory.json`).

## 1. Imagery and register mapping (NOAA-20 vs NOAA-21)

| Where | What it says | Source of truth? | Matches what the page requests? |
|---|---|---|---|
| `app.js:42` `IMG_LAYER` | `VIIRS_NOAA21_CorrectedReflectance_TrueColor`, sat `NOAA-21` (since 8 Nov 2026, main `3375e91`) | **yes**: the one place the backdrop is chosen | yes |
| Live page, 15 Dec 02:51 UTC, built-in browser, read-only | the only GIBS request is `LAYERS=VIIRS_NOAA21_CorrectedReflectance_TrueColor`; image label "Imagery 13 Dec / NOAA-21 · not live" | runtime | yes |
| `app.js:324` `SOURCE.gibs` credit | "Imagery: NASA GIBS, VIIRS ${IMG_LAYER.sat} true colour" → NOAA-21 at runtime (Sources table row seen live) | derived from `IMG_LAYER` | yes |
| `app.js:554` Imagery coverage row | "VIIRS ${IMG_LAYER.sat}… Fire detections use NOAA-20 separately" | derived | yes |
| `index.html:552–553` image label | "(NASA GIBS, VIIRS ${IMG_LAYER.sat})" | derived | yes |
| `animals-globe.js:17` | its own copy: `VIIRS_NOAA21_…`, `NOAA-21` ("= app.js IMG_DAY and IMG_LAYER") | duplicate constant | yes, today; a second place to change |
| `index.html:107` footer | "imagery NASA GIBS" + the LANCE acknowledgement; names no satellite | — | n/a |
| **`REGISTER.md:53` heading** | "NASA GIBS — WMS imagery (**VIIRS NOAA-20** true colour)" | register | **stale**: the body (line 65) records the 8 Nov switch to NOAA-21 but the heading and opening lines still describe NOAA-20 |
| **`CREDIT-MAP-CORRECTED.md` C05 heading** | copies the register heading ("VIIRS NOAA-20 true colour") | derived from the register | **stale** in the same way |
| `REGISTER.md:40` FIRMS, `index.html:131`, `index.html:386–391` night lights, `sources.html:142` | NOAA-20 | correct: fire detections and the Day/Night Band layer really are NOAA-20 | yes |
| `sources.html:363`, `REGISTER.md:738` Moon page Earth reference picture | NOAA-21, 22 Jun 2026 | correct | yes |

**Reconciliation (proposed, not applied):** retitle the REGISTER entry "NASA GIBS — WMS imagery (VIIRS true colour; NOAA-21 since 8 Nov 2026, NOAA-20 before)", keep its 7 Nov NOAA-20 measurements as history, and regenerate the credit map from it. Records only; no page text changes, because every served credit is derived from `IMG_LAYER` and already says NOAA-21. The duplicate constant in `animals-globe.js` is a known second edit point, recorded for Stage 3. It is not to be changed now.

## 2. NSIDC credit: runtime check (read-only, the public page, 15 Dec 2026 ~02:51 UTC)

Built-in browser, pane width 592 px (the phone layout). Text and state only; nothing was clicked except page navigation.

**Sea-ice card (`#card-seaice`, Earth page):**
- Visible: yes. State word "fresh copy". Observation line "daily extent for 2026-12-13 (~1 day latency)".
- Source line (visible): "NSIDC Sea Ice Index · retrieved 5.7 h ago". This is the **source identity and retrieval state**, not the citation.
- Details (closed by default): "Area with ≥15% ice concentration; two numbers, not a map layer; polar-cap imagery not shown." plus a "details" link to `sources.html#seaice`.
- Full citation on the card: **absent** (neither visible nor in the card's DOM). The card's only link is `sources.html#seaice`.
- Page footer NSIDC link (`https://nsidc.org/data/g02135`): the desktop footer is hidden at ≤720 px by design (`style.css:256`). The phone copy (`.credits.m`, cloned into the sheet by `index.html:547`) is displayed and holds the NSIDC link. The desktop width was **not** checked at runtime this round. Static reading: the footer is shown above 720 px.

**Sources page (`sources.html#seaice`):**
- The anchor resolves. The Sources table row "Sea ice · NSIDC · open (NOAA mirror); citation required as a condition of use" carries the **full 2025 citation**, visible: Fetterer … & Stafford, T. (2025) … G02135, Version 4 … https://doi.org/10.7265/a98x-0f50. It appears twice in visible table cells.
- Runtime `ME.SOURCE.seaice.credit` is the same 2025 form.

**So:** source identity + link on the card and in the footer; the full citation in SOURCE and the Sources table. This confirms GPT's static reading at runtime. **It is not a terms determination:** where NSIDC's citation must sit remains the open attribution-placement question (`REGISTER.md:6`).

**Register drift found (records only, not fixed):** `REGISTER.md:95` and `:101` still say the hub's carried citation (`worker.js`) is the older form and a hub change is pending. The repository's `phase1/worker.js:1215` now carries the 2025 form, and the page's credit is the 2025 form. Whether the **deployed** hub's snapshot carries it was not checked this round (no hub probe was asked for). Proposed: verify read-only from the snapshot when the register is next touched, then update those two lines.

## 3. Earth preservation contract (draft, static; to be completed by a runtime census before any Earth code)

This draft follows the Animals method, but from a static reading of `index.html` / `app.js` / `layers.js` only. The runtime census (states walked as a visitor, controls and visible text at 1280 / 1000 / 390, width-matched) is the **first act of the Earth proof stage, before coding**, exactly as for Animals (`PRESERVATION-CONTRACT-ANIMALS`). It was not run now because this round is docs-only.

**Static counts (index.html, outside scripts):** 163 interactive elements (60 links, 49 buttons, 23 details/summary pairs, 7 inputs, 1 select), 62 with an id.

### State: what must stay true
- **Bare-Earth start:** no layer drawn on load. The notes "The Earth is shown bare until you switch a layer on… your choices are not saved" (`#layers-note`) and the bare hint (`#bare-hint`, Layers button) stay. Spec §9 keeps this unless Chad chooses otherwise.
- **Readings without drawing:** the page has twelve cards (`card-usgs, -firms, -ships, -forest, -explore, -swpc, -co2, -seaice, -optional, -drifters, -plastic, -orb`). The reading cards among them report even when their map layer is off (spec §9.8). Which cards are readings and which are tools (`explore`, `optional`, `orb`) is confirmed by the runtime census, not assumed here. `CELL_ONLY_LAYERS` (forest, swpc, co2, seaice) are counts or indices only.
- **Requested / loading / available / drawn** stay distinct (spec §9.9). Example: the optional layers' "loading" state before data (`index.html:1642`, `:1668`).
- **No persistence:** layer choices are not saved; a deep link is the only carried state.

### Control: what must still be operable
- 16 layer switches, `role="switch"`: `tgl-usgs, -firms, -ships, -forest, -drifters, -plastic, -soil, -night, -oh, -dustrgb, -wind, -air, -airdots, -nl, -sky, -arts`. Mutual exclusions and resource limits as today (exact rules taken from the runtime census and the existing switch suites, not restated here).
- Search, place, map-record inspection and search limitations (spec §9.10), the Sky, orbital browser and terminator tools, the Layers panel open/close, the phone sheet.

### Meaning: wording that is evidence and must not be lost
- The freshness grade and its reason on every state word: `ME.freshness` gives adequate / partial / unknown, each with a measured `why` (no snapshot; source down; age over `stale_after_s`; FIRMS reset before 04:00 UTC; ships sample attempt).
- The tier line per layer (`ME.TIER`: observation / analysis / model), the coverage rows (`app.js` `add(...)`), the "not live" imagery label with its date and the dark-area caveat, the FIRMS "not yet" copy, and the comparison lines that say whose baseline and whose subtraction.

### Credit: where each credit appears now (placement kept until the placement question is decided)
- The ten card source lines: `m-usgs` USGS; `m-firms` NASA FIRMS · VIIRS NOAA-20; `m-ships` aisstream.io; `m-forest` Global Nature Watch · integrated alerts; `m-swpc` NOAA SWPC; `m-co2` NOAA GML · Mauna Loa; `m-seaice` NSIDC Sea Ice Index; `m-drifters` NOAA OSMC · GTS; `m-plastic` Oceaneye · published by NOAA NCEI; `m-arts` Met Open Access CSV.
- The footer (`#credits`, desktop) and its phone clone (`.credits.m`); the image label; `SOURCE.*` → Sources table; the per-layer "details" links to `sources.html#…`.
- For a Layers/card shared-state proof, **every credit line moves with its card unchanged**. The footer and its phone clone stay. Nothing moves into a hover or a closed disclosure that is not already there.

## 4. Existing suite inventory (Earth page)

Found by reading every `phase1/*.test.cjs` for a navigation to `/`, `/index.html` or a path variable (`earth-test-inventory.json`; heuristic, listed so it can be checked). **40 suites open the Earth page: 1,914 `ok(` rows and 108 named BREAK faults.** A further 19 only mention or link to it (Animals, Signals, Tides navigation and brand suites); they are not Earth suites.

| Suite | ok rows | BREAK faults | routes | widths |
|---|---:|---:|---:|---|
| animals-tab-ui | 196 | 2 | 5 | 390 / 700 / 800 / 1280 |
| arts-ui | 40 | 0 | 7 | 390 / 1280 |
| backdrop-layer | 19 | 0 | 4 | 1280 |
| bare-earth-ui | 36 | 7 | 4 | default |
| buoy-temp-ui | 23 | 3 | 5 | 390 / 1280 |
| cell-perf-ui | 31 | 6 | 5 | 1280 |
| desktop-overflow | 10 | 0 | 2 | default |
| drifters-ui | 25 | 0 | 5 | 390 / 1280 |
| dustrgb-ui | 61 | 0 | 6 | 160 / 390 / 1280 |
| fire-status-ui | 43 | 5 | 6 | 1280 |
| fires-wording-ui | 23 | 3 | 6 | 1280 |
| freshness-wording-ui | 54 | 10 | 7 | 1280 |
| kept-ui | 21 | 0 | 4 | 1280 |
| key-drawn-ui | 44 | 0 | 6 | 160 / 390 / 1280 |
| layer-switches-ui | 16 | 5 | 2 | default |
| legend-active-ui | 48 | 8 | 6 | 390 / 1280 |
| mobile-pass | 34 | 0 | 5 | 360 / 390 / 430 / 780 / 844 / 932 / 1280 |
| nature-context-ui | 83 | 15 | 1 | 360 / 1280 |
| night-lights-ui | 150 | 0 | 6 | 360 / 390 / 1280 |
| oceanheat-ui | 63 | 0 | 5 | 390 / 1280 |
| optional-layers-status-ui | 29 | 9 | 7 | 1280 |
| orbital-browser | 57 | 0 | 8 | 390 / 1280 |
| osmc-reliability-ui | 41 | 0 | 6 | 1280 |
| place-ui | 33 | 0 | 4 | 390 / 1280 |
| plastic-ui | 29 | 0 | 6 | 390 / 1280 |
| quakes-ships-status-ui | 25 | 3 | 6 | 1280 |
| search-ui | 110 | 4 | 5 | 390 / 1400 |
| sky-moon-texture-ui | 61 | 0 | 7 | 390 / 1280 |
| sky-ui | 44 | 0 | 7 | 390 / 1280 |
| sky-zoom-ui | 39 | 0 | 6 | 360 / 390 / 844 / 900 / 1280 |
| skycraft-ui | 62 | 0 | 6 | 1280 |
| smoke-fixes | 28 | 0 | 5 | 360 / 390 / 430 / 768 / 1024 / 1280 / 1440 |
| soil-ui | 50 | 13 | 1 | 360 / 1280 |
| status-notes-ui | 12 | 2 | 8 | 1280 |
| terminator-behaviour | 47 | 0 | 4 | 390 / 560 |
| terminator-ui | 18 | 0 | 4 | 820 |
| timeline-mixed-assets | 0 | 1 | 7 | default |
| timeline-ui | 95 | 12 | 4 | 390 / 1280 |
| ux-round1 | 24 | 0 | 2 | 1200 |
| wind-ui | 90 | 0 | 8 | 1280 |

Notes:
- `animals-tab-ui`, `timeline-ui`, `timeline-mixed-assets` and `skycraft-ui` open the Earth page as part of cross-page flows. They are counted, but their main subject is another page.
- Before an Earth proof, each suite needs the same treatment Moon and Animals got: run released and proof under `UW_EXPECT` rev 2. Adapt only rows whose premise is placement, never their tolerances. Pair each adaptation with a named BREAK.
- Expected cost: 40 suites. Expect the Moon/Animals pattern: most rows unaffected, placement premises concentrated in the switch, legend, mobile and overflow suites.

## 5. Expected change scope: a bounded Layers/card shared-state proof (for agreement, not started)

- **In:** a proof host `uw-earth.js/.css`, gated exactly like Moon and Animals (`?uw=proof` only, SRI, no effect on the released page). It would make the Layers panel and the reading cards share one visible state per layer: requested, loading, available, drawn, off but reading, with the existing words and grades. It would be proved at 1280 / 1000 / 390.
- **Out:** shared header code; any change to `app.js`/`layers.js` data paths, freshness rules, hub, collectors, Workers, providers; themes or presets (spec §9 says these are optional); the attribution-placement decision; the REGISTER edits proposed above, unless Chad asks for them as records.
- **Confinement:** `earth-confine.mjs` on the Animals model: released modules byte-identical; `index.html` minus the gate identical.

## 6. Freshness and availability rules retained unchanged
- `ME.freshness` grades and reasons as listed in §3. `stale_after_s` per snapshot (default 900 s). The `source_status` down/degraded wording.
- Imagery: `IMG_DAY` = now − 36 h (UTC date), labelled "not live" with its date and the dark-area caveat; the backdrop is the only direct source call.
- Optional layers fetch only when switched on; nothing is requested for them at page open.
- Kept-history statements (`ME.KEPT`, `HIST_LAYERS`) and the comparisons' "source-provided" vs "Mother Earth's subtraction" labels.

## Update, 15 Dec 2026 (after GPT's recheck review)
- The record reconciliations proposed in §1 and §2 are **applied, records only**: the REGISTER GIBS heading and coverage policy, the C05 credit-map row (md and json), and the NSIDC dated correction and current status, including GPT's independent read of the deployed `/snapshot/seaice` at 05:23 SAST. No page, hub or deployment change was made, and attribution placement stays open.
- GPT's qualifications: the runtime check above is **phone layout only**; the suite inventory is **static and heuristic**, not a run count. The desktop pass, the width-matched runtime contract and the curated test matrix are in `STAGE-2D-EARTH-PROOF-PREP.md`.
