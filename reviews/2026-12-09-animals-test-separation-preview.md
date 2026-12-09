# Animals test separation (animals-tab-ui section 13), 9 Dec 2026. Tests-only preview for GPT's review

9 Dec 2026 · Claude · **tests only.** Branch `animals-test-separation` from verified main `48872ef55ad16f385388a165cbaed0469b4076a1` (`git ls-remote`, tree clean). Change commit `0c5b3b259d40d9c00eec7b56e82736fc25e43132`; it touches one file, `phase1/animals-tab-ui.test.cjs` (+55 −295 lines). This record and the evidence are in the records commit that follows it. **No served file changed. No Animals feature change, merge, deployment or manifest.** C2 and the handover stay held.

**Chad (9 Dec):** "Go for the bounded Animals test separation … Map the `13*` preservation/integration assertions—including those currently passing. Separate release-time historical checks from checks that protect current behaviour. Keep current Animals functional checks active on current code. Don't move a useful current check into historical mode merely because it sits inside section 13. For historical checks, either retain their exact reviewed commit comparisons or retire them with a specific reason and replacement owner where applicable. No repinning to current files or blanket skips. Handle `tl-script-edited` and `mh-sources-section-edited` alongside the checks they prove. Retained controls must apply and fail their intended assertion; retire obsolete controls explicitly. Run the resulting functional suite and focused controls for the separation. Report counts separately for current and historical checks."

## 1. The mapping (all 122 section-13 assertions at main, passing ones included)
The full row-by-row table is `reviews/evidence/2026-12-09-animals-test-separation-preview/section13-assertion-map.tsv`. For each assertion it gives its result at main, its class, where it is now, and its owner.

| Class | At main `48872ef` | What it is | What happened |
|---|---|---|---|
| **Current** | 2 PASS | 13e sources.html (assessment card); 13f Earth now carries nothing of Animals (browser) | **Kept active on current code.** The assessment-card check no longer sits behind the availability chain of the retired Moon/Sun baselines. |
| **Current, new (extracted)** | — | **13c1:** the Animals tab link and menu link appear exactly once on each of the 7 other pages. **13c2:** the Animals Sources content: the zebra land-context block once, right after the zebra source paragraph; the Animals section; exactly one shortcut to it; all six source identifiers and the omitted Low-use class; never "private preview". | These are the **Animals guarantees that sat inside the pins** (13b, 13e moon/sun/sources, 13h), now checked on their own against current files, so the useful current part is not lost when the pins go. |
| **Historical, retained unchanged** | 42 PASS | 13a (history available) and the 41 commit-to-commit scope gates: each payload's exact file list (13j, 13m, 13o, 13r, 13t, 13v, 13y, 13aa, 13ac, 13ae, 13ag, 13ai, 13ak, 13am, 13ap, 13as, 13au, 13ax, 13ba, 13bd, 13bg), and each Animals maintenance commit changing only this suite (13n, 13p, 13s, 13u, 13w, 13z, 13ab, 13ad, 13af, 13ah, 13aj, 13al, 13an, 13aq, 13at, 13av, 13ay, 13bb, 13be, 13bh) | **Code unchanged.** They read commits, not the working tree, so they already are exact reviewed comparisons. They are counted separately in the run summary. Missing history fails them closed (§3.3). |
| **Retired** | 43 FAIL, 35 PASS (78) | The release-time preservation pins: 13b, 13c, 13d, 13k, 13q, 13x, 13ar; 13e moon.html ×9, sun.html ×4, sources.html ×12; 13f (Timeline baseline), 13g, 13h, 13i; 13aw ×13, 13az ×6, 13bc ×13, 13bf ×10 | **Removed, not skipped.** Each family is printed on every run as `RETIRED <id>: <what>. Owner now: <suites>`, followed by the shared reason (`RETIRED_13`, `RETIRED_WHY` in the suite). |

**Why the pins are retired, not frozen.** Each pin held a *current* file byte-identical to an earlier feature's baseline while Animals was being integrated:
- **Failing pins (43):** every later approved release legitimately changes these files, so they fail by construction.
- **Passing pins (35):** they guard only bytes that no Animals change touches, and they would break on the next legitimate change to those files.
- **What they asserted at their reviewed point** is already proven, from commits, by the retained historical gates: each payload changed exactly its listed files, and each Animals maintenance commit changed only this suite.

So a historical copy of each pin would duplicate those gates. A "current" copy would mean repinning to today's files, which is ruled out.

**Replacement owners:**
- **Served bytes:** the in-force release manifest and its pinned live verifier (162 paths).
- **Behaviour:** each feature's own suites. Per family:
  - **Moon:** `moon-*`;
  - **Sun:** `wispr-still-ui`, `parker-data-ui`, `sun-reference-ui`;
  - **Timeline:** `timeline-ui` and the `timeline-*` suites;
  - **Signals:** `signals-ui`, `signals-nav`, `signals-sound-ui`, `signals-animals-ui`, `signals-seismic-*`;
  - **Sky:** `sky-zoom-ui`, `sky-scene-ref`;
  - **Nature context:** `nature-context-ui`;
  - **Earth now's layers:** each layer's own suite, plus `layer-switches-ui` and `bare-earth-ui`;
  - **the header and tab order:** `signals-nav`.
- **"Earth now is clean" (T13):** the current 13f.
- **The Animals links and the Animals Sources content:** the new 13c1 and 13c2.

**One restated detail, disclosed.**
- **What changed:** the old pin checked the Animals shortcut as the literal text "Animals · Search".
- **Why it went stale:** on 1 Dec the Signals shortcuts were inserted after it, so the guarantee had been failing silently inside the 13e sources.html pin ever since (`shortcut: false` in its main output).
- **How 13c2 checks it now:** exactly one `#animals` link on the page. This states the guarantee (one shortcut) without the stale neighbour.
- **Everything else in 13c1/13c2** uses the pins' exact strings: the tab and menu lines, `CTX_SOURCES` and its position, the six identifiers, and "private preview".

**Unused helpers, disclosed.** The set-aside helpers and baseline constants the retired pins used (`sgOff`, `noLolapts` and the like) are left defined but unused. That keeps this change to assertions and controls only; removing them is a separate tidy-up, if wanted.

## 2. Fault controls (104 that targeted section 13)
The table is `section13-control-map.tsv`.

| Group | Count | Result |
|---|---|---|
| Kept: `as-sources-edited`, `as-sources-half-reverted` | 2 | Each applies and fails exactly `13e sources.html (assessment card)` (1 check failed) |
| Retargeted to **13c1**: `nc-index-tab-gone`, `nc-index-menu-gone`, `nc-sources-tab-gone`, `tl-page-animals-tab-gone`, `tl-page-header-edited` | 5 | Each applies and fails exactly 13c1 (1 check failed) |
| Retargeted to **13c2**: `nc-sources-id-gone`, `nc-sources-shortcut-gone`, `ctx-sources-edited`, `ctx-sources-dropped`, `ctx-sources-moved` | 5 | Each applies and fails exactly 13c2 (1 check failed) |
| Retired with their pins (removed from BREAKS and EXPECT) | 92 | All 92 now exit as "unknown break". None runs silently. (`retired-controls-refused-0c5b3b2.log`) |

**The two named stale controls:**
- **`tl-script-edited`** (proved 13g) and **`mh-sources-section-edited`** (proved a 13e sources.html pin) no longer even applied at main. The suite printed "edit did not apply", because the target text is gone: `const MIN_SPAN = 1` is now `let MIN_SPAN = 1`, and the Moon-height sentence was reworded. Logs: `main-48872ef-break-tl-script-edited.log`, `main-48872ef-break-mh-sources-section-edited.log`.
- **They are retired with the pins they proved.** Repointing them at today's text would be repinning.
- **On the branch** both exit as "unknown break".

## 3. Results (container; Chromium 158 headless; runs one at a time)
### 3.1 Full suite
| Run | Total | Current | Historical | Time |
|---|---|---|---|---|
| Main `48872ef` (unchanged suite) | 348 passed, 43 failed (391) | — (not split) | — | 286 s |

The main runs used a temporary local copy of the unchanged suite (never committed) that also prints each passing check, so that every assertion could be mapped. Their counts are those of the unchanged suite. Logs: `main-48872ef-*-with-pass-lines.log`.
| Branch `0c5b3b2` | **315 passed, 0 failed** | **273 passed, 0 failed** (269 outside section 13 + 4 in it) | **42 passed, 0 failed** | 291 s |

**Why the totals differ:** 391 − 315 = 76, which is the 78 retired assertions less the 2 new ones (13c1, 13c2). Outside section 13 the checks are unchanged: 269 at main, and 269 inside the branch's 273.

### 3.2 Section 13 alone (`SECTIONS=13`)
- **Branch:** 46/0 (current 4, historical 42).
- **Main:** 79 passed, 43 failed (122).

### 3.3 Focused controls
- **12 kept or retargeted controls:** each applies and fails exactly its intended check (§2).
- **92 retired controls:** all refused as unknown.
- **Missing history:** in a `--depth 1` clone of the branch, section 13 reports "NOT RUN 13a and the 41 historical scope gates … this counts as a failure". The result is historical 0 passed, 1 failed, while the 4 current checks still pass and run on current files.
- **No broad mutation pack** was run. The functional (non-13) BREAK controls are unchanged.

**Where the runs were made.** Every run above was made at the final change commit `0c5b3b2`: the full suite, section 13, the 12 control runs, the 92 refusals and the shallow-clone control. (An earlier pre-amend commit, `f2c3992`, differed only in the wording of the missing-history NOT RUN message; it was never pushed, and nothing is reported from it.)

## 4. Scope check: zero served changes
From `scope-check-0c5b3b2.txt`:
- **Files changed against main:** 1, `phase1/animals-tab-ui.test.cjs`.
- **The 162 in-force served paths:** `git diff --quiet` over them exits 0.
- **Outside `phase1/`, `reviews/`, `docs/` and `*.md`:** nothing changed.
- **`release_manifest.mjs --check`** on a clean export: "equal: 162 paths".
- **No Animals file** (`animals.html`, `animals*.js`, `assets/animals/`) changed.

## 5. Carried, unchanged
- **Held:** C2 and the handover.
- **Still open:**
  - Chad's two privacy decisions;
  - the older Sources overflow at 320 px;
  - the activation local-mode limit;
  - untested surfaces: device, VoiceOver, bfcache, network, audio timing and transfer sizes.
- **Branches:** the merged `signals-histgates` and `signals-sound-1c` branches are still to be deleted at the next close-out.
