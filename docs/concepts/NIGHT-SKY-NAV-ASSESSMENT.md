# Night sky tab and shared Menu: assessment (ME-052)

**Rev 1, 29 December 2026 · Claude · docs only, for GPT's independent review, then Chad's decisions.** Nothing is built and no site file has changed. Base: main `60745c06ae68fbe1d6884fd1579fec408b9bc54d`.

## 1. The short version

**Add Night sky after Sun in the tabs and the Menu on every page, and give the tabs their own rows on phones and tablets.**

| Screen width | Tabs today | Proposed | Header height |
|---|---|---|---|
| **Up to 539 px** (phones) | One row, labels 10 to 13 px | **Two rows of four, 13 px** | 94 → **140 px** |
| **540 to 720 px** | One row, 13 px | One row, 13 px | 94 px, same |
| **721 to 1023 px** (tablets, large phones on their side) | Squeezed beside the title, 12 to 13 px, 36 px tall | **Own full-width row, 14 px, 44 px tall** | 56 → **94 px** |
| **1024 px and up** (computers) | One row beside the title | Same row, same label sizes | 56 px, same |

No label gets smaller at any width measured. The order is Chad's: Earth now · Timeline · Moon · Sun · **Night sky** · Tides · Animals · Signals.

**How it helps the one Mother Earth:** Chad could not find a whole investigation on his own site. Today only two links lead to it, both deep in other pages.

Pictures, in `reviews/evidence/2026-12-29-night-sky-nav-assessment/`: `1-phone.png` (today, proposed, proposed at 320 px, Night sky page) · `2-tablet.png` (today, proposed, Night sky page) · `3-landscape-phone.png` · `4-desktop-1366.png`. The globe is missing in them because the test browser had no access to the globe library.

## 2. Why not just add a tab

Eight tabs with today's styles **fit when the site's fonts load**. When they don't, wider stand-in letters are used and the row overflows, by up to:

| Width | 320 | 360 | 401 | 481 | 721 | 801 | 901 | 960 |
|---|---|---|---|---|---|---|---|---|
| **Too wide by** | 52 px | 54 px | 63 px | 36 px | 63 px | 71 px | 61 px | 2 px |

The site's rule has been that the header must work with both. At 320 px the labels are already 10 px, so shrinking them further is ruled out by Chad's instruction and by common sense.

**Other options considered**

| Option | Why not |
|---|---|
| Smaller labels | Ruled out by Chad |
| A sideways-scrolling row | Some tabs would be off screen. That is the same problem again |
| A "More" tab | Hides subjects behind an extra tap |
| Logo instead of the name on tablets | Keeps one row, but drops "Mother Earth" from the header. It is the fallback if the extra 38 px is unwelcome |

## 3. What was measured

Desktop Chromium, all eight shared pages, 37 widths from 320 to 1920 px, real and stand-in fonts, today and proposed: **1,184 page loads**.

- **The proposal adds no overflow, clipping or overlap.** The same ten faults appear before and after: Sources is slightly too wide at 320 to 341 px because of its content, and the title is clipped at 320 px with stand-in fonts on six pages.
- **Narrowest tab on a phone:** 67 px wide and 44 px tall, up from 27 px wide.
- **The promise line on Earth now** ("See what was observed…") disappeared at 1366 px in the first version. Tighter spacing around the labels from 1366 to 1439 px brings it back, with labels still 14 px. Checked at 12 widths from 1200 to 1500 px.
- **Today's navigation test:** `signals-nav` 3,886 passed, 0 failed on main.

**What the taller header costs on Earth now**

| Screen | Globe area today → proposed | Readings area |
|---|---|---|
| 390 × 844, phone | 360 → 338 px tall | 340 → 316 px |
| 375 × 667, small phone | 275 → 253 | 248 → 224 |
| 320 × 568 | 228 → 205 | 196 → 173 |
| 768 × 1024, tablet | 573, same; starts 38 px lower | |
| 844 × 390, phone on its side | 320, same; starts 38 px lower | |
| 640 × 400 (1280 × 800 at 200% zoom) | 147, same | same |
| **320 × 256 (1280 × 1024 at 400% zoom)** | **78 → 56** | 34 → 30 |

The last row is already cramped today and gets worse. See D4.

## 4. The Night sky page itself

It has its own style, no web fonts and no requests to other sites. **Loading the shared style sheet would break that**, so the page gets its own copy of the header.

- **One marked block in `night-sky.html`** holds the header, tabs, Menu, their styles and the short Menu script. It replaces the present one-line header.
- **No new file or request.** Four requests after the page, none to another site, as now.
- **`night-sky.js`, `night-sky.css` and the data stay byte for byte the same.** The script has only 7 bytes left under its limit, so the Menu code cannot go there.
- **Night sky is marked as the current page** in both the tabs and the Menu. **"Back to Earth now" stays**, just under the header, beside the Earth now tab as a second way back.
- **Letters:** the page uses the device's own font, so its tabs look slightly different from the other pages. Matching exactly would need a hosted font file.
- **No live clock,** the same as Tides and Signals. This is a dated investigation.

**Try-it copy:** the builder would swap the marked block back to the old header. In the mock-up the swap returned the original page exactly, so the rebuilt copy should equal today's file: 87,933 B, `e50b3fa5…7f17`. That equality is an acceptance check. The builder itself was not run.

**Notes:** a made-up note was still there after leaving by a tab, by the Menu and by "Back to Earth now".

**Found, not caused by this:** words typed into the note box but not yet added are lost when you leave the page. That is so today through "Back to Earth now". More ways out make it a little more likely. See D5.

## 5. Files and size

| File | Change | Limit proposed |
|---|---|---|
| `index`, `timeline`, `moon`, `sun`, `tides`, `animals`, `signals`, `sources` (`.html`) | One tab, one Menu item, new style key | +200 B each (measured +167 B) |
| `style.css` | One marked block at the end | +1,800 B (measured +1,096 B before comments and D4) |
| `night-sky.html` | The marked block | 9,500 B in total (mock-up 8,935 B; now 4,722 B) |
| `phase1/night-sky/build-single.mjs` | Swap the block back | Not served |

**Ten served files change, none is added; the manifest stays at 218 paths.** The Orbital objects link, the Sources section, the hub, the collectors, accounts and running costs are untouched.

## 6. Risks

| Risk | Handling |
|---|---|
| **Old and new files mixed in a browser's cache** | One new style key on all eight pages. The Night sky header travels inside its own page, so it cannot mix |
| **Fixed-height layouts** | Earth now, Timeline's sticky header and side panel follow one header-height value. SIGNALS measures the header live. Each gets a check |
| **Menu code copied once more** | Existing practice: each page has its own copy. The new one must behave the same: arrows, Escape, click outside |
| **Older tests that expect seven tabs** | Expected to fail for that reason: `signals-nav`, `tides-ui` T1d, `timeline-ui` tabs, `animals-tab-ui` 1h, and Animals checks that hold the shared pages to older versions. `site.test.cjs` compares Earth now with the release before Night sky. Each is updated narrowly or kept as a dated record, and listed. Pins are not regenerated to make a check pass |
| **Other branches** | `earth-from-space-rc` adds its own tab, and `widths-preview-rc` changes `style.css`. Both will need reconciling if resumed. `precip-dated-preview` changes `index.html` but not its tab, Menu or style-key lines. No branch is touched here |
| **A ninth subject** | Two rows of four are full at eight. Earth from Space would be the ninth. See D6 |

**Rollback:** revert the merge, on Chad's separate exact line. Notes in a visitor's browser are not affected.

## 7. How it will be proved

1. **New test, `nightsky-nav`:** all nine pages, both fonts, the same widths, with the breakpoints on either side (539/540, 1023/1024, 1365/1366, 1439/1440). Order, current page, no overflow, no label smaller than today, tabs at least 44 px tall below 1024 px, header height, promise line.
2. **Deliberate breaks that must fail:** the new block removed; Night sky not marked current; Menu order wrong; one page missed.
3. **Keyboard:** Tab order, Menu arrows and Escape, visible focus, the skip link still first on Night sky.
4. **Zoom and screen shape:** 200% and 400%, phones on their side, Timeline's sticky header.
5. **Accessibility:** automated audit on Night sky; tab and Menu names; high-contrast mode, where the current tab is shown by colour and could vanish.
6. **Night sky:** its own suites, notes, export and reopen; script, style and data unchanged; the Try-it copy byte-identical.
7. **Other engines:** Firefox and WebKit for the header only.
8. **Release:** manifest, unchanged live verifier, short live pass.

**Untested so far:** everything outside desktop Chromium. Real phones, Safari itself, a screen reader and true browser zoom stay under ME-014 unless Chad chooses otherwise.

## 8. Decisions for Chad, after GPT's review

| | Question | Recommendation |
|---|---|---|
| **D1** | The layout in section 1? It costs 46 px of height on phones and 38 px on tablets | **Yes** |
| **D2** | Night sky keeps its own fonts and carries its own header block? | **Yes.** Keeps the page private and self-contained |
| **D3** | Tighter tab spacing at 1366 to 1439 px, to keep the promise line? | **Yes** |
| **D4** | On very short, narrow screens (400% zoom), let Timeline's header scroll away instead of sticking? | **Yes,** one line. Without it the header would cover 140 of 256 px. Earth now's squeeze is recorded, not solved |
| **D5** | Half-typed notes lost on leaving | **Leave out.** Record it for a later Night sky change |
| **D6** | Where a ninth subject goes | **Not now.** Decide when one is selected |

## 9. Limits of this step

Assessment only. No preview, candidate, merge or deployment. No wider redesign or further Bridge Programme work. **Rain (ME-002): preparation only, unarmed, `T0` null; no readiness checks or tests yet.** ME-017 is private and unapplied.
