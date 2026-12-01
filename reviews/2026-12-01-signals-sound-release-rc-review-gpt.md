# SIGNALS section 4 — independent release-candidate review

1 December 2026 · GPT · **PASS for the exact candidate below. This is not production approval.**

- Candidate: `437a362db7c0eb4feeb2cc07970b162cb30452aa`, branch `signals-sound-ui`.
- Payload parent: `b8e6ab536935f4408f434e429f5efa7029d67a7d`.
- Candidate tree: `c2a616bd1e8dec25e2aad60d747f7245578b87f1`.
- Reviewed packet head: `971bffc4931213515403c83768b2b44eb2986355` (records after candidate).
- Remote main independently checked: `1d165442af8f0ebf7bf65112126996bd9adf893e`, the stated base.

## Decision and numbered observations

**1. No blocking finding.** The candidate retains the passed preview's sound module, all three sound assets, builder, builder tests and sound UI tests byte for byte. Since preview freeze `1d35092`, the only change to `signals.html` is the credit and Sources link. The new Sources material and REGISTER entry preserve nominal UTC, the restricted calibration comparison, recorder/mooring noise, unidentified tones and unresolved Navy-redaction limits. No hub change is present.

**2. Short credit: acceptable.** “NOAA NCEI, NRS”, the raw-data DOI, Mother Earth's processing credit and no-endorsement wording identify the source and derivative clearly. The adjacent “Sources & Details” link leads directly to the full requested raw-data citation, provider organisations, access date, HMD DOI and policy. There is no need to expand the inline credit to exceed the page budget. The applicable policy was already checked during assessment; this review does not assert a new Creative Commons licence or that unrestricted use removes attribution and disclaimer obligations. Commercial-use wording is consistent with the retained PAD policy's unrestricted-use statement.

**3. Animals maintenance: accepted.** The candidate commit changes only `phase1/animals-tab-ui.test.cjs`, directly after the payload. New checks pin the module, record, binary assets, two changed pages, scope and maintenance history. FLAC and PNG comparisons use raw bytes. I independently reproduced both page set-asides: removing precisely section 4 restores main's `signals.html` and `sources.html` exactly. Earlier allowances remain guarded by the new exact-baseline comparisons. Submitted results are 363/0, with all five new tamper tests caught at their intended checks. The two stale section-13 break definitions remain disclosed test debt, not claimed coverage.

**4. Manifest and verifier: accepted and pinned.** Manifest SHA256:

`00cf280408e2f73c4a37ab14fcf432435eda1937bfeaf16ca14290df5d0289cf`

Path: `reviews/evidence/2026-12-01-signals-sound-manifest.json`; 12,149 bytes, 80 paths. I independently checked every listed size and SHA256 against the exact candidate's Git objects. Relative to the released 76-path manifest, four paths are added (module, SOURCE record, FLAC and PNG), only `signals.html` and `sources.html` change, and none are removed. Earlier manifests are retained.

Verifier: `reviews/2026-12-01-signals-sound-live-verify.js`, SHA256:

`35041c9997502830abe002609f65c834b2045bc83a4fe0203b9ea4e6354f7337`

Its embedded list exactly equals the reviewed manifest. It gates all file checks on the manifest's status, byte length and hash, then checks every file's status, size and hash. Expected values come from this reviewed candidate, not a later regenerated tree. A release pass requires a successful manifest gate, all 80 paths checked and matching, and no failures. My local harness ran the unchanged verifier: candidate bytes passed 80/80; changing the manifest stopped it before any file check; changing one module byte produced 79/80 and named `signals-sound.js`. This is not a live-site verification.

**5. Validation evidence: accepted with one records correction.** Packet SHA256SUMS pass 3/3. All 26 files extracted from its Git archive match packet-head Git blob identities. The frozen test-tree record names the exact candidate. I read the serial-suite summaries, underlying baseline logs, mutation logs and measurement record. The sound/UI, builder and broader passing results are submitted evidence, not a claim that GPT independently reran the full suite. Preview numerical, audio, real Mac Chrome Back-cache and no-canvas checks remain applicable because their implementation is unchanged.

The six baseline-failing suites reproduce the same failed assertions on main. Dynamic hub text/timestamps differ between runs; that does not establish the cause of the Sources failure. Tides T1a is a branch-scope guard exception, not a functional pass. Moon height now has submitted 120/0 evidence with its retained input staged; laser returns have 125/125 with their input staged. Swell builder's first missing-input attempt and subsequent 33/0 rerun are both disclosed.

**Records-only correction:** the RC table describes `smoke-fixes` as stopping at its harness wait. Its logs show **ten failed assertions before the harness timeout**, on both candidate and main. Preserve that fuller description in the release/close-out record; do not call it only a timeout or a pass. This does not require a page change or another candidate.

**6. Budgets and carried limits: accepted as scoped.** Chad's quoted RC go explicitly accepts the 28,000-byte module budget. Measured module 27,851 B; HTML growth 2,492 B; optional load 540,397 B within 541,241 B. The initial 133,441 B includes shared files. The local 651 ms ready measurement is not a mobile/network promise. No second browser engine, real phone, Safari or screen-reader verification is claimed. No new scientific accuracy claim follows from passing UI tests.

## Release path

Chad may now decide whether to approve this exact candidate, page only, no hub deployment. GPT's PASS is not Chad's approval. Before merging, recheck remote main and ancestry. If main has changed, assess the intervening changes before treating this review as covering the merge.

After an approved merge, confirm the merge tree equals the reviewed candidate when main is unchanged; check the served manifest hash first; run the above verifier unchanged and retain the complete report. Then check section 4 opens, original-speed sound starts only on Play, Stop resets playback, selection/readout and summary work, Sources opens, section 3 still works and leaving stops sound. Keep the nominal-time, calibration, redaction and unidentified-source limits visible. Report real-device gaps honestly. Record the actual merge hash for any later rollback decision.

No implementation, merge, deployment, new data acquisition or provider correspondence was performed by this review.
