# Moon globe and LRO science — programme close-out

Rev 2.1 · 30 Nov 2026, 07:58 UTC (clock reading; rev 2 07:52, rev 1 07:39) · **ACCEPTED by Chad, 30 Nov 2026 (§10): the Moon spec is closed** · Claude · **docs only: no page, served-file, hub or data change.** For GPT's review, then Chad's acceptance. **Sun and Parker do not start until Chad accepts this close-out.**

**Chad (30 Nov, his own line):** "Now reconcile the complete Moon checklist against the original brief: delivered items, explicit decisions not to pursue, deviations and carried limitations. Update the Project checklist and return the full close-out for GPT's review and my acceptance. Sun/Parker still wait."

**Reconciled against:**
- the original brief `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md` (GPT, 25 Nov), every section and requirements 1–9;
- Chad's 26 Nov widening: every page that shows the Moon;
- the programme record `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`, rev 73 at review, rev 74 at acceptance (Project copy `claude/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`, brought level with it at this close-out).

**GPT's close-out review (rev 1):** REVISE THE RECORDS before programme acceptance. Filed unchanged as `reviews/2026-11-30-moon-closeout-gpt-review.md` (sha256 `dd21fe077776dbe0e67cb38e0cd7a114f901b150edb3556c2c41a2d80aee0649`, equal to the Mac copy `MOON-LRO-SCIENCE-CLOSEOUT-REVIEW-2026-11-30.md`). R1–R3 are answered in this revision (§9). Chad: "Correct R1–R3 in the close-out and current checklist summaries. Preserve historical records and update the Mac/Project copies. Docs only…"

**What this is not:**
- not a new assessment;
- not verification of anything the item records do not already show;
- not acceptance on Chad's behalf.

Every fact below comes from the filed release records, reviews and checklist, which are cited by path.

## 0. Bottom line

- **Every checklist item now has a recorded outcome.**
  - **Delivered and live:** ten feature releases plus the LEND rounding-fix release, eleven release events in all (§2). The existing Moon view and dated LRO path are preserved; that preservation is not a release of its own.
  - **Closed decisions:** 10b, Tides Moon left unchanged (Chad's decision); 12c, terrain displacement assessed and not pursued for this release (A, 30 Nov).
  - **Outside scope:** 13, current LRO prediction or position.
  - **Summarised here:** 9, pairing and footprints, applied only inside the items it served (§4); 11, verification limits (§6).
- **The brief's instrument table is covered in full.**
  - LOLA: grid V3.0, superseded on the page by V3.1 0.125°, plus individual laser returns on one pass.
  - Diviner, LROC, CRaTER, LEND, LAMP and Mini-RF each have one bounded, labelled, off-by-default display.
  - Each display carries the interpretation the brief asked to preserve (§1, §2).
- **Every feature release followed the same path:** assessment, then GPT review, then Chad's go, then a branch preview, then GPT, then a release candidate, then GPT, then Chad's own Approve line naming the commit, then merge (or, for 10a, a fast-forward), served check and live check. The one corrective release (the LEND readout rounding) followed its own separately reviewed and approved narrow scope (candidate, GPT review, Chad's Approve line, served and live checks), not a fresh data assessment. All were page only, with no hub, collector or R2 change (requirement 9).
- **Requirement 8 is partly met, with explicit exceptions:** idle render pausing was **not delivered**; real-device, accessibility and performance verification is incomplete (never verified for any Moon feature: a real phone, Safari, a screen reader, a hardware graphics renderer, device performance); baseline test exceptions and the unresolved findings stay open records. **Accepting the programme with idle pausing deferred is Chad's decision, not yet made** (§8).
- **Unresolved findings carried** (§6.2): startup picking during the globe's intro spin; intermittent moon-lit picture checks in the test container; the 12b label-end convention; the 12a label extremes; the untriaged texture-count observation from the 12c harness; and the baseline exception suites on main.
- **Live:** main at the close-out commit. The page is merge `3685c6f` (12b). The served comparison in force is `reviews/evidence/2026-11-30-moon-lolapts-manifest.json` (61 files), which matches the tree at close-out. Hub 0.6.25 is untouched by all Moon work.

## 1. The brief, section by section

| Brief section or requirement | What it asked | Outcome | Where |
|---|---|---|---|
| Existing Moon view | Preserve the all-round appearance, orientation, polar disclosure, default even lighting and separate "Lit as now"; derive no science from appearance pixels | **Preserved.** Every release kept these, tested by `moon-globe` and `moon-lit` and each layer's restore checks. No readout is taken from the appearance picture. | item 1; each release record |
| Existing LRO view | Keep the dated 10–11 June 2026 example; no current position; altitude above the 1737.4 km sphere, not terrain; pair only with confirmed overlap | **Preserved.** No current position (item 13). Pairing was done only where verified (CRaTER) or found absent (12b June 2026). | items 1, 9, 13 |
| Public data, LOLA | Topography, grids, individual returns; a reference product is not a photograph or a spacecraft-position measurement | **Delivered:** height V3.0 (26 Nov), V3.1 0.125° (12a, 29 Nov), one 2013 pass of laser returns (12b, 30 Nov). Labelled "What LRO measured", multi-year, not at the spacecraft position. | items 2, 12a, 12b |
| Public data, Diviner | Distinguish brightness from physical or bolometric temperature; local time, geometry and aggregation; `-9999` never zero | **Delivered:** GCP `tbol` noon and midnight maps, stated as bolometric brightness temperature (not physical temperature), with bin counts and ranges; `-9999` handled as empty; polar masks as display policy. | item 3 |
| Public data, LROC | Image dates, resolution and coverage; no uniformly high-resolution globe | **Delivered:** one dated NAC orthophoto of the Apollo 11 site, in a panel; the globe shows a locator ring, stated as not a footprint. Draping on the globe not pursued (§3). | item 4 |
| Public data, CRaTER | Radiation at the spacecraft; different spatial meaning; units, detector, product | **Delivered:** 10 June 2026 `GOOD` event counts in 10-minute groups, stated as counts in the instrument, not dose, flux or surface value. No colouring of the path. | item 5 |
| Public data, LEND | A hydrogen inference is not confirmation or a quantity of water ice | **Delivered:** south-polar relative difference of the archived `CSETN_RATE` field (2011–2016), with its unresolved meaning stated; no hydrogen or water-equivalent map. | item 6 |
| Public data, LAMP | A different spectral view, not visible photography | **Delivered:** south-polar Lyman-α albedo estimates (Sept 2009 – Sept 2010), stated as measured brightness ÷ modelled illumination, not a photograph, no ice, frost or water. | item 7 |
| Public data, Mini-RF | Product-specific interpretation; not every signal is ice | **Delivered:** south-polar CPR mosaic, 70–90°S, "a measured echo ratio, not an ice map". | item 8 |
| Archive timeliness; Diviner warning | Archive holdings are not a live health check; check the warning against the chosen product | **Respected:** no archive holding is presented as live. The Diviner product and version and their missing-value rules were checked in the assessment. The June 2026 LOLA records were inspected for one orbit (12b). | items 3, 12b |
| Recommended first feature | An optional "What LRO measured" section; LOLA first with legend and click readout against a named reference; then a bounded Diviner example; LROC later as a distinct region feature; radiation, hydrogen and radar not prerequisites | **Delivered in that order:** LOLA height first (named 1737.4 km reference; legend and readout), Diviner second, LROC third as a separate panel, the others one at a time after. The page labels each layer "What LRO measured: …". | items 2–8 |
| Req. 1 | Inventory existing assets and records first; preserve globe, dated overlay, lighting | **Met.** The inventory is in each proposal §1. Preservation is tested per release. | proposals; item 1 |
| Req. 2 | Exact products, small samples; IDs, versions, DOIs, rights, intervals, units, frames, longitude, registration, datum, nodata, quality | **Met per item:** recorded in each proposal and REGISTER entry and on Sources. Samples were bounded, with a durable checkpoint per acquired file after the Diviner deviation (§5). | REGISTER; `sources.html`; proposals |
| Req. 3 | Measure size and processing cost; prefer precomputed products; no full high-resolution global download to assess | **Met.** Measured sizes are kept apart from estimates in every proposal. Precomputed products (GDR, GCP, CDR mosaics, gridded LEND and LAMP) were chosen. 12a fetched `LDEM_16_FLOAT` (66,355,200 B) on Chad's go, and `LDEM_64` (1,061,683,200 B) was not fetched. Diviner's 18 GCP bands were acquired on Chad's go (D4b), as bounded extractions on his Mac. | proposals; 12a |
| Req. 4 | Bounded elevation-first preview; colour shows the named quantity, not a hazard score; if displacement, state exaggeration and measure performance | **Met.** Height came first as a colour overlay of the named quantity. Displacement was assessed separately (12c) with exaggeration stated and performance measured offline, then not pursued (A). | items 2, 12c |
| Req. 5 | Footprints honestly; never inferred from the drawn marker | **Met:** no footprint is shown or inferred anywhere. The LROC ring and the 12b markers are stated as not footprints. | §4 |
| Req. 6 | Verify epoch, timescale and Moon-fixed frame for any pairing; no current prediction; no "clearance above terrain" | **Met:** CRaTER pairing verified against the definitive ephemeris (§4). No current prediction. Altitude stays above the reference sphere. 12c's exaggeration was kept away from the path. | items 5, 9, 12c, 13 |
| Req. 7 | Keep multi-year grids apart from pass records; the slider does not imply mosaic values were measured on that pass | **Met:** grids are stated as multi-year and not at the spacecraft position. The 12b pass has its own date and a both-dates note when shown with the June path. | items 2, 3, 6–8, 12b |
| Req. 8 | Registration, seams and poles, readouts, gaps, failures, keyboard, narrow layout, paused rendering and network cost; source comparisons, malformed-input tests; phone-width and real-device checks recorded separately | **Partly met, with explicit exceptions.** Delivered: see below. **Not delivered: idle render pausing** (an owner decision for Chad, §8). **Incomplete:** real-device, accessibility and performance verification (recorded as unverified, which is honest disclosure, not proof of successful verification). Baseline test exceptions and unresolved findings stay open (§6). Registration by landmark tests; readouts compared with source or builder values; failure and malformed-input tests (builder negatives, mutants, page breaks). Network cost: every layer fetches only on first use and makes no request while off. Phone-width checks were made in headless Chrome; **real devices never** (§6). | `phase1/moon-*.test.cjs`; builders; §6 |
| Req. 9 | Assessment and proposal before any build; GPT reviews; Chad approves release; no collector or hub change merely because data are public | **Met for every item:** no Moon work touched the hub, collectors or R2. | every release record |

## 2. Delivered items

All are on `moon.html` unless stated, off by default, and page only.

| # | Item | What is live | Release (merge of candidate) | Served check | Record |
|---|---|---|---|---|---|
| 1 | Existing view preserved | appearance, orientation, polar disclosure, even lighting, "Lit as now", "As seen from Earth now", dated LRO path | — (preserved by every release) | — | checklist §1 |
| 2 | LOLA height | `LDEM_4_FLOAT` V3.0, 0.25°, against the 1737.4 km sphere, north of 89.5°N withheld; superseded on the page by 12a | `d6a26b6` of `afb42d5`, 26 Nov | 42/42 | checklist §2; `reviews/2026-11-26-moon-height-*` |
| 3 | Diviner temperature | GCP `tbol` around local noon and midnight (2009–2015), bins and ranges, °C beside K | `0622e80` of `310ca1e`, 26 Nov | 44/44 | `reviews/2026-11-26-moon-diviner-release.md` |
| 4 | LROC detailed site | Apollo 11, NAC M150368601 (22 Jan 2011), area and site views, ring locator, optional descent-stage pointer | `8e7d262` of `40e0f86`, 27 Nov | 50/50 | `reviews/2026-11-27-moon-lroc-release.md` |
| 10a | Sky zoom-out Moon picture | the same appearance picture on the Sky zoom-out Moon, calculated orientation, evenly lit (`skyscene.js`) | fast-forward `018102c..1280c0d`, 27 Nov (tested tree `4c8aecd`; `1280c0d` itself holds records only) | 51/51 | checklist §10a |
| 5 | CRaTER | `GOOD` event counts, 10 June 2026, 10-minute groups, following the dated slider | `ba41c8a` of `6ed18c3`, 27 Nov | 54/54 | `reviews/2026-11-27-moon-crater-release.md` |
| 6 | LEND | south-polar relative difference of archived `CSETN_RATE`, 2011–2016, 30 km radius disc, four states; plus the readout-rounding fix | `25993bf` of `5ed9d70`, then `4b646ea` of `f0c7625`, 28 Nov | 55/55 | `reviews/2026-11-28-moon-lend-release.md`, `…-lend-rounding-*` |
| 7 | LAMP | south-polar Lyman-α albedo estimates, Sept 2009 – Sept 2010, fixed scale 0.020–0.060 with labelled clipped ends | `bc657d0` of `83fff72`, 28 Nov | 56/56 | `reviews/2026-11-28-moon-lamp-release.md` |
| 8 | Mini-RF | south-polar CPR, 32 ppd, 70–90°S, fixed scale 0.25–0.85, "not an ice map" | `ad0dff9` of `0930fa7`, 29 Nov | 57/57 | `reviews/2026-11-29-moon-minirf-release.md` |
| 12a | Finer height | `LDEM_16_FLOAT` V3.1, our 2 × 2 means at 0.125°, 2880 texture | `33b5c3c` of `1db31a8`, 29 Nov | 59/59 | `reviews/2026-11-29-moon-lola8-release.md` |
| 12b | Laser returns | one 2013 pass (orbit 18700), 5,813 returns in 2,070 frames (every 28th), grouped readout against the embedded V3.1 cell | `3685c6f` of `f7584e5`, 30 Nov | 61/61 | `reviews/2026-11-30-moon-lolapts-release.md` |

**Common to every release:**
- GPT's release review PASS filed unchanged;
- Chad's own Approve line naming the commit;
- the served check built from the reviewed manifest;
- a bounded live check in the browser pane;
- a REGISTER entry marked live;
- a `sources.html` section;
- narrow Animals pins;
- a recorded rollback route: `git revert -m 1 <merge>` for the merged releases, **except 10a**, which was a fast-forward and has no single rollback command (§7).

## 3. Explicit decisions not to pursue (with revisit conditions where recorded)

| Item or option | Decision | Revisit condition |
|---|---|---|
| **12c terrain displacement** | Assessed, not pursued for this release (Chad, A, 30 Nov). Offline tests with the retained V3.1 grid demonstrated displacement. True-scale changes were difficult to see in the tested views, and stronger exaggeration chiefly altered the outline and shifted the texture under the existing lighting. The gain did not justify the picking, overlay and rendering integration. Not a finding of technical infeasibility. | a new implementation proposal (B) on Chad's ask; computed relief shading (C) is a separate option. Evidence: `docs/concepts/MOON-TERRAIN-DISPLACEMENT-ASSESSMENT.md` rev 2, `reviews/2026-11-30-moon-12c-b1-results.md` with GPT's corrections |
| **10b Tides Moon** | Left unchanged: a reference picture in a computed tide model | Chad asks |
| **13 Current LRO prediction or position** | Outside scope, as the brief says | Chad separately expands scope, with validation |
| **Idle render pausing** (req. 8, "paused rendering") | **Not delivered.** The globe redraws continuously (216–269 draws per 5 s measured 26 Nov). Never claimed. This is **not a previously accepted deferral**: whether to accept the programme with it deferred, or to ask for a bounded assessment, is Chad's open decision (§8) | Chad's decision |
| Diviner | Not proposed for this display: single mapping-cycle maps, single bins and dawn/dusk, GHRM high-resolution midnight, polar PCP, a June 2026 RDR interval | proposal §11 conditions |
| LROC | No draping of regional imagery on the globe (not honest at about 1.45 km a screen pixel); other sites, photometry sequences | a globe that zooms to kilometre scale; one site at a time on Chad's ask |
| CRaTER | No computed dose (needs its own reading and a bulk acquisition). No path colouring: the display uses a time chart of counts in the instrument; colouring the orbit could invite interpretation as a map of lunar surface radiation, and the cause of the observed temporal variation (including the 10 June 12:40–13:10 rise) is not established | proposal conditions |
| LEND | North pole; a newer DLD map (bulk); a hydrogen or WEH map | Chad's go for one bounded file / a bulk acquisition / not proposed |
| LAMP | The off/on ratio maps; north pole; other bands, brightness and monthly maps; 240 m on the globe; later map releases; the day-side map | Chad asks, each with its own assessment |
| Mini-RF | S1 brightness (calibration not stated); 4 × 4 means; 256 ppd, look-direction and strip products (bulk); bistatic data; **any ice, frost or water layer** | proposal §9.5 conditions; the last is not supportable from this product |
| 12a | `LDEM_64` (1.06 GB); re-examining the north-of-89.5°N withholding for V3.1 | Chad's go; an archive enquiry is his call |
| 12b | Other orbits; the June 2026 pass for display (orbit 76313: 0 usable returns of 981,400 slots); the 13 other June orbits (label evidence only) | Chad asks, one bounded file at a time |

## 4. Item 9: pairing and footprints, as applied

- **Pairing done once, where it was verified:** CRaTER (item 5).
  - Its records carry LRO's MOON_ME position from the definitive ephemeris. It agrees with the page's dated path to a median of 0.023–0.034 km (max 0.064–0.081 km over 1,440 of 1,441 minutes), once a 0.18–0.20 s tag offset is allowed for.
  - The offset is kept as a diagnostic hypothesis; nothing was shifted.
  - Bins are by UTC record timestamp.
- **Pairing found unavailable, so not drawn:** LOLA June 2026 (12b). Orbit 76313 has 0 usable returns of 981,400 slots, so the displayed pass is from 2013 with its own date and no synchronised spacecraft marker. The June finding covers one orbit only and appears on Sources only.
- **No footprint shown or inferred anywhere** (requirement 5):
  - LROC's ring is a locator;
  - 12b's markers are enlarged for legibility, not footprints, strip width or coverage;
  - grids are never tied to the spacecraft marker.
- **Not checked:** Diviner RDR footprints for 10–11 June 2026. That was a lead in the checklist, never assessed, and not a finding.
- **The rule stands for any future item:** pair only where a selected example benefits and time, frame and pointing are compatible.

## 5. Deviations from plan or brief (all disclosed and accepted at the time)

| Where | Deviation | Accepted by | Consequence |
|---|---|---|---|
| Diviner D4b | checkpoints for 17 bands written after the run | Chad, 26 Nov | standing rule: a durable checkpoint per band or file before the next acquisition (START-HERE 26 Nov rule 4) |
| LAMP D6 | the fine-registration check was inconclusive; documented orientation kept, no shift; the unsupported 240–480 m bound withdrawn | Chad, 28 Nov (on GPT's D6 review) | fine positional accuracy not claimed |
| Height V3.0 → V3.1 | the first released grid was superseded on the page by 12a; the V3.0 files and builder stay as records | Chad, 29 Nov | Sources describe V3.1; north of 89.5°N still withheld on the V3.0 reason |
| LROC B2 (12b RC) | a harness measurement correction (wait for the intro spin to settle), not a tolerance change | GPT, 30 Nov | `nospinwait` control; exposes the carried startup-picking defect |
| 12b | dark marker outline; stacking by draw order; +305 B pinned header; controls after the LROC panel; 131 particle sets rather than one Points object | Chad, D1–D9 and the release | about 132 draw calls on against 1 off (software renderer) |
| "What LRO measured" | delivered as labelled optional layers and panels within the Moon section, not one separate section | each proposal and release | the page labels each layer "What LRO measured: …" |
| Wording notes | Diviner's "switching it off brings sunlight back" and LAMP's "included in the LAMP volume" | fixed in the next Sources edits (LROC and Mini-RF releases) | both closed |

## 6. Verification limits and unresolved findings (item 11)

### 6.1 Common to every Moon release

- **Never verified:** a real phone, Safari, a screen reader, a hardware graphics renderer, device performance.
- **Used instead:** headless Chrome with SwiftShader at desktop and narrow widths (360–721 px; DPR 1 and 2 for 10a), and the browser pane on the live site for one bounded functional check per release.
- **Timings** are single observations and relative. Draw counts are not energy, CPU or perceived-performance measures.
- **Keyboard:** the controls and readouts each release lists were tested. Keyboard access to the polar cap is not claimed.
- **Network:** each layer fetches on first use and makes no request while off. "No second request on re-entry" is per layer file.

### 6.2 Unresolved findings carried into the Sun phase and beyond

| Finding | State | Source |
|---|---|---|
| Startup picking during globe.gl's ~1.2 s intro spin | a real user-interaction defect (GPT), non-blocking; not gated, not measured; a focused later fix is separate work, not authorised | 12b release review |
| moon-lit picture checks (G10/G15), sky-moon-texture 8b/8c | intermittent in the test container, on main too; cause not established; suites not weakened | 12b RC, START-HERE 12b lesson 7 |
| 12b label-end convention | the 0.964 s label-end check not passed; convention unresolved; no publisher checksum | 12b release record |
| 12a V3.1 label extremes | −9.075 / +10.790 km in the label against −8.982 / +10.686 km in the data, cause unknown; V3.0/V3.1 north of 89.5°N not re-examined; count grid untied; no published checksum | 12a handover §6 |
| Mini-RF archive observations | recorded, not resolved | `docs/concepts/MOON-MINIRF-PROPOSAL.md` §6 |
| 12c harness texture count | 1 → 4 textures across picture swaps through the page's height hook, in the offline harness; untriaged; not a confirmed production defect, not closed as harmless | `reviews/2026-11-30-moon-12c-b1-results.md` §7 |
| Idle render loop | continuous redraw; pausing not delivered | §3 |
| Baseline exception suites on main | `timeline-mixed-assets` 16/2, `kept-ui` 18/3, `ux-round1` 33/1, `osmc-reliability-ui` 40/1 (needs port 8897; incomplete fixture history), `smoke-fixes` (harness timeout); `tides-ui` T1a fails on any branch by design | 12b handover §6 |
| 12a allocation and peak memory | not measured (`maxTextureSize` is a dimension limit only) | 12a release |
| Per-product interpretation and registration caveats | **not resolved by programme closure.** They stay on the page, in Sources, REGISTER and each proposal: e.g. Diviner's midnight warm-feature difference against GHRM (cause not isolated); LEND's unresolved meaning of the archived field and disputed resolution; LAMP's inconclusive fine registration and model-dependent illumination; Mini-RF's uncontrolled mosaic and roughness/ice ambiguity; CRaTER's suspected flag inconsistency; 12b's single-orbit June finding | Sources; REGISTER; proposals |

## 7. Records and live state

- **Programme record:** `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 73 at review (rev 74 records the acceptance); brief; first proposal `docs/concepts/MOON-LRO-SCIENCE-PROPOSAL.md` rev 2.1; per-item proposals and assessments in `docs/concepts/MOON-*`.
- **Reviews:** every GPT review filed unchanged in `reviews/` with its sha256 checked against the Mac copy.
- **Served comparison in force:** `reviews/evidence/2026-11-30-moon-lolapts-manifest.json`, 61 files (40 root page files, 21 assets), sha256 `dec135c9…`. `node phase1/moonsci/served_manifest.mjs --check` matches at close-out. Earlier manifests stay as release records.
- **Retained sources:** on the Mac under `_source-data/moon-lro-science-*` (12b re-verified this morning: all pins equal). The 381 lossless B-1 captures for 12c are retained as `_source-data/moon-lro-science-12c/b1-caps.tgz` (sha256 `d8056587…bf19`, with `b1-caps-SHA256SUMS`), moved there at close-out from the review folder named in the B-1 record.
- **REGISTER:** an entry per product, marked live.
- **Hub:** 0.6.25, untouched by all Moon work.
- **Release history and rollback (rev 2, corrected on GPT's R1; read as history, not as a verified executable procedure):**
  - **Merged releases, newest first:** `3685c6f`, `33b5c3c`, `ad0dff9`, `bc657d0`, `4b646ea`, `25993bf`, `ba41c8a`, `8e7d262`, `0622e80`, `d6a26b6`. Each release record gives `git revert -m 1 <merge>`. Later releases depend on earlier ones (shared `moonsci.js`, `moon.html`, `sources.html`, Animals pins), so any revert other than the newest needs its own reviewed plan. None of these has been dry-run at close-out.
  - **10a (Sky zoom-out Moon picture) has no single rollback command.** It was a fast-forward `018102c..1280c0d`; `1280c0d` holds only records (HANDOVER, STATUS, checklist, RC packet), so reverting it would undo records and leave the feature live. **Rev 1's instruction to revert `1280c0d` is withdrawn.**
    - The feature-bearing served changes are in four commits: `a391ed8`, `eaf7e81` and `6ba15ac` (`skyscene.js`, `index.html`) and `09a5056` (the `sources.html` Moon-picture and data-path text).
    - **Read-only dry run (30 Nov, isolated worktree on main `dda611b`, discarded, nothing pushed):** whole-commit reverts are not usable. `09a5056` conflicts in REGISTER.md (later entries) and would delete GPT's filed R1 recheck; `eaf7e81` conflicts in the 10a suite. A **path-limited reverse patch** applies cleanly: `skyscene.js` and `index.html` come back byte-identical to `018102c` (neither file has changed on main since `1280c0d`), and the `sources.html` section reverses cleanly while keeping the six later Sources edits.
    - **A functional rollback still needs a reviewed plan:** the page-file reversal above, plus Animals pin maintenance (13b, 13x, 13e Sky, 13y, 13z), retiring or adapting `phase1/sky-moon-texture-ui.test.cjs`, a new served manifest, REGISTER notes, and validation. Historical page files must never be restored wholesale onto current main. **No rollback is authorised or proposed here.**

## 8. What acceptance means

- **The open owner decision (requirement 8):** idle render pausing was not delivered. Chad may accept the delivered scope with it explicitly deferred, or ask for a bounded assessment first. Physical-device tests are not required for closure (GPT), but they stay recorded as not done.
- **A suitable acceptance line, if Chad chooses it** (GPT's wording; not Chad's acceptance until he sends it himself): "I accept the delivered Moon scope, with idle render pausing deferred and the listed verification gaps and unresolved findings carried, not resolved."
- **Chad accepted this close-out on 30 Nov (§10).** As stated before acceptance:
  - the Moon spec is closed;
  - the items in §3 stay closed decisions with their revisit conditions;
  - the findings in §6.2 stay carried as open records, not resolved;
  - the reviewer handover for a fresh Sun thread is prepared; Sun and Parker begin only on Chad's separate word, under their own spec. Programme acceptance is not implementation authority.
- **If GPT or Chad finds a gap:** it is corrected here and returned, and the Moon spec stays open.

## 10. Acceptance (30 Nov 2026)

- **GPT's rev 2 recheck:** PASS for Chad's programme acceptance; R1–R3 closed. Filed unchanged as `reviews/2026-11-30-moon-closeout-rev2-gpt-recheck.md` (sha256 `601a20f8621e52a7abbbee44051e36157f5533e49d30c8d4933198a56002c1ee`, equal to the Mac copy). Its one editorial note (two references to checklist rev 72, current rev 73) is applied in this rev 2.1, with no further review gate, as GPT stated.
- **Chad's acceptance (his own message, 30 Nov):** "I accept the Moon programme close-out rev 2 and the delivered Moon scope, with idle render pausing deferred and the listed verification gaps and unresolved findings carried, not resolved."
- **What it means:**
  - the Moon spec (GPT's 25 Nov brief, widened by Chad on 26 Nov to every page showing the Moon) is **closed**;
  - requirement 8 stays **partly met**: **idle render pausing is deferred** by Chad's decision, and the verification gaps and unresolved findings in §6 are **carried, not resolved**;
  - the decisions in §3 stay closed, with their revisit conditions;
  - **Sun and Parker are separate work and start only on Chad's word**, under their own spec. Acceptance is not authority to build or deploy anything.
- **Live at acceptance:** page merge `3685c6f` (12b); 61/61 local served files match the reviewed manifest (`dec135c9…`); hub 0.6.25. No page, served-file or hub change since.

## 9. GPT's close-out review (rev 1): where each point is answered

| Point | Answer |
|---|---|
| R1 (blocking): Sky texture rollback | §2 10a row and common-items line; §7 rewritten: `1280c0d` instruction withdrawn; feature commits named; read-only dry run recorded; functional rollback needs a reviewed plan; history list not presented as an executable procedure |
| R2: CRaTER rationale | §3: noise rationale replaced with the durable reason (time chart of instrument counts; orbit colouring could read as a surface radiation map; cause of variation not established). Checklist §5 corrected the same way |
| R2: 12c wording | checklist summary and §12 rows now carry the scoped conclusion; this record already did (§3) |
| R2: carried findings | §6.2 already listed 12a allocation/peak memory and Mini-RF archive observations (rev 1 rows kept); a row for per-product interpretation and registration caveats added; checklist §11 summary aligned |
| R2: resolved notes | Diviner lighting wording and LAMP "included in" wording marked closed in the checklist's current summary lines (history kept) |
| R2: release count and routine | §0: ten feature releases plus the rounding fix, eleven release events; the feature path is qualified, and the corrective release described by its own scope |
| R3: requirement 8 | §0, §1 and §3: partly met, with explicit exceptions; idle pausing not delivered and not a previously accepted deferral; §8: Chad's open decision and GPT's suggested acceptance line |

## Change log

- Rev 1 (30 Nov 2026, 07:39 UTC, clock reading): first issue, on Chad's close-out instruction after choosing A for 12c. Docs only.
- Rev 2 (30 Nov 2026, 07:52 UTC, clock reading): answers GPT's close-out review R1–R3 (filed unchanged): 10a rollback corrected after a read-only dry run; CRaTER rationale; per-product caveats row; eleven release events and qualified routine; requirement 8 partly met with idle pausing an open owner decision; acceptance line offered. Docs only; no page, served-file or hub change.
- Rev 2.1 (30 Nov 2026, 07:58 UTC, clock reading): GPT's rev 2 recheck (PASS) filed unchanged; its editorial note applied (checklist rev references); Chad's acceptance recorded (§10); B-1 captures' retained location added (§7). No change to the reviewed substance.
