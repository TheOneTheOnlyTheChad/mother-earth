# Unified Workspace — Stage 2.c Animals proof: expected changed files (14 Dec 2026)

**Go:** Chad, 14 Dec 2026: "Go with Stage 2.c Animals proof only. Curate its preservation contract and expected changes before coding. Return that proof and the Moon test follow-through to GPT before Earth, shared-header or wider work." This is a development go only: no merge and no deployment.

**Branch and base:** `uw-stage2c-animals`, from the Stage 2.b Moon follow-through head on `uw-stage2b-moon`.

**Committed first, before any Animals code:**
- the preservation contract `PRESERVATION-CONTRACT-ANIMALS.md` and `.json`, built from the released-page census (`animals-census-released.json`);
- this list;
- the inventory of the existing suites (below).

## Approach (same pattern as Signals and Moon)

The regrouped Animals layout loads only at `animals.html?uw=proof`. Without that query the page is the released page plus one inline gate script, which returns at once.

**No Animals module changes.** These files stay byte-identical to the released base `b0b73a45`:
- `animals.js`
- `animals-globe.js`
- `animals-journey.js`
- `animals-census.js`
- `animals-corridor.js`
- `animals-context.js`
- `animals-assessment.js`
- `style.css`

**How the host works:** it adds and arranges; it does not recreate.
- Existing elements are moved only where a layout needs it. Ids, listeners, `aria-*` relations and anchors are kept.
- `globe.gl` from unpkg stays as it is: no SRI today, a separately recorded item.

**What the proof host does (bounded):**
1. Adds a proof banner, plus a section bar with Journeys · Corridor · Counts & assessment.
   - Its buttons scroll to their heading and focus it.
   - It has no hash links and adds no history entries, so the `#journey=` routes and Back are unaffected.
2. Adds an explicit **None** control at the top of the journey switches.
   - It is pressed exactly when no journey is on.
   - Pressing it while a journey is on presses that journey's own switch, which is the module's existing `select(null)` path: load aborted, replay stopped, objects cleared.
   - It never switches a journey on, and it has no state of its own beyond what it reads from the switches.
3. Layout at 1280 px and wider: three columns, with the journey switches on the left, the globe with replay in the centre, and the published corridor on the right.
   - Between 901 and 1279 px the released two-column layout is kept.
   - At 900 px and below the released one-column layout is kept, including the existing "Journey switches ↓" link and the phone scroll rule (AN-B10).
   - Counts, the assessment and the study cards keep their released place and anchors.

**Not in this proof (recorded for a later stage, not attempted here):**
- a selected-fix inspector;
- turning the study cards into disclosures;
- moving the census or the assessment.

Each of those would move or restyle content with its own lazy loading (the land context loads when it comes on screen) and anchors. They need their own contract rows and reviews.

## Served files

| File | Change |
|---|---|
| `animals.html` | one inline proof gate before `</body>`; it loads `uw-animals.css` and `uw-animals.js`, both with SRI, only on `?uw=proof` |
| `uw-animals.js` (new) | the Animals proof host: banner, section bar, None control, layout classes |
| `uw-animals.css` (new) | proof layout: three columns from 1280 px; released layout below |

**Not changed:**
- every Animals module and `style.css`;
- every other page, including the Moon and Signals proof files.

## Tools, tests and evidence (not served)

- `phase1/uw/expected-keys.json`: plus `uw-animals.js` and `uw-animals.css` on `animals.html`.
- `phase1/uw/proof/`: `animals-census.cjs` and `animals-contract.py` (before code); then `animals-preserve.cjs`, `animals-shift.cjs`, `animals-confine.mjs`, and the Animals rows in `pins-faults.sh`.
- `forced-proof-server.py` already handles `animals.html`.
- `expect-mode.cjs` is the preload that makes a forced-proof run fail when the host is absent.
  - The Animals suites start their own server, so a forced-proof run cannot use the forced server.
  - In its place the preload rewrites only the gate condition of `animals.html` in the browser, when `UW_FORCE_PROOF=1`. The suite's own routes still take precedence.

## Existing suites (inventory before coding)

| Suite | Size | Serves | Fault controls (BREAK, each must FAIL at its named check) |
|---|---|---|---|
| `animals-tab-ui.test.cjs` | 1,585 lines; sections 1–16 | its own server on the real files | ~40 breaks: exclusivity, late answers, off and abort, pagehide, deep link, scroll rules (16b–16j), marker/line rules, autoplay… |
| `animals-corridor-ui.test.cjs` | 433 lines; sections 1–10 | own server | ~35 breaks: list/manifest checks, late answers, scroll and focus, legend, scale, stages |
| `animals-census-ui.test.cjs` | 336 lines | own server | 24 breaks: checks, marker and scale rules, stale answers, focus return, pagehide, refit |
| `animals-context-ui.test.cjs` | 161 lines | own server | 12 breaks: checks, eager load, gaps, months |
| `animals-assessment-ui.test.cjs` | 214 lines | own server | 18 breaks: dates, categories, suppression, overdue |
| `signals-animals-ui.test.cjs` | Signals §5 (not this page) | — | not affected (`signals.html` is unchanged in this stage) |

**Plan:**
- Run all five page suites normally, in released mode and in forced-proof mode, with the expected mode enforced in both.
- In forced-proof mode, run the faults whose behaviour the host could affect:
  - selection and switch-off (tab-ui `not-exclusive`, `off-no-cancel`, `off-no-abort`, `late-answer-draws`);
  - lifecycle (`no-pagehide-reset`, `hidden-keeps-playing`, `autoplay`);
  - routes and scroll (`deep-link-switches-on`, `deep-link-scrolls-to-globe`, `no-phone-scroll`, `scroll-on-answer`, `scroll-on-off`);
  - corridor independence and scroll (corridor-ui `off-keeps-layers`, `journey-does-not-cancel-move`, `scroll-on-answer`, `retry-focus-to-switch`);
  - census focus (`focus-not-returned`).
- The remaining breaks edit module internals that the host cannot reach. Their released receipts are reused, as Chad allowed for unchanged evidence.
