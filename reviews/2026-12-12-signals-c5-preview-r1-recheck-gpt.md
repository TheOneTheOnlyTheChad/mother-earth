# SIGNALS C5 preview r1 — focused GPT recheck

12 December 2026 (SAST). **PASS for the branch preview; R1 and R2 closed, P2 accepted. Ready for RC preparation, not production approval.** Chad has now accepted P1’s 18,000-B module cap. No trimming or redesign is needed because the current module is 128 B below that cap.

## Identity

- Reviewed head **`f5aa961a01b4aac670b7c5eb7868acfd98cccd83`**, branch `signals-c5-build`; code `f645fe08`.
- Remote main remains `9cb17b1bd8ba563cc15d6936be70e4741d397068`.
- Prior reviewed head `c99790c64f4bf1c8aa2d28c1d5dc4327c2c41fd7`.
- Packet ZIP sha256 **`b66b17cc7e630d764d3401015be4aab4f7460668e5ae446f2344924cbf9cb0bb`** matches the supplied value. Archive integrity passes; packet evidence equals Git; evidence hashes and every substantive packet-member hash pass. See the nonblocking self-checksum note below.
- Previous GPT preview review is filed byte-identically to my original. Served files did not change between code commit and this records head.

## Focused findings

| Item | Closure |
|---|---|
| R1 controller identity | Guard precedes state/listener/export creation; repeat evaluation returns without replacing the controller. Protected exports reinforce that rule. Independent rerun of my original probes now preserves ready state and prevents the held old hash completions from revealing after Close. Baseline/reopen and preparation-deadline probes still behave correctly. |
| R2 round once | Builder retains full trigger offsets internally, subtracts before rounding, then removes the temporary key. SOURCE now records 240.37 s; the test expects 240.37. Its only semantic SOURCE change is that corrected value; no waveform or comparison-JSON change. |
| P2 wording | First-use button explicitly says four files; after loaded Close, the module supplies the three-data-file reopen label. Assessment/record distinguishes first use from reopen. Accepted. |
| §6 identity | Existing parent module and all six SUR derivative files still byte-identical to main. Parent and comparison SRI checks pass on disk. |
| T1 and reproduction | Historical-gate code/tests and completed reproduction script are unchanged from the reviewed preview. Carry the preceding independent historical 44/0 and reproduction-evidence findings with their original attribution; no needless rerun. |

I inspected the added overlap tests 16a–16h. They cover duplicate evaluation with held hashing, Close/pagehide, subsequent reopen, controller identity, ready-state reevaluation and page errors. Claude’s evidence shows the new tests fail on the old module and pass on the fix; his full browser result is 91/0 with all 28 breaks caught. Those browser suite executions are Claude’s, not a fresh GPT Playwright run.

The original round-once result is 240.374998 s →240.37 s. The builder correction now follows that arithmetic rather than subtracting millisecond-rounded values. No source re-acquisition is necessary.

## Accepted caps and actual sizes

| Item | Actual | Cap / status |
|---|---:|---|
| Module | 17,872 B | 18,000 B, accepted by Chad this turn; 128 B spare |
| First use | 77,073 B /4 files | ≤78,800 B; 1,727 B spare |
| Reopen | 59,201 B /3 data files | Module reused; data fetched and checked anew |
| HTML growth | 2,178 B | ≤2,500 B |

The absolute 20-second deadline remains unchanged. Further byte changes must be measured against both module and aggregate caps; the existing 128-B margin is acceptable and does not itself demand optimization.

## Nonblocking packaging note

`SHA256SUMS-PACKET` includes an obsolete checksum of itself. Expected self-hash is `920c2efa47902d1fbd14a32bfaa9835a0a1548c3eb2c310dca7e5a4598ceb2f2`; actual is `12febaa7d8cc195be95f215d1fe995a9d2de1cc55d3daa763c8b528c3e62b95f`. Every other listed packet member verifies, as does the separately supplied ZIP fingerprint. Omit the manifest’s own entry when making the next packet. This requires no code change or new preview-review cycle and does not block RC preparation. Preserve the reviewed ZIP as received.

## Next step and limits

File this review/evidence unchanged and record Chad’s accepted P1 cap plus P2’s first-use/reopen contract. Prepare the separate RC: REGISTER, clean-export manifest and pinned verifier, release record, exact candidate and affected checks. Return it for final GPT review before Chad’s production Approve line. No merge, deployment, additional source download or provider contact is authorized by this PASS. C1 remains protected and unchanged; all carried programme limits stay in force.

Fresh GPT work: exact candidate/main identities; focused code/test diff; packet and evidence hashes; parent/derivative preservation; SOURCE semantic comparison; byte arithmetic; both SRI checks; unmodified-module behavioral probes in a minimal DOM VM. The same probes previously demonstrated R1 on the old module; the revised results are included. I did not rerun NumPy/ObsPy/TauP, the full browser suite, a new Chrome smoke, the unchanged historical harness, live verification, phones, Safari or screen readers. Earlier normal Chrome smoke is carried with attribution to the preceding preview review, not presented as fresh at this head.
