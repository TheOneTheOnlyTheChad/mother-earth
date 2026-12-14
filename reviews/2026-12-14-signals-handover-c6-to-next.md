# Mother Earth: handover after the C6 release, verification and close-out (14 Dec 2026)

> **Addendum, 14 Dec 2026, 06:48 SAST (after hand-over; records only).** Chad changed direction in the next thread: **Unified Workspace & Usability** is the selected programme (spec rev 3, `docs/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`), proposal stage only. The C7 radar assessment named as "prepared next" in §9 below is **paused and superseded as the next action**; the rest of the SIGNALS remainder is paused and tracked, not complete. Record: `reviews/2026-12-14-unified-workspace-programme-selection.md`. The body of this handover is unchanged.


C6 (§6 Earth's normal modes) is live and verified. The C7 radar (Sentinel-1) docs-only assessment is prepared but not started. The next thread orients, verifies, reports and HOLDS.

14 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-13-signals-handover-c7-to-next.md`, which stays in Git.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out.
- **Close-out record:** `reviews/2026-12-14-signals-closeout-c6.md`.
- **Release record:** `reviews/2026-12-13-signals-c6-release-record.md`.

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit. At C6 his line named the served candidate and the exact RC head.
- **Claude** implements, tests and prepares candidates. Claude deploys only after approval, verifies live and keeps the records.
- **GPT** reviews independently from `~/Documents/ChatGPT/Mother Earth/` and continues in its current reviewer thread. Its suggested approval lines are never Chad's approval.
- **Rules and process:**
  - `docs/WORKING-RULES.md` (§4 is the standing evidence principle);
  - `docs/workflow/MOTHER-EARTH-WORKFLOW.md` **v1.3** (practice 13: bounded cleanup), with `THREAD-CLOSEOUT-TEMPLATE.md` and `THREAD-OPENER-TEMPLATE.md` v1.3.
- **Working with Chad:**
  - call him "bro" and give the bottom line first;
  - give SAST times from a real clock reading;
  - warn him before anything long, and tell him before any download and whenever he's needed at the Mac;
  - name a standard or a warning only with its source.
- **Process rules carried from C6:**
  - file GPT reviews unchanged (sha256 checked);
  - record Chad's Approve lines verbatim;
  - stage explicit paths only (never `git add -A` after running suites: the swelldir suite rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`).
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. No hub, Pi or travel work.

## 2. Access (Chad, verbatim)
Standing authorization (from the opener):
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim; the next thread's first step):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Repository attachment (standing since 11 Dec 2026):**
- The authorization covers attaching `TheOneTheOnlyTheChad/mother-earth` with read and push access.
- Attach it **proactively at setup**, then verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote.
- Don't ask Chad again. If blocked, report the actual rejection and the specific step needed from him.
- Attachment authorises no production release.

**Folders and delete (standing): check up front.**
- Probe **only the cleanup folders** (`~/Documents/Mother Earth`, `~/Downloads`).
- Delete needs a per-session grant. If the probe is refused, request **one** grant naming both folders.
- Never probe GPT's folder or `~/mother-earth`. Never empty Trash. Leave `_to_delete/` for Chad.

**What this thread (C6, 13–14 Dec) had:**
- **Mac bridge, four connected folders:**
  - `~/Documents/Mother Earth` (`Documents--Mother Earth`);
  - `~/Documents/ChatGPT/Mother Earth` (`ChatGPT--Mother Earth`);
  - `~/Downloads`;
  - `~/mother-earth`.

  The delete probes were refused at first on 14 Dec. One batched grant for both cleanup folders was given at 05:33 SAST, and the probes passed. `device_bash` is a Linux shell on UTC (use `TZ=Africa/Johannesburg date` for SAST, and `stat -c`).
- **Built-in browser pane** (preferred; signed in to GitHub): live manifest checks, focused live checks and branch deletion. **Limit:** the three verifier runs in the *hidden* pane on 13 Dec gave 175–176/192, with empty bodies on changing sets of unchanged files. Use **foreground Chrome** for the pinned verifier.
- **Chrome extension:** connected. It ran the clean 192/192 verifier receipt on 14 Dec. It masks long hex strings in tool output, so read full reports as page text, with hashes split, and verify by a hash computed in the page.
- **`gh`** reads Pages runs. **The proxy refuses** `git push --delete` and API ref deletes (403). Delete branches on the GitHub branches page in the pane: set the viewport to 1400 px wide, then click each row's trash icon.
- **claude-science** cloud env `c6-obspy.0d15a4519f9a` (Python 3.13.18, ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1), used for the C6 builder. The C6 private copies in its cache were removed at the close-out.
- **Project tool:** read, search and write.
- **Workspace network:** an allowlist. It cannot reach `*.github.io`, most data sites or `*.workers.dev`.

## 3. State and in-force evidence
| | |
|---|---|
| Main | The C6 close-out records commit(s) after `77e866e697d80fc775537b1e730acbd9776cc7b8` (records only). The full final sha is in the close-out reply and the next STATUS entry. Recheck with `git ls-remote`. |
| **Last page release** | **SIGNALS C6** (§6 Earth's normal modes after Tohoku 2011, II.SUR.00.LHZ): merge **`bf914a9122a17410026fe74e795a82cbe5584553`** (parents `7c155719` and RC head **`0767ffc55f4c751590d4482a133302a15d2f71c2`**; served candidate `12b9297a484f486ce7d01ab8354c706a2513d5c1`), 13 Dec, Pages #1428, on Chad's Approve line after GPT's final RC PASS. GPT post-merge check: PASS. |
| Manifest in force | `reviews/evidence/2026-12-13-signals-c6-rc-manifest.json`: 192 paths, 31,825 B, sha256 `8b74855dfe0d0dee710f9db7c588792db065510da60c6d7ebe807b9f1a23fcb0`. Its narrative `note` still describes C7 (GPT, non-blocking; not rewritten). |
| Verifier in force | `reviews/evidence/2026-12-13-signals-c6-rc-live-verify.js`: 24,211 B, sha256 `7871219be381a5cde340fe97724785f92ac91f94fe4fbad9d48536de45b03334` |
| Last live results | **Claude, foreground Chrome, 192/192 with manifest_ok, 05:23:00–05:24:02 SAST 14 Dec.** Complete receipt `reviews/evidence/2026-12-13-signals-c6-release/c6-live-verifier-chrome-2026-12-14.json` (`9a929447…f704`). **GPT, direct-network Node, 192/192**, 05:15:45–05:16:43 SAST. History: three hidden-pane runs on 13 Dec at 175–176/192. |
| Pages after the release | #1429 (records `0ed28217`, success); later records builds are records only, with 0 served paths changed. |
| Rollback of C6 | `git revert -m 1 bf914a9`, on Chad's authority (C7's `9ef3bd49…6def` / `d39f113d…b42f` then apply). |
| C6 caps (accepted) | module 15,879 / 16,000 B (**121 B headroom**); first use 42,447 / 45,000 B in 4 requests; reopen 3 data requests (26,568 B); spectra 14,656 / 15,000; envelope 5,760 / 7,000; JSON 6,152 / 6,500; SOURCE.json 3,473 / 3,500; `signals.html` +2,467 / 2,500; `sources.html` +2,339 / 3,000; audio 0 |
| C6 private sources | Mac `_source-data/signals-seismic-c6/` (33 files: 16 originals, `SHA256SUMS`, `fetch-state.jsonl`, `boundary-repair/` with 10 repairs, assemblies, `assembly-report.json`, journal; SHA256SUMS OK 16/16 and 10/10 at close-out). Float64 spectra in `_review/_retained-signals-2026-12-14-c6/signals-c6-real-run/spectra/`. Paper `research/signals-c6/Ding-Shen-2013-…pdf` (`591af45f…`). Never commit or publish. |
| C1 private preview (unchanged) | `504a4ded598f5e955589fada755c160e6771e060` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access; private R2. |
| Branches | `main`; O3's seven; O8's two C13 branches; O9's two C1 branches. **Twelve in all.** The three C6 branches were deleted at the close-out (O12, resolved). |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 next action; §6 open items).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover.
5. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 2.04** (§1, §2 C7, §3, §4c, §9), `docs/concepts/SIGNALS-CHECKLIST.md` **rev 201**, and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
7. **For the C7 radar assessment, when Chad gives the go:**
   - master spec §1 (Electromagnetic bands): "Explain what is reflected, emitted or actively transmitted"; "Microwave/radar can be deferred without blocking the first comparison"; acceptance asks for accurate band labels, registered extent, explicit date differences, preserved masks, appropriate units and honest handling of unavailable bands;
   - plan §C7 (radar "as a separate later sub-step"; Copernicus free licence; access route and any account verified at assessment) and §9;
   - the C7 Sentinel-2 assessment `docs/concepts/SIGNALS-C7-SENTINEL2-PAIRING-ASSESSMENT.md` rev 2.5, as the route, account and size precedent only: the CDSE account exists, and D6 stays deferred;
   - REGISTER's Landsat 9 and Sentinel-2C entries;
   - the §1 release records (`reviews/2026-12-03-signals-landsat-release-record.md`, `reviews/2026-12-13-signals-c7-release-record.md`).
8. C6 detail only when needed: the release record, RC record, preview record, the assessment `docs/concepts/SIGNALS-C6-NORMAL-MODES-ASSESSMENT.md` rev 2.1, REGISTER's C6 entry, and GPT's C6 reviews `reviews/2026-12-1[34]-signals-c6-*-gpt.md`.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 5. The lean Project
Eight documents, the same set:
- `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
- `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.

The replacements made at this close-out are measured in the close-out record §6.

## 6. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**. It was synced preserve-first at this close-out (log in `_sync-preserved/20261214T*-c6-closeout/`).
  - `_review/`: the ten C6 packets (152 files) were tidied. 133 Git-identical copies were removed. 19 unique files and the cloud-cache `c6-controls.json` are kept in `_review/_retained-signals-2026-12-14-c6/`, with `RETAINED-LOG.txt`, `GIT-IDENTICAL-REMOVED.tsv`, `INVENTORY-BEFORE.tsv` and `CLASSIFIED.tsv`.
  - **PRIVATE:** `_source-data/signals-seismic-c6/`, `_source-data/signals-sentinel2-c7/`, `_source-data/signals-seismic-c5/` and `_source-data/signals-seismic/`.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched. Every C6 GPT file is filed unchanged on main:
  - assessment, acquisition/boundary, boundary downloader, r2 recheck, repair result, processing r1, real-run, spectra recheck, preview, final RC and post-merge;
  - each with its evidence zip.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 7. Fresh-container setup and expected results
- **Setup:**
  - full-history clone;
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`;
  - in `/home/claude/spike`: `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths.
- **Commits:** use the author of `main`. Stage explicit paths.
- **Server:** `python3 -m http.server 8899 --bind 127.0.0.1`. It can stop between turns.
- **Expected results on main** (rerun only when a change touches them):
  - `signals-seismic-modes-ui` 104/0;
  - `historical-gates.test.cjs` **60/0** (23 historical results);
  - `signals-seismic-compare-ui` 91/0; `signals-spectral-oli-ui` 85/0; `signals-s2pair-ui` 89/0;
  - `signals-seismic-ui` 80/0; `signals-nav` 3,886/0; `signals-ui` 66/0;
  - builder `test_build_seismic_modes.py` 17/0 (needs the private C6 inputs and the ObsPy env).
- **Carried, identical on main:** `kept-ui` (live hub); `signals-magnetic-ui` (needs a private file); `signals-iono-disabled` is not run, by design.
- **Served comparison on a clean export:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-13-signals-c7-rc-manifest.json --out reviews/evidence/2026-12-13-signals-c6-rc-manifest.json --check` gives "equal: 192 paths; added 5, changed 2, removed 0".

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6** with IDs and sources.
- **C6 limits:**
  - 121 B module headroom;
  - one station, window and channel;
  - a pass is consistency, not identification or significance; a fail is not absence;
  - the background week is not quiet; an in-window M6.5 aftershock;
  - the envelope is filtered and edge-tapered;
  - float32 spectra;
  - page wording lives in the pinned JSON;
  - the manifest note text is inherited from C7;
  - the hidden-pane verifier failures' cause is not established;
  - untested: phones, Safari/iPhone, VoiceOver, real bfcache, slow networks, Pages transfer;
  - the swelldir suite's screenshot write is test debt.
- **C7 limits** as recorded (14 B module headroom, q89, D11, D12). **D6 deferred.**
- **C5 limits** as recorded.
- **C1 public activation is gated:** the NOAA/NCEI answer (D4), the XRS byte-identity check **on or after 18 Dec** (raise, don't act), a public RC, GPT, and Chad's line. No further SUVI downloads and no duplicate email.
- **SIGNALS remaining (each on Chad's go):**
  - C1 (public, gated), **C7 radar (prepared next)**, C9, C11, C12, C14;
  - blocked by access or an external response: C10, the C11 route (Xeno-canto), the C14 route (MALS), C15; C16 is blocked by evidence;
  - C3b is optional; D6 is deferred.
- **Carried, not fixed:** the C4 principal-checkbox reset; the `11fcc552` commit-message slip; `kept-ui`.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9.
  - O6 (ATAP): a follow-up only **after 15 Jan 2027**, drafted to Chad first (raise, don't act).
  - O10, O11 and **O12 (C6 branches)** are resolved.
- **Rechecks:**
  - the NOAA GOES XRS re-release, on or after 18 Dec;
  - EarthScope's access rules before any future request (anonymous downloads limited after 15 Dec);
  - the §6 EarthScope bytes yearly (SUR BHZ, MBAR, SUR LHZ);
  - others as START-HERE §6.3.
- **Not authorised:** Unified Workspace (parked).

## 9. Next agreed action
- **The next thread sets up access first** (Chad's paragraph in §2, verbatim):
  - discover and test the tools, the browser pane (GitHub and Cloudflare signed in) and the Chrome extension before assuming anything is missing;
  - connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access the role needs; GPT's originals stay untouched;
  - attach the repository with read and push, then verify with `ls-remote` and an up-to-date push dry run;
  - check Cloudflare access without changing anything;
  - request every genuinely missing session permission together, up front, including delete for Mother Earth and Downloads where needed; reuse existing grants; report any actual refusal precisely;
  - never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release.
- **It then orients:**
  - preferences, memory, past chats, this handover;
  - main by `git ls-remote`;
  - a bounded check of the C6 served comparison (the pinned verifier in foreground Chrome, or `--check` on a clean export).
- It then **reports** its actual access and limits in a few lines and **HOLDS** for Chad's separate go.
- **Prepared next item: the C7 radar (Sentinel-1) docs-only assessment** (Chad, 14 Dec). It starts **only on Chad's go**. Its scope, from the master spec §1 and plan §C7:
  - the same Cape Town area and, as near as available, the same period;
  - an actively transmitted microwave view, explained as such;
  - product choice (for example GRD backscatter, VV/VH), with acquisition time and the explicit difference from Landsat 9 and Sentinel-2C;
  - registered extent; honest units, polarisation and band labels; masks kept;
  - access route and any account (the CDSE account exists; Planetary Computer or others to compare), terms and credit;
  - exact sizes, ceilings and product budgets;
  - owner decisions;
  - no acquisition without Chad's separate go.

  Sentinel-2 is complete; D6 (detail view) stays deferred.
- Receiving this handover authorises no deploy, acquisition, account action, contact, broad test run, build, assessment or feature. GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
