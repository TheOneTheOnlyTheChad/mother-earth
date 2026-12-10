# SIGNALS C8 close-out (§4 soundscape context), 10 Dec 2026

10 Dec 2026 · Claude · times SAST unless marked UTC. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.1. **Records, branches and cleanup only: 0 of 172 served paths changed. No deploy, acquisition, contact or assessment.**

**Chad's go (summarised):** "Proceed with the full C8 close-out, cleanup and next-thread handover."
- First, check actual delete capability and request one batched session grant before other close-out work. Never empty Trash.
- Correct the release record: GPT's exact clean RC review existed and passed before his approval, and Claude reported not locating it before merging; keep that chronology.
- File GPT's four files unchanged.
- Update the workflow and templates: delete capability, exact review paths, access failures.
- Complete the established cleanup, preserving source data, checkpoints, review evidence and the private history archive.
- Keep GitHub's cached old commits unresolved pending his Support decision.
- Next programme: not selected; the next thread orients and HOLDS. GPT continues in its current thread.

## 0. Delete capability (first)
- [x] **Probe at 18:14:57 UTC.** Delete was refused in all four connected folders (Mother Earth, Downloads, GPT's folder, `~/mother-earth`), and no grant was active.
- [x] **One batched session grant,** requested for all four and granted. In GPT's folder and `~/mother-earth` it was used only to remove the probe file.
- [x] **Retest at 18:15:13 UTC:** delete works; all probes removed. Trash untouched.
- Evidence: `reviews/evidence/2026-12-10-signals-c8-closeout/delete-capability.txt`.

## 1. Release boundary
- [x] **Merge** `0154daeb2225e8addeaca1312843aeafcd04ee0e`.
  - Parents `be0638800311fbf7b2ae6178c4caf2913a0878f4` and approved RC head `bba73d27679f3f3384dbd56732e3358b37b79845`; candidate `7a0bd17429fe38e41579a3b19fe7a2a989384f76`.
  - Merge tree = RC tree (`81453bcc…`, also confirmed by GPT).
- [x] **Deployment and served change.** Pages #1388 was Active and Deployed when read between 18:46:28 and 18:47:10. The exact time is unavailable because the Pages API path is refused by the session proxy; that is an access limit. **Served paths changed since the release: 0 of 172** (records commits `e63c83d` and this close-out's; `--check` equal 172 at each).
- [x] **In force:**
  - manifest `reviews/evidence/2026-12-10-signals-c8-rc-manifest.json` (172 paths, 28,403 B, sha256 `a896f02276ced66102c7c03ba0825b0817b6aff5a9e98e7785f12b07fc973213`);
  - verifier `reviews/evidence/2026-12-10-signals-c8-rc-live-verify.js` (21,811 B, sha256 `1aa08b85b3cb769b5639fefa2923c464aa0f8698b82ea5d4219f2bea4c1f668e`).
  - **Rollback:** `git revert -m 1 0154dae`, on Chad's authority. C3's `859f77e9…6816` and `66d6acfd…3099` then apply.
- [x] **Live runs, all `manifest_ok` true, 172/172, and reused** (no extra run solely for the records):
  - Claude run 1, 18:47:16–18:48:12;
  - Claude run 2, 18:52:21–18:53:17, after the records build. **Its raw report was recovered** from the still-open page (36,309 B, sha256 `f27e8950…d020`), rebuilt in the workspace and proven byte-identical by hash;
  - **GPT, independently** in Node with real network fetches from the Mac, 18:59:59–19:01:23 (post-release review).
- [x] **Hub, read-only:** the hub root reports version **0.6.25** (18:16:31 UTC), unchanged since 24 Nov. The release made no hub change.

## 2. Records
- [x] **GPT files filed unchanged,** each equal by sha256 to GPT's original in `~/Documents/ChatGPT/Mother Earth/`:

| GPT file | Filed at | Bytes | sha256 |
|---|---|---:|---|
| `SIGNALS-C8-CLEAN-RC-REVIEW-2026-12-10.md` (PASS, RC `bba73d2`) | `reviews/2026-12-10-signals-c8-clean-rc-review-gpt.md` | 7,984 | `eec49a1d4f80726f79b478c5aaddbd52a15983c1d9ba533e8817b71f90d30300` |
| `SIGNALS-C8-CLEAN-RC-REVIEW-EVIDENCE-2026-12-10.zip` | `reviews/evidence/2026-12-10-signals-c8-clean-rc-review-gpt/` | 15,107 | `6610e080e55c59343a82e7d9b1e285fcccfef64756221cc6752011dbdfc4f038` |
| `SIGNALS-C8-POST-RELEASE-REVIEW-2026-12-10.md` (PASS, no rollback indicated) | `reviews/2026-12-10-signals-c8-post-release-review-gpt.md` | 5,923 | `92cf3bcc28accdc21d2a915ab80a39ccce6e6828750b0ad90ab845fe3439ca61` |
| `SIGNALS-C8-POST-RELEASE-EVIDENCE-2026-12-10.zip` | `reviews/evidence/2026-12-10-signals-c8-post-release-review-gpt/` | 26,397 | `7feeb42d517fb49a6d8bcd738e7f602cbee7954c7347cff6e4ab25f0728b36a0` |

- [x] **Exact review paths checked** (workflow practice 11): each of the four names Chad gave was read directly, by `sha256sum` and `cat` of the exact path. No review is called missing.
- [x] **Release record corrected** (`reviews/2026-12-10-signals-c8-release-record.md` §1 and addendum §7).
  - GPT's clean-RC review was in GPT's folder from 18:29:48, before Chad's Approve line and the 18:43:17 merge.
  - Claude's pre-merge check piped the listing through `tail -8`, which cut off the `SIGNALS-C8-CLEAN-RC-…` lines. Claude then reported that none was on file.
  - **That was a checking error, not an access failure.** Claude did not read or file the review before the release.
  - STATUS and the plan's release entries now say the same. The original wording stays in Git history.
- [x] **Workflow v1.1** (`docs/workflow/MOTHER-EARTH-WORKFLOW.md`, with change log):
  - practice 1: delete capability discovered and evidenced up front, with one batched grant;
  - practice 11: reviews looked up at their exact paths, never through a truncated listing;
  - practice 12: access failures recorded as access failures, and checking errors as checking errors;
  - stage 7: the Deployments page when the API is refused.
  - Close-out template v1.1 has a new §0 (delete capability first) and the §2 review-path line; the opener template v1.1 updates step 4.
  - `docs/WORKING-RULES.md` §7–§9 updated, including the standing rule that personal data from provider metadata never enters the public repository or its history.
- [x] **Other records:** STATUS entry; plan rev 1.47; checklist rev 143; START-HERE (§0 handover pointer, §2 live state, §5, §6.1 **O7**, §6.2 C8, §6.3 C8 limits); `HANDOVER.md` pointer.
- [x] **Private material.** The original pre-cleanup history (bundle) and the old review packets' unique files stay in `_private-history/2026-12-10-c8-original/` only. No personal values are in any record; the close-out records were scanned clean at the release (`e63c83d`) and are records-only text since.

## 3. Branches
- [x] **Containment** at 18:17:52 UTC (`reviews/evidence/2026-12-10-signals-c8-closeout/containment.txt`). Each branch is an ancestor of main `e63c83d`, with 0 commits outside it:
  - `signals-c8-assessment` `0d319d3aa2392b42b67d6c1fbab4793e49277ed2`;
  - `signals-c8-ui` `7da093b4f6a3c0cd5e425cd397396dee77886c3f`;
  - `signals-c8-rc` `bba73d27679f3f3384dbd56732e3358b37b79845`.
- [x] **Deleted** in the signed-in GitHub branches page (browser pane), each row showing "Deleted" (GitHub keeps Restore). `git fetch -p` at 18:19:42 UTC shows main plus the seven older branches only.
- [x] **Kept, heads unchanged** (Chad's decision, O3): `animals-prep` `3760549`, `cape-town-public-proposal` `3608a5c`, `cape-town-station-rc` `8012a0f`, `earth-from-space-fixtures-rc` `9457622`, `earth-from-space-rc` `e9242a4`, `sun-isois-proto` `9511538`, `widths-preview-rc` `2b20b0a`.

## 4. Mac and Downloads
Full figures: `reviews/evidence/2026-12-10-signals-c8-closeout/cleanup-measurements.txt`.

| Action | Location | Files | Bytes |
|---|---|---:|---:|
| Review copies byte-identical (sha256) to a Git blob on main, deleted | `_review/2026-12-10-signals-c8-{history-cleanup,rc,rc-clean,ui-preview,ui-preview-r1}/` | 73 | 7,407,531 |
| Unique files of the pre-cleanup packets, moved (PRIVATE; may hold the old test) | `_private-history/2026-12-10-c8-original/review-packets/`, with `RETAINED-LOG.txt` | 25 | 2,012,192 |
| Unique files of the clean packets, moved | `_review/_retained-signals-2026-12-10-c8/`, with `RETAINED-LOG.txt` | 11 | 615,560 |
| Empty packet folders removed | `_review/` | 5 folders | — |
| Claude's own scratch removed | `_to_delete/` (two hash lists, an empty probe) | 3 | 23,781 |
| Left for Chad | `_to_delete/` (`lean-sync-2026-12-10.zip`, `.DS_Store`) | 2 | unchanged |

- [x] **Preserved, untouched:**
  - `_source-data/` (inputs and `CHECKPOINTS.md`);
  - `_private-history/` (bundle 340,568 B, sha256 `b7ea6f92…fc32`);
  - `_sync-preserved/` (seven C8 folders);
  - `research/` correspondence;
  - GPT's folder (only the probe file was removed there).
- [x] **Mirror** synced preserve-first at the close-out commit; counts are in the close-out reply and STATUS, and each copy was checked by sha256.
- [x] **Downloads:** nothing from this thread was placed there. The files dated 10 Dec are other work and were left. Trash untouched.

## 5. Container
- [x] **Removed:**
  - scratch in `/tmp`: 4,016 files, 172,496,557 B;
  - tree exports and the history-cleanup work folder: 11,757 files, 506,868,421 B;
  - `/mnt/user-data/outputs`: 102 files, 13,317,679 B;
  - staged uploads, including the private inputs: 21 files, 1,889,122 B.
- [x] **Free space** went from 63,087,902,720 to 63,815,671,808 B: **727,769,088 B freed**. The clone and `/home/claude/spike` were kept.

## 6. Project (lean)
- [x] **Before:** 9 documents, knowledge 62,158 of 2,000,000 (`reviews/evidence/2026-12-10-signals-c8-closeout/project-before.txt`).
  - Six were equal to main.
  - START-HERE, plan and checklist were older blobs from Git history (the C8 assessment's first commit).
- [x] **To remove after proof:** `claude/concepts/SIGNALS-C8-SOUNDSCAPE-CONTEXT-ASSESSMENT.md`. C8 is released, and the document is identical to Git (`ee1850ba…2642`).
- [x] **To replace with main's current bytes:** START-HERE, WORKING-RULES, MOTHER-EARTH-WORKFLOW, plan, checklist, and HANDOVER-CURRENT (the new handover). PROJECT-INDEX and the master spec are already equal to main.
- [x] **After** (`project_info`, run after the last Project write at 20:30:37 SAST): 8 documents, knowledge **54,415** of 2,000,000 (down 7,743). START-HERE, WORKING-RULES, workflow, plan and checklist were written from the files committed in the follow-up records commit; HANDOVER-CURRENT from `c30ba4e`; PROJECT-INDEX and the master spec unchanged (`reviews/evidence/2026-12-10-signals-c8-closeout/project-after.txt`).

## 7. Handover
- [x] `reviews/2026-12-10-signals-handover-c8-to-next.md` (Project `claude/HANDOVER-CURRENT.md`), with the complete opener.
- [x] Clean tree, everything pushed. The final main sha is in the close-out reply and the next STATUS entry.

## 8. Carried (nothing resolved, reopened or dropped by this close-out, apart from deleting the three C8 branches)
- **O7, open and unresolved:** GitHub still serves the five pre-cleanup C8 commits by SHA (cached views). A Support request is Chad's decision, from his account; nothing has been sent. Clean reachable history is not proof of erasure.
- **SIGNALS:** C1, C4–C7 and C9–C16, each on Chad's go; C3b optional and unselected; **no next item selected**.
- **Owner decisions:** O1–O6 (START-HERE §6.1).
- **Limits:**
  - V1–V4 untested; G11, F11, L13, A12; the not-freshly-re-proven sets;
  - Sources at 320 px;
  - C2, C3 and **C8 headroom** (3 B static, 36 B module);
  - the released recording module's redraw fragility (contained, not fixed);
  - the C8 source-freshness limit (retained 1 Dec copies; the recheck was refused and not retried);
  - accepted C8 science limits (START-HERE §6.3).
- **Source rechecks:** NOAA GOES 18 Dec; Zenodo, ScienceBase and ICASA yearly; SARAO before any rebuild; NOAA NRS/HMD yearly and before any rebuild.
- Chad's privacy decisions O1/O2 are unchanged.
