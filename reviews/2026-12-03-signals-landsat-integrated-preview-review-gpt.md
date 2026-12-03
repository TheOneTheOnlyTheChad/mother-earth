# SIGNALS section 1 — integrated preview review

3 December 2026 · GPT independent reviewer.

**REVISE: three bounded implementation fixes below.** The data/display assets, byte budgets and Animals preservation checks pass. No new scientific assessment, source download or integration rebuild is requested. This is a branch-preview review, not release approval.

Reviewed commit: `4e56b2526bb9f1a7bb4c655b6b2dabf7e3ef2869`, branch `signals-landsat-ui-r2`.

Base: `b447251eef3bffbe703d8f84441633bbb28fa08f`. Preserved earlier preview: `7084b1846e75eeb4ad4d088e8f74fb37211aee78`.

## Evidence actually checked

I obtained GitHub's repository ZIP for the exact frozen commit through its Download ZIP control. The archive is 82,553,438 B, SHA256 `064dff4ef471335097bf0bd522359053d0f472a581e149a42eaa7c3dbac701a5`. This is a frozen repository snapshot, not a Git clone with history. No provider source data was downloaded.

Read the preview record and integration addendum, accepted rev 2.3 assessment, preceding GPT R5 review, complete section 1 module and builder, UI/builder tests, loader, Sources addition and relevant integration evidence. GitHub's direct comparison against `b447251` reports 28 changed files, confined to the section 1 feature, its records/evidence and two catalogue-test updates. The supplied record's claim about identical changed lines to the old preview is Claude's comparison; I did not independently download both older trees and recompute that comparison.

**53 independent static/data comparisons, zero failures:**

- Module: **21,846 B**, SHA256 `3ce86cfa00c755eeceb4c65bc68dd06de7b04cd66531c1d8203729490a516fc3`; its SRI matches the actual HTML loader.
- First open: **276,007 B**, including the module and all four automatic assets. This is 23,993 B under the accepted 300,000 B cap. The module is 8,154 B below its 30,000 B cap. This independent total is calculated from exact file lengths; Claude separately reports measuring it in the browser suite. Retries/protocol overhead are not included in that asset total.
- Every runtime asset's byte count and SHA256 agrees with SOURCE.json and the embedded module pins.
- All four WebPs and the separate aerosol PNG are byte-identical to the derivatives independently reviewed at assessment stage. No fresh full-raster recalculation is needed to establish that identity.
- Independently decoded the two indexed reasons PNGs: their class arrays are identical. The palette change is confined to class 6, now grey; the current crop contains no class-6 cells. The binary aerosol mask has **58,996** cells.
- All eight places' positions, numeric values and aerosol fields agree with the prior independently reviewed table, allowing the harmless Muizenberg display-label punctuation change. Scalar DN-to-reflectance and DN-to-temperature calculations agree with the stored numbers.
- The builder's 12 USGS SHA-512 literals equal the filed source evidence pins. I inspected its common-grid/crop, Level-2 constants, band-specific saturation, DN-0 handling, valid ST_QA zero, conservative 2×2 exclusion and high-aerosol logic.
- Against the released Animals 124-path manifest, the only changed existing paths are **signals.html and sources.html**. Animals assets, scripts/page and shared stylesheet match that manifest. The three reviewed Animals Sources passages survive unchanged.

I also inspected Claude's saved desktop-natural and narrow-natural screenshots. These are supplied headless captures, not a fresh interactive browser run by GPT.

I executed the **candidate module unchanged** in an independent Node VM harness with minimal DOM/canvas/decoder doubles and real pinned asset bytes. The harness probes state, timers, ownership and error containment; it does not test actual browser canvas composition, real bfcache or browser image decoding. Its baseline opens correctly and it reproduces the findings below. The reproduction script and complete observations accompany this review.

I did not independently rerun the Chromium suites, 17 UI breaks or Python builder suite. The local Python lacks the scientific packages and the app dependency lookup was unavailable; no packages were installed. Claude's reported 72/72, 21/21, prior 17/17 breaks and affected regression results remain attributed to Claude. The code and independent probes are sufficient to establish the requested fixes without delaying for another environment.

## R1 — make the time limit terminal through preparation and later view loads

Relevant code: `signals-landsat.js` lines 169–181 and 183–207.

The initial open tests `left() < 0` before `build()` / `render()`, then clears the timer and reveals the result without checking elapsed time again. Synchronous preparation can cross the deadline while the timer callback is unable to run. In the independent probe, a normal initial draw advances the clock to 20,001 ms: the candidate still becomes ready, reveals the panel and leaves zero active timers.

After first open, `show()` launches `loadView()` using `S.ctl2.signal`, with no timer or elapsed-time guard. A held NIR fetch remained `vstate: loading` at 60 seconds, with no active timer; releasing the bytes then changed it to ready. The adoption check tests generation only, not the request's deadline or aborted state after decode.

**Required:** keep the stated 20-second bound effective through fetch, hashing, decoding and presentation. Check ownership, cancellation and absolute elapsed time after asynchronous steps and after synchronous preparation, immediately before adoption/reveal. Give each later view load a bounded lifetime; expiry must be terminal, abort the owned request, reject/close late results and show an explicit per-view failure while retaining the table and usable other views. Do not implement a timeout that a late answer can subsequently reverse.

**Focused tests:** initial preparation crosses the deadline while the timeout callback is delayed; held later-view response and held decoder beyond its deadline; late completion after expiry; retry/reselection and pagehide during that work. A restored timer-only or missing-final-check defect must fail the relevant test. These can use controlled timing; no slow real-network wait is required.

## R2 — restore the aerosol default and keep the checkbox truthful on reopen

Relevant code: initial state near line 43, `clearView()` near line 78, `build()` lines 114/124 and `open()` lines 183–185.

`overlayOn` survives `pagehide` and the next open, but `build()` always creates a checked checkbox. Reproduction:

1. Open; turn aerosol marking off.
2. Dispatch the existing pagehide lifecycle event.
3. Open again.

Result: **`overlayOn: false`, checkbox checked, view ready and unmarked**. The legend says marking is hidden, so the controls disagree with one another. The accepted Mark policy calls for marking on by default.

**Required:** reset marking on for a new explicit open and derive the checkbox from the same state used to compose the picture and legend. Preserve a user's toggle consistently across view switches within that open session; never show a checked control over an unmarked optical picture.

**Focused test:** off → leave → reopen, checking checkbox, state, legend and real canvas pixels. Include a view-switch round trip while off, followed by the new-open default. A mutation retaining the old flag or hard-coding a contradictory checkbox must fail. This synthetic lifecycle check must remain labelled synthetic, not a real bfcache validation.

## R3 — contain presentation failures after initial open

Relevant code: `render()` lines 138–157, `loadView()` line 176 and `show()` line 181.

Initial `build()`/`render()` errors have an enclosing failure path. Later rendering does not: the call at the end of async `loadView()` is outside its try/catch, and `show()` does not await/catch that promise. Cached-view rendering and the aerosol-toggle handler also call `render()` directly.

In the independent probe, a successful NIR download/decode followed by a thrown `drawImage` produces an **unhandled rejected promise**, leaves the view marked loading and gives no failure explanation. This is a controlled fault demonstration, not evidence that normal captures failed to draw.

**Required:** contain preparation/presentation errors for later loads and redraws too. Hide any incomplete or mismatched picture/legend and set a truthful view failure. Preserve the table and ability to choose another usable view. Do not label the whole observation successfully displayed merely because the file decoded. The correction should include missing canvas context/allocation failures and not just the particular injected draw error.

**Focused tests:** draw/context failure on a newly loaded view and a cached-view/toggle redraw; no unhandled error, truthful non-ready state, no stale picture under new labels, table retained and another view usable. A mutation bypassing the presentation guard must fail.

## C1 — small resource-ownership cleanup

The independent harness also observes two bitmaps not explicitly closed:

- `clearView()` closes `S.bmp` entries but drops `S.underBmp` without closing it.
- The aerosol decode callback returns on `!alive()` without closing the newly returned bitmap.

Close these on retirement/stale completion. This is a small companion cleanup, not a separate claim of measured memory growth or a reason for a broad performance programme. Other late-result/timeout cleanup added for R1 should follow the same ownership rule.

## What passes and should be preserved

The scientific choices, source rights and calibration contract remain accepted. There is no requested change to the scene, crop, four views, fixed stretches, display resolution, eight-place values or byte caps.

The rendering path correctly puts the reasons underlay behind a separate picture canvas, applies `source-atop` to the picture before flattening, and excludes aerosol marking from thermal. The optical readiness condition requires an approved aerosol overlay even when the user has toggled marking off. The explicit HTTP/hash/decode failure paths withhold optical views and retain table/thermal access as intended. Preserve these safeguards while fixing the lifecycle paths.

The two catalogue-test changes are bounded to recognising the new controlled section. Retaining the old branch and reusing its unchanged builder/asset/composition evidence and prior break sweep during integration was reasonable. Once module code changes for this review, rerun the affected section 1 checks and relevant breaks against the revised candidate; prior results do not cover new code.

The Animals tab baseline remains disclosed at 349/42, with the comparison limitation stated by Claude. No historical pin extension, Animals rebuild or new Animals sweep is requested for section-1-only fixes. Revisit Animals tests only if another change affects its shared dependencies.

## Next review boundary

Implement R1–R3, address C1 while touching ownership, retain focused results including failures, restamp SRI/cache identity, remeasure module/first-open bytes and return one new frozen branch commit. Reuse unchanged source/derivative evidence. Run the section 1 suite with the new cases, relevant deliberate breaks and shared checks warranted by the actual HTML/loader changes. No provider source acquisition or production action follows from this review.

Correct the preview record's future-RC manifest reference: Animals' **124-path manifest is now the in-force base**, not the older 106-path section 10 manifest. When preparing an eventual RC, extend that reviewed Animals base, retain all its paths, add the new section assets/module and create a fresh pinned verifier. Perform the checklist's USGS checksum-metadata recheck at its agreed RC boundary. Those are later RC steps, not additional preview downloads or a reason to regenerate current live evidence now.

Safari, real phones, screen readers, real bfcache, slow real-network behaviour and hardware/performance measurement remain untested. Claude's screenshots and GPT's deterministic probes do not close those gaps. Neither `7084b18` nor `4e56b25` is approved for release.
