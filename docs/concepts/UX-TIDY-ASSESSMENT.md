# ME-013 bounded UX tidy-up: assessment (docs only)

Rev 1.1, 21 Dec 2026 · Claude. Rev 1 was written at 08:36 SAST (clock reading) for GPT's review and Chad's scope decision; rev 1.1 carries GPT's review clarifications and Chad's decisions (§10). **D1–D4 accepted by Chad 21 Dec; preview on branch `ux-tidy-preview`, record `docs/concepts/UX-TIDY-PREVIEW.md`.** **Docs only: no implementation, RC, merge, deployment, collector action or Unified Workspace restart.** Branch `ux-tidy-assessment` from main `fca4195cb14ee7fb1640315881c1dff22557fd83`.

## 0. Bottom line
- **One small candidate, four independent parts (D1–D4).** Chad can drop any part without touching the others.
- **Served files changed: 5.** `animals.html`, `moon.html`, `moon-tiles.css`, `sun.html`, `signals.html`. Plus one test mutation and one new focused check. No JavaScript, data, hub, collector or source change.
- **Net served growth: about +500 B**, almost all of it in `moon-tiles.css`.
- **Recommendations:**
  - D1: correct the Animals paragraph with GPT's wording.
  - D2: reorder the Moon viewer on phone widths (≤899 px only), using CSS only. The measured gain is modest: the globe moves up 92 px at 390 px.
  - D3: start "The event at a glance" closed in all three states. Collapsed it is 35 px instead of 887 px at 390 px, and nothing essential sits only inside it.
  - D4: make all three return links read "Back to Earth now".

## 1. Inputs and current state
- **Chad's instruction (21 Dec, verbatim, start):** "Claude — select ME-013 for a bounded UX tidy-up assessment before we continue with other backlog features. Docs only first."
- **GPT's reconciliation:** `~/Documents/ChatGPT/Mother Earth/LIVE-UX-AUDIT-RECONCILIATION-2026-12-21.md`, 10,102 B, sha256 `c6da39e1…c622`. Read in full and not copied into Git.
- **Independent audit:** `MOTHER-EARTH-LIVE-UX-UI-AUDIT-2026-12-21.md` (13,186 B) and its evidence zip (1,431,906 B). **At rev 1 these could not be read** (the access limit below, now history: resolved and read at rev 1.1, §10).
  - Both exist only in ChatGPT's Library, which is not a Mac folder this session can reach.
  - They are not in GPT's folder (`reviewer/2026-12-21-live-ux-reconciliation/source/` is empty), in the Mother Earth mirror or in Downloads.
  - This is an **access gap, not a missing file**. Its findings are used here only as GPT relays them. If Chad puts both files on the Mac, rev 2 reads them and reconciles them against this assessment.
- **Main:** `git ls-remote` at 08:22 SAST shows `fca4195c…ff22557fd83` with the same 13 heads. No ME-013 or UX branch exists, and none of the 13 touches these lines.
  - Records show HOLD with nothing selected.
  - GPT's caveat stands: private unpushed work cannot be ruled out by `ls-remote`.
- **Pins in force:** Animals 214-path manifest `3b851644…4c68` and verifier `5da628ca…7f2d` (check re-run at read-in: "equal: 214 paths; added 2, changed 1, removed 0").
- **Measurements:**
  - All measurements here are Claude's.
  - Environment: local static server on a clean main checkout, Playwright headless Chromium (SwiftShader), real globe.gl 2.45.0, hub catalogue stubbed as in the Moon suite.
  - **Emulated widths only; nothing here closes ME-014.**
  - Evidence: `reviews/evidence/2026-12-21-ux-tidy-assessment/`.

## 2. D1 Animals: correct `#an-archive`
**Now** (`animals.html:151`):
> **An archive feature.** Every other layer on Mother Earth shows live or regularly updated data. These journeys are finished studies from past years, shown as dated records. If regularly updated tracking is added later it will carry its own dates and freshness labels.

**Proposed** (GPT's recommended text, verbatim):
> **An archive feature.** Mother Earth includes current observations, dated records, reference material and models. These journeys are finished studies, replayed against their recorded dates. If regularly updated tracking is added later it will carry its own dates and freshness labels.

**What changes and what doesn't:**
- The future-freshness sentence is kept word for word.
- `#an-archive` keeps its id, position and `<b>` lead.
- `#an-experimental` (Argos fixes, omitted fixes, gaps, mark size), every card's dates, the fix and path qualifications, sources and the top "Dated archive" line are untouched.
- "From past years" goes. The year is still on every card, so no date information is lost.

**One node serves every state:**
- The viewer moves the released node whole into its reading view (A-suite `overview`/subject requirement lists include `#an-archive`).
- So the default viewer, `?design=full`, the host-failure fallback and no-JavaScript all show the new text.
- No second copy exists (`grep "Every other layer"` finds only this line in served files).

**File:** `animals.html` **+17 B**.

## 3. D2 Moon: narrow ordering
### 3.1 Current structure
- `.mt-cols` is one column below an 880 px container (`"a" "g" "i"`).
- The About block (`mt-k` label, title, evidence chip and date, longer text) comes before the globe, and the inspector controls come after the globe.
- The craft and LROC stages for LRO, CRaTER and Apollo 11 sit below `.mt-cols`.

### 3.2 Proposal (CSS only, `moon-tiles.css`, inside the existing `@media (max-width:899px)` block)
- `.mt-about{display:contents}`, so its four children become grid items.
- Areas become `"k" "h" "m" "g" "i" "t"`. The result:
  1. label, title, evidence chip and date;
  2. the globe with its own buttons and scene key;
  3. the controls in the inspector;
  4. the longer explanation.
- **Corrected at rev 1.1 (GPT):** the separate LRO, CRaTER and Apollo 11 stages sit outside `.mt-cols` and **stay below the explanation** (390 px: 1396 → 1398, 1491 → 1493, 1453 → 1455). Only the globe moves above it. Moving those stages, or trimming the header and lede (N1), is outside this candidate.
- The accent left rule moves onto the four children. The rev 1 scratch leaves small breaks in the rule between them; the candidate closes those with padding in place of margins. Cosmetic only.

**Deliberately unchanged:**
- **DOM order.** The explanation stays before the globe in the source.
  - The explanation is `textContent` only, with nothing focusable in it, so the focus sequence is expected to be unchanged.
  - Rev 1 evidence is **DOM-derived**: `moon-measure.cjs` enumerates focusable elements in source order (identical in 32/32 pairs). It is not a keyboard run. **Corrected at rev 1.1:** the preview uses real Tab and Shift+Tab presses with a visible-focus check.
  - **Withdrawn at rev 1.1:** the unqualified rev 1 claim that screen-reader reading order is unchanged. Unchanged authored DOM order is not proof of screen-reader behaviour, particularly with `display:contents`. The preview compares Chromium's accessibility tree with main; real screen-reader and device checks stay deferred and untested (ME-014).
- **Selection:** `focusTo('#mt-title')` on selection, with the title still first.
- **Behaviour:** routing, `replaceState` history, Show gates (choosing a view downloads nothing), all 11 views, teardown and restore.
- **Full and fallback pages:** `moon.html?design=full` never loads `moon-tiles.css`, and the host-failure and no-JavaScript pages have no `.mt-cols`.
- **Desktop at 900 px and wider**, including the 900–~1290 px single-column band, where About stays first. Changing that band would be a separate decision; measurements are below.

### 3.3 Measured (page y of the element top, px; first screen = viewport height)

| Width × height | View | Title/date now → proposed | Globe top now → proposed | Inspector control now → proposed | Explanation now → proposed |
|---|---|---|---|---|---|
| 360×740 | picture | 483/511 → 479/507 | **719 → 627** | – | 536 → 1328 |
| 360×740 | lro | 483/511 → 479/507 | 719 → 627 | 1342 → 1250 | 536 → 1308 |
| 390×844 | picture | 454/482 → 450/478 | **690 → 598** | – | 507 → 1288 |
| 390×844 | crater | 454/482 → 450/478 | 669 → 598 | 1350 → 1279 | 507 → 1405 |
| 390×844 | apollo11 | 454/482 → 450/478 | 669 → 598 | 1302 → 1231 | 507 → 1379 |
| 600×900 | lro | 379/407 → 375/403 | 550 → 500 | 1297 → 1247 | 432 → 1305 |
| 768×1024 | picture | 341/369 → 337/365 | 512 → 462 | – | 394 → 1314 |
| 899×900 | apollo11 | 317/345 → 313/341 | 467 → 438 | 1282 → 1253 | 370 → 1338 |
| 900×900, 1280×800, 1440×900 | all four | unchanged | unchanged | unchanged | unchanged |

Full rows (8 widths × 4 views × 2 states, 0 page errors): `moon-measure.json`. Pictures: `screens/moon-390-picture-before-after.png`, `screens/moon-390-lro-before-after.png`.

### 3.4 Honest reading
- The reorder lifts the globe by about 70–92 px on phones and puts title, evidence type and date directly above it. That is what the audit asked for.
- **It does not get the controls onto the first phone screen.** The controls sit under the globe at about 1,230–1,280 px.
- **The main first-screen cost is above the viewer** (measured at 390 px): about 450 px before the title.
  - header and tabs: 94 px;
  - "Back to Earth" button: 40 px;
  - page heading;
  - the released lede: 120 px;
  - the "The Moon · 11 views" bar.
- The globe section also opens with its own "The Moon / drag to turn" headings.
- None of that is proposed here: it touches the released page and the heading structure. If Chad wants more, it is a separate measured item (noted below as **N1**), not part of this candidate.

### 3.5 Files and allowance
- `moon-tiles.css` 4,138 B: **+≤600 B**. The scratch rule is 423 B, and the header comment line that says phones keep DOM order is reworded.
- `moon.html`: the stylesheet integrity value is replaced, and the shared `?v=` key on the CSS and JS loader is bumped to keep them in step. Net **0 B**; the key is the same length.
- No change to `moon-tiles.js`, `moonglobe`, craft, assets or calculations.

## 4. D3 SIGNALS: "The event at a glance" (`#gw-summary`)
**Recommendation: start it closed.** Remove the static `open` attribute, `signals.html:690`, **−5 B**. Nothing else changes.

**What happens in each state:**
- **Default viewer** (gravitational-waves subject): the summary row shows ("The event at a glance", 35 px) instead of the open table (887 px at 390 px, 474 px at 1440 px). The viewer moves the released section whole and does not set this element's `open` state; its only `open` handling is for `#ov-box` and its own diagnostics. So the closed state carries over unchanged, and a reader's own toggle is kept while the subject stays loaded.
- **Full page** (`?design=full`): starts closed (853 px → 35 px at 390 px).
- **No JavaScript:** starts closed. Native `<details>` opens with a click, Enter or Space, needs no script and loads nothing.

**Every row stays:**
- All 8 rows stay in the DOM with their caption, sources, uncertainties and processing labels.
- Find-in-page opens a closed `<details>` in Chromium when it matches.
- The status line's promise "The description and tables are available without loading anything" stays true.

**Essential context stays visible outside the box** (checked on main):
- event identity and date ("Historical replay, 14 September 2015, 09:50:45.4 UTC");
- "Observed", "Released data · Not live";
- the two detectors and their locations ("Where");
- "How to read it";
- the load button with its 43 KB and 76 KB sizes and the nothing-fetched notice.

So no new visible summary text is needed.

**Precedent:** 6 of the 14 SIGNALS `sg-tablebox` tables already start closed. The other event summaries (`mk-`, `si-`, `sm-`, `sr-summary`) stay open; changing them is not proposed (**N2**).

**Test impact:**
- `phase1/signals-gw-ui.test.cjs` break `static-table-hidden` matches the exact open markup. Its search string is updated so the mutation still applies (adding `hidden` to the closed element) and must still fail.
- `staticOk` (box present, rendered, text over 60 characters) and "1c 8-row table present before any load" still hold when closed: the summary row has a box, `textContent` includes the closed rows, and the 8 rows are counted.
- New: one assertion that the box starts closed in all three states and opens by keyboard with all 8 rows, with and without script.

## 5. D4 Return links: "Back to Earth now"

| Page | Now | Proposed | Unchanged |
|---|---|---|---|
| Moon (`moon.html:46`, `#craft-back`) | Back to Earth | **Back to Earth now** | `href="index.html"`, id, button style. When arriving from the Sky view, craft.js still uses `history.back()` to reopen the Sky stop with focus restored. |
| Sun (`sun.html:44`, `#craft-back`) | Back to Earth | **Back to Earth now** | same |
| Animals (`animals.html:43`, `.an-top`) | ← World View | **Back to Earth now** | `href="index.html"`, the small-link style, the "Dated archive" note beside it |

- **Wording:** "Earth now" is already the header tab's name for `index.html`, so the label names the destination the reader can see. From the Sky view the link still returns to the Sky stop, which is on that page; no behaviour change.
- **Arrow:** Animals' "←" is dropped so all three read the same. It would be kept if Chad prefers.
- **Out of scope:**
  - The Sky view's own in-page "Back to Earth" button (`index.html`/skyscene) is a different control that closes an overlay.
  - The header, menus and the "World View" menu item are not touched. No navigation redesign.
- **Bytes:** +4 B each (Moon, Sun), +3 B (Animals).
- **Tests:** existing tests address `#craft-back` by id, not label, so nothing breaks. Skycraft check 8 ("links do not cover the Back to Earth button") is re-run at 360 px because the button grows about 35 px.

## 6. The candidate (if Chad selects D1–D4)

| File | Now (B) | Change | Allowance |
|---|---|---|---|
| `animals.html` | 25,043 | D1 paragraph, D4 link | +20 B (≤+40) |
| `moon.html` | 43,657 | D4 label; D2 CSS integrity/key | +4 B (≤+10) |
| `moon-tiles.css` | 4,138 | D2 rule and comment | ≤+600 B |
| `sun.html` | 17,531 | D4 label | +4 B (≤+10) |
| `signals.html` | 149,396 | D3 remove `open` | −5 B |
| `phase1/signals-gw-ui.test.cjs` | (test) | updated break and a closed-state assertion | n/a |
| `phase1/me013-ux-tidy.test.cjs` | new (test) | focused checks, §7 | n/a |

- **Expected served comparison** against the Animals pins: 214 paths; added 0, changed 5, removed 0. The new pins are written at RC time on the exact candidate.
- **Everything else byte-identical to main:** every script (no `.js` change), all data, `style.css`, the hub, the collectors.

## 7. Proportionate checks (selected from what changes)
1. **New focused check** (`me013-ux-tidy.test.cjs`). Against main `fca4195c`:
   - only the 5 files differ, each only at the named lines or rule;
   - D1 text present once in the default, `?design=full` and no-JS pages, with the old sentence absent;
   - D2 order and tab-sequence identity at 360/390/600/768/899, and no change at 900/1280/1440 (as in §3.3);
   - D3 closed in all three states, keyboard-opens, 8 rows;
   - D4 labels and `href`s.
2. **Animals:** `animals-viewer.test.cjs` A-suite.
   - A22's historical scope gate compares served files with `00b9c778` and will list the four other pages. That is reported as an expected, explained difference and is not deleted or loosened.
   - `animals-tab-ui` 15b and 13f still apply (text only).
3. **Moon:** `moon-tiles-preview.test.cjs` K and A checks (routing, history, Show gates, teardown, K7 Back to Earth) and `skycraft-ui` 7–8.
4. **Sun:** `sun-tiles-preview.test.cjs` K6 (Back to Earth from the Sky).
5. **SIGNALS:** `signals-gw-ui.test.cjs` (with the updated break, which must still FAIL when applied); the SIGNALS tiles suite for the GW subject.
6. **Release (later, on the exact candidate):** clean-export manifest and pinned verifier; live verifier after release.
7. **Not proposed:** broad regression packs, deliberate-break packs beyond the updated GW break, device checks (ME-014 stays untested).

## 8. Departures and items not included
- **The independent audit was not read** (access gap, §1). Its findings are taken as GPT relayed them.
- **D2 limits:**
  - it covers phone widths only (≤899 px); the 900–~1290 px single-column desktop band stays About-first;
  - the controls still do not reach the first phone screen.
- **N1 (not proposed):** reducing what sits above the Moon viewer on phones (lede, page heading, bar, globe-section headings). This is where most first-screen height goes.
- **N2 (not proposed):** closing the other SIGNALS event summaries for consistency.
- **Feed health stays separate:** the Fires "unavailable" observation and any collector checks remain ME-015/ME-016 items. Nothing here queries production.
- **Records:**
  - `docs/BACKLOG.md` is not edited here; it is GPT's master. ME-013 carries this work; ME-014 keeps every deferred device check untested.
  - The due items are unchanged: the NOAA XRS recheck (C1 gate, due), organic soil around 25 Dec, ATAP after 15 Jan 2027.

## 9. Decisions for Chad
- **D1** Animals wording as GPT recommends: yes/no.
- **D2** Moon phone reorder (CSS only, ≤899 px): yes/no. Optionally, N1 as a later separate item.
- **D3** `#gw-summary` starts closed in the default viewer, the full page and no-JavaScript: yes/no.
- **D4** "Back to Earth now" on Moon, Sun and Animals: yes/no. Animals arrow: drop (recommended) or keep.
- **Build go:** then a branch preview for GPT, and an RC only after that. Production still needs Chad's own exact-candidate Approve line.

## 10. Rev 1.1: GPT's review, the original audit and Chad's decisions (21 Dec)
- **GPT's review:** `reviews/2026-12-21-ux-tidy-assessment-review-gpt.md` (5,177 B, sha256 `561f3af9…dbd3f`), filed unchanged. PASS for a bounded branch preview with four D2 clarifications, carried above (§3.2): DOM-derived keyboard evidence, the withdrawn screen-reader claim, separate stages stay below the explanation, no first-screen-controls claim.
- **Original audit, now read:** report (`5a8f76c8…e5fe5`, 13,186 B) and evidence zip (`907b94d0…7565b`, 1,431,906 B), filed unchanged in `reviews/evidence/2026-12-21-live-ux-audit/`. Claude confirmed the embedded report equals the standalone copy and all 18 screenshot size/hash entries pass, and looked at the Moon narrow (13) and SIGNALS narrow (08) screenshots, which match Claude's local renders. **No material scope conflict.** Finding 2 asks for the visual and its controls before the longer text; the globe's own buttons now precede it. Finding 3's optional "What you will see" sentence beside the load control is not taken up (no new wording in this candidate).
- **Chad (21 Dec, verbatim):** "I accept D1–D4, including dropping the Animals arrow. Go ahead with the bounded branch preview for GPT." Five-file scope and byte allowances kept; loading gates, scientific wording, fallback and Sky return behaviour preserved.
