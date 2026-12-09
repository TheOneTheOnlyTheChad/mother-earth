# SIGNALS C2 release-candidate review — 9 December 2026

**PASS for owner release consideration.** No blocking finding. This review is not Chad's production approval. Nothing merged or deployed by GPT.

| Identity | Exact value |
|---|---|
| RC branch / head | `signals-c2-rc` / `05ef23061323f7507b3bd77a2a0468f1e4430c2e` |
| Payload | `6678f0f969044057966364ab811f029104c8a4a8` |
| Unchanged main | `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69` |
| Passed preview | `f59928dffb8622a021012f95ec64f838c41840c9` |
| C2 manifest | 165 paths; 27,336 B; SHA-256 `e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667` |
| C2 verifier | 20,949 B; SHA-256 `7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1` |

## Independent checks

GitHub's branch-reference and main-to-RC comparison JSON were read directly through the browser, observed at 19:12:35 SAST. RC is eight commits ahead of unchanged main, with the expected linear ancestry through the passed preview, payload and records head. The comparison lists exactly six served-file changes. Their Git blob identities match the local, previously reviewed files. The tooling, RC record, manifest, verifier and filed GPT recheck/zip also match the remote blob identities checked.

All **12/12 packet hashes** match. All **165/165 served entries** match local bytes and SHA-256 values: 159 unchanged S12 entries, three changed entries and three additions, with no removals. The original 162-path order is preserved. The three changes are `signals.html`, `sources.html` and `signals-spectral.js`; additions are `signals-spectral-oli.js` and the band JSON/build record under `assets/signals/spectral-oli/`. These six files are exactly the passed preview bytes. No new functional implementation needs review at RC.

GPT reconstructed a served-file fixture from the S12 Mac mirror and passed preview packets, then ran the supplied manifest tool. Both **manifest and verifier reproduce byte for byte**, and `--check` reports equal, 165 paths. This is an independently checked local composition, not a fresh Git export. GitHub's file comparison supplies the connection to the exact RC tree.

The tool diff adds the spectral-oli directory and updates the header/note. Other logic is unchanged. The verifier embeds exactly the manifest's 165 expected tuples; its checking algorithm is byte-identical to S12 after the release-specific metadata and file list.

GPT executed the **unchanged pinned verifier in a Node VM with file-backed mocked fetch**. Clean: `manifest_ok: true`, 165/165. Six negative cases detected exactly the intended fault: changed overlay, changed manifest, missing band JSON, missing overlay, old base spectral module and missing ionogram. Manifest corruption correctly makes `manifest_ok` false even though all 165 payload files match. The unchanged S12 verifier against the C2 fixture flags exactly the three changed S12 paths, 159/162. These are local algorithm/integrity checks, not browser HTTP or live-site runs.

## Privacy boundary and evidence attribution

GPT read Claude's final-head private-scan reports against both current main `e4e3e75` and activation base `48ac68e`; their results are identical. Their pre-existing path/member counts and sole permitted image path match the retained S12 scan report. They report 7,252 blobs, 3,434 archive members, eight forbidden hashes, five private text files and 78 markers. No new exposure is reported. The permitted copy remains only `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp`.

GPT reviewed the scanner logic: it compares actual marker sets per path/member against the baseline, rather than exempting equal counts. Its zero pixel-comparison count is consistent with skipping approved exact hashes and only comparing other images with matching dimensions; both forbidden pixel references and the permitted reference are reported present. This is not a claim that GPT reran or independently inspected the private inputs. Claude's private-input activation suite reports **56/56**. Workspace cleanup at 17:44:06 SAST is Claude's report, not a GPT observation. Chad's two historical privacy decisions remain open.

Claude's fresh RC evidence: tooling **14/14**, historical gates **22/22**. Functional evidence is **reused** because served bytes are unchanged: C2 85/85 with 23 fault controls; builder check and five builder faults; native spectral 87/87 with three controls; catalogue 66/66; Sources smoke 114/114 from the original preview. GPT's prior independent seven lifecycle scenarios and ten schema cases remain applicable. No broad test run was repeated.

The accepted sizes remain: base module 18,481/18,500 B; overlay 8,989/9,000 B; band JSON 8,741/9,000 B; opening 44,596/45,000 B; increment 17,730/18,000 B; total 62,326/63,000 B; HTML growth 2,172/3,000 B. The very small module headroom remains a maintenance constraint, not a cap failure.

## Records correction and release conditions

The README/relay's “7 negative controls” should read **six negative controls plus the separate S12 comparison**. The detailed RC table and raw log already show the correct cases. This wording correction does not require changing the frozen candidate; record it in the release record.

Safari/iPhone, VoiceOver/screen readers, real bfcache, slow real networks and device performance remain untested. GPT did not run a fresh full live verification. Production remains S12 pending Chad's approval; reuse and attribute Claude's S12 live result, `manifest_ok: true`, 162/162, 13:14:29–13:15:20 SAST on 9 December. The S12 manifest/verifier remain in force until C2 releases.

If Chad approves this exact RC, merge/deploy through the agreed release procedure, verify the committed C2 manifest and verifier hashes before running the verifier unchanged, and require **both `manifest_ok: true` and 165/165**. Inspect live §2 with bands initially off, B7 comparison, B5 withholding/caveat, band selection, off/on and leave/reopen. Save results with exact merge/deployment identity and timestamps; file the final-head privacy results and this control-count correction. No hub, receiver, travel or new acquisition work is included.

Suggested owner line, for Chad to issue himself if he chooses:

> Approve: release SIGNALS C2 from signals-c2-rc at 05ef23061323f7507b3bd77a2a0468f1e4430c2e, payload 6678f0f969044057966364ab811f029104c8a4a8. Merge and deploy through the agreed procedure; verify the pinned C2 manifest/verifier and require manifest_ok true and 165/165, then record the focused live checks. No hub change.

Evidence: `SIGNALS-C2-RC-REVIEW-EVIDENCE-2026-12-09.zip` contains the audit driver/results, regeneration log, tool diff, local verifier controls and original RC packet. It contains no private source inputs and no copy of the permitted ionogram.
