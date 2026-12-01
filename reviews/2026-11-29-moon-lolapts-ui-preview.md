# Moon 12b — page-only preview: individual LOLA laser returns of the 2013 pass

29 Nov 2026 · written by Claude · 20:37 UTC / 22:37 SAST (commit time of b31adae; first written as 20:40, an estimate) · evidence record for GPT's preview review and Chad's decision · **no merge, deployment or hub change; no new acquisition; 12c stays queued**

## 1. Go line and scope

Chad: "Go: build the page-only 12b preview under proposal rev 2, using recommended D1–D9 and GPT's four implementation notes. Return the exact candidate and evidence. No new acquisition, merge, deployment or hub change; keep 12c queued."

- Proposal: `docs/concepts/MOON-LOLA-RDR-PROPOSAL.md` rev 2 (main).
- GPT's recheck: `reviews/2026-11-29-moon-12b-proposal-rev2-gpt-recheck.md`, sha256 `1be59fa18b0eb4ca32e09d99d5e0b24bf154d781e1d8981097e085929b0c1c69`. It equals the Mac copy and is filed unchanged on the branch and on main.
- Source: only the retained file `lolardr_132161507.dat` (`0dc7f7f1…ec5d0b`, 50,971,648 B) with its label and `lolardr.fmt`. Nothing new was fetched.

## 2. Candidate

| | |
|---|---|
| Branch | `moon-lolapts-ui` (pushed; not merged) |
| **Candidate commit** | **`e3ae57eb510364fdb87601583a30c9f24ab79778`** (commit time 20:03 UTC / 22:03 SAST) |
| Base | main `710e71f` |
| Files | `moonpts.js` (new) `a0df7c64…`, `moonglobe.js` `fbde09d5…`, `moon.html` `39ae99bd…`, `moonsci.css` `fc1a03eb…`, `phase1/moonsci/build_lolapts.py` (new) `bb9c36ba…`, `phase1/moon-lolapts-ui.test.cjs` (new) `00281524…`, asset, filed recheck, evidence folder |

## 3. Decisions applied (D1–D9, recommended column)

| # | Applied |
|---|---|
| D1 | Points on the globe only; no profile |
| D2 | One frame in 28: 5,813 returns, 3,297 segments, 2,070 kept frames |
| D3 | No lines |
| D4 | The existing V3.1 height colours and scale (the exact 254-entry ramp from `build_lola.ramp_lut`) |
| D5 | Difference readout kept, from the embedded V3.1 cell (R1 option 1). No grid is fetched at run time |
| D6 | "about 16:12–16:58 UTC" (times decoded from the records) |
| D7 | The June path may be shown at the same time; a note names both dates |
| D8 | C wording in Sources only: the June orbit 76313 finding, "0 of 981,400 spot slots" |
| D9 | A separate button, "Turn to the 2013 pass". Opening the layer does not move the camera |

## 4. GPT's four implementation notes

1. **Embedded-cell verification fails closed.** `build_lolapts.py verify()` recomputes the containing 0.125° cell from the stored coordinates for every point. It checks the value against the pinned V3.1 grid (gz `d38d9a9f…`, 6,933,600 B; raw `80decf67…`) and stops on any mismatch or withheld value it did not expect. The runtime also rejects out-of-range cells. Withheld (−32768) is kept apart from zero and never enters a subtraction. `--negative`: **7 of 7** faults rejected (`builder-negative.json`).
2. **Actual visibility and CSS-pixel picking.** `facing()` uses the surface normal against C−P. `nearest()` picks in CSS pixels: 12 px by mouse, 20 px by touch, 24 px for the centre read. Ties go to time, then detector. Clicks off the globe go to `anyPoint` subscribers with null lat/lng. A click is consumed only on a pick.
3. **The deadline settles the operation.** `open()` has a 20 s deadline, a generation token and an AbortController. Elapsed-time and token checks run before anything is published, so a late answer is dropped and the layer is undrawn.
4. **Pinned schema and honest performance.** The builder enforces the dat, label, format, rule (`b21bfad0…`) and grid pins. The runtime checks the gz length and sha, gunzips, checks the raw sha, then validates the header constants exactly (`T0_MS`, `T0_TT`, `PERIOD`, counts, identities), every point and every segment. Performance is measured in §7 and limited in §9.

## 5. Asset

`assets/moon/lola/lolapts2-132161507-s28-R1.bin.gz`: gz **81,554 B** `649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a`; raw **113,418 B** `18927bba7f4ccfcdd682056d0f6260bed67069bda30c44d029038ec614553163` (Python 3.13.18, zlib 1.3).

- `--check`: the committed asset equals a rebuild byte for byte (`builder-check.json`).
- Against the rev 2 prototype (113,113 raw / 81,329 gz): the production header is 305 bytes longer because it carries the pins. The points and segments are the same counts. The proposal marked those figures as a prototype measurement.

## 6. Tests

- **Preview suite** `phase1/moon-lolapts-ui.test.cjs`: **101/101** on the candidate files (sections A–H).
- **Breaks: 11 of 11 caught** (`breaks.log`). Each mutates the served code; the suite must fail:

| Break | What it removes | Result |
|---|---|---|
| noface | far-side test | 99/101 |
| consume | click consumed without a pick | 100/101 |
| nogen | both generation guards (caught by B6b, abort off) | 100/101 |
| nodispose | disposal of replaced particle objects | 100/101 |
| nohdr | header-constant check | 98/101 |
| noorder | detector/time order check | 100/101 |
| noseg | segment-order check | 100/101 |
| noelapsed | deadline check before publishing | 100/101 |
| replace | a new subscriber replaces the earlier ones (height readout lost) | 97/101 |
| nocellchk | cell range check | 100/101 |
| notouch | touch pick radius | 100/101 |

- **Builder:** `--check` byte-identical; `--negative` 7/7.
- **Affected suites, rerun on the candidate tree after the last change:** moon-globe 67/0, moon-lro-path 68/0, moon-lit 138/0, moon-height-ui 120/0, moon-diviner-ui 178/0, moon-lend-ui 89/0, moon-lamp-ui 108/0, moon-minirf-ui 118/0, moon-crater-ui 51/0, moon-lroc-ui 78/0, sky-moon-texture-ui 197/0.
- **animals-tab-ui 314/9: expected.** The 9 are byte pins: 13q `moonglobe.js` and eight 13e `moon.html` pins. They need the narrow pin-maintenance commit at the RC stage, as with every earlier Moon release. Nothing else fails.

## 7. Measurements (SwiftShader software renderer, headless Chromium, 1000×900; `perf.json`)

- First use: load 148 ms, apply 12 ms (suite run: 112 / 5 ms).
- Draw calls: 1 with the layer off; 132 with it on (131 particle sets including the outline, plus the globe). Points drawn: 11,626.
- Frame render: median 0.1 ms off and 0.2 ms on; p90 0.4 ms off and 1.9 ms on.
- Repeated off/on toggles, 5 times: 618–728 ms each, including the cached revalidation and redraw.

## 8. Screenshots (`reviews/evidence/2026-11-29-moon-lolapts-ui/`)

- `ev-whole.png` `00f14ea6…`: the whole pass on the default view. At globe scale the markers merge into a band.
- `ev-closest.png` `931fcf61…`: the closest zoom.
- `ev-height.png` `090b7e84…`: over the height map, with the dark outline, a selected frame and the ring.
- `ev-readout.png` `c2bb58e1…`: the grouped readout for frame 1036 at 16:32:40 UTC, 5 of 5 returns. Each return shows its height, its V3.1 cell and the difference, with the caveat "consistency between two LOLA products, not accuracy".

## 9. Deviations from the proposal (for GPT and Chad)

1. **A dark outline set** (`#0b0d12`, 2 px larger) under the coloured markers. Without it the markers vanished on the height map, which uses the same colours. GPT's note 4 asks for legibility "alongside other science textures"; the proposal did not specify an outline.
2. **Stacking by draw order, not altitude.** All sets sit at the same altitude (0.003). The depth buffer cannot separate offsets this small, so the outline covered the colours. Order is now outline → ring → halo → colours (`renderOrder` 10–13). Only the colour set writes depth. Test F1b checks this.
3. **Asset bytes:** 81,554 B against the prototype's 81,329 B. The difference is the pinned header (§5).
4. **Control block placement:** after `mg-lroc-panel`. The first placement broke LROC test J3; LROC now passes 78/78.

## 10. Open limits (not verified)

Real phones, Safari, a screen reader, hardware GPU rendering and device memory are unverified. The measurements above are a software renderer only. The +0.964 s label-end check is still unresolved; nothing in the preview depends on it. The asset is thinned to one frame in 28, so a gap on screen reflects both the thinning and the checks; the page says so.

## 11. Next

GPT's preview review. Then, on Chad's go, the RC stage: Sources/REGISTER, the Animals pin maintenance and the served manifest. Then GPT's release review and Chad's own Approve line naming the RC commit. 12c stays queued.
