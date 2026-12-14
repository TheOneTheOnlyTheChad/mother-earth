# Mother Earth — Unified Workspace & Usability Specification

**Revision 2 — DRAFT · 11 December 2026 · GPT**

For Chad's product decisions, Claude's future implementation thread and GPT's independent review thread.

**Status:** a complete proposed revision of rev 1, preserving its product direction and adding explicit engineering/preservation gates. It is not yet an approved replacement or an instruction to interrupt SIGNALS. No implementation or production change has been made.

**Reading guide:** sections 1–16 describe the product and page requirements; 17–21 define the engineering and acceptance evidence; 22–23 cover future integration and activation. Appendix B distinguishes Chad's decisions from the investigation and proof Claude/GPT must provide.

**What this revision does:** makes the existing capabilities and meanings auditable before work starts; requires component lifecycle behavior to be proved before consolidation; separates product choices from routine engineering decisions; and preserves one integrated whole-site preview and coordinated release, with smaller internal review checkpoints.

**Source:** Chad's supplied rev 1, dated 9 December 2026; 21,654 B, SHA256 `d08c7e277a2589195cc7393627c31f0139321a62688de7a65e7913b74f36231b`. The original remains unchanged. Sections 9–16 retain their page-specific requirements verbatim apart from Markdown spacing. Earlier direction advice was a bounded code/record review, not a fresh whole-site visual or browser regression audit.


## 1. Purpose and priority

Undertake a coordinated usability and presentation improvement across the whole existing Mother Earth site immediately after the current SIGNALS workstream is formally closed.
This programme takes priority over the queued major feature specifications.
Mother Earth should feel like one coherent control centre: easy to navigate, visually led, scientifically honest and comfortable to use repeatedly.
The programme must preserve the observations, calculations, capabilities, permissions, acknowledgments and safeguards already established.
The intended result is one integrated preview covering all existing pages, assessed as a complete experience before production approval. Internal implementation can proceed in a sensible order; the delivery should remain one coordinated programme.

## 2. Roles, authority and release boundary

- **Chad:** product owner; priorities, preferences, material trade-offs and production approval.
- **Claude:** investigation, design proposal, implementation, testing, release preparation and records.
- **GPT:** independent review of the proposal, preservation evidence, implementation and exact release candidate.

Chad should be deciding the experience he wants and judging a concrete integrated preview. Claude and GPT are responsible for investigating the wiring already present in the project and explaining the evidence. Do not ask Chad to supply repository facts, choose routine internal implementation details or accept an unexamined preservation risk.

**Authority now:** this revision is a draft for discussion. SIGNALS remains the active programme. Do not open an implementation workstream, alter production or displace the current SIGNALS work on the authority of this draft.

After SIGNALS is formally closed and Chad selects this programme, follow the existing project workflow: investigate and propose; GPT reviews; Chad accepts the design decisions and gives a bounded preview-build go; Claude builds and tests; GPT reviews the integrated preview and exact candidate; Chad decides production.

Production still requires Chad's own explicit **“Approve: …”** line naming the exact reviewed candidate and the production action. A positive direction review, a handover or a preview-build go is not a production approval.

Begin from the final reviewed SIGNALS close-out baseline, independently established when this programme starts. Record the actual commit and in-force manifest; do not freeze this programme to a December 9 discussion commit or today's temporary file count.

Preserve original specifications, release records and independently authored reviews unchanged. File this revision and later proposals, reviews and corrections separately. Existing WORKING-RULES, workflow, access, privacy and release procedures remain in force.

## 3. Scope

Include every existing primary page:

* Earth now — index.html
* Timeline — timeline.html
* Moon — moon.html
* Sun — sun.html
* Tides — tides.html
* Animals — animals.html
* Signals — signals.html
* Sources & Details — sources.html

Include the shared navigation, visual language, controls, information hierarchy, responsive behaviour and transitions between these pages.
The programme is concerned with how existing capabilities are discovered, presented and operated. Additional datasets, new scientific features, collector changes and infrastructure changes require separate scope.
Do not make a framework migration or wholesale rewrite a prerequisite. Inspect existing reusable structures and preserve working scientific and data-handling code wherever practical.

The existing static, multi-page approach is the default starting architecture. A coherent workspace does not require combining all eight pages into a single application document, introducing a global state store, adopting a framework or replacing the scientific modules. Any proposed architectural departure needs a demonstrated benefit and an explicit scope decision.

Inventory only the released baseline and its existing capabilities. Parked branches, private prototypes and permission-held products remain outside the programme unless Chad separately brings them into scope.

## 4. Governing product principle

Every page should make these questions easy to answer:

1. What can I explore here?
2. What am I looking at now?
3. Where and when does it apply?
4. What can I do next?
5. What does the selected reading mean?
6. Where can I inspect its evidence and limitations?

The interface must make existing functionality easier to use without weakening its meaning.
Consistency means predictable placement, terminology and behaviour. Different instruments and tasks can retain appropriate layouts.

**Evidence and revision:** show supported observations and clearly qualified developing interpretations. Match the strength of each claim to its evidence. Expand, qualify, replace or withdraw affected material as stronger evidence changes it, retaining provenance and meaningful revision history. A change in interpretation does not automatically invalidate an underlying observation. The usability programme must preserve this standard.

## 5. Shared workspace structure

| Function | Purpose |
|---|---|
| Choose | Select a layer, instrument, subject, journey, event or mode. |
| Explore | Operate the globe, image, chart, recording, model or timeline. |
| Inspect | Read the selected value, time, place, interpretation and supporting evidence. |

On wide screens these functions may sit beside one another where useful. On narrow screens define an intentional reading order and accessible panels, keeping primary controls within convenient reach of their visual.

Do not require every page to use three permanent columns. Earth supports simultaneous layers; Signals centres on selected subjects; Timeline needs horizontal space. Different instruments and tasks retain appropriate layouts.

A selected-value inspector must read the feature's existing authoritative selection and data state. It must not independently fetch another snapshot, perform a competing calculation or maintain a second copy of the selected value.

## 6. Shared visual and interaction system

Establish reusable conventions for:

* Page titles and introductions.
* Section and subject navigation.
* Active selections.
* On/off switches.
* Mutually exclusive choices.
* Open, close, retry and reset controls.
* Playback, pause, stop and stepping controls.
* Selected-value inspectors.
* Legends, scales and units.
* Loading, empty, unavailable and failed states.
* Expandable explanations and tables.
* Credits and source links.
* Keyboard focus, touch targets and disabled states.

Use semantic controls that reflect the actual behaviour. A mutually exclusive map choice should be recognisable as such; an independent overlay should behave as an independent switch.
Keep one authoritative state for each feature. Additional controls should operate that state rather than create competing copies.
Retain Mother Earth’s established identity. Review spacing, contrast, line lengths and text sizing so that density remains readable. Numbers and technical readouts may use monospace typography; extended explanations should receive an explicit readability assessment.
Avoid using smaller or dimmer text as the main way to reduce clutter.

Shared styling must have a defined scope. Introduce reusable design tokens and component conventions without relying on broad selectors that unexpectedly restyle viewer internals. Preserve correct control semantics; shared appearance does not turn page links, independent switches and mutually exclusive choices into the same kind of control.

Keep stable DOM identifiers and module interfaces where practical. Where a change is necessary, record its callers and tests, use a collision-free namespace and verify cross-module behavior. Visual consistency is not authority to rewrite a feature's data ownership or scientific rules.

## 7. Information hierarchy and progressive disclosure

Organise information into three levels.

### Level A — Explore and interpret

Keep visible when relevant:

* Title and short description.
* Evidence type.
* Observation date, interval or validity time.
* Location and spatial scope.
* Active controls.
* Selected reading and units.
* Colour scales and legend.
* Loading or availability state.
* Essential qualifications.
* Appropriate credit and source access.

An essential qualification is anything that materially changes how someone interprets or uses the display.
Examples include:

* Historical recording.
* One tagged animal.
* Modelled rather than observed.
* Predicted arrival rather than measured pick.
* Audio played faster or shifted in frequency.
* Not an ice map.
* Not a tide prediction.
* No observations available.
* A missing marker does not establish absence.

### Level B — Understand

Provide readily expandable:

* How to read the visual.
* Instrument context.
* Additional interpretation.
* Data tables.
* Processing explanations.

### Level C — Inspect evidence

Provide full access to:

* Detailed methodology.
* Source identities and citations.
* Verification information and checksums.
* Licence terms and public-safe permission conditions and summaries; authoritative private correspondence stays private.
* Detailed caveats and unresolved questions.

Existing information must remain accounted for. Moving text into disclosure must not silently remove a limitation, condition or accessible alternative.
Prefer inline disclosures where users benefit from reading alongside the visual. Use drawers or dialogs where they improve the task and can be implemented accessibly.
Do not impose arbitrary word counts or a fixed number of takeaways at the expense of meaning.

For each meaningful statement in the preservation inventory, name its destination: always visible, contextual inline disclosure, or detailed evidence. An essential qualification travels with the affected visual or control. Required acknowledgement placement is governed by the actual source terms, even when another credit could normally sit in a disclosure.

Equivalent repeated explanations can be consolidated when their meaning, accessible route and required context remain intact. Unique limitations or permission conditions cannot disappear as a side effect of shortening a page.

## 8. Time, evidence, coverage and availability

| Concept | Meaning |
|---|---|
| Evidence type | Observed, analysed, computed, modelled, reference or another established classification. |
| Observation time | When a measurement or recording was made. |
| Validity time | When a model field, forecast or calculation applies. |
| Retrieval time | When Mother Earth obtained its copy. |
| Availability/freshness | Whether usable data is present and meets that product's rules. |
| Coverage | The places, intervals or populations the record supports. |

Do not introduce a universal “under 24 hours means live” rule. Keep the existing product-specific freshness, quality and withholding rules. A recent retrieval does not make historical observations current. An enabled layer is not necessarily loaded, available or drawn.

Use text alongside colour and preserve explicit unknown, unavailable, partial, withheld and valid-zero states wherever the product distinguishes them. Presentation may become more consistent without collapsing these meanings into one generic green/red status.

Where a current UTC clock appears, distinguish it from the time represented by the visual. A selected spacecraft position, selected recording time and instrument observation interval remain separate unless a verified relationship supports joining them.

## 9. Earth now requirements

Preserve the globe-led control-centre character.
Improve the relationship between:

* Layer selection.
* Readings.
* Selected map records.
* Legends.
* Operational status.
* Supporting explanations.

Requirements:

1. Organise layers into understandable themes while retaining evidence labels.
2. Clarify the purposes of Layers, Readings and Selected item.
3. Review repeated controls and entry points; retain purposeful shortcuts without competing state.
4. Show legends relevant to what is actually drawn.
5. Keep imagery dates and their meaning visible.
6. Keep significant feed failures and coverage limitations apparent.
7. Make detailed layer explanations available through the selected layer’s context.
8. Preserve useful readings even when their map layer is switched off.
9. Preserve the distinction between requested, loading, available and drawn layers.
10. Retain map-record inspection, search limitations and existing navigation capabilities.

Preserve the intentional bare-Earth start unless Chad separately chooses a different preference.
Workspace persistence and thematic presets may be proposed, but are not prerequisites. Any preset must explain its selections and respect loading, mutual-exclusion and resource limits.

## 10. Moon requirements

Make surface exploration and spacecraft exploration clearly discoverable within the same page.
For surface exploration:

* Group mutually exclusive surface maps.
* Separate independent overlays and site tools.
* Keep camera controls near the globe.
* Show the active layer’s legend and selected reading together.
* Make relevant dates, coverage and qualifications immediately accessible.
* Provide convenient access to polar views where relevant.

The design must account for existing appearance, elevation, temperature, neutron, ultraviolet, radar, Apollo 11 and laser-return capabilities.
For spacecraft exploration:

* Present trajectory time, spacecraft position and related instrument records coherently.
* Preserve distinctions between calculated positions and instrument observations.
* Preserve existing scales, enlarged-marker explanations and dated-path behaviour.

Do not imply that displayed quantities are measured at the current spacecraft position unless the evidence supports that relationship.

## 11. Sun requirements

Clearly distinguish:

* The dated reference EUV composite.
* The recent Earth-facing picture.
* Parker Solar Probe trajectory.
* Parker instrument measurements.
* The dated WISPR image.

Each visual must retain its own time, evidence classification and scope.
The default reference composite is dated 1 June 2012. Do not relabel it as the live Sun.
Improve the presentation of Parker’s dated case study so that the trajectory selection, instrument interval and image relationship are understandable.
Missing SPC values may be shown as chart gaps or shaded intervals. Their label must reflect established evidence:
SPC values missing in this product; reason not stated.
Do not replace that with “sensor offline.” Preserve partial-hour distinctions and avoid implying all instruments share the same gap.
Retain the essential explanation of false colour, projection, coverage gaps and the difference between the corona and visible-surface imagery.

## 12. Tides requirements

Preserve the effective relationship between the model scene, controls, cross-section and explanatory text.
Align its control styling, disclosures and responsive behaviour with the shared system.
Keep prominent:

* Idealised model.
* Exaggerated bulges and scale conventions.
* Not measured water.
* Not a local tide prediction.

Reduce unnecessary repetition where the remaining placement still prevents misinterpretation.
Preserve the scientific model, presets, playback, camera controls, keyboard operation, explanations and dedication.

## 13. Animals requirements

Bring selection, replay and the selected record’s information into a coherent workspace.
For journeys:

* Keep animal/tag identity and recording dates accessible.
* Place playback and selected-fix information near the globe.
* Make conservation context and study details reachable without navigating a long duplicate layout.
* Preserve the distinction between recorded fixes and connecting lines.

Provide clear treatment for three different kinds of content:

1. Tagged-animal journeys.
2. Published modelled corridors.
3. Population counts and conservation assessments.

Do not force all three into a journey-replay template.
Preserve sensitive-location withholding, experimental filtering rules, study sample-size distinctions and backdrop dates.
Selecting an animal must not suggest a live position or establish why it moved.

## 14. Timeline requirements

Keep the timeline and its navigation central.
Provide:

* Scannable event/find entries.
* A selected-entry inspector.
* Easy access to the corresponding evidence.
* A compact list for browsing and accessible reading.
* Preserved links to individual entries.

Maintain the distinctions between:

* Event ages and ages assigned to particular finds or deposits.
* Approximate dates and stated uncertainty.
* Bounds and complete intervals.
* Source statements, conversions and models.
* Overlap in time and evidence of contact or shared location.

Do not introduce connecting arrows, playback or narratives that imply unsupported relationships.

## 15. Signals requirements

Replace the long catalogue-and-document experience with a focused explorer using the shared workspace pattern.
Requirements:

* Compact subject navigation.
* Fourteen discoverable subjects within the existing programme numbering.
* Clear treatment of magnetic field and ionosphere as separate selectable subjects.
* Clear treatment of radio astronomy and gravitational waves as separate subjects.
* Selected viewer and controls in the main exploration area.
* A readable all-sections view.
* Preserved section anchors and direct links.
* Sensible Back and Forward behaviour.
* Supporting tables and explanations placed according to the shared information hierarchy.

Shorten navigation labels while retaining scientific precision in the selected subject’s description.
Keep the four-panel timescale overview accessible. Preserve its distinctions between physical frequencies, electromagnetic observing bands, sampling intervals and record lengths.
Do not imply that equal frequencies establish a physical connection.
Retain deliberate viewer loading in the initial design unless an alternative is explicitly proposed and justified. Selection must never trigger audio playback.
Audio controls must retain transformation, levelling and comparability labels.

## 16. Sources & Details requirements

Turn the existing reference page into a well-organised evidence centre.
Provide grouped navigation covering all current subjects, with direct access from relevant viewers.
Preserve existing anchors wherever possible. If an anchor must change, provide compatibility.
Keep full source, methodology, limitation and permission information available.
Review attribution placement against the actual requirements for each source. Do not assume every acknowledgment can be moved into a generic footer or condensed identically.
Consider navigation back to the originating subject and selection where practical.
Operational status and detailed source records should be distinguishable without obscuring either.

## 17. Module lifecycle and resource behaviour

Changing presentation must preserve reliable loading and cleanup. Selecting another subject is a component transition; it is not the same event as leaving a browser page.

### 17.1 Establish the lifecycle before hiding a viewer

For every affected viewer, document its existing lifecycle and define the smallest necessary interface between the viewer and its new host. Reuse existing functions where possible. Introduce and test any missing component-level behavior before moving that viewer behind a conditional panel.

The contract must cover:

- Activation and deliberate loading.
- Leaving during script, data or media loading.
- Leaving while audio, playback or animation is active.
- Switching between already loaded viewers.
- Returning to a selected viewer, including whether it reloads.
- Hiding, revealing and resizing a visual that measures its container.
- Browser visibility, page leave, Back/Forward and restored-page behavior.
- Bounded retention or release of data, decoded media and rendering resources.

Do not simulate browser-wide `pagehide`, `pageshow` or visibility events to manage one subject. A missing per-viewer API is an engineering dependency to solve in scope, not a reason to send a global event to unrelated modules.

### 17.2 Write the state policy per viewer

The proposal must include a state-policy table covering these questions for each affected viewer:

| Question | Required decision or behavior |
|---|---|
| What starts a request? | Preserve deliberate loading by default; selection alone does not start audio. |
| What happens when leaving during load? | Cancel where appropriate, or explicitly justify bounded shared work; retire obsolete generations so late work cannot replace the new selection. |
| What happens to audio or animation? | Outgoing audio pauses; unneeded animation stops; no automatic audio restart on return. |
| What is retained? | Name retained selection, playhead, camera, data and resources, with a bound and a reason. |
| What is released? | Name buffers, media, timers, observers or rendering resources that are no longer needed. |
| What happens on return? | Restore or deliberately reset the agreed state, explain any reload requirement, and redraw at the actual visible size. |
| What remains keyboard reachable? | Visible controls and the active inspector; hidden content must not retain unintended focus or active controls. |
| What happens on failure or expiry? | A truthful failure state, no partial misleading reveal, and a working retry according to the feature's validated contract. |

Distinguish **pause**, **stop and rewind**, **reset**, **hide** and **release**. Preserve existing local-mode behavior unless a reviewed change deliberately replaces it. For example, changing a current stop-and-rewind transition into position-preserving pause is a behavior change to specify and test, not a wording-only edit.

### 17.3 Required outcomes

- Only the intended viewer and selection can commit a new result.
- Abandoned work cannot revive a retired generation.
- Existing deadlines cover the intended request/build/reveal interval and are not silently restarted.
- Integrity pins, validation, quality handling and payload limits remain effective.
- Revealed canvases, SVGs and globes have valid measured dimensions and correct readouts.
- Event listeners, observers, timers, audio elements and render loops are not multiplied by repeated opening.
- A shared inspector reports the current authoritative feature state, including missing or withheld values.
- A failure in one viewer does not clear, relabel or corrupt another.
- Existing live-feed polling remains governed by its product rules; a presentation change does not add collectors or increase request rates.

A component that currently exposes only `open()` may need a small reviewed lifecycle extension. That frontend change is permitted within the approved plan; scientific processing and validation semantics remain protected by section 19.

## 18. Accessibility and responsive behaviour

Assess the experience at desktop, intermediate/tablet and phone widths, including short landscape layouts. The proposal must name the actual viewport, browser, device and assistive-technology coverage intended for acceptance, distinguishing automated emulation from real-device use.

Include:

- Keyboard navigation, visible focus and meaningful selected/disabled states.
- Logical reading and focus order between selection, visual and inspector.
- Accessible control names and correct switch/radio/tab/link semantics.
- Focus entry, containment where appropriate, closing and focus return for drawers/dialogs.
- Touch targets and selection alternatives for narrow or overlapping visual marks.
- Enlarged text and zoom, not only a resized desktop viewport.
- Wrapping of long dates, citations, identifiers and units without losing meaning.
- Charts and globes revealed after being hidden or resized.
- Accessible image descriptions, text readouts and table alternatives.
- Reduced motion where relevant.
- Script-failure, data-failure and blocked-media fallbacks.

Avoid unnecessary nested scrolling. Some timelines, spectra or tables need deliberate scrolling; retain their usable alternatives and explain the interaction.

“No horizontal overflow” is one check, not proof of usability. Exercise tasks that require operating a control, seeing its visual result and reading the corresponding selected value without losing the context.

The readable all-sections view and essential descriptions/tables must remain useful when optional viewer code or data fails. Do not move all explanatory content behind the same script request whose failure it is meant to explain. Define the no-script, browser Find and print behavior in the proposal, retaining existing useful paths.

Report untested browsers, physical devices, restored-page behavior and assistive technologies honestly. Existing deferred checks do not become passed through redesign. Any remaining material acceptance gap is presented to Chad explicitly.

## 19. Preservation contract

Before implementation, establish a preservation register from the actual final SIGNALS baseline. It is the audit trail for what moves, changes intentionally or remains unchanged.

### 19.1 Baseline record

Record and verify:

- Current remote main, clean working state and the final approved page-release boundary.
- The in-force served manifest and pinned verifier, with their exact hashes and file count.
- Existing scientific input/derivative identities and reproducible reference outputs.
- Existing API/state meanings, relevant hub version and collector boundary, read-only.
- Current tests, baseline exceptions, untested environments and carried findings.
- Live capabilities versus parked, private, permission-held or unreleased work.

The baseline comes from verified records and actual files. Do not assume a commit, cache-stamp, test total or the current 172-path comparison remains the final baseline after SIGNALS is completed.

### 19.2 Capability and meaning inventory

Map every existing capability to its proposed location. Include controls, interactions, products/assets, scientific calculations, display transformations, selected readings, evidence/time/coverage labels, essential qualifications, source links, required acknowledgements, accessible descriptions/tables, direct links, loading/failure behavior and cleanup.

For each entry record:

| Field | Required content |
|---|---|
| Stable inventory ID | Page, feature and capability or meaningful statement. |
| Current behavior/location | Actual control, viewer, anchor or statement at the baseline. |
| Proposed behavior/location | Its destination and how the user reaches it. |
| Authority | Relevant source/specification, pinned input or numerical rule, credit/permission condition. |
| State and lifecycle | Selection ownership, loading, leaving, return, resource and focus policy. |
| Preservation proof | A specific check, fixture, task or numerical comparison. |
| Disposition | Preserved; deliberately changed with reviewed reason; or removal/deferment explicitly decided by Chad. |
| Evidence/status | Baseline observation, result, remaining limit and record reference. |

A control can move or a paragraph can be consolidated without requiring a separate owner decision for every DOM edit. Removal of a capability or unique meaning, or a material trade-off, must be surfaced rather than quietly treated as tidying.

### 19.3 Classify changes

1. **Presentation:** layout, typography, navigation, grouping and disclosure. Verify meaning, function and access.
2. **Frontend behavior/interface:** lifecycle, focus, routing, selection and resource handling needed by the new presentation. Specify intended changes and test them.
3. **Substantive:** processing, calibration, source data, numerical results, quality/withholding/freshness rules, rights or backend behavior. Identify and review separately; Chad decides any scope/integration change.

Preserve scientific results and data contracts, not necessarily every line of frontend source. Keeping a data file hash unchanged does not alone prove that its new visual or inspector is correct. Conversely, moving markup does not justify recalibrating or rebuilding the underlying data.

Unrelated defects found during investigation are recorded with their disposition. They do not silently turn into additional features or cleanup projects. Necessary interface/lifecycle corrections belong in the bounded proposal, with their checks.

### 19.4 Permissions and private material

Required credits and exact permission conditions remain attached to their actual uses. Inspect existing REGISTER and source records before moving acknowledgements; do not assume a generic footer is sufficient.

Keep private correspondence, retained private source copies and credentials out of new public previews, commits and evidence packages. Keep unapproved prototypes and permission-held data out of the integrated payload. Published citations and requested acknowledgements remain properly credited. Do not hardcode private metadata contacts or personal values into test fixtures.

Existing publication/privacy items keep their recorded owner decisions and unresolved status. This programme does not authorize rewriting history, reopening a settled owner decision or contacting providers or Support.

Preserve the original records and reviews. Follow the existing retention and preserve-first sync rules rather than rewriting history to make the new presentation appear to have always existed.

## 20. Delivery approach

Treat this as **one coordinated programme with one integrated whole-site preview**, while using small internal commits and review checkpoints. Internal checkpoints are not authority for interim production releases.

### Stage 0 — programme selection and baseline

Finish and formally close SIGNALS first. Once Chad selects this programme, establish section 19's verified baseline and preservation register. Check real tools/access under the existing workflow; raise genuine missing session grants together rather than repeatedly asking for standing authorization.

### Stage 1 — whole-site proposal, before implementation

Produce:

1. Verified baseline, scope, carried limitations and preservation inventory.
2. A shared visual/interaction proposal illustrated across **all eight pages**.
3. Representative desktop, intermediate-width and phone layouts.
4. The viewer state/lifecycle policies and proposed minimal interfaces.
5. A dependency/risk map for shared CSS, module hosts, history and credits.
6. A bounded implementation order, acceptance tasks, regression coverage and performance/resource budgets based on measurements.
7. Decisions that genuinely require Chad's preferences or material trade-offs.

Inspect available repository/record evidence before asking Chad for information. GPT reviews the proposal and its preservation mapping. Chad chooses the experience and accepts the necessary decisions before a bounded preview-build go.

### Stage 2 — prove the difficult transitions within the preview branch

After the build go, implement the agreed shared primitives and representative high-risk transitions first. Select cases from the risk map: for example an audio/canvas viewer hidden and revealed, a globe with mutually exclusive maps and independent overlays, and an existing history/deep-link flow.

Review those cases early, before extending their conventions across the site. Their purpose is to validate the chosen design and interfaces, not to introduce another public feature or a separate production release.

### Stage 3 — integrate all eight pages

Build in an isolated branch or equivalent approved preview environment. Apply the agreed patterns in small, attributable commits. Update the preservation inventory and affected checks as each area moves.

Use stable fixtures for repeatable data/state comparisons and bounded read-only live checks where appropriate. Do not deploy a Worker, alter a collector, contact a provider, acquire a new dataset or change infrastructure to make the preview convenient.

Produce one integrated preview containing all in-scope pages. Existing pages are judged together: navigation, visual relationships, inspector behavior, sources, failures and narrow-screen operation. Chad evaluates the actual integrated experience; screenshots alone are not the functional acceptance.

Do not extend interim conventions to production while other pages are still being designed. Parked branches stay parked; no unique work is merged merely because this programme touches the same page.

### Stage 4 — independent review and exact release candidate

Claude supplies reproducible evidence, change classifications, test results and remaining limits. GPT independently checks the candidate against this specification, the approved design, preservation inventory and user tasks. Fix findings and return focused evidence.

Freeze one exact whole-site RC. Regenerate the in-force served manifest and pinned verifier for that candidate; check unchanged scientific assets and the intended frontend changes. Update cache references and SRI pins consistently across every page that loads a changed shared resource.

Exercise useful mixed-cache/integrity-failure cases so old/new combinations cannot falsely report a valid viewer. Retain useful failure and retry states. Do not disable integrity enforcement to make a transition pass.

Prepare the production action, rollback command and post-deployment checks. Follow the existing workflow for GPT's exact-RC review and Chad's exact-candidate approval.

### Stage 5 — coordinated release and close-out

Release only on Chad's own approval line. Verify the deployed manifest hash first, then the reviewed file status/bytes/hash set using the pinned verifier; perform the agreed bounded cross-page live checks after the site settles.

Record the approved, merged and deployed identities, actual results, attribution, rollback and unresolved limits. Correct records without altering original independent reviews. Complete the normal measured cleanup, containment-proven branch deletion, preserve-first Mac sync, lean Project update and handover.

### Change control during a long programme

The public site remains on its approved baseline while the preview is developed. If an independently approved live fix occurs, explicitly integrate that current-main change into the preview and update the baseline/diff evidence. Recheck what the integration affects. Do not restore older files or merge superseded/private histories to resolve drift.

A changed reviewed candidate needs the appropriate focused recheck and exact new identity under the existing workflow. Neither a long thread nor a handover silently waives a gate.

## 21. Acceptance criteria

The programme is ready for release consideration when the integrated candidate demonstrates all of the following:

- Every existing primary page follows the agreed conventions without forcing incompatible tasks into identical layouts.
- Main visuals, relevant controls and selected information are conveniently connected.
- Every preservation entry has a checked disposition; no capability, essential qualification or required credit disappeared accidentally.
- Scientific results, selected-value calculations, units, transformations and quality/withholding rules remain correct.
- Evidence type, observation/validity/retrieval time, coverage and availability remain distinguishable.
- Source-specific acknowledgements and permission conditions remain satisfied at their actual use.
- Existing direct links reveal the right content, and browser navigation restores the agreed state without restarting audio.
- Switching and returning cannot commit stale work, leave unwanted audio/animation, duplicate handlers or hide unintended focus.
- Failure, timeout, blocked media and retry paths remain useful and honest.
- The agreed phone/intermediate/desktop tasks, keyboard operation and enlarged text have been checked.
- Tables, explanations and evidence remain reachable, including the agreed fallback/all-sections paths.
- Existing substantive tests retain their intended protection; necessary test changes are explained.
- Performance/resource measurements meet the agreed budgets or an explicit reviewed owner decision.
- Carried baseline issues and newly discovered limits have an accurate disposition; none is presented as freshly fixed or tested without evidence.
- The exact RC and release evidence satisfy the existing production workflow.

Do not claim success through an arbitrary percentage reduction in text or page height. Judge usable tasks, preserved meaning and demonstrated behavior.

### 21.1 Verification layers

| Layer | Evidence required |
|---|---|
| Scientific/data preservation | Pinned inputs/assets and independent expected outputs; selected readouts and transforms checked at known values, gaps and withheld/quality states. |
| Individual viewer behavior | Deliberate load, operation, leave/return, resize, failure/retry, playback and resource policy. |
| Shared and cross-page tasks | Navigation/history, state ownership, credits/source journeys, focus, shared CSS and interaction between affected modules. |
| Whole-candidate release | In-force manifest, cache/SRI consistency, approved browser/device matrix, integrated experience and bounded live verification. |

Use meaningful deliberate faults for important safeguards: stale result replacing a new selection, outgoing audio continuing, a hidden viewer revealed at invalid size, lost direct-link compatibility, a missing essential qualification/credit, an incorrect selected-value mapping, and an unexpected request or duplicate active instance. Show that each control actually applied and reached its intended assertion.

Historical tests remain bound to their immutable reviewed pairs. Current functional checks keep protecting the current behavior. Layout/DOM/hash expectations may need legitimate changes; document the old assertion's purpose and the replacement protection. Do not broadly repin everything, generate expected results from the new implementation or silently retire failing checks.

Run affected checks at internal checkpoints, then the agreed whole-candidate regression coverage. Repeat or broaden runs when changes, failures or unresolved concerns justify it; do not repeatedly run unrelated suites to inflate evidence.

### 21.2 Performance and resource acceptance

Before implementation, measure representative baseline tasks on named hardware/browser/viewport conditions and propose budgets for:

- Cold page requests, transfer sizes and initial interactive behavior.
- First deliberate opening of each viewer and warm reopening.
- Time and responsiveness during repeated subject/mode changes.
- Active background requests, timers, media and animation when viewers are inactive.
- Retained data/media/rendering resources after repeated open/leave/return cycles.
- Layout behavior, text/controls and selected-value reachability at the agreed widths and zoom settings.

State whether each number is raw bytes, encoded transfer, a timing sample or a retained-resource measurement. Record noisy measurements with their conditions and appropriate repeat evidence; do not present one fast sample as a general guarantee.

Keep existing per-feature payload limits and historical gates as historical evidence. Agree the new shared-presentation costs explicitly against the new integration baseline; do not quietly raise old limits or cut scientific qualifications to squeeze into a cap.

### 21.3 Browser and device evidence

Agree a named acceptance matrix at the proposal stage. Separate automated viewport/keyboard checks, real desktop browsers, physical-phone interaction, real Back/Forward restoration and assistive-technology use. A simulated event is not evidence that the browser exercised a real restored-page path.

Report results and genuine coverage gaps before release approval. An unavailable environment is a carried limitation requiring a visible disposition, not a passed test.

## 22. Pattern for future specifications

Document how future features join Mother Earth:

* Where they are discovered.
* Which workspace functions they use.
* How controls and selections behave.
* How dates, evidence and coverage are presented.
* Where interpretation, tables and methods belong.
* How credits and permissions are carried.
* How loading, cancellation, failure and retry work.
* How narrow-screen and keyboard use are supported.

Establish a navigation approach that can accommodate the queued specifications without continually adding primary tabs.
Future standalone widgets should be easier to extract through sensible separation of data handling, processing, visualisation and page presentation. Generalise where it helps existing work; avoid speculative architecture.

Record the minimal module-to-host responsibilities established by this programme: state ownership, selection/readout access, activation/deactivation, resize/reveal, media control, resource policy and evidence/credit presentation. Reuse these seams for later additions without requiring every instrument to share a scientific model or one global state object.

Document new-feature acceptance alongside the design conventions. This programme should make later work easier to integrate; it does not authorize building a speculative widget framework or extracting new standalone products now.

## 23. Immediate instruction to both threads

Finish and formally close the agreed SIGNALS completion programme first. Keep any separately carried or deferred items explicit rather than declaring them resolved merely to start this work.

This rev 2 is a **proposed replacement specification**. Preserve rev 1 unchanged. Once Chad accepts the direction and selects this programme, use the final verified SIGNALS baseline and take up the whole-site usability programme ahead of the queued major feature specifications.

Read the original independent UX review as input alongside the accepted specification. Where they differ, Chad's accepted specification governs; carry the UX review's observations without assuming each remains a current reproduced defect.

The first programme deliverable is the coordinated proposal, preservation inventory, lifecycle/resource policies and reviewable layouts for the actual whole site. Implementation waits for their review and Chad's bounded build go. Production still waits for his exact-candidate approval.

The result should feel like the same Mother Earth, with its existing depth and honesty intact, organised into a clearer, more consistent working experience.

## Appendix A. Starting risk register for the proposal

These are planning risks to characterise against the final baseline, not a claim that every listed failure currently occurs.

| Risk | Required treatment and proof |
|---|---|
| Shared CSS changes an unrelated viewer | Identify consumers, scope new components, and run cross-page visual/functional checks at representative widths. |
| Hiding/revealing breaks canvas/globe dimensions | Define the component lifecycle first; test real hidden/revealed sizing and selected readouts. C8's carried recording-viewer fragility is a known baseline example to reassess. |
| Duplicate controls acquire competing state | Both operate the same feature state; test each control and verify the other control, visual and inspector agree. |
| Late work, playback or animation survives a transition | Generation/cancellation/media/resource checks, including rapid changes and repeated return. |
| A source link or Back/Forward loses context | Map existing URLs/anchors and define what selection/focus/history is restored; exercise the actual navigation. |
| A qualification or required acknowledgement is hidden | Trace each statement/condition to its destination and test visibility/reachability at the actual use. |
| Presentation changes scientific meaning | Classify changes, preserve inputs and independent output expectations, and review any substantive difference separately. |
| Hidden instances accumulate resources | Define bounded retention and measure repeated cycles; stop unneeded work without breaking established live-feed rules. |
| Tests are weakened to fit new markup | Maintain an assertion-purpose/replacement record and prove important new checks catch deliberate faults. |
| An old or parked branch leaks into the preview | Integrate only the verified baseline and approved changes; keep private/permission-held products excluded. |

## Appendix B. Decisions and evidence, in plain language

**Chad decides:** the preferred reviewable layout/interaction proposal; meaningful changes to default or return behavior; optional persistence/presets; material performance/readability trade-offs; whether to accept specifically named remaining limits; and the exact production action.

**Claude must establish:** the current wiring, inventory, dependency/lifecycle policies, implementation plan, measurements, regression evidence and rollback preparation.

**GPT must independently assess:** whether the proposal preserves the intended capabilities and meanings, whether the critical transitions and checks support their claims, and whether the exact preview/RC matches the approved scope.

No one needs to promise that a large frontend change has zero risk. The release decision must instead be based on a reviewable whole-site result and explicit preservation evidence, with remaining uncertainty visible.
