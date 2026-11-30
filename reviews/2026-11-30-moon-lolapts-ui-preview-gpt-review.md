# Moon 12b — LOLA detector-return preview: GPT review

30 November 2026 · Independent review for Chad and Claude.

**Verdict: HOLD for two focused lifecycle fixes before the release-candidate stage.** Reviewed candidate: `e3ae57eb510364fdb87601583a30c9f24ab79778`, branch `moon-lolapts-ui`, base `710e71f`.

The data, embedded-cell comparison, normal interaction design and outline idea are supported. I reproduced a deadline bypass during drawing preparation and incomplete cleanup after partial/late particle registration. Fix those with targeted tests and return the replacement exact candidate. This is not a request to redo the assessment, reacquire sources or repeat a broad suite sweep.

Nothing was merged, deployed or fetched from PDS in this review. 12c stays queued.

## 1. Material and independent checks

All **19** delivery checksums match the Mac review files. Independently fetched the runtime files, builder and asset from GitHub at the full candidate commit; the delivered copies match those exact files.

Read `moonpts.js`, the additive dispatcher change in `moonglobe.js`, page/CSS changes, production builder, focused suite, supplied clean/break summary logs, builder reports, performance record and screenshots.

The production asset is:

- **81,554 B gzip**, SHA-256 `649accc363d99bd318684c83dda4931cd5f093458873360f4d8b84f773083d1a`;
- **113,418 B raw**, SHA-256 `18927bba7f4ccfcdd682056d0f6260bed67069bda30c44d029038ec614553163`.

Rebuilt the production raw bytes using the delivered builder and retained, pinned source/label/format/rule/grid. They match the candidate exactly. The builder verifies all **5,813** embedded cells and **3,297** segments, with no native-versus-stored cell-index differences or withheld cells in this pass. Independently reran its **seven negative controls: all rejected**.

The production points and segment bytes are also **byte-identical to the previously independently checked LOLAPTS2 prototype body**. Only the header changes, by 305 B. That increase is accounted for and accepted. I did not require compressed rebuild identity across my different Python/zlib environment.

For lifecycle checks, executed the **actual candidate module** in a separate DOM/globe fixture with real asset decompression and SHA validation. The fixture models particle registration/removal and injects controlled preparation failures/delays. It is a code-path check, not a GPU/browser-performance measurement. Normal loading succeeds with 131 particle sets; the three fault observations below follow from the same module without removing its guards.

## R1 — elapsed deadline is checked before, not after, drawing preparation

`open()` checks elapsed time after obtaining/validating the data, then calls `draw()`. After `draw()` it checks only the generation token before setting `state = 'shown'`, subscribing and clearing the timer.

A synchronous particle-preparation stage that runs past the deadline can delay the timer callback itself. Since there is no elapsed check after that stage, the candidate can publish the result and clear the timer after the 20 seconds have already elapsed.

**Independent reproduction:** advanced the fixture’s monotonic clock by 21,000 ms inside the actual globe particle setter during preparation. The real candidate finishes with:

- `state: "shown"`, `drawn: true`, `subscribed: true`;
- `ms.apply: 21000`;
- 131 registered particle sets.

This reproduces a contract failure under a controlled stall; it is not a claim that the normal supplied run took 21 seconds. The supplied B10/noelapsed test delays validation **before** the existing elapsed check, so it does not exercise this later boundary.

**Required fix:** treat preparation as part of the bounded attempt. Recheck cancellation, token and absolute elapsed time after all preparation that precedes publication, and clean up the attempt before showing a failure if it crossed the limit. If the library defers actual scene creation, explicitly define and test the boundary between preparation and commitment; do not call an asynchronously pending preparation complete merely because the setter returned.

**Focused tests:** cold load and cached reopening with preparation held or made to cross the deadline. After release, neither may become shown, subscribe or leave particle objects. Retry should then succeed without changing the current science texture, lighting, path or camera. Restoring the pre-fix behavior must fail these tests.

## R2 — cleanup must cover partial registration and delayed removal

There are two related ownership gaps.

### R2a. A preparation failure can leave particles while the state reports nothing drawn

`draw()` sets `S.drawn = true` only at its end. `undraw()` clears the library’s particle data only when that flag is already true. If the library registers particle data and then a later step throws, the catch path calls `undraw()` while the flag is still false.

**Independent reproduction:** the fixture registers the requested sets, then throws during the particle setter. The real candidate reports:

- `state: "failed"`, `drawn: false`, `sets: 0`, `subscribed: false`;
- **131 particle sets and scene objects still registered**.

The exception is contained as a message, but the visual/resource side effect is not rolled back.

### R2b. Deferred cleanup silently gives up

`free(before, tries)` retries only through 20, at 30 ms intervals. If an old object is still in the scene at the final retry, it is neither disposed nor tracked for later disposal. Library ticks or rendering can be delayed beyond that window, including in a background/throttled tab.

**Independent reproduction:** loaded normally, requested a redraw while holding the library’s replacement application, let all retry callbacks expire, then applied the replacement. **None of the 131 removed old geometries had been disposed.** The candidate no longer has a cleanup path scheduled for them.

**Required fix:** own the resources from the moment registration/creation begins, including uncommitted attempts. Cleanup must not depend solely on the successful-draw flag or on a short polling window. Dispose each owned geometry/material once it is safe to do so, even if library removal occurs late; cancel or guard pending order/setup callbacks so an old attempt cannot mutate new state. Do not enumerate and clear unrelated particle resources if another overlay owns them.

A directly owned Points/BufferGeometry with per-vertex colours is one possible way to avoid the deferred library teardown and colour-bucket overhead. It is an implementation option, not a required rewrite. Whichever approach is chosen must make rollback and disposal demonstrable.

**Focused tests:** partial registration followed by a thrown preparation step, delayed replacement/removal beyond the old retry horizon, off followed by immediate reopen, and repeated frame/return selections. Confirm old resources are eventually disposed exactly once, the successful replacement remains valid, subscriptions do not accumulate and other overlays stay unchanged. A simple normal close after 800 ms is insufficient to cover these cases.

## 2. Decisions on the stated deviations

1. **Dark outline: accepted in principle.** It addresses a real legibility problem when points share the height map’s colours. The supplied screenshots make the enlarged markers merge into a continuous-looking band at globe scale. Keep the no-lines geometry and explain that symbol overlap is not a surveyed strip width or continuous coverage. No new scientific meaning should be attached to the outline.
2. **Draw order: acceptable subject to the lifecycle fixes.** Explicit order and depth-write choices can separate overlapping symbol layers. Keep depth testing against the globe and verify the raised markers/highlight do not expose far-side data. Do not disable depth testing simply to make the outline visible.
3. **305-byte pinned header increase: accepted.** Counts and body bytes are unchanged and identities are explicit. The preview’s cost is 81,554 B, not the prototype’s 81,329 B.
4. **Control placement after LROC: accepted.** Retaining the LROC structure and its failure/close behavior is appropriate.

**Additional deviation to record:** the implementation uses **131 colour/outline particle sets** on ordinary opening, rather than the proposal’s single Points object. That is the reported **132 draw calls versus 1** with the layer off. Selection adds highlight work, and each selection rebuilds the sets. The scoped software-renderer result may be acceptable, but this is more than a minor stacking adjustment and should appear in the deviation/performance record. Do not describe the implementation as one drawing object.

The 148 ms initial observation and 0.2 ms median render observation are software-renderer measurements, not phone/GPU guarantees or a proven total frame budget. Keep the slower repeated-toggle figures and the draw-call increase visible as well. There is no requirement here to optimize before the focused fixes unless those measurements reveal an unacceptable cost.

## 3. What already looks sound

- The builder enforces the intended identities, the containing-cell verification is now an assertion, and the seven faults are actually rejected.
- The runtime checks both pins, header constants, point/segment ordering and ranges before using the file; the embedded comparison avoids loading the global height grid.
- `facing()` uses C−P, and the nearest-marker rule has bounded CSS-pixel reach and deterministic ties. The grouped frame readout avoids pretending detector footprints are resolved on screen.
- The ordered dispatcher consumes only an exact `true`, preserves the existing undefined-return science handler, and returns an idempotent unsubscribe function. Its exception isolation is sensible.
- The fixed marker offset, height colours/readout and separation from the June time slider preserve the intended non-terrain scope.

These are code/data findings plus supplied test evidence. I have not independently rerun the full 101-check real-browser suite. The delivery includes its clean summary and the eleven break-result summaries, but not individual complete break and regression logs. Preserve/provide the full **focused** fix logs and changed files with the recheck; the earlier regression results can remain recorded as reported rather than being claimed as independently rerun here.

## 4. Non-blocking implementation details

- The JavaScript palette index uses `Math.round`, while the inherited height texture builder uses half-even rounding. At the theoretical +1,000 m bin tie these choose indices 127 and 126 respectively. There are no +1,000 m points in this fixed payload, so this does not change the delivered markers. Prefer an explicit shared rounding rule and a tie check if claiming generic exact parity; avoid a test that simply repeats the page’s own rounding expression.
- `.mgpts { display:block }` can override the browser’s default `[hidden]` presentation. Include an explicit hidden selector for the readout when tidying this stylesheet, and check the off state’s computed visibility rather than only its `hidden` property. The current close path empties it, so this is not the main hold.
- Carry the unresolved label-end convention, fixed V3.1 comparison identity, and real-phone/Safari/screen-reader/hardware limitations into the eventual Sources/REGISTER work. Do not claim the endpoint check passed or infer timing accuracy from whole-second text.

## 5. Return scope

Fix R1 and R2 and return a new exact branch candidate with focused passing tests and controls that restore the old faults. Rerun the directly affected globe/readout interaction checks; a full repeated sweep is not requested merely for these lifecycle changes. If implementation changes broaden into the common dispatcher or other layer behavior, expand testing to those affected paths accordingly.

Keep the accepted retained data, scientific numbers, owner decisions and marker semantics. No new acquisition, merge, deployment or hub change. The release-candidate work still follows only after this preview recheck passes and Chad gives his go. 12c remains queued.
