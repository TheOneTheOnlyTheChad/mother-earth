# Night sky tab and shared Menu: release candidate, revision 2, with F1 evidence

30 December 2026 · Claude · ME-052. **Not released. No merge or deployment authorised.**

> **One decision is open: keyboard focus in Firefox (section 0).** GPT's recheck of `58ab462e` passed R1, R2, the served files and the pins, and returned F1. This revision changes tests and evidence only. **The served commit is unchanged.**

| | |
|---|---|
| **Branch** | `night-sky-nav-rc` |
| **Served candidate** | **`a9af9cf133f69dca25bb8a589e4bcdf37a75d8a8`**. Later commits hold records, pins and tests only |
| **Main** | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| **Replaces** | Head `2898af63`, served `9bacfa23` |
| **GPT's review** | `reviews/2026-12-30-night-sky-nav-rc-review-gpt.md`, filed unchanged, 7,806 B, `f4b779de6aec33bb133216376a3556de28b9f776bd391edabda9a02b3e7f52bb` |
| **GPT's recheck** | `reviews/2026-12-30-night-sky-nav-rc-rev2-recheck-gpt.md`, filed unchanged, 8,278 B, `49c27b301efaee3af2c467653ce60ebe1bdb72692006c9b3eaa6807eeb190e86` |
| **Evidence** | `reviews/evidence/2026-12-30-night-sky-nav-rc-r2/`; for F1, `reviews/evidence/2026-12-30-night-sky-nav-rc-f1/` |

## 0. F1: keyboard focus in Firefox

**Yes, this revision introduces invisible focus that repeats.** Five stops in Readings are hidden here and in sight on main at the same window size. **It also clears the three that main hides.** The fault is Firefox's and is live today; the new split changes which controls it catches.

GPT was right about my allowance. It accepted a control with nothing in sight, anywhere in the panel. **It is gone.**

### What was measured

One audit, the same for main, revision 1 and revision 2: same data, 15 window sizes, both directions, 151 stops per size in Firefox, read once the layout has held still for four frames, before anything scrolls or refocuses. Three runs each.

| Firefox, 2,265 stops a run | Main | Revision 1 | Revision 2 |
|---|---:|---:|---:|
| **Hidden:** at most 0.5 px in sight | 3 | 2 | **5** |
| Barely: under a quarter | 5 | 2 | 5 |
| Partial: under half | 11 or 12 | 16 | 9 |

**Chromium and WebKit: none, on any version, in 5,490 stops each.**

- **It repeats.** Every miss came back in all three runs, but one on main (two of three). Reading again 0.6 s later changed none.
- **One cause.** All 176 recorded misses are cut by the edge of the Readings box. None by another ancestor, the window or something on top.
- **What a reader sees** at a hidden stop: about 4 px of the focus ring, and not the control. They can tell roughly where they are, not what is in focus. Pictures: `pictures/hidden-stops.png`.

### The hidden stops, paired

| Window | Direction | Control | Main | Revision 1 | Revision 2 |
|---|---|---|---|---|---|
| **390 × 441** | forward | USGS, NASA FIRMS, NOAA SWPC, NOAA GML (one line of links) | in sight | partial | **hidden** |
| **720 × 1280** | forward | NASA GIBS | in sight | in sight | **hidden** |
| 360 × 640 | forward | LANCE | hidden | in sight | in sight |
| 390 × 844 | forward | LANCE | hidden | in sight | in sight |
| 720 × 1000 | forward | a "details" switch | hidden | hidden | in sight |
| 390 × 780 | back | Resource Watch | in sight | hidden | in sight |

All 44 misses are paired in `pairs.txt`, with rectangles, position and cause in `firefox-rows.jsonl`. At 390 × 441 main has six lesser misses of its own.

### Why it happens

**Firefox does not scroll to a control that already touches the edge of its box.** Whether one lands there depends on the panel's height.

- **Proof:** give main the panel height this revision has, and it misses the same controls. Five pairs of sizes, five exact matches. **Main hides NASA GIBS too, at 720 × 1211.** In two of the pairs neither misses any.
- **26 heights at 390 px wide:** main has a hidden stop at one height, this revision at three. Any miss at all: 17 heights against 20.
- **Ordinary Firefox ESR 153.9, in a window,** 16 heights at 720 px wide, forward, 992 stops each: main has 14 misses, none hidden. This revision has 11, **three hidden**. So it is not the test tool's doing.
- **Not covered by the proof:** at 390 × 441 this panel is 97 px tall inside. Main's is never that short.

### Smallest remedy, tried on a throwaway copy, not applied

`.sheet .scroll :focus{scroll-margin:20px}`, one rule in the marked block of `style.css`. Firefox then leaves 20 px between the control and the edge.

| | |
|---|---|
| **Served files** | `style.css` only |
| **Bytes** | The rule is 42 B. With two comments shortened, the file is 95,842 B: +3,395 of 3,400 |
| **What it touches** | Only the control in focus inside Readings on Earth now, **at every window size**, desktop included. No layout, no other page. Desktop focus was checked in Chromium at three sizes (`short`), not in Firefox |
| **Also fixes** | The three stops hidden on the live site |

**Results on that copy** (95,842 B, `a67af935…5a08`; difference in `remedy-trial/style.diff`):

| Check | This revision | With the remedy |
|---|---:|---:|
| Firefox audit, 2,265 stops: hidden, barely, partial | 5, 5, 9 | **0, 0, 0** |
| Firefox ESR, 992 stops: hidden, all misses | 3, 11 | **0, 0** |
| Strict `split` in Firefox | 296 / 10 | **306 / 0** |
| `split` in Chromium and WebKit | 306 / 0 each | 306 / 0 each |
| `focus` in three browsers | 366 / 0 each | 366 / 0 each |
| Short screens · `mobile-pass` · `sky-zoom-ui` · `layer-switches-ui` | 1,147 / 0 · 131 / 0 · 351 / 0 · 68 / 0 | the same |
| Reading place, 42 starting points, Chromium and Firefox | | identical to this revision |

**Tried and rejected**

- **A margin on the whole panel** cured the misses, but someone reading then creeps about 20 px each time the window crosses 440 px. The short-screen suite failed it, 1,145 / 2.
- **A margin on every control, focused or not,** cured them too, but moved more readers: 13 of 42 starting points drifted over 60 px, against 8.
- **A line of script** did no better, and would break Earth now's byte limit.

**A mistake of mine, caught.** An ESR run seemed to show the remedy failing. In that run, focus had already passed to the browser's own toolbar, so the page was never told where it was. Repeated with a fresh page at each size and real focus confirmed at every stop.

### For decision

1. **Apply the remedy. My recommendation.** Visible focus is a requirement of the reviewed assessment, this revision does break it at new sizes, and the fix is small and also cures main. It needs a new served commit, new pins, the affected suites and GPT's recheck.
2. **Accept it as a bounded limitation,** for the 19 stops listed at these sizes, on evidence from one browser. The suite would go on failing in Firefox by name. **Not a standing waiver.**

### The tests now

- `split` has no allowance in any browser. **Chromium 306 / 0, WebKit 306 / 0, Firefox 296 / 10.** The ten name exactly the 19 stops above, five of them hidden. **That failure is real and stays visible until a decision.**
- **Three hidden-stop faults,** each caught in all three browsers with its cause named: just past the edge; inside the panel but cut by another element; and covered by something. A normally visible control passes.
- A first version of these faults did nothing in WebKit, which scrolls a moment later. They are now held in place.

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

**Everything above passes in Chromium, Firefox and WebKit.** The keyboard checks in Firefox do not: section 0. Eight faults, one for each part left behind or running over, are all caught.

**Firefox keyboard focus:** section 0. It replaces the note and the allowance that stood here.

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
| Phone split, with the strict focus check | 306 / 0 | **296 / 10** (section 0) | 306 / 0 | |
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

- **Deliberate faults: all caught.** 68 at `58ab462e`; for F1, 17 run again or new nine hidden-stop runs and the eight split faults.
- **Run again for F1:** `split`, `requests`, the Night sky page and `focus`, in three browsers. The rest stand as run at `58ab462e`, on the same served files.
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

- **`split`, first full run at `58ab462e`:** Firefox 282 / 9, WebKit 277 / 14. WebKit's focus misses were timing: the test read the page before the scroll finished. Firefox's were real (section 0). In each, one size was compared before both pages had loaded. The first logs are kept.
- **`split` while being written:** picking missed about half the time with an instant click, on main too. The test now moves the pointer first (section 6).
- **`requests`, first version:** failed in Firefox on the correct page, because of the interception in section 2.
- **Night sky page in WebKit:** 21 / 1 twice in all. The second time it was traced: the test browser reported "WebKit encountered an internal error" on Back. The first was not recorded in enough detail to say. Clean on the other runs.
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
- **Reading place, understated until now.** The record said drift up to 264 px. A denser check on 30 December, for one trip across 440 px high and back: **on main none of 42 starting points moves over 60 px. Here 7 do** (8 on revision 1), most by 100 to 400 px and one by 863. **One loses the place completely, about 5,100 px, back to the top.** There, the window's lower edge was over a gap between cards. It happens only at 720 px wide or less, when the height crosses 440 px, as when a small phone is turned. The behaviour is the one accepted as best effort; its size was not known. `reading-place.txt`.
- **No real phone, tablet, moving toolbar, Safari itself or screen reader (ME-014).** Touch is emulated. WebKit is Safari's engine family, not Safari.
- **Chromium only:** the audit, real browser zoom, the zoom-out view, the full resize sequence, delivery, coverage and the older site suites.
- **Timeline** starts its panel 53 px lower at 721 and 800 px wide.
- **A new page with the old stylesheet** still works, but scrolls sideways at 390 px. The new cache key prevents that pairing in ordinary use.
- **Already on main:** Sources is wider than a 320 px screen; Timeline is 11 px wider than 320 px in WebKit; some jumps go under the header at 1024 px and wider.
- **Firefox keyboard focus in Readings:** section 0, undecided.
- **Space left:** 3 B in Earth now and 3 B in the stylesheet.

## 8. Before any release

1. The decision in section 0. If the remedy is chosen: a new served commit, new pins and the affected checks.
2. GPT's recheck of the exact head.
3. The US approval list, read again just before the merge.
4. **Chad's own "Approve: …" line naming the exact commit.** GPT's PASS is not approval.
5. Merge `--no-ff`; the live verifier must read 218 / 218; then GPT's post-release check.

**Kept separate:** GPT's working master. It is not filed here, and is reconciled with him before the next records filing.

**HOLD.** Rain: preparation only, unarmed, `T0` null. ME-017 private and unapplied. No branch retired.
