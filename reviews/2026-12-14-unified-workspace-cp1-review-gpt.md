# Unified Workspace — Checkpoint 1 independent review

GPT · 14 December 2026 · proposal/design review only.

**Verdict: PASS for the programme direction and a useful first inventory; REVISE before accepting the layout/preservation proposal. Continue Checkpoint 2's independent investigation, incorporating the findings below. No implementation or preview-build go.**

Reviewed branch `unified-workspace-proposal`, exact head **`d5065941ded2e7179efef0585ce322f800afc178`**, parent/main **`2142b685a5c3fefaf52021a29381bc327b33fb36`**. Governing spec rev 3 remains unchanged.

## 1. Independent evidence and limits

- Packet ZIP: 9,956,478 B, SHA256 `db80290bc42348b63950854d1f3f45224d06a0a4b42a17c800912a004775e0dc`; archive integrity passed. All **100 file members** match the Git blob identities in GitHub's exact commit response. The commit changes no path in the in-force C6 manifest.
- All **192 served files** in the synced Mac mirror independently match the manifest's size/SHA256. This is a fresh local preservation check, not a new 192-file live browser run.
- Read proposal, all 89 inventory entries and JSON, census/anchor evidence and supplied generation scripts. Independently confirmed 44 P / 23 F / 18 K / 4 D rows; the census contains 887 recorded controls, 643 marked visible at desktop.
- Visually inspected **all 24 supplied mockup renders**, eight pages at desktop/intermediate/phone widths. These are static proposal images, not functional integration tests. No fresh browser/device, accessibility, live-feed or performance test was run by GPT here.
- Read the actual released `animals-journey.js`, Moon map coordinator/lighting/site code, `craft.js`, `skyscene.js`, Signals hosts and relevant HTML around the questioned behaviors. Evidence includes bounded source excerpts.
- Claude's live card/hub observations remain attributed to Claude. Local network-blocked baseline layouts/byte samples are correctly qualified; do not turn them into production defect claims or full-load budgets.

## 2. What works

The shared navigation, central visual and contextual interpretation are the right direction. SIGNALS' focused subject list, separate magnetic/ionosphere entries, all-sections fallback, educational depth and retained timescale overview fit the spec. Keeping Sources as one document with a grouped route, preserving branding and refusing a framework rewrite are sensible starting choices. C1 and paused additions are excluded. Proposed no-autoplay and stale-result/resource protections are appropriate.

The 89 rows are acceptable **as a capability-level index for continued investigation**. They are not yet a complete preservation proof. Checkpoint 2 must supply the promised child-control, statement/credit, condition and state mapping with actual authority and expected results. A count or a text-presence test alone cannot establish preservation of behavior or scientific meaning.

## 3. Findings to resolve in the proposal

### R1 — Make responsive layouts demonstrate the promised task, not a long chooser between visual and reading

The proposal says the phone chooser is a sheet and the selected reading follows the visual. But `mock.css` explicitly orders Explore → Choose → Inspect and displays the entire Choose list in normal flow. In `signals-phone.jpg`, all 14 subjects and family headings separate the spectrum from its reading; the same pattern appears on Moon, Sun, Animals and Timeline. A note saying the list opens as a sheet does not show the actual collapsed and open states.

At 1024 px, `sources-intermediate.jpg` expands the entire index above the article, then constrains that article to the narrow first grid column. The selected entry appears only after a very long navigation list, despite substantial empty width. The inline two-column grid and shared Choose spanning rule need their own Sources treatment. Do not force the global shell onto this reading task.

`tides-desktop.jpg` has phase labels breaking into strips and the View row running across the column boundary/clipping Reset; the actual scene/control relationship is not convincingly shown. At phone width the scene is tiny while the controls and reading are far below. Timeline's promised full-width axis is drawn inside the same three-column shell in the desktop mockup; reconcile its actual width policy.

At intermediate/phone widths, `.collapse { display:none }` also removes Earth's Land & context, Find and Switch everything off from the mockup, without showing an alternate access route. Do not solve density by silently hiding capability.

**Required proposal correction:** supply clearly labelled normal/collapsed and chooser-open states for affected narrow layouts, keep visual → relevant controls → reading close, give Sources a readable intermediate layout, preserve every chooser action, and correct Tides wrapping. A small number of representative open-state illustrations is enough; no new functional site implementation is required. Put the mockup label outside the content being judged where practical; its fixed banner currently covers controls/readings in several images.

### R2 — Preserve conditional behavior and existing off/return states before choosing control semantics

Three concrete cases show why lifecycle and layout choices are related:

1. **Animals AN-03:** the released controller starts with no journey selected and clicking the selected switch calls `select(null)`, aborts pending work, stops replay and clears the objects. A radio group containing only the four animals loses the deliberate all-off/cancel path. Use a clear None/Off choice or equivalent control and specify its semantics, default and failure/cancel state. At most one is active; this does not mean one must always be selected.
2. **Moon MO-03:** Lit as now and As seen from Earth now are conditional, not universally independent overlays. The science coordinator saves lighting once, turns it off and locks both lighting controls while a science map is shown, then restores the prior lighting on exit; it does not automatically reopen Earth view. `mg-earth` is absent from the mockup and is not an independent persistent overlay. Preserve those conditions, temperature subchoices and detailed-site/laser controls in child rows/state policy. Apollo detail includes a separate image panel, not just a globe overlay.
3. **Moon/Sun MO-09/SU-07 and Earth EN-11:** `craft.js`'s Back to Earth intercepts an ordinary click from the Sky route and uses `history.back()`. `skyscene.js` records/restores the Sky stop and focus, and its outbound links carry a `?t=` date. A test that checks only `href="index.html"` misses that capability. Preserve the contextual return, date parameter and focus behavior and keep the return action available from both proposed modes where it is available today. D-09's 'no remembered presets' must not disable existing navigation-return state.

Also map the prerequisite/selection ownership of secondary Signals views: C7's comparison currently depends on the Landsat host, and C4 reads the selected swell record. New secondary tabs must not imply a standalone view with an unrelated selection, bypass deliberate loading, or cause duplicate instances. C5 and C6 have different dependencies; do not assign every viewer the same generic lifecycle.

**Required correction:** amend the inventory/current-behavior descriptions and the corresponding layout controls; make the actual compatibility, off/cancel and return transitions explicit in Checkpoint 2. Preserve existing behavior by default; surface material intentional changes before asking for the build go.

### R3 — Correct misleading control/meaning examples in the illustrations

The Earth mockup draws **Sea ice (reading only)** with the same off/on switch as map layers. The actual product is an index reading, not a drawable ice map. Give reading-only products appropriate navigation/reading treatment, preserving the distinction from layer activation.

The Sources mockup calls the ionosphere text 'Entry text unchanged' although it presents an abbreviated excerpt; label it as an excerpt. The general assertion that every mockup visual is a screenshot is also too broad: the Timeline axis is an illustration, and Animals uses an explicitly labelled Earth placeholder. Keep per-visual provenance clear so layout illustrations cannot be confused with populated scientific preservation examples.

These are proposal corrections, not newly discovered production defects.

### R4 — Separate an anchor/reference census from functional direct-link evidence

`anchor-map.json` is a dictionary of 108 extracted reference strings, not a receipt of 108 functional navigation checks. Comparing it to the supplied rendered ID census yields **103 matching DOM IDs**, four animal `#journey=<id>` routes and one `#journey=` template string. Those dynamic routes are not ordinary DOM anchors. No per-route navigation result is supplied in the packet; census.cjs only captures the page DOM.

Do not claim 'all 108 direct links work' on this evidence. Retain a classified reference map: static targets, real dynamic routes, template strings, and date/query/history routes such as Sky's `?t=`. Check visibility, intended subject/entry selection, contextual return and focus in the later functional suite, including `#ionosphere`. An ID can exist inside a hidden subject and still be unusable as a direct link.

**Required correction:** narrow the baseline claim to what actually ran, provide the check/result or name the evidence gap, and carry the classified compatibility task set into Checkpoint 2. This finding does not assert that the existing routes are broken.

## 4. Owner decisions — GPT recommendations, not Chad's decisions

| ID | Recommendation | Condition or clarification |
|---|---|---|
| D-01 Sources in header | Yes | Keep reachable in one action on narrow screens; give Sources itself a visible current-page indication there. |
| D-02 Signals history | Yes, per deliberate subject change | Initial deep links take precedence; deduplicate repeated selection; define secondary-view history, focus and Back/Forward; never restart audio. |
| D-03 Sans for prose, Mono for numerical data | Yes in principle | Demonstrate the actual candidate typefaces and representative long explanations/readouts. Declaring a CSS family is not evidence it loaded; the packet supplies no font faces/loading verification. Font cost/readability remains a Checkpoint 2 trade-off. |
| D-04 Overview initially | Yes for a fresh unaddressed visit | Honour `#subject` links; preserve deliberate overview loading and do not fetch/play all viewers. |
| D-05 Phone credits disclosure | Conditional | Only after per-source placement/visibility requirements are mapped. Keep required visible credit beside its use; default to current placement if unverified. No blanket permission to collapse all credits. |
| D-06 One Sources document | Yes | Grouped navigation must not defeat whole-page Find, print, no-script fallback or existing anchors; solve the intermediate layout in R1. |
| D-07 Back to Earth | Keep | This is preservation, not a new feature choice. Keep the actual contextual behavior in R2, not just the label/plain href, and make it available in the relevant modes. |
| D-09 No remembered layers/presets in first build | Yes | Preserve current bare start. This concerns new preferences, not ordinary browser/history restoration or existing Sky return state. |
| D-10 Sky as page mode | Reasonable direction, provisional | Define Globe ↔ Sky, hidden polling/rendering, outbound dated Moon/Sun links and return state. Review alongside the state/lifecycle proposal; not independent of layout. |

The engineering choices needed to preserve existing state/rights are Claude/GPT's work, not extra preference questions for Chad. The record lists nine product decisions but only four D disposition rows; cross-reference every affected row to its actual decisions instead of treating the four rows as the complete decision-impact map.

## 5. Checkpoint 2 instruction and small record corrections

Continue the authorized read-only source/maintenance inventory, dependency characterization and baseline measurements now. Incorporate R1–R4 into an updated proposal/inventory and revised affected mockups. The layouts remain provisional. Return the corrections and complete Checkpoint 2 for review together; do not start an implementation or a functional preview build.

The statement that Checkpoint 2 does not depend much on layouts is too strong. Hiding/revealing, selected-state ownership, URL/history, rendering/resource retention and font costs depend on the proposed modes and host structure. Independent research can proceed while those decisions are corrected, but the final policies, budgets and acceptance plan must match the revised design.

Small corrections: the drift row says five records commits but lists six from d1dc4468 through 2142b685; correct the count. `mockups/png/` holds JPGs; the directory name is harmless, but name delivered formats correctly. Do not carry 'all 887 controls' as a claim of 887 visible controls; the recorded visible count is 643. Proposal authority descriptions should use exact spec/record paths when finalising the preservation inventory.

For multi-thread continuity, retain the actual baseline/current proposal head, governing revision, decisions, inventory coverage, known-good checkpoint, actual tests and open findings in the existing programme record. No parallel implementation branch or unrelated repairs are authorized by this review.

**Release status:** site remains on the C6 served baseline. This is an intermediate proposal REVISE, not a production hold on a newly built candidate, and no rollback is indicated.
