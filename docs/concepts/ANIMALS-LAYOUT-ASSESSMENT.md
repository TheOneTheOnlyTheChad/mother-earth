# Animals: layout assessment against the viewer family (docs only, for GPT's review)

**Rev 3, 20 Dec 2026 · Claude.** This revision answers GPT's focused recheck of rev 2 (REVISE, docs and evidence only; R1 keyboard evidence, R2 late-host focus exception), filed unchanged:
- **The recheck:** `reviews/2026-12-20-animals-layout-assessment-rev2-recheck-gpt.md` (sha256 `bb029e72…f9d2`, equal to the Mac original).
- **Its evidence zip:** `reviews/evidence/2026-12-20-animals-layout-assessment-rev2-recheck-gpt/ANIMALS-LAYOUT-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-20.zip` (sha256 `3dd53792…2e05`).
- **The backlog:** `docs/BACKLOG.md` = GPT's updated master, unchanged (62,000 B, sha256 `30c0ce10…4795`).

Changes are in §12 (rev 3). The mockups are reused unchanged: the layout did not change, and the late-host fix does not affect any frame.

**Chad (20 Dec), verbatim:**
> GPT’s focused recheck is REVISE, docs/evidence only:
> 1. Correct the keyboard harness: it counts BODY as a control and truncates reverse traversal when lazy content adds stops. Demonstrate complete traversal in both directions and correct the recorded counts.
> 2. Narrow the late-host focus exception to the matching initial journey deep link. Currently it also permits activation with an unrelated journey switch focused.
>
> File the review/evidence unchanged and adopt the updated master. Fix these on the same docs branch, reuse unchanged mockups, then return for focused recheck. No implementation go yet.

**Rev 2, 20 Dec 2026 · Claude.** This revision answers GPT's rev 1 review (REVISE, docs only; supports option B's direction, R1–R4), filed unchanged:
- **The review:** `reviews/2026-12-20-animals-layout-assessment-review-gpt.md` (sha256 `a1f0ec23…4d29`, equal to the Mac original).
- **Its evidence zip:** `reviews/evidence/2026-12-20-animals-layout-assessment-review-gpt/ANIMALS-LAYOUT-ASSESSMENT-REVIEW-EVIDENCE-2026-12-20.zip` (sha256 `f14c8899…319c`; its own `SHA256SUMS-GPT.json` 63/63 OK).
- **The backlog:** `docs/BACKLOG.md` = GPT's updated master, unchanged (61,980 B, sha256 `77496e19…6653`).

The change list is §12. Every figure marked **rev 2** comes from a new container run of the rev 2 mock host (`scripts/mock/animals-viewer.mock.js.txt`), loaded by a bootstrap appended after the released scripts, as the proposal places it. Rev 1 figures are kept where they describe the released page.

**Chad (20 Dec), verbatim, on the review:**
> GPT supports option B’s direction but requests R1–R4 in his review. File the review/evidence unchanged and adopt the updated master backlog.
> Revise the same docs branch, correct the contracts and representative mockups, then return rev 2 for focused recheck. No implementation preview yet.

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
  - **Desktop, 1440 × 900:** two of the five switches are below the first screen. A journey's study card starts at 5,488 px. The page is 15,197 px.
  - **Phone, 390 × 844:** the first switch is at 997 px, the first study card at 12,658 px, and the page is 27,352 px.
  - **Corridor on:** the corridor legend pushes the replay bar off the first screen at 1440 × 900.
- **Still recommended: option B** (rev 2 contract).
  - **Tiles:** six tiles choose **what to read and which switch to show**. They never switch anything on, and the page opens all off.
  - **Viewer:** the globe stays the one viewer.
  - **Inspector:** the chosen subject's **released switch row, moved whole**.
  - **Reading view:**
    - **for the overview and every journey:** the **whole released journeys text** (`.an-doc`). It keeps the shared introduction ("A journey here is a set of positions…", the archive note, the experimental sea-journey note) and "Replay time is not today" in place, and shows only the chosen journey's card (R1);
    - **for the corridor:** its record;
    - **for counts:** the census and the penguin assessment.
- **Rev 2 contract** (R1–R3):
  - **Hiding:** with a host class only. Released `hidden` attributes stay the modules' own.
  - **Always visible:** the catalogue integrity line, above the tiles; and the live regions, in a container the host never hides.
  - **Tile names and states:** follow released text and attributes through an exact mapping, including the census title, which only arrives after verification.
  - **Phone link:** "Journey switches ↓" points to the tiles while the host runs.
  - **Navigation:** one transition function handles every fragment, link, Back and Forward. Navigation never switches anything on.
  - **A late host stays out:** if the visitor has already switched something on, opened a census detail or focused something in the page, it does not start.
  - **Retirement** restores only what the host changed and returns focus to the released counterpart.
- **Measured (rev 2 mockups at 1440 × 900):**
  - all six choices on the first screen (171–552 px);
  - the chosen switch at 730 px;
  - the replay bar at 667 px with the corridor on;
  - the counts heading on the first screen (677 px);
  - the chosen journey's card at 1,544 px, after the shared introduction (released 5,488 px);
  - page 1,677–3,792 px.
- **Measured (rev 2, phone 390 × 844):**
  - the kept link at 777 px;
  - tiles from 840 px, with the first row at 875 px, so **the tiles are below the first screen** and the link is the way to them;
  - the chosen switch at 1,412 px;
  - the zebra card at 2,547 px (released 12,658 px);
  - page 2,861–6,995 px (released 27,352 px).
- **The globe box is identical to the released one at every width measured** (A17).
- **Costs:**
  - two presses to replay a journey;
  - at 1024 × 768 the chosen switch is at 888 px, one scroll down;
  - on a phone the tiles start under the fold;
  - the host is larger than rev 1 assumed. The rev 2 mock is 12,192 B with comments and 10,288 B without, so the proposed JS cap rises to 12,000 B (D10).
- **Option C stays rejected. Keeping the released layout (option A) remains a valid choice.**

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

**Globe box** (rev 2 run, separate box and state fields, R4): 1440 × 900: 729 × 486 at 136; 1024 × 768: 628 × 415 at 192; 768 × 1024: 728 × 520 at 192; 390 × 844: 366 × 420 at 283. Canvas 2 px smaller in each dimension (border).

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
### 3.1 Options compared (A released; B rev 2 mock; C rev 1 mock)

| | A · released | **B · rev 2 (recommended)** | C · counts in the viewer frame |
|---|---|---|---|
| Choices on the first screen, 1440 × 900 | 3 of 5 switches | **all 6 tiles (171–552)** | all 6 tiles |
| Chosen switch, 1440 × 900 | 293 (zebra) | 730 | 730 |
| Replay bar, zebra + corridor, 1440 × 900 | 961 (off the screen) | **667** | 667 |
| Chosen study card, 1440 × 900 | 5,488 | **1,544** (after the shared introduction) | — |
| Counts heading, 1440 × 900 | 2,292 | **677** | 136 (globe hidden) |
| Page, 1440 × 900 | 15,197 | 1,677 (overview) – 3,792 (zebra on) | 3,816 (counts) |
| First choice, 390 × 844 | 997 (switch); link 777 | tiles 840 (first row 875); link 777 | — |
| Chosen study card, 390 × 844 | 12,658 | **2,547** | — |
| Page, 390 × 844 | 27,352 | 2,861 (overview) – 6,995 (shark chosen) | 9,443 (counts; tiles at 8,933) |
| Presses to replay a journey | 1 | 2 | 2 |
| Globe visible while reading counts | yes | **yes** | **no** |
| Globe box, 1440 / 390 | 729 × 486 / 366 × 420 | **identical** | identical |

- **B fixes:** F1, F2, F4 and F5.
- **B leaves F6 with a different shape on a phone:** the choices are still under the fold. The released link now leads to them.
- **C** was measured with the rev 1 mock only. It stays rejected for the reasons in rev 1.
- **B′** (tiles as compacted switches) stays unmocked and is the D2(b) alternative.

### 3.2 Placement by width (D1, D2, D11; rev 2 measurements)
One DOM order serves every width: **globe column → rail (integrity line, tiles, inspector) → reading view**. The globe column is as released, except that the status line and replay bar move up (D5).

| Width | Layout (B) | Measured (rev 2) |
|---|---|---|
| ≥ 1280 px | Globe column (729 px) and right rail (393 px): integrity line (when shown), tiles, inspector; reading view full width under the stage. | 1440 × 900: tiles 171–552; inspector 573; zebra switch 730; replay 667; reading 980; card 1,544; page 3,792 (zebra on). |
| 901–1279 px | Same two columns (released breakpoint). Tile names wrap. | 1024 × 768: tiles 192–701 (all on the first screen); chosen switch **888**; card 1,654. |
| ≤ 900 px | One column: globe column (with the kept link), tiles in two columns (corridor and counts full width), inspector, reading view. | 768 × 1024: link 755; tiles 818 (first row 853); page 2,182. 390 × 844: link 777; tiles 840 (first row 875); chosen switch 1,412; page 2,861–6,995. |

D11 is now a measured trade-off: at 1024 × 768 the chosen switch is one scroll down, and on a phone the tiles are one link or one scroll down. Chad may accept either.

### 3.3 The inspector (D2, D3)
- **Nothing chosen (startup, all off):** the released journeys and corridor headings and notes only. Land, Sea and Air headings are hidden while no row of theirs is shown (R4). In rev 1 the mock computed heading visibility before hiding the rows and left empty headings.
- **A journey chosen:** `#an-panel` with only that journey's row and its group heading.
- **The corridor chosen:** `#cor-panel` with its card.
- **Counts chosen:** the inspector is hidden.
- **Above the tiles, always:** the catalogue integrity line `#an-integrity` (moved whole). Rev 2 frame F3 shows it after a checksum failure, with counts chosen.
- **Never hidden:** `#an-say`, `#cor-say` and `#cen-say` move to a host container that is never hidden. `#replay-say` stays in the replay bar, as released.
- **How the host hides things:** only with its own class `anv-x`. It never sets or clears the `hidden` attribute, which the released modules own on the replay bar, legend, Retry buttons, `#cen-body`, `#cen-detail` and the integrity line.

### 3.4 The reading view (D4, D6; R1)
The reading view holds four released blocks, each moved whole: `.an-doc`, `#cor-about`, `#an-census` and `#as-penguin`. What shows per state:

| Chosen | Visible in the reading view |
|---|---|
| nothing | the whole `.an-doc` except the four study cards and their Land/Sea/Air headings: "Recorded animal journeys" and its paragraph ("A journey here is a set of positions recorded by a tag on one animal… the path between fixes was not recorded."), the archive note, the experimental note, and "Replay time is not today" with its paragraph |
| a journey | the same shared text, **plus** the chosen card and its group heading, in released order (the card between the experimental note and "Replay time is not today") |
| the corridor | `#cor-about` |
| counts | `#an-census` then `#as-penguin` |

- **Shared qualifications stay readable whenever a journey is chosen.** No released text is left in a container that stays hidden: every `.an-doc` paragraph is visible at the overview and with every journey.
- **Measured (rev 2):**
  - the experimental note at 1,305 px with the zebra chosen at 1440 px;
  - the same note at 2,167 px, above the shark card (2,565 px), at 390 px (frame B12).
- **The corridor and counts carry their own dated and attribution wording.** The journey introduction is not about them, so it is not shown with them.

### 3.5 The replay bar (D5)
- **Move:** under the backdrop line come the status line (loading or failure), then the replay bar, then the corridor legend and picture line. These are moves inside the globe column.
- **Measured (rev 2):** at 1440 × 900 the replay bar is at 667 px with the corridor on (legend 823 px; released replay 961 px).
- **Unchanged:** the bar's content, keys and live region.

### 3.6 Without 3-D (F7)
- **Unchanged:** the released 3-D message stays in the globe box, and each row keeps its released explanation.
- **Rev 2 frames:** F1 (1440, shark chosen: switch 730, card 1,492) and F2 (390: link 709, tiles 772).
- **F7 stays a wording note:** "below remain available" is true, one subject at a time.

### 3.7 Tile names and states: exact contract (R3)
- **Timing:** the host starts when its bootstrap runs, after the released scripts have run, **not** when their data are ready. Names and states are therefore **live**: one `MutationObserver` per source watches it. Nothing is snapshotted.
- **Names:**

| Tile | Name | Source watched |
|---|---|---|
| each journey | the switch label `.ovl-tgl .t` (static in the page) | the label's text |
| corridor | `#cor-label` (page text first, then repainted from the verified manifest) | `#cor-label` text |
| counts | `#cen-title` once it is non-empty (filled only after verification), otherwise the section heading `#cen-h` ("Population counts") | `#cen-title` text |

- **Meta:** released badge text · released state word.

| Tile | State word | Derived from |
|---|---|---|
| journey | off · loading · replay · not shown | `[data-f=sw-state]` text |
| corridor | checking · unavailable · off · loading · shown · not shown | `#cor-state` text |
| counts | checking · ready · not shown | `#an-census[aria-busy="true"]` → checking; else `#cen-retry` not hidden → not shown; else ready |

- **Style:** an exact-word table: active = replay, shown; busy = loading, checking; fail = not shown, unavailable; plain = off, ready. Any other word → `unknown`, a test failure. Rev 1's substring match wrongly treated "not shown" as active.
- **Measured (rev 2):**
  - **cold start (C5):** with the census answer delayed 3 s, the counts tile read "Population counts · Census counts · checking" at 0.3 s and 1.5 s, then "African penguin: colony census, 1979 to 2019 · Census counts · ready" at 5 s;
  - **census failure (F4):** "Population counts · Census counts · not shown", in the failure style.
- **Narrowed claim:**
  - **What a tile shows:** its own subject's state word. A journey that fails to load reads "not shown" (the released row word).
  - **What a tile does not show:** a journey-list checksum failure. The released rows still read "off" with their explanation (F3), so that failure is carried by the integrity line above the tiles, not by each tile.

## 4. Routing, history and fallback (D7, D9; R2)
- **The URL:** choosing a tile writes nothing to it.
- **One transition function** maps a fragment to a chosen subject, plus a focus or scroll target. It runs on start (initial fragment), on `hashchange` (links, Back, Forward, typed fragments), and on a click on an in-page link whose fragment equals the current one (no `hashchange` fires then).
- **Navigation never changes a switch.**

**Mapping:**

| Fragment | Chosen afterwards | Final target |
|---|---|---|
| `#journey=<known id>` | that journey | its switch focused, centred (the released `reveal()` runs first; the host repeats the focus after showing the row) |
| `#journey=<unknown>`, an unknown id, empty | unchanged | nothing |
| `#<study id>`, anything inside a study card (for example `#…-context`) | that journey | the card or element scrolled to the top; focus unchanged (as released anchors) |
| `#an-census`, `#cen-h`, `#as-penguin`, inside them | counts | scrolled |
| inside `#cor-panel` or `#cor-about` | corridor | scrolled |
| `#journeys`, `#an-archive`, `#an-experimental`, `#replay-time` (the shared `.an-doc` text) | the current journey if one is chosen; otherwise the overview | scrolled |
| `#an-panel` (typed) | the current journey if one is chosen; otherwise the overview | scrolled |
| `#anv-choose` (the phone link while the host runs) | unchanged | the tiles scrolled to the top |

**Phone link (D9 revised):**
- While the host runs, "Journey switches ↓" has `href="#anv-choose"`. That target is the tile group: visible in every state, and always the way to the choices.
- On retirement the released `#an-panel` is restored. `#an-panel` itself is not renamed or re-pointed.
- Rev 1's choice (keep `#an-panel`) would have pointed at a hidden panel with the corridor or counts chosen.

**Transitions, measured in the container with real link clicks and real history** (rev 2 check C2, 1440 and 390 px; `checks-rev2.json`):

| Case | Result (both widths unless noted) |
|---|---|
| Initial `#journey=white-shark…` (host after released `reveal`) | shark chosen; its switch focused and in view; nothing on |
| Choose the corridor tile while that hash remains | corridor chosen; focus on the tile; hash unchanged; nothing on |
| Same fragment set again by script or address bar (no `hashchange`, no click) | choice unchanged (corridor). **Limit:** browsers fire nothing; only same-fragment *link clicks* are caught |
| Phone link (390) | `#anv-choose`; tiles scrolled; choice unchanged |
| Zebra tile, then its released study link | `#zebra-…`; zebra chosen; card scrolled; focus on the page (as released) |
| Card link "Go to this journey's switch" | `#journey=zebra…`; zebra switch focused, in view; nothing on |
| Back · Back again · Forward | each restores that entry's mapping (zebra card; shark switch focused at 1440, tiles at 390; zebra card) |
| Unknown fragment | choice unchanged |
| `#an-census` | counts chosen |
| Back to the empty fragment | choice unchanged (counts) |
| `#replay-time` while counts are chosen | the overview |
| Census detail opened, Escape | detail closed by the released code; focus back on its chart button (`cen-card-1`) |

**Late host and retirement:**
- **Late host (C3):** with the zebra switched on before the host arrives, the host stays out (`state: skipped`, no tiles) and the page stays released.
- **Retirement with focus on a tile (C4a):** focus moves to the tile's released counterpart (here `tgl-white-shark…`). After retirement:
  - no host class remains;
  - stage order is restored (`an-globe-col`, `an-panel`, `cor-panel`);
  - the link `href` is `#an-panel` again;
  - `.an-doc` is back in `main`;
  - the live region is back in `#an-panel`.
- **Counterparts:**
  - a journey tile → its switch;
  - corridor → `#cor-tgl`;
  - counts → the first chart button, or Retry if the census failed.

**Fallback:** `animals.html?design=full` is the released page; the host checks it before anything else.

## 5. Keyboard and focus
### 5.1 Complete traversal in both directions (rev 3)
**Method** (`scripts/keyboard3.cjs`, results `keyboard-rev3.json`):
- **Boundaries:** each direction starts with focus on BODY and ends when focus genuinely returns to BODY. BODY is identified by element identity, never counted as a control, and recorded only as the boundary.
- **No truncation:** neither direction is cut to the other's length. Reaching a ceiling of 400 presses fails the run; none did.
- **Two passes per state:**
  - **cold:** straight after load;
  - **settled:** after scrolling through the whole page and waiting 3 s, so lazy blocks (the zebra regional context) have loaded.
- **Per stop:** tag, id, class, href, text, `checkVisibility()`, and whether a focus indicator is drawn (outline or box-shadow), in both directions.

**Results** (control stops; complete in every run):

| State | Cold, forward / backward, 1440 px | Settled, forward = backward, 1440 px | Cold, 390 px | Settled, 390 px |
|---|---|---|---|---|
| released, overview | 65 / 70 | **70** | 66 / 66 | **71** |
| B, overview | 15 / 15 | **15** | 16 / 16 | **16** |
| B, zebra chosen | 22 / 27 | **27** | 23 / 28 | **28** |

- **Settled pass:**
  - every settled backward pass is the **exact reverse** of its forward pass;
  - all seven header page links are reached in both directions in every state;
  - **no stop is invisible** and **every stop draws a focus indicator**, in either direction, in every state.
- **Cold pass:**
  - forward and backward differ only where scrolling during the pass loads the released zebra regional context, which adds five stops ("By month (13 rows)", "How these figures were made" and three source or licence links);
  - every cold forward stop also appears in the cold backward pass.
- **Corrected rev 2 figures:**
  - rev 2 counted BODY as a stop: the recorded rev 2 passes hold 65 / 66 (released), 15 / 16 (B overview) and 22 / 23 (B zebra) controls, as GPT computed, not 66 / 67, 16 / 17 and 23 / 24;
  - rev 2's backward loop stopped at the forward count, so its reverse logs missed header links whenever the lazy context had added stops;
  - `keyboard-rev2.json` and `keyboard2.cjs` stay in the evidence as the rev 2 record, superseded by rev 3.

### 5.2 Order and keys
- **Order:** header (8 stops: seven page links and Menu) → "← World View" → (390 px: "Journey switches ↓") → 6 tiles → the chosen switch → its study link → the visible reading's links.
- **Replay controls:** with a journey on, they come before the tiles, as in the released DOM order.
- **Unchanged keys:** the slider's arrow keys, Play/Pause, speed, "Journey area", the census detail's Escape (measured in C2), and the switch semantics.
- **Focus is moved only by:** `#journey=` targets, retirement, the released scroll to the globe on a phone switch press, and the released census detail.

## 6. What must be preserved (map)

| Chad's item | Where it lives (released) | In B |
|---|---|---|
| Dated-archive wording | banner `.an-top`; each caveat "A dated record, not current"; corridor "A dated product, not current"; census "nothing here is a live feed"; the journeys introduction (all paragraphs); "Replay time is not today" | banner unchanged above the viewer; caveats in their rows (inspector); the whole journeys text with every journey and at the overview (§3.4); census with counts. No word changed. |
| Source attribution | facts rows dataset, licence, citation, paper; corridor record; census source; assessment citations | moved whole with their cards and sections |
| Quality exclusions and gaps | "Left out", "Accuracy", "Line rule", "Changes made" rows; observation lines ("Not drawn for this animal…"); Argos experimental note; census missing-years note | unchanged inside moved nodes |
| Replay controls | `#replay` | unchanged content, keys and live region; moved directly under the backdrop line (D5) |
| One journey at a time | `animals-journey.js` (by switch id) | unchanged code; one row visible at a time in the inspector; tile states mirror it |
| Independent corridor switch | `animals-corridor.js` | unchanged; its own tile and row; choosing another tile never switches it off |
| All off at startup | both scripts at page load | unchanged; no tile chosen at load (D3); tiles never switch on |
| Return from another page (back/forward cache), per module (R3) | journey: `pagehide` switches the journey off and `pageshow` (persisted) repeats it. Corridor: `pagehide` cancels an in-flight request or a loading corridor; **a shown corridor with no request stays shown** on restore, and `pageshow` reloads its record only if it was not ready. Census: `pagehide` cancels an in-flight request | unchanged: the host adds no reset. The chosen tile is kept, and observers repaint tile states. A restored shown corridor reads "shown" on its tile. Source reading plus GPT's listener check; not a native bfcache test |
| Deep links | `#journey=<id>`; card and section ids | §4 mapping and transitions (measured) |
| Keyboard | as §1.2 | §5; tiles add 6 stops before the inspector |
| Failure states | integrity line; per-row errors and Retry; status line; corridor record Retry; census Retry; no-3-D message; backdrop failure line | integrity line above the tiles, always visible (F3); per-row errors in the chosen row and as the row's own state word on its tile (§3.7); census failure on its tile (F4); the rest unchanged in place |

## 7. Implementation proposal (for a later branch preview, after decisions)
### 7.1 Reusable patterns
The family host pattern (Tides 2,568 B, Moon 17,827 B):
- a bootstrap with SRI in the page;
- a host that moves released nodes whole, keeps a `moved` list, and tears down in reverse;
- `window.__anv = {state, why, sel, teardown}`;
- no timers and no fetches;
- `MutationObserver`s only on the released sources of tile names and states listed in §3.7: each journey's `[data-f=sw-state]` and label, `#cor-state`, `#cor-label`, `#cen-title`, `#an-census` (`aria-busy`) and `#cen-retry` (`hidden`).

### 7.2 Files
- **New:** `animals-viewer.js`, `animals-viewer.css`.
- **Changed:** `animals.html` (bootstrap only, after the released scripts, with a new cache key).
- **Byte-identical:** `animals.js`, `animals-globe.js`, `animals-journey.js`, `animals-corridor.js`, `animals-census.js`, `animals-context.js`, `animals-assessment.js`, `style.css`, everything in `assets/animals/`, the globe library and every other page.
- **Records and tests:**
  - a new `phase1/animals-viewer.test.cjs` (A1–A22 and the named breaks);
  - a real-cache delivery harness as for Tides;
  - a manifest and pinned verifier at RC.

### 7.3 Loading, readiness and retirement (R3)
- **Bootstrap:** placed after the released scripts. It does not wait for data. The modules' own startup acquisition goes on unchanged (§8.1 A1).
- **Start (one synchronous step):**
  1. `?design=full` → stay out.
  2. **Late rule (rev 3, narrowed):** stay out (`state: skipped`, page released) if the visitor has already:
     - switched a journey or the corridor on, or
     - opened a census detail, or
     - focused anything in `main`.

     The **only** focus exception: the initial fragment is a recognised `#journey=<id>` (a known journey), and the focused element is exactly that journey's own switch `#tgl-<id>` inside its released row. That is what the released `reveal()` focuses. Any other focused switch, including another journey's switch under a `#journey=` fragment or any switch with no fragment, makes the host stay out. No deadline is needed: the rule tests state, not time.
     - **Measured in the browser** (rev 3, `late-host-rev3.json`, 8 cases: the released page loaded, visitor state set, then the host injected):
       - zebra switch focused with an empty fragment → skip;
       - shark switch focused under `#journey=zebra…` → skip;
       - the matching zebra deep link with its switch focused → start;
       - focus moved to a card link under `#journey=zebra…` → skip;
       - zebra on → skip;
       - corridor on → skip;
       - census detail open → skip;
       - nothing touched → start.
       In every case the module state and the focused element (and its visibility) were the same before and after. With the matching deep link, the focused zebra switch stays focused and visible after the host starts.
     - **Rev 2's mock exempted every `tgl-` element**, as GPT found. Fixed in `scripts/mock/animals-viewer.mock.js.txt` (now 12,571 B with comments).
  3. Check that all moved nodes exist, move them, build the tiles, apply the initial fragment.
  4. Any throw → retire.
- **Later faults:** every observer, click, `hashchange` and `pageshow` callback is wrapped; a throw retires the host. Measured (C4b): an injected observer fault retired the host; the replay bar was hidden by the released code after the visitor's own press, and the module state stayed the modules'.
- **Retirement:** restores only what the host changed:
  - moved nodes, to their recorded places, in reverse order;
  - the attributes it set (only the phone link's `href`);
  - its class `anv-x`, removed everywhere;
  - the nodes it made, removed;
  - focus, moved to the released counterpart when it was inside host DOM (§4).
- **What retirement never restores:** snapshots of module-owned state (loading, Retry, detail, replay), because the host never wrote them.
- **No new state for the globe:** the host reads the read-only `ME.*.state()` aids only for the late rule. It never calls into the modules otherwise.

### 7.4 Budgets (D10, revised)
These are proposed caps, against the rev 2 mock: 12,192 B with comments, 10,288 B without, and it covers the full rev 2 contract except SRI and the cache key.

| File | Cap |
|---|---|
| `animals-viewer.js` | ≤ **12,000 B** (rev 1 proposed 9,000 B, which the rev 2 contract does not fit) |
| `animals-viewer.css` | ≤ 4,000 B (mock 2,100 B) |
| `animals.html` | ≤ +1,100 B |
| everything else served | +0 B |

### 7.5 Bounded preview sequence (only on Chad's go)
1. Branch preview of the host, for GPT's review.
2. RC with pins and the cache harness.
3. Chad's exact-candidate Approve line.
4. Live pinned verification.

## 8. Validation plan
### 8.1 Acceptance cases (focused suite, on the preview)
- **A1 Requests at startup and on demand (R3).** Startup requests under `assets/animals/` equal the released set: rev 2 C1 measured 11 files in both (journey list, four study manifests, corridor list and manifest, population list, census manifest and data, assessments). The globe backdrop request equals released (1). No journey display file, corridor display file or regional picture is requested before its own switch press.
- **A2a Node identity.** Every released element in `main` before the host starts is the same object afterwards (no clones), present exactly once. Its text equals `?design=full`. Copied tile names and meta, the three group headings and the tiles' container are the only new text, and are exempt by name.
- **A2b Required visible content per chosen state.** Each listed element must pass `checkVisibility()` with non-empty text:
  - **overview:** banner; `#journeys`; its paragraph; archive; experimental; `#replay-time`; both group notes;
  - **each journey:** banner; the shared paragraphs; `#replay-time`; the row's caveat and observation line; the card's left-out, line-rule, accuracy, dataset, licence and citation rows;
  - **corridor:** banner; `#cor-ev`; `#cor-obs`; `#cor-about`;
  - **counts:** banner; the census note; `#cen-source`; the assessment.
  - **Measured in the container (C6):** mock 0 missing in all four states; the `drop-caveat` break made `#ev-white-shark…` and `#cor-ev` fail.
- **A3** Choosing each tile shows exactly its row or panel and its reading (§3.4). Choosing it again returns to the overview. No tile press changes `aria-checked`.
- **A4** One at a time through the tiles: zebra on, then choose shark and press its switch. Zebra goes off, its tile reads "off", shark loads.
- **A5** Corridor independence: zebra on, corridor on, choose zebra again. Both stay on and the replay continues.
- **A6** The replay bar comes directly after the status line under the backdrop line, with the corridor on and off, at 1440, 1024, 768 and 390 px.
- **A7** Every row of the §4 mapping and transition table, reached through visitor links and real Back/Forward. The final choice, focus and visibility are checked after both the released listener and the host listener have finished. Nothing switches on.
- **A8** Late host, the eight rev 3 cases (§7.3), plus a focused card link with no fragment:
  - the matching initial `#journey=` switch is the only focus that allows start;
  - every skip leaves module state, the focused control and its visibility unchanged, and the page released;
  - the start cases change no module state.
- **A9** Failures, each as a fixture:
  - journey-list checksum → integrity line visible above the tiles in every chosen state, with Retry, and Retry works (F3);
  - one journey display file failing and retried → its tile "not shown", then "replay" after a good Retry;
  - corridor record failing → "unavailable" with Retry, then ready;
  - census failing → tile "Population counts · not shown", Retry, then the verified title (F4);
  - assessment file failing;
  - no WebGL;
  - backdrop failure;
  - delayed census → "checking" until ready (C5).
- **A10** Announcements still come from the same code while the inspector or reading parts are hidden by the host. `#an-say`, `#cor-say` and `#cen-say` are never under a host-hidden ancestor.
- **A11 Context, scoped.** With IntersectionObserver, the zebra context file is requested only when its block intersects the viewport, which in B needs the zebra chosen and the card scrolled. Without IntersectionObserver, it is requested at startup as released (C7: 1 request in both). The host requests nothing itself.
- **A12 Return from another page (emulated):** per module as §6. A journey comes back off. A shown corridor with no request comes back shown, and its tile reads "shown". The chosen tile is kept. This is **not** an "all off" assertion.
- **A13** Keyboard, both directions to their own genuine boundary at 1440, 1024, 768 and 390 px, in a cold and a settled pass:
  - BODY is the boundary, never a control;
  - reaching the press ceiling is a failure;
  - after settling, the backward pass is the exact reverse of the forward pass and contains every header link;
  - no stop is invisible and every stop draws a focus indicator, in both directions;
  - counts are recorded per state (§5.1 for 1440 and 390 px).

  The preview suite adds 1024 and 768 px.
- **A14** The slider's arrow keys, Play/Pause, speed, "Journey area", the census detail's Escape and return focus, and the corridor disclosure behave as released.
- **A15** The order a screen reader reads in (accessibility tree) matches the visual order at 390 px.
- **A16** Layout at 360, 390, 768, 1024, 1280, 1440 and 1920 px:
  - tiles ≥ 44 px tall;
  - no horizontal overflow;
  - at ≥ 1024 × 768 all tiles on the first screen;
  - at ≥ 1280 × 800 the chosen switch on the first screen;
  - at ≤ 900 px the phone link on the first screen (390 × 844: 777 px).
- **A17** Globe box size and position equal released at every width, with box and state recorded in separate fields (rev 2: 729 × 486 at 1440; 628 × 415 at 1024; 728 × 520 at 768; 366 × 420 at 390).
- **A18** `?design=full`: no host state, no class, released layout.
- **A19** Fail-closed:
  - SRI mismatch, missing host file → page untouched;
  - a throw at start → retired before any visible change;
  - a later callback fault → retired, with module state as the modules left it (C4b).
- **A20** Retirement restores exactly what the host changed (§7.3), compared with a `?design=full` DOM snapshot taken in the same module states. Focus goes to the counterpart (C4a). **Focus recovery covers moved released controls as well as host-created tiles** (GPT's recheck note): after a later fault, a focused journey switch, `#cor-tgl`, census Retry, a census chart button and the open census detail must stay focused (or return to their opener) and usable. C4a measured only the new-tile route. This is a preview requirement.
- **A21** The host itself makes no request and starts no timer (request initiators, timer hooks).
- **A22** Byte caps (§7.4); every other served file byte-identical (manifest `--check`).

### 8.2 Failure checks (named breaks, each must make the named check fail)
| Break | Must fail |
|---|---|
| `tile-switches-on` (a tile press clicks the switch) | A3 (`aria-checked` changed) |
| `default-tile` (first tile chosen at load) | A3 (overview state), A2b (overview content) |
| `drop-caveat` (hide `.cav`) | **A2b** (measured C6) |
| `drop-intro-para` (leave the `#journeys` paragraph out of the reading) | A2b (overview and journey states) |
| `snapshot-names` (tile names read once at start) | A9 (census tile stays "Population counts" after verification) |
| `substring-style` (style by substring) | A9 ("not shown" styled active) |
| `two-rows` (two journey rows visible) | A3 |
| `tile-turns-off-corridor` | A5 |
| `replay-under-legend` (released order kept) | A6 |
| `no-refocus` (rely on released `reveal` only) | A7 (`#journey=` with another subject chosen) |
| `no-same-link` (no same-fragment click handling) | A7 (repeat link) |
| `jump-to-panel` (phone link left at `#an-panel`) | A7 (phone link with corridor or counts chosen) |
| `ignore-late` (no late rule) | A8 |
| `any-switch-focus-exempt` (rev 2 guard: any `tgl-` focus exempt) | A8 (empty fragment with the zebra switch focused; shark switch under `#journey=zebra`) |
| `count-body` (BODY counted as a stop) | A13 (counts) |
| `truncate-reverse` (backward loop stopped at the forward count) | A13 (settled exact reverse; header links) |
| `integrity-in-panel` | A9 (integrity line hidden with counts chosen) |
| `live-in-panel` | A10 |
| `hide-with-hidden-attr` (host uses `hidden`) | A20 (module-owned `hidden` overwritten on retirement) |
| `reset-corridor-on-show` | A12 |
| `remove-cards` | A2a |
| `no-focus-recovery` | A20 (focus left on `body`) |
| `eager-context` | A11 |
| `host-fetch` | A21 |
| `oversize` | A22 |

### 8.3 Released suites on the preview
- **Animals suites** (`animals-tab-ui`, `animals-census-ui`, `animals-corridor-ui`, `animals-context-ui`, `animals-assessment-ui`) run with `?design=full`, and again against the host where they address moved nodes. Each is compared against main, with failures that main also has disclosed, not hidden. These suites were not run for this assessment.
- **Header and navigation** checks for `animals.html`.

### 8.4 Known limits (carried, not solved here)
- No device, Safari, screen reader or real GPU (ME-014).
- The rev 2 container checks (C1–C7, `checks-rev2.json`) are bounded probes, not the preview suite. Back/forward-cache behaviour is from source reading, not a native test.
- **Rev 2 mock** implements the proposal's contract (moves, class hiding, integrity line, link, live regions, mapping and transitions, late rule, retirement and focus recovery) but not SRI, the cache key or the bootstrap file. Option C was not re-mocked. The backdrop picture was a stand-in, and the regional corridor picture failed in the container (fixtures).

## 9. Decisions for Chad (after GPT's recheck)
| # | Decision | Options | Recommended |
|---|---|---|---|
| D1 | Layout | (a) B: tiles, inspector, reading view · (b) A: keep released · (c) C: counts in the viewer frame | **(a)** |
| D2 | What a tile does | (a) chooses what to read and which switch to show; never switches on (two presses to replay) · (b) tiles are the released switches compacted (one press; hides off-row caveats and observation lines) | **(a)** |
| D3 | Startup | (a) nothing chosen: released notes in the inspector, released introduction in the reading view · (b) first tile chosen (still all off) | **(a)** |
| D4 | Counts and assessments | (a) reading view under the viewer, globe kept · (b) in the viewer frame (option C) | **(a)** |
| D5 | Replay bar | (a) directly under the backdrop line, before the corridor legend · (b) released order | **(a)** |
| D6 | Reading view content | (a) one subject at a time, with the whole shared journeys text at the overview and with every journey (§3.4) · (b) the chosen card first, then all the others | **(a)** |
| D7 | URL | (a) choosing writes nothing; released anchors choose their subject · (b) `replaceState ?show=<id>` as on Moon | **(a)** |
| D8 | New words | (a) three group headings (§3.2) and tile meta built from released text · (b) no group headings | **(a)** |
| D9 | Phone link "Journey switches ↓" | (a) kept, pointing to the tiles (`#anv-choose`) while the host runs; `#an-panel` restored on retirement · (b) kept at `#an-panel` (hidden with the corridor or counts chosen) · (c) hidden while the host runs | **(a)** (revised) |
| D10 | Delivery and budgets | optional SRI host, `?design=full` fallback; JS ≤ **12,000 B**, CSS ≤ 4,000 B, `animals.html` ≤ +1,100 B, all else +0 | **accept** (revised) |
| D11 | Measured scrolling trade-offs | (a) accept: at 1024 × 768 the chosen switch at 888 px (one scroll); at 390 × 844 the tiles from 840 px, reached by the kept link at 777 px · (b) tighten tiles at those widths (a preview measurement) | **(a)** |

Implementation, a branch preview, merge and deployment each wait for Chad's separate go.

## 10. Records
- This file; `STATUS.md` (20 Dec entries); `docs/BACKLOG.md` (GPT's master, unchanged, including ME-046).
- **GPT's rev 1 review and zip** (filed unchanged; §0 preamble).
- **Evidence:** `reviews/evidence/2026-12-20-animals-layout-assessment/`.
  - **Rev 1:**
    - `released-layout.json`, `released-parts.json`, `mockup-layout.json`, `keyboard-first40.json`, `released/` and `mockups/` (18 rev 1 frames);
    - scripts `serve.cjs`, `fonts.css.js`, `measure1.cjs`, `measure2.cjs`, `anno.cjs`, `keyboard.cjs`, `compose.py`, `frames.json`;
    - the rev 1 mock at `scripts/mock/rev1/animals-viewer.mock.js.txt` and `.css.txt`. `anno.cjs` and `keyboard.cjs` now read those paths (R4; the tools previously named a `mock/…js` path that was not committed).
  - **Rev 2:**
    - `mockup-layout-rev2.json` (separate `globeBox`, `globeCanvas` and `globeState` fields), `checks-rev2.json` (C1–C7), `keyboard-rev2.json`, `mockups-rev2/` (15 frames);
    - scripts `harness.cjs`, `anno2.cjs`, `frames2.json`, `checks2.cjs`, `keyboard2.cjs`, `compose2.py`;
    - the rev 2 mock `scripts/mock/animals-viewer.mock.js.txt` (12,192 B) and `.css.txt` (2,100 B).
  - **Rev 3:** `keyboard-rev3.json` (`scripts/keyboard3.cjs`), `late-host-rev3.json` (`scripts/late3.cjs`); the mock updated in place (12,571 B). The mockups (`mockups-rev2/`) are reused unchanged.
  - **How to rerun:** the tools run from `scripts/` with the mock files at those `.txt` paths.
- **Inputs at main `00b9c778`** (unchanged), sha256 prefixes as rev 1:
  - `animals.html` `98bbb427`, `animals.js` `8068ed5b`, `animals-journey.js` `e5d54d29`;
  - `animals-corridor.js` `79eca28b`, `animals-census.js` `b0de8bbe`, `animals-context.js` `a12594c1`;
  - `animals-assessment.js` `83829f94`, `animals-globe.js` `c196b738`, `style.css` `18d36674`.

## 11. Mockup index (rev 2 representative frames)
`reviews/evidence/2026-12-20-animals-layout-assessment/mockups-rev2/`. Pink header: rev 2 mockup. Grey header: released render. Each frame has its own numbered legend. The rev 1 frames in `mockups/` stay as the rev 1 record; C1 and C2 (option C) exist only there.

| Frame | Shows |
|---|---|
| R1-1440-released, R3-390-released | Released, with globe box geometry |
| B1-1440-overview | Load: tiles, notes only (no empty headings), the full journeys introduction |
| B2-1440-zebra-on | Zebra chosen and on: switch 730, replay 667, shared text then card 1,544 |
| B3-1440-corridor-with-zebra | Corridor on while the zebra replays; replay above the legend |
| B4-1440-census | Counts chosen: reading from 677 |
| B6-1024x768-zebra | D11: chosen switch at 888 |
| B7-768-overview | Tablet: kept link to the tiles |
| B8-390-overview | Phone first screen with the kept link (777); tiles from 840 |
| B9-390-zebra-full | Phone, zebra chosen: shared text then card |
| B12-390-shark-full | Phone, shark chosen: experimental note above the card (R1) |
| F1-1440-nogl, F2-390-nogl | No WebGL |
| F3-1440-integrity-failure | Journey-list checksum failure: integrity line above the tiles, counts chosen |
| F4-390-census-failure | Census failure on its tile |

## 12. Changes from rev 1 (GPT's review)
- **R1 · The complete introduction.**
  - The whole `.an-doc` moves into the reading view, so nothing is left in a container that stays hidden. That includes the omitted paragraph "A journey here is a set of positions…".
  - The shared text is visible at the overview and with every journey (§3.4). The experimental note is measured above the shark card (B12).
  - A2 is split into A2a (node identity and text, with copied tile text exempt by name) and A2b (required visible content per state). `drop-caveat` now fails A2b, measured (C6). Every break is tied to the check it can fail (§8.2).
- **R2 · Routing and focus.**
  - D9 revised: the phone link targets the tiles while the host runs, and `#an-panel` is restored on retirement.
  - The mapping table and a measured transition table (§4) cover: initial deep link; corridor chosen while an old hash remains; a same fragment set without a click (a limit); the phone link; the study and card links; Back, Back again and Forward; an unknown fragment; the empty fragment; shared-text fragments from counts; census Escape; late host; and retirement with focus on a tile.
- **R3 · Readiness, requests and lifecycle.**
  - Tile names and states are live and exact (§3.7), including the census title after verification, census and corridor failure, and the exact style words. The failure claim is narrowed (the integrity line carries a list failure).
  - A1 now matches the released startup acquisition (11 files) and gates only display files and pictures. The context is scoped with and without IntersectionObserver (C7).
  - Return from another page is described per module: a shown corridor stays shown (A12).
  - Added: the late-host rule, wrapped callbacks, and retirement that touches host-owned changes only, with hiding by host class.
  - JS cap revised to 12,000 B.
- **R4 · Measured proposal.**
  - 15 representative frames regenerated with the kept link and the integrity line above the tiles, including integrity and census failures and no WebGL.
  - Separate `globeBox`, `globeCanvas` and `globeState` fields; A17 is stated in those terms.
  - The empty Land/Sea/Air headings at the overview are fixed.
  - First-screen, chosen-switch and page-length figures and D11 are updated from the rev 2 runs.
  - Tool paths fixed (§10).
  - The review packet README now limits its identity claim to committed files.

## 12b. Changes from rev 2 (GPT's focused recheck)
- **R1 · Keyboard evidence.** New harness `keyboard3.cjs`:
  - BODY is the boundary by identity;
  - each direction runs to its own end, with a failing ceiling;
  - cold and settled passes;
  - visibility and focus-indicator results kept for both directions.
- Counts corrected (§5.1): settled 70 / 15 / 27 at 1440 px and 71 / 16 / 28 at 390 px; exact reverse after settling; all header links in both directions. The rev 2 counts are corrected to GPT's figures.
- A13 rewritten. Breaks `count-body` and `truncate-reverse` added.
- **R2 · Late-host focus exception** narrowed to the matching initial `#journey=` switch: the mock, the written rule (§7.3) and A8 were updated together. The new browser probe passed 8/8 with no module or focus change. Break `any-switch-focus-exempt` added.
- **Small notes:**
  - §7.1 now lists every observed source (as §3.7);
  - A20 now requires focus recovery for moved released controls (switch, corridor switch, census Retry, chart button, open detail), not only tiles.
- **Unchanged:** layout, mockups, budgets and decisions D1–D11. The rev 3 mock is 12,571 B with comments and 10,538 B without; the JS cap stays 12,000 B.
