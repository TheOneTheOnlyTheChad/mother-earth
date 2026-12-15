# SIGNALS C7 radar close-out (15 Dec 2026)

Claude · times SAST · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**. Evidence: `reviews/evidence/2026-12-15-signals-c7r-closeout/` (`containment.txt`, `cleanup-measurements.txt`).

**Chad's instruction (15 Dec), verbatim:**

> GPT’s post-merge review is PASS. File the review and evidence unchanged, then proceed with bounded radar cleanup and handover. Preserve Mac source originals and one retained evidence set; delete only redundant working copies and the three contained radar branches after rechecking containment. Reconcile the approved completion scope into the current records and Project copies. Preserve C1, all unique paused UI work and outstanding gates. Include current pins and access/setup instructions in the handover; the next thread reads in, checks access, reports and holds.

## 0. Delete capability (first)
- [x] **Repository:** attached with read and push for the whole thread; pushes to main succeeded this session.
- [x] **Probes, cleanup folders only:** written and removed in `~/Documents/Mother Earth` and `~/Downloads` at 18:24:53 (the session's earlier batched grant was still active; no new request). No probe in GPT's folder or `~/mother-earth`.
- [x] Trash untouched; `_to_delete/` untouched.

## 1. Release boundary
- [x] **Merge** `99db054c4dc866264ea7fe92756d146de25e4e49`: parents `3b0b531d` and RC head `b786c8db0f4c7fba7ac1b3636f53fdbaf5708219`; served candidate `b6835f35f066fd9cd654dd9daea67bec7b38916a`; merge tree equals the RC head tree.
- [x] **Pages:** #1440 merge (17:29:46, success); #1441 `8c79c070` (records, success). Every later commit is records only: **0 of 199 served paths changed** (`--check` on a clean export of `99d0fc3e`: "equal: 199 paths; added 7, changed 2, removed 0").
- [x] **In force:** manifest `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json` (199 paths, 32,862 B, `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7`); verifier `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js` (24,986 B, `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175`); rollback `git revert -m 1 99db054c` (C6's pins then apply).
- [x] **Verification:** Claude, foreground Chrome, 17:30:39–17:32:13: manifest_ok, **199/199** (fresh at release; reused here because no served path changed since). GPT post-merge: 11 fresh Git checks passed and a live smoke (its own evidence).
- [x] Hub 0.6.25 untouched.

## 2. Records
- [x] **GPT post-merge review filed unchanged:** `reviews/2026-12-15-signals-c7r-post-merge-review-gpt.md` (6,634 B, `fd40b85dfe60d839497455eba7c43aa9d6bed12790973784b5b71654a5f20ca8`) and its evidence zip (193,249 B, `b81cc75ce781d364ba90b9f7017ca58c5ba17697c21e776cc3c75b5bc230a0ce`), both equal to GPT's originals; commit `bb30b622`. Located at their exact paths in GPT's folder (newest files).
- [x] **Approved completion scope reconciled into main:** Chad's scope decision (branch `signals-scope-decision` at `4a5e23f5`: the record, plan rev 2.06, checklist rev 203) merged with `--no-ff` as `99d0fc3e` (records only), as GPT's post-merge review asked (keep the branch until its unique records are safely reconciled).
- [x] **Current state reconciled; history kept as written:** plan **rev 2.07** (§1 C7 radar row; in-force pins now C7 radar, C6 historical; §C7 heading; §3; §8; §9); checklist **rev 204**; START-HERE §0, §2, §3, §5, §6.1 (O13, O14), §6.2 (bounded-finish statuses), §6.3 (C7 radar limits); PROJECT-INDEX; HANDOVER.md; STATUS; the release record's header (post-merge PASS).
- [x] **Private stays private:** the 14 radar source files stay in `_source-data/signals-sentinel1-c7r/`; the review renders and VM run records in the Mac retained set.

## 3. Branches
- [x] **Containment** against main `99d0fc3e` (rechecked immediately before deletion): `signals-c7radar-assessment` `69be0286`, `signals-c7r-build` `b6835f35`, `signals-c7r-rc` `b786c8db`: each an ancestor of main, 0 commits outside (GitHub's page also showed 0 ahead).
- [x] **Deleted at 18:24** in the GitHub branches page (browser pane); `git push --delete` was refused by the proxy. `ls-remote` shows no `signals-c7*` ref; local copies removed. **O13.**
- [x] **Kept (19 including main):** O3's seven; O8's two C13; O9's two C1 (protected preview); the six Unified Workspace branches (paused, unique UI work); `signals-scope-decision` `4a5e23f5` (now contained in main, but outside this instruction's three; for the next close-out).

## 4. Mac and Downloads
- [x] **Originals verified:** `_source-data/signals-sentinel1-c7r/` SHA256SUMS **14/14 OK**; kept.
- [x] **Review packets:** twelve C7 radar packets, 89 files (15,174,506 B). **29 Git-identical** (482,181 B) re-hashed against main's blobs, then removed. **60 unique** (14,692,325 B) moved to `_review/_retained-signals-2026-12-15-c7r/` and re-hashed 60/60. Logs: `RETAINED-LOG.txt`, `GIT-IDENTICAL-REMOVED.tsv`, `INVENTORY-BEFORE.tsv`, `CLASSIFIED.tsv`. The UW packets and earlier retained sets untouched.
- [x] **Downloads:** one exact duplicate of a Git file (`c7r-cdse-odata-s1-exactcrop.json`, 107,273 B) removed; nothing else radar-related.
- [x] **Mirror, preserve-first** from `170cc8f8` (the C6 close-out sync point) to `c666ec18`, at 18:36: **131 added, 13 updated, 7 already current; 151/151 verified by hash.** All 13 earlier copies (2,767,235 B) preserved in `_sync-preserved/20261215T1635Z-c7r-closeout/pre/` with `sync-log.txt`, `list.tsv` and `sync.py`. Five were flagged as differing from `170cc8f8` (START-HERE, STATUS, PROJECT-INDEX, plan, checklist); each is byte-identical to main's own later version (`3b0b531d`, the UW-selection records, synced by the paused thread), so **no true local edits**. Later records commits are synced the same way; the result is in the reply.

## 5. Cloud, VM and container
- [x] **Mac VM claude-science workdir:** 33 files (14,606,251 B) removed after the three VM run JSONs (r1, run0, A1) were retained on the Mac (`mac-vm-only/`, hashes verified). The VM renders were regenerable working copies.
- [x] **Cloud claude-science results:** 41 files (16,591,104 B) removed; the one cloud-only result (the A1 fixtures run) retained on the Mac first (`cloud-only/`).
- [x] **Container: explicit inventory of 70 named paths, no wildcard sweep of `/tmp`:** 28,223 files, 1,688,747,731 B removed (staged Mac sources and GPT files, exports, logs, screenshots, scratch). This session's `/mnt/user-data/outputs` (161 files, 32,241,307 B) removed by its folder.
- [x] **Kept:** `/tmp/code-sign` (listing identical before and after), the clone, the toolchain. No local server running. The two UW scratch copies named in the pause checkpoint (`/home/claude/base-2d`, `/tmp/m`) were not present in this container.

## 6. Project (lean)
- [x] **Before:** 10 documents, knowledge 105,509. Three copies held Project-only text (the paused-thread handover, the START-HERE pause and scope banners, two PROJECT-INDEX lines). The handover is in Git on `uw-stage2d-earth` (`reviews/2026-12-15-handover-paused.md`); the banners and lines are kept verbatim in `docs/archive/project-2026-12-15/PROJECT-ONLY-TEXT.md`. The plan and checklist copies were the scope-decision versions, now on main.
- [x] **Replaced at 18:36–18:37 from `bc8a293b`**: HANDOVER-CURRENT (from `reviews/2026-12-15-signals-handover-c7r-to-next.md`), START-HERE, PROJECT-INDEX, plan rev 2.07, checklist rev 204. Each Project version hash equals the Git file's sha256. Kept unchanged: WORKING-RULES, MOTHER-EARTH-WORKFLOW, the master spec, the UW spec rev 3 and the UW pause checkpoint (paused work kept at hand). None removed.
- [x] **After:** 10 documents, knowledge 110,193.

## 7. Handover
- [x] `reviews/2026-12-15-signals-handover-c7r-to-next.md`: roles; the access paragraphs verbatim; current pins; reading order; folders; setup and expected results; limits, owner decisions, gates and remaining work.
- [x] **Next action:** read in, check access, report and HOLD. Nothing prepared or started.
- [x] The opener and the final main are in the reply.

## Carried (not resolved here)
- **C7 radar limits:** 191 B module headroom; ~33 h after Landsat; A1's residual upward bias; noise-floor exclusions; layover; relative offset only; untested phones, Safari, VoiceOver, real bfcache, slow networks, Pages compression.
- **C1 gates:** NOAA/NCEI (D4); XRS check on or after 18 Dec (raise, don't act); public RC; GPT; Chad's line. Carried as blocked while unresolved.
- **Unified Workspace (O14):** paused and preserved; resumption is Chad's.
- **Owner decisions** O1–O3, O5–O9; O13's remainder. ATAP (O6): only after 15 Jan 2027, drafted to Chad first.
- **SIGNALS:** C16 and C3b closed (not delivered); C9, D6, C11, C12, C14 deferred; C10, C15 blocked backlog; V1–V4, G11, F11 on the control-centre track. The SIGNALS programme close-out and the next spec are Chad's to call.
