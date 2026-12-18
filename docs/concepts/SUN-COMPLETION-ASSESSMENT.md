# Sun programme: completion assessment

**Rev 1, 18 Dec 2026 · Claude · docs only, for GPT's review and Chad's decisions.** Branch `sun-completion-assessment` from main `e3fc3b51eb01afef7a30ce0c4306764253b9d447`.

**What it is:** an assessment of the remaining Sun work, so that the programme can reach a deliberate close-out (S15).
- **Not a build, merge, deployment, acquisition or provider message.** Served bytes and the 208-path pins (`6800446f…bfff0c` / `76c58a2d…cb86`) are unchanged.
- **Unchanged:** `sun-isois-proto` (`95115389`), C1 and Unified Workspace.

**Chad's instruction (18 Dec), verbatim:** "Bro, go ahead with a bounded docs-only Sun completion assessment on a new branch from current main. We want to resolve the remaining Sun work deliberately and reach a clear programme close-out. Read SUN-CHECKLIST rev 4, the current Sun viewer close-out, the earlier Sun/additions records and the B private-prototype records. Preserve sun-isois-proto unchanged. Cover: 1. B / IS☉IS: check the existing enquiry thread for a reply, read only. Keep correspondence and numeric assets private. State the current use gate and remaining release preparation. 2. Idle rendering, including the shared Moon dependency. 3. Recent-picture prefetch in Reference mode. 4. The recorded ~0.85° longitude difference against SPDF. 5. SunGlobe._probe(), S14/S14a/S14b test debt and carried skycraft-ui failure. 6. S13 platform checks and the remaining A/C scientific qualifications. For each, distinguish a demonstrated defect, an accepted limitation, an improvement and an external gate. Reuse existing evidence with attribution; perform only focused read-only checks needed to establish the current position. Return a concise assessment with recommended order, dependencies, decisions needed, proposed scope/budgets and meaningful acceptance checks. Identify what can proceed while B remains blocked and what would allow overall Sun close-out. Return the exact branch/head for GPT review. No implementation, acquisitions, provider messages, broad test reruns, merge or deployment. Preserve served bytes and the 208-path pins. C1 and Unified Workspace remain untouched. HOLD after the assessment for GPT review and my decisions."

**Read:**
- `docs/concepts/SUN-CHECKLIST.md` rev 4;
- `reviews/2026-12-18-sun-tiles-closeout.md`, `reviews/2026-12-18-sun-tiles-rc.md`, `docs/concepts/SUN-TILES-PREVIEW.md` rev 2, `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` rev 2.1;
- `reviews/2026-11-30-sun-release-record.md` §4, `reviews/2026-12-01-sun-additions-ac-release-record.md` §4–§6, `reviews/2026-12-01-sun-handover-after-additions.md` §5–§6;
- `docs/concepts/SUN-ADDITIONS-ASSESSMENT.md` rev 2 §4, `docs/concepts/SUN-ADDITIONS-B-PRIVATE-BUILD-PROPOSAL.md`, `docs/concepts/SUN-PARKER-DATA-ASSESSMENT.md` rev 2.1 (B4);
- the Moon close-out reviews (`reviews/2026-11-30-moon-closeout-gpt-review.md`, `…-rev2-gpt-recheck.md`).

**Focused read-only checks this pass (Claude, 18 Dec):**

| # | Check | Result |
|---|---|---|
| K1 | Gmail search in Chad's Chrome for the enquiry subject and anything from the PI's domain, all folders (read only; checked before the 20:40:20 SAST clock reading) | 3 conversations, all dated 30 Nov: the two sent enquiries and the one delivery-failure notice for the first. **No reply; no bounce for the replacement.** Nothing opened beyond the result list; no message content copied here. |
| K2 | `sun-isois-proto` against main (git only) | Head `951153898be1c59b8dea4d6937218604aa898d24` unchanged. Merge base `99b9e145` (30 Nov). **598 commits behind main**, 5 ahead (3 B-only: `dc105720`, `1ece4a7e`, `95115389`; the other 2 are pre-release C and Animals commits already superseded on main). Since the base, main changed `sun.html`, `parkerdata.js` and `sunref.css`. Private files on the Mac (`_source-data/sun-additions-b/`: five v27 CDFs, glossary, `CHECKPOINTS.md`, `SHA256SUMS`) listed only, not opened. |
| K3 | Idle-render evidence and library support | Frame counts reused from `SUN-TILES-PREVIEW.md` rev 2 (Claude, `65b6e72f`, SwiftShader). globe.gl 2.45.0's typings list `pauseAnimation()`/`resumeAnimation()`; `tides.js` 123–132 already uses them in production. |
| K4 | ~0.85° longitude difference | New computation over the 9 SPDF check points already committed in the Sun catalogue (`time_shift_check_1.py`, §2.4). No new data. |
| K5 | S14 status | `phase1/animals-tab-ui.test.cjs` on main retires both stale definitions (`RETIRED_13`, commits `0c5b3b25` and `89815892`, 9 Dec, both ancestors of main). |
| K6 | `skycraft-ui` stop | Reused log `reviews/evidence/2026-12-18-sun-tiles-preview/skycraft-ui-on-main.log` (Claude, exact main `8bfffe22`). Test structure read: the stop is in the Moon block (line 105) before the Sun blocks (126–144). |

No test suite was run.

## 1. Summary

| Item | Classification | Position now | Recommendation |
|---|---|---|---|
| **B** IS☉IS (S9/S11) | **External gate** (use question) + release preparation not done | No reply 18 days after the replacement send; the prototype is 598 commits behind main and predates the viewer | Take B out of the programme as **blocked backlog** with a reply trigger (E1 b); no follow-up message unless Chad wants one (E1 c) |
| **S12** idle rendering | **Demonstrated** (about 60 frames/s while hidden), released behaviour; **improvement**, not a correctness defect | Deferred on both Sun and Moon; the library supports pausing; `tides.js` is the precedent | Sun-only bounded change (WP3); Moon as its own later decision |
| **F1** recent prefetch | **Accepted limitation** (D5(a), 18 Dec); deferring it is an **improvement** | About 203 KB and one 2048 × 1024 canvas each visit, even when Recent isn't chosen | Optional; if wanted, fold into WP3 (same module) |
| **~0.85°** SPDF difference | **Accepted limitation**, now characterised: a **time shift of about 8.9 min**, not an angle; cause external, **not established** | Mother Earth follows Horizons geometric states at UT, as stated | Records and wording (WP5); no page change needed for correctness |
| `SunGlobe._probe()` | **Accepted limitation** (a test aid in page code; read-only handle, no data) | Two Sun suites depend on it | Keep; record as accepted |
| **S14** stale Animals definitions | **Resolved on main** (9 Dec), checklist stale | — | Close in the records (WP1) |
| **S14a** clean-tree guard | **Accepted limitation** (location of a guard) | GPT has not tested that it rejects a dirty tree | Accept, or a GPT-side check; no Claude work |
| `skycraft-ui` stop and **S14b** | **Test debt, demonstrated**: the harness opens the default viewer, where the LRO controls are hidden. **Not shown** to be a page defect. It also leaves **S14b open**, because the Sun drawing checks never run. | Carried since the Moon viewer release | Harness update (WP2); clears S14b if the Sun blocks pass |
| **S13** platform checks | **Verification gap** (accepted limitation until done) | No real-phone, Safari, screen-reader or hardware-GPU check | A bounded device checklist with Chad (WP4), or accept as carried |
| **A/C** qualifications | **Accepted limitations**; some have **external gates** (provider docs) | Disclosed on the page and in records | Carry; no work recommended |

## 2. Items

### 2.1 B / IS☉IS (S9, S11)
- **External gate: the use question.** The file's own `Rules_of_use` asks users to contact the instrument team before publication and not to distribute the file (assessment rev 2 §4). The NASA product record says `public` and points use questions to the team.
  - Rev 1's route of declaring personal use and proceeding was withdrawn after GPT's review.
  - **Not shown:** that sending a notification without a reply satisfies "contact before publication". That reading is Chad's decision, not Claude's. Claude recommends **not** treating silence as a yes, consistent with the 30 Nov record.
- **Enquiry state (K1):** both sends are on 30 Nov, the first bounced, the replacement shows no bounce and no reply as of 18 Dec. Sent is not delivered, and silence is not permission.
- **Remaining release preparation if a yes arrives** (from the 30 Nov proposal and the 1 Dec handover, updated for the current main):
  1. **Re-base the 3 B-only commits** onto main: `isoisdata.js`, `build_isois_het.py`, `make_isois_preview.py`, `.gitignore`. `sun.html` is now the tiles viewer, so the chart joins the "What Parker measured" stage (`#parker-data`) and that tile's badge. That is a **layout decision** the prototype did not face.
  2. **Version check before freezing:** confirm v27 is still current on the listing (dated-data rule); stop and report if not.
  3. Asset integrity pin (sha256 of the derived JSON, checked by the page).
  4. Full row validation (all 120 records against the CDFs; the `--check` reproduction).
  5. Synthetic edge cases (fill, flags of 32 and 64 or more, zero counts, nonpositive flux, the unmatched row 120).
  6. Midpoint display precision.
  7. REGISTER entry, Sources credit text, GPT review, Chad's Approve line.
- **Privacy kept:** no IS☉IS value, correspondence text or address is added here; data stays in `_source-data/` and `_review/`.
- **Budget if resumed:** one branch, about 2–3 hours of build and test plus GPT's review, using retained files only (no acquisition unless v27 has been superseded).

### 2.2 S12 idle rendering (shared with Moon)
- **Demonstrated:** the Sun globe draws about 60 frames a second whether shown (120 in 2 s) or with its stage hidden (120 in 2 s); the full page does the same when scrolled away (`SUN-TILES-PREVIEW.md` rev 2, Claude, SwiftShader; not a real-GPU or battery measurement). Moon: 216–269 draws per 5 s measured 26 Nov, never paused (Moon close-out §3).
- **Classification:** released behaviour, disclosed; cost is power and CPU or GPU on the visitor's device, not wrong output. **Improvement.**
- **Shared dependency:** each page creates its own globe.gl instance (`sunglobe.js`, `moonglobe.js`); there is **no shared render loop**. What is shared is the deferral decision and the pattern. Chad accepted the Moon close-out (30 Nov) "with idle render pausing deferred". So:
  - a Sun change does **not** require touching Moon;
  - a Moon change would reopen closed Moon scope and is **its own decision** (E2).
- **Means available:** `pauseAnimation()`/`resumeAnimation()` in globe.gl 2.45.0, already used by `tides.js` (123–132).
- **WP3 proposal (Sun only):**
  - pause when the globe's viewer stage is hidden, when the full-page globe is out of view (IntersectionObserver), or when the document is hidden;
  - resume on reveal and on any control use;
  - the Recent picture's age timer (`tick()`/`deadline`) keeps running while paused.
  - **Scope:** `sunglobe.js` and `sun-tiles.js`; supporting-module delta **≤ 1,500 B**; no change to drawing, data or wording.
- **Acceptance (WP3):**
  1. Hidden stage, scrolled away and hidden tab: frames ≤ 2 in 2 s (`sun-tiles-memory.cjs` frame counter; baseline 120).
  2. On reveal, the globe draws within 2 frames at the correct size (K4 retained).
  3. The Recent picture still expires on time while paused (a forced-clock test).
  4. Drag, zoom and mode buttons resume drawing.
  5. `sun-tiles-preview`, `sun-globe`, `sun-reference-ui` and `wispr-still-ui` are unchanged in result; a deliberate break (no resume) fails.
  6. The served manifest changes only in the named files, with a new pinned verifier at release.

### 2.3 F1 recent prefetch in Reference mode
- **Position:** the released design: `refresh()` runs at startup and `prepare()`s the newest valid picture in either mode (`refresh()` and `prepare()` in `sunglobe.js`, as cited in `SUN-LAYOUT-ASSESSMENT.md` §F1). Cost about 203 KB and one 2048 × 1024 canvas per visit. Chad chose D5(a), keeping it, on 18 Dec, with (b) recorded as a later item.
- **Classification:** accepted limitation; deferring it is an **improvement**.
- **The trade:** deferring makes the first switch to Recent wait for a fetch, and the Recent tile badge can't say "expired" before that tile is chosen.
- **If chosen (E3 b):** fold into WP3 (same module).
  - Acceptance: no `/snapshot/sunface` request in Reference mode until Recent is chosen; the age rule is still applied on choice; a failure leaves Reference in place with the existing words.
  - Budget: within WP3's ≤ 1,500 B.

### 2.4 The ~0.85° longitude difference against SPDF
- **Recorded (13 Nov, catalogue `checks`; 30 Nov, B4):**
  - SPDF `PSP_HELIO1HR_POSITION` longitude is behind Horizons by about 0.85° near closest approach and about 0.08° two days either side;
  - distance agrees within SPDF rounding;
  - cause not established.
- **New this pass (K4, `docs/research/sun-b/time_shift_check_1.py`, output beside it).** Over the 9 committed check points, longitude difference ÷ Horizons' longitude rate gives **8.91–9.61 min**. That holds across a **tenfold** change in angular rate (0.0084 to 0.0957 °/min).
  - Least-squares fit: difference = **0.0035° + 8.89 min × rate**; maximum residual 0.0029°.
  - COHO's coarser product (0.1°) gives a consistent 5.1–12.9 min, median 8.6 min, over 20 rows (`position_check_1.out.json`, computed this pass).
- **Reading:** the difference behaves as **SPDF's position equalling Horizons' about 9 minutes earlier**, plus a negligible constant angle. **A frame rotation is ruled out as the main cause**, because a rotation gives a constant angle, not a constant time.
- **Cause still not established.** A light-time convention is one hypothesis (one astronomical unit is about 8.3 min), as is a time-tag convention in the SPDF product. **Neither is verified.** Settling it is an **external gate**: the SPDF product documentation, or a provider question.
- **Classification:** accepted limitation, now characterised; **not a Mother Earth defect**. The page states it follows Horizons geometric states at UT (`VEC_CORR='NONE'`), and that is what the catalogue holds.
- **WP5 (records; optional page words):**
  1. Record the characterisation in the catalogue research notes and START-HERE §6.3d.
  2. **Optional (E4):** a page wording change in `sun.html`'s cross-product note, for example "…differs by up to about 0.85° near closest approach; the difference behaves like a time offset of about 9 minutes, cause not established". That is a page byte change and needs its own RC and Approve line.
  3. **Optional (E4):** a read-only look at the SPDF product's own metadata for its time and position convention. A documentation read, not an acquisition. Only on Chad's go.

### 2.5 `SunGlobe._probe()`, S14, S14a, S14b and the `skycraft-ui` stop
- **`_probe()`** (`sunglobe.js` 351) returns the globe and its uniforms when the globe exists.
  - Used by `sun-reference-ui` (texel-index passes) and `sun-tiles-memory`.
  - It exposes no data beyond what the page already draws.
  - **Accepted limitation:** it is a test aid in page code. Removing it would cost those checks. Recommend keeping it, recorded as accepted (E5).
- **S14 (two stale Animals tamper definitions):** **resolved on main.** The 9 Dec Animals test separation retired both (`RETIRED_13`; naming one now exits as unknown). The Sun checklist is stale here: close it in the records (WP1).
- **S14a (clean-tree guard in the outer runners):** accepted limitation. Whether GPT tests that the guard rejects a dirty tree is GPT's choice; no Claude work proposed.
- **`skycraft-ui` stop:** the suite opens `moon.html` (the default viewer). The released Moon viewer hides the LRO controls until their tile is chosen, so check 1 fails and `#craft-prev` times out (log on exact main `8bfffe22`).
  - **Test debt, demonstrated.** Whether the controls work after choosing the LRO tile is **not yet shown**. The Moon viewer's own suite covers its tiles, but not this suite's drawing checks.
  - The stop is before the Sun blocks, so the **Sun spacecraft-drawing checks have not run** since the Moon viewer (17–18 Dec). **S14b is therefore still open**, and now for a reason beyond the 1 Dec one.
- **WP2 proposal (tests only, Moon-owned harness):**
  - section checks open `moon.html?design=full` and `sun.html?design=full`;
  - plus one viewer-path check per page (choose the LRO tile, then use `#craft-prev`; choose "Where Parker flew", then step the slider).
  - **Scope:** `phase1/skycraft-ui.test.cjs` only; no page bytes; served manifest unchanged.
  - **Acceptance:**
    1. Every existing check passes on main (77, plus the new viewer-path checks), or a page failure is reported as a demonstrated defect and not patched in the test.
    2. One existing `BREAK=` mode still fails.
    3. S14b recorded as done when the Sun blocks pass on the current tree.

### 2.6 S13 platform checks and the A/C qualifications
- **S13:** no real-phone, Safari, screen-reader or hardware-GPU verification of any Sun release (30 Nov, 1 Dec, 18 Dec). A **verification gap**, not a known defect.
- **WP4 proposal (Chad at the devices, about 20–30 minutes; Claude prepares the checklist and records results):**
  - **Mac Safari:** `sun.html` viewer and `?design=full`; globe draws; Reference/Recent switch; the Show button loads WISPR.
  - **iPhone Safari:** viewer-first layout; tiles; slider; WISPR Show; the jump links.
  - **VoiceOver** (Mac or iPhone): tile names and states announced; focus moves to the WISPR heading.
  - **Hardware GPU:** frame smoothness on the Mac's GPU in Chrome (subjective, recorded as such).
  - **Acceptance:** each check passes or yields a demonstrated defect with a screenshot; nothing is claimed beyond the devices used.
  - **Alternative (E6):** accept S13 as a carried limitation, as for Moon.
- **A qualifications** (radial proton temperature):
  - the provider states neither its conversion constant nor its record-selection rule (four sampled hours consistent with per-record averaging, not proof);
  - 22 Dec 12:00 support is `q`;
  - the 97-row SPC gap cause is not established.
  - Accepted limitations with **external gates** (provider documentation). Disclosed on the page. No work proposed.
- **C qualification:** NRL current-release equivalence of the pinned NASA SDAC WISPR still is unverified. Chad's 30 Nov decision: no further NRL listing attempts; the still is never called "latest". Accepted limitation; no work proposed.
- **First-release reference-picture limits** (one date per instrument, EUVI level 0.5, display normalisation, shift-only registration, about 5.4% polar gap, plage 1489 unlocated): accepted limitations, carried.

## 3. Order, dependencies and what can proceed while B is blocked
Everything below is independent of B.
1. **WP1, records only** (S14 closed; S14a and `_probe()` accepted; the ~0.85° characterisation recorded). No dependencies; lowest cost.
2. **WP2, tests only** (`skycraft-ui` for the viewers). Clears S14b, and shows whether the stop hides a page defect. Do it **before WP3**, so that WP3's regression evidence includes the Sun drawing checks.
3. **WP3, page** (S12 on Sun; F1 if E3 b). Depends on WP2. Its own preview, GPT review, RC and Approve line.
4. **WP4, devices** (S13). Best **after WP3**, so the devices see the final Sun page; independent of B. Needs Chad at the screens.
5. **WP5 page wording** (only if E4 chosen). Can ride in WP3's RC to save a release cycle.
- **B** stays outside this order. A reply re-opens it as its own release (§2.1).

## 4. What allows the overall Sun close-out (S15)
- **Rule (proposed):** S15 can close once every checklist item has a recorded disposition and Chad accepts it. Dispositions: delivered; closed, not delivered; deferred outside the programme; or accepted limitation. This is the same form as the Moon close-out (30 Nov) and the SIGNALS bounded finish (15 Dec).
- **B is the only item that cannot be resolved by Mother Earth's own work.**
- **Paths:**
  - (a) Wait for a reply; S15 stays held with no date.
  - (b) Chad re-classes B as **blocked backlog outside the Sun programme**. `sun-isois-proto` and the private files are kept unchanged; a reply prompts a decision, not a restart. This matches C10/C15 in SIGNALS. S15 can then close after WP1–WP4 or their accepted deferrals.
  - (c) A follow-up message (drafted to Chad first, sent by him; his rule bars automatic follow-ups). It does not by itself unblock S15.
- **Minimum close-out:** WP1 plus Chad's acceptance of S12, F1, S13 and the A/C limits as carried, with B under (b). **Fuller close-out:** WP1–WP4 delivered.

## 5. Decisions for Chad (with recommendations)

| # | Decision | Options | Recommended |
|---|---|---|---|
| **E1** | B disposition | (a) keep S15 waiting; (b) blocked backlog outside the programme, reply-triggered; (c) also draft a follow-up for Chad to send | **(b)**; (c) only if he wants it |
| **E2** | Idle rendering | (a) Sun only (WP3), Moon later as its own decision; (b) Sun and Moon together; (c) keep deferred, accept | **(a)** |
| **E3** | F1 prefetch | (a) keep as released; (b) defer the fetch until Recent is chosen, inside WP3 | **(a)** unless the 203 KB matters to him; it is a small, measured cost |
| **E4** | ~0.85° | (a) records only; (b) also the page wording; (c) also a read-only look at SPDF's metadata | **(a)**, with (c) as a cheap optional read |
| **E5** | `_probe()` | (a) keep, accepted; (b) gate it behind a test flag | **(a)** |
| **E6** | S13 | (a) WP4 device checks with Chad; (b) accept as carried | **(a)** after WP3, he has the devices with him |
| **E7** | Close-out shape | minimum (WP1 + acceptances) or fuller (WP1–WP4) | **Fuller**, in order WP1 → WP2 → WP3 → WP4, then S15 |

## 6. Budgets (proposed)
- **WP1:** records only, under 30 minutes.
- **WP2:** one test file, about 1 hour including runs; no page bytes.
- **WP3:** preview about 2–3 hours plus GPT review; RC and release on Chad's line. Supporting-module delta ≤ 1,500 B (F1 included). Focused suites only (§2.2), no broad reruns.
- **WP4:** Chad about 20–30 minutes at the devices.
- **WP5:** wording only, inside WP3's RC if chosen.
- **No acquisition, account, provider contact, hub or Worker change** in any WP.

## 7. Evidence and attribution
- **Reused, Claude:**
  - frame counts and K4 sizing (`SUN-TILES-PREVIEW.md` rev 2, at `65b6e72f`);
  - the `skycraft-ui` log on exact main `8bfffe22`;
  - B4 (`position_check_1.py`, reproduced exactly by GPT 30 Nov);
  - the catalogue's 13 Nov SPDF check points.
- **Reused, GPT:** the 1 Dec Gmail header reading of the two sends; the 120/120 hour match of the B prototype.
- **New, Claude (18 Dec):**
  - K1 Gmail result list (no content kept);
  - K2 git facts;
  - K3 library typings and `tides.js` lines;
  - K4 `time_shift_check_1.py` with `time_shift_check_1.out.txt`, input `phase1/skycraft/catalogue/craft-sun-2024-12-R1.json`, sha256 `5934263214741a21b11019fa55d326a5b0524274c3104a6a768fca4fd3149500`;
  - K5 and K6 code reads.
- **Not done:** no suite run; no device check; no SPDF or Horizons request; no IS☉IS file opened.

**HOLD** for GPT's review and Chad's E1–E7.
