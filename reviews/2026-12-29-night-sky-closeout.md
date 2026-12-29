# Night sky: close-out (ME-052 / SPEC-026), 29 December 2026

**Claude · records only. The bounded night-sky release is finished and closed out. HOLD for GPT's close-out verification.** Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3.

Only this release is closed. The wider Bridge Programme, the untested checks and the monthly source check stay open.

## 1. Release

| | |
|---|---|
| **Approved head** | `6486996c921b42f6db9e9585c42ad239ffa91fb1`, on Chad's own line, quoted in `docs/concepts/NIGHT-SKY-RC.md` §13 |
| **Merge** | `93362f1e1d4e458839fa40ed649fdeb1e05a3f9d`; its contents equal the approved head |
| **Published** | GitHub Pages run `52510282218`, 13:26:42 |
| **Served freeze** | `ef2c7338f90cfc40e8b183105a4a805f379192fd`; unchanged since |
| **Manifest in force** | `reviews/evidence/2026-12-29-night-sky-rc-r5-manifest.json`, **218 paths**, `e1a158647bbe429fba8cf4a6391f55c92230ecb839e7a568653932a23493bbc0` |
| **Verifier in force** | `reviews/evidence/2026-12-29-night-sky-rc-r5-live-verify.js`, `84dabee64402bdd40b8a2a890e312cf9590a43a1831bd58bbc07c8265c679528` |
| **Rollback** | `git revert -m 1 93362f1e` on a branch, on Chad's separate exact-candidate line. The 214-path pins then apply: `100717bc…6842`, `976b17d1…9845` |

**Live checks**

| Who | When | Result | What was kept |
|---|---|---|---|
| Claude | 13:26:52 to 13:28:16 | 218/218, manifest matches | Summary only |
| Claude, after the records push | 13:32:45 to 13:34:11 | 218/218, manifest matches | Reported in chat. First filed here, as a summary |
| **GPT, independent** | **13:39:03 to 13:40:30** | **218/218, manifest matches** | **All 218 rows, in his private evidence** |

A check after this close-out's last commit is given in the reply to Chad, because a file cannot record what happens after it.

## 2. GPT's post-release review: PASS

`reviews/2026-12-29-night-sky-post-release-review-gpt.md`, filed unchanged, 7,590 B, `31c0b66b8c69730b6f389f1e26d2edfdfdb748bca7833aa78eff8b4bd7917fad`. He checked the release identity, live delivery, all five steps, the approval card, Sources, and the link beside the live globe with payloads on. No blocking defect.

**Neither his pass nor mine shows:** a full save and reopen on the live site, zero requests or storage writes in every case, all screen sizes, or the health of the whole site. Chad's own save and reopen test (P4) was on candidate 3's try-it copy.

## 3. What stays open

| | |
|---|---|
| **Untested, deferred by Chad for this release** | Real phone and touch; Safari itself; a screen reader with a person; a second physical computer; wider readers. **Not passed** |
| **Monthly US approval check** | **First due 29 January 2027.** Done at the first Mother Earth session on or after that date. It counts only if the filing-system page opens and its list is read newest first. **Nothing is scheduled or automated.** Rules: `docs/concepts/NIGHT-SKY-RC.md` A3 |
| **Carried older-site test failures** | 452, the same on main. Not rerun, not passes |
| **The study's two mirror figures** | Still differ between its text and table. Both are shown |
| **ME-017** | Private and unapplied |

## 4. Backlog

- **Filed unchanged:** GPT's master **v97**, `docs/BACKLOG.md`, 161,373 B, `bf42de22e1fddf785010eeada89c76dd24ca5218aaeb42bf572bdf0991435e25`, at `dc10b21d`.
- **This close-out does not edit it.** v97 says the filing, branch retirement and handover are pending. They are now done.

**Proposed for GPT's next sync. Not in v97 and not a second backlog:**

1. **ME-052:** v97 and the post-release review filed at `dc10b21d`. Bounded night-sky release closed out; record is this file. The wider programme stays unselected.
2. **ME-018:** `night-sky-rc` and `night-sky-preview` retired after recovery checks. **14 heads.** The other 14 did not move. `night-sky-stage-a` kept: 6 commits outside main.
3. **ME-002:** next is the read-only readiness read-through. Unarmed, `T0` null.
4. **ME-020:** the organic-soil version check was due around 25 December and is **now overdue**. Raised, not done.
5. **Travel note is out of date:** as of 29 December a missing receiver feed is no longer explained by Chad being away.

## 5. Branches

**Retired 29 December, about 13:56, by exact name on GitHub's branches page:** `night-sky-rc` (`6486996c`) and `night-sky-preview` (`1bd404db`).

- Both are ancestors of main with 0 commits outside it.
- **Two recovery tests passed:** from a fresh clone of main alone, and from a private bundle restored onto the pre-release main.
- Evidence: `reviews/evidence/2026-12-29-night-sky-closeout/containment-and-recovery.txt`.

**Kept: 14 heads**

| Branch | Head | Why |
|---|---|---|
| `main` | in the reply | |
| `night-sky-stage-a` | `932fed10` | Stage A assessment; 6 commits outside main |
| `precip-unattended-assessment` | `638ca557` | Rain: current records, plan and unarmed bundle |
| `precip-dated-preview` | `fb345302` | Rain; kept on Chad's instruction |
| `precip-source-assessment` | `65daa6c3` | Rain; kept on Chad's instruction |
| `signals-c1-build` | `b1201089` | Private SUVI preview; waiting on NOAA |
| `sun-isois-proto` | `95115389` | Private prototype; waiting on permission |
| `earth-from-space-rc` | `e9242a4a` | Unreleased tab. Must not be deleted |
| `earth-from-space-fixtures-rc` | `94576229` | Goes with it |
| `cape-town-station-rc` | `8012a0fb` | Private station preview |
| `cape-town-public-proposal` | `3608a5c6` | One proposal document |
| `animals-prep` | `3760549f` | Whale-status card brief |
| `signals-c13-ui` | `4ede7af4` | Unmerged history |
| `widths-preview-rc` | `2b20b0ae` | Old layout preview |

**Not decided here:** the stocktake of 29 December suggests archiving four of these and making one recovery bundle of all unmerged branches first. Chad has not chosen either. Most of them appear to exist only on GitHub.

## 6. Clean-up

| Where | Done |
|---|---|
| **Mac, review packets** | 239 redundant files removed, 30,196,411 B, each first matched by hash to a kept zip or to main. The seven packet zips are kept, tested, in `_review/_retained-2026-12-29-night-sky/` with a log. Raw test logs that existed only in the workspace were added there |
| **Mac, Downloads** | Five files removed, 48,508 B: four identical to Git, one scratch probe |
| **Mac, kept in place** | The latest try-it copy, `Night sky walkthrough/night-sky-try-it.html`, 87,933 B, `e50b3fa5…7f17`; the PRIVATE Stage A and clean-up-plan folders; the branch stocktake; all rain packets |
| **Mac, unique source** | The company's letter of 21 December copied to private `_source-data/night-sky/`. The Downloads original was left |
| **Mac mirror** | Before the sync, all 6,458 files of the 23 December main matched exactly: no local edits. Sync result in the reply |
| **Workspace** | Named scratch folders removed, about 6.9 GB. The signing tool, test tools and clone kept |
| **Not touched** | GPT's folder, the collector folder, Trash, `_to_delete/`. GPT's PRIVATE evidence ZIP stays private and out of Git |

## 7. Next

1. **GPT verifies this close-out** and writes his own handover.
2. **Rain readiness read-through (ME-002), read-only.** Handover: `reviews/2026-12-29-handover-night-sky-closed-rain-readiness.md`.

**Rain: preparation only, unarmed, `T0` null.** No test, monitor, alert, temporary Worker, arming or start. The synthetic proof still needs Chad's fresh explicit go after the readiness checks. **HOLD.**
