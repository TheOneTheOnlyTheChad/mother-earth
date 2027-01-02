# ME-052 · Night sky tab and shared Menu

**GPT independent assessment review · 29 December 2026 · REVISE rev 1 · HOLD before build**

Keep Chad’s selection and the eight visible destinations in order. Earth now · Timeline · Moon · Sun · Night sky · Tides · Animals · Signals. The two-row phone layout makes Night sky easy to find. Two short-screen problems and the test plan need a focused assessment revision. This does not reopen the released investigation.

GitHub head `8d259475dcb97089ee0587146d012b7e1f459ee2` on `night-sky-nav-assessment`, sole parent main `60745c06ae68fbe1d6884fd1579fec408b9bc54d`. Seventeen records and evidence paths, zero served changes. The GitHub assessment matches the Mac copy, 9,995 B, SHA-256 `480a7f3c8080705fbdf37fb39b66dc0400292231c20e205e922ded6ca57974ff`. I reviewed the four pictures, scripts, results and relevant current source and tests. The eleven script and text output hash prefixes also agree.

## R1 · Prove the open Menu fits or scrolls

The width checks mostly inspect the closed header. The prototype opens Night sky’s Menu at 390 × 844. That misses the failure on short screens.

In `style.css` lines 24–32 and the prototype’s own Menu, nine entries need at least 9 × 44 + 12 padding + 2 border = **410 px**. The shared phone row puts the list at y = 2 + 44 + 6 = 52. Its bottom moves from at least 418 to **462 px**. With single-line entries the last link moves from y = 367–411 to **411–455**. At 700 × 440 the last link used to fit and now extends below the viewport. At 667 × 375 and 640 × 400 its new start is below the viewport. Wrapping makes matters worse. Earth now at these widths locks page scrolling and the list has no vertical scroll of its own. Sticky headers can also strand items. Focus wrapping alone does not establish touch access.

Specify a bounded, vertically scrollable Menu in both headers, or an equivalent way to reach every item. Allow for actual top offset, changing browser height, safe space and wrapped text. Keep the trigger accessible. On all nine pages verify opening, scrolling, activating Sources and returning, arrow wrap with visible focus, Escape, outside click and leaving by Tab or Shift+Tab. Check that the globe does not take the gesture. The prototype listens for Escape only inside the list. Earth now also handles it at document level. Ensure focus cannot leave an open overlay obscuring the next target.

## R2 · Give short screens a usable Earth now and check all sticky headers

At 320 × 256 the 140 px header leaves 116 px. The globe gets 48% or **56 px**. The expanded readings sheet gets about 60 px. Its top border and at least 48 px for the handle leave at most **11 px** inside the viewport before scroll padding. The reported 30 px scroll box includes 10 + 20 px of padding. It cannot be treated as 30 visible pixels of readings. Collapsing the sheet leaves 68 px for the globe and hides the readings. This is a CSS calculation from `style.css` lines 231–249, consistent with m3. The former 78 px globe was already cramped.

Specify a height-based fallback. For example, let the header scroll away and give the stage enough height to use the controls, or provide a fully reachable readings view. Show that a complete reading and its action can be brought into view, focus remains visible, the sheet can open and close, and Layers, Key, zoom and a return to navigation are usable. Check globe loaded and the no-3D message. The 320 px picture already shows competing overlays. Preserve the ordinary layout elsewhere.

Unstick Timeline where necessary and check anchors, panel offsets and focus return. Moon and Sun also stick via `body.craft .top` in style.css. Tides and Signals stick via their own stylesheets. Include these in the short-height decision, accounting for selector priority and stylesheet order. Verify the Signals subject bar and first picture positioning in `signals-tiles.js`. Avoid new served paths unless separately scoped.

Use at least 320 × 256, 360 × 330, 640 × 400, 667 × 375, 700 × 440, 844 × 390 and normal portrait controls. Include just above and below the chosen height boundary. Separate viewport simulations from actual browser zoom and device evidence.

## R3 · Correct the test inventory and acceptance criteria

- **Animals.** In `phase1/animals-tab-ui.test.cjs`, 1h hard-codes both order and current index. **1j** also hard-codes the complete seven-link sequence across six other pages. **13c1** is an active exact-once Animals tab and Menu check on seven pages. It should still pass for those pages. Cover the new header semantically as well. Keep 13c2, the assessment-card Sources checks and fault controls. The old release preservation pins in RETIRED_13 were retired on 9 December. Do not re-pin, revive or waive them as new failures.
- **Shared suites.** Account for signals-nav, timeline-ui and tides-ui T1d. Also classify **tides-ui T1a** against its historical file allowlist, which omits signals.html and night-sky.html, and **timeline-mixed-assets** lines 28–32, whose comparison strips only TIDES-NAV and SIGNALS-NAV. Keep its mixed-build guard and prove any new excluded block exactly once under separate checks. Tides-nav is the historical six-tab suite. Include brand-ui and desktop-overflow for the title, clock and promise. Record baseline failures, new failures and replacements separately.
- **Night sky site.test.cjs.** The existing checks assume a single Earth link, click the first header link for Back, compare one-line additions, require a new key on all three Night sky resources and expect a rollback to remove Night sky entirely. Use scoped selectors for the orbital card, tabs, Menu, actual Back link and Sources links. Against current main, rollback restores seven tabs, the old Menu and a working Night sky page. Exercise cold, cached, refreshed and mixed copies. Use one unused shared style key across eight pages, accounting for Animals’ different old key. Explicitly choose either a fresh common Night sky key or a scoped unchanged-key check tied to exact unchanged asset bytes. Retain the old release proof. Break the orbital link alone to ensure the new tab cannot mask it.
- **Evidence precision.** m2 suppresses Sources horizontal overflow at 320. Report that row and compare it with baseline. Ten is the filtered count. The 67 px minimum is for the two-row range. At 540 px fallback the recorded minimum is 50 px. Check actual font loading, full text and hit targets on both sides of each breakpoint, including 720/721 and fractional widths. The 12-width promise check used real fonts. Fallback hides it at 1366 in both versions. Prove no new disappearance or clipping wherever it currently fits.
- **Proof before release.** Retain §7’s checks. Assert eight tabs and nine Menu destinations, correct labels, hrefs and order on nine pages. Sources has no current subject tab and one current Menu item. Require an unmistakable non-colour current marker and visible focus in forced colours. Check skip link, no-script links, four local requests after Night sky, zero outside requests on load, no new persistence and unchanged investigation assets. Test actual exits with added and unadded text, blocked storage, exports and reopen. m4 uses direct navigation for the unfinished text. Introduce deliberate faults for a clipped final Menu item, inaccessible readings, missing contextual link, wrong current state and broken Try-it reversal. Keep the ten-file scope, size limits, 218-path comparison, pinned verifier and release gates. Report any budget change before build.

## Recommendations for Chad

| Decision | View |
|---|---|
| D1 | **Yes, subject to R1–R2.** At 390 × 844 the extra 46 px buys readable labels and costs 22 px of globe and 24 px of readings. The 38 px tablet cost is reasonable. At 844 × 390 a 320 px globe starting below 94 px cannot all fit initially. Scrolling and access matter more than unchanged box height. |
| D2 | **Yes.** Keep system fonts, an isolated marked header and the explicit Back link. Match behaviour and navigation cues. No hosted font or shared stylesheet on Night sky. |
| D3 | **Yes.** Keep the tighter 1366–1439 spacing with the same label sizes and the baseline promise checks above. |
| D4 | **Revise.** Support letting Timeline scroll away. Recording the Earth now loss alone is insufficient. Cover the other sticky pages too. |
| D5 | **Defer autosave.** Preserve existing added notes. Avoid a pointless current-page reload that loses work. Make the Add or export boundary clear and document the storage limit. No silent draft collection. |
| D6 | **Defer.** Revisit the layout when a ninth subject is actually selected. Leave retained branches alone. |

## Independent checks and limits

I reproduced the 4,722 → 8,935 B prototype substitution in a private copy. I reversed its marked header and ran today’s builder on that result and on the original. Both outputs equal the retained walkthrough, **87,933 B**, SHA-256 `e50b3fa573bd2b33d7b41d4ccfe2ae0fbf114f90862418afa67790881e457f17`. My comparison rejected duplicate and broken markers and an unrelated byte change. Run the actual amended builder and single-file suite on the future candidate.

The desktop Chromium runs are Claude’s. Local serving was unavailable and the browser blocked the local file, so my layout findings use source, supplied captures and geometry. No independent browser rendering, actual zoom, screen reader, device or other-engine pass is claimed. A focused rev 2 should provide the short-screen solution and its measurements, corrected inventory and explicit proof plan. Full candidate gates belong to the later build. No implementation, merge or release approval. Rain remains unarmed, T0 null, without readiness work or tests. ME-017 remains private and unapplied.
