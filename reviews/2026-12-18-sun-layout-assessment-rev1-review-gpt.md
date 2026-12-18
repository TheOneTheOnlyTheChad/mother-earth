# Sun layout assessment rev 1 — GPT review

18 December 2026 · independent docs-only review

**REVISE — three focused contract corrections before a build go.** The six tiles, three stages, per-stage keys and Sun-only host are a sound direction. No redesign of the assessment’s overall approach is requested. These are issues in the proposed contract, not newly reproduced bugs on the released page.

## Identity and scope verified

- Assessment head: `f4046ae8592ac90a10a5d30517f78c372e452ac9`, direct parent/main `8bfffe226cab505643e2e196088f78ed8c3b78b8`. Fresh remote reads agree.
- Packet checksum list passes for all six listed files. The assessment copy equals the named commit: SHA256 `f669b591d9eead607c6d28ca835d274d9c5b434bd89c045b8401b414d91d59b7`.
- All 206 served Git blobs are identical between base and assessment. The ten changed paths contain docs, records and evidence only. The released local source copies read for this review equal the base Git blobs. The duplicate Access-block removal and checklist S16 change are scoped as reported.
- The 206-path manifest/verifier pins remain unchanged. GPT did not run the live verifier or a browser session for this assessment; Claude’s layout/request observations remain attributed to him, transcribed and single observations. No build, acquisition, merge, deployment or production operation was performed.

## R1 — Keep the displayed picture’s scientific caveats with that picture

**Assessment §3.4, lines 155–161; A4(b), line 263.** The plan puts the full Reference and Recent caveat paragraphs in their selected inspectors, while tiles deliberately leave the globe unchanged. Its preserved short key supplies date/status, but does not supply the scientific qualifications hidden by an inspector switch.

Contract example: Reference commits, then select Recent or Which spacecraft without changing mode. The 2012 EUV globe remains visible, but the proposed Reference inspector disappears. Its statements that this is extended-corona light wrapped on a sphere as a viewing convention, not a reconstructed surface or temperature map, with display-scaled false colour rather than calibrated brightness, disappear too. Conversely, Recent drawn plus Reference selected can hide the near-side-only, striped/outside-view and limb-withholding explanation while showing the wrong picture’s full caveat. `#sg-state` and `#sg-times` do not contain these scientific qualifications (`sun.html` lines 74–82; `sunglobe.js` lines 288–294).

**Required revision:** define which context always follows the actual drawn globe, separately from the selected inspector. Prefer moving each existing caveat block once into a per-drawn-mode area of the globe stage/key, or define an equally explicit minimum visible qualification with the full existing explanation reachable there. The selected inspector must not substitute its own picture’s scientific explanation for the displayed one. Do not remove released science text to solve length. State what happens for plain/loading/failed states and spacecraft colouring.

Extend K1/A4 to assert visible scientific context, not only a 2012 date or “not the Sun now.” Include both mismatches (Reference drawn/Recent selected; Recent drawn/Reference selected), Which spacecraft, and a late reference commit. Deliberately hiding the drawn mode’s qualification must fail. Resolve the present tension with A4(b), which already calls a hidden Reference caveat a deliberate break.

## R2 — Keep the native mode group and its module-owned hiding behavior intact

**Assessment §3.4/§3.6 and §5, lines 155, 182, 218, 228.** Reference and Recent are proposed as separate radio controls in different hidden inspectors, yet §5 promises their released arrow-key behavior. That promise is incompatible with hiding the other member of the native radio group. The released markup has both inputs in one fieldset under `#sg-opts` (`sun.html` lines 50–54); module listeners deliberately preserve click, touch and native arrow selection (`sunglobe.js` lines 329–332).

Moving controls also affects a second ownership rule: a globe failure hides `#sg-opts` and `#sg-ctl` as containers (`sunglobe.js` line 128), while `#sg-craftrow` is hidden or revealed by the module (lines 294, 324). Extracting children from those containers can leave them visible after their former parent is hidden. D9’s independent-stage failure behavior must retain this rule explicitly.

**Required revision:** specify the complete control placement, native grouping and visibility ownership. Recommended: keep the existing two-radio fieldset together as common globe controls, with both choices available whenever mode selection is available; keep tile selection independent. Define where the spacecraft checkbox and moved key live and how module availability/ready state affects them. An alternative explicit control redesign needs owner agreement and its own keyboard contract; it must not claim unchanged native radio behavior.

Add keyboard checks from either selected inspector: arrow keys select the other mode, checked state and actual map agree, mode changes do not switch the inspector, and no hidden input receives focus. Add early and late globe failure checks after controls have moved: mode controls, colouring and globe controls are hidden/disabled consistently; the reason remains visible and Parker/WISPR remain usable. Reset and reference retry still work. Add a negative control for the split/hidden group or broken failure containment.

## R3 — Make the actual full-page href current before any interaction

**Assessment §4.1/§4.3 and K11, lines 200, 210, 289.** The contract presently specifies `#all` routing through `location.replace()` and computing the URL “at the moment of the click.” K11 tests only following it after a slider move. This leaves the Moon R3 copy/new-tab failure class unspecified: a click handler can work while a copied address or native new-tab action still sees an old time or merely a host fragment.

**Required revision:** the visible link must have a real `sun.html?...&design=full` href, current after every initial selection, example selection, slider step and relevant URL change, without first hovering, focusing or activating it. Preserve all unrelated query settings; replace `design`, and remove or deliberately translate host-only fragments. Native open-in-new-tab and copy-link use that same URL. An ordinary same-tab handler may retain `location.replace()` for the Back-to-Earth policy, but the correct href cannot depend on that handler executing.

Extend K11 with an unsupported initial time plus an extra query parameter, View a dated example, multiple slider steps, direct href reads after each change without touching the link, copy/new-tab semantics, and full-page arrival at the selected time with no viewer. A stale href with an otherwise-correct click handler must fail. The fix can use the existing post-selection `me:craft-select` contract without changing shared `craft.js`; do not revive a duplicate time owner.

## Answers to §10

1. **Three stages with their own keys: yes.** Retain the displayed-stage versus selected-inspector distinction, with R1 corrected. There is no benefit in putting unrelated picture, trajectory and still-image dates into one shared key.
2. **D4(a): yes, if adopting tiles-never-load.** The extra click preserves the chosen interaction rule; the 39 KB itself does not justify it. The full page should keep scroll loading. Gate the viewer’s IntersectionObserver path before it can fire, make repeated Show actions idempotent, and distinguish not-requested from loading and failed. Preserve the existing decode/deadline/object-URL protections. Do not silently add retry behavior: released WISPR settles once per page.
3. **`#pd-read` under the drawing is sufficient.** Its existing selected-hour text already says the hour is the arc and explains the last, partial path hour (`parkerdata.js` lines 128–136). Keep that text visible and correct after hide/reveal, unsupported/predicted selection and failure. No second live arc legend is needed unless preview evidence shows a specific gap.
4. **D6 wording can stay in this layout change.** Use position-free replacements only, show the exact diff and count every changed module toward its cap. There is no need for a separate release solely to remove “above/below.” Full-page fallback should get the same harmless wording.
5. **Getter plus event is appropriate.** Return a coherent module-owned snapshot separating requested mode from committed map and actually drawn spacecraft colouring, including loading, failed/unavailable and expired/no-picture states. Notify after the snapshot and its words are coherent, including early/late failure and expiry, and let the host read an initial snapshot so it cannot miss a pre-subscription commit. Emit/announce changes, not a duplicate announcement every tick. “Drawn” means the module’s committed material state, not proof of a GPU upload. No host science calculations or shared `craft.js` changes.

## Small record and test clarifications

- Correct “Moon … one time base” in §0/§2. Moon has one common globe with multiple independently dated layers/readouts. Sun’s separate scenes justify this design without flattening Moon’s date model.
- K7 must use a pinned hub fixture whose range includes the selected predicted sample; a real “current” snapshot will roll past 18 December. Include a distinct unsupported-time fixture. Attribute requests by the triggering action and allow baseline/in-flight activity, rather than asserting that the page globally issues zero requests.
- A5 should preserve retries **where released**, not promise one for every module. WISPR’s released `settled` state is terminal for that page. For D4(a), record not-loaded, loading, late completion while another stage is selected, repeated Show, failure and full-page fallback behavior.
- D9 needs a ready/failure-independent host start: do not wait forever for a globe that can fail while the independent stages are usable. Include late failure/reveal behavior in the focused suite.
- Replace “one preview round, then the RC” with “preview until reviewed PASS, then RC.” Review iterations are evidence driven.

## Owner decisions and next step

After the three corrections, I support Claude’s recommendations: D1 yes; D2 3+3; D3(a) Reference default; D4(a) explicit WISPR Show; D5(a) retain existing recent prefetch and carry a later change; D6 position-free wording; D7 proposed caps measured at preview with `craft.js` unchanged; D8 exact-main/preview bounded memory comparison and explicit disposition; D9 independent viewer start on globe failure; D10 keep idle pausing deferred. These are recommendations, not Chad’s decisions or a build approval. If readable implementation exceeds a cap, present the measured revision rather than silently trimming explanations to fit.

Please revise the affected assessment sections and acceptance cases in place, keep it docs only, and return the new exact head for a focused R1–R3 recheck. No new live acquisition, broad suites or memory runs are needed for the docs revision. Preserve C1, Unified Workspace, `sun-isois-proto`, the carried Sun findings and the 206 served pins. Build remains on HOLD until assessment PASS and Chad’s decisions/go.

## Evidence and limits

Companion evidence: exact reviewed assessment, source excerpts and the eight text source files inspected, source hashes, packet checksums, changed-path/206-blob identity check and an explicit review-scope record. No provider image/audio bytes or private prototype contents are included. Every zip member is covered by SHA256SUMS and checked before delivery.

This is a static design and source review. The scenarios above are contract walkthroughs and proposed acceptance tests, not executed viewer reproductions: the proposed Sun viewer does not exist. No browser, phone, Safari, screen-reader, memory, GPU, network-performance, bfcache or regression coverage is added by this review. Claude’s measured layout and resource list are used as qualified baseline observations only.
