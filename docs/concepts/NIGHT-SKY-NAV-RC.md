# Night sky tab and shared Menu: release candidate, revision 2 (for GPT's recheck)

30 December 2026 · Claude · ME-052. **Not released. No merge or deployment authorised.**

> **GPT's final review of revision 1 was REVISE, with two findings. Both are answered here.** Chad chose option B, kept his 8% limit, and asked for this revision. Revision 1's record is this file at `2898af63`.

| | |
|---|---|
| **Branch** | `night-sky-nav-rc` |
| **Served candidate** | **`a9af9cf133f69dca25bb8a589e4bcdf37a75d8a8`**. Later commits hold records, pins and tests only |
| **Main** | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| **Replaces** | Head `2898af63`, served `9bacfa23` |
| **GPT's review** | `reviews/2026-12-30-night-sky-nav-rc-review-gpt.md`, filed unchanged, 7,806 B, `f4b779de6aec33bb133216376a3556de28b9f776bd391edabda9a02b3e7f52bb` |
| **Evidence** | `reviews/evidence/2026-12-30-night-sky-nav-rc-r2/` |

## 1. R1: the phone split

**Four values in `style.css`, 52% to 49%:** `.sheet`, `#globe`, `.persist` and `.bare-hint`. The file stays 95,844 B. Undoing the four gives back the stylesheet GPT passed, byte for byte (`e1be0b66…ea9f`). It is the only served file changed since `9bacfa23`.

**`mobile-pass`, unchanged: 131 / 0.**

| Window, every layer in the scenario on | Main | Revision 1 | **Revision 2** | Test |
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

**Passed / failed: 291 / 0 in Chromium, Firefox and WebKit.** Eight faults, one for each part left behind or running over, are all caught.

**Firefox leaves some focused links at the box's edge, on main too.** It does not scroll to a control that already touches the edge. Less than half in sight: 12 of 1,410 key presses on main, 13 on revision 1, 16 now. Nothing in sight: 2, 1 and 5. All sit within 1 px of the edge; which links are caught depends on where they line up. Chromium and WebKit: none. The suite allows this in Firefox only, at the edge only, and up to one in ten.

## 2. R2: Firefox request accounting

GPT was right. The old check merged repeats, and in all three browsers it accepted a wrong file if the count matched.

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

**Ten changed, none added, none removed.** All limits hold; total +12,322 B. Hashes: `served-diff.txt`.

| File | Main (B) | Candidate (B) | Growth | Limit |
|---|---:|---:|---:|---:|
| `index.html` | 171,905 | 172,712 | +807 | +810, this file only |
| `animals` · `moon` · `signals` · `sources` · `sun` · `tides` · `timeline` | | | +459 each | +650 each |
| `style.css` | 92,447 | 95,844 | +3,397 | +3,400 |
| `night-sky.html` | 4,722 | 9,627 | +4,905 | 10,000 in total |

- **Four values now differ inside main's own rules.** Until now `style.css` was main's file plus one marked block. The delivery suite names the four, and refuses a fifth change.
- **Cache keys unchanged.** `202612292100` has never been live, so no visitor holds the earlier stylesheet under it.
- The Animals exception is as accepted: at most 390 px tall, under 540 px wide.

## 4. Pins, verifier, merge and rollback

| | Size | SHA-256 |
|---|---:|---|
| `2026-12-30-night-sky-nav-rc-r2-manifest.json` | 37,008 B | `2d3756876d85d7ed61a50c5996455cd6b10a6f4e286084a8852e3a5efc6fce63` |
| `2026-12-30-night-sky-nav-rc-r2-live-verify.js` | 26,816 B | `3dad08a4cde52b1d4f61415a9c50f001ba4098d50e096e7d340ec83d16c8b28b` |

- **Check against the r5 base:** equal, 218 paths; added 0, changed 10, removed 0. Revision 1's pins are kept as history and must not be used.
- **Verifier on local copies:** candidate 218 / 218; one byte changed in each of the ten, 217 / 218 naming that file; `app.js` altered, `night-sky.js` missing and an altered manifest each refused; the site still on main, 208 / 218 naming exactly the ten. **It has not met the live site.**
- **Merge and revert, in a throwaway clone:** the merge equals the candidate; the revert equals main, and the r5 pins check equal at 218. After a rollback the r5 pair applies: manifest `e1a15864…bbc0`, verifier `84dabee6…9528`.

## 5. Tests

Run fresh on 30 December on the frozen files, except where section "Carried" says otherwise.

| Suite (passed / failed) | Chromium | Firefox | WebKit | WebKitGTK |
|---|---|---|---|---|
| Phone split | 291 / 0 | 291 / 0 | 291 / 0 | |
| Requests | 36 / 0 | 36 / 0 | 36 / 0 | |
| Night sky page and notes | 26 / 0 | 26 / 0 | 26 / 0 | |
| Header, tabs and Menu | 10,090 / 0 | | | |
| Short screens, jumps, resizing, real browser zoom | 1,147 / 0 | | | |
| Delivery: cold, cached, refreshed, mixed copies, rollback | 93 / 0 | | | |
| Keyboard focus across 440 px | 366 / 0 | 366 / 0 | 366 / 0 | |
| Items covered by the open Menu | 216 / 0 | 216 / 0 | 216 / 0 | |
| Cross-engine journey | 721 / 0 | 721 / 0 | 721 / 0 | 715 / 0 |
| Night sky's own: rules, old files, page, access, try-it copy | 104, 236, 188, 31, 31 / 0 | | | |
| Night sky's own journey | | 44 / 0 (ESR) | | 33 / 0 |

- **Deliberate faults: 68 of 68 caught.**
- **Accessibility:** the comparison is byte-identical to the one GPT accepted. Automated; it does not establish conformance.

**Older site suites, 67 on this candidate.** Clean on both versions, with the same counts: 46, now including `mobile-pass` 131 / 0 and `terminator-behaviour`. **Nothing fails that did not fail on revision 1.**

| Still failing | Main | Candidate | Reading |
|---|---|---|---|
| `signals-nav` · `me013-ux-tidy` · `tides-ui` · `tides-viewer` · `animals-viewer` | 0 · 1 · 0 · A17 · A22 | 792 · 10 · T1a · A14 and A17 · A22 | Expected. Gates of older releases: seven tabs, sizes, file lists |
| `timeline-ui` · `timeline-mixed-assets` · `animals-tab-ui` | 7 · 11 · 1 | 7 · 11 · 1 | Carried, same names |
| `search-ui` · `kept-ui` · `sky-moon-texture-ui` · `ux-round1` · `drifters-ui` · `terminator-ui` · `smoke-fixes` · `animals-census-ui` · `animals-context-ui` · `animals-corridor-ui` | failing | same names | Carried |
| `oceanheat-ui` · `buoy-temp-ui` | stop early | stop early | Cannot run here on either |

**Carried failures are not passes.** By name: `suites/failures-by-name.txt`.

### Runs that did not go cleanly

- **`split`, first full run:** Firefox 282 / 9, WebKit 277 / 14. WebKit's focus misses were timing: the test read the page before the scroll finished. Firefox's are the edge behaviour in section 1. In each, one size was compared before both pages had loaded. The test now waits, and both were run again in full. The first logs are kept.
- **`split` while being written:** picking missed about half the time with an instant click, on main too. The test now moves the pointer first (section 6).
- **`requests`, first version:** failed in Firefox on the correct page, because of the interception in section 2.
- **Night sky page in WebKit:** one 21 / 1 run while the test was being written, a timeout. Not explained. Six clean runs since.
- **`animals-viewer` A13L and `timeline-travel-ui`:** one slip each on revision 1's day of runs. Both clean here.

### Carried, not run again

- **Main's side of the older suites and of the accessibility audit:** run earlier today. Main has not changed.
- The faults of Night sky's own suites, other than `access`: 29 December, unchanged files.
- `tides-nav` and the 29 December Night sky `site` proof: not run. Both describe the old navigation.
- Sizes of 14,491 page elements from 721 to 1023 px: 29 December, preview.
- **US approval list:** read 30 December, 11:40:36 SAST, no change. **Must be read again just before any merge.** The monthly check stays due 29 January 2027.

## 6. Noticed, on main as well

**A tap on a globe record often misses.** In software-drawn Chromium, an emulated finger tap opened the record 9 of 20 times on main and 8 of 20 here. A click with no pointer movement first misses about as often. With movement first: 36 of 36. **Whether a real phone does this is not known.** For ME-013. Figures: `picking.txt`.

## 7. Limitations carried forward

- **Sources in the open Menu (ME-014).** After 440 to 300 px, Sources can be entirely hidden. Recovery was shown with Arrow Up then Arrow Down. Focus is not claimed to stay visible through every resize.
- **Reading place is best effort.** Card gaps, drift up to 264 px over eleven varied changes, and turning past 720 px remain.
- **No real phone, tablet, moving toolbar, Safari itself or screen reader (ME-014).** Touch is emulated. WebKit is Safari's engine family, not Safari.
- **Chromium only:** the audit, real browser zoom, the zoom-out view, the full resize sequence, delivery, coverage and the older site suites.
- **Timeline** starts its panel 53 px lower at 721 and 800 px wide.
- **A new page with the old stylesheet** still works, but scrolls sideways at 390 px. The new cache key prevents that pairing in ordinary use.
- **Already on main:** Sources is wider than a 320 px screen; Timeline is 11 px wider than 320 px in WebKit; some jumps go under the header at 1024 px and wider.
- **Space left:** 3 B in Earth now and 3 B in the stylesheet.

## 8. Before any release

1. GPT's recheck of the exact head.
2. The US approval list, read again just before the merge.
3. **Chad's own "Approve: …" line naming the exact commit.** GPT's PASS is not approval.
4. Merge `--no-ff`; the live verifier must read 218 / 218; then GPT's post-release check.

**Kept separate:** GPT's working master is at v103, with SPEC-029. It is not filed here, and is reconciled with GPT before the next records filing.

**HOLD.** Rain: preparation only, unarmed, `T0` null. ME-017 private and unapplied. No branch retired.
