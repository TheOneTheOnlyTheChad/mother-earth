# SIGNALS C6 final release-candidate review — 13 December 2026

**PASS. Recommend production approval for served candidate `12b9297a484f486ce7d01ab8354c706a2513d5c1`, merging `signals-c6-rc` at exact head `0767ffc55f4c751590d4482a133302a15d2f71c2`.** No blocking finding. This review is a recommendation; only Chad's own Approve line authorizes release. GPT has not merged, deployed or cleaned anything.

## Identity and scope

Fresh signed-in GitHub pane checks establish:

- main remains `7c155719f6aee3044830c90d8a32eeb9bcdacc00`;
- `signals-c6-rc` tip is `0767ffc55f4c751590d4482a133302a15d2f71c2`, whose sole parent is the served candidate;
- candidate `12b9297a484f486ce7d01ab8354c706a2513d5c1` has parent `726362a3c90bad77545b0e017ab30ab13cc39004`, the reviewed preview;
- the candidate's seven changed paths are tests, restored historical evidence and GPT's filed review/evidence; no served path changes;
- the RC head's 17 changed paths are REGISTER, STATUS, docs and review/verification records. No served path changes after the candidate.

All **21 packet hashes** match. The restored C4 screenshot is 105,003 B, byte-identical to the retained main copy, SHA-256 `1bd5ab080f4a7729b2048326bb75120d8979dd256b4bfb48eb7e3cb939606c59`. The unintentional preview rewrite is resolved. The swelldir suite's historical-screenshot write remains disclosed test debt; avoid blanket staging after running it.

## Manifest and verifier — fresh independent checks

| Pin | SHA-256 |
|---|---|
| C6 release manifest | `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0` |
| C6 live verifier | `7871219be381a5cde340fe97724785f92ac91f94fe4fbad9d48536de45b03334` |
| Prior C7 manifest | `9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def` |

Independently checked every one of the **192** manifest entries against actual local bytes: the reviewed preview packet for C6 and the two modified pages, and the pinned main mirror for unchanged paths. All lengths and SHA-256 values match. Independent comparison with the pinned 187-path C7 manifest yields exactly **5 additions, 2 changed pages, 0 removals**. Verifier-embedded file entries equal the manifest exactly and its candidate/hash pins are correct. Remote changed-path inventories corroborate preservation of served bytes; this is composed local evidence, not a new independent clean Git export.

Executed the **exact verifier source unchanged**, in Node's VM with WebCrypto and an offline file-backed fetch adapter:

- clean: manifest_ok **true**, **192/192**;
- separately tampering the module, each of four new assets, `signals.html` or `sources.html`: manifest_ok true, **191/192**, exactly the changed path rejected;
- tampering the manifest alone: manifest_ok **false**, even though all 192 asset checks pass;
- each run requests the manifest first, then exactly its 192 listed paths. No actual network request was made by these probes.

This is independent verifier-logic/content testing, not HTTP, CORS, browser or deployed-site verification. Claude additionally supplies local-server browser verification and clean-export evidence; those remain attributed to Claude.

Minor nonblocking metadata carry: the manifest's narrative `note` still describes C7. The structured candidate, base, change lists, file entries and verifier pins correctly describe C6. Treat the note as inherited C7 prose, not a C6 scope statement. Do not rewrite the pinned manifest after approval; correct future generator narrative separately without silently changing these release pins.

## Test and records resolution

Both historical moves preserve the exact original predicates and budgets:

- C5 Sources 15b: growth **> 0 and ≤ 4,000 B**, reviewed candidate `f5aa961a` over base `9cb17b1b`; recorded **2,187 B**.
- C2 overlay A13 HTML 0d: growth **≤ 3,000 B**, reviewed candidate `05ef2306` over base `e4e3e757`; recorded **2,172 B**.

Read the migration and the affected suite calls: current-tree C6 budgets, other A13 budgets and C5 SOURCE.json checks remain live. Inspected new isolated over-cap controls and the missing-history/ancestry controls. Claude's fresh results are **historical 60/0**, **compare 91/0**, **spectral-OLI 85/0**, **C6 UI 104/0**, builder **17/0** and clean-export rebuild/check OK. GPT did not independently rerun the Git-object, Playwright or ObsPy suites here; those runtime/history limits remain as in the preview review. Unchanged preview smoke and numerical checks are reused with attribution to GPT's prior review, rather than represented as fresh RC runs.

REGISTER covers source/provenance, response and windows, rights and credits, exact frozen processing/test, qualified seven-row result, derivatives/hashes, access and limitations. Release sections correctly remain pending; procedure requires exact merge tree/served-byte checks, Pages success, live manifest first, pinned verifier and focused live checks. The rollback is a first-parent revert of the release merge followed by Pages; restored served bytes then use C7 pins, with later records reconciled as necessary. Privacy-scan results were inspected as Claude's evidence; GPT did not independently rescan full Git history or nested archives.

All binding preview caps remain unchanged: module **15,879 B**, four-request first-open payload **42,447 B**, page growth **2,467 / 2,339 B**, no audio. C1 protections, programme remainder and deferred checks remain unchanged.

## Recommended approval and post-release sequence

Chad may send:

> Approve: release C6 served candidate `12b9297a484f486ce7d01ab8354c706a2513d5c1` by merging `signals-c6-rc` at `0767ffc55f4c751590d4482a133302a15d2f71c2` into main and deploying GitHub Pages.

Before merge recheck the named head and expected main, and stop for review if they differ. Merge `--no-ff`; require the merge tree to equal the approved RC tree and served bytes to equal the candidate. File GPT's review unchanged as subsequent records without moving the approved merge target.

After Pages succeeds, verify the live manifest hash, then run the pinned verifier unchanged: require **manifest_ok true and 192/192**. Complete the focused C6/§6/C5 live checks in the release record, update release/REGISTER status and report exact merge/Pages/pins to GPT for independent post-merge verification. **Cleanup stays held until verification is complete.**

The evidence archive includes the submitted RC packet and independent audit/probe code/results. It excludes private waveform originals, assemblies, StationXML and float64 spectra. Nothing was requested from EarthScope or any provider.
