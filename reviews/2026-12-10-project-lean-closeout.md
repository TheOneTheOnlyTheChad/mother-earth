# Lean-Project close-out and workflow standard (10 Dec 2026)

Claude · records only. Chad's instructions of 10 Dec: reconcile and slim the claude.ai Project, preserve before removing, condense the boot documents, set the ongoing rule, verify, then make the established workflow a versioned standard with two templates, and complete the close-out under it. **No served file changed. No Signals item or other programme was started.** Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.0. Times are SAST (UTC + 2).

## 1. Boundary
- **Main before:** `daa3736415a419ab2f05b0f6a095ff6faea67ae9`.
- **Docs commit:** `3d42af762b3608fbd3d3884d34987d7cb148c750` (commit time 05:44:52 SAST): compact START-HERE, HANDOVER and Signals checklist; working rules; workflow standard and templates; project index; archive and archive index; plan rev 1.31.
- **Records commits:** `604e432755c444c64f9c3f8ccd4ef7b3250dfeb1` (close-out record, STATUS, three more archived documents, corrected archive index, handover wording), then this commit (final retrieval result and the archive index rows for the two replaced Project copies). A file cannot hold its own commit sha; the sha is in the close-out reply and the next STATUS entry.
- **Served comparison:** 0 of 165 C2 manifest paths changed against merge `5d5d293` (checked on the staged tree before each commit). No `.md` file is a served path. Manifest `e199a154…f667` and verifier `7f9af5b6…b3e1` are unchanged and in force. No live run was needed or made for a docs-only change; the last live run stays the C2 close-out's 165/165 (05:10:35–05:11:27 SAST, Claude).
- **Hub** 0.6.25, untouched. **Branches:** main plus the same seven kept branches; none created or deleted.

## 2. Project inventory and reconciliation
The Project's 471 documents were read from the container's read-only mount (`/mnt/project`, a snapshot taken at session start), so none had to be read into the conversation. Each was hashed and compared by Git blob id with every Markdown blob in the repository's history (all branches). No document needed a normalised comparison: every match was byte-for-byte.

| Result | Docs | Disposition |
|---|---|---|
| Identical blob at the same path on main | 419 | 416 removed (`git-main`), 3 kept (plan, checklist, master spec) |
| Identical blob only in earlier history | 29 | 26 removed with `commit:path` on main's history; 3 found only on kept branches were also archived on main |
| No Git copy, public-safe | 8 | archived byte-for-byte under `docs/archive/project-2026-12-10/`, then removed |
| No Git copy, private by design | 15 | identical copies (sha256) on the Mac in `research/lockdown/` (4 lockdown and private-access documents, 1 rehearsal stop report) and `research/timeline-inbox/` (10); removed from the Project, not put in Git |
| **Total** | **471** | |

The earlier estimate of "13 Project-only documents" (from matching names on main only) was wrong: name matching missed renamed copies and history. The full reconciliation found 23 documents with no Git copy (8 public, 15 private) and 29 history-only versions. Matching names were never taken as proof: only blob identity counted.

Every disposition, with its exact location, is in **`docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`**. Privacy screen: the 8 archived documents were checked for addresses, keys and tokens; they mention KEYS.md only as a rule. The full boot copies contain institutional email addresses that were already public on main, byte for byte; nothing new was exposed.

## 3. Project before and after
| | Before | After |
|---|---|---|
| Documents | 471 | **8** |
| Project tool knowledge figure | 1,862,122 of 2,000,000 (93 %) | **43,969 of 2,000,000 (2.2 %)** |

Retained (each uploaded directly from the committed file, not retyped): `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md` (rev 1.31), `claude/concepts/SIGNALS-CHECKLIST.md` (compact rev 128), `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (unchanged). The templates and all history are in Git only.

## 4. Boot documents condensed
| Document | Before | After | Full version |
|---|---|---|---|
| `START-HERE.md` | 258,377 B, 905 lines | compact current view; §6 is the complete open-items register | `docs/archive/boot/START-HERE-FULL-2026-12-10.md` (sha256 `ad669bef…d5a5`, identical) |
| `HANDOVER.md` | 277,785 B | pointer and summary; no more appended thread blocks | `docs/archive/boot/HANDOVER-FULL-2026-12-10.md` (`70f443a6…0a69`, identical) |
| `docs/concepts/SIGNALS-CHECKLIST.md` | 115,602 B, rev 127 | compact rev 128: state, section records, every non-done row with its current state | `docs/archive/boot/SIGNALS-CHECKLIST-FULL-rev127.md` (`d6aece3c…9eb8`, identical) |

Carried, with stable IDs and sources: owner decisions (O1 Privacy 1, O2 Privacy 2, O3 seven branches, O4 EarthScope C5/C6, O5 external routes, O6 ATAP), Signals C1 and C3–C16, V1–V4, G11, F11, L13, A12 and the other limits and rechecks, and every other feature's queued, parked or held items (Animals, Sun, Moon, Earth from Space, Nature context, Timeline, Tides, Cape Town station, layout and control centre, live-site watch items, items left open by decision in November, research backlog, ideas). Items that later records had closed are marked "resolved later" with the closing record; none was reopened. Legacy items carried from the full handover are marked "as recorded" where this pass did not re-verify them. `STATUS.md` (the dated log) was not condensed.

## 5. New standards
- `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.0**: the stage sequence, the docs-only and tests-only adaptations, the practices (up-front discovery and genuine grants, existing authorization, private correspondence, evidence attribution, preserve-first sync, branch containment, lean Project retention, cleanup measurements, one item at a time), and precedence (a spec cannot change the workflow; changes are explicit versioned updates).
- `docs/workflow/THREAD-OPENER-TEMPLATE.md` and `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` (v1.0).
- `docs/WORKING-RULES.md` rev 1: the standing rules in one place, pointing to the workflow for process.
- `docs/PROJECT-INDEX.md` rev 1: brief, architecture, every feature with its governing spec and latest handover or close-out, roadmap inputs, and how to reach the archive.

## 6. Verification
- **Retrieval test** (fresh clone at `3d42af7`, then rechecked after the index correction): 442 of 471 resolved at first; the 29 `git-history` entries failed because the first commit chosen for each blob was the one that replaced it. Each was re-pointed to a commit where the path holds the identical blob; 26 are on main's history and 3 were only on kept branches, so those 3 were archived on main as well. All 456 Git-preserved documents, the 3 kept and the 11 archived copies are retrievable from main alone; the 15 private ones match their Mac copies by sha256.
- **Final retrieval test** (fresh clone from GitHub at `604e432`): all 471 resolved. The two replaced Project copies (checklist rev 127, plan rev 1.30) are identical to their blobs at `daa3736`; the index now says so.
- **Reading order:** every file named in START-HERE §0, the handover §4 and the opener exists on main; the in-force manifest and verifier match their pins.
- **References:** every repository path cited in the new documents exists, on main or (marked) on a kept branch.
- **Project copies** were uploaded by file path from the committed files. The container's Project mount is a session-start snapshot, so it cannot show the new copies; the next thread can compare `/mnt/project` with Git directly.

## 7. Cleanup measurements
- **Project:** 468 documents removed (including the C2 handover copy, replaced by `claude/HANDOVER-CURRENT.md`), 5 added, 2 replaced with new versions: 471 → 8 documents; knowledge 1,862,122 → 43,969.
- **Mac:** mirror synced preserve-first with this close-out's new and changed files (reported in the close-out reply). No Mac file deleted in this pass; `_to_delete/` untouched.
- **Container:** thread scratch removed after the final checks: the Project snapshot copy and inventory (6,709,293 B) and the verification clone (295,911,922 B).
- **Branches:** none changed.

## 8. Next
Orient, check, report and HOLD (handover §9). No Signals item is selected; the EarthScope 15 Dec decision is raised with Chad, not acted on.
