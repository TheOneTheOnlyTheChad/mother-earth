# Tides viewer: branch preview (for GPT's review)

**Preview, 20 Dec 2026 · Claude.** Branch `tides-viewer-preview` from fresh main `d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18` (`git ls-remote` 20 Dec, unchanged since the assessment). The reviewed assessment (`tides-layout-assessment` `51aadd6e`) is carried in by a records-only `--no-ff` merge. **Branch only: no RC, merge or deployment.** Main and the 210-path release pins (manifest `670a11ea…9c11`, verifier `9239ce6b…f711`) are unchanged.

**Chad (20 Dec), verbatim:**
> Bro — GPT's focused recheck is PASS at 51aadd6efa94ec73dab99b624b0705c5f84bde26.
>
> I accept D1(b), D2(a), D3(a), D4(a), D5(a), D6(a), D7(a), D8(b). Go ahead with the bounded Tides viewer preview from fresh main.
>
> File GPT's review and evidence unchanged, verify their hashes, and adopt his updated master backlog.
>
> Keep the reviewed budgets and scope. Carry F5/F6 and F9 explicitly; preserve the model, controls, scientific wording, imagery and dedication. Demonstrate late activation, state preservation, complete teardown, real keyboard behavior and the named fault controls.
>
> Return the exact preview head, measurements and evidence for GPT, then HOLD. No RC, merge or deployment yet.

**Filed unchanged:** GPT's rev 2 recheck `reviews/2026-12-20-tides-layout-assessment-rev2-recheck-gpt.md` (sha256 `04060460…30ab`, equal to the Mac original) and its zip `reviews/evidence/2026-12-20-tides-layout-assessment-rev2-recheck-gpt/TIDES-LAYOUT-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-20.zip` (`5b7dae9f…795d`; its own `SHA256SUMS-GPT.json` 53/53 OK). `docs/BACKLOG.md` = GPT's master, adopted unchanged (60,566 B, `578349f3…6b8b`).

## 1. What was built (D1–D8 as decided)
| File | Bytes (cap) | sha256 | What it does |
|---|---|---|---|
| `tides-viewer.js` | **2,568** (≤ 3,000) | `4529990b…b442` | Moves the released `#td-readout` and `#td-explain`, whole, into `div.tdv-say` after the scene; watches `#td-box[data-three]` for `tdv-flat`; names the aside "Cross-section" (D8); adds `tdv-on`. One synchronous activation. Teardown in reverse order: observer, nodes, label, wrapper, classes. No fetch, no timer, no key or pointer handler, no model or camera call, no other words. |
| `tides-viewer.css` | **1,630** (≤ 2,500) | `0f8bdbf8…c887` | The reviewed placement (§3.2): one column to 980 px; two columns 981–1279 px; three columns from 1280 px. Every rule under `body.tides.tdv-on`. The preset 2 × 2 grid targets `.td-row.td-btns[role=group]` only, never `#td-view-ctl`. |
| `tides.html` | **+742** (≤ +1,100) | `e906874e…71ac` | Bootstrap only, after `tides.js`, outside the generated regions: returns on `?design=full`; loads the stylesheet with SRI, then the script with SRI on its load. Cache key `?v=202612201000` (new, not reused). |
| `phase1/tides-viewer.test.cjs` | test | `57262302…d1dc` | Acceptance A1–A18 and 12 named breaks (§4). |

SRI: stylesheet `sha384-tyaXYNr2kl4XHZvJGWTOkdWlVZOt5OFF/116DcygXc12Y2wKNMi7pj9XhWZvbz7m`, script `sha384-wpIjyk2OBLGWXXv5jvIAq1RgHgVEEE149wWNGC/+WTsceawRc4xjb3MvUfdNvI20`.

**Byte-identical to main (A17):** `tides.js`, `tides-model.js`, `tides.css`, `style.css`, `assets/tides/SOURCE.json`, both dated pictures, `assets/moon/lroc_color_2k.jpg`, `sources.html`, `REGISTER.md`; `tides.html` equals main once the bootstrap is removed; `build_tides.mjs --check` passes ("cross-section and 3 image records agree"). The model, controls, scientific wording, imagery, credits, dedication and the no-clock header are untouched.

## 2. Measurements (the preview itself, not mockups)
Container Chromium (SwiftShader), the page's fonts from local copies; raw `suite-measurements.json` (viewer and `?design=full` at 14 widths) and `preview-layout.json`. The numbers equal the reviewed mockup's at every width.

| Viewport | rE viewer / released | Readout top viewer / released | Explanation ends | Controls top viewer / released | First preset | Reset top | Cross-section top |
|---|---|---|---|---|---|---|---|
| 360 × 780 | 53 / 53 | 899 / 1,833 | 1,145 | 1,166 / 892 | 1,274 | 1,515 | 1,705 |
| 390 × 844 | 58 / 58 | 886 / 1,791 | 1,110 | 1,131 / 879 | 1,240 | 1,428 | 1,618 |
| 600 × 844 | 81 / 81 | 814 / 1,679 | 973 | 994 / 807 | 1,082 | 1,270 | 1,423 |
| 768 × 1024 | 87 / 87 | 756 / 1,569 | 892 | 913 / 749 | 1,001 | 1,138 | 1,291 |
| 980 × 900 | 86 / 86 | 730 / 1,526 | 823 | 844 / 723 | 933 | 1,069 | 1,222 |
| 981 × 900 | **89** / 86 | 251 / 682 | 498 | 831 / 831 | 919 | 1,107 | 530 |
| 1024 × 768 | 93 / 93 | 251 / 682 | 498 | 754 / 754 | 843 | 979 | 530 |
| 1279 × 800 | 97 / 97 | 251 / 682 | 498 | 773 / 773 | 861 | 997 | 530 |
| 1280 × 800 | 93 / 97 (0.959) | 251 / 682 | 520 | **242** / 773 | 351 | 679 | 552 |
| 1300 × 800 | 96 / 97 (0.990) | 251 / 682 | 520 | 242 / 773 | 351 | 679 | 552 |
| 1366 × 768 | 93 / 93 | 251 / 682 | 520 | 242 / 754 | 351 | 679 | 552 |
| 1440 × 900 | 109 / 109 | 251 / 682 | 520 | **242** / 831 | 351 | 679 | 552 |
| 1536 × 864 | 104 / 104 | 251 / 682 | 520 | 242 / 810 | 351 | 679 | 552 |
| 1920 × 1080 | 129 / 129 | 251 / 682 | 520 | 242 / 929 | 351 | 679 | 552 |

No horizontal overflow from 320 to 1920 px. At 390 × 844 the readout starts 21 px under the scene box and the span from the readout to the last preset's bottom is 450 px. At 1024 × 768 the controls still start at 754 px, as released (the gain in that band is the explanation beside the scene). Screens: `screens/preview-{1440x900,1280x800,1024x768,768x1024,390x844}-{first,full}.png`, `screens/preview-no3d-{1440x900,390x844}-{first,full}.png`.

## 3. Results: focused suite, final bytes
`NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules node phase1/tides-viewer.test.cjs` → **144 passed, 0 failed** (`tides-viewer-test-run.txt`). The released page is built inside the test from main with `git archive`; "released" comparisons use `?design=full` of this branch, and A11 compares that with the true main page.

- **A1–A3 placement, first screen, scene size** at 14 widths plus 320 px: DOM order scene → say → controls → cross-section; band placement; `?design=full` is the released arrangement; no-shrink rule held everywhere (1280–1439 px ≥ 0.95).
- **A4 real keyboard:** Tab and Shift+Tab on viewer and `?design=full` at 390, 768, 1024, 1440 px, with and without 3-D: identical sequences, **13 stops (12 without 3-D)**, exact reverse, every stop visible with a focus ring. At 1440 px: radio Arrow keys move the checked mode (Moon only, Sun only) on both pages; the handle's Arrow, Shift+Arrow and Home give 1°, 11°, 0°; with both disclosures open the sequences match released with their links included.
- **A5** preset, slider keys and handle keys reach exactly 90° with identical surfaces; the wheel scrolls the page.
- **A6** readout and explanation byte-identical to released at 6 angles × 3 modes; the handle is described by the moved readout; the cross-section's labels resolve exactly as released (see F10); D8 name on the viewer, released name under `?design=full`.
- **A7 no 3-D** (no WebGL; library blocked) at 390, 1024, 1440 px: `tdv-flat`; state line text as released; cross-section directly under it; presets and modes drive the cross-section and readout; **the Camera group exactly as released** (F9 carried). With 3-D the Camera group's display equals released at 1440 and 1024 px.
- **A8** each picture blocked alone: messages and plain-body names as released, 3-D kept, host on.
- **A9/A10** reduced motion: no frames while idle; no transition or animation on host-arranged blocks; **the host started no timer**; Play stops on a hidden tab and stays stopped; no frames while idle for 3 s.
- **A11/A13/A14** `?design=full`: no host request, and `<main>` identical to the main page after load; requests at load = released + exactly the two host files; none on any control, Play or resize; model line, lede, both disclosures (picture dates and credits), dedication and header identical; dedication last; no clock.
- **A12 faults (expected fallbacks, all pass):** SRI mismatch on the stylesheet, SRI mismatch on the script, stylesheet missing, script missing, host throwing after a partial move: each the released page, controls working. **Observer fault after activation:** started on, then released order, label, no classes, no wrapper; the observer disconnected (a later no-3-D change sets no class); **mode and Play kept** through teardown.
- **A15** crossing 1280, 981 and back keeps angle, mode, Play and the camera preset; host stays on; no errors.
- **A16** touch at 390 px with the host on: a vertical swipe on the scene scrolls the page, the angle stays.
- **A17** build check, byte identity, budgets (§1).
- **A18 late activation after use:** the script delayed 5 s and 15 s after the visitor set 200°, Moon only and Play: until it arrives the stylesheet alone leaves the released layout; from the host's first frame every sampled frame (151) is whole (both nodes moved, class on); mode Moon only and Play kept across activation (the angle advances only by Play). Any camera change at activation is F8's re-fit, attributed.

## 4. Named fault controls (breaks), each tied to the check it must fail
Run with `BREAK=<name> ONLY=<sections>` (sections gate the suite so each break runs what it targets); logs `breaks/*.txt`, summary `breaks/summary.txt`. All 12 fail exactly as mapped:

| Break | Must fail | Result |
|---|---|---|
| `say-not-moved` | A1, A2 | failed A1, A2 (17) |
| `ctl-before-scene` | A1, A4 | failed A1, A4 (19) |
| `flat-ignored` | A7 | failed A7 (6) |
| `full-ignored` | A11 | failed A11 (1) |
| `throw-no-restore` | A12 | failed A12 (1) |
| `label-kept` | A12 | failed A12 (1) |
| `observer-leak` | A12 | failed A12 (1) |
| `half-late` | A18 | failed A18 (2) |
| `transition-added` | A9 | failed A9 (1) |
| `width-kept` | A3 | failed A3 (3) |
| `camera-grid` | A7 | failed A7 (3) |
| `host-fetch` | A13 | failed A13 (1) |

Correction against the assessment's §8.2: `full-ignored` fails A11 only, not A13 (A13 measures the viewer, which that break does not touch), and `camera-grid` fails A7 only (Tab order is unaffected). The suite's mapping was corrected after the break runs; the logs show the earlier label "A11 A13" for `full-ignored`, otherwise the suite bytes were the same (the final full run in §3 is on the final bytes). An SRI mismatch is not a break: it is A12's expected pass.

## 5. Released suites on the preview
- `phase1/tides-ui.test.cjs`, unchanged, on the preview's default page (host on): **60 passed, 0 failed** (`tides-ui-on-preview.txt`).
- `phase1/tides-model.test.mjs`: **42 passed, 0 failed** (`tides-model-run.txt`; files unchanged).
- `tides-nav` not rerun: header unchanged; its 448 failures stay carried. `tides-load-compare` not rerun (no network-cost change beyond the two host files, measured in A13).

## 6. Carried, explicitly (not fixed, not worsened)
- **F5/F6** cross-section "Moon" label over the surface at new and full Moon, clipped at first quarter (`tides-model.js` `xsec()`): unchanged, visible in the screenshots.
- **F9** no-3-D Camera group: `hidden` but rendered and focusable; A7 proves the preview leaves it exactly as released.
- **F10 (new, found by this preview's A6; released since 25 Nov):** `tides.js` replaces the cross-section SVG's contents on its first paint, which removes `<title id="td-xsec-t">`, so `aria-labelledby="td-xsec-t td-readout"` resolves only to the readout on the released page too (checked on `?design=full`). Fixing it would touch `tides.js`; carried for a separate decision.
- **F8** camera re-fit on scene resize: released behaviour, attributed.
- **Limits:** container Chromium with SwiftShader and local fonts; no real phone, Safari, screen reader, trackpad or real network. Device checks stay with ME-014 if Chad chooses them.

## 7. Records and next
- Branch `tides-viewer-preview`; this record; evidence `reviews/evidence/2026-12-20-tides-viewer-preview/`; STATUS entry. Served comparison against the 210-path manifest: added 2 (`tides-viewer.js`, `.css`), changed 1 (`tides.html`) relative to main, as planned (§7.2 of the assessment); the in-force pins describe main, which is unchanged.
- **HOLD** for GPT's preview review. No RC, manifest, merge or deployment without Chad's go and, for production, his own exact-candidate Approve line.
