# SIGNALS C5 close-out (12 Dec 2026)

Claude · times SAST · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**. Evidence: `reviews/evidence/2026-12-12-signals-c5-closeout/` (`containment.txt`, `cleanup-measurements.txt`).

**Chad's instruction (12 Dec, in his Approve line):** "… Complete focused live checks, file GPT's final review/evidence unchanged, and finish release records and close-out. Keep C1 unchanged; start no next item yet."

## 0. Delete capability (first)
- [x] **Repository:** attached with read and push since the start of the thread (standing authorization). Every push in the thread succeeded, and the clone has full history.
- [x] **Probes, cleanup folders only (practice 13):**
  - a probe was written and removed in `~/Documents/Mother Earth` and in `~/Downloads` at 20:18:32; delete works in both;
  - this used the grant already active in the session, so no request was needed;
  - no probe went into GPT's folder or `~/mother-earth`.
- [x] **Project:** documents were replaced in place; none needed removing.
- [x] Trash untouched.

## 1. Release boundary
- [x] **Merge** `d3f35f3af32f8e52f68412968178f11ba32b3054`:
  - parents: main `9cb17b1bd8ba563cc15d6936be70e4741d397068` and approved RC head `f09ecfd83e7e07cd310ada4dd268d50b183fdc49`;
  - served candidate `f5aa961a01b4aac670b7c5eb7868acfd98cccd83`;
  - merge tree = RC head tree, and every served path equals the candidate.
- [x] **Deployments** (gh, completion SAST), all successful:
  - #1417 merge `d3f35f3a`, 20:13:14;
  - #1418 release records `3d4ceba6`, 20:19:34;
  - #1419 close-out records `54022bbf`, 20:23:14.
  - **Served paths changed since the release: 0 of 178.** Every later commit is records only.
- [x] **In force:**
  - manifest `reviews/evidence/2026-12-12-signals-c5-rc-manifest.json`: 178 paths, 29,672 B, sha256 `11f4959989e65a6e423688a82748d6fa3cc63ee27b1939abd91c42457820e836`;
  - verifier `reviews/evidence/2026-12-12-signals-c5-rc-live-verify.js`: 22,529 B, sha256 `ecb69b0a034c1a738ded646505882bf5a9c789eb8d398b4c2d30b65fcc6955c0`;
  - **rollback** `git revert -m 1 d3f35f3af32f8e52f68412968178f11ba32b3054`, on Chad's authority (C4's `cc969bba…0a9e` / `451f8700…ed06` then apply).
- [x] **Live runs**, all Claude's and fresh, in the built-in browser pane, each `manifest_ok` true and 178/178. In each run the verifier was fetched from the live site, its sha256 checked against the pin, then run unchanged.

  | Run | When (SAST) | Site state | Pins checked first |
  |---|---|---|---|
  | 1 | 20:14:35–20:15:49 | release (#1417) | manifest at 20:13:36 (200, 29,672 B, equal); verifier hash equal |
  | 2 | 20:23:30–20:24:35 | settled, after both records builds (#1418, #1419) | manifest (200, 29,672 B) and verifier (200, 22,529 B), both equal, at 20:23:30 |

  - **Evidence labels.** **Fresh:** runs 1–2 and the focused live checks (`reviews/evidence/2026-12-12-signals-c5-release-live-checks.json`).
  - **Raw reports not exported:** the per-path reports stayed on the page. The header values (manifest_ok, checked, ok, bad, start and end) are recorded as read, and run 2's report measured 37,609 characters. Nothing was reconstructed.
  - No GPT live run (none requested).
- [x] Hub 0.6.25, untouched (C5 made no hub change).

## 2. Records
- [x] **Release record** `reviews/2026-12-12-signals-c5-release-record.md`: prepared with the RC, completed after the release (§3–§6).
- [x] **GPT files filed unchanged:** all 14 C5 files (7 reviews and 7 evidence zips) were filed byte-identically to GPT's originals during the thread, each checked by sha256 when filed. The Mac folder holds the same 14 `SIGNALS-C5-*` names.
- [x] **Exact review paths (practice 11):** each review was found by name in GPT's folder before filing. The newest is the final RC review pair, written before the Approve line. No post-release review was requested.
- [x] **Governing records:**
  - STATUS (newest first);
  - plan **rev 1.78** (§1 table and in-force line, §2 C5 status, §3 phase 3, §9 C5 and C6 rows: GPT's flagged "awaiting acquisition / nothing downloaded" wording retired);
  - checklist **rev 175** (§1 current state, §2 §6 row);
  - START-HERE §0, §2, §5, §6.1 (O4 note, **O10**), §6.2 and §6.3;
  - HANDOVER.md pointer and summary;
  - PROJECT-INDEX;
  - REGISTER (MBAR entry live; dated Sutherland access note).
- [x] **Private stays private:** the MBAR waveform, StationXML, repeat, CHECKPOINTS and fetch log stay on the Mac in `_source-data/signals-seismic-c5/`. Public records hold hashes and summaries only.

## 3. Branches
- [x] **Containment:** `signals-c5-assessment` `ac1e1dee`, `signals-c5-build` `f5aa961a` and `signals-c5-rc` `f09ecfd8` are each an ancestor of main with 0 commits outside it (`containment.txt`).
- [x] **Deleted (20:30 SAST), after a first block. Recorded as O10, now resolved.**
  - `git push origin --delete` was refused by the proxy (HTTP 403).
  - The GitHub API delete (`gh api -X DELETE …/git/refs/heads/…`) was refused by Claude's auto-mode safety check.
  - It was not retried by another route until Chad's instruction ("Delete from the browser, make sure we clean"). Containment was then re-proven at main `24f6636d`, and each branch deleted in the GitHub branches page in the browser pane (row shows 0 ahead; DOM click on the row's trash button). `ls-remote` now lists 12 branches and no `signals-c5-*` ref (`containment.txt`).
  - The three local copies in the container were removed.
- [x] **Kept, unchanged:** O3's seven; O8 `signals-c13-assessment` `45bc9f0`, `signals-c13-ui` `4ede7af`; O9 `signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089`. Twelve branches including main.

## 4. Mac and Downloads
- [x] **`_review/`:** the 5 C5 packet folders held 20 files (880,157 B).
  - **16 Git-identical files deleted** (457,558 B), each re-hashed just before deletion.
  - **4 unique packet zips** (422,599 B) moved to `_review/_retained-signals-2026-12-12-c5/` with `RETAINED-LOG.txt`.
  - 5 emptied folders removed; `_review` entries went from 27 to 23.
- [x] **Downloads:** nothing from C5; 0 removed. The three EarthScope saves had been moved to `_source-data` on 12 Dec.
- [x] **Mirror, preserve-first, to `54022bbf`:** 114 paths changed since the last recorded sync (`3c3d1aeb`).
  - 98 added, 15 updated, 1 already current.
  - The 15 overwritten files were preserved first in `_sync-preserved/20261212T1825Z-c5-closeout/pre/` (2,652,425 B). Each equalled an earlier main version, so there were no local edits.
  - 114/114 hash-checked after the copy.
  - The records committed after this one are synced the same way; the result is in STATUS and the reply.
- [x] **Kept private on the Mac:** `_source-data/signals-seismic-c5/` (SHA256SUMS OK at close-out) and `_source-data/signals-seismic/`.
- [x] Measurements: `cleanup-measurements.txt`.

## 5. Container
- [x] **Named paths only,** each listed before removal: this thread's exports, sweeps, logs, packets, private source copies, staged uploads, outputs and suite temp folders. **Total: 21,719 files, 881,745,599 B.**
- [x] **`/tmp/code-sign` preserved** (a link to `/opt/env-runner/environment-manager`), checked present after the cleanup.
- [x] The local server Claude started on 8899 was stopped. The clone and toolchain were kept.

## 6. Project (lean)
- [x] **Before and after:** 8 documents both times; knowledge 71,438 → 75,925.
- [x] **Replaced from Git:**
  - `claude/HANDOVER-CURRENT.md`, in place, from `reviews/2026-12-12-signals-handover-c5-to-next.md`;
  - START-HERE, PROJECT-INDEX, the plan and the checklist.
  - Each Project copy was first proven equal to main `9cb17b1`, so the old text is preserved in Git.
  - Unchanged and equal to Git: WORKING-RULES, MOTHER-EARTH-WORKFLOW and the master spec. None removed.

## 7. Handover
- [x] `reviews/2026-12-12-signals-handover-c5-to-next.md`. It holds:
  - roles, and the access paragraphs verbatim, with the C5 thread's access notes and the new branch-deletion limit;
  - state and pins, reading order, folders, setup and expected results;
  - limits, owner decisions (incl. O10) and remaining work;
  - next action: orient and HOLD, with no item selected.
- [x] One complete copy-and-paste opener, in the reply.
- [x] Clean tree and everything pushed; the final main is in the reply in full.

## 8. Final report to Chad
In the reply:
- final main;
- release and live state;
- cleanup by location;
- retained items;
- Project before and after;
- what needs him: nothing at the Mac; `_to_delete/` and Trash stay his;
- the opener.

## Carried (not resolved here)
- **C5 limits:**
  - 128 B module headroom;
  - predictions are model times, not picks;
  - the association is records only;
  - two stations cannot locate the source;
  - absolute UTC accuracy is not established;
  - untested: phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and Pages transfer;
  - no GPT live run.
- **Not C5's, failing identically on main:** `signals-spectral-oli-ui` 0d and `kept-ui`.
- **From C4:** the principal-checkbox reset; the `11fcc552` commit-message slip.
- **C1:** protected private preview, unchanged; public activation gated (D4 answer, XRS check at or after 18 Dec, public RC, GPT, Chad's line).
- **Owner decisions:** O1–O3, O5, O6 (ATAP follow-up only after 15 Jan 2027, drafted to Chad first), O7, O8, O9 (O10 resolved).
- **Remaining SIGNALS items:** C1 (public), C6, C7, C9–C12, C14–C16; C3b optional. GPT recommends C7 next, with C6 as the alternative. **No next item selected.**
