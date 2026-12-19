# Sun pause preview — independent GPT review

**Verdict: REVISE before release-candidate preparation.** 19 December 2026, SAST. WP1/WP2 are supported by the inspected records and Claude's attributed runs. WP3 needs the bounded corrections below. No production approval, merge or deployment.

Reviewed remote `sun-pause-preview` head **`0af7a8974bc0612b5f883941a30ab5634ef939e6`**, base/current remote main **`e3fc3b51eb01afef7a30ce0c4306764253b9d447`**. Both refs were independently read with `git ls-remote`; candidate/base fetched into the isolated reviewer checkout. Packet read directly at `/Users/chadobie/Documents/Mother Earth/_review/2026-12-19-sun-pause-preview/`.

## Required revisions

### R1 — the reveal guard does not enforce the claimed correct-size condition

Candidate `sunglobe.js` gate, line 235:

`cv.clientWidth === W || ++n > 30 ? cv.style.visibility = '' : requestAnimationFrame(un)`

Only width is checked against a captured target. Height is not checked, and the retry limit unconditionally exposes the canvas even if dimensions still mismatch. The record's statement that the canvas is shown only once it fills its box is stronger than this code guarantees.

Fresh reviewer probe: the gate extracted verbatim and run in a deterministic Node VM model exposes a 558 × 900 canvas against a 558 × 558 container immediately; it also exposes a persistently 1440 × 900 canvas against that container after 30 queued animation callbacks. This establishes the conditional's behaviour under controlled unsettled dimensions, **not** that those scenarios occurred in the supplied Chromium run or a real browser.

**Required:** honor current width and height and the corresponding correctly sized renderer draw before exposing content. Remove the unconditional wrong-size reveal or provide a deliberate safe failure/recovery state. A time/retry limit cannot silently replace the correctness condition. Prevent callbacks from a superseded reveal from exposing a later generation prematurely. Add meaningful delayed-sizing/height-only mismatch and exhausted-wait checks; retain the expired-picture first-draw/retained-canvas protections. No cap increase is approved by this request; report a demonstrated cap departure if needed.

### R2 — API-absence fallback can strand a hidden-start globe

The reviewed degraded mode is document-visibility-only when IntersectionObserver is unavailable, preserving previous drawing behaviour. The code still pauses for a zero-sized element, but its automatic triggers are only IntersectionObserver and document visibility. `start()` also calls the gate. There is no stage-reveal trigger without the observer; the resize path changes dimensions without invoking this gate.

**Sequence:** no IntersectionObserver → library finishes while the viewer globe stage is hidden → `start()` calls `gate()` → zero box pauses and hides the canvas → choose a globe tile while the document stays visible → no observer callback or visibilitychange invokes the resume gate. The canvas can remain hidden/paused. Returning from a hidden document while the stage is still hidden can reach the same state. The supplied no-IO check starts with a visible globe and does not exercise either recovery sequence.

Fresh isolated gate probe confirms zero-box pausing followed by a non-zero box leaves the model paused, with no queued callback and only a visibilitychange listener. This is a code-path finding and deterministic model reproduction; **real DOM/library reproduction remains for the revised preview**.

**Required:** make the no-IO behaviour match its disclosed contract, or provide a reliable stage-reveal recovery and explicitly review any changed fallback contract. Test no-IO late hidden start→reveal and no-IO document hidden→visible while stage hidden→tile reveal. A synthetic event added only by a test must not mask a missing visitor-path trigger.

### R3 — enforce and distinguish the timing criteria

The focused suite collects reveal times, but its normal, scroll and late-start assertions do not compare them with the reviewed ≤100 ms target. Consequently its 29/0 result is not a pass of every timing target. Add explicit checks for whichever target Chad accepts, and a meaningful timing fault/delay control. Missing or nonfinite timestamps must fail.

Be precise about the quantities: the original assessment's ≤100 ms target was to an **actual renderer draw**. The late-start evidence has first draw **69.4 ms** and canvas-unhide observation **136.7 ms**. The latter exceeds a proposed ≤100 ms *visible-content* target, but does not itself show failure of the original actual-first-draw timing target. A MutationObserver timestamps the canvas being made visible; it does not measure the browser's painted/composited frame. Correct size/content is a separate requirement even where the first draw is on time.

**Recommendation to Chad:** accept the observed 136.7 ms cold/late-start unhide as a disclosed bounded performance exception once R1/R2 are resolved; keep ordinary reveal targeting ≤100 ms. Record any approved visible-content exception explicitly with its scope and finite upper target before calling it an acceptance check. This recommendation does not waive wrong-size content, permit an indefinite blank canvas, approve new bytes or authorize production. Report fresh measurements if the fix changes this case.

## Supported portions and departures

- **Canvas hidden while paused:** sound refinement of the retained-image requirement, within the accepted scope. Its implementation still needs R1's guard/recovery correction.
- **WP1:** accepted decisions are recorded; B is blocked outside Sun, S14 resolved, S14a accepted and S14b's historical coverage gap retained. Filed prior recheck text has the same Git blob as the reviewer original. Update S14b's current-state row to link the new dated WP2 result at the next records edit; its historical text must remain.
- **WP2:** the test diff preserves original section checks via `?design=full` and separately exercises both viewers, including the LRO selection in the Sky round trip. The four supplied deliberate-break results support sensitivity of those named checks. The 88/0 and break runs are Claude's, not new GPT browser runs.
- **Cache wiring:** only the changed globe module gets a new URL. Unchanged host/WISPR/Parker bytes do not need invented key changes. The replacement real-HTTP-cache harness covers fresh/old-cache/full-page paths and a useful old-key negative control; inspected code and 17/0 raw evidence support its purpose. The original viewer-release harness has different premises and its disclosed 38/8 run is not treated as a new page regression.
- **Scope and bytes:** exactly `sun.html` and `sunglobe.js` differ among the 208 in-force served paths. Candidate globe is **33,334 B**, growth **1,189 B** under +1,200 B; HTML **17,531 B**, growth zero. Other named served modules remain byte-identical by Git blob. Eleven bytes of headroom is not a reason to weaken a required guard or silently increase the allowance.

## Fresh independent evidence and limits

1. All **9 packet checksum entries** verified. ZIP CRC check passed: 30 members including directories, **28 evidence files**, 63,933 expanded bytes. Each evidence file's computed Git blob ID matches its entry in the fetched candidate tree. Packet record and new test/cache scripts match the fetched candidate bytes.
2. Exact candidate tree inspected; remote-head record and file byte/blob/SHA256 table saved. The in-force manifest lists 208 paths; comparison of base/candidate Git tree IDs gives **0 added, 2 changed, 0 removed** within those paths. The in-force manifest and verifier themselves have identical blobs at base/head. This is a Git-tree audit, not a fresh live-site verification or a new release pin.
3. Isolated gate probe executed freshly, using the candidate gate verbatim with stub renderer/dimensions and controlled callback scheduling. Source and JSON output are included. It is not a renderer, layout, performance or browser test; use it alongside, not instead of, the requested revised browser checks.
4. Claude's supplied results inspected and attributed: focused pause 29/0 and five failing deliberate breaks; cache 17/0; drawing 88/0 and four failing breaks; Sun viewer 173/0, WISPR 22/0, globe 103/0, reference 120/0, Parker 52/0. Wrong default-viewer harness runs and their baseline counterparts remain disclosed. No new GPT Playwright/browser suite, real background-tab, phone, Safari, Firefox, accessibility, memory, power or GPU check was run. Default Node cannot resolve Playwright in this session; that does not imply browser UI access is absent.

## Next action and backlog alignment

Return a revised preview head and focused evidence for R1–R3; keep production on HOLD. Preserve the existing byte limits and untouched Moon/B/C1/Unified Workspace scope. RC pins/verifier and Chad's exact-candidate production approval follow a satisfactory preview, with WP4 smoke or an explicit owner disposition before overall close-out.

Claude's backlog acknowledgement matches Chad's instruction. GPT continues reviewing incoming specifications and updating **the same** master `MOTHER-EARTH-BACKLOG.md`. Claude should adopt its latest version and retire old repository lists **after the Sun pause work is reviewed and closed out**, reconciling intervening results. No extra consolidation branch is needed during this review. Future specs remain preparation, not an implementation selection.
