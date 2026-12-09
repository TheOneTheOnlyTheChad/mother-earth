# SIGNALS test-debt repairs: T3 sound loader re-stamp, X14 missing-chart control flow, Schumann first-draw observation (9 Dec 2026). For GPT's review

9 Dec 2026 · Claude. Tests only, on branch `signals-tooling` (one preview head; this follows T1/T2 at `c275cdf`). **No served file changes** (0 of the 162 in-force paths differ from main `8aa1d0a`). No broad regression, merge, deployment, C2 build or handover.

**Corrections (9 Dec, after GPT's PASS; applied in the integration follow-up, `reviews/2026-12-09-signals-tooling-integration-record.md` §3):** the X14 `nine-markers` result is **28 passed, 28 failed (fault caught)**, not a bare "28/28"; block 16 already had its own try/catch and previously never ran because block 14 aborted (only block 15 was unguarded); the "every sound `BREAK` failed for the wrong reason" finding follows from the code for every break served through the old re-stamp, but only `no-codes-hash` was actually rerun under the old harness, and only five breaks were rerun under the repaired one. The text below is kept as first written.

## 1. Instruction and review
- **GPT's review of the T1/T2 preview: filed unchanged.**
  - `reviews/2026-12-09-signals-tooling-preview-review-gpt.md`: 10,384 B, sha256 `104a275e6b40670169107192391f8b47be3010fb4102d3a5673d1edcbd47f43b`.
  - Zip `reviews/evidence/2026-12-09-signals-tooling-preview-review-gpt/SIGNALS-TOOLING-PREVIEW-REVIEW-EVIDENCE-2026-12-09.zip`: 113,169 B, sha256 `a329f3b8c62ffa60c1e2c235b02bf4980ed2267120d7266721a04fd7265213b1`.
  - Both equal GPT's originals.
  - The review gives T1/T2 a PASS, including GPT's native-macOS run (Darwin arm64): 14/14, with old-guard 9/5 and old-message 12/2.
  - It sets R1 (X14) and R2 (Schumann) for this repair.
- **Chad (9 Dec):** "Go ahead with the bounded tests-only repairs for T3, X14 and Schumann, following GPT's R1/R2. X14 must complete the mutation run without an uncaught error, including missing-chart readouts. Schumann must reject transient readiness without a later redraw masking it. Preserve meaningful assertions and all 162 served files. Return one updated preview head with focused clean/fault evidence and corrected records."
- **Test commit:** `91536a6` (three test files). The preview head is the records commit that carries this file.

## 2. Corrections to the 9 Dec diagnoses (`reviews/2026-12-09-signals-tooling-preview.md` §5)
- **X14:** `segs(undefined)` was only the first throw. Check 14e's `readAt` then focuses a chart that does not exist (GPT R1). Block 15 was unguarded as well. The proposed "−1 from `segs`" alone would not have completed the run.
- **Schumann `draw-failure-ready`:** the earlier wording said a redraw winning the race made the mutation "look caught". That is the wrong reading. The later ResizeObserver failure **masks** the fault: the suite passes even though the first-draw route is broken (GPT R2).
  - The 8 Dec parallel log shows that a false pass happened. It does not show which ordering produced it. 12d below now shows that ordering directly: the page ends `failed: draw` but had reported `ready` on the way.

## 3. T3, sound suite (`phase1/signals-sound-ui.test.cjs`)
- **Repair:**
  - `restamp()` replaces the integrity of **exactly one** `signals-sound.js` loader. Zero or several matches is a harness error.
  - The deliberately wrong-SRI case (`keepSri`) is unchanged and still passes.
  - New check **0z**: a re-stamped page changes exactly one loader's integrity, the sound module's, to the served body's SRI, and leaves every other loader unchanged.
  - **10d:** a hidden Try again is now an explicit failure. Before, it was a click timeout that crashed the run, as seen under `BREAK=shared-deadline`.
- **1c:** left as written. It is a catalogue list frozen before §11/§12A and stays a disclosed historical exception. It is not extended to pass.

| Run | Result |
|---|---|
| repaired, clean | **86/87** (only 1c) |
| `HARNESS=first-loader-restamp` (fault control: the old first-occurrence replacement) | 74/87: 0z plus exactly the eleven former failures (9 ×4, 10a, 10c–e, 11c, 11d, 13f), plus 1c |
| `BREAK=no-codes-hash` / `allow-reserved` / `late-revive` / `no-summary-check` / `shared-deadline`, repaired harness | caught by their intended failure-path checks: 9 PNG decodes / 9 PNG holds reserved / 11e, 17d / 13f / 10a, 10c, 10d, 10e, 11c, 11d, 16a. Every run reaches its summary |
| `BREAK=no-codes-hash` under the old harness | fails only at 2a/2b (module refused at its fingerprint), then the run crashes with a `page.evaluate` TypeError |

**Finding:** under the old harness, every sound `BREAK` since 8 Dec failed for the wrong reason: the module was refused, and then the harness crashed. So those breaks did not show their intended checks working. They do now.

## 4. X14, solar suite (`phase1/signals-solar-ui.test.cjs`), GPT R1
- **Repair:**
  - `segs()` returns `NaN` for a missing path, so every count comparison fails explicitly.
  - `readAt()` returns `null` when the chart is absent, so check 14e now reports `["no chart", …]` instead of a focus timeout.
  - Blocks 14 and 15 run inside `try { … } catch → explicit "block completed" failure } finally { close }`.
- The scientific assertions and their expected values are unchanged.

| Run | Result |
|---|---|
| clean, after repair | **76/76** (the same as before the repair: 76/76) |
| `BREAK=nine-markers` | **runs to its summary, with no uncaught ERROR: 28 passed, 28 failed**. It fails explicitly at 2 (15 wording checks), 14a–14e (the readouts report "no chart"), 15b and 16d ×2. Before: 20 detections, then `TypeError` at line 88, and blocks 15–16 never ran. |
| `BREAK=join-gaps` / `interp-solid` / `excluded-minute-dropped` (block-14 science) | still caught: 14b, 14c / 14a, 14b / 4a, 14b, 14c |

## 5. Schumann check 12 (`phase1/signals-schumann-ui.test.cjs`), GPT R2
- **Observation:** an init script installs a MutationObserver on `#sr-status` and `#sr-view` **before Open**. It records every text written to the status line, including text overwritten later in the same task, plus the state and whether the chart is shown. It is disconnected before the legitimate retry.
- **12a and 12a2, first-draw route with the ResizeObserver HELD:** a wrapper around the page's `ResizeObserver` queues deliveries, so no later redraw can repair the state.
  - 12a: the result is `failed: draw`, the chart withdrawn, the static text kept, and Try again offered.
  - 12a2: no recorded transition ever showed `Loaded:`, a `ready` state, or a shown chart.
- **12b:** Try again after the failure loads (observer released, drawing allowed).
- **12c, redraw route on its own:** from a ready chart, the queued ResizeObserver callback is delivered while drawing fails. The result must be `failed: draw` with the chart withdrawn. New break `redraw-failure-ignored` silences that route.
- **12d, first-draw route with the ResizeObserver NOT held:** this is the ordering in which a later redraw could mask the fault. It requires `failed: draw` and that no transition ever reported ready.

| Run | Result |
|---|---|
| clean | **153/153** (was 150; +12a2, 12c, 12d) |
| `BREAK=draw-failure-ready`, isolated ×3 | 3/3 caught: 12a, 12a2, 12b, 12d |
| `BREAK=draw-failure-ready`, three at once in parallel with `signals-seismic-ui` | 3/3 caught: the same four checks (the seismic suite meanwhile 80/80) |
| `BREAK=redraw-failure-ignored`, isolated ×3 | 3/3 caught: 12c |

- **12d under the break shows the masking ordering directly:** the final state is `failed: draw` (what the old 12a accepted), and the record holds `loaded: true, ready: true, shown: true`, so the check rejects it.
- **In 12a under the break**, the held observer queued 2 deliveries and the state stays `ready`.
- Repeats, including under load, are supporting evidence. The determinism comes from the held observer (12a) and the transition record (12a2, 12d), not from the repeat count. The served module is unchanged.

## 6. Scope, boundaries and carried items
- **Served files:** 0 of the 162 paths differ from main `8aa1d0a`. Only the three suite files changed (`91536a6`), plus records.
- **Not run (no broad regression):** the full break sets of these three suites, and other suites.
- **Expected effect elsewhere:** `signals-overview-ui` 0g's historical list now also names the three test files. It is not repinned.
- **Carried and unchanged:**
  - sound 1c (historical);
  - Animals 13bf; activation 0g/0k; overview 0g;
  - Chad's privacy decisions; the branches for Chad;
  - device, VoiceOver, bfcache and transfer-size gaps.
- **Plan rev 1.8 and checklist rev 105** record the repairs and the corrected diagnoses. C2 band overlays stays the proposed next feature, on Chad's separate go.

## 7. Evidence
`reviews/evidence/2026-12-09-signals-testdebt-repairs/` (`SHA256SUMS`):
- the clean logs of all three suites (plus solar before the repair);
- the fault-control and break logs above;
- the three parallel Schumann runs, with the companion seismic run.
