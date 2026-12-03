# SIGNALS section 4 — independent branch preview review

1 December 2026 · GPT · page-only branch preview review.

**REVISE before release-candidate preparation.** The scientific assets reproduce, and ordinary playback works in Chad's Mac Chrome. Four loading/lifecycle/accessibility findings below remain. No merge or deployment is approved.

## Reviewed identity and scope

- Branch/packet commit: **`e412b46f484f89e55bf3cfea8f39e29e2280141e`** (`signals-sound-ui`).
- Code, assets and tests: **`e1438cdc45212a6bc4a528ea0634091ce29c9aa5`**.
- Fetched main: **`1d165442af8f0ebf7bf65112126996bd9adf893e`**, unchanged at the check.
- Packet: `~/Documents/ChatGPT/Mother Earth/2026-12-01-signals-section4-preview/`.
- Outer sums: **3/3 match**. All archive files matched their Git blob identities at the packet commit. The difference between the code freeze and packet commit is STATUS, checklist and preview record only.
- Read the preview record, entire module, inline loader, builder, relevant builder/UI tests and submitted evidence. Checked the page and section-3-test differences. `signals.js`, `signals.css` and `style.css` remain unchanged from main.
- Independently checked the module SRI with the submitted checker: **matches**.
- Reran the builder tests against retained NOAA files under the review's Python 3.9 environment: **67 pass / 1 fail**. The failure is the combined byte-identity assertion because `SOURCE.json` records a different environment. I then compared the outputs separately: **FLAC and PNG byte-identical**; `SOURCE.json` equal after removing only `build_environment`. The 36 independent spectral cell checks pass, worst decoded difference **0.248 dB**. Do not report this local run as 68/68; the submitted 68/68 remains evidence from Claude's own recorded environment.
- I did **not** rerun the full Playwright suite or all deliberate breaks here. I inspected the submitted logs and tests, and independently reproduced the findings below in Chrome with the frozen module. The submitted 62/62 and 14 caught breaks do not exercise these missing cases.

## R1 — Audio readiness can bypass the absolute deadline

**File:** `signals-sound.js`, `prepareAudio()` and the final commit in `open()`.

The general timer is cleared before `await prepareAudio(...)`. Audio uses a new timer for the remaining interval, but `oncanplay` calls `finish({ok:true})` without checking the current absolute clock. The final `open()` checks `alive()`, which checks generation/state/abort only, not elapsed time. If the event arrives after the deadline but before the timeout callback runs, audio can still commit as ready.

**Independent reproduction:** served the exact frozen module and assets, with the original module SRI unchanged. An authored test-page prelude held audio `load()`/readiness, supplied the expected duration, then advanced the page's monotonic clock by 30 seconds and invoked the held `oncanplay` before the timeout callback could run. Fetches, asset hashes, PNG decode and rendering used the frozen code normally.

Observed after the callback:

```json
{"state":"ready","viewHidden":false,"audio":"ready","simulatedElapsedMs":30762.3}
```

This is a deterministic late-event/clock reproduction, not a claim that a naturally slow network produced this precise schedule.

**Required:** check elapsed time in readiness/adoption callbacks and immediately before the final commit. Since the visual data is already verified, an expired audio preparation may resolve to the defined visual-only state; it must never adopt ready audio after the absolute deadline. Release that audio and its URL, detach handlers and prevent later events from reviving it. Keep the existing generation protections.

**Test:** an audio-ready callback delivered after the absolute deadline **before** the timer callback; prove no ready-audio adoption and exact cleanup. Restore the old callback/commit path as a deliberate break. Testing a callback only after the timer has already retired it is a different case.

## R2 — The panel is exposed while still loading, before its commit

**File:** `signals-sound.js`, `open()`: `build(); view.hidden = false; drawAll();`, followed by the asynchronous audio preparation.

The entire view becomes visible before audio readiness. In the held-audio reproduction above, the visible state before the late callback was:

```json
{"state":"loading","viewHidden":false,"playDisabled":false,"tableRows":60}
```

Play, Stop and volume look available while `S.el` has not yet been adopted. Play therefore does nothing. The page has neither committed a complete ready state nor labelled/disabled a deliberate visual-only state. A later failure or leaving can still remove what has already been exposed.

**Required:** prepare/measure offscreen and expose the view only at a defined ready or visual-only commit, with the correct controls and reason set first. Rendering needs a measurable size; preserve that without exposing an intermediate panel. Alternatively, explicitly commit a complete visual-only state before beginning a separately specified audio upgrade, but that changes the current contract and needs equally strong upgrade/deadline rules. Keeping the agreed prepare-then-commit design is the smaller correction.

**Test:** hold audio readiness and inspect actual visibility and enabled controls throughout loading; assert the view is hidden until a valid commit, and that visual-only controls are disabled before exposure. A test that checks only the final failure cleanup will miss this fault. Include the old early-unhide path as a deliberate break.

## R3 — Returning with Back leaves a falsely ready, inert player

**File:** `signals-sound.js`, `pagehide` cleanup and missing restore handling.

`pagehide` calls `retire()`, which releases/removes the audio, but leaves `S.state`, the visible ready panel, the hidden Open button and enabled Play control unchanged. A browser history-cache restoration brings back that state without rerunning module initialization.

**Independent reproduction in Chad's Mac Chrome:**

1. Opened the unmodified frozen `signals.html`, opened section 4 and waited for the normal loaded state.
2. Navigated to another local page, then used browser Back.
3. Read the restored DOM: status still said **“Loaded: 60 s of sound and its spectrogram”**, audio elements **0**, Open visible **false**, Play enabled **true**.
4. Clicked Play: clock stayed **0:00.0**, message unchanged, audio elements still **0**. The page offers no recovery control.

**Required:** restore a truthful usable state when a page returns from history cache. For example, reset to a clear “open again” state with a working button, or retain the verified visual observation and offer explicit audio re-preparation. Do not resume playback automatically. Ensure the same cleanup/state consistency if navigation happens while loading.

**Test:** a real navigation away and Back, proving the restore path was exercised, plus a deterministic `pagehide`/`pageshow` test where useful. Verify truthful status, operable recovery, no stale audio/URLs and no automatic sound. Cover loading, ready and visual-only states.

## R4 — The agreed meaningful text fallback without canvas is absent

**Files:** `signals-sound.js`, `decodeGrid()`; UI test 13a; preview record §7.

The preview openly records this deviation, which is good. However, the build contract explicitly included a text alternative without canvas. When `getContext('2d')` is unavailable, PNG decode fails and the module clears the view. Only the static shell survives; the numerical summary and keyboard/readout alternative are never created. The new test asserts clean failure instead of the agreed fallback.

**Required:** preserve a meaningful accessible observation when plotting is unavailable, such as a small precomputed text summary available independently of canvas decoding, with the time/source/units/limits and an honest unavailable-plot message. A large JavaScript PNG decoder is not the only possible solution. Identify any byte/request-budget change explicitly; do not silently redefine the fallback as a clean error. Where a numeric readout remains available, it must use verified data and the same conventions.

**Test:** remove the 2D context and prove the summary/data alternative remains usable and correctly labelled; distinguish this from a corrupt/untrusted asset, where quantitative output must not be invented. The text fallback should not autoplay audio. Retain the separate no-audio path.

If Chad elects to defer this requirement instead, it must be an explicit scope decision carried into the proposal and release limits. This review does not make that decision for him.

## Scientific and visual findings that do not need reopening

- **Scientific asset fidelity:** the decoded clip and encoded spectrogram rebuild exactly from the retained source inputs in my environment. The fixed-cell reference check is independent of the builder's FFT/calibration-column path and passes across the displayed band.
- **Calibration-curve correction:** the distinction between frequency rows in the workbook and rows with defined sensitivity values is valid. The builder now checks increasing, defined calibration coverage through 2000 Hz rather than demanding values through an unused 256 kHz. No additional acquisition is required.
- **Max pooling:** acceptable for this bounded preview, with the on-page explanation retained. It is a display maximum of overlapping cells, not a new higher-resolution PSD measurement. Keep original-cell readouts and summary computations tied to the unpooled grid. At this plot size a selected quiet cell can sit within a brighter pooled pixel; that is an expected consequence, not evidence of a wrong readout. Preserve tests for device-pixel ratios and defined state precedence as the renderer evolves.
- **Table wording:** the table gives one maximum per second, not every cell. The keyboard readout provides access to individual cells. Correct the preview wording “the readout and the table give every cell” when filing the next record.
- **SRI/lazy loading:** the lazy module, embedded metadata, two pinned data assets and unchanged initial styles are appropriate. The measured optional total **537,534 B** is under the agreed **541,241 B** budget. Re-measure after the fixes rather than sacrificing correctness to the 25,000 B module limit; disclose any necessary budget change.
- **Section 3 test change:** widening the catalogue expectation to exactly `#swell` and `#sound` is a justified scope update, not a weakening of the spectrum/data checks.
- **Animals:** the single `signals.html` byte-pin failure remains expected preview debt. Narrow maintenance belongs to RC; it does not excuse any new functional failure.

## Browser evidence and limitations

I opened the exact frozen page/module locally in Chad's Mac Chrome through the connected Chrome extension. Normal opening reached ready with the expected maximum-cell readout. Play advanced the clock to **0:06.7**; Stop reset it to **0:00.0**. End selected the last time cell, with the expected readout at nominal **12:06:59.8**. This is independent desktop Chrome functionality evidence, not an audio-output-latency or listening-quality measurement.

I inspected the submitted 390 px screenshot: the logarithmic spectrogram, colours, readout and summary are present. This does not establish real-phone behaviour. Submitted Chromium playback/cursor measurements remain that environment's evidence. Chad's “comfortably audible” judgement applies to the exact clip file, not a completed cross-browser page test.

Firefox/another engine remains untested. Mac Chrome adds independent execution evidence but is not a second browser engine. Real phones, Safari/iOS audio unlock, screen readers and hardware audio timing remain unverified; no new real-device gate is being invented by this review.

## Recheck requested

Return a new frozen preview correcting R1–R4, with focused visibility, late-readiness, history-restore and canvas-fallback checks and deliberate regressions that fail at their intended assertions. Rerun the builder and affected Signals tests against that exact freeze; retain evidence of any failures honestly. Sources, REGISTER, served manifest, Animals pin maintenance and the final broader affected sweep still belong to the later RC step.

No production files were changed by this review. Temporary local browser tabs were closed. Live section 3, parked Animals, private Sun B and the hub remain unchanged.
