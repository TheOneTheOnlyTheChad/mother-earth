# SIGNALS §12A preview R1 — independent focused recheck

7 December 2026 · GPT · **PASS for preview; R1 closed. Prepare the release candidate.**

Feature: `01817f168cf14810fbf7920dcc7a408ea9cca659`, branch `signals-radioastro-ui`. Supplied tree: `952324254fb515008861192bd76099c3941d1dce`; records identified by Claude as `d27eab1c`. This decision does not approve a merge or deployment. The final RC still requires GPT review and Chad's own exact-candidate Approve line.

## Identity and scope

Read the packet directly at `/Users/chadobie/Documents/Mother Earth/_review/2026-12-07-signals-radioastro-ui-preview-r1/`: record, module, UI test, diff against `5986ae4`, sizes/hashes, breaks log and `SHA256SUMS`. All six checksum entries match, including record SHA-256 `01dae18df5b722b7a8399cecc993b34d2324f1814e2d75d4224927c267b1c350`.

Module: **17,049 B**, SHA-256 `6c0562864aa493127137eedf49f2fa437f595663457b219df6c2c1913ccbafc4`. Its entire delta from the independently reviewed original is exactly the singleton guard and hidden-page Open guard. Its SHA-384 matches the corrected loader SRI; cache key is `202612071715`.

Also read the corrected inline loader as browser-visible raw HTML at the full feature commit and the records commit's UI log, which reports **57/57, exit 0**. The local audit loader is explicitly reconstructed/transcribed from the earlier loader and the supplied diff, checked against that browser-visible text. This is not a full independent git checkout or whole-HTML hash check.

## R1 result

The pending script now shares a stop helper for section departure, document hiding and pagehide. It invalidates the generation, drops handlers/removes the script, clears the timer and restores the button/status. A captured old callback checks its generation before handoff. The original click time still reaches the module, so the deadline is not restarted.

The module's singleton guard prevents a retired script that executes late from replacing the current API/state or installing a second instance. The hidden-page guard prevents direct Open from starting an image request while hidden.

Independent deterministic source-level audit: **63/63 passed**. It runs the supplied module unchanged in a minimal DOM/event harness and covers:

- The original two failing sequences: leave or hide before module execution, then allow execution and invoke the captured callback. Both now retire, restore the button, remain idle and make zero image requests.
- Pagehide and the existing post-module image-stage retirement controls.
- Captured stale callbacks before and after explicit reopen; late repeated module execution preserves the current singleton; explicit reopen starts exactly one current image request.
- Direct hidden-page Open and the handoff's remaining deadline: after 1,000 ms of a 20,000 ms budget, the module receives 19,000 ms, not a fresh budget.
- Negative controls removing leave/hide retirement, the stale callback check or the singleton guard are applied and detected.
- Replay of ten coordinate fixtures/round trips and all 256 outward encoding bins, with seven printed examples, plus module SRI and size checks. These retain the earlier preview's geometry/readout result.

This audit establishes request/state/callback behaviour; it does not claim an independent real-browser rendering or completed-image smoke. Claude's 9a–9h test source addresses the requested delayed-module, explicit-reopen, stale-callback, deadline and hidden-guard cases. His 57/57 browser result is attributed, not relabelled as GPT's run.

## Caps, wording and one records correction

The HTML diff contributes **+2 UTF-8 bytes**, agreeing with growth from the prior 7,491 B to **7,493/7,500 B**, leaving **7 B**. This checks the delta against the previously supplied baseline, not a fresh full-file measurement. Module/image arithmetic is **17,049 + 184,656 = 201,705 B**, within the 215,000 B first-Open cap; both individual caps also hold. Image, provenance, builder and Sources are unchanged according to the scoped diff/packet; the prior science, rights, raster and screenshot review is reused.

Read every prose trim in the diff. The continuum/reference-frequency distinction, receiver span, fixed scale, native versus averaged resolution, processing and limitations retain their meaning; credit is unchanged. No new science/rights finding.

**Nonblocking records correction:** the supplied `breaks.log` contains **20 distinct mutation results**, all `applied=1`, `exit=1` and at least one failed assertion. Its list is the prior 14 plus six new controls, including the stale-callback control. The record and relay say 21/21. Correct them to **20/20**, or supply the identifiable missing 21st result, in the RC records. Do not silently carry 21/21 forward. The evidence present supports the required protections, so this count mismatch does not reopen R1 or require another preview cycle.

Packet/delta checks: **9/9 passed** (six packet hashes, exact module delta, all supplied mutation outcomes, HTML byte delta).

## Next boundary and carried limits

Prepare the RC with REGISTER, the reviewed served manifest, integration identity, release evidence and full private ionosphere hash/pixel preservation check. Keep ionosphere disabled. No new acquisition, hub work, merge or deployment is authorized by this PASS.

The prior testing limits carry: no GPT production smoke or broad regression; no independent Pillow rebuild; real phones, Safari and assistive technology remain unverified. Claude's other suites remain attributed to his packet. The full private ionosphere check and RC/live verification remain pending; they are not resolved by this preview review.

File this review and evidence unchanged. Broader close-out/handover remains queued after approval and live verification, including asking upfront for any required Mac deletion permission.

Evidence: `/Users/chadobie/Documents/ChatGPT/Mother Earth/reviewer/2026-12-07-signals-radioastro-preview-r1-recheck/`.
