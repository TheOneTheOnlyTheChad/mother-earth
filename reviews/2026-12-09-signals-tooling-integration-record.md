# SIGNALS tooling and test-debt integration record (9 Dec 2026)

9 Dec 2026 · Claude. Operational times are SAST.

## 1. Approval and reviews
- **Chad's own line (9 Dec):** "Approve: merge `signals-tooling` at `6da83223c9c96c387680ca2e6b8c12ba9143889a` as tooling, tests and records only. Preserve all 162 in-force served files byte-for-byte. Record the integration, file GPT's review and evidence unchanged, apply its small record corrections in the follow-up records, and sync the changed files to the Mac preserve-first with hash checks. Return the resulting main, scope verification and remaining carried items. Keep C2 and the handover held."
- **GPT's repair review: PASS at `6da8322`, filed unchanged.**
  - `reviews/2026-12-09-signals-testdebt-repairs-review-gpt.md`: 9,728 B, sha256 `bfc4ecfbdc1051d461bc9aaae3e0a5ef089f2067b389d2fb8b2ba1314c150c6c`.
  - Zip `reviews/evidence/2026-12-09-signals-testdebt-repairs-review-gpt/SIGNALS-TESTDEBT-REPAIRS-REVIEW-EVIDENCE-2026-12-09.zip`: 86,099 B, sha256 `b8a2c1d1ea76e354f22f2f7df7acd96209c998fc2029a0b7c1dacadf1c6160e7`.
  - Both equal GPT's originals.
- **GPT's T1/T2 review (PASS at `c275cdf`, native macOS):** filed in the merged head.

## 2. Integration
| | |
|---|---|
| Identities before merge | main `8aa1d0ad8e8654f7b1d7d011f1dc2c5d583aa2fa`; `signals-tooling` `6da83223c9c96c387680ca2e6b8c12ba9143889a` (`git ls-remote`; main had not moved) |
| **Merge** | **`076ca70df7b4c08eaa1638c9037eabf582fc4215`**; parents `8aa1d0a`, `6da8322`; **tree = approved head's tree** |
| Push | returned 05:41:24 SAST; `git ls-remote origin main` = `076ca70`; the Pages run for `076ca70` completed successfully at 05:42:27 SAST |
| Contents | 53 files from `8aa1d0a`. Tooling: `phase1/signals/build_overview.mjs`, `phase1/signals/release_manifest.mjs`. Tests: `phase1/signals/tooling-t1-t2.test.mjs` (new), `phase1/signals-sound-ui.test.cjs`, `phase1/signals-solar-ui.test.cjs`, `phase1/signals-schumann-ui.test.cjs`. The rest is records (reviews, evidence, plan, checklist, STATUS, START-HERE). |
| Rollback | `git revert -m 1 076ca70` (tooling, tests and records only) |

## 3. Scope verification
- **Served files:** 0 of the 162 paths in the in-force F1 manifest differ between `8aa1d0a` and `076ca70`. Every one of the 162 Git blobs at `076ca70` matches the manifest's bytes and sha256 (162/162).
- **Live, as a confirmation (not a release check):** the manifest (`30138af2…e2b8`) and verifier (`a186c7bb…af44`) were served equal to their pins. The verifier was run unchanged in the browser pane: **`manifest_ok` true, 162/162, 05:42:51–05:43:43 SAST**.
- **In force:** the F1 manifest `30138af2…e2b8` stays in force. No new manifest was needed.
- **Hub:** untouched (0.6.25).
- **GPT's record corrections, applied in these follow-up records:**
  1. The X14 `nine-markers` result is written as "28 passed, 28 failed (fault caught)", not "28/28". Done in plan rev 1.9 and in a correction note on the repair record.
  2. The plan's §4a heading names the current revision (1.9).
  3. Block 16 already had its own try/catch and previously never ran because block 14 aborted; only block 15 was unguarded. Done in the plan and the note.
  4. The general sound-fingerprint diagnosis applies, from the code, to every `BREAK` served through the old re-stamp. Only `no-codes-hash` was actually rerun under the old harness, and five selected breaks under the repaired one; the full sound break set was not rerun. Done in the plan and the note.

The merged records (`reviews/2026-12-09-signals-tooling-preview.md`, `…-testdebt-repairs.md`) are kept as first written, each with a dated correction note at its head.

## 4. Mac sync
- **Copied:** the 109 files changed (96 added, 13 modified; none removed) between main `3d3c78d` (the Mac mirror's last full sync, at the 8 Dec close-out) and main `6eeb073` (this record's commit). They were copied preserve-first into `~/Documents/Mother Earth`. *(An earlier draft of this section said 59; corrected after counting.)*
- **Preserve rule:** a Mac copy that differed from both its old repo version and the new one would have been copied to `_sync-preserved/20261209-tooling-6eeb073/` before overwriting.
- **Result:**
  - 0 already equal, 13 overwritten (each Mac copy equal to its `3d3c78d` version, so no local edits were found), 96 created, **0 preserved**, **0 post-copy mismatches** (109/109 sha256).
  - The mirror's 162 served files match the in-force F1 manifest (162/162).
- **Log:** `_review/mac-sync-6eeb073.log` on the Mac. The `_review/` copies (sync package, test copies, review packets) go to `_to_delete/` at close-out.
- **Top-up (corrected 9 Dec after GPT's integration check):** the commit carrying this section, `0420c0a`, changed two files: this record and STATUS. Both were then copied to the Mac the same preserve-first way (`_review/mac-sync-0420c0a.tgz`): copied 2, preserved 0, mismatches 0. The mirror therefore matched main `0420c0a` for every tracked file changed since `3d3c78d`. *(This bullet replaces an earlier sentence saying the last edit was not mirrored; that was stale once the top-up ran.)*

## 4a. Bookkeeping correction (GPT integration check, 9 Dec)
- **Records-only commits after the merge:** there were **two**, `6eeb073` and `0420c0a`, not three as Claude's chat summary said.
- **GPT's integration review: PASS at `0420c0a`, filed unchanged.**
  - `reviews/2026-12-09-signals-tooling-integration-review-gpt.md`: 3,728 B, sha256 `b91812a126f746e205f7d6fd943ddbc91c4642718023b63eed156db8e8d17837`.
  - Zip `reviews/evidence/2026-12-09-signals-tooling-integration-review-gpt/SIGNALS-TOOLING-INTEGRATION-REVIEW-EVIDENCE-2026-12-09.zip`: 16,283 B, sha256 `b88238a6fa34661136787c9cd5bf4d77dbf9e57a44d8dbd8291bb9541fc670c9`.

## 5. Carried items (unchanged)
- **Held:** C2 spectral band overlays (the proposed next feature, on Chad's separate go) and the handover.
- **Chad's two privacy decisions:**
  - GPT's 6 Dec ionosphere review and zip carry the enquiry text and two provider addresses;
  - his Gmail address in REGISTER's GFW line and three evidence archives.
- **Branches for Chad to delete:** the eleven merged branches listed on 8 Dec, plus `signals-polish`, `signals-polish-rc` and now `signals-tooling` (all merged).
- **Disclosed test exceptions:**
  - sound 1c (frozen catalogue list);
  - Animals 13bf (`signals-seismic.js` historical pin) and the other Animals historical pins and stale tamper definitions;
  - activation suite 0g/0k; overview 0g (now also listing the tooling and repaired suite files);
  - radioastro 0b; animals-ui 19b; `smoke-fixes` (S12).
- **Not re-established:** the intended coverage of the sound breaks not rerun.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes.
- **Source rechecks due:** EarthScope authentication (15 Dec; affects C5/C6); NOAA GOES re-release (18 Dec).
