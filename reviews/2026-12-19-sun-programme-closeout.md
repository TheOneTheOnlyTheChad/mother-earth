# Sun programme close-out (S15)

19 Dec 2026, records only, about 10:00 SAST. Claude. No served file changes; no hub action; no provider contact.

## 0. Chad's instruction (19 Dec), verbatim

> GPT's post-release review is PASS. I explicitly defer WP4 and accept Safari/iPhone/VoiceOver and remaining device checks as untested.
> Proceed with records-only Sun close-out:
>
> * File GPT's RC and post-release reviews/evidence unchanged. Correct the statement that no RC review was returned; preserve the actual receipt/filing dates.
> * Mark S12 delivered, S13 explicitly deferred under ME-014, and S15 closed. Preserve scientific qualifications, S14b history and B's blocked status.
> * Recheck ancestry before retiring only `sun-pause-preview` and `sun-pause-rc`.
> * Then consolidate using GPT's latest 53-item master backlog, archive the old bodies and update pointers. Return the exact records head for synchronization, then HOLD before the next tab.

## 1. GPT reviews filed unchanged

| Review | Verdict | Saved on the Mac (SAST) | Repository copy | sha256 (byte-checked against the Mac) |
|---|---|---|---|---|
| RC review | PASS for Chad's exact-candidate decision (`7e4e36ea`) | 09:17:57, zip 09:18 | `reviews/2026-12-19-sun-pause-rc-review-gpt.md`; `reviews/evidence/2026-12-19-sun-pause-rc-review-gpt/` | `9150c3e8206da5cff9da6fc872aaab07b0049c6f880730f2b2b7a9dd2998324b` (7,749 B); zip `d4cc81175dd23b3f1786686415e426342d619a34a0f69b1ebab049dba13660b5` (77,823 B; 27/27 manifest entries verify) |
| Post-release review | PASS for the released payload; no rollback | 09:48:57, zip 09:50 | `reviews/2026-12-19-sun-pause-post-release-review-gpt.md`; `reviews/evidence/2026-12-19-sun-pause-post-release-gpt/` | `9a623d4eadbd143c8489286347eed387a75c3ff6ba2361eff4b30c1cfe1e7dfc` (8,753 B); zip `2710ef5a6f256927950a209f2695186d4585ad611531a19c68c683f8a98b59e5` (88,742 B; 19/19 verify) |

**Correction.** At release Claude wrote in `docs/concepts/SUN-PAUSE-RC.md` that GPT's RC review "was not returned before Chad's Approve line". That was wrong: the RC PASS was saved on the Mac at 09:17:57 SAST, before the Approve line and before the merge (09:23:54 SAST). Claude had not read it when merging. Both reviews were read and filed only now, at close-out, after the release; nothing is backdated. The RC record §8 carries the correction and the timeline.

## 2. Sun dispositions (`docs/concepts/SUN-CHECKLIST.md` rev 6)

- **S12 delivered, live:** Sun globe hidden/offscreen pausing, merge `4f4f797d9ca37bd4b0cb9897055a1a28b97dab78` of RC `7e4e36ea991ad14067b0c7af1b51700b1016bad5` (served candidate `ef83ebe4`); live 208/208 (Claude's pinned run; GPT's fresh 208-path HTTP audit). Moon idle pausing remains a separate decision, not taken.
- **S13 explicitly deferred** by Chad under E6, outside the Sun completion scope, carried in backlog **ME-014**: Safari, iPhone touch and rotation, VoiceOver and the remaining device and hardware checks are **untested**, not passed. Desktop Chrome looks by Claude and GPT do not stand in for them.
- **S15 closed.** S9/S11 (B / IS☉IS) stay **blocked backlog outside Sun** as **ME-003**: `sun-isois-proto` `95115389` and the private assets unchanged, every use and publication gate kept. S14 closed; S14a accepted; S14b's dated 19 Dec pass and its coverage-gap history kept; S17 dispositions carried (Recent prefetch kept; `_probe()` kept; the ~0.85° SPDF difference an accepted limitation with reconciliation unverified and no empirical correction; A/C scientific qualifications carried).
- Carried release limits: no-IO late-start sizing delay (pre-existing); `no-draw-wait` break not caught (draw guard kept); without IntersectionObserver, pausing follows page visibility only; a visible idle globe still draws; canvas unhide is not proof of screen paint.

## 3. Current release pins

Manifest `reviews/evidence/2026-12-19-sun-pause-rc-manifest.json` (208 paths, 34,179 B) `e7c2547e8b5376ad3e717ca13a7b56227451a7bc6002d5b0cfcd8ab202682927`; verifier `reviews/evidence/2026-12-19-sun-pause-rc-live-verify.js` (25,853 B) `b1f62851abc27118987b38f4d113a21982f312be9b2a699182b12a5b7315fd4a`. The Sun viewer pins `6800446f…bfff0c` / `76c58a2d…cb86` are historical and the rollback reference (`git revert -m 1 4f4f797d`, on Chad's Approve line only).

## 4. Branches

Rechecked at 09:59 SAST against main `2845bca7`: `sun-pause-preview` `ef83ebe4` and `sun-pause-rc` `7e4e36ea` are both ancestors of main with **0 commits outside**, so every commit stays reachable from main and no bundle was needed. Both deleted in the GitHub branches page (browser pane), about 10:00 SAST; `ls-remote` then lists 19 branches, none of them `sun-pause-*` (`reviews/evidence/2026-12-19-sun-programme-closeout/branches-after.txt`).

Kept: `sun-isois-proto` (ME-003) and every unrelated branch. **`sun-completion-assessment` `712ef375` was not retired** (not named in Chad's instruction); it is also an ancestor of main with 0 commits outside, so it holds nothing unique. Its retirement is Chad's call.

## 5. After this

The records-only backlog adoption follows (`docs/BACKLOG.md`). Then HOLD before the next tab. Flags only: NOAA XRS recheck (C1 gate) due now; organic-soil check around 25 Dec; ATAP after 15 Jan 2027, drafted to Chad first.
