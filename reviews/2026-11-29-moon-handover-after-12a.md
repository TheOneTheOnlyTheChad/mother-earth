# HANDOVER — Mother Earth: Moon spec after item 12a (V3.1 8 px/deg height released and closed)

Written 29 Nov 2026, 15:52 SAST / 13:52 UTC (clock reading), at the close of the 12a thread.
- Repo copy: `reviews/2026-11-29-moon-handover-after-12a.md`. Project copy: `claude/HANDOVER-MOON-AFTER-12A.md`.
- It supersedes `reviews/2026-11-29-moon-handover-after-minirf.md`, which stays in the repo as history. Its Project copy `claude/HANDOVER-MOON-AFTER-MINIRF.md`, and the older `claude/HANDOVER-MOON-AFTER-LAMP.md`, can be removed to free Project space when Chad wishes.

**What the next thread does first, and only this:** read in, establish current main and a clean tree, discover and check its tools and access, and report to Chad when oriented.
- **Do not** deploy, download any data, run broad test suites or start another assessment or feature just because a handover arrived.
- **Next agreed action:** Moon **12b** (individual LOLA laser returns), a bounded **docs-only** assessment for GPT, and only when Chad sends his own go (§9). Then 12c the same way, then the Moon close-out record. Sun and Parker wait until Chad accepts the full Moon close-out.

## 1. Roles

- **Chad** owns the project and approves. Production actions need **his own line, "Approve: …", naming the exact candidate commit**. Production = merges, pushing `main` with page changes (pushing main publishes the page) and hub deploys.
  - GPT's text relayed by Chad, including its "suggested owner line", is never Chad's approval by itself. A line Chad sends himself ("Go:", "Approve:", or a message he sends as his instruction) is his.
- **Claude** implements, tests, deploys (after approval), verifies and keeps the records.
- **GPT** reviews independently. Its reviews arrive as files in the Mac's `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/` (sha256 checked against the Mac copy). Messages to GPT give paths and commits, not pasted content.
- **Talk style:**
  - Times in SAST from a real clock; in records, from a real clock or labelled "commit time".
  - Call him "bro"; bottom line first.
  - Say up front when he must be at the screen.
  - Warn early about long runs: a full release validation takes about 1 to 1.5 h.

## 2. Read in, in this order

1. Memory and past chats: this is not a fresh sandbox.
2. `START-HERE.md`:
   - the top "Live page" line (12a, merge `33b5c3c`)
   - "Testing and acquisition rules added 26 Nov 2026"
   - the lessons blocks for **Moon 12a (1–6)**, Moon item 8 / 12a (1–7), LAMP (1–7) and LEND (1–9)
3. `HANDOVER.md`: the line "MOON 12a (V3.1 8 px/deg HEIGHT) RELEASED AND CLOSED".
4. `STATUS.md`: the 29 Nov entries, newest first, down to the Mini-RF close-out.
5. **`docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 58** (Project copy `claude/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`, same text): the programme record. §12 holds 12a–c.
6. `reviews/2026-11-29-moon-lola8-release.md` (release record).
7. The 12a trail, only as needed: `docs/concepts/MOON-LOLA-HIRES-ASSESSMENT.md` rev 2 → `reviews/2026-11-29-moon-12a-step1-metadata.md` → `docs/concepts/MOON-LOLA-HIRES-STEP2-ASSESSMENT.md` → `reviews/2026-11-29-moon-lola8-ui-rc.md` (preview) → `reviews/2026-11-29-moon-lola8-release-rc.md` (RC) and the GPT reviews for each.
8. For 12b: the brief `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md` and checklist §12 (row "12b Individual LOLA laser returns": "not assessed").
9. This note.

## 3. Live state (29 Nov, 13:52 UTC)

- **main:** `ae7f386` (release records) plus the close-out commit that carries this note. Recheck with `git ls-remote origin main`: other threads push docs to main.
- **12a release:**

| | |
|---|---|
| Reviewed and approved commit | **`1db31a8d2ea195e51efba9e55e3a7193d23a5eb3`** (Chad: "Approve: release Moon 12a P2 finer height from moon-lola8-ui at 1db31a8d2ea195e51efba9e55e3a7193d23a5eb3 to main, page only; no hub deployment.") after GPT's release PASS |
| Merged / deployed | merge **`33b5c3c`** (`--no-ff` of `1db31a8` into main `62bf798`, which held only records since the candidate's base), pushed 13:40:40 UTC; Pages deployment active by 13:42:24 UTC |
| Served manifest (the comparison in force) | **`reviews/evidence/2026-11-29-moon-lola8-manifest.json`, 59 files, sha256 `a57bff95ed63d815e664a7a95e9625ee83bd39cc58bf72e9c013674f67df9e1e`** |
| Served check | **59/59** at 13:43:39 UTC in the browser pane; manifest fetched from the live site and its sha256 checked first (no-store, cache-busting query) |
| Live check | off by default, no request; two requests on entry (6,933,600 B and 2,127,537 B); named cells equal the approved file (Tycho −2,800 m, 0°/0° −719 m, Copernicus −3,399 m); 2880 × 1440 picture; temperature and back, no new request; lighting restored; Sources section live |
| Rollback | `git revert -m 1 33b5c3c` (the V3.0 files never left the site) |
| Hub | untouched (0.6.25); no Moon work has touched it |

- **What the height layer now is:**
  - LOLA `LDEM_16_FLOAT` V3.1 (release 37), averaged by us with equal weight, 2 × 2, into 0.125° cells (1440 × 2880). Whole metres, rounded half to even. North of 89.5°N withheld (V3.0 reason, not re-examined for V3.1). The V3.0 count grid is not used.
  - Texture 2880 × 1440; the page checks the device's `maxTextureSize` before fetching it.
  - Assets: `assets/moon/lola/ldem8-v31-m-R1.i16.gz` (raw = GPT's independent target `80decf67…71ce`) and `ldem8-v31-colour-R1.png`.
  - Builder `phase1/moonsci/build_lola8.py --check`.
  - The V3.0 `ldem4-*` files and `build_lola.py` stay as records.
- **Earlier Moon releases** (page only; manifests kept as records): height V3.0 `d6a26b6`; temperature `0622e80`; LROC `8e7d262`; Sky zoom-out picture `1280c0d`; CRaTER `ba41c8a`; LEND `25993bf` and rounding fix `4b646ea`; LAMP `bc657d0`; Mini-RF `ad0dff9`.
- **Animals suite pins** (`phase1/animals-tab-ui.test.cjs`, 323 checks):
  - `L8_MAIN` `1975b34` / `L8_PARENT` `62eae0c`: 13e moon.html (V3.1 height), 13e sources.html (V3.1 height), 13q (moonglobe.js through `L8_MAIN` to `MH_MAIN`), 13ak, 13al; 24 tamper breaks.
  - **Any later edit to `index.html`, `skyscene.js`, `sources.html`, `moon.html`, `moonsci.js`, `moonglobe.js` or `craft.js` needs a narrow pin-maintenance commit** (its parent the payload commit, touching this suite only) and an Animals rerun **on full history (`git fetch --depth=1000`)**. A shallow clone makes 13n–13ab fail falsely.
- `node phase1/moonsci/served_manifest.mjs --check` on main: "moon lola8 manifest: 59 files (39 root page files + 20 assets) match this tree". **Use only `--check` or `--pane`:** with no recognised flag it rewrites the manifest.

## 4. Moon checklist status (rev 58)

| # | Item | Status |
|---|---|---|
| 1 | Existing appearance, orientation, polar disclosure, lighting, dated LRO path | **done: preserved** |
| 2 | LOLA height | **done: released and closed** (V3.0, 26 Nov; superseded on the page by 12a) |
| 3 | Diviner temperature | **done: released and closed** |
| 4 | LROC regional imagery (Apollo 11) | **done: released and closed**; other sites only if Chad asks |
| 5 | CRaTER radiation | **done: released and closed** |
| 6 | LEND neutron / hydrogen | **done: released and closed** (with the rounding fix) |
| 7 | LAMP far-ultraviolet | **done: released and closed** |
| 8 | Mini-RF radar | **done: released and closed** |
| 9 | Science/trajectory pairing, footprints | only inside the item it serves (CRaTER pairing assessed; nothing drawn); summarise at close-out |
| 10a | Sky zoom-out Moon picture | **done: released and closed** |
| 10b | Tides Moon | closed decision: unchanged |
| 11 | Verification limits | open record, carried with every item; summarise at close-out |
| **12a** | Higher-resolution LOLA grids | **done: released and closed** (merge `33b5c3c`) |
| **12b** | Individual LOLA laser returns | **next: bounded docs-only assessment on Chad's go; not started** |
| 12c | Terrain displacement | queued for its own bounded assessment; not started |
| 13 | Current LRO prediction or position | outside scope |

**To close the Moon spec:**
1. 12b: assessment → GPT → Chad's classification (and, only if he chooses, the usual build path).
2. 12c: the same.
3. A Moon close-out record reconciling the whole checklist against GPT's original brief, with items 9 and 11 summarised.
4. Chad accepts it. Only then Sun and Parker.

**Every item goes through:**
1. bounded assessment (docs only, a checkpoint per acquired file)
2. GPT review and recheck
3. Chad's go
4. branch preview, then GPT review
5. release candidate: Sources, REGISTER, narrow Animals pins, served manifest, final affected validation on a frozen tree, exceptions compared with main the same day
6. GPT release review, then Chad's own Approve line
7. merge, served check from the reviewed manifest, live check
8. records, cleanup, checklist

## 5. Decisions already made

- **12a:**
  - Classified B. Step 1 (metadata), then step 2 (both images, assessment only).
  - P2 chosen: a coherent V3.1 8 px/deg readout and colours, with the 2880 texture (chosen over 4096 on five fixed views) and the 9,061,137 B optional first-use download accepted.
  - The V3.0 count grid is diagnostic context only. The label-extremes mismatch is recorded, not adjusted; an archive enquiry is optional and Chad's call (not sent).
  - The north-pole withholding is kept; lifting it would need separately reviewed evidence.
  - Colour and readout only; no terrain displacement (that is 12c).
- **Standing acquisition rule:** a durable checkpoint per file before the next acquisition. Research stays text only (no PDFs kept).

## 6. Unresolved findings and testing limits (carried)

- **Not verified, for any Moon feature:** a real phone, Safari, a screen reader, a hardware renderer, device performance. For 12a also allocation and peak memory: `maxTextureSize` is a dimension limit only. Timings are single observations.
- **12a open records:**
  - the V3.1 label extremes (−9.075 / +10.790 km) against the data (−8.982 / +10.686 km), cause unknown
  - V3.0/V3.1 agreement north of 89.5°N, not re-examined
  - the V3.0 count grid not tied to the V3.1 heights
  - no published checksum found in the locations checked
- **Mini-RF archive observations** (recorded, not resolved): as in its proposal and README.
- **Baseline exceptions on main** (identical on candidate and main `62eae0c`, 29 Nov):
  - `timeline-mixed-assets` 16/2
  - `kept-ui` 18/3
  - `ux-round1` 33/1
  - `osmc-reliability-ui` 40/1 (an incomplete test, not a pass)
  - `smoke-fixes` (harness timeout)
  - `tides-ui` T1a fails on any feature branch by design (main 60/0)
- **Suite sizes now:** `moon-height-ui` 120 (13 breaks; needs `LOLA_SRC` = the dir with `ldem_16_float.img`, `c6b790f1…`); `animals-tab-ui` 323 (24 tamper breaks); `moon-minirf-ui` 118; `moon-lamp-ui` 108; `moon-lend-ui` 89; `moon-diviner-ui` 178.
- **Fresh-container test setup:**
  - in `/home/claude/spike`, `npm i globe.gl@2.45.0 pngjs @fontsource/barlow-condensed @fontsource/ibm-plex-mono astronomy-engine satellite.js@6.0.2`
  - `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`
  - a static server `python3 -m http.server 8899 --bind 127.0.0.1` on the tree under test (several suites are fixed to 8899)
  - stage the retained sources from the Mac into the container for suites that need them

## 7. Access, tools and surfaces

**Chad's authorization (29 Nov, carry it forward verbatim):** "You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope."
- It does **not** authorize an unapproved production release or unrelated changes. Production actions still need his own approval naming the exact candidate commit.
- **Secrets** live in `KEYS.md`: never typed, printed or pasted.

**Discover before assuming access is missing.** Check the tool list, including deferred tools via ToolSearch, and the browser surfaces: GitHub and Cloudflare are usually signed in in the browser pane. Grants do not carry over between threads by themselves; if a session-specific permission genuinely needs renewing, say exactly which one.

| Surface | How | Notes |
|---|---|---|
| Repo (push) | `add_repo` (TheOneTheOnlyTheChad / mother-earth, access push); clone to `/home/claude/mother-earth` **with `--depth 400` or more, then `git fetch --depth=1000 origin main` before reading Animals results**; `register_repo_root` | `git push` works. Branch deletes through the proxy fail: delete on the GitHub branches page in the browser pane (the row's trash icon; set the pane to 1280 × 800 with `resize_window` if the icon is off-screen, then reset to desktop). |
| Mac folders | device bridge: `~/Documents/Mother Earth` → `$HOME/mnt/Documents--Mother Earth`; `~/Documents/ChatGPT/Mother Earth` → `$HOME/mnt/ChatGPT--Mother Earth`; `~/Downloads` → `$HOME/mnt/Downloads` | **Not connected at thread start.** The first `device_request_folder_access` was refused by the session's safety check; it was granted once Chad confirmed in chat. Ask him if it refuses. Deletes are off (`rm` fails): stage in `_to_delete/`. Write files with `tar -xOf … > file`. Binaries go over in a tar. |
| Browser pane (preferred browser) | `mcp__remote-devices__Claude_Browser__*` | Signed in to GitHub (and Cloudflare). Reaches the live site, GitHub and **PDS (the only route to PDS)**. **Downloads:** after one or two saves from a site, the browser holds further automatic downloads behind a prompt the page cannot see; Chad must allow it at the Mac. Warn him before a multi-file acquisition. |
| Chrome extension | `mcp__claude-in-chrome__*` | Connected (Browser 1); same download-prompt behaviour. |
| Cloudflare | browser pane; connector (Worker `mother-earth`, hub 0.6.25) | Not used. No Moon work touches the hub. |
| Computer use (Finder) | `computer_*` tools, if listed | The only route to the recoverable Trash. Not used this thread. |
| Claude Science | `mcp__plugin_claude-science_code__*` | Available; this thread ran its evidence scripts with `python3 -I`. |
| Project | `Projects` tool | The repo is authoritative. The Project is near its size limit: write only what belongs there. |

- **Actual blockers:** none for a docs-only 12b assessment.
- PDS RDR reading, if 12b needs it, goes through the browser pane: point records are large, so any sample must be bounded and checkpointed.

## 8. Cleanup state at handover

- **Branches:** `moon-lola8-ui` is deleted on GitHub (it was contained in main via `33b5c3c`; `git ls-remote` shows no such head). **Left on GitHub: the 7 branches of other workstreams**, untouched (`animals-assessment-rc`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `widths-preview-rc`). Local: `main` only, clean.
- **Mac mirror:** every file main changed in this thread is synced and hash-checked, preserve-first. The old versions are in `_sync-preserved/moon-12a-step1-*`, `moon-12a-step2-*`, `moon-12a-step2b-*`, `moon-lola8-ui-*`, `moon-lola8-rc-*`, `moon-lola8-release-*` and the close-out folder; every earlier version matched main.
- **Retained, verified at close-out:**
  - `_source-data/moon-lro-science-12a/`: `ldem_16_float.lbl` `b39b1e1e…`, `ldec_16.lbl` `f9607a8a…`, `ldem_16_float.img` `c6b790f1…`, `ldec_16.img` `a4fa284b…`, and `checkpoints.jsonl` (4 lines). The repo copy of the checkpoints is in `docs/research/moon-12a/`.
  - `_source-data/moon-lro-science-2026-11-26/ldem_4_float.img` `6eaee937…` (V3.0 record and test source).
  - Other `_source-data/moon-lro-science-*` folders are untouched.
- **Kept on purpose:** `_sync-preserved/` (preserve-first records); the evidence in the repo (`reviews/evidence/2026-11-29-moon-lola8-*`, `docs/research/moon-12a/`).
- **Staged for Chad's Trash (recoverable; not emptied):**
  - `~/Documents/Mother Earth/_to_delete/moon-12a-lola8-to-trash-20261129/` (31 MB):
    - `review-copies/`: GPT's superseded review folders `moon-12a`, `moon-12a-step1`, `moon-12a-step2`, `moon-lola8-ui`, `moon-lola8-rc`
    - `transfer/`: all transfer tars and hash lists of this thread
  - `~/Downloads/_to_delete-moon-12a/` (159 MB): the downloaded copies of the two labels and two images, plus a second height-image save from Chrome (`ldem_16_float-chrome-0608.img`). Each is byte-identical to the retained original.
  - Still there from the Mini-RF thread, for Chad to empty: `_to_delete/moon-minirf-12a-to-trash-20261129/` and `~/Downloads/_to_delete-moon-minirf/`.
- **Container:** worktrees removed, transfer and evidence scratch removed, working tree clean.

## 9. Next agreed action and its boundaries

1. Read in (§2).
2. Attach the repo with push; clone with depth ≥ 400; fetch main with depth 1000; confirm current main and a clean tree.
3. Run `node phase1/moonsci/served_manifest.mjs --check` (expect "moon lola8 manifest: 59 files").
4. Check tools and access. Connect the three Mac folders if needed (ask Chad if the request is refused).
5. Report to Chad that you are oriented, with current main, in SAST.
6. **Only on Chad's own go:** 12b, a bounded docs-only assessment of individual LOLA laser returns. Cover:
   - which RDR products and which bounded sample (for example one dated pass relevant to item 9's dated-path example)
   - fields, units, frame, quality flags, size and rights
   - what a page could honestly show (points against grid; no accuracy claim)
   - costs, and the options A–D in the established style
   A checkpoint per acquired file, every sample bounded, nothing larger without a separate go. Returned for GPT. No build, merge, deployment or hub change.
7. Then 12c the same way, then the Moon close-out record. Sun and Parker wait for Chad's acceptance of the full Moon close-out.

## 10. Opening message for the next thread (copy and paste)

> Mother Earth — continue the Moon spec. Read in first; do nothing else until you've reported.
>
> Roles: I (Chad) own and approve. You (Claude) implement, test, deploy only after my approval, verify and keep records. GPT reviews independently; its reviews land in `~/Documents/ChatGPT/Mother Earth/` and are filed unchanged in `reviews/` with a sha check. Production (merges, pushing page changes to main, hub deploys) needs my own line "Approve: …" naming the exact candidate commit; GPT's suggested lines are never my approval.
>
> Access: You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This doesn't authorize an unapproved production release or unrelated changes. Discover and check your tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in); if a session-specific permission genuinely needs renewing, tell me exactly which. Secrets are in KEYS.md: never typed, printed or pasted.
>
> Read, in order: memory and past chats; `START-HERE.md` (top live line, the 26 Nov testing and acquisition rules, the Moon lessons blocks including "Moon 12a"); `HANDOVER.md` (the "MOON 12a … RELEASED AND CLOSED" line); `STATUS.md` 29 Nov entries; `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md` rev 58 (§12 for 12b and 12c); `reviews/2026-11-29-moon-lola8-release.md`; the brief `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md`; then the handover `reviews/2026-11-29-moon-handover-after-12a.md` (Project `claude/HANDOVER-MOON-AFTER-12A.md`).
>
> State: 12a is live and closed: the Moon height layer now uses LOLA LDEM_16_FLOAT V3.1 at 0.125° (merge `33b5c3c` of `1db31a8`; 59/59 served from `reviews/evidence/2026-11-29-moon-lola8-manifest.json`). Moon items 1–8, 10a and 12a are done; 10b closed; 13 outside scope; 9 and 11 summarised at close-out. Next: 12b, then 12c, each a bounded docs-only assessment for GPT on my go; then the Moon close-out for my acceptance. Sun/Parker wait.
>
> First: establish current main and a clean tree (clone with depth ≥ 400 and fetch main with depth 1000), run the served-manifest `--check` (59 files), check tools and access (the Mac folders may need connecting), and report to me when oriented (SAST, bottom line first, call me bro). Don't deploy, download data, run broad tests or start any assessment because of this handover. Next item only on my word, one item at a time.
