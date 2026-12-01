# HANDOVER — Mother Earth: Moon spec after item 8 (Mini-RF released and closed) and 12a (assessed, paused)

Written 29 Nov 2026, 07:41 SAST / 05:41 UTC (clock reading), at the close of the Mini-RF / 12a thread.
- Repo copy: `reviews/2026-11-29-moon-handover-after-minirf.md`. Project copy: `claude/HANDOVER-MOON-AFTER-MINIRF.md`.
- It supersedes `reviews/2026-11-28-moon-lamp-handover.md` (kept in the repo as history; its Project copy `claude/HANDOVER-MOON-AFTER-LAMP.md` can be removed to free Project space when Chad wishes).

**What the next thread does first, and only this:** read in, establish current main and a clean tree, discover and check its tools and access, and report to Chad when oriented.
- **Do not** deploy, download any data, run broad test suites or start another assessment or feature just because a handover arrived.
- **Next agreed action:** Moon 12a, **B §5 step 1 (metadata only)**, and only when Chad sends his own go (§9). 12b and 12c stay queued. Sun and Parker wait until Chad accepts the full Moon close-out.

## 1. Roles

- **Chad** owns the project and approves. Production actions need **his own line, "Approve: …", naming the exact candidate commit**. Production = merges, pushing `main` with page changes (pushing main publishes the page) and hub deploys.
  - GPT's text relayed by Chad, including its "suggested owner line", is never Chad's approval by itself. A line Chad sends himself ("Go:", "Approve:", or a message he sends as his instruction) is his. On 29 Nov Chad relayed GPT's Mini-RF release review containing a suggested Approve line; it was not used; the release waited for Chad's own line.
- **Claude** implements, tests, deploys (after approval), verifies and keeps the records.
- **GPT** reviews independently. Its reviews arrive as files in the Mac's `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/` (sha256 checked against the Mac copy). Messages to GPT give paths and commits, not pasted content.
- **Talk style:** SAST times from a real clock; call him "bro"; bottom line first; say up front when he must be at the screen; warn early about long runs (a full release validation is about 1.5 h). Times in records come from a real clock or are labelled "commit time".

## 2. Read in, in this order

1. Memory and past chats: this is not a fresh sandbox.
2. `START-HERE.md`: the top "Live page" line (Mini-RF, merge `ad0dff9`); "Testing and acquisition rules added 26 Nov 2026"; the lessons blocks for **Moon item 8 / 12a (1–7)**, LAMP (1–7) and LEND (1–9).
3. `HANDOVER.md`: the line "MOON ITEM 8 (MINI-RF) RELEASED AND CLOSED; 12a PAUSED".
4. `STATUS.md`: the 29 Nov entries, newest first, down to the Mini-RF release.
5. **`docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 52** (Project copy `claude/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`, same text): the programme record.
6. `reviews/2026-11-29-moon-minirf-release.md` (release record).
7. **`docs/concepts/MOON-LOLA-HIRES-ASSESSMENT.md` rev 2** (sha256 `c5359cac…9b23a3`; Project copy same text), especially §5 (the bounded plan) and §8.
8. `reviews/2026-11-29-moon-12a-assessment-rev1-gpt-review.md`, then `reviews/2026-11-29-moon-12a-assessment-rev2-gpt-recheck.md` (PASS; step 1 only next).
9. This note.

**The Mini-RF trail (all on main):** proposal `docs/concepts/MOON-MINIRF-PROPOSAL.md` rev 2; evidence `docs/research/moon-minirf/` (README, `assess_minirf_1.py`, `assess_minirf_2.py`, `test_assess_minirf_2.py`, outputs, `checkpoints.jsonl` 4 lines); `reviews/2026-11-28-moon-minirf-proposal-rev1-gpt-review.md` → `…-proposal-rev2-gpt-recheck.md` → preview packet `reviews/2026-11-28-moon-minirf-ui-rc.md` → `reviews/2026-11-29-moon-minirf-ui-gpt-review.md` → RC packet `reviews/2026-11-29-moon-minirf-release-rc.md` (logs `reviews/evidence/2026-11-29-moon-minirf-rc-logs.tgz`) → `…-release-rc-gpt-review.md` → release record `reviews/2026-11-29-moon-minirf-release.md`.

**The 12a trail:** assessment rev 1 → GPT review (calculations PASS; revise wording) → rev 2 → GPT recheck PASS. Evidence `docs/research/moon-12a/assess_12a_1.py` and `outputs/assess_12a_1.out.json` (retained sources only).

## 3. Live state (29 Nov, 05:41 UTC)

- **main:** `d31dcda` plus the close-out commit that carries this note. Recheck with `git ls-remote origin main`: other threads push docs to main.
- **Item 8 release:**

| | |
|---|---|
| Reviewed and approved commit | **`0930fa74b3c5210eac4d2ed55af240b4eff9cd6a`** (Chad: "Approve: release Moon Mini-RF from moon-minirf-ui at 0930fa74b3c5210eac4d2ed55af240b4eff9cd6a to main, page only; no hub deployment.") |
| Merged / deployed | merge **`ad0dff9`** (`--no-ff` of `0930fa7` into main `fd3ed03`, which held only records since the candidate's base), pushed about 05:00 UTC |
| Served manifest (the comparison in force) | **`reviews/evidence/2026-11-29-moon-minirf-manifest.json`, 57 files, sha256 `2b7c5b8f5b1a9876f09fe7cedd1ea0b01c5182b7e43339917fe4064614be825a`** |
| Served check | 57/57 at 05:02:14 UTC; **again at close-out 05:38:50 UTC**, in the browser pane, with the manifest fetched from the live site and its sha256 checked first (no-store, cache-busting query) |
| Live check | 05:02–05:03 UTC: off by default, no eager request; one request on entry; legend and help text ("Not an ice map…"); readout CPR 0.62 at sample 648, line 391 (archive 0.61793); switch to LAMP and back with no second request; lighting restored; Details reaches `sources.html#moonminirf`; LAMP "included in" wording live |
| Rollback | `git revert -m 1 ad0dff9` |
| Hub | untouched (0.6.25); no Moon work has touched it |

- **Earlier Moon releases** (page only; manifests kept as records): height `d6a26b6`; temperature `0622e80`; LROC `8e7d262`; Sky zoom-out picture `1280c0d`; CRaTER `ba41c8a`; LEND `25993bf` and rounding fix `4b646ea`; LAMP `bc657d0`.
- **Animals suite pins** (`phase1/animals-tab-ui.test.cjs`, 319 checks): `MR_MAIN` `0d543c2` / `MR_PARENT` `94f4ecb` hold `moon.html` and `sources.html` (13e "Mini-RF", 13ai, 13aj; six Mini-RF tamper breaks). **Any later edit to `index.html`, `skyscene.js`, `sources.html`, `moon.html`, `moonglobe.js` or `craft.js` needs a narrow pin-maintenance commit (parent = the payload commit, touching this suite only) and an Animals rerun.** `moon-diviner-ui` H holds the literal Sources shortcut chain.
- `node phase1/moonsci/served_manifest.mjs --check` on main: "moon minirf manifest: 57 files (39 root page files + 18 assets) match this tree". **Use only `--check` or `--pane`:** with no recognised flag it rewrites the manifest.

## 4. Moon checklist status (rev 52)

| # | Item | Status |
|---|---|---|
| 1 | Existing appearance, orientation, polar disclosure, lighting, dated LRO path | **done: preserved** |
| 2 | LOLA height | **done: released and closed** |
| 3 | Diviner temperature | **done: released and closed** |
| 4 | LROC regional imagery (Apollo 11) | **done: released and closed**; other sites only if Chad asks |
| 5 | CRaTER radiation | **done: released and closed** |
| 6 | LEND neutron / hydrogen | **done: released and closed** (with the rounding fix) |
| 7 | LAMP far-ultraviolet | **done: released and closed**; its carried Sources wording note closed with item 8 |
| **8** | **Mini-RF radar** | **done: released and closed** (merge `ad0dff9`) |
| 9 | Science/trajectory pairing, footprints | only inside the item it serves (CRaTER pairing assessed; nothing drawn) |
| 10a | Sky zoom-out Moon picture | **done: released and closed** |
| 10b | Tides Moon | closed decision: unchanged |
| 11 | Verification limits | open record, carried with every item (Mini-RF limits in its RC packet and release record) |
| **12a** | Higher-resolution LOLA grids | **assessed (docs only); rev 2 PASS; recommended B "assess further", §5 step 1 (metadata only) next; awaiting Chad's go; paused. No height or count image fetched.** |
| 12b | Individual LOLA laser returns | option; queued for its own bounded assessment; not started |
| 12c | Terrain displacement | option; queued for its own bounded assessment; not started |
| 13 | Current LRO prediction or position | outside scope |

**To close the Moon spec:**
1. 12a gets an outcome (B followed through to a proposal and Chad's decision; or D; or A "not pursued" with the honest reason in assessment §4).
2. 12b, then 12c: each a bounded docs-only assessment for GPT, then Chad's classification.
3. The whole checklist is reconciled against GPT's original brief (`docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md`), with item 11 summarised, in a Moon close-out record.
4. Chad accepts the close-out. Only then Sun and Parker.

**Every item goes through:** bounded assessment (docs only, a checkpoint per acquired file) → GPT review and recheck → Chad's go → branch preview → GPT review → release candidate (Sources, REGISTER, narrow Animals pins, served manifest, final affected validation on a frozen tree, exceptions compared with main the same day) → GPT release review → Chad's own Approve line → merge, served check from the reviewed manifest, live check → records, cleanup, checklist.

## 5. Decisions already made

- **Item 8 (D1–D8, proposal rev 2):** M1 south-polar CPR layer, off by default; the pinned 32 ppd south polar CPR mosaic as archived; native 1294 × 1294 lookup, one rounding to integer hundredths (uint16, sentinel 65535); fixed 0.25–0.85 scale, clipped ends labelled, readouts unclipped; §9.4 wording (measurement apart from interpretation; "not an ice map"); S1 not shown; south only; Fa & Eke (2018) prerequisite satisfied. Seam: the zero meridian lies between columns 647 and 648 (GPT's note 1; packet records the correction).
- **12a:** docs only so far. GPT recommends B with **step 1 only** authorised next, and **a separate owner go for step 2** after the metadata report. GPT's suggested owner line (not Chad's approval until he sends it himself): "Classify 12a as B, assess further. Go for §5 step 1 only: read the archive listings and retain/checkpoint the two bounded labels. Return verified product identities, layouts, count-grid meaning, exact image sizes and available checksums before asking for a separate step-2 go. Do not fetch the height or count images, build, merge, deploy or change the hub. Keep 12b and 12c queued."
- **Standing acquisition rule:** a durable checkpoint per file before the next acquisition; research stays text only (no PDFs kept).

## 6. Unresolved findings and testing limits (carried)

- **Not verified, for any Moon feature:** a real phone, Safari, a screen reader, a hardware renderer, device performance.
- **Mini-RF archive observations recorded, not resolved** (proposal and README): LOLA tie (label) versus "neither controlled nor orthorectified" (Eke et al. 2014); ME versus PA frame; look-direction mix; the S1 label's record layout; the stop date after the transmitter failure; label typos; nine volume documents differ from the MD5 list. Fine positional error is not quantified.
- **12a open questions (for step 1 and after):** LDEC_16's real path, type, layout and size (33,177,600 B is inferred); whether archive checksums exist (if not, distinguish a new source fingerprint from verification against a published checksum); the count grid's documented meaning, zero or mixed-support cells; effective resolution; equatorial gain; the north-polar discrepancy (keep the 89.5°N withholding unless a separately reviewed rule is justified). No universal screen limit exists; visibility is untested.
- **Baseline exceptions on main** (from the Mini-RF RC, identical on main `94f4ecb`): `timeline-mixed-assets` 16/2; `kept-ui` 18/3; `ux-round1` 33/1; `osmc-reliability-ui` 40/1 (incomplete test, not a pass); `smoke-fixes` open baseline exception. `tides-ui` T1a fails on any feature branch by design.
- **Suite sizes now:** `moon-minirf-ui` 118 (29 breaks); `test_build_minirf.py` 38; `break_build_minirf.py` 11 mutants; `animals-tab-ui` 319; `moon-lamp-ui` 107; `moon-lend-ui` 89; `moon-diviner-ui` 178; `moon-height-ui` 110 (needs `LOLA_SRC` = `_source-data/moon-lro-science-2026-11-26/ldem_4_float.img`, `6eaee937…`).

## 7. Access, tools and surfaces

**Chad's authorization (29 Nov, carry it forward verbatim):** "You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope."
- It does **not** authorize an unapproved production release or unrelated changes. Production actions still need his own approval naming the exact candidate commit.
- **Secrets** live in `KEYS.md`: never typed, printed or pasted.

**Discover before assuming access is missing.** Check the tool list, including deferred tools via ToolSearch; check the browser surfaces (GitHub and Cloudflare are usually signed in in the browser pane). Grants do not carry over between threads by themselves; if a session-specific permission genuinely needs renewing, say exactly which one.

| Surface | How | Notes |
|---|---|---|
| Repo (push) | `add_repo` (TheOneTheOnlyTheChad / mother-earth, access push); clone to `/home/claude/mother-earth`; `register_repo_root` | `git push` works. **Branch deletes (`git push --delete`) fail through the proxy:** delete on the GitHub branches page in the browser pane (click the row's trash icon, not page JavaScript). |
| Mac folders | device bridge: `~/Documents/Mother Earth` → `$HOME/mnt/Documents--Mother Earth`; `~/Documents/ChatGPT/Mother Earth` → `$HOME/mnt/ChatGPT--Mother Earth`; `~/Downloads` → `$HOME/mnt/Downloads` | Deletes are off by default (`rm` fails): stage for the Trash in `_to_delete/`. `tar -x` over existing files fails; write with `tar -xOf … > file`. Binaries go over in a tar (`device_commit_files` re-encodes images). The shell and commit tools dropped and returned mid-thread on 29 Nov: re-check before assuming loss. |
| Browser pane (preferred browser) | `mcp__remote-devices__Claude_Browser__*` | Signed in to GitHub (and Cloudflare). Reaches the live site, GitHub, raw.githubusercontent.com and **PDS (only route; the container and the Mac shell cannot reach PDS)**. Files from PDS: pane fetch → anchor download → `~/Downloads` → Mac hash. |
| Chrome extension | `mcp__claude-in-chrome__*` | Available when Chad's Chrome is open; not needed this thread. |
| Cloudflare | browser pane (signed in); connector (Worker `mother-earth`, hub 0.6.25) | Not used. No Moon work touches the hub. |
| Computer use (Finder) | `computer_*` tools, if listed | The only route to the recoverable Trash; earlier blocked while Chad was in a full-screen Space. Not used this thread. |
| Claude Science | `mcp__plugin_claude-science_code__*` | Analysis runs (`python3 -I` scripts). |
| Project | `Projects` tool | The repo is authoritative. `project_write` with `local_path` needs the local file read in full this session and the current Project text seen first. The Project is near its size limit: write only what belongs there. |

- **Actual blockers:** none for a metadata-only step 1. The container cannot reach github.io (use the pane for served checks).

## 8. Cleanup state at handover

- **Branches:** `moon-minirf-ui` is deleted on GitHub (`git ls-remote` shows no such head) and was fully contained in main (merge `ad0dff9`); the stale local tracking ref was removed. **Left on GitHub: the 7 branches of other workstreams**, untouched (`animals-assessment-rc`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `widths-preview-rc`). Local: `main` only.
- **Mac mirror:** every file main changed in this thread is synced and hash-checked, preserve-first (old versions in `_sync-preserved/20261129T0506Z-minirf-release`, `moon-12a-20261129T052020Z`, `moon-12a-rev2-20261129T053156Z` and `moon-closeout-20261129T0542Z`).
- **Retained, verified at close-out:** `_source-data/moon-lro-science-minirf/` (4 files plus `checkpoints.jsonl`, 4 lines), each equal to the Downloads copy staged for the Trash; `_source-data/moon-lro-science-lamp/ldem_75s_240m.img` `d031efe2…` (the 12a proxy input). Other `_source-data/moon-lro-science-*` folders untouched.
- **Kept on purpose:** `_review/moon-12a/` (GPT's review copy for the paused item; SHA256SUMS); `_sync-preserved/` (preserve-first records).
- **Staged for Chad's Trash (recoverable; not emptied):**
  - `~/Documents/Mother Earth/_to_delete/moon-minirf-12a-to-trash-20261129/` (17 MB): superseded review copies `review-copies/moon-minirf-{rc,rev1,rev2,ui}/`; transfer archives and hash lists (`minirf-*-sync.tar`, `minirf-rev2b.tar`, `m12a*.tar`, `*-h.txt`, `minirf-release-changed-hashes.txt`, `lamp-final3.tgz`); `minirf-ui-png-altered/`; one staged assessment copy.
  - `~/Downloads/_to_delete-moon-minirf/` (41 MB, 9 files): the downloaded Mini-RF copies (equal to the retained originals) and the reference PDFs read for the proposal (none kept: research stays text only).
- **Container:** transfer files removed from `/mnt/user-data/outputs`; working tree clean.

## 9. Next agreed action and its boundaries

1. Read in (§2).
2. Attach the repo with push, clone, fetch, confirm current main and a clean tree.
3. Run `node phase1/moonsci/served_manifest.mjs --check` (expect "moon minirf manifest: 57 files").
4. Check tools and access; connect the Mac folders if needed.
5. Report to Chad that you are oriented, with current main, in SAST.
6. **Only on Chad's own go:** 12a B §5 step 1, metadata only — read the `float_img/` and `img/` listings under `https://pds-geosciences.wustl.edu/lro/lro-l-lola-3-rdr-v1/lrolol_1xxx/data/lola_gdr/cylindrical/`, retain and checkpoint `ldem_16_float.lbl` and `ldec_16.lbl` (64 kB cap each, one at a time, checkpoint before the next), look for archive checksums, and report verified identities, layouts, count-grid meaning, exact image sizes and checksums for GPT. **Stop** if identities or layouts do not match. **Do not fetch either image**, build, merge, deploy or change the hub. Step 2 needs a separate go.
7. 12b and 12c stay queued. Sun and Parker wait for Chad's acceptance of the full Moon close-out.

## 10. Opening message for the next thread (copy and paste)

> Mother Earth — continue the Moon spec. Read in first; do nothing else until you've reported.
>
> Roles: I (Chad) own and approve. You (Claude) implement, test, deploy only after my approval, verify and keep records. GPT reviews independently; its reviews land in `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/` with a sha check. Production (merges, pushing page changes to main, hub deploys) needs my own line "Approve: …" naming the exact candidate commit; GPT's suggested lines are never my approval.
>
> Access: You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This doesn't authorize an unapproved production release or unrelated changes. Discover and check your tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in); if a session-specific permission genuinely needs renewing, tell me exactly which. Secrets are in KEYS.md: never typed, printed or pasted.
>
> Read, in order: memory and past chats; `START-HERE.md` (top live line, the 26 Nov testing and acquisition rules, the Moon lessons blocks); `HANDOVER.md` (the "MOON ITEM 8 … 12a PAUSED" line); `STATUS.md` 29 Nov entries; `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 52; `reviews/2026-11-29-moon-minirf-release.md`; `docs/concepts/MOON-LOLA-HIRES-ASSESSMENT.md` rev 2 (§5, §8); `reviews/2026-11-29-moon-12a-assessment-rev1-gpt-review.md` and `…-rev2-gpt-recheck.md`; then the handover `reviews/2026-11-29-moon-handover-after-minirf.md` (Project `claude/HANDOVER-MOON-AFTER-MINIRF.md`).
>
> State: Mini-RF (item 8) is live and closed (merge `ad0dff9` of `0930fa7`; 57/57 served, rechecked at close-out). 12a rev 2 passed GPT's recheck; B "assess further" with §5 step 1 (metadata only) is recommended but awaits my go; no height or count images have been fetched. 12b and 12c are queued. Sun/Parker wait for my acceptance of the full Moon close-out.
>
> First: establish current main and a clean tree, run the served-manifest `--check` (57 files), check tools and access, and report to me when oriented (SAST, bottom line first, call me bro). Don't deploy, download data, run broad tests or start any assessment because of this handover. Next item only on my word, one item at a time.
