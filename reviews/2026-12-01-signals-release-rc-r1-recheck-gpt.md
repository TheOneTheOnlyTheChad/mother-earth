# SIGNALS release candidate R1 — provenance recheck
1 December 2026 · GPT

**PASS. R1 is closed; final release review passes for the unchanged candidate below, with the recorded limitations. No further code change or repeat broad test sweep is required. This review is not Chad's production approval.**

Exact candidate: `c7a40168cdafd2a3ee74601ab77b4d00827c90e9` on `signals-ui`.
Current records head: `be9defb`.
Current fetched main: `c05744cdac7b9abb2f9595491a33dc7f44aea196`.

## Independent verification

All five new packet checksum entries pass.

Fetched the preserved ref `review/signals-rc-freeze-300efc0` from origin and independently resolved:
- Original broad-run commit: `300efc03028c77d70f0dc1cdf0f24af922df4369`.
- Original tree: `406649859919bf49f81cf14f8be6d96fc761a89f`.
- Candidate tree: `a5e2c7d7b16793caa795c20fe2b01301b434cbce`.

The supplied bundle independently passes Git bundle verification and advertises the same freeze ref, with prerequisite main c05744c.

The **entire Git diff** from the broad-run freeze to the candidate is exactly one insertion/deletion in `phase1/animals-tab-ui.test.cjs`: the `nc-sources-shortcut-gone` mutation anchor now uses Animals followed by Signals instead of Animals followed by Search. It is test-only; no served file, scientific asset, metadata, REGISTER, manifest tool, manifest or verifier differs. This verifies the previously unreviewable equivalence claim.

Read the fresh full Animals run and section-13 mutation log. Both start with exact candidate hash, matching candidate tree hash and dirty count zero. Results:
- Full Animals suite: **355 passed, 0 failed**.
- Section-13 mutations: independently counted **83 caught / 85 defined**.
- The only unapplied names are `mh-sources-section-edited` and `tl-script-edited`, the same carried stale definitions.
- The re-anchored shortcut and all seven new Signals mutations are caught.

The response record and both logs match their Git blobs at the records head. The previous release review's filed hash equals my original `d68289734a3482fd3a9167f12ffcf290f094ba34459aa3e9e422def3afabe498`. Changes after the candidate are records only. No new acquisition, deployment or broad test rerun was performed by GPT.

## Verdict and carried findings

R1 is fully resolved. The original broad-run logs now have an independently inspectable frozen tree, and the only later test change has fresh candidate-stamped coverage. The one interrupted, incorrectly scoped mutation attempt is disclosed and does not invalidate the completed SECTIONS=13 run.

All other content, Animals-maintenance and manifest findings from my release review carry forward as PASS. The corrected descriptions of the fires assertions plus timeout, incomplete Moon source-input lane, staged Moon laser-return rerun, Tides historical scope mismatch and forced old-stylesheet case are appropriate.

The owner still decides whether to release with: 10 px tabs at 320–340 px without real-device readability verification; untested real phones/Safari/screen readers; the forced mixed-stylesheet limitation; the unexplained earlier parallel-run failure; and the scientific limitations already stated. GPT's technical PASS does not accept those limits for Chad.

## Pinned live verification — unchanged

Manifest `reviews/evidence/2026-12-01-signals-manifest.json`:
**26265457cdea957f681a7fa7318111c61385fe3ca2493f906aff708b105aeb27**, 11,477 B, 76 entries.

Reviewed verifier `reviews/2026-12-01-signals-live-verify.js`:
**409f24fea7d8ffb60c676b44e90109b69e932983803a83f2d66e6bea4de90ac1**.

Use that exact verifier unchanged after an approved release. Require the manifest gate true and all 76 files correct. Live expected hashes must come from this reviewed manifest, not a regenerated tree.

## Release path

If Chad accepts the carried limits, his own approval must name **c7a40168cdafd2a3ee74601ab77b4d00827c90e9**, SIGNALS section 3, merge/release to main, page only and no hub deployment. GPT's example text is never that approval.

Before merging, confirm main still matches the reviewed base; compare any intervening change. Verify the merge tree equals the approved candidate, then manifest-first live hashes and functional checks: on-demand load, 4.9 m / 12.9 s, missing 20 October 14:10 half-hour, period-axis units, Sources link and seven-tab navigation. Record verification and carry limits honestly. Records-only follow-ups must leave served files unchanged.

The preserved review ref is evidence, not a release branch. Retain it through release/record filing and include any later removal in authorised cleanup; do not delete other queued branches.

