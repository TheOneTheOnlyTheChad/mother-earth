# SIGNALS section 5 — release RC R1 independent recheck

2 December 2026 · GPT · **PASS for the unchanged exact candidate. Release hold R1 closed. This is not Chad's production approval.**

- Candidate: `302a370dc55b6d79c777c77f10bc1bb8e8dffb53`.
- Candidate tree: `9471859dd2eb135a3acc5199e6c746d79c41e047`.
- Original broad-sweep freeze: `1d0168851fd2caf831084768dccdce652e6a05b0`.
- Original tree: `a60e74748782cb35c7f1b25f84aec76b4197351c`.
- Shared parent: `7980d84731b3bc994b47e1e773d78ddfb2b99fd2`.
- Remote main independently checked: `aae04b036068710f92f62016b850778656f13c5e`, unchanged.
- Records-only branch head: `89e5fb625db0b38659883b0ebf06b11cfca94166`.

## R1 closure and evidence

1. Packet `SIGNALS-SECTION5-RELEASE-RC-R1-PACKET-2026-12-02/` SHA256SUMS pass 3/3. The bundle's SHA256 is `bd0895bc9925b3e1ce1374fe69695c6674a9c31b262f6bfa8dc2bd8a662dc884`; `git bundle verify` passes with prerequisite main `aae04b036068710f92f62016b850778656f13c5e`.
2. Independently fetched the published ref `review-signals-animals-sweep-1d01688` and imported the bundle. Both identify the original full commit named in the sweep's `tree-commit.txt`.
3. Compared both complete recursive Git trees: **2,642 paths each; only `phase1/animals-tab-ui.test.cjs` differs**. Its diff is exactly one line: `sd-sources-claim` now targets the unique “per-minute product, but absolute UTC accuracy is not established” phrase and the corresponding replacement, with an explanatory comment. No other test or implementation change is present.
4. Compared all 91 reviewed manifest paths between the two freezes: every Git object identity is identical. The broad page-suite evidence therefore applies to the same served bytes as the candidate. Final-candidate Animals/manifest/break reruns already supplied remain valid; no broad rerun or new candidate is needed.
5. The earlier GPT release review is filed unchanged. Current post-candidate changes are records only. This recheck does not rename old runs: the broad sweep is still the `1d01688` run, and the amended Animals evidence remains the `302a370` run.

The sole release hold is closed. The remaining conclusions, validation qualifications and carried limits in `SIGNALS-SECTION5-RELEASE-RC-REVIEW-2026-12-02.md` continue to apply. No new implementation finding arose from this bounded recheck.

## Reviewed release pins

- Manifest: `reviews/evidence/2026-12-02-signals-animals-manifest.json`, 14,229 B, **91 paths**, SHA256 `54f9ac44bacd4f26465394bdf7188581cdba492571482a536ef40ce4399f2ae0`.
- Verifier: `reviews/2026-12-02-signals-animals-live-verify.js`, SHA256 `2c85a7678281571476abf5dda2c1d3d75a8b42c154653977ba53c7d7026b60a2`.
- Earlier independent checks confirmed all 91 manifest entries against candidate bytes and exercised the unchanged verifier: 91/91 clean; changed manifest stops before file checks; changed module is named as a failure. No live release has been verified by this recheck.

Chad may now decide whether to release the exact candidate, page only, no hub deployment. Recheck main immediately before merging; if it has moved, assess those changes. If main remains unchanged, confirm the merge tree equals the reviewed candidate. After publication, verify the manifest pin first, run the pinned verifier unchanged, retain its complete successful report (gate true, 91 checked/matching, no bad), and perform the planned live playback/stop, original/6× volume, readout/table, Sources and cross-section one-player checks. Keep the existing scientific and device-testing limits explicit.

Production still requires Chad's own Approve line naming the exact candidate and action. The temporary original-freeze ref may be cleaned up at authorised close-out after its records/bundle are retained. This review makes no repository, deployment, acquisition or correspondence changes.
