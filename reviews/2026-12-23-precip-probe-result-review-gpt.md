# ME-002 — one-shot probe result and cleanup review

23 December 2026 · GPT independent reviewer · **PASS within the authorized one-file probe scope.** The authenticated hosted retrieval/processing checkpoint is complete and its one-attempt authority is consumed. This does not clear the permanent automatic feed or a release.

## Identity and scope

Reviewed `precip-unattended-assessment` at `ed63121428b837601f1038285778bbe1b11faf80`, following reviewed `2f9915f1a59d556c466f1588d5120def3afe87eb`. Remote main independently matched `b43b68b6e263af92e5fab780c62064044bb652f4`. Eight Mac packet files matched Git bytes, including the result record, both retained bundles, evidence and incoming backlog.

Result record: `reviews/2026-12-23-precip-probe-result.md`, 2,947 B, SHA256 `a1481311b147d8a79fa3f8de4b970c5ab590204547921c3aa2a41b79ba8cdf5e`. Read directly from the Mac packet `_review/2026-12-23-precip-probe-result/`.

Filing commit `b40218304588450ec591082a21297bac69db1757` contains the preceding GPT recheck, evidence ZIP and master v78 byte-identically: respectively `c790b9f5…96fb`, `6e01a81a…4d66` and `2dbab2e4…bfe3`. Git changes since the reviewed head are records/evidence only; prototype source files are unchanged. No served changes against dated preview `fb345302` and no production-pin changes were found. No new live-site verifier run is claimed.

## Result independently reproduced

The authorized fixed file is `3B-HHR-E.MS.MRG.3IMERG.20261223-S103000-E105959.0630.V07C.HDF5`, covering 23 December 10:30–11:00 UTC.

| Preserved private item | Bytes | SHA256 |
|---|---:|---|
| Raw NASA file | 6,710,214 | `d7d26994e7302569b7a2714ecd21d9998251bb8548b7829737b1f676cd3c5c70` |
| Frame | 777,600 | `858c985b58e47aa66805c260c56684c6dcbdb88cbeb48081605fed7311eb7f7b` |
| Result | 1,483 | `a7506651840892240c0c955ce991fe235aff2dffced8fafc1c90a097d5241a89` |
| Claim | 105 | `7a94176f776371b09a5690b1cb0106915f0df338eef1f73c63e69fb58baf34e1` |

GPT freshly hashed all four files in `_source-data/precip-rainprobe-2026-12-23/`; each matches the retained run record. No raw file or numerical frame is included in this public review/evidence ZIP.

GPT then independently executed the unchanged reviewed h5py/NumPy reader, 0.5° aggregation and encoder against the actual preserved raw file. Both Python source files were checked against this Git head. The regenerated frame matches **every byte** of the retained Mac frame and its recorded Worker hash. Counts independently agree: 352 no estimate, 214,498 zero, 14,471 trace, 29,879 rate, 182 partly sampled, maximum code 12,066. Trace counting uses the existing codes 1–7; partial coverage is an overlapping count.

GPT also executed the **exact retained fixed-window bundle** locally in Node using the same private raw input, fake NASA responses and an in-memory conditional store. It generated the same frame and counts, sent the synthetic credential only to the NASA archive, kept four objects, omitted that credential from logs and stopped a second invocation at the permanent claim. All seven focused assertions passed. This is a fresh independent local replay, not another live Cloudflare/NASA run or performance measurement.

The retained result reports hosted success at 16:50:54.399–16:50:59.413 UTC; the recorded Cloudflare log summary reports outcome `ok`, three outbound requests, 481 ms CPU, 5,805 ms wall and no errors. Those hosted metrics remain Claude-captured evidence, not freshly exported Cloudflare logs by GPT. The reported 22,344,192 B is explicitly end-of-run memory, **not peak memory or a general 128 MB clearance**.

## The three requested checks

1. **Safe setup order: accepted.** Retained setup records show the first upload had null window bounds and no timer; the token was entered privately, then the bounded window was read back before the timer was enabled. The bundle hashes verify: no-window `66a302ff1d4ee6849ec9010efb9999bf700b5464bf6a8b6f55ddcad8ca64dc21` (207,594 B), fixed-window `585274d237a85a6a75d9b7083f4e3cbce8d479efbbbdddf7add8f8d0327c083b` (207,630 B). Their **only byte difference** is filling FROM/UNTIL with 16:50/17:50 UTC, exactly one hour. The live read-back equality/order is from Claude's record; the deleted Worker cannot now be re-exported.
2. **Five later wakes: accepted, not five further attempts.** The retained log summary says the timer was removed at 16:51:38 UTC but wakes continued through 16:55, all with zero outbound requests. This fits the reviewed permanent-claim guard and GPT's fresh duplicate-invocation replay. There is no evidence here of another granule attempt. Do not clear the claim or reuse this authorization.
3. **Fifteen-piece transfer/frame custody: accepted with precise attribution.** A raw file reassembled in pieces is usable evidence when its final hash agrees; the Mac raw hash agrees with the hosted hash recorded in the run result, and both decoders reproduce the frame. GPT did not inspect the original fifteen transfer fragments or independently retrieve the now-deleted bucket. The retained frame is Python output. Chad additionally reports downloading the Worker's own frame directly and finding it byte-identical before that duplicate was deleted. Carry that as **Chad-reported supplementary comparison**, not a separately retained or newly GPT-hashed Worker download. Its absence is not a blocker to the reproduced result.

## Cleanup — now checked independently in the live account

After Chad signed in, GPT inspected the complete unfiltered Chrome dashboard inventories, recorded at **17:17:47 UTC / 19:17:47 SAST**:

- Workers: only `mother-earth` and `mother-earth-c1-preview`; displayed modification dates remain 15 December 18:44:36 UTC and 12 December 10:49:01 UTC, matching the pre-probe record. An unrelated pre-existing Pages application is also shown; it is not a third Worker.
- R2: only `mother-earth` and `mother-earth-c1-preview`; the table has no further page. **No rainprobe Worker or bucket remains.** A rainprobe item under Recents is navigation history, not a surviving resource.
- The deleted Worker's secret/timer and the former four bucket objects are supported by Claude's retained deletion/read-back record. GPT did not separately enumerate deleted children, original Worker etags or cron configuration.
- Chad reports both NASA tokens deleted, including the unused token previously pasted into Claude's chat. Revocation was **not independently checked at NASA**. No token value was accessed or retained by GPT. Future token entry remains directly into the private secret field.

The current paid plan is visible. R2's current-period display shows 66.18k Class A operations, 80.14k Class B operations, 1.16 GB total storage and $0.00 billable usage. These rounded account readings are not a final invoice, a proof of exact probe cost or a complete Workers allowance audit. The previous $0 estimate stays qualified.

Only GPT's temporary review tab was closed. No resource, access setting, credential, collector, page or hub was changed by GPT. Earlier Chrome sign-out and stalled browser-pane attempts did not establish account state; the successful signed-in inventory above supersedes that access limitation.

## Remaining gates and smallest proposed next step

Still unproved: peak memory, larger inputs, successive half-hours, a missed slot, real token renewal with durable replacement/standby recovery, hosted outage/recovery, a reliable alert reaching Chad, and page delivery. The prior synthetic renewal and fault checks remain useful but are not live operational results. Neither this PASS nor the completed probe selects the permanent collector, a merge or release.

**Recommend the reliable-alert proof next**, bounded to a synthetic failed-job/recovery event and an agreed channel. It addresses the known November missed notification without another NASA acquisition or connecting anything to the globe. Before that test, name the channel/recipient, two expected failure notifications, recovery indication, delivery evidence and what happens if the sender itself fails. Chad must explicitly select/authorize any test message, temporary deployment or account/configuration action. Nothing is sent or started by this recommendation. Once that is proved, a short supervised successive-slot/outage trial can be proposed; it is not selected now.

## Master and disposition

Synchronized the incoming same master, 119,930 B / `1744b4407cc2a9de26d8e467eb8c4c9304145b95ce3cd7282f46ab142b9e499d`, and reconciled this review in place. All 63 ME/R entry keys and their order are preserved; other queued work is unchanged. Reviewer master **v79: 121,223 B**, SHA256 `0b4e8533c2ea0e48db9f2c86582ace67235c2a15efb74885967078c74749dad9`.

Claude should file this original review and evidence unchanged, adopt v79, and add the narrow frame-custody/owner-reported comparison clarification to the result record. No further probe attempt, collection, message, deployment, merge or release is authorized. **HOLD for Chad's next selection.**

Evidence: `ME002-PRECIPITATION-PROBE-RESULT-REVIEW-EVIDENCE-2026-12-23.zip`; expanded reviewer checks under `reviewer/2026-12-23-precip-probe-review/`. The ZIP retains only public packet/prototype material, sanitized fresh checks, tools, identities and master diffs. Private raw input, numerical frame, credentials, personal browser screenshots and unrelated application contents are excluded.
