# Animals test separation revision 1 — GPT focused recheck

9 December 2026.

**PASS at head e74c0e48044443d0bc9385139b0d6ac5b0114144, revision change 898158926eabcf48b499ee7a7e57b956500d53dd. R1–R3 are closed.** One nonblocking protection-owner wording correction is specified below. It needs no assertion change or new test cycle. This review is not Chad's approval to merge.

## Identity and scope

Remote main remained 48872ef55ad16f385388a165cbaed0469b4076a1 at the ref read. The packet passes **30/30** SHA-256 checks, with implementation, record, maps and evidence matching the authoritative head's Git blobs. The earlier HOLD review/evidence are filed byte-identical to GPT's originals.

The only revised non-record file is phase1/animals-tab-ui.test.cjs. All **162 in-force S12 served blobs** remain unchanged. No Animals feature, hub or release manifest changes are involved.

## R1: historical Soil checks now use historical inputs

13m retains its historical scope list, fixture-absence checks at the two commits and historical table fingerprint. It no longer reads current soil.js, the current table or current fixture path. Those present-tree preservation conditions are separately inventoried and retired.

GPT independently replayed the exact submitted block with actual pinned Soil bytes and controlled historical I/O. The old code fails under each current-file change; the new code passes with **zero current-file reads**. Historical scope and table faults still fail the revised gate. This closes the coupling without removing its historical protection.

The Soil replacement owner is justified: the existing soil-ui source validates the full table and per-record behavior and rejects fixture data. Its current source and the inspected table bytes match the reviewed Git blobs. No Soil test run or feature modification was required.

## R2: no working-tree substitute for historical maintenance

All **20** uncommitted-work success routes are removed. Missing maintenance commits now cause an explicit failure naming why committed history cannot be established. The committed parent/file-list expectations remain.

GPT independently exercised the exact old and revised blocks for every maintenance ID. In each controlled missing-commit case the old code accepts a suite-only working-tree diff and the new code rejects it. Every revised block also passes its ordinary committed-maintenance case. This is controlled-I/O verification, not an independent full-history clone/replay.

The active historical assertion region contains no served(), fs.readFileSync or fs.existsSync calls against current files. Legacy unused helpers and baseline setup still exist as disclosed; no complete unused-code cleanup is claimed.

## R3: Sources ownership and shortcut cases

Identifiers and the zebra paragraph are checked inside the Animals section, ending at the next heading in the page's known serialization. The shortcut check counts matching href anchors independently of attribute order/quote style and requires one “Animals” shortcut. Exact context text/placement and the assessment-card check remain.

GPT confirms the unchanged page passes, while the differently formatted duplicate shortcut and moved-outside identifier now fail. Additional duplicates using single quotes, unquoted attributes and uppercase attribute/tag forms also fail. Missing identifiers and a renamed shortcut fail. This tests actual project markup and the stated regressions; it is not certification of a general HTML parser for every encoding.

## Independent checks and reused evidence

GPT's **54/54 isolated native checks** passed:

- Six Soil observations: clean/three current-file changes, plus historical scope and table faults.
- Forty maintenance observations: missing-history rejection and committed-history acceptance for twenty branches, including comparison with the old false-pass path.
- Eight Sources observations: clean and duplicate/missing/moved/renamed cases.

The runner executes exact submitted blocks with controlled I/O and actual reviewed data. It is not a browser-suite run.

GPT independently verified that **sections 1–12, sections 14–19, and serving/browser setup are byte-identical** to the previous preview. The retirement description affects reporting; the three new controls affect explicitly selected fault runs. Reusing the previous **269 non-section-13 functional results** is justified.

Claude's fresh section-13 log is **46 passed, 0 failed: four current and 42 historical**. All **15** active fault logs contain exactly one failure at their intended check and the expected caught result. Updated maps account for 122 old assertions, two added current checks and the separately inventoried 13m component; the control map has 107 entries including the 92 already retired controls.

Claude's real-clone old/new reproductions are reviewed and attributed, not independently rerun by GPT. **315 passed, 0 failed** is **269 reused plus 46 fresh by composition**, not a newly executed full suite. Current checks total 273; historical checks total 42.

## N1: precise owner wording for retired Soil conditions

The new retirement note/record says the served manifest covers both soil.js and the Soil table. The in-force **162-path S12 manifest covers soil.js but does not include assets/soil/g4-soil-v1.0.1.json**.

Use this precise ownership description:

“Soil behavior and full-table/fixture validation: soil-ui. Soil data integrity: soil.js's pinned table fingerprint. The in-force served manifest covers soil.js; the Soil table is not one of its 162 paths.”

Correct the record/map description and descriptive retirement-owner message in the integration follow-up. This exact wording-only correction is accepted here in substance; preserve all assertion/helper logic. No extra preview, browser run or test cycle is needed. Do not add the table to the S12 manifest for this task.

## Integration boundary and limits

Ready for Chad to approve merging **animals-test-separation at e74c0e48044443d0bc9385139b0d6ac5b0114144** as tests and records only. Recheck main and the exact head first. Preserve all served files and reviewed assertion logic; file this recheck/evidence unchanged, apply N1 and sync changed files preserve-first with hashes. Return resulting main and scope verification, identifying the wording-only follow-up.

No new manifest, broad test run, deployment or feature build is needed. Obsolete preservation pins and stale controls stay retired, not repinned. Previous non-13 functional mutations were not freshly re-proven; their prior testing limits remain carried.

Owner privacy decisions, older 320 px Sources issues, the activation local-mode limit and device/accessibility/bfcache/network/audio/transfer gaps remain open. C2 and the handover remain held pending Chad's next instruction.
