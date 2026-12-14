# Unified Workspace — Stage 2.b Moon focused recheck (14 Dec 2026), for GPT

**Go:** Chad, 14 Dec 2026:

> "Bro, file GPT's review and evidence unchanged. The Stage 2.a gate disposition is accepted. For Moon, take option (b): reach Earth view through the phone chooser, recalculate LRO drag/pixel coordinates after scrolling, and check Apollo's intended "Sites and passes" placement. Keep the original behaviour checks and tolerances. Complete the blocked paths and demonstrate the relevant faults still fail. Reuse unchanged evidence; no blanket rerun of every suite is needed. Record the corrected dependency setup and a rough time breakdown. Return the focused recheck before Animals, Earth or shared-header work. No merge or deployment."

**Branch and filing:**
- Branch `uw-stage2b-moon`; nothing is merged or deployed, and main is still `3b0b531d`.
- GPT's Stage 2.b review and its evidence zip are filed unchanged at `06ae0c61`. The sha256 values match the originals:
  - review: `83bbaf94…1e46`;
  - evidence zip: `77f1847a…bbd6`.
- The recheck commit follows. Evidence: `reviews/evidence/2026-12-14-unified-workspace-stage2b-moon-recheck/`, with `RUNS-SUMMARY.txt` as the one-page receipt.

## 1. What changed

### Test harness: a thin shared adapter plus edits to three suites; no suite was forked

**`phase1/uw/proof/uw-adapter.cjs`** (new) changes only how a test reaches a control or a screen point:
- **`mode(p)`**: reports `proof` or `released` from the page itself, and waits for the gate-loaded host. Each adapted suite prints its mode in its result line.
- **`press(p, sel)`**: a real Playwright click.
  - If the control is inside the closed phone chooser, it first makes a real click on "Choose…", requires the sheet to open as a modal, then clicks the control and requires the sheet to close by itself.
  - It never uses a DOM `.click()` on a hidden element. An unreachable control fails at this step, loudly.
- **`dragPoint(p, sel)`**: a drag start point taken after whatever scroll or focus the test has already done.
  - It finds the on-screen part of the element, then the first point that hit-tests to the element itself, with the drag path also on it. A sticky site header is not the globe.
  - On the released page, with the globe fully on screen, this is exactly the old centre.
- **`inView(p, sel)`**: scrolls the element fully into view only if it is not already. On the released page it does nothing.

**`moon-lit` (section E):**
- Every `#mg-earth` and `#mg-lit` press now goes through `press()`. At phone width that means through the chooser.
- The two real drags (E11, E17) take their point from `dragPoint()` after the preceding presses. New rows E11a and E17a assert that the point is on screen and on the globe.
- **New rows EU0–EU6 and "EU: no page errors", proof layout only.** They resize between phone and intermediate widths with the chooser closed and open, and check that:
  - the lighting, Earth-view and measured-map state is kept;
  - the measured-map lock is kept;
  - focus is left on something visible.
- New fault `BREAK=earthdead`: the Earth-view press does nothing.
- Every original assertion and tolerance is unchanged, from E1 to E18.

**`moon-lro-path`:**
- The first real drag now takes its point after focusing "change the time". No scroll step was added, so the focus assertion still tests what it tested.
- New row: "the drag point, taken after the focus, is on screen and hits the globe".
- Pixel probes bring the globe fully on screen first (`inView`; a no-op on the released page) and then compute their coordinates.
- The limb screenshot and section G's paired frames use element captures in place of viewport clips.
- New fault `BREAK=nodrag`: a real drag no longer turns the globe. The existing `BREAK=dragfocus` is kept.

**`moon-lroc-ui`:**
- On the released page J3 is unchanged: its original placement premise (after the LRO readout, before the locator line).
- On the proof layout, J3p owns the new placement. The toggle must be:
  - unique, visible, enabled and tabbable;
  - outside `#mg-ctl`;
  - alone in its own row (`#mg-lroc-ctl`);
  - in a group labelled "Sites and passes", directly in it.
- The panel, locator and readout rows that follow (B onward) are unchanged and still run.
- New proof-only faults: `BREAK=uwmisgroup` (the row moved into Turn and zoom) and `BREAK=uwhidden` (the row not displayed).

The full diff of the suites, `uw-moon.js` and `moon.html` against the reviewed candidate `4e7e2a5c` is `suite-and-host-changes.diff` in the evidence folder.

### Product: one code correction, justified by a defect the new checks found

**EU2 found a real proof defect.**
- What happened: narrowing from intermediate to phone width while focus was inside the in-place chooser collapsed it into the closed sheet, and focus fell to `<body>`. The suite result before the fix was `moon-lit [E] [proof]: 43 passed, 1 failed`, with EU2 showing `focus: BODY`. That was a console run; its log was not kept.
- Fix in `uw-moon.js` (`place()`): when the in-place chooser collapses and held focus, focus moves to the visible "Choose…" button that reopens it.
- Restamped with a fresh key: `uw-moon.js` 202612142005 → **202612142045**. `uw-moon.css` is unchanged at 202612142012.
- `moon.html` changes only in that key inside the gate. No Moon module or stylesheet changed: `moon-confine` passes, and stripping the gate block still restores released `moon.html` exactly.

**Checks rerun because the host changed:**
- `moon-preserve` at 1280, 1000 and 390 px: PASS.
- The phone sheet check: PASS, and both of its faults fail.
- `moon-shift`: PASS.
- Globe-unavailable: PASS.
- Pins, keys and confinement: `pins-faults` passes 34 of 34.

## 2. Results (served product = this commit; test-file changes as above)

| Run | Proof layout (forced) | Released page |
|---|---|---|
| moon-lit, full | **146/2** and 144/4 in two runs. Every failure is G10/G15 (below). E complete: E1–E18 and EU0–EU6 all pass | 139/1 (G15, same flake) |
| moon-lro-path | **68/1**. The drag, focus and readout-in-place rows pass. The one failure is the limb pixel (below) | **69/0** |
| moon-lroc-ui | **78/0** (J3p) | **78/0** (J3, original) |

Notes on the counts:
- Row counts grew only by the new rows: moon-lit gained E11a and E17a in both modes, plus EU0–EU6 and "EU: no page errors" on the proof layout; moon-lro-path gained one drag-point row.
- Sections A–D, F and G of moon-lit were 104/0 on the previous proof tree and are reused, not reattributed. The full runs above include them.

### Faults (each fails at the assertion it protects, not at a hidden control)

| Fault | Proof layout | Released page |
|---|---|---|
| `earthdead` (Earth-view press does nothing) | 20 failures in section E. They include **E8 itself (reached through the chooser, no timeout)**, E1, E2, E5, E7, E9, E10, E14, E18 and EU0–EU3 | 16 failures (E1, E2, E5, E7, E8…) |
| `nodrag` (a real drag does not turn the globe) | "a real drag of the globe moved the view" fails | same row fails |
| `dragfocus` (pressing the globe takes focus) | "after the drag, focus is still on 'change the time'" fails | (existing fault, kept) |
| `uwmisgroup` (Apollo row moved into Turn and zoom) | J3p fails (`inCtl: true`) | n/a |
| `uwhidden` (Apollo row not displayed) | J3p fails (`vis: false`). The suite then stops when B tries to press the hidden toggle, which is expected for an unreachable control | n/a |
| Sheet non-modal / no focus return | fail at every size | n/a |

One extra line appears in the dragfocus and nodrag proof runs: the limb-pixel probe, the same sub-pixel case described next.

## 3. Results that remain carried (not fixed here, and no tolerance widened)

### moon-lro-path, limb pixel probe (proof layout)

This probe samples the screen pixel at the projected marker point in the limb pose. Results:
- **Rendering is identical.** At the limb pose, the element captures from the proof layout and the released page are pixel-identical: 1,047 marker pixels in the same positions.
- **The probe misses by one pixel row.** It lands 1.4 px above the drawn marker. The released page passes only because of where its globe happens to sit on a sub-pixel boundary.
- **Demonstration on the released page itself** (`diag-lro-limb-subpixel.cjs.txt`):

  | Globe shifted by | Sampled colour | Probe |
  |---|---|---|
  | 0 px | (192, 159, 94) | passes |
  | +0.4 px | (192, 159, 94) | passes |
  | −0.218 px | (5, 7, 11) | **fails** |

  The −0.218 px case reproduces the proof's sub-pixel offset of .766 against .984.

So this is an existing one-pixel fragility in the test, not a proof regression. Options for GPT:
- sample the marker in element space at its drawn position or radius (a test change you would need to accept);
- leave it carried.

I have not changed the probe or its tolerance.

### moon-lit G10/G15 (both modes and the clean base)

**Narrow look, as you allowed** (`diag-g10-capture.cjs.txt` and the PNG; released page, table 404):
- In 6 runs, 5 had a difference of 0 and 1 had 758 differing pixels.
- In the failing run, almost all differences are exactly 4 levels, scattered across the disc. The threshold is "more than 3". The difference was the same 2 s later.
- The state is always `unavailable` with the shader uniform off.

This looks like a SwiftShader rounding difference sitting right at the threshold, not a lighting failure. I found no deterministic capture condition that removes it without changing the comparison, so it stays carried with its counters and assertions unchanged.

### moon-lroc `BREAK=inctl` cannot apply (pre-existing)

Its pattern expects `</fieldset>\n    </div>\n    <p id="mg-lit-read"`, which is no longer in `moon.html` on released main `3b0b531d`, on the base `b0b73a45` or on this branch.
- It is test maintenance of the same class as the Landsat `loader-no-pagehide` pattern. It is not fixed here.
- The proof's equivalent protection is `uwmisgroup`.

### Other carried items

- **Mini-RF Sources wording:** a baseline failure, unchanged.
- **Counts notation:** LOLA returns are written as **41/41 passed** and **125/125 passed** from now on, as you asked.

## 4. Test environment (corrected dependency setup)

See `phase1/test-env/README.md`, `package.json` and `package-lock.json`.
- **Install:** `npm ci` into `/home/claude/spike` from the committed manifest and lockfile, in place of ad-hoc `npm install --no-save`.
- **Pinned versions:** globe.gl 2.45.0, pngjs 7.0.0, astronomy-engine 2.1.19, satellite.js 6.0.2, and the five @fontsource families.
- **Verified:** `npm ci` from these two files in an empty directory gives the same `globe.gl.min.js` bytes.
- **Private inputs:** the README records the Moon source files staged from the Mac (names, bytes, sha256 and cache location). They are outside Git, the Mac originals are untouched, and there is a cleanup note.

## 5. Rough time breakdown

All times are SAST wall clock. "Machine" means SwiftShader browser runs on the two-core container while I waited.

**The Stage 2.b proof, 13:04–20:22 (about 7 h 20 min)**, from commit times and run logs:

| Work | Rough share |
|---|---|
| Stage 2.a gate disposition and receipts | ~1 h (12:46–13:47) |
| Moon census and contract | ~0.5 h |
| Host implementation (`uw-moon.js` and `.css`) | ~1–1.5 h |
| Environment: source-data staging, the `--no-save` package loss and reinstall | ~0.75 h |
| Diagnosis and fixes of the 5 proof defects: freeze, order specificity, fold, sticky bar, controls moving | ~1.5 h |
| Machine time for test runs (three full suite sets at ~55 min each; two partial sets lost to the package loss and to fixes; preservation, sheet and fault runs) | ~3 h, overlapping the rows above |
| Report and packaging | ~0.5 h |

**This recheck, 20:32–21:50 (about 1 h 20 min):**

| Work | Time |
|---|---|
| Filing and test-environment manifest | 10 min |
| Adapter, moon-lit E and the EU rows, including finding and fixing the EU2 defect | 15 min |
| moon-lro-path, including limb sub-pixel diagnosis | 25 min |
| moon-lroc J3p | 10 min |
| Focused runs and faults (machine) | 20:53–21:40 |
| G10 narrow look | 10 min |
| Report and packet | 15 min |

**What this suggests for later pages:** the reusable pieces now exist: the adapter, confinement, the preservation and sheet checks, and the test environment. The dominant cost was machine time for full suite sets and the rework they exposed. A later page's estimate should come from its own suite count and complexity, not from this run.

## 6. Held and carried

**Held:**
- Stage 2.c/d (Animals, Earth, shared header);
- merge and deployment.

**Carried:**
- foreground bfcache verification, a gate before Signals expansion or an RC;
- Safari, iPhone and VoiceOver passes;
- §5 6× and C5/C6;
- Earth register imagery (NOAA-20 vs NOAA-21) and NSIDC card citation visibility, before Earth layout work;
- C1 protected; the SIGNALS remainder paused;
- NOAA XRS recheck on or after 18 Dec;
- ATAP follow-up after 15 Jan 2027, drafted to Chad first;
- the connected-exploration direction note: future planning only.
