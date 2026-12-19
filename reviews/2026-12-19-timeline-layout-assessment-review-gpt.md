# Timeline layout assessment rev 1 — independent GPT review

**Disposition: REVISE, docs only.** The overall layout direction is sound. Resolve R1–R2 in the assessment before a branch preview is commissioned. No production action or implementation is approved by this review.

Reviewed candidate: `timeline-layout-assessment` at `d1a2d2eec482ab7ed3449e68fe02f6a98dd9373d`, based on main `d0185dfada57064bf80c71770af8ed38c5194d86`. Assessment: `docs/concepts/TIMELINE-LAYOUT-ASSESSMENT.md`. Review date: 19 December 2026, SAST.

## Independent checks

- Remote main and branch matched those identities when checked. Main is an ancestor of the assessment head.
- All 15 packet files match `SHA256SUMS`. The assessment and all 13 PNGs also match their committed Git blob identities. The packet README is packet metadata rather than a committed mockup.
- All 208 paths named by the in-force release manifest have identical Git tree entries between main and this head. The changes are confined to records and review evidence. This is a tree-identity check, not a fresh live verifier run or a rerun of Claude's clean-export command.
- Both pins match: manifest `e7c2547e8b5376ad3e717ca13a7b56227451a7bc6002d5b0cfcd8ab202682927`; verifier `b1f62851abc27118987b38f4d113a21982f312be9b2a699182b12a5b7315fd4a`.
- Read the assessment, committed measurements, mockup HTML, and relevant released Timeline history/detail code. Visually inspected seven representative packet frames: D1, D3, T2, T4, P1, P2 and P4. All 13 were identity-checked; this does not claim visual inspection of every frame.
- Compared the proposal with the retained Moon/Sun/SIGNALS assessment patterns. No catalogue acquisition, external source research, preview build, browser interaction test, broad suite or real-device test was run in this review.

Reproduction: `reviewer/2026-12-19-timeline-layout-assessment-review/check.py`; results: `audit.json` in the same folder. The evidence archive retains the input packet, exact-head source extracts and checks.

## R1 — make the phone toolbar contract match the evidence

Assessment §§3.3, 3.6 and D9 promise the same released labels and order, 44 px targets, and two rows at 390 px. The P1 mockup actually has three visual button rows. Its HTML uses `min-height:34px`, 11 px text, `Last 400,000 yrs` and `Reset`, rather than the unchanged labels and target size promised. P4 also uses these schematic controls. This is not evidence that the real toolbar can meet the stated contract or the estimated 140 px gain.

Revise D9 to a compact, wrapping CSS toolbar that preserves the released controls, labels and order and the agreed 44 px targets. Allow the rows the real labels require, rather than forcing two. Update the affected mockups/annotations and label any vertical improvement as an estimate until measured. Alternatively, demonstrate the strict two-row proposal with the actual labels and dimensions. Do not shorten labels or shrink targets silently to satisfy the drawing. At preview, record actual rows, explorer position and overflow at 360, 390 and 600 px, with the intended font and the fallback font.

The issue is a mismatch in a planning document, not a regression on the live page.

## R2 — specify the complete inline detail/list transition

The assessment says an inline entry replaces and hides the selected list until the entry closes (§3.4). The released `timeline.js` “Changed in …” handler visually closes an entry only when `isPhone()` is true, then pushes the jump and reveals its record. Inline at 768 px is not phone mode. Merely selecting What changed before `reveal()` does not make the record visible if the inline entry still suppresses the inspector. K7 already asks for success at 768 px, but the hook contract does not explain that transition.

The same suppression affects exact card-opener return: released Back handling checks an opener's visibility before `hide()` completes. A card still hidden by the inline entry at that instant can lose priority to an axis mark even if the correct tile was selected. Calling a hook “before focus” needs to mean before this visibility decision as well.

State the intended behaviour for these cases, and the responsible module/host handoff:

1. From an inline entry, “Changed in …” must make the change record visible before scrolling/focusing it. A visual close analogous to the released phone path is a suitable approach; it must preserve the history entry needed for Back. Do not use the ordinary Close action if that spends that entry.
2. Back from that jump reopens the same entry, expander and time window and focuses the same Changed-in link. Forward reveals the change record again.
3. Close/Back from a card-opened inline entry exposes the right list before checking the exact opener's visibility and returning focus. Cover title and shortcut openers, including a tile switch while open.
4. Define what tile selection does while an inline entry occupies the list area. The selected list must become inspectable through a stated transition; changing only `aria-current` behind the entry is insufficient.
5. On a host failure after inline placement or phone inert setup, restore `#detail` to its released parent, clear host hooks/classes and host hiding, and reapply the released mode before removing host nodes. The surviving page must not remain inert or call a torn-down host.

Extend K4/K5/K7/K11 accordingly: run the card-return and change-jump histories in inline, panel and sheet modes; include Back and Forward; fault the host after detail movement and while a sheet is open. The minimal hook API can be chosen by Claude once these ordering responsibilities are explicit. Optional hooks are appropriate; listener-order assumptions are not sufficient.

This finding is source-and-contract analysis of a proposed layout, not a claimed failure in code that has not been built.

## Smaller record corrections

- Add `#card-…` arrivals and a same-page card-fragment navigation to the routing table and K8. They are listed in the inventory but omitted from the proposed fragment rules; a hidden target list must be selected before its native target is revealed.
- Prefer **Year unstated** to the shelf chip **Undated**. It describes the actual limit without implying that the account has no date information.
- Scope §6's “no percentage-loss figures.” The released end-Cretaceous story already includes the reviewed “estimated three-quarters” sentence, and the mocks preserve it. A layout change should preserve that text. Forbid new percentage-loss summaries/metrics without their own review rather than accidentally requiring removal of released story content.
- Refine the negative-control wording: exact main must fail the new-host assertions it lacks. It need not fail every part of K1–K12, some of which deliberately preserve released behaviour. Each deliberate break must fail a specific meaningful assertion, and tests should report actual results rather than manufacture a fixed failure count.

## Recommendations for Chad and answers to §10

| Decision | GPT recommendation |
|---|---|
| D1 | **b:** one strip below the axis. This retains the tile family while giving the wide axis the space it needs. |
| D2 | **a:** four tiles, no separate story tile. Counts, kinds and “year unstated” are appropriate; avoid invented age spans. |
| D3 | **d preferred:** inline at 721–1199, panel from 1200; released sheet through 720. The 1024 mock shows how much the panel narrows both axis and tile strip. Claude's c is a defensible alternative if Chad prefers the axis beside the entry, subject to the preview's 900/1024 readability and cluster checks. This is an owner choice, not a correctness rejection of c. |
| D4 | **a:** axis, tiles, list, return link; keep the early Lists jump useful on phones. |
| D5 | **a:** small optional module hooks and a real build-id regeneration, with R2's full ordering contract. The +1,200 B proposal is a planning cap, not proof of fit. |
| D6 | **a:** axis-off notice with all four lists readable and tiles as jump links. |
| D7 | Proposed caps are reasonable starting limits: host JS 14,000 B, CSS 5,500 B, page +1,800 B outside generated content, module +1,200 B, shared CSS +0. Chad accepts them; measured departures come back explicitly. |
| D8 | **a:** tiles select lists only; preserve the window; Mass extinctions default. |
| D9 | Compact responsive wrapping toolbar, corrected under R1; no strict two-row promise. |
| D10 | **a:** a current, real full-page link and bypass, preserving unrelated query parameters and valid fragments. |

Calling a synchronous host hook from the module's popstate path is appropriate if it preserves the existing history fields and window and makes the incoming context visible before reveal and visibility checks. Do not make it a new source of Timeline dates or scientific state. Restore/reload/back-forward cases and host teardown must remain defined.

## Next gate and limits

Claude should file this review unchanged and return assessment rev 2 addressing R1–R2 and the record notes. Chad's D1–D10 choice and explicit preview go follow that docs-only recheck. No implementation has been selected by this review. Main, release pins, hub, catalogue, C1, Unified Workspace and B remain unchanged.

Track this under the existing **ME-045** in the single backlog. ME-011 catalogue/source maintenance and ME-043 Earth Through Time stay separate and unselected. Real phone, Safari, screen-reader, physical wheel and true browser-zoom coverage remain untested; this assessment does not close them.
