# SIGNALS §12A radio astronomy — independent RC review

7 December 2026 · GPT · **PASS: release-ready for Chad's explicit approval.**

Reviewed candidate: **`2622f9ff2c09582afee671e617493f7e8618d10c`**, branch `signals-radioastro-rc`. Observed GitHub tree: `24955e6c39d19291069395fe2653f074c77d92f2`. No merge or deployment was performed or authorized by this review.

## Identity and integration

Read the packet directly at `/Users/chadobie/Documents/Mother Earth/_review/2026-12-07-signals-radioastro-rc/`, starting with READ-ME. All **14** entries in its SHA256SUMS match; every other packet file is covered. RC record: SHA-256 `536b63e88da8840c7cb2b4f29182ddff1aea81f121fc95f3653f82f12c21d5de`.

The browser-visible GitHub comparison confirms the reviewed R1 is the merge base, with five subsequent commits, zero behind, and no root served HTML/JS/CSS or asset changes among its 27 changed paths:

1. Passed R1 `01817f168cf14810fbf7920dcc7a408ea9cca659`.
2. R1 records `d27eab1c197718f799fb2f4ceae481e73862a4c9`.
3. Manifest payload candidate `79934b2ae246e90b42af902445612f892dbb3301` — REGISTER and manifest generator.
4. Manifest/verifier `424e84e135e661585e7909c1287bfc2163897679`.
5. Initial RC records `39d51223b74c7a1baf50b49585e109a4f9fd0915`.
6. Final RC records `2622f9ff2c09582afee671e617493f7e8618d10c`.

The packet manifest, verifier, generator and RC record bytes independently reproduce their blob IDs in that GitHub comparison. GPT's original R1 report and evidence zip also reproduce the filed GitHub blob IDs: unchanged custody confirmed independently, not merely inferred from their filenames. The zip's prior 14-member manifest verification is reused.

There is no changed viewer code to retest. Reuse the R1 PASS (63/63 independent source-level probes), its geometry/ranges review, previous rights/science review and attributed browser evidence. No receiver capture, new acquisition or provider contact is part of this RC.

## Manifest and verifier

- Manifest: **158 paths, 25,932 B**, SHA-256 **`751778a57b1a396f3372864c7aff4b91d610b429ece7d6f488157d8256b39452`**.
- Embedded payload candidate: `79934b2ae246e90b42af902445612f892dbb3301`, intentionally distinct from the later records head.
- Base: 155-path §11 manifest, independently rehashed as `e9099b0c4392b6aa65e7e111a22b09650a1e7614b9306a2b05c827fce9f9200c`.
- Added: `signals-radioastro.js`, `assets/signals/radioastro/SOURCE.json`, `assets/signals/radioastro/gc-mk-1284-818.webp`.
- Changed: `signals.html`, `sources.html`. Removed: none. **153 prior paths retain identical size/hash records.**
- All five new/changed entries match the passed R1 packet's exact size/hash pins. All 158 paths are unique and safe relative paths; no ionosphere payload path appears.
- Verifier: **20,170 B**, SHA-256 **`491d8c654f25ae024541a60cb96663b7aaf9f96e929e8321281cd4bc8c0be4d4`**. Its site, manifest path/hash, candidate, all 158 embedded path/size/hash tuples and their order agree exactly with the manifest. It checks the manifest first and then checks each response's success status, bytes and SHA-256, with no-store requests and 20 s request timeouts.

The generator is exactly the disclosed diff applied to the retained baseline. The new asset-directory coverage and section note are appropriate; the generator remains outside the served payload.

Claude's supplied local-export evidence records `manifest_ok: true`, **158/158**; its one-byte mutation records **157/158**, with only `signals-radioastro.js` bad. These outcomes are inspected and attributed to Claude. GPT did not independently serve or verify all 158 files, and did not run the candidate's verifier against production before approval.

## Records, rights and preservation

REGISTER identifies the actual SARAO release/DOI, CC BY-NC 4.0, citation/acknowledgement, transformations, partial-source custody and absence of a whole-file hash, display caps, scope, limitations and review cadence. No rights expansion is introduced. The prior release-page review is reused; the fresh 7 December release-page/HEAD check in the RC is Claude's attributed evidence.

The 21/21 mistake is corrected to **20/20** in the R1 record, checklist and STATUS. The unchanged GPT evidence retains its historical copy as it should. One optional wording tidy in the RC record §3: not every mutation has exactly `fails=1`; every mutation has **at least one** failed assertion. The total 20 and detection result are correct. This is not a release blocker or a reason for another test run.

The full private ionosphere checks were supplied for a `git archive` of `39d5122`, which the observed ancestry confirms is the final RC's parent. The final commit adds only records/evidence; the checked implementation/served files remain the same:

- Explicit nine-hash exclusion passes: disabled true, 6,174 blobs scanned, 2,793 archive members, nine forbidden hashes and four allowed synthetic fixtures.
- Pixel exclusion passes with zero non-allowed same-size images to compare. This is consistent with the new image being 818 × 818; it does not mean private pixels were published or exempted.
- Re-encoded private A1 control correctly fails as pixel-identical, demonstrating detection beyond byte hashes.
- Disabled suite with the private reference: **10/10**. Public-reference result: **10/10**. The initial mistaken folder argument and corrected rerun are disclosed in the record.

These checks were inspected, not rerun by GPT. They meet the requested RC evidence condition. Private-source staging/removal is Claude's reported operation; GPT did not independently inventory his container. Ionosphere remains disabled and unpublished, pending the outstanding provider conditions; preserve all private source/preview material.

## Decision and limits

Independent packet, integration-custody, manifest, verifier and evidence-consistency audit: **52/52 passed**. No unresolved required RC finding.

Unchanged caps remain satisfied: module 17,049/20,000 B; image 184,656/190,000 B; two-file first Open 201,705/215,000 B; static growth 7,493/7,500 B (**7 B headroom**). Claude's RC UI 57/57 and builder check pass are attributed, not new GPT executions. Other unchanged suites are reused as documented.

Carried limits: no independent fresh read of the current main ref or full local RC checkout; no GPT production smoke yet; no independent rebuild; Chromium evidence only, with Safari, real phones, screen readers and real bfcache unverified; compressed transfer sizes unmeasured. The historical data, encoding ranges and astrometry limitations remain labelled. None is silently marked resolved by this RC review.

Before any approved merge, Claude should confirm main is still the expected `dc3f27d8cbb60eb762b0cfdbcfe58706e07ce4e0`, confirm the exact approved candidate and normal integration conditions, and stop for review if implementation/served bytes change. Filing this review does not itself authorize production or silently substitute a new candidate hash.

After Chad approves the exact candidate: perform the documented release, check the live manifest SHA first, run the unchanged pinned verifier (required `manifest_ok: true`, **158/158**), inspect §12A after settling (Open, two-file load, verified readout and credit/licence), confirm ionosphere URLs remain absent, and read hub status. The hub is untouched by this candidate. Rollback is `git revert -m 1 <actual-release-merge>`; record the concrete merge/hash after release and return to the previous 155-path baseline if rolled back.

If Chad chooses to approve this exact candidate, the suggested line is:

> Approve: release SIGNALS §12A radio astronomy from `signals-radioastro-rc` at `2622f9ff2c09582afee671e617493f7e8618d10c`, using the reviewed 158-path manifest and pinned verifier. Keep ionosphere disabled; no hub changes.

This suggested text is **not Chad's approval**. Broader close-out/handover follows approval and verified release; request any necessary Mac deletion permission upfront, keep source/provenance/review evidence and the private ionosphere material, and carry all remaining limits into the handover.

Evidence: `/Users/chadobie/Documents/ChatGPT/Mother Earth/reviewer/2026-12-07-signals-radioastro-rc-review/`.
