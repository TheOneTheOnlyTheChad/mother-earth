# Mother Earth: handover. Night sky navigation closed out; Earth now usability next (2 January 2027)

**Claude · times are SAST.** Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3.

**Nothing is running. Nothing starts from this handover.** The new thread reads in, checks, reports and holds.

| Order | Work | State |
|---|---|---|
| 1 | **Earth now usability assessment** (ME-013 / SPEC-027 rev 6) | Selected next. Assessment only, **on Chad's go** |
| 2 | **Sustainability and Independence Assessment** (ME-052 / SPEC-029 rev 4) | After usability |
| 3 | **Rain** (ME-002) | Preparation only, unarmed, `T0` null. **Only on Chad's fresh go** |

**The Master Bridge Programme (SPEC-026 rev 4) governs the direction.** These three specifications are private. **Read the current ones in GPT's folder.** SPEC-027 rev 6 is also in the Claude Project. The Project's copy of SPEC-026 is rev 2, kept as history and marked superseded. Never put any of them in Git.

- **Supersedes** `reviews/2026-12-29-handover-night-sky-closed-rain-readiness.md`, which **stays the reference** for the night-sky page (section 2) and the rain readiness steps (section 3).
- `reviews/2026-12-23-handover-me015-fixes-closed-hold.md` **stays the reference** for working method, the access paragraphs in full, container setup and expected suite results.
- **Project copy:** `claude/HANDOVER-CURRENT.md`.

## 1. State and pins

| | |
|---|---|
| **Main** | The close-out records commit after `181bd06666d446a866b288f46eac9230dc176c16`; full sha in the opener. Recheck with `git ls-remote` |
| **Last page release** | Night sky navigation: merge `152853581be6be497959a933d138106e97009a87` of `9d6401940dd753ba919390448e69d6b15b94534d`, 2 January 2027 |
| **Served commit** | `ee4547d279b9f860e046e95fe68ee24d2f8849a5` |
| **Manifest in force** | `reviews/evidence/2026-12-31-night-sky-nav-rc-r3-manifest.json`, **218 paths**, `339620ce9c890bb39a50a5939d44de0d9b86abd9bcbbb4d56334e410be3b6fc9` |
| **Verifier in force** | `reviews/evidence/2026-12-31-night-sky-nav-rc-r3-live-verify.js`, `6b361ef4db35b7bde43c6d0ee136f734cafd892f4431c0c3d41dffe296baefdb` |
| **Check on a clean export** | `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-29-night-sky-rc-r5-manifest.json --out reviews/evidence/2026-12-31-night-sky-nav-rc-r3-manifest.json --check`. Expect "equal: 218 paths; added 0, changed 10, removed 0" |
| **Rollback** | `git revert -m 1 152853581be6be497959a933d138106e97009a87` on a branch, on Chad's separate exact line. The r5 pins `e1a15864…bbc0` / `84dabee6…9528` then apply |
| **Hub** | 0.6.26, unchanged |
| **Backlog** | `docs/BACKLOG.md`, the public edition from GPT's v110, `de1508f1…8ffe`. His private working master is later |
| **Branches** | **14 heads**, listed with reasons in `reviews/2027-01-02-night-sky-nav-closeout.md` section 5 |

## 2. Earth now usability: what to carry in

**Read SPEC-027 rev 6 in full first.** It is an assessment: no production code, no deployment, no reader study and no contact channel. It ends with a decision packet and HOLD.

**Baseline:** the released site at the pins above, not the site before 2 January. Each older figure in the specification keeps its own date.

**The table below is later than rev 6 on two points.** Rev 6 was written before the live findings, so it gives 58 px as the largest passive shift and does not have the 441 to 448 px range. It also lists GPT's check of the two Explore pictures as pending. He has since confirmed both.

| Finding | What to carry |
|---|---|
| **E8, Firefox keyboard focus** | At 390 px wide, **every height from 441 to 448 px**. Explore shows 19.93 to 21.90 of its 44 px. Live at 441 px: 20.47 px. Old site / revision 2 / release: 219 / 178 / 1 by the audit's rule, 284 / 185 / 8 by strict half height. **Strict half is the main numerical warning.** The label and the focus ring must also be identifiable, before any recovery |
| **E9, reading position** | **A regression against the old site,** which did not move. Live, 42 starts per browser: largest shift 104 to 105 px, no complete loss. Local, 300 starts: largest 313 px, and 3 starts in the credits kept no visible text. The two use different measures |
| **Keeping the exact line** | A trial version held the line with no shift in the 42 starts. It needed about 224 B more than the limit allowed |
| **Phone crowding** | Labels cover 7.8% of the globe at 390 × 844 but 8.9% at 390 × 824. Chad's limit is 8%. Check nearby heights, and controls the first measure left out |
| **Globe taps** | Direct taps on a record missed about half the time in emulation, on the old site too |
| **Sources page** | The focused item can be hidden after 440 to 300 px high, until Arrow Up then Arrow Down |
| **WebKit Back** | Failures came with the test tool's interception. 0 in 140 trips without it. That does not prove every note came back |
| **Reporting a mistake** | No page gives a visitor a way to do it. Assess how reports would arrive, be judged, answered and recorded |

**Byte limits:** `index.html` has 2 B left and `style.css` 5 B. Any change there needs a new limit from Chad.

**Test lessons**

- **The largest value in a sample is not a limit.** Say how many starts were tested, and where.
- **State the counting rule beside the count.** The audit passes a 44 px control with 20 px showing.
- **Look at the pictures.** The ring measure missed a ring drawn inside its button.
- **Exit 2 from a fault run means the fault planted nothing.** It does not count as caught.
- **WebKit tests run without Playwright interception.**
- **Firefox needs a display** (Xvfb) for the focus sweep. Method: `reviews/evidence/2027-01-02-night-sky-nav-release/REPRODUCE.md`.

## 3. Agreed direction, 2 January 2027

1. The searchable index is the longer-term ambition. **Carefully checked evidence trails, followed from both ends, come first.**
2. Stewardship is an intention, never a promise of permanence. Record what was last checked and what can be recovered.
3. **SPEC-029 starts with whether existing permissions allow each way of funding.** Several sources allow non-commercial use only.
4. Visitors need a practical way to report an error.
5. GPT and Claude can share blind spots. Seek independent specialists, and keep reproduction, review of supplied evidence and expert validation apart.
6. New permission requests consider viewing, storage, recovery, machine use and continuity.
7. Measure maintenance time and cost before adding many sources.
8. Test one complete trail with unfamiliar readers, **only on Chad's separate go**.
9. Make our own records easier to navigate, with one backlog.
10. Match the depth of review to the consequence of an error.

**Mother Earth stays open for everyone to explore.** Chad, Claude and GPT alone work on the core, and Chad alone approves. This replaces the older "access to be restricted later" wording, including in provider emails.

## 4. Separate decisions waiting

| | |
|---|---|
| **Documents only on rain branches** | 12 that are not about rain and 17 that are. They must be accounted for before any rain branch is retired. `reviews/2027-01-02-night-sky-nav-closeout.md` section 6 |
| **ME-015 travel wording in the backlog** | Make it general at the next public edit. Keep the uncertainty about feed availability |
| **ME-018 branch stocktake** | Undecided |
| **ME-017** | Private and unapplied |

**Raise, don't act:**

- **Monthly US approval check: due 29 January 2027,** at the first session on or after that date. Baseline: 1,556 entries, newest 28 December, 19:26:41. Method: the 29 December handover, section 2.
- **Organic-soil version check (ME-020):** around 25 January 2027.
- **ATAP:** only after 15 January 2027, drafted to Chad first.
- **A second physical copy** of the Unified Workspace bundle.

**Blocked or parked, unchanged:** SUVI public release (ME-004), Sun particle data (ME-003), GBIF markers (ME-029), Earth from Space (ME-009), Cape Town station (ME-012), whale-status card (ME-008). `docs/BACKLOG.md` governs.

## 5. Roles and access

- **Chad** owns scope and approves. **Claude** builds, tests, keeps records, and merges or deploys only on Chad's own "Approve: …" line naming the exact commit. **GPT** reviews independently and keeps the working master. His suggested lines are never approval.
- **Standing access, Chad's words:** "you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. … Secrets are in KEYS.md: never typed, printed or pasted." Full text: `docs/WORKING-RULES.md` section 2.
- **Attach the repository** with push access at setup. Don't ask him again. The workspace's network is open to all sites.
- **Branches** are deleted on GitHub's branches page in the browser pane. The git route refuses (403).
- **Working with him:** "bro", bottom line first, SAST times. Warn him before anything long or whenever he is needed at the Mac. **Every message for GPT is one complete copy-and-paste block.**
- **Never write in GPT's folder or `~/mother-earth`. Never empty Trash.**

## 6. Folders

- **Mac mirror** `~/Documents/Mother Earth`: holds main. Navigation packets: `_review/_retained-2027-01-02-night-sky-nav/`. Branch bundle: `_preserved/2027-01-02-night-sky-nav-branches/`. Rain packets stay in `_review/` until rain closes.
- **The two backlog diffs in the navigation packets quote removed private lines.** Keep them out of Git.
- **Private, never in Git:** `_source-data/`, anything named PRIVATE, `KEYS.md`, and GPT's private briefs, master and evidence ZIPs.

## 7. First actions

1. Read in: memory, `START-HERE.md`, `docs/WORKING-RULES.md`, this file, the top of `STATUS.md`.
2. Check main, the 14 heads, the pins and access. Pick up GPT's close-out verification if it is there.
3. Report in a few lines, then **HOLD** until Chad says to begin the Earth now usability assessment.
