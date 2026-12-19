# Sun globe idle pausing: WP1 records, WP2 harness repair, WP3 branch preview

**Rev 3, 19 Dec 2026 · Claude · for GPT's focused recheck.**
- Rev 1 (`0af7a8974bc0612b5f883941a30ab5634ef939e6`): REVISE R1–R3, answered in §R.
- Rev 2 (`75dcbeb1172494adbf91be45b41d3bb3191ee7d6`): REVISE one failure path, answered in §R3; Chad's decisions are recorded there.
- §3 is kept as the rev 1 record where it is not superseded. Branch `sun-pause-preview` (from the assessment head `712ef375`, which is from main `e3fc3b51eb01afef7a30ce0c4306764253b9d447`).
- **Not merged or deployed.** Main and the live site are unchanged, and the 208-path pins (`6800446f…bfff0c` / `76c58a2d…cb86`) stay in force.
- **Unchanged:** `sun-isois-proto`, Moon pages and modules, C1 and Unified Workspace. No acquisition or provider contact.
- **Authority:** Chad's 19 Dec message, recorded verbatim in `docs/concepts/SUN-COMPLETION-ASSESSMENT.md` §8, with his E1–E8 and GPT's rev 2 recheck PASS (filed unchanged).

**Commits:**

| Step | Commit | What |
|---|---|---|
| WP1 records | `261e65615c516425cde424b757f94da5bd855a16` | GPT's recheck and evidence filed unchanged; E1–E8 recorded; Sun checklist rev 5; START-HERE §6.3d/§6.4 |
| WP2 harness | `2c3cffe07c6a4fa33d3f177677b0c8f9d605bc95` | `phase1/skycraft-ui.test.cjs` only |
| WP3 page and suite | `83438314273b1cc80e527675557827e69ea1ebf1` | `sunglobe.js`, `sun.html` (cache key), `phase1/sun-pause-preview.test.cjs` |
| Rev 1 record and evidence | `0af7a8974bc0612b5f883941a30ab5634ef939e6` | this file (rev 1), `phase1/sun-pause-cache.cjs`, `reviews/evidence/2026-12-19-sun-pause-preview/` |
| Rev 2 code and suite | `f92337e85d354a1a5eec0ed8ea23f53549095223` | GPT's review filed unchanged; `sunglobe.js` gate rev 2; `phase1/sun-pause-preview.test.cjs` rev 2 |
| Rev 2 record and evidence | `75dcbeb1172494adbf91be45b41d3bb3191ee7d6` | this file (rev 2), S14b checklist row, `reviews/evidence/2026-12-19-sun-pause-preview-r2/` |
| Rev 3 code and suite | `e170ce60eebac186975384c8d1e54174afe7b55a` | GPT's rev 2 recheck filed unchanged; failure shutdown; suite rev 3 |
| Rev 3 record and evidence | the branch head reported with it | this file (rev 3), `reviews/evidence/2026-12-19-sun-pause-preview-r3/` |

Times are SAST. Runs are headless desktop Chromium with SwiftShader (Playwright 1243 build), 1440 × 900 unless stated, with pinned hub fixtures.

## R3. Rev 3: GPT's rev 2 recheck (one failure path) and Chad's decisions

- **GPT's rev 2 recheck:** REVISE one failure path before RC; R1–R3 otherwise supported. Filed unchanged: `reviews/2026-12-19-sun-pause-preview-r2-recheck-gpt.md` (sha256 `26fc97e1…9200`) and evidence `reviews/evidence/2026-12-19-sun-pause-preview-r2-recheck-gpt/SUN-PAUSE-PREVIEW-R2-RECHECK-EVIDENCE-2026-12-19.zip` (sha256 `65bd669c…`). All 36 entries of its `SHA256-MANIFEST.json` check.
- **Chad (19 Dec), verbatim:** "i accept the +1,450 B allowance, ≤250 ms late-start unhide exception, retaining the draw guard, and carrying the pre-existing no-IO sizing defect without separate work. GPT rechecked exact head `75dcbeb1172494adbf91be45b41d3bb3191ee7d6`: REVISE one failure path before RC. Read and file his recheck/evidence unchanged. Stop rendering when sizing retries fail, and add a focused check proving the renderer stays stopped after failure and subsequent events. Preserve R1–R3 and report any further byte departure. Return the revised head; no production approval yet. Backlog consolidation still waits for Sun close-out."
- **Decisions now recorded:**
  - `sunglobe.js` allowance **+1,450 B (≤ 33,595 B)** for this change; all other allowances unchanged.
  - Late-start first-reveal canvas unhide **≤ 250 ms** (bounded headless desktop evidence, not a paint/composite guarantee). Ordinary unhide ≤ 100 ms and actual first draw ≤ 100 ms are kept.
  - The draw-after-match guard is **kept**; its browser mutation (`no-draw-wait`) is still not caught and stays a disclosed gap.
  - The pre-existing no-IntersectionObserver late-start sizing defect is **carried as a known limitation**, with no separate work.

### R3.1 The correction
- **Before:** the exhausted-size exit called `fail()`, which sets `dead` and hides the globe but didn't stop the renderer. With `dead` set, the gate (the only thing that pauses or resumes) returns early, so a hidden failed globe kept drawing.
- **Now:** the exit is `return globe.pauseAnimation(), fail('The globe could not be sized.')`. It stops first, then fails closed.
- **Nothing can restart it afterwards.** `resumeAnimation()` is called only from the gate, and the gate returns for a `dead` globe. Controls, mode radios, `SunGlobe.resize()` and the window resize handler only set the view or size; none starts drawing.
- **Bytes:** `sunglobe.js` **33,594 B, +1,449 B** against the accepted +1,450 B. The added 24 B were offset by `n % 20 || fit()` and two shorter comment phrases (meaning kept). `sun.html` and the other files are unchanged. **No further byte departure.**

### R3.2 Focused evidence (rev 3, `reviews/evidence/2026-12-19-sun-pause-preview-r3/`)
| Check | Result |
|---|---|
| Focused suite rev 3 (`logs/sun-pause-preview.log`) | **46 passed, 0 failed** (44 + 2 new) |
| New: after the exhausted-size failure, settled 2 s | **0 frames** |
| New: after page hidden/visible, tile choices (Parker, Reference, Recent, Reference), controls (west, zoom in, near), both mode radios, scroll into view, `SunGlobe.resize()`, and a window resize 1440→1300→1440 | **0 frames in 2 s**; still "Sun globe unavailable"; canvas never shown |
| Failure itself | "The globe could not be sized. The spacecraft drawing does not need it.", 81 frames / 1320 ms after the latest reveal; 0 shows |
| Timing, this run | viewer draw 19.7 / visible 34.4 ms; scroll 13.5 / 27.4 ms; late start 81.5 / 146.5 ms (≤ 100 / ≤ 100, and ≤ 100 / ≤ 250 accepted) |
| No-IntersectionObserver late start (carried limitation) | sized in 5.17 s, as released |
| **BREAK `no-fail-stop`** (the shutdown removed) | **fails 44/2**: the hidden failed globe draws 120 frames in 2 s |
| BREAK `show-on-limit` (string updated to the new line) | fails 43/3 |
| BREAK `no-generation` | fails 45/1 |
| Cache check (`sun-pause-cache.cjs`, rev 3 trees) | **17/0** |


**Reused, not rerun (attributed to rev 2, Claude).** The rev 3 code change is limited to the exhausted-size exit line and two comment phrases, so these are reused:
- the other seven break results;
- `sun-tiles-preview` 173/0, `wispr-still-ui` 22/0, `skycraft-ui` 88/0;
- full-page `sun-globe` 103/0, `sun-reference-ui` 120/0, `parker-data-ui` 52/0.

They were run on `f92337e8`. They are not presented as fresh.

## R. Rev 2: GPT's review R1–R3 answered

**GPT's review: REVISE before RC** (`reviews/2026-12-19-sun-pause-preview-review-gpt.md`, sha256 `76b95f6d…cab`; evidence zip `reviews/evidence/2026-12-19-sun-pause-preview-review-gpt/SUN-PAUSE-PREVIEW-REVIEW-EVIDENCE-2026-12-19.zip`, sha256 `17f15acb…`). Both filed unchanged; all 16 entries of its evidence manifest check.

**Chad (19 Dec), verbatim:** "Bro, GPT reviewed exact preview head `0af7a8974bc0612b5f883941a30ab5634ef939e6`: REVISE before RC. Read his review and evidence directly in `~/Documents/ChatGPT/Mother Earth/` and file them unchanged. Address R1–R3: safe sizing/reveal, no-IntersectionObserver recovery, and explicit timing checks. Return the revised head and focused browser/fault evidence under the existing caps; report any necessary departure. Backlog alignment is confirmed. Leave repository consolidation until Sun is reviewed and closed out. GPT will continue reviewing incoming specs and updating the same master meanwhile. No production merge or deployment yet."

### R.1 The gate, rev 2 (`sunglobe.js`)
- **Eligibility.**
  - With IntersectionObserver: the page isn't hidden, the globe is in view, and it has a box.
  - **Without IntersectionObserver: page visibility only.** A zero box no longer pauses, so the no-IO page behaves exactly as released (R2); the disclosed contract is unchanged.
- **Pause:** `pauseAnimation()`, canvas hidden, generation `gen++`.
- **Return:**
  1. `tick()` (freshness);
  2. `fit()` (width and height of the box, skipped while the box is zero);
  3. `resumeAnimation()`;
  4. then a per-frame wait.
- **The wait shows the canvas only when, at that moment,** the canvas's width **and height** equal the box's, **and** the renderer has drawn a frame since that match was first seen (`renderer.info.render.frame` advanced). A mismatch resets the "draw after match" requirement (R1).
- **Superseded reveals:** each wait belongs to its generation; a pause or a newer reveal retires it (R1).
- **No unconditional reveal.** Every 20 frames without a match, `fit()` is applied again. After 80 frames (about 1.3 s at 60 frames a second) the globe **fails closed** through the module's existing `fail()`: "Sun globe unavailable — The globe could not be sized. The spacecraft drawing does not need it." The canvas is never shown at the wrong size, and the page isn't left blank without words (R1).
- Controls still never call the gate. Freshness, timers and fetches are unchanged.

### R.2 Sizes against E8: **a cap departure** (base `e3fc3b51`, committed bytes)

| File | Base | Rev 1 | **Rev 2** | Cap (E8) |
|---|---|---|---|---|
| `sunglobe.js` | 32,145 | 33,334 (+1,189) | **33,595 (+1,450)** | +1,200 (≤ 33,345): **exceeded by 250 B** |
| `sun.html` | 17,531 | +0 | +0 | ≤ +64: met |
| `sun-tiles.js`, `sun-tiles.css`, `craft.js`, `parkerdata.js`, `wisprstill.js`, Moon | — | +0 | +0 | +0: met |

- **How the 250 B arises:** GPT's R1 requirements (height check, draw-after-match, generations, re-fit and the fail-closed exit) add about 260 B to rev 1's +1,189 B.
- **What was tried:** a first readable rev 2 measured +1,613 B and was tightened to +1,450 B (shorter comment, compact retry structure). Going lower means minified-style code with the rule's explanation removed, which the project's readability rule rules out.
- **No byte was taken from unrelated released code.**
- **Chad's decision (E8 departure):** raise the `sunglobe.js` allowance to **+1,450 B (≤ 33,595 B)** for this change, with every other cap unchanged; or send it back for a different design.

### R.3 Timing (R3): asserted, and what each number is
- **First actual draw:** ≤ 100 ms after the reveal, asserted for the viewer, scroll and late-start reveals. This is the assessment's original target.
- **First visible frame** (the gate showing the canvas, timed by a MutationObserver; not a measured paint or composite):
  - ≤ 100 ms asserted for ordinary reveals;
  - ≤ 250 ms asserted for the **late-start first reveal only**, as a **proposed bounded exception pending Chad**, not an accepted target.
- **Missing or non-finite times fail.**
- **Timing fault control:** `BREAK=slow-resume` delays the resume by 150 ms and must fail the timing checks.

### R.4 New checks (suite rev 2: **44 passed, 0 failed**, `phase1/sun-pause-preview.test.cjs`)
- **Section 6, height-only mismatch.** globe.gl's width and height setters are stubbed (its width setter re-applies its stored height, which would mask the case), then the renderer is set to 558 × 900 in a 558 × 558 box while paused. On reveal, the canvas **stays hidden** (0 shows in 700 ms, globe still available). Once the size is corrected, it's shown, filling its box at that moment.
- **Section 6, superseded then exhausted.** Both setters are stubbed with a 1440 × 900 renderer, and a reveal starts waiting. After 600 ms, a pause and resume **in one task** (emulated page hidden then visible) starts a new generation. The failure comes **81 frames / 1.33 s after the second reveal**, so only its own wait counted; the earlier wait had about 36 frames. The end state is "Sun globe unavailable — The globe could not be sized…", with **0 shows**.
- **Section 7, no IntersectionObserver:**
  - a hidden stage keeps drawing (120 in 2 s), as released;
  - an emulated hidden page pauses (0);
  - page visible again while the stage is still hidden: drawing resumes;
  - then a **globe tile** (the visitor path, no test event): visible, filling its box, drawing (115 in 2 s);
  - **late start while hidden, then a tile:** not paused or hidden, and sized by the host's resize in **4.40 s** in the run of record (4.08 s in another). See the finding below.
- **Timing (section R.3)**, run of record `reviews/evidence/2026-12-19-sun-pause-preview-r2/logs/sun-pause-preview.log` (values vary by run):
  - viewer reveal: draw 8.2 / visible 23.2 ms;
  - scroll reveal: 15.1 / 30.7 ms;
  - late start: 56.9 / 115.1 ms.
- **Earlier figures:** other full runs gave late start 66 / 127 ms and 89.7 / 161.7 ms.

### R.5 A pre-existing released defect, demonstrated on exact main (not caused by this change)
- **What happens:** after the globe library arrives while the Sun viewer's globe stage is hidden (late start), globe.gl can **ignore the first resize** when the stage is revealed. The canvas then stays at the window's size (1440 × 900 in a 558 box) **until a later resize**.
- **Measured** in a full-order run of the same suite against **exact main `e3fc3b51`** (main's `sunglobe.js` and tree): the host's `SunGlobe.resize()` → `globe.width(558)` ran at the reveal, but the size took about **4.3 s**, corrected only by the next resize. In isolation, main sized within about 150–200 ms. Evidence, in `reviews/evidence/2026-12-19-sun-pause-preview-r2/`: `late-start-compare.json` (with its script), `full-order-on-main.cjs`, `logs/full-order-on-main.log` and `logs/full-order-candidate-instrumented.log`.
- **On this candidate:**
  - **with IntersectionObserver (normal browsers):** the gate's re-fit corrects it and the canvas stays hidden until it fits (115.1 ms to the first visible frame in the run of record). This change improves the released behaviour here.
  - **without IntersectionObserver:** behaviour is as released (4.40 s in the run of record).
- It is not fixed separately. It's reported for Chad's disposition (carry as a released limitation, or a separate small item).

### R.6 Deliberate breaks, rev 2 (each must fail)
All in `reviews/evidence/2026-12-19-sun-pause-preview-r2/logs/sun-pause-preview-break-*.log`.

| Break | Result | Caught by |
|---|---|---|
| `no-pause` | 35/9 | hidden frames |
| `no-resume` | 23/21 | no drawing after a reveal |
| `resume-before-fresh` | 43/1 | expired picture at the first draw |
| `control-resumes` | 43/1 | controls while hidden |
| `canvas-shown` | 32/12 | retained frame on reveal |
| `width-only` | 42/2 | height-only mismatch shown |
| `show-on-limit` | 43/1 | exhausted wait reveals instead of failing closed |
| `no-generation` | 43/1 | superseded reveal's wait counted (failure after fewer than 75 frames) |
| `slow-resume` (timing fault) | 38/6 | ≤ 100 ms draw and visible assertions; superseded timing |
| **`no-draw-wait`** | **44/0: not caught** | — |

- **Why `no-draw-wait` isn't caught.** globe.gl re-registers its animation-frame callback before the gate's wait re-registers its own, so within any frame the globe draws first and the wait checks after. A size match the wait sees therefore always already has a frame drawn at that size, in Chromium with globe.gl 2.45. The draw-after-match requirement adds nothing observable here.
- **Why it's kept anyway.** It's a guard for other callback orderings (library or browser), as GPT's R1 asks: "the corresponding correctly sized renderer draw before exposing content". It costs about 60 B of the 250 B departure.
- **Options:** keep it untested by a break, as now; or remove it and save those bytes, relying on the observed ordering. Chad and GPT's choice.

### R.7 Reused suites and cache check on the rev 2 candidate
| Suite | Rev 2 result | How run |
|---|---|---|
| `sun-pause-preview` | **44/0** | rev 2 suite |
| `sun-tiles-preview` | **173/0** | default (viewer) |
| `wispr-still-ui` | **22/0** | default |
| `skycraft-ui` | **88/0** | WP2 version |
| `sun-globe` | **103/0** | full page via `fullpage-server.cjs` |
| `sun-reference-ui` | **120/0** | full page via `fullpage-server.cjs` |
| `parker-data-ui` | **52/0** | full page via `fullpage-server.cjs` |
| `sun-pause-cache` | **17/0** | real HTTP cache; main, negative control and rev 2 trees; the new module is fetched and running in fresh, old-cache reload, old-cache navigation and both `?design=full` cases; negative control and old-page-cached stay released |

Logs in `reviews/evidence/2026-12-19-sun-pause-preview-r2/logs/`; sizes in `sizes.tsv`; measurements in `measurements.json`.


### R.8 For Chad and GPT
1. **E8 cap departure:** `sunglobe.js` +1,450 B (≤ 33,595 B) instead of +1,200 B. Accept it, or send it back.
2. **Timing:** accept the late-start first-reveal visible frame as a bounded exception (proposed ≤ 250 ms; measured 115–162 ms across runs) with ordinary reveals at ≤ 100 ms (GPT's recommendation), or set another bound.
3. **`no-draw-wait`:** keep the guard untested by a break, or remove it (about −60 B).
4. **The pre-existing late-start sizing defect on main (R.5):** carry it as a released limitation, fixed for IntersectionObserver browsers by this change, or open a separate small item.

**Unchanged in rev 2:** `sun.html` (+0), the served set (2 changed paths), the pins in force, Moon, B, C1 and Unified Workspace. No merge or deployment.

## 1. WP1 records (done)
- GPT's rev 2 recheck: `reviews/2026-12-19-sun-completion-assessment-rev2-recheck-gpt.md` (`10228a5a…0708`) and its zip (`5732ea03…`), filed unchanged; 11/11 zip entries check.
- Assessment §8: Chad's message verbatim, E1–E8 dispositions, GPT's implementation clarification.
- `docs/concepts/SUN-CHECKLIST.md` rev 5:
  - S9/S11 B is blocked backlog outside the programme;
  - S12 Sun in progress (WP3);
  - S13 is WP4;
  - S14 closed (resolved on main 9 Dec);
  - S14a accepted;
  - S14b open, with its history kept;
  - S15 per E7;
  - new S17 for the carried-findings dispositions (F1 kept, ~0.85° accepted, `_probe()` kept).
- `START-HERE.md` §6.3d/§6.4 Sun lines updated.

## 2. WP2: `skycraft-ui` for the viewers (done; tests only)
- **Before** (main-equivalent tree): stopped in the Moon block, as recorded on 18 Dec (`logs/wp2-skycraft-ui-before.log`).
- **Changes, all in `phase1/skycraft-ui.test.cjs`:**
  - Section checks open the released full page. `full()` adds `design=full` to `moon.html`/`sun.html` unless `o.viewer`, including the two direct `page.goto` calls.
  - Address assertions compare `?t` with the design parameter set aside.
  - A new check that the full page keeps `design=full` in the address when a sample is selected, so a reload stays on the full page.
  - **The Sky → Moon round trip (section 8) still runs through the real viewer.** Since the Moon viewer, a `?t=` arrival lands on the default inspector (MOON-LAYOUT-ASSESSMENT rev 2.1 §4), so the step now chooses the LRO tile before "View a dated example". That tile adds no history entry, and the one-press Back check still passes (K7).
  - **New section 10 (viewer paths):** on default `moon.html` and `sun.html`, the drawing's controls are hidden until the LRO / "Where Parker flew" tile is chosen; then the drawing, slider and earlier/later buttons work, ArrowRight moves the sample and the address, and there is no page error.
- **After: 88 passed, 0 failed** (77 original + 1 + 10), on the WP2 tree (`logs/wp2-skycraft-ui-after.log`) and again on the WP3 candidate (`logs/skycraft-ui-on-candidate.log`, 88/0).
- **Existing breaks still fail:**

  | Break | Result |
  |---|---|
  | `controls-shown` | 84/4 |
  | `nearest-sample` | 85/3 |
  | `push-history` | stops at the Sky return |
  | `no-reopen` | stops at the Sky zoom |

- **S14b, dated result:** on 19 Dec the Sun spacecraft-drawing blocks of `skycraft-ui` pass on the current tree and on the candidate. This is a new dated result. It does not establish coverage between the Moon viewer release (18 Dec) and now.
- **Observation, not a defect:** a visitor arriving from the Sky's Explore link at `moon.html?t=…` lands on the viewer's default inspector. The LRO drawing at the Sky's time is one tile away. This is the reviewed Moon layout's design, and nothing was changed.

## 3. WP3: Sun hidden/offscreen idle pausing (preview)

### 3.1 What changed
- **`sunglobe.js`** (+1,189 B), one function `gate()` and its two triggers:
  - **Eligible to draw only when** the document isn't hidden, the globe element is intersecting the viewport (IntersectionObserver on the element; a hidden viewer stage reports not intersecting), and the element has a non-zero box.
  - **Not eligible:** `pauseAnimation()` and the canvas is hidden (`visibility: hidden`).
  - **Becoming eligible:** `tick()` first (freshness: an expired Recent picture is removed and the words updated); then size (`width`/`height` to the container); then `resumeAnimation()` (globe.gl draws one frame synchronously). Then the canvas is shown **once its size equals its container's** (checked per animation frame, at most 30 frames, so it can never stay hidden).
  - **Called from:** the observer's callbacks, `visibilitychange`, and the end of `start()` (late library readiness).
  - **Controls never call it**, so no control resumes an ineligible globe. Timers, the 15 s tick, fetches and the age deadline are untouched.
- **Disclosed exceptions (GPT's clarification):**
  - With no IntersectionObserver, only document visibility counts, so a hidden stage keeps drawing as before.
  - Before the observer's first callback the globe draws as today.
  - The settled thresholds don't establish zero frames during transitions.
- **`sun.html`:** `sunglobe.js?v=202612181930` becomes `?v=202612191300` (+0 B, same length). No SRI or host change, because `sun-tiles.js` is unchanged. The bootstrap's `design=full` exit, the 15 s start fallback and `ME_WISPR_DEFER` are unchanged.
- **Unchanged:** Recent prefetch (E3), `_probe()` (E5), `craft.js`, `parkerdata.js`, `wisprstill.js`, `sun-tiles.*`, all Moon files.

### 3.2 Sizes against E8 (base `e3fc3b51`, committed bytes; `sizes.tsv`)

| File | Base | Candidate | Growth | Cap (E8) |
|---|---|---|---|---|
| `sunglobe.js` | 32,145 | **33,334** | **+1,189** | +1,200 (≤ 33,345): met, 11 B spare |
| `sun-tiles.js` | 13,308 | 13,308 | +0 | +0 expected (14,000 abs): met |
| `sun-tiles.css` | 3,206 | 3,206 | +0 | +0: met |
| `sun.html` | 17,531 | 17,531 | +0 | ≤ +64, cache/SRI strings only: met |
| `craft.js`, `parkerdata.js`, `wisprstill.js` | — | — | +0 | +0: met |

**To fit the cap, the first readable draft (+1,265 B) was tightened to +1,189 B.** That meant `document.hidden` for the visibility test, `es.pop()`, a local `W`, and a shorter comment that still states the rule, the order and both exceptions. No behaviour was removed.

### 3.3 Served change (preview only; no pins made)
- `release_manifest.mjs` against the in-force 208-path manifest, with candidate `83438314`: **208 paths; added 0, changed 2 (`sun.html`, `sunglobe.js`), removed 0** (`served-manifest-preview-NOT-A-RELEASE-PIN.json`).
- The release manifest and verifier are made at the RC.

### 3.4 Acceptance (assessment §2.2) and results
Suite `phase1/sun-pause-preview.test.cjs`: **29 passed, 0 failed** (`logs/wp3-sun-pause-preview.log`; measurements in `measurements.json`).

**How it measures:**
- **Frames:** three.js `renderer.info.render.frame`, read 2 s apart after a settled window (the canvas state the gate sets has been observed, then 500 ms more).
- **Reveal:** timed on the page clock from the action to:
  - (a) the **first actual renderer draw**, by wrapping `renderer.render`, with the picture state recorded there; and
  - (b) the **first visible frame**: when the gate shows the canvas (a MutationObserver on its style), with the sizes and picture state recorded there.
- **Retained frame:** a MutationObserver on the globe stage records the canvas's visibility at the moment the stage is unhidden.

| # | Check | Result |
|---|---|---|
| 1 | Settled frames, 2 s: viewer stage hidden; scrolled away (full page); emulated hidden document | **0 / 0 / 0** (shown: 85–122) |
| 2 | Reveal: viewer tile | first draw **17.4 ms**, first visible **17.7 ms**; fills its box (558 × 558) |
| 2 | Reveal: full page by scrolling | first draw **17.8 ms**, first visible **18.1 ms**; fills its box |
| 2 | Retained frame | canvas `hidden` when the stage was unhidden (viewer and expiry cases) |
| 3 | Expiry while paused, timers held (Playwright clock: system time jumped 10 min, five past the 3 h limit, no timer run) | stale state still present before the reveal (`FX1`), proving the timers had not run. At the **first draw**: no image, "No recent picture", map `plain`. At the **first visible frame**: the same, filling its box |
| 4 | Ten stage hide/reveal cycles; ten scroll-away/return cycles | every hidden 0; every shown 69–121 |
| 5 | Late start (library delivered after the stage was hidden) | hidden 0 frames, canvas hidden. First reveal: **first draw at the window size (1440 × 900) stays hidden**; first visible frame 136.7 ms after the reveal, filling 558 × 558 |
| 6 | Controls (west, zoom-in, near, both mode radios) used while hidden | **0 frames in 2.5 s**, canvas stays hidden. While shown, a control turns the globe and drawing continues |
| 7 | Fallbacks | `?design=full` draws and pauses (cache D/E). Host fails to load: the full page is used, globe draws |
| 8 | Deliberate breaks (each must fail) | see the table below |
| 9 | Reused checks on the candidate | §3.5 |
| 10 | Disclosed limits | §3.7 |

**Deliberate breaks** (`logs/wp3-sun-pause-preview-break-*.log`):

| Break | Result | What it catches |
|---|---|---|
| `no-pause` | 22/7 | hidden stage keeps drawing |
| `no-resume` | 20/9 | never draws again after reveal |
| `resume-before-fresh` | 27/2 | first draw shows the expired picture; and the late-start first visible frame at the wrong size |
| `control-resumes` | 28/1 | a control resumes a hidden globe |
| `canvas-shown` | 21/8 | retained frame exposed on reveal, and cascades |

**Why both first-draw and first-visible checks are kept.** In `resume-before-fresh` the expired picture is drawn into the first frame, but `tick()` then runs in the same task. So the visible-frame check alone records clean state; only the first-draw check catches it.

### 3.5 Reused suites on the candidate (focused; no broad reruns)

| Suite | Result | How run |
|---|---|---|
| `sun-tiles-preview` | **173/0** | default (viewer); its own fixtures |
| `wispr-still-ui` | **22/0** | default (strips the bootstrap itself) |
| `skycraft-ui` | **88/0** | WP2 version |
| `sun-globe` | **103/0** | full page, through `reviews/evidence/2026-12-18-sun-tiles-preview/fullpage-server.cjs` (bootstrap removed), as at the viewer release |
| `sun-reference-ui` | **120/0** | full page, same server |
| `parker-data-ui` | **52/0** | full page, same server |

- **A wrong first run, recorded:** run against the default viewer URL, `sun-globe` gave 102/1 ("G no library") and `parker-data-ui` crashed. Both fail **identically on exact main `e3fc3b51`** (`logs/*-default-url-main.log`), so this is the harness mode, not this change. Superseded by the full-page runs above.

### 3.6 Cache check (real HTTP cache)
- **New harness `phase1/sun-pause-cache.cjs`, 17/0** (`pause-cache.json`, `logs/sun-pause-cache.log`). It is adapted from `sun-tiles-rc-cache.cjs`: same real site server with `max-age=600`, HTTPS fixture and host-resolver rules.
- **Pass condition:** the candidate's `sunglobe.js` is fetched at its new URL **and running**. With the globe hidden it draws ≤ 2 frames in 2 s; the released module draws about 120.

| Scenario | Result |
|---|---|
| A fresh | sunglobe new URL fetched; pausing active (120 shown / 0 hidden) |
| B old cache, reload | `sun.html` revalidated; new URL fetched; pausing active (120/0); unchanged `wisprstill.js` and `parkerdata.js` served from cache (correct: same bytes, same URL) |
| C old cache, new page URL | as B (122/0) |
| D fresh `?design=full` | no viewer, no host files; pausing active on scroll-away (120/0) |
| E old cache, `?design=full` | as D (121/0) |
| N negative control (new bytes behind the old key) | the cached released module is reused and **does not pause** (121/120): the key change is what delivers the module |
| F old page still within max-age | nothing re-fetched; the old page whole, not pausing (120/120), coherent |

- **The viewer release's own harness, run unchanged on these trees, gives 38/8** (`logs/sun-tiles-rc-cache-not-applicable.log`). Its assertions expect all three module URLs to change and main to be pre-viewer. Here two modules correctly keep their URLs, and main already has the viewer. **Not applicable, not a failure of this change.**

### 3.7 Limits and departures (for GPT and Chad)
- **Departure 1: a contract refinement, inside the cap.** §2.2 said "resize, then resume" and asked for correct size at first visible content. Hiding the canvas while paused, and showing it only when it fills its box, was added to meet GPT's retained-image clarification and the size requirement together. It is within E8, and it changes no scope or other file. Flagged for GPT's review.
- **Departure 2: a measured target miss, one case.** The contract set reveal ≤ 100 ms (desktop SwiftShader, as measured). Ordinary reveals measure 17–18 ms. **The first reveal after a late start takes 136.7 ms to the first visible frame.** In that case globe.gl applies the new size a frame after its synchronous first draw. The first draw happens at 69.4 ms at the window size and is kept hidden, rather than shown at the wrong size. For comparison, the released page reached the correct size 32 ms after such a reveal (preview K4); whether it showed wrongly sized frames before that was not measured. Chad decides whether to accept this or have it pursued (for example by sizing the canvas before `start()` on a hidden late start, which would need bytes the cap doesn't leave).
- **Emulation:** "hidden document" is emulated (`visibilityState` overridden plus a dispatched event), not a real background tab, bfcache or OS lifecycle. Those stay with WP4 or real browsers.
- **Not measured:**
  - memory (`sun-tiles-memory.cjs` not rerun; pausing changes drawing, not retained data);
  - power or CPU, or any real GPU or device;
  - Firefox and Safari.
- **Scope:** pausing only while the globe can't be seen. A visible, still globe still draws about 60 frames a second, as released.

## 4. Next
- GPT reviews this preview at the reported head.
- After a PASS and Chad's go: the RC (release manifest and pinned verifier, final focused runs), then Chad's exact-candidate Approve line.
- WP4 device smoke on the final candidate when Chad is available, then the S15 close-out per E7.
- **HOLD.**
