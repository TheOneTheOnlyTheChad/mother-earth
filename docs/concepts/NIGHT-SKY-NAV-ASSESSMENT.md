# Night sky tab and shared Menu: assessment (ME-052)

**Rev 2, 29 December 2026 · Claude · docs only, for GPT's focused recheck.** Nothing is built and no site file has changed. Base: main `60745c06ae68fbe1d6884fd1579fec408b9bc54d`. Rev 1 is `8d259475`; GPT's review of it is `reviews/2026-12-29-night-sky-nav-assessment-review-gpt.md` (REVISE: R1, R2, R3). Chad agrees with GPT's views on D1 to D6.

## 1. The short version

**The eight tabs and their order stay as in rev 1.** Night sky goes after Sun in the tabs and the Menu on every page: Earth now · Timeline · Moon · Sun · **Night sky** · Tides · Animals · Signals.

| Screen width | Tabs | Header height |
|---|---|---|
| Up to 539 px | Two rows of four, 13 px | 94 → 140 px |
| 540 to 1023 px | One full-width row, 13 to 14 px, 44 px tall | 94 px (was 56 from 721 px) |
| 1024 px and up | One row beside the title, same label sizes | 56 px, same |

**Rev 2 adds four things:**

1. **The open Menu scrolls** when the screen is too short for it, and closes when you leave it with the keyboard.
2. **Earth now becomes an ordinary scrolling page** on screens that are both narrow and short, so a whole reading can be seen.
3. **Sticky headers scroll away on short screens,** and jumps stop below the header on all phones and tablets.
4. **A corrected test list,** based on running the real suites against the mock-up.

**Three of these faults are on the live site today,** and the taller header would have made them worse:

- On short screens the last Menu item, Sources & Details, cannot be reached by touch.
- On phones, jumping to a heading on Timeline, Sun or Signals leaves it 22 px under the header. On Tides, and one Moon heading, it is fully hidden.
- At 320 × 256 the Layers button covers the Readings handle.

Pictures: `1-phone.png` to `4-desktop-1366.png` from rev 1 still show the ordinary layout. New in `rev2/`: `5-short-screens.png` (top row, 320 × 256: today, then rev 2 at the top and at a reading; bottom row, 667 × 375: today, then rev 2) and `6-high-contrast.png`.

## 2. R1: the open Menu

**Fix.** The list gets a maximum height of the window less 64 px and the phone's safe area, scrolls inside itself, and does not pass its scrolling to the page. Its top sits 52 to 56 px down, so it always ends inside the window. The height follows the browser's changing toolbar where the browser supports that.

A short script, the same on the eight shared pages, closes the Menu when keyboard focus leaves it and makes Escape work from the Menu button as well as the list. Night sky's own header has the same behaviour built in.

**Tested open, on nine pages at ten screen shapes** (320 × 256, 360 × 330, 640 × 400, 667 × 375, 700 × 440, 844 × 390, 1366 × 400, 390 × 844, 768 × 1024, 1366 × 768), with emulated touch:

| Check | Today, short screens | Rev 1, short screens | Rev 2, all ten |
|---|---|---|---|
| Last item reached by touch | 0 to 2 of 8 pages (8 of 8 at 700 × 440) | 0 to 3 of 9 | **9 of 9** |
| Arrow keys show the last item | 3 of 8 (8 of 8 at 700 × 440) | 4 of 9 | **9 of 9** |
| Tab or Shift+Tab out closes it | 0 | 0 | **9 of 9** |
| Page and globe do not take the drag | 0 or 1 of 8 (8 of 8 at 700 × 440) | 0 or 1 of 9 | **9 of 9** |
| Escape, outside click, Sources and back | mostly | mostly | **9 of 9** |

Rev 2 passed all 900 checks. The same test fails on today's site and on rev 1, so it does catch the fault. GPT's 700 × 440 finding is confirmed: it works today and breaks in rev 1.

## 3. R2: short screens

### Earth now

**Fix, only when the window is at most 720 px wide and 440 px high.** The page scrolls, the header goes with it, the globe is the window height less 60 px (never under 200 px), and the readings follow in full. The 60 px leaves a strip to scroll past the globe. Everywhere else the layout is as in rev 1.

**Why 440 px:** the largest common phone on its side is about 430 px high, and the smallest common phone upright is about 450 px or more. Those sizes are from general knowledge, not measured here.

| Window | First reading visible at once: today | Rev 1 | Rev 2 | Globe height: today | Rev 1 | Rev 2, real globe |
|---|---|---|---|---|---|---|
| 320 × 256 | 34 of 222 px | 30 | **all** | 78 px | 56 | **200** |
| 360 × 330 | 73 of 222 | 49 | **all** | 113 | 91 | **270** |
| 640 × 400 | 109 of 206 | 109 | **all** | 147 | 147 | 340 (by rule) |
| 667 × 375 | 96 of 206 | 96 | **all** | 135 | 135 | **315** |
| 700 × 440 | 130 of 206 | 130 | **all** | 166 | 166 | 380 (by rule) |
| 320 × 440, at the limit | 130 of 222 | 106 | **all** | 166 | 144 | 380 (by rule) |
| 320 × 441, just above | 130 of 222 | 107 | 107, scrolls inside its box | 167 | 144 | 144 |

Rev 1's figure of 30 px at 320 × 256 was the box including its padding. GPT's 11 px is right: only 10 px of that box is inside the window.

**In rev 2, at every short size tested:** a reading's switch can be tapped; the sheet opens and closes; Key and Layers open and their last entries can be reached; the tabs and Menu are there at the top; and none of the first 45 keyboard stops is hidden. This holds with the "globe needs 3-D graphics" message too, which today spills over the Readings handle.

**With the real globe,** on the live page in the built-in browser, with trial styles in that tab only:

- At 320 × 256 the globe draws at 320 × 200 and turns when dragged. Key and Layers open.
- The **zoom-out view** opens at 360 × 330, where today it says the screen is too small. All six controls can be reached. Closing it returns you to the same button. It also works at 667 × 375.
- At 320 × 256 it still says the screen is too small, and you keep your place.
- One run at 640 × 400 ran past the tool's time limit, so there is no zoom-out result for that size.

**Trade-off:** in this mode, switching on a layer from the readings means scrolling back up to see it. The Layers button avoids that. Tablets already work this way.

### Sticky headers

Five pages have one: **Timeline, Moon, Sun, Tides and Signals.** Two changes, both in `style.css`:

- **Up to 1023 px wide and 440 px high,** the header scrolls away. The rule is written to win over the separate Tides and Signals style sheets, so those files do not change.
- **Up to 1023 px wide at any height,** jumps and keyboard focus stop 12 px below the header. The present fixed allowance of 72 px is less than today's 94 px phone header.

| Heading after a jump, at 390 × 844 | Today | Rev 1 | Rev 2 |
|---|---|---|---|
| Timeline, Sun, Signals | 22 px under the header | 68 px under | **12 px clear** |
| Moon, Tides | 94 px under | 140 px under | **12 px clear** |

Nine sizes were tested, including 440 and 441 px high, 1023 and 1024 px wide. Rev 2 is 12 px clear at every size below 1024 px, and no keyboard stop is hidden there. At 1024 px and up nothing changes, so Moon and Tides keep a 56 px overlap that exists today. It is recorded, not fixed.

**Signals:** the subject bar lands 34 to 62 px below the header, as today. After opening the satellite picture, the whole picture is visible at all seven sizes tested. `signals-tiles.js` does not change.

## 4. R3: evidence corrected

**Closed header:** nine pages, 45 widths, both fonts, nothing left out: 1,620 layouts.

- **No new fault, and no label smaller than today.**
- **Faults that exist today and stay:** with the site's fonts, 3 (Sources at 320, 340 and 341 px, by 15 to 36 px). With stand-in fonts, 8 page-and-width cases (the same three, plus a clipped title at 320 px on six pages, one of them Sources again). Rev 1 said ten because its script left out Sources at 320 px.
- **Fonts were really loaded:** four faces on each shared page, none in the stand-in runs, none ever on Night sky.
- **Narrowest tab, stand-in fonts:** 67 px in the two-row range, as in rev 1, and 50 px at 540 px. With the site's fonts the narrowest anywhere is 30 px wide and 36 px tall, at 1200 px. Today's narrowest there is 32 px.
- **Promise line:** every width from 1190 to 1800 px, plus 1920 and 2560, both fonts, clock empty and running: 2,452 checks. It never disappears where it shows today. This needed tighter spacing than rev 1: 5 px each side at 1200 to 1279 and 1366 to 1699 px. Labels keep their size.
- **Fractional widths are not proved.** The test frame rounds to whole pixels. The rules leave no gap between whole widths, but real browser zoom at the breakpoints belongs to the candidate.

**Night sky page:** 14 checks passed. Four requests, none to another site. The tabs work with scripts off and with storage blocked. In high contrast only the current tab is underlined, and focus has an outline.

**Notes:** added notes survive leaving by a tab, by the Menu and by "Back to Earth now". Half-typed text comes back with the browser's Back button, but is lost if you return by a link, as today. **New:** clicking Night sky while already on it no longer reloads the page, which would have lost that text.

## 5. The test list, corrected

The real suites were run on main and on a throwaway copy with the mock-up. Figures are passed / failed.

| Suite | Main | Mock-up | What to do |
|---|---|---|---|
| `signals-nav` | 3,886 / 0 | 3,094 / 792 | Seven tabs, eight Menu items, 56 px header. Becomes the dated seven-tab record. `nightsky-nav` replaces it |
| `timeline-ui` | 587 / 7 | 575 / 19 | 12 new, all tab and Menu order. Update those lines. The 7 are carried |
| `desktop-overflow` | 286 / 0 | 276 / 10 | 10 new, all "header 56 px" from 721 to 901 px. Update to 94 px below 1024. **Missed in rev 1** |
| `timeline-mixed-assets` | 7 / 11 | 7 / 11 | Already failing on main. Set aside the new block, found exactly once, as for Tides and Signals. Keep its mixed-build guard and its break. Give the new block's effects their own checks |
| `brand-ui` | 2,204 / 0 | 2,204 / 0 | Keep unchanged |
| `timeline-changes-ui` | 173 / 0 | 173 / 0 | Keep unchanged |
| `signals-ui` | 66 / 0 | 66 / 0 | Keep unchanged |
| Night sky `page.test` | 188 / 0 | 188 / 0 | Keep unchanged |
| Night sky `site.test` | 30 / 6 | stops at its first check | Rewrite the scoped parts, below. Keep the old one as release proof |
| `tides-ui` | not run | not run | **T1d** seven tabs: update. **T1a** is a dated list of files allowed on the Tides branch, which omits `signals.html` and `night-sky.html`: keep as a dated record |
| `tides-nav` | not run | not run | The dated six-tab suite. Leave alone |
| `animals-tab-ui` | not run | not run | **1h** and **1j** hard-code the seven tabs: update. **13c1** (one Animals tab and Menu link on seven other pages), **13c2**, the assessment-card checks and the fault controls stay active and should pass. `RETIRED_13` stays retired: no re-pinning, reviving or waiving |
| `tides-viewer`, Night sky `access.test` | not run | not run | Run unchanged on the candidate |

**Not run here:** `tides-ui`, `tides-viewer` and `animals-tab-ui` need the globe library, and `access.test` needs the accessibility library. Neither is in this workspace. `tides-nav` was left out as history. Their rows come from reading the source.

**`site.test` rewrite:**

- Separate checks for the orbital-card link, the tab, the Menu item, the real "Back to Earth now" link and the Sources links. Breaking the orbital link alone must fail, so the new tab cannot hide it.
- **Rollback, corrected:** reverting returns seven tabs, the old Menu and **a working Night sky page** with its old header. Night sky does not disappear, and notes stay.
- **Cache keys:** one new, never-used style key on all eight shared pages. Animals has a different key today and joins the others. **Night sky's key stays the same,** because its script, style and data do not change. A check ties that key to their exact hashes.
- Cold, cached, refreshed and mixed old and new copies.

**Try-it copy:** the real builder, amended in the throwaway copy, produced **87,933 B, `e50b3fa5…7f17`**, the same as today, and refused a broken end marker.

## 6. Files and size

| File | Change | Limit in rev 1 | **Limit now** |
|---|---|---|---|
| Eight shared pages | One tab, one Menu item, new style key, the Menu script | +200 B each | **+650 B each** (measured +597) |
| `style.css` | One marked block at the end | +1,800 B | **+3,400 B** (measured +3,051) |
| `night-sky.html` | One marked block in place of the old header | 9,500 B | **10,000 B** (measured 9,580) |
| `phase1/night-sky/build-single.mjs` | Swap the block back | Not served | Not served |

**Still ten served files, none added, 218 paths.** The three limits rise because of R1 and R2. No hub, account, collector, storage or running cost.

## 7. Proof before release

1. **`nightsky-nav`**, new: eight tabs and nine Menu entries, with labels, addresses and order, on nine pages. Sources has no current tab and one current Menu item. Both sides of every breakpoint: 539/540, 720/721, 1023/1024, 1199/1200, 1279/1280, 1365/1366, 1699/1700 wide, 440/441 high.
2. **The Menu, short-screen, jump and Night sky checks above,** as permanent tests, with the globe loaded and without.
3. **Deliberate faults that must fail:** last Menu item cut off, readings out of reach, orbital link missing, wrong current page, Menu order wrong, one page missed, header block removed, Try-it swap broken.
4. **Real browser zoom** at 200% and 400%, kept separate from resized windows.
5. **Accessibility:** skip link first, automated audit, visible focus, high contrast.
6. **Night sky unchanged:** script, style and data hashes, notes, export, reopen, four requests.
7. **Firefox and WebKit** for the header, Menu and short-screen layout.
8. **Release:** 218-path manifest, unchanged live verifier, short live pass, rollback on Chad's separate line.

Failures are reported in three groups: already on main, new and expected, new and unexpected.

**Needed for the candidate:** the globe library (`globe.gl` 2.45.0, already used by the site) and `axe-core` in the test workspace, plus Firefox and WebKit test browsers. Installing them needs Chad's approval.

## 8. Decisions, as agreed

| | Agreed | In rev 2 |
|---|---|---|
| **D1** | The layout, subject to R1 and R2 | Sections 2 and 3 |
| **D2** | Night sky keeps its own fonts, header block and Back link | Unchanged |
| **D3** | Tighter tab spacing, same label sizes | Now also 1200 to 1279 and up to 1699 px |
| **D4** | Fix short screens properly, all sticky pages included | Section 3. The limit is 440 px high |
| **D5** | No autosave. Do not lose work by reloading the current page | Done in the mock-up. The Add and Keep it wording is unchanged and stays for a later Night sky change |
| **D6** | Decide a ninth subject's place when one is selected | Unchanged |

## 9. Risks and limits

- **The browser's toolbar** can change the window height while scrolling. If that crosses 440 px, the layout would switch. The limit was chosen to avoid common sizes, but real phones have not been checked.
- **Everything here is desktop Chromium,** with emulated touch and resized windows. No real phone, Safari, Firefox, screen reader or true zoom. Those stay under ME-014 except where section 7 brings them forward.
- **The jump fix reaches ordinary phones and tablets,** not only short ones. It is included because the taller header would otherwise hide headings completely.
- **Other branches:** `earth-from-space-rc` and `widths-preview-rc` change the same header or style sheet and will need reconciling if resumed.
- **Assessment only.** No preview, candidate, merge or deployment. **Rain (ME-002): preparation only, unarmed, `T0` null; no readiness checks or tests.** ME-017 is private and unapplied.
