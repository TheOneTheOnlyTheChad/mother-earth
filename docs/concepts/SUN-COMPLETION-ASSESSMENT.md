# Sun programme: completion assessment

**Rev 2, 19 Dec 2026 · Claude · docs only. GPT focused recheck PASS (19 Dec); Chad's decisions E1–E8 recorded in §8.** Branch `sun-completion-assessment` from main `e3fc3b51eb01afef7a30ce0c4306764253b9d447`. Rev 1 was `cf5a591b4f3ce6bb7fdc79ec6d2cfee64e3527af` (18 Dec).

**What it is:** an assessment of the remaining Sun work, so that the programme can reach a deliberate close-out (S15).
- **Not a build, merge, deployment, acquisition or provider message.** Served bytes and the 208-path pins (`6800446f…bfff0c` / `76c58a2d…cb86`) are unchanged.
- **Unchanged:** `sun-isois-proto` (`95115389`), C1 and Unified Workspace.

**Rev 2 answers GPT's review: REVISE, R1–R3** (`reviews/2026-12-18-sun-completion-assessment-review-gpt.md`, sha256 `1affc12a…ee99`; evidence zip `reviews/evidence/2026-12-18-sun-completion-assessment-review-gpt/SUN-COMPLETION-ASSESSMENT-REVIEW-EVIDENCE-2026-12-18.zip`, sha256 `10e3fef6…58ba`; both filed unchanged, hashes equal to GPT's originals).
- **R1:** §2.4 rewritten. The fit is kept. HelioWeb's documented Earth light-travel convention is cited as support for a convention mismatch, kept apart from the unverified attribution of every residual. "Not a Mother Earth defect" becomes "no Mother Earth position defect demonstrated by this comparison; exact reconciliation unverified". The rotation claim is narrowed to a constant longitude offset. The catalogue's own earlier "8–10 minute" note is credited. The COHO numbers now come from a committed script.
- **R2:** §2.2 states WP3's base, file set, measurement rule and caps, and names the release wiring and cache checks.
- **R3:** §2.2 defines one pause eligibility rule, the order on return (freshness before drawing), settled measurement windows, and the cycles and deliberate breaks. It names the delivered behaviour honestly (hidden or offscreen only).
- **Small clarifications:** K1 scope; `_probe()` returns live references; S14b's historical gap kept; WP4 is a bounded smoke checklist; GPT's recommendations shown beside the decisions (§5).

**Chad's instructions, verbatim:**
- 18 Dec: "Bro, go ahead with a bounded docs-only Sun completion assessment on a new branch from current main. We want to resolve the remaining Sun work deliberately and reach a clear programme close-out. Read SUN-CHECKLIST rev 4, the current Sun viewer close-out, the earlier Sun/additions records and the B private-prototype records. Preserve sun-isois-proto unchanged. Cover: 1. B / IS☉IS: check the existing enquiry thread for a reply, read only. Keep correspondence and numeric assets private. State the current use gate and remaining release preparation. 2. Idle rendering, including the shared Moon dependency. 3. Recent-picture prefetch in Reference mode. 4. The recorded ~0.85° longitude difference against SPDF. 5. SunGlobe._probe(), S14/S14a/S14b test debt and carried skycraft-ui failure. 6. S13 platform checks and the remaining A/C scientific qualifications. For each, distinguish a demonstrated defect, an accepted limitation, an improvement and an external gate. Reuse existing evidence with attribution; perform only focused read-only checks needed to establish the current position. Return a concise assessment with recommended order, dependencies, decisions needed, proposed scope/budgets and meaningful acceptance checks. Identify what can proceed while B remains blocked and what would allow overall Sun close-out. Return the exact branch/head for GPT review. No implementation, acquisitions, provider messages, broad test reruns, merge or deployment. Preserve served bytes and the 208-path pins. C1 and Unified Workspace remain untouched. HOLD after the assessment for GPT review and my decisions."
- 18 Dec, rev 2: "Bro, GPT’s review is REVISE for focused assessment corrections R1–R3. Read his report and evidence directly in ~/Documents/ChatGPT/Mother Earth/ and file them unchanged. Revise the position interpretation using the primary documentation he found, clarify WP3’s budgets and release wiring, and tighten pause/resume/expiry acceptance checks. Include his small attribution clarifications. Return the revised assessment at an exact head for focused GPT recheck. Keep this docs only; no build, acquisition, provider contact, merge or deployment. Preserve served bytes/pins, sun-isois-proto, C1 and Unified Workspace, then HOLD."

**Read:**
- `docs/concepts/SUN-CHECKLIST.md` rev 4;
- `reviews/2026-12-18-sun-tiles-closeout.md`, `reviews/2026-12-18-sun-tiles-rc.md`, `docs/concepts/SUN-TILES-PREVIEW.md` rev 2, `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` rev 2.1;
- `reviews/2026-11-30-sun-release-record.md` §4, `reviews/2026-12-01-sun-additions-ac-release-record.md` §4–§6, `reviews/2026-12-01-sun-handover-after-additions.md` §5–§6;
- `docs/concepts/SUN-ADDITIONS-ASSESSMENT.md` rev 2 §4, `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md`, `docs/concepts/SUN-PARKER-DATA-ASSESSMENT.md` rev 2.1 (B4);
- the Moon close-out reviews (`reviews/2026-11-30-moon-closeout-gpt-review.md`, `…-rev2-gpt-recheck.md`);
- GPT's review and evidence above.

**Focused read-only checks:**

| # | Check | By | Result |
|---|---|---|---|
| K1 | Gmail search in Chad's Chrome for the enquiry subject and the PI's domain, all folders (read only; checked before the 20:40:20 SAST clock reading, 18 Dec) | Claude | 3 conversations, all dated 30 Nov: the two sent enquiries and the one delivery-failure notice for the first. **No reply and no bounce for the replacement were found in this search.** That is not proof that none exists anywhere. Only the result list was read; no message content is copied here. |
| K2 | `sun-isois-proto` against main (git only) | Claude | Head `951153898be1c59b8dea4d6937218604aa898d24` unchanged. Merge base `99b9e145` (30 Nov). **598 commits behind main**, 5 ahead: 3 B-only (`dc105720`, `1ece4a7e`, `95115389`) and 2 pre-release C and Animals commits already superseded on main. Since the base, main changed `sun.html`, `parkerdata.js` and `sunref.css`. Private files on the Mac (`_source-data/sun-additions-b/`) listed only, not opened. |
| K3 | Idle-render evidence and library support | Claude | Frame counts reused from `SUN-TILES-PREVIEW.md` rev 2 (Claude, `65b6e72f`, SwiftShader). globe.gl 2.45.0's typings list `pauseAnimation()`/`resumeAnimation()`; `tides.js` 123–132 uses them in production. |
| K4 | ~0.85° longitude difference: fit | Claude; GPT reproduced | `time_shift_check_1.py` over the 9 committed SPDF check points (unchanged since rev 1; GPT re-ran it, output byte-identical). New in rev 2: `time_shift_check_2_coho.py` over the retained B4 output `position_check_1.out.json` (sha256 `0983e1aa…50f1`). |
| K4d | ~0.85°: provider documentation | **GPT** (primary-source reads, 18 Dec, listed in his evidence `primary-source-notes.md`); Claude re-read one page | HelioWeb interface guide, HelioWeb landing page, SPDF announcement (May 2025), the PSP product skeleton, the Horizons API documentation, the HGI definitions. Claude re-read the interface guide's light-travel and accuracy sentences on 19 Dec; the fetch tool reported a stored copy of unknown retrieval date. The other pages are GPT's reading. |
| K5 | S14 status | Claude; GPT read the retirement comments | `phase1/animals-tab-ui.test.cjs` on main retires both stale definitions (`RETIRED_13`, `0c5b3b25` and `89815892`, 9 Dec, both ancestors of main). |
| K6 | `skycraft-ui` stop | Claude; GPT read the log | Reused log `reviews/evidence/2026-12-18-sun-tiles-preview/skycraft-ui-on-main.log` (Claude, exact main `8bfffe22`). The stop is in the Moon block (line 105), before the Sun blocks (126–144). |
| K7 | WP3 sizes and wiring (rev 2) | Claude | Byte counts on main `e3fc3b51` (`wc -c`): `sunglobe.js` 32,145; `sun-tiles.js` 13,308; `sun-tiles.css` 3,206; `sun.html` 17,531; `craft.js` 21,326. `sun.html` loads `sunglobe.js?v=202612181930` (cache key, no SRI) and the host `sun-tiles.css`/`sun-tiles.js` with `?v=202612181900` and sha384 SRI in the bootstrap. Viewer stages are hidden with the `hidden` attribute (`sun-tiles.js` 72). `sunglobe.js` already re-ticks on `visibilitychange`, `pageshow` and `focus` (221–222). |

No test suite was run by Claude or GPT for this assessment.

## 1. Summary

| Item | Classification | Position now | Recommendation |
|---|---|---|---|
| **B** IS☉IS (S9/S11) | **External gate** (use question) + release preparation not done | No reply found 18 days after the replacement send; the prototype is 598 commits behind main and predates the viewer | Take B out of the programme as **blocked backlog**, reply-triggered (E1 b) |
| **S12** idle rendering | **Demonstrated** (about 60 frames/s while hidden), released behaviour; pausing is an **improvement**, not a correctness fix | Deferred on Sun and Moon; library supports pausing | Sun-only hidden/offscreen pausing (WP3) under the §2.2 contract; Moon its own later decision |
| **F1** recent prefetch | **Accepted limitation** (D5(a), 18 Dec); deferring it would be an **improvement** | About 203 KB and one 2048 × 1024 canvas per visit | Keep as released (E3 a) |
| **~0.85°** SPDF difference | **Accepted limitation**; fits a time offset of about 9 min; a documented provider convention (Earth light-travel time) supports a convention mismatch; **exact reconciliation unverified** | No Mother Earth position defect demonstrated by this comparison | Records and research notes only; page wording and data unchanged (E4) |
| `SunGlobe._probe()` | **Accepted limitation**: a test aid in page code returning live globe and uniform references | Two Sun suites depend on it | Keep, described accurately (E5) |
| **S14** stale Animals definitions | **Resolved on main** (9 Dec); checklist stale | — | Close in the records (WP1) |
| **S14a** clean-tree guard | **Accepted limitation** (where a guard lives) | Not independently tested by GPT | Accept; no Claude work |
| `skycraft-ui` stop and **S14b** | **Test debt, demonstrated**; not shown to be a page defect; Sun drawing checks have not run since the Moon viewer release | Carried | Harness update (WP2) |
| **S13** platform checks | **Verification gap** | None done | Bounded device smoke checklist (WP4) or explicit deferral |
| **A/C** qualifications | **Accepted limitations**; some with **external gates** (provider documentation) | Disclosed | Carry; no work |

## 2. Items

### 2.1 B / IS☉IS (S9, S11)
- **External gate: the use question.** The file's `Rules_of_use` asks users to contact the instrument team before publication and not to distribute the file (assessment rev 2 §4). The NASA product record says `public` and points use questions to the team.
  - Rev 1 of that assessment, which had Chad declare personal use and proceed, was withdrawn after GPT's review.
  - **Not shown:** that a notification without a reply satisfies "contact before publication". That reading is Chad's decision. Claude recommends not treating silence as a yes, consistent with the 30 Nov record.
- **Enquiry state (K1):** both sends were on 30 Nov; the first bounced. For the replacement, no reply and no bounce were found in Claude's search. Sent is not delivered, and silence is not permission.
- **Remaining release preparation if a yes arrives:**
  1. Re-base the 3 B-only commits onto main. `sun.html` is now the tiles viewer, so the chart joins the "What Parker measured" stage (`#parker-data`) and its badge: a **layout decision** the prototype did not face.
  2. Confirm v27 is still current before freezing (dated-data rule); stop and report if not.
  3. Asset integrity pin.
  4. Full row validation (all 120 records; `--check` reproduction).
  5. Synthetic edge cases (fill, flags of 32 and 64 or more, zero counts, nonpositive flux, unmatched row 120).
  6. Midpoint display precision.
  7. REGISTER, Sources credit, GPT review, Chad's Approve line.
- **Privacy kept:** no IS☉IS value, correspondence text or address is added here; data stays in `_source-data/` and `_review/`.
- **Budget if resumed:** one branch, about 2–3 hours plus GPT's review; retained files only unless v27 has been superseded.

### 2.2 S12 idle rendering (shared with Moon) and WP3
- **Demonstrated:** the Sun globe draws about 60 frames a second whether shown or with its stage hidden (120 in 2 s each), and the full page does the same when scrolled away. Source: `SUN-TILES-PREVIEW.md` rev 2, Claude, SwiftShader; not a real-GPU or battery measurement. Moon: 216–269 draws per 5 s (26 Nov), never paused.
- **Classification:** released, disclosed behaviour costing the visitor's CPU or GPU and power; output is not wrong. Pausing is an **improvement**.
- **Shared dependency:** each page creates its own globe.gl instance; there is no shared render loop. What is shared is the deferral and the pattern. Chad accepted the Moon close-out "with idle render pausing deferred", so a Sun change needs no Moon change, and a Moon change is its own decision (E2).
- **Delivered behaviour, named honestly:** WP3 pauses drawing only while the globe **cannot be seen**: its viewer stage is hidden, it is scrolled out of view, or the document is hidden. It does **not** stop drawing while a visible globe sits still. That would be a further, separate change.

**Pause contract (R3):**
1. **One eligibility rule.** The globe may draw only when all three hold:
   - `document.visibilityState !== 'hidden'`;
   - the globe element is intersecting the viewport, with an IntersectionObserver on the globe element itself. A viewer stage hidden with the `hidden` attribute (K7) reports as not intersecting, so the stage and scroll cases share one signal;
   - the element has a non-zero box.

   Startup, late library readiness, observer callbacks, control events and resize all call the same `eligible()` check. **A control event never resumes an ineligible globe:** it can only follow a resume that eligibility allows. If `IntersectionObserver` is missing, the rule falls back to document visibility alone (that is, today's behaviour, never worse). Until the observer's first callback, the globe draws as today. Startup fallback and `?design=full` are unchanged.
2. **Order on becoming eligible:**
   - run the existing freshness path first (`tick()`: the Recent picture's age against the module's hub-anchored clock), removing an expired picture and updating words and state;
   - then resize to the container;
   - only then `resumeAnimation()`.

   Background timers are not relied on, because browsers delay them in hidden tabs. Freshness is re-checked on every return, as the current `visibilitychange`/`pageshow`/`focus` handlers already do (K7 221–222). **Pausing never suspends data freshness logic**: timers and fetches run as today, and only drawing stops.
3. **Scope** stays inside `sunglobe.js`. No change is expected in `sun-tiles.js`, because the observer covers stage hiding. Any `sun-tiles.js` need found at preview is reported and counted under its own cap, not absorbed.

**Budgets (R2; proposed caps, Chad's decision E8).** Base: main `e3fc3b51eb01afef7a30ce0c4306764253b9d447`. Rule: committed file bytes (`wc -c`), growth per file reported against that base, and absolute sizes reported.

| File | Now (base) | Proposed cap | Note |
|---|---|---|---|
| `sunglobe.js` | 32,145 B | **+1,200 B** additional growth from the base (≤ 33,345 B) | A **new, separate allowance** for WP3. The viewer release's 2,200 B allowance (+2,176 used, 24 B left) closed with that release and is not reused. |
| `sun-tiles.js` | 13,308 B | **+0 expected**; existing absolute cap 14,000 B kept (692 B room) if a need is found | Any growth reported separately |
| `sun-tiles.css` | 3,206 B | +0 | — |
| `sun.html` | 17,531 B | **≤ +64 B** | Cache-key and SRI strings only (below); no content change |
| `craft.js`, `parkerdata.js`, `wisprstill.js`, Moon files | — | **+0** | Unchanged |

**Release wiring (R2):**
- **`sun.html`:** a new `?v=` cache key for `sunglobe.js`. If `sun-tiles.js` changes, also its `?v=` and sha384 SRI in the bootstrap. The bootstrap's `design=full` exit, the 15 s start fallback (`__stFallback`) and `ME_WISPR_DEFER` stay as they are.
- **Served manifest:** a new one against base `6800446f…bfff0c`, expected to change exactly `sun.html` and `sunglobe.js` (plus `sun-tiles.js` if it changes), with a new pinned verifier. The "only named files" statement means **these served files plus the new release pin files**.
- **Cache checks:** rerun `phase1/sun-tiles-rc-cache.cjs` (fresh, old-cache and `?design=full`) against the candidate. That is the check that caught the earlier stale-module composition.

**Acceptance (WP3, R3):**
1. **Settled measurement window.** After each state change, wait for the observer callback plus 500 ms, then count renderer frames over 2 s (`sun-tiles-memory.cjs` frame counter). Hidden stage, scrolled away, and emulated hidden document: **≤ 2 frames**. Baseline today: 120.
2. **Reveal latency** measured with the page's `performance.now()` from the reveal action to the first rendered frame (a `requestAnimationFrame` probe outside the paused renderer), not by the paused renderer's own frame count. Target ≤ 100 ms on desktop SwiftShader, reported as measured. The first visible frame has the correct size (the existing K4 sizing check).
3. **Expiry while paused.** With the hub fixture's picture near its age limit, pause, advance the page clock past the limit with timers held, then reveal. **No expired Recent picture is drawn**: the words and state show "expired" before the first visible frame. A deliberate break that resumes before re-validation must fail.
4. **Cycles:** 10 repeated stage hide/reveal cycles and 10 scroll-away/return cycles, each ending in correct drawing and frame counts.
5. **Late start:** library readiness while the globe is hidden; the first reveal draws correctly.
6. **Controls:** drag, zoom and Reference/Recent buttons draw while eligible, and none resumes an ineligible globe.
7. **Fallbacks:** `?design=full` behaves as released; the start fallback path still gives the full page.
8. **Deliberate breaks must fail:** no pause; no resume; resume before expiry re-validation; control resumes while ineligible.
9. **Reused checks, with attribution:**
   - `sun-tiles-preview` (focus, badges, WISPR Show), `sun-globe`, `sun-reference-ui`, `wispr-still-ui`, rerun on the candidate;
   - `skycraft-ui` Sun blocks after WP2;
   - `sun-tiles-rc-cache`.
10. **What is not covered:** an emulated hidden document is not a real background tab or browser lifecycle, and is labelled as such. Real-browser and device lifecycle stays with WP4's smoke checklist.

### 2.3 F1 recent prefetch in Reference mode
- **Position:** the released design. `refresh()` and `prepare()` in `sunglobe.js` (as cited in `SUN-LAYOUT-ASSESSMENT.md` §F1) fetch and prepare the newest valid picture in either mode. Cost: about 203 KB and one 2048 × 1024 canvas per visit. Chad chose D5(a), keeping it, on 18 Dec.
- **Classification:** accepted limitation; deferring it would be an improvement.
- **Trade-offs of deferring:**
  - the first switch to Recent would wait for a fetch;
  - the tile badge could not say "expired" before Recent is chosen.
- **Recommendation:** keep (E3 a; GPT agrees). Not part of WP3.

### 2.4 The ~0.85° longitude difference against SPDF (R1)
- **Recorded earlier:**
  - The catalogue's 13 Nov `checks.finding`: SPDF `PSP_HELIO1HR_POSITION` longitude is behind Horizons by about 0.85° near closest approach and about 0.08° two days either side, latitude by up to 0.03°. It already says the pattern is "what a timing difference of roughly 8 to 10 minutes along the path plus a small constant axis difference would give", cause not established, and the two products are not assumed to share a trajectory solution.
  - B4 (30 Nov) agreed at the row's start tag.
  - **The timing interpretation is therefore not new.** Rev 1's new contribution is the numerical fit.
- **The fit** (`time_shift_check_1.py`; Claude, reproduced byte-identically by GPT):
  - over the 9 committed check points, longitude difference ÷ Horizons' local longitude rate gives **8.91–9.61 min**, across a tenfold change in rate;
  - least squares: difference = **0.0035° + 8.89 min × rate**, maximum residual 0.0029°.
- **COHO cross-check** (`time_shift_check_2_coho.py`, new in rev 2, from the retained B4 output):
  - 20 rows give 5.1–12.9 min, median 8.6 min;
  - COHO longitude is printed to 0.1°, so far from the Sun that rounding dominates.
- **What the fit supports:**
  - Within these points, the difference behaves like a time offset of about 9 min.
  - A **constant longitude offset** alone cannot produce it; the fitted constant is 0.0035°.
- **What it does not do:**
  - It is not a full shifted-state comparison.
  - It does not verify the whole coordinate transformation.
  - It does not rule out every local transformation or comparison error. A general frame rotation is not the same as a constant longitude offset, and is not excluded by this fit.
- **Provider documentation** (GPT's primary-source reads, K4d; one re-read by Claude):
  - **HelioWeb's interface guide** states that the times and dates are "corrected for one way light travel to Earth for all objects". It gives intended accuracy as about 1% in radius and 0.1° in angles; printed precision is not accuracy.
  - **The SPDF product skeleton** names HelioWeb as the origin and describes Epoch as the beginning of the interval. That label alone does not override the light-travel convention.
  - **SPDF's May 2025 announcement** says the hourly products are made from HelioWeb ASCII orbit data. **HelioWeb's landing page** names Horizons as its original trajectory source; that is GPT's reading. Claude's stored copy of the interface guide instead suggests Horizons as a place where more accurate data may be found. Either way, a shared upstream does not establish the same trajectory solution, version or processing.
  - **The Horizons documentation** distinguishes geometric states (`VEC_CORR='NONE'`, as the catalogue requested) from light-time-corrected ones, and sets time scale and frame separately.
- **Reading:**
  - A documented convention difference exists: HelioWeb times corrected for one-way light travel to Earth, against Mother Earth's geometric Horizons states at UT. It is a plausible explanation for an offset of this size (one astronomical unit is about 8.3 light-minutes; PSP's distance from Earth varies).
  - **That every measured residual comes from it is not verified.** The exact Earth–PSP light time at each point has not been computed, and no state-level reconciliation was done.
- **Classification:** accepted limitation. **No Mother Earth position defect demonstrated by this comparison; exact reconciliation remains unverified.**
- **Actions (WP1 records; E4):**
  - Record the fit, the documentation and this reading in research notes and START-HERE §6.3d.
  - **Keep** the page wording, the frozen catalogue and its `checks` text unchanged.
  - **No** empirical nine-minute correction to the catalogue, the page or B's matching.
  - A full reconciliation (computing the Earth–PSP light time per point from retained or new Horizons data) is a separate later item, only on Chad's go. New Horizons data would be an acquisition.

### 2.5 `SunGlobe._probe()`, S14, S14a, S14b and the `skycraft-ui` stop
- **`_probe()`** (`sunglobe.js` 351) returns **live references** to the globe and its shader uniforms (not snapshots) while the globe exists. Used by `sun-reference-ui` (texel-index passes) and `sun-tiles-memory`.
  - It exposes no data beyond what the page draws, but a caller could change the live globe through it.
  - **Accepted limitation:** a test aid in page code. Recommend keeping it, described this way (E5).
- **S14 (two stale Animals tamper definitions):** resolved on main by the 9 Dec Animals test separation. The Sun checklist is stale; close it in the records (WP1).
- **S14a (clean-tree guard in the outer runners):** accepted limitation; no Claude work proposed.
- **`skycraft-ui` stop:** the suite opens `moon.html` (the default viewer), where the LRO controls are hidden until their tile is chosen. Check 1 fails and `#craft-prev` times out (log on exact main `8bfffe22`).
  - **Test debt, demonstrated.** Whether the controls work after choosing the LRO tile is not yet shown in this suite.
  - **S14b, historically:** the spacecraft-drawing suite was not rerun on C's tree (1 Dec). Since the Moon viewer release (18 Dec), its Sun blocks have not run on any tree, because the suite stops in Moon first. That gap stays in the record: one later passing run will not establish continuous coverage since the release.
- **WP2 (tests only, Moon-owned harness):**
  - section checks open `moon.html?design=full` and `sun.html?design=full`;
  - plus one viewer-path check per page (choose the LRO tile, then `#craft-prev`; choose "Where Parker flew", then step the slider).
  - **Scope:** `phase1/skycraft-ui.test.cjs` only; no page bytes; served manifest unchanged.
  - **Acceptance:**
    1. Every existing check passes on main (77, plus the new viewer-path checks), or a page failure is reported as a demonstrated defect and not patched in the test.
    2. One existing `BREAK=` mode still fails.
    3. S14b records a new dated result for the current tree when the Sun blocks pass.

### 2.6 S13 platform checks and the A/C qualifications
- **S13:** no real-phone, Safari, screen-reader or hardware-GPU verification of any Sun release. A **verification gap**, not a known defect.
- **WP4 is a bounded device smoke checklist,** not accessibility, compatibility or GPU-performance certification. Claude prepares it; Chad runs it, at a time he chooses (about 20–30 minutes, an estimate).
  - **Mac Safari:** `sun.html` viewer and `?design=full`; the globe draws; Reference/Recent switch; WISPR Show.
  - **iPhone Safari:** viewer-first layout, tiles, slider, WISPR Show, jump links.
  - **VoiceOver:** tile names and states announced; focus moves to the WISPR heading.
  - **Hardware GPU:** smoothness in Chrome on the Mac's GPU, recorded as subjective.
  - **Recording:** each check gets written steps and an outcome. A failure is a demonstrated defect, with its steps and what happened in text. A screenshot alone can't record a screen-reader result.
  - **If Chad can't do it:** an explicit deferral recorded as his choice (E6). Having the devices with him doesn't count as doing the checks.
- **A** (radial proton temperature):
  - the provider's conversion constant and record-selection rule are unstated (four sampled hours consistent with per-record averaging, not proof);
  - 22 Dec 12:00 support is `q`;
  - the 97-row SPC gap cause is not established.
  - **Accepted limitations with external gates;** disclosed on the page; no work proposed.
- **C:** NRL current-release equivalence of the pinned NASA SDAC WISPR still is unverified. Chad's 30 Nov decision: no further NRL listing attempts, never called "latest". Accepted; no work.
- **First-release reference-picture limits:** accepted, carried.

## 3. Order, dependencies and what can proceed while B is blocked
All independent of B.
1. **WP1, records only:**
   - close S14;
   - accept S14a and `_probe()` with the accurate wording;
   - record the §2.4 fit, documentation and reading;
   - keep S14b's history.
2. **WP2, tests only** (`skycraft-ui` for the viewers). It comes before WP3, so that WP3's regression evidence includes the Sun drawing checks.
3. **WP3, page** (Sun hidden/offscreen pausing under §2.2), after WP2: its own preview, GPT review, RC and Approve line.
4. **WP4, device smoke** after WP3's final candidate, when Chad chooses.
- **B** stays outside this order; a reply reopens it as its own release (§2.1).
- No automatic close-out on a failure: a failure in WP2–WP4 comes back to Chad.

## 4. What allows the overall Sun close-out (S15)
- **Rule (proposed):** S15 closes once every checklist item has a recorded disposition and Chad accepts it. Dispositions: delivered; closed, not delivered; deferred outside the programme; or accepted limitation. This is the same form as the Moon close-out (30 Nov) and the SIGNALS bounded finish (15 Dec).
- **B is the only item that Mother Earth's own work can't resolve.**
- **Paths:**
  - (a) Wait for a reply, with no date.
  - (b) Chad re-classes B as **blocked backlog outside the Sun programme**. Prototype, private assets and all use and publication gates are preserved; a reply prompts his decision, with no automatic restart or follow-up. This closes programme scope, not B's implementation.
  - (c) A follow-up drafted to Chad, which doesn't by itself unblock S15.
- **Minimum close-out:** WP1 plus Chad's acceptance of S12, S13 and the A/C limits as carried, with B under (b).
- **Fuller close-out:** WP1–WP4.

## 5. Decisions for Chad
GPT's recommendations are from his review. Neither column is a decision or a build approval.

| # | Decision | Options | Claude | GPT |
|---|---|---|---|---|
| **E1** | B disposition | (a) wait; (b) blocked backlog outside the programme, reply-triggered; (c) also a follow-up draft | **(b)** | **(b)** |
| **E2** | Idle rendering | (a) Sun only (WP3), Moon later as its own decision; (b) Sun and Moon; (c) keep deferred | **(a)** | **(a)**, after the revised contract and repaired drawing checks |
| **E3** | F1 prefetch | (a) keep as released; (b) defer the fetch | **(a)** | **(a)** |
| **E4** | ~0.85° | (a) records only; (b) also page wording; (c) also the provider documentation | **(a)+(c)** (the documentation is now read; page and data unchanged) | **(a)+(c)** |
| **E5** | `_probe()` | (a) keep, accurately described; (b) gate behind a test flag | **(a)** | **(a)** |
| **E6** | S13 | (a) WP4 device smoke after the final candidate; (b) explicit deferral | **(a)** | **(a)**, or an explicit deferral if he's unavailable |
| **E7** | Close-out shape | minimum, or fuller (WP1 → WP2 → WP3 → WP4 → S15) | **Fuller** | **Fuller**, subject to findings |
| **E8** | WP3 caps (new) | as §2.2's table, or other values | Accept the table | — (GPT: a new cap is an owner decision) |

## 6. Budgets (proposed)
- **WP1:** records, under 30 minutes.
- **WP2:** one test file, about 1 hour including runs.
- **WP3:**
  - preview about 3–4 hours, including the §2.2 checks and breaks, plus GPT review; RC and release on Chad's line;
  - byte caps per §2.2 (E8);
  - focused suites only, no broad reruns.
- **WP4:** Chad, about 20–30 minutes (estimate).
- **No acquisition, account, provider contact, hub or Worker change** in any WP.

## 7. Evidence and attribution
- **Reused, Claude:**
  - frame counts and K4 sizing (`SUN-TILES-PREVIEW.md` rev 2, `65b6e72f`);
  - the `skycraft-ui` log on `8bfffe22`;
  - B4 (`position_check_1.py`, reproduced by GPT 30 Nov);
  - the catalogue's 13 Nov check points and finding;
  - the Sun viewer caps and measurements (`reviews/2026-12-18-sun-tiles-rc.md`).
- **Reused, GPT:** the 1 Dec Gmail header reading; the 120/120 B prototype match.
- **New, Claude:**
  - K1–K3, K5–K7;
  - `time_shift_check_1.py` with its `.out.txt` (rev 1);
  - `time_shift_check_2_coho.py` with its `.out.txt` (rev 2);
  - one re-read of the HelioWeb interface guide (stored copy).
- **New, GPT** (review 18 Dec, filed unchanged):
  - packet hash checks;
  - the byte-identical reproduction of `time_shift_check_1.py`;
  - code and log reads;
  - the primary-source documentation reads.
  - GPT has not independently verified this branch's commit identity.
- **Not done:** no suite run; no device check; no SPDF or Horizons data request; no IS☉IS file opened; no provider contact.

## 8. GPT's recheck and Chad's decisions (19 Dec 2026)
- **GPT's focused recheck: PASS, R1–R3 closed** at the assessment-contract level (not an implementation or RC): `reviews/2026-12-19-sun-completion-assessment-rev2-recheck-gpt.md` (sha256 `10228a5a…0708`) and evidence `reviews/evidence/2026-12-19-sun-completion-assessment-rev2-recheck-gpt/SUN-COMPLETION-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-19.zip` (sha256 `5732ea03…`), filed unchanged; 11/11 zip entries check.
- **GPT's implementation clarification (carried into WP3):** reveal latency is timed to an actual renderer draw (a renderer frame-count change), paired with the page clock; an external `requestAnimationFrame` probe alone doesn't prove the globe drew. Correct size and valid first visible content are separate assertions, including expiry across a delayed-timer clock jump. Revealing a retained canvas must not briefly expose an expired Recent image before the freshness/resume path completes. The `IntersectionObserver`-missing behaviour and drawing before the first callback are disclosed degraded/startup exceptions, not proof that drawing happens only while visible; settled thresholds do not establish zero frames during transitions.
- **Chad (19 Dec), verbatim:** "Bro, GPT’s rev 2 focused recheck is PASS, with R1–R3 closed. Read his report and evidence directly in ~/Documents/ChatGPT/Mother Earth/ and file them unchanged. Record my acceptance of E1–E8, including the byte limits exactly as stated in rev 2 §2.2. Go ahead with WP1 records, then WP2’s harness repair and meaningful checks. If those pass, proceed with the Sun-only WP3 branch preview under the reviewed contract and accepted caps. Incorporate GPT’s actual-render measurement and retained-image expiry clarifications. Return the exact preview head, measurements, checks and deliberate-break evidence for GPT review. Report any demonstrated page failure or required scope/cap departure before proceeding beyond it. Keep Recent prefetch and _probe() as agreed. Preserve B’s prototype/assets/gates, Moon, C1 and Unified Workspace. No acquisitions, provider contact, production merge or deployment. Device smoke follows the final candidate when I’m available; production still needs my own exact-candidate Approve line."

| # | Accepted disposition |
|---|---|
| E1 | (b) B is **blocked backlog outside the Sun programme**; prototype, private assets and all use/publication gates preserved; a reply prompts Chad's decision; no automatic restart or follow-up |
| E2 | (a) Sun-only hidden/offscreen pausing (WP3), after the repaired drawing checks (WP2); Moon a separate decision |
| E3 | (a) Recent prefetch kept as released |
| E4 | (a)+(c) research/records and provider documentation; page wording, catalogue and B matching unchanged; no empirical timing correction |
| E5 | (a) `_probe()` kept, described as live references |
| E6 | (a) bounded device smoke after the final candidate, when Chad chooses; explicit deferral if unavailable |
| E7 | Fuller: WP1 → WP2 → WP3 (preview, review, RC) → WP4 → programme close-out, subject to findings |
| E8 | The §2.2 table exactly: from base `e3fc3b51`, `sunglobe.js` +1,200 B (≤ 33,345 B); `sun-tiles.js` +0 expected, 14,000 B cap kept, any growth reported separately; `sun-tiles.css` +0; `sun.html` ≤ +64 B, cache-key and SRI strings only; `craft.js`, `parkerdata.js`, `wisprstill.js` and Moon files +0 |

Production still needs Chad's own exact-candidate Approve line.
