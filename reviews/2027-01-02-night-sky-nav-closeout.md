# Night sky navigation: close-out (ME-052), 2 January 2027

**Claude · records only. The navigation release is finished and closed out. HOLD for GPT's close-out verification.** Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3.

Only this release is closed. Findings E8 and E9 stay open under ME-013.

## 1. Release

| | |
|---|---|
| **Approved head** | `9d6401940dd753ba919390448e69d6b15b94534d`, on Chad's own line, quoted in `docs/concepts/NIGHT-SKY-NAV-RC.md` section 9 |
| **Merge** | `152853581be6be497959a933d138106e97009a87`. Its tree equals the approved head's |
| **Served commit** | `ee4547d279b9f860e046e95fe68ee24d2f8849a5`. Served files unchanged since |
| **Manifest in force** | `reviews/evidence/2026-12-31-night-sky-nav-rc-r3-manifest.json`, **218 paths**, `339620ce9c890bb39a50a5939d44de0d9b86abd9bcbbb4d56334e410be3b6fc9` |
| **Verifier in force** | `reviews/evidence/2026-12-31-night-sky-nav-rc-r3-live-verify.js`, `6b361ef4db35b7bde43c6d0ee136f734cafd892f4431c0c3d41dffe296baefdb` |
| **Rollback** | `git revert -m 1 152853581be6be497959a933d138106e97009a87` on a branch, on Chad's separate exact line. The r5 pins then apply: `e1a15864…bbc0`, `84dabee6…9528` |

## 2. Records merge

**Chad's line, verbatim:** "Approve: Push and merge the Night sky navigation replacement records candidate 6f75347e6845700618408d8a351e90287d596467 into main, complete the records verification, recovery checks, authorised navigation branch retirement, Mac and Project synchronisation and normal close-out and handover, subject to the checks below."

| | |
|---|---|
| **Rechecked first** | Candidate, its one parent `15285358` and both pins: as approved |
| **Merge** | `181bd06666d446a866b288f46eac9230dc176c16`, `--no-ff`, pushed 11:47:22 |
| **Tree** | `a78d2f273dd7595e9d7f8f81eba3dd5f41c954f1`, equal to the candidate's |
| **Superseded draft** | `a47b6f1d` is not in main's history and was never pushed |
| **Published** | GitHub Pages run `53280433709`, success, 11:49:16 |

**Live checks with the pins in force**

| Who | When, 2 January | Result | Kept |
|---|---|---|---|
| Claude, at release | 07:48:37 to 07:49:03 | 218/218 | All rows |
| **GPT, independent, twice** | **08:32:55 to 08:35:06** | **218/218 both times** | **His private evidence** |
| Claude, after the records merge | 11:49:26 to 11:49:48 | 218/218 | All rows, `live-after-records-merge.json` |

A check after this close-out's last commit is given in the reply to Chad, because a file cannot record what happens after it.

## 3. GPT's reviews, all filed unchanged

| Review | Verdict | File |
|---|---|---|
| Release candidate 3 | PASS | `reviews/2027-01-02-night-sky-nav-rc3-recheck-gpt.md` |
| After the release | PASS, keep live | `reviews/2027-01-02-night-sky-nav-post-release-review-gpt.md` |
| Replacement records | PASS | `reviews/2027-01-02-night-sky-nav-records-r2-recheck-gpt.md`, 3,908 B, `3a863e76247194db5f874ee1a63d20412854f4df77833b28c1262be54e0c5a09` |

## 4. What stays open

| | |
|---|---|
| **E8, Firefox keyboard focus** | Carry every height from 441 to 448 px at 390 px wide, both counting rules and the raw measurements. **Strict half height is the main numerical warning.** The label and the focus ring must also be identifiable. Counts: 219 / 178 / 1 by the audit's rule, 284 / 185 / 8 by strict half |
| **E9, reading position** | **A regression against the old site,** which did not move. Live and local results are kept apart in the release record |
| **Untested** | Real phone and touch, Safari itself, a screen reader with a person |
| **Byte limits** | `index.html` has 2 B left and `style.css` 5 B. Any change there needs a new limit from Chad |
| **Monthly US approval check** | **Due 29 January 2027.** Nothing is automated |
| **Rain** | Preparation only, unarmed, `T0` null |
| **ME-017** | Private and unapplied |

## 5. Branches

**Retired by exact name on GitHub's branches page, 11:51:** `night-sky-nav-rc` (`9d640194`), `night-sky-nav-preview` (`9bacfa23`) and `night-sky-nav-assessment` (`6cc8aefa`).

- All three are ancestors of main with 0 commits outside it.
- **Two recovery tests passed for each:** from a fresh clone of main alone, and from a private bundle restored onto the pre-release main.
- Evidence: `reviews/evidence/2027-01-02-night-sky-nav-closeout/containment-and-recovery.txt`.

**Kept: 14 heads.** No other branch moved.

| Branch | Head | Why |
|---|---|---|
| `main` | in the reply | |
| `night-sky-stage-a` | `932fed10` | Stage A assessment; 6 commits outside main |
| `precip-unattended-assessment` | `638ca557` | Rain: current records, plan and unarmed bundle. Also holds 12 documents that are not about rain (section 6) |
| `precip-dated-preview` | `fb345302` | Rain |
| `precip-source-assessment` | `65daa6c3` | Rain |
| `signals-c1-build` | `b1201089` | Private SUVI preview; waiting on NOAA |
| `signals-c13-ui` | `4ede7af4` | Unmerged history |
| `sun-isois-proto` | `95115389` | Private prototype; waiting on permission |
| `earth-from-space-rc` | `e9242a4a` | Unreleased tab. Must not be deleted |
| `earth-from-space-fixtures-rc` | `94576229` | Goes with it |
| `cape-town-station-rc` | `8012a0fb` | Private station preview |
| `cape-town-public-proposal` | `3608a5c6` | One proposal document |
| `animals-prep` | `3760549f` | Whale-status card brief |
| `widths-preview-rc` | `2b20b0ae` | Old layout preview |

## 6. Documents held only on rain branches: a separate future decision

**They must be accounted for before any of the three rain branches is retired.** Nothing was moved today.

- **130 files are on rain branches and not on main.** 12 are documents that are not about rain, 17 are rain documents and reviews, and 101 are rain evidence, tools, tests and assets.
- **The 12:** specifications for Data Centres, Pollination, Weight of Life and Life Changes Earth; source checks for the last two; two soil briefs; and GPT's four intake reviews. **All 12 are on `precip-unattended-assessment`.**
- 9 more paths also exist on main, in versions main never had.
- Full list with Git objects: `reviews/evidence/2027-01-02-night-sky-nav-closeout/rain-branch-only-files.txt`.

## 7. Backlog

`docs/BACKLOG.md`, 191,138 B, `de1508f1ee43c92c7bfd0b5f7e56336a3c7b3046d41536249328b1908a098ffe`. GPT's working master is later and stays private with him.

**This close-out does not edit it. Proposed for GPT's next public edition:**

1. **ME-052:** navigation records merged and closed out; this file is the record.
2. **ME-018:** three navigation branches retired after recovery checks. 14 heads. The rain-branch documents in section 6 need their own decision.
3. **ME-013, E8:** the 441 to 448 px range, both rules, strict half as the main warning.
4. **ME-015:** make the older travel wording general, keeping the uncertainty about whether the feed is available.

## 8. Corrected in the current documents

- **Who Mother Earth is open to.** `START-HERE.md`, `docs/PROJECT-INDEX.md` and `docs/WORKING-RULES.md` still said access would be restricted later. Chad decided on 30 December that it stays open for everyone to explore. The rule for provider emails now says that too.
- **Personal movements.** The travel row in `START-HERE.md` and one line in `docs/PROJECT-INDEX.md` are now general. Earlier versions stay in Git history; no history was rewritten.

## 9. Clean-up

- **Mac:** the navigation review packets are moved, not deleted, into `_review/_retained-2027-01-02-night-sky-nav/`. Nothing was deleted, so no delete permission was requested. Sync result in the reply.
- **Project:** current documents replaced in place, SPEC-027 rev 6 added, and the December SPEC-026 documents marked superseded. Nothing was deleted.
- **Not touched:** GPT's folder, the collector folder, Trash, the rain packets.

## 10. Next

1. **GPT verifies this close-out.**
2. **Earth now usability assessment (ME-013 / SPEC-027), on Chad's go.** Handover: `reviews/2027-01-02-handover-night-sky-nav-closed-usability-next.md`.

**HOLD.**
