# Mother Earth: handover. Night sky released and closed out; rain readiness next (29 Dec 2026)

**Claude · times are SAST.** Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3.

**Nothing is running.** The night-sky page is live and closed out. The next work is a **read-only readiness check for rain**. It creates nothing and starts no test.

| | State | What it needs |
|---|---|---|
| **Night sky** (ME-052) | Released 29 Dec. GPT post-release PASS. Closed out | GPT's close-out verification |
| **Rain** (ME-002) | Christmas pause lifted. **Preparation only, unarmed, `T0` null** | Readiness read-through, then **Chad's fresh explicit go** for the synthetic alert test |
| **Everything else** | Unselected | Chad chooses from `docs/BACKLOG.md` |

- **Supersedes** `reviews/2026-12-24-handover-rain-hold-bridge-direction.md` (on `precip-unattended-assessment`). That file **stays the rain reference**; its hold wording is history.
- `reviews/2026-12-23-handover-me015-fixes-closed-hold.md` **stays the reference** for working method, the access paragraphs in full (§2), container setup and expected suite results (§8).
- **Project copy:** `claude/HANDOVER-CURRENT.md`.

## 1. State and pins

| | |
|---|---|
| **Main** | The close-out records commit after `dc10b21db0198b1b5e855313cf28a8f2c55c5175`; full sha in the opener. Recheck with `git ls-remote` |
| **Last page release** | Night sky: merge `93362f1e1d4e458839fa40ed649fdeb1e05a3f9d` of `6486996c921b42f6db9e9585c42ad239ffa91fb1`, 29 Dec, 13:24 |
| **Manifest in force** | `reviews/evidence/2026-12-29-night-sky-rc-r5-manifest.json`, **218 paths**, `e1a158647bbe429fba8cf4a6391f55c92230ecb839e7a568653932a23493bbc0` |
| **Verifier in force** | `reviews/evidence/2026-12-29-night-sky-rc-r5-live-verify.js`, `84dabee64402bdd40b8a2a890e312cf9590a43a1831bd58bbc07c8265c679528` |
| **Check on a clean export** | `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json --out reviews/evidence/2026-12-29-night-sky-rc-r5-manifest.json --check`. Expect "equal: 218 paths; added 4, changed 2, removed 0" |
| **Rollback** | `git revert -m 1 93362f1e` on a branch, on Chad's separate exact line. The 214-path pins `100717bc…6842` / `976b17d1…9845` then apply |
| **Hub** | 0.6.26, unchanged |
| **Backlog** | **One master, GPT's v97**, filed unchanged: `docs/BACKLOG.md`, 161,373 B, `bf42de22e1fddf785010eeada89c76dd24ca5218aaeb42bf572bdf0991435e25` |
| **After v97** | Close-out facts **proposed** for GPT's sync: `reviews/2026-12-29-night-sky-closeout.md` §4. They are not in v97 and are not a second backlog |
| **Branches** | **14 heads**, listed with reasons in the close-out §5. `night-sky-rc` and `night-sky-preview` are retired and recoverable |

**Read main for everything except rain. Rain's records are on `precip-unattended-assessment`**, unmerged.

## 2. Night sky: what to remember

- **Page:** `night-sky.html`, linked from the Orbital objects card. Record: `docs/concepts/NIGHT-SKY-RC.md` (§13 is the release). Close-out: `reviews/2026-12-29-night-sky-closeout.md`.
- **Monthly US approval check: first due 29 January 2027**, at the first session on or after that date. **Nothing will remind anyone.** Each session must look at the date.
  - It counts only if the [filing-system page](https://fccprod.servicenowservices.com/icfs?id=ibfs_application_summary&number=SAT-LOA-20260108-00016) opens and Pleadings & Comments is read newest first. It can take over a minute, and needs the browser pane. The document search alone does not count: it missed the 28 December reissue.
  - **Baseline, 29 December, 13:24:27:** 1,556 entries; newest PC0118418, 28 December, 19:26. Read what is newer.
  - Log it in REGISTER, Night sky. A change to the facts means a new candidate, GPT's review and Chad's line.
- **Untested, deferred by Chad:** real phone and touch, Safari itself, a human screen reader, a second physical computer, wider readers.
- **If the page changes,** its key `202612291230` must change with it. Data limit 48,000 B (47,086 used), script 30,000 (29,993 used, so almost full), style 8,000.

## 3. Rain: the readiness read-through (next, read-only)

**Reading:** GPT's return guide, `NIGHT-SKY-AND-RAIN-RETURN-STEPS-DRAFT-2026-12-28.md` in his folder (10,003 B, `3abd09c14a960bb6fd8f3f727cd99c821f0a8aeac65c9f575825b43a1f1e6bbf`). Then on the rain branch: the plan `docs/concepts/PRECIPITATION-ALERT-PROOF-PLAN.md` rev 3, and the 24 December handover §3 and §4.

**Check, changing nothing:**

1. **Files.** Rain branch head `638ca557e012ddcd5cd629f5659802262b3ccbab`. Plan 10,873 B, `cd950fe3ed30a6c2ba60643fabf3215793e5612c2e8ed268da1798f27368adde`. Unarmed bundle `reviews/evidence/2026-12-24-precip-alert-proof-rev2/alerttest-not-armed.js`, 3,041 B, `70f9560c43c9436172ee61e1788da492c8b2a400c9529690cd8a7d5bf8116fc8`, with `T0 = null`. All three matched on 29 December.
2. **Main and pins,** as in §1.
3. **Cloudflare:** list Workers and storage as they are. No `alerttest` or `rainprobe` left over.
4. **UptimeRobot:** eight monitors, their state, and phone plus email contacts for **both Down and Up**.
5. **Chad:** phone with him, notifications and email working, and a daytime slot between 08:00 and 18:00.

**Report ready or not ready, then HOLD.**

**Not allowed in this step:** a temporary Worker, monitors, test alerts, NASA tokens or data, a start time, arming, or a run.

**If Chad then gives his fresh explicit go:** one synthetic run, 105 minutes, six alerts by phone and email, about 2 to 2½ hours with setup and clean-up. Monitors are deleted first, then the Worker. No repeat. **A pass does not release rain;** the real feed, token renewal, real alert wiring and the page each still need their own step.

**Proved so far:** one real NASA file read exactly, a dated globe preview, one hosted fetch, the plan and offline code. **Not proved:** alert delivery for rain, token renewal, successive half hours, a real outage and recovery, delivery to the page.

## 4. Everything else, carried

**`docs/BACKLOG.md` governs.** This is a pointer list, and selects nothing.

| | Items |
|---|---|
| **Blocked** | SUVI public release (ME-004), waiting on NOAA, asked 12 December. Sun particle data (ME-003), waiting on permission, asked 30 November. No reply to either was found on 29 December by sender and subject. GBIF markers (ME-029), on rights |
| **Unreleased, parked** | Earth from Space (ME-009), Cape Town station (ME-012), whale-status card brief (ME-008) |
| **Open quality work** | Device and reader checks (ME-014), live-layer watch items (ME-015), hub upkeep and cost (ME-016) |
| **Owner decisions** | ME-017, private and unapplied. ME-018, the branch stocktake: **no choice made** on archiving or on one recovery bundle of unmerged branches |
| **Bridge Programme** (ME-052) | Night sky was its first bounded step. The wider programme, online saving, menu changes, funding and a maintenance model are unselected. The full specification and agreed direction are private: GPT's folder and the Project, never Git |
| **Specifications filed, unselected** | ME-005 to ME-007, ME-010, ME-011, ME-013, ME-019, ME-021 to ME-028, ME-030 to ME-044, ME-047 to ME-051 |
| **Carried test results** | 452 older-site failures, the same before and after night sky. Animals 133/1 (A22). Not passes |

**Raise, don't act:**

- **Organic-soil version check (ME-020): due around 25 December, now overdue.** Records-only read, on Chad's go.
- **ATAP:** only after 15 January 2027, drafted to Chad first.
- **A second physical copy** of the Unified Workspace bundle, on another disk.

## 5. Roles and access

- **Chad** owns scope and approves. **Claude** builds, keeps records, and merges or deploys only on Chad's own "Approve: …" line naming the exact commit. **GPT** reviews independently from his folder and keeps the master backlog. His suggested lines are never approval.
- **Standing access, Chad's words:** "you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. … Secrets are in KEYS.md: never typed, printed or pasted." Full text: 23 December handover §2.
- **Attach the repository** with push access at setup. Don't ask him again.
- **Working with him:** "bro", bottom line first, SAST times, warn before anything long or whenever he is needed at the Mac.
- **Never write in GPT's folder or `~/mother-earth`. Never empty Trash.** An access failure is reported as an access failure, never as "missing".

**Learned in this thread**

- **Deleting on the Mac** needs a grant each session, and works only through the granted folder's own mount (`Documents--Mother Earth`, `Downloads`), not through the home folder. Remove files in one call and the empty folders in the next.
- **Branches** are deleted on GitHub's branches page in the browser pane, by exact name.
- **The live site and the FCC** open in the browser pane, not from the workspace.
- **Keep a live verifier's full rows** before leaving the page. This thread kept summaries only; GPT has the full rows.
- **Try-it test:** inserting a large saved copy takes Chromium about 4 seconds. That is not a fault.

## 6. Folders

- **Mac mirror** `~/Documents/Mother Earth`: holds main. Night-sky packets: `_review/_retained-2026-12-29-night-sky/`. Branch bundle: `_preserved/2026-12-29-night-sky-branches/`. Latest try-it copy: `Night sky walkthrough/`. Rain packets stay in `_review/` until rain closes. The stocktake is in `_review/2026-12-29-branch-stocktake/`.
- **PRIVATE, never in Git:** `_source-data/`, any folder or file named PRIVATE, `KEYS.md`, and every `PRIVATE-*.zip` in GPT's folder.

## 7. First actions

1. Read in: memory, `START-HERE.md`, `docs/WORKING-RULES.md`, this file, the top of `STATUS.md`.
2. Check main, the 14 heads, the pins and access. Pick up GPT's close-out verification if it is there.
3. Report in a few lines, then **HOLD** until Chad says to begin the rain readiness read-through.
