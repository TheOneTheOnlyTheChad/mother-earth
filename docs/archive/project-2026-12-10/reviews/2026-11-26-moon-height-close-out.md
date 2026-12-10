# HANDOVER — Mother Earth: continuing the Moon globe and LRO science spec (next: Diviner)

Written 26 Nov 2026, 10:33 SAST / 08:33 UTC (clock reading), at the end of the Moon height thread. Paste the whole note into the next thread.

**Before anything else:** read memory and search past chats. This is not a fresh sandbox. Then read, in this order:
1. `START-HERE.md`
2. `HANDOVER.md`, the block "MOON HEIGHT, CLOSED OUT"
3. `STATUS.md`, the 26 Nov entries
4. **the checklist `docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`**

## 1. What this thread does

- **The Moon spec is still open.** The thread that just closed released the **LOLA height layer only**. GPT's original brief, `docs/concepts/MOON-LRO-SCIENCE-BRIEF-GPT-2026-11-25.md`, still has open items. Chad widened the scope on 26 Nov to every page that shows the Moon.
- **Sun and Parker wait.** That work waits until every Moon checklist item has a recorded outcome and Chad accepts the Moon close-out. Do not start it.
- **First task:** the **Diviner assessment and proposal**, docs only, **not a build** (checklist §3). Return it for GPT's review.
- **After Diviner:** the remaining items one at a time, in Chad's order. Each approved implementation goes through:
  1. assess
  2. propose
  3. GPT review
  4. build and review
  5. Chad's own release approval
  6. deploy and verify
  7. records and cleanup
  8. next item
- **Assessing items:**
  - Never label an unassessed item "infeasible".
  - Try suitable sources first.
  - Park an item only when it is genuinely blocked, with the reason and a revisit condition.
  - "Parked for the height release" meant deferred from that release only.
- **Outside the original scope:** higher-resolution LOLA, individual laser returns and terrain displacement are options for Chad to classify, not automatic builds. Current LRO prediction stays outside scope unless Chad expands it.

## 2. Standing rules

- **Roles:** Mother Earth is Chad's personal control centre: non-commercial, not public, no ads. Chad owns and approves; Claude implements; GPT reviews independently.
- **Approvals:** nothing merges or deploys without **Chad's own "Approve: …" line naming the exact final commit**. GPT's text relayed by Chad is never Chad's approval. End any message that needs a production action with a ready Approve line. Pushing `main` publishes the page.
- **Git:** never force-push.
- **Secrets:** they live in KEYS.md. Never type, print or paste them.
- **The repo is public:**
  - no phone, email or precise address
  - research stays text only: no PDFs and no sample binaries committed
- **Times:** STATUS and HANDOVER times come from a real clock (`date -u`), or are labelled "commit time".
- **Mac:**
  - `rm` is blocked: move files into `_to_delete/` with mv. Chad empties it.
  - Preserve before overwriting, and check each preserved copy against the commit it should match.
- **Hub and collector:** no change just because data are public.
- **Talking to Chad:** use SAST, call him "bro", give the bottom line first, no apologies. Say up front when he's needed at the screen.
- **GPT:**
  - Messages for GPT give repo paths and the commit, not pasted content.
  - Read GPT's reviews from the Mac folder `ChatGPT/Mother Earth/` and file them unchanged in `reviews/`.
- **Branches:** delete merged branches yourself on the GitHub branches page in the browser pane. Leave other threads' branches alone. No blanket pruning, no permanent deletion.
- **Close-out (START-HERE §9):**
  - move the `_review` copies into `_to_delete`, keeping evidence such as screenshots outside it
  - delete the merged branch
  - sync the Mac preserve-first and rerun the manifest check
  - leave every worktree clean
  - update STATUS in the repo and the Project's `claude/STATUS.md`, plus HANDOVER and the checklist
  - write the handover
- **Other sessions:** other Claude sessions (the Animals thread) push docs commits to `main` at the same time. Always `git pull --ff-only` or `--rebase` before committing, and recheck main before syncing.

## 3. Live state (26 Nov, 08:33 UTC)

- **main:** `e0901b9`, docs only after the release. Recheck it; other threads push.
- **Live page release:** Moon height, merge `d6a26b6` of `moon-height-rc` at `afb42d5` (08:05:37 UTC commit time). Page only; no hub, R2, D1 or collector change.
  - Rollback: `git revert -m 1 d6a26b6`, on an Approve line.
  - Release record: `reviews/2026-11-26-moon-height-release.md`.
  - Live smoke passed: the layer switches on and off; the centre reads −722 m; the polar cap reads as withheld.
- **Served-hash comparison now in force:** `reviews/evidence/2026-11-26-moon-height-manifest.json`, 42 files (35 root `.html`/`.js`/`.css` + 7 assets).
  - Verified **42 of 42** live at 08:10:44 UTC in the browser pane.
  - `node phase1/moonsci/served_manifest.mjs --check` checks the local tree (passes in the workspace and on the Mac at `e0901b9`).
  - `--pane` prints the script to run in a browser-pane tab on the live site.
  - The Tides manifests stay as their release records.
- **Hub:** unchanged by this thread.
- **Branches:** `moon-height-rc` deleted (GitHub and local). Other threads' branches remain.
- **Animals suite pins** (`phase1/animals-tab-ui.test.cjs`): `MH_MAIN` `83f7c32` / `MH_PARENT` `97815dd`, checks 13e (`moon.html`, `sources.html` height section), 13q (`moonglobe.js`), 13r, 13s.
  - **Any edit to `moon.html`, `moonglobe.js` or `sources.html` must move these pins** in a narrow maintenance commit.
  - Run the Animals suite and its breaks.

## 4. What the height release added (for orientation)

- **Page files:**
  - new `moonsci.js` (`60ebc1c9…ebfeb`) and `moonsci.css`
  - edits to `moon.html`, `moonglobe.js` (height hook, `litTo`, click via `toGlobeCoords`, polar cap polygon) and `sources.html` (`#moonheight` plus shortcut)
- **Assets** in `assets/moon/lola/`, fetched only when height is switched on (2,578,646 B, accepted by Chad):
  - `ldem4-m-R1.i16.gz` (1,776,231 B, `af445001…7d43d`)
  - `ldem4-colour-R1.png` (802,415 B, `e9281ca2…3a58`)
  - `SOURCE.json`
- **Build:** `phase1/moonsci/build_lola.py` (`--check` must be byte-identical; it refuses any source other than the pinned file).
- **Source records:** REGISTER LOLA entry (marked live), `sources.html#moonheight`, `assets/moon/lola/SOURCE.json`.
- **Rendering:**
  - The Moon globe redraws continuously while idle (216–269 draws per 5 s before the release).
  - Height on adds the cap draw (release-candidate run: 239 off, 484 on).
  - **Idle pausing was not delivered**; it is a separate later question for Chad.

## 5. Tests and limits

- **Suites at release (headless Chrome, SwiftShader):**

  | Suite | Passed / failed |
  |---|---|
  | `moon-height-ui` | 110/0, 12 breaks caught |
  | `animals-tab-ui` | 292/0 |
  | `moon-globe` | 67 |
  | `moon-lit` | 138 |
  | `moon-lro-path` | 68 |
  | `moon-light` | 27 |
  | `skycraft-ui` | 77 |
  | `smoke-fixes` | 113 |
  | `desktop-overflow` | 286 |
  | `tides-nav` | 2,882 |

  The build `--check` and the manifest `--check` were also OK.
- **Not verified:** real phone, Safari, screen reader, hardware renderer. Keyboard access to the polar cap is not claimed. Draw counts are not energy or CPU measurements.
- **Fresh-container test setup:**
  - In `/home/claude/spike`: `npm i globe.gl@2.45.0 playwright-core pngjs @fontsource/ibm-plex-mono@5 @fontsource/barlow-condensed@5`, plus `astronomy-engine satellite.js@6.0.2` for the Sky and orbital suites (START-HERE has the full list).
  - Playwright: `/opt/npm-tools/node_modules` had it at the end of this thread. If it is missing, put a shim at `/home/claude/node_modules/playwright/index.js` that requires `/home/claude/spike/node_modules/playwright-core` and launches `/usr/bin/google-chrome`.
  - Run with `NODE_PATH=/home/claude/node_modules:/opt/npm-tools/node_modules:/home/claude/spike/node_modules`.
  - Page server: `nohup python3 phase1/serve-core-on.py &`, port 8899, run from the repo root. It dies between sessions; restart it.
  - Python: `numpy` and `Pillow` for `build_lola.py` and `assess_samples.py` (`pip install --break-system-packages numpy pillow` if missing). Run scripts with `python3 -I`.

## 6. Source data and evidence locations

- **Repo (text only):**
  - `docs/research/moon-lro-science/`: `SAMPLES.md` (§1 archive rechecks, §2 LOLA, **§3 Diviner**, §5 rev 2 additions), `assess_samples.py`, `measure_browser.cjs` and their outputs
  - proposal `docs/concepts/MOON-LRO-SCIENCE-PROPOSAL.md` rev 2.1 (§8 Diviner commitments, §9 not in scope, §11 notes for the Sun thread)
  - all reviews and packets in `reviews/2026-11-26-moon-*`
- **Mac, `Documents/Mother Earth/_source-data/moon-lro-science-2026-11-26/`:** the real samples (not committed), with hashes in SAMPLES.
  - LOLA: `ldem_4_float.img/.lbl`, `ldem_4.img/.lbl`, `ldec_4.img/.lbl`, `ldem4-m-candidate.i16.gz`
  - **Diviner GCP:** `gcp_00n10n_rows0-19199.tab` (`b1f930da…ba97`) and `gcp_80n90n_rows0-19199.tab` (`9c1de725…6264`)
  - To use them in a new container, stage them with the device tools and check the hashes against SAMPLES.
- **Mac, `Documents/Mother Earth/research/moon-lro-science/moon-height-rc-preview-screenshots/`:** the five preview screenshots (kept outside `_to_delete`).
- **Mac, `Documents/Mother Earth/_to_delete/20261126-moon-height-close-out/`:** the merged branch tree and preserved pre-sync copies at `97815dd`, `55bb143`, `96a931d`, `137c40e` and `5bd1e9a`. All of them matched their commits, so there were no local edits. Chad empties this folder.
- **Mac, `ChatGPT/Mother Earth/`:** GPT's files.
  - Moon files there: the brief (`MOON-LRO-DATA-ASSESSMENT-AND-BRIEF-2026-11-25.md`, with `MOON-FAR-SIDE-CHECK-2026-11-25.jpg`), the preview review (`MOON-HEIGHT-RC-REVIEW-2026-11-26.md`) and the release review (`MOON-HEIGHT-RELEASE-RC-REVIEW-2026-11-26.md`, sha256 `e01922f1…df73`).
  - The two proposal reviews came as text pasted by Chad, not as files.
  - All four reviews and the brief are filed unchanged in the repo.
  - Also there: `SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md`, for later only.

## 7. Access and how data were reached

- **Mac folders:** connected through the device bridge.
  - `~/Documents/Mother Earth` is mounted in the device shell as `$HOME/mnt/Documents--Mother Earth`. It is a plain mirror, not a git checkout.
  - `~/Documents/ChatGPT/Mother Earth` is mounted as `$HOME/mnt/ChatGPT--Mother Earth`.
  - If they are not connected, ask once with `device_request_folder_access`.
- **Mac sync route:** in the device shell, fetch `https://raw.githubusercontent.com/TheOneTheOnlyTheChad/mother-earth/<commit>/<path>`. Before replacing a file:
  1. check the file's current sha against the earlier commit
  2. move it into `_to_delete/<date>-…/preserved-<commit>/`
  3. download the new file and check its sha
- **GitHub:**
  - Pushing from the workspace git works.
  - The `gh api` Pages-build path is refused by the proxy, so verify publication with the served-hash check in the pane.
  - Branch deletes go through the GitHub branches page in the browser pane. In a narrow pane the delete button is an icon labelled by a hidden "Delete branch" span: find the button through its `aria-labelledby`, scoped to the right row.
- **PDS archives** (pds-geosciences.wustl.edu): both shells get a 403 from the proxy, so **only the browser pane reaches PDS.**
  - Fetch in the pane (range requests work; HTTP 206 confirmed) and hash there.
  - Copy the data to the workspace as base64 pieces of about 512 KB, printed with the marker `@@X@@TAG:start:b64@@E@@`.
  - Reassemble with a small script that scans `/tmp/claude-tool-results/*/*.txt` for that marker, writes each piece at its offset into a buffer of the known total size, and reports coverage. In this thread it was `/home/claude/tools/grab.py OUT TOTAL TAG`; recreate it if the container is new.
  - Check the reassembled file's sha against the pane's hash.
  - No ODE job, account or email is used.
- **Browser:** the built-in browser pane (Chad's preferred browser) for the live site, PDS, GitHub pages and served-hash checks.
  - GitHub and Cloudflare are signed in there. The Chrome extension is also available.
  - The workspace cannot reach `github.io`, so live checks run in the pane.
  - `git push --delete` from the workspace fails, so branches are deleted on the GitHub page.
  - The workspace git proxy sometimes returns 503: retry, or use the Mac shell, which reaches public GitHub.
- **Previous thread's opener:** the Project doc `claude/HANDOVER-MOON-LRO-SCIENCE.md`, kept as history. It holds the full inventory of Moon pages, the files shared with the Sun feature (`craft.js`, `sunglobe.js`, the Tides and Sky scenes) and the earlier START-HERE section pointers (§4w, §4x, §4z, §4aa, §4m/§4y).

## 8. The checklist (`docs/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`, rev 1; Project copy `claude/concepts/MOON-LRO-SCIENCE-CHECKLIST.md`)

| # | Item | Status |
|---|---|---|
| 1 | Existing appearance, orientation, polar disclosure, lighting, dated LRO path | done: preserved (evidence recorded) |
| 2 | LOLA elevation layer | done: released and closed |
| 3 | **Diviner** | **next**: partly assessed (GCP product, samples, missing-value rules, ~117 MB per one-hour window by ranged fetch vs 2.81 GB whole; averaging, local time, polar and coverage decisions open) |
| 4 | LROC regional imagery | to assess (one bounded example) |
| 5 | CRaTER | to assess (spacecraft-based meaning) |
| 6 | LEND | to assess (hydrogen is not confirmed ice) |
| 7 | LAMP | to assess |
| 8 | Mini-RF | to assess |
| 9 | Pairing and footprints | only where an example benefits, with verified time, frame and pointing. Lead, unchecked: Release 67 data periods include 10–11 June 2026 |
| 10a | Sky textured Moon | to assess and decide (rev 1 option S1 is the starting point) |
| 10b | Tides Moon | closed decision, unchanged |
| 11 | Verification limits | carried with every item |
| 12 | Higher-resolution LOLA, laser returns, terrain displacement | options for Chad to classify |
| 13 | Current LRO prediction | outside scope |

Update the checklist (status, evidence, decisions) every time an item moves, in the repo and in the Project.

## 9. First steps for the next thread

1. Read memory and past chats, then START-HERE, HANDOVER, STATUS and the checklist.
2. `git pull`; confirm main and that the worktree is clean; rerun `served_manifest.mjs --check`.
3. Confirm the Mac folders are connected. Stage the Diviner samples and check their hashes.
4. Diviner, docs only (checklist §3 "Next bounded assessment"):
   - recheck the archive for newer or better-suited derived products
   - fetch a few more bounded GCP patches (far side, mid-latitude, south polar)
   - test a multi-range request
   - estimate the derived grid size and costs
   - draft the wording (brightness temperature, local-time window, compiled period, kept apart from calculated sunlight)
   - write the Diviner proposal
5. Return the proposal paths and commit for GPT's review. No build, merge or deployment until Chad's go and, later, his own Approve line.
