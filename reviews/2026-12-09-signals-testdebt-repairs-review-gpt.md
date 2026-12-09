# Mother Earth — SIGNALS test-debt repairs review

**PASS at `6da83223c9c96c387680ca2e6b8c12ba9143889a`. R1 and R2 are closed for this bounded repair.** T3’s harness fault, X14’s missing-chart abort and the specific Schumann mutation masking problem are repaired. The historical sound catalogue failure and other carried debt remain disclosed. Suitable for Chad’s exact tooling/tests/records-only integration approval; no production approval is given by GPT.

GPT independent review, 9 December 2026.

## Identities, scope and custody

- Branch/head: `signals-tooling`, `6da83223c9c96c387680ca2e6b8c12ba9143889a`.
- Test commit / head parent: `91536a61dd1f9f4bf7c4d568702e595ebda519a4`.
- Previously reviewed tooling head: `c275cdf1a795154fe6120162cc19a1b634da2c8f`.
- Main/base: `8aa1d0ad8e8654f7b1d7d011f1dc2c5d583aa2fa`.

GPT checked main and branch with `git ls-remote`, initially and again after review. The complete Git-tree comparison confirms that the only further non-record changes since the reviewed tooling preview are the three sound, solar and Schumann suites. The reviewed T1/T2 helpers and tooling suite are identical to the passed blobs; their native macOS 14/14 and fault evidence remain applicable without rerunning them.

The packet passes **35/35** checksum entries. All **30** packet inputs corresponding to committed files match the authoritative Git blobs. The two final-head logs are supplied post-head evidence, not claimed to be in the head itself. GPT’s previous review and zip are filed as identical blobs to their originals.

**All 162 in-force served paths are identical to main.** No application, data, asset, CSS, source page, hub or private-reference change is part of this repair. The F1 manifest `30138af2…e2b8` remains in force. No replacement site manifest or application release candidate is needed solely for these tooling/test changes.

## T3 sound: accepted

The new helper targets exactly one `signals-sound.js` loader. Missing or duplicated matches are clear harness errors, the `keepSri` branch is unchanged, and new check 0z verifies that only the sound fingerprint changes to the expected body hash. The hidden-retry case now records an explicit 10d failure rather than timing out and aborting.

GPT independently exercised the exact extracted helper: correct single-loader replacement and body hash, missing/duplicate rejection, and the restored old-harness control touching the overview instead. These passed. Claude’s whole-suite evidence is attributed and reused:

- Clean: **86 passed / 1 failed**, the unchanged historical catalogue assertion 1c.
- Restored first-loader harness: **74 passed / 13 failed** (1c, new 0z, and the eleven previously misdirected cases).
- The five selected module faults now fail at their intended checks and reach their summaries. The old-harness `no-codes-hash` run demonstrates the former wrong-fingerprint failure followed by a crash.

This restores the selected failure-path evidence. The full mutation set was not rerun, so do not describe every old fault’s intended coverage as freshly re-established. Leaving catalogue 1c disclosed is consistent with Chad’s no-automatic-repin rule.

## R1 / X14 solar: closed

Missing path data now produces `NaN`, which fails the numerical comparisons rather than throwing or becoming a valid zero. `readAt` returns null without focusing when the chart is absent. Checks 14e explicitly report missing readouts, and blocks 14/15 catch failures and close the browser in `finally`.

The scientific assertions and their expected values remain unchanged. GPT’s extracted-helper probes confirm normal segment counting, missing-path NaN, absent-chart null without focus, and unchanged keyboard/readout behavior with a chart present.

Claude’s committed evidence shows **76/76 clean** and a completed `nine-markers` run with **28 passed / 28 failed**, no uncaught ERROR, explicit 14a–14e/15b failures and the later 16d failures. The 56-result mutation summary is not a 28/28 pass and is not a claim that every ordinary chart assertion can execute after the initial chart block fails; failed prerequisites are accounted for explicitly. The selected `join-gaps`, `interp-solid` and `excluded-minute-dropped` controls still fail the intended science checks.

## R2 / Schumann: closed for the identified masking fault

The repaired first-draw case holds ResizeObserver delivery, so the observer cannot subsequently restore the expected failed state and mask a broken first-draw guard. The status/view observer is installed before Open, and is disconnected before the legitimate retry. There is a separate redraw-failure case with its own fault control and an unheld first-draw case that rejects recorded transient readiness.

GPT independently checked these paths in the in-app browser using an isolated loopback-only fixture. It uses the exact submitted DRAW12/history helper, the unchanged reviewed module or one of the two existing mutations, and a matching test-only SRI. Reviewer buttons only expose the same retry/redraw controls used in the suite. This is focused fixture evidence, not a rerun of the full 153-check suite or a production smoke.

| Probe | Final state | Recorded Loaded / ready / shown | Result |
| --- | --- | --- | --- |
| Clean, first draw fails, observer held | failed: draw; chart hidden | false / false / false | correct initial failure |
| Clean, legitimate retry after recording stopped | ready | initial-failure history remains false | retry works without contaminating history |
| Clean, subsequent redraw fails | failed: draw; chart hidden | recorder already disconnected | redraw failure handled |
| Broken first-draw guard, observer held | ready; chart shown | true / true / true | faulty commit exposed and rejected |
| Broken first-draw guard, observer free | failed: draw; chart hidden | true / true / true | masking ordering reproduced and rejected |
| Clean first-draw guard, observer free | failed: draw; chart hidden | false / false / false | clean unheld route accepted |
| Broken redraw guard | ready; chart remains shown | recorder already disconnected | separate redraw fault exposed and rejected |

The important closure is the controlled first-draw case and the observed masking ordering, not a claim of determinism from repeated successes. Claude’s **153/153 clean**, three isolated plus three loaded first-draw controls, three redraw controls and the companion seismic **80/80** evidence are attributed and reused. The specific previously reported false-pass mechanism is now detected. This does not certify arbitrary timing behavior in every browser.

## Independent work and limits

GPT completed **12/12 extracted-helper and syntax probes**, the seven browser observations above, Git/packet custody and served-scope checks. No full browser suite, full mutation pack, private-input scan or production manifest sweep was repeated by GPT. The reviewer’s first local diagnostic-panel insertion did not account for body attributes; that reviewer-only setup was corrected before the retained observations. No submitted file changed. The temporary browser tab was closed and loopback server stopped.

Claude’s final-head public activation and overview results remain correctly disclosed as 53 passed / 2 historical failures (0g/0k), and 45/46 (0g). No private-input scan is claimed from these public runs. The unchanged live comparison remains Claude’s F1 162/162, manifest OK, 03:48:14–03:49:10 SAST on 9 December.

Keep carried: sound 1c; Animals 13bf; activation 0g/0k; overview 0g; the other historical growth gates; smoke-fixes and stale Animals test debt; Chad’s privacy decisions and recorded branch-cleanup blockers; Safari/phone/VoiceOver, real bfcache, slow-network/hardware and transfer-size limits. This closes the selected repair set, not every historical test issue in the project. C2 and handover stay held.

## Integration record tidying

These are record corrections to include with the integration follow-up, not reasons for another application candidate or broader test run:

- In plan rev 1.8, write X14’s result as “28 passed, 28 failed (fault caught)” rather than bare “28/28”.
- Update §4a’s “this plan (rev 1.7)” heading to the current revision.
- The old solar block 16 already had a try/catch. Say it previously never ran because block 14 aborted, rather than calling block 16 unguarded.
- Distinguish the source-derived general sound fingerprint problem from the one old-harness module fault actually rerun. Keep the selective mutation-coverage boundary explicit.

## Suggested approval and next boundary

For Chad to send himself if he accepts the review:

> Approve: merge `signals-tooling` at `6da83223c9c96c387680ca2e6b8c12ba9143889a` as tooling, tests and records only. All 162 in-force served files must remain byte-identical. No application/data/hub release. Record the integration, file GPT’s review and evidence unchanged, correct the small record items in the follow-up records, and sync the changed files to the Mac preserve-first with hash checks. Return the resulting main and scope verification. Keep C2 and the handover held.

Before merging, Claude should recheck the branch and main identities; if main moved, verify the new base and conflicts before proceeding. Keep the approved head frozen, verify the merged tree/scope, and confirm the in-force manifest still agrees with served bytes. File the GPT review with post-integration records rather than moving the approved head. No automatic new feature, broad cleanup or handover follows from this approval.

GPT’s suggested line is not Chad’s approval. GPT performed no merge, deployment or external communication.
