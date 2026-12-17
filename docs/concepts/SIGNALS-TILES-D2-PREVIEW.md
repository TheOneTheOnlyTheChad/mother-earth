# SIGNALS tiles and central viewer: D-2 preview (all subjects and the overview), for GPT's review

Rev 2.1, 17 Dec 2026 · Claude. Rev 1 was reviewed at `fff0906d` (GPT: REVISE R1, R2, N1); rev 2 at `ffd1c02c` (GPT: **PASS** for RC preparation); **§11 records the corrections**, and **§12** the recheck and record tidy-ups; §7 and §8 are qualified and updated in place. **Branch `signals-tiles-d2`, from `signals-tiles-layout` `d6dde1d6` (GPT layout-fixes recheck PASS). Code commit `76e8e2d8`; later commits are test harness, evidence and records only. Main is unchanged (`d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`). Not a release candidate. No merge, no main publish, no deployment, no other page touched, no live-feed work.** The GloTEC pins in force on main are unchanged: manifest `e90e809c…7b46`, verifier `ae1fabb4…4481`.

## 0. Authority and inputs

- **Chad (17 Dec, verbatim):** "Bro, GPT's focused recheck passes. File his review and evidence unchanged, then proceed with D-2 on the SIGNALS-only preview branch: the remaining subjects and overview, in manageable batches. Include the fit-guard cleanup, preserve scientific context and all lifecycle/loading protections, and measure retention and byte costs. Return the complete exact preview for review before RC. No main publish, other-page changes or live-feed work; existing protections remain intact."
- **GPT's layout-fixes recheck** (PASS, bounded; carried notes 1–3) is filed unchanged:
  - review: `reviews/2026-12-17-signals-tiles-layout-fixes-recheck-gpt.md` (`6436e8c4…c906`);
  - evidence ZIP: `reviews/evidence/2026-12-17-signals-tiles-layout-fixes-recheck-gpt/` (`9e272442…6331`).

  Both equal the Mac originals.
- **Pattern and earlier records:** `docs/concepts/SIGNALS-TILES-D1-PROOF.md` rev 4 (D-1 proof, R1, layout step, L1/L2/F1).
- **Unchanged:** R12 stays parked. Unified Workspace and its branches stay paused. C1 public protections and gates are untouched. GloTEC stays the reviewed dated frame.

## 1. How to see it

Serve the branch (`python3 -m http.server` in the repo root) and open `signals.html?design=tiles`.
- Every tile, and "At a glance", now opens its subject in the central viewer.
- "All sections, one page" is the released page.
- Without `?design=tiles` the page is the released page: the host isn't requested, and every section shows as on main (A1–A4).
- `?cap=1..15` exists only to test eviction and to measure retention; the default is 3.

## 2. What was built (in batches, all on this branch)

**Batches**, each brought to a passing state before the next:
1. Light and ocean: spectral fingerprints, ocean swell with its directions, animal calls.
2. Solid Earth and air: the seismic recording, its two-station comparison and normal modes; infrasound.
3. Fields and upper air: Schumann days and the 21-year grid; magnetic field; the ionosphere subject (the GloTEC explanation and the ionogram).
4. Sun, space and human-made: solar X-rays, radio sky, human-made radio (diagrams and band plan).
5. The overview ("At a glance").

The first three subjects (satellite, underwater sound, gravitational waves) are unchanged from the reviewed layout.

### Host (`signals-tiles.js` 26,216 → 30,928 B; CSS unchanged at 8,195 B)

- **All fourteen subjects and the overview are hosted.** A subject is one or more released sections, moved unchanged and in released order into the viewer.
  - The ionosphere subject carries the GloTEC model explanation (`#glotec`) and the ionogram (`#ionosphere`), as the tile already says.
  - The catalogue (`sg-cat`) is replaced by the tiles. It stays hidden, not moved, and is intact on the released page.
- **Anchors keep working:**
  - `#<subject>` opens that subject.
  - `#ionosphere` goes to the ionogram's heading, as on the released page.
  - `#glotec`, or any element id inside a hosted section, opens its subject and puts that element below the header.
  - An anchor the host doesn't own (the catalogue) opens the released full page.
- **Overview:** its released disclosure is open inside its own subject. Closing it still stops a load, by its released rule.
- **Explanatory text:** only the leading explanatory paragraphs move into "About this signal", and only in a section that has a stage. Sections that are explanation only (the GloTEC note) stay exactly as released. Every "Where:" line and dated tag line stays where released.
- **Status** is derived from all of a subject's views: Loading…, Playing, Ready, "Ready; one part couldn't load", "Couldn't load", "Not loaded", or "Released".
- **Fit guard (GPT recheck note 2):** `fitStage()` now checks `fit === null`, so a recorded position of 0 is still a pending fit.
  - D2o covers it: Open pressed from the very top of the page still fits the whole picture.
  - The break `d2-fit-zero` (the old `!fit`) fails D2o: the picture was not fitted (top 409, bottom 939 in a 720 px window). The boundary GPT noted was real.

### Lifecycle adapters (each module changed as little as possible)

| Module | Change | Bytes (main → branch) |
|---|---|---|
| `signals-spectral.js`, `-infrasound.js`, `-schumann.js`, `-magnetic.js`, `-solar.js`, `-iono.js` | The released pagehide release becomes `rel(m)` (pagehide calls it unchanged). Exports added: `pause` (stops a load in progress with "Stopped when you left this subject…"), `resume` (nothing to do), `release(m)`. | 18,481 → 18,760; 17,652 → 17,931; 13,838 → 14,117; 13,635 → 13,914; 24,991 → 25,270; 6,189 → 6,468 |
| `signals-radio.js`, `signals-bandplan.js` | As above (pause also stops a "building" draw), plus a read-only `state` getter (these had none). | 13,199 → 13,537; 19,983 → 20,321 |
| `signals-animals.js`, `signals-seismic.js` | As above. Pause also pauses playing audio with "Paused because you left this subject. Press Play to continue." The resize redraw is skipped while the panel isn't displayed (see §3). | 54,829 → 55,290; 51,834 → 52,309 |
| `signals-radioastro.js` | It already had `release(msg)`; `pause`/`resume`/`release` are exported. | 17,049 → 17,283 |
| `signals-seismic-compare.js`, `signals-seismic-modes.js` | The released `close` export now passes its message through (`m => close(m)`). The host adapts pause and release to it. | unchanged sizes |
| `signals-swelldir.js`, `signals-schumann-longterm.js`, `signals-soundscape.js` | No change: the host adapts their released `close(msg)`. | — |
| `signals.js` (§3 swell) | Its pagehide "stop while loading" becomes `stop(m, any)`. New `window.__signalsLife` with `pause` (stop while loading) and `release` (any state; notifies the directions panel through its released bridge). | 23,304 → 23,683 |
| `signals-overview.js` | No change: the overview's loader owns its state. | — |

**Loaders:** 16 new cancel hooks in `signals.html` (22 in all): sf, ss, sc, nm, si, sr, sl, sm, io, sx, ra, bp, mk, swd, sa, ov.
- Each `cancel(m)` uses the loader's own released stop steps: generation bump, drop, button and status reset.
- The overview hook also exposes its state and a `release`.
- The seismic loader keeps its older form. Its hook uses the button's own disabled state and the generation counter, without restructuring it.

**Released rules deliberately kept:**
- The 21-year Schumann grid stops when its section is left (its loader's hashchange rule), so leaving the Schumann subject releases that view and says "Stopped: you left this section." D2e checks this.
- The overview loader stops a load in progress when the hash leaves `#overview`.

### Pins

`signals.html` re-pins (SRI and `?v=202612171500`) the six D-1 modules, the host files and the 13 changed D-2 modules. `signals.js?v=` is bumped too (it has no SRI). `phase1/signals/tiles/pins.py` lists them.

## 3. Defect found and fixed during D-2

**Hidden panels failed on redraw.** Hiding a subject (`hidden`, so `display: none`) fires the panels' resize observers at zero size.
- For animal calls and the seismic recording the redraw threw, and the module marked itself failed: "Couldn't load blue whale (the observation could not be shown)".
- **Fix:** the redraw is skipped while the panel isn't displayed, and runs normally when it is shown again. On the released page these panels are never hidden, so its behaviour is unchanged.
- D2e and D2f now check every subject: nothing fails while hidden, and on return each subject is redrawn exactly as before. The break `d2-hidden-redraw-fails` fails D2e.

## 4. Correction to earlier break evidence (test harness)

**What went wrong:**
- In break mode, the suite serves the deliberately broken module and re-pins the page.
- The lifecycle tests' gate routes called Playwright's `route.continue()`. That bypasses the earlier route serving the broken copy, so the browser received the original file and its SRI check failed against the re-pinned page.
- As a result, the break **`landsat-pause-keeps-load` was reported "caught" in the D-1, R1 and layout-fix packets only because the module never loaded** ("`__sgLandsatState` is not defined"), not by the check meant to catch it.

**Fix and recheck:**
- All gate routes now use `route.fallback()`. In this packet that break is caught by **F1**, a real late commit after leaving.
- The other module breaks in those packets (`s1-pause-noop`, `sound-no-pause`, `gw-resume-plays`) were caught by behaviour checks (F8, F14, F22) and are caught the same way here.
- No served code was affected. The protection itself held; only the evidence for that one break was unsound.

## 5. Preservation map

The full map is in `preservation-map.json` (generated by `preservation-map.py`). Each released section's markup is byte-equal to main except §1 satellite and §12B gravitational waves: their D-1 code-size and lifecycle wording, disclosed in D-1.

| Section | Subject | Heading | Controls | Where line | Credit | Markup equal to main |
|---|---|---|---|---|---|---|
| overview | overview | ov-h | ov-open | — | — | yes |
| em | em | em-h | em-open, s2-open, s1-open | 1 | 1 | D-1 change |
| spectral | spectral | sf-h | sf-open | — | 1 | yes |
| swell | swell | sw-h | sw-open, swd-open | 1 | 1 | yes |
| sound | sound | sd-h | sd-v1, sd-v2, sd-open, sdd-retry | 1 | 1 | yes |
| calls | calls | sa-h | the four recording buttons | in panel | 1 | yes |
| seismic | seismic | ss-h | ss-open, sc-open, nm-open | 1 | 1 | yes |
| infrasound | infrasound | si-h | si-open | 1 | 1 | yes |
| schumann | schumann | sr-h | sr-v1, sr-v2, sr-open, sl-retry | 1 | 1 | yes |
| magnetic | magnetic | sm-h | sm-open | 1 | 1 | yes |
| glotec | ionosphere | gt-h | none (explanation only) | — | — | yes |
| ionosphere | ionosphere | io-h | io-open | 1 | — | yes |
| solar | solar | sx-h | sx-open | 1 | 1 | yes |
| radio | radio | ra-h | ra-open, bp-open | — | — | yes |
| radioastro | radioastro | mk-h | mk-open | 1 | 1 | yes |
| gw | gw | gw-h | gw-open | 1 | 1 | D-1 change |

**Statements and placement (D2m):**
- Every released text in every subject section (paragraphs, list items, table cells, captions, buttons, labels, links) is present on the flagged page, compared as a sorted multiset with the unflagged page.
- Every "Where:" line is a direct child of its section, before its stage, never in About.
- About appears only where there is a stage.

**Anchors (H14–H16):** 16 inbound section anchors (as linked from other pages) and 15 in-page link targets each open their subject with the target on screen below the header. `#glotec` opens the ionosphere subject with both of its sections. Following anchors loads nothing and raises no error.

## 6. Evidence

**Focused suite (`phase1/signals-tiles-proof.test.cjs`): 508 passed, 0 failed.** The identified log is at HEAD `679f4071` (code `76e8e2d8`).

New group D2, run per subject (each check is noted with what it shows):
- **D2a:** the subject routes in the host, with focus on its heading.
- **D2b:** every view opens and reaches Ready inside the viewer.
- **D2c:** its pictures and charts are drawn.
- **D2d:** no sideways scroll at 1440 px.
- **D2e:** leaving keeps loaded views, and none fails while hidden.
- **D2f:** returning shows it Ready and redrawn exactly as before.
- **D2g:** no page errors.
- **D2h:** leaving during each view's data load stops it honestly, and it never turns ready later (data held by a route gate).
- **D2i:** leaving during each code load cancels the loader; nothing opens later, and Open works afterwards.
- **D2j:** dependent views (swell directions; the 21-year grid) stop when their subject is left during load, and the main view is kept.
- **D2k:** at cap=1, walking twelve subjects releases each previous one through its own release. Returning says "Released: open again to reload", and Open reloads it.
- **D2l:** animal calls and the earthquake recording pause when left, say so, and don't restart on return.
- **D2m:** statements and Where lines, as in §5.
- **D2n:** at 390 px, every subject opens with no sideways scroll.
- **D2o:** the fit guard, as in §2.

Groups A–K from D-1 and the layout steps all still pass. Where they assumed unported subjects, they were updated:
- B7: every tile routes in the host.
- B8: At a glance is hosted.
- B10: all subject sections are in the viewer, and the catalogue is hidden.
- H4–H12: the exit to the released page is now via "All sections, one page".
- H13: a catalogue anchor opens the released page.
- J: the fault points follow the new setup code (the partial-move fault now throws while moving the sixth section, animal calls, after five have moved).

**Deliberate breaks: 40/40 fail.** Each break run stops at its first detected failure (normal runs check everything); logs are in `logs/breaks/` with `SUMMARY.txt`.
- **The 30 earlier breaks** are all caught as before. `landsat-pause-keeps-load` is now caught by F1 (see §4). `host-hides-unported` is repurposed: every tile is sent to the full page, and B6 catches it.
- **The 10 new breaks:**

| Break | Caught by |
|---|---|
| `d2-module-pause-noop` | D2h magnetic |
| `d2-release-noop` | D2k: magnetic not released at cap 1 |
| `d2-loader-cancel-noop` | D2i magnetic |
| `d2-hidden-redraw-fails` | D2e calls |
| `d2-audio-keeps-playing` | D2l seismic |
| `d2-swell-pause-noop` | D2h swell |
| `d2-anchor-to-full` | H14: the page left the host |
| `d2-about-without-stage` | D2m glotec |
| `d2-fit-zero` | D2o |
| `d2-second-section-hidden` | H14 |

**Every SIGNALS suite on this branch and on main** (`suites-branch-vs-main.json`; logs in `logs/suites-branch/` and `logs/suites-main/`):
- Equal on both: c8-solar-ids 29/0, infrasound 122/0, iono-ui 38/0, landsat 95/0, magnetic 110/0, nav 3886/0, overview 46/46, radio 35/0, radioastro 57/57, schumann 153/0, seismic-targeted 53/0, seismic 80/0, solar 76/0, sound 87/0, signals-ui 66/0.
  - The magnetic suite needs the retained raw file. It was staged from the Mac's `_source-data/signals-magnetic/`, for both trees.
- iono-disabled: "not run" on both; it applies only to pre-activation trees.
- **Branch-only failures.** All are size caps or "unchanged against the released file" gates that a module change trips by design; none is a behaviour failure.

| Suite | Branch / main | Branch-only gate failures |
|---|---|---|
| animals-ui | 107/1 · 108/0 | 19a module ≤ 55,000 B: **55,290** |
| bandplan-ui | 77/3 · 80/0 | 0b, 0c module and first Open ≤ 20,000 B: **20,321**; 0g radio module unchanged against its base |
| gw-ui | 178/1 · 179/0 | 1h module ≤ 30,500 B: 32,843 (D-1) |
| iono-activated | 54/1 · 55/0 at rev 1; **55/0 now** | 0e was a real source-drift failure (see §11), not by design; fixed |
| s1pair-ui | 52/7 · 55/4 | 0b hard-coded `?v=` string; 0c module ≤ 15,000 B: 15,936; 0i landsat/s2pair unchanged (D-1). 0e–0h fail on main too |
| s2pair-ui | 88/1 · 89/0 | 0d module ≤ 15,000 B: 15,998 (D-1) |
| schumann-longterm-ui | 110/1 · 111/0 | 0g the Feb 2023 module unchanged against its frozen base |
| seismic-compare-ui | 89/2 · 91/0 | §6 module byte-identical to main; §6 loader line unchanged |
| seismic-modes-ui | 101/3 · 104/0 | seismic and compare modules byte-identical to the base; loader lines unchanged |
| soundscape-ui | 78/2 · 80/0 | 0e module ≤ 15,000 B: 15,343; 0i §4 files unchanged (D-1) |
| spectral-ui / spectral-oli-ui | 86/1 · 87/0 and 84/1 · 85/0 | module ≤ 18,500 B: **18,760** |
| swelldir-ui | 80/2 · 82/0 | 0f `signals.js` integration delta ≤ 1,500 B: **1,802**; 0i `signals.js` minus the bridge equals the released file |

**Proof-local manifest** against GloTEC's 202 paths: added 2, changed 21, removed 0 (`e9339e29…f13f`).
- Added: the two host files.
- Changed: `signals.html`, `signals.js` and 19 modules.
- No other page and no data file changed.

## 7. Measured costs and retention (`measure-d2.json`)

Measured in headless Chromium against a local uncompressed server, at 1440 × 900. Every receipt carries `codeIdentity` (HEAD `7cbd0fb0`, the code of `76e8e2d8`, clean worktree, and the sha256 of every SIGNALS file).

**Page costs:**
- Host overhead on the flagged page: **39,123 B** (JS 30,928 + CSS 8,195), up 4,712 B from the layout step.
- Released page HTML: 140,670 → 148,861 B (+8,191 B over main: the loader hooks and pins, including D-1's +4,945 B). `signals.js` grows by 379 B.

**First open of each subject alone, using the scripted opening sequence in `measure-d2.cjs` `PLAN`.** For example: one animal recording (blue whale); the satellite with both comparisons; sound with the whole day; GW detector data without triggering its lazy audio. These figures are not every recording or optional asset, not a session ceiling, and not a full-cache total.

| Subject | Bytes | Code | Data | Requests | JS heap Δ | Canvases | Canvas Mpx | SVG nodes | Audio |
|---|---|---|---|---|---|---|---|---|---|
| overview | 13,432 | 13,432 | 0 | 1 | 996 KB | 0 | 0 | 510 | 0 |
| em (with both comparisons) | 796,834 | 58,423 | 738,411 | 13 | 1,128 KB | 7 | 6.59 | 0 | 0 |
| spectral | 44,875 | 18,760 | 26,115 | 2 | 1,064 KB | 0 | 0 | 36 | 0 |
| swell (with directions) | 288,162 | 15,696 | 272,466 | 3 | 1,619 KB | 0 | 0.16 | 206 | 0 |
| sound (with the whole day) | 805,802 | 45,133 | 760,669 | 6 | 1,242 KB | 2 | 0.44 | 24 | 1 |
| calls | 219,053 | 55,290 | 163,763 | 3 | 1,173 KB | 1 | 0.26 | 0 | 1 |
| seismic (three views) | 319,840 | 86,060 | 233,780 | 13 | 1,445 KB | 7 | 1.19 | 0 | 1 |
| infrasound | 19,673 | 17,931 | 1,742 | 2 | 1,022 KB | 0 | 0 | 189 | 0 |
| schumann (both views) | 74,736 | 28,112 | 46,624 | 4 | 1,214 KB | 0 | 0 | 5,610 | 0 |
| magnetic | 52,414 | 13,914 | 38,500 | 2 | 1,012 KB | 0 | 0 | 67 | 0 |
| ionosphere | 25,724 | 6,468 | 19,256 | 2 | 952 KB | 0 | 0 | 25 | 0 |
| solar | 41,525 | 25,270 | 16,255 | 2 | 1,088 KB | 0 | 0 | 59 | 0 |
| radioastro | 201,939 | 17,283 | 184,656 | 2 | 981 KB | 1 | 0.67 | 29 | 0 |
| gw | 75,765 | 32,843 | 42,922 | 4 | 1,012 KB | 1 | 0.02 | 34 | 0 |
| radio (both views) | 33,858 | 33,858 | 0 | 2 | 1,091 KB | 0 | 0 | 279 | 0 |
| **sum of these fifteen scripted sequences** | **3,013,632** | | | | | | | | |

**Retained after visiting and opening every subject in one page:**

| Cap | Subjects still loaded | Evictions | Canvases | Canvas Mpx | SVG nodes | Audio | JS heap Δ |
|---|---|---|---|---|---|---|---|
| 15 (nothing evicted; measurement only) | 15 | 0 | 18 | 8.84 | 1,472 | 3 | +3.95 MB |
| **3 (provisional default)** | radioastro, gw, radio | 12 | 2 | 0.64 | 342 | 0 | +3.21 MB |
| 1 | radio | 14 | 0 | ≈0 | 279 | 0 | +3.21 MB |

- The 21-year Schumann grid was released by its own rule during the walks, so its 5,610 SVG nodes don't appear in them.
- The JS-heap readings (+3.21 MB after the cap=3 and cap=1 walks) are observed in this environment. Loaded scripts aren't unloaded, which is a plausible contributor, but the script doesn't attribute retained objects. This reading is not shown to be an irreducible floor.
- The "≈0" at cap 1 is a −45,000 px inventory difference: the swell canvas is reset to its empty size on release.

**Under the default of 3:**
- The 0.64 Mpx after the cap=3 walk depends on visit order: it is the last three subjects visited, not a bound on every set of three.
- The largest sampled combination of three, the satellite with both comparisons + seismic (three views) + radio sky, holds about 8.45 Mpx (6.59 + 1.19 + 0.67), for the states sampled.
- `?cap=1..15` in this preview is a measurement and test override, so 3 is a default, not an unconditional maximum. RC will state its disposition and the resource budget explicitly.

Canvas pixels and JS heap are an inventory of the sampled states, not total browser, GPU, decoded-image or media memory. No real phone was measured.

## 8. Size caps: accepted by Chad (17 Dec)

Chad's decision: "new limits are fine by me, they were always going to go slightly over". He confirmed it with: "My acceptance of the §8 size caps stands; keep default retention at three."
- These are the named caps below. They are not a blanket permission to change other limits, or to replace behavioural assertions with candidate hashes.
- At RC: the size assertions are updated to these caps; final page and first-open totals and their comparison baselines are given; historical frozen-file gates are kept distinct from active build invariants.

The table as reviewed in rev 1 ("Proposed" is now the accepted cap; the host's 42,000 B is JS + CSS combined):

| Item | Current cap | Branch | Proposed | Note |
|---|---|---|---|---|
| `signals-animals.js` | 55,000 | 55,290 | 55,500 | +461 B adapter and hidden-redraw guard |
| `signals-bandplan.js` (module and first Open) | 20,000 | 20,321 | 20,500 | +338 B adapter and state getter |
| `signals-spectral.js` | 18,500 | 18,760 | 19,000 | +279 B adapter |
| `signals.js` integration delta (vs released) | 1,500 | 1,802 | 2,000 | +379 B lifecycle export |
| `signals-gw.js` (D-1) | 30,500 | 32,843 | 33,000 | as Chad accepted for UW 2.a |
| `signals-s2pair.js` (D-1) | 15,000 | 15,998 | 16,500 | as UW 2.a |
| `signals-s1pair.js` (D-1) | 15,000 | 15,936 | 16,500 | matches s2pair |
| `signals-soundscape.js` (D-1) | 15,000 | 15,343 | 16,000 | as UW 2.a |
| Host `signals-tiles.js` + `.css` | none yet | 39,123 | 42,000 | flagged page only |
| Subject default (loaded subjects) | provisional 3 | 3 | keep 3 (Chad) | largest sampled three ≈ 8.45 Mpx canvas; ?cap= is a test override |

**Byte-identity gates.** These assert that a module equals its released file: bandplan 0g, schumann-longterm 0g, seismic-compare §6, seismic-modes 0, soundscape 0i, swelldir 0i, s1pair 0i. *(Rev 1 wrongly listed iono-activated 0e here. It is an active current-tree build invariant, now passing; see §11.)*
- They would need re-basing to the reviewed candidate at RC, with the originals kept as historical rows. That is how Chad dispositioned the UW 2.a gates.
- The other modules' size statements on the page ("about N KB") still hold within about 1 KB.

## 9. Disclosures and limits

- **Layout scope.**
  - The twelve newly hosted sections keep their released internal layout (one column), inside the viewer.
  - No side-by-side rearrangement like the three reviewed subjects was attempted; that would be a later, separately reviewed step.
  - What changes for them: the central viewer, the subject bar, About (leading explanation only), and all lifecycle protections.
- **The 21-year Schumann grid** is released whenever the Schumann subject is left (its released loader rule), not only on eviction. Returning shows "Stopped: you left this section." and "Show the 21 years".
- **Seismic loader** keeps its older form. Its cancel hook relies on the button's disabled state and the generation counter.
- **Animal calls after a release** says "open it again to load" in the host's message; the released wording for this panel is "choose a recording".
- **Pre-existing, not changed:** §2 Spectral says its code is "about 15 KB", but the module is 18,481 B on main (18,760 here). Raised for a later wording fix.
- **Short screens (GPT note 1)** carry over: at 1280 × 720 the satellite fit can put its Where line partly under the header.
- **Not tested:** real phone, Safari, Firefox, screen reader, touch, production network, or total memory.
- **Size caps:** the four D-1 overruns and the four in §8 are within the caps Chad accepted (§8).
- **Correction:** the break-evidence correction in §4 applies to the earlier packets GPT reviewed.

## 10. What's next (each step on Chad's decision)

1. GPT reviews this complete preview.
2. *(Done: Chad accepted the §8 caps and kept the default of three; see §8.)*
3. RC preparation: re-base the byte-identity gates to the reviewed candidate, add the release manifest, and give GPT a final check. Production needs Chad's own exact-candidate Approve line.
4. Later and separate: any side-by-side layout for further subjects, and the pattern on other pages (recorded intention; not started).

## 11. Rev 2: GPT's D-2 review (R1, R2, N1) and Chad's decisions

**GPT's D-2 review** (REVISE, focused corrections) is filed unchanged: `reviews/2026-12-17-signals-tiles-d2-preview-review-gpt.md` (`daff745b…b800`).
- **Its original evidence ZIP** (`2aa0c45b…d713`, 108,078 B; rev 2 misquoted this hash as "…d42db") is **not committed**. It holds a copy of the committed ionogram display metadata (`code-inspection/phase1/signals/iono/gr13l/content.json`). Our project export safeguard (`check-activated` 0a/0f) refuses a duplicate of that payload anywhere in the tree, archives included. A separately labelled public-filing derivative made by GPT is committed instead (§12).
- The original stays in GPT's folder on the Mac, and this sha256 identifies it.

**Chad (17 Dec, verbatim):** "Bro, GPT's D-2 review is REVISE for focused corrections. File his review and evidence unchanged. Update the ionogram source and loader templates so regeneration preserves the lifecycle hooks, and pass the existing current-tree round-trip check—don't rebase that check into history. Restore the unrelated C4 PNG and qualify the cost/memory statements. My acceptance of the §8 size caps stands; keep default retention at three. Return the exact patched head with focused evidence for GPT's recheck before RC."

**R1: the ionogram regeneration invariant (active, current tree).** Rev 1 wrongly called 0e "by design". It is the current-tree inverse check, and it was failing because the builder's inputs lacked the lifecycle hooks.
- `phase1/signals/iono/signals-iono.src.js` now carries the same `rel(m)` release, and the `pause`/`resume`/`release` exports, as the served module.
- `phase1/signals/iono/loader.tpl.html` now carries the `__sgLoaders.io` cancel hook. The served loader equals the template with its key and SRI substituted.
- **Regeneration now reproduces the served files exactly:**
  - `build_iono.py` rebuilds `signals-iono.js` byte for byte (6,468 B, `899f5fa0…a8ea`), and `sources.html` and `SOURCE.json` unchanged.
  - Two served lines in `signals.html` were reconciled to the builder's own rules:
    - the overview loader's `?v=` follows the ionogram key (`202612171500`; its SRI is unchanged). `pins.py` now keeps that coupling.
    - the Open label says "two files, about **26** KB". The builder rounds 6,468 + 19,256 = 25,724 B, so the released "about 25 KB" was made untrue by the D-2 module change.
- **`signals-iono-activated`: 55 passed, 0 failed on the committed tree.** That covers:
  - 0e (round trip) and 0f (the inverse is clean);
  - 0a and 0b (the permitted image: exactly one copy, at its path);
  - the 0h refusals (exact acknowledgement, source link, autoscaled labels);
  - the 0i and 0j budgets, and 0l (overview builder check).

  Nothing in the check was moved into history or replaced by a candidate hash.
- **Controls:** on a local commit where the new export was removed from the source, and separately where the hook was removed from the template, 0e fails each time (54/1). Logs are in `reviews/evidence/2026-12-17-signals-tiles-d2-r1/logs/`; the control commits were discarded and never pushed.
- **Hosted ionogram behaviour** is in the focused suite (508/0 at this head). D2a–g cover Open, leave and return. D2h covers leaving during its data load, and D2i leaving during its code load followed by a retry. D2k covers cap=1 eviction and reopening.

**Found while fixing R1: the permitted image in a render.** Rev 1's render `d2-1440-ionosphere.png` showed the opened ionogram: a page screenshot containing a cropped part of the already permitted sounding (GPT inspected it; it is not one of the other retained soundings). Our project export safeguard rejects it **through its conservative ionosphere-filename rule**. That is a Mother Earth release check, not a finding that its pixels are a second canonical asset, and not a provider condition (see §12).
- It is removed from the tree, and `measure-d2.cjs` no longer renders the opened ionogram.
- **It remains in the pushed preview branch history** (from `679f4071`). The ionogram itself is published, with permission, on the live page. **Chad's decision (17 Dec): no history rewrite or force push.** The RC is built from current main with clean ancestry, so these preview commits are not merged into main. That does not erase them from the public preview branch.

**R2: the unrelated historical render.** `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png` is restored to main's exact bytes (105,003 B, `1bd5ab08…6c59`).
- **Cause:** running `signals-swelldir-ui` regenerates that screenshot, and rev 1 committed with `git add -A`.
- **Prevention:** commits now name their files, and the branch diff against main contains no other evidence change.

**N1: qualified statements** (in §7 and §8):
- The 3,013,632 B is the sum of the scripted sequences in `PLAN`; `measure-d2.cjs` comments now say so (comments only; the receipt is unchanged).
- The +3.21 MB is an observed reading, not an attributed floor.
- The 0.64 Mpx is order-dependent.
- 8.45 Mpx is a canvas inventory of sampled states.
- Default retention stays 3, with `?cap=` as a test override; RC will state its disposition.

**Chad's decisions:** the §8 caps are accepted, as named. Default retention stays at three.

**The break-evidence correction (§4)** stands as GPT accepted it. The earlier `landsat-pause-keeps-load` negative-control claim is withdrawn, and the corrected route catches a late commit. Earlier independently observed normal cancellation is not affected.

**Results at this head:**
- `signals-tiles-proof` 508/0.
- `signals-iono-activated` 55/0, with both controls failing 0e.
- `signals-overview-ui` 46/46, `signals-iono-ui` 38/0, `signals-ui` 66/0.
- Since rev 1 the served files changed only in `signals.html`: the overview `?v=` and the ionogram Open size. Every module and the host are byte-identical to rev 1.
- Proof-local manifest against GloTEC's 202 paths: added 2, changed 21, removed 0 (`67458e86…abf4`); only `signals.html` differs from rev 1's manifest. Its size is unchanged at 148,861 B.

## 12. Rev 2.1: GPT's rev 2 recheck (PASS) and record tidy-ups

**GPT's focused recheck** at `ffd1c02c` is **PASS for RC preparation**. It is filed unchanged:
- review: `reviews/2026-12-17-signals-tiles-d2-r1-recheck-gpt.md` (`aeb0f158…c47f`);
- evidence ZIP: `reviews/evidence/2026-12-17-signals-tiles-d2-r1-recheck-gpt/` (`860a4b48…15cb`).

**Public-filing derivative of GPT's D-2 evidence:** `reviews/evidence/2026-12-17-signals-tiles-d2-preview-review-gpt/SIGNALS-TILES-D2-PREVIEW-REVIEW-EVIDENCE-PUBLIC-2026-12-17.zip` (`ef020564…3447`, 102,239 B).
- It is **not the original.** GPT made it by removing the one 18,257 B JSON member (the duplicate `gr13l/content.json`), refreshing the archive's checksum list and readme, and recording its origin and the omission.
- The original (`2aa0c45bc801a6e4483c26c39ca8ea59175dca8814aaa59477298935f42ad713`) is preserved unchanged in GPT's records.

**Chad (17 Dec, verbatim):** "Bro, GPT's focused recheck is PASS at ffd1c02c14249bbc087b84fabb39e9303f1b01cf. File his recheck, evidence and separately labelled public-filing derivative. Correct the hash and stale cap wording identified in his report. Record that the duplicate-copy restriction is our export safeguard; don't describe it as an explicit SANSA screenshot ban. Keep the screenshot excluded. Don't rewrite or force-push history. Prepare a clean RC from current main carrying the reviewed changes without the image-containing preview ancestry. Return the exact RC, manifest and pinned verifier for GPT's final review. No deployment yet."

**Who restricts what (per GPT's reading of the retained replies; no provider was contacted):**

| Authority | Recorded scope or requirement |
|---|---|
| SANSA Space Science, 8 Dec | Permission for the GR13L sounding of 2 May 2024 10:25 UT in Mother Earth, for noncommercial educational use. This includes site hosting and public-repository retention as the original PNG or a pixel-identical lossless WebP. Conditions: the acknowledgement and source link, overlays kept visibly separate, autoscaled values labelled. Other SANSA data, automated or bulk retrieval, or commercial use needs a separate request. |
| GIRO/LGDC, 7 Dec | Educational use as described is acceptable. A live feed needs a separate arrangement. |
| **Mother Earth export safeguards (ours)** | Exactly one pinned permitted WebP at its canonical path; the payload JSON only at allowlisted paths; no duplicate image or payload copies in evidence archives; a conservative filename rule for ionosphere images. |

The provider replies **do not** impose a one-copy rule or discuss screenshots or history. They also do not explicitly approve cropped or flattened screenshot derivatives. The screenshot stays excluded under our safeguard.

**Corrections made in this revision:**
- The original evidence hash is corrected (here and in STATUS).
- The restriction is attributed to our export safeguard.
- The stale "proposals for Chad" cap wording is removed from §9 and §10.
