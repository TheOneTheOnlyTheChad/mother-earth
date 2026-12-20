# Animals: layout assessment against the viewer family (docs only, for GPT's review)

**Rev 1, 20 Dec 2026 · Claude.** Branch `animals-layout-assessment` from main `00b9c778794133c601b0285830cae11fe61882a7` (checked with `git ls-remote` before branching). This is docs and records only. No served file, data file, manifest, hub, Worker or setting changed, and nothing was acquired, built, merged or deployed. The 212-path pins (manifest `3be9fa9d…6b1a`, verifier `2538411e…2267`) stay in force. A clean-export `--check` on main gave "equal: 212 paths; added 2, changed 1, removed 0".

**Chad (20 Dec), verbatim:**
> go ahead with a docs-only Animals layout assessment on its own branch.
> Assess the released page against the visual family used for SIGNALS, Moon, Sun, Timeline and Tides. Read the current code and release records.
> Explore useful selection tiles and a shared central viewer. Journeys and corridors can use the globe; counts and assessments need an appropriate reading view. Compare layouts and recommend what actually improves the page.
> Preserve dated-archive wording, source attribution, quality exclusions, gaps, replay controls, one-journey-at-a-time behavior, the independent corridor switch, all-off startup, deep links, keyboard behavior and failure states.
> Keep the queued Animals additions separate: this selects no new species, datasets, provider contact or collector work.
> Return measured desktop/tablet/phone mockups, numbered decisions, affected files, proposed byte budgets and acceptance/failure checks. Record the docs-only selection in the same backlog, then HOLD for GPT's review and my decisions.
> No implementation preview, merge or deployment yet.

**Where each point is answered:**
- tiles and the shared viewer: §3 (D1–D4);
- the reading view: §3.4 (D4, D6);
- the options compared: §3.1;
- what is preserved: §6;
- mockups: §11 and `reviews/evidence/2026-12-20-animals-layout-assessment/mockups/`;
- decisions: §9;
- files and budgets: §7;
- acceptance and failure checks: §8;
- the backlog entry: ME-046 in `docs/BACKLOG.md`.

**Inputs read (released code at `00b9c778`):**
- **Page and scripts:** `animals.html` (24,290 B), `animals.js` (7,980 B), `animals-globe.js` (11,307 B), `animals-journey.js` (43,905 B), `animals-corridor.js` (39,308 B), `animals-census.js` (20,343 B), `animals-context.js` (17,198 B), `animals-assessment.js` (9,640 B).
- **Stylesheet:** the Animals rules in `style.css` (92,447 B, lines 932–1052).
- **Data:** `assets/animals/` (journey, corridor, census and assessment catalogues and manifests).
- **Records:**
  - `reviews/2026-12-03-animals-handover-after-assessment-card.md`;
  - `docs/concepts/ANIMALS-PROPOSAL.md`, `ANIMALS-CORRIDOR-PROPOSAL.md`, `ANIMALS-PENGUIN-CHART-PROPOSAL.md`, `ANIMALS-ASSESSMENT-CARD-PROPOSAL.md`, `ANIMALS-JOURNEY-CONTEXT-PROPOSAL.md`, and the two quality-rule notes (`ANIMALS-QUALITY-RULE-WHITE-SHARKS.md`, `…-FKW-98364.md`);
  - backlog ME-008.
- **Patterns from the family:** `docs/concepts/TIDES-LAYOUT-ASSESSMENT.md` rev 2, `TIMELINE-LAYOUT-ASSESSMENT.md`, `MOON-LAYOUT-ASSESSMENT.md`, `SUN-LAYOUT-ASSESSMENT.md`, and the released hosts `tides-viewer.js`, `moon-tiles.js` and `timeline-tiles.js`.

**How it was measured:**
- **Where:** headless Chromium (SwiftShader WebGL) in the container, on the released files served locally.
- **What was swapped in:**
  - globe.gl 2.45.0 came from a local copy;
  - fonts came from @fontsource;
  - for the NASA GIBS backdrop request, the container served a **stand-in picture** (the Tides Earth reference image). The page's backdrop line still names NASA, and every frame says so.
  - The regional corridor picture failed in the container. That is a container artefact, not a finding.
- **Limits:** these are layout measurements, not device or performance claims. No phone, Safari, screen reader or real GPU was used (ME-014).

## 0. Bottom line
- **The released page is right about its rules and weak on layout.** The globe, the five switches and their rules work, and they are well guarded. What hurts is distance: what you choose and what it means are thousands of pixels apart (§1.3).
  - **Desktop, 1440 × 900:** two of the five switches (albatross at 945 px, corridor at 1,328 px) are below the first screen. The study card for a journey starts at **5,488 px**. The page is 15,197 px.
  - **Phone, 390 × 844:** the first switch is at 997 px, the study cards start at **12,658 px**, and the page is **27,352 px** (the penguin chart grid alone is 6,280 px).
  - **Corridor on:** its legend (218 px desktop, 380 px phone) is inserted above the replay bar. At 1440 × 900 that pushes Play and the slider to 961 px, off the screen.
- **Recommended: option B.**
  - **Tiles:** six compact tiles (four journeys, the corridor, the penguin counts) open one subject at a time.
  - **Viewer:** the globe stays the one viewer for journeys and the corridor.
  - **Inspector:** shows the chosen subject's **released switch row, moved whole**.
  - **Reading view:** directly under the viewer, it shows that subject's **released reading, moved whole**: a journey's study card (facts, assessment, population, regional context), the corridor record, or the penguin counts with the penguin assessment.
  - **Nothing switches on by choosing a tile; the page opens all off.**
- **What B changes, measured on container mockups** (the released page with a mock host injected; not the page):
  - all six choices on the first screen at 1440 × 900 (tiles 171–552 px);
  - the chosen switch at 730 px;
  - the replay bar under the backdrop line (667 px) with the corridor on or off;
  - the chosen study card from 980 px instead of 5,488 px;
  - the counts heading on the first screen (704 px instead of 2,292 px);
  - page length with one subject open: 1,664–3,431 px on desktop and 2,690–4,617 px at 390 px.
- **What B costs:**
  - **Two presses to replay** (choose the tile, then press its switch). This is the family rule from Moon and SIGNALS: tiles never load.
  - **At 1024 × 768** the tiles wrap and the chosen switch drops to 888 px, one scroll (released: 367 px).
  - **On a phone** the first tile row starts at 823 px, only partly on the first screen (released first switch: 997 px).
  - **Delivery:** a new optional host, two served files and the usual preview, RC and live-check cycle.
- **Option C** (counts replacing the globe in the viewer frame) **is not recommended.** It hides the globe while a journey may be replaying, and on a phone it pushes the tiles to 8,933 px.
- **Keeping the released layout (option A) remains a valid choice.** Its cost is the measured distances above.
- **How, if chosen (D10):**
  - an optional SRI-loaded host (`animals-viewer.js`, `animals-viewer.css`) started by a small bootstrap in `animals.html`;
  - `animals.html?design=full` as the released page and the fallback, as on the other five pages;
  - every released script, `style.css`, the data and the globe library stay byte-identical.
  - **Budgets:** host JS ≤ 9,000 B, host CSS ≤ 4,000 B, `animals.html` ≤ +1,100 B. The host fetches nothing and switches nothing on.

## 1. Inventory (main `00b9c778`)
### 1.1 Page structure (released order)
1. **Header** (seven page tabs and Menu, UTC clock; not sticky on this page).
2. **Top line:** "← World View" and the dated-archive banner: "**Dated archive.** Recorded journeys, dated counts and one published corridor. None of it is a live feed."
3. **Stage `#an-stage`** (two columns from 901 px; one column at 900 px and below):
   - **Globe column:**
     - the globe box (`#an-globe`, the corridor scale);
     - the backdrop line;
     - the corridor legend and the regional-picture line, each hidden until the corridor is on;
     - the status line (loading or failure);
     - the phone link "Journey switches ↓";
     - the replay bar (Play/Pause, the fix slider stepped by arrow keys, speed, "Journey area", the replay line, its note and gap rule, and its own live region).
   - **Journeys panel `#an-panel`** (role group, "Animal journeys — one at a time"):
     - the note;
     - the catalogue integrity line with Retry;
     - Land / Sea / Air groups with four switch rows. Each row has its badge, state, `role="switch"`, caveat, observation line, Retry and the "Study, credit, licence and what was left out ↓" link.
   - **Corridor panel `#cor-panel`** (its own group and note):
     - one switch row with Retry, "Retry the corridor record" and "Go to the corridor area";
     - then the corridor record `#cor-about` (5,655 characters, with an "Areas in words, method, position and source" disclosure).
4. **Population counts `#an-census`:**
   - the African penguin colony census: intro, dates and 22 colony chart buttons;
   - a detail region opened by "Open the larger chart and the table" (Escape closes it);
   - its own live region.
5. **African penguin conservation assessment `#as-penguin`.**
6. **`.an-doc`:**
   - "Recorded animal journeys", plus the archive and experimental notes;
   - the four study cards. Each card has: the verified facts table (study, place, species as recorded, method, animals, shown, recorded, **left out**, times, accuracy, **line rule**, changes made, dataset, licence, citation, paper, land map); "Go to this journey's switch"; the conservation assessment; population ("Not available yet" plus the sample size); and, for the zebra, the historical regional land context, which loads when it comes on screen;
   - "Replay time is not today".

### 1.2 Measured layout (released)
Positions are page y in px, from `released-layout.json` and `released-parts.json`.

| Viewport | Globe | First switch | 4th switch | Corridor switch | Counts | First study card | Page |
|---|---|---|---|---|---|---|---|
| 1920 × 1080 | 136–719 | 293 | 945 | 1,328 | 2,292 | 5,488 | 15,197 |
| 1440 × 900 | 136–622 | 293 | 945 | 1,328 | 2,292 | 5,488 | 15,197 |
| 1280 × 800 | 136–568 | 293 | 945 | 1,328 | 2,292 | 5,488 | 15,197 |
| 1024 × 768 | 192–607 | 367 | 1,118 | 1,540 | — | 5,923 | 15,631 |
| 900 × 900 | 192–696 | 941 | 1,489 | 1,784 | — | 6,125 | 15,834 |
| 768 × 1024 | 192–712 | 957 | 1,505 | 1,800 | 2,417 | 6,513 | 16,221 |
| 600 × 844 | 230–650 | 910 | 1,458 | 1,788 | — | 7,557 | 18,398 |
| 390 × 844 | 283–703 | 997 | 1,713 | 2,118 | 3,132 | 12,658 | 27,352 |
| 360 × 780 | 283–673 | 985 | 1,736 | 2,158 | — | 12,933 | 28,792 |

("—": not taken at that width.)

**Parts at 1440 / 390 px:**
- **Switch rows** (each row has a 25 px head, a 44 px switch, a 35–70 px caveat, a 23 px observation line and a link):
  - zebra 184 / 206 px;
  - shark 202 / 223 px;
  - false killer whale 202 / 223 px;
  - albatross 219 / 241 px.
- **Corridor:** the card is 949 / 1,000 px, of which the record `#cor-about` is 793 / 827 px.
- **Counts:** the section is 2,374 / 7,964 px, of which the grid is 1,555 / 6,280 px.
- **Penguin assessment:** 244 / 613 px.
- **Study cards** (facts tables 1,086–1,768 / 1,666–2,584 px):
  - zebra 1,912 / 2,932 px;
  - shark 2,550 / 3,963 px;
  - false killer whale 2,455 / 3,788 px;
  - albatross 2,341 / 3,430 px.

**With a journey on, and with the corridor on as well** (`released-layout.json` → `on`):

| Viewport | Replay bar, zebra on | Replay bar, zebra + corridor | Corridor legend height |
|---|---|---|---|
| 1440 × 900 | 667 | **961** (off the screen) | 218 |
| 1024 × 768 | 652 | **993** (off the screen) | 266 |
| 768 × 1024 | 808 | 1,103 | 218 |
| 390 × 844 | 830 | 1,303 | 380 |

At 390 px, pressing a switch scrolls the globe to the top once (released `showGlobe`, 275 px).

**Keyboard** (released, real Tab presses; `keyboard-first40.json`):
- **1440 px:** header (8 stops) → "← World View" → zebra switch, study link, shark switch, study link, false killer whale switch, study link, albatross switch, study link → corridor switch (stop 18) → corridor disclosure → 22 census chart buttons → …
- **390 px:** the "Journey switches ↓" link comes after "← World View".
- **Focusables:** 65 at 1440 px, 66 at 390 px.

### 1.3 Released findings that bear on the layout (none caused by this assessment)
- **F1 · Switches below the first screen (desktop).** At 1440 × 900 and 1280 × 800 the albatross switch (945 px) and the corridor switch (1,328 px) are below the first screen; at 1024 × 768 they are at 1,118 and 1,540 px. Each switch row carries its full caveat and observation line, so five rows plus the corridor record cannot fit beside the globe.
- **F2 · The corridor pushes the replay controls away.** The legend sits between the backdrop line and the replay bar. With a journey replaying, switching the corridor on moves Play and the slider down by the legend's height (294 px at 1440 px, 341 px at 1024 px, 473 px at 390 px), off the first screen at 1440 × 900 and 1024 × 768.
- **F3 · The corridor record sits inside the switch column.** `#cor-about` (793 px desktop) is details, not a control. It holds the counts section 1,103 px lower on desktop.
- **F4 · Choice and meaning are far apart.**
  - A journey's study card (facts, **left out**, accuracy, **line rule**, licence, citation, assessment, population, context) is 5,195 px below its switch on desktop (293 → 5,488) and 11,661 px on a phone (997 → 12,658).
  - The released links "Study, credit, licence and what was left out ↓" and "Go to this journey's switch" bridge the gap by jumping.
- **F5 · Page length.** 15,197 px on desktop, 27,352 px at 390 px and 28,792 px at 360 px. On a phone the penguin grid alone is 6,280 px and comes before every study card.
- **F6 · Phone: switches below the globe.** The first switch is at 997 px on a 844 px screen. The released "Journey switches ↓" link (777 px) and the scroll to the globe on press mitigate this.

### 1.4 Not delivered by any layout (carried, unchanged)
- Real phones, Safari, screen readers, print and true 200 % zoom are untested (Animals handover §5; ME-014).
- The animals-tab suite is not fully passing: 349/42 on the 3 Dec candidate, the same 42 as main then.
- The slow following-page load stays watch-only.
- The satellite picture's 562 ms deviation stays accepted.
- Queued Animals additions (ME-008: the IWC whale summary on `animals-prep`, East Walker journey context, ATAP, NOAA DIVER, the penguin enquiry, Cape Vidal) are **not** part of this work.

## 2. The family, and what differs for Animals
- **The family** (SIGNALS, Moon, Sun, Timeline, Tides) has:
  - one viewer;
  - tiles that open one subject at a time and **never load**;
  - an inspector for the chosen subject;
  - released sections moved whole;
  - no new science words;
  - `?design=full` as the released page and fallback;
  - an optional SRI host that fails closed.
- **Animals differs in four ways:**
  1. **Two kinds of subject.** Journeys and the corridor are drawn on the globe. Counts and assessments are read, not drawn: the census says "Nothing here is drawn on the globe". So the viewer needs a reading companion.
  2. **Two independent globe states.** One journey at a time, plus an independent corridor switch that does not switch a journey off. A tile cannot mean "what the globe shows", because the globe can show a journey and the corridor together. Tiles therefore choose **what to read and which switch to show**, not what is drawn.
  3. **All off at startup, and nothing switches on unasked.** Opening a tile must not switch anything on: the family rule "tiles never load" fits exactly.
  4. **Heavy, guarded reading.** The study cards carry the quality exclusions, gaps, line rules and attribution. They must move whole, never be summarised.
- **Tides showed that tiles are wrong when there is one subject.** Animals has six (four journeys, one corridor, one count series), so tiles earn their place here.

## 3. Proposed layout
### 3.1 Options compared (measured on container mockups)

| | A · released | **B · tiles, inspector, reading view (recommended)** | C · counts in the viewer frame |
|---|---|---|---|
| Choices on the first screen, 1440 × 900 | 3 of 5 switches | **all 6 tiles (171–552)** | all 6 tiles |
| Chosen switch, 1440 × 900 | 293 (zebra) | 730 | 730 |
| Replay bar, zebra + corridor, 1440 × 900 | 961 (off the screen) | **667** | 667 |
| Chosen study card, 1440 × 900 | 5,488 | **980** | 980 |
| Counts heading, 1440 × 900 | 2,292 | **704** | 136 (globe hidden) |
| Page, 1440 × 900 | 15,197 | 1,664 (overview) – 3,431 (counts) | 3,816 (counts) |
| First choice, 390 × 844 | 997 (switch) | 823 (tile row) | 823 |
| Chosen study card, 390 × 844 | 12,658 | **1,563** | 1,563 |
| Page, 390 × 844 | 27,352 | 2,690 (overview) – 4,617 (zebra chosen) | **9,443** (counts; tiles at 8,933) |
| Presses to replay a journey | 1 | 2 (tile, then its switch) | 2 |
| Globe visible while reading counts | yes | **yes** | **no** |

- **A** keeps everything and pays F1–F6.
- **B** fixes F1, F2, F4 and F5, and narrows F6. Its costs are the second press and the 1024 × 768 band (§3.2).
- **C** puts counts in the frame. That works on desktop but hides the globe during a replay, and on a phone it puts the 7,964 px counts section above the tiles. Rejected.
- **B′** (tiles are the released switches, compacted) was not mocked. Fitting five rows beside the globe would mean hiding the caveat and observation lines of the off rows, which takes dated-archive wording off the screen. Recorded as the D2(b) alternative.

### 3.2 Placement by width (D1, D2, D11)
One DOM order serves every width: **globe column → tiles → inspector → reading view**. The globe column is as released, with the replay bar moved up (D5).

| Width | Layout (B) | Measured (mockups) |
|---|---|---|
| ≥ 1280 px | Globe column (729 px) and a right rail (393 px). Tiles at the top of the rail, inspector under them; reading view full width under the stage. | 1440 × 900: tiles 171–552; zebra switch 730; replay 667; study card 980. 1280 × 800: tiles 171–552; switch 730; replay 613. |
| 901–1279 px | Same two columns (released breakpoint). Tile names wrap to two lines. | 1024 × 768: tiles 192–701 (all on the first screen); chosen switch **888** (one scroll; released 367). |
| ≤ 900 px | One column: globe column, then tiles in two columns (corridor and counts full width), inspector, reading view. | 768 × 1024: tiles 767–1,069; page 2,117 at load. 390 × 844: tiles 789–1,192 (first row 823); chosen switch 1,360; study card 1,563. 360 × 780: tiles from 759. |

**Tiles:**
- **Names:** copied at start-up from the released labels: the four switch labels, the corridor label and the census title ("African penguin: colony census, 1979 to 2019").
- **Second line:** the released badge text plus the **live released state**: off / loading / replay / not shown for journeys; checking / unavailable / off / loading / shown / not shown for the corridor; "Census counts" for the counts. A failure therefore shows on its tile even when another subject is open.
- **Groups:** three small group headings (D8):
  - "Journeys on the globe · one at a time";
  - "Corridor on the globe · its own switch";
  - "Counts · not drawn on the globe".
- **Behaviour:** tiles are buttons with `aria-pressed`, 44 px minimum height. Pressing the chosen tile again returns to the overview.

### 3.3 The inspector (D2, D3)
- **Nothing chosen (startup, all off):** the released journeys heading and note ("Switch one journey on… Switching another on switches the first off. Nothing is on when the page opens.") and the released corridor heading and note ("…has its own switch and does not switch a journey off. Nothing is on when the page opens."). No switch row is shown.
- **A journey chosen:** `#an-panel` with only that journey's row shown, moved whole, with its Land, Sea or Air heading. The other rows stay in the DOM, hidden. The one-at-a-time rule is in `animals-journey.js` by switch id, so it does not depend on where the rows are.
- **The corridor chosen:** `#cor-panel` with its card. The record `#cor-about` moves to the reading view.
- **Counts chosen:** the inspector is empty and hidden. The reading view starts directly under the globe column (704 px at 1440 px).
- **Always visible, whatever is chosen:**
  - the catalogue integrity line `#an-integrity` (moved whole to the top of the tile group);
  - the three live regions `#an-say`, `#cor-say` and `#cen-say`. They are visually hidden already, and they move to a container that is never `hidden`, so announcements still reach screen readers. `#replay-say` stays inside the replay bar, which only the released code shows or hides, as released.

### 3.4 The reading view (D4, D6)
One subject at a time, under the stage, full content width, each part moved whole:
- **Nothing chosen:** the released introduction: "Recorded animal journeys", the archive note, the experimental note, and "Replay time is not today" with its paragraph.
- **A journey:** its study card (facts, assessment, population, sample size; the zebra's regional context loads when it comes on screen, as released).
- **The corridor:** `#cor-about` (areas in words, method, position and source).
- **Counts:** `#an-census` (intro, dates, 22 charts, detail region), then `#as-penguin`, in the released order.
- **Unchanged:** the dated-archive banner stays above the viewer. Every attribution, licence, citation, exclusion, gap and line-rule statement stays in its released card.

### 3.5 The replay bar (D5)
- **Move:** the bar goes directly under the backdrop line, followed by the status line, then the corridor legend and picture line. This is a move inside the globe column.
- **Measured:** at 1440 × 900 the replay bar stays at 667 px with the corridor on (released 961 px). At 390 px it stays at 779 px after the press scroll.
- **Unchanged:** the bar's own content, keys and live region.

### 3.6 Without 3-D (F7)
- **Released behaviour:** the globe box says "The globe needs 3-D graphics … The study details, sources and licences below remain available", and each switch row explains why it cannot be shown.
- **In B:** tiles still open readings and the chosen row keeps its released explanation (mockups F1, F2).
- **F7, a wording note:** in B the details "below" are shown one subject at a time. The sentence stays true, but a visitor must choose a tile to see a card. No wording change is proposed. It is flagged for GPT and Chad.

## 4. Routing, history and fallback (D7)
- **URL:** choosing a tile writes nothing to the URL, so the released anchors keep their meaning.
- **`#journey=<id>`:** the host chooses that journey's tile first, then gives the switch focus and scrolls it to the centre, which is what `reveal()` does on the released page. Nothing is switched on. On `hashchange`, `animals-journey.js`'s own `reveal()` runs before the host's listener (it was registered first). The host therefore repeats the focus after showing the row. An unknown id does nothing.
- **`#<study id>`** (the "Study, credit…" links), `#<study id>-context`: choose that journey's tile and scroll to the card.
- **`#an-census`, `#cen-h`, `#as-penguin`:** choose counts.
- **`#journeys`, `#an-archive`, `#an-experimental`, `#replay-time`:** the overview.
- **`#an-panel`** (the phone link "Journey switches ↓"): kept. It moves to the inspector (D9).
- **Hidden behaviour:** hidden cards are `hidden`, never removed.
- **Moon comparison:** Moon used `replaceState` for tiles. Animals already has meaningful hashes, so D7(b) (`?show=`) is offered only as an alternative.
- **Fallback:** `animals.html?design=full` is the released page. A late, broken or SRI-failed host leaves the released page untouched.
- **Teardown:** restores every moved node, every `hidden` attribute and every attribute the host changed, in reverse order.

## 5. Keyboard and focus
- **Tab order (mock, real Tab presses):**
  - 1440 px: header (8 stops) → "← World View" → **6 tiles** → (chosen) switch → study link → the card's links ("Go to this journey's switch", dataset, licence, assessment links) → …;
  - at the overview, the tiles are followed directly by the next page content;
  - 390 px: the same sequence.
- **Replay controls:** they keep their place in the globe column, so with a journey on they come before the tiles, as in the released DOM.
- **Unchanged:** the slider's arrow keys (fix to fix), Play/Pause, speed, "Journey area", the census detail's Escape, the corridor disclosure and the switch semantics (`role="switch"`, `aria-checked`, `aria-busy`, `aria-disabled`).
- **Focus is never moved by choosing a tile.** Exceptions: the hash rules (§4), and the released scroll to the globe on a phone switch press.
- **Gate:** the mock was measured for Tab order only. Shift+Tab, focus rings at every width, and the order a screen reader reads in are preview acceptance checks (A13–A15), not claims made here.

## 6. What must be preserved (map)

| Chad's item | Where it lives (released) | In B |
|---|---|---|
| Dated-archive wording | banner `.an-top`; each caveat "A dated record, not current"; corridor "A dated product, not current"; census "nothing here is a live feed"; introduction; "Replay time is not today" | banner unchanged above the viewer; caveats in their rows (inspector); census and introduction in the reading view. No word changed. |
| Source attribution | facts rows dataset, licence, citation, paper; corridor record; census source; assessment citations | moved whole with their cards and sections |
| Quality exclusions and gaps | "Left out", "Accuracy", "Line rule", "Changes made" rows; observation lines ("Not drawn for this animal…"); Argos experimental note; census missing-years note | unchanged inside moved nodes |
| Replay controls | `#replay` | unchanged content, keys and live region; moved directly under the backdrop line (D5) |
| One journey at a time | `animals-journey.js` (by switch id) | unchanged code; one row visible at a time in the inspector; tile states mirror it |
| Independent corridor switch | `animals-corridor.js` | unchanged; its own tile and row; choosing another tile never switches it off |
| All off at startup | both scripts; pagehide/pageshow reset | unchanged; no tile chosen at load (D3); tiles never switch on |
| Deep links | `#journey=<id>`; card and section ids | honoured by choosing the matching tile first (§4) |
| Keyboard | as §1.2 | §5; tiles add 6 stops before the inspector |
| Failure states | integrity line; per-row errors and Retry; status line; corridor record Retry; census Retry; no-3-D message; backdrop failure line | integrity line always visible; per-row errors in the chosen row and as "not shown"/"unavailable" on tiles; the rest unchanged in place |

## 7. Implementation proposal (for a later branch preview, after decisions)
### 7.1 Reusable patterns
The family host pattern (Tides 2,568 B, Moon 17,827 B):
- a bootstrap with SRI in the page;
- a host that moves released nodes whole, keeps a `moved` list, and tears down in reverse;
- `window.__anv = {state, why, sel, teardown}`;
- no timers and no fetches;
- `MutationObserver`s only on the released state spans (`[data-f=sw-state]`, `#cor-state`).

### 7.2 Files
- **New:** `animals-viewer.js`, `animals-viewer.css`.
- **Changed:** `animals.html` (bootstrap only, after the released scripts, with a new cache key).
- **Byte-identical:** `animals.js`, `animals-globe.js`, `animals-journey.js`, `animals-corridor.js`, `animals-census.js`, `animals-context.js`, `animals-assessment.js`, `style.css`, everything in `assets/animals/`, the globe library and every other page.
- **Records and tests:**
  - a new `phase1/animals-viewer.test.cjs` (A1–A22 and the named breaks);
  - a real-cache delivery harness as for Tides;
  - a manifest and pinned verifier at RC.

### 7.3 Loading and lifecycle
- **Start-up:** the host starts after the released scripts have built the page. It reads labels, moves nodes, chooses nothing (or the hash's subject) and adds `body.anv-on`.
- **Activation:** one synchronous step. Any fault calls teardown, and the page is the released page.
- **No new state for the globe:** the host never calls into `ME.journey`, `ME.corridor` or `ME.census`. It only reads the state text they already paint.

### 7.4 Budgets (D10)
These are proposed caps, measured against the mock (5,252 B JS, 2,033 B CSS). The mock lacks teardown, hash handling and the integrity move, so the caps carry headroom for those.

| File | Cap |
|---|---|
| `animals-viewer.js` | ≤ 9,000 B |
| `animals-viewer.css` | ≤ 4,000 B |
| `animals.html` | ≤ +1,100 B (Tides' bootstrap was 742 B) |
| everything else served | +0 B |

### 7.5 Bounded preview sequence (only on Chad's go)
1. Branch preview of the host, for GPT's review.
2. RC with pins and the cache harness.
3. Chad's exact-candidate Approve line.
4. Live pinned verification.

## 8. Validation plan
### 8.1 Acceptance cases (focused suite, on the preview)
- **A1** At load nothing is on (journey `off`, corridor `off`), no tile is pressed, and the inspector shows the two released notes. The reading view shows the released introduction. No request is made for any journey or corridor file before a switch press: same request log as released.
- **A2** Every released word in the stage, census, assessment and `.an-doc` is still in the DOM exactly once, and visible text is a subset of it: a text-inventory comparison against `?design=full`, allowing only the three group headings and the tile meta lines.
- **A3** Choosing each tile shows exactly its row (or panel) and its reading. Choosing it again returns to the overview. No tile press changes `aria-checked` anywhere.
- **A4** One at a time: zebra on, then choose shark and press its switch. Zebra switches off, its tile reads "off", shark loads, and the zebra tile never reads "replay" again. This is the released rule, checked through the tiles.
- **A5** Corridor independence: zebra on, choose corridor, switch it on, choose zebra again. Both stay on and the replay continues.
- **A6** The replay bar sits directly under the backdrop line, with the corridor on and off, at 1440, 1024, 768 and 390 px. Its content and keys are unchanged.
- **A7** `#journey=<each id>` on load and on `hashchange`: that tile is chosen, its switch has focus and is in view, and nothing switches on. An unknown id leaves the page as is.
- **A8** Every card and section anchor (§4) chooses the right subject and scrolls to it.
- **A9** Failures:
  - catalogue checksum failure: the integrity line is visible whatever is chosen, with Retry;
  - a journey file failure: "not shown" on its tile, the error and Retry in its row when chosen;
  - corridor record failure: "unavailable", both Retries;
  - census failure;
  - assessment file failure;
  - no WebGL: the released message, and tiles still open readings;
  - backdrop failure: the released line.
- **A10** Announcements: live-region text for switch on/off, failure and census detail is still produced, by the same code, with the inspector hidden (`#an-say`, `#cor-say` and `#cen-say` never inside an ancestor the host hides; `#replay-say` as released).
- **A11** The zebra regional context still waits until its card is on screen, and loads when the zebra tile is chosen and the card is scrolled to.
- **A12** pagehide/pageshow (bfcache emulation): the page comes back all off, as released, with the tile states repainted.
- **A13** Keyboard: Tab and Shift+Tab run through the whole page at 1440, 1024, 768 and 390 px. The sequence matches §5, every stop shows a focus ring, and nothing focusable is hidden.
- **A14** The slider's arrow keys, Play/Pause, speed, "Journey area", the census detail's Escape and the corridor disclosure behave as released.
- **A15** The order a screen reader reads in (accessibility tree) matches the visual order at 390 px.
- **A16** Layout at 360, 390, 768, 1024, 1280, 1440 and 1920 px:
  - all tiles on the first screen from 1024 px up;
  - the chosen switch on the first screen at ≥ 1280 × 800;
  - no horizontal overflow;
  - tiles ≥ 44 px tall.
- **A17** The globe keeps its released size at every width (the globe column is untouched).
- **A18** `?design=full` serves the released page byte for byte in behaviour: no host, no class, released layout.
- **A19** Fail-closed: SRI mismatch, a missing host file, a late host, or a thrown error during start each leave or restore the released page completely.
- **A20** Teardown restores DOM order, `hidden` attributes and classes exactly: a DOM snapshot equals `?design=full`.
- **A21** The host makes no request and starts no timer. The request logs are equal apart from the two host files.
- **A22** Byte caps (§7.4) and served files: everything else byte-identical (manifest `--check`).

### 8.2 Failure checks (named breaks, each must make its assertion fail)
| Break | Must fail |
|---|---|
| `tile-switches-on` (a tile press clicks the switch) | A1, A3 |
| `default-tile` (first tile chosen at load) | A1 |
| `drop-caveat` (hide `.cav` in the chosen row) | A2 |
| `two-rows` (two journey rows visible) | A3 |
| `tile-turns-off-corridor` | A5 |
| `replay-under-legend` (released order kept) | A6 |
| `no-hash-choose` | A7 |
| `no-refocus` | A7 |
| `integrity-in-panel` (integrity line left inside `#an-panel`) | A9 |
| `live-in-panel` (live regions left in hidden ancestors) | A10 |
| `remove-cards` (cards removed, not hidden) | A2, A20 |
| `eager-context` | A11 |
| `no-teardown` | A19, A20 |
| `host-fetch` | A21 |
| `oversize` | A22 |

### 8.3 Released suites on the preview
- **Animals suites** (`animals-tab-ui`, `animals-census-ui`, `animals-corridor-ui`, `animals-context-ui`, `animals-assessment-ui`) run with `?design=full`, and again against the host where they address moved nodes. Each is compared against main, with failures that main also has disclosed, not hidden. These suites were not run for this assessment.
- **Header and navigation** checks for `animals.html`.

### 8.4 Known limits (carried, not solved here)
- No device, Safari, screen reader or real GPU (ME-014).
- The mock is a layout probe: it lacks teardown, hash handling, the integrity move and focus restoration. Its Tab runs cover 40 stops from the top only.
- **Mock differences from this proposal:**
  - the mock hid the phone "Journey switches ↓" link; the proposal keeps it (D9);
  - the mock left `#an-integrity` inside the journeys panel;
  - the backdrop picture in the container was a stand-in, and the regional corridor picture failed (a container artefact).

## 9. Decisions for Chad (after GPT's review)
| # | Decision | Options | Recommended |
|---|---|---|---|
| D1 | Layout | (a) B: tiles, inspector, reading view · (b) A: keep released · (c) C: counts in the viewer frame | **(a)** |
| D2 | What a tile does | (a) chooses what to read and which switch to show; never switches on (two presses to replay) · (b) tiles are the released switches compacted (one press; hides off-row caveats and observation lines) | **(a)** |
| D3 | Startup | (a) nothing chosen: released notes in the inspector, released introduction in the reading view · (b) first tile chosen (still all off) | **(a)** |
| D4 | Counts and assessments | (a) reading view under the viewer, globe kept · (b) in the viewer frame (option C) | **(a)** |
| D5 | Replay bar | (a) directly under the backdrop line, before the corridor legend · (b) released order | **(a)** |
| D6 | Reading view content | (a) one subject at a time (others hidden, not removed) · (b) the chosen card first, then all the others | **(a)** |
| D7 | URL | (a) choosing writes nothing; released anchors choose their subject · (b) `replaceState ?show=<id>` as on Moon | **(a)** |
| D8 | New words | (a) three group headings (§3.2) and tile meta built from released text · (b) no group headings | **(a)** |
| D9 | Phone link "Journey switches ↓" | (a) keep (to the inspector) · (b) hide while the host runs | **(a)** |
| D10 | Delivery and budgets | optional SRI host, `?design=full` fallback; JS ≤ 9,000 B, CSS ≤ 4,000 B, `animals.html` ≤ +1,100 B, all else +0 | **accept** |
| D11 | 901–1279 px band | (a) accept the chosen switch one scroll down at 1024 × 768 (tiles on screen) · (b) tighten tiles at that band (preview measurement) | **(a)** |

Implementation, a branch preview, merge and deployment each wait for Chad's separate go.

## 10. Records
- This file; `STATUS.md` (20 Dec entry); `docs/BACKLOG.md` (ME-046, the docs-only selection; top status line).
- **Evidence:** `reviews/evidence/2026-12-20-animals-layout-assessment/`:
  - `released-layout.json` and `released-parts.json` (measure1/2);
  - `mockup-layout.json` (anno);
  - `keyboard-first40.json`;
  - `released/` (10 raw released frames);
  - `mockups/` (18 annotated frames);
  - `scripts/` (route handler, measurement, mock host `animals-viewer.mock.js.txt` 5,252 B and `.css.txt` 2,033 B, compose).
- **Inputs at main `00b9c778`** (sha256 prefixes):
  - `animals.html` `98bbb427`, `animals.js` `8068ed5b`, `animals-journey.js` `e5d54d29`;
  - `animals-corridor.js` `79eca28b`, `animals-census.js` `b0de8bbe`, `animals-context.js` `a12594c1`;
  - `animals-assessment.js` `83829f94`, `animals-globe.js` `c196b738`, `style.css` `18d36674`.

## 11. Mockup index (what each frame shows)
`reviews/evidence/2026-12-20-animals-layout-assessment/mockups/`. Pink header: mockup. Grey header: released render. Every frame carries its own numbered legend.

| Frame | Shows |
|---|---|
| R1-1440-released | Released first screen; F1 (switches below the screen) |
| R2-768-released | Released, one column |
| R3-390-released | Released phone; F6 |
| B1-1440-overview | B at load: tiles, released notes, released introduction |
| B2-1440-zebra-on | Zebra chosen and on: row in the inspector, replay under the globe, study card from 980 px |
| B3-1440-corridor-with-zebra | Corridor on while the zebra replays; replay bar above the legend (F2 fixed) |
| B4-1440-census | Counts chosen: census from 704 px, penguin assessment after it |
| B5-1280x800-zebra-on | 1280 × 800: everything pressed is on the first screen |
| B6-1024x768-zebra | The 901–1279 px band cost (D11) |
| B7-768-overview-full | Tablet, one column, whole page |
| B8-390-overview | Phone first screen |
| B9-390-zebra-selected-full | Phone, zebra chosen, whole page (4,617 px) |
| B10-390-zebra-on | Phone after the press: released scroll to the globe |
| B11-360-overview | 360 × 780 |
| F1-1440-nogl | No WebGL, shark chosen (F7) |
| F2-390-nogl | No WebGL, phone |
| C1-1440-census-in-viewer | Option C, desktop (comparison) |
| C2-390-census-in-viewer | Option C, phone: tiles at 8,933 px (rejected) |

Released raw frames (in `released/`): 1440, 1024, 768 and 390 first screens; no-WebGL 1440 and 390; zebra on, and zebra plus corridor, at 1440 and 390.
