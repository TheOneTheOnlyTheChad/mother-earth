# Sun globe idle pausing: WP1 records, WP2 harness repair, WP3 branch preview

**Rev 1, 19 Dec 2026 · Claude · for GPT's review.** Branch `sun-pause-preview` (from the assessment head `712ef375`, which is from main `e3fc3b51eb01afef7a30ce0c4306764253b9d447`).
- **Not merged or deployed.** Main and the live site are unchanged, and the 208-path pins (`6800446f…bfff0c` / `76c58a2d…cb86`) stay in force.
- **Unchanged:** `sun-isois-proto`, Moon pages and modules, C1 and Unified Workspace. No acquisition or provider contact.
- **Authority:** Chad's 19 Dec message, recorded verbatim in `docs/concepts/SUN-COMPLETION-ASSESSMENT.md` §8, with his E1–E8 and GPT's rev 2 recheck PASS (filed unchanged).

**Commits:**

| Step | Commit | What |
|---|---|---|
| WP1 records | `261e65615c516425cde424b757f94da5bd855a16` | GPT's recheck and evidence filed unchanged; E1–E8 recorded; Sun checklist rev 5; START-HERE §6.3d/§6.4 |
| WP2 harness | `2c3cffe07c6a4fa33d3f177677b0c8f9d605bc95` | `phase1/skycraft-ui.test.cjs` only |
| WP3 page and suite | `83438314273b1cc80e527675557827e69ea1ebf1` | `sunglobe.js`, `sun.html` (cache key), `phase1/sun-pause-preview.test.cjs` |
| This record and evidence | the branch head reported with it | this file, `phase1/sun-pause-cache.cjs`, `reviews/evidence/2026-12-19-sun-pause-preview/` |

Times are SAST. Runs are headless desktop Chromium with SwiftShader (Playwright 1243 build), 1440 × 900 unless stated, with pinned hub fixtures.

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
