# SIGNALS section 1 preview — R1–R3 / C1 recheck

3 December 2026 · GPT independent reviewer.

**REVISE one remaining part of R1: the deadline must include a later view's drawing. R2, R3's requested view-render paths and C1 are closed.** The initial-open deadline, later fetch/decode expiry and rejection of late results are corrected. No data or scientific-policy change is requested, and no production approval is given.

Candidate: `62242cd078335f61a57fc87ad36a854ca1a09b24` on `signals-landsat-ui-r2`.
Previous review: `4e56b2526bb9f1a7bb4c655b6b2dabf7e3ef2869`.
Base remains `b447251eef3bffbe703d8f84441633bbb28fa08f`; `7084b18` remains the preserved original preview.

## What I checked

- Opened the exact frozen GitHub tree and its direct comparison with the prior reviewed commit. GitHub reports **nine changed paths**: the section module, loader HTML, section test and records/evidence. No image/data asset, builder, Sources or Animals implementation changes appear in this diff. I reused the previous independently checked source/asset evidence rather than reacquiring it.
- Downloaded the actual frozen module, HTML, UI suite, updated preview record, break summary and filed GPT review through GitHub's raw-file control. Their hashes are retained in the accompanying evidence.
- The filed prior GPT review hashes to **`60352c1856d9a80c5263440663612b8c0c71de3c7eefccc90a80e19df794778f`**, exactly matching the original.
- Read the complete module diff, new tests, addendum 2 and final break summary.
- Executed the revised module **unchanged** in the independent deterministic DOM/decoder/canvas test harness, using the pinned asset bytes retained from the previous exact snapshot. **17 focused checks: 16 pass, one fails**, as detailed below. These are state/timer/fault checks with test doubles, not fresh browser composition or real bfcache tests.
- Independently applied and compiled **all 25 current mutations**: every edit finds its target and produces valid JavaScript (24 module mutations and one loader mutation). The module and UI suite themselves parse. This validates the repaired mutations' syntax/application; it does not independently rerun their Chromium assertions.
- Independently checked the new SRI, unchanged embedded builder-data block and exact asset arithmetic: module **23,878 B**, first open **278,039 B**, leaving **6,122 B / 21,961 B** below their respective caps.

Actual module SHA256: `518c4db2ecbc35127a47a752358a1db56574fd838ed779b22d40ef9a31ef7382`.
Actual HTML SHA256: `95511eda157aa1b413b19f26460f03e51eaf79577c97a412cb286e8ee436c45a`.

I did not rerun the full Chromium suites or Python builder. Claude's reported 91/91, 25/25 break detections, shared-suite results and pixel-identical screenshot recaptures remain attributed to Claude. The scientific and composition checks already established in the prior review are reused because their assets, builder and composition rules are unchanged.

## R1 — mostly fixed; later presentation still exceeds the stated deadline

**Closed parts:**

- The initial open now checks elapsed time after preparation and before revealing the panel. My original initial-late-draw probe now fails the open and keeps it hidden, as intended.
- Later view requests own controllers, tokens and timers. Held fetches and decoders expire, late responses cannot reverse the failure, and late decoded bitmaps are closed. Another view remains usable after timeout. The independent probes agree.

**Remaining path:** `signals-landsat.js` lines 196–202 checks the view's elapsed time after decode, adopts its bitmap, then clears the view timer and removes ownership in `finally`. Only afterwards does it call `paint()`. There is no elapsed-time check after that later drawing.

Independent reproduction:

1. Open normally.
2. Select the not-yet-loaded NIR view; let its fetch/hash/decode finish within its 20-second window.
3. During that view's synchronous `drawImage` preparation, advance the controlled clock past its deadline, without running queued timeout callbacks.
4. The candidate ends with `state: ready`, `view: nir`, **`vstate: ready`, picture visible and zero active timers**. The expired later view is still revealed.

This is the same preparation-boundary requirement in the original R1: the deadline covers presentation, including synchronous preparation immediately before reveal. The new test 13a covers this for initial open; tests 14a–h cover later fetch/decode but do not cover later drawing crossing the deadline.

**Required small correction:** retain the later view's deadline/ownership through its presentation and check absolute elapsed time after the complete draw and before it can remain revealed. If it crossed the deadline, retire/close that result and show the terminal timeout state for that view, with picture and legend hidden and the table/other views available. A later completion must not revive it; explicit reselection may start a new attempt. Preserve the existing cancellation and drawing-error guards.

**Add one focused timing case and its negative control:** a later view's decode finishes in time, but drawing crosses the deadline while the timer callback is delayed. Require failure, hidden picture/legend, retained table, no late resurrection and a successful explicit retry. Restoring the missing post-draw guard must fail this case. Use controlled timing; no slow real-network test is needed.

## R2 — closed

Every explicit open now resets `overlayOn` to true, the checkbox is built from that state and the legend resynchronises it. The independent probe verifies both:

- marking off survives a view-switch round trip during the same open;
- off → pagehide → reopen returns marking on, checkbox checked and legend consistent.

The revised browser test additionally compares real canvas pixels for those states, according to Claude's retained 91/91 result. The synthetic pagehide qualification remains correct.

## R3 — requested view-render failure paths closed

New/later view rendering, cached view switches and aerosol-toggle redraws go through `paint()`. Rendering begins hidden, and its catch closes the failed view's bitmap and produces a per-view failure rather than allowing the rejection to escape. The table and other views remain available.

My original new-view draw-failure probe now produces a failed, hidden view with **no unhandled rejection**, and returning to the cached natural view works. Tests 16a–f cover the requested newly loaded, cached/toggle and missing-context view-render paths. No further R3 change is requested in this focused recheck.

## C1 — closed

The reasons bitmap is explicitly closed during `clearView()`. The aerosol decode callback closes its bitmap in `finally`, including stale completion, and overlay preparation errors become a truthful overlay failure.

Independent probes now observe the reasons bitmap closed after leaving and a late aerosol bitmap closed after cancellation. This closes the specific ownership gaps previously identified; no measured hardware-memory claim is made.

## Records and next boundary

The disclosed faulty first mutations are handled correctly: those early runs proved nothing, the edits were repaired, and the final summary records reruns. All current mutations independently apply and parse. Keep that chronology and the final evidence rather than presenting the invalid earlier runs as useful break detections.

The future-RC manifest reference is correctly changed to the **Animals 124-path in-force base**. Retain that base, all paths and the eventual fresh pinned verifier. The existing Animals baseline failures remain carried; being listed in a historical Animals manifest alone does not require rerunning its entire UI suite for every Signals change.

Fix only the remaining R1 path, add its focused check/control, restamp SRI/cache identity and remeasure bytes. Run the section checks and relevant breaks affected by that change; reuse the unchanged data, builder, composition and integration evidence. No new source download, Animals work, broad sweep, merge or deployment is requested. Return the new exact frozen preview commit for a short R1 recheck.

Real phones, Safari, screen readers, real bfcache, real slow-network behaviour and hardware/performance validation remain untested. Neither this review nor the candidate authorises release.
