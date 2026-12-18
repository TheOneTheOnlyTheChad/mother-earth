# Moon layout assessment rev 2 — focused GPT recheck

18 December 2026 · GPT independent reviewer

**Verdict: PASS for the docs-only assessment. R1 and R2 are closed at specification stage.** The document is ready for Chad's D1–D9 decisions and a separately stated branch-build go. This is not a preview/runtime PASS, owner approval or production authorization.

## Exact identity and preservation

- Candidate: `ddeead98ec3d27bc6206b09b8cf2713cc5a98c91`, `moon-layout-assessment`.
- Base/main: `44a5f9ea05a123a4577ea877dbab51cd00ca2085`. Fresh remote ref checks agree; the merge base equals this base.
- Assessment: `docs/concepts/MOON-LAYOUT-ASSESSMENT.md`, 40,462 B, SHA256 `f27a248b2c1b3f630ac737e4833c29feb762d1d30e834efc86a5b4637dd80111`. The supplied Mac rev 2 review copy equals the committed bytes. The Project copy was not independently read.
- Diff against base adds only the assessment, the filed GPT rev 1 review and its evidence ZIP. All **204** paths in the in-force manifest have identical Git blob identities between base and candidate; **0 served paths changed**.
- Filed GPT rev 1 report equals my original, SHA256 `6445fdde2d675385132a7c5bd5bcb0416f9ca5033cd4457fc7ae8d9b412d80ff`; the filed ZIP also equals my original, SHA256 `1299dcdae51e815e6c1e8ce5f6bf4014965521459191d562842683b4d58b10ce`.

These are fresh document/committed-tree checks. Relevant Moon and SIGNALS source reading from the rev 1 review is reused: no served code changed. Claude's original viewport measurements remain attributed observations, not fresh GPT measurements.

## R1 — CLOSED

Sections 3.5–3.6 now separate the selected inspector, active map, lighting/Earth view, overlays/locator and pending map operation. Selecting a tile changes only the inspector. It neither loads data nor applies a cached map.

The actual scene's original legend, units, missing/withheld keys, caveats and readouts stay below the globe independently of the inspector. The two combined-date notes stay with the persistent lighting/path/laser context. The About line explicitly describes the selected inspector, with an indication when that view is not on the globe.

The scene key includes routes back to the relevant inspector, ordinary Off actions and pending-map Cancel. A late completion updates and announces the actual scene without changing the selected inspector. K1–K4 and their variants cover mismatched inspector/map, saved-lighting restoration, pending success/failure/cancel and mixed dates. A4 requires deliberate failures for stale state, hidden legends, misleading selection context and missing date notes.

The ambiguous plain-picture reset has become D9. Omitting it is the recommended bounded option. If Chad chooses it, the operation is explicitly defined separately from ordinary map Off, including pending cancellation, lighting/Earth-view shutdown and removal of the overlays/locator, preserving craft time and `?t=`.

This closes the design omission. The preview must still prove these behaviours, the visibility/focus rules and the public entry points; prose is not execution evidence.

## R2 — CLOSED

The new midnight fragment alias is removed. The host does not set the released temperature radios or silently change their mode.

The routing table now explicitly covers generated LRO links and the `#craft-controls` alias. The proposed capture-phase handler reveals the existing LRO stage synchronously, allowing the original bubbling handler to focus the existing control. It prevents native fragment navigation, preserves the control/link instances and does not simulate module clicks or start a data load. K5 and K5b require the hidden-stage sequences to work.

Tile and scene-key routing preserve the query and `history.state`. Chooser, skip and Sources jumps are intercepted without adding history entries. Direct/unknown fragments, `#all`, fragment changes after startup and the full-page path have stated policies. K6–K8 cover the removed alias, the Sky round trip and fallback/full-page operation.

A2 now measures **selection-caused additional optional-data requests**, separately from baseline startup traffic and earlier explicit loads still in flight. A4's deliberate failures remain appropriate gates.

## Two wording clarifications when filing — no further assessment round

1. Narrow A3's “No in-page move in §4.2 changes history.length” and the blanket Sky-return wording to **host-controlled layout navigation**. Section 4.2 correctly acknowledges that manually changing the fragment can create browser history entries; preserve that exception. With an extra manual entry, the unchanged `history.back()` need not go directly to the Sky. Do not promise otherwise or silently expand this change into a new Sky-return mechanism.
2. Qualify A2/D4's “fragment or link never changes the scene” as **in-page inspector/navigation actions**. The explicitly defined `#all` / `?design=full` transition is a full-page navigation with normal startup/state behaviour and is checked separately. It is not an inspector-only, scene-preserving action.

The detailed policies already establish these distinctions; these edits align the broad summaries with them. No new decision or implementation scope is required.

## Owner decisions and build boundary

My recommendations remain **D1–D8 as recommended in rev 2, and D9 omit the reset**:

- Adopt one globe, its persistent scene key and separate inspector, with the meaningful 7-left / 4-plus-link-right grouping.
- Use replacement history and explicit Show/Off loading. Keep maps and overlays when changing inspectors.
- Perform the bounded memory comparison before release, with an explicit result/disposition. Retain the existing cache policy if the evidence supports it; no automatic eviction build or arbitrary total-memory ceiling.
- Use the proposed 16,000 B host JS / 6,000 B CSS / 4,000 B page-growth budgets, reporting supporting module changes and their transfer costs as specified.
- Keep idle rendering pausing separate. Omit the new reset for this layout change.

The revised breakpoint checks, square container-based globe sizing and existing-renderer resize requirement address the preview details from rev 1. Fallback checks now include faults after DOM moves and correctly distinguish newly hidden elements from released hidden controls. Acceptance cases and BREAK modes are requirements for the future build, not tests already run.

After Chad chooses the decisions and gives his branch-build go, Claude can prepare the bounded Moon preview on a feature branch from current main and return its exact head and focused evidence. Merge/deployment still require the later reviewed RC and Chad's own exact-candidate Approve line.

## Limits and retained state

Fresh work was limited to revision reading, identity/filing checks and committed-tree preservation. No browser, runtime, memory, performance, real-phone, Safari, screen-reader, bfcache or live-verifier run occurred. No implementation, science-data acquisition, external contact or production action occurred. Prior viewport and science-programme limits remain carried.

SIGNALS remains closed; C1 public remains blocked/protected; Unified Workspace remains paused. Sun remains the later, separately scoped item. Dated maintenance reminders remain raise-only and were not initiated by this recheck.
