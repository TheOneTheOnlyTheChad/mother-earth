# Mother Earth logo and favicon: branch preview (`brand-ui`), for GPT's review

3 Dec 2026, Claude. Times are UTC clock readings (SAST = UTC + 2). **Preview only: no merge, no deployment, no hub change.** Production needs Chad's own Approve line naming a release candidate.

## 0. Bottom line

- **What changes:**
  - The Day and night mark sits beside the existing "Mother Earth" heading on all eight pages.
  - All eight pages link a favicon (ICO and SVG) and an Apple touch icon.
  - The heading text and typography are unchanged.
- **Results** (proportionate checks, per Chad's go):

| Check | Result |
|---|---|
| Header suite `phase1/signals-nav.test.cjs`, branch | 3,886 passed, 0 failed |
| Header suite, main `0172b2d` (same container, same fonts) | 3,886 passed, 0 failed |
| `phase1/desktop-overflow.test.cjs`, branch and main | 286 passed, 0 failed each |
| New suite `phase1/brand-ui.test.cjs` | 1,924 passed, 0 failed |
| Its four deliberate breaks | each fails (32, 32, 64 and 80 failures) |

- **One design decision to review (D1):** the mark is hidden at 721–960 px. There the one-row header with seven tabs has no room for it when the webfonts fail to load. With fallback fonts the Menu was pushed off screen (34 px at 721 px, 14 px at 901 px). With the real fonts it fit. Hiding the mark in that band keeps the Menu on screen on both font paths.
- **One finding carried and reported (F1):** with fallback fonts only, on the pages with a clock, the heading text clips at:
  - 320 px: 51 px clipped
  - 360 px: 11 px clipped
  - 390 px: 26 px clipped

  Main already clips it at 320 px (21 px) and 340 px (1 px). With the real fonts nothing clips at any tested width. The option, if wanted, is to hide the mark at ≤ 420 px. That would remove it from phones in all cases, so it is not done.

## 1. Commits

- Branch `brand-ui` from main `0172b2d` (records only since `6b6ec58`).
- Preview commit: **see `git log -1 brand-ui`**. This file is in that commit; the commit hash is given in the chat report and the next record.

## 2. Files

**New**

| Path | Bytes | sha256 (first 12) | Note |
|---|---|---|---|
| `assets/brand/me-mark.svg` | 450 | `52e3753e4338` | Regular mark, used in the header at 32 px |
| `assets/brand/me-mark-small.svg` | 449 | `1d33a37f5de0` | Heavier small mark: header ≤ 480 px at 24 px, and the SVG favicon |
| `assets/brand/favicon.ico` | 4,837 | `2f354bfdd049` | 16, 32, 48 |
| `assets/brand/apple-touch-icon.png` | 8,549 | `61b4974335a2` | 180 × 180, mark on `#070a0f` |
| `phase1/brand-ui.test.cjs` | 7,982 | `e61e9aefe115` | Test only; not served to visitors |
| `reviews/evidence/2026-12-03-brand-ui-preview/header-*.png` | 8 files | | Header screenshots with the real fonts: 1440, 1280 (Moon), 1024, 800 (Signals, mark hidden), 600, 390 and 320 (Earth now, Signals) |

All four assets total 14,285 B. They were made in this session from the logo kit (Mac `_brand/kit/`), with no third-party material.

**Changed** (each page: +5/−2 lines)

| Path | Bytes | sha256 (first 12) |
|---|---|---|
| `index.html` | 164,000 | `efc65dd4701c` |
| `timeline.html` | 73,914 | `47e91c5a029c` |
| `moon.html` | 42,353 | `c2bf6a7bde9b` |
| `sun.html` | 16,401 | `db1bef404701` |
| `tides.html` | 23,390 | `9b0db5565a06` |
| `animals.html` | 23,924 | `c9f6d3ec2829` |
| `sources.html` | 192,554 | `a17a43128a47` |
| `signals.html` | 19,432 | `17b0a5e48392` |
| `style.css` | 92,031 | `606d03bef105` |

`style.css` gains one block, `/* BRAND-MARK:BEGIN … END */` (+8 lines), and nothing else in it changed.

**Per page:**
1. The `style.css?v=` key moves from `202612311100` to `202612311200` (fresh cache reference).
2. Three links follow the stylesheet:
   - `<link rel="icon" href="assets/brand/favicon.ico" sizes="16x16 32x32 48x48">`
   - `<link rel="icon" href="assets/brand/me-mark-small.svg" type="image/svg+xml">`
   - `<link rel="apple-touch-icon" href="assets/brand/apple-touch-icon.png">`
3. The heading becomes `<h1><picture><source media="(max-width:480px)" srcset="assets/brand/me-mark-small.svg"><img class="brand-mark" src="assets/brand/me-mark.svg" width="32" height="32" alt=""></picture>Mother Earth</h1>`.
   - Its text still reads exactly "Mother Earth".
   - The image is decorative (`alt=""`), because the heading names the site.
   - Its dimensions are explicit, so there is no layout shift.
   - The mark sits inside the `h1`, so the header's grid areas on phones (`"t c m" / "v v v"`) are unchanged.

## 3. Sizing

| Width | Mark |
|---|---|
| > 960 px | Regular mark at 32 px, 8 px gap |
| 721–960 px | Hidden (D1) |
| 481–720 px | Regular mark at 32 px |
| ≤ 480 px | Heavier small mark at 24 px, 6 px gap |

The logo kit's README sets 32 px as the regular mark's minimum, so smaller sizes use the heavier version, as Chad asked. Subtitle, clock, tabs, Menu and the current-page marks are untouched (the suites check them).

## 4. Tests

**Run:**
- **`signals-nav`:** the existing header suite. It covers all eight pages and 34 widths (index and signals) or 14 widths (the other six), with real fonts and with fallback fonts. It checks:
  - no sideways scroll;
  - the Menu on screen and clickable;
  - seven tabs in order, every tab inside its row and unclipped, no overlap with the title, clock or Menu, tab heights;
  - header height (56 px / 94 px);
  - Menu items and current marks, the clock and its UTC label, the promise rules.

  Branch and main both had 3,886 passed. An earlier branch run with the mark hidden only at 721–900 px failed two checks: fallback, index 901 px, Menu at 915 px. That is what moved the hidden band to 960 px.
- **`desktop-overflow`:** 286 pass on the branch and on main.
- **`brand-ui` (new):** the same eight pages; 16 widths (320–1440, both sides of 480, 720, 721, 960 and 961); real and fallback fonts. It checks:
  - the asset files are served (status, bytes and sha256);
  - per page: the heading text, one decorative mark (alt="", 32 × 32 attributes, in `<picture>`), the three icon links;
  - shown or hidden by width, the file used (small up to 480 px), its loaded size (24 or 32 px);
  - the mark inside the heading and the header, and overlapping no tab row, clock or Menu;
  - real fonts: heading not clipped. Fallback fonts: clipping reported (F1), not failed.
- **Breaks, each must fail and did:**
  - `no-icons`: 32 failures
  - `alt-text`: 32 failures
  - `no-hide`: 64 failures
  - `big-small`: 80 failures

**Not run, by the standing testing rule:**
- The Animals suite (`phase1/animals-tab-ui.test.cjs`): its historical whole-site pins would flag all nine changed files by design. As instructed, the pins are not extended. Animals' own feature code and data are unchanged; only the shared header markup and `style.css` change.
- `smoke-fixes` (11 FAIL lines carried on main) and the other feature suites: no feature code changed.

**Environment:**
- Headless Chromium in the container. Real faces: `@fontsource` Barlow Condensed and IBM Plex Mono, as the existing suites use.
- No real phone, no Safari, no second engine, no screen reader.
- Favicon display in browser tabs was not observed; only the links and the files were checked.

## 5. For the release candidate (after GPT's review and Chad's go)

- Release manifest: the section 6 manifest's 99 paths, plus the four `assets/brand/` files (103), with the eight pages and `style.css` at their new hashes.
- A live verifier made from the reviewed section 6 verifier, with only the header, manifest identity and list changed.
- Rollback: `git revert -m 1 <release merge>`, then verify against the section 6 manifest.
