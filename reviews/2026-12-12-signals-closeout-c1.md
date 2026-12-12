# SIGNALS C1 thread close-out (12 Dec 2026): records and handover at the accepted private preview

12 Dec 2026 · Claude. Template `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3. Times SAST from the Mac clock unless labelled commit time. **Bounded records-and-handover close-out only** (Chad, 12 Dec): no broad reruns, downloads, emails, merge or public deployment; C5 proposed, not started.

## 0. Access and delete capability
- [x] Repository `TheOneTheOnlyTheChad/mother-earth` attached with read and push in this thread; pushes of `signals-c1-build` succeeded during the thread.
- [x] Delete probe 13:42 SAST: `~/Documents/Mother Earth` OK, `~/Downloads` OK (the thread's existing grant). Probes removed. GPT's folder and `~/mother-earth` not probed.
- [x] No new grant needed; Chad told up front (13:42) that nothing was needed from him. Trash not emptied.

## 1. Release boundary
- Not applicable: nothing was released. Live is unchanged since C4 (merge `fbafe04`; manifest `cc969bba…a9e`, verifier `451f8700…ed06`, 175 paths). No live run in this thread (no served change).
- **Private acceptance recorded (not a release):** `504a4ded598f5e955589fada755c160e6771e060` accepted by Chad as the protected private C1 preview (Approve line quoted on `signals-c1-build`, build doc banner and §10). Worker `mother-earth-c1-preview` version `89de899b`, `COMMIT` = `504a4ded`, behind Cloudflare Access plus the Worker's own token check; images only in private R2. Caps: bridge 700 B, module 16,000 B, index 26,000 B, frame 65,000 B, worst-case first image 106,000 B in 3 requests (137 B headroom), all frames 3,900,000 B.

## 2. Records
- [x] GPT files filed unchanged on the C1 branches (sha256 equal to GPT's originals): assessment review and rev 2 recheck, pilot review, full review, display v1 recheck, preview review (REVISE, `63e82133…5c8e`), preview r2 recheck (PASS, `d711ae2b…7eff83`; evidence `1482c0d5…ab9e30`). All read at exact paths in GPT's folder.
- [x] GPT's record correction applied when filing: five break logs (not two) counted fewer than 78 assertions.
- [x] Main records (this commit): STATUS entry; plan rev 1.70 (stale heading that read rev 1.61 corrected; §2 C1, §8, §9 C1 and C5); checklist rev 167; START-HERE §0, §2, §5, §6.1 (O9), §6.2; PROJECT-INDEX; HANDOVER.md pointer; this record; handover `reviews/2026-12-12-signals-handover-c1-to-next.md`.
- [x] Private correspondence (NCEI drafts) stays private on the Mac (`research/signals-c1/`); public records hold only "enquiry sent, response pending".
- [x] **No C1 code on main:** this commit changes records only; the C1 code, private-preview tooling and C1 records stay on the C1 branches.

## 3. Branches
- [x] Nothing deleted: no merged C1 branch exists. **Kept (O9):** `signals-c1-assessment` `c20defa8`, `signals-c1-build` `b12010899abaf378419b09208383131698fd78d6` (neither an ancestor of main). Also kept: the seven O3 branches and the two O8 C13 branches. Twelve branches in all.

## 4. Mac and Downloads
- [x] `_review/` C1 packets (8): 24 Git-identical files deleted (273,668 B); 35 unique files (213,868 B; packet requests, diffs, HEAD/SHA256SUMS, logs) moved to `_review/_retained-signals-2026-12-12-c1/` with `RETAINED-LOG.txt` (each moved file's sha256 verified). The eight packet folders are gone.
- [x] Private assets preserved untouched: `_source-data/signals-suvi/`, `research/signals-c1/`.
- [x] Downloads: nothing from this thread present (only `.DS_Store` newer than 11 Dec); nothing removed. `_to_delete/` and Trash left for Chad.
- Mirror sync (main only, preserve-first): results in §8.

## 5. Container
- Named scratch removed during the thread: `/root/c1-private`, `/tmp/c1logs`, `/mnt/user-data/outputs/c1rev2`, staged C1 zip and GPT copies under `/mnt/user-data/uploads/`; test servers on 8898/8899 stopped. Close-out scratch: results in §8. `/tmp/code-sign` kept.

## 6. Project (lean)
- Before: 8 documents, knowledge 67,915 B; all 8 identical to main `dc14c9b` (sha256 checked), so nothing unique could be lost. Results in §8.

## 7. Handover
- [x] `reviews/2026-12-12-signals-handover-c1-to-next.md`; opener in the close-out reply, proposing **C5** (bounded docs-only assessment of a second seismic station, own branch from current main), not started.

## 8. Results after the records commit
- **Records commit** `3c3d1aebe219da068422f7d99a08bcb21c5bd329` on main (commit time 13:47:04 SAST), parent `dc14c9b`: 8 paths, all records (STATUS, START-HERE, HANDOVER, PROJECT-INDEX, plan, checklist, this record, the handover); **0 of the 175 manifest paths changed**; no C1 code. Pages run 48970467914 for `3c3d1ae`: success (completed 1m9s after 13:47:08 SAST). A follow-up records commit adds this section and the PROJECT-INDEX row fix (its sha is in the reply and the next STATUS entry).
- **Mac mirror sync (preserve-first), main only:** 8 paths (2 added, 6 updated). The 6 overwritten files were first preserved in `_sync-preserved/20261212T114721Z-c1-closeout/pre/` (1,778,605 B); all 6 equalled main `dc14c9b` (sha256), so no local edits were lost. 8/8 hash-checked equal to `3c3d1ae` after the copy. No C1 code in the mirror (`signals-suvi.js`, `docs/concepts/SIGNALS-C1-PREVIEW-BUILD.md` absent).
- **Mac `_review`:** as §4 (24 deleted, 273,668 B; 35 retained, 213,868 B). Downloads unchanged.
- **Container (named paths only):** 39 paths removed, 1,047,256,491 B: the six `/tmp/overview-ui-*` test exports of this thread (the overview-0d work earlier in the same session), 15 named `/tmp` scratch files, 17 private SUVI render folders under `/mnt/user-data/outputs/`, and the staged mirror copies under `/mnt/user-data/uploads/`. Disk used fell by 1,114,910,720 B. `/tmp/code-sign` present (→ `/opt/env-runner/environment-manager`). The clone and toolchain are kept; the analysis kernel's own run record (`/home/claude/results`, `/root/claude-science-work`) is left as the plugin's record. The Mac VM's scratch blob list was removed.
- **Project:** see the reply (replaced after this commit, from the final files).

