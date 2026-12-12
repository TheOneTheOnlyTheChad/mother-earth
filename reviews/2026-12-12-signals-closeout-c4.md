# SIGNALS C4 close-out (12 Dec 2026)

Claude · times SAST · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3** (read from Git at the start). Evidence: `reviews/evidence/2026-12-12-signals-c4-closeout/`.

**Chad's instruction (12 Dec):** "Fully close out SIGNALS C4 and prepare the next-thread handover. Follow the complete eight-part Mother Earth close-out instructions and the current workflow/template v1.3 from Git. Do the work yourself, cleanup included. Access first: check GitHub, scoped Mac-folder and Project deletion capabilities before cleanup. Use existing grants; request genuinely missing permissions up front, grouping related requests. … Specifically carry the overview historical size-check failure, the principal-checkbox reset through the missing half-hour, and the disclosed commit-message slip. Do not fix them or rewrite pushed history during close-out. Keep the SCOOP accuracy statement scoped to NDBC’s sensor-accuracy page. Next programme: continue SIGNALS; no next feature selected. Proposed next item is the bounded overview historical-gate repair, subject to my go after orientation. No new programme, acquisition, contact, assessment or deployment starts from the handover."

## 0. Delete capability (first)
- [x] **Repository:** attached with read and push since the start of the thread (standing authorization). At 04:53, `git push --dry-run` reported "Everything up-to-date"; the clone has full history.
- [x] **Probes, cleanup folders only (practice 13):** in `~/Documents/Mother Earth` and `~/Downloads` a probe was written and removed at 04:53:58; delete works in both. This uses the grant already active in this session, so **no request was needed**. No probe was written in GPT's folder or `~/mother-earth`.
- [x] **Project:** the Projects tool can delete text documents, but none needed removing (§6).
- [x] Trash untouched. Evidence: `delete-capability.txt`.

## 1. Release boundary
- [x] **Merge** `fbafe04baa07efb7d3d46f74427d15ebbfca3a71`.
  - Parents: main `02648dafe51318705a28a1a8d0cf619ff4df86a5` and approved RC head `b6af5058cf1ec6330d5ca928fec0cc528b2a76c3`.
  - Served candidate: `ec8c2f8807647dbb405eb200e4c05bd1a412dd15`.
  - Merge tree `36319a8c…` = RC head tree.
- [x] **Deployments** (gh, completion SAST):
  - #1402 merge, success 20:26:01;
  - #1403 release records `bd76f7c5`, success 20:32:28;
  - #1404 `11fcc552`, **cancelled** (superseded by #1405);
  - #1405 `659bafce`, success 20:36:33.
  - **Served paths changed since the release: 0 of 175.** Every later commit is records only.
- [x] **In force:**
  - manifest `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json`: 175 paths, 28,960 B, sha256 `cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e`;
  - verifier `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js`: 22,143 B, sha256 `451f8700d2abba76f06748b4e61b42a071888a6cb0bae6ff3d81d97b6c43ed06`;
  - **rollback** `git revert -m 1 fbafe04baa07efb7d3d46f74427d15ebbfca3a71`, on Chad's authority. C13's `9791611c…fc48` and `78991152…d841` then apply.
- [x] **Live runs**, all Claude's, all fresh, each `manifest_ok` true and 175/175. In each, the verifier was fetched from the live site, its sha256 checked against the pin, then run unchanged.

  | Run | When (SAST) | Site state | Raw report | Bytes | sha256 |
  |---|---|---|---|---:|---|
  | 1 | 11 Dec 20:26:35–20:27:33 | release (#1402) | `reviews/evidence/2026-12-11-signals-c4-release-live-verify-report.json` | 36,932 | `d07b292b…23ca` |
  | 2 | 11 Dec 20:32:43–20:33:39 | settled after the records build (#1403) | `reviews/evidence/2026-12-11-signals-c4-settled-live-verify-report.json` | 36,932 | `ca262b45…5933` |
  | 3 | 12 Dec 04:55:50–04:56:44 | close-out, current deployment (#1405) | `reviews/evidence/2026-12-12-signals-c4-closeout/live-verify-closeout-run3-report.json` | 36,932 | `3f64dbf1d9f538aa09962bb567c6bf4a132a54d49ef7c2cf7a9b993dcf438197` |

  - **Run 3 checked the pins first** (02:55:50 UTC): manifest 28,960 B and verifier 22,143 B, both equal to their pins.
  - **Evidence labels:**
    - **Fresh:** runs 1–3.
    - **Reconstructed:** each raw-report file was rebuilt in the workspace from the run's header values and the manifest. Its size and sha256 equal the page's own serialisation, so each is byte-identical to that run's output.
    - **Reused:** the release-time focused live checks (`reviews/evidence/2026-12-11-signals-c4-release-live-checks.json`) and the RC-tree suite logs. Served bytes are unchanged, so they still apply.
    - No GPT live run (none requested).
- [x] **Hub, read-only:** 0.6.25 at 04:54:24; C4 made no hub change. Evidence: `release-boundary.txt`.

## 2. Records
- [x] **Release record** `reviews/2026-12-11-signals-c4-release-record.md`, with a close-out §8 covering three points:
  - the SCOOP wording in §4 was corrected to the page-scoped statement (the first version said "no SCOOP direction accuracy is published", wider than the evidence);
  - Pages #1404 was cancelled;
  - the evidence labels.
  - The served page, module, Sources, REGISTER and assessment already scoped the SCOOP statement to NDBC's sensor-accuracy page; nothing served changed.
- [x] **GPT files filed unchanged:** all 14 C4 files (7 reviews and 7 evidence zips) equal GPT's originals by sha256 (`gpt-files.txt`).
- [x] **Exact review paths (practice 11):** an unfiltered listing of GPT's folder (65 entries) shows 14 C4 files. The newest is the RC review pair, written before the Approve line. No post-release review exists and none was requested.
- [x] **Governing records:**
  - STATUS (newest first);
  - plan rev 1.58 and checklist rev 154. Stale current-state lines were fixed: the checklist §1 in-force line and remaining list; the plan §1 table, in-force line, §2 C4 heading, §3 order, §4c (overview 46/46 expectation superseded), §8 and §9;
  - START-HERE §0, §2, §5, §6.2 and §6.3;
  - HANDOVER.md pointer and summary;
  - PROJECT-INDEX (plan rev, latest close-out, remaining list).
  - REGISTER's C4 entry was already live, with the checkbox observation. Its accuracy line was already page-scoped.
- [x] **Durable memory:** Project memory `areas/signals.md` and `areas/work-order.md` updated to the C4 close-out and the proposed next item.
- [x] **Private stays private:** the NOAA SEFSC correspondence, NDBC originals and papers stay on the Mac. Public records hold factual summaries and hashes only.

## 3. Branches
- [x] **Containment:** `signals-c4-assessment` `85adabbf`, `signals-c4-ui` `c9302ae7` and `signals-c4-rc` `b6af5058` are each an ancestor of main with 0 commits outside it. All three were deleted on 11 Dec in the GitHub branches page (0 ahead shown first). `ls-remote` now lists no `signals-c4-*` ref.
- [x] **Kept, unchanged:**
  - O3: `animals-prep` `3760549`, `cape-town-public-proposal` `3608a5c`, `cape-town-station-rc` `8012a0f`, `earth-from-space-fixtures-rc` `9457622`, `earth-from-space-rc` `e9242a4`, `sun-isois-proto` `9511538`, `widths-preview-rc` `2b20b0a`;
  - O8: `signals-c13-assessment` `45bc9f0`, `signals-c13-ui` `4ede7af`.
  - Ten branches including main. Evidence: `containment.txt`.

## 4. Mac and Downloads
- [x] **`_review/`:** 7 C4 packets, 66 files, 2,567,204 B.
  - **46 Git-identical** files deleted (2,273,461 B), each re-hashed immediately before deletion; none had changed.
  - **1 copy** of the private CHECKPOINTS (4,171 B) deleted; its original stays in `_source-data`.
  - **19 unique** files (289,572 B) moved to `_review/_retained-signals-2026-12-12-c4/` with `RETAINED-LOG.txt`.
  - 7 empty folders removed; `_review` entries went from 26 to 20.
- [x] **`_to_delete/c4-r1-stale-capture/`:** 3 altered PNG transfers (327,675 B), not in Git and so not proven duplicates. **Left for Chad.**
- [x] **Downloads:** nothing from C4; 0 removed; nothing else touched.
- [x] **Mirror, preserve-first:** before syncing, the Mac copies of all 16 modified files equalled their `1c5701ca` versions; the 65 added files were absent. Both templates on the Mac said v1.2. The sync result is in STATUS and the reply.
- [x] **Kept private on the Mac:**
  - `_source-data/signals-ndbc-dir/` (six `.gz` originals, CHECKPOINTS, SHA256SUMS, `papers-PRIVATE/`);
  - `_source-data/signals-ndbc/`;
  - `research/animals-correspondence/2026-12-11-noaa-sefsc/`.
- [x] Measurements: `cleanup-measurements.txt`.

## 5. Container
- [x] **Named paths only**, each listed before removal:
  - `/tmp`: three RC suite leftovers and this thread's working files, 12,464 files, 516,470,917 B;
  - staged uploads: 25 files, 3,485,270 B (originals verified on the Mac first);
  - outputs: 40 files, 2,403,926 B.
  - **Total: 12,529 files, 522,360,113 B.**
- [x] **`/tmp/code-sign` preserved** (a link to `/opt/env-runner/environment-manager`), checked present after cleanup. The clone and toolchain were kept.

## 6. Project (lean)
- [x] **Before:** 8 documents, knowledge 59,327, all identical to Git (`project-before.txt`).
- [x] **Replaced from Git:**
  - `claude/HANDOVER-CURRENT.md`, in place, from `reviews/2026-12-12-signals-handover-c4-to-next.md`;
  - `claude/START-HERE.md`;
  - `claude/MOTHER-EARTH-WORKFLOW.md` (v1.3; the Project held v1.2);
  - `claude/PROJECT-INDEX.md`;
  - the plan and the checklist.
  - Unchanged: WORKING-RULES and the master spec. None removed.
  - After-figures are in STATUS and the reply.

## 7. Handover
- [x] `reviews/2026-12-12-signals-handover-c4-to-next.md`. It holds:
  - roles, and the access paragraphs verbatim, including the standing repository attachment and the up-front scoped delete check;
  - state and pins, reading order, folders, setup and expected results;
  - limits, owner decisions and remaining work;
  - the proposed next item (only on Chad's go) and the next action: orient and HOLD.
- [x] One complete copy-and-paste opener, in the handover §10 and in the reply.
- [x] Clean tree, everything pushed; final main in the reply in full.

## 8. Final report to Chad
In the reply:
- final main;
- release and live state;
- cleanup by location;
- retained items with reasons;
- Project before and after;
- what needs him (nothing at the Mac; `_to_delete/` and Trash are his to empty when he wants);
- the opener.

## Carried (not resolved by this close-out; not fixed, history not rewritten)
- **`signals-overview-ui` 0d**, the historical size-check failure:
  - fixed-base `signals.html` growth: 29,268 B on main before C4, 31,139 B after, against 16,500 B;
  - its other 45 checks pass; which release first crossed the cap is not established;
  - **proposed next item:** the bounded overview historical-gate repair, only on Chad's go after orientation, keeping the original limit on a reviewed pair.
- **Principal-checkbox reset:** moving through the missing half-hour (20 Oct 14:10 UTC) clears the principal-direction checkbox. Box and rings agree; the reviewed specification doesn't cover it.
- **Commit-message slip:** `11fcc552` carries only the settled raw report, though its message also names the record edits that came in `659bafce`. Disclosed in STATUS; pushed history left as is.
- **C4 limits:**
  - 304 B module headroom;
  - untested: phones, Safari/iPhone, VoiceOver, real bfcache, slow networks, Pages transfer; no GPT live or browser run;
  - spread sampling uncertainty not quantified;
  - NDBC's sensor-accuracy page lists no direction accuracy for SCOOP (a page-scoped statement);
  - the MWD agreement is internal consistency only;
  - NDBC yearly-file recheck with §3.
- **Earlier:**
  - C13 limits (17 B headroom, C3's intermittent 12a, reference-only qualifications, ICASA yearly);
  - V1–V4; G11, F11, L13, A12;
  - the not-freshly-re-proven sets;
  - Sources 320 px overflow;
  - C2, C3 and C8 headroom; C8 fragility and freshness.
- **Owner decisions:** O1–O3, O5, O6 (ATAP, after 15 Jan 2027), O7 (cached C8 commits), O8 (retained C13 branches).
- **Rechecks:** NOAA GOES 18 Dec.
- **Animals:** the NOAA DIVER lead is filed for later.
- Every other feature's queued, parked or held items (START-HERE §6.4).
