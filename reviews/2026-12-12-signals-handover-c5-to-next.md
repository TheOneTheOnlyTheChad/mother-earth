# Mother Earth: next-thread handover after the C5 release and close-out (12 Dec 2026). C5 is live; no next item selected. Orient, report and HOLD

12 Dec 2026 · Claude. Supersedes `reviews/2026-12-12-signals-handover-c1-to-next.md` (stays in Git). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Close-out record: `reviews/2026-12-12-signals-closeout-c5.md`. Release record: `reviews/2026-12-12-signals-c5-release-record.md`. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.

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
- **In the C1 thread (12 Dec):** the four folders were connected from the overview-0d grant; at the close-out the delete probe passed in both cleanup folders (13:42 SAST), so no new request was needed. Chrome extension (Chad's signed-in Chrome) and the browser pane (signed out of the preview, used for the signed-out checks) both worked. The workspace cannot reach `*.workers.dev` (allowlist), so preview checks go through a browser.
- **In the overview-0d thread (12 Dec):** no Mac folder was connected at the start. One batched request for the four folders was granted. The delete probe was refused in both cleanup folders, and one batched delete grant for Mother Earth and Downloads was approved. `gh` in the workspace had an invalid token, but public reads such as Pages run lists still worked. The GitHub and Cloudflare pane tabs were signed in. The Chrome extension was connected.

**Surfaces used (C4 and C1 threads):**
- **Mac bridge,** four connected folders (`~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads`, `~/mother-earth`):
  - `device_bash` is a Linux shell on UTC time; use `stat -c`, not `stat -f`;
  - stage and commit transfer, and folder and delete requests.
- **Built-in browser pane** (preferred; signed in to GitHub and Cloudflare).
- **Chrome extension:** used for two downloads, where Chad clicked Keep/Allow; also needed for AMS journal pages, which refused the pane.
- **Project tool:** the documents are also mounted read-only at `/mnt/project` as `claude_<path>` with underscores.
- **`gh`** for Pages run status.
- **Cloudflare:** the dashboard in Chad's Chrome (Workers, R2, Zero Trust) and the Cloudflare MCP connector (Worker code read-back, R2 bucket listing). Zero Trust Free was activated by Chad himself (payment-authorisation tick is his).
- **claude-science kernel** (astropy) for FITS work; FITS and derived images never enter Git.

**In the C5 thread (12 Dec):** the four folders stayed connected; the delete probe passed in both cleanup folders at the close-out (20:18 SAST), no new request. Chrome extension used for the three EarthScope requests (Chad clicked Allow for the batched saves); browser pane for live checks; claude-science cloud kernel for ObsPy (not installable in the Mac VM). `gh` reads Pages runs.

**Known limits:**
- **Branch deletion:** the proxy refuses `git push origin --delete` (403). In the C5 close-out the GitHub API delete (`gh api -X DELETE …/git/refs/heads/…`) was **refused by Claude's auto-mode safety check** and not retried another way. Earlier threads deleted in the pane's GitHub branches page (filter, confirm 0 ahead, the `octicon-trash` button; a DOM click works in a narrow pane); whether that route is allowed now is Chad's call (START-HERE O10).
- **Live verifier timing:** it takes about 54–75 s, longer than the pane's 45 s tool window. Fetch it from the live site, check its sha256, start it without awaiting, store the report on `window`, and read it with a second call (an awaited first attempt times out and its result is lost).
- **Raw reports:** to preserve one, rebuild it in the workspace from the header values and the manifest, then prove byte-identity by size and sha256 against `JSON.stringify(report, null, 2)` on the page.
- **Transfers:** `device_commit_files` altered a PNG once; transfer images inside a zip.
- **Downloads:** the browser pane cannot save them, so use Chrome (Chad clicks Keep/Allow). Announce every download to Chad first. The workspace shell cannot download from most sites.
- **Hub:** a fetch from a github.io page fails (CORS); read the hub root by navigating to it.
- **Deletion in the workspace:** a safety check refuses `rm -rf` with variables; use `find … -delete`.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The C5 close-out records commit(s) after `3d4ceba6306e387cdaa2f8f490b38720306edac8` (records only; the full sha is in the close-out reply and the next STATUS entry). Recheck with `git ls-remote`. |
| **Last page release** | **SIGNALS C5** (§6 second station): merge **`d3f35f3af32f8e52f68412968178f11ba32b3054`** of RC head **`f09ecfd83e7e07cd310ada4dd268d50b183fdc49`** (served candidate `f5aa961a01b4aac670b7c5eb7868acfd98cccd83`), 12 Dec, Pages #1417, on Chad's Approve line after GPT's final RC PASS. |
| Manifest in force | `reviews/evidence/2026-12-12-signals-c5-rc-manifest.json`: 178 paths, 29,672 B, sha256 `11f4959989e65a6e423688a82748d6fa3cc63ee27b1939abd91c42457820e836` |
| Verifier in force | `reviews/evidence/2026-12-12-signals-c5-rc-live-verify.js`: 22,529 B, sha256 `ecb69b0a034c1a738ded646505882bf5a9c789eb8d398b4c2d30b65fcc6955c0` |
| Last live results | Claude, 178/178 with `manifest_ok`: release 20:14:35–20:15:49 SAST 12 Dec, and the close-out run (close-out §1). |
| Rollback of C5 | `git revert -m 1 d3f35f3`, on Chad's authority (C4's `cc969bba…a9e` / `451f8700…ed06` then apply) |
| C5 caps (accepted) | module 17,872 / 18,000 B (**128 B headroom**); first use 77,073 / 78,800 B in 4 requests; reopen 3 data requests (59,201 B); one absolute 20 s deadline; `signals.html` +2,178 / 2,500 B; `sources.html` +2,187 / 4,000 B; `SOURCE.json` +3,715 / 4,000 B |
| C5 private sources | Mac `_source-data/signals-seismic-c5/` (MBAR mseed `aa8017fa…54a2`, StationXML `6342870b…f5d1`, repeat, SHA256SUMS, fetch-log, CHECKPOINTS). Never commit or publish. |
| C1 private preview (unchanged) | `504a4ded598f5e955589fada755c160e6771e060` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access; private R2. Detail in `reviews/2026-12-12-signals-handover-c1-to-next.md` §3. |
| Branches | `main`; O3's seven; O8 two C13; O9 two C1; **O10 three C5** (`signals-c5-assessment` `ac1e1dee`, `signals-c5-build` `f5aa961a`, `signals-c5-rc` `f09ecfd8`: ancestors of main, 0 commits outside; deletion blocked, Chad's to clear). Fifteen in all. |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (§2 live state; §5 next action; §6 open items incl. O10).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover.
5. `docs/PROJECT-INDEX.md`; `STATUS.md` top entries.
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.78** (§1, §2, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` **rev 175**, the master spec.
7. C5 detail only when needed: release record, RC record, preview and r1 records, `docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md` (rev 2.1 + rev 2.2 note), `SIGNALS-C5-ACQUISITION-RESULTS.md`, REGISTER's MBAR entry, and the C5 GPT reviews `reviews/2026-12-12-signals-c5-*-gpt.md`.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 5. The lean Project
8 documents, unchanged set: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`. Replacements at this close-out are measured in the close-out record §6.

## 6. Folders
- **Repo** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**, synced preserve-first at this close-out.
  - `_review/`: the five C5 packet folders cleaned: 16 Git-identical copies deleted; 4 unique packet zips kept in `_review/_retained-signals-2026-12-12-c5/` with `RETAINED-LOG.txt`.
  - `_source-data/signals-seismic-c5/` and `_source-data/signals-seismic/` are **PRIVATE**.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched; all C5 reviews filed unchanged on main.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 7. Fresh-container setup and expected results
- **Setup:** full-history clone; `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths.
- **Commits:** author of `main`; push with `git -c push.negotiate=true push`.
- **Servers:** `python3 -m http.server 8899 --bind 127.0.0.1` (it can stop between turns; check with curl); `python3 phase1/serve-core-on.py` (port 8899 only) for `smoke-fixes`.
- **Expected results on main** (rerun only when a change touches them): `signals-seismic-compare-ui` 91/0 (28 breaks each fail); `signals-seismic-ui` 80/0; `signals-seismic-targeted` 53/0; `historical-gates.test.cjs` **44/0**; `signals-swelldir-ui` 82/0 (0g/0j historical); `signals-overview-ui` 46/46; `signals-ui` 66/0; `signals-nav` 3,886/0; `smoke-fixes` 114/0; `signals-bandplan-ui` 80/0; builder `test_build_seismic_compare.py` 24/0 and `test_build_seismic.py` 23/0 (need `SIGNALS_SEISMIC_SRC` with the private inputs, ObsPy 1.5.2). **Carried failures, identical on main:** `signals-spectral-oli-ui` 84/1 (0d page cap against its own old base), `kept-ui` 18/3 (live hub), `signals-magnetic-ui` (needs a private source file), `signals-iono-disabled` not run by design.
- **Served comparison on a clean export:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-11-signals-c4-rc-manifest.json --out reviews/evidence/2026-12-12-signals-c5-rc-manifest.json --check` gives "equal: 178 paths; added 3, changed 3, removed 0".

## 8. Exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **C5 limits:** 128 B module headroom; predictions are model times, not picks; association records only; no two-station location; absolute UTC accuracy not established; aftershock overlap from about 01:34 at Mbarara; no evidence of clipping against an assumed 24-bit word; phones, Safari/iPhone, VoiceOver, real bfcache, slow networks and Pages transfer untested; no GPT live run.
- **C1 public activation gated** (NOAA/NCEI answer D4; XRS byte-identity check at or after 18 Dec; public RC; GPT; Chad's line). No further SUVI downloads, no duplicate email.
- **SIGNALS remaining (each on Chad's go):** C1 (public, gated), C6, C7, C9, C11, C12, C14 (C10, C11-route, C14-route, C15 blocked by access or external response; C16 by evidence); C3b optional. **GPT recommends C7 next** (Sentinel-2 first, radar separately later; docs-only assessment), C6 as the alternative.
- **Carried, not fixed:** C4 principal-checkbox reset; `11fcc552` commit-message slip; spectral-oli 0d and kept-ui (identical on main).
- **Owner decisions:** O1, O2, O3, O5, O6 (ATAP follow-up only after 15 Jan 2027, drafted to Chad first), O7, O8, O9, **O10 (three C5 branches)**.
- **Rechecks:** NOAA GOES XRS re-release on or after 18 Dec; EarthScope §6 bytes yearly; others as START-HERE §6.3.

## 9. Next agreed action
- **The next thread orients** (preferences, memory, past chats, this handover; repository attached with push and verified; main by `git ls-remote`; bounded C5 served-manifest check; access discovery incl. scoped delete probe), reports in a few lines, then **HOLDS**.
- **No next item is selected.** GPT's recommendation is C7 (docs-only assessment), C6 the alternative. Either starts only on Chad's go.
- Receiving this handover authorises no deploy, acquisition, contact, broad test run, assessment or feature. GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
