# ME-002 — alert-proof plan rev 2, focused recheck and Christmas hold

24 December 2026 · GPT independent reviewer · **R1 PASS; R2 REVISE for one remaining false-PASS case.** Most of R2 is resolved. No live run is cleared. Chad has expressly deferred the run until after Christmas and his return; do not infer a restart date.

## Identity and scope

- Reviewed `precip-unattended-assessment` at `db02cdf663dff06a2f88e3a81e99f45d9e634406`, following reviewed `50b6c4e500adc5b9a9b80f6496af06ede69c3fb0`.
- Remote main matched `b43b68b6e263af92e5fab780c62064044bb652f4`, unchanged.
- Plan `docs/concepts/PRECIPITATION-ALERT-PROOF-PLAN.md`: 9,181 B, SHA256 `b4bd6e5c9c9cb679d058fd65d5eb3ed2c4bf556ab2de7c61ac61e001f38923d2`.
- Twenty-two files read directly from the Mac packet `_review/2026-12-24-precip-alert-proof-rev2/` match Git bytes. Unarmed bundle: 3,041 B, `70f9560c43c9436172ee61e1788da492c8b2a400c9529690cd8a7d5bf8116fc8`.
- Filing commit `1a2bb2650f4c48d9c2801bff350e54b23622bc7f` contains the original review (`b82efce9…8ff7`), evidence ZIP (`109e6a7e…d616`) and master v80 (`db67836c…a5ef`) byte-identically.
- Git tree comparison finds no served changes against `fb345302`; production manifest/verifier equal main: `100717bc…6842` / `976b17d1…9845`. No fresh live-site verifier run is claimed.

## R1 — PASS, closed in this plan

Unresolved-renewal states now retain the days-left checks. GPT's independent controls pass **16/16**, testing each slot in turn: 29 and exactly 14 days are healthy with a healthy standby; 13, zero, negative, null, undefined and string-shaped days are unhealthy. The revised suite also exercises real synthetic `Vault.health()` outputs.

Fresh GPT execution: **80/0** without the seven optional local-runtime checks; all **12** deliberate controls fail as required. The same new suite with the original `50b6c4e5` rules gives **66/14** in this reviewer environment. This confirms the added tests distinguish the fix. Claude's 87/0 and 73/14 include the local Workers-runtime checks and remain attributed, not fresh GPT runtime results.

## R2 — original overlap fixed; one narrow case remains

Accepted revisions:

- Recovery means endpoint recovery, not receipt of an Up message.
- FAIL → INCOMPLETE → PARTIAL → PASS, LATE → PASS is explicit and exclusive.
- Fifteen minutes is a named qualification; PASS, LATE and PARTIAL require Chad's acceptance.
- Minute 105 is a fixed observation cutoff; later evidence is retained without changing that run's result or extending it.
- The original Down-at-40/Up-at-41 case correctly returns FAIL for a fault ending at 35. Down before fault onset is also rejected.
- The picture-handler exception and the Free/no-repeat scope are now accurately labelled. The separate checks and unarmed-first setup remain accepted in principle.

**Remaining defect: `alert-test/grade.mjs` checks an early Up's `.at` field, but not `.seenBy`.**

With otherwise nominal evidence and the expected three incidents:

```
picture stale fault: minute 15 to 35
Down phone/email: at minute 20
Up phone: first seen by minute 34
Up email: at minute 39
```

The actual function returns **PASS**. A message already seen by minute 34 cannot be the proper recovery notification for a check that recovers at 35. It must be PARTIAL under the declared rule for out-of-order or invalid evidence, just as an explicit `at: 34` already is.

GPT reproduced the same false PASS for **all three incidents × both channels: six cases**. These are the declared `seenBy` input format, not a new input schema. The current 3,456-combination sweep varies Down evidence but constructs Up using `at()`, so it does not cover this hole.

**Required bounded fix:** reject an Up first seen before endpoint recovery, using the applicable receipt bound as well as exact arrival time. Add tests for both input formats on each channel/incident, including valid Up evidence after recovery and the cutoff cases. Show the new cases fail at this head and pass after correction; preserve the accepted grading order, cutoffs and explicit acceptance rules. No new fault stage, monitor or channel is requested.

The existing grade suite freshly passes **25/0**, including its sweep; that does not close the uncovered case. Fresh replay of the retained bundle in Node passes **54/54** schedule/GET/HEAD controls, changing only T0 in the armed copy and injecting the local clock. It remains a local replay, not a deployment or measured hosted exception response.

## Christmas hold — verified and explicit

Chad is visiting family and cannot attend the live test until Christmas is over. A plan review or later PASS is not permission to start it.

At **05:45:31 SAST / 03:45:31 UTC on 24 December**, GPT read the signed-in inventories without changing anything:

- Cloudflare lists only the original `mother-earth` and `mother-earth-c1-preview` Workers, with the same displayed 15 December and 12 December modification dates. Neither `mother-earth-rainprobe` nor `mother-earth-alerttest` is present. The separate unrelated Pages application is not a third Worker.
- R2 lists only `mother-earth` and `mother-earth-c1-preview`.
- UptimeRobot lists **eight monitors, all Up, none Down or Paused**. No rain-test monitor exists.
- The bundle remains **T0 = null**, and no test infrastructure was deployed by GPT. No new token or NASA acquisition is involved.

Earlier in this thread, at about **05:33 SAST**, GPT checked all eight monitor edit forms after their settings loaded: five-minute interval, email and iPhone push selected, no delay/no repeat. Those channel settings were not individually reopened during the 05:45 inventory check. The earlier configuration evidence is fresh, but it is not fresh alert receipt or rain integration. No form was saved and no Test Notification was invoked.

**Hold instructions for both threads:**

1. The small offline correction, independent recheck and records filing may finish under the selected plan work. Then retain the unmerged rain branches, exact heads/hashes, private source samples and final reviewer packets. Do not merge or delete unfinished rain branches for holiday cleanup.
2. Keep the test undeployed and T0 null. No temporary monitor, token, message, download, schedule or start date; no automatic resumption. Nothing in this held test needs the Mac kept awake.
3. Leave existing production automation and the eight monitors unchanged. They operate independently of the conversation; this snapshot does not guarantee continuous service health or that every real alert will be noticed.
4. After Chad returns, re-read the final candidate and main/pins, account inventory/plan/contact settings and phone readiness. Choose a fresh future start time only after his explicit go for that exact run and its cleanup. Do not pre-arm a date now or assume a remembered login/session is still valid.
5. The reading Chad wants both threads to consider comes **after this review/relay**. Its content has not been supplied or assessed here and does not authorize implementation or the live test.

Only GPT's temporary Chrome inspection tab was closed; the user's UptimeRobot tab was left open. No resource or account setting was modified. No message, test run, provider contact, new spending, merge or release occurred.

## Master and disposition

Synchronized the incoming same master, **122,977 B**, SHA256 `c5f8aa691f651b305b950f3ac140b3f19d4d0cdda7a5dc3f5a8924c3012dfcfd`. Reconciled R1 closure, the remaining R2 case, fresh account evidence and Chad's Christmas hold; all **63 entry keys and their order** remain intact.

Reviewer master **v81: 124,269 B**, SHA256 `176733ccb8e55a40d2cefed159eeee5e267c39fcba48b0e99c03f3760e5ee7c3`.

Claude should file this original recheck/evidence unchanged, adopt v81, make only the bounded offline R2 correction and return its exact head for focused recheck. Preserve the Christmas hold regardless of the recheck outcome. **No live run is authorized.**

Evidence ZIP: `ME002-PRECIPITATION-ALERT-PROOF-PLAN-RECHECK-EVIDENCE-2026-12-24.zip`; expanded checks under `reviewer/2026-12-24-precip-alert-plan-recheck/`. It contains public prototype/packet material, sanitized checks and master diffs. No real credentials, scientific raw inputs, phone/email screenshots or private account exports are included.
