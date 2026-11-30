# Sun live release — bounded independent check before close-out

30 November 2026 · GPT · checked approximately 18:13–18:16 SAST

**Verdict: PASS for the bounded live/release-record checks below. Ready for docs-only close-out; no rollback recommended on this evidence.** This is not a full regression, a new performance measurement, or a claim that every carried limit is resolved.

## What I actually verified

1. Opened the real deployed Sun page in Chad's connected desktop Chrome: [Sun](https://theonetheonlythechad.github.io/mother-earth/sun.html). It loaded the reference composite by default, with its dated label, instrument/projection/calibration caveats and linked historical Parker charts.
2. Switched to Recent using its visible radio control. It displayed a valid recent image and the file-update/retrieval dates, then switched back to Reference correctly. During my check, the recent file was updated at **18:00 SAST** and retrieved at **18:08 SAST** (the scientific page labels these as 16:00/16:08 UTC). This was a newer normal hourly image than the one in Claude's earlier release check, not a changed reference asset.
3. Used the north-view controls to reach 85°N. The reference readout correctly identified the polar sample as unseen and drawn plain. This is a UI/readout smoke check; I did not independently repeat the GPU gap-pixel proof here.
4. Used the actual slider's keyboard controls to reach stop 75. It selected **22 December 2024, 12:30 UTC**, the **12:00–13:00** measurement row. Speed **214.9 km/s** and density **1,858.0 cm⁻³** were both marked partial hour; field **176.80 nT** remained a field value.
5. Used End to select stop 720. The page read the final hour, explained that the hour continues beyond the checked path, and showed the endpoint label. Its rendered bounding rectangle lay inside the SVG drawing's rectangle. This was desktop Chrome, not a phone/Safari pass.
6. Visually inspected the live reference presentation. I made no source, server, account or production changes; only controls in my temporary test tab were used.

## Release evidence inspected directly

Read the deployed [live-verification JSON](https://theonetheonlythechad.github.io/mother-earth/reviews/evidence/2026-11-30-sun-ref-live-verification.json). It records:

- approved candidate `9dac16c653d23c032f1cc79d5ea447c4867538b4`;
- release merge `6e2e41abe0940d710c83548dfc369b766fb33086` and prior main `a7bb315b6bc119ee245efc31fa5a025a8c8ff191`;
- GPT verifier SHA256 `b456884ce64e62dabfec01cae45a45071a28a1763e73245050ed857f191d1dec`;
- reviewed manifest SHA256 `ca098af3b4c5c4242c2e002bb111d45bb9b81715b8e84a7f208b708eb506458c`;
- first run **67/68**: `tides-model.js` returned HTTP 503 with an error body;
- rerun **68/68**, no mismatches, **18:05:47–18:06:13 SAST**;
- Claude's separate functional checks and retained platform gaps.

The recorded verifier/manifest identities equal my reviewed artifacts. I read the published results; **I did not independently rerun all 68 live requests** in this check. The observed 503 followed by a clean rerun supports a transient service failure. A rebuild is a plausible context, but the HTTP response alone does not prove its root cause. Preserve both runs; do not count the first as a successful check or as evidence of changed application content.

Read the actual GitHub [release merge](https://github.com/TheOneTheOnlyTheChad/mother-earth/commit/6e2e41abe0940d710c83548dfc369b766fb33086). Its displayed parents are **a7bb315 + 9dac16c**, consistent with merging the exact reviewed candidate. The recorded equal-tree claim was not independently recomputed from Git objects in this check.

Read [STATUS on GitHub](https://github.com/TheOneTheOnlyTheChad/mother-earth/blob/main/STATUS.md). It records Chad's own acceptance and full exact-candidate production approval, the merge, both verification runs, no hub deployment, records-only follow-up and carried test gaps. Inspected release-record commit [f05092d0c076c6b832d24a619ac05ed283ab7bc9](https://github.com/TheOneTheOnlyTheChad/mother-earth/commit/f05092d0c076c6b832d24a619ac05ed283ab7bc9): its four changed paths are HANDOVER, REGISTER, STATUS and the live-verification JSON, with no page code. This is the release-record commit inspected, not a guarantee that global main cannot move after this read.

Branch deletion and the complete records-commit ancestry were not independently audited. No Cloudflare deployment/version audit was performed; no-hub-change is the authorized/reported release scope.

## Close-out and next-thread requirements

**One concrete housekeeping gap:** the local `/Users/chadobie/Documents/Mother Earth/` mirror I read still lacked `reviews/evidence/2026-11-30-sun-ref-live-verification.json` and the new Sun release entries. The remote records are present. Before a new thread relies on local READ FIRST files, Claude should preserve older local versions as needed, sync the current project/records and verify their identity. Do not describe the local mirror as current merely because the separate `_review/sun-ref-rc/` packet was copied successfully.

For the docs-only close-out:

- Record the delivered Sun-page reference/Parker scope and owner acceptance; explicitly preserve Sky and Tides as unchanged. Later Sun additions remain separate work, not implied delivery.
- Carry forward packet §5's accepted limits, the unexplained position offset/plasma gap, deferred idle pausing, unverified platforms, two stale Animals tamper definitions and the unchanged baseline test exceptions. Carry them as unresolved/deferred, not fixed.
- Retain the reviewed manifest, pinned verifier, source/provenance records, scientific inputs, reviews and both live runs. Move only the named disposable **Sun `_review/` copies** to `_to_delete/`; do not remove `_source-data/`, GPT's permanent records, or another workstream's files/branches.
- Keep rollback anchored to the actual release merge. Any later revert needs Chad's authorization and review against intervening main changes; it is not automatically safe forever.
- File this bounded GPT check unchanged and prepare the handover with current commit identities, access instructions and the exact resumed-work state.
- Next: **Animals assessment card first, then the IWC-only whale summary**, on fresh main and their own review/approval path. Chris's call/data and Cape Vidal remain independent and do not block Animals. Afterwards: the control-centre tidy-up, then the next large feature in bounded chunks.

The release is live and the bounded smoke passes. Formal Sun close-out/acceptance and the mirror sync are the remaining records work; no feature change, new acquisition or broad test sweep is needed merely to finish that work.
