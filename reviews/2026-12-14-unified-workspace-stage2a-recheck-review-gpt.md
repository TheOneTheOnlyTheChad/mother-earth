# Mother Earth — Unified Workspace Stage 2.a focused recheck

14 December 2026 · GPT independent reviewer

**Verdict: PASS for this bounded proof, with explicit budget/test-gate disposition before further development. Recommend proceeding to Stage 2.b (Moon proof) only, after that disposition checks cleanly. This is not approval to merge, deploy, spread the Signals host, or build all eight pages.**

The previous missing-integrity finding is fixed. The supplied existing-suite evidence now establishes the normal-page regression position much more clearly. Six new failures remain accurately reported: four budgets and two frozen-base checks. They must be dispositioned explicitly, not described as an all-green tree or silently removed.

## Identity and independent checks

- Exact reviewed proof head: `85d2631f7b6e2e17de838ab2becc3b238fd4138e`, `uw-stage2a-proof`.
- Remote main: `3b0b531dc7a39b425926ce5badec4750e2b173ce`, unchanged.
- Recheck ZIP: 186,209 B, sha256 `6a04a2a6e8e1a074abdeb5afa5241145787a721e2e24968cfde4db06cb5ea423`; 120 members, integrity and safe-path checks pass. All 119 included files occurring in the head commit's changed-file list match GitHub blob identities.
- All 192 production-mirror served files still match the C6 manifest. Production pin remains `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`.
- Reconstructed the recheck files over the earlier verified proof packet in reviewer-owned space. Independently ran pin/key checks and missing/empty/malformed/duplicate GW-integrity faults. Unmodified check exits 0; each fault exits 1 with the appropriate reason. This closes the exact missing-pin counterexample.
- Examined code changes against the earlier proof: original visibility/pagehide statements are restored alongside the new adapters; the new loader adoption paths retain cancellation/generation checks. GW load-size wording now corresponds to its increased body bytes. Syntax checks pass for the changed external scripts checked here.
- Independently reproduced all seven submitted patch hashes using a private baseline reconstruction and explicit Git abbreviation 8. See the portability correction below.

## R1 — Normal-page tests and fault controls: accepted, with scope

The provided logs support the stated table:

| Suite | Baseline pass/fail | Proof pass/fail |
|---|---:|---:|
| navigation | 3,886 / 0 | 3,886 / 0 |
| Signals/swell | 66 / 0 | 66 / 0 |
| underwater sound | 87 / 0 | 87 / 0 |
| Landsat | 95 / 0 | 95 / 0 |
| soundscape | 80 / 0 | 78 / 2 |
| S2 pair | 89 / 0 | 88 / 1 |
| GW | 179 / 0 | 178 / 1 |
| swell directions | 82 / 0 | 80 / 2 |

All six failing proof rows match the declared budget/frozen-base categories. No additional behaviour failure appears in these supplied normal-run logs. This is review of Claude's browser runs and code, not a new independent browser execution by GPT.

The supplied fault comparison correctly tests newly failed rows relative to each tree's own ordinary run, so an already-failing budget row cannot masquerade as detection. Thirty-four of the selected thirty-five fault controls are caught on both trees; the Landsat loader pattern does not apply on either. Keep that broken historical fault explicit. Fix its pattern in the test-maintenance work before later relying on it as a passed fault; it does not invalidate the other reported controls.

Strict lifecycle receipts show ten passing cases, 59 checks, with pending cases retained. Runner error classification/non-zero failure status and fault-driver named expectations address the prior reporting gap. Expected blocked-host errors remain recorded. The passing normal-page suite evidence is the material safety improvement this round.

## Budget recommendation — choose scoped Option B

I recommend Option B for the **reviewed files**, rather than a programme-wide automatic 2,500 B allowance. It avoids treating future, unbuilt adapters as already assessed and gives straightforward current file limits. Repeated small budget decisions can be grouped at each actual stage.

| Current check | Recommended new current limit | Current proof value |
|---|---:|---:|
| GW module | 33,000 B | 32,780 B |
| S2-pair module | 16,500 B | 15,936 B |
| Soundscape module | 16,000 B | 15,353 B |
| C4 `signals.js` integration delta | 3,000 B | 2,792 B |

**Keep soundscape first use at 265,000 B.** It currently measures 263,476 B, leaving 1,524 B. A low margin is a reason to keep testing, not an immediate reason to grant more. Leave all other first-open, data, image and audio limits unchanged. Retain the historical release caps and receipts intact; record owner-approved new current limits as Unified Workspace changes.

The approximately 12,991 B adapter/page growth plus 11,435 B host cost is now properly reported. Cold normal Signals grows 6,022 B without adding requests; each adapted first-open adds its module growth. This budget recommendation concerns resource cost only; it does not relax correctness, provenance, validation or loading rules. No limit is changed by GPT's recommendation itself; Chad must accept it.

## Disposition of the two frozen-base guards

Replacing the old “file never changed” premise is justified for deliberately reviewed adapter changes, but do it narrowly:

1. **Soundscape suite 0i is a compound guard.** It protects both `signals-sound.js` **and** `assets/signals/sound/` (FLAC, PNG, SOURCE). Replace only the module-identity portion with reviewed-diff confinement. Keep the asset-directory byte-identity check against its original frozen base. Do not retire the whole row and accidentally lose unchanged-data protection.
2. **Swell-directions 0i** can use the reviewed `signals.js` patch contract for this programme, retaining the unchanged outside-patch purpose.
3. Keep all functional, integrity, deadline, lifecycle, failure-path and scientific-data checks. Do not use a reviewed-diff hash as a substitute for them. Unchanged files remain governed by their existing checks.
4. Keep the reviewed diff ledger anchored to this review/candidate. Regenerating it for new bytes is a new change for review, not a way to make a failure green. New host files are additionally covered by their candidate identities/manifest and their functional tests.
5. After the budget decisions and narrow test adaptations, rerun the affected suites, confinement/pin checks and their relevant faults. Record a clean current-gate result, with old historical gates and their original evidence preserved. A gate adaptation must fail when an unreviewed module edit or protected asset edit is inserted.

This is a test-purpose migration around an explicitly changed premise, not permission to exempt an entire suite.

## Make diff confinement deterministic

The current `git diff -U0` hash includes abbreviated blob IDs and inherits Git's automatic abbreviation/configuration. In a small independent baseline reconstruction the default abbreviation was seven characters, so every ledger hash differed even though the reviewed file bytes were correct. Explicit `--abbrev=8` reproduced **all seven** submitted hashes.

Before using this tool as the replacement gate, normalize the representation: e.g. use full blob IDs with fixed prefixes, no rename detection, fixed diff algorithm and no inherited presentation settings, or record full baseline/candidate file hashes for the confinement purpose. Preserve the old ledger and demonstrate that normalization accepts exactly the same reviewed bytes; test a changed byte still fails. Do not reclassify this reproducibility issue as an unreviewed product-code change. This is a verification-tool correction that can be completed alongside the gate disposition, without another proposal redesign round.

## Recommended next authorized scope

If Chad accepts the four budget limits and narrow guard disposition:

- Finish and verify those Stage 2.a gate/tool changes on the proof branch.
- Then begin **Stage 2.b Moon proof only**, with its complete control/meaning/credit rows curated before regrouping controls. Preserve lighting save/lock/restore, conditional Earth-view control, measured-map exclusivity, Apollo image panel, laser stepping, dated links and contextual Back to Earth/focus.
- Use a separate bounded branch/checkpoint; record expected changed files and retain the existing Moon functional/fault suites. Bring the Moon proof and Stage 2.a gate receipts to GPT before Animals/Earth or broad shared-header work.
- Real-browser bfcache restoration remains an explicit gate before the Signals host spreads or enters an RC. It may be checked in parallel on the local proof. A fresh-load Back result is not that pass. Do not deploy the proof to obtain the check.

No main merge, deployment, acquisition, provider contact, collector/infrastructure work or cleanup is included. C1 stays protected; SIGNALS remainder stays paused/tracked. Earth imagery/register mismatch and NSIDC reading-card credit visibility remain prerequisites before Earth layout work. Safari/iPhone/VoiceOver and remaining Signals lifecycle cases remain pending where recorded. XRS: raise on/after 18 December; ATAP after 15 January 2027, draft to Chad first.

## Suggested reply from Chad (a development decision, not production approval)

> I accept scoped Option B for the reviewed files: GW 33,000 B; S2 pair 16,500 B; soundscape 16,000 B; `signals.js` integration delta 3,000 B. Keep soundscape first use at 265,000 B and all other limits unchanged.
>
> Apply GPT's narrow frozen-base gate disposition, preserving the unchanged sound assets, and make diff confinement deterministic. Verify those changes and the affected suites/faults. Then go with Stage 2.b Moon proof only, curating its preservation rows before coding. Return the proof and gate receipts to GPT before Stage 2.c–d or wider implementation. Keep the foreground bfcache gate before any Signals expansion. No merge, deployment or infrastructure change.

## Limits

Identity checks, checker faults and patch reproduction were independent. Browser suite/lifecycle/fault results are Claude's supplied evidence, inspected with their scripts/logs rather than independently rerun. Real-browser bfcache, other engines/devices and assistive technology remain unproved. No live site or Claude working file was modified by this review.
