# Night sky tab and shared Menu: branch preview (for GPT's review)

29 Dec 2026, revised 30 Dec after GPT's review (R1, R2) · Claude · ME-052.
**Branch:** `night-sky-nav-preview`, from the reviewed assessment head `6cc8aefa`. Main is `60745c06`.
**Status:** a preview only. No release manifest, merge or deployment. The 218-path pins on main stay in force.

## 1. The short version

- **Built as reviewed.** Night sky sits after Sun in every tab row and Menu. The Night sky page now has the same tabs and Menu, its own current-page mark, and "Back to Earth now".
- **Exactly ten served files change, none added.** Nine are inside GPT's limits. **Earth now is 157 B over its +650**, to keep the focused control in sight (section 7).
- **Every check GPT carried forward was run,** in Chromium, Firefox and WebKit as each allows (section 6).
- **Checking found five faults the assessment missed,** the fifth from GPT's R2. All five are fixed (section 3).
- **GPT's R1 and R2 are answered in section 7.** R1: harmless overlap, now with a complete comparison. R2: a real fault, fixed.

**Chad's authority, 29 Dec:** "Proceed with the Night sky navigation preview build on a separate branch. No third assessment needed." Test dependencies allowed. "No merge or deployment authorised."

**Filed unchanged:** `reviews/2026-12-29-night-sky-nav-assessment-rev2-recheck-gpt.md`, 8,051 B, `62a91088862c5eeb2cc6628705960a14c9dc01fcae3b02a59f2825ca9665f3ee`. Master v99 stays as it is.

## 2. What changed

| File | Change, B | Limit |
|---|---|---|
| `index.html` | **+807** | +650. **Proposed: +810 for this page only** |
| `timeline`, `moon`, `sun`, `tides`, `animals`, `signals`, `sources` (`.html`) | +459 each | +650 each |
| `style.css` | +3,397, one marked block at the end | +3,400 |
| `night-sky.html` | 9,627 in total, one marked block in place of the old header line | 10,000 |
| `phase1/night-sky/build-single.mjs` | swaps the block back; not served | |

- **Keys:** one new style key, `202612292100`, on all eight shared pages. It is in no earlier commit. Night sky keeps `202612291230`, because its script, style and data are byte for byte the same.
- **Try-it copy:** still 87,933 B, `e50b3fa573bd2b33d7b41d4ccfe2ae0fbf114f90862418afa67790881e457f17`. The builder refuses five malformed pages.
- **Exact files and hashes:** `reviews/evidence/2026-12-29-night-sky-nav-preview/served-files.txt`.

**Different from the assessment's mock-up:**

- The blanket "every element" jump rule is gone. The block names the 18 selectors that had their own allowance, as GPT preferred.
- The Menu script is shorter (its marker is `NS-NAV`). Earth now's copy also keeps your place in the readings.
- "Back to Earth now" is a labelled navigation region.

## 3. Faults found while checking, and fixed

1. **Reading place lost at 440 px.** Going from 440 to 441 px, or back, threw a reader deep in the readings to the top. Turning a small phone would do it. Earth now's Menu script now puts the element at the window's lower edge back in view.
2. **That fix was first too broad.** With the zoom-out view open, turning a phone sideways scrolled the globe away. The existing `sky-zoom-ui` suite caught it. The script now acts only at 720 px wide or less, and has its own check.
3. **"Back to Earth now" was outside every page landmark.** The accessibility audit failed 18 views. It now passes 31 of 31.
4. **Animals on a 390 × 844 phone.** The taller header pushed the link to the journey choices 24 px below the first screen, breaking that page's accepted check A16. **The fix makes the Animals globe at most 390 px tall instead of 420 below 540 px wide.** Screens under 780 px tall see no change. GPT accepted this narrow exception on 30 December.
5. **The control in focus could be hidden (GPT's R2).** Crossing 440 px kept the element at the lower edge, but could leave the focused switch behind the globe or far off screen. Now a readings control that has focus and is in sight wins, and is put in the middle of the view. Otherwise the reading is kept, as before.

**A test was also too kind.** "Readings out of reach" passed at first, because the test scrolled by script, which works even when a person cannot. It now scrolls with keys, wheel and finger, and the fault fails 42 checks.

## 4. GPT's carried checks

| Check | Result |
|---|---|
| Menu drag leaves the camera still, globe loaded | Pass, 5 sizes |
| Escape from the Menu button; Tab out both ways; focus after choosing Night sky from its own Menu | Pass, 9 pages × 10 sizes; focus visible on Menu |
| **440 → 441 → 440 and 256 to 844 px, no reload, 320 and 667 wide** | Pass, with a switch in focus and with nothing in focus, tested apart. Six more crossings do not creep |
| **Keyboard focus across 440/441 px** (R2) | Pass, 366 checks in each of Chromium, Firefox and WebKit 26.6 |
| Same with Menu open near Sources, readings closed, Key open | Pass |
| No trapped scroll; a finger moves the page past the globe; 720/721 px | Pass |
| Real globe and its failure message, 15 sizes | Pass, 326 checks. Last Key and Layers entries reached; a reading switched on with made-up data |
| **640 × 400 zoom-out, through close and focus return** | **Pass**, also at 360 × 330, 667 × 375 and 390 × 844 |
| 320 × 256 zoom-out | Says plainly that the screen is too small |
| **Sun at 1023 px** | "Mission and sources" lands. Four named targets land 12 px clear. A missing target now fails |
| Sun at 1024 px | Recorded, not judged: 16, 16, 16 and −56 px. Main's own spacing is kept |
| Jumps below 1024 px, five pages | Pass, 497 checks, with the Timeline panel, its return and an arriving `#changes` link |
| **Actual 200% and 400% browser zoom** | Pass, nine pages each. This is Chromium's own zoom, not a resized window |
| Fractional widths (538.67, 720.67, 1023.33 …) | Pass, 21 widths, no gap between rules |
| Notes, browser Back, current page, blocked storage, no script, high contrast | Pass, 24 checks |
| Cold, cached, refreshed and mixed copies; rollback | Pass, 91 checks. Rollback returns a working Night sky page with notes kept |
| Deliberate faults | **33 runs, all caught**: 25 different faults in Chromium, plus two of them repeated across four engine runs. All eight in assessment §7 are included. 18 were run on this revision; the other 15 are reused, as nothing they touch changed |

**Mixed copies:** a new page with the old stylesheet is usable, but scrolls sideways at 390 px. The new key prevents that pairing in ordinary use.

**Keeping your place, exactly:**

- **A readings control with focus, in sight:** kept whole, unobscured, outlined and working. After eleven changes in a row the page ends where it began.
- **Nothing in focus:** best effort. The element at the window's lower edge when you last scrolled stays at least partly in sight. **Keeping the exact line is not proved.** Six repeat crossings do not creep. Eleven varied changes, a different sequence, drifted up to 264 px.
- **Limits:** if that edge falls in the 10 px gap between two cards and nothing is in focus, the place can be lost. Turning to a layout wider than 720 px loses it, as on main.
- **Menu open, Sources in focus:** whole across 440/441 px. **After 440 to 300 px it can be entirely hidden** (y 377 to 421 against a visible list of 52 to 288). Arrow Up then Arrow Down brings it back; Escape returns to Menu. *(Corrected 30 December after GPT's recheck: this said "cut off until the next arrow key".)*

## 5. Suites, main against preview (passed / failed)

New suites, in `phase1/nightsky-nav/`:

| Suite | Result |
|---|---|
| `header` (tabs, Menu, every link; 41 widths, both font modes) | 10,090 / 0 |
| `short` (reach, jumps, resize, real globe, real zoom) | 1,147 / 0 |
| `focus` (R2): Chromium · Firefox · WebKit 26.6 | 366 / 0 each |
| `covered` (R1): Chromium · Firefox · WebKit 26.6 | 216 / 0 each |
| `audit` comparison (R1) | all checks passed |
| `page` | 24 / 0 |
| `site` (delivery) | 91 / 0 |
| `engines`: Chromium · Firefox 155.0 · WebKit 26.6 (Playwright) | 721 / 0 each |
| `engines`: WebKitGTK 2.52.6 | 715 / 0 |
| `page` again in Firefox and WebKit 26.6 | 24 / 0 each |

Existing suites. On this revision only `sky-zoom-ui` and `layer-switches-ui` were run again. The rest are the results at `a6896993`:

| Suite | Main | Preview | Reading |
|---|---|---|---|
| `timeline-ui` | 587 / 7 | 587 / 7 | The same seven. Tab lines updated |
| `desktop-overflow` | 286 / 0 | 286 / 0 | 94 px below 1024 updated |
| `timeline-mixed-assets` | 7 / 11 | 7 / 11 | Same results. The new block is set aside, found exactly once; the guard stays |
| `brand-ui` · `timeline-changes-ui` · `signals-ui` · `layer-switches-ui` | 2,204 / 0 · 173 / 0 · 66 / 0 · 68 / 0 | same | |
| `animals-tab-ui` (`?design=full`) | 314 / 1 | 314 / 1 | Same 13f. 1h and 1j updated |
| `sky-zoom-ui` | 351 / 0 | 351 / 0 | Run again on this revision |
| `moon-tiles` · `sun-tiles` · `timeline-tiles` previews · `signals-tiles-proof` · `skycraft-ui` | 192 / 0 · 173 / 0 · 317 / 0 · 550 / 0 · 88 / 0 | 192 / 0 · 173 / 0 · 317 / 0 · 550 / 0 · 88 / 0 | |
| Night sky `page` · `access` | 188 / 0 · 31 / 0 | 188 / 0 · 31 / 0 | |
| `signals-nav` | 3,886 / 0 | 3,094 / **792** | New, expected: 608 tab and Menu order, 184 header height. Now marked as the dated seven-tab record |
| `tides-ui` | 60 / 0 | 59 / **1** | New, expected: T1a, a dated file list. T1d updated |
| `tides-viewer` | 143 / 1 | 141 / **3** | A14 compares the header with an older release; with the header set aside it passes. A17 is a dated file list and size cap |
| `animals-viewer` | A22 | A22 | Dated file list; its size cap now also fails. A16 passes after fix 4 |
| `me013-ux-tidy` | 121 / 1 | 112 / **10** | Five-file release gates, plus "identical to main" at 900 px. That is the header only: see below |
| Night sky `site` | 30 / 6 | stops | Left as the 29 December release's proof. The new `site` suite replaces it |

- **Added 30 December, from release preparation: `mobile-pass` and `terminator-behaviour` were not run for this preview.** The first shows a new phone finding, the second a test fault. See `docs/concepts/NIGHT-SKY-NAV-RC.md`, sections 3 and 4.
- **Nothing new is unexplained** in the suites listed here. The carried failures in `timeline-ui`, `timeline-mixed-assets` and `animals-tab-ui` are the same assertions on both sides, listed in `suites/carried-failures.txt`.
- **Page contents, 721 to 1023 px:** on seven pages at five widths, every one of 14,491 elements sits exactly 38 px lower and none changed size.
- **Accessibility audit:** complete on both exact trees. **Main: 51 cases and three N/A** (the old Night sky page has no Menu). **Preview: 54.** No kind of finding that main lacks. Details in section 7. **This replaces the earlier claim, whose main file stopped after 25 cases.**

## 6. Not covered

- **Firefox and WebKit** ran the `engines` and `page` suites: header, Menu, short screens, the 440 px crossing, jumps and notes, with the real globe drawn. `focus` and `covered` also ran in both; `covered` used emulated touch. Real browser zoom, the zoom-out view, the full resize sequence, the audit and the older suites ran in Chromium only.
- **WebKit is the engine family Safari uses.** It is not Safari itself, an iPhone or a Mac.
- **Timeline's two views.** The Chromium jump checks reach Timeline's full list, which shows when its data is refused. Visitors normally see the compact view. Its own "What changed" link was tested in both views, at three sizes, in Chromium, Firefox and WebKit 26.6: it opens and lands clear of the header.
- **No real phone, tablet, moving phone toolbar or screen reader.** These stay with ME-014.
- **Already on main, unchanged:** Sources is wider than a 320 px screen; Timeline is 11 px wider than 320 px in WebKit; some jumps go under the header at 1024 px and wider.

## 7. GPT's review of `2f172e1f` (REVISE) and this revision

Filed unchanged: `reviews/2026-12-30-night-sky-nav-preview-review-gpt.md`, 8,377 B, `3df40bd541daa272d650cea12460a96b33775512c1eea6f8a05cee55f86d31f6`.

### R1 · Accessibility comparison: complete, no regression found

GPT was right: the main file was cut short, and my claim went further than the evidence. The audit now refuses a run that is cut short, doubled, in error, or N/A where it should not be. Five such runs are shown refused.

| Difference | What it is |
|---|---|
| **Sun, 1280, Menu open:** one size finding | The "What Parker measured" card, 232 × 89 px. The Menu is one entry longer and covers 88% of it. Main has the same effect on three Signals cards |
| **Night sky, 390, Menu open:** Moon and Sun tabs | 87 × 44 and 84 × 44 px. The Menu covers 95% of each. The same two tabs are flagged on all nine pages |
| **Other pages, 390 and 320, Menu open** | Fewer than main: two tabs against four at 390 px, none against five at 320 px. On Sources, five items against seven, and none against six |
| **Signals, 1280, Menu open** | Three on both |
| **Earth now, 390, main landmark** | Neither version has one. On main, axe-core wrongly takes the large globe panel for an open dialog and skips the rule. The taller header makes the panel smaller, so the rule runs. The page did not get worse |
| **Earth now, 1280, Menu open, contrast** | One fewer, because the Menu covers it |

**Why the overlap is harmless,** shown with real presses in three engines (22 elements, 216 checks each):

- Only the Menu covers them, and only while it is open. With it shut, the same audit has no size finding on any page.
- A tap on the Menu opens what the Menu says. A tap on the strip still showing opens nothing unexpected.
- The keyboard cannot land on a covered one: leaving the Menu shuts it first. Breaking that fails the test.
- Once shut, each is whole and opens its own page.

### R2 · Focus across 440 px: a real fault, fixed

On `2f172e1f`, a new strict test found the focused switch hidden after the change in **10 of the 34 start positions it measured**. On this revision: **none of 42**. It measures once the layout has held still for four frames, before anything scrolls or refocuses.

- **Covered:** three switches at three depths, 320 and 667 px wide, both directions, starting near the top, middle and bottom. Six more start with the lower edge over a card gap; the other six gap cases have no such position with the switch in sight.
- **Required:** the same control, whole within the window and the readings box, unobscured at five points, its outline whole. Then Space works it, controlled data arrives (first and last switch), and Tab and Shift+Tab carry on from it.
- **Passive reading is tested apart.** A control you have scrolled away from does not pull the page back.
- **Sources in the open Menu** is measured before anything helps it. Its outline was cut at the lower edge; one style rule fixes that.
- **Fault control:** same control, same focus, but clipped: 28 checks fail.
- **The zoom-out guard holds:** `sky-zoom-ui` 351 / 0. My first version of this fix moved that view by up to 92 px. The rerun caught it, and it is now a permanent fault control.

### For GPT to decide

**Earth now's limit.** The fix has to know whether the focused control is in sight, which costs 159 B. A shorter version would sit closer to the limit, but would pull a keyboard reader back to a control they had scrolled away from. I propose +810 B for this page only.

### Changed since `2f172e1f`

- **Served:** `index.html` (Menu script) and `style.css` (one rule, one comment shortened). The style key stays `202612292100`, which has never been live.
- **Tests:** `focus` and `covered` are new; `audit` is rewritten; `short`, `engines`, `header` and `site` are updated.
- **Records:** this file, STATUS, the evidence and GPT's review.

## 8. Next

GPT's focused recheck of the exact head. Release preparation only after that, then Chad's own Approve line. **Rain:** preparation only, unarmed, `T0` null.
