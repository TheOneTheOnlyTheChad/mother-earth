# Unified Workspace programme retired (22 Dec 2026)

Claude · records only · times SAST from clock readings.

**Retired as superseded for current needs by the released page-by-page viewer work. The original specification was not delivered in full.** All unique branch work is preserved and its recovery tested. No site file, hub, collector or data changed, and no backlog item was selected.

> **Chad (22 Dec, verbatim):** "retire the paused Unified Workspace programme as superseded for our current needs by the released page-by-page viewer work. Do not describe the full original specification as delivered. Complete a records-only retirement: update current pointers and the same master backlog through GPT reconciliation; archive the specification/checkpoint and remove their active Project copies after preservation checks. Preserve and verify recovery of all unique work before retiring only uw-stage2a-proof, uw-stage2d-earth and uw-stage2d-earth-draft. Keep every other branch. Retain ME-014’s untested device checks and independently recorded findings. No site changes, implementation or new backlog selection. Return the records and recovery evidence, then HOLD."

## 1. Disposition
- **Released separately:** the SIGNALS, Moon, Sun, Timeline, Tides and Animals viewers and the bounded ME-013 tidy, each on its own approval.
- **Not delivered:** the coordinated eight-page programme and single integrated release; the shared visual and control system; the Earth now reorganisation; the Sources & Details evidence centre; observation of real users. The Stage 2 proofs were internal and never released.
- **Closed with the programme, not carried as tickets:** the trimmed Earth proposal, the observation task sheet, the larger Earth draft (including its missed `stale-line` fault check), the Animals Stage 3 items A1–A3, and the condition that real bfcache be verified before the Signals host spreads. The archive keeps them. Any return is a new decision for Chad.

## 2. Preservation and recovery
| Check | Result |
|---|---|
| Unique work | 34 commits on the three branches were not in main |
| Bundle on the Mac | `_preserved/2026-12-22-unified-workspace-branches/uw-branches-2026-12-22.bundle`, 173,563,211 B, sha256 `636293e38dfd41ee2fc69288e90275f9c0e30081d1040e61585fbb29395d289e`; full history |
| Restore on the Mac | fresh repository: fsck clean, 34 of 34 commits, all three head trees equal GitHub's |
| Restore in the container, from the Mac file | same sha256; fsck clean; 34 of 34 trees and all three full file listings equal |
| Archive on main | `docs/archive/unified-workspace-2026-12-22/`: spec revs 1–3, checkpoint and branch-only documents, byte-identical; redirect notes at the old spec paths |
| Project checkpoint copy | byte-identical to Git, then removed |
| Project spec copy | read in full; 30 of 30 sampled lines exact and its creation time fits the filing commit. **Not byte-hashed**, because the tool returns text inline. Then removed |

Evidence: `reviews/evidence/2026-12-22-unified-workspace-retirement/`.
**Limit:** the bundle is the only complete copy we control, and it is on one disk.

## 3. Branches
Only the three named branches were deleted, about 11:29, after the archive commit `2a688e3ce130f6fa40dfe989c4bec0d9efe17b2a` was on main. **Ten heads remain**; every kept head except main is unchanged.

## 4. Findings kept
These were recorded on the branches and do not depend on the programme. None was re-tested or acted on today.

| # | Finding | Where it was recorded | State on main now | Suggested home |
|---|---|---|---|---|
| K1 | **Two REGISTER corrections of 15 Dec never reached main.** Main's GIBS heading still says NOAA-20, although its own body records the 8 Nov switch to NOAA-21. Main still says the NSIDC citation update is pending, although the hub code carries the 2025 form and GPT read it deployed on 15 Dec. | `8b76e6af` | confirmed still stale by reading main today; **not applied** (diff in the archive, applies cleanly) | ME-015; needs Chad's go |
| K2 | Three failures on the released Earth page: `ux-round1` "core layers still on by default", `drifters-ui` "1 always-on layers rendered", `quakes-ships-status-ui` "Sources page, ships down…". The baseline was partial: 14 of 36 suites. | pause checkpoint | not rerun; may be old test premises, cause not established | ME-014 |
| K3 | A layer can be on with nothing drawn while the reason sits on a card far from the globe. 404 and HTTP 500 read the same. | pause checkpoint and handover | observed on fixtures, 15 Dec | ME-013 (observation); ME-015 already lists HTTP statuses |
| K4 | `animals-globe.js` holds its own copy of the Earth image layer and date offset, so a change must be made in two places. | Earth readiness | confirmed by reading main today | ME-015 |
| K5 | The sea-ice card and footer identify NSIDC; the full citation is on the Sources page. Where credits must sit is still open. | Earth readiness | question already open at `REGISTER.md` line 6 | ME-015 |

**ME-014 is unchanged:** Safari, iPhone, VoiceOver, touch, true zoom, real bfcache and every other deferred check stay **untested, not passed**. The Moon and SIGNALS qualifications stay in their own registers.

## 5. Backlog
`docs/BACKLOG.md` is GPT's master, unchanged here (71,115 B, `5864c9d7…5fa3`). It still says the programme is paused in ME-013 and ME-018, and its branch count is older. *As first written:* reconciliation was pending with GPT. **Done the same day:** see §7. Request: `reviews/2026-12-22-unified-workspace-backlog-reconciliation-request.md`.

## 6. Unchanged
Served comparison on a clean export: "equal: 214 paths; added 0, changed 5, removed 0". Both pins, hub 0.6.26, C1's private protection and Sun B are unchanged. No tests or live verifier were run. **HOLD.**

## 7. GPT's review (added 22 Dec, 11:47 SAST)
**PASS**, with the preservation limits kept. Filed unchanged: `reviews/2026-12-22-unified-workspace-retirement-review-gpt.md` (3,881 B, `8116ca29c67cf758d70bc1d53bb21e1dc500962c6dfc0559dd13728d79a7d1d9`) and its zip in the evidence folder (20,636 B, `e9dbe2f02577570a69cfa1f02983e0ddbf28e035da4f38b928087473eb1e487f`). Both match his originals. The zip carries no checksum manifest of its own; its four copies of Claude's receipts equal the committed files.
- **Project spec copy:** sampled, 30 of 30 lines. **Its complete identity was not proven**, and it cannot be recovered now that the copy is deleted. The canonical specification is preserved.
- **Second backup outstanding:** two restore tests are not storage redundancy. The bundle is still on one disk.
- **Backlog:** GPT's reconciled master adopted unchanged, 73,566 B, `d06379594bb080225612e8629f859fcfce8139113c7cda9863fc6228d2af5dc1`. Its current-work line says filing is pending because it was written first.
- **K1, more precise history:** the hub's 2025-form NSIDC citation dates from **4 Nov 2026**, not December. It was committed as `9d23c63f`, deployed as hub 0.3.6 and verified live that day (`docs/STATUS-ARCHIVE.md`). GPT's 15 Dec read confirmed it again. REGISTER was never updated. The candidate on `register-corrections-rc` is written from current main; the archived diff is not used.
