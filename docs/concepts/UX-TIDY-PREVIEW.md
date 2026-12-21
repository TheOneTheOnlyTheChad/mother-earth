# ME-013 bounded UX tidy: branch preview (for GPT's review)

21 Dec 2026, 09:38 SAST (clock reading) · Claude.
- **Branch:** `ux-tidy-preview` (from `ux-tidy-assessment` `86496831`; base main `fca4195cb14ee7fb1640315881c1dff22557fd83`).
- **Status:** a preview only. No RC, merge or deployment; the 214-path Animals pins stay in force.
- **Assessment:** `docs/concepts/UX-TIDY-ASSESSMENT.md`, rev 1.1, carries GPT's clarifications.

## 1. Authority and inputs
- **Chad (21 Dec, verbatim, opening):** "Claude — I accept D1–D4, including dropping the Animals arrow. Go ahead with the bounded branch preview for GPT." He kept the five-file scope and byte allowances. Loading gates, scientific wording, fallback and Sky return behaviour are preserved. "Return the tested preview for GPT, then HOLD. No RC, merge or deployment yet."
- **Filed unchanged** (sha256 checked against the Mac originals):

| File | Size | sha256 |
|---|---|---|
| GPT's review: `reviews/2026-12-21-ux-tidy-assessment-review-gpt.md` | 5,177 B | `561f3af9…dbd3f` |
| GPT's reconciliation: `reviews/2026-12-21-live-ux-audit-reconciliation-gpt.md` | 10,102 B | `c6da39e1…c622` |
| Original audit report: `reviews/evidence/2026-12-21-live-ux-audit/` | 13,186 B | `5a8f76c8…e5fe5` |
| Original audit evidence zip: same folder | 1,431,906 B | `907b94d0…7565b` |

- **Audit checks (Claude):** the embedded report equals the standalone copy, and 18 of 18 screenshot size/hash entries pass. No material scope conflict was found (assessment §10).
- **Backlog:** `docs/BACKLOG.md` is GPT's master, adopted unchanged: 63,045 B, `d4d9d7d7…bdd8`.
  - Changed rows: the current-work line, ME-013, the 20 December reconciliation note, ME-046 (now "Closed 20 Dec 2026; GPT close-out sync PASS") and ME-018's inventory sentence.
  - That is more than "current-work status and ME-013", but all of it is GPT's own records refresh. Reported, not edited.
  - **Clarified at RC (GPT's preview review, clarification 1):** the two accounts used different baselines and are compatible. Against GPT's immediately preceding v43 master (62,324 B), the v44 edit changed only current-work and ME-013. Against the older repository-adopted copy (62,266 B), the difference also includes the earlier Animals close-out reconciliation, ME-046 and ME-018 corrections. No unrecorded extra edit.

## 2. The candidate delta (five served files; everything else byte-identical to main)

| File | Main → preview (B) | Δ | Allowance | Change |
|---|---|---|---|---|
| `animals.html` | 25,043 → 25,063 | +20 | ≤+40 | D1 `#an-archive`: GPT's wording; the future-freshness sentence kept verbatim. D4 "← World View" → "Back to Earth now". |
| `moon.html` | 43,657 → 43,661 | +4 | ≤+10 | D4 label. The shared loader key goes `?v=202612311300` → `?v=202612211300` (never used before). The stylesheet fingerprint is new; the script fingerprint is unchanged. |
| `moon-tiles.css` | 4,138 → 4,626 | +488 | ≤+600 | D2: header comment, plus 8 rules appended inside the existing `@media (max-width:899px)` block. |
| `sun.html` | 17,531 → 17,535 | +4 | ≤+10 | D4 label. |
| `signals.html` | 149,396 → 149,391 | −5 | −5 | D3: `open` removed from `#gw-summary`. |

**Not changed:** any script, data, `style.css`, the hub or the collectors. Test changes:
- `phase1/signals-gw-ui.test.cjs`: the `static-table-hidden` break now matches the closed markup.
- New `phase1/me013-ux-tidy.test.cjs`.

**The final CSS rule differs from the assessment's scratch rule:**
- it uses padding in place of margins to close the accent-rule gaps;
- `#mt-title` gets an explicit `margin:0`;
- the selector specificity is raised.

The numbers below are from **this final candidate**, not carried over from the scratch run.

## 3. D2 Moon, measured on the final candidate
Page y in px, main → preview. Headless Chromium (SwiftShader), local static server, hub catalogue stubbed.

| Width | View | Title | Globe | Globe buttons | Inspector control | Longer text | Separate stage |
|---|---|---|---|---|---|---|---|
| 360 | picture | 483 → 455 | **719 → 605** | 1046 → 932 | – | 536 → 1306 | – |
| 390 | picture | 454 → 426 | **690 → 576** | 1042 → 928 | – | 507 → 1266 | – |
| 390 | lro | 454 → 426 | 690 → 576 | 1042 → 928 | 1323 → 1209 | 507 → 1267 | 1396 → 1380 |
| 390 | crater | 454 → 426 | 669 → 576 | 1021 → 928 | 1350 → 1257 | 507 → 1383 | 1491 → 1475 |
| 390 | apollo11 | 454 → 426 | 669 → 576 | 1021 → 928 | 1302 → 1209 | 507 → 1357 | 1453 → 1437 |
| 768 | picture | 341 → 313 | 512 → 440 | 1104 → 1032 | – | 394 → 1292 | – |
| 899 | apollo11 | 317 → 289 | 467 → 416 | 1059 → 1008 | 1282 → 1231 | 370 → 1316 | 1370 → 1354 |
| 900, 1280, 1440 | all four | identical | identical | identical | identical | identical | identical |

What this shows:
- **On phones the globe starts about 93–114 px higher.** The tighter heading block also lifts the title 28 px.
- **The separate LRO, CRaTER and Apollo 11 stages stay below the longer explanation.** They move up only 16 px.
- **The controls do not reach the first phone screen.** The globe buttons are at about 930 px on an 844 px screen.
- N1 (trimming the header and lede) and moving the stages are outside this candidate.
- Full rows (8 widths × 4 views, preview and main): `reviews/evidence/2026-12-21-ux-tidy-preview/me013-measurements.json`. Main-vs-preview pictures: `screens/`.

## 4. Checks run (container headless Chromium; emulated widths only)

| Suite | Result | Notes |
|---|---|---|
| **`me013-ux-tidy.test.cjs`** (new) | **122 passed, 0 failed** | T1 scope (exactly the five files; each differs from main only by the named edit; the CSS keeps every main rule and adds only inside the ≤899 px block; real stylesheet fingerprint). T2 D1 in default, `?design=full`, host-failure and no-JavaScript. T3 D4 at 360 and 1440 (one line, 40 px, in view, not covered). T4 D3 (below). T5 D2 (below). |
| `signals-gw-ui.test.cjs` | **179 / 0** | Static explanation and the 8-row table "present before any load" still hold with the box closed. |
| same, `BREAK=static-table-hidden` | **FAILS as required: 144 / 35** | The updated mutation applies to the closed markup and still bites. |
| `signals-tiles-proof.test.cjs` | **550 / 0** | Every subject, partial start failure. |
| `moon-tiles-preview.test.cjs` | **192 / 0** | Routing, history, Show gates, teardown, K7 Back to Earth via the Sky. |
| `sun-tiles-preview.test.cjs` | **173 / 0** | K6 Back to Earth from the Sky. |
| `skycraft-ui.test.cjs` | **88 / 0** | 7 direct visit is a plain link; 8 the Sky return reopens the stop with focus, and the links do not cover the longer button. |
| `animals-viewer.test.cjs` | **133 / 1** | See the A22 note below. |

**A22 note (historical gate, kept as is):**
- The **one failure is A22's historical scope gate.** It compares served files with `00b9c778` (the pre-viewer release) and now also lists `moon-tiles.css`, `moon.html`, `signals.html` and `sun.html`.
- That is the intended ME-013 delta. It is not loosened or edited; its successor for this candidate is T1 in the new check.
- A22's byte caps pass: `animals.html` +773 ≤ 1100 against `00b9c778`.

**T4, D3 detail:**
- `#gw-summary` starts closed (35 px) in the default viewer, the full page and no-JavaScript, at 390 and 1440. It holds 8 rows.
- Visible outside it: heading, the "Observed … 14 September 2015 … Not live" tags, the Where text, the load button and the status line.
- Keyboard: Enter on the summary opens it with all 8 rows shown; Space closes it. No GW data is fetched.
- The viewer keeps a reader's opened box after they visit another subject and come back (real tile clicks).

**T5, D2 detail** (8 widths × 4 views, preview against main served side by side):
- **Order** at ≤899 px: label, title, date; globe; globe buttons; inspector; text. Each separate stage stays below the text. At 900, 1280 and 1440 the layout matches main exactly.
- **Real keyboard:** 14 **Tab** presses from the selected title, repeated, then 14 **Shift+Tab** presses, at all 8 widths for picture and LRO. They visit the same elements as main in both directions. Every stop has a visible focus indicator (outline or box shadow) and is scrolled into view.
- **Accessibility tree:** Chromium's ARIA snapshot of `#mt-viewer` is **identical to main**, with the level-3 view heading present. This is Chromium's tree only: **no screen reader was run, and no claim is made about any.**
- **Requests:** the compared set is identical to main. **Qualified at RC (GPT's preview review, clarification 2):** T5d compares *local fixture requests* only: the local-origin request pathnames recorded by `mk()`, with the hub and the globe library stubbed. It is **not an all-origin network audit.** Preserved Show gates rest on that comparison together with the unchanged served scripts, the static scope check and the focused loading checks. Choosing Height at 390 downloads nothing and focuses the title.
- **Fallback:** `?design=full` and the host-failure page are the same as main at 390. The full page never loads the stylesheet.

**Not rerun (and why):**
- `animals-tab-ui`: its text checks (15b "shows no current observations", "Dated archive.", "None of it is a live feed"; no "Choose this journey on Earth now") read lines this candidate does not touch, and T2 covers the edited paragraph.
- `animals-viewer-rc-cache`, broad regression packs and further break packs: not warranted by a text and CSS delta.
- **No device, Safari, Firefox, screen-reader, physical wheel or true-zoom checks.** These stay deferred and untested in **ME-014**.

## 5. Preserved
- Journey dates, the fix and path qualifications, and `#an-experimental` are unchanged (T2 compares the paragraph with main).
- The Sky return behaviour is unchanged: `craft.js` is untouched and skycraft 8 passes.
- The separate in-page Sky "Back to Earth" control in `index.html` is untouched.
- Optional load gates are unchanged on Moon and SIGNALS.
- The full and fallback pages are unchanged apart from the edited text.
- No N1 or N2 work, no data, hub or collector action, and no restart of Unified Workspace.

## 6. Next
GPT's review of this exact preview head, then Chad's decision on RC preparation. Production still needs Chad's own Approve line naming the exact candidate. **HOLD.**
