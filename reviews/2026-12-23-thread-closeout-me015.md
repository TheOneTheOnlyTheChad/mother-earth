# Thread close-out: ME-015 health assessment and fixes A–D (22–23 Dec 2026)

Claude · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3 · 10:11 SAST, 23 Dec (clock reading). Records only.

> **Chad (23 Dec, verbatim, opening):** "Bro, please complete the normal records-only close-out of ME-015 fixes A–D and this thread. GPT's post-release review is PASS; no rollback recommended. Broader ME-015 stays open. No next feature is selected."

## What this thread did
- Retired Unified Workspace and corrected two REGISTER entries (22 Dec), each closed with its own record.
- **ME-015 assessment:** revised once, GPT PASS, merged `c36ed5cf`.
- **ME-015 fixes A–D:** preview (revised once, fix C), RC, release `233523aa`, GPT post-release PASS.
- **This close-out:** master adopted and reconciled, reviews filed, Moving Earth revision 3 filed, two branches retired, Mac and Project tidied, handover written.

## 0. Delete capability
- [x] Repository attached with push access; push dry run passed 23 Dec.
- [x] Probes, 10:07 SAST: Downloads write and delete passed. **Mother Earth delete was refused**: the earlier grant had lapsed.
- [x] One grant requested, for Mother Earth only, and given. Retest passed; probes removed. GPT's folder and `~/mother-earth` were not probed.

## 1. Release boundary
- [x] Merge `233523aa5dc90bce505bfe667d4fd4ed9dbfea5c`, parents `b8a884c0` and approved head `4609af6b`; merge tree equals the approved tree. Three served files changed.
- [x] Pages run `51274266327`, success 09:18:44 SAST. Served paths changed since the release: 0 of 214.
- [x] In force: manifest `100717bc…6842`, verifier `976b17d1…9845`. Rollback: `git revert -m 1 233523aa` on a branch, on Chad's own Approve line; UX tidy pins then apply.
- [x] Final live run after the records build: **in the close-out reply**, because it can only happen after this file is committed.

## 2. Records
- [x] **GPT's master v64** adopted unchanged first, at `6d51e008e28d56ae87148c9254ade7c0407afe75`: 87,402 B, `9d35341cd6a723627f866060a1bbd4765483290fce120f5fc71b0cbb695e98fe`.
- [x] **The same master reconciled:** 88,080 B, `e6a085bb6e11d59acd9e8c89f1dc4c72c058243655df877e4cc0cf54a4fc3679`. Six lines change: current work, ME-015, ME-018, ME-049 and two in the SPEC-018 section. Exact diff: `reviews/evidence/2026-12-23-me015-fixes-closeout/master-v64-to-closeout.diff`. Awaiting GPT's sync.
- [x] **GPT's post-release review** filed unchanged: 7,984 B, `cac68819972f30c2b17ab3970476e6a31a92045336b0798e0968051481646d5e`; evidence zip 80,213 B, `0b274f35125c25972dc2a06986afea995b87dd7e1bdf7a5dccfc07b95084fd12`. 16 of 16 listed payloads match, and the review inside equals the filed copy.
- [x] **Moving Earth revision 3** filed: `docs/concepts/MOVING-EARTH-SPEC-REV3-2026-12-23.md`, 42,721 B, `bc80e561cee4307b53715fb7af224cb901adcd09a40303fc276505152d146096`, equal to GPT's prepared copy. The original, revision 2, the exact revision 3, the Chrome report, the evidence ZIP and the raw sample stay private in GPT's folder. His filing review stays there too: Chad asked for it to be read, not filed.
- [x] STATUS, START-HERE, HANDOVER.md, PROJECT-INDEX and the RC record §10 updated. SIGNALS plan and checklist: not applicable, because no SIGNALS item changed.
- [x] Private correspondence: not applicable, because there was none.

## 3. Branches
- [x] Containment at main `6d51e008`: `me015-fixes-preview` `963faf598df1b7cf31ad0c10bbb1a27e56cafe4a` and `me015-fixes-rc` `4609af6b6797600b5fe96dcd34229ceb33c22643`, both ancestors of main with 0 commits outside.
- [x] Both deleted on GitHub's branches page, 10:08 SAST. **12 → 10 heads.** Both tips are still reachable from main.
- [x] The nine retained feature heads did not move. List and reasons: handover §3 and `START-HERE.md` §6.

## 4. Mac and Downloads
- [x] **Review copies:** 95 files in seven packets from this thread. **89 deleted, 4,458,012 bytes**, each first matched by sha256 to a blob in main's history. Six kept in `_review/_retained-2026-12-23-me015/`: five checksum lists and one REGISTER diff.
- [x] `_review/`: 147,168,165 → 142,707,000 bytes. Older packets from earlier threads (Unified Workspace, Sun and PRIVATE SIGNALS folders) were not touched.
- [x] **Downloads:** `ADIS.tenv3` (1,103,436 B) matched the member in GPT's private ZIP by sha256 and was removed. macOS did not refuse. My own transfer files were removed. Nothing else there was touched.
- [x] Trash, `_to_delete/` (234,674,198 B, Chad's) and `_preserved/` (748,697,359 B) untouched. The Unified Workspace bundle's hash was rechecked and matches.
- [x] Mirror synced preserve-first at the final commit: **result in the close-out reply.**

## 5. Container
- [x] Named scratch only: `/tmp/f15`, `/tmp/me015`, `/tmp/rc15`, `/tmp/x15`, `/tmp/live-verify.json`, `/tmp/an.py`, `/tmp/cls.py`, `/tmp/master-v64.md` and this thread's transfer files in `/mnt/user-data/outputs`. Space freed: in the close-out reply.
- [x] `/tmp/code-sign` present and kept. Clone and toolchain kept.

## 6. Project (lean)
- [x] Eight documents before and after, all classified **keep**: five governing, three SIGNALS while C1 public is tracked. None removed; none added.
- [x] `claude/HANDOVER-CURRENT.md`, `claude/START-HERE.md` and `claude/PROJECT-INDEX.md` replaced. Size figures: in the close-out reply.

## 7. Handover
- [x] `reviews/2026-12-23-handover-me015-fixes-closed-hold.md`. Opener in the close-out reply.
- [x] Clean tree, everything pushed, final main: in the close-out reply.

## Outstanding, with the reason
- **A second copy of the Unified Workspace bundle** on another disk: needs a disk from Chad.
- **ME-014 device and browser checks:** untested, accepted by Chad for this release.
- **Three carried suite failures:** the same on main before this work; not investigated.
- **GPT's sync of the reconciled master:** his step.

**HOLD.** No next feature is selected.
