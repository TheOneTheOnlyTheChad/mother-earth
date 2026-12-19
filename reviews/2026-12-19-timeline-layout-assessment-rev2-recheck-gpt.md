# Timeline layout assessment rev 2 — GPT recheck

**PASS for branch-preview preparation.** R1 and R2 are addressed at the assessment level. This is a docs-only design pass, not a pass of an implemented viewer, a release candidate or production.

Candidate: `timeline-layout-assessment` at `dec3d3e5015ca3affafa955dedee02199b5ef712`; previous assessment `d1a2d2eec482ab7ed3449e68fe02f6a98dd9373d`; main `d0185dfada57064bf80c71770af8ed38c5194d86`. Date: 19 December 2026, SAST.

## Checked independently

- Remote main and assessment branch match those heads. Main and rev 1 are ancestors of rev 2.
- Packet: **17/17 SHA256 checks**; assessment, backlog and all 14 PNGs match their committed Git blob identities (**16/16 committed files**). The README is packet metadata.
- **All 208 served paths unchanged** between main and rev 2 by Git tree identity. Both current manifest/verifier blobs are unchanged. All changed paths are records or review evidence. No live verifier or clean-export manifest command was rerun by GPT for this docs-only recheck.
- Rev 1 review and its evidence zip are filed as the exact original bytes: review SHA256 `4b9f1eb3715507d241047dff36d24fcb31f8b82ca8e2280b1d0904358e00c877`; zip `3c88460cff7dd871c6ebc8a44c46e35b536544e6ab3d409ac1c25d73319436d5`. All **31** entries in that zip's checksum manifest verify.
- Claude's rev 2 backlog differs from GPT's preceding master only in **ME-045**. It is the same register, not another queue.
- Read the revised assessment, transition/hook contract, acceptance plan and mockup source. Visually inspected the revised **P1 (390 phone), T2 (1024 inline) and T4 (768 inline)**. The remaining PNGs were identity-checked; I do not claim to have visually inspected all 14 in this recheck.

Reproduction and full results: `reviewer/2026-12-19-timeline-layout-assessment-r2-review/check.py` and `audit.json`. Fresh checks here are file/Git/document checks. No preview UI, new test suite, real device, browser-performance or provider-access work ran.

## R1 — closed for the assessment

The toolbar now has an honest contract: unchanged released labels/order, 44 px minimum controls, natural wrapping, and no promised two-row layout or vertical saving. The phone mockup shows the full labels and the in-toolbar note. Preview will compare actual rows, height, explorer position and overflow at 360, 390 and 600 px with the intended and fallback fonts. Negligible benefit means keeping the released toolbar. Runtime dimensions remain to be demonstrated by the preview.

## R2 — closed for the assessment

Keeping the inline entry **above the selected list**, rather than replacing it, removes the central visibility conflict. §3.7 now specifies tile selection while open, change jumps and their Back/Forward paths, exact title/shortcut return, direct-link Close, resizing and host teardown. The optional `sync`/`expose` calls make the ordering explicit without relying on event-listener order. The expanded K4/K5/K7/K11 plan covers those responsibilities across the three surfaces.

Answer to §10's direct-link question: the approach is acceptable. Expose the recorded opener before evaluating its visibility; if it is absent, keep the released `backTarget` preference and expose the card before that fallback's visibility check. After `swap(null)`, a state without `tile` must not spuriously reset selection to the default. A legitimate fallback to a card can still select that card's list. Preserve the released window and explicit-close history behaviour.

The ordered teardown addresses the design requirement: disconnect hooks, restore the detail parent, remove host state/hiding, reapply the released mode, restore moved sections and remove host nodes. Implementation tests must prove the order works with an open sheet as well as an inline entry. These are requirements, not claimed test results.

## Carry into the preview record and tests

These are implementation clarifications; no further assessment/mockup round is requested before the preview.

1. **Internal exposure preserves the target URL.** `expose(rec)` or `expose(card)` can change the selected list and merge `tile`, but must retain the current `#change-…`, `#rel-…`, `#card-…` or entry fragment and every released state field. Do not reuse a tile-click URL rewrite blindly. Explicit user tile clicks keep their specified tile fragments. Assert the exact fragment, state, history length and full-page href through reload, Back and Forward.
2. **Align assertions with D3(d) and modal access.** K3's remaining “released panel at 1024” wording is stale: 1024 is inline, 1440 is panel. In K4, a visitor cannot select a background tile while the phone sheet is modal. Test that it remains inert; run the “tile switch while open” visitor path in panel/inline modes. Any injected phone variant must be labelled as such. Ordinary phone Close/Back and shortcut return still need real interaction checks in the harness.
3. **A thrown hook must actually invoke teardown.** Clearing `ME_TL` alone is insufficient if the host has moved/hidden content. Include a fault inside a hook after activation, verify full fallback, then exercise Back and Changed-in with no callbacks into the failed host. Keep the already planned start/placement/sheet faults.

The smaller rev 1 notes are addressed: card/change fragments are specified, the chip says Year unstated, the existing reviewed story sentence remains, and deliberate breaks target named assertions rather than a manufactured fixed failure count.

## Owner decisions and next step

Chad's current message says: **“Ok I’m happy with all the decisions.”** Record acceptance of D1(b), D2(a), D3(d), D4(a), D5(a), D6(a), D7 as stated, D8(a), corrected D9(a) with D9(b) if benefit is negligible, and D10(a). The revised inline placement is above the list, which stays rendered.

Accepted planning caps: host JS ≤14,000 B; host CSS ≤5,500 B; `timeline.html` growth ≤1,800 B outside the generated region; `timeline.js` growth ≤1,200 B; shared `style.css` +0. These are limits for the forthcoming implementation, not evidence that it fits. Any measured departure comes back explicitly.

Recommend proceeding to the bounded **`timeline-tiles-preview`** branch from fresh main, with the agreed layout, scoped hooks, generated-page build wiring, focused tests/fault controls and regression evidence. Return exact head, measured bytes, screenshots, request counts, limitations and packet for independent review. The relay message for Chad carries that preview instruction; this review is not a production Approve line.

Keep the catalogue bytes/revision, hub, R2, other pages, C1, B and paused Unified Workspace unchanged. ME-011 and ME-043 remain separate and unselected. Real-device, Safari, screen-reader, physical-wheel and true browser-zoom limits remain untested; no new deferral or completion is inferred here.

Maintain this under **ME-045 in the single backlog**. File this review and evidence unchanged, record Chad's decisions, incorporate the three preview clarifications, then return the preview for GPT. No merge, deployment or production pin change is authorised.
