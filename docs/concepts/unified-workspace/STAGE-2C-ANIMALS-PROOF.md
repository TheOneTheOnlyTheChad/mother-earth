# Unified Workspace — Stage 2.c Animals proof (14 Dec 2026), for GPT

**Go:** Chad, 14 Dec 2026: "Go with Stage 2.c Animals proof only. Curate its preservation contract and expected changes before coding. Return that proof and the Moon test follow-through to GPT before Earth, shared-header or wider work." No merge, no deployment.

**Branch:** `uw-stage2c-animals` (pushed; not merged). It starts from `739f456c`, the head of the Moon follow-through on `uw-stage2b-moon`.

| Commit | What it holds |
|---|---|
| `1a1236b7` | **contract first:** `PRESERVATION-CONTRACT-ANIMALS.md` and `.json`, `STAGE-2C-ANIMALS-EXPECTED-CHANGES.md` (expected changed files and the suite inventory), census tools and receipt. Committed before any Animals code |
| `b4eee0ae` | the proof host and its checks |
| `87b59952` | proof-aware suite variants, contract rev 1.1, censuses at three widths |
| `8214f85f` | confine scopes |
| final commit (in the pointer) | this report, the Moon follow-through note and the evidence |

**Main is unchanged** at `3b0b531d`.

## 1. What was built (bounded, as listed in the expected-changes doc)

`animals.html?uw=proof` loads `uw-animals.js` (3,964 B) and `uw-animals.css` (2,264 B), both with SRI. Without the query the page is the released page; the inline gate returns at once.

The host adds four things:
1. A proof banner.
2. A section bar: Journeys · Corridor · Counts & assessment.
   - The buttons scroll to their heading and focus it.
   - There is no hash and no history entry, so the `#journey=` routes are untouched.
3. An explicit **None**, shaped like a switch, at the top of the journey list.
   - It is pressed exactly when no journey switch reads on.
   - Pressing it while a journey is on presses that journey's own switch, which is the module's `select(null)` path.
   - It never switches anything on and keeps no state of its own.
4. **Three columns from 1280 px:** switches, globe with replay, published corridor. Below 1280 px the released layout is kept, including the one-column phone order and its "bring the globe into view once" rule (AN-B10).

**Not changed:** every Animals module and `style.css` is byte-identical to the released base `b0b73a45`, and `animals.html` minus the gate block is byte-identical. This is checked by `animals-confine.mjs`, with controls AC0–AC3.

**Deliberately not attempted here** (recorded in the expected-changes doc): a selected-fix inspector, study cards as disclosures, and moving the counts or assessment. Each moves content that has its own lazy loading and anchors, so each needs its own contract rows and review.

## 2. Contract (curated before code; rev 1.1 noted)

**Source:** the released-page census, 13 states operated in order (S0–S11). States include: entry; zebra on, playing and stepped; the shark switching the zebra off; the active switch pressed again; the corridor on; a journey with the corridor; the corridor off; a route `#journey=`; the land context on screen; a census table opened.

**What the contract holds:**
- 80 controls;
- 12 behaviour rows (AN-B1–B12; two of them proof additions);
- 348 text blocks (95 caveats K, 40 credits C);
- dynamic replay lines matched as a regex with only their dates and times left open, so the caveats inside them still count.

**Rev 1.1.** The planted hidden-caveat fault first went uncaught, because both Argos journeys carry the same caveat text. Text blocks are now keyed by **text and nearest id**: each card's caveat is required on that card. The census was re-run on the same released files. No meaning changed and no row was dropped.

**Width-matched censuses** at 1280, 1000 and 390 px are used for visibility. The phone-only "Journey switches ↓" link is judged at phone width.

## 3. Checks (final tree)

| Check | Released page | Proof layout |
|---|---|---|
| `animals-preserve` 1280 / 1000 / 390 | PASS / PASS / PASS | PASS / PASS / PASS |
| `animals-shift` (each switch and the corridor switch pressed on and off, 1000 and 1280 px; proof shift ≤ released + 2 px) | — | PASS |

The proof rows in `animals-preserve`:
- **AN-N1 / N1b:** None pressed only when nothing is on.
- **AN-N2:** None while the shark is on. Switched off by its own path: nothing on, objects cleared, scene count 0, focus stays on None.
- **AN-N3:** None with nothing on changes nothing: no journey on, the corridor untouched, no history entry.
- **AN-B12:** the section bar adds no history entry or hash, and moves focus to each section heading.
- The behaviour rows AN-B1, B2, B3, B6 (route focus with nothing on) and B8 (corridor independence, both ways) also run, in both modes.

**Faults for the preservation check** (proof, 1280 px; each must fail):

| Fault | Caught by |
|---|---|
| hidden-caveat (the shark card's caveat hidden) | AN-S011 in every state (after rev 1.1; before it the fault went uncaught, as described above) |
| disabled-control (corridor switch disabled) | AN-C21 states and the corridor statements |
| none-dead (None does nothing) | AN-N2, then the S4 state rows, AN-B3 and AN-N3 |
| none-switches-on (None switches the first journey on when nothing is on) | AN-N3, then the S5 state rows |
| hash-bar (the section bar writes `location.hash`) | AN-B12 |
| observer-loop (a script loop freezes the page) | the liveness row: "page unresponsive at S2" |
| shift note-above (a growing status line put above the switches) | animals-shift: every switch moves by 675 px or more at 1000 px |

**Pins and confinement:**
- `stamp --check` and `keys-check` pass.
- Entries: `uw-animals.js` 202612142231 and `uw-animals.css` 202612142232 on `animals.html`.
- `pins-faults.sh` adds Animals rows A0–A6 and AC0–AC3; see the final receipt in the evidence folder.

**Cost:**
- 2 extra requests and +6,228 B: 22 → 24 requests, 462,075 → 468,303 B at 1280 px.
- Load-time medians were measured while other runs used the same two cores, so they are not a benchmark.

## 4. Existing suites (expected mode enforced; Animals suites start their own server)

**Modes and branches:**
- Released runs use `UW_EXPECT=released`.
- Proof runs use `UW_EXPECT=proof UW_FORCE_PROOF=1` through `phase1/uw/proof/expect-mode.cjs`. The preload rewrites only the gate condition in the browser, and every log ends with its confirmation count.
- "Main" is a clean worktree of `3b0b531d`.

| Suite | Main (released) | Branch, released | Branch, proof forced |
|---|---|---|---|
| animals-tab-ui | 315 passed, 0 failed | 315 / 0 | **315 / 0** (final). The first run was 313/2 at 14c, the placement premise below |
| animals-corridor-ui | 102 passed, 0 failed | 103 / 0 (final; +1 row) | **103 / 0** (final). The first run was 97/5: 8a ×4 placement and 3f the drag |
| animals-census-ui | 71 / 0 | 71 / 0 | 71 / 0 |
| animals-context-ui | 30 / 0 | 30 / 0 | 30 / 0 |
| animals-assessment-ui | 51 / 0 | 51 / 0 | 51 / 0 |

**Proof-aware variants (option b, as for Moon).** Only the placement premise or the access path changes; the assertion itself and its other parts stay as written.
- **tab-ui 14c**, from 1280 px: on the released page the switches sit to the globe's right; in the proof layout they sit to its left. The purpose, beside the globe and never over or under it, is checked in both. New proof fault `uw-switches-below` is **caught at 14c**.
- **corridor-ui 8a**, from 1280 px: on the released page the corridor panel sits below the switches; in the proof it has its own column right of the globe. Every other part of K23 is unchanged. New proof fault `uw-corridor-below` is **caught at 8a**.
- **corridor-ui 3f: drag after the journey's go-to.**
  - The test's own point is kept whenever it hits the globe on screen, which is always the case on the released page.
  - If it does not, the shared adapter's hit-tested on-screen point is used. If none of the globe is on screen, the globe is first brought back into view, as a visitor would scroll to it.
  - New row **3f-a** asserts that the drag starts on the globe. The K18 assertion ("after a drag that line is gone") is unchanged.

**Selected faults, run in both modes.** These are the faults whose behaviour the host could affect (selection, switch-off, cancellation, lifecycle, routes, scroll, corridor independence, focus). Results are listed in `RUNS-SUMMARY.txt` and each one is **BREAK CAUGHT** at its named check in proof mode:
- `not-exclusive` 3b, `late-answer-draws` 5a, `off-no-cancel` 5c, `off-no-abort` 5g;
- `no-pagehide-reset` 9a, `hidden-keeps-playing` 9c, `autoplay` 2b;
- `deep-link-switches-on` 8a, `deep-link-scrolls-to-globe` 16j;
- `no-phone-scroll` 16b, `scroll-on-answer` 16c, `scroll-on-off` 16e;
- corridor `off-keeps-layers` 6a, `journey-does-not-cancel-move` 3c, `scroll-on-answer` 3d, `retry-focus-to-switch` 3j, `gesture-does-not-cancel-move` 3b;
- census `focus-not-returned` 3e.

The remaining breaks edit module internals the host cannot reach. Their released behaviour is unchanged, and they were not rerun.

## 5. Moon test follow-through

See `STAGE-2B-MOON-FOLLOW-THROUGH.md`. In short:
- **Limb probe:** the element-space probe now checks the drawn path at the marker's catalogue samples beyond the limb. At the limb pose the label is edge-on, so no pixel can see it.
- **Drawn-marker row:** a new row checks where the marker is actually drawn. It closes a gap the new `markershift` fault exposed.
- **LRO path results:** proof and released both 70 passed, 0 failed.
- **Forced-proof runs require the host:** a run without it now fails with exit 3, including on a server that drops the host.
- **G10/G15:** untouched.

## 6. Rough time breakdown (SAST)

| When | Work |
|---|---|
| 21:59–22:04 | filing, task setup |
| 22:04–22:40 | Moon follow-through, of which about 20 min is machine time on fault runs: the limb probe, including the edge-on finding; the expected-mode harness; hostless demonstrations; the drawn-place row |
| 22:05–22:17 | Animals census and contract (committed 22:17, before any host code) |
| 22:17–22:35 | host, preservation, shift and confinement checks |
| 22:40–23:10 | suites on main, released and proof (machine time, ~30 min) |
| 23:10–23:30 | proof-aware variants (14c, 8a, 3f), contract rev 1.1, censuses at three widths |
| 23:30–00:05 | final suite reruns, preservation and fault runs (machine time), report and packet |

Machine time again dominated; the reusable harness kept the Animals build itself short.

## 7. Held and carried

**Held:**
- Earth and the shared header (Stage 2.c/d onward);
- merge and deployment.

**Carried:**
- Foreground bfcache verification, a gate before Signals expansion.
- Old fault patterns Apollo `inctl` and Landsat `loader-no-pagehide`, which are broken.
- G10/G15, as carried.
- Mini-RF Sources wording.
- Safari, iPhone and VoiceOver passes.
- Earth register imagery, and NSIDC citation visibility.
- C1 protected.
- XRS recheck on or after 18 Dec; ATAP follow-up after 15 Jan 2027, drafted to Chad first.
