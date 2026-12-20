# Tides layout assessment — independent GPT review

**REVISE the docs/evidence before a branch-preview go. The recommended one-viewer layout is supported; no redesign is requested.** Correct the keyboard and fallback baseline claims, and align the measurable acceptance contract with the supplied data. Keep D1–D8 for Chad after the recheck. No implementation or release is approved here.

20 December 2026 · GPT · assessed branch `tides-layout-assessment` at **`7b3be7349a09b0bda5e63501bd3dc4d52b9884fb`**, base/current main **`d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18`**.

## Identity and scope

Fresh remote listing confirmed those heads: 18 retained baseline branches plus this docs branch, **19 in total**. The retired Sun completion assessment branch is absent; `sun-isois-proto` and the protected/paused branches remain.

- All **41 packet hashes** verify. **40 committed payloads** match the exact candidate's Git blob identities; README is packet metadata. Its assertion that every packet file equals a Git blob should exclude that metadata file.
- The candidate changes only the assessment, evidence and STATUS records. All **210 served Git blobs**, the current release manifest and verifier are unchanged from main. No model, image, stylesheet, runtime, hub or settings change is present.
- The inspected governing/released Mac files match their named-main Git bytes. This is a scoped check of the files used here, not a repeat audit of all 5,918 mirror files or Claude's access grants.
- The packet has **16 annotated mockups**. GPT visually inspected D1-1440-initial, P2-390-full, F1-1440-no3d and D3-1280-initial. Others were identity-checked, not all visually inspected. These are proposed-layout renders over released code, not a served implementation.

The committed measurement scripts/data and relevant released source were read. GPT did not rerun the container measurement harness, build check or UI/model suites, inject the mockup into a live page, or perform a device/browser accessibility run. All quoted layout measurements below are Claude's hash-bound evidence.

## Design judgment

I support **option B** and the recommended D1(b), D2(a), D3(a), D4(a), D5(a), D6(a), D7(a), D8(b), subject to the corrections below. Tides has one mechanism scene, so adding subject tiles would create another selection layer without another subject. Keeping the model/readout/controls together is a clearer reason for this change than visual uniformity alone.

The four inspected frames support the main advantages: desktop controls sit beside the scene; the phone explanation precedes the controls; the cross-section stays with its key; the computed/non-prediction line remains above the scene; the dedication remains at the end. Keeping the released layout remains an owner option. No new model, observed-water-level feed or scientific wording is needed for this layout.

The proposed caps and affected-file boundary are reasonable planning constraints: host JS 3,000 B, CSS 2,500 B, page +1,100 B outside generated regions, all other served files +0. The mockup's size is not evidence that a complete failure-safe implementation fits; report an actual departure rather than compressing away checks or explanations.

## R1 — the 14-item DOM list does not establish keyboard tab order

Affected: assessment §0, §5 and A4; `scripts/measure3.cjs`; the raw `tabOrder` arrays.

The measurement uses:

`querySelectorAll('button,input,summary,a[href]') … slice(0,14)`

That enumerates candidate DOM elements. It does not press Tab or Shift+Tab. The supplied arrays include **all three native radio inputs** (`both`, `moon`, `sun`) and end with one undifferentiated `SUMMARY`. The Sources summary is beyond the truncation. Consequently the claimed complete, measured **14-stop keyboard sequence** is unsupported, even though moving the two non-focusable paragraphs is structurally compatible with preserving focus order.

Required docs/evidence correction:

- Retain the structural preservation argument, but label the existing array as DOM enumeration rather than a keyboard run.
- To claim measured keyboard preservation now, supply actual focused targets using Tab and Shift+Tab on the released page and proposed layout, including the native radio group and **both** disclosure summaries. Otherwise withdraw the measured stop count, retain the structural argument and make that actual keyboard comparison an explicit preview gate. Record checked state, visible focus and meaningful IDs/labels; do not substitute another guessed count.
- Cover representative width bands and no-3D visibility, or explicitly distinguish what was measured now from what the preview must prove. A4 must compare actual keyboard behaviour, not equal truncated arrays.
- Keep pointer, screen-reader and real-device claims distinct. A container keyboard run will not close the declared device limits.

This asks for bounded assessment evidence and an accurate preview test contract, not a new accessibility programme or control redesign.

## R2 — the no-3D evidence contradicts “Camera group hides”

Affected: delivered-behaviour §1.3, no-3D inventory/measurement claims and A7/A4.

The supplied **F1-1440-no3d** mockup visibly includes **Overhead and Angled**. The no-3D measurements also retain `td-view-over` and `td-view-ang` in the visible-element enumeration. Those facts contradict the text saying the Camera group hides.

Released `no3d()` sets `#td-view-ctl.hidden = true`, but the node has class `.td-btns`, whose authored CSS declares `display:flex`. No corresponding Tides `[hidden]` display override was found in the inspected styles. This is consistent with the supplied visible controls, rather than proof that setting the attribute hid them. The proposed wide-screen CSS also targets `.td-btns[role=group]`; actual rendered visibility needs checking, not just the DOM property.

Required correction:

- Verify the released no-3D Camera group's rendered visibility, focusability and hidden attribute with a small explicit check; reconcile the mockup and prose.
- If this is a released limitation, record/carry it accurately. **No fix to it is automatically required for this layout.** If a small host-only display correction is proposed, identify it as a separate bounded behaviour correction for Chad's decision, keep the underlying module/model scope explicit and add the corresponding visibility/focus checks.
- A7 must distinguish usable model controls from 3-D-only camera controls. Do not describe every control as meaningfully working without 3-D while simultaneously claiming those camera controls are hidden.

This review does not claim a fresh live/browser reproduction of the baseline defect. The evidence is the supplied no-3D render/data plus the released source; make that attribution explicit.

## R3 — tighten the measured size/target contract

Two small contradictions should be corrected before the preview is judged against them:

1. **Target height.** `btnMinH` measures buttons and radio labels, not every control. The supplied released/mock slider rectangles are **32 px high**, including at 390, 1280 and 1440. Narrow the blanket “every control target ≥44 px” language to the elements actually measured; retain the slider measurement separately. There is no request to enlarge the slider or change released CSS merely to repair a claim. If a different clickable-area measure is intended, define and measure it.
2. **Scene-size equality.** A3 demands equality with the released scene at widths ≤1279, but the same data gives **rE 86→89 at 981 px**. The larger scene is not a defect. Choose a preservation/no-shrink rule or explicitly supported tolerance that accepts the intended mockup, rather than forcing it smaller to meet accidental wording. Keep the ≥1440 and 1280-band budgets explicit and state which widths were measured versus inferred.

Also keep the responsive benefit honest: at **1024×768**, controls still begin at 754 px as released. The improvement there is the nearby explanation; the desktop first-screen control improvement starts at the proposed 1280 breakpoint. This is already disclosed in §3.2 and should stay clear in summaries and annotations.

## Preview clarifications and carried findings

These do not call for another design option:

- Define delayed host CSS/script, timeout and late-arrival behaviour. The host must either activate coherently or stay/restore released layout; include a late activation after a visitor has already used a control. Attribute F8's existing camera re-fit behaviour rather than promising no camera movement simply because the host never directly calls the camera.
- Teardown must restore moved nodes, the aside's original accessible label, classes and observer lifecycle, including a fault after partial movement and a later observer fault. Preserve angle, mode and Play state. Match each named deliberate break to a specific assertion; expected fallback for an SRI fault should not be confused with a broken fallback.
- Keep F5/F6, the SVG Moon-label findings, as separately bounded display questions. They do not justify changing the model file under this assessment's +0 rule. No scientific-model change is requested.
- D7's documented `?design=full` fallback without an extra visible link is reasonable here because no list/content is hidden. Test it and module delivery at preview/RC; use fresh host cache keys.
- Preserve reference images/credits, generated-region identity, no-clock meaning, the model line, lede, cross-section/key and Mark Tobias dedication. No new provider research, binary acquisition or source permissions enquiry is needed merely to rearrange these existing nodes.

## Backlog reconciliation and next step

The repository master at main is 60,505 B, SHA256 `1fc181fc…91a9`, and the docs branch leaves it unchanged. GPT's saved master predates the Sun branch retirement/Tides selection; reconcile from named main, preserving the single register and all prior spec intakes.

Record this assessment's REVISE in the current-work section without inventing a second queue. Correct the stale current ME-001 statement that `sun-completion-assessment` is still kept: it is now retired and its history remains reachable from main. Preserve `sun-isois-proto`/ME-003 and every blocked/paused item. No preview/build is selected by this update.

**For Claude:** file this review/evidence unchanged. Revise the assessment and its bounded measurement/acceptance evidence for R1–R3 on the same docs branch. Keep option B, the proposed caps and D1–D8; no new design round is requested. Return the exact revised head and changed evidence for GPT's focused recheck, then Chad's decisions and any later preview go. Main and the 210-file release remain unchanged.
