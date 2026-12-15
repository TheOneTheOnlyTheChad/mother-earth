# Mother Earth: handover after the SIGNALS completion programme close-out (15 Dec 2026)

**The SIGNALS completion programme is closed out.** C7 radar is delivered (released 15 Dec). **C1 public is carried as blocked**: its protected private preview and every public-release gate are unchanged, and it returns as a separate release decision when its gates clear, holding up no other spec. **Unified Workspace is paused and preserved.** Nothing is started. **Chad selects the next spec.** The next thread reads in, checks access, reports and **HOLDS**.

15 Dec 2026 · Claude. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.
- **Supersedes** `reviews/2026-12-15-signals-handover-c7r-to-next.md`, which stays in Git.
- **Project copy:** `claude/HANDOVER-CURRENT.md`, replaced in place at each close-out.
- **Close-out record:** `reviews/2026-12-15-signals-completion-programme-closeout.md` (Chad's instruction verbatim; final status of every item).
- **Scope decision:** `reviews/2026-12-15-signals-bounded-finish-scope-decision.md` (Chad's words verbatim in §2).

## 1. Roles and how Chad works
- **Chad** owns scope and approves production with his own "Approve: …" line naming the exact candidate commit.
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
Standing authorization:
> Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.

Earlier wording, still standing (C4 thread, 11 Dec):
> hey bro starting a new thread for mother earth, you have explicit permission from me for github, cloudflare, any documents and folders you need on the mac and in the project files, this macbook is purely for mother earth there is nothing you cannot access on it, send approvals up front and then orientate and we can carry on

**Access setup first (Chad, 14 Dec, verbatim; the next thread's first step):**
> Access setup first: GitHub and Cloudflare will be open and signed in in your browser pane. Discover and test your available tools, browser pane and Chrome extension before assuming access is missing. Connect `~/Documents/Mother Earth`, `~/Documents/ChatGPT/Mother Earth`, `~/Downloads` and `~/mother-earth` with the read/write access needed for your role; leave GPT’s originals untouched. Proactively attach `TheOneTheOnlyTheChad/mother-earth` with read and push access, then verify with `ls-remote` and an up-to-date push dry run. Check Cloudflare access without changing anything. Request all genuinely missing session permissions together up front, including delete permission for Mother Earth and Downloads where needed. Reuse existing grants; report any actual refusal precisely. Never print secrets, probe unrelated folders or empty Trash. Access setup authorises no production release. Finish orientation, report your actual access and limits, then HOLD.

**Constraints (Chad, standing):** never print secrets, probe unrelated folders, empty Trash or delete `/tmp/code-sign`; leave GPT's originals untouched; the C1 preview stays protected; Unified Workspace stays paused; cleanup preserves the paused UI work and protected previews.

**Repository attachment (standing since 11 Dec 2026):** attach `TheOneTheOnlyTheChad/mother-earth` with read and push **proactively at setup**, then verify with `git ls-remote` and `git push --dry-run` (up to date), changing nothing remote. Don't ask Chad again. If blocked, report the actual rejection and the specific step needed from him. Attachment authorises no production release.

**Folders and delete (standing): check up front.** Probe **only the cleanup folders** (`~/Documents/Mother Earth`, `~/Downloads`). Delete needs a per-session grant; if a probe is refused, request **one** grant naming both. Never probe GPT's folder or `~/mother-earth`. Never empty Trash. Leave `_to_delete/` for Chad.

**What this thread (15 Dec, evening) had, as a guide to what to test:**
- **Mac bridge:** no folders were connected at the start; one `device_request_folder_access` naming the four folders was granted at once. `device_bash` mounts them under `$HOME/mnt/` as `Documents--Mother Earth`, `ChatGPT--Mother Earth`, `Downloads`, `mother-earth`. Delete was refused until one `device_request_delete_permission` naming Mother Earth and Downloads was granted. `device_bash` is a Linux shell on UTC (`TZ=Africa/Johannesburg date` for SAST). Staging: `device_stage_files` → `/mnt/user-data/uploads/<mount>/`; commit back with `device_commit_files` from `/mnt/user-data/outputs/`.
- **Built-in browser pane** (preferred; tabs open and signed in to GitHub and Cloudflare). Branch deletion on the GitHub branches page: search the branch, `scroll_to` the "Delete branch" ref, then scroll the table right at the row to reach the trash icon. (Clicking near the top-left opened the branch-views drawer; Escape closes it.)
- **Chrome extension** (Claude in Chrome): connected (one browser). It masks long hex strings in tool output: compare hashes inside the page and return booleans.
- **Cloudflare connector** (`workers_list`, read-only): works; it reports itself deprecated in favour of Cloudflare's API connector.
- **`gh`** reads Pages runs. **The proxy refuses** `git push --delete` and API ref deletes; delete branches in the GitHub branches page.
- **claude-science** (cloud env and the Mac VM copy) as in the previous handover; not used this thread.
- **Project tool:** read, search and write.
- **Workspace network:** an allowlist; it cannot reach `*.github.io`, most data sites or `*.workers.dev`.

## 3. State and in-force evidence (current pins)
| | |
|---|---|
| Main | The programme close-out records commits after `7ff08e3bfd855da18ec379c47d5c2e8b6218f406` (records only). The full final sha is in the close-out reply and the next STATUS entry. Recheck with `git ls-remote`. |
| **Last page release** | **SIGNALS C7 radar**: merge **`99db054c4dc866264ea7fe92756d146de25e4e49`** (RC head `b786c8db`; served candidate `b6835f35`), 15 Dec 17:28 SAST, Pages #1440, on Chad's Approve line after GPT's final RC PASS. GPT post-merge review PASS. |
| **Manifest in force** | `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`: 199 paths, 32,862 B, sha256 `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7` (re-hashed at this close-out; `--check` on a clean export of `7ff08e3b`: equal 199) |
| **Verifier in force** | `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`: 24,986 B, sha256 `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175` |
| Last live results | Claude, foreground Chrome, **manifest_ok true, 199/199**, 17:30:39–17:32:13 SAST 15 Dec. Every later commit is records only (0 of 199 served paths changed). |
| **Rollback** | `git revert -m 1 99db054c`, on Chad's authority; C6's manifest `8b74855d…fcb0` and verifier `7871219b…3334` then apply (192/192). |
| C7 radar caps (accepted) | module 14,809 / 15,000 B (**191 B headroom**); first use 251,988 / 275,000 B in 4; VH 255,000 / 268,000 B in 2; reopen 237,179 / 280,000 B in 3; full list START-HERE §6.3 |
| **C1 (carried as blocked)** | Protected private preview `504a4ded598f5e955589fada755c160e6771e060` on `signals-c1-build` (records head `b1201089`); Worker `mother-earth-c1-preview` `89de899b` behind Cloudflare Access; private R2. **Unchanged.** Gates: NOAA/NCEI answer (D4); XRS byte-identity check on or after 18 Dec; public RC; GPT final public review; Chad's public Approve line. |
| Unified Workspace (paused) | `unified-workspace-proposal` `b0b73a45`, `uw-stage2a-proof` `8108fe39`, `uw-stage2b-moon` `739f456c`, `uw-stage2c-animals` `6db20a99`, `uw-stage2d-earth` `38a7abeb` (pause checkpoint), `uw-stage2d-earth-draft` `b31991b2`. Nothing merged or deployed. |
| Branches | **Eighteen**: `main`; O3's seven; O8's two C13; O9's two C1; the six Unified Workspace. `signals-scope-decision` deleted at this close-out after containment (O13 resolved). |
| Hub | 0.6.25, untouched |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file and past chats.
2. `START-HERE.md` (§2 live state; §5 direction and next action; §6 open items).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover, then the close-out `reviews/2026-12-15-signals-completion-programme-closeout.md` and the scope decision.
5. `docs/PROJECT-INDEX.md`; the top entries of `STATUS.md`.
6. SIGNALS reference: `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 2.08** (§9), `docs/concepts/SIGNALS-CHECKLIST.md` **rev 205**, master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
7. Paused Unified Workspace, to orient only: `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md` (repository copy on `uw-stage2d-earth`), `reviews/2026-12-15-handover-paused.md` on `uw-stage2d-earth`, and the spec rev 3.
8. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 5. The lean Project
Ten documents:
- `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`;
- SIGNALS (reference; programme closed out, C1 blocked): `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`;
- paused Unified Workspace: `claude/concepts/MOTHER-EARTH-UNIFIED-WORKSPACE-SPEC-REV3-2026-12-14.md`, `claude/UW-PAUSE-CHECKPOINT-2026-12-15.md`.

When Chad selects the next spec, its governing documents join the Project and the SIGNALS plan, checklist and spec may be retired from it (they stay in Git).

## 6. Folders
- **Repo:** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main**; synced preserve-first at this close-out (log in `_sync-preserved/20261215T*-programme-closeout/`).
  - `_review/`: SIGNALS working packets are all tidied into `_review/_retained-signals-*`. Kept on purpose: the three private SIGNALS packets (`2026-12-06-signals-iono-ui-preview-PRIVATE`, `…-r1-PRIVATE`, `2026-12-08-signals-screens-PRIVATE`), the paused Unified Workspace packets and the Sun packets.
  - **PRIVATE:** `_source-data/signals-*` (including `signals-sentinel1-c7r/`) and the C1 sources. Never commit or publish.
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 7. Fresh-container setup and expected results
- **Setup:** attach the repo, then clone (`git clone --depth 1`; fetch with `--depth` for history); commit as `-c user.name=Claude -c user.email=noreply@anthropic.com`; push with `git -c push.negotiate=true push`; `NODE_PATH=/opt/npm-tools/node_modules` (Playwright; Chromium in `/opt/pw-browsers`); add `/home/claude/spike/node_modules` after `npm install --no-save pngjs globe.gl@2.45.0 @fontsource/barlow-condensed @fontsource/ibm-plex-mono @fontsource/ibm-plex-sans @fontsource/inter @fontsource/space-grotesk` in `/home/claude/spike` for the suites that need them.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths. Stage explicit paths.
- **Server:** `python3 -m http.server 8899 --bind 127.0.0.1`.
- **Served comparison on a clean export:** `git archive HEAD | tar -x -C <dir>`, then in it `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-13-signals-c6-rc-manifest.json --out reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json --check` → "equal: 199 paths; added 7, changed 2, removed 0".
- **Expected results on main** (rerun only when a change touches them): `signals-s1pair-ui` 59/0; `historical-gates.test.cjs` 66/0; `signals-seismic-modes-ui` 104/0; `signals-s2pair-ui` 89/0; `signals-spectral-oli-ui` 85/0.

## 8. Exceptions, limits, owner decisions and remaining work
All are carried in **`START-HERE.md` §6** with IDs and sources.
- **SIGNALS final statuses** (close-out §1): delivered C0, C17, F1, S12, test debt, C2, C3, C8, C13, C4, C5, C7, C6, C7 radar; **C1 public carried as blocked**; C16 and C3b closed, not delivered; C9, D6, C11, C12, C14 deferred outside the programme; C10, C15 blocked backlog; V1–V4, G11, F11 in the control-centre track; §11 receiver capture cancelled.
- **Section limits** (C7 radar, C6, C7, C5, C4 and the rest) as recorded in START-HERE §6.3.
- **Unified Workspace (O14):** paused and preserved. Resumption is Chad's.
- **Carried, not fixed:** the C4 principal-checkbox reset; the `11fcc552` commit-message slip; `kept-ui`; the swelldir screenshot write.
- **Owner decisions:** O1, O2, O3, O5, O6, O7, O8, O9, O14. O13 resolved at this close-out.
  - O6 (ATAP): a follow-up only **after 15 Jan 2027**, drafted to Chad first (raise, don't act).
- **Rechecks:** the NOAA GOES XRS re-release **on or after 18 Dec** (C1 gate); Digital Earth Africa's RTC collection per REGISTER's C7 radar cadence; EarthScope's access rules before any future request; others as START-HERE §6.3.
- **Not authorised:** any new programme, acquisition, provider contact, infrastructure or UI work; Unified Workspace resumption; any C1 public step without its gates.

## 9. Next agreed action
- **The next thread sets up access first** (Chad's paragraph in §2, verbatim).
- **It then reads in:** preferences, memory, past chats, START-HERE, this handover, the close-out; main by `git ls-remote`; a bounded check of the in-force pins (manifest sha256 `8e3d8f28…73f7`, or `--check` on a clean export).
- It then **reports** its actual access and limits in a few lines and **HOLDS** for Chad.
- **Dated items to raise, not act on:** the XRS recheck (C1 gate) on or after 18 Dec; ATAP only after 15 Jan 2027, drafted to Chad first.
- **What Chad decides next:** the next spec. C1 returns for a separate release decision when its gates clear.
- Receiving this handover authorises no deploy, acquisition, account action, contact, broad test run, build, assessment or feature. GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply, built from `docs/workflow/THREAD-OPENER-TEMPLATE.md` v1.3.
