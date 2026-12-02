# SIGNALS section 5 — independent release-candidate review

2 December 2026 · GPT · **REVISE / release hold: one reproducibility item. No new implementation blocker found.**

- Candidate: `302a370dc55b6d79c777c77f10bc1bb8e8dffb53`, branch `signals-animals-ui`.
- Candidate tree: `9471859dd2eb135a3acc5199e6c746d79c41e047`.
- Payload parent: `7980d84731b3bc994b47e1e773d78ddfb2b99fd2`.
- Records head: `2634681b9529b5b082c2bc3dbf82941edd32df15`.
- Independently checked remote main: `aae04b036068710f92f62016b850778656f13c5e`, unchanged.
- Packet: `SIGNALS-SECTION5-RELEASE-RC-PACKET-2026-12-02/`.

## R1 — Make the actual broad-sweep freeze retrievable

The broad sweep's `tree-commit.txt` names **`1d0168851fd2caf831084768dccdce652e6a05b0`**. The packet says its difference from candidate `302a370` is one stale-break pattern in `phase1/animals-tab-ui.test.cjs`, with no change to served files. The final-candidate Animals rerun is supplied and hash-stamped, which is good.

However, the old freeze is not in the review repository after fetching the branch. A direct fetch of that full SHA from origin fails with **“not our ref”**. The supplied packet contains logs and records, but no Git bundle, old source tree or independently verifiable old-to-new diff. Bounded checks of the known Mac project/clone paths did not find a local Git copy of the old commit.

I can inspect the final candidate and its suite, but cannot independently establish the claimed one-line difference from the broad-sweep tree. A summary of that difference is not a substitute for the frozen files. This is the same kind of freeze-availability issue encountered on section 3; do not infer that the problem is harmless solely because the intended edit is test-only.

**Smallest fix:** expose the original commit on a temporary review ref and/or supply a Git bundle containing it, with prerequisite identities and packet checksums. Preserve the exact original commit; do not recreate or amend its history. Then I can verify:

1. The original commit identity matches the test log.
2. Its diff to `302a370` changes only the disclosed break anchor in the Animals suite.
3. Every served file is identical between the two freezes.

The submitted Animals suite and section-13 breaks already name the final candidate. If the above checks confirm the claimed scope, no further broad sweep or new candidate is needed for this hold. If the original freeze cannot be supplied, provide equivalent validation on a retrievable clean frozen candidate; do not rename old logs as a new run.

**Do not send a production Approve line until this narrow recheck passes.**

## Checks already completed — no need to repeat on an unchanged candidate

**1. Packet and scope.** Packet SHA256SUMS pass 5/5. Remote branch and main identities agree with the packet. The candidate directly follows payload `7980d84` and changes only `phase1/animals-tab-ui.test.cjs`. Records head adds STATUS, checklist, RC record and logs only. The diff from passed preview `21d7d7c` is exactly the seven disclosed paths. The sound module, audio/grid assets, SOURCE record, Signals page, builder and its tools remain unchanged from the passed preview. No hub change.

**2. Sources and REGISTER.** Read the actual candidate files. The new section and shortcut describe the four NOAA exemplar labels, supporting same-recorder context, unknown exact animal positions, nominal times, uncalibrated relative levels, processing inferences, corrected playback derivatives, pre-quantization table selection, source quality, citations and policy. The 6× bandwidth and estimated RMS relation remain disclosed. REGISTER is marked candidate/not live and records Chad's P1/P2 acceptance. The commercial-use wording is consistent with the retained unrestricted-use PAD policy, without asserting a Creative Commons licence. Watkins/Orcasound remain separate pending enquiries. The inline page credit links to the new section and is unchanged from the passed preview. No further listening condition is introduced.

**3. Animals maintenance.** Inspected the new SA baseline/set-aside, binary comparisons, scope/history checks and six new tamper cases. Independently removed section 5's precise additions from each candidate page: `signals.html` and `sources.html` restore main exactly. Final-candidate submitted evidence is 378/0, with 94/96 section-13 breaks caught. The other two are the disclosed stale definitions, not claimed coverage. The repaired `sd-sources-claim` is caught at its section-4 assertion in the amended logs. The remaining R1 question concerns the earlier test freeze's actual contents, not absence of a final-candidate Animals log.

**4. Manifest.** Independently compared every path's byte count and SHA256 against candidate Git objects: **91/91 match**. Compared with the released 80-file section-4 manifest: exactly 11 added (the new module and ten assets), only `signals.html` and `sources.html` changed, none removed. Earlier manifests remain records.

Reviewed manifest: `reviews/evidence/2026-12-02-signals-animals-manifest.json`, 14,229 B, SHA256:

`54f9ac44bacd4f26465394bdf7188581cdba492571482a536ef40ce4399f2ae0`

**5. Verifier.** `reviews/2026-12-02-signals-animals-live-verify.js`, SHA256:

`2c85a7678281571476abf5dda2c1d3d75a8b42c154653977ba53c7d7026b60a2`

Its embedded list equals the reviewed manifest exactly. Independently ran its unchanged bytes in a local harness returning candidate Git bytes: manifest gate true, **91/91**. A changed manifest stops it before file checks; a one-byte module change gives 90/91 and names `signals-animals.js`. This is local validation, not a live-site check. After any approved release, use these reviewed expected values, not a newly regenerated tree. Success requires manifest gate true, all 91 checked/matching and no failures.

**6. Baselines and carried limits.** Read the suite summaries, main comparisons and final-candidate Animals logs. The failed assertion lines match main for kept-ui (3), OSMC (1), quakes/ships Sources (1), UX (1), Timeline mixed assets (1), and smoke-fixes (ten assertions plus harness timeout). Tides T1a remains a branch-scope exception, not a functional pass. Source-staging qualifications for the Moon and swell builders remain visible. The broad-sweep results are inspected submitted evidence whose precise freeze comparison is pending R1; GPT has not rerun the whole sweep.

P1/P2 and byte accounting are consistent with the passed preview: corrected 4 kHz playback, 54,829 B module under the accepted 55,000 B cap; 1,195,942 optional bytes across all clips/6×/module; initial 136,636 B including shared files. Other engines, real phones, Safari/iOS, screen readers and hardware timing remain unverified. Acceptance of this release must not recast those as passes.

## After R1 passes

Return only the bounded evidence needed for the old-freeze comparison and any records-only correction. If the candidate stays unchanged and the disclosed one-line diff is confirmed, the release recheck can be short. After a PASS, Chad may approve the exact candidate/action. Recheck main immediately before merging, confirm the merge tree, verify the live manifest and all 91 paths, and perform the planned live playback/readout/summary/Sources checks plus section-4 one-player/volume behaviour. Record the actual merge identity and all limits.

This review performs no merge, deployment, acquisition or correspondence and is not production approval.
