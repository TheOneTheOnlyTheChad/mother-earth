# Close-out: hub 0.6.26 forest wording and the organic-soil version check (16 Dec 2026)

Claude · SAST clock readings · template `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3. Handover: `reviews/2026-12-16-handover-hub-forest-wording-closeout.md`.

**Chad (16 Dec, verbatim):**
> One final item before cleanup: organic-soil source maintenance, records only. […] File GPT's note unchanged and add a concise research/STATUS and handover entry. Preserve the existing monthly check process while 30 m downloads are pending, then quarterly, plus checks on errata. That cadence is not a running automation. Create no schedule or reminder. Today's early check does not reset the planned check around 25 December. […] No implementation, download, provider contact or deployment is requested now. Once recorded, complete the scoped cleanup and handover under the existing workflow, preserving protected previews and paused work, then hold.

(Full message in the thread; its rules are recorded in `docs/concepts/NATURE-CONTEXT-SOIL-PROPOSAL.md` §5, REGISTER and the handover §4.)

## 0. Delete capability
- [x] Repository attached with read and push at setup (15 Dec); `git push --dry-run` "Everything up-to-date".
- [x] Probes at setup (15 Dec 19:12): refused in Mother Earth and Downloads ("Operation not permitted").
- [x] One batched grant naming both, granted 15 Dec; retest passed, probes removed. Re-probed at this close-out 05:30:53: delete OK in both, probes removed. GPT's folder and `~/mother-earth` not probed.
- [x] Trash not touched.

## 1. Release boundary
- [x] **Hub 0.6.26** (no page release): code only, deployed 15 Dec 20:44:36 (deployment `fe892650…`, version `1da9aeba…`); read back exact `a9f1529e…b616`, 551,905 B; settings unchanged. Record `reviews/2026-12-15-hub-forest-wording-release-record.md`. Landing: main fast-forwarded `a62c0e5a` → `b5919851`; served paths changed since the C7 radar release: **0 of 199**.
- [x] In-force page manifest and verifier unchanged (C7 radar: `8e3d8f28…73f7`, `bc821c13…7175`); page rollback `git revert -m 1 99db054c`; hub rollback to 0.6.25 `d5432318…e24d`.
- [x] Final live evidence: first normal forest run after the deploy (15 Dec 21:11, `ok`, new wording in `/cells/forest`, `/snapshot/forest`, `/place`) by Claude; GPT's fresh public reads 16 Dec 04:48 (PASS). No page verifier rerun: no page path changed (reused evidence: the 15 Dec 199/199 run).

## 2. Records
- [x] GPT files filed unchanged, sha256 equal to GPT's originals: RC review `bbcfdb0a…0b57` + ZIP `d170b19e…d31ed`; post-release review `f11ff4ed…9f5f` + ZIP `96950d3f…04e4`; organic-soil version check `38523b89…9413` (`reviews/2026-12-16-organic-soil-version-check-gpt.md`, GPT's finding, relayed by Chad).
- [x] Each looked up at its exact path in an unfiltered listing of GPT's folder.
- [x] STATUS (16 Dec entries), START-HERE (§2 main and hub, §5, §6.3 rechecks, §6.4 Nature context), PROJECT-INDEX (Nature context row), REGISTER (organic-soil version check), soil proposal §5 (supplementary check, trigger rule, separate decisions). Release record clarified (ships) with a dated note. No SIGNALS plan or checklist change (programme closed; nothing changed there).
- [x] No private correspondence involved.

## 3. Branches
- [x] `hub-forest-wording-rc` (`09744bbb`): ancestor of main `5162314b`, 0 commits outside, tree in main's history; deleted in the GitHub branches page 16 Dec 04:53:50; `ls-remote` 18 branches (`reviews/evidence/2026-12-16-hub-forest-wording-branch-containment.txt`).
- [x] Kept (18): `main`; O3 seven (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`); O8 two C13; O9 two C1 (protected preview); six paused Unified Workspace. Reasons as START-HERE §6.1.

## 4. Mac and Downloads
- [x] `_review/2026-12-15-hub-forest-wording-rc-92dbdaa` and `…-release-09744bb`: three Git-identical files deleted (candidate packet, readbacks, release-record copy = Git blob at `09744bbb`); three unique files (two GPT pointers, the 277,187 B RC packet ZIP) moved to `_review/_retained-2026-12-16-hub-forest-wording/` with `RETAINED-LOG.txt` (280,898 B); both packet folders removed. `_review/` 37 → 36 entries.
- [x] `_sync-preserved/20261216T0255Z-hub-forest-wording/`: the 7,311,360 B delta tar deleted (reproducible; hash in `SYNC-LOG.txt`); log, hash list, comparison and the 11 preserved old-main copies kept.
- [x] Mirror synced preserve-first 16 Dec 04:54:55 to `f59bbfdf` (4806/4806 equal; 11 preserved, all equal to `a62c0e5a`). Final sync to the close-out commit: in the reply.
- [x] Downloads: nothing downloaded in this thread; nothing removed. `_to_delete/` and Trash left for Chad.
- [x] Freed on the Mac: 7,311,360 B (tar) + three Git-identical copies (about 25 KB).

## 5. Container
- [x] Removed by name: `/tmp/hubfw` (203,619,008 B), `/tmp/mirror` (410,000,013 B), `/tmp/me-export` (198,040,491 B), `/mnt/user-data/outputs/2026-12-15-hub-forest-wording-rc-92dbdaa` (293,245 B), `…/2026-12-15-hub-forest-wording-release` (11,236 B), `…/mirror` (7,956,731 B): **819,920,724 B** freed.
- [x] `/tmp/code-sign` present after cleanup (→ `/opt/env-runner/environment-manager`). Clone kept.

## 6. Project (lean)
- [x] Ten documents kept (classification as the handover §6); none removed. Replaced in place: `claude/HANDOVER-CURRENT.md`, `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` (from the repository files). Knowledge before 109,609 of 2,000,000; after: in the reply.

## 7. Handover
- [x] `reviews/2026-12-16-handover-hub-forest-wording-closeout.md` with access verbatim, state and pins, the organic-soil rules, setup, limits, owner decisions and the next action (orient and HOLD).
- [x] Opener in the reply. Clean tree, pushed; final main in the reply.
