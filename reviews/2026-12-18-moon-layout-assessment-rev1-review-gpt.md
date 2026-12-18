# Moon layout assessment rev 1 — independent GPT review

18 December 2026 · GPT · docs-only assessment review

**Verdict: REVISE for R1–R2 before the owner decisions and branch build.** The shared globe, explicit loading and replacement-history direction is sound. These are gaps in the proposed interaction contract, not newly demonstrated production defects. A focused document revision is sufficient; no prototype, new data or broad test sweep is required to close this review.

## Identity and scope

- Reviewed candidate: `718806b89a64db24d65f3dbe575bed6303c2e2de`, branch `moon-layout-assessment`.
- Base/main: `44a5f9ea05a123a4577ea877dbab51cd00ca2085`; independently checked remote refs during this review agree with both identities.
- The merge base equals that base. The complete branch diff adds only `docs/concepts/MOON-LAYOUT-ASSESSMENT.md`, 25,462 B, SHA256 `9f2d97230791552f58c9fffcc049198d85c9e1aa41aca0760dd7460f99351a74`.
- The supplied Mac review copy matches the committed document byte for byte. The twelve inspected local assessment/source/close-out copies also match the corresponding candidate blobs.
- All 204 manifest-listed paths have identical Git blob identities between base and candidate. The manifest in force is `d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`. This is a fresh committed-tree preservation comparison, not a fresh live verification.

Fresh evidence: exact candidate/base comparison, source identity checks and bounded code reading of the Moon coordinator, globe, time routing, LROC, CRaTER, laser pass, styles and relevant SIGNALS host code. The old Moon close-out is supporting historical evidence. Claude's live page heights, timings and emulated viewport observations are attributed evidence, not GPT browser reruns. The Project copy was not independently read.

## R1 — distinguish the selected inspector from the scene still displayed

Sections 2–3 describe tiles as choosing what the globe shows, but §3.5 says selecting a tile changes no map, starts no request and leaves the old map and overlays on. That latter policy is workable. The document must consistently describe a tile as selecting an inspector, separately from the scene's active and pending state.

The proposed hidden inspectors contain their own legends, readouts and caveats. For example, after **Show height → select Temperature**, the globe can still show height while the viewer title/date/premise describes temperature and the height legend is hidden. A line saying “Height” does not retain its units, scale or withheld-cap interpretation. Similar problems affect the 2013 laser returns over a 2026 LRO path, or current calculated lighting over a dated path. The existing page explicitly separates those dates (`#mg-both`, `#mg-pts-both`).

Revise the layout/state contract and A1/A4 to require:

1. Separate **selected inspector**, **active map**, **lighting/Earth-view state**, **active overlays/locator**, and **pending operation**. A tile title, badge or date must not imply that its unshown map is on the globe.
2. Keep the displayed map's scale, units, missing/withheld keys and essential interpretation context available with the globe when another inspector is selected. Keep the original detailed caveats and readouts reachable, with no duplicate IDs or copied controls. Explicitly place the combined-date notes for persistent overlays and lighting.
3. Provide a clear way back to the active map's inspector, plus truthful Off/Cancel controls. A load that completes while another inspector is selected must update the scene description without silently changing the selected inspector.
4. Define the new **Return to the plain picture** operation. `MoonScience.leave()` currently restores saved lighting and cancels pending work; it does not by itself guarantee an evenly lit picture. Specify whether this new reset cancels pending requests, clears the map/overlays/locator and switches lighting off, or use a narrower label for a narrower action. Preserve the ordinary released map-Off behaviour separately.

Add acceptance sequences for height → unshown temperature inspector, lit → height → ordinary Off versus Picture reset, pending map → another inspector → late success/failure, and 2013 laser + 2026 path + current lighting. A deliberately broken state/context update should fail the focused checks.

This finding does not require turning maps off on every tile exit. I recommend keeping persistence, with this explicit separation and visible interpretation context.

## R2 — complete the fragment and cross-panel navigation contract

The replacement-history choice is correct for the current Sky return, but the preservation map omits important interactions created by hiding panels.

**Existing LRO links.** `moonglobe.js:122–144` generates “the spacecraft drawing” and “change the time” links. Their handlers only focus the example control/slider if it is outside any hidden ancestor. With a persistent LRO overlay and another inspector selected, the proposed host can hide those targets. The current handler then cannot reveal them; native fragment scrolling cannot make a hidden stage usable. The route list also omits `#craft-controls`.

**Midnight alias.** Section 4 says `#temperature-midnight` selects the radio, while tile/fragment selection must neither load nor change the map. The released coordinator says its radios represent the map actually shown; they are disabled until temperature is active, and its change handler requests a mode switch. Programmatically changing the radio alone can mislabel an active noon map; dispatching its existing change behaviour can alter the scene or generate a texture. “Preserve every released handler” does not resolve that conflict.

Revise §4, §6 and A2/A3/A8 as follows:

1. Inventory the dynamic LRO links and route them to reveal the appropriate existing stage/control before scrolling or focusing it, without loading a map or simulating a module click. Keep the original control instance and handler.
2. Prefer omitting the new midnight alias in this layout change, retaining `#temperature` and the released noon/midnight controls. Alternatively define a separate, visibly staged requested mode and the explicit action that applies it, without making the shown mode/radio disagree. That alternative is additional interaction work and must be described accurately.
3. Specify tile links, chooser/skip links, old anchor aliases, Sources/Mission jumps, `#all`, direct fragments and fragment changes after startup. Preserve `?t=`, other query parameters and `history.state`. New layout-only jumps should not insert history entries that undermine the promised Sky return. The existing SIGNALS host already intercepts chooser/skip links for focus/scroll without hash-history changes; reuse that lesson.
4. Say **zero additional optional-data requests caused by selection**, rather than zero total requests on a fresh fragmented page. The released globe, picture, catalogue and trajectory still load on entry; an earlier explicit load can also remain in flight. Test selection-triggered requests separately from those baseline and pending requests.

Add cases for a visible persistent LRO readout → change-time/drawing link while its stage is hidden; the chosen midnight-alias policy while temperature is off and while noon is active; and Sky → Moon → chooser → tile changes → Sources/return → Back to Earth. Exercise the full-page path separately. No production behaviour needs changing during this document revision.

## Answers to the four focused questions

| Question | Review answer |
| --- | --- |
| Persistent maps and overlays | Yes, with R1. Tiles select an inspector; explicit Show/Off actions control the scene. Keep the active scene's scientific context visible and reachable. |
| Replacement or pushed history | Recommend `replaceState`, preserving query and state. Extend its navigation contract as in R2. No change to the Sky return mechanism is needed merely to add tile navigation. |
| A2, A4 and preservation completeness | A2 and A4 are the right gates after their wording/state sequences are tightened. The current preservation map needs the dynamic LRO links, active legend/context and combined-date notes. |
| Memory gate or disclosed limit | Require a bounded pre-release measurement and explicit disposition of the result. Do not automatically require eviction code, a new arbitrary memory ceiling or proof of total GPU memory. |

For memory, compare the released page and preview using the same all-maps/noon-and-midnight/overlays/Apollo sequence, then repeat it to distinguish a stable retained cache from growth on each cycle. Report transferable observations: requests, decoded arrays, retained texture/object counts where available, and browser heap/process measurements with their limits. Compression sizes and `MAX_TEXTURE_SIZE` do not measure runtime memory. If the preview adds unexplained growth, allocation failures or context loss, resolve or bring that specific finding to Chad before release. A stable measured result may support retaining the released caching policy, with total-device-memory uncertainty carried honestly.

## Recommendations for Chad's decisions, after revision

| Decision | Recommendation |
| --- | --- |
| D1 | Adopt the globe-plus-inspector direction after R1–R2 are closed. |
| D2 | Keep the meaningful 7-left / 4-plus-link-right grouping. Moving lighting away from the other surface views solely to equalise counts is unnecessary. |
| D3 | Replacement history, with the complete link/focus contract. |
| D4 | Explicit loading; selecting an inspector does not fetch optional data or silently apply a cached map. |
| D5 | Keep the displayed map/overlays on exit, with the corrected state/context contract. |
| D6 | Measure before release and decide from the result; no automatic eviction build. |
| D7 | The proposed 16,000 B JS / 6,000 B CSS / 4,000 B HTML growth caps are reasonable preview budgets for Chad to accept. Count any supporting module changes and their transfer cost too; moving code between files must not hide the total change. |
| D8 | Keep idle render pausing outside this layout change and carry the existing limit. |

These are reviewer recommendations, not Chad's decisions or build/release authorization.

## Preview details to retain

- Derive globe size from available container space and preserve its square aspect. State rail gaps, padding and the inspector stacking threshold against actual inner width. Include both sides of the 900 and 1200 px breakpoints, not only the five named sample widths. When the host changes container size after globe startup, resize the existing renderer; `moonglobe.js` currently sizes on startup and window resize. Do not create a second globe or alter its scientific texture geometry.
- Reuse guarded startup and restoration, including stylesheet/SRI failure and a fault after DOM moves. “Nothing hidden” means nothing newly hidden by the host: the released page legitimately hides unloaded controls and panels.
- Hidden LROC/CRaTER redraw checks remain appropriate. Preserve the released late-result, cancel and failure rules; an inspector switch is not a new Show request.
- Keep evidence labels and periods beside tiles. Phone dimensions, tile position, performance and memory estimates remain estimates until measured on the preview. Physical phone, Safari, screen reader and real bfcache coverage remain unclaimed.

## Next step and limits

Claude should file this review and its evidence unchanged, revise only the assessment for R1–R2, add concrete acceptance cases and return a new exact docs commit for focused recheck. Then Chad chooses the decisions and authorises the branch build.

No browser interaction, runtime measurement, fresh live verifier, science validation, data acquisition, implementation, merge, deployment or external contact was performed in this review. No current source-term recheck was needed for this data-unchanged layout assessment. SIGNALS remains closed, C1 public blocked/protected and Unified Workspace paused. The dated maintenance items remain raise-only; this review starts none of them.
