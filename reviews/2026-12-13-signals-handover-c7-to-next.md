# Mother Earth: next-thread handover after the C7 release and close-out (13 Dec 2026). C7 Sentinel-2 is live; C6's docs-only assessment is prepared, not started. Orient, verify, report and HOLD

13 Dec 2026 · Claude. Supersedes `reviews/2026-12-12-signals-handover-c5-to-next.md`, which stays in Git.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out.
- **Close-out record:** `reviews/2026-12-13-signals-closeout-c7.md`.
- **Release record:** `reviews/2026-12-13-signals-c7-release-record.md`.
- Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit. At C7 his line named both the served candidate and the exact RC head, as GPT asked.
- **Claude** implements, tests, prepares candidates, deploys only after approval, verifies live and keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current reviewer thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:** `docs/WORKING-RULES.md` (§4 is the standing evidence principle); `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3** (practice 13: bounded cleanup), with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3.
- **Working with Chad:**
  - call him "bro" and give the bottom line first;
  - give SAST times from a real clock reading;
  - warn him before anything long;
  - tell him before downloads and whenever he's needed at the Mac;
  - name a standard or a warning only with its source.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. No hub, Pi or travel work. He was away from the Mac at this close-out, which used existing grants only.

## 2. Access (Chad, verbatim)
Standing authorization (from the opener):
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

At this close-out (Chad, 13 Dec):
> I'm away from the Mac. Use existing grants. If access genuinely needs renewing, finish everything else and record the exact pending step. No new downloads or next-item build during close-out.

**Repository attachment (standing since 11 Dec 2026):**
- The authorization covers attaching `TheOneTheOnlyTheChad/mother-earth` to the session with read and push access.
- Attach it **proactively during setup**, then verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote.
- Don't ask Chad again. If blocked, report the actual rejection (tool, error or safety-review reason) and the specific step needed from him, without repeating the question.
- Attachment authorises no production release.

**Folders and delete (standing): check up front.**
- Chad's authorization covers the connected Mac folders and deleting within the agreed scope. Delete still needs a per-session grant from the bridge.
- At setup, probe **only the cleanup folders** (`~/Documents/Mother Earth`, `~/Downloads`).
- If refused, request **one** grant naming every folder that genuinely needs it.
- Never probe GPT's folder or `~/mother-earth`. Never empty Trash.

**What this thread (C7, 12–13 Dec) had, all working at the close-out:**
- **Mac bridge,** four connected folders: `~/Documents/Mother Earth` (mounted as `Documents--Mother Earth`), `~/Documents/ChatGPT/Mother Earth` (`ChatGPT--Mother Earth`), `~/Downloads` and `~/mother-earth`.
  - The delete probe passed in both cleanup folders at 12:11 SAST 13 Dec from the session's existing grant; no new request was needed.
  - `device_bash` is a Linux shell on UTC time (use `TZ=Africa/Johannesburg date` for SAST; `stat -c`, not `stat -f`).
  - Stage and commit move files; transfer many files as one tar.
- **Built-in browser pane** (the preferred browser): signed in to GitHub. It ran the live manifest check, the pinned verifier, the focused live checks and the branch deletions.
- **Chrome extension:** connected. Chad's Chrome holds his Copernicus Data Space (CDSE) sign-in. The C7 download ran as a script Chad ran himself on the Mac.
- **`gh`** in the workspace reads Pages runs.
- **Project tool:** read, search and write.
- **claude-science** compute (cloud and Mac VM) for the C7 science checks. Source rasters never enter Git.
- **Cloudflare:** dashboard in Chad's Chrome and the Cloudflare connector. Not used for C7.

**Known limits:**
- **Branch deletion:** the proxy refuses `git push origin --delete` (403), and the API delete was refused by Claude's auto-mode safety check at C5. The working route is the GitHub branches page in the browser pane:
  - filter the branches, confirm each shows 0 ahead, then click the row's `octicon-trash` button (a DOM click works in a narrow pane);
  - prove containment first;
  - at this close-out it worked first time on Chad's explicit instruction.
- **Live verifier timing:** about 55–75 s, longer than the pane's 45 s tool window. Fetch it from the live site, check its sha256, start it without awaiting, store the report on `window`, and read it with a second call.
- **Hidden pane:** timers are throttled, so timings are indicative only.
- **Downloads:** the pane cannot save them. Use Chrome (Chad clicks Keep/Allow) or a script Chad runs. Announce every download to Chad first.
- **Workspace network:** an allowlist; it cannot reach most data sites or `*.workers.dev`.
- **Deletion in the workspace:** a safety check refuses `rm -rf` with variables; use `find … -delete`.
- **Transfers:** `device_commit_files` altered a PNG once, so transfer images inside a zip or tar.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The C7 close-out records commit(s) after `4b80284e76280d2df5a9ca8e87f8d98ba3618045` (records only; the full final sha is in the close-out reply and the next STATUS entry). Recheck with `git ls-remote`. |
| **Last page release** | **SIGNALS C7** (§1 Sentinel-2C beside Landsat 9, Cape Town, 25 Nov 2025): merge **`2dd1f03450550a9e885352e7645211c0563be88b`** of RC head **`70f025a4af63f4ecf2d06921fbd77e61c9629a78`** (served candidate `769964d8e6f54eb0f640a9afff7c1174155d101d`), 13 Dec, Pages #1423, on Chad's Approve line after GPT's final RC PASS. GPT's post-merge check: PASS for close-out. |
| Manifest in force | `reviews/evidence/2026-12-13-signals-c7-rc-manifest.json`: 187 paths, 31,221 B, sha256 `9ef3bd491a75158fc0616154556725b0316b961babb3abb8c933e4fd180a6def` |
| Verifier in force | `reviews/evidence/2026-12-13-signals-c7-rc-live-verify.js`: 23,547 B, sha256 `d39f113d28a598c3dd88699fe6eae9e3e8c175ce7168a8b20b53a064a9a6b42f` |
| Last live results | Claude, 187/187 with `manifest_ok`, 11:42:10–11:43:08 SAST 13 Dec (release). GPT independently fetched the live manifest, verifier and `signals-s2pair.js` (bytes equal); it did not run the full verifier or the browser UI. |
| Pages after the release | #1424 (release records `0f24af8d`) and the close-out records builds; records only, 0 served paths changed. |
| Rollback of C7 | `git revert -m 1 2dd1f03`, on Chad's authority (C5's `11f49599…e836` / `ecb69b0a…55c0` then apply) |
| C7 caps (accepted) | module 14,986 / 15,000 B (**14 B headroom**); first use 262,057 / 275,000 B in 4 requests; later view ≤ 252,000 B (NIR 213,461 B); same-page reopen 247,071 / 260,000 B in 3 requests; view ≤ 240,000 B (natural 237,624 B); reasons ≤ 12,000 B; table ≤ 8,000 B; `SOURCE.json` 4,792 / 6,500 B; `signals.html` +2,119 / 2,500 B; `sources.html` +1,864 / 2,500 B; §1 host module 24,996 / 30,000 B |
| C7 private sources | Mac `_source-data/signals-sentinel2-c7/`: 47 files, 206,392,794 B, including the two ESA `.SAFE` products, SHA256SUMS (OK at close-out), fetch-state and provider checksums. Never commit or publish. Claude's working copy was deleted at the close-out. |
| C1 private preview (unchanged) | `504a4ded598f5e955589fada755c160e6771e060` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access; private R2. Detail in `reviews/2026-12-12-signals-handover-c1-to-next.md` §3. |
| Branches | `main`; O3's seven; O8's two C13; O9's two C1. **Twelve in all.** The three C7 branches (`6f381b6e`, `769964d8`, `70f025a4`; each contained in main) were deleted at the close-out (O11, resolved). |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 next action; §6 open items).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover.
5. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.91** (§1, §2 C5 and C6, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` **rev 188**, and the master spec (§6).
7. **For C6, when Chad gives the go:**
   - `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md`;
   - the C5 assessment `docs/concepts/SIGNALS-C5-SECOND-STATION-ASSESSMENT.md` (rev 2.1 and the rev 2.2 note) and `SIGNALS-C5-ACQUISITION-RESULTS.md`, as the access and size precedent only;
   - REGISTER's SUR and MBAR entries;
   - GPT's post-merge check `reviews/2026-12-13-signals-c7-postmerge-check-gpt.md` (its C6 paragraph).
8. C7 detail only when needed: release record, RC record, preview and r1 records, the assessment `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` rev 2.5, REGISTER's Sentinel-2C entry, and the C7 GPT reviews `reviews/2026-12-1[23]-signals-c7-*-gpt.md`.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 5. The lean Project
Eight documents, the same set as before:
- `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
- `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.

The replacements at this close-out are measured in the close-out record §6.

## 6. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**, synced preserve-first at this close-out (log in `_sync-preserved/20261213T1016Z-c7-closeout/`).
  - `_review/`: the nine C7 packet folders and four packet zips (69 files) were tidied. 33 Git-identical files went to `_to_delete/c7-review-git-identical-2026-12-13/`. 36 unique packet files (READMEs, diffs, packet zips) are kept in `_review/_retained-signals-2026-12-13-c7/` with `RETAINED-LOG.txt`.
  - `_source-data/signals-sentinel2-c7/`, `_source-data/signals-seismic-c5/` and `_source-data/signals-seismic/` are **PRIVATE**.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched. All 19 C7 GPT files are filed unchanged on main: 10 reviews or checks (the post-merge check has no zip) and 9 evidence zips.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 7. Fresh-container setup and expected results
- **Setup:**
  - full-history clone;
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`;
  - `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths.
- **Commits:** use the author of `main`; push with `git -c push.negotiate=true push`.
- **Servers:**
  - `python3 -m http.server 8899 --bind 127.0.0.1` (it can stop between turns; check with curl);
  - `python3 phase1/serve-core-on.py` (port 8899 only) for `smoke-fixes`.
- **Expected results on main** (rerun only when a change touches them):
  - `signals-s2pair-ui` 89/0;
  - `historical-gates.test.cjs` **52/0**;
  - `signals-nav` 3,886/0; `signals-ui` 66/0; `signals-landsat-ui` as in `reviews/evidence/2026-12-13-signals-c7-rc/logs/`;
  - builder `test_build_s2pair.py` 38/0 (needs the private C7 inputs);
  - `signals-seismic-compare-ui` 91/0; `signals-seismic-ui` 80/0;
  - `smoke-fixes` 114/0.
- **Carried failures, identical on main:** `signals-spectral-oli-ui` (0d page cap against its own old base), `kept-ui` (live hub), `signals-magnetic-ui` (needs a private source file); `signals-iono-disabled` is not run, by design.
- **Served comparison on a clean export:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-12-signals-c5-rc-manifest.json --out reviews/evidence/2026-12-13-signals-c7-rc-manifest.json --check` gives "equal: 187 paths; added 9, changed 3, removed 0".

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6** with IDs and sources.
- **C7 limits:**
  - 14 B module headroom;
  - the pictures are lossy WebP q89 (Chad's P1) of 3 × 3 averages, stretched and clipped; the readout gives ESA's 20 m values;
  - D11: the northern product reads slightly darker in blue, with no brightness matching applied;
  - D12: an offset of about 4 m in tested land windows, with no shift applied;
  - the memory figures are code-derived, not measured;
  - untested: phones, Safari/iPhone, VoiceOver, real bfcache (the pagehide test was synthetic), slow networks and Pages transfer;
  - the live checks ran in a hidden pane;
  - no full GPT live run;
  - **D6 (detail view) deferred; radar (Sentinel-1) a separate later sub-step.**
- **C5 limits** are as recorded (128 B module headroom; model times, not picks; records-only association).
- **C1 public activation is gated:** the NOAA/NCEI answer (D4), the XRS byte-identity check **on or after 18 Dec**, a public RC, GPT, and Chad's line. No further SUVI downloads and no duplicate email.
- **SIGNALS remaining (each on Chad's go):**
  - C1 (public, gated), **C6 (prepared next)**, C7 radar, C9, C11, C12, C14;
  - blocked by access or an external response: C10, the C11 route, the C14 route, C15; C16 is blocked by evidence;
  - C3b is optional.
- **Carried, not fixed:** the C4 principal-checkbox reset; the `11fcc552` commit-message slip; spectral-oli 0d and kept-ui (both identical on main).
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9.
  - O6 (ATAP): a follow-up only **after 15 Jan 2027**, drafted to Chad first.
  - O10 (C5 branches) and **O11 (C7 branches)** are resolved.
- **Rechecks:**
  - the NOAA GOES XRS re-release, on or after 18 Dec;
  - EarthScope's 15 Dec change (for C6's selected route);
  - the §6 EarthScope bytes, yearly;
  - others as START-HERE §6.3.
- **Not authorised:** Unified Workspace (GPT's note).

## 9. Next agreed action
- **The next thread orients:**
  - preferences, memory, past chats, this handover;
  - the repository attached with push, and verified;
  - main by `git ls-remote`;
  - a bounded check of the C7 served manifest;
  - access discovery, including the scoped delete probe.
- It then **reports** in a few lines and **HOLDS**.
- **Prepared next item: C6's docs-only assessment** (Chad, 13 Dec; GPT's post-merge check recommends the same). It starts **only on Chad's go**. The plan's §C6 frames it:
  - event, station and window;
  - published mode identifications, cited to a table;
  - processing, with the window stated;
  - data access, terms and authentication: **assess EarthScope's 15 Dec change for the selected route, and do not assume C5's anonymous access persists**;
  - exact acquisition sizes and ceilings, and product budgets;
  - no prediction claims.
- Receiving this handover authorises no deploy, acquisition, account action, contact, broad test run, build, assessment or feature. GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
