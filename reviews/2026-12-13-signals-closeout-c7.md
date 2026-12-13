# SIGNALS C7 close-out (13 Dec 2026)

Claude · times SAST · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**. Evidence: `reviews/evidence/2026-12-13-signals-c7-closeout/` (`containment.txt`, `cleanup-measurements.txt`).

**Chad's instruction (13 Dec):** "Go ahead with C7 close-out. File GPT’s post-merge check unchanged. Remove your working source copies, preserve my Mac originals, tidy the C7 review packets, delete only the three merged C7 branches, and complete the mirror/Project sync and handover. Fix the stale C7 plan rows: Sentinel-2 is released; radar remains a separate later step, and D6 stays deferred. Prepare the next thread for C6’s docs-only assessment. Carry every remaining SIGNALS item, C1’s protection and dated gates. The new thread should orient, verify main/pins/access, report and hold. I’m away from the Mac. Use existing grants. If access genuinely needs renewing, finish everything else and record the exact pending step. No new downloads or next-item build during close-out."

## 0. Delete capability (first)
- [x] **Repository:** attached with read and push since the start of the thread (standing authorization). Every push in the thread succeeded, and the clone has full history.
- [x] **Probes, cleanup folders only (practice 13):**
  - a probe was written and removed in `~/Documents/Mother Earth` and in `~/Downloads` at 12:11 SAST, and delete works in both;
  - this used the session's existing grant, so no request was needed and **no access step is pending**;
  - no probe went into GPT's folder or `~/mother-earth`.
- [x] **Project:** documents were replaced in place; none needed removing.
- [x] Trash untouched.

## 1. Release boundary
- [x] **Merge** `2dd1f03450550a9e885352e7645211c0563be88b`:
  - parents are main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9` and the approved RC head `70f025a4af63f4ecf2d06921fbd77e61c9629a78`;
  - the served candidate is `769964d8e6f54eb0f640a9afff7c1174155d101d`;
  - the merge tree equals the RC head's tree, and every served path equals the candidate.
- [x] **Deployments** (gh), all successful:
  - #1423 merge `2dd1f034`, 09:40:51 UTC (11:40:51 SAST);
  - #1424 release records `0f24af8d`, 11:46:14 SAST;
  - plus the close-out records builds, reported in STATUS.
  - **Served paths changed since the release: 0 of 187.** Every later commit is records only.
- [x] **In force:**
  - manifest `reviews/evidence/2026-12-13-signals-c7-rc-manifest.json`: 187 paths, 31,221 B, sha256 `9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def`;
  - verifier `reviews/evidence/2026-12-13-signals-c7-rc-live-verify.js`: 23,547 B, sha256 `d39f113d28a598c3dd88699fe6eae9e3e8c175ce7168a8b20b53a064a9a6b42f`;
  - **rollback** `git revert -m 1 2dd1f03450550a9e885352e7645211c0563be88b`, on Chad's authority (C5's `11f49599…e836` / `ecb69b0a…55c0` then apply).
- [x] **Live run:** Claude's, fresh, in the built-in browser pane, 11:42:10–11:43:08 SAST:
  - the manifest was checked first (HTTP 200, 31,221 B, hash equal);
  - the verifier was fetched from the live site, its hash checked, then run unchanged;
  - result: `manifest_ok` true, **187/187**, no bad path.
  - Focused live checks: `reviews/evidence/2026-12-13-signals-c7-release-live-checks.json`. Limits there: hidden pane, synthetic pagehide.
  - **No second Claude live run at the close-out:** nothing served changed, and GPT's independent post-merge fetch of the manifest, verifier and module matched byte for byte. The raw per-path report stayed on the page; header values are recorded as read.
- [x] Hub 0.6.25, untouched (C7 made no hub change).

## 2. Records
- [x] **Release record** `reviews/2026-12-13-signals-c7-release-record.md`: prepared with the RC, completed after the release (§3–§6).
- [x] **GPT files filed unchanged:** all **19** C7 files, 10 reviews or checks and 9 evidence zips, each checked by sha256 when filed.
  - The last is GPT's **post-merge check** `reviews/2026-12-13-signals-c7-postmerge-check-gpt.md`: 3,947 B, sha256 `65415aa460c90ef17eee608ba78b9fe4af35047990011c95401c389a27f23366`. Its verdict: PASS for close-out, no rollback indicated. It came with no evidence zip.
  - It was found by its exact name in GPT's folder (practice 11), newest file there, 12:10 SAST.
- [x] **Stale C7 rows corrected (as Chad and GPT asked), history kept:**
  - plan **rev 1.91**: the §C7 heading, the §1 table and in-force line (C7 now, C5 historical), §3 phase 4, and the §9 C6/C7 rows;
  - **Sentinel-2 pairing released; radar (Sentinel-1) a separate later sub-step, not started; D6 (detail view) deferred.** The old rows said "assessment rev 2.1 … acquisition only on Chad's separate go", "remaining" and "as C1".
  - C6's row no longer assumes C5's anonymous access.
- [x] **Governing records:**
  - STATUS (newest first);
  - checklist **rev 188** (§1, §2 §1 row, §3 L4);
  - START-HERE current view: §0, §2, §5, §6.1 (**O11**), §6.2 and §6.3 (C7 limits; EarthScope recheck wording);
  - HANDOVER.md pointer and summary;
  - PROJECT-INDEX;
  - REGISTER's Sentinel-2C entry, live since the release records.
- [x] **Private stays private:** the two ESA products, SHA256SUMS, fetch-state and provider checksums stay on the Mac in `_source-data/signals-sentinel2-c7/`. Public records hold hashes and summaries only. No phone number, email or precise address in any record.

## 3. Branches
- [x] **Containment:**
  - `signals-c7-assessment` `6f381b6e`, `signals-c7-build` `769964d8` and `signals-c7-rc` `70f025a4` are each an ancestor of main `0f24af8d`, with 0 commits outside it;
  - GitHub's branches page showed each as 0 ahead;
  - GPT's post-merge check confirmed the same independently.
- [x] **Deleted at 12:13 SAST** in the GitHub branches page (browser pane), on Chad's close-out instruction ("delete only the three merged C7 branches"). **Recorded as O11, resolved.**
  - `ls-remote` now lists 12 branches and no `signals-c7-*` ref.
  - The local copies in the container were removed.
- [x] **Kept, unchanged:** O3's seven; O8 `signals-c13-assessment` `45bc9f0` and `signals-c13-ui` `4ede7af`; O9 `signals-c1-assessment` `c20defa8` and `signals-c1-build` `b1201089`. Twelve branches including main.

## 4. Mac and Downloads
- [x] **`_review/`:** the 9 C7 packet folders and 4 packet zips held 69 files (5,836,963 B).
  - **33 Git-identical files** (631,511 B) were moved to `_to_delete/c7-review-git-identical-2026-12-13/`, for Chad to empty.
  - **36 packet-only files** (5,205,452 B: READMEs, diffs, packet zips, packet SHA256SUMS) are kept in `_review/_retained-signals-2026-12-13-c7/` with `RETAINED-LOG.txt`.
  - All 69 files were re-hashed before and after the move: 69/69 byte-identical.
  - Nothing was permanently deleted on the Mac. `_review` entries went from 36 to 24.
- [x] **Your originals preserved:** `_source-data/signals-sentinel2-c7/` holds 47 files (206,392,794 B), and SHA256SUMS is OK.
- [x] **Downloads:** nothing from C7 (the acquisition wrote straight into `_source-data`); 0 removed.
- [x] **Mirror, preserve-first, to `4b80284e`:** 131 paths changed since the last recorded sync point (`1338ff1e`).
  - 113 added, 18 updated.
  - The 18 overwritten files were preserved first in `_sync-preserved/20261213T1016Z-c7-closeout/pre/` (2,837,711 B). Each equalled its `1338ff1e` version, so there were no local edits.
  - 131/131 hash-checked after the copy; the C5 close-out window re-checked 4/4.
  - The records committed after this are synced the same way; the result is in STATUS and the reply.
- [x] Measurements: `cleanup-measurements.txt`.

## 5. Container
- [x] **Named paths only,** each listed before removal. **Total: 105 paths, 31,302 files, 1,461,545,739 B.** They include:
  - **Claude's working copy of the C7 sources** (47 files, staged from the Mac);
  - staged GPT uploads and outputs;
  - builder scratch `/tmp/s2`, the packet folders and suite temp folders.
- [x] **`/tmp/code-sign` preserved** (a link to `/opt/env-runner/environment-manager`), checked present after the cleanup.
- [x] The clone, the toolchain and the claude-science plugin's own files were kept. No local server left running.

## 6. Project (lean)
- [x] **Before:** 8 documents, knowledge 75,869.
  - Each copy to be replaced was first proven equal to a Git version (START-HERE `5a3b79d0`; PROJECT-INDEX, the plan and the checklist `54022bbf`; HANDOVER-CURRENT equals `reviews/2026-12-12-signals-handover-c5-to-next.md`), so the old text is preserved in Git.
- [x] **Replaced from Git, in place:**
  - `claude/HANDOVER-CURRENT.md`, from `reviews/2026-12-13-signals-handover-c7-to-next.md`;
  - START-HERE, PROJECT-INDEX, the plan (rev 1.91) and the checklist (rev 188).
  - Unchanged and equal to Git: WORKING-RULES, MOTHER-EARTH-WORKFLOW and the master spec. None removed.
  - **After (measured 12:19:45 SAST):** 8 documents, knowledge 83,351. HANDOVER-CURRENT, PROJECT-INDEX, START-HERE, the checklist and the plan were each uploaded from the committed Git file (`02f7fda3`), so each Project copy equals Git.

## 7. Handover
- [x] `reviews/2026-12-13-signals-handover-c7-to-next.md`. It holds:
  - roles, and the access paragraphs verbatim (including Chad's close-out line), with this thread's access notes and limits;
  - state and pins, reading order, folders, setup and expected results;
  - limits, owner decisions (O11 added, resolved) and remaining work;
  - next action: orient, verify, report and HOLD, with **C6's docs-only assessment prepared** for Chad's go.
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
- **C7 limits:**
  - 14 B module headroom;
  - lossy q89 pictures of 3 × 3 averages;
  - D11 brightness difference not matched; D12 offset of about 4 m, not shifted;
  - code-derived memory figures;
  - untested: phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and Pages transfer;
  - live checks ran in a hidden pane; no full GPT live run.
  - **D6 deferred; radar a separate later sub-step.**
- **C5 limits** as recorded. Not C7's, failing identically on main: `signals-spectral-oli-ui` 0d and `kept-ui`. From C4: the principal-checkbox reset and the `11fcc552` commit-message slip.
- **C1:** protected private preview, unchanged. Public activation gated: the D4 answer, the XRS check **on or after 18 Dec**, a public RC, GPT, and Chad's line.
- **Owner decisions:** O1–O3, O5, O6 (ATAP follow-up only **after 15 Jan 2027**, drafted to Chad first), O7, O8, O9. O10 and O11 resolved.
- **Remaining SIGNALS items:** C1 (public), C6, C7 radar, C9–C12, C14–C16; C3b optional.
  - **Prepared next: C6's docs-only assessment**, on Chad's go. EarthScope's 15 Dec change is to be assessed for its selected route.
  - Unified Workspace is not authorised.
