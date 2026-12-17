# GloTEC thread close-out (17 Dec 2026)

17 Dec 2026 · Claude. Times are SAST from a clock reading (UTC where marked). Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**. Handover: `reviews/2026-12-17-handover-glotec-closeout.md`.

**Chad (17 Dec, verbatim):**
> Bro, GPT’s post-release check is PASS. File his review and evidence unchanged, then proceed with scoped cleanup and handover. Correct the stale GloTEC startup line and update the current pointers.
> Recheck containment, then delete only the three merged GloTEC branches; expected count returns to 18. Preserve the private source, unique evidence, C1 protections and paused Unified Workspace branches.
> Sync the Mac preserve-first and update the Project. Report final main, pins, branch inventory and cleanup results. Carry all open limits and direction notes, then HOLD—no next spec selected.

## 0. Delete capability
- [x] Repository attached with read and push at the thread's start (16 Dec); pushes to main worked on 16 Dec (release) and this close-out. The proxy refuses ref deletes (403), as recorded since 12 Dec; branches are deleted in the GitHub branches page.
- [x] Probe delete 17 Dec 05:13:52 SAST: `~/Documents/Mother Earth` OK, `~/Downloads` OK (the session's delete grant was active; no new request needed). Probes removed. GPT's folder and `~/mother-earth` not probed.
- [x] Trash not emptied; `_to_delete/` left for Chad.

## 1. Release boundary
- [x] Merge `2d49037dfb603563a265d9ffb8aabb7fca0fed12`, parents `1476930533ab9d184ce5305bb32e53b0445a736d` and approved RC head `e47437976b9eaa5fad1d5bb548cb6202fab0e4c9`; merge tree = RC tree `d1737d54…`; served candidate `1a9fe4077685e0ab10c0dc0d09791ae6ab5c3c85`.
- [x] Pages run `49829355116` success 16 Dec 17:13:04 SAST. Served paths changed since the release: **0 of 202** (`cd94e604` and this close-out touch records only; no record path is in the manifest).
- [x] In force: manifest `reviews/evidence/2026-12-16-glotec-rc-manifest.json` (202 paths, 33,603 B, `e90e809cd98ea34a8ac56981390c10fa5c18c2c2dbf7fdbf4f5d83dc781c7b46`); verifier `reviews/evidence/2026-12-16-glotec-rc-live-verify.js` (25,297 B, `ae1fabb4afbdf5186bbc9b835c3be112c91bfd4c8e06ff03fc363b13026c4481`). Rollback: `git revert -m 1 2d49037d` on a branch, released only on Chad's Approve line; C7 radar's pins (`8e3d8f28…73f7`, `bc821c13…7175`, 199/199) then apply.
- [x] Live runs: Claude 16 Dec 17:17:27–17:18:37 SAST, pinned verifier unchanged in the foreground built-in browser tab, manifest_ok true, 202/202 (fresh). GPT 17 Dec: 202/202 by direct HTTP, pins re-fetched equal, live browser smoke incl. legend sizes (GPT's, independent). No further live run was needed at close-out: nothing served changed.

## 2. Records
- [x] GPT post-release review filed unchanged: `reviews/2026-12-17-glotec-post-release-review-gpt.md` (5,528 B, `3798a18cd02a2e80031c40b634ab80413fa906976a60be14a5894e20eda10d1d`) and `reviews/evidence/2026-12-17-glotec-post-release-review/GLOTEC-POST-RELEASE-REVIEW-EVIDENCE-2026-12-17.zip` (44,569 B, `c4337237c620e7d4cde4ba01b2dd06d3a2b839e76126af64a3ffbbadba79e0a9`), equal to GPT's originals. Every GloTEC GPT review of this thread is filed (spec intake, Chunk A review and rev 2 recheck, Chunk B review, rev 2 and rev 3 rechecks, final RC, post-release), each looked up in an unfiltered listing of GPT's folder.
- [x] Stale startup line fixed: START-HERE §5's "GloTEC (16 Dec, branch work only) … Not merged or deployed" replaced with the released state (GPT's one correction). START-HERE header, §0 handover pointer, §2 live state, §5, §6.1 O15 and new §6.3a GloTEC limits updated; PROJECT-INDEX GloTEC row and direction notes; release record §5–§6; REGISTER; STATUS.
- [x] No private correspondence in this thread; the private source stays on the Mac.

## 3. Branches
- [x] Containment 17 Dec 05:14:21 SAST (tips by `ls-remote`): `glotec-assessment` `fd43ea7d`, `glotec-preview` `69dc916c`, `glotec-rc` `e4743797`, each an ancestor of main `cd94e604`, 0 commits outside (`reviews/evidence/2026-12-17-glotec-closeout/containment.txt`).
- [x] `git push --delete` refused by the proxy (403); deleted in the GitHub branches page (browser pane), all three showing "Deleted". `ls-remote` 05:15:04 SAST: **18** branches, no `glotec-*` ref.
- [x] Kept (18): `main`; O3's seven (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`); O8 `signals-c13-assessment` `45bc9f0a`, `signals-c13-ui` `4ede7af4`; **O9 C1** `signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089` (C1 protections unchanged); **O14 Unified Workspace (paused)** `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb`, `uw-stage2d-earth-draft` `b31991b2`. Heads equal START-HERE §2.

## 4. Mac and Downloads
- [x] `_review/`: the five GloTEC packets (`2026-12-16-glotec-chunk-a`, `-preview`, `-preview-r1r2`, `-preview-r2b`, `-rc`; 49 files) compared by sha256 against every blob added to main since `14769305`: **31 Git-identical deleted (327,882 B); 18 unique moved** (4,245,029 B: review ZIPs, diffs, GPT pointers, the two preview screenshots, the Chunk A check output and the rename-failure note) to `_review/_retained-2026-12-16-glotec/` with `RETAINED-LOG.txt` and `CLEANUP-PLAN.json`; hashes re-checked after each move; packet folders removed. `_review/` 41 → 37 entries.
- [x] **Private source preserved:** `_source-data/glotec-chunk-a/` (NetCDF, GeoJSON, headers, retrieval note), `sha256sum -c SHA256SUMS` OK 17 Dec.
- [x] Mirror sync preserve-first to the close-out commit: result in the close-out reply and the next STATUS entry (log in `_sync-preserved/`).
- [x] Downloads: nothing from this thread (no GloTEC file there); nothing removed. Trash and `_to_delete/` left for Chad. GPT's folder untouched.

## 5. Container
- [x] Removed by name (listed before removal): see the close-out reply (this thread's export, packet and scratch paths under `/tmp` and `/mnt/user-data/outputs/glotec-*`; `/home/claude/spike` kept as the setup toolchain).
- [x] `/tmp/code-sign` checked present after cleanup. Clone kept.

## 6. Project (lean)
- [x] Ten documents kept, set unchanged (classification as the handover §6; GloTEC is closed, so no GloTEC document joins). Replaced in place from the repository files: `claude/HANDOVER-CURRENT.md`, `claude/START-HERE.md`, `claude/PROJECT-INDEX.md`. Knowledge before 110,531 of 2,000,000; after: in the reply.

## 7. Handover
- [x] `reviews/2026-12-17-handover-glotec-closeout.md`: roles, access verbatim, state and pins, reading order, folders, setup and expected results, limits, owner decisions, direction notes, next action (orient and HOLD).
- [x] Opener in the reply. Clean tree, pushed; final main in the reply.
