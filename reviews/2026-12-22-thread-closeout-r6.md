# Thread close-out: R6 XRS recheck thread (22 Dec 2026)

Claude · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3 · 11:11 SAST (clock reading). Records only.

> **Chad (22 Dec, verbatim, opening):** "Claude — finish the records-only alignment and full thread close-out." … "Keep all thirteen branches and the served files/pins unchanged. Finish pointers, mirror, Project sync, scoped cleanup and a fresh handover."

## What this thread did
- Read in after the ME-013 close-out and held (main `e4eae4cb`).
- **R6 / C28:** acquisition and gate PASS; GPT PASS; wording rev 2; GPT PASS; records-only merge `0aeadbfb` on Chad's Approve line; closed out; GPT's close-out sync PASS.
- **This wrap-up:** GPT's latest backlog adopted; the Sargassum and Mars HCl planning records filed; fresh handover.

## 0. Delete capability
- [x] Repository attached with push access. The first request was denied ("[Unauthorized Access]") and succeeded after Chad authorised it in chat. Push dry run passed.
- [x] Delete was refused at read-in (08:43 SAST), then granted once for `~/Documents/Mother Earth` and `~/Downloads`. Probe at 11:09 SAST: write and delete passed in both. No new grant was needed. GPT's folder and `~/mother-earth` were not probed.

## 1. Release boundary
- [x] No page release in this thread. ME-013 (merge `5f84b953`) is still the last. The served comparison on a clean export is in the close-out reply. Live verifier not rerun: no served file changed.

## 2. Records
- [x] **Main before this wrap-up:** `3008faf77ac0805d9a73d82db2016360260dc9bf`, as GPT's instruction expected; no unexpected movement.
- [x] **GPT's instruction** filed unchanged: `reviews/2026-12-22-records-sync-and-closeout-instruction-gpt.txt` (3,463 B, `1bfa036d138f010c493442a2f9dcbca9cb3c86706d7809c94e4094dfc72e58b7`).
- [x] **Backlog:** GPT's master adopted unchanged, 71,115 B, `5864c9d7b49c528ada2712107d1e60fe139fd9e6c462a68910c06afd84015fa3`. Against the 68,181 B copy: the current-work line, ME-040, ME-041 and ME-047 were refreshed; ME-048 was added; the SPEC-016 source notes were refreshed and SPEC-017 added. Its current-work line says it awaits Claude's adoption, because it was written first; this commit adopts it.
- [x] **Planning intake:** two current specs, the access report, the earlier Sargassum audit and GPT's custody README filed unchanged. Hashes, historical drafts and private pointers are in `docs/research/2026-12-22-sargassum-mars-hcl-intake/SOURCE-INDEX.md`. **Raw data and private archives are not in Git.**
- [x] **Handover:** `reviews/2026-12-22-handover-r6-closed-backlog-hold.md`. Pointers updated in START-HERE, HANDOVER.md, PROJECT-INDEX and STATUS.

## 3. Branches
- [x] 13 heads, all kept. `xrs-r6-recheck` was already retired at the R6 close-out (O25). No other cleanup target.

## 4. Mac and Downloads
- [x] No packet from this thread is left in `_review/`. The R6 packet (7 files, all equal to Git blobs) is in `_to_delete/` for Chad.
- [x] No scratch from this thread is left in Downloads before the final sync; the final sync's own scratch folder is removed after checking.
- [x] Mirror synced preserve-first at the final commit (result in the close-out reply). Trash and GPT's originals untouched.

## 5. Container
- [x] Named scratch only. `/tmp/code-sign` kept.

## 6. Project (lean)
- [x] The same ten documents. `claude/HANDOVER-CURRENT.md` replaced in full; `claude/START-HERE.md` and `claude/PROJECT-INDEX.md` replaced. The two unselected specs are not added.

## 7–8. Handover and final report
- [x] Final main, the served comparison, mirror and Project results and the complete opener are in the close-out reply. **HOLD.**
