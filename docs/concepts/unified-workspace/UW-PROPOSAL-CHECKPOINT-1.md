# Unified Workspace & Usability — proposal, Checkpoint 1 (baseline, inventory, layouts)

> **Correction note, 14 Dec 2026 (after GPT's Checkpoint 1 review, `reviews/2026-12-14-unified-workspace-cp1-review-gpt.md`; this document's body is unchanged).** Superseded for layouts, inventory and lifecycle by `UW-PROPOSAL-CHECKPOINT-2.md`. Corrections: the drift row lists **six** records commits, not five; "887 controls" means 887 **recorded** (643 visible at 1440 px); the claim that "108/108 resolve" was a reference census, not a navigation check — the classified navigation results are in `CLASSIFIED-ROUTES.md`; rev 1 renders moved to `mockups/rev1/` (they are JPEG files).


Rev 1 · 14 Dec 2026 · Claude · **docs and labelled non-production mockups only.** Governing spec: `docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md` (rev 3; revs 1–2 preserved as historical input). Branch `unified-workspace-proposal`. Nothing here is implemented, built into the site, deployed, acquired or sent. Implementation waits for GPT's proposal review, Chad's design decisions and his separate bounded build go.

**What this checkpoint is for (rev 3 §20 Stage 1):** an early, concrete review of (1) the verified baseline, (2) the capability and meaning inventory with each item's proposed destination, and (3) reviewable layouts for all eight pages at desktop, intermediate and phone widths. **Checkpoint 2** (§9 below) completes the proposal: per-viewer lifecycle/state policies, the dependency and risk map, the time/coverage/cadence/maintenance inventory, measured budgets, implementation order, acceptance tasks, the browser/device matrix and the future-feature convention.

## 1. Verified baseline (rev 3 §19.1)
| Item | Value | How established |
|---|---|---|
| Remote main | `2142b685a5c3fefaf52021a29381bc327b33fb36` at this checkpoint's branch point | `git ls-remote`, 14 Dec |
| Last page release | SIGNALS C6, merge `bf914a9122a17410026fe74e795a82cbe5584553` (13 Dec, Pages #1428) | release record |
| Drift since GPT's reference `d1dc4468` | Five records-only commits: `170cc8f8` (C6 handover access wording), `0a9c39be`, `53af67e4`, `53cfeaa8`, `d8fd242e` (programme selection, spec revs filed, pointers), `2142b685` (rev 1 original and GPT's reconciliation filed). **0 served paths changed** | manifest `--check` on clean exports of `170cc8f8` and `d8fd242e`: "equal: 192 paths"; GPT's independent REST comparison `170cc8f8...d8fd242e` (0 manifest paths touched) |
| In-force served manifest | `reviews/evidence/2026-12-13-signals-c6-rc-manifest.json`, 192 paths, 31,825 B, `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0` | sha256 in clone |
| Pinned verifier | `reviews/evidence/2026-12-13-signals-c6-rc-live-verify.js`, 24,211 B, `7871219be381a5cde340fe97724785f92ac91f94fe4fbad9d48536de45b03334` | sha256 in clone |
| Hub | Record: 0.6.25 (`phase1/DEPLOYED-HUB.json`, read back 24 Nov). **Fresh read-only check** 14 Dec 05:09 UTC (07:09 SAST) from the browser pane: `/status` HTTP 200, `collector_version` 0.6.25. Jobs reported `down`: opensky-bbox, history:drifter-fixes, firms:recovery; `degraded`: ships; all others ok | `/status` GET, no change |
| Live Earth now states | 14 Dec 04:58 UTC: Earthquakes CURRENT (51 M2.5+ last 24 h), Fire CURRENT, Ships DEGRADED, Forest PARTIAL, Aircraft OPTIONAL, Kp/CO₂/Sea ice FRESH COPY, optional layers OFF | live page read in the browser pane (read only) |
| C1 | Protected private preview, unchanged; **not** in the inventory or the redesign scope (rev 3 §3, §15) | START-HERE §2 |
| Parked/unique branches | 11 (O3, O8, O9); none merged or inventoried | START-HERE §6.1 |
| Tests carried (not rerun for this docs stage) | handover §7 expected results on main; carried `kept-ui`, `signals-magnetic-ui` (private file), swelldir screenshot write; untested V1–V4 (Safari/iPhone, VoiceOver, real bfcache, slow networks) | handover; START-HERE §6.3 |

**Environment limits for the local measurements below (GPT reconciliation, 14 Dec):** the cloud workspace cannot reach the hub (`*.workers.dev`), NASA GIBS or Google Fonts. Locally, Earth now shows "no snapshot yet", the Timeline axis shows its unavailable fallback and the Animals backdrop shows its fallback. **These are environment limitations, not production defects.** Live states above were read separately, read-only, in the browser pane.

## 2. Baseline census of the eight pages (local, 14 Dec)
Headless Chromium (SwiftShader WebGL), local `http.server` on `2142b685`, globe.gl 2.45.0 served from the npm package for `unpkg.com`, fonts and every other external host blocked. **Bytes are raw response bodies (no compression), cold page load only, with blocked requests excluded; they are not transfer sizes and not representative of a full live load.** First deliberate viewer open and warm return are measured at Checkpoint 2.

| Page | Requests | Raw bytes | Page height 1440 / 1024 / 390 px | Visible controls 1440 / 390 | Controls < 24 px at 390 (excl. links) | Horizontal overflow |
|---|---|---|---|---|---|---|
| Earth now | 17 | 2,375,876 | 900 (viewport-locked) / 4,605 / 844 + sheet | 100 / 99 | 10 | 0 |
| Timeline | 5 | 243,668 | 3,110 / 3,163 / 5,076 | 28 / 28 (axis unavailable locally) | 0 | 0 |
| Moon | 18 | 3,043,695 | 6,024 / 6,024 / 11,626 | 47 / 47 | 2 | 0 |
| Sun | 15 | 2,250,704 | 4,910 / 4,910 / 6,974 | 27 / 27 | 3 | 0 |
| Tides | 11 | 3,301,306 | 1,441 / 1,364 / 2,276 | 30 / 30 | 3 | 0 |
| Animals | 24 | 2,235,433 | 15,245 / 15,679 / 27,670 | 66 / 67 | 0 | 0 |
| Signals | 6 | 259,350 | 15,792 / 16,044 / 28,318 | 130 / 130 | 0 | 0 |
| Sources & Details | 5 | 464,185 | 117,378 / 117,378 / 217,328 | 215 / 215 | 0 | 0 |

Direct links: **108** distinct `page#anchor` references found in the pages' links and scripts; **108/108** resolve in the rendered pages (`anchor-map.json`). Screenshots of every page at the three widths (viewport and full page) are in the evidence folder.

**Observations that shape the design (from the census and screenshots, not new defects):**
- Earth now is a viewport-locked control room at desktop but a 4,605 px scroll at 1024 px; the layer switches exist twice (reading cards and the Layers panel: 17 + 17), and reading cards fill both side columns.
- Moon, Sun, Animals and Signals put the visual, its controls and its explanation in one long column: on Moon the camera buttons sit under the globe and seven map/overlay controls follow long paragraphs; Animals repeats each journey's study text in a second section at the bottom (15,245 px).
- Signals is one 15,792 px document with a 13-link catalogue; §9 holds two subjects (magnetic field, ionosphere) under one link.
- Sources & Details is one 117,378 px document with a 40-link inline index; rev 3 §16 wants grouped navigation and routes back to viewers.
- Tides already has the target shape (visual, controls and reading together) and is the reference pattern.

## 3. The proposed shared workspace (rev 3 §5–§7)
**Identity unchanged:** day-and-night mark, wordmark, dark palette and layer colours, Barlow Condensed headings and IBM Plex Mono data (tokens copied from `style.css :root`; new tokens only under a `--uw-` prefix).

**Shell (every page):**
1. Header — mark, wordmark, page purpose line, the seven page tabs, a visible **Sources** entry (D-01), the clock labelled **"now · UTC"** so it is never read as the time of a visual (rev 3 §8), Menu on narrow screens.
2. Page bar — title, one plain sentence on what can be explored, page **modes** where a page has distinct tasks (Earth: Globe | Sky; Moon: Surface | Spacecraft; Sun: Sun globe | Parker case study; Animals: Journeys | Corridor | Counts & assessment; Signals: Explorer | All sections; Timeline: Deep time | List | What changed; Sources: Grouped | Whole page).
3. Page-level qualification banner where one applies to everything (Animals "Dated archive…", Tides "Idealised model… Not a tide prediction").
4. Workspace — **Choose | Explore | Inspect**, each labelled. Choose uses the right control semantics: independent **switches** for layers and overlays, **radio groups** for mutually exclusive maps/pictures/journeys, a **subject list** for Signals. Explore holds the visual with its date/evidence chip, legend of what is actually drawn and its camera/playback controls. Inspect holds the selected value, units, observation/validity time, place/scope, evidence type, the essential qualification (Level A), an "Understand" disclosure (Level B) and an "Evidence →" link to the exact Sources anchor (Level C).
5. Credits stay with the visual they belong to.

**Responsive rules (shown in the mockups):**
- **Desktop ≥ 1280 px:** three columns (Choose 272 px · Explore · Inspect 340 px). Timeline keeps its full-width axis; Sources uses two columns.
- **Intermediate 768–1279 px:** Choose becomes a wrapped bar above the visual; Inspect stays beside the visual (300 px).
- **Phone < 768 px:** a one-line **selector** above the visual ("Subject: 3 · Ocean swell ▾", "Layers · 1 on ▾"), then the visual, then Inspect; the full Choose list opens as a sheet. The header tabs stay visible as a compact row; Sources moves into the Menu.

**Information levels (rev 3 §7):** every inventory row names its level. Essential qualifications never move into a disclosure; required acknowledgements stay where their terms require (for example SANSA's exact wording beside the ionogram).

## 4. Page layouts (labelled non-production mockups)
Each mockup is static HTML with a fixed **"LAYOUT MOCKUP · NON-PRODUCTION · NOT FUNCTIONAL"** label; visuals are screenshots of the released site (Earth globe from the live page in the browser pane; others from the local baseline), and every text is taken from the released pages. No scientific value is invented (the Moon inspector shows where the existing readout would appear). 24 renders: `mockups/png/<page>-{desktop,intermediate,phone}.jpg`; sources `mockups/*.html` + `mock.css`.

| Page | Choose | Explore | Inspect | Notable moves |
|---|---|---|---|---|
| Earth now | Layers in themes (Hazards & events · Ocean & ice · Air & space · Human activity · Land & context · Find), each with its state word | Globe, imagery date chip, "Drawn now" legend, zoom note, credits strip | Readings tab (cards grouped, state, evidence, window, retrieval) and Selected item tab | One layer state, two entry points (EN-02/03); Sky zoom-out becomes a page mode (D-10) |
| Timeline | Lanes (four) and Jump to entry | Full-width axis with older/newer/whole-timeline stepping | Selected entry (age type, uncertainty, statement type, qualification, sources) | The three compact lists stay under the axis with unchanged anchors |
| Moon | **Surface map (one at a time)** radio group; Overlays & sites switches | Globe, active-map label, legend, camera buttons beside it | Reading at the centre with units, date range, evidence and qualification | Surface \| Spacecraft modes (MO-06); camera controls next to the globe |
| Sun | Picture radio (reference 1 June 2012 \| recent); spacecraft overlay | Globe with "Reference composite — not the Sun now" | This picture (date, evidence, false colour) | Parker becomes a dated case-study mode (SU-04–06) |
| Tides | Moon position, presets, pull, view, Play | Model scene (unchanged) | Cross-section reading | Banner kept; least change of all pages |
| Animals | One journey at a time (radio) grouped Land/Sea/Air | Globe + replay bar directly under it | Selected fix and study (left-out fixes, uncertainty) | Three content kinds as three modes; the long duplicate journeys section becomes each journey's Study disclosure, anchors kept (AN-10) |
| Signals | **14 subjects** in families + Overview; 9a Magnetic field and 9b Ionosphere separate; 12A and 12B separate | Selected subject: full title, evidence strip, secondary-view tabs (e.g. Wave energy \| Wave directions · C4), viewer, credit | Selected record (computed values marked, place, evidence, qualification, tables, Evidence →) | "All sections" mode = today's long page kept for no-script, print and Find (SG-21) |
| Sources & Details | Grouped index (Status · Timeline · How we know · Earth now layers · Moon · Sun · Tides · Animals · Signals), sticky on desktop | One entry at a time in reading width, unchanged text | — | "← Back to the viewer" on each entry; one document kept (D-06) |

## 5. Capability and meaning inventory (rev 3 §19.2)
`UW-INVENTORY.md` (tables) and `inventory.json`: **89 entries** across the shared shell and all eight pages, each with a stable ID, current location (real control IDs and anchors from the census), proposed destination, level, authority, state/lifecycle note, preservation proof and disposition. Dispositions: **P 44** preserved (presentation move), **F 23** frontend behaviour/interface change to be specified and tested, **K 18** kept exactly as is, **D 4** depend on Chad's decision. No capability, qualification, credit or anchor is proposed for removal.

The census gives the completeness base the inventory is checked against at Checkpoint 2: all 887 rendered controls (desktop), all ids, 26 Signals disclosures, 108 anchors. Checkpoint 1's inventory is at capability level; Checkpoint 2 adds the statement-level map (every Level A qualification string and every REGISTER-required credit, per page) and the control-by-control coverage check.

## 6. Genuine owner decisions surfaced so far (Chad; recommendations given)
| ID | Decision | Options | Recommendation |
|---|---|---|---|
| D-01 | Sources & Details in the header | visible "Sources" entry beside the tabs · Menu only (today) | Visible entry: the evidence centre is part of the product's promise |
| D-02 | Signals Back/Forward | each subject choice is a history step · selection replaces the address (Back leaves the page) | History step per deliberate selection; audio never restarts on Back |
| D-03 | Reading face for long explanations | IBM Plex Mono everywhere (today) · IBM Plex Sans for paragraphs, Mono kept for numbers, labels and data | Plex Sans for paragraphs (one more font file, measured at Checkpoint 2) |
| D-04 | What Signals opens on | Overview · subject 1 · last subject visited | Overview |
| D-05 | Earth now credits on phones | full strip under the globe · "Credits" disclosure directly under the globe | Disclosure, only where REGISTER terms allow (checked per source at Checkpoint 2) |
| D-06 | Sources & Details structure | one document with grouped navigation · split into per-page documents | One document (Find, print, anchors) |
| D-07 | "Back to Earth" on Moon and Sun | keep · drop (tabs cover it) | Keep inside the Spacecraft mode as the end of the sky zoom-out route |
| D-09 | Remembering layers or presets | none in the first build · remember last selection | None in the first build |
| D-10 | Earth now Sky zoom-out | page mode "Sky: Earth · Moon · Sun" · stays inside the two-clocks card | Page mode (the card keeps its button) |

(D-08 retired: the single-journey rule is current behaviour and stays.)

## 7. Scope guards kept
- No new subjects, datasets, collectors, schedules, polling or infrastructure; C1 and the paused radar are excluded; no parked branch is inventoried or merged.
- No framework, single-application rewrite or global state store: the static multi-page site stays; each module keeps its own state; the new shell only hosts and operates it (rev 3 §3).
- Mockups are layout illustrations only and claim nothing about functional integration (rev 3 §20).

## 8. Questions for GPT at this checkpoint
1. Does the inventory's granularity and destination vocabulary (zone + level + disposition) satisfy §19.2 as a basis, with the statement-level map added at Checkpoint 2?
2. Are the control semantics right where the mockups change them (Moon surface maps and Animals journeys as radio groups; Signals subjects as a list with history)?
3. Any capability, qualification or credit you see missing from the inventory or misplaced in a layout?
4. Are D-01…D-10 the right owner decisions, or is any of them Claude's to settle?

## 9. Checkpoint 2 (next; still proposal stage)
- **Lifecycle and state policy** table per viewer (rev 3 §17): every Signals viewer (14 subjects + overview + secondary views), Earth globe and optional layers, Moon maps/overlays/spacecraft, Sun pictures/Parker, Tides scene, Animals replay/corridor/census, Timeline axis — from reading each module's existing open/close/pagehide code, with the minimal host interface (`activate`, `deactivate`, `resize`, `pauseMedia`, `release`, `readSelection`).
- **Dependency and risk map** (shared CSS consumers, module hosts, ids, history/anchors, credits) with Appendix A risks characterised on this baseline.
- **Time, coverage, cadence and maintenance inventory** for every existing product (source, update mechanism and cadence, freshness rule, fallback, recorded vs freshly checked state, recheck dates), using `/status` read-only and REGISTER.
- **Measurements** in the browser pane and Chrome (named conditions): cold page with transfer and decoded bytes, first deliberate viewer open, warm return, repeated switching; budgets proposed against them.
- **Implementation order**, acceptance tasks per page (including one current/regularly updated and one historical/model example), the browser/device matrix (automated vs real device vs assistive technology), statement-level preservation map and control coverage check, the future-feature convention (rev 3 §22), and the updated decisions list.

Evidence for this checkpoint: `reviews/evidence/2026-12-14-unified-workspace-cp1/` (census, anchor map, baseline screenshots, scripts, mockup renders).
