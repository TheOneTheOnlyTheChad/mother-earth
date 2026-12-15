# Mother Earth: handover after the C7 radar release and close-out (15 Dec 2026)

C7 radar (§1 Sentinel-1A beside the Landsat views) is live, verified and closed out. Of Chad's SIGNALS finish scope, only **C1 public** remains, and it is gated. **Unified Workspace is paused and preserved.** No next item is started. The next thread reads in, checks access, reports and **HOLDS**.

15 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-14-signals-handover-c6-to-next.md` (and its 14 Dec addendum), which stays in Git.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out.
- **Close-out record:** `reviews/2026-12-15-signals-closeout-c7r.md`.
- **Release record:** `reviews/2026-12-15-signals-c7r-release-record.md`; GPT post-merge review `reviews/2026-12-15-signals-c7r-post-merge-review-gpt.md` (PASS).
- **Scope decision:** `reviews/2026-12-15-signals-bounded-finish-scope-decision.md` (Chad's words verbatim in §2; merged into main at this close-out).

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit. At C7 radar his line named the served candidate, the exact RC head and main's expected head.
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
- **Process rules carried:**
  - file GPT reviews unchanged (sha256 checked against the Mac originals);
  - record Chad's Approve lines verbatim;
  - stage explicit paths only (never `git add -A` after running suites: `phase1/signals-swelldir-ui.test.cjs` rewrites `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`);
  - bounded acquisitions run as one reviewed Terminal command that Chad runs himself, saving into the private Mac source folder.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. No hub, Pi or travel work. An absent or offline OpenSky/receiver feed while he is away is **expected, not a fault** and not a repair task; raise it only if it persists after he is home.

## 2. Access (Chad, verbatim)
Standing authorization (this thread's setup):
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim; the next thread's first step):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Constraints from this thread's setup (Chad, standing):** never print secrets, probe unrelated folders, empty Trash or delete `/tmp/code-sign`; leave GPT's originals untouched; the C1 preview stays protected; Unified Workspace stays paused; cleanup preserves the paused UI work and protected previews.

**Repository attachment (standing since 11 Dec 2026):** attach `TheOneTheOnlyTheChad/mother-earth` with read and push **proactively at setup**, then verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote. Don't ask Chad again. If blocked, report the actual rejection and the specific step needed from him. Attachment authorises no production release.

**Folders and delete (standing): check up front.** Probe **only the cleanup folders** (`~/Documents/Mother Earth`, `~/Downloads`). Delete needs a per-session grant; if a probe is refused, request **one** grant naming both. Never probe GPT's folder or `~/mother-earth`. Never empty Trash. Leave `_to_delete/` for Chad.

**What this thread (C7 radar, 15 Dec) had, as a guide to what to test:**
- **Mac bridge, four connected folders** (`device_bash` mounts under `$HOME/mnt/`): `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`. Delete in the two cleanup folders worked (probe 18:24 SAST). `device_bash` is a Linux shell on UTC (`TZ=Africa/Johannesburg date` for SAST). Staging: `device_stage_files` → `/mnt/user-data/uploads/<mount>/`; commit back with `device_commit_files` from `/mnt/user-data/outputs/` (or a sent file's `file_uuid`).
- **Built-in browser pane** (preferred; signed in to GitHub): branch deletion on the GitHub branches page. The pane is narrow: collapse the sidebar and scroll the table right to reach each row's trash icon.
- **Chrome extension** (Claude in Chrome): ran the pinned verifier in a foreground tab (199/199). It masks long hex strings in tool output: compare hashes inside the page and return booleans. A long verifier run can outlast the tool's 45 s call; read the report from the page afterwards.
- **`gh`** reads Pages runs. **The proxy refuses** `git push --delete` (unexpected disconnect, 15 Dec) and API ref deletes; delete branches in the GitHub branches page.
- **claude-science, two copies:** the cloud env `prj-p-eegtnqjhrjh6-py` (Python 3.13; rasterio 1.4.4, pyproj 3.7.1, SciPy 1.15.3, scikit-image 0.25.2, Shapely 2.1.2, attrs 25.4.0, Pillow 12.3.0, NumPy 2.2.6) and the **Mac VM** copy (no network; sees `/mnt/user-data/folders/Mother Earth` read-only; same pins). A VM file reaches the container only via `copy_to_chat` then `SendUserFile` (its `file_uuid` can then be committed to the Mac). The radar working folders in both were cleared at this close-out (§6).
- **Project tool:** read, search and write.
- **Workspace network:** an allowlist; it cannot reach `*.github.io`, most data sites or `*.workers.dev`.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The C7 radar close-out records commit after `99d0fc3ea72beed5cf4c7b4c51694312a9dd77d7` (records only). The full final sha is in the close-out reply and the next STATUS entry. Recheck with `git ls-remote`. Chain after the release: `8c79c070` (release records), `bb30b622` (GPT post-merge review filed), `99d0fc3e` (merge of `signals-scope-decision` at `4a5e23f5`). |
| **Last page release** | **SIGNALS C7 radar**: merge **`99db054c4dc866264ea7fe92756d146de25e4e49`** (parents `3b0b531d` and RC head **`b786c8db0f4c7fba7ac1b3636f53fdbaf5708219`**; served candidate **`b6835f35f066fd9cd654dd9daea67bec7b38916a`**), 15 Dec 17:28 SAST, Pages #1440, on Chad's Approve line after GPT's final RC PASS. GPT post-merge review: **PASS** (11 fresh Git checks passed; live smoke). |
| **Manifest in force** | `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`: 199 paths, 32,862 B, sha256 `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7` |
| **Verifier in force** | `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`: 24,986 B, sha256 `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175` |
| Last live results | Claude, foreground Chrome, **manifest_ok true, 199/199**, 17:30:39–17:32:13 SAST 15 Dec (`reviews/evidence/2026-12-15-signals-c7r-release/live-verifier-summary.json`); focused live checks passed (4 / 2 / 3 requests; CBD −6.75 / −8.65 dB; False Bay −20.06 / −36.62 dB, VH zero share 27 %). |
| Pages after the release | #1441 (records `8c79c070`, success); every later commit is records only (0 of 199 served paths changed). |
| **Rollback** | `git revert -m 1 99db054c`, on Chad's authority; C6's manifest `8b74855d…fcb0` and verifier `7871219b…3334` then apply (192/192). |
| C7 radar caps (accepted) | module 14,809 / 15,000 B (**191 B headroom**); first use 251,988 / 275,000 B in 4; VH selection 255,000 / 268,000 B in 2; reopen 237,179 / 280,000 B in 3; VV 234,252 / 240,000 B; VH 253,062 / 260,000 B; reasons 1,762 / 1,938 B; table 1,165 B; SOURCE.json 3,550 / 6,500 B; `signals.html` +2,102 / 2,500; `sources.html` +2,221 / 2,500 |
| C7 radar private sources | Mac `_source-data/signals-sentinel1-c7r/` (14 Digital Earth Africa RTC files plus `SHA256SUMS`, `MD5SUMS`, `fetch-state.jsonl`; 414,767,976 B on disk; SHA256SUMS 14/14 OK at close-out). Never commit or publish. |
| C1 private preview (unchanged) | `504a4ded598f5e955589fada755c160e6771e060` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access; private R2. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb` (pause checkpoint), `uw-stage2d-earth-draft` `b31991b2`. Nothing merged or deployed. |
| Branches | **Nineteen**: `main`; O3's seven; O8's two C13; O9's two C1; the six Unified Workspace; `signals-scope-decision` `4a5e23f5` (now contained in main; for deletion at the next close-out). The three C7 radar branches were deleted at this close-out (O13). |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 direction and next action; §6 open items).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover, then the scope decision `reviews/2026-12-15-signals-bounded-finish-scope-decision.md`.
5. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 2.07** (§1, in-force line, §9), `docs/concepts/SIGNALS-CHECKLIST.md` **rev 204**, and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
7. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md` (repository copy on `uw-stage2d-earth`), the detailed paused-thread handover `reviews/2026-12-15-handover-paused.md` on `uw-stage2d-earth` (proofs, unfinished items, UW test setup; it was the Project's HANDOVER-CURRENT until this close-out) and the spec rev 3. Project-only text replaced at this close-out is kept in `docs/archive/project-2026-12-15/PROJECT-ONLY-TEXT.md`.
8. C7 radar detail only when needed: the release, RC and preview records; `docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md` (rev 2.3); `docs/concepts/SIGNALS-C7R-METHOD-AMENDMENT-A1.md`; the science reports `reviews/2026-12-15-signals-c7r-science-checks{,-a1}.md`; REGISTER's C7 radar entry; GPT's reviews `reviews/2026-12-15-signals-c7r*-gpt.md` and `reviews/2026-12-15-signals-c7radar-*-gpt.md`.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 5. The lean Project
Ten documents:
- `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
- SIGNALS: `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`;
- paused Unified Workspace: `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`.

The replacements made at this close-out are measured in the close-out record §6.

## 6. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; synced preserve-first at this close-out (log in `_sync-preserved/20261215T*-c7r-closeout/`).
  - `_review/`: the twelve C7 radar packets (89 files) were tidied. 29 Git-identical copies were removed. **One retained set** `_review/_retained-signals-2026-12-15-c7r/`: 60 unique files (the review renders, pointers, self-tests, assessment zips), plus `cloud-only/` (the cloud A1 fixtures run) and `mac-vm-only/` (the three Mac VM run JSONs: r1, run0, A1), with `RETAINED-LOG.txt`, `GIT-IDENTICAL-REMOVED.tsv`, `INVENTORY-BEFORE.tsv` and `CLASSIFIED.tsv`.
  - The paused Unified Workspace packets in `_review/` (`2026-12-14-unified-workspace-*`, `2026-12-15-unified-workspace-stage2c-recheck`) are untouched.
  - **PRIVATE:** `_source-data/signals-sentinel1-c7r/`, `_source-data/signals-sentinel2-c7/`, `_source-data/signals-seismic-c6/`, `_source-data/signals-seismic-c5/`, `_source-data/signals-seismic/`, `_source-data/signals-landsat/`, and the C1 sources.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched. Every C7 radar GPT file is filed unchanged on main (assessment and rechecks, downloader r1–r3, science, A1, A1 run, preview, final RC, post-merge), each with its evidence zip.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 7. Fresh-container setup and expected results
- **Setup:**
  - attach the repo, then clone (`git fetch --unshallow` if shallow; or fetch with `--depth`);
  - commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`;
  - `NODE_PATH=/opt/npm-tools/node_modules` (Playwright 1.63.0; Chromium in `/opt/pw-browsers`); add `/home/claude/spike/node_modules` after `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk` in `/home/claude/spike` for the suites that need them.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Server:** `python3 -m http.server 8899 --bind 127.0.0.1` (it can stop between turns).
- **Served comparison on a clean export** (checked at this close-out): `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-13-signals-c6-rc-manifest.json --out reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json --check` → "equal: 199 paths; added 7, changed 2, removed 0".
- **Expected results on main** (rerun only when a change touches them): `signals-s1pair-ui` **59/0**; `historical-gates.test.cjs` **66/0** (26 results, 14 gates); `signals-seismic-modes-ui` 104/0; `signals-s2pair-ui` 89/0; `signals-spectral-oli-ui` 85/0; builder `test_build_s1pair.py` 14/0 (needs the private radar inputs and the rasterio env).
- **Carried, identical on main:** `kept-ui` (live hub); suites needing pngjs, private inputs or local fonts as listed in the RC record; `signals-iono-disabled` not run by design.

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6** with IDs and sources.
- **C7 radar limits:** 191 B module headroom (any edit needs remeasuring and new pins); about 33 h after Landsat; method A1 with a residual upward bias from zero-clipping; non-positive means near the noise floor excluded; layover/shadow; relative offset only; separate frozen, clipped scales; untested phones, Safari/iPhone, VoiceOver, real bfcache (synthetic pagehide), slow networks, Pages compression.
- **C6, C7 (Sentinel-2) and C5 limits** as recorded (START-HERE §6.3).
- **SIGNALS (Chad's bounded finish, 15 Dec):**
  - **C1 public: gated** — the NOAA/NCEI answer (D4), the XRS byte-identity check **on or after 18 Dec** (raise, don't act), a public RC, GPT's final public review, Chad's public Approve line. Carried as blocked while unresolved, without holding other specs. No further SUVI downloads and no duplicate email.
  - Closed by Chad, not delivered: C16 (this amplitude product), C3b.
  - Deferred outside the programme: C9, D6, C11, C12, C14.
  - Blocked backlog: C10, C15 (a reply or access change prompts a decision, not a restart).
  - Control-centre track: V1–V4, G11, F11 (pending; evidence and release gates intact).
- **Unified Workspace (O14):** paused and preserved; unfinished items in the pause checkpoint. Resumption is Chad's.
- **Carried, not fixed:** the C4 principal-checkbox reset; the `11fcc552` commit-message slip; `kept-ui`; the swelldir screenshot write.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14; O13's small remainder (`signals-scope-decision`, now contained). O10, O11, O12 and O13's three radar branches are resolved.
  - O6 (ATAP): a follow-up only **after 15 Jan 2027**, drafted to Chad first (raise, don't act).
- **Rechecks:** the NOAA GOES XRS re-release on or after 18 Dec; Digital Earth Africa's RTC collection per REGISTER's C7 radar cadence; EarthScope's access rules before any future request; others as START-HERE §6.3.
- **Not authorised:** any new programme, acquisition, provider contact, infrastructure or UI work; Unified Workspace resumption.

## 9. Next agreed action
- **The next thread sets up access first** (Chad's paragraph in §2, verbatim):
  - discover and test the tools, the browser pane (GitHub and Cloudflare signed in) and the Chrome extension before assuming anything is missing;
  - connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access the role needs; GPT's originals stay untouched;
  - attach the repository with read and push, then verify with `ls-remote` and an up-to-date push dry run;
  - check Cloudflare access without changing anything;
  - request every genuinely missing session permission together, up front (delete for Mother Earth and Downloads only where needed); reuse existing grants; report any actual refusal precisely;
  - never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release.
- **It then reads in:** preferences, memory, past chats, START-HERE, this handover, the scope decision; main by `git ls-remote`; a bounded check of the in-force pins (the live manifest's sha256 equals `8e3d8f28…73f7`, or `--check` on a clean export).
- It then **reports** its actual access and limits in a few lines and **HOLDS** for Chad.
- **Dated items to raise, not act on:** the XRS recheck (C1 gate) on or after 18 Dec; ATAP only after 15 Jan 2027, drafted to Chad first.
- **What Chad decides next** (scope decision §5): C1's position (release when its gates clear, or carry as blocked), then the proper SIGNALS programme close-out and scoped cleanup (preserving the paused UI work and protected previews), then the next spec.
- Receiving this handover authorises no deploy, acquisition, account action, contact, broad test run, build, assessment or feature. GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
