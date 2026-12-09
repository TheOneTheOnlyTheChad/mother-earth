# Animals test separation — GPT focused review

9 December 2026.

**HOLD for one focused revision at head `98dc0e511fab9d8aa5e3c5abc1d500f4ac784137`, change `0c5b3b259d40d9c00eec7b56e82736fc25e43132`.** Three implementation findings below prevent accepting the claimed current/historical separation. No merge approval is recommended yet. These are test fixes; no served change or feature build is needed.

## Verified scope and preserved work

Remote main was `48872ef55ad16f385388a165cbaed0469b4076a1` at the ref read. The packet passes **28/28** SHA-256 checks; supplied implementation, record, maps and logs match the authoritative head's Git blobs. The change touches one test file, and the preview head adds only records. All **162 in-force S12 served blobs** equal base main.

GPT independently compared the functional section bodies: **sections 1–12 and 14–19 are byte-identical**. The map accounts for all 122 original section-13 results plus the two new assertions: 78 retired (43 old failures, 35 passes), 42 labelled historical, two existing current checks and two new current checks. The control map accounts for 104: two kept, ten retargeted, 92 retired. These counts reconcile. The failures below concern what some checks actually read, not the arithmetic.

The retirement of obsolete cross-feature byte pins is consistent with the authorized direction; the changed shortcut adjacency is disclosed. The seven-page Animals-link check and the assessment-card check remaining outside the old baseline-availability chain are useful parts to preserve. Do not restore the retired blanket preservation scheme.

## R1 — 13m is still a current-file pin labelled historical

**Location:** `phase1/animals-tab-ui.test.cjs`, 13m block at approximately lines 1054–1063; HIST_13 and the assertion map.

The retained 13m does more than compare SOIL_PARENT and SOIL_MAIN. It still:

- checks the CURRENT ROOT for the retired fixture;
- reads the CURRENT soil table and compares its hash to the old pin;
- compares CURRENT `served('soil.js')` with SOIL_MAIN's module.

Those conditions are counted as historical even though a current Soil change changes their result. Thus the very cross-workstream coupling this task is meant to remove remains. “42 historical, unchanged; commit-to-commit only” is not an accurate description.

**Independent reproduction:** executing the exact submitted 13m block with fixed historical inputs and actual pinned soil bytes passes clean. Changing only the current soil.js, changing only the current table, or adding only the current fixture makes that “historical” assertion fail. No historical input changes.

**Required repair:** split 13m's responsibilities. Its historical part must examine only its historical commits. Inventory its present-tree conditions separately: either keep justified current checks explicitly classified as current, or retire the old cross-feature preservation conditions with their concrete reason/owner, consistently with the rest of this separation. Do not merely label the whole mixed check historical. Update the map, owners and counts accordingly.

**Focused proof:** current Soil-file changes must not change the historical scope result. If a separate current check is deliberately retained, its failure must be reported as current. Historical scope faults must still fail the historical check.

## R2 — twenty historical maintenance gates retain a working-tree success fallback

**Location:** maintenance assertions 13n through 13bh. First example: 13n, approximately lines 1064–1070. There are **20** `info = { uncommitted: cur }` fallback branches.

When the historical maintenance commit is not found, each legacy branch can substitute `git diff <old baseline>` against the current working tree. If only this suite differs, it can report a historical pass despite never establishing the historical maintenance commit. This was an old pre-commit development route, not a committed historical proof.

**Independent reproduction:** the exact submitted 13n block passes when the historical log returns no maintenance commit and the working-tree diff reports only `phase1/animals-tab-ui.test.cjs`; its result carries `{uncommitted: ...}`. This is a controlled-I/O probe, not a claim that normal full-history HEAD currently follows that branch.

The supplied depth-one test is useful but only exercises the outer missing-BASE_MAIN path. It does not prove failure when a base is available but the required maintenance history cannot be established.

**Required repair:** remove the working-tree success routes from the historical mode, or replace them with committed-only resolution. If the required historical maintenance commit cannot be established, fail clearly; an uncommitted current change must not certify a historical event. Preserve the actual committed comparisons and their expectations.

**Focused proof:** exercise the missing-maintenance case while making a current suite-only diff available. It must fail, not pass or skip. Verify the normal committed cases still pass. No broad mutation pack is required.

## R3 — 13c2 does not enforce its advertised shortcut/source scope

**Location:** new 13c2, approximately lines 1337–1340.

- The shortcut count matches only the exact literal `<a href="#animals">Animals</a>`. A second link with the same href but another attribute is ignored, so two actual shortcuts can pass “exactly one”.
- All six source identifiers and “Low-use class” are searched across the ENTIRE Sources page. Removing an identifier from Animals and leaving it elsewhere still passes the Animals Sources assertion.
- The section regex is only an existence check extending as far as Search; it does not scope those identifier checks to the actual Animals section.

**Independent reproduction:** the exact submitted 13c2 passes on the reviewed page, still passes after appending a differently formatted duplicate #animals anchor, and still passes after removing one DOI everywhere in Animals but placing it in an unrelated part of the page. Removing that DOI everywhere makes it fail, confirming the scope of the blind spot.

**Required repair:** count actual #animals href anchors independently of attribute layout, while preserving the required shortcut wording. Extract the actual Animals section using its heading boundary and check its source identifiers/Low-use statement there. Keep the exact zebra-context text and placement checks and the assessment-card check intact. This does not call for rewriting served HTML or broadening the Animals feature.

**Focused proof:** a differently formatted duplicate shortcut must fail 13c2; an Animals source identifier absent there but present elsewhere must fail 13c2; the unchanged page must pass. Keep existing context-edit/drop/move and assessment controls effective.

## Evidence and limits

GPT ran nine controlled native observations from the exact assertion blocks. They reproduce the three issues above using actual pinned soil data and the reviewed Sources page, with controlled I/O for historical availability. The runner and results are included. GPT did not run the five-minute full browser suite, stage private inputs, clone full history or run a production verifier.

Claude's committed evidence is reviewed and attributed: full suite **315/0**, reported current **273/0** and historical **42/0**; section 13 **46/0**; 12 retained/retargeted controls caught at their stated assertions; 92 retired controls refused; shallow clone leaves the four current checks active and reports one historical failure. The “historical” classification is subject to R1/R2, so those green totals do not close this separation yet.

The old two named stale controls were correctly disclosed as no longer applying, and their explicit retirement is accepted in principle. The existing non-13 functional controls were not rerun and remain unchanged; do not imply newly established coverage of them.

## Revision boundary

Return one revised tests-only preview addressing R1–R3, with updated component-level mapping/counts and focused failure proofs. Keep the existing served bytes unchanged. Reuse the unchanged 269 non-13 functional results after verifying their code/harness remains unchanged; section 13 and its relevant controls are the necessary recheck. Another full five-minute suite is justified only if the revision changes shared setup, serving or non-13 paths. Warn Chad before any long run.

No merge, deployment, new manifest, C2, feature expansion or handover. Keep the owner privacy decisions, older 320 px Sources issue, activation local-mode limit and device/accessibility/bfcache/network/audio/transfer limits carried.
