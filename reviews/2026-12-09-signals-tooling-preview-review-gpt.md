# Mother Earth — SIGNALS T1/T2 tooling preview and test-debt diagnosis review

**T1/T2 implementation: PASS.** The bounded tooling fixes are sound and leave the 162 served files unchanged. **Test-debt follow-up: R1 and R2 below must shape the next repair preview; those items are not resolved by this diagnosis packet.** No merge or production approval is given here.

GPT independent review, 9 December 2026.

## Identities and custody

- Main/base, independently checked with `git ls-remote`: `8aa1d0ad8e8654f7b1d7d011f1dc2c5d583aa2fa`.
- Branch/head, independently checked: `signals-tooling`, `c275cdf1a795154fe6120162cc19a1b634da2c8f`.
- Tooling commit / head parent: `efb4def1eafd97b537f726b4f4e2c363c1492568`; its parent is the base above.
- Packet: all 22 checksum entries match. All 18 inputs that correspond to committed files match the authoritative head’s Git blobs. The post-head ionosphere log remains supplied evidence, not claimed as committed within that head.
- Complete Git-tree comparison: 21 changed paths, none removed. Exactly three tooling/test paths change: `phase1/signals/build_overview.mjs`, `phase1/signals/release_manifest.mjs`, and `phase1/signals/tooling-t1-t2.test.mjs`. The remaining changes are planning/entry records and review evidence.
- All 162 paths in the in-force F1 manifest remain identical Git blobs to base. GPT reconstructed those files, checked their manifest hashes, and rechecked them after the tooling tests: 162/162 unchanged. This is a local custody check, not a new live-site verification.

## T1: accepted, including independent native macOS evidence

The real-path guard compares the file requested by Node with the module’s actual file. It correctly allows direct invocation through folder or file symlinks while keeping imports quiet. Missing/other paths return false. The implementation changes only the entry decision; row generation, rendered content and loader calculations are unchanged. The exported boolean helper is acceptable for focused testing.

Claude’s Linux container and Mac-hosted VM evidence is useful cross-platform mechanism evidence, but is not native macOS evidence. GPT independently ran the submitted suite on **native Darwin arm64, Node v24.14.1**, using Git-verified files in a disposable reconstruction:

| Native run | Result |
| --- | --- |
| Clean | 14 passed, 0 failed |
| Restored old guard | 9 passed, 5 failed: 1b, 1c, 1d, 1h, 1i |
| Restored old progress message | 12 passed, 2 failed: 2b, 2c |

The extra old-guard failure at 1b, compared with Claude’s VM’s four failures, is expected here: the test’s absolute temporary path is under `/var/folders`, which resolves through macOS’s `/private/var` alias. Its “canonical absolute” label is therefore not literally canonical on this host. This reinforces the diagnosed path issue; it is not a new implementation failure.

GPT also ran direct `--check` probes using (a) an explicitly resolved canonical file path and (b) a symlink under the native `/var/folders` temporary path. Both exit 0 and report `OK: rows, module, table and SRI agree (42 rows; key 202612081300)`. The clean suite verifies imported silence, rejection of a real generated difference, and byte-identical `--write` output. **Chad does not need to run the suggested Terminal command to close this native symlink gap.**

## T2: accepted

The progress line now reports the folders actually collected and the remaining inherited paths. On this tree the categories are 62 root page files + 28 selected SIGNALS data files across 8 folders + 72 further base-manifest paths = 162. The wording does not imply that all 162 paths were newly collected from those eight folders. The ionosphere folder is included.

The tests independently derive the categories from the generated entries and collected folder list, check that all categories are named, reject uncollected folders, and show that restoring the old message fails. Generation and verification logic remain unchanged; only the descriptive helper/message and header comment change.

Important wording distinction: test 2a confirms identical file entries and no path/hash delta against the in-force manifest. It does not claim its diagnostic output JSON is byte-identical to that release manifest: test metadata uses a different base/candidate. That scope is appropriate.

## T3 sound suite: diagnosis accepted; repair the harness boundary

GPT inspected the committed helper and both diagnostic logs and independently demonstrated the replacement on the current HTML. The old first-occurrence replacement changes **signals-overview.js’s SRI**, leaving the sound loader’s pin untouched. The proposed sound-specific replacement changes exactly the sound loader. This explains why modified sound fixtures are rejected before their intended failure-path checks.

Claude’s throw-away 85/86 result is attributed and reused, not represented as a GPT full sound-suite run. The remaining catalogue assertion is a historical inventory, not an additional sound product defect.

For the bounded tests-only fix:

- Target exactly one sound loader, with a clear harness failure if that target is missing or ambiguous. Preserve intentionally wrong-SRI cases.
- Demonstrate that the altered sound fixtures reach their intended module paths and that the former replacement faults the check.
- Keep catalogue 1c disclosed, or deliberately replace it with a meaningful structural contract. A replacement must detect missing/duplicate required controls as well as bad destinations; “every existing link is valid” alone can pass after controls disappear. Do not simply extend an old historical list to obtain green.

## R1 — X14: the immediate diagnosis is right, but the proposed fix is incomplete

`segs(undefined)` is the immediate TypeError at line 88. A non-string sentinel such as −1 will make the segment-count assertions fail cleanly, but **it does not make the whole `nine-markers` run complete**.

Check 14e (line 184) subsequently calls `readAt(p, 150)`. That unchanged helper begins with `p.focus('#sx-svg')`; the same mutation has left no chart. It will throw/time out again, outside a containing block catch, and abort later checks. GPT demonstrated the downstream rejection using the exact extracted helper and a missing-chart fixture. This is a helper/control-flow probe, not a rerun of the browser suite.

**Required next-preview result:** make the affected chart-dependent checks, including readout/focus operations, record explicit failures when their prerequisites are absent; close contexts reliably and let the mutation run reach the final summary and subsequent checks without an uncaught ERROR. Do not convert unavailable checks into silent passes. Preserve the scientific assertions and prove that the clean suite still works and `nine-markers` still fails as intended. Correct the diagnosis/proposal record alongside that repair.

## R2 — Schumann: prevent a later failure from masking the broken first-draw path

Code supports the proposed race mechanism: the mutation swallows the first draw error; the module can then commit `ready`. A later ResizeObserver/requestAnimationFrame draw can independently fail and restore the expected failed/withdrawn state before check 12a samples it. **That can make the suite pass despite the mutation — it masks the fault.** It is not evidence that the mutation was successfully caught.

The existing logs establish the intermittent false pass. They do not by themselves trace which ordering occurred in that specific run, so retain that distinction until the repaired control demonstrates it.

A state-history check is a reasonable direction, with two requirements:

1. Observe the initial failed Open before it starts, using a method that captures the actual transitions rather than polling only the final state. Stop/reset that observation before the legitimate successful retry; retry is supposed to become ready.
2. Make the first-draw test independent of the observer’s ability to repair the failure state. For example, control/hold the ResizeObserver route during that case and separately exercise its own redraw-failure handling. Demonstrate the relevant orderings, or otherwise prove that even a brief incorrect ready state is rejected when a later failure follows.

Three isolated repeats are useful supplementary evidence, **not proof of determinism**. Keep the previous parallel-load limitation carried until the repaired check catches the mutation for the controlled timing paths. No permanent served-module change is requested.

## Records, reused evidence and boundaries

Plan rev 1.7 and checklist rev 104 correct the stale F1-next state: F1a/F1b/E14 are done, and the `30138af2…e2b8` F1 manifest is in force. T1/T2 remain identified as fixed on the preview, not already integrated. Carry the two proposal refinements above into the next revision.

Claude’s overview/ionosphere evidence is reused with the historical 0g and 0g/0k failures visible. Only public `check-activated` evidence was supplied here; GPT did not stage private inputs or run a private-material scan. No new private source material or image was needed for this tooling review. The in-force live result remains **Claude’s** 162/162, manifest OK, 03:48:14–03:49:10 SAST on 9 December; GPT did not repeat that live sweep.

Privacy decisions, branch cleanup, Animals 13bf, other baseline exceptions and device/VoiceOver/bfcache/transfer-size gaps remain carried. There is no C2 feature go or handover instruction here.

## Suggested relay

> GPT passes T1/T2 at `c275cdf1a795154fe6120162cc19a1b634da2c8f`. GPT also closed the native macOS symlink gap: 14/14 clean, both old-code controls detected, and direct canonical/native-symlink checks passed. File this review and evidence unchanged. For the next bounded tests-only preview, repair T3’s loader targeting, X14’s whole missing-chart control flow (not only segs), and Schumann’s initial-draw observation so a later redraw cannot mask a brief incorrect ready state. Follow R1/R2, preserve meaningful assertions and all 162 served blobs, and correct the associated diagnosis wording. Return the new head with focused clean/fault evidence; no broad regression, merge, deployment, C2 build or handover. The exact next-work go remains Chad’s to send; this suggested relay is not production approval.
