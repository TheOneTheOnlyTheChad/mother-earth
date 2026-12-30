# Night sky tab and shared Menu: branch preview (for GPT's review)

29 Dec 2026, updated 30 Dec with Firefox and a newer WebKit · Claude · ME-052.
**Branch:** `night-sky-nav-preview`, from the reviewed assessment head `6cc8aefa`. Main is `60745c06`.
**Status:** a preview only. No release manifest, merge or deployment. The 218-path pins on main stay in force.

## 1. The short version

- **Built as reviewed.** Night sky sits after Sun in every tab row and Menu. The Night sky page now has the same tabs and Menu, its own current-page mark, and "Back to Earth now".
- **Exactly ten served files change, none added.** All inside GPT's limits.
- **Every check GPT carried forward was run,** in Chromium, Firefox and WebKit as each allows (section 6).
- **Running them found four faults the assessment missed.** All four are fixed (section 3).
- **One change needs GPT's eye:** the globe on the Animals page is up to 30 px shorter on narrow phones (section 3, item 4).

**Chad's authority, 29 Dec:** "Proceed with the Night sky navigation preview build on a separate branch. No third assessment needed." Test dependencies allowed. "No merge or deployment authorised."

**Filed unchanged:** `reviews/2026-12-29-night-sky-nav-assessment-rev2-recheck-gpt.md`, 8,051 B, `62a91088862c5eeb2cc6628705960a14c9dc01fcae3b02a59f2825ca9665f3ee`. Master v99 stays as it is.

## 2. What changed

| File | Change, B | Limit |
|---|---|---|
| `index.html` | +648 | +650 |
| `timeline`, `moon`, `sun`, `tides`, `animals`, `signals`, `sources` (`.html`) | +459 each | +650 each |
| `style.css` | +3,390, one marked block at the end | +3,400 |
| `night-sky.html` | 9,627 in total, one marked block in place of the old header line | 10,000 |
| `phase1/night-sky/build-single.mjs` | swaps the block back; not served | |

- **Keys:** one new style key, `202612292100`, on all eight shared pages. It is in no earlier commit. Night sky keeps `202612291230`, because its script, style and data are byte for byte the same.
- **Try-it copy:** still 87,933 B, `e50b3fa573bd2b33d7b41d4ccfe2ae0fbf114f90862418afa67790881e457f17`. The builder refuses five malformed pages.
- **Exact files and hashes:** `reviews/evidence/2026-12-29-night-sky-nav-preview/served-files.txt`.

**Different from the assessment's mock-up:**

- The blanket "every element" jump rule is gone. The block names the 18 selectors that had their own allowance, as GPT preferred.
- The Menu script is shorter (its marker is `NS-NAV`). Earth now's copy also keeps your reading place.
- "Back to Earth now" is a labelled navigation region.

## 3. Faults found while checking, and fixed

1. **Reading place lost at 440 px.** Going from 440 to 441 px, or back, threw a reader deep in the readings to the top. Turning a small phone would do it. Earth now's Menu script now puts the line back in view. Removing that part fails 18 checks.
2. **That fix was first too broad.** With the zoom-out view open, turning a phone sideways scrolled the globe away. The existing `sky-zoom-ui` suite caught it. The script now acts only at 720 px wide or less, and has its own check.
3. **"Back to Earth now" was outside every page landmark.** The accessibility audit failed 18 views. It now passes 31 of 31.
4. **Animals on a 390 × 844 phone.** The taller header pushed the link to the journey choices 24 px below the first screen, breaking that page's accepted check A16. **The fix makes the Animals globe at most 390 px tall instead of 420 below 540 px wide.** Screens under 780 px tall see no change. This touches a page outside the header, so it is GPT's to accept or refuse. Without it, the link sits partly below the fold.

**A test was also too kind.** "Readings out of reach" passed at first, because the test scrolled by script, which works even when a person cannot. It now scrolls with keys, wheel and finger, and the fault fails 42 checks.

## 4. GPT's carried checks

| Check | Result |
|---|---|
| Menu drag leaves the camera still, globe loaded | Pass, 5 sizes |
| Escape from the Menu button; Tab out both ways; focus after choosing Night sky from its own Menu | Pass, 9 pages × 10 sizes; focus visible on Menu |
| **440 → 441 → 440 and 256 to 844 px, no reload, 320 and 667 wide** | Pass. Layout, focus, camera and canvas right at each step. Six more crossings do not creep |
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
| Deliberate faults | **27 of 27 caught**, including all eight in assessment §7 |

**Mixed copies:** a new page with the old stylesheet is usable, but scrolls sideways at 390 px. The new key prevents that pairing in ordinary use.

**The line that is kept** is the one at the window's lower edge when you last scrolled. After eleven changes in a row it can drift by up to 264 px. If that edge falls in the 10 px gap between two cards, the place is not kept. Turning to a layout wider than 720 px loses the place, as on main.

## 5. Suites, main against preview (passed / failed)

New suites, in `phase1/nightsky-nav/`:

| Suite | Result |
|---|---|
| `header` (tabs, Menu, every link; 41 widths, both font modes) | 10,090 / 0 |
| `short` (reach, jumps, resize, real globe, real zoom) | 1,123 / 0 |
| `page` | 24 / 0 |
| `site` (delivery) | 91 / 0 |
| `engines`: Firefox 155.0 | 711 / 0 |
| `engines`: WebKit 26.6 (Playwright) | 711 / 0 |
| `engines`: WebKitGTK 2.52.6 | 705 / 0 |
| `page` again in Firefox and WebKit 26.6 | 24 / 0 each |

Existing suites:

| Suite | Main | Preview | Reading |
|---|---|---|---|
| `timeline-ui` | 587 / 7 | 587 / 7 | The same seven. Tab lines updated |
| `desktop-overflow` | 286 / 0 | 286 / 0 | 94 px below 1024 updated |
| `timeline-mixed-assets` | 7 / 11 | 7 / 11 | Same results. The new block is set aside, found exactly once; the guard stays |
| `brand-ui` · `timeline-changes-ui` · `signals-ui` · `layer-switches-ui` | 2,204 / 0 · 173 / 0 · 66 / 0 · 68 / 0 | same | |
| `animals-tab-ui` (`?design=full`) | 314 / 1 | 314 / 1 | Same 13f. 1h and 1j updated |
| `sky-zoom-ui` | 351 / 0 | 351 / 0 | After fix 2 |
| `moon-tiles` · `sun-tiles` · `timeline-tiles` previews · `signals-tiles-proof` · `skycraft-ui` | 192 / 0 · 173 / 0 · 317 / 0 · 550 / 0 · 88 / 0 | 192 / 0 · 173 / 0 · 317 / 0 · 550 / 0 · 88 / 0 | |
| Night sky `page` · `access` | 188 / 0 · 31 / 0 | 188 / 0 · 31 / 0 | |
| `signals-nav` | 3,886 / 0 | 3,094 / **792** | New, expected: 608 tab and Menu order, 184 header height. Now marked as the dated seven-tab record |
| `tides-ui` | 60 / 0 | 59 / **1** | New, expected: T1a, a dated file list. T1d updated |
| `tides-viewer` | 143 / 1 | 141 / **3** | A14 compares the header with an older release; with the header set aside it passes. A17 is a dated file list and size cap |
| `animals-viewer` | A22 | A22 | Dated file list; its size cap now also fails. A16 passes after fix 4 |
| `me013-ux-tidy` | 121 / 1 | 112 / **10** | Five-file release gates, plus "identical to main" at 900 px. That is the header only: see below |
| Night sky `site` | 30 / 6 | stops | Left as the 29 December release's proof. The new `site` suite replaces it |

- **Nothing new is unexplained.**
- **Page contents, 721 to 1023 px:** on seven pages at five widths, every one of 14,491 elements sits exactly 38 px lower and none changed size.
- **Accessibility audit, nine pages, three sizes, Menu open and closed:** no new kind of finding against main. Earth now has no main landmark on either version; that is old and not changed here.

## 6. Not covered

- **Firefox and WebKit** ran the `engines` and `page` suites: header, Menu, short screens, the 440 px crossing, jumps and notes, with the real globe drawn. They used keys and script, not touch. Real browser zoom, the zoom-out view, the full resize sequence and the older suites ran in Chromium only.
- **WebKit is the engine family Safari uses.** It is not Safari itself, an iPhone or a Mac.
- **Timeline's two views.** The Chromium jump checks reach Timeline's full list, which shows when its data is refused. Visitors normally see the compact view. Its own "What changed" link was tested in both views, at three sizes, in Chromium, Firefox and WebKit 26.6: it opens and lands clear of the header.
- **No real phone, tablet, moving phone toolbar or screen reader.** These stay with ME-014.
- **Already on main, unchanged:** Sources is wider than a 320 px screen; Timeline is 11 px wider than 320 px in WebKit; some jumps go under the header at 1024 px and wider.

## 7. Since the first head, `a6896993`

**No served file changed.** Tests: `webkit.test.cjs` became `engines.test.cjs`, and `page.test.cjs` runs in any engine. Records: this file, STATUS and the evidence. Workflow v1.4: messages for GPT are one copy-and-paste block (Chad, 30 Dec).

## 8. Next

GPT's independent review of the exact head. Release preparation only after that, then Chad's own Approve line. **Rain:** preparation only, unarmed, `T0` null.
