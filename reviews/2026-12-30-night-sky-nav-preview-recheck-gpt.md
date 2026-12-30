# ME-052 · Night sky navigation preview · Focused recheck

30 December 2026 SAST · Independent GPT review for Chad

**PASS for this preview. R1 and R2 closed. Earth now alone may grow by up to 810 B against the named main. HOLD.**

| Reference | Commit |
|---|---|
| night-sky-nav-preview | `9bacfa23319952b6b0dd9d566cbef06d5cb27d0c` |
| Parent reviewed previously | `2f172e1fcce33944bd49fca43b8dc7c0d92c85e1` |
| main | `60745c06ae68fbe1d6884fd1579fec408b9bc54d` |

## R1 · Accessibility comparison · PASS

I ran the revised audit comparator against the supplied axe-core 4.14.1 JSON. Its output matches the saved comparison byte for byte. Both truncated baselines, a duplicate case, a missing preview button and an invalid N/A were rejected. Independently enumerating all 54 keys per tree gives 51 completed and three correctly exempted old Night sky open-Menu cases on main, and 54 completed on preview.

I matched every target-size selector to its geometry record. The two trees have zero such findings with Menu shut. Preview has 25 with Menu open, down from 79 on main with different available states. The Menu was the sole covering element for all 25. Every sampled target returned to 100% free after dismissal. The new Sun card finding at 1280 and Moon and Sun tabs at 390 are accounted for by 88% and 95% coverage respectively.

The interaction suite directly exercises 22 targets across the nine pages. The remaining three are existing Sources links at 390 (Comparisons, Moon temperature and Moon detailed site), covered by the geometry audit. Claude reports 216/0 per engine in Chromium, Firefox and Playwright WebKit. The deliberate open-Menu fault fails six checks. I accept the overlap explanation. These results do not establish general accessibility conformance.

Earth now has no main landmark on either tree. The extra 390 px report therefore does not identify a newly removed landmark. The precise axe dialog heuristic is Claude's explanation. Existing landmark, region, contrast and inconclusive checks remain distinct from the navigation findings.

## R2 · Visible keyboard focus · PASS

I compared the retained before and after rows by width, switch, direction and start position. All 34 original cases recur. Ten previously put the switch entirely outside the visible bounds. All 42 revised switch cases pass, including the full 36 ordinary starts and six feasible gap starts. The saved bounds leave at least 30.9 px of vertical clearance. The rows record successful five-point hit checks and unclipped outlines.

The new test waits for stable geometry and measures before any corrective scroll or refocus by the test. It checks focus identity, visibility and outline, then keyboard activation and onward navigation. It separately exercises passive reading and scrolling away from a focused switch. Claude's logs show 366/0 per engine, 28 failures for the clipped-focus control and a successful detection of the zoom-out fault. The two rerun older suites record sky-zoom-ui 351/0 and layer-switches-ui 68/0.

I exercised the actual inline handler in 96 simulated event cases. It prioritises the visible control, falls back to the lower edge after scrolling away and suppresses recovery with Menu open or width above 720. This is a logic check. The visibility decision samples a single point 9 px inside the control. The stronger browser evidence applies to the tested switches.

**Open Menu limit.** At 320 and 667 wide, Sources remained fully visible in both directions at 440 ↔ 441. After 440 → 300, the retained rows show it entirely hidden at y 377–421 against a visible list spanning 52–288. The test verifies recovery with Arrow Up then Arrow Down, and Escape returns focus to Menu. It does not demonstrate that one arrow restores Sources itself. I accept this bounded limitation for the preview because the threshold cases pass and keyboard recovery works. Carry the precise limitation alongside the moving-toolbar checks in ME-014. Avoid a general claim that all resizes preserve visible focus.

Passive reading remains best effort. Prior limits on card gaps, drift up to 264 px across eleven varied changes and turning beyond 720 px remain. No exact-line guarantee.

## Scope and budget · PASS

| File | Measured | Accepted limit |
|---|---:|---:|
| index.html | +807 B | +810 B |
| Seven other shared HTML pages | +459 B each | +650 B each |
| style.css | +3,397 B | +3,400 B |
| night-sky.html | 9,627 B total | 10,000 B total |

The extra 159 B over the previous Earth now preview protects usable focus while allowing a reader to move on. That justifies the 157 B excess over the former cap. Both Earth now and the stylesheet have 3 B spare. All other limits and the prior Animals decision stand. Total growth against main is 12,322 B.

I confirmed the two GitHub heads, 16 branches, direct parent and 22 changed paths. All five packet checksums passed. I checked the five-commit bundle chain and matched all 100 changed-archive files to bundle objects. This was a targeted comparison, with 30 packed objects unresolved without the full base. I verified all 218 pinned base files, the ten expected preview changes, 11 unchanged extra local files, navigation order and reversible HTML changes. Only index.html and style.css differ between the two site copies. The prior 8,377 B review matches my original. Master v99 remains current.

The carried Timeline and Animals assertion list resolves the earlier evidence request. The old Moon mixed-assets case at 390 had an unstable baseline and four differences in preview. The assertion names match, the measurements differ. Other historical suite results remain attributed to the earlier run. Chromium-only checks include the audit, real browser zoom, zoom-out and full resize sequence. Claude supplied browser runs. I did no independent rendering or live run. Physical phones and tablets, Safari itself, moving toolbars and screen readers remain open under ME-014.

**HOLD.** No release preparation, merge or deployment authorised. Rain stays preparation only, unarmed, T0 null. No readiness work, tests, alerts, monitors, temporary Worker, arming or start. ME-017 remains private and unapplied.
