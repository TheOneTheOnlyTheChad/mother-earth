# Night sky tab and shared Menu: release candidate, revision 3 (for GPT's recheck)

31 December 2026 · Claude · ME-052. **Not released. No merge or deployment authorised.**

> **Both open findings are repaired, within the byte limits.** Keyboard focus in Firefox now stays in sight. Someone reading keeps their place when the window crosses 440 px high and back. The WebKit Back failure is traced to the test tool, not the site.

| | |
|---|---|
| **Branch** | `night-sky-nav-rc` |
| **Served candidate** | **`ee4547d279b9f860e046e95fe68ee24d2f8849a5`**. Later commits hold tests, records and pins only |
| **The two changes, one commit each** | Focus: `697ff73126a0b01d9be8f67a9988b6009854173c`. Reading place: `ee4547d2` |
| **Main** | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| **Replaces** | Revision 2, served `a9af9cf1`. Its F1 evidence is this file at `2a7a7fec` |
| **GPT's F1 review** | F1 evidence **PASS**, release **REVISE**. `reviews/2026-12-31-night-sky-nav-f1-recheck-gpt.md`, filed unchanged, 8,033 B, `58c897064c6dbc59b6c4c8fe94b289cf011a1cf23b00e68dad66982b218b818b` |
| **Chad's decisions** | 31 December: apply the focus rule; repair the reading place; no acceptance of a reset |
| **Evidence** | `reviews/evidence/2026-12-31-night-sky-nav-rc-r3/` |

## 0. What changed since revision 2

### Keyboard focus in Firefox (option A)

One rule in `style.css`: `.sheet .scroll :focus{scroll-margin:20px}`, with two comments shortened. Exactly the trial GPT rebuilt: 95,842 B, `a67af935…5a08`.

| Firefox | Revision 2 | **Revision 3** |
|---|---:|---:|
| Phone audit, 15 sizes, 2,265 stops a run: hidden, barely, partial | 5, 5, 9 | **0, 0, 0,** three runs |
| **Desktop, both columns,** 5 sizes, 666 stops | 0 misses | **0 misses** |
| Ordinary Firefox ESR 153.9, 992 stops: hidden, all misses | 3, 11 | **0, 0** |
| Strict `split` suite | 296 / 10 | **306 / 0** |

- **Chromium and WebKit:** `split` 306 / 0 each, with the same strict rule.
- **Real pixels, not an estimate.** At the five links GPT cited, revision 2 shows only the top of the focus ring and no text. Revision 3 shows the ring on all four sides and the whole label. Pictures: `pictures/focus-before-after.png`.
- **Desktop has no misses on main or revision 2 either.** One control at 721 × 900 that was two thirds in sight is now whole.

### Reading place

**Cause, now shown.** The page remembered whatever box was under one point near the lower edge. In a gap between cards that was the whole panel. In Optional layers it was a card 3,069 px tall. Bringing "that" into view could land anywhere.

**Repair, in the page's existing small script.** It remembers the nearest small piece of text at the edge, looking upwards past gaps and large boxes. When the layout changes it moves only if that text is out of sight. A visible control in keyboard focus still comes first. Scrolling in the short layout counts: nobody is pulled back.

| Chromium, one trip across 440 px and back | Main | Revision 2 | **Revision 3** |
|---|---:|---:|---:|
| **The 42 starts:** moved over 60 px | 0 | 7 | **0** |
| largest shift | 0 | 5,126 px | **47 px** |
| median shift | 0 | 7 px | **0** |
| nothing of the reading left in sight, back | 0 | 4 | **0** |
| **54 starts at gaps, the large card and Aircraft,** 441 to 440: over 60 px | 0 | 13 | **0** |
| largest shift | 0 | 868 px | **24 px** |

| Suite `reading` (passed / failed) | Chromium | Firefox | WebKit |
|---|---:|---:|---:|
| Revision 2 | 339 / 34 | 338 / 35 | 335 / 38 |
| **Revision 3** | **373 / 0** | **373 / 0** | **373 / 0** |

- **What it checks:** the 42 starts, once and three times over; exactly 441 to 440; gaps in steps of a few pixels; the large card; Aircraft; a phone turned, which also changes the width; a card that refreshes while someone reads; scrolling while short; a control in focus. Every start records the text in sight, its distance from the edge, both scroll positions and the focus.
- **It never sends a deep reader to the top,** and further trips move nothing more.
- **Newly found and fixed:** on revision 2, a card refreshing its text under a still reader also lost the place, in all eight starts tested.
- **What remains, for ME-013.** Exact lines are not promised. The largest shift was 58 px, when a phone is turned. Back in the first layout, at least 43% of the text that was in sight still is. Someone at the very top who has not scrolled still lands on the globe in the short layout, as before.
- **An exact version exists.** It had no shift at all in the 42 starts, but needs about 224 B more than the limit. Not proposed.

**The two changes are separate.** With only the focus rule, reading fails as on revision 2 (339 / 34, the same figures). With only the reading repair, reading passes 373 / 0 and Firefox focus still fails its 10 checks.

### WebKit's failed Back

**Not a fault in the site.** It is the test tool's traffic interception.

| WebKit, leaving a page for Tides and coming Back | Trips | Back failed | WebKit's network process died at that moment |
|---|---:|---:|---:|
| Revision 3 | 70 | 3 | 3 of 3 |
| Revision 1 | 70 | 2 | 2 of 2 |
| **Main, Sources to Tides,** no Night sky page involved | 70 | 4 | 4 of 4 |
| Revision 3, **no interception** | 70 | **0** | |
| Main, **no interception** | 70 | **0** | |

- **In a separate record of 300 trips** by five routes on three versions, every one came back to the same step with the saved note showing. `back.jsonl` holds route, errors, destination, notes and return state for each.
- **When the process dies, the note just added is gone,** in a private test window and in the one case with a profile saved to disk. It was about a second old. That is a browser crash losing recent storage, not something these pages do.
- The page suite no longer uses interception in WebKit: 26 / 0 ten times running, and its four faults are still caught.
- **Not claimed:** how Safari itself behaves.

## 1. The phone split (R1)

**Passed by GPT at `58ab462e` and unchanged.** Four values in `style.css`, 52% to 49%: `.sheet`, `#globe`, `.persist` and `.bare-hint`. Undoing the three focus edits gives revision 2's file exactly; undoing the four as well gives the stylesheet GPT passed (`e1be0b66…ea9f`). The delivery suite checks both, and refuses a stray edit.

**`mobile-pass`, unchanged: 131 / 0.**

| Window, every layer in the scenario on | Main | Revision 1 | **Now** | Test |
|---|---:|---:|---:|---|
| 360 × 640 | 24.6% | 31.2% | 27.2% | Reported |
| 360 × 780 | 11.9% | 15.7% | 11.9% | Reported |
| **390 × 844** | 7.2% | 9.9% | **7.8%** | 8% or less |
| 430 × 932 | 3.5% | 5.2% | 3.2% | 8% or less |

At 390 × 844 the globe area is 360, 338 and now 359 px tall. Readings is 390, 366 and now 345 px.

### Diagnostics, not gates

| Window | The test's measure: main / now | Adding the Layers button and hint: main / now |
|---|---:|---:|
| 390 × 844 | 7.2 / 7.8 | 7.6 / **8.2** |
| 390 × 824 | 8.5 / **8.9** | 9.0 / 9.4 |
| 390 × 804 | 10.0 / 10.2 | 10.5 / 10.8 |
| 390 × 780 | 11.8 / 11.9 | 12.5 / 12.6 |
| 360 × 640 | 24.6 / 27.2 | 28.6 / 31.3 |

- **GPT's two estimates hold.** A window 20 px shorter gives 8.9%, and counting the Layers button gives 8.2%. **The 8% limit is met at the tested size, not on every phone.** Main is over it at 390 × 824 too.
- **Correction.** Revision 1 said nothing covers the globe as the page opens. That was zero *of the boxes the test counts*. With the Layers button and hint, it is 1.9% at 390 × 844 and 10.1% at 360 × 640. Main has 1.9% and 9.6%.
- Every rectangle, at ten sizes on three versions, is in `coverage/`. The scenario is one set of switches, not every layer.
- **For ME-013: the wider crowding question.**

### Can everything still be reached?

A new suite, `split`, at 15 sizes from 320 × 568 to 720 × 1280, including 440/441 high, 539/540 and 720/721 wide, and tall tablets up to 720 px:

- Readings, the globe, the labels and the hint meet where they should.
- Readings scrolls to its last line and last control. It shuts and opens by touch and by keyboard.
- The Key, a record and the Layers panel each scroll to their end and shut. The first two stay above Readings under their existing 48% limits.
- A layer switch works, and picking a record on the globe opens it.
- **Nine other sizes match revision 1 element for element:** wider than 720 px, or 440 px high and under.

**All of it passes in Chromium, Firefox and WebKit.** Eight faults, one for each part left behind or running over, are all caught.

## 2. Request accounting (R2)

**Passed by GPT at `58ab462e`; run again.** The old check merged repeats, and in all three browsers it accepted a wrong file if the count matched.

**Now:** every browser event is kept in order, nothing merged. A server log must show exactly these five requests, once each: the page, its stylesheet, script, logo and data, with their exact queries. Three cold loads each, on main and on this revision, with and without a cache header.

| Browser | Reported | Reached the server | Checks |
|---|---:|---:|---|
| Chromium | 5 | 5 | 36 / 0 |
| WebKit | 5 | 5 | 36 / 0 |
| Firefox | 6, the logo twice | **5, the logo once** | 36 / 0 |
| Firefox ESR in a window, no test tool in between | | **5, the logo once** | 8 of 8 loads |

- **No duplicate logo request, so no budget exception to decide.** Main and this revision are the same.
- **The test tool can cause one.** Switching on traffic interception turns off Firefox's cache, and it then really fetches the logo twice, on main as well: 12 of 12 loads with it, 0 of 12 without. So this check uses a fresh browser and no interception.
- **Eight faults, each caught in all three browsers:** the data, stylesheet, script or logo truly fetched again; another logo file at the same count; a wrong key; a sixth file; another site.

**The picking test GPT accepted is unchanged.** His two optional improvements were not made.

## 3. Served files against main

**Ten changed, none added, none removed.** All limits hold; total +12,321 B. Hashes: `served-diff.txt`.

| File | Main (B) | Candidate (B) | Growth | Limit |
|---|---:|---:|---:|---:|
| `index.html` | 171,905 | 172,713 | +808 | +810, this file only |
| `animals` · `moon` · `signals` · `sources` · `sun` · `tides` · `timeline` | | | +459 each | +650 each |
| `style.css` | 92,447 | 95,842 | +3,395 | +3,400 |
| `night-sky.html` | 4,722 | 9,627 | +4,905 | 10,000 in total |

- **Four values now differ inside main's own rules.** Until now `style.css` was main's file plus one marked block. The delivery suite names the four, and refuses a fifth change.
- **Cache keys unchanged.** `202612292100` has never been live, so no visitor holds the earlier stylesheet under it.
- The Animals exception is as accepted: at most 390 px tall, under 540 px wide.

## 4. Pins, verifier, merge and rollback

| | Size | SHA-256 |
|---|---:|---|
| `2026-12-31-night-sky-nav-rc-r3-manifest.json` | 37,146 B | `339620ce9c890bb39a50a5939d44de0d9b86abd9bcbbb4d56334e410be3b6fc9` |
| `2026-12-31-night-sky-nav-rc-r3-live-verify.js` | 26,816 B | `6b361ef4db35b7bde43c6d0ee136f734cafd892f4431c0c3d41dffe296baefdb` |

- **Check against the r5 base:** equal, 218 paths; added 0, changed 10, removed 0. The pins of revisions 1 and 2 are kept as history and must not be used.
- **Verifier on local copies:** candidate 218 / 218; one byte changed in each of the ten, 217 / 218 naming that file; `app.js` altered, `night-sky.js` missing and an altered manifest each refused; the site still on main, 208 / 218 naming exactly the ten. **It has not met the live site.**
- **Merge and revert, in a throwaway clone:** the merge equals the candidate; the revert equals main, and the r5 pins check equal at 218. After a rollback the r5 pair applies: manifest `e1a15864…bbc0`, verifier `84dabee6…9528`.

## 5. Tests

**Run fresh on 31 December on the exact served files.** Exceptions are under "Carried".

| Suite (passed / failed) | Chromium | Firefox | WebKit | WebKitGTK |
|---|---|---|---|---|
| **Reading place** (new) | 373 / 0 | 373 / 0 | 373 / 0 | |
| Phone split, with the strict focus check | 306 / 0 | **306 / 0** | 306 / 0 | |
| Keyboard focus across 440 px | 366 / 0 | 366 / 0 | 366 / 0 | |
| Requests | 36 / 0 | 36 / 0 | 36 / 0 | |
| Night sky page and notes | 26 / 0 | 26 / 0 | 26 / 0 (section 0) | |
| Items covered by the open Menu | 216 / 0 | 216 / 0 | 216 / 0 | |
| Cross-engine journey | 721 / 0 | 721 / 0 | 721 / 0 | 715 / 0 |
| Header, tabs and Menu | 10,090 / 0 | | | |
| Short screens, jumps, resizing, real browser zoom | 1,147 / 0 | | | |
| Delivery: cold, cached, refreshed, mixed copies, rollback | 95 / 0 | | | |
| Night sky's own: rules, old files, page, access, try-it copy | 104, 236, 188, 31, 31 / 0 | | | |
| Night sky's own journey | | 44 / 0 (ESR) | | 33 / 0 |

- **Deliberate faults: 88 of 88 caught.** They include the old anchor put back, which brings the 5,126 px reset back; no anchor; text refreshed away; and a page deaf to scrolling.
- **Accessibility:** the comparison is byte-identical to the one GPT accepted. Automated; it does not establish conformance.

**Older site suites, 67 on this candidate: the same result as revision 2 in every one,** with one suite counted from its run alone (below). 46 are clean on both versions, with the same counts, including `mobile-pass` 131 / 0.

| Still failing | Main | Candidate | Reading |
|---|---|---|---|
| `signals-nav` · `me013-ux-tidy` · `tides-ui` · `tides-viewer` · `animals-viewer` | 0 · 1 · 0 · A17 · A22 | 792 · 10 · T1a · A14 and A17 · A22 | Expected. Gates of older releases: seven tabs, sizes, file lists |
| `timeline-ui` · `timeline-mixed-assets` · `animals-tab-ui` | 7 · 11 · 1 | 7 · 11 · 1 | Carried, same names |
| `search-ui` · `kept-ui` · `sky-moon-texture-ui` · `ux-round1` · `drifters-ui` · `terminator-ui` · `smoke-fixes` · `animals-census-ui` · `animals-context-ui` · `animals-corridor-ui` | failing | same names | Carried |
| `oceanheat-ui` · `buoy-temp-ui` | stop early | stop early | Cannot run here on either |

**Carried failures are not passes.** By name: `suites/failures-by-name.txt`.

### Checks I changed. Please judge these

The old checks described the old script. Two needed restating.

- **`short`, a switch in focus over eleven changes.** It asked that the switch end where the test first parked it, in the middle. The page now moves it only as far as needed, so it settles near the edge at the first return: about 178 px from where it was parked. The check now asks that it then stays there to within 4 px.
- **`focus`, "scrolled on".** The point it measured fell on a card's empty padding. It now takes the nearest text above. The text was kept in both cases.
- **Faults in `focus`, `short` and `engines`** now target the new text. Six runs first planted nothing, because they still looked for the old text or a WebKitGTK session was left open. They were corrected and run again. All are caught.

### Runs that did not go cleanly

- **`signals-tiles-proof`:** stopped early once in the full run, when a page script had not loaded. Alone, 550 / 0 twice.
- **Night sky page in WebKit:** 21 / 1 again in the full run, the third time in all. Cause found (section 0). 26 / 0 since.
- **Earlier drafts of the repair failed and were dropped.** One threw an error when the focused control was hidden. One skipped past buttons. The guards caught both.
- **My first gap positions were wrong:** they pointed at the top of the panel. Corrected before the figures above.
- Earlier incidents, up to revision 2, are in this file at `2a7a7fec`.

### Carried, not run again

- **Main's side of the older suites and of the accessibility audit:** 30 December. Main has not changed.
- The faults of Night sky's own suites, other than `access`: 29 December, unchanged files.
- `tides-nav` and the 29 December Night sky `site` proof: not run. Both describe the old navigation.
- Sizes of 14,491 page elements from 721 to 1023 px: 29 December, preview.
- Phone coverage diagnostics and the globe-tap figures: 30 December, revision 2. The layout has not changed.
- **US approval list:** read 30 December, 11:40:36 SAST, no change. **Must be read again just before any merge.** The monthly check stays due 29 January 2027.

## 6. Noticed, on main as well

**A tap on a globe record often misses.** In software-drawn Chromium, an emulated finger tap opened the record 9 of 20 times on main and 8 of 20 here. A click with no pointer movement first misses about as often. With movement first: 36 of 36. **Whether a real phone does this is not known.** For ME-013. Figures: `picking.txt`.

## 7. Limitations carried forward

- **Sources in the open Menu (ME-014).** After 440 to 300 px, Sources can be entirely hidden. Recovery was shown with Arrow Up then Arrow Down. Focus is not claimed to stay visible through every resize.
- **Reading place** is kept to nearby text, not to the exact line (section 0). Changes that turn past 720 px wide are not covered.
- **No real phone, tablet, moving toolbar, Safari itself or screen reader (ME-014).** Touch is emulated. WebKit is Safari's engine family, not Safari.
- **Chromium only:** the audit, real browser zoom, the zoom-out view, the full resize sequence, delivery, coverage and the older site suites.
- **Timeline** starts its panel 53 px lower at 721 and 800 px wide.
- **A new page with the old stylesheet** still works, but scrolls sideways at 390 px. The new cache key prevents that pairing in ordinary use.
- **Already on main:** Sources is wider than a 320 px screen; Timeline is 11 px wider than 320 px in WebKit; some jumps go under the header at 1024 px and wider.
- **Space left:** 2 B in Earth now and 5 B in the stylesheet.

## 8. Before any release

1. GPT's recheck of the exact head.
2. The US approval list, read again just before the merge.
3. **Chad's own "Approve: …" line naming the exact commit.** GPT's PASS is not approval.
4. Merge `--no-ff`; the live verifier must read 218 / 218; then GPT's post-release check.

**Kept separate:** the master backlog. The public-safe v106 changes are reconciled in a draft for GPT, outside this branch and unfiled.

**HOLD.** Rain: preparation only, unarmed, `T0` null. ME-017 private and unapplied. No branch retired.
