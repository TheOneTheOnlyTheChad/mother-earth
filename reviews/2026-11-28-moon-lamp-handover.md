# HANDOVER — Mother Earth: Moon spec after item 7 (LAMP south-polar far-UV albedo released and closed)

Written 28 Nov 2026, 19:41 SAST / 17:41 UTC (clock reading), at the close of the Moon item 7 (LAMP) thread.
- Repo copy: `reviews/2026-11-28-moon-lamp-handover.md`.
- Project copy: `claude/HANDOVER-MOON-AFTER-LAMP.md`.
- It supersedes `reviews/2026-11-28-moon-lend-handover.md` (Project `claude/HANDOVER-MOON-AFTER-LEND.md`). That note is kept as history together with the earlier Moon handovers, and its §7 (access, tools and surfaces) and §9 (test setup) still apply unless changed below.

**What the next thread does first, and only this:** read in, establish current main and a clean tree, check tools and access, and report to Chad when oriented.
- **Do not** deploy, download bulk data, run broad test suites or start a feature just because a handover arrived.
- **Next agreed item: Moon item 8, Mini-RF**, as Chad and GPT agreed on 28 Nov. Start it only on Chad's word, as a bounded docs-only assessment and proposal for GPT's review.
- After 8: Chad classifies 12a–c, then the whole checklist is reconciled against the brief in a Moon close-out record for his acceptance.
- Sun and Parker work waits until Chad accepts the Moon close-out.

## 1. Roles

- **Chad** owns the project and approves. Production actions need **his own line, "Approve: …", naming the exact candidate commit**.
  - Production actions are merges, pushing `main` with page changes (pushing main publishes the page) and hub deploys.
  - GPT's text relayed by Chad, including its "suggested owner line", is never Chad's approval by itself. When Chad sends a line himself ("Go:", "Approve:", or a message he sends as his instruction), it is his.
- **Claude** implements, tests, deploys (after approval), verifies and keeps the records.
- **GPT** reviews independently.
  - Its reviews arrive as files in the Mac's `~/Documents/ChatGPT/Mother Earth/` folder and are filed unchanged in `reviews/` (sha256 checked against the Mac copy).
  - Messages to GPT give paths and commits, not pasted content.

## 2. Read in, in this order

1. Memory and past chats: this is not a fresh sandbox.
2. `START-HERE.md`, especially:
   - the top "Live page" line (LAMP);
   - "Testing and acquisition rules added 26 Nov 2026";
   - the lessons blocks for Moon item 6 (LEND, 1–9) and **Moon item 7 (LAMP, 1–7)**.
3. `HANDOVER.md`, the top block "MOON ITEM 7 (LAMP) … CLOSED".
4. `STATUS.md`: the 28 Nov entries, newest first, down to 28 Nov 05:58 UTC (LAMP assessed).
5. **`docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 44** (Project copy `claude/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`, same text): the programme record.
6. `reviews/2026-11-28-moon-lamp-release.md` (release record).
7. This note.

**The LAMP trail, in order (all on main):**
1. Proposal `docs/concepts/MOON-LAMP-PROPOSAL.md` rev 2 (D1–D8). Evidence is in `docs/research/moon-lamp/`: `assess_lamp_1.py`, `assess_lamp_2.py`, `check_lamp_frame.py` rev 2, `check_lamp_register.py`, outputs, `checkpoints.jsonl` (6 lines) and a README.
2. `reviews/2026-11-28-moon-lamp-proposal-rev1-gpt-review.md` (REVISE BEFORE BUILD, R1–R4), then `…-proposal-rev2-gpt-recheck.md` (PASS, notes 1–5).
3. D6 registration report `reviews/2026-11-28-moon-lamp-d6-registration.md`. It carries a Correction (the 240–480 m bound is withdrawn) and a close-out addendum. Then `…-d6-registration-gpt-review.md` (inconclusive for fine registration; reading B supported).
4. Preview packet `reviews/2026-11-28-moon-lamp-ui-rc.md`, then `…-ui-gpt-review.md` (PASS; recommended the 0.020–0.060 scale).
5. RC packet `reviews/2026-11-28-moon-lamp-release-rc.md`, then `…-release-rc-gpt-review.md` (PASS).
6. Release record `reviews/2026-11-28-moon-lamp-release.md`.
7. Run logs: `reviews/evidence/2026-11-28-moon-lamp-review-logs.tgz`. It includes the final run, the main-comparison logs and the discarded `120ffdc` run.

## 3. Live state (28 Nov, 17:41 UTC)

- **main:** `adfa6cb` (release records), then the close-out commit that carries this note. Recheck with `git ls-remote origin main`, because other threads push docs to main.
- **Item 7 release:**

| | |
|---|---|
| Reviewed and approved commit | **`83fff725b20ae764469e01b35638a101d95eb4b7`** (Chad: "Approve: release Moon LAMP from moon-lamp-ui at 83fff725b20ae764469e01b35638a101d95eb4b7 to main, page only; no hub deployment.") |
| Merged / deployed | merge **`bc657d0`** of `83fff72` into main `0bf795c` (records only since the candidate's base); pushed 17:32:08 UTC |
| Served manifest (the comparison in force) | **`reviews/evidence/2026-11-28-moon-lamp-manifest.json`, 56 files, sha256 `05d9d7958a588c3448d370940e2ee88d00dee51893fbd8dd21cfa86a444c3abc`** |
| Served check | 56/56 at 17:34:37 UTC. Again at close-out at **17:40:50 UTC**, with the manifest read from GitHub at `bc657d0` and its hash checked first |
| Live check | 17:35–17:36 UTC: off by default with no eager request (fresh load); one request; legend 0.020–0.060; end wording at stored 20 and 60; outlier 1.247 with its sentence; S1/S2/wedge/north sentences; lighting off while shown and restored; switch to LEND and back with no new request; two Details links; Sources section live |
| Records after it | `adfa6cb` (GPT release review, release record, REGISTER live, checklist rev 43), then the close-out commit |
| Rollback | `git revert -m 1 bc657d0` |
| Hub | untouched (0.6.25); no Moon work has touched it |

- **Earlier Moon releases** (all page only; their manifests are kept as records): height `d6a26b6`; temperature `0622e80`; LROC `8e7d262`; Sky zoom-out picture `1280c0d`; CRaTER `ba41c8a`; LEND `25993bf` and its rounding fix `4b646ea`.
- **Animals suite pins** (`phase1/animals-tab-ui.test.cjs`, 315 checks):
  - `LA_MAIN` `24b4082875ba7e2460c557b132267bb6bdb94ac7` / `LA_PARENT` `eb3ae1c37bf7abbf26294ff2e2c347b02d3e3e81` hold `moon.html` and `sources.html` (13e "LAMP", 13ag, 13ah).
  - The baselines behind them are `RD_MAIN`, `LE_MAIN`, `CR_MAIN`, `SK_MAIN`, `LR_MAIN`, `DV_MAIN`, `MH_MAIN` and earlier.
  - **Any later edit to `index.html`, `skyscene.js`, `sources.html`, `moon.html`, `moonglobe.js` or `craft.js` needs a narrow pin-maintenance commit and an Animals rerun.** The maintenance commit's parent is the payload commit and it touches this suite only. Take full hashes from `git rev-parse`, never from memory.
  - `moon-diviner-ui` H holds the literal Sources shortcut chain (now "… Moon neutron record · Moon far-UV albedo · Tides"). Maintain it when a shortcut is added.
  - The tamper breaks `le-moon-key-old` and `rd-moon-key-old` now put the older key in place of LAMP's (caught at 13e moon.html (LAMP)).

## 4. Moon checklist status (rev 44)

| # | Item | Status |
|---|---|---|
| 1 | Existing appearance, orientation, polar disclosure, lighting, dated LRO path | **done: preserved** |
| 2 | LOLA height | **done: released and closed** |
| 3 | Diviner temperature | **done: released and closed** |
| 4 | LROC regional imagery (Apollo 11) | **done: released and closed**; other sites only if Chad asks |
| 5 | CRaTER radiation | **done: released and closed** |
| 6 | LEND neutron / hydrogen | **done: released and closed** (with the rounding fix) |
| **7** | **LAMP far-ultraviolet** | **done: released and closed** (merge `bc657d0`); one carried Sources wording note |
| 8 | Mini-RF radar | **to assess: next** |
| 9 | Science/trajectory pairing, footprints | only inside the item it serves (CRaTER pairing assessed; LEND and LAMP not paired; nothing drawn) |
| 10a | Sky zoom-out Moon picture | **done: released and closed** |
| 10b | Tides Moon | closed decision: unchanged |
| 11 | Verification limits | open record, carried with every item (LAMP limits added) |
| 12a–c | Higher-resolution LOLA, individual LOLA returns, terrain displacement | options for Chad to classify ("assess" or "not pursued", with a reason) |
| 13 | Current LRO prediction or position | outside scope |

**To close the Moon spec:**
1. Item 8 (Mini-RF) gets an outcome: released, or parked or not pursued with a reason and a revisit condition.
2. Chad classifies 12a–c.
3. The whole checklist is reconciled against GPT's original brief, and item 11 is summarised, in a Moon close-out record.
4. Chad accepts the close-out.

**Every item goes through these steps:**
1. Bounded assessment and proposal, docs only, with a checkpoint per acquired file.
2. GPT review (and a recheck after a revision).
3. Chad's go.
4. Branch build (page preview).
5. GPT review.
6. Release candidate (Sources, REGISTER, narrow Animals pins, served manifest, final affected validation on a frozen tree, exceptions compared with main the same day).
7. GPT release review, then Chad's own Approve line naming the commit.
8. Merge, served check from the reviewed manifest, live check.
9. Records, cleanup and checklist.

## 5. Decisions already made (item 7)

- **D1–D8** (proposal rev 2):
  - L1 globe layer from a 960 m grid (626 × 626 cells of 4 × 4 pixels, 2501² padded to 2504²; pole at fractional cell 312.125);
  - reading B (LON = atan2(x, −y));
  - a cell is shown where at least 8 of its 16 pixel slots qualify (finite, quality 0);
  - uint16 integer thousandths, rounded half away from zero;
  - states S0–S5;
  - P1: outliers above 1 retained and disclosed (9 cells).
- **D6:** assessed but inconclusive for fine positional accuracy; reading B retained, no shift. The agreed statement: "The documented map orientation is supported by landmark and terrain comparisons. A later exploratory albedo/slope diagnostic shows a small-lag cluster that follows artificial shifts, but the declared fine-registration test was inconclusive. Fine positional error is not quantified. No shift is applied."
- **Scale:** fixed 0.020–0.060; ≤ 0.020 takes the first colour (42 cells), ≥ 0.060 takes orange (579 cells); the numeric readout is unchanged.
  - The scale is held in the data file's header (format 2). The planes are byte-identical to the preview that GPT recomputed (payload `7e85bbdf…`).
- **Carried wording note (GPT, release review):** in the next edit that touches `sources.html`, write "included in the LAMP volume" instead of "copied into the LAMP volume" for the projection algebra. It is a served change, so it goes into that edit's own reviewed release, not a separate one.
- **Not pursued now, with revisit conditions:** off/on ratio maps; north pole; other bands, brightness and monthly maps; 240 m on the globe (after an optional L2 polar panel); later LAMP maps; day-side maps (checklist §7).

## 6. Unresolved findings and testing limits (carried)

- **Not verified, for any Moon feature:** a real phone, Safari, a screen reader, a hardware renderer, device performance.
- **LAMP display limit:** at normal globe zoom the cap reads mostly mid-blue; the globe texture (about 3.8 km rows) cannot show the 960 m grid, and the GPU may blend pixels. Disclosed on the page and in Sources.
- **Archive observations recorded, not resolved:** the two archived periods (labels and catalog); the illumination-model version for this file; the "1 = NaN" label versus the data; quality code 5 undocumented.
- **Baseline exceptions on main** (run on the candidate and on main `eb3ae1c` on 28 Nov; failing lines identical):
  - `timeline-mixed-assets` 16/2; `kept-ui` 18/3; `ux-round1` 33/1;
  - `osmc-reliability-ui` is an incomplete test (missing commit `0386058`), not a pass;
  - `smoke-fixes` is an open baseline exception, not a passed smoke test.
- **`tides-ui` T1a** fails on any feature branch by design and passes on main.
- **Suite sizes now:**
  - `moon-lamp-ui` 107 (29 breaks); `test_build_lamp.py` 27; `break_build_lamp.py` 9 mutants;
  - `animals-tab-ui` 315; `moon-lend-ui` 89; `moon-diviner-ui` 178; `moon-height-ui` 110 (needs `LOLA_SRC`; the retained file is `_source-data/moon-lro-science-2026-11-26/ldem_4_float.img`, `6eaee937…`).
- **Runtime:** a full RC validation with all breaks took about 1.5 hours on the 2-CPU container. A rebuild means rerunning all of it. Plan for that, and say so up front.

## 7. Access, tools and surfaces

**Chad's authorization (28 Nov, carry it forward verbatim):** "You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope."
- It does **not** authorize an unapproved production release or unrelated changes.
- Production actions still need his own approval naming the exact candidate commit.

**Discover before assuming access is missing.** At the start of a thread:
- check the tool list, including deferred tools via ToolSearch;
- check the browser surfaces. GitHub and Cloudflare are usually already signed in in the browser pane.
- If a session-specific permission genuinely needs renewing, say exactly which one (list below).

| Surface | How | Notes |
|---|---|---|
| Repo (push) | `add_repo` (owner TheOneTheOnlyTheChad, repo mother-earth, access push); clone to `/home/claude/mother-earth`; `register_repo_root` | **Fetch with `--depth=400` or more.** `git push` works. Branch deletes and GitHub API writes do not work through the proxy: delete branches on the GitHub branches page in the browser pane (scroll the narrow table right, click the bin icon, confirm with `git ls-remote`). `gh api …/pages` is refused: confirm a publish from the live page's `?v=` keys. |
| Mac folders | device bridge: `~/Documents/Mother Earth` → `$HOME/mnt/Documents--Mother Earth`; `~/Documents/ChatGPT/Mother Earth` → `$HOME/mnt/ChatGPT--Mother Earth`; `~/Downloads` → `$HOME/mnt/Downloads` | They may need connecting in a new session: ask once with `device_request_folder_access` (Chad approves the prompt). The Mac folder is a plain mirror, not git. `rm` is blocked: move to `_to_delete/`. Send files as tars, write with `cat >`, verify hashes. Preserve existing copies in `_sync-preserved/<date>-<name>/` before overwriting (see §8 for a lapse this thread). |
| Browser pane (preferred browser) | `mcp__remote-devices__Claude_Browser__*` | Signed in to GitHub (and Cloudflare). Reaches the live site, GitHub, raw.githubusercontent.com and PDS (the container and the Mac shell cannot reach PDS). Run served checks from a tab on the live site. Use a fresh page load for behaviour checks. |
| Chrome extension | `mcp__claude-in-chrome__*` | Available when Chad's Chrome is open; not needed this thread. |
| Cloudflare | browser pane (signed in); read-only connector (Worker `mother-earth`, hub 0.6.25) | Not used this thread. No Moon work touches the hub. |
| Computer use (Finder) | `computer_resolve_access` / `computer_request_access` (Finder granted again on 28 Nov, background mode) | The only route to the recoverable Trash. **Blocked while Chad is in a full-screen Space:** "Move to Bin" is disabled for off-Space windows (again at this close-out). Finder's File menu acts on its key window (here the Downloads window), so check the selection named in the menu before pressing anything. |
| Claude Science | `mcp__plugin_claude-science_code__*` | Available for analysis runs. |
| Project | `Projects` tool | The repo is authoritative. `project_write` with `local_path` needs the local file read in full this session and the current Project text seen first. **Blocker: the Project is at its size limit.** The write of `claude/HANDOVER-MOON-AFTER-LAMP.md` was refused; nothing was deleted to make room. Chad must remove docs or files he no longer needs. |

- **Renew in a new thread:** the repo attachment (`add_repo` with push), the three Mac folder connections, and the Finder grant if the Trash is needed.
- **Secrets** live in `KEYS.md`: never type, print or paste them.
- **Actual blockers:**
  - none for a docs-only assessment;
  - the Trash step needs Chad on a normal desktop Space (or Chad moving the folders himself);
  - the Project is full (Chad to free space).

## 8. Cleanup state at handover

- **Branches:**
  - `moon-lamp-ui` was deleted on GitHub and locally after `git ls-remote` and "Ahead 0" showed it fully contained in main.
  - **Left on GitHub: the same 7 branches from other workstreams**, each with commits main does not contain: `animals-assessment-rc` (22 ahead), `cape-town-public-proposal` (1), `cape-town-station-rc` (10), `earth-from-space-fixtures-rc` (7), `earth-from-space-rc` (73), `earth-from-space-stage-d-docs-r2` (1), `widths-preview-rc` (3).
  - Local: `main` only; worktrees removed.
- **Mac mirror:** every file main changed during item 7 is synced and hash-checked, including the close-out commit's files.
- **Retained, verified at close-out** (`_source-data/moon-lro-science-lamp/`, each equal to its checkpoint):
  - `LAMP_80s_240mpp_lya_albed_01.img` `896aa35d…`, `…_dqual_01.img` `3f071a9e…`, `…_error_01.img` `8300ecb4…`;
  - `lamp-docs-labels-2026-11-28.json` `ac21b553…`, `ldem_75s_240m.img` `d031efe2…`, `lola-ldem75s240m-docs-2026-11-28.json` `989d0ef6…`;
  - `checkpoints.jsonl` `b62419dc…`.
- **Staged for the Trash** (Chad moves these himself, when he chooses):
  - `~/Documents/Mother Earth/_to_delete/moon-programme-to-trash-20261128/` (22 MB). It now also holds the LAMP Mac review copies (`moon-lamp-ui/`, `moon-lamp-rc/`) and three transfer tars; the README is updated.
  - `~/Downloads/_to_delete-moon-20261128/` (102 MB): the six browser-download copies of the LAMP and D6 sources, each hash-matched to its retained original. The one later LOLA documents package has byte-identical inner documents, recorded in the README and in the D6 report addendum.
  - Earlier staging folders (`…-20261127`) are still there.
- **Trash attempt (19:58 SAST):**
  - Finder was granted and opened the staging folders, but "Move to Bin" stayed disabled because Chad's screen is in a full-screen Space.
  - Nothing was moved and nothing was deleted. The four staging folders above stay for Chad to move to the Trash; do not empty the Trash.
- **Preserve-first lapse, disclosed:** this thread's Mac syncs overwrote the mirror's record files (`STATUS.md`, `HANDOVER.md`, `START-HERE.md`, the checklist, REGISTER, page files and LAMP reviews) without first copying the old versions to `_sync-preserved/`.
  - Those files are mirrors of main, and the earlier versions are all in git history. A Mac-only edit, if one existed, would not be recoverable from git; none was expected.
  - The next thread preserves first, as the rule says.
- **Container:** worktrees and transfer files removed. `/home/claude/spike`, `/home/claude/lampdata` and `/home/claude/lolasrc` are disposable copies.

## 9. Next agreed action and its boundaries

1. Read in (section 2).
2. Attach the repo with push, clone, `git fetch --depth=400`, and confirm main and a clean tree.
3. Run `node phase1/moonsci/served_manifest.mjs --check` (expect **56 files**, "moon lamp manifest").
4. Check tools and access, and connect the Mac folders.
5. Report to Chad that you are oriented, with current main.
6. On Chad's word, start **Moon item 8 (Mini-RF)**:
   - archive documentation first;
   - then one suitable product and a small, bounded sample, with a checkpoint for each retained file before proceeding;
   - record the wavelength, the quantity, units, coverage, projection/frame, missing-data rules, processing, rights and size, and the published interpretation limits (not every radar signature is ice);
   - return a docs-only feasibility assessment and proposal for GPT's review.
7. No build, bulk download, merge or deployment until Chad's go, and later his own Approve line naming the exact commit.

## 10. Talking to Chad

- SAST times, call him "bro", bottom line first, no apologies.
- Say up front when he's needed at the screen.
- Warn him early when a step will run long (a full validation is about 1.5 hours). On 28 Nov he asked whether the thread was okay after 4 hours of quiet test runs.
- Times in records come from a real clock or are labelled "commit time".
