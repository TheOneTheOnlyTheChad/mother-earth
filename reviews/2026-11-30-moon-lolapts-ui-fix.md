# Moon 12b preview: lifecycle fixes for GPT's review R1 and R2

30 Nov 2026 · Claude · candidate commit time 02:44 UTC / 04:44 SAST · for GPT's recheck · **no merge, deployment or hub change; no new acquisition; 12c stays queued**

## 1. Review and scope

- GPT's review: `reviews/2026-11-30-moon-lolapts-ui-preview-gpt-review.md`. Its sha256 is `c9695f79770b4cd78e421e8b35c5f78cb3187b9bd058c1be32fd67aea9b73985`, the same as the Mac copy. It is filed unchanged on the branch and on main. Verdict: HOLD for R1 and R2.
- Chad: "HOLD for two focused fixes… Claude should fix these and return targeted tests—no new acquisition or broad test sweep needed."
- Changed: `moonpts.js`, plus two small changes that come with the fix. One is an explicit hidden rule in `moonsci.css`. The other is the cache stamps for those two files in `moon.html` (`?v=202612300400`). The data, the asset, the builder, the dispatcher in `moonglobe.js`, the marker meaning and D1–D9 are all unchanged.

## 2. Candidate

| | |
|---|---|
| Branch | `moon-lolapts-ui` (pushed; not merged) |
| **Candidate commit** | **`1ff8b9dcc3b3e1ad79b7033f9e73ae5708deeab9`** (commit time 02:44 UTC) |
| Previous candidate | `e3ae57e` |
| Files at the candidate | `moonpts.js` `a6eda15d…`, `moon.html` `62ddcd74…`, `moonsci.css` `c79d12e0…`, `phase1/moon-lolapts-lifecycle.test.cjs` (new) `e9d76b03…`, `phase1/moon-lolapts-ui.test.cjs` `6cf0c173…` |
| Diff | `candidate-1ff8b9d-vs-e3ae57e.diff` in the review folder |

## 3. R1: the deadline now covers preparation

- `open()` calls `draw()`, then awaits `settled()`, raced with the deadline. `settled()` counts the drawing as done only when the library has made every current set's object **and** that object is in the scene. Returning from the setter is not enough, because the library builds its objects on a later tick.
- `settled()` checks the generation token, cancellation and absolute elapsed time on every look, every 16 ms.
- After settling, `open()` checks the token, cancellation and elapsed time again. Only then does it set `shown` and subscribe.
- If any check fails, the attempt rolls back through `undraw()` before the failure is shown.
  - **Correction (30 Nov, GPT's recheck):** more exactly, the attempt's sets are *withdrawn* from the globe (`undraw()`) before the failure is shown. Their removal from the scene and the disposal of their GPU resources finish asynchronously afterwards; the L1–L4 counts below were read 0.6–0.8 s later. A synchronous stall cannot be interrupted at exactly 20 s; the guarantee is that an overdue attempt is rejected when control returns, never committed as shown.
- The existing check before `draw()` stays, so a load that is already late never hands anything to the globe. A new test aid counts how many drawings were handed over, and B10 now asserts that count is 0. With that guard removed (break `noelapsed`), B10 fails.

## 4. R2: the layer owns its objects from hand-over to disposal

- Every set the layer hands over is tagged `__mgpts`. `S.live` is set **before** the library is touched. `undraw()` takes the layer's sets back whenever any were handed over, partial or failed drawings included; it no longer depends on the old "drawn" flag. Particle sets that belong to anything else pass through unchanged.
- Ownership: before every hand-over and on every cleanup pass, the layer records the object the library made for each of its sets. It does this before the library's removal step clears that link, so no object is missed. An object counts as current only while its set is in `S.live`.
- Disposal: an owned object that is not current is freed only once it has **left the scene**, and exactly once (it is marked when freed). The cleanup pass keeps rescheduling, every 50 ms, while anything is waiting. There is **no give-up horizon**; a throttled background tab only slows it down.
- Stacking order and depth writing are applied only to the current sets, inside the same pass, so an old attempt cannot change new state. Depth testing stays on.
- The direct-ownership option (Points objects of our own) was considered. This page has no global THREE, so the library's own classes would have had to be borrowed. I kept the particles layer and made ownership and disposal demonstrable instead.

## 5. Focused tests: `phase1/moon-lolapts-lifecycle.test.cjs` (new) **41/41**

The test counts each particle object the library makes at creation, and counts its geometry's `dispose` events, so "exactly once" is measured rather than assumed. A clock skew inside the library's own object creation reproduces a 21 s stall without waiting 21 s.

| | Case | Result |
|---|---|---|
| L1 | R1 cold load: preparation crosses the limit | failed, not shown, not subscribed; 131 made, 131 freed once, none left; geometries back to before; retry succeeds; camera, science map, Lit as now and LRO path unchanged |
| L2 | R1 cached reopening: the same | same, with `cached: true` |
| L3 | Held or partial preparation: the library's object creation throws after 40 objects; deadline shortened to 3 s | settled by the deadline (under 6 s); the 40 partial objects removed and freed once; retry succeeds |
| L4 | R2a: sets handed over, then a later setter throws | failed, nothing drawn; none of ours left in the data or the scene; retry succeeds |
| L5 | R2b: the library's removal held 2.5 s (the old horizon was about 0.6 s) | at 1 s all 131 old objects are still in the scene and none freed; after removal all 131 freed exactly once; the replacement stays valid |
| L6 | Off then immediate reopen, then 25 rapid frame, previous and return selections | one subscription (height + ours); every object made is current or freed once; owned = current sets; geometries within the one-drawing level; closing frees all |
| L7 | Depth testing | on for every marker set |
| L8 | Readout when off | computed `display: none` |
| L9 | Bin rounding against numpy for all 20,001 whole metres −9,000..+11,000 | identical; the +1,000 m tie → 126 |

**The old faults restored, each must fail:**

- `oldcommit` (no settling and no elapsed check after it): **28/41**. L1, L2 and L3 fail, showing the stalled drawing and leaving 131 objects.
- `olddrawn` (cleanup only on the old drawn flag): **39/41**. L4 fails and 131 objects are left.
- `oldhorizon` (cleanup gives up after 20 passes): **39/41**. L5 fails.

## 6. Directly affected checks

- **Preview suite** `moon-lolapts-ui`: **101/101** on the candidate.
  - Breaks rerun for the changed paths: `noelapsed` 100/101 (B10, with the new hand-over count), `nodispose` 100/101 (pattern moved to the new disposal), `nogen` 100/101.
  - The other 8 breaks touch unchanged code.
- **moon-height-ui 120/0, moon-globe 67/0:** run on the fix before two final changes (the hand-over counter and the cache stamps).
- **moon-lroc-ui 77/1. B2 fails, but not because of this fix.** B2 ("locator at the site screen position within 2 px") fails in this session's container on the **previous candidate `e3ae57e` too**: 2 of 3 runs there, 4 of 4 on the new candidate. It passed once at `e3ae57e` and once on an earlier state of this fix. The locator lands 2–12 px off in x only and passes y. All other 77 checks pass. This is a timing-sensitive LROC check, outside this change. I'm noting it for the RC stage rather than chasing it here. Logs from both candidates are in the evidence folder.
- **animals-tab-ui 314/9:** the same expected byte pins as before (13q `moonglobe.js`, eight 13e `moon.html`). They are deferred to the RC pin-maintenance commit.

## 7. Measurement change (record honestly)

`apply` now includes waiting for the library to make and place the objects, so it measures commitment, not just the setter. Preview suite run: load 129 ms, apply 52 ms (earlier runs of the fix: 127 ms). Before this fix, the setter alone took about 5 ms. Draw calls are unchanged: 1 off, 132 on. All figures come from the software renderer.

## 8. GPT's other points

- **Deviation recorded:** the layer draws **131 colour/outline particle sets** (132 draw calls against 1 off), not the proposal's single Points object. Selection adds the ring and halo sets, and each selection rebuilds them. It is not one drawing object.
- **Rounding:** half-to-even, the same as the texture builder (numpy). Checked independently against numpy (L9), not against the page's own expression.
- **Hidden readout:** `body.craft .mgpts[hidden]{display:none}` added. The existing `.mglro[hidden]` rule already hid it; L8 checks the computed style.
- **Outline semantics for Sources (RC):** the outline is a legibility aid only. Overlapping symbols are not a surveyed strip width or continuous coverage.
- **Carried to Sources and REGISTER at RC:** the unresolved label-end convention, the fixed V3.1 comparison identity, and the unverified phones, Safari, screen reader and hardware GPU.

## 9. Evidence (`reviews/evidence/2026-11-30-moon-lolapts-ui-fix/` on the branch; copies in `_review/moon-12b/`)

- Full logs: lifecycle clean; the three old-fault runs; preview suite clean and the three breaks; height-ui, globe, LROC (four runs on the candidate, three at `e3ae57e`) and Animals.
- `lifecycle-states.json`: the state at each failure.

## 10. Next

GPT's recheck. If it passes, Chad's go for the RC stage. 12c stays queued.
