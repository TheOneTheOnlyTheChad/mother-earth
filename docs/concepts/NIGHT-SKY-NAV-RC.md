# Night sky tab and shared Menu: release candidate (for GPT's final review)

30 December 2026 · Claude · ME-052. **Not released. No merge or deployment authorised.**

> **One new finding needs a decision before release (section 3).** On a 390 × 844 phone with every layer on, labels now cover 9.9% of the globe. Main covers 7.2%. The target is 8%. The preview's evidence did not include this check, so GPT's PASS did not weigh it.

| | |
|---|---|
| **Branch** | `night-sky-nav-rc`, from the accepted preview head |
| **Served candidate** | **`9bacfa23319952b6b0dd9d566cbef06d5cb27d0c`**, the exact files GPT passed. Later commits hold records, pins and tests only |
| **Main** | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |
| **GPT's preview recheck** | **PASS**. `reviews/2026-12-30-night-sky-nav-preview-recheck-gpt.md`, filed unchanged, 6,193 B, `b0b7b2baf30e4143207c0e5d09333641a0a4893e30b6967e2bf96447aa300dd4` |
| **Chad's instruction** | Release preparation on a separate branch, 30 December. Hold after reporting |
| **Master backlog** | v99, unchanged |

## 1. Served files against main

**Ten changed, none added, none removed, no mode changes.** Full hashes: `served-diff.txt` in the evidence folder.

| File | Main (B) | Candidate (B) | Growth | Limit |
|---|---:|---:|---:|---:|
| `index.html` | 171,905 | 172,712 | +807 | +810, this file only |
| `animals.html` | 25,063 | 25,522 | +459 | +650 |
| `moon.html` | 43,661 | 44,120 | +459 | +650 |
| `signals.html` | 149,391 | 149,850 | +459 | +650 |
| `sources.html` | 273,817 | 274,276 | +459 | +650 |
| `sun.html` | 17,535 | 17,994 | +459 | +650 |
| `tides.html` | 24,132 | 24,591 | +459 | +650 |
| `timeline.html` | 74,923 | 75,382 | +459 | +650 |
| `style.css` | 92,447 | 95,844 | +3,397 | +3,400 |
| `night-sky.html` | 4,722 | 9,627 | +4,905 | 10,000 in total |

- **Scope holds.** One Night sky tab after Sun, the shared Menu, and the layout and focus fixes GPT accepted. The Animals exception stands: its globe is at most 390 px tall on screens under 540 px wide.
- **Cache keys:** `style.css` has the new key `202612292100` on the eight shared pages. The key has never been live. Night sky keeps its own `202612291230`, because its script, style and data are byte-identical to main's.

## 2. Pins and the live verifier

| | Size | SHA-256 |
|---|---:|---|
| `reviews/evidence/2026-12-30-night-sky-nav-rc-manifest.json` | 36,934 B | `2a1386a52a6eb15bd422402c5d0b63b0ca5a06c16ba5a3aafc9461ea3b982b1b` |
| `reviews/evidence/2026-12-30-night-sky-nav-rc-live-verify.js` | 26,810 B | `cc0c0343c854b9ca4aa26d82ca5f49960671798249b6503bd3189e752d54032f` |
| *In force on main:* `2026-12-29-night-sky-rc-r5` manifest | 35,467 B | `e1a158647bbe429fba8cf4a6391f55c92230ecb839e7a568653932a23493bbc0` |
| *In force on main:* its live verifier | | `84dabee64402bdd40b8a2a890e312cf9590a43a1831bd58bbc07c8265c679528` |

`release_manifest.mjs --check` against the r5 base: **equal, 218 paths; added 0, changed 10, removed 0.**

| Verifier tried on local copies | Result |
|---|---|
| The candidate | **218 / 218** |
| One byte changed, in each of the ten files in turn | 217 / 218 each time, naming that file |
| `app.js` altered; `night-sky.js` missing | Each refused by name |
| The manifest itself altered | Manifest refused |
| The site still on main | 208 / 218, naming exactly the ten |

**These ran on local copies.** The verifier meets the real site only after a release.

## 3. New finding: labels cover more of the phone globe

**Where:** Earth now, Readings open, plastic, drifters, day/night and orbital layers all on. **Cause:** the two-row header is 46 px taller on phones, so the globe is smaller and its labels are not. It repeats every time.

| Screen | Main | Candidate | Option below | Rule in the test |
|---|---:|---:|---:|---|
| 360 × 640 | 24.6% | 31.2% | 27.2% | Reported only |
| 360 × 780 | 11.9% | 15.7% | 11.9% | Reported only |
| **390 × 844** | **7.2%** | **9.9%** | **7.8%** | **8% or less** |
| 430 × 932 | 3.5% | 5.2% | 3.2% | 8% or less |

- With layers off, as the page opens, nothing covers the globe on any of these. With Readings closed, at most 0.8%.
- `mobile-pass`: main 131 / 0, candidate 130 / 1. Every other check in it passes: labels stay readable, buttons stay reachable, no sideways scroll.
- **I did not change the test or the accepted files.**
- The measure leaves out the "Layers" button, on main as well.

**Two ways forward**

1. **Accept 9.9%** for this case, recorded as a limitation. The candidate stays as it is.
2. **Move the phone split from 52% to 49%.** Four numbers in `style.css`, no change in size. `mobile-pass` returns to 131 / 0. At 390 × 844 the Readings panel becomes about 21 px shorter than in the candidate. **Tried on a throwaway copy with that one suite only.** It would need a new served commit, new pins, the affected suites again and GPT's recheck.

**I recommend option 2.** The 8% target is Chad's own (4 November), and the new header is permanent. Pictures: `phone/phone-390-compare.jpg`.

## 4. Checks run fresh on the frozen files, 30 December

### Navigation and Night sky suites (passed / failed)

| Suite | Chromium | Firefox | WebKit | WebKitGTK |
|---|---|---|---|---|
| Header, tabs and Menu | 10,090 / 0 | | | |
| Short screens, jumps, resizing, real browser zoom | 1,147 / 0 | | | |
| Night sky page and notes | 24 / 0 | 24 / 0 after a test fix | 24 / 0 | |
| Delivery: cold, cached, refreshed, mixed copies, rollback | 91 / 0 | | | |
| Keyboard focus across 440 px | 366 / 0 | 366 / 0 | 366 / 0 | |
| Items covered by the open Menu | 216 / 0 | 216 / 0 | 216 / 0 | |
| Cross-engine journey | 721 / 0 | 721 / 0 | 721 / 0 | 715 / 0 |
| Night sky's own: rules, old files, page, access, try-it copy | 104, 236, 188, 31, 31 / 0 | | | |
| Night sky's own journey | | 44 / 0 (153.9 ESR) | | 33 / 0 |

- **Accessibility:** axe-core 4.14.1, 51 cases and three N/A on main, 54 on the candidate. The comparison equals the one GPT accepted, byte for byte. It is automated, and does not establish conformance.
- **Deliberate faults: 39 of 39 caught.** One more, a globe that ignores clicks, is caught by the corrected picking test.

### Older site suites, main and candidate both run today

Clean on both, with the same counts: 44 suites, among them `desktop-overflow` 286, `brand-ui` 2,204, `sky-zoom-ui` 351, `layer-switches-ui` 68, `orbital-browser` 113, `signals-tiles-proof` 550. All counts are in `suites/`.

| Suite | Main | Candidate | Reading |
|---|---|---|---|
| **`mobile-pass`** | 131 / 0 | 130 / **1** | **Section 3** |
| `terminator-behaviour` | 0 failures | 2, then **0** | A test fault, below |
| `signals-nav` | 3,886 / 0 | 3,094 / 792 | Expected: 608 seven-tab order, 184 header height. The dated seven-tab record |
| `me013-ux-tidy` | 121 / 1 | 112 / 10 | Expected: size and "identical to main" gates of an older release |
| `tides-ui`, `tides-viewer`, `animals-viewer` | 0, A17, A22 | T1a; A14 and A17; A22 | Expected: dated file lists, header copies and size caps |
| `timeline-ui` · `timeline-mixed-assets` · `animals-tab-ui` | 7 · 11 · 1 failed | 7 · 11 · 1 failed | Carried. The same checks on both |
| `search-ui` · `kept-ui` · `sky-moon-texture-ui` · `ux-round1` · `drifters-ui` · `terminator-ui` · `smoke-fixes` | failing | same names | Carried |
| `animals-census-ui` · `animals-context-ui` · `animals-corridor-ui` | failing | same names | Carried |
| `oceanheat-ui` · `buoy-temp-ui` | stop early | stop early | Could not run here on either |

**Carried failures are not passes.** `suites/failures-by-name.txt` matches them by name. In `timeline-ui` two carry different measurements: the panel starts 53 px lower at 721 and 800 px wide.

**Runs that did not go cleanly**

- **Picking on the globe, `terminator-behaviour`.** Failed 4 of 4 on the candidate, never on main. On a 560 × 420 window the accepted layout scrolls as one page, and the test clicked where the globe had been. **Main does the same at 844 × 390.** Once scrolled back, picking works. The test now brings the point into view first: no failures on either version, and it still fails on a globe that ignores clicks.
- **Night sky page in Firefox.** First run 23 / 1: Firefox reported one logo twice, with other files between. No extra file, no other site. The test now counts each address once **in Firefox only**, so it can no longer see a true repeat request there. Chromium and WebKit still can. Four faults still caught.
- **`animals-viewer`, A13L.** Failed once in the full run, a timing miss. It passed 8 of 8 repeats of that part on each version, and the whole suite alone on the candidate, where only A22 fails.
- **`timeline-travel-ui`.** Main 208 / 1, candidate 209 / 0. One slip on main, not repeated.
- **My runner had a bug.** Seven runs crashed at the start and are not counted. All were run again.

**A gap in the preview's evidence.** `mobile-pass` and `terminator-behaviour` were not run for the preview. The preview record now says so.

### Reused, not run again

- The deliberate faults of Night sky's own suites, other than `access`: 29 December, on files that have not changed.
- `tides-nav` and the 29 December Night sky `site` proof: not run. Both describe the old navigation.
- Sizes of 14,491 page elements from 721 to 1023 px: 29 December, preview.

## 5. Merge and rollback, rehearsed in a throwaway clone

- `--no-ff` merge: the result equals the candidate, and the new pins check equal.
- `git revert -m 1` of that merge: the result equals main, and the r5 pins check equal, 218 paths.
- **After a rollback the r5 manifest and verifier apply.** Notes saved in a visitor's browser are kept.

## 6. US approval status

Night sky's rules require this before any release touching the page. **30 December, 11:40:36 SAST: loaded, no change.** Filing-system page, sorted newest first: 1,556 entries, newest 28 December 19:26, none since the last check. Status "Pending Review". Logged in REGISTER. **It must be repeated just before a merge.** It does not replace the monthly check due 29 January 2027.

## 7. Limitations carried forward

- **Sources in the open Menu (ME-014).** After 440 to 300 px, Sources can be entirely hidden. Recovery was shown with Arrow Up then Arrow Down. Focus is not claimed to stay visible through every resize.
- **Reading place is best effort.** Card gaps, drift up to 264 px over eleven varied changes, and turning past 720 px remain.
- **No real phone, tablet, moving toolbar, Safari itself or screen reader (ME-014).** Touch is emulated. WebKit is Safari's engine family, not Safari.
- **Chromium only:** the audit, real browser zoom, the zoom-out view, the full resize sequence, delivery, and the older site suites.
- **A new page with the old stylesheet** still works, but scrolls sideways at 390 px. The new cache key prevents that pairing in ordinary use.
- **Already on main:** Sources is wider than a 320 px screen; Timeline is 11 px wider than 320 px in WebKit; some jumps go under the header at 1024 px and wider.
- **Space left:** 3 B in Earth now and 3 B in the stylesheet.

## 8. Before any release

1. The decision in section 3.
2. GPT's final review of the exact head.
3. The US approval list, read again just before the merge.
4. **Chad's own "Approve: …" line naming the exact commit.** GPT's PASS is not approval.
5. Merge `--no-ff`; the live verifier must read 218 / 218; then GPT's post-release check.

**HOLD.** Rain: preparation only, unarmed, `T0` null. ME-017 private and unapplied. No branch retired.
