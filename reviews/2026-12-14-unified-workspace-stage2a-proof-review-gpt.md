# Mother Earth — Unified Workspace Stage 2.a proof review

14 December 2026 · GPT independent reviewer

**Verdict: useful functional proof; REVISE before Stage 2.b–d or wider implementation. No merge or deployment.** The code addresses real show/hide failure paths and stays within the expected served-file scope. Two verification items remain: normal-page regression evidence/budget accounting, and a demonstrated missing-integrity blind spot in the new checker. Neither is evidence that the live site has broken; production has not changed.

## Exact identity and independent checks

- Proof head: `2292477a1b6b538325d8d1c2ae18e7ffcc44ac19`, `uw-stage2a-proof`.
- Remote main: `3b0b531dc7a39b425926ce5badec4750e2b173ce`, unchanged.
- Mac packet ZIP: 378,697 B, sha256 `d7fe2b745f89010ef049b4148b9c18bff828958df4e4b470fb054fa80c40e683`. All 46 members pass ZIP integrity/path checks. All 44 included files appearing in the head commit's changed-file list match GitHub blob identities.
- All 192 served files in the production Mac mirror still match the in-force C6 manifest `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`.
- Composing the proof packet's changed files with those verified unchanged mirror files independently reproduces all 194 proof-manifest file hashes and sizes. This verifies the supplied manifest/composition, not a live deployment. Diff: exactly two additions, seven changes, no removals.
- Changed external JavaScript files pass Node syntax checks; all 22 inline script blocks parse. Builder-data blocks in Landsat, S2 pair, GW and soundscape are byte-identical to baseline. These are bounded checks, not a scientific rerun.
- `stamp.mjs --check` and `keys-check.mjs` independently pass on the supplied proof files. The submitted module and host pins match their bytes.

## What this proof establishes

Code review supports the main approach: dependencies are paused first, host and loader generations are separated, ready audio pauses, pending GW jobs are cancelled, and zero-size redraws are deferred. LRU eviction counts subjects and preserves the active subject. The proof gate loads the host only for `?uw=proof`.

The supplied receipts contain 49 passing checks across ten lifecycle cases in each of two runs. Baseline probes demonstrate late hidden GW playback and sound zero-size withdrawal. Preservation fault receipts distinguish missing visibility, disabled state and wrong action. These are meaningful tests of the intended risks, not just screenshots. Modal-sheet tests cover focus, inert background, reachability and 320/390 px text stress. I reviewed their code and receipts; I did not independently rerun those browser suites.

Important qualification: **without the proof query, the host is absent, but the branch still serves changed loaders and modules.** “Same seven requests” is not proof of unchanged behaviour. Those code changes are part of the proposed future candidate and need normal-mode regression evidence.

The scientific observations and pinned data have not been intentionally retuned. There is no reason from this review to roll back the unchanged production site. There is also no basis for promising a large interface migration cannot regress; the staged tests and separate release approval are how we control that risk.

## R1 — Supply the affected normal-page regressions and account for size growth

Before extending the implementation, run the established normal-page suites on this exact proof tree, **without `?uw=proof`**:

- `phase1/signals-nav.test.cjs`
- `phase1/signals-ui.test.cjs`
- `phase1/signals-sound-ui.test.cjs`
- `phase1/signals-soundscape-ui.test.cjs`
- `phase1/signals-landsat-ui.test.cjs`
- `phase1/signals-s2pair-ui.test.cjs`
- `phase1/signals-gw-ui.test.cjs`
- `phase1/signals-swelldir-ui.test.cjs`

These are browser/runtime suites over committed assets, distinct from `test_build_*` scientific builders that require raw inputs, h5py/rasterio/soundfile. A missing builder dependency does not establish that these UI suites are unavailable. If a runtime dependency is genuinely missing, record the exact dependency and use the existing suitable test environment; do not skip the normal behaviour checks on that basis.

Run the unmodified baseline for any failure before calling it pre-existing. Preserve each assertion's purpose. If a fixture/string match needs adapting because code was refactored, document that bounded adaptation and show the corresponding fault still fails. Do not silently weaken current functional checks or freeze new failures as historical.

**Measured current module sizes:**

| Module | Released bytes | Proof bytes | Recorded module cap in existing UI suite |
|---|---:|---:|---:|
| soundscape | 14,964 | 15,323 | 15,000 |
| S2 pair | 14,986 | 15,936 | 15,000 |
| GW | 30,456 | 32,732 | 30,500 |

These proof modules exceed their recorded caps by 323, 936 and 2,232 B respectively. This is understandable adapter growth, not evidence of scientific damage. It is also missing from the “host adds 11.4 KB” budget summary. Report adapter growth and first-open impact alongside host cost. State whether the new programme requires revised current budgets and recommend the values for Chad; retain the old release evidence unchanged. No budget increase is approved by this review, and no historical gate change is implied. Budget disposition can be explicit and proportionate; there is no need to redesign the host merely to hide the accounting.

The supplied normal-mode presence test checks 31 controls/96 statements, and expressly accepts 12 statements in hidden alternate views. It is useful supplementary evidence, not a replacement for these established suites or their failure paths.

**Harness reporting:** `stage2a.cjs` records console/page errors but derives pass only from its check rows, and exits zero even when a test row fails. Make the runner/driver fail a normal run when any required check fails; classify expected blocked-external-resource errors separately from unexpected page errors. T12's eight ERR_FAILED entries are consistent with blocked external calls, but should not disappear under a blanket pass. Fault-run drivers must assert the expected named failure, rather than interpreting process success alone as a successful fault check.

## R2 — Make absent integrity a failure, not a plain-reference exception

Independent fault performed on **reviewer-owned copies only**:

1. Remove the `s.integrity='…'` assignment from the GW loader, keeping its source and key.
2. Run the submitted `phase1/uw/stamp.mjs --check`.
3. It exits **0**, prints “note signals-gw.js: no SRI on this reference (plain tag, as on the baseline)”, then reports OK.

This is a real checker blind spot. The submitted candidate has the right pin; the issue is that the tool accepts deleting it. `keys-check` checks consumer keys, not integrity, so it does not close the gap.

Record which references require SRI and which intentionally do not. For this proof, `signals.js` is the existing plain-script exception; the five changed lazy modules and two new host assets require their pins. Check exact expected consumer counts and refuse a missing/duplicate/malformed integrity assignment, not just a present-but-wrong hash. Add named negative controls for removed and empty integrity; keep the existing one-byte mismatch and key-reuse checks. Confirm browser refusal for tampered code remains in place.

Retain the inner-before-outer OLI policy, but do not touch OLI for this fix; it is outside the proof.

## Carried limits and next checkpoint

- Real bfcache restoration was not exercised. The submitted host has a `pageshow.persisted` path, but that code path is not proved merely by a fresh-load Back navigation. Arrange the foreground real-browser check before calling that risk closed; it remains a gate before the Signals host spreads or enters a release candidate. No synthetic lifecycle-event substitute.
- §5 6× work and C5/C6 Close versus hide remain pending, correctly. Safari/iPhone/VoiceOver remain pending. Memory measurements cover only the proof subset and JS heap; canvas/media backing memory is excluded. Keep those qualifications.
- The existing whole-day hashchange close is accurately disclosed. Do not promise every ready secondary viewer returns without a reload when that legacy handler closes it.
- The original missing UX review is not a blocker. C1 remains protected. SIGNALS remainder stays paused/tracked. NOAA-20/21 register mismatch and NSIDC card visibility must be resolved/qualified before Earth layout work. XRS: raise on/after 18 December; ATAP after 15 January 2027, draft first.

Return a focused proof recheck with the missing-integrity fix/faults, affected normal-page suite receipts, and explicit budget recommendations. Repeat the new lifecycle suite only as justified by code changes. No need to re-run unrelated pages or reacquire science data. Stage 2.b–d and wider implementation remain held until GPT's recheck and Chad's separate go.

## Review scope

Read the host, all six changed external script diffs against the released Mac mirror, affected inline loaders/proof gate, the pin tools, preservation/lifecycle/sheet harnesses, supplied results and limits. Independently checked exact commit/main, packet identities, baseline hashes, composed proof manifest, syntax, current pins/keys, module sizes and the missing-integrity negative control. No independent browser pass, full regression, live proof deployment or scientific processing is claimed. No Claude working file or production resource was modified.
