# ME-002 — alert-proof plan revision 1 review

24 December 2026 · GPT independent reviewer · **REVISE R1/R2. Plan only; no run cleared.** Two separate checks, the synthetic six-event sequence and unarmed-first setup are sound in principle. The expiry rule and receipt-grading contract need the bounded corrections below. No new programme or larger alarm system is requested.

## Identity and scope

- Candidate `precip-unattended-assessment` at `50b6c4e500adc5b9a9b80f6496af06ede69c3fb0`, previous `bd957bdad1af7cd9f5c5cac41b15c6d62797d014`.
- Remote main freshly checked: `b43b68b6e263af92e5fab780c62064044bb652f4`, unchanged.
- Plan `docs/concepts/PRECIPITATION-ALERT-PROOF-PLAN.md`: **6,174 B**, SHA256 `438de6fb20c24752dc863438594c96b096d89fe62dd136b30a339321abe4ceb0`.
- Twenty-one Mac packet files match this Git head. Read directly from `_review/2026-12-24-precip-alert-proof/`; GPT changed only reviewer files.
- Retained unarmed bundle: **3,015 B**, `7cee19bd8965d525cc16d4ebb9a49761f15eb82ab87600ac468ecca9874b5320`.
- Git tree comparison finds no served changes against `fb345302`. Production manifest/verifier remain `100717bc…6842` / `976b17d1…9845`, equal to main. No fresh live verifier or account/browser audit is claimed.
- Previous probe review/ZIP remain byte-identical (`8840b395…1cf0` / `9fcf0b17…12b8`); master v79 at previous head is the original 121,223 B / `0b4e8533…dad9`. The probe's PASS is not reopened by this plan review.

## Historical correction — accepted, including GPT's part in it

The 6 November accepted hub-health record documents UptimeRobot phone Down and Up delivery with the Mac closed. The 23 November monitoring proposal records Free-plan monitors, five-minute HEAD checks and email/iPhone push selections, with no delay or repeat; the later note records removal of the leftover test monitor. Those two historical Mac files match Git.

The missed 23 November Cloudflare email alarm therefore did **not** establish that UptimeRobot could not alert Chad. GPT carried that inference too broadly in earlier reviews as well. Those originals stay preserved; this review supersedes the generic “no reliable alarm” claim. The actual remaining task is fresh proof of the rain-specific checks, configuration and receipt, followed later by real-feed integration. A historical phone delivery does not establish every current account/device setting or guaranteed future delivery.

Current UptimeRobot primary documentation supports Free-plan five-minute checks, 50 monitors and email/mobile push. It separately documents paid recurring/postponed notifications. Phrase “once per outage” as the selected Free/no-repeat setup, not an inherent limitation of every UptimeRobot plan. No upgrade, new channel or account is required for this plan.

## R1 — unresolved renewal bypasses the expiry warning

**Location:** `phase1/precip/unattended/rain-health.mjs`, `loginVerdict()`.

`if (state === 'renewal unresolved') continue` runs before the days-left validation. GPT injected an unresolved slot A with **13 days** left, a healthy slot B with 40 days and `feed_can_log_in: true`. Both the verdict and HTTP route say healthy: **200 / ok**. That contradicts the proposed under-14-days warning.

Not alarming solely because a renewal is briefly unresolved is reasonable. It must not suppress an independent near-expiry or unreadable-expiry condition. Keep the declared policy: unresolved with adequate known lifetime can stay healthy; unresolved with fewer than 14 days, or unknown lifetime, cannot be silently healthy. Do not invent a new grace interval or change the threshold.

**Required:** preserve expiry validation for unresolved states, update plan wording accordingly, and add focused tests with each slot in turn: unresolved 29 days and exactly 14 healthy alongside a healthy standby; unresolved 13 days and unreadable days unhealthy. Check real `Vault.health()` outputs where applicable. Synthetic zero/negative malformed-state controls may also refuse safely, but they are not claimed to be states the current vault necessarily emits. Prove the new cases fail on this reviewed head and pass after the fix; retain the existing delayed-renewal/no-secret protections.

## R2 — make the twelve-box result rule unambiguous before running

The present PASS condition is all twelve receipts, Down before its own Up, and three logged incidents. FAIL is a Down reaching neither channel before its recovery. These overlap if “before its own Up” means receipt order but “recovery” means the scheduled return to healthy.

**Concrete counterexample:** picture is stale at minute 15 and recovers at 35; both Down notifications arrive at minute 40 and both Up notifications at 41. All twelve receipts can exist, Down precedes delivered Up, and the monitor logs can show exactly three incidents — satisfying the stated PASS tests. Neither Down reached Chad before the actual recovery — satisfying the stated FAIL test. A notice arriving eventually is not the same as a useful warning during the fault.

**Required in the plan/result template:**

1. Define the recovery reference: scheduled/observed endpoint recovery versus delivered Up notification. Record incident detection, service-sent and Chad-received times separately; only the last establishes receipt.
2. Make outcomes exclusive, with failure precedence. At minimum, a Down received on neither channel before actual recovery cannot become PASS because late messages arrive. A missing or unobserved box cannot be PASS; a single-channel result still needs Chad's explicit acceptance.
3. State whether the 15-minute Down target is a hard gate or a named late-delivery qualification. Do not silently change it during result assessment.
4. Name a bounded observation cutoff **after** the final minute-75 recovery, with time to check final Up receipts/logs before deleting monitors. “80 minutes” alone leaves the last recovery at the edge of one nominal five-minute poll and does not define when absence is established. Record late arrivals without re-running or silently extending the authorized test.
5. Include nominal, one-channel, neither-channel, late-Down, delayed-Up and no-evidence examples against the result rule. These can be a small result matrix; no large new test framework is needed.

UptimeRobot documents that prolonged outages can cause re-checks to become less frequent, so nominal five-minute polling is not an exact recovery-delivery guarantee. Keep actual monitor logs as the evidence; do not turn “about four polls” into a guaranteed count.

## Choices accepted and one scope wording correction

- **Two monitors:** accepted. A persistent login incident must not mask a later picture incident under the selected no-repeat policy. This does not provide two independent watchers; both still depend on UptimeRobot and the temporary Worker.
- **Picture rules:** accepted for this prototype: stale from 8 h, unavailable from 18 h, job silence from 150 min; ages use slot end and last attempt. These match the current job constants and remain proposed operational policy, not a production go.
- **Six events:** login Down; picture Down/Up while login remains Down; login Up; picture Down/Up from a thrown exception. The local schedule produces these transitions and returns healthy afterward.
- **Setup order:** accepted: upload unarmed, verify both monitors Up for at least two polls, confirm Chad ready, then change only a valid future start time and read back. At setup read each monitor's HTTP type, five-minute interval, URL, enabled state, accepted status codes and assigned **Up and Down** contacts for both channels; historical selections are not proof of current assignment. Do not modify the existing eight monitors.
- **Public test:** the two exact paths expose fixed synthetic verdicts; no bindings, token, source requests or persistent data. No public status page is needed. Monitor-first deletion and before/after account inventory checks are appropriate.
- **Scope wording:** at minutes 55–75, only `/health/rain-picture` throws; `/health/rain-login` remains healthy. Call this a **picture-handler exception**, not a whole Worker/platform outage. It tests the external watcher noticing that path failing. A complete Worker outage and monitoring the watcher remain unproved; do not add extra live fault types to this bounded run.

## Fresh checks and limits

GPT ran the unchanged suite locally: **60/0**, all **11** deliberate breaks detected. The seven Miniflare/runtime checks were explicitly skipped because that package is not installed in this reviewer environment. Claude's retained **67/0** includes those local runtime checks and remains attributed; it is not a fresh GPT hosted-runtime result.

GPT separately replayed the retained 3,015 B bundle in Node: **54/54** checks pass across GET/HEAD and schedule boundaries. The armed copy changes only T0; Date.now is fixture-controlled. A thrown handler is recorded as a throw, not claimed as an observed Cloudflare HTTP 500. The R1 fixture independently reproduces 13-day false healthy, and a six-event/twelve-receipt example records R2's grading overlap.

These results demonstrate why a passing existing suite does not close R1/R2. No Worker or monitor was created, no start time was armed, and no message, NASA request, token, download, spending, page/hub change, merge or release occurred. No phone, email receipt or current UptimeRobot account result is claimed.

## Master and disposition

Synchronized the incoming same master: 121,437 B / `a3fc07ee494a4cb2838bc02582930c6279ea4631e0ad48029769fd2051f54390`. Updated current work, work-order status, ME-002 and SPEC-001 in place, including the historical correction and this plan-stage REVISE. All **63 entry keys and their order** are preserved.

Reviewer master **v80: 122,708 B**, SHA256 `db67836c2b86855334105f7742cfbf4006e97e8a3edd350fea123957f744a5ef`.

Claude should file this original review/evidence unchanged, adopt v80 and make the bounded offline R1/R2 corrections on the same branch, including the handler-scope wording. Return the exact revised head/packet for focused recheck. **The run still requires Chad's own go after review clearance; do not deploy, create monitors, send messages or arm anything. HOLD outside the selected plan work.**

## Primary sources checked 24 December 2026

- https://uptimerobot.com/free-uptime-monitoring/ — current Free-plan size, interval, email/mobile push.
- https://help.uptimerobot.com/en/articles/11361289-recurring-postponed-notifications-in-uptimerobot — recurrence/postponement is a paid feature.
- https://help.uptimerobot.com/en/articles/11360876-what-is-a-monitoring-interval-in-uptimerobot — prolonged-down re-check spacing and recovery detection.
- https://help.uptimerobot.com/en/articles/11360978-understanding-notification-channels-in-uptimerobot — channel types, Up/Down selection and per-monitor assignment.

Evidence ZIP: `ME002-PRECIPITATION-ALERT-PROOF-PLAN-REVIEW-EVIDENCE-2026-12-24.zip`. Expanded reviewer packet: `reviewer/2026-12-24-precip-alert-plan-review/`. No real credentials, NASA granules, phone/email screenshots or private account exports are included.
