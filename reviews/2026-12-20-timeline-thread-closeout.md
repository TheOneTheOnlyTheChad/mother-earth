# Timeline thread close-out (19–20 Dec 2026)

20 Dec 2026, about 06:05 SAST (clock reading) · Claude. Records only. Checklist from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3. Handover: `reviews/2026-12-20-handover-timeline-closeout.md`. The feature close-out was done on 19 Dec: `reviews/2026-12-19-timeline-tiles-closeout.md`.

**Chad (20 Dec), verbatim:**
> Finish the full thread close-out: preserve and hash-check unique evidence, move only verified redundant review packets to `_to_delete`, and prepare the final handover/opener.
> Adopt GPT's latest 60,027 B master backlog. Refresh the governing Mac and Project copies too: GPT found older versions of the general Mac `START-HERE.md` and `docs/BACKLOG.md`. Verify their identities against the authoritative records.
> Carry the final main, 19-branch inventory, 210-file pins, explicit untested device deferrals, retained limitations and blocked/paused work into the handover. Preserve standing authorization, check actual tools/session grants, and retain the exact-candidate production-approval rule.
> Next thread: Tides layout assessment, docs only. After orientation, assess the released page against the visual family used for SIGNALS, Moon, Sun and Timeline. Recommend useful control grouping, viewer layout and progressive disclosure; keeping the existing layout is a valid outcome.
> Preserve the tide model, controls, reference-image provenance, dedication and fallbacks. Return annotated desktop/tablet/phone mockups, proposed decisions, affected files, budgets and acceptance checks for GPT. Implementation remains a later decision.
> Complete this thread's handover first; the assessment belongs in the new thread.

## 0. Access and delete capability
- **Repository:** attached with push; `git push --dry-run` was up to date at 06:01 SAST.
- **Delete:** a probe file was created and removed in `~/Documents/Mother Earth` and in `~/Downloads` at 06:01 SAST; both OK. The earlier session grant was still active, so no new request was needed. No probe was written in GPT's folder or `~/mother-earth`, which is not connected this session.
- **Other surfaces checked:** built-in browser pane (signed in to GitHub); Chrome extension (one browser, in use); Cloudflare, read only (two Workers; `mother-earth` last modified 15 Dec, hub 0.6.26); the Project tool.

## 1. Release boundary
- **Release:** merge `e18856ac` (parents `d0185dfa` and approved RC `e486786b`). The merge tree equals the RC tree. Pages run `50504514605`, deploy done 17:25:04 SAST on 19 Dec.
- **Served paths changed since the release:** 0 of 210 (clean-export `--check` equal at `40cebabf`; GPT confirmed all 210 blobs on 20 Dec).
- **Pins in force:**
  - manifest `670a11ea…9c11` (210 paths);
  - verifier `9239ce6b…f711`.
  - Rollback: `git revert -m 1 e18856ac`, then the Sun pause pins apply.
- **Live evidence:**
  - Claude's pinned runs, 210/210 (19 Dec, 17:25 and 17:30), **reused**;
  - GPT's HTTP audit, 210/210 (19 Dec, 18:21–18:26), **reused**.
  - No new live run was needed: only records commits followed, and the clean-export check is equal.

## 2. Records
- **GPT's close-out synchronization (20 Dec, PASS for the feature close-out)** is filed unchanged:
  - the note: `reviews/2026-12-20-timeline-closeout-sync-gpt.md`, sha256 `b6cae147…cd0f`, 6,005 B;
  - its evidence zip: `reviews/evidence/2026-12-20-timeline-closeout-sync-gpt/TIMELINE-CLOSEOUT-SYNC-EVIDENCE-2026-12-20.zip`, sha256 `c5306201…a4ca`, 720,363 B; its own `SHA256SUMS-GPT.json` verifies 13/13.
  - Both are byte-equal to the Mac originals.
- **Backlog:** `docs/BACKLOG.md` is GPT's latest master, adopted **unchanged**: 60,027 B, sha256 `88dd175a…fb1c`, equal to the copy in his zip. It differs from the previous repository copy only in GPT's dated synchronization paragraph. Later, on Chad's instruction (20 Dec), only its current-work line was aligned to the Tides docs-only assessment in the next thread. ME-010, SPEC-010–015, ME-014 (with the Timeline and Sun deferrals), ME-020 and ME-045 (closed) are kept.
- **Other records updated:** STATUS, START-HERE (§0, §2 Main, §5 Next) and PROJECT-INDEX. The handover replaces `claude/HANDOVER-CURRENT.md`.
- **Private correspondence:** none this thread.

## 3. Branches
On Chad's later instruction (20 Dec), `sun-completion-assessment` `712ef375` was rechecked in fresh main (ancestor of `cd8ddfdc`, 0 commits outside) and retired in the GitHub branches page about 06:16 SAST (O21; `reviews/evidence/2026-12-20-timeline-thread-closeout/branch-retirement.txt`). There are now **18** remote heads; the three Timeline branches were retired on 19 Dec with containment evidence (O20; `reviews/evidence/2026-12-19-timeline-tiles-closeout/`). The kept branches and their reasons are in handover §3.

## 4. Mac and Downloads
- **`_review/`:** this thread's six packets and three tars were verified and moved to `_to_delete/2026-12-20-timeline-review-packets/`.
  - The packets hold 207 files; 195 are Git-identical, and each tar equals its folder.
  - In total 210 files, 75,212,314 B were moved.
  - The 12 unique metadata files are kept in `_review/_retained-2026-12-19-timeline/` (12/12 OK).
  - Log: `reviews/evidence/2026-12-20-timeline-thread-closeout/mac-review-cleanup.md`.
- **Mirror:** synced preserve-first to `b969582f`: 5,917/5,917 equal after the sync. 202 files were missing; 7 differed, and each differing copy was an older Git blob with no local edits, including the governing `START-HERE.md` and `docs/BACKLOG.md` GPT flagged. Log: `reviews/evidence/2026-12-20-timeline-thread-closeout/mirror-sync.md`. The mirror was then brought to the final records head. That includes the governing copies GPT flagged (`START-HERE.md`, `docs/BACKLOG.md`). Results are in `mirror-sync.md` beside the cleanup log, written in the final records commit, and in the close-out reply.
- **Downloads:** only this thread's temporary inventory and sync files were used there, and they were removed. Trash and `_to_delete/` are left for Chad.

## 5. Container
Named scratch paths are removed at the end: `/tmp/tlprev`, `/tmp/rz`, `/tmp/rel`, `/tmp/certs`, `/tmp/mirror`. `/tmp/code-sign` is kept and checked. The clone and toolchain are kept.

## 6. Project (lean)
- **Before:** 10 docs, knowledge 122,929 (of 2,000,000).
- **Replaced in place:** `claude/HANDOVER-CURRENT.md`, `claude/START-HERE.md`, `claude/PROJECT-INDEX.md`.
- No documents added or removed. The after-figure is in the close-out reply.

## 7. Handover
`reviews/2026-12-20-handover-timeline-closeout.md`: roles; access verbatim, with the standing repository attachment; the tools checked; state and pins; reading order; folders; setup and expected results; limits; owner decisions; next action (the Tides layout assessment, docs only). The opener is in the close-out reply.
