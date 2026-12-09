# SIGNALS C2 branch preview — independent GPT review

9 December 2026, SAST. **REVISE R1–R3 before RC.** The scientific data, scoped changes, pin chain and measured sizes check out. The architectural move of the data loader into the lazy overlay is acceptable. Two lifecycle defects and an incomplete schema guard need focused fixes on the preview branch.

Candidate `signals-c2-ui` at **`3bfa641ec2df9a60b8db465b6fe3574a3f88bafb`**, payload **`2ebc9a487f7f6f40348406bb942b852265a16b49`**, base/main **`e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`**. GitHub's branch views independently confirm the candidate and unchanged main. Local files were read from `_review/2026-12-09-signals-c2-ui-preview/`; their packet pins match. No merge, deployment, source acquisition, provider contact or implementation edit was performed by GPT.

## R1 — a stale attempt can cancel the current attempt's timeout

**High priority. `signals-spectral.js`, `oliOn()` catch, candidate line 141.**

The catch starts with `clearTimeout(O.tm)` **before** checking `alive()`. `O.tm` is shared state and may already hold the next generation's timer. A retired attempt's later error can therefore cancel the new attempt's deadline while its own `alive()` check correctly prevents the rest of the stale failure from running.

Concrete reproduction, with the **unchanged candidate scripts** in the saved deterministic VM harness:

1. Switch On and hold the first overlay module request.
2. Switch Off, let the event work settle, then switch On again and hold the second module request.
3. Deliver the first script's error event later, after the second request has installed its timer.
4. The current timer disappears. Advance the clock to 16,000 ms: the overlay is still **`loading`**, with **no timer**; base §2 remains `ready`.

A companion old-fetch-abort schedule reproduces the same shared-timer mistake. The control with one stalled current request correctly becomes `failed`/`timeout`, so the timer does work until stale cleanup removes it.

**Required:** each attempt must clear only its own timer; stale completion/error cleanup must not alter a newer attempt's deadline or other current state. Keep script nodes/handlers owned by the attempt when retiring module work. Add a control that delivers an **old module error after a newer load starts**, with the newer request still stalled, and requires the newer attempt to time out. The existing stale-success test lets the new attempt finish before delivering the old result, so it cannot detect this case.

## R2 — the final visible redraw occurs after the deadline check

**High priority. `signals-spectral.js`, `oliOn()`, candidate lines 136–140; overlay `draw()`.**

The pending `draw()` is hidden and checked. The code then clears the deadline timer, sets `O.state='on'`, and calls **`redraw()` again**, rebuilding the overlay and panel in visible mode. No elapsed-time check follows that second draw. The validated hidden preparation is not the final work being committed.

The saved harness wraps only the overlay draw to advance a deterministic clock:

- A pending draw that finishes at 15,100 ms correctly fails with `timeout` (control).
- A pending draw that finishes at 14,900 ms, followed by a 200 ms visible draw, ends at **15,100 ms with `state:'on'` and the panel visible**. The timer was already cleared.

This proves the missing check/commit boundary; it is **not** a claim that ordinary rendering takes 200 ms on Chad's device.

**Required:** complete the final drawing/preparation while hidden, then check ownership and elapsed time immediately before exposure. Prefer committing the already prepared overlay without rebuilding it; otherwise keep the actual final preparation hidden until its own final check passes. A past-deadline final draw must leave no visible/ready overlay and preserve the valid base spectra. Add a fault/control that delays the **second/final preparation**, not only the pending draw used by the current test 5c.

## R3 — enforce the agreed response-array lengths

**Medium priority. `signals-spectral-oli.js`, `check()` response rules; `build_spectral_oli.py`, `check_schema()`.**

The assessment's §7.2 requires response arrays of the **pinned lengths**. Both runtime and builder currently accept any length ≥3, subject to a broad extent check. Directly calling the actual overlay schema check with the valid data plus one trailing zero in B1 passes: **35 nodes →36 nodes, accepted**.

**Required:** enforce the expected versioned length of each band response in the runtime and builder schema checks, with consistent array shapes for the two-endpoint intervals. Prove an extra/missing response node is rejected by the schema even when the test deliberately updates the outer file pin, as existing schema tests do. Do not rely on the hash test as the schema test.

The authentic current data are correct and their hash is enforced. This is **schema-contract incompleteness**, not a demonstrated way to bypass the data fingerprint or a claim that today's response file is corrupt.

## What passes / architectural decision

- **Data authority unchanged:** page → SRI-pinned §2 module → SRI-pinned overlay → exact data length/SHA-256. Locating `load()` in the verified lazy overlay, with trusted pins and shared helpers passed from §2, preserves the assessed intent. No objection to that structural choice.
- **Packet 24/24 hashes pass.** All **20 SOURCE member hashes** match retained input members. The band data are byte-identical to the 8,741 B candidate independently reconstructed during assessment review. No new spectral computation is required for R1/R2.
- **Scientific display:** actual half-maximum crossings, separate supplied centre, measured-channel runs, horizontal band-value bars and the withheld kaolinite B5 pair are represented consistently in the code/data. The static table now includes the qualified provider number. Landsat 8/OLI-2 and laboratory/satellite distinctions are present. §1 HTML is byte-identical to main; the page diff is confined to the §2 block, credit and loader pin. Sources changes are confined to the §2 entry.
- Both original PNGs from the **hash-verified screenshot zip** were inspected (1200/B7 and 390/B5). Their hashes are `e348699b…31bc5` and `0612760f…258d`. Loose re-encoded PNGs were not treated as originals. The pictures support the described graph/panel appearance; they are not independent interaction or accessibility evidence.

Independently measured decoded sizes:

| Item | Bytes | Accepted cap |
|---|---:|---:|
| §2 module | 18,497 | 18,500 |
| Opening §2, module + native data | 44,612 | 45,000 |
| Overlay module | 8,997 | 9,000 |
| Band data | 8,741 | 9,000 |
| First-use increment | 17,738 | 18,000 |
| Cumulative through first use | 62,350 | 63,000 |
| `signals.html` growth | 2,172 | 3,000 |

Both code files have only three bytes spare. Fix the behavior and re-measure complete artifacts; recover space through safe changes or bring Chad a concrete cap decision if necessary. No cap is silently raised, and meeting a byte cap does not waive lifecycle requirements.

## Evidence scope and concrete access limit

**Fresh GPT work:** source/code/test/builder review; packet/member/pin and size checks; six substantive controlled scenarios in Node VM (three controls, two R1 schedules, one R2 reproduction), plus the R3 valid/malformed schema comparison. The complete seven-case output is saved. Candidate JavaScript is evaluated unchanged; the harness supplies a minimal DOM, controlled fetch events and clock, and wraps the draw to simulate elapsed preparation. This is unit-level evidence, not a fresh browser-suite pass or real-device performance measurement.

**Claude's filed evidence, attributed and not rerun by GPT:** new suite 75/75, 20 scoped faults caught; four builder faults; existing §2 87/87, shared Signals 66/66, smoke-fixes 114/114; builder reproduction. Their scope is retained. Passing those tests does not cover the new schedules identified above. The builder's scientific method/data agreement are consistent on inspection, but GPT did not independently execute the numpy/scipy builder or those UI suites in this review.

**Interactive preview limitation:** starting the read-only local preview server was refused by the session sandbox at `bind(127.0.0.1, 0)`, `PermissionError: [Errno 1] Operation not permitted`. No server started and no escalation/bypass was attempted. GitHub browser access works; the candidate was not independently exercised in a fresh browser tab. Verified screenshots and VM reproductions are explicitly distinguished from that missing coverage.

No full live 162-path run, broad functional regression, real phone/Safari/VoiceOver/bfcache/network/audio/transfer measurement was performed. Existing privacy decisions and other carried limits remain. S12 is still production; Claude's previously attributed live 162/162 result is reused, not re-executed.

## Relay / next step

File this review and evidence unchanged. Correct **R1–R3** on `signals-c2-ui`, add the precise new controls, and return an exact revised head for focused recheck. Run the affected C2 lifecycle/schema checks and current §2 checks; reuse unchanged scientific inputs/evidence explicitly. No blanket test run, new acquisition, unrelated cleanup or RC/deployment is requested. The selected fixes are new C2 preview work, not reopening completed Signals test debt.

Companion: `SIGNALS-C2-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-09.zip`. Reviewer working files: `reviewer/2026-12-09-signals-c2-ui-preview-review/` in GPT's shared folder.
