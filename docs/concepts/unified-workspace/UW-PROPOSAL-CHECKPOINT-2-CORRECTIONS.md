# Unified Workspace — Checkpoint 2 corrections for GPT's recheck (14 Dec 2026)

**Answers:** GPT's Checkpoint 2 review (REVISE before build), filed unchanged as `reviews/2026-12-14-unified-workspace-cp2-review-gpt.md` (11,536 B, sha256 `688a13cb317af0c388cd4ffefe803a277411365696c7ad8c792d883e8a553627`) and `reviews/evidence/2026-12-14-unified-workspace-cp2-review-gpt-evidence.zip` (8,166,984 B, sha256 `e05b6600db72e2dca72e4afa94ab7af1a3d53c659ef2c92e0c609d6d45caaac9`).
**Scope:** focused corrections R1–R5 only. The proposal is not restarted and unchanged checks are not repeated. `UW-PROPOSAL-CHECKPOINT-2.md` remains the proposal; where this addendum differs, this addendum governs (dated notes added at the affected sections). No implementation, no functional preview, no deployment.
**Baseline:** main `3b0b531d` (served paths unchanged since `170cc8f`); branch `unified-workspace-proposal`.
**Chad, 14 Dec:** "I support Sky as an additional entry into the existing zoom-out, preserving its current behaviour." "Carry the original UX review as unlocated; the recovered rev 1 spec is a separate document."

> **Correction, 14 Dec 2026 (after GPT's corrections recheck, PASS for a bounded Stage 2.a proof):** (1) R2 says "20 modules" and then enumerates 21 loader lines; the correct count is **21** loader lines (21 modules plus OLI nested inside spectral). (2) R2's negative control "stamp a key that is already used → the tool refuses" was **not true** of the existing `*_sri.mjs` tools: they check twelve digits only (GPT's isolated probe: `gw_sri.mjs --write <its current key>` exits 0). The Stage 2.a proof adds `phase1/uw/stamp.mjs`, which refuses keys found in git history or the working tree. (3) R2's fourth control needs a semantic consumer check, not the manifest alone: `phase1/uw/keys-check.mjs`. (4) R4's "67 specific" are token matches, not verified uses; "five stale headings" is not established (Argo matched Argos animal fixes; CNEOS matched the word "fireball"). Stage 2.a evidence: `STAGE-2A-PROOF.md`.

---

## R1 — Module-specific adapter contracts (replaces the "two-line export" claim in CP2 §2 and §4.1)

**Correction.** CP2 §2 said each module needs a "two-line export" and that the 21 loaders stay untouched. Both are withdrawn. Per-module adapters are needed, and some inline loaders must change (R2 lists them).

**Host rules (all modules):**
- The host calls only functions the module exports. No synthetic `pagehide`, `visibilitychange` or other lifecycle events.
- **Subject hide** = `pause()`:
  - stop audio and rAF loops;
  - cancel pending clip, decode and optional-file jobs;
  - keep loaded data and drawings, and mark resize redraws dirty;
  - a later return shows the same state and never restarts audio.
- **Close** = `release()`: the existing pagehide path refactored into a named function, which the pagehide listener then calls. Close returns the viewer to its Open state, as now.
- **Loader pending** (script requested, export not yet present): the host calls the loader's `cancel()`. This bumps the loader generation and removes the script element, so a late `onload` cannot open a module into a hidden subject.
- **Late-commit guard:** every async path that can show UI or start audio must check `gen`, the job owner and `!document.hidden`. It must also check the host's subject-visible flag, which the module reads through its `pause` state (`S.paused`). Today only `document.hidden` is checked in the counterexample below.

**Counterexample confirmed (GPT):** `signals-gw.js:270–297`.
- `play()` creates clip job `S.job`. On `oncanplay`, `live()` is checked, then `start(k)` runs, and `start` checks only `document.hidden`.
- A subject hide that does not cancel the job would let a late `oncanplay` start audio in a hidden subject.
- Contract: `pause()` must call `cancelJob()` (line 96 sets `j.dead`, so `live()` fails) and pause all of `S.el`; `start()` must also refuse while paused.

**Adapter table.** Columns:
- *Pending jobs* — what can still be in flight.
- *Cancel* — the existing function that cancels it.
- *Late guard* — the check that stops a late result from committing.
- *Audio* — the audio policy on hide.
- *Redraw* — what queued redraw the module keeps.
- *Retained on hide* — what stays loaded.
- *Close vs hide* — how Close differs from a subject hide.

Line numbers refer to the branch head.

| Loader / module (signals.html line) | Pending jobs | Cancel | Late guard | Audio | Redraw | Retained on hide | Close vs hide |
|---|---|---|---|---|---|---|---|
| Overview (145) `signals-overview.js` | loader script only; module draws synchronously | loader `stop()` (exists: toggle/hashchange) | loader `k!==g` | none | none | figure | hide = keep figure; Close = loader `stop` + clear |
| §1 Landsat (773) `signals-landsat.js` | main fetch `S.ctl`; per-view fetch `S.ctl2`/`S.fly[k]` | `retire()` 86 | `mine()` 195, `alive()` 227 | none | `paint()` on view switch | bitmaps per view, snapshot `S.snap` | hide = abort `S.ctl2` view loads, keep bitmaps, **emit snapshot unchanged** (C7 must not see a release); Close = `release` (pagehide 253 path) → snapshot `released:true` |
| C7 S2 pair (786) `signals-s2pair.js` | `S.ctl`, view switch `S.sw` | `retire()` 54 | `alive()` 117/137, snapshot generation 146 | none | none | pair bitmaps | depends on Landsat: hiding §1 hides C7 first; Landsat release releases C7 (146); Close = `idle` path (150) |
| §2 Spectral (858) `signals-spectral.js` + OLI (`OLI_PINS` module, SRI inside spectral.js) | `S.ctl`; OLI module script + `O.ctl` | `retire()` 56, `oliRetire()` 110 | `alive()` 81; OLI `alive()` 126 checks `sg === S.gen` | none | `redraw()` 114 on resize | graph, OLI bands | hide = `oliRetire` if OLI is loading, keep graph; Close = `clearView` (57 resets OLI) |
| §3 Swell (`signals.js`, plain script, no SRI) | data fetch; `__swellBridge` listeners | existing pagehide (signals.js) | bridge `generation` | none | ResizeObserver | records | owns C4: hide §3 → C4 `pause` first; Close → bridge state not ready → C4 idles (swelldir 58) |
| C4 Swell direction (708) `signals-swelldir.js` | `S.ctl` | `retire()` 28 | `alive()` 49 + `p.generation !== S.pgen` 58 | none | guard-wrapped draw | directions | hide = abort loading, keep drawn record; Close = `idle()` (exists) |
| §4 Sound (715) `signals-sound.js` + whole-day `sdd` | `S.ctl` (3 files), audio decode `oncanplay` (158) | `retire()` 75 | gen check 159 | **pause on hide, no restart; Play is the only start (284)** | `startLoop`/`stopLoop` 282–283 | clip, spectrogram, position | hide = `stopLoop`, pause `S.el`, abort loading; Close = `release` (pagehide 291) |
| §5 Animal calls (725) `signals-animals.js` (shared player across records) | `S.ctl`, audio decode 186, 6× job `S.x6job` 203 | `retire()` 99, `cancelX6` | `alive()` 117, `mine()` 204, gen 187 | pause both `S.el`/`S.el6`; 6× completion selects only its variant (216), never plays | loop 412–413 | record, variant, position | hide = cancel `x6job`, pause; Close = `release` (pagehide 422) |
| §6 Seismic (732) `signals-seismic.js` | `S.ctl`, audio 206, optional files `S.cjob`/`S.xjob` 228 | `retire()` 93, `cancelJob` 89 | `live(j,gen)` 227 | pause `S.el`,`S.elx` (529 pattern) | loop 520–521 | trace, mode, position | hide = cancel `cjob`/`xjob`, pause; Close = `release` (pagehide 530) |
| C5 Seismic compare (743) `signals-seismic-compare.js` | load | `retire()` 44 | `alive()` 78 | none | — | comparison | **has its own Close** (48): Close = existing `close()`; hide = abort if loading (as its visibilitychange 180), keep if ready |
| C6 Seismic modes (754) `signals-seismic-modes.js` | load | `retire()` 27 | `alive()` 64 | none | — | modes | as C5 (close 31, visibility 162) |
| §7 Infrasound (795) | `S.ctl` | `retire()` 59 | `alive()` 84 | none | RO 195 | panels | hide = abort loading, keep; Close = pagehide 189 path |
| §8 Schumann (804) | `S.ctl` | 50 | 75 | none | RO 180 | data | as §7 (pagehide 174) |
| §8 long-term (814) `signals-schumann-longterm.js` | `S.ctl` | 39 | 70 | none | RO 173 | grid | has `close()` 49; **no pagehide listener**; hide = abort loading; Close = `close()` |
| Soundscape (827) `signals-soundscape.js` | `S.ctl` | 41 | 78 | none | **dirty flag while hidden (174–177)**: reuse for subject hide | grid | has `close()` 51; no pagehide listener |
| §9 Magnetic (840) | `S.ctl` | 53 | 78 | none | RO 165 | data | pagehide 159 path |
| §9 Ionosphere (849) `signals-iono.js` | `S.ctl`, object URL | 13 | 48 | none | — | image (URL revoked in `clearView` 14) | pagehide 75 path |
| §10 Solar (764) | `S.ctl` | 109 | 132 | none | RO 248 | data, marks | pagehide 242 path |
| §11 Radio (876) | build timer `S.timer` | 102 | 116 | none | — | chart | pagehide 132 path |
| §11 Band plan (885) | build timer, RO | 120 | 135 + `guard()` 123 | none | RO | chart | pagehide 175 path |
| §12A Radio astronomy (894) | `S.ctl`, ImageBitmap | 81 (closes bitmap) | 161 | none | — | raster | `release()` exists (89); loader hashchange stop |
| §12B GW (867) `signals-gw.js` | `S.ctl`, grids `S.gc[d]`, **clip job `S.job`** | `retire()` 97 incl. `cancelJob` | `live()` 289 — **plus a paused check required in `start()` (counterexample)** | pause all `S.el` | RO | grids, clips | hide = `cancelJob` + pause; Close = pagehide 301 path |

**Modules with no pagehide listener today:** `signals-overview.js` (the loader owns its lifecycle), `signals-soundscape.js`, `signals-schumann-longterm.js` and `signals-spectral-oli.js` (owned by spectral.js). Their `release` is the existing `close()` or the owner's path. None gets a new pagehide behaviour.

**Stage 2 race tests.** Each test runs on the real module, with network timing controlled by route delays (no synthetic lifecycle events). Pass means no audio is playing, no hidden subject becomes visible, and the state getters match.
- **T1 (§4):** Play, hide §4, return → still paused at the same position. Hide again while the clip decode is pending → no audio on completion.
- **T2 (loader pending):** delay `signals-*.js` by 3 s, press Open, hide the subject → the late `onload` does not call `open()`. Returning shows Open, not a half-loaded viewer.
- **T3 (GW counterexample):** delay the FLAC 2 s, press Play, hide §12B → no `play` event fires. `__sgGwState.job === false`.
- **T4 (§3 → C4):** with C4 loading, hide §3 → C4 aborts first. With C4 ready, hide and return → same record, no refetch.
- **T5 (§1 → C7):** with a C7 view switch pending, hide §1 → `S.sw` aborted. Close Landsat → C7 idles with "Released".
- **T6 (§5 6×):** with the 6× job pending, hide → cancelled. The original variant stays selected and nothing plays.
- **T7 (C5/C6):** Close from the module's own Close button vs subject hide → different outcomes, as in the table.
- **T8 (deep link + history):** `#ionosphere` cold, then Back/Forward across three subjects → no audio, no refetch of already-loaded data.

---

## R2 — Integrity-pin and cache-key update plan

**Principle.** SRI is never removed or weakened. Every changed module gets a fresh sha384 and a new, never-used `?v=` key, stamped with its existing `phase1/signals/*_sri.mjs --write KEY` tool. Each stamp is then verified with `--check`. A build stops if any check reports DIFFERS.

**Files that change in Stage 2 (adapters):**
- **20 modules loaded by signals.html inline loaders:**
  - overview (145), swelldir (708), sound (715), animals (725), seismic (732), seismic-compare (743), seismic-modes (754);
  - solar (764), landsat (773), s2pair (786), infrasound (795), schumann (804), schumann-longterm (814);
  - soundscape (827), magnetic (840), iono (849), spectral (858), gw (867), radio (876), bandplan (885), radioastro (894).
  - Total: **21 loader lines**, 21 SRI hashes and 21 cache keys.
- **Chained pin:** `signals-spectral-oli.js` is pinned inside `signals-spectral.js` (`OLI_PINS.module`, line 14). If OLI changes, the order is:
  1. stamp OLI's sha384 into spectral.js (`build_spectral_oli.py`);
  2. then restamp spectral.js's loader in signals.html.
  - Reversing the order leaves a stale outer hash.
- **SRI tools exist for 16 modules.** None exists for overview, swelldir, radio, bandplan or iono. Stage 2 adds one per missing module, copied from `gw_sri.mjs`. Each new tool is checked against the current page before use (it must report OK on the unchanged baseline).
- **Loaders changed** for R1 `cancel()` (signals.html inline): all 21. signals.html itself has no SRI; its own cache identity is the page URL.
- `signals.js` (plain `<script src="signals.js?v=…">`, no SRI) changes for the §3 bridge pause. It gets a new `?v=` only, matching today's arrangement.
- **Shared files, all 8 pages:**
  - new `workspace.css` and `workspace.js`, each linked with a `?v=` key on every page that loads them;
  - `style.css` changes → new `?v=` on all 8 pages. Today Animals uses `…1300` and the other seven use `…1200`; the build brings them to one key and records that change.
  - `craft.js` is loaded by Moon (`?v=202612071000`) and Sun (`?v=202612031000`) with different keys. Any change gets one new key on both.
- **Not touched and not added:** `globe.gl@2.45.0` from unpkg (index, animals) has no SRI today. Stage 2 neither adds nor removes anything there; it stays a separate, recorded item.

**Release evidence.**
- C6 manifest `8b74855d…` and verifier `7871219b…` stay historical and unchanged.
- The Stage 2 candidate gets a new manifest from `release_manifest.mjs --base <C6 manifest>`. Its expected diff is exactly the files listed above plus the new shared files; any other changed path fails.

**Negative controls (run at build):**
1. Alter one byte of a stamped module → its loader shows "did not match its fingerprint", and `--check` exits 1.
2. Stamp a key that is already used → the tool refuses.
3. Change OLI without restamping spectral → spectral's OLI load fails on the integrity mismatch.
4. Leave one page on the old `style.css` key → the manifest diff check flags the page.

---

## R3 — Curated preservation maps (`PRESERVATION-CONTRACT-STAGE2.md`, `preservation-contract-stage2.json`)

- **Explicit rows** replace catch-all assignment for the Stage 2 proof surfaces:
  - 31 dynamic control rows from a new lazy census (opening §1, C7, §3, C4 and §4);
  - 13 behaviour rows: Signals host and dependencies, Moon coordinator, Animals None and routes, Earth Layers, Back to Earth, Sky;
  - 205 viewer statements: 96 distinct statements (34 caveats, K) and 109 fragments, deduplicated on the whole sentence with no truncation.
  - Each row has a source location, locator, state, semantics, level and named check.
- **Everything else is "unreviewed".** It is curated in the same format before the stage that touches it. Moon `#mg-*` (40+ ids including dynamic readouts), the Animals switches and the generated Earth `#layers-list` are curated by the lazy census before proofs 8.1b–d start.
- **Corrections to earlier records:**
  - `CONTROL-COVERAGE.md` (887/887) and `STATEMENT-MAP.md` (205, cut at 80 characters) are kept, with dated notes that they are inventories, not preservation evidence.
  - The census missed lazy controls: 31 appear only after opening, 26 of them without ids.
- **Failure examples, actually run:**
  - the positive check PASSes;
  - the negative control (lost `#sd-play`, removed caveat "Nothing plays until you press Play.") FAILs on exactly those two rows.
  - Evidence: `preserve-check-positive.json` and `preserve-check-negative-control.json`.
- **Pinned-data qualification:** a statement carrying a date, size or count from a pinned file changes only with that pin's record.

---

## R4 — Credit map rebuilt (`CREDIT-MAP-CORRECTED.md`, `credit-map-corrected.json`)

**How it was built.** The map comes from REGISTER.md and the served `*.html` and `*.js` files at the branch head, using `credit_map.py`. These parts are kept separate:
- current uses (file:line);
- current credit wording as served;
- required wording, citation and terms (full REGISTER text);
- placement determination;
- open questions.

**Placement.** REGISTER line 6 (4 Nov 2026) is recorded as an **open question, not a determination**. Every current placement is kept.

**Status comes from the served files**, in three classes:

| Status | Rows |
|---|---|
| Specific identifier found | 67 |
| Organisation named only (review — could be another product) | 23 |
| No served use found (Ozone Watch) | 1 |

- Nothing is labelled "not on a page".
- The 23 organisation-only rows are hand-reviewed before the stage that touches their page.

**Stale "not on a page" headings corrected.** These sources are served, and the map says so:
- ICS chart: `timeline.html:59` credit;
- Big Five: timeline.html;
- Dust RGB: `index.html:107` and `sources.html:140`, "Contains modified EUMETSAT Meteosat data 2026";
- Argo: animals;
- CNEOS fireballs: §7 infrasound.

REGISTER is not edited by this addendum.

**Missed obligations now mapped:**
- **NSIDC:** citation required as a condition of use. The served citation is in `app.js:321`; whether it is visible on the reading card is an open question.
- **NASA SVS:** `moon.html:198` and `:257`, `sources.html:240`.
- **SDO:** "Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams…" at `sources.html:337` and `:343`.

**Imagery row mismatch found.** REGISTER names "VIIRS NOAA-20 true colour". The served layer is `VIIRS_NOAA21_CorrectedReflectance_TrueColor` (`app.js:42`). This is raised to Chad as a REGISTER item and not changed here.

---

## R5 — Moon phone chooser and measurement qualifications

**Phone sheet.**
- **The fix (mock.css):**
  - the sheet heading wraps;
  - Close stays at full size, 44 px tall;
  - the heading strip is sticky inside the sheet's scroll area.
- **320 px pass (a new width; the 390 checks were not repeated):**
  - the 8 page tabs now wrap to a 4×2 grid;
  - before this, `overflow:hidden` hid the Signals tab, so a destination was lost at 320 px;
  - Animals section bar and the Sources article now wrap.
- **New clip check (`sheetcheck.cjs`):**
  - measures each element inside the intersection of every clipping ancestor (overflow ≠ visible) and the viewport;
  - Close and the heading must be 100 % visible and must not overlap;
  - Close must be at least 44 px tall;
  - the page must not overflow horizontally.
- **Results:**
  - 8/8 PASS (4 sheets × 390/320), also under a wide-text stress;
  - negative control: forcing a single-line heading FAILs Moon at 320 (Close 28 % visible).
- **Before the fix:** all 8 failed (Close 36 px; Animals 320 overflow 21 px).
- **Honesty note on the original finding:** in this environment the committed `moon-open-phone.jpg` shows Close inside the sheet. GPT's render, probably with different fonts, did not, and the old check could not have caught it either way. The fix removes the dependency on text width.
- **Renders:** `renders/*-open-phone-r5.jpg` (390) and evidence `sheet-renders/` (390, 320).
- **Stage 2 must prove, on the real pages:**
  - focus moves into the sheet on open;
  - Tab stays inside the sheet;
  - Escape closes it;
  - focus returns to the opener (the chooser button);
  - the background is inert while the sheet is open.
- **Fault test:** remove `inert` → the check FAILs.

**Measurements (CP2 §7) relabelled.**
- The 14 Dec numbers are **cache-as-found body-size observations** (Resource Timing `encodedBodySize`/`decodedBodySize` in Chad's browser pane, cache state not controlled). They are not cold or warm figures.
- "Cold page" in §7 is withdrawn as a label.

**Reproducible method for Stage 2.** Playwright Chromium, fresh profile per run, against a local server of the candidate commit and the live site:
- **Cold:** new context; `Network.clearBrowserCache`; `Network.setCacheDisabled:false`; load; count every request including the document, CSS, JS, fonts CSS and font files.
- **Warm return:** same context, navigate away and back (bfcache allowed; whether it was used is recorded).
- **First viewer open:** cold page, then a scripted Open, counting requests from the click.

Further rules:
- Sizes are recorded for same-origin requests only. Cross-origin requests (hub, unpkg, GIBS, Google Fonts) are **counted, with sizes "unknown"** unless the response carries Timing-Allow-Origin.
- **Budgets count shell and font requests:** `workspace.css` and `workspace.js` (2 requests), plus the D-03 IBM Plex Sans CSS and face files (each counted).

**Heap.** The 8.9 MB figure covered **a subset**: the viewers open at the time (16 canvases, 2 audio elements). It was not all viewers.

**Provisional retention policy:**
- keep at most the 3 most recently used Signals subjects loaded;
- the 4th is `release()`d (it returns to its Open state, saying so);
- audio is always paused on hide.

**Decision checkpoint (Stage 2.a):** measure the heap with all 21 viewers opened in sequence, then decide whether the 3 stays, rises, or becomes a byte cap. This goes to Chad with the number.

**Maintenance inventory (CP2 §6) split per product, with distinct time types.**

Column meanings:
- **Obs** = observation time of the data;
- **Epoch** = model or element epoch;
- **Display** = computed display time;
- **Retrieved** = hub or page fetch time;
- **Poll** = polling cadence.

"Fill" = recorded when that page is prepared, before its stage; unknowns are stated, not guessed.

**Imagery backdrop (corrected).** The selection policy is `IMG_DAY` = the UTC calendar date of (page-load time − 36 h) (`app.js:37`), layer VIIRS NOAA-21:
- Obs: that UTC day;
- Display: that date as a label;
- Retrieved: per tile request;
- Poll: none (fixed per load).

This is not "previous day": loaded at 05:00 UTC on 14 Dec it shows 12 Dec.

**Moon:**

| Product | Obs | Epoch | Display | Retrieved / Poll |
|---|---|---|---|---|
| Appearance (SVS CGI Moon Kit) | archive mosaic | — | — | pinned |
| Height (LOLA) | 2009–2016 | — | — | pinned |
| Temperature (Diviner) | fill | — | noon/midnight model | pinned |
| Neutron (LEND, S of 80°) | fill | — | — | pinned |
| Far-UV albedo (LAMP, S of 80°) | fill | — | — | pinned |
| Radar CPR (Mini-RF, S of 70°) | fill | — | — | pinned |
| LROC Apollo 11 | 22 Jan 2011 | — | — | pinned |
| LOLA pass | 4 Aug 2013 | — | — | pinned |
| CRaTER | fill | — | — | pinned |
| Lit as now | — | SVS 2026 hourly table | now | computed each minute |

**Sun:**

| Product | Obs | Epoch | Display | Retrieved / Poll |
|---|---|---|---|---|
| Reference composite | 1 Jun 2012 | — | — | pinned |
| HMI latest | hourly image time | — | — | hub hourly |
| Parker trajectory | — | `craft` sample | `?t=` | pinned |
| Parker data | 22–27 Dec 2024 | — | — | pinned |
| WISPR | 24 Dec 2024 | — | — | pinned |

**Animals:**

| Product | Obs | Epoch | Display | Retrieved / Poll |
|---|---|---|---|---|
| Zebra journey | 2007–2014 (fill per track) | — | replay clock, "not today" | pinned |
| Albatross journey | fill | — | replay clock, "not today" | pinned |
| False killer whale journey | fill | — | replay clock, "not today" | pinned |
| Fourth journey | fill | — | replay clock, "not today" | pinned |
| Corridor | vintage fill | — | — | pinned |
| Census | 1979–2019 | — | — | pinned |
| IUCN card | edition 2026-2 | — | — | review every 6 months |

**Signals.** One row per section, with Obs = the section's dated interval from its viewer status line (e.g. §3 18–25 Oct 2026; §1 25 Nov 2025; §4 recording minute 12:06 UTC):
- §1 Landsat; C7;
- §2 Spectral; OLI;
- §3; C4;
- §4;
- §5;
- §6; C5; C6;
- §7;
- §8; long-term;
- soundscape;
- §9 magnetic; §9 ionosphere;
- §10;
- §11 radio; §11 band plan;
- §12A;
- §12B.

All are pinned, with no poll. The full rows are filled from each viewer's status line during Stage 3, before the Signals explorer spreads.

---

## Decisions recorded

- **D-10 Sky (Chad, 14 Dec):** an additional entry into the existing zoom-out, with current behaviour preserved:
  - outbound `?t=`;
  - `history.state.skyReturn` plus sessionStorage;
  - restore on `pageshow`;
  - Back to Earth as now.

  This is not a page mode. Contract row PC-H13.
- **Inputs:** the original UX review is **unlocated** and carried as such. The recovered rev 1 spec (`MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV1-ORIGINAL-2026-12-09.txt`) is a separate document and is not that review.
  - *Correction, 15 Dec 2026 (appended; the line above is kept as the record of 14 Dec):* owner-supplied Gemini review text received 15 December 2026, filed unchanged as `docs/concepts/MOTHER-EARTH-GEMINI-UX-REVIEW-AS-SUPPLIED-2026-12-15.txt` (sha256 `52a667e3…0f81`). Its original file, date and site commit remain unverified. Rev 3 and Chad's later decisions govern. See `INPUTS.md`.

## Raised, not acted on

- REGISTER imagery row names NOAA-20; the page serves NOAA-21.
- REGISTER headings call 5 served sources "not on a page" (listed in R4).
- NSIDC citation visibility on the reading card is an open question.
- NOAA XRS re-release recheck on or after 18 Dec; ATAP follow-up only after 15 Jan 2027 (drafted to Chad first).

## Ask

GPT to recheck R1–R5 against this addendum and its evidence. A bounded Stage 2 build go is **not** requested until that recheck returns.
