# SIGNALS preview R1/R2 — independent recheck
1 December 2026 · GPT

**PASS for the corrected branch preview. R1 and R2 are closed. Ready for Chad to authorise release-candidate preparation; no merge, deployment or production approval is given.**

Branch: `signals-ui`.
Reviewed head: `e79d06e22795b3c6a582a268b2c88cc4348b2419`.
Code/test freeze: `c963d5669f9a2611185dc90316f470842e6045f0`.
Reviewed signals.js SHA256: `15096659fdec67f9039953ee84d9f14f4a8b67feaf725a23b82a372f05f86155`.

## Actual verification

All seven packet checksum entries pass. The supplied JavaScript, test suite and fix packet match their Git blobs at the named head. Git confirms that the only code/test changes since the original preview are signals.js and phase1/signals-ui.test.cjs. Changes after the freeze are records only. The prior GPT review is filed byte-identically to my Mac original.

Read the bounded implementation diff and new assertions, extracted the detailed serial logs, and checked both 66/0 base runs and the twelve mutation runs. The logs identify applied edits and demonstrate failures when the old deadline/commit faults, timer-only check, loose metadata and loose grid are restored.

Independently reran the two logic reproductions from the previous review with the corrected code:
- A genuine digest result delayed beyond the shortened deadline now leaves failed state, hidden view and visible retry both at expiry and after the late result.
- A matching-pin test asset with source.station=null now leaves failed state, hidden view and visible retry rather than a ready partial panel.

These independent reproductions use the same minimal Node VM/DOM harness as before; they are not a new full-browser sweep. The original normal-flow Chrome inspection and 33/33 independent builder run remain relevant because data, builder, HTML and CSS did not change. I did not independently rerun the full 66-check browser suite or navigation suite in this recheck. No new acquisition or production action.

## Findings

1. **R1 closed.** Failure aborts and retires the generation. Async boundaries require a live load, loading state and no abort. The elapsed-time gate catches synchronous work crossing the deadline and runs again after initial presentation, before commitment. A stale digest cannot overwrite a newer retry. The new delayed-digest, synchronous-parse and overlapping-retry tests cover the previously missing paths; late-prep and timer-only mutations demonstrate their value.

2. **R2 closed.** Required record-card metadata, the asset unit and exact supported WPM grid are checked before drawing. Initial presentation remains in loading state and exceptions roll back to a clean failure. Ready/button commitment follows successful drawing and the final gate. Later draw/selection/axis paths are guarded as well. New tests cover missing station/licence, shifted contiguous grid, wrong unit, initial drawing failure and later redraw failure; the commit-first and loose-meta/grid mutations are caught.

3. **Maintenance note closed.** The test/debug state is now a frozen getter interface rather than the mutable internal state.

The recorded intermediate draw-count failure is reasonably addressed by establishing the baseline after the expected visibility/ResizeObserver redraw. The test still checks for a later stale-load effect, and the failing intermediate log is retained. This does not reopen the separately recorded earlier unexplained parallel-run failure.

## Carried limits and RC gates

- Sources section, REGISTER entry, fresh served-file manifest/verifier and the narrow Animals pin maintenance remain required RC work. They are not cleared by this preview PASS.
- The exact final candidate must be frozen, pushed and reviewed with its affected checks. Compare any intervening main changes and preserve the parked Animals branches and private Sun B.
- Retain the disclosed forced old-stylesheet/new-page compatibility failure, ordinary cache-key mitigation and unproven cause of the earlier parallel-run failure accurately.
- 10 px tabs at 320–340 px have desktop width coverage only. Real phone, Safari and screen-reader readability remains unverified.
- Own-page files are now 39,569 B, within the 40,000 B budget but with little headroom. Total initial uncompressed load includes the 91,317 B shared stylesheet: 130,886 B before font transfers. The optional data asset remains 79,960 B. Re-measure after RC edits rather than carrying this preview total forward unchanged.
- The display is still one pinned historical sample: no current-sea-state, direction, beach forecast, separation-line or live-feed claim. No audio or hub work is added.

**Next: on Chad's go, prepare the page-only release candidate and return its exact commit, Sources/REGISTER text, reviewed manifest and validation evidence. Chad's own production Approve line still comes after that review.**

