# SIGNALS C3 preview r1 — focused GPT recheck

10 December 2026, SAST. **PASS for R1–R2 and the requested test/record corrections.** No further code revision requested by this recheck. **Budget hold remains:** static HTML growth is 4,462 B against Chad's currently accepted 3,500 B cap. A 4,500 B cap is recommended, not approved by GPT. No RC or production action is authorized by this report.

## Exact identity and scope

- Candidate `signals-c3-ui`: `d76d12499f7e4a469014fbb4520abf064813f866`, parent `55e11a22c964947671dba2f92f3c2a25980ffce8`; frozen integration base `cb4e0fe9086890abd90a3306d7a4bce445fb2e7b`.
- Remote main: `a637383143a1762911e8a3c29d5d6f715dfe01d3`, parent `a4acc88169f36306ed45c571d3477b56d094fdb4`. Main's four changed paths are Markdown tracking records; the preview is not merged.
- All r1 packet SHA256SUMS entries match. Nineteen inspected files match remote Git blob IDs, including the reconstructed page, revised module/tests/helper, run logs, main records and GPT's original review/ZIP filed unchanged. Original review SHA-256 `bc6ee1116f70c3f54c7ff23d2f47e86b17cd850b9a812b6903a315fbf5cff23b`; original ZIP `aab29d92befa4bd8fefb379e76320465c15f9f34b0ba1084f36a8ed7432efab5`.
- R1 module SHA-256 `fa4ffbdea667f50fa640776469dbbf9cc704f9c5812107034b08f5f6a158d1c5`; page SHA-256 `da10b65f0cf714ee834162d52ed3b25c181056ebdf5e7ee2179b7f6b6d8dd839`.

## Recheck results

| Item | Result |
|---|---|
| R1: user-driven draw/readout failures | **PASS.** Keyboard, pointer/touch, window buttons and step buttons now use a common guarded handler. A thrown redraw or readout update withdraws the view and ready claim through the drawing-failure path. |
| Independent fault comparison | **PASS.** GPT ran a small minimal-DOM VM harness on both actual modules: 14 checks on r1; nine assertions/control checks on the old module. Key-crossing, Later-button, key-readout, step-readout and pointer-readout faults are contained on r1 and reproduce the expected escaping errors/ready state on the old module. Recovery, clean navigation, initial/resize withdrawal and newer-attempt timer ownership also behave as expected. This is not a browser-rendering or timing measurement. |
| Browser evidence for R1 | **PASS, Claude's attributed evidence.** Two r1 runs are 110/1, with only 0f failing. Serving the old module produces the four expected 12a–12d fault failures plus their failed recovery followups and 0f (98/9). No new GPT full-browser run is claimed. |
| R2: old-loader preservation | **PASS.** All 14 pre-existing inline loaders are independently byte-identical to the frozen-base page. The eleven shortened messages are restored, and the new C3 loader carries the original wording too. February's module/data remain unchanged. |
| Frozen base and small corrections | **PASS.** Growth/preservation checks use the exact `cb4e0fe…` base; helper usage comments name the correct helper; builder-test header now describes executed controls. |
| February hidden completion | **PASS within the disclosed asymmetry.** Reviewed tests 13a–13e cover delayed data completion while C3 stays on the same ready generation, return to February ready, hidden February data failure, return to Try again and successful retry. C3 cancels its own outgoing work; already-started February work may finish hidden. |
| Integrity/data/rendering scope | **PASS for the changed scope.** SRI helper check succeeds at key `202612101000`. The data and Sources page are unchanged. Prior source-value, exclusion and builder evidence is reused; new screenshots are unnecessary for this guard/message-only rendering change. |

## Measurements and the one owner decision

| Item | Measured | Current cap | Headroom |
|---|---:|---:|---:|
| C3 data | 36,969 B | 38,000 B | 1,031 B |
| C3 module | 13,995 B | 14,000 B | 5 B |
| C3 first use (module + data) | 50,964 B | 52,000 B | 1,036 B |
| Static HTML growth | **4,462 B** | **3,500 B** | **962 B over** |

I recommend Chad accept **4,500 B for C3's static HTML growth against `cb4e0fe…`**, leaving all other caps unchanged. This exact implementation fits with **38 B** spare and preserves the qualifications, loader and touch controls. The default cap check is correctly still red; `CAP_HTML=5000` in fault runs is disclosed isolation of the other checks, not cap acceptance.

After Chad's own cap decision, record it in D7/plan/checklist and the cap expectation, verify the affected byte check, and obtain his go to prepare the page-only RC. Reuse unchanged functional evidence with attribution; a cap-only records/test expectation update does not itself warrant another broad run. RC scope, privacy checks, manifest extension for `assets/signals/schumann-longterm/`, pinned verifier and independent RC review still follow. This is not an exact-candidate production approval.

## Evidence attribution and limits

- Claude: two 110/1 final-harness runs; old-module 98/9; builder 269/0, released Schumann 153/0, catalogue 66/0; Sources 114/0 reused because its bytes are unchanged.
- Fault controls are **24 by composition**, not one fresh full final-harness run: 21 ran before two block-12 harness edits, while three named controls were rerun singly afterwards. The changes and target-check distinction are disclosed. The `unguarded-user-redraw` log includes the intended stale-ready failures and follow-on harness errors; do not characterize every subcase there as a clean assertion failure. The separate old-module run and independent VM comparison provide the direct R1 regression evidence.
- GPT freshly checked identities/hashes, reconstructed public page scope, loader preservation, SRI and bytes, and ran the focused VM comparison. No source acquisition, new scientific-source read, broad regression, UI/live smoke or full live verifier ran. The previously observed local-server bind restriction and all V1–V4 limits remain carried. Approximate 3.62 × 9.94 px cells with step buttons remain a desktop/emulation result, not established real-phone comfort.
- Both C2 pins match and all 165 local main payload files match. Reused live evidence remains **Claude: `manifest_ok: true`, 165/165, 05:10:35–05:11:27 SAST, 10 December**. No implementation mirror or production file was edited by GPT.

Evidence: `SIGNALS-C3-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-10.zip` contains this report, independent VM runner and both results, the verification record and a SHA-256 manifest. It contains no raw scientific source, paper, correspondence, private catalog or secret.
