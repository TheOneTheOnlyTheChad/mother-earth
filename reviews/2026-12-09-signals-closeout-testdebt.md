# SIGNALS remaining test debt: close-out (9 Dec 2026). The historical gates, sound 1c and the Animals test separation are complete; the next programme is C2, assessment first, on Chad's go

9 Dec 2026 · Claude · records and cleanup only, on Chad's close-out note. **Nothing served changed, nothing was released, and there is no new manifest.** No C2 work, no download, no provider contact. Operational times are SAST (UTC + 2). Handover: `reviews/2026-12-09-signals-handover-testdebt-to-c2.md`.

## 1. Live state, checked at close-out
- **Main before the close-out commits:** `10bb6deb21efdb3193873c80622811610f8f4ccb` (`git ls-remote`, 9 Dec), with a clean tree in a full-history clone (not shallow). The close-out commits that carry this file are **records only**; `git ls-remote` gives the final head.
- **Production release: still S12.** Merge `e8622a26e8c2f926235424c74c9e4a1934976c94` of RC head `85bf85ab915b8dfa35093157f885ffa6336be4d8` (payload `366571ac278f2adbb7dd99cfdc61fb928c30a228`). From `e8622a2` to `10bb6de`, 120 files changed; **none of the 162 served paths** did (`git diff --quiet e8622a2 10bb6de -- <162 paths>`).
- **In force:** manifest `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json`, 26,234 B, sha256 `6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`. Verifier `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js`, 20,603 B, sha256 `5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`. Rechecked at close-out on a clean `git archive` export of `10bb6de`: `release_manifest.mjs --check` → equal, 162 paths.
- **Live evidence, reused rather than rerun.** No served file has changed since the last run. **Claude's** pinned verifier runs, each `manifest_ok` true and 162/162: 07:23:11–07:23:59 and 07:27:01–07:27:54 (S12 release), then 08:54:20–08:55:12 (after `982dbd6`), 09:23:41–09:24:34 (after `c637dd9`) and 12:40:14–12:41:06 (after `e7d627a`), all on 9 Dec. GPT checked the three S12 live artifacts against the RC at 07:32:09; that was not a full 162-path run.
- **Hub:** 0.6.25, untouched.

## 2. Completed work (tests and records only; each on Chad's own Approve line)
| Item | Change | Reviewed head | Merge (parents) | GPT |
|---|---|---|---|---|
| Frozen historical gates | `09a16a1` | `d411e77ca490bffd27e0fa6538fbfa1e2703d972` | `982dbd6` (`2987360`, `d411e77`) | PASS, `d58688fb…dd5d`; zip `797ec4dc…f62a` |
| Sound 1c repair | `7cdb3d5` | `1cd4ea8fe11c391c0981fd038b9bd3dc182688e6` | `c637dd9` (`9c56cd5`, `1cd4ea8`) | PASS, `f3ee988d…e1bb`; zip `bb7b1a90…c96c` |
| Animals test separation | `0c5b3b2`, then revision `8981589` | `98dc0e5` (HOLD R1–R3), then **`e74c0e48044443d0bc9385139b0d6ac5b0114144`** | `e7d627a` (`48872ef`, `e74c0e4`) | HOLD `5f66ea7b…5225` (zip `ba87f61e…58c9`); recheck PASS `93430522…57a1` (zip `cf970e2b…9557`) |

- **Animals merge = approved head.** The tree of `e7d627a` equals the tree of `e74c0e4` (`ddf390f5f86494f2f021651f0cbf3d91300a6192`). The later test-file change (`135ec1a`) is only the two accepted N1 wording lines in `phase1/animals-tab-ui.test.cjs`: the RETIRED_13 owner text for '13m current-tree conditions', and the comment that refers to it. No assertion changed. `10bb6de` adds records only.
- **Results kept apart (Animals):**
  - section 13 46/0 and its 15 active controls are **fresh** at `8981589`;
  - 269 functional results are **reused** from `0c5b3b2` (sections 1–12 and 14–19 byte-identical);
  - 315/0 (current 273, historical 42) is **by composition**, not one full run.
- **Every GPT file of this workstream is filed unchanged.** The repo copies' sha256 values equal the originals in `~/Documents/ChatGPT/Mother Earth/`: the three reviews and three zips above, plus GPT's earlier files of the day (S12 preview and RC final, test-debt assessment and repairs, tooling preview and integration). Rechecked at close-out: 10 reviews and 10 zips equal. No unfiled GPT review was found. GPT's newest working folder, `reviewer/2026-12-09-animals-test-separation-integration-check`, holds working inputs only and no review.

## 3. Records reconciled
- `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.22**:
  - §1 now names S12 as in force, replacing the retired F1 references, with full pins and attribution, and the table gains an S12 row;
  - §4 marks the repairs done (including the `smoke-fixes` lane) and moves the obsolete exceptions to history;
  - §4b reconciles with checklist rev 119; §4c lists the current exceptions and limits;
  - §8 covers branches;
  - **§9 gives every remaining Signals item its status.**
- `docs/concepts/SIGNALS-CHECKLIST.md` **rev 119**; `STATUS.md`; `START-HERE.md` (top live line and the Signals pointer); `HANDOVER.md` (pointer line).
- The handover pointer moves to `reviews/2026-12-09-signals-handover-testdebt-to-c2.md` (Project `claude/HANDOVER-SIGNALS-TESTDEBT-TO-C2.md`). The previous handover stays in Git.
- **Left alone:** the harmless double full stop in the N1 owner text.

## 4. Remaining Signals programme (status per plan §9)
- **Done:** C0, C17, F1, S12, T1–T3, X14, Schumann check 12, the historical gates, sound 1c, the Animals separation, the `smoke-fixes` lane.
- **Next:** **C2** band overlays, assessment first, on Chad's next go. The retained inputs permit the assessment; they do not approve a build.
- **Remaining, each on Chad's go:** C3, C8, C13; C1, C4, C5, C6 (C5 and C6 are time-sensitive: EarthScope's authentication changes on 15 Dec), C7, C9; the source searches C11, C12, C14.
- **Blocked:** C10, C15 (access); C16 (evidence); the Xeno-canto route of C11 and the MALS route of C14.
- **Deferred:** V1–V4. **Remaining investigations:** G11, F11. **Cancelled:** §11 receiver capture. **Paused:** OpenSky (travel).
- **Open, Chad's decision:**
  - the two privacy items: GPT's 6 Dec ionosphere review and zip contain the enquiry text and two provider addresses; Chad's Gmail appears in REGISTER's GFW line and in three evidence archives;
  - the 7 kept branches.

## 5. Current exceptions and limits (plan §4c)
- No formerly failing suite fails by construction now.
- Not freshly re-proven:
  - activation local mode (last 54/2 at `85bf85a`, where the 2 were the old 0g/0k, now frozen);
  - the full sound BREAK set after T3;
  - the Animals non-13 functional mutation controls.
- The Schumann pre-repair false pass was under parallel load.
- Sources overflows by 36 px at 320 px (DOI, LROC terms, MODIS). This is outside S12's 360+ contract.
- Optional tidy, not done: the unused legacy helpers in the Animals suite.
- Untested: Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes.

## 6. Cleanup (actual results)
- **GitHub branches.** On Chad's explicit permission, three branches were deleted in the signed-in GitHub web UI in the browser pane (finished by 12:58:32 SAST, when the remote list was read; the session proxy refuses `git push --delete`). Each tip was first proven contained in main with full history, and GitHub showed it "Ahead 0":
  - `animals-test-separation` (`e74c0e4`, behind 3);
  - `signals-sound-1c` (`1cd4ea8`, behind 10);
  - `signals-histgates` (`d411e77`, behind 15).
  
  Local branches were deleted and remote-tracking refs pruned.
- **Branch inventory after cleanup:** `main` plus 7 kept branches, each still ahead of main with unique work. Chad decides on each (keep, archive as a tag or bundle, or drop):
  - `sun-isois-proto` (5 ahead);
  - `animals-prep` (3);
  - `earth-from-space-fixtures-rc` (7);
  - `earth-from-space-rc` (73);
  - `cape-town-public-proposal` (1);
  - `cape-town-station-rc` (10);
  - `widths-preview-rc` (3).
- **Mac `_review/`.** This workstream's four packets (`2026-12-09-signals-histgates-preview`, `…-signals-sound-1c-preview`, `…-animals-test-separation-preview`, `…-animals-test-separation-preview-rev1`) held 99 files. Each file's Git blob id was computed on the Mac and compared with every blob in the repository's history:
  - **89 are byte-identical to Git-retained files.** They were moved to `~/Documents/Mother Earth/_to_delete/2026-12-09-testdebt-review-packets/` (1,428 KB including one 12.9 KB working list).
  - **The 10 that are not in Git** (3 change diffs, 4 packet SHA256SUMS lists, 3 sync SHA256SUMS lists) were kept, moved to `_review/_retained-signals-2026-12-08-09/<packet>/`.
  - Nothing was deleted outright, and the Trash was not emptied.
  - Untouched: the `*-PRIVATE` folders, `_source-data/`, `research/signals-correspondence/`, `_sync-preserved/` (all unique at the previous close-out), the GPT folder, the Sun `_review` folders (another workstream) and `mac-sync-8b53daa.log`.
- **Container:** listed in STATUS (close-out entry): scratch, sync packages, staged copies and the three stray root logs. No worktrees exist. No private test inputs were present.
- **Project:** the new handover replaces `claude/HANDOVER-SIGNALS-S12-TO-TESTDEBT.md`. The close-out record and checklist copies are kept; the counts are in STATUS.

## 7. Not done (out of scope for this close-out)
No C2 assessment, implementation, acquisition or external contact; no broad test run; no deployment; no hub change; no history rewrite; the privacy items were not redacted.
