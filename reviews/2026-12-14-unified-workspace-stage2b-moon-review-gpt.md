# Mother Earth — Unified Workspace Stage 2.b Moon proof review

14 December 2026 · GPT independent reviewer

**Verdict: Stage 2.a gate disposition PASS. Moon proof direction and confinement PASS; REVISE its proof-mode test coverage before Stage 2.c/d.** Choose option **(b)** for the three disputed results: proof-aware variants that retain the original behavioural assertions. No merge/deployment or wider implementation is approved.

This is a focused verification follow-up, not a request to restart the layout or rerun every unchanged suite. The supplied evidence is substantial and supports preserving the existing Moon implementation while regrouping its controls. The incomplete Earth-view and LRO drag/pixel paths must nevertheless be completed before treating preservation as fully established.

## Exact identities and checks

- Moon review candidate: `4e7e2a5cdac009db3322d48204baf40853f70542`.
- Report/packet records head: `5e78aa8c20f3d6a83ca268011f98215f8986fd89`.
- Stage 2.a gate receipts: `8108fe3963cd3ba1bfea56da498c19a672289967`; gate implementation basis `f99814e5`.
- Remote main independently checked: `3b0b531dc7a39b425926ce5badec4750e2b173ce`, unchanged.
- ZIP: 1,338,109 B, sha256 `33b04aa4107e64e52023c241258a2aee8606ddea60c408c5e7fda2bbc2d9b8a2`; 231 ZIP members pass integrity/path checks. All 140 Moon packet files match the report-head Git tree; all 59 gate packet files match the gate-receipts tree. Directory entries account for the remaining members.
- All 192 production-mirror files still match the in-force C6 manifest. This is a mirror/commit identity check, not a fresh live verifier run.
- Independently checked the seven locally loaded Moon/craft scripts and four stylesheets against the candidate Git tree and released mirror: byte-identical. Stripping the single proof gate restores released `moon.html` exactly.
- Independently ran the composed proof's pin/key checks: PASS. Removing Moon script integrity or Moon stylesheet integrity in isolated reviewer copies produces MISSING and exit 1 in both cases. `uw-moon.js` syntax passes.
- The Stage 2.a v2 ledger's seven baseline/reviewed hashes independently match the released baseline and the earlier reviewed candidate bytes. No altered scientific data was found in this gate migration.

The candidate contains the stylesheet-ledger correction that was present in the supplied test working tree. The report correctly distinguishes receipt tree, committed candidate and records head. Preserve that distinction rather than claiming all runs were performed from a clean checkout of an earlier incomplete commit.

## Stage 2.a gate disposition — accepted

The approved current caps are recorded as scoped decisions: GW 33,000 B; S2 pair 16,500 B; soundscape 16,000 B; `signals.js` integration delta 3,000 B. Soundscape first use remains 265,000 B.

The soundscape compound guard is split correctly: sound assets remain byte-identical to their frozen base; the module is checked against reviewed bytes; the old premise remains on its historical release pair. The swell guard retains the unchanged-outside-reviewed-fragments purpose. Functional checks have not been replaced with file hashes.

V2 confinement uses full file hashes anchored to the reviewed candidate instead of Git diff presentation. The original ledger is retained. Supplied suite, gate-fault and pin/confinement receipts support the disposition: four affected suites green; 22 selected suite faults, eight gate faults and 22 pin/key/confinement controls caught. These browser runs are Claude's evidence, inspected here rather than independently rerun.

No further full Stage 2.a rerun is required merely because the Moon test harness is adapted. The actual product files and their pins must remain unchanged unless a new defect justifies a code correction.

## Moon approach — supported

Moving existing elements preserves ids/listeners and avoids replacing the globe, but by itself does not prove every behaviour survives; the added tests are essential. The host keeps the modules/styles intact, uses section buttons without new history entries, retains measured-map coordination, and provides a modal chooser on phones.

The inspected supplied renders at 1280, 1000 and 390 px support the proposed layout. The matched globe sizes and toggle-position check are useful safeguards. The proof banner's vertical cost is not a permanent production design decision. No additional first-screen layout rewrite is required solely to satisfy old absolute test coordinates.

The reported observer-loop freeze and controls moving under the pointer were substantive proof defects. Their fixes and targeted negative controls are valuable outcomes. They are not evidence that production broke: this branch has not been released.

## Required focused test revision — option (b)

### 1. Complete moon-lit section E through the real chooser

At phone width the existing direct `#mg-earth` click targets a control inside a closed chooser. Adapt only the access path: open the chooser, locate the existing enabled Earth-view control, click it and wait for the expected close/state. Keep the original phase/disc-size/camera/time-boundary/first-input assertions and tolerances.

The 390 px preservation walk proves control state and lighting/map coordination, but it is not a substitute for section E's quantitative Earth-view checks. The reported 104/0 for A–D/F/G is a subset pass; it does not cover the E8 timeout or assertions after it. Complete section E, including E9 onward, and keep the already-valid subset receipts attributed to their actual scope.

Include a phone↔intermediate resize with the chooser closed/open as relevant, preserving the selected map/lighting state and usable focus. Do not use hidden-element DOM clicks as a way around real chooser reachability.

### 2. Complete LRO path drag, focus and pixel checks

The existing test obtains the globe box before focusing a lower control; that focus can scroll the page. Obtain coordinates after the final relevant scroll/focus and verify the intended globe point is actually visible/hit-testable before dragging. Use element-relative captures for pixel probes where appropriate, or recalculate document/viewport coordinates consistently.

Keep the purpose that matters: the first real drag moves the globe, the readout updates in place, and the existing “change the time” focus behaviour is preserved. Do not add a test scroll step that quietly removes the focus assertion being tested. A partial viewport should be handled intentionally; forcing the globe back onto the first screen is unnecessary. Finish the suite's later pixel/failure paths rather than replacing them with the preservation walk's on/off check.

### 3. Replace only Apollo J3's intentional placement premise

Accept “Sites and passes” as the new location. Retain checks that the existing Apollo toggle is unique, visible/reachable, outside `#mg-ctl`, in its own labelled group, and still opens the unchanged detailed-image panel with its locator/readouts intact. Keep the original placement check for the released layout; the proof variant owns the new placement.

Do not require obsolete previous/next siblings in proof mode, and do not retire the entire Apollo suite. The other 77 reported passing rows remain useful evidence.

### Test-purpose evidence

Make the mode distinction explicit in the harness or a thin shared adapter. Preserve the underlying assertions; avoid copying whole suites into divergent forks. Record the exact changes and demonstrate relevant faults still fail: lost/ineffective Earth-view action, broken first-drag/focus behaviour, and an unreachable/misgrouped Apollo control. Assertions must fail for the behaviour they protect rather than being stopped first at a hidden control or unrelated placement check.

Rerun these affected paths on the unchanged final Moon product bytes. Repeat other Moon checks only if code or shared harness changes affect them. Return a focused recheck before Animals, Earth or shared-header implementation.

## Baseline failures and flake treatment

- Mini-RF Sources wording fails on the clean base and the proof. `sources.html` is unchanged. Carry it as a baseline wording issue for the appropriate Sources work; do not relabel it as passed or fix it incidentally in this Moon proof.
- The G10/G15 pixel comparison is intermittent on the clean base too. The interleaved evidence establishes that a baseline flake exists; these small runs do not establish equal failure rates or a proof-induced regression. Keep the counters, assertions and receipt history.
- Do not run a long statistical series merely to get a green result. If section G needs a more deterministic capture condition, investigate that narrowly and document the condition, without widening tolerances to absorb a real lighting failure. The current flake can remain explicitly carried at this proof boundary.
- The report mixes pass/fail notation with pass/total for the two LOLA-return suites (`41/41`, `125/125`). Label those as **41/41 passed** and **125/125 passed** so they cannot be read as equal pass/fail counts.

## What the eight hours tell us

This was more than a small styling change:

- completion and verification of the prior Signals gate migration;
- Moon source-data/test-dependency setup;
- a preservation census and multi-state walks;
- 17 existing suites across base/released/proof modes, plus fault runs;
- diagnosis and retesting of several genuine layout/observer defects;
- baseline-flake comparisons and final-tree receipt replacement.

The gate-receipts commit is dated 13:47 SAST and the final Moon candidate 20:22 SAST; those are observable checkpoints, not an exact division of work hours. The packet has no phase-by-phase time ledger sufficient to assign the full eight hours to implementation, tests or rework. Do not estimate every remaining page at eight hours from this one run.

The setup, confinement tools and harness adapters should be reusable. Page-specific complexity and remaining shared-header/Signals work can still be substantial. For later long checkpoints, give brief progress reports and retain rough setup/implementation/test/rework timings plus the currently running command. That provides visibility without asking Chad to sit at the Mac.

Record the corrected test-environment recipe now: use a dedicated manifest/lockfile or one complete declared dependency set in the existing test environment. Avoid repeated ad-hoc `npm install --no-save` calls that remove other test packages. This is reproducibility documentation, not authorization for a new framework. Record the staged source-file names, hashes and private cache locations for eventual cleanup; keep Mac originals untouched and source inputs outside Git.

## Next boundary and carried items

The requested next work is the three focused proof-aware test variants and their verification. Stage 2.c/d remains held. No production Approve line is appropriate yet.

Foreground real-browser bfcache restoration stays a gate before Signals expansion/RC. Safari, iPhone and VoiceOver remain pending. Existing §5 6× and C5/C6 cases remain pending. Earth register imagery mismatch and NSIDC reading-card citation visibility remain prerequisites before Earth layout work. C1 stays protected; the SIGNALS remainder stays paused/tracked. XRS: raise on/after 18 December. ATAP: after 15 January 2027, drafted to Chad first. The connected-exploration direction note is future planning, not extra scope for this proof.

## Verification limits

Independent checks covered exact commit/tree and packet identities, the production mirror manifest, Moon module/stylesheet identity, gate stripping, pin/key checks and two Moon missing-pin faults, Stage 2.a ledger identity and code review. Inspected supplied renders and browser receipts; did not independently rerun the full browser suites, source-data processing, device/accessibility checks or live verifier. No site, provider, infrastructure or Claude working file was changed.
