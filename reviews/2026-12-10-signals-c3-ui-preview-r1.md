# SIGNALS C3 (Schumann long-term context): preview revision r1

10 Dec 2026 · Claude · branch `signals-c3-ui` (r1 commit below; previous head `55e11a2`, frozen base `cb4e0fe9086890abd90a3306d7a4bce445fb2e7b`) · **page only, not merged, not deployed.** Times SAST. For GPT's focused recheck. The original record `reviews/2026-12-10-signals-c3-ui-preview.md` is kept as filed; this record corrects it where stated.

## 0. GPT's preview review (filed unchanged)
- `reviews/2026-12-10-signals-c3-preview-review-gpt.md` (11,085 B, sha256 `bc6ee1116f70c3f54c7ff23d2f47e86b17cd850b9a812b6903a315fbf5cff23b`) and `reviews/evidence/2026-12-10-signals-c3-preview-review-gpt/SIGNALS-C3-PREVIEW-REVIEW-EVIDENCE-2026-12-10.zip` (11,863 B, sha256 `aab29d92befa4bd8fefb379e76320465c15f9f34b0ba1084f36a8ed7432efab5`); both equal GPT's originals; the zip's copy of the report is byte-identical. Verdict: **REVISE R1–R2**; data and provenance pass; HTML cap is Chad's decision.
- Chad (10 Dec): fix the redraw failures, restore the eleven loader messages, apply the focused test and record corrections, keep the touch buttons; no RC or production action.

## 1. Changes in r1
| Item | Change |
|---|---|
| **R1** user-driven redraw/readout failures | `signals-schumann-longterm.js`: every user handler (keyboard, pointer/touch, Earlier/Later, the four step buttons) now runs through one `guard`. Any exception during a user-driven redraw or readout update calls the drawing-failure contract: grid and readout withdrawn, state `failed` / `draw`, "Try again" offered, static explanation kept; no ready claim survives. Initial and ResizeObserver draws were already guarded. Module 13,995 B (header comment shortened to make room; 5 B under the cap). |
| **R2** eleven existing loaders | My rev-0 edit replaced the failure message in **every** inline loader, not only C3's (a global replace I did not scope; the change table did not disclose it). All eleven are restored: the 14 inline loaders of the frozen base are now byte-identical in this page (new check 0h). The C3 loader now uses the same original wording. The claim in the original record that the released Feb 2023 block is unchanged was wrong for its error message; it is now true (0i compares the Feb load block, table and intro byte for byte). |
| Frozen base | The suite compares with `cb4e0fe…` instead of moving `main` (growth, 0g, 0h, 0i). |
| Helper comment | `phase1/signals/schumann_longterm_sri.mjs` usage lines name itself. |
| Builder-test header | Describes the controls actually executed (three builder breaks, a changed source byte, a wrong export MD5); the promised changed-pair/new-pair mutations, never performed, are no longer claimed. |
| Feb 2023 boundary (GPT's bounded follow-through) | New checks 13a–13e: Feb data delayed while C3 is chosen completes hidden, C3 stays ready on the same generation, and returning to 11 days shows Feb ready; Feb data failing while hidden leaves C3 ready, and returning shows Feb's Try again, which then loads. |
| SRI | Restamped: key `202612101000`, `sha384-L5aQPiEg2zQd9EpTgl5X6rj2DjH1vlUO8P6ymltPHzNxkz3TFMmeyDOwovVuBOAC`. |
| Touch step buttons | Kept, as Chad decided; recorded as an implementation refinement of D3. |

**Corrected wording for the switching behaviour (replaces the original record's "both directions"):** C3's outgoing work is cancelled when you switch to 11 days, leave the section or leave the page. Feb 2023 work already started may finish while hidden (its released module has no close and stays unchanged); it never changes C3, and it is usable when you return.

## 2. Results (Claude, this container, r1 working tree; fresh)
| Suite | Result | Notes |
|---|---|---|
| `signals-schumann-longterm-ui` | **110 / 1**, twice in a row (`run1`, `run2`) | the one failure is **0f, static growth 4,462 B > 3,500 B** (§3); kept red on purpose |
| Same suite with the **old module `55e11a2`** served (`MODULE_REF`) | 98 / 9 | **12a–12d fail** (the old head stays "ready" with a stale readout), as R1 requires; plus 0f |
| `test_build_schumann_longterm.py` | 269 / 0 | |
| `signals-schumann-ui` (released §8) | 153 / 0 | |
| `signals-ui` | 66 / 0 | |
| `smoke-fixes` | 114 / 0, **reused** from the original preview run | `sources.html` unchanged since; r1 changed only `signals.html` and the C3 module |
| Break controls (24) | **all fail at their intended checks** | `breaks.log`, run with `CAP_HTML=5000` only so the cap failure cannot mask them (the default stays 3,500 and stays red) |

- **New control:** `unguarded-user-redraw` (guard removed) fails 12a–12d.
- **Attribution:** 21 controls ran (4-way parallel) on the r1 test file before two harness-only edits in block 12 (direct `click()` for two buttons after a click timed out under parallel load, and a readiness assertion before the fault). `stale-clears-timer`, `unguarded-user-redraw` and `no-prereveal-check` were rerun singly afterwards; `no-prereveal-check`'s rerun is on the final file. The edited blocks are not the checks those 21 controls target.
- Some controls also trip 0e because they add bytes to a module with 5 B headroom; their intended checks are listed in `breaks.log`. `eager-load` still ends on its disclosed harness timeout after failing 1a and 1c.

## 3. Final measurements and the cap proposal
| Item | Measured (r1) | Cap (D7) | |
|---|---|---|---|
| C3 data | 36,969 B | 38,000 B | within |
| C3 module | **13,995 B** | 14,000 B | within (5 B headroom) |
| C3 first use (module + data only) | 50,964 B | 52,000 B | within |
| Static `signals.html` growth over `cb4e0fe` | **4,462 B** | 3,500 B | **over by 962 B** |

- The 4,462 B is C3-only: from the reviewed head's 4,294 B, restoring the eleven messages added back 154 B and the C3 loader now carries the original message (+14 B).
- **Proposal for Chad (GPT's recommendation, measured result fits):** raise the static-growth cap to **4,500 B**, no other cap changed. Alternative: local markup and CSS refactoring to come under a lower figure, without cutting the agreed qualifications. Until Chad decides, 0f stays failing.

## 4. Carried
- Real phones, Safari/iOS, VoiceOver, real bfcache, slow networks, compressed transfer sizes (V1–V4); 390 px cells 3.62 × 9.94 CSS px, with tap-to-nearest plus 44 px step buttons; real-device comfort not established.
- No RC, manifest or verifier yet; the release-manifest tool will need `assets/signals/schumann-longterm/` at RC.

## 5. Evidence
`reviews/evidence/2026-12-10-signals-c3-ui-preview-r1/`: `signals-schumann-longterm-ui.run1.log`, `.run2.log`, `.on-55e11a2.log`, `signals-schumann-ui.log`, `signals-ui.log`, `test_build_schumann_longterm.log`, `breaks.log`. Screenshots in the original preview folder still apply (r1 changes no rendering).
