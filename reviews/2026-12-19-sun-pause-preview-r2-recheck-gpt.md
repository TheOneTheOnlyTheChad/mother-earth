# Sun pause preview rev 2 — independent GPT recheck

**Verdict: REVISE one failure-path issue before RC.** The original R1–R3 corrections are supported, subject to Chad's accepted byte/timing departures and the explicit coverage limits below. No production approval, merge or deployment.

19 December 2026, Africa/Johannesburg. Exact independently fetched remote preview: **`75dcbeb1172494adbf91be45b41d3bb3191ee7d6`**, branch `sun-pause-preview`; remote main remains **`e3fc3b51eb01afef7a30ce0c4306764253b9d447`**. Rev 2 code commit `f92337e85d354a1a5eec0ed8ea23f53549095223` is followed by the record/evidence commit. Packet read directly from `/Users/chadobie/Documents/Mother Earth/_review/2026-12-19-sun-pause-preview-r2/`.

## Chad's decisions in this turn

Owner replies, preserved verbatim:

1. “accept, we are going to have to accept it or it wont work lol”
2. “this seems ok to me we are not looking for instant gratification here are we?”
3. “saving 60B seems pointless to me”
4. “if it is a limitation rather than a bug then it is what it is isnt it?”

Disposition of the named decisions:

- Accept `sunglobe.js` growth **+1,450 B**, maximum **33,595 B**, for this change; every other allowance stays unchanged. This accepts a disclosed engineering tradeoff, not proof that the implementation is a mathematical byte minimum. Any further necessary departure must be reported rather than silently taken.
- Accept the **≤250 ms late-start first-reveal canvas-unhide target**, with **ordinary unhide ≤100 ms** and **actual first draw ≤100 ms** retained. This is bounded headless desktop evidence, not a guarantee for every device or a measured paint/composite deadline.
- Keep the draw-after-match guard. Chromium's mutation test still does not distinguish its removal; do not count that mutation as caught there.
- GPT recommends carrying the **pre-existing no-IntersectionObserver late-start sizing defect** as a known limitation, with no separate fix selected, consistent with Chad's reply. It remains a defect technically; “accepted limitation” describes its disposition, not a finding that its behaviour is correct. With IntersectionObserver the candidate corrects the observed sizing sequence. This does not accept unrelated new failure behaviour.

These are scope/acceptance decisions, not Chad's exact-candidate production `Approve:` line.

## One required correction — exhausted sizing wait leaves the hidden renderer resumed

**Candidate references:** `sunglobe.js` failure handler around line 134 and the new gate around lines 228–241.

After a resume, a persistent dimension mismatch reaches:

`return fail('The globe could not be sized.');`

The existing `fail()` sets `dead = true`, hides the globe element/controls and publishes the unavailable message. It does **not** pause the renderer. The gate then returns at `if (!globe || dead) return`, so later visibility events cannot pause it either. The new exhausted-wait exit therefore hides a globe while leaving its renderer resumed, contrary to this change's purpose of stopping invisible drawing. Its error message and wrong-size exposure protection work, but animation shutdown is missing.

**Fresh independent evidence:** the exact candidate gate and exact failure-handler line were run in a deterministic Node VM model with controlled dimensions and renderer scheduling. A persistent mismatch produces `dead=true`, hidden globe and a still-resumed renderer. A later hidden-document gate call does not pause it. The model records 40 additional simulated draws. A reviewer-only control that pauses at failure stops the simulated renderer. This is a code-path/control reproduction, **not** a new browser FPS, GPU or power measurement.

**Required:** stop rendering when the exhausted-size failure is entered and prevent later controls or callbacks from restarting that failed instance. Add a focused browser assertion that reaches the unavailable message, then reads the settled renderer counter over a two-second window and proves it stays stopped, including subsequent visibility/tile/control activity as applicable. Retain a fault control demonstrating that removing this shutdown fails that assertion. Keep the accepted size/reveal, expiry, generation and fallback behaviour intact. Report any additional bytes honestly against the newly accepted limit.

This is a bounded follow-up to the new failure path, not a request to repair the old no-IO sizing limitation, change Moon or reopen another programme. Rerun the affected checks on the revised exact head; unchanged evidence may remain attributed and reused where justified. Do not present all prior results as freshly rerun if they are reused.

## Original R1–R3 and record notes

- **R1 sizing/reveal:** both live width and height are checked; the canvas remains hidden until the render-frame counter advances after a match. A mismatch resets that condition. Generation checks cancel superseded waits; the unconditional wrong-size reveal is gone. Claude's height mismatch and exhausted/superseded browser evidence supports these changes. The fresh gate model independently exercises them. The exhausted path still needs the shutdown above.
- **R2 no IntersectionObserver:** the eligibility condition now uses document visibility only without IO. Zero stage size no longer strands a paused instance. Claude's real tile-path hidden-start and page-return tests are supplied; the fresh deterministic model confirms the zero-size eligibility/control flow. The roughly 4.4-second late-start sizing behaviour in this fallback is separately disclosed and carried.
- **R3 timing:** finite/missing timestamps are explicitly tested against the accepted limits; the slow-resume mutation fails. The run of record reports first draws 8.2/15.1/56.9 ms and unhide observations 23.2/30.7/115.1 ms for viewer/scroll/late start. A hidden wrong-size first draw is not claimed to be the first visible correctly sized frame. MutationObserver timestamps do not measure actual display paint/compositing.
- **Draw guard coverage:** 9 of 10 browser mutations fail as intended. The `no-draw-wait` browser mutation passes 44/0 and remains a disclosed gap. The new reviewer model separately proves that the guard waits for a controlled frame-counter advance and detects its removal in that model; this does not change the browser mutation count or establish Safari/Firefox coverage.
- **S14b:** the current checklist row now links the 19 December 88/0 drawing-suite result and retains the historical gap. Prior review text is filed byte-for-byte unchanged. No further correction requested for these record notes.

## Identity, scope and supplied evidence

Fresh independent verification:

1. Remote main/preview refs read; exact preview fetched into the isolated reviewer checkout.
2. **8/8 packet checksum entries** pass. Evidence ZIP CRC check passes: **28 members, 26 files, 72,982 expanded bytes**. Every evidence file's Git blob ID matches its path in the fetched candidate tree. Packet record and focused suite also equal the candidate bytes.
3. Of the in-force **208 served paths**, only `sun.html` and `sunglobe.js` differ from base. Manifest and verifier blobs are unchanged; this is a tree audit, not a new live verifier run or RC pin.
4. `sunglobe.js`: **32,145 → 33,595 B, +1,450 B**; SHA-256 `2216017faa3eb2dc54c1a648bf5b8769b2af734dc3135c4124a9c3e2fd8bbfc9`. `sun.html`: **17,531 B, +0**, cache key change. Named Sun host/spacecraft/Parker/WISPR modules remain byte-identical. No Moon file changes among the served set.
5. Fresh gate-model checks and controlled failure/shutdown control executed, with source and output retained in this review's evidence.

Claude's inspected and attributed runs: focused **44/0**; nine caught mutations and one uncaught; viewer **173/0**, WISPR **22/0**, drawing **88/0**, globe **103/0**, reference **120/0**, Parker **52/0**, cache **17/0**. These are not fresh GPT browser runs.

Keep diagnostic failures distinct: `full-order-candidate-instrumented.log` failed an earlier three-second fallback sizing check; it is not the final 44/0 run. The main diagnostic exercises new criteria against the released code and reports 25/19; those expected new-feature failures are not a claim of 19 existing regressions. Its late-start record reports approximately 4.3 seconds, while isolated comparisons size much faster. The baseline is Claude's supplied evidence; GPT did not freshly reproduce it in a browser or independently inspect the bytes actually served by that historical local server.

No new full live-site verification, Playwright/browser run, real background-tab test, phone/Safari/Firefox/VoiceOver, memory, power or physical-GPU measurement was performed by GPT. WP4's bounded final-candidate smoke remains open. B, C1 and Unified Workspace retain their existing gates; no production action is authorised here.

## Next step and backlog alignment

File this review/evidence unchanged; make the one failure-shutdown correction and return the revised exact head with focused evidence and measured bytes. Satisfactory preview review precedes new RC pins/verifier and Chad's own production approval. Overall Sun close-out follows the agreed device-smoke disposition.

The single `MOTHER-EARTH-BACKLOG.md` remains authoritative. It contains **47 entries** after the completed older-spec intakes. This review updates ME-001 in place, not a new backlog row or a new project. Claude's repository consolidation still waits for Sun close-out and must read the latest master then.
