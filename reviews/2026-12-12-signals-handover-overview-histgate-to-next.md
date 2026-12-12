# Mother Earth: next-thread handover after the overview 0d historical-gate repair (12 Dec 2026). No next item is selected. Orient, report and HOLD

12 Dec 2026 · Claude. Supersedes `reviews/2026-12-12-signals-handover-c4-to-next.md` (stays in Git; this file is that handover with the changed state updated). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Records of this thread: preview `reviews/2026-12-12-signals-overview-histgate-preview.md`; GPT preview review `reviews/2026-12-12-signals-overview-histgate-preview-review-gpt.md`; GPT post-merge check `reviews/2026-12-12-signals-overview-histgate-postmerge-check-gpt.md`; STATUS entries of 12 Dec. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3** (mini close-out).

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit (where they differ, naming both the merge head and the served candidate, as at C4).
- **Claude** implements, tests, prepares candidates, deploys only after approval, verifies live and keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md` (§4 is the standing evidence principle); `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3** (practice 13: bounded cleanup) with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3.
- **Working with Chad:**
  - call him "bro" and give the bottom line first;
  - SAST times from a real clock;
  - warn before anything long;
  - tell him before downloads and whenever he's needed at the Mac;
  - name a standard or warning only with its source.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; no hub, Pi or travel work.

## 2. Access (Chad, verbatim)
Standing authorization (given again in the C4 thread's opener):
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Opening line of the C4 thread (Chad, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

At the C4 close-out (Chad, 12 Dec):
> Access first: check GitHub, scoped Mac-folder and Project deletion capabilities before cleanup. Use existing grants; request genuinely missing permissions up front, grouping related requests.

**Repository attachment (standing since 11 Dec 2026):**
- The authorization above covers attaching `TheOneTheOnlyTheChad/mother-earth` to the session with read and push access.
- Attach it **proactively during setup** and verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote.
- Don't ask Chad again. If blocked, report the actual rejection (tool, error or safety-review reason) and the specific step needed from him, without repeating the question.
- Attachment authorises no production release.

**Folders and delete (standing): check up front.**
- Chad's authorization covers the connected Mac folders and deleting within the agreed scope. Delete still needs a per-session grant from the bridge.
- At setup, probe **only the cleanup folders** (`~/Documents/Mother Earth`, `~/Downloads`).
- If refused, request **one** grant naming every folder that genuinely needs it, before any cleanup.
- Never probe GPT's folder or `~/mother-earth`. Never empty Trash.
- In the C4 thread, delete worked in both cleanup folders from the thread's grant; the close-out needed no new request.
- **In the overview-0d thread (12 Dec):** no Mac folder was connected at the start. One batched request for the four folders was granted. The delete probe was refused in both cleanup folders, and one batched delete grant for Mother Earth and Downloads was approved. `gh` in the workspace had an invalid token, but public reads such as Pages run lists still worked. The GitHub and Cloudflare pane tabs were signed in. The Chrome extension was connected.

**Surfaces used in the C4 thread:**
- **Mac bridge,** four connected folders (`~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`, `~/mother-earth`):
  - `device_bash` is a Linux shell on UTC time; use `stat -c`, not `stat -f`;
  - stage and commit transfer, and folder and delete requests.
- **Built-in browser pane** (preferred; signed in to GitHub and Cloudflare).
- **Chrome extension:** used for two downloads, where Chad clicked Keep/Allow; also needed for AMS journal pages, which refused the pane.
- **Project tool:** the documents are also mounted read-only at `/mnt/project` as `claude_<path>` with underscores.
- **`gh`** for Pages run status.

**Known limits:**
- **Branch deletion:** the proxy refuses `git push origin --delete`. Delete in the pane's GitHub branches page: filter to the branch, confirm the row (0 ahead), then click the button whose icon is `octicon-trash`. In a narrow pane it sits off-screen; a DOM click works.
- **Live verifier timing:** it takes about 54–58 s, longer than the pane's 45 s tool window. Fetch it from the live site, check its sha256, start it without awaiting, store the report on `window`, and read it with a second call.
- **Raw reports:** to preserve one, rebuild it in the workspace from the header values and the manifest, then prove byte-identity by size and sha256 against `JSON.stringify(report, null, 2)` on the page.
- **Transfers:** `device_commit_files` altered a PNG once; transfer images inside a zip.
- **Downloads:** the browser pane cannot save them, so use Chrome (Chad clicks Keep/Allow). Announce every download to Chad first. The workspace shell cannot download from most sites.
- **Hub:** a fetch from a github.io page fails (CORS); read the hub root by navigating to it.
- **Deletion in the workspace:** a safety check refuses `rm -rf` with variables; use `find … -delete`.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The overview-0d mini close-out records commit after `121af1ca6f344ee64d9d9f11edbe5a1d0a00237b`. A file cannot hold its own commit sha: the full sha is in the close-out reply and the next STATUS entry. Recheck with `git ls-remote`. |
| Last main change (tests/tooling) | **Overview 0d historical size-gate repair**: merge `b63ba6a4983ac0b86334b8728b4522788f87c85f` of approved head `afc92b3d6bd58b0da26cb61dcd0280b5ed677705` (tree = head tree), on Chad's Approve line after GPT's preview PASS. Pages #1409 (merge) and #1410 (`121af1c`, records) succeeded. GPT's post-merge check PASS. 0/175 served paths changed (bounded comparisons; no live verifier, per Chad). |
| Pages attribution | C4 close-out main `98c59a5` was deployed by **#1408**. #1405 was the earlier records main `659bafce`, the deployment the C4 close-out live run checked. |
| Last page release | **SIGNALS C4** (§3 wave directions for the selected half-hour, NOAA NDBC 41025, 18–24 Oct 2026): merge `fbafe04baa07efb7d3d46f74427d15ebbfca3a71` of RC head `b6af5058cf1ec6330d5ca928fec0cc528b2a76c3` (served candidate `ec8c2f8807647dbb405eb200e4c05bd1a412dd15`), 11 Dec, Pages #1402, on Chad's Approve line after GPT's RC PASS. Closed out 12 Dec. |
| Manifest in force | `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json`: 175 paths, 28,960 B, sha256 `cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e` |
| Verifier in force | `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js`: 22,143 B, sha256 `451f8700d2abba76f06748b4e61b42a071888a6cb0bae6ff3d81d97b6c43ed06` |
| Last live results | Claude, all `manifest_ok` true and 175/175: 11 Dec 20:26:35–20:27:33 (release), 20:32:43–20:33:39 (settled site, #1403), 12 Dec 04:55:50–04:56:44 (close-out, #1405; pins checked first). Raw reports byte-identical and filed. No GPT live run. |
| Served change since the release | none (records, tests and tooling only) |
| Rollback of C4 | `git revert -m 1 fbafe04`, on Chad's authority (C13's `9791611c…fc48` / `78991152…d841` then apply) |
| Branches | `main`; the seven O3 branches; **O8** `signals-c13-assessment` `45bc9f0` and `signals-c13-ui` `4ede7af` (not ancestors of main). The three C4 branches and `signals-overview-histgate` were deleted after containment. Ten in all. |
| Hub | 0.6.25, untouched (read back 12 Dec 04:54:24) |
| **Open privacy item O7** | GitHub still serves the five pre-cleanup C8 commits by SHA (cached views). Unresolved pending Chad's GitHub Support decision; nothing has been sent. |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (compact current view; §6 is the complete open-items register).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover.
5. `docs/PROJECT-INDEX.md`.
6. `STATUS.md`, top entries.
7. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` rev 1.59 (§1, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` rev 156 (compact), and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
8. C4 detail, only when needed:
   - release record `reviews/2026-12-11-signals-c4-release-record.md`;
   - RC record `reviews/2026-12-11-signals-c4-rc.md`;
   - assessment `docs/concepts/SIGNALS-C4-DIRECTIONAL-SWELL-ASSESSMENT.md` rev 4;
   - acquisition results `docs/concepts/SIGNALS-C4-ACQUISITION-AND-READING-RESULTS.md` rev 2.
9. The overview 0d repair (done): `reviews/2026-12-12-signals-overview-histgate-preview.md` and GPT's two files of 12 Dec; `phase1/signals/historical-gates.cjs`.
10. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md` and `docs/archive/boot/`.

## 5. The lean Project
- **8 documents:**
  - `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
  - `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- At this mini close-out, five were replaced from Git: HANDOVER-CURRENT, START-HERE, PROJECT-INDEX, the plan and the checklist. Before that, all eight were identical to Git, so nothing unique was lost. WORKING-RULES, the workflow and the master spec are unchanged. No document was added or removed.

## 6. Folders
- **Repo** on GitHub (`TheOneTheOnlyTheChad/mother-earth`; Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth`, synced preserve-first at this close-out (workflow v1.3 and both templates included):
  - **`_review/`:** C4 packets cleaned; unique files kept in `_review/_retained-signals-2026-12-12-c4/` (19 files with `RETAINED-LOG.txt`), beside the earlier `_retained-*` folders.
  - **`_sync-preserved/`:** a new `…-c4-closeout` folder; at the overview-0d mini close-out also `20261212T042713Z-overview-histgate/pre/` (9 files, 1,831,333 B, all equal to main `98c59a5`, so no local edits were lost).
  - **Overview-0d mini close-out:** the 24 changed paths were synced and hash-checked (15 added, 9 updated). The `_review/signals-overview-histgate` packet was cleaned: 11 Git-identical files deleted, 4 unique files (diff, diffstat, HEAD.txt, SHA256SUMS) kept in `_review/_retained-signals-2026-12-12-overview-histgate/` with `RETAINED-LOG.txt`. The transfer folder was removed.
  - **`_to_delete/`:** for Chad; it now also holds `c4-r1-stale-capture/` (3 altered PNG transfers).
  - **`_private-history/2026-12-10-c8-original/`** is PRIVATE.
  - **`_source-data/signals-ndbc-dir/`** is PRIVATE, never commit or publish: the six NDBC `.gz` originals (538,676 B), CHECKPOINTS.md, SHA256SUMS and `papers-PRIVATE/` (Kuik 1988, Ewans 1998).
  - **`_source-data/signals-ndbc/`:** §3's density source.
  - **`_source-data/signals-c13/`** is PRIVATE.
  - **`research/animals-correspondence/`** (PRIVATE): the ATAP reply of 10 Dec and the NOAA SEFSC reply of 11 Dec.
- **GPT's folder:** originals untouched.
- **Private, Mac only:** everything listed in `docs/WORKING-RULES.md` §8.
- **Collector folder:** `~/mother-earth` (KEYS.md).

## 7. Fresh-container setup and expected results
- **Setup:**
  - a full-history clone;
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`;
  - `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike` (Playwright as provided).
- **Never delete `/tmp/code-sign`** (the commit-signing link; in the C4 thread it pointed to `/opt/env-runner/environment-manager`). Clean only named scratch paths.
- **Commits** use the author of `main` (`git -c user.name=… -c user.email=…`); push with `git -c push.negotiate=true push`.
- **Servers:** `python3 -m http.server 8899 --bind 127.0.0.1` for most suites; `python3 phase1/serve-core-on.py` for `smoke-fixes`.
- **Expected results** (rerun only when a change touches them):
  - **C4:**
    - `signals-swelldir-ui` 82/0 (`CAP_MODULE` default 16,000, `MOD_FILE`, 22 BREAK controls);
    - `test_build_swelldir.py` 36/0, and `build_swelldir.py … --check` byte-identical. Both need the private NDBC files staged from the Mac: `SIGNALS_DIR_SRC=<…>/signals-ndbc-dir` and `SIGNALS_SRC=<…>/signals-ndbc/ndbc-41025-swden-2026-10-qc.txt`, the file itself, not its folder. Delete the staged copies after use.
  - **C13:**
    - `signals-bandplan-ui` 80/0 (0d, 0h and 0e now historical gates; it serves `git archive HEAD`, so commit first);
    - `historical-gates.test.cjs` **36/0** (12 results, 15 fault controls).
  - **Section suites:** `signals-ui` 66/0; `signals-gw-ui` 179/0; `signals-animals-ui` 108/0; `signals-nav` 3,886/0; `smoke-fixes` 114/0; others as in the C13 handover §7.
    - `signals-iono-activated`: public 55/0; local 56/0 with private inputs.
    - `signals-iono-disabled` refuses activated trees by design.
  - **`signals-overview-ui` 46/46** (0d is now historical, on `bdcea3b` → `aed7627`); **`historical-gates.test.cjs` 40/0** (13 results, 18 fault controls); these supersede the C13 line above.
- **Served comparison on a clean export** (from the export's root): `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-11-signals-c13-rc-manifest.json --out reviews/evidence/2026-12-11-signals-c4-rc-manifest.json --check` gives "equal: 175 paths; added 2, changed 3, removed 0".
- **Live verifier:** check the pins first, then run the verifier unchanged (fetch the served copy, check its sha256, evaluate those bytes). Pass = `manifest_ok` true and 175/175. Never regenerate pins.

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6**, with IDs and sources.
- **Overview 0d: resolved 12 Dec.** It is frozen as a historical gate on its reviewed pair `bdcea3b` → `aed7627` (16,255 B ≤ 16,500 B, limit unchanged), with three fault controls. The first release to cross the old current-tree check was C2 (18,427 B). The aggregate page growth on main (31,139 B) is now printed as information only. GPT: the historical 0d is not a budget for future page growth, so later changes keep their own reviewed budgets.
- **No next item is selected.**
- **Carried from C4 (not fixed; history not rewritten):**
  - **Checkbox reset:** passing through the missing half-hour (20 Oct 14:10 UTC) clears the principal-direction checkbox; box and rings agree; the reviewed specification doesn't cover it.
  - **Commit-message slip:** `11fcc552` carries only the settled raw report, while its message also names record edits made in `659bafce` (disclosed).
  - **Headroom:** 304 B on the module.
  - **Untested:** phones, Safari/iPhone, VoiceOver, real bfcache, slow networks, Pages transfer; no GPT live or browser run.
  - **Science limits:**
    - spread sampling uncertainty not quantified;
    - **NDBC's sensor-accuracy page lists no direction accuracy for SCOOP** (it lists ±10° for other payloads); this is a statement about that page only;
    - the MWD agreement is internal consistency only.
  - **Yearly recheck:** NDBC's yearly files, with §3.
- **Owner decisions:**
  - O1 Privacy 1; O2 Privacy 2; O3 the seven kept branches; O4 EarthScope (**resolved**: wait; account ready); O5 external routes;
  - O6 ATAP: a follow-up only after 15 Jan 2027, on Chad's decision, drafted to him first;
  - O7 C8 cached old commits (GitHub Support decision; unresolved);
  - O8 the two retained C13 branches (keep or delete).
- **SIGNALS remaining:** C1, C5–C7, C9–C12 and C14–C16, each on Chad's go. C3b is optional and unselected.
  - C10, C11, C14 and C15 are blocked by access or an external response, and C16 by evidence.
  - §11 receiver capture stays cancelled.
- **Earlier limits:**
  - C13: 17 B headroom, C3's intermittent 12a, reference-only qualifications, ICASA yearly;
  - V1–V4; G11, F11, L13, A12;
  - the not-freshly-re-proven sets;
  - Sources at 320 px;
  - C2, C3 and C8 headroom; C8 fragility and freshness.
- **Rechecks and leads:**
  - NOAA GOES re-release 18 Dec;
  - Zenodo, ScienceBase and ICASA yearly; SARAO and NOAA NRS/HMD before any rebuild;
  - Animals: the NOAA DIVER lead is filed, with no action;
  - every other feature's queued, parked or held items (START-HERE §6.4).
- This thread resolved only the overview 0d test debt; it reopened or dropped nothing else.

## 9. Next agreed action
- **The next thread orients:**
  - preferences, memory, past chats and this handover;
  - attach the repository with push access (standing authorization) and verify;
  - main by `git ls-remote`, with a clean full-history tree;
  - the bounded served-manifest check (the two C4 pins and the 175-path comparison);
  - discovery of tools, the Mac folders, the scoped delete capability and the browser surfaces;
  - a few-line report;
  - then **HOLD**.
- **What it does not authorise:** receiving this handover authorises no deploy, acquisition, contact, broad test run, assessment or feature. Every remaining item starts only on Chad's go.
- GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, and below.

```
Bro — new Mother Earth thread. Read in, check, report, then HOLD.

1. Read in: your memory (preferences first) and past chats; then the current governing records:
   START-HERE.md (current view), docs/WORKING-RULES.md, docs/workflow/MOTHER-EARTH-WORKFLOW.md (v1.3),
   the current handover reviews/2026-12-12-signals-handover-overview-histgate-to-next.md (Project copy
   claude/HANDOVER-CURRENT.md), docs/PROJECT-INDEX.md, STATUS.md (top entries only), and for the active
   programme docs/concepts/SIGNALS-COMPLETION-PLAN.md rev 1.59 (§1, §3, §4c, §9),
   docs/concepts/SIGNALS-CHECKLIST.md rev 156 and docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md.

2. Attach TheOneTheOnlyTheChad/mother-earth to the session with read and push access yourself, during setup
   (my standing authorization; don't ask me again), and verify it with git ls-remote and git push --dry-run,
   changing nothing remote. If the attachment is blocked, report the exact rejection and the specific step
   needed from me, without repeating the permission question.

3. Establish current state: main with git ls-remote. Main at hand-over was the overview-0d mini close-out
   commit [FULL SHA, given in the close-out reply]; explain anything newer before doing anything else. Use a clean,
   full-history clone (unshallow if needed).

4. Bounded check only: the in-force C4 pins — manifest reviews/evidence/2026-12-11-signals-c4-rc-manifest.json
   (175 paths, sha256 cc969bba…a9e) and verifier reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js
   (sha256 451f8700…ed06) — and that the served comparison is the C4 175-path one (pinned verifier unchanged on
   the live page with pins checked first, or release_manifest.mjs --check on a clean export). No broad test runs.

5. Discover and test your access before assuming anything is missing: tools and deferred tools, the Mac bridge
   (four connected folders), the browser pane (GitHub and Cloudflare signed in), the Chrome extension,
   Cloudflare, the Project (its docs are also mounted read-only at /mnt/project). My standing authorization
   covers the Mac folders and deleting within scope; delete still needs a per-session grant, so check it up
   front with a probe in the cleanup folders only (Mother Earth, Downloads) and, if refused, request ONE
   batched grant naming every folder that needs it, and record the outcome. Never probe GPT's folder or
   ~/mother-earth; clean only named scratch paths and keep /tmp/code-sign. Never empty Trash. An access failure
   is reported as an access failure, never as "missing"; look up GPT reviews at their exact paths in
   ~/Documents/ChatGPT/Mother Earth/ before calling one missing.

6. Report in a few lines: your understanding, current main, the check result, your actual access and limits.
   Then HOLD.

Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and
Cloudflare for this project, including creating, editing and deleting within the agreed scope. This does not
authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …"
line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md:
never typed, printed or pasted.

Receiving this handover does NOT authorise deploying, acquiring data, contacting anyone, running broad tests,
or starting an assessment or feature. SIGNALS C4 is released and closed out (C0, C2, C3, C4, C8, C13, C17, F1,
S12 done); the overview 0d historical-gate repair is merged and closed (merge b63ba6a, tests/tooling and records
only; signals-overview-ui 46/46, historical gates 40/0). No next item is selected. C1, C5–C7, C9–C12 and
C14–C16 each wait for my go, one at a time; C3b is optional and unselected. GPT continues in its current thread.
Carried, not to be fixed unasked: the principal-checkbox reset through the missing half-hour; the 11fcc552
commit-message slip (history not rewritten).
Raise, don't act: O7 — GitHub still serves the pre-cleanup C8 commits by SHA; a GitHub Support request is my
decision, unresolved. O8 — the two retained C13 branches (signals-c13-assessment 45bc9f0, signals-c13-ui
4ede7af) are not ancestors of main; keep or delete is my decision. ATAP: a possible follow-up only after
15 Jan 2027, on my decision, drafted to me first. NOAA GOES re-release recheck on 18 Dec.
```
