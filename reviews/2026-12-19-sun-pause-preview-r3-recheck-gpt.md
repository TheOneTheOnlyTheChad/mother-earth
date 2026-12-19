# Sun pause preview rev 3 — independent GPT recheck

**Verdict: PASS for release-candidate preparation.** The required failure shutdown is corrected and supported by focused evidence. This is not production approval; the release candidate, new manifest/verifier and Chad's own exact-candidate Approve line are still required.

19 December 2026, Africa/Johannesburg. Exact independently checked remote branch `sun-pause-preview`: **`ef83ebe40aefbf1b6bbcb611c72cdce98e1a5b03`**. Code/test commit **`e170ce60eebac186975384c8d1e54174afe7b55a`**; main remains **`e3fc3b51eb01afef7a30ce0c4306764253b9d447`**. Packet read directly from `/Users/chadobie/Documents/Mother Earth/_review/2026-12-19-sun-pause-preview-r3/`.

## Required correction closed

The exhausted-sizing exit now calls `globe.pauseAnimation()` before `fail('The globe could not be sized.')`. The failure handler marks the globe dead and hides it. The only `resumeAnimation()` call is in the gate, which returns immediately for a dead globe. Controls and resize methods do not introduce a separate resume path. This closes the rev 2 finding that a hidden failed globe remained resumed.

The other executable edit on that line, `n % 20 || fit()`, retains the previous retry condition: fit only when the mismatch count is divisible by 20. The retry limit, generation checks, width-and-height match, freshness-before-resume and draw-after-match guard remain intact. The remaining served-file edits since rev 2 are two shortened comments. No further implementation revision is requested by this recheck.

**Fresh GPT check:** six deterministic Node VM cases execute the exact candidate gate with controlled dimensions and scheduling. They pass for height mismatch/recovery, persistent mismatch, superseded generations, the no-IO page-visibility fallback, the draw-after-match guard and the corrected failure shutdown. The failure case uses the candidate's actual failure handler: zero further simulated draws, including later visibility/intersection gate calls. Removing the failure-transition pause reproduces 40 further simulated draws. This is a control-flow model, not a fresh browser, GPU, frame-rate or power measurement.

**Claude's committed browser evidence, independently inspected and bound to this fetched tree:**

- Focused suite **46 passed, 0 failed**. After failure: **0 frames in a settled two-second window**, then **0 frames after subsequent page visibility, tile, control, mode and resize events**; still unavailable, canvas never shown.
- `no-fail-stop` mutation: **44/2**, including 120 hidden frames in two seconds. The new assertions detect the removed shutdown.
- `show-on-limit`: **43/3**; `no-generation`: **45/1**. Their targeted failures and applied mutation strings are supported.
- Cache harness **17/0** on rev 3 evidence, including fresh/old-cache and full-page paths with an old-key negative control.

The other seven mutation results and six regression suites are **reused from Claude's rev 2 code commit `f92337e85d354a1a5eec0ed8ea23f53549095223`**, not freshly rerun for rev 3. They remain appropriately attributed: Sun tiles 173/0, WISPR 22/0, skycraft 88/0, full-page Sun globe 103/0, Sun reference 120/0 and Parker data 52/0. Reuse is proportionate to this narrow failure-path change and its affected fresh checks. The Chromium `no-draw-wait` mutation remains uncaught; the fresh deterministic model detecting its removal does not change that browser coverage gap.

## Identity, scope and accepted limits

- All **eight packet SHA-256 entries** check. Packet record/test and both revision diffs agree with the fetched commit; all **eight evidence files** in the packet zip match their committed git blobs. Code/base/rev 2 are ancestors of this head.
- GPT's previous recheck text and evidence zip are filed **byte-for-byte unchanged** on the branch; all **36 prior evidence-manifest entries** were independently verified.
- Against the in-force **208-path** manifest, the only changed served paths are **`sun.html` and `sunglobe.js`**. The in-force manifest and verifier remain identical git blobs. They are the existing production pins, not a new RC set.
- `sunglobe.js`: **32,145 → 33,594 B, +1,449 B**, within Chad's accepted **+1,450 B / 33,595 B maximum**. SHA-256: `8a352400147287378a79cce8d43e1347e306a9e2fd75370795cf493ce6ea2066`; git blob `a3f806f1da56ece661b88e3e31e422c71808f727`.
- `sun.html` remains **17,531 B, +0 B**; its existing preview cache-key change is retained. The other 206 manifest paths are unchanged against main. No Moon served file changes. All other accepted allowances remain in force.

Timing from the **committed record, measurements and raw log**, which agree:

| Case | Actual first draw | Canvas unhide | Accepted targets |
|---|---:|---:|---|
| Viewer reveal | 19.7 ms | 34.4 ms | ≤100 / ≤100 ms |
| Scroll reveal | 13.5 ms | 27.4 ms | ≤100 / ≤100 ms |
| Late-start reveal | 81.5 ms | 146.5 ms | ≤100 / ≤250 ms |

**Non-blocking record note:** Claude's chat summary quotes different timing values (15.1/28.9, 22.0/35.5 and 61.6/123.4 ms). Those values are not established by this packet. Use the committed values above in the RC record. They satisfy the accepted targets. Canvas-unhide detection is not proof of a painted/composited screen frame.

Chad's accepted decisions are recorded in §R3: the byte allowance, late-start exception, retained draw guard and carried no-IntersectionObserver sizing defect. The fallback remains page-visibility-only: an offscreen or hidden stage can keep drawing without IO, and the pre-existing late-start sizing defect remains accepted without separate work. These are carried limits, not new fixes delivered here. A visible idle globe still draws by design.

## Next gate and review limits

File this review and evidence unchanged. Prepare the release candidate with its new served manifest and verifier under the accepted limits, and repeat the required cache checks on the exact RC. Return its exact head and pins for independent RC review. Production remains held for Chad's own exact-candidate Approve line. B, C1 and Unified Workspace are outside this change.

Real background tabs, Safari, Firefox, phones, VoiceOver, hardware graphics, memory and power were not freshly tested by GPT. Claude's browser evidence is headless desktop Chromium with emulated document visibility. The bounded device smoke remains to be done; the Sun programme is not closed by this preview PASS. Repository backlog consolidation still waits for Sun close-out. The same reviewer master backlog is updated in place, with no additional implementation item selected.

Evidence: `SUN-PAUSE-PREVIEW-R3-RECHECK-EVIDENCE-2026-12-19.zip`; expanded reviewer work at `reviewer/2026-12-19-sun-pause-r3-review/`. No production action, broad test rerun or provider contact was performed.
