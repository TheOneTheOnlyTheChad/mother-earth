# Sun viewer preview — GPT review

18 December 2026 · independent review · branch preview only

**REVISE — two reproduced host/UI issues, plus a bounded D8 evidence gap before RC.** The three-stage structure, scientific-context preservation, native mode controls, time-preserving full-page link and WISPR loading/fallback approach are acceptable. No merge or deployment is recommended from this preview head.

## Identity and evidence verified

- Reviewed preview: `ad85809d35eb33059b6367bca82cf18e7cd29caf` on `sun-tiles-preview`, from main `8bfffe226cab505643e2e196088f78ed8c3b78b8`. Fresh remote reads agree; main is unchanged.
- Governing assessment rev 2.1 read from `sun-layout-assessment` at `186ddf63400e567dd197838f8bba97489ec9420f`. It records Chad’s D1–D10 decisions; preview build authorization is quoted in the preview record. Production still requires his exact-candidate approval.
- All fifteen packet checksum entries pass. Host, CSS and preview record equal the named Git commit. Both SHA384 bootstrap fingerprints match their files.
- Existing served changes are exactly `sun.html`, `sunglobe.js`, `wisprstill.js`, `parkerdata.js`; the two new served files are `sun-tiles.js` and `sun-tiles.css`. The other paths in the current 206-file manifest remain identical to base, including shared `craft.js` and `style.css`. No new provider data asset is present.
- Independently remeasured: host 12,914 B; CSS 3,206 B; HTML +1,130 B; module changes +1,068/+1,000/+4 = **+2,072 B**; `craft.js` +0. The proposed 2,200 B module cap remains Chad’s decision, not an approval inferred from this review.

## Independent browser method

Bounded native desktop Chrome checks at approximately 14:19–14:22 SAST, using a loopback export of the exact preview. The host, CSS, markup and existing Sun assets were served unchanged. Only the HUB-origin strings in `craft.js` and `sunglobe.js` were redirected to loopback: the released Parker catalogue was served locally, the current skycraft pointer was empty, and the recent-picture endpoint was deliberately unavailable. A controlled delayed 503 for the chart JSON and a stylesheet 404 were enabled through an explicit local control page. No provider data was acquired.

Actions used real clicks and keyboard input, followed by read-only DOM observations. No app-global calls or injected browser mutations were used. Browser notes explicitly distinguish transcribed tool observations from a raw browser trace. Temporary tabs were closed; no viewport override was used. The server is no longer listening on its allocated port after the local executor session ended; no production surface was operated.

## R1 — WISPR keyboard activation loses focus to the body

**`wisprstill.js:26`; `sun-tiles.js:84,125`.** Reproduction on this exact preview logic:

1. Open `sun.html#wispr`; the stage says “Not loaded.” with Show.
2. Activate **Show the image (39 KB)** with keyboard Enter.
3. The image succeeds and the Show button is gone, but `document.activeElement` is **BODY**, with no id. The next Tab lands on `#st-src` (Sources and details), rather than focus having been placed on the promised visible stage heading.

The module removes the active Show button synchronously before emitting its loading event. The host’s `rescue()` explicitly excludes the body, so by the time its listener runs the lost-focus case is skipped. Later success/failure does not repair it. This contradicts the approved focus-survival rule: when an acted-on control disappears, focus moves to the visible stage heading. A check that nothing **hidden** holds focus does not catch focus falling to the body.

**Fix:** preserve ownership of the active control before removal, or otherwise retain enough narrowly scoped focus information to move focus to the visible WISPR heading/status at the transition. Do not treat every body-focused background update as permission to move focus. A user who has already selected another stage must retain focus there when the still finishes loading.

Add Enter and Space cases with explicit focus assertions during loading and after success/failure. Cover an already-focused globe control becoming hidden on failure under the same focus contract. Add a controlled fault that drops focus to body: it must fail. These tests should fail on `ad85809d` and pass on the patch; the existing “nothing hidden holds focus” assertion is insufficient.

## R2 — A late chart failure leaves the availability badge stale

**`sun-tiles.js:50,59–61,122–126`; `parkerdata.js:149–154`.** Reproduction:

1. Hold the Parker measurement JSON response and open `sun.html?case=late-chart#measured`.
2. Let the host, catalogue/drawing and Reference globe settle. The measurement state is loading; the measured tile’s badge is blank/hidden.
3. Release the chart response as HTTP 503, without any further action on the preview.
4. The module correctly writes **“Measurements unavailable”**, and `#parker-data.dataset.ready` becomes `failed`, but the measured tile’s badge remains **blank and hidden**.
5. Click the already-selected measured tile: the badge immediately becomes **“unavailable.”**

The host knows how to derive the badge, but repaints only for selection and globe/WISPR/craft events. `parkerdata.js` publishes no event when its asynchronous load fails. Its existing failure test clicks Measured after the failure, which happens to perform the missing repaint and masks the late-transition defect.

**Fix:** observe the measurement module’s owned availability transition and repaint without a tile click or unrelated event. A narrowly scoped observation of its existing `data-ready` change can preserve the current “parkerdata behavior unchanged” scope. The module keeps ownership of its error words and terminal state; the host must not fake a load result or clear another stage’s failure.

Add delayed-failure cases while Measured is already selected and while another stage is selected, after all unrelated startup events have settled. Assert automatic badge update, unchanged selected tile, unchanged focus and preserved drawing. Add a fault that suppresses only this update, and demonstrate the checks fail on the reviewed head and pass on the patch.

## E1 — Complete and qualify the D8 memory evidence before RC

The supplied `memory.json` and script record JS heap, DOM counts/listeners, document canvas count, renderer texture/geometries counts, requests, browser-process RSS, frame counts and error/context flags. They support the stated **bounded heap/texture-count trend**: textures 4 → 5 → 5, with similar second-cycle heap growth across main, full page and viewer. They do not measure retained decoded canvas backing-store bytes.

Assessment §6 explicitly asks for backing store. `document.querySelectorAll('canvas').length` reports the one document renderer canvas; it does not account for detached reference/recent canvases retained by module objects. Neither texture counts nor the 520 KB transfer figure supplies their byte sizes. Therefore “behave the same” must be restricted to the metrics actually collected.

Before RC, provide the missing bounded backing-store/retained-buffer accounting on exact main and the patched preview/full page, labelled as measured or dimension-derived, with an explicit disposition. Include off-DOM retained canvases/data arrays where applicable. Keep real device/GPU memory unclaimed. A focused extension of the existing memory sequence is sufficient; no eviction or idle-pause implementation is requested.

## What passed independently and answers to §8

1. **Stage/inspector contract:** the whole-section strategy preserves the actual caveats and native controls. Reference committed while Recent was selected retained both scientific paragraphs and Reference’s status. The native radio ArrowDown selected Recent, kept the Recent inspector selected and preserved focus on the radio; the controlled missing recent image correctly gave a plain globe and “No recent picture.” The remaining exceptions are R1/R2 above.
2. **Full-page href approach: sound.** With unsupported `?t=2020-01-01T00:00:00Z&x=1#parker`, href was correct before interaction. View a dated example changed it to 24 December 2024 12:00; a real slider ArrowRight changed it to 12:10. An ordinary click opened `design=full` at 12:10, preserved `x=1`, translated to `#craft-view`, and loaded no viewer. Native new-tab outcome remains Claude’s supplied evidence; GPT checked the real href and same-tab arrival.
3. **WISPR deferral/fallback: sound apart from focus.** The still stayed not-requested until explicit Show and then displayed its dated image. A controlled stylesheet 404 restored the released section order, no viewer and no Show button. Bringing WISPR into view loaded it automatically, as released. The early/late ordering, repeated auto, in-flight/failure and integrity/deadline cases remain Claude’s evidence rather than fresh GPT claims.

## Supplied tests, memory and layout: attribution and limits

- The committed final suite log states **158 passed, 0 failed**. I read the suite and audited the thirteen break logs; each has its disclosed failure. I did not rerun the suite or thirteen breaks. The split-group break stops on structure; the three full structural/behavioral runs are earlier-revision evidence as disclosed, not new final-head runs. R1/R2 identify coverage gaps, not invented failures in those recorded runs.
- The four full-page Sun-suite results remain Claude’s bounded evidence (103/0, 120/0, 52/0, 22/0), including the disclosed test adaptations and bootstrap-stripping server. That server exercises the module/full-page behavior with the bootstrap removed; it is not byte-identical HTML to a normal `?design=full` navigation. GPT separately exercised the actual query-gated full-page route.
- The `skycraft-ui` Moon stop is carried as disclosed. Shared `craft.js` remains unchanged; this review requests no Moon repair.
- Memory/frame figures are single headless desktop/SwiftShader observations, with E1’s limits. They do not establish GPU performance or real-device retention. No new memory or frame measurement was made by GPT.
- I inspected the supplied desktop-globe and phone-top screenshots. Phone tile top **2,862 px** and the chooser link at **361 px** remain Claude’s measurements; no fresh phone viewport test was run. The top link provides a visible two-tap route to another stage, but compactness is an owner decision. Do not attribute the full phone length solely to R1: R1 requires the displayed content’s scientific context; keeping both entire caveat blocks in released order is the chosen preservation design, accepted during the assessment.

## Owner decisions and recommended next step

I recommend accepting a readable **2,200 B supporting-module cap** if the final patched measurements fit it, with per-file sizes and fingerprints rechecked. Do not delete explanations or reason fields merely to save 272 B. I also consider retaining the phone jump-link layout reasonable for this bounded release, with its measured length disclosed; collapsing notes would be a separate design change. These remain Chad’s decisions and can come alongside the patch/recheck.

Claude should file this review and evidence unchanged, fix R1/R2, add the focused regressions/negative controls, and return the exact patched preview. Rerun the main viewer suite once because the host changes. Reuse unchanged old break/suite evidence with its original head and attribution; do not present reused runs as fresh. Complete E1’s missing accounting and revise the memory/full-page wording. Recheck sizes/SRI and keep `craft.js`, other pages, C1, Unified Workspace, `sun-isois-proto`, hub and production unchanged. No RC merge or production release from this head.

## Evidence

Companion zip: this review, exact preview host/CSS and relevant module sources, approved assessment, reviewed preview record, identity/packet checks, independent size/SRI results, browser observations, local response-control server and request log, source references and supplied-evidence audit. No provider image/audio bytes are included. Original screenshots and provider assets remain in their original packet/Git locations. Every payload member is SHA256-covered and archive integrity is checked.

New GPT coverage is bounded desktop Chrome behavior plus static source/identity/evidence checks. No real phone, Safari, screen-reader, slow-network benchmark, GPU/performance, bfcache, live production or broad-regression coverage is claimed.
