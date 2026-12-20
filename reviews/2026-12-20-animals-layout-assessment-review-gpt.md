# Mother Earth — Animals layout assessment rev 1: independent review

20 December 2026 · GPT

**REVISE, docs only**, at `a205e915ab135269ea927741985a49dbfa103cab` on `animals-layout-assessment`, from unchanged main `00b9c778794133c601b0285830cae11fe61882a7`.

Option B is a useful direction: choose what to inspect without changing what is drawn, keep the common globe, bring the released reading closer, and place replay before the corridor legend. The measured distance problem is credible. Four revisions below are needed before Chad chooses the final contract and authorizes a preview. No new Animals feature or source work is requested.

## Identity, scope and evidence

- Fresh remote refs confirm main and the exact assessment head. Main is an ancestor.
- All 46 packet hashes match. The 45 committed payloads match exact-head Git blobs; README-FOR-GPT.md is packet-only metadata, despite its blanket claim that all packet files equal the commit.
- Every one of the 212 served blobs and both Tides release pins is unchanged. Branch changes are docs/reviews/STATUS only. No broad/live suite was needed for that identity check.
- The candidate backlog adds only ME-046 and the owner selection line; every previous ME row is unchanged. GPT adopted that intake into the same master and recorded this REVISE, preserving all earlier rows and specification sections.
- GPT reviewed the scripts/raw JSON and visually inspected B1 desktop overview, B2 desktop zebra-on and B8 phone overview. The supplied browser measurements are Claude's container runs, not new GPT browser executions. The stand-in backdrop and failed regional picture are correctly qualified as fixtures, not production imagery findings.
- Six keyboard runs contain exactly the first 40 Tab stops at 1440/390 px; no invisible stop is recorded in that prefix. They do not establish full traversal, reverse traversal or screen-reader behavior; the assessment mostly preserves that qualification.

## R1 — Retain the complete introduction and test visible evidence

**Evidence:** the mock's `intro` array moves #journeys, #an-archive, #an-experimental, #replay-time and the following paragraph. It omits the paragraph immediately after #journeys:

> A journey here is a set of positions recorded by a tag on one animal, replayed against the dates they were recorded. It is a dated record, not a live position. The marker is always on a recorded fix. The line joins recorded fixes; the path between fixes was not recorded.

That paragraph remains inside `.an-doc`, which the host sets hidden. It is absent from the overview reading and no tile exposes it. GPT reproduced this with the exact mock in an independent DOM model. Other gap wording remains elsewhere; the finding is the lost paragraph and false completeness claim, not that every gap qualification vanished.

A2's DOM text inventory plus “visible text is a subset” would also accept hiding a caveat. Therefore `drop-caveat`, which only hides `.cav`, need not fail the stated A2 even though the chosen row loses required visible evidence.

**Required:** specify the complete introduction block, including that paragraph, and move it intact in the mock. Identify where shared qualifications can be read after a subject is selected, especially the experimental sea-journey note; do not treat retention in a permanently hidden container as availability. The owner may still choose one reading at a time.

Revise A2 to check identity/content preservation of original nodes and the required visible content in each chosen state. Explicitly allow copied tile titles/meta; word-count uniqueness cannot literally apply to both retained source labels and copied tile labels. Make `drop-caveat` fail an actual visible-content assertion and tie each other deliberate break to the check it can affect.

## R2 — Resolve hidden jump targets and define routing/focus transitions

**Evidence:** D9 keeps “Journey switches ↓” pointing at #an-panel. Section 3.3 hides that panel when the corridor is selected and hides its inspector ancestor for counts. The exact mock reproduces both hidden-target cases. At overview the panel contains notes without switch rows. The proposed kept link therefore does not consistently return a visitor to usable choices/switches.

The assessment maps some hash targets but does not define Back/Forward to an empty fragment, a repeat selection while an old hash remains, all relevant corridor targets, or focus recovery if the optional host fails while a new tile has focus. Moving and hiding these original targets changes the problem from a simple anchor scroll into a state transition.

**Required:** choose and document a stable, useful phone-jump outcome for overview, each journey, corridor and counts. Revise D9 if needed, with fallback restoration of any host-owned href/target change; do not silently change the released module's #an-panel semantics.

Add a compact transition table covering initial deep link (including delayed host), hashchange, Back/Forward including empty/unknown fragments, tile selection while a fragment is present, overview return, study/context links, the phone jump, counts detail Escape/return focus and host retirement while focus is inside it. Preserve the rule that navigation never activates a journey/corridor. Tests should reach these cases through visitor links and real history, and check the final visible target/focus after the released listener and host listener have both finished. A DOM restoration check alone is insufficient for focus recovery.

## R3 — Match the real asynchronous, request and lifecycle baseline

Several parts of §§3/6/7 and A1/A11/A12/A19/A21 need one coherent contract:

**Asynchronous labels and failures.** `animals-census.js` starts `load(false)` immediately, clears #cen-title while loading/failing, and fills it only after catalog/manifest/display verification. `animals-corridor.js` also starts facts acquisition asynchronously and later paints #cor-label. Appending a loader after the script tags does not mean these data-dependent labels are ready. The measurement scripts wait for those modules before injecting the mock, hiding this startup case.

The mock snapshots names once. With the census initially loading, GPT's DOM-model run retains the fallback “African penguin” after the source title becomes the full verified label. A later census failure leaves the tile saying “Census counts”; neither #cen-title nor #cen-state is observed. That contradicts the general claim that failure is visible on the tile. Observing only journey state spans and #cor-state cannot implement all these label/state promises. The mock's active-style regex also matches **not shown** through the substring **shown**.

**Requests.** A1 says no journey/corridor file is requested before a switch press, but the released page already loads journey catalogs/study manifests, corridor catalog/facts, census data and assessments at startup. Only the on-demand coordinates/geometry/picture need the appropriate activation gate. A11's context is viewport-triggered with IntersectionObserver; without it the released fallback loads context immediately. A tile that exposes that block can consequently cause the released observer's data read even if the host itself never fetches. Exact request equality across every selection/scroll state is not a useful universal assertion.

**Back restoration.** A12 and the preservation table claim both layers return all off. The released journey pagehide handler selects no journey; the corridor pagehide handler only cancels in-flight work or a loading corridor. A fully shown corridor with no request is not switched off by that listener, and pageshow does not impose a reset when facts are ready. GPT exercised these exact listener snippets in a VM: the shown corridor remains on. This is source/control-flow evidence, not a native bfcache test.

**Late host/teardown.** The text calls a late host a fallback, but defines no late deadline or mechanism; the bootstrap could arrive after a visitor has started replay or opened census details. The plan must preserve that current state or deliberately stay out. Teardown must restore only host-owned DOM/attributes, without restoring stale snapshots over current module-owned loading, retry, detail or replay state. Later observer/selection/history faults need the same retirement contract as partial startup.

**Required:** distinguish initial script execution from data readiness; define stable source-derived names for loading/failure/retry, exact state-to-badge/style mapping, and observed census/corridor label/state updates. Narrow the “failure shown on tile” claim or implement it in the proposed contract. Preserve baseline catalog/facts/count/assessment acquisition and separately assert no premature journey-coordinate/corridor-geometry requests. Scope the context observer and no-observer cases explicitly.

Correct the return-from-page behavior per module; do not silently turn off a shown corridor to make an incorrect baseline assertion pass. Specify late activation and complete host retirement while journey/corridor/census work is active. Add bounded delayed/failed/retried source cases, shown/loading corridor restoration and a later callback fault to the preview plan. This asks for documentation and mock correction, not a released-module change.

## R4 — Measure the proposed layout, with reproducible geometry

The assessment discloses that the mock hides the phone link and leaves #an-integrity in the original panel, while the recommended proposal keeps the link and moves integrity above the tiles. These choices affect the very first-screen and keyboard tradeoffs Chad is asked to accept. At 390×844 the mock's first tile starts at823 px, only21 px before the fold; the kept released jump is a44 px link plus surrounding spacing. The proposed placement needs measurement, not reuse of the hidden-link figure. Do not promise how much it moves until measured.

The geometry tool also stores the globe box in `o.globe`, then overwrites that key with the globe status. All18 raw mock records retain a string such as ok/none rather than the box rectangle. A17's globe-size claim therefore lacks the intended paired geometry evidence, even though the CSS suggests the original columns can be retained.

**Required:** regenerate representative desktop/tablet/phone/no-WebGL mocks with the selected link/integrity behavior and the complete reading/label contract above. Include integrity failure when assessing the always-available retry. Use separate `globeBox`/`globeState` fields and retain paired width/height measurements for the globe; define the size acceptance in those measured terms. Correct the overview's empty Land/Sea/Air headings if they are not part of the proposed notes-only state (the mock currently calculates heading visibility before finally hiding all rows).

Update the first-screen, chosen-switch and page-length claims and D11 from those runs. It remains acceptable for the resulting phone choices or tablet switch to require scrolling if Chad explicitly chooses that measured tradeoff; no extra redesign is required merely to force everything above the fold.

For reproducibility, anno.cjs and keyboard.cjs read scripts/mock/animals-viewer.mock.js and .css, which are absent from the packet/commit. The retained files are scripts/animals-viewer.mock.js.txt and .css.txt. Point the tools at the actual files or document/materialize the mapping. Keep the README's Git-identity claim scoped to committed payloads; the packet README itself is metadata.

## What remains supported and next step

Support the direction behind D1 option B, D2 separate selection/activation, D3 no automatic initial selection, D4 a reading companion with the globe retained, D5 replay above the legend, and D6 one appropriate reading at a time with complete evidence preserved. Source words and model/data bytes remain fixed. D7/D9 and the exact D11 tradeoff need the revised contract/evidence before a final decision. D8 headings and D10 byte limits remain proposals, not approved budgets or proof of implementation fit.

Keep the work on the same docs branch. Return rev2 with a concise change list, representative regenerated frames, corrected source/request/lifecycle table and named preview checks. No broad regression run, source acquisition, provider contact, new Animal addition, preview implementation, merge or deployment is requested. ME-008 and the existing device limitations remain separate. The 212-path production pins remain in force.

## Review limits and evidence

Independent checks were packet/Git/source/data analysis, visual inspection of three supplied frames, and execution of the exact mock plus released event-listener snippets in an independent DOM model/Node VM. The VM is not a layout engine, actual browser, screen reader or native bfcache test. GPT did not execute the supplied Playwright suite or acquire external data. The measurement fixture caveats remain intact.

The evidence zip contains the hash-bound packet, baseline source extracts, independent scripts/results, exact reproduction fixtures, this review, the reconciled same backlog and its checksum manifest. The master adds ME-046 with this REVISE and preserves every existing ME row and detailed specification section. Claude should file the review/evidence unchanged and adopt that master during the revision.
