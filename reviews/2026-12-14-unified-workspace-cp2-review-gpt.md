# Mother Earth — Unified Workspace Checkpoint 2 independent review

14 December 2026 · GPT · proposal review only

**Verdict: REVISE before a build go.** The overall direction and revised layouts are supported. Keep this as a focused proposal revision, not a redesign restart. No production action is approved. After the corrections below, the next possible authorization is a bounded Stage 2 proof, reviewed before extending it across the site.

## Identity and preservation

- Reviewed proposal head: `9ed3f89789ea6cc52f839bb72312d2445372dd16`, `unified-workspace-proposal`.
- Remote main checked: `3b0b531dc7a39b425926ce5badec4750e2b173ce`; its commit changes STATUS only.
- Mac packet zip: 7,855,671 B, sha256 `cd61a3e91c8355b3850005ceae2887316a38ebbe12efa2d5f0e8a3709fe80d35`. ZIP integrity passed; 122 members extracted with safe paths. 101 packet files that occur in the head commit's changed-file list independently match GitHub's Git blob identities.
- None of that commit's changed paths intersects the 192-path served manifest. All 192 served files in the Mac mirror independently match the C6 manifest. Manifest sha256 remains `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`.
- Governing spec is rev 3, `563c8aefa9fac48528013f0bce941a3a93ea37478f116e7a2c70af481bf0819c`. SIGNALS remainder remains paused and tracked; C1 remains protected. Hub observations do not authorize repairs.

## The historical document question

Claude is correct to distinguish the two documents. The original **rev 1 specification** was recovered byte-identically: 21,654 B, sha256 `d08c7e277a2589195cc7393627c31f0139321a62688de7a65e7913b74f36231b`. The separate **original independent UX review** remains unlocated in the searches recorded so far. Do not relabel the spec or reconciliation note as that review. Carry the missing historical input explicitly; it does not block the present evidence-based proposal review. No further archive search is required for these findings.

## What is accepted from Checkpoint 1

The phone selector/chooser-sheet approach, wider intermediate Sources article, controls beneath the Tides scene, and full-width Timeline axis address the main layout findings. The revised behaviour descriptions preserve Animals None, Moon map/lighting coordination, contextual Back to Earth, and Signals host dependencies. Reading-only products are no longer proposed as layer switches. Provenance labels now distinguish illustrations and unavailable local feeds.

The revised route evidence is materially better: it distinguishes 96 static IDs, seven generated IDs, four journey routes and one template. The reported 102 in-view targets and one below-fold Timeline note are suitably qualified; history and focus round trips remain implementation tests. These are Claude's recorded navigation results, reviewed here through the script and receipt, not a fresh independent browser run.

**D-10 recommendation:** support Sky as an additional entry into the existing zoom-out, preserving its current lifecycle, history, dated links and focus return. Call it an additional entry/section-bar action rather than implying a new scene implementation. This is a recommendation for Chad, not his approval.

## R1 — Define deactivation for every kind of pending work

**Must fix the contract before build; prove it in Stage 2.** §4.1 reduces leave behaviour to pausing ready audio and releasing a viewer whose state is loading. Pending work is not limited to that state.

Concrete counterexample: released `signals-gw.js:270–300` permits a clip job while the chart is ready. Its actual visibility handler cancels `S.job` before pausing players. A late `oncanplay` can call `start(k)`; `start` checks `document.hidden`, which remains false when a subject is hidden inside a visible page. Pausing existing players alone does not cancel that job. The inline pinned script loader can also be pending before a module/export exists. Secondary viewers and modules without the assumed pagehide handler need their actual paths specified.

Replace the universal “two-line export” promise with a module-specific adapter table. For each loader/module and secondary view identify: activation owner, pending script/data/clip/decode jobs, invalidation/cancellation path, late-result commit guard, audio pause and position policy, queued redraw handling, retained state and actual close/release path. Distinguish subject hide/return from explicit Close/reopen (especially C5/C6). No synthetic page lifecycle events.

Stage 2 should include delayed script completion before module creation, GW ready-chart/pending-clip leave, ordinary pending data, C7/C4 dependency races, zero-size resize and queued redraw, repeated switching, and actual pagehide/bfcache restoration. Check cancellation and absence of late playback/commit, not only visibility. A non-abortable script may finish downloading, but must not activate an abandoned viewer.

## R2 — Correct the integrity-pin change plan

§2 permits module exports/guards while claiming integrity pins are untouched; §5 says the 21 loader lines remain untouched. Editing a pinned script changes its hash. A separate pinned host does not avoid updating the affected existing loader pins.

List exactly which modules/loaders may change and propagate SRI/hash/cache references through the dependency chain. Preserve validation rules and payload limits; distinguish that from preserving old hash values. Include negative controls for mismatched served code and loader integrity. Do not weaken SRI or convert failures to unverified loads. These are planned implementation changes, not permission to edit production now.

## R3 — Make preservation maps a curated test contract

The new maps are useful extraction aids, but their counts are not yet proof that every capability and essential meaning is preserved.

- `scripts/coverage.py` assigns every external HTTP link to SH-05 and any remaining Signals button/input to SG-19. These catch-all rules can report 887/887 without proving the right purpose/destination. The cold-page census also does not enumerate controls created only after opening lazy viewers.
- `scripts/statement-map.py` deduplicates using the first 80 characters and truncates text at 300. The map includes nested/partial duplicates and treats all 205 matches as always-visible Level A, while dynamic qualifications are delegated generically to viewer checks.

Retain these scans as discovery evidence. Curate stable control/meaning IDs with precise source location and state, intended destination, semantics, A/B/C level where applicable, and a named preservation check. Include generated viewer controls and substantive dynamic/pinned-data qualifications. Preserve complete required wording; separate repeated fragments from distinct statements. Unknown/unreviewed rows should remain visible as such rather than being swallowed by a catch-all. Not every method paragraph needs to become Level A. Add focused failure examples demonstrating that a lost dynamic control and a removed essential caveat fail the intended checks. This is finite inventory completion, not a request for new functionality.

## R4 — Correct the credit map without reopening permissions unnecessarily

The map safely defaults to keeping credits visible, but the underlying classification is not reliable enough to authorize moves. REGISTER line 6 is explicitly an **open question recorded 4 November**, not an all-source current determination. The map labels released uses such as ICS/Big Five, Ocean Heat and Dust RGB as “not on a page”; its requirement column misses citation/credit obligations visible in the accompanying register excerpts, including NSIDC and NASA SVS/SDO.

Map actual current uses to their visible credit blocks and recorded source-specific terms/acknowledgements, retaining complete required wording and provenance. Distinguish placement, wording, citation, and unresolved permission questions. Correct stale release-status labels. Do not infer “no requirement” from an unparsed row or the old umbrella note. Keep current placements throughout the first build; any proposed relocation requires its own checked source-specific basis. There is no need to contact providers or recheck every licence merely to preserve existing credits.

## R5 — Close the remaining phone-sheet and measurement qualifications

**Phone sheet:** in `moon-open-phone.jpg` the heading is visible but Close is outside the visible sheet. The HTML contains Close; the layout does not show it in that render. `shoot.cjs` checks element content width and right edge against the viewport, which does not establish visibility through an overflow ancestor. Give the sheet heading flexible wrapping and keep Close reachable/visible; check clipping against containing scroll regions as well as the viewport. Stage 2 must prove keyboard focus containment, Escape/Close return, scroll reachability and background interaction handling. This is a correction to the “0 clipped controls” claim, not a rejection of the sheet design.

**Measurements:** the JSON correctly says cache state was as found, with some 304s, while §7 calls the samples cold loads. Relabel these as cache-as-found resource body-size observations; retain the useful encoded/decoded figures without representing transfer or timings as independently measured cold performance. Define a reproducible cold/warm measurement method for Stage 2. Make request budgets account explicitly for shared shell plus font loads; cross-origin sizes require another measurement route or must stay unknown.

The 8.9 MB heap snapshot was not an all-viewer retention measurement: the same receipt excludes §5 clips, C8, C3, C2 and playback. State its actual exercised subset. Set a provisional retention/resource policy and the measurement/decision checkpoint before spreading the host; exact GPU memory may remain unavailable if that limitation and a practical resource bound are explicit. Do not require impossible precision.

Small follow-through: finish product-level time/cadence rows as each page is prepared, rather than using a single combined Animals/Moon/Signals row as complete coverage. Distinguish source observation time, model/element epoch, computed display time, retrieval time and polling cadence. The Earth imagery row itself says “previous day” while its fresh example is 12 December on 14 December; use the actual selection policy. These details directly support the control-centre purpose.

## Next boundary and review limits

Return a focused corrected proposal/addendum, affected maps and Moon chooser render; preserve previous evidence with dated corrections. No need to rerun unchanged mockups or site suites merely for records. Once the contract and evidence claims are corrected, seek Chad's bounded Stage 2 go, then independently review the proof before broad implementation. Device/VoiceOver checks may remain named pending acceptance tasks, not fabricated passes.

This review used the supplied packet, GitHub commit metadata/blob identities, released code and register in the Mac mirror, supplied measurements/navigation scripts and receipts, and representative revised renders (including the four open phone sheets). It did not independently rerun the 28 renders, browser navigation, performance samples, accessibility checks or a full regression suite. No site code, provider, hub or deployment was changed. The attached evidence preserves the inspected packet and independent identity checks.
