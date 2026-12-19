# Timeline: tiles and one central viewer: layout assessment (docs only, for GPT's review)

**Rev 1, 19 Dec 2026 · Claude.** Branch `timeline-layout-assessment` from main `d0185dfada57064bf80c71770af8ed38c5194d86` (rechecked with `git ls-remote` before branching). Docs and records only: no served file, catalogue, hub, Worker or setting changes. Nothing was acquired, built, merged or deployed. The 208-path pins (manifest `e7c2547e…2927`, verifier `b1f62851…fd4a`) stay in force.

**Chad (19 Dec), verbatim:**
> Claude — Timeline is next. Go ahead with a docs-only assessment of applying the tiles and central viewer approach released on SIGNALS, Moon and Sun.
>
> Start from fresh main — last checked d0185dfada57064bf80c71770af8ed38c5194d86. Read the current handover, working rules, docs/BACKLOG.md, Timeline’s implementation and release records, and the relevant viewer assessments. Unified Workspace remains paused.
>
> The aim: bring Timeline into the same visual family, with clear subject tiles, a central exploration area, progressive disclosure and a sensible stacked phone layout. Keep Timeline’s time axis, dated evidence and source qualifications central to the experience.
>
> Assess:
>
> 1. What exists today. Inventory the deep-time axis/explorer, extinction entries, end-Cretaceous story, human-relative finds, Pliny’s partially dated account, revision information and “What changed”. Distinguish delivered behaviour from unfinished proposals.
> 2. How the layout should work. Recommend tile groupings and what opens in the central viewer. Explain where the time axis lives, how selecting an interval or entry works, and how someone returns to their previous context. Compare layout options where there is a meaningful trade-off.
> 3. What must be preserved. Existing catalogue validation, revision identity, source links, age ranges and uncertainty, incomplete dates, coverage limits, deep links, Back/Forward behaviour, keyboard focus and readable fallback content. Preserve existing scientific exclusions and owner decisions.
> 4. Responsive presentation. Provide annotated static desktop, tablet and phone mockups, including intermediate widths. Show the initial view, an opened entry and its evidence/details. Assess long text, controls, scrolling and what remains visible around the viewer.
> 5. Implementation proposal. Identify reusable patterns, affected files, loading/lifecycle behaviour, stylesheet scope, proposed byte/payload budgets and a bounded preview sequence. Include a focused validation plan and relevant existing test limitations, with reused evidence attributed accurately.
>
> Keep this assessment separate from new Timeline content, source rechecks or catalogue maintenance. Those remain tracked in their existing backlog entries. Record this UI assessment as the selected docs-only work in the single backlog, without creating another queue.
>
> Work on a documentation branch. No served-file changes, catalogue rebuild, new acquisition, hub change, merge or deployment. The current 208-path release and pins remain unchanged.
>
> Return the exact branch/head, assessment path, mockups, recommendation and decisions needed. Then HOLD for GPT review and my decision on a branch preview.

Where each point is answered: 1 → §1; 2 → §3–§4; 3 → §6 (with §4–§5); 4 → §3.6 and the mockups (§11); 5 → §7–§8.

**Inputs read:** the released code (`timeline.html` generated region and wrapper, `timeline.js` build `202612250900`, the `body.tl` block of `style.css`, `phase1/timeline/build_timeline.py` `--check`, `BUILD.json`, catalogue `tl-2026-11-R4`); the R4 release and close-out record `reviews/2026-11-25-timeline-r4-close-out.md`; `TIMELINE-TRAVEL-PROPOSAL.md` rev 2.1, `TIMELINE-STORY-PROPOSAL.md` rev 2.1, `TIMELINE-INBOX-AND-CHANGES-PROPOSAL.md` rev 2.1, `TIMELINE-PAGE-UX-PROPOSAL.md` rev 2, `TIMELINE-HUMAN-RELATIVES-BUILD-PROPOSAL.md` rev 1, `TIMELINE-CONCEPT.md` rev 3.1 (status lines); the SIGNALS tiles assessment rev 2, the Moon layout assessment rev 2.1 and the Sun layout assessment rev 2.1 with the released hosts (`signals-tiles.js`, `moon-tiles.js`, `sun-tiles.js` and their CSS); the current handover, `docs/WORKING-RULES.md`, `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3 and `docs/BACKLOG.md` (ME-011, ME-043). Evidence: `reviews/evidence/2026-12-19-timeline-layout-assessment/` (§11).

## 0. Bottom line
- **The family fits Timeline, but Timeline is not a globe page.** Its central object is a **one-dimensional time axis that needs width**, and its detail is a **long, evidence-heavy entry** with its own history and focus rules. SIGNALS, Moon and Sun swap a stage; Timeline keeps **one stage (the axis) always**, and the tiles choose **which list of dated material** sits under it. No released host is a drop-in.
- **Recommended shape:**
  - **One viewer** holding the released axis section (`#axis-wrap`) **moved whole**: revision line, coverage statement, toolbar, overview, window line, explorer, periods list, key and credit stay together, as released (§3.3).
  - **Four tiles in one strip directly under the axis** (D1(b), D2(a)): *Mass extinctions (5)*, *Humans and human relatives (4)*, *Dates without a year (1)*, *What changed (4 revisions)*. Each selects the matching **released section moved whole** (`#dated`, `#finds`, `#shelf`, `#changes`) as the inspector below. Nothing is copied.
  - **Rails either side (the SIGNALS/Moon/Sun desktop arrangement) are not recommended here:** measured at 1440 px they would cut the explorer from ≈ 1,366 px to ≈ 850 px (−38 %, estimate), the axis being the page's scientific display (§3.2). The tiles themselves, their chips, the subject bar, `?design=full`, the SRI bootstrap and the phone jump links keep the family look.
  - **Entries open as released, with one change of placement (D3(c)):** at ≥ 900 px the released non-modal side panel stays (the axis remains visible beside the entry, measured); at **721–899 px** the entry opens **inline in the viewer** in place of the inspector (released today: a 384 px panel halves a 768 px page, squeezes the axis lane to 350 px and pushes it below the first screen, measured); at ≤ 720 px the released modal bottom sheet stays.
  - **Phone:** subject bar with "Lists ↓" → coverage and revision → axis with a two-row toolbar (CSS only, same controls) → tiles 2 × 2 → the chosen list → "Back to the timeline ↑" (D4(a)).
- **Tiles select; they never move the time window and never load** (D8). The released explicit controls (presets, "Show the last 400,000 years", "Zoom to these", Older/Newer entry) remain the only things that move the window.
- **Everything about dates, uncertainty and sources stays where it is released:** on the axis (glyphs, key, coverage, credit), on the cards (date lines as given), and in the entry (claims, sources, review and "Changed in …"). The host writes no date, no age and no science.
- **One module change is recommended (D5), counted:** small hooks in `timeline.js` so the host can (1) restore the tile before `timeline.js` moves focus on Back/Forward and before it reveals a "What changed" record, (2) place the detail inline at 721–899 without relying on event order, and (3) learn the axis state. ≤ 1,200 B. A `timeline.js` change bumps `BUILD`, so the generated page region is regenerated for its `data-build` and `?v=` only; **the catalogue bytes, revision, hub and R2 are untouched** (`build_timeline.py --check` must pass with sha256 `74b1f8b1…00ca`).
- **Budgets proposed (D7):** host JS ≤ 14,000 B, host CSS ≤ 5,500 B, `timeline.html` growth ≤ 1,800 B outside the generated region, `timeline.js` ≤ +1,200 B, **`style.css` +0** (it is shared by every page). No new data request: still **one catalogue request at load and none on tile, pan, zoom or selection**.
- **Failure (D6):** if the axis cannot be drawn (any of the released refusal reasons), the viewer still starts with the released message, and **all four lists are shown stacked**, so the released sentence "every entry, date and source is listed below" stays true. A host fault restores the released page order.
- **Released findings that bear on this (§1.6), none caused by this assessment:** F1 the axis starts below the first phone screen (877 px at 390 × 844); F2 the 721–899 px panel squeezes the axis; F3 the phone sheet's inert logic assumes the detail is a direct child of `<body>`; F4 "Changed in …" and Back focus rely on elements being visible at the moment `timeline.js` acts; F5 `timeline.html` loads `timeline.js` without SRI; F6 the page is generated, and its build id ties page, script and stylesheet together.
- **Decisions needed: D1–D10 (§9).** Recommendation: D1(b), D2(a), D3(c), D4(a), D5(a), D6(a), D7 as stated, D8(a), D9(a), D10(a). Build waits for GPT's review and Chad's go.

## 1. Inventory (main `d0185dfa`)
### 1.1 Page structure and measured layout
`timeline.html` (73,914 B) is a header, `<main id="tl-main">` and one script, `timeline.js?v=202612250900` (76,861 B), with `style.css?v=202612311200` (92,447 B, shared by all pages; Timeline rules under `body.tl`). Everything between `<!-- TIMELINE:BEGIN -->` and `<!-- TIMELINE:END -->` is generated by `phase1/timeline/build_timeline.py` from the catalogue sources; `--check` passes on main (catalogue `tl-2026-11-R4.json`, sha256 `74b1f8b1…00ca`, `timeline.js BUILD 202612250900`).

In page order:
1. `h2#tl-heading` "Timeline" and the lede ("What written and physical sources state, with their dates as given …").
2. `section#axis-wrap` (`data-catalogue-sha`, `-rev`, `-schema 4`, `data-build`): h3 "Deep time", **coverage statement**, **revision line** "Revision tl-2026-11-R4, released 25 Nov 2026 · What changed", `div#axis` (filled by `timeline.js` only after the catalogue validates), `#axis-off` (role status) and a `<noscript>` line, the static lane list, and the ICS/episode **credit**.
3. `p.counts`: "Dated entries (5) · Dated finds (4) · Dates without a year (1)".
4. `section#dated` (5 extinction cards), `section#finds` (4 find cards with the finds note), `section#shelf` (the Pliny card and its note).
5. `section#entries` "Entries in full": nine `article.entry` (5 extinctions, 4 finds) and the Pliny article; hidden visually once the script runs (each moves into the detail surface when opened).
6. `section#changes` "What changed": four release records `#rel-tl-2026-11-R4` … `R1`.

**Measured** (Claude, 19 Dec, container Chromium on an exact `git archive` export of `d0185dfa`, hub route answered from the committed R4 bytes, Google Fonts blocked so fallback fonts are used: positions are close to, not identical with, the live page; raw: `released-layout.json`, `released-axis-widths.json`):

| Viewport | Explorer top / height | Explorer lane width | `#dated` top | Page height | Detail on open (from a card) |
|---|---|---|---|---|---|
| 360 × 844 | 936 / 483 | 328 | 2,108 | 6,442 | sheet 360 × 836, modal |
| 390 × 844 | **877** / 451 | 356 | 1,962 | 6,032 | sheet 390 × 836 |
| 600 × 844 | 635 / 399 | 568 | 1,481 | 4,362 | sheet |
| 720 × 844 | 576 / 350 | 688 | 1,355 | 3,955 | sheet |
| 721 × 900 | 538 / 378 | 689 | 1,344 | 3,945 | panel 361 px |
| 768 × 900 | 538 / 378 | 734 (**350 with the panel open**) | 1,344 | 3,960 | panel 384 px |
| 900 × 900 | 501 / 378 | 866 (446 open) | 1,288 | 3,841 | panel 420 px |
| 1024 × 900 | 501 / 378 | 990 (570 open) | 1,269 | 3,769 | panel 420 px |
| 1200 × 900 | 451 / 378 | 1,166 | 1,219 | 3,666 | panel 480 px |
| 1440 × 900 | 451 / 378 | 1,366 (**830 open**) | 1,201 | 3,648 | panel 576 px |

The toolbar takes 281 px of height at 390 px (five wrapped rows), 115 px at 768–1024 and 65 px at 1440. With the current five extinction marks, cluster counts barely depend on lane width (0 in Complex life at every width; 1–2 in Whole Earth). The width argument in §3.2 is about labels, future density and the finds rows, not today's cluster count.

### 1.2 Delivered behaviour (as released)
- **Deep-time axis and explorer** (Travel stage 1, released 23 Nov; R4 page 25 Nov): one linear scale per window; pan and zoom by buttons, drag, arrow and ± keys, and the wheel once activated (click or Enter; Esc releases); presets *Whole Earth* (4567–0 Ma), *Complex life* (538.8–0, the landing view), *Last 400,000 years*; *Reset view*, *List* (`#dated`); overview bar; window line "Showing … Older on the left."; ICS period bands; clusters at 16 px that keep their list at every zoom; intervals clipped with ‹ › at window edges; **the window is stored in the current history entry (never a new one)**; "Periods on the chart (12)" expander; empty lanes as plain coverage plans ("Earth systems and life · No entries yet", "Not on the timeline yet: Human history …"); key and credit.
- **Mass extinctions (5), the conventional Big Five** on the ICS chart v2026-06: each card states its claim type and value as given ("Approximate extinction interval: ~445–443 Ma"; "Boundary age: no older than 372.4 Ma"; "Estimated extinction onset: 251.941 ± 0.037 Ma (uncertainty as stated by the source)"; "Approximate age of the extinction level in the rock record: ~201.5 Ma (approximate, as stated)"; "Impact age: 66.02 Ma (uncertainty not stated)"). Entries group claims as *How we know*, *Context*, *On the chart*, *Review and changes*; each claim carries label, value, the source's own wording, section, DOI and licence.
- **End-Cretaceous story** (R3, 24 Nov): the NASA/JPL PIA03379 relief map (two renditions, fetched only on first open; failure leaves caption and text), a readable opening with numbered citation buttons (no fragment, no history entry), three attributed accounts of the cause and five findings that qualify or differ, a limitations note, the chart boundary "Cretaceous–Paleogene 66.00 Ma · shown beside the source value, not merged with it", and review lines ("Changed in revision tl-2026-11-R3: account and image added").
- **Humans and human relatives (4)** (R4, 25 Nov): Dinaledi Chamber (deposit bracket 335,000 to 236,000 years ago), Omo I (older than a layer dated 233,000 ± 22,000 years ago, 2σ; older limit unknown), Xiahe 2 (layer bracket 48,000 to 32,000 years ago), La Ferrassie bone fragment (direct radiocarbon date, 41,700 to 40,800 calibrated years before 1950, 95.4 %). One row per find; compact lane above 2 Ma ("Not resolved at this scale …" with "Show the last 400,000 years" and per-find links); 50,000-year narrowest window; the finds note ("They do not show how long a group lived. Overlap in date does not establish shared place or contact.").
- **Pliny, Letters 6.16** (first entry, 9 Nov; in the catalogue since R1): on the **"Dates without a year" shelf**, not on the axis: "24 August (Julian) · year unstated", with a conversion expander ("how we converted") and the withdrawn-abstract date note, each reachable by its own shortcut and fragment (`#e-pliny-ep-6-16-conv`, `-debate`).
- **Revision information:** the page states revision, schema and catalogue hash (`data-*`), the revision line with its release date, and the build-id match rule (page, script and stylesheet from one build or the axis stays off).
- **"What changed"** (T4, R2 onward): one record per revision R1–R4; "Changed in …" links inside entries jump to their record with a history entry of their own; Back reopens the entry with focus on the link (on a phone the sheet is closed visually, not through Close).
- **Detail surface:** > 720 px a non-modal panel (`role=region`, `40vw ≤ 600 px`, own scroll; the main column gets a matching right margin, so the axis redraws narrower); ≤ 720 px a modal bottom sheet (`role=dialog`, the rest of the page inert, scroll locked, Tab kept inside). One shareable fragment per entry; Close, ✕, handle, Esc and Back return focus to the exact opener (title, shortcut, mark or cluster); a direct link focuses the heading and Close clears the fragment; Older/Newer plotted entry on this view, and "Look in the whole timeline".
- **Fallback:** the whole page is readable without script (every entry, date and source is in the HTML); with script but no valid catalogue, the axis stays off with one line and the lists remain.

### 1.3 Unfinished proposals (not delivered; this layout does not deliver them)
- Travel **stage 2** (summaries with evidence checks, "why included", review-due/overdue, source-check failure, bands older than the Cambrian, ICS release comparison, a first new content slice) and **stage 3** (keeping it current): proposal only.
- **ME-011** (T2 evidence review, remaining T3 release policy, T5 cadence, the Drimolen source-check revision → GPT → owner decision → new catalogue; optional "extinction horizon" wording; Ngandong and Liang Bua stay excluded; the permanent `unpinned-is-pinned` break not commissioned).
- **ME-043 Earth Through Time** (optional globe explorer under Timeline): unselected capability candidate. The layout leaves room for it (a later tile or stage, its own decision) and does not depend on it.
- The **evidence-linked history concept** (`TIMELINE-CONCEPT.md` rev 3.1; Route W gate inconclusive): concept only. The *Human history* and *Earth systems and life* lanes stay empty plans.

### 1.4 Anchors, links and history
- Fragments the page uses: entry ids `#e-…`, `#f-…`; `#e-pliny-ep-6-16-conv` and `-debate` (folded into the entry fragment with the expander open); `#dated`, `#finds`, `#shelf`, `#changes`, `#rel-tl-2026-11-R1…R4`; card ids `#card-…`. **No other page links into Timeline with a fragment** (every link found is a plain `timeline.html`).
- History: opening an entry `pushState`s; switching entries while open updates that entry (`replaceState`); pan/zoom merge `win` into the current entry; "Changed in …" pushes its own entry with a return target; a plain fragment link adds the browser's own entry (`hashchange` keeps `at`). State fields `entry, x, opener, oid, direct, k, p, win, change, from` must never be dropped (Travel rule 10).

### 1.5 Loading as released
One catalogue request at load (`HUB/catalogue/timeline/tl-2026-11-R4`, `no-store`, 10 s timeout), sha256 compared with the page, then parsed and validated; none on pan, zoom or selection. The story image is fetched on first open only. No canvas, WebGL or worker: memory is DOM only.

### 1.6 Released findings that bear on the layout (none caused by this assessment)
- **F1 (phone):** the explorer starts at 877 px on a 390 × 844 screen, below the first screen. The toolbar alone is 281 px (five rows).
- **F2 (721–899 px):** an open entry's 361–420 px panel leaves the axis 350–446 px wide, and opening from a card scrolls so the axis sits below the first screen at 768 (explorer top 858 of 900 visible px; `released-768-open-from-mark.png`).
- **F3:** on a phone `timeline.js` makes every `<body>` child except `#detail` inert. If the detail were placed inside `<main>`, the sheet would inert itself. Any inline placement must move it back to `<body>` before phone mode applies.
- **F4:** "Changed in …" calls `scrollIntoView`/`focus` on the record, and Back returns focus to the opener only if it is visible (`offsetParent`). In a viewer where only one list section is shown, both would silently fail unless the host shows the right section first. `timeline.js`'s `popstate` and click listeners run before a host's.
- **F5:** `timeline.html` loads `timeline.js` without SRI (as `sun.html` did before its viewer, Sun F4).
- **F6:** `build_timeline.py --check` requires `timeline.js`'s `BUILD` to equal the page's asset version, and the page's `data-build`; the script refuses to draw if the stylesheet in force lacks its Timeline rule (`touch-action: pan-y` on the explorer). Any `timeline.js` change therefore means a page regeneration (generated region only) and keeps `style.css` as the build marker.

## 2. Lessons carried from SIGNALS, Moon and Sun, and what differs
| Lesson (source) | For Timeline |
|---|---|
| Tiles select an inspector and never load (Moon D4, Sun D4) | Holds, and extends: **tiles never move the time window** either (D8). |
| Released sections moved whole, never split from their caveats (Sun R1/R2) | `#axis-wrap` moves whole (coverage, revision, key and credit stay with the axis); each list section moves whole; the detail surface keeps its own content. |
| Drawn versus requested state from a module-owned getter/event, no host science (Moon R1, Sun §3.5) | The host reads `timeline.js`'s axis state and open entry through hooks (D5); it computes no positions and writes no dates. |
| A real, always-current full-page link (Sun R3) | `timeline.html?design=full` with the current fragment translated (§4.4). |
| Viewer before tiles in the DOM; jump links on phones (SIGNALS) | Kept in spirit; on Timeline the tiles sit between the axis and the list they choose (D4). |
| Capture-phase routing for dynamic links (Moon LRO) | Needed for "Changed in …" and the toolbar *List* link, but not sufficient for Back/Forward (F4), hence the hooks. |
| Cap under-estimates (Moon 16,000 → 18,000 B) | Estimates from measured hosts, with ranges (§7.5). |
| **Differs:** a stage swaps on the other pages | **One stage, always the axis.** What changes is the list under it and, when open, the entry. |
| **Differs:** the other pages' detail is short and inside the inspector | Timeline's entry is long (3,400–4,700 px of content measured in the panel), has its own history and focus contract, and a modal phone sheet. It keeps its released surface except at 721–899 px. |
| **Differs:** rails help globe pages, whose stage is square | The axis is wide and short; side rails take width from it (§3.2). |

## 3. Proposed layout
### 3.1 Tiles, groups and labels (D2)
| Tile (fragment) | Chip | Line on the tile (its own content only) | Inspector = released section moved whole |
|---|---|---|---|
| **Mass extinctions** (`#dated`) | Dated | 5 entries · the conventional Big Five on the ICS chart | `#dated` |
| **Humans and human relatives** (`#finds`) | Dated finds | 4 dated finds · one row each | `#finds` |
| **Dates without a year** (`#shelf`) | Undated | 1 account · year unstated | `#shelf` |
| **What changed** (`#changes`) | Records | 4 revisions · latest tl-2026-11-R4, released 25 Nov 2026 | `#changes` |

- **Tile lines carry counts and kinds only, never a date span.** A span built from the outer cards would be a new claim: for the finds it would misstate Omo I, whose older limit is unknown, and for the extinctions it would merge an interval, a bound and point ages into one range. The counts are read from the released section headings at start (no catalogue access, no arithmetic). The revision line on *What changed* repeats the released revision line. **The exact tile wording is shown to GPT in the preview** and counted.
- The tile fragments are the released section ids, so the viewer and the full page share URLs.
- **Not tiles:** the empty lanes (an empty tile reads as content; they stay as the axis's released coverage plans), the periods list (it is built inside `#axis` and its button's handler is delegated there; moving it would break it), the key and credit (they qualify what is drawn and stay with the axis).
- **D2(b), not recommended:** a fifth tile *End-Cretaceous story*. It would be a second control for one entry already marked on the axis and listed in Mass extinctions (its card does not mention the story today; whether it should is a wording question for the preview, not a tile), and a tile that opens an entry would mix *select* (replaceState) with *open* (pushState).

### 3.2 Where the tiles go (D1), measured
| Width | (a) Family rails, 2 + 2 beside the viewer | **(b) Tile strip under the axis (recommended)** |
|---|---|---|
| 1440 | lane ≈ 850 px (two 232 px rails + gaps, as Sun) | lane ≈ 1,340 px (released 1,366) |
| 1280 | ≈ 730 px | ≈ 1,220 px |
| 1200 | ≈ 650 px (narrower than the released 1024 px page) | ≈ 1,140 px |
| 900–1199 | strip (as Moon and Sun at these widths) | strip |

Both columns are estimates, not runs: they subtract the Sun host's rail and gap widths (2 × 232 + 2 × 12 px) and the viewer's padding and border (≈ 30 px) from the released lane widths in §1.1. Four tiles in two rails also leave most of each rail empty beside a 1,000+ px tall viewer (mockup `D1A-1440-rails.png`). (b) is the arrangement Moon and Sun already use at 900–1199 px, so it stays in the family.

### 3.3 Where the axis lives
- The axis is the viewer's **permanent stage at the top**, at every width, with its released order: revision line and coverage statement first, then toolbar, overview, window line, explorer, wheel hint, periods, empty lanes, key, credit.
- The lede stays above the viewer (it describes the whole page).
- **Phone toolbar (D9):** CSS only, under the host's scope: two rows (*Older, Newer, Zoom in, Zoom out* / *Whole Earth, Complex life, Last 400,000 years, Reset view, List*), same buttons, labels and order, 44 px targets kept; three rows at 360 px if the labels do not fit. Expected to bring the explorer ≈ 140 px higher on a 390 px phone (measured at preview, never claimed before).

### 3.4 Selecting an interval or an entry
- **An interval** is chosen exactly as released: presets, pan, zoom, drag, keys, wheel, "Show the last 400,000 years", per-find links, "Zoom to these". The window stays in the current history entry. **Tiles never change it** (D8(a)). The window line ("Showing … to … Older on the left.") remains the single statement of what is drawn.
- **An entry** opens from a mark, a cluster list item, a card title or a shortcut (all released). Where it opens (D3):

| Width | (a) released surfaces everywhere | (b) inline 721–1199 | **(c) inline 721–899, released ≥ 900 (recommended)** | (d) inline 721–1199 at full width, released ≥ 1200 |
|---|---|---|---|---|
| ≥ 1200 | panel | panel | panel | panel |
| 900–1199 | panel (axis 446–570 px) | inline | **panel** (axis 446–570 px, visible beside the entry) | inline |
| 721–899 | panel (axis ≤ 350 px, F2) | inline | **inline** (axis full width, above) | inline |
| ≤ 720 | sheet | sheet | sheet | sheet |
| Module change | none | hooks | hooks | hooks |

  - **Inline** (mockup `T4-768-entry-open.png`): `#detail` is placed in the viewer **in place of the inspector** (the inspector is hidden while it is open and returns on close); `role=region`, no inert, no scroll lock, the released bar (✕), Older/Newer entry and a host "↑ Back to the timeline" link that only scrolls. Opening focuses the entry heading, which scrolls to it: the axis then scrolls out of view. That is the trade-off against the panel, which keeps the axis visible but narrow.
  - The **panel** at ≥ 900 px keeps the axis visible beside the entry (measured at 1440: lane 830 px, selected mark ringed; `released-1440-open-from-mark.png`, mockup `D2-1440-entry-open.png`).
  - The **sheet** at ≤ 720 px is unchanged (mockups `P2`, `P3`).

### 3.5 Returning to the previous context
- **Close, ✕, handle, Esc, Back** behave as released: the entry closes, the window recorded in the entry being returned to is restored, and focus goes to the exact opener (mark, cluster button, card title or shortcut).
- **The selected tile is part of that context.** The host merges `tile` into the current history state at every tile selection (`replaceState`, like `saveWin`, never dropping `timeline.js`'s fields). On Back/Forward, `timeline.js` calls the host's `sync(state)` hook **before** it moves focus or reveals a record (D5), so the list that held the opener is visible when focus returns (F4). Without the hook, Back after switching tiles while an entry was open would put focus on the mark instead of the card (documented fallback, never lost focus).
- Tile switching adds no history entry; the browser's Back goes to the previous *entry or jump*, never to a previous tile.
- On phones, "Back to the timeline ↑" after the list and "Lists ↓" in the subject bar are in-page links (no history entry, `replaceState` as Sun).

### 3.6 Responsive presentation (mockups in §11)
| Width | Order and arrangement | What stays visible around the viewer |
|---|---|---|
| ≥ 1200 (`D1`, `D2`, `D3`) | subject bar · lede · viewer: axis section, tile strip of 4, inspector (3-column cards) | Header as released. With an entry open: the panel on the right, the axis still visible on the left (released). The inspector starts below the first screen at 1440 × 900 (≈ 920 px in the mockup), as `#dated` does today (1,201 px). |
| 900–1199 (`T1`, `T2`) | as above, 2-column cards | Entry in the released 420 px panel (D3(c)). |
| 721–899 (`T3`, `T4`) | as above, tiles in one row (names wrap), 1-column cards | Entry inline in the viewer; the axis above it. |
| 600 (`P0`) and ≤ 720 | subject bar with "Lists ↓" · lede · viewer: revision and coverage, two-row toolbar, explorer, key, credit · tiles 2 × 2 · list · "Back to the timeline ↑" | Entry in the released modal sheet; the page behind is inert. |
| 390 (`P1`–`P3`), 360 (`P4`) | as 600; at 360 the toolbar may wrap to three rows | as above |

- **Long text:** the entry's long account, claims and sources keep their released order inside the panel, inline area or sheet; nothing moves into a tile or inspector. Tile lines wrap and the tile grows (no truncation, no ellipsis). Card date lines wrap as released.
- **Controls:** every released control keeps its name, role and order. Tiles are links with `aria-current`. Minimum target 44 px.
- **Scrolling:** the panel and sheet keep their own scroll (released). Inline entries scroll with the page. No new inner scroll region, no sticky element is added (a sticky scene bar was considered and not proposed: it would duplicate the window line and add a scroll-dependent element without a measured need).
- **No horizontal scroll** at any width from 360 to 1440 (acceptance K15).

## 4. Routing, history and fallback
### 4.1 Fragments
- Tile fragments `#dated`, `#finds`, `#shelf`, `#changes` select their tile and scroll to it; `#rel-tl-2026-11-R…` selects *What changed* and lets the released code reveal the record.
- Entry fragments (`#e-…`, `#f-…`, `-conv`, `-debate`) are left to `timeline.js` (direct link: heading focused, Close clears the fragment); the host selects the tile whose section holds the entry's card.
- `#all` → `location.replace()` to the full-page link (§4.4). Unknown or empty fragment → default tile (*Mass extinctions*).
- A host selection never loads and never moves the window.

### 4.2 History
- Tile selection: `replaceState({...history.state, tile}, '', '#'+id)`; `history.length` unchanged; `timeline.js` fields never dropped.
- Everything else is released: entries `pushState`, entry switching while open `replaceState`, window merged, "Changed in …" pushes, plain fragment links (*What changed* in the revision line, *List* in the toolbar, the counts line) add the browser's own entry; the host turns those into tile selections on `hashchange` without adding another.

### 4.3 Failure states
- **Axis off** (`build`, `http …`, `timeout`, `network`, `hash unavailable`, `revision mismatch`, `parse`, `validation: …`, `draw`, `stylesheet`): the viewer still starts; the released `#axis-off` line shows; **all four sections are shown stacked** under it and the tiles become jump links (D6(a)). The released sentence "every entry, date and source is listed below" stays true.
- **Host fault** (CSS or SRI failure, script failure, a start fault after moves): the released order is restored (moved nodes put back, host nodes removed), as Sun's host does.
- **No script:** the released page (bootstrap never runs).
- Story image failure, citation buttons, expanders and the sources list behave as released.

### 4.4 The full-page link
- "All on one page" is a real `<a href="timeline.html?…&design=full#…">`, recomputed from `location` at start, on every host `replaceState`, `hashchange`, `popstate` and `pageshow`. Every unrelated query parameter is kept in order; `design` is set to `full`.
- Fragment: tile and entry fragments are already released ids, so they are kept as they are.
- `?design=full` is the released page exactly (the bootstrap returns before loading the host).

## 5. Keyboard and focus
- **Tab order:** subject bar · revision line link · toolbar · explorer (one Tab stop, released keys) and its marks and cluster buttons · periods button · tiles · inspector heading and cards. Phone: "Lists ↓" first after the subject bar, "Back to the timeline ↑" after the list.
- Selecting a tile moves focus to the inspector heading (as Sun selects inspectors). Hidden inspectors use `hidden`, so nothing in them is focusable.
- The explorer's activation, wheel, Esc and cluster behaviour are untouched; the cluster list stays inside the explorer's width (released rule, rechecked at the new widths).
- Inline entry: focus to its heading on open; Esc closes it while focus is inside it (released rule for the panel); no focus trap (not modal).
- Live regions: the released ones only (`#tl-xstat`, `#d-pos`, `#axis-off`). The host adds one polite region for "Showing: <tile>" on selection, never for window changes.

## 6. What must be preserved (map)
Every item stays reachable, once, with its id and handler:
- **Catalogue validation and revision identity:** one request at load, sha256 equality with the page, revision and build match, schema validation, the build-id/stylesheet marker; dates from two revisions never mixed. Revision line, `data-catalogue-*`, the four release records.
- **Source links:** every DOI, licence, publisher-check line, image credit and usage-guidelines link, citation buttons, the sources list, the ICS and CC BY links in the credit.
- **Age ranges and uncertainty:** glyphs and key (measured, point, tied, approximate, interval, modelled), whiskers and bars to scale, ‹ › clipping marks, "uncertainty as stated" / "not stated" / "approximate, as stated" on cards and claims, the finds' capped bars, the "older than" tick and its dashed layer band.
- **Incomplete dates:** the Pliny shelf, "year unstated", the conversion and the date note, never placed on the axis.
- **Coverage limits:** the coverage statement, the empty lanes' plans, the finds note, "Empty stretches are not periods where nothing happened."
- **Deep links and history:** §1.4 and §4 (all fragments, every state field, Back/Forward restoring windows, direct links, "Changed in …" jumps and returns).
- **Keyboard focus:** exact-opener return, heading focus on open and direct link, sheet focus trap, explorer keys and wheel rules.
- **Readable fallback:** no-script page, axis-off lists, `?design=full`.
- **Scientific exclusions and owner decisions:** the Big Five only as the conventional set on the ICS chart; no percentage-loss figures; no reconstructions in the story; Ngandong and Liang Bua excluded; Drimolen not on the page; no lines or arrows connecting entries; four lanes shown; unpopulated presets shown as plain labels; human-relatives marks never drawn as how long a group lived.

## 7. Implementation proposal (for a later branch preview, after decisions)
### 7.1 Reusable patterns
From `sun-tiles.js`/`moon-tiles.js`: the SRI bootstrap with `__…Fallback`, `move()`/`restore()` with the moved-node journal, the tile markup and `aria-current`, the subject bar and full-page link, the phone jump links, `replaceState` routing, the `body.<host>-on` stylesheet scope. New for Timeline: the history-state `tile` merge, the axis-off "show all" rule, and the inline placement through the hooks.

### 7.2 Files
| File | Change |
|---|---|
| `timeline-tiles.js` (new) | host: subject bar, tiles, moves of `#axis-wrap` and the four sections, routing, history merge, placement, fallback |
| `timeline-tiles.css` (new) | `body.tlv-on` only: viewer, strip, tiles, inline detail, phone toolbar rows, stacked fallback |
| `timeline.html` | outside the generated region: SRI bootstrap (as `sun.html`); inside it: only `data-build` and `?v=` follow the new `BUILD` (regenerated by `build_timeline.py`, catalogue unchanged) |
| `timeline.js` | hooks (§7.3), `BUILD` bump; no behaviour change when no host is present |
| `style.css` | **+0** |
| suites | new `phase1/timeline-tiles-preview.test.cjs`; released Timeline suites' expectations untouched except the build id they read |
| not touched | catalogue and its sources, `BUILD.json`, `assets/timeline/`, hub, R2, other pages, C1, Unified Workspace, `sun-isois-proto` |

### 7.3 Hooks in `timeline.js` (D5)
A single optional object, read only if a host sets it: `window.ME_TL = { sync(state), inline(), place(detail, mode), axis(state) }`.
- `sync(state)` called at the start of `popstate` and before `reveal()`/opener focus: the host selects the tile for that state synchronously (F4).
- `inline()` consulted in `applyMode()`: true → class `tlinline`, `role=region`, no inert, no lock; `place(detail, mode)` called before inert is computed, so the sheet is back under `<body>` before phone mode (F3).
- `axis(state)` called when the axis turns on or off, with the released reason string.
- `timeline.js` exposes `MeTimeline.reapply()` (= `applyMode`) for the host's start, when a direct link already opened an entry.
- Without `ME_TL`, every path is the released one (acceptance K13 compares `?design=full` with released behaviour).

### 7.4 Loading and lifecycle
- Bootstrap: unless `design=full`, load `timeline-tiles.css` (SRI) then `timeline-tiles.js` (SRI); either failing calls the fallback.
- Host start: after `DOMContentLoaded` (by then `timeline.js` has run and created `#detail`); never waits for the catalogue (axis state arrives through `axis()`, or is read once from `#axis-wrap.on` / `#axis-off`).
- No new request, timer, observer or retained object beyond the host's DOM and listeners; `timeline.js`'s ResizeObserver already redraws the explorer when the viewer's width changes.
- Memory: DOM only. A bounded check at preview records request counts and DOM node counts on open, tile cycle ×2, entry open/close ×2 (no canvas or texture involved, so no heap study is proposed).

### 7.5 Budgets (D7)
| Item | Measured analogues | Estimate | Proposed cap |
|---|---|---|---|
| Host JS | Sun 13,308 B (6 tiles, 3 stages); Moon 17,827 B (11 tiles); SIGNALS 30,928 B | 9,000–13,000 B (4 tiles, 1 stage, but routing, history merge and placement) | **≤ 14,000 B** |
| Host CSS | Sun 3,206 B; Moon 4,138 B; SIGNALS 8,195 B | 3,000–4,800 B (plus inline detail and phone toolbar rules) | **≤ 5,500 B** |
| `timeline.html` outside the generated region | Sun bootstrap ≈ 1,250 B | 900–1,400 B | **≤ 1,800 B** |
| `timeline.js` | Sun module changes 1,449 B (globe pausing) / ≤ 1,800 B (viewer) | 700–1,100 B | **≤ +1,200 B** |
| `style.css` | — | 0 | **+0** |
| New network on open | — | host JS + CSS only | equal to released plus host |

A readable implementation over a cap comes back to Chad as a measured revision, never by trimming explanations or wording.

### 7.6 Bounded preview sequence
1. **P1, branch preview** (on Chad's go after GPT's review and his decisions): branch `timeline-tiles-preview` from fresh main; host, bootstrap, hooks, page regeneration (`--check` with catalogue `74b1f8b1…00ca`); focused suite and breaks; layout measurements at 360, 390, 600, 720, 721, 768, 899, 900, 1024, 1199, 1200, 1440; screenshots of the §3.6 states; packet for GPT. No merge.
2. **P2, review rounds** until GPT's PASS (number of rounds follows the evidence).
3. **P3, RC**: release manifest (208 → 210 paths: 2 added, `timeline.html` and `timeline.js` changed), pinned verifier, clean-export served comparison; GPT's RC review; **Chad's Approve line** naming the RC; release, live verification, records.

## 8. Validation plan
### 8.1 Acceptance cases (focused suite, P1)
- **K1** Default open: *Mass extinctions* selected; axis on after one catalogue request; requests = released + host JS + CSS.
- **K2** Tile selection: `history.length` unchanged; `history.state` keeps every released field and gains `tile`; the window is unchanged; no request.
- **K3** Open from a mark at 1440 and 1024: released panel, heading focused; Close → mark focused; Back → same window.
- **K4** Open from a card in *Humans and human relatives*, select *What changed* while open, Back → *Humans…* shown and the card focused (`sync`); without `ME_TL` (break mode) focus falls to the mark, never to `<body>`.
- **K5** 768: inline region, no inert anywhere, no `locked`; Close → opener; resize 768 → 600 → 768 → 1024 with the entry open: one `#detail`, correct mode each time, no inert left on any `<body>` child, sheet modal at 600.
- **K6** 390: sheet modal, Tab trap, Esc, handle, Back as released.
- **K7** "Changed in revision tl-2026-11-R3" from the end-Cretaceous entry at 1440, 768 and 390: *What changed* selected before the record is revealed and focused; Back reopens the entry with focus on the link.
- **K8** Arrivals: `#e-big5-end-cretaceous`, `#f-omo-1`, `#e-pliny-ep-6-16-conv` (expander open), `#e-pliny-ep-6-16-debate`, `#changes`, `#rel-tl-2026-11-R2`, `#dated`, `#finds`, `#shelf`, `#nonsense`, no fragment: right tile, right entry/record, no added history entry.
- **K9** Revision-line *What changed*, toolbar *List* and the counts links select their tiles (one browser entry each, as released).
- **K10** Axis off for each released reason (fixture responses: 503, wrong bytes, wrong build, missing stylesheet rule, timeout): released line, all four sections stacked, tiles as jump links, no hidden entry.
- **K11** Host faults (CSS 404, SRI mismatch, script 404, thrown start): released order restored, no host node left.
- **K12** Full-page link: `href` current after tile, entry, Back, Forward and `pageshow`; query kept, `design=full` set; `?design=full` loads no host.
- **K13** `?design=full` against main: released suites' counts unchanged (below).
- **K14** Keyboard: tab order of §5; tiles focus the inspector heading; explorer keys and wheel activation unchanged; cluster lists inside the explorer at 721, 900 and 1440.
- **K15** No horizontal overflow from 360 to 1440; tile text wraps; 44 px targets; phone explorer top and tile and list positions reported.
- **K16** Requests: none on tile, pan, zoom, open or close (image on first open only).
- **Break modes** (each must fail its case): drop `tile` merge; `sync` not called; place detail in `<main>` at ≤ 720; reveal before tile selection; tile moves the window; host copies a section instead of moving it; host reorders `#axis-wrap`'s children; full-page `href` stale; axis-off shows only one section.
- **Negative control:** the suite run on an exact export of main must fail K1–K12 (no host).

### 8.2 Released suites to run on the preview (on `?design=full`, and on the viewer where they apply)
`timeline-ui`, `timeline-axis`, `timeline-travel-ui`, `timeline-changes-ui`, `timeline-story-ui`, `timeline-finds-ui`, `timeline-mixed-assets`, plus `build_timeline.py --check`. Animals suites only if a shared dependency changes (testing rule, 2 Dec): none is expected (`style.css` +0).

### 8.3 Known limits of the existing tests (reused, attributed)
- **`timeline-ui` 593/1 on main and candidate alike** in Claude's container: its no-fetch check sees the hub catalogue request (Claude, SIGNALS tiles RC, 17 Dec, `reviews/2026-12-17-signals-tiles-rc.md` §4 table; reused, not rerun here).
- **`timeline-travel-ui` runs on a generated schema-3 page, not a full R4 travel run**; the older `health-breaks` (14/19) and `firms-v2-breaks` (39/41) runners miss some breaks; **five non-browser suites cannot run in Claude's workspace** (Claude, R4 close-out §5, 25 Nov; reused).
- **Never checked by anyone:** a real phone, Safari, a screen reader, true 200 % browser zoom, a physical mouse wheel (R4 close-out §5; GPT's live smoke 25 Nov did not close them). A viewer preview would not close them either unless Chad schedules a device check (ME-014 pattern).
- **This assessment ran no suite.** Its layout numbers are fresh single runs by Claude (container Chromium, export of `d0185dfa`, fallback fonts).

## 9. Decisions for Chad (after GPT's review)
| D | Question | Options | Recommendation |
|---|---|---|---|
| **D1** | Where the tiles sit at ≥ 1200 px | (a) family rails 2 + 2; (b) one strip under the axis at every width ≥ 721, 2 × 2 on phones | **(b)**: keeps the axis ≈ 1,340 px wide at 1440 (rails ≈ 850, estimates) |
| **D2** | Which tiles | (a) four: Mass extinctions, Humans and human relatives, Dates without a year, What changed; (b) (a) plus End-Cretaceous story | **(a)** |
| **D3** | Where an entry opens above 720 px | (a) released panel at every width; (b) inline 721–1199; (c) inline 721–899, released panel ≥ 900; (d) inline 721–1199, panel ≥ 1200 | **(c)**: fixes F2 where it is worst, keeps the axis visible beside the entry where the panel leaves it room |
| **D4** | Phone order | (a) axis · tiles 2 × 2 · list · back link (tiles next to what they choose); (b) family order, tiles after the whole viewer | **(a)** |
| **D5** | Module hooks | (a) `ME_TL` hooks in `timeline.js` (≤ 1,200 B, `BUILD` bump, page region regenerated, catalogue unchanged); (b) host only, relying on listener order, accepting the K4 focus fallback | **(a)** |
| **D6** | Axis off | (a) viewer starts, all four lists stacked; (b) fall back to the full page | **(a)** |
| **D7** | Caps | host JS ≤ 14,000 B, CSS ≤ 5,500 B, `timeline.html` ≤ +1,800 B outside the generated region, `timeline.js` ≤ +1,200 B, `style.css` +0 | as stated, remeasured at preview |
| **D8** | Tiles and the window; default tile | (a) tiles never move the window; default *Mass extinctions*; (b) each tile applies a matching preset | **(a)**: the window is the reader's context and released controls already move it |
| **D9** | Phone toolbar | (a) CSS-only two rows, same controls; (b) as released (five rows) | **(a)** |
| **D10** | Full page | (a) `?design=full` is the released page, with the always-current link of §4.4 | **(a)** |

**Not decided here and not affected:** any new Timeline content, source recheck, catalogue change, Drimolen, ME-011, ME-043, Travel stages 2–3, the history concept, Unified Workspace (paused), C1.

## 10. Questions for GPT
1. Does D3(c)'s mixed rule (inline 721–899, panel ≥ 900) read as one coherent behaviour, or is (d) (inline up to 1199) the cleaner contract despite the axis scrolling away while reading?
2. Is the `ME_TL` hook set (§7.3) the right minimum for F3 and F4, and is calling `sync` inside `timeline.js`'s `popstate` acceptable under Travel rule 10?
3. Are counts-and-kinds-only tile lines (§3.1) right, or would GPT accept any date wording on a tile (for example the shelf's "year unstated" is kept because it qualifies, not spans)?
4. Is a strip under the axis (D1(b)) still "the same visual family", given that Moon and Sun already use a strip at 900–1199 px?

## 11. Records
- **Branch** `timeline-layout-assessment` from `d0185dfa`; this file `docs/concepts/TIMELINE-LAYOUT-ASSESSMENT.md`; backlog row **ME-045** in `docs/BACKLOG.md` (selected docs-only work; no new queue); STATUS entry 19 Dec.
- **Evidence** `reviews/evidence/2026-12-19-timeline-layout-assessment/`:
  - released page: `released-{390,768,1024,1440}-initial.png`, `released-{390,768,1024,1440}-entry-open.png`, `released-{768,1440}-open-from-mark.png`, `released-layout.json`, `released-axis-widths.json`; scripts `measure.cjs`, `measure2.cjs` (static server on an export, hub route answered from the committed R4 bytes, everything else blocked);
  - **mockups** `mockups/` (static annotated HTML and PNG, generator `mock.cjs`; schematic, system fonts, released wording and dates; not the page):
    - `D1-1440-initial` (recommended B), `D1A-1440-rails` (option A for comparison), `D2-1440-entry-open`, `D3-1440-evidence`;
    - `T1-1024-initial`, `T2-1024-entry-open` (panel ≥ 900), `T3-768-initial`, `T4-768-entry-open` (inline 721–899);
    - `P0-600-initial`, `P1-390-initial`, `P2-390-entry-open` (sheet), `P3-390-evidence`, `P4-360-initial`.
- **Served comparison:** 0 served paths changed (clean-export `--check` against the 208-path manifest, recorded in STATUS).
- C1, Unified Workspace and `sun-isois-proto` untouched. No hub, Worker, catalogue, R2 or setting change.
