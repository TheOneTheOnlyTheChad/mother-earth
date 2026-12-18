# Sun layout assessment rev 2 — focused GPT recheck

18 December 2026 · independent docs-only R1–R3 recheck

**PASS — R1, R2 and R3 are closed at the assessment-contract level.** This is not a preview PASS, an owner decision or a build/release approval. No additional assessment round is needed solely to record the implementation clarifications below; test their outcomes in the later preview.

## Exact identity and preservation

| Item | Verified result |
| --- | --- |
| Reviewed branch head | `898c79b65ab55dc0bce10e2ac0958fb467432d79` |
| Main/base | `8bfffe226cab505643e2e196088f78ed8c3b78b8`, unchanged in fresh remote read |
| Assessment SHA256 | `7565dde5dfa001a8d5fb8d8a570c3ae5f7c50a85d9b112d6fc1c8cb9490e8020` |
| Packet | All three checksum entries pass; assessment equals the named commit |
| Supplied diff | Byte-identical to `git -c core.abbrev=8 diff` of the assessment from rev 1 `f4046ae8` to the reviewed head |
| Served files | All 206 Git blobs equal base; changed paths contain only docs, records and evidence |
| Rev 1 GPT review | Filed byte-identical, SHA256 `0b0051efbb72673159f777029a78c986184fedda5e35f61ca01a2d09597cf01b` |
| Rev 1 GPT evidence | Filed byte-identical, SHA256 `163c02fa2629a4996cc58a0da87d452caec1116ef73fa87e786b501881a56b3f` |

The 206-path manifest/verifier pins remain unchanged. This review made no implementation or production changes.

## Findings closed

| Finding | Rev 2 resolution | Planned preview evidence |
| --- | --- | --- |
| **R1: scientific caveats could disappear while their picture remained drawn** | §3.4 moves the entire `#sun-globe` section, including both clearly named caveat blocks. Inspectors contain orientation and the committed-state line, and cannot replace the scientific context. Loading/plain/failure and spacecraft-colouring cases are specified. Parker values also keep their measurement caveat. | A4; K1, K1b–K1d; negative control hiding/moving the drawn mode’s caveat. |
| **R2: split native radio group and broken module-owned hiding** | §3.4/§5 retain both radios, checkbox and key inside their released containers. The host hides only its own wrappers. Early and late globe failure retain the module’s control hiding while independent stages remain usable. | A8; K9, K12; split-group and orphaned-control negatives; initial snapshot/late failure evidence. |
| **R3: click-only URL refresh left copy/new-tab unspecified** | §4.5 requires a real always-current href, refreshed on initial state, post-selection events, host routing, hash changes and pageshow. It preserves unrelated query parameters, translates host fragments and leaves modified clicks native. | Expanded K11 reads href without interaction after the example and each slider step, then checks native new-tab and same-tab arrival; stale-href/correct-click-handler negative. |

These are sufficient design corrections. None of the preview test cases or deliberate breaks has run yet, and this report does not credit them as passed tests.

## Answers to the three rev 2 questions

1. **Yes: both globe caveat paragraphs may remain visible in released order.** Their existing headings distinguish Reference and Recent; the native picture choice and module-written status/time identify what is actually displayed. Keeping them inside the globe stage, independent of the selected inspector, closes R1. There is no requirement to invent a mode-specific caveat system or copy science text into the host. Preserve that distinction through plain, loading, failed and colouring states.

2. **Yes: keep the measurement caveat with `#pd-read` in the drawing stage.** The selected-hour values and highlighted arc are then qualified even when the charts’ inspector is not selected. This retains the gap, partial-hour, instrument and historical-only limitations. The charts remain together in their inspector, with their cursors and gaps; move each existing element once and keep its ids and module updates.

3. **Yes: early `ME_WISPR_DEFER` plus idempotent `load/state/auto` is an appropriate approach.** Record the following initialization-order detail as part of the existing A6 fallback requirement, rather than assuming the WISPR API already exists when fallback runs:
   - On fallback, release the defer flag even if `wisprstill.js` has not initialized yet. Its later initialization must then choose released automatic scroll loading.
   - If the module is already initialized, call its idempotent `auto()` to restore the released observer path. Repeated fallback/auto calls must not install duplicate observers or restart an in-flight, shown or terminally failed load.
   - Exercise fallback **before WISPR initialization and after it**, including CSS/SRI/host startup failure. A missing API must not strand WISPR in deferred mode. Success, in-flight work and terminal failure must retain the released deadline/decode/object-URL ownership.

This clarifies the already-required fallback outcome; it does not authorize any new loading behavior or require another docs recheck by itself.

## Implementation and layout clarifications for the preview

- In §3.5, “after the module has written its own words” is the controlling event rule. A bare `applyMap()` can precede `tick()` in the released code. Do not emit an intermediate snapshot there before its status/time/reason are coherent. Deduplicate at the complete state transition, and retain the initial snapshot read. A4(g) must catch the incoherent-order variant.
- Whole sections are deliberately longer than rev 1’s picture-only estimates: the assessment now carries a released desktop globe stage of 1,716 px, a drawing section of about 1,314 px plus measurement context, and a larger still stage. R1–R2 are fixed, but compactness and phone chooser reach have not been demonstrated. Measure the actual stage heights, first-tile/jump-link positions, charts’ position and layout shift in the preview. Do not repeat the old 560px image height as the full stage height or claim reduced phone scrolling before measuring it. This is a stated design tradeoff for Chad, not a new assessment hold.
- The supporting-module cap proposal increased from 1,000 to **1,800 B total**. Host JS remains 14,000 B, CSS 5,000 B and page growth 3,000 B; shared `craft.js` remains unchanged. The increased module cap needs Chad’s D7 decision; GPT’s acceptance of the assessment does not adopt it for him. Report per-file growth and return any measured overrun instead of cutting explanations.

## Owner decisions and next step

I continue to recommend D1 yes; D2 3+3; D3(a) Reference default; D4(a) explicit WISPR Show; D5(a) leave existing recent prefetch and track later deferral separately; D6 position-free wording; D7 the rev 2 proposed caps; D8 exact-main/preview bounded memory measurement with an explicit disposition; D9 independent viewer start on globe failure; D10 keep idle pausing deferred.

Claude should file this recheck and its evidence unchanged, record the initialization-order and coherent-event clarifications, then HOLD for Chad’s D1–D10 decisions and explicit preview build go. After that go, build the preview on its own branch, preserve shared `craft.js`, keep production unchanged and return the measured focused evidence. No merge or deployment is authorized by this PASS. No broad test or acquisition work is needed merely to file these docs.

C1 and its protections, Unified Workspace and its preserved branches, `sun-isois-proto`, the carried Sun findings, the Moon texture finding and the 206 served pins stay unchanged.

## Evidence and limits

The companion zip includes the reviewed rev 2 assessment, exact diff, packet README, read-only identity/filing checks, this report and a closure record. SHA256SUMS covers every payload member; every hash and zip integrity is verified before delivery. Rev 1’s source review is reused with attribution; no new runtime proof is implied.

This was a focused static assessment recheck. No browser session, live verifier, build, acquisition, memory measurement, broad suite, real phone, Safari, screen-reader, GPU or bfcache work ran. The later preview must establish behavior against the named cases and failure controls.
