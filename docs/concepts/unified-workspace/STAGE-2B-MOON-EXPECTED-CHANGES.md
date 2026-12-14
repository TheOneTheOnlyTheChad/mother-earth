# Unified Workspace — Stage 2.b Moon proof: expected changed files (14 Dec 2026)

**Go:** Chad, 14 Dec 2026: "Once those checks pass, go with Stage 2.b Moon proof only, completing its preservation rows before coding. Return that proof and the gate receipts to GPT before proceeding further." Development go only: no merge, no deployment.

**Branch and base:** `uw-stage2b-moon`, from `f99814e5`, the Stage 2.a gate disposition head on `uw-stage2a-proof`.

**Committed first, before any Moon code:**
- the preservation contract `PRESERVATION-CONTRACT-MOON.md` and `.json`, built from the released-page census;
- this list.

## Approach

The proof follows the same pattern as Signals. The regrouped Moon layout loads only at `moon.html?uw=proof`. Without that, the page is the released page, plus one inline gate script that does nothing.

**No Moon module changes.** These seven files stay byte-identical:
- `craft.js`
- `moonlight.js`
- `moonglobe.js`
- `moonsci.js`
- `moonpts.js`
- `moonlroc.js`
- `mooncrater.js`

**How the host works.** It regroups existing elements by moving them, never recreating them, so ids, listeners and the code paths behind them stay the same.

**What stays in place:**
- All controls of `#mg-ctl` stay inside `#mg-ctl`, so the globe-failure behaviour (`#mg-ctl` hidden as a group) is unchanged.
- The Apollo 11 and laser-pass controls keep their own containers.
- The section bar uses buttons that scroll and focus. They do not use hash links, so no history entries are added and Back to Earth's `history.back()` still reaches the Sky.

## Served files

| File | Change |
|---|---|
| `moon.html` | one inline proof gate before `</body>`; it loads `uw-moon.css` and `uw-moon.js`, with SRI, only on `?uw=proof` |
| `uw-moon.js` (new) | Moon proof host: section bar (Surface · Spacecraft · Mission · Sources), control groups, inspect column, phone chooser sheet |
| `uw-moon.css` (new) | proof layout: three columns from 1280 px, bars and an inspect column from 768 px, phone order selector → globe → reading → sheet |

**Not changed:**
- every Moon module;
- `style.css` and every other page;
- every Signals file, including the Stage 2.a proof files.

## Tools, tests and evidence (not served)

- `phase1/uw/stamp.mjs`: ledger entries may name their page; the default stays `signals.html`, and the Signals behaviour is unchanged.
- `phase1/uw/expected-keys.json`: plus `uw-moon.js` and `uw-moon.css` on `moon.html`.
- `phase1/uw/proof/moon-census.cjs`, `moon-contract.py`, `moon-preserve.cjs`, `moon-sheet.cjs`, and the proof-forced server for running the existing Moon suites on the proof layout.
- Docs and evidence under `docs/concepts/unified-workspace/` and `reviews/evidence/2026-12-14-unified-workspace-stage2b-moon/`.

## As built (added 14 Dec 2026, after the proof; the list above is unchanged)

The served changes match the list:
- `moon.html`, with the gate only;
- `uw-moon.js` and `uw-moon.css`, both new;
- no Moon module, stylesheet, other page or Signals file.

`phase1/uw/proof/moon-confine.mjs` checks all of this deterministically.

**Tools added beyond the planned list (not served):**
- `moon-confine.mjs`;
- `moon-globe-fail.cjs`;
- `moon-measure.cjs`;
- `moon-shots.cjs`;
- `moon-shift.cjs`;
- Moon rows M0–M6 and MC0–MC4 in `pins-faults.sh`.
