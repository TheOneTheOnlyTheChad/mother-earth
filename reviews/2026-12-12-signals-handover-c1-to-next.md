# Mother Earth: next-thread handover after the C1 thread (12 Dec 2026). C1 is accepted as a protected private preview, not public. Proposed next: C5 (docs-only assessment), on Chad's go. Orient, report and HOLD

12 Dec 2026 · Claude. Supersedes `reviews/2026-12-12-signals-handover-overview-histgate-to-next.md` (stays in Git). Project copy: **`claude/HANDOVER-CURRENT.md`** (replaced in place at each close-out). Close-out record: `reviews/2026-12-12-signals-closeout-c1.md`. Times are SAST. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` **v1.3**.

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
| Main | The C1 close-out records commit after `dc14c9b0297a93db4e74a92027b59f41c82ad618` (records only; the full sha is in the close-out reply and the next STATUS entry). **No C1 code on main.** Recheck with `git ls-remote`. |
| Last page release (unchanged) | **SIGNALS C4**: merge `fbafe04baa07efb7d3d46f74427d15ebbfca3a71` of RC head `b6af5058cf1ec6330d5ca928fec0cc528b2a76c3` (served candidate `ec8c2f8807647dbb405eb200e4c05bd1a412dd15`), 11 Dec, Pages #1402. |
| Manifest in force | `reviews/evidence/2026-12-11-signals-c4-rc-manifest.json`: 175 paths, 28,960 B, sha256 `cc969bba9555b6aca20ae4f4c94257f5d98986665dc6df3e234dff47a0100a9e` |
| Verifier in force | `reviews/evidence/2026-12-11-signals-c4-rc-live-verify.js`: 22,143 B, sha256 `451f8700d2abba76f06748b4e61b42a071888a6cb0bae6ff3d81d97b6c43ed06` |
| Last live results | Claude, 175/175 with `manifest_ok` (C4 release, settled site and C4 close-out, 11–12 Dec). Not re-run in the C1 thread (no served change). |
| Rollback of C4 | `git revert -m 1 fbafe04`, on Chad's authority |
| **C1 private preview (accepted, not public)** | Commit **`504a4ded598f5e955589fada755c160e6771e060`** on `signals-c1-build` (records head `b12010899abaf378419b09208383131698fd78d6`). Chad: "Approve: 504a4ded… as the protected private C1 preview, retaining lossless display v1." GPT focused recheck PASS (filed unchanged). |
| C1 Worker | `mother-earth-c1-preview` on chadoberholzer.workers.dev, version `89de899b`; variables `COMMIT` = `504a4ded…`, `ACCESS_TEAM`, `ACCESS_AUD` (no secrets); non-private paths proxied from GitHub raw at `COMMIT`; all responses `private, no-store`, `noindex`, `no-referrer`, `nosniff`; `worker.js` sha256 `6373a2b9d255c3cd2bb5d014b48e7c9ff04040497ac6c977fab78d10d8787c2c` (read back equal). |
| C1 lock | Cloudflare Access (Zero Trust Free team `empty-darkness-b9b9`, All traffic, Cloudflare-account-members policy, 24 h session) **plus** the Worker's own RS256 token check (iss, aud, exp, nbf). Signed out, every path (root, page, index, frames, guessed keys, module) goes to the Access login; GPT used Chad's signed-in Chrome. |
| C1 private storage | R2 `mother-earth-c1-preview` (public access disabled): `index-R1.json` (25,569 B, sha256 `69073b8a1cbafed1b853c5c467b1b29f1ae8a0e7f6d57ea77dfa1aabb103da9c`) and 60 `ci131-HHMM.webp` (3,840,846 B). Mac: `_source-data/signals-suvi/pilot/` (60 FITS + SHA256SUMS-60, renders, `c1-preview-outputs/` and `c1-preview-outputs-PRIVATE.zip` sha256 `e929b99b…5e0d`, CHECKPOINTS.md); `research/signals-c1/` (NCEI drafts, ReadMe clause extract). |
| C1 accepted caps (uncompressed) | bridge delta 700 B (671); module 16,000 B (15,640); index 26,000 B (25,569); frame 65,000 B (largest 64,654); worst-case first image 106,000 B in 3 requests (105,863; **137 B headroom: measure later changes against the sum**); all frames 3,900,000 B (3,840,846). X-ray first open 41,917 B under its 50,000 B cap. |
| Branches | `main`; O3's seven; O8 `signals-c13-assessment` `45bc9f0`, `signals-c13-ui` `4ede7af`; **O9 `signals-c1-assessment` `c20defa8`, `signals-c1-build` `b1201089`** (kept; not ancestors of main). Twelve in all. |
| Hub | 0.6.25, untouched |
| Open privacy item O7 | GitHub's cached pre-cleanup C8 commits; Chad's Support decision, unresolved. |

## 4. Reading order
1. Memory, then the Project's `preferences.md` memory file.
2. `START-HERE.md` (§2 live state incl. the C1 preview row; §6 the open-items register).
3. `docs/WORKING-RULES.md` and `docs/workflow/MOTHER-EARTH-WORKFLOW.md` v1.3.
4. This handover.
5. `docs/PROJECT-INDEX.md`; `STATUS.md` top entries.
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.70** (§1, §2 C1 and C5, §3, §4c, §8, §9), `docs/concepts/SIGNALS-CHECKLIST.md` **rev 167**, the master spec.
7. For C5 (only when Chad gives the go): plan §2 C5; `docs/concepts/SIGNALS-EARTHSCOPE-15DEC-DECISION.md` rev 2; the released §6 seismic records (Türkiye M7.8 at Sutherland, II.SUR).
8. C1 detail, only when needed, **on the C1 branches** (`git show origin/signals-c1-build:<path>`): `docs/concepts/SIGNALS-C1-PREVIEW-BUILD.md` (§9 R1–R5, §10 acceptance), `SIGNALS-C1-SUVI-PAIRING-ASSESSMENT.md` rev 2, `SIGNALS-C1-PILOT-RESULTS.md`, `SIGNALS-C1-FULL-RESULTS.md`, `SIGNALS-C1-D6-COMPARISON.md`, and the seven `reviews/2026-12-12-signals-c1-*-gpt.md`.
9. Older material: `docs/archive/PROJECT-ARCHIVE-INDEX-2026-12-10.md`.

## 5. The lean Project
- 8 documents: `claude/START-HERE.md`, `claude/WORKING-RULES.md`, `claude/MOTHER-EARTH-WORKFLOW.md`, `claude/PROJECT-INDEX.md`, `claude/HANDOVER-CURRENT.md`, `claude/concepts/SIGNALS-COMPLETION-PLAN.md`, `claude/concepts/SIGNALS-CHECKLIST.md`, `claude/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`.
- At the C1 close-out the C1-thread working copies of the plan and checklist were replaced by main's rev 1.70 / 167; HANDOVER-CURRENT, START-HERE and PROJECT-INDEX were replaced from main. Measurements in the close-out record.

## 6. Folders
- **Repo** `TheOneTheOnlyTheChad/mother-earth` (Pages serves main).
- **Mac mirror** `~/Documents/Mother Earth` mirrors **main only** (no C1 code), synced preserve-first at this close-out.
  - `_review/`: the eight C1 packets cleaned; 35 unique files kept in `_review/_retained-signals-2026-12-12-c1/` with `RETAINED-LOG.txt`; 24 Git-identical copies deleted.
  - `_source-data/signals-suvi/` and `research/signals-c1/` are **PRIVATE** (never commit or publish).
  - `_to_delete/` is Chad's to empty.
- **GPT's folder** `~/Documents/ChatGPT/Mother Earth/`: originals untouched (C1 reviews read there, filed unchanged on the C1 branches).
- **Private, Mac only:** `docs/WORKING-RULES.md` §8, plus the C1 items above.
- **Collector folder:** `~/mother-earth` (KEYS.md). Never probe it.

## 7. Fresh-container setup and expected results
- **Setup:** full-history clone; `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`; `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` in `/home/claude/spike`.
- **Never delete `/tmp/code-sign`.** Clean only named scratch paths.
- **Commits:** author of `main`; push with `git -c push.negotiate=true push`.
- **Servers:** `python3 -m http.server 8899 --bind 127.0.0.1`; `python3 phase1/serve-core-on.py` for `smoke-fixes`.
- **Expected results on main** (rerun only when a change touches them): `signals-overview-ui` 46/46; `historical-gates.test.cjs` 40/0; `signals-ui` 66/0; `signals-gw-ui` 179/0; `signals-animals-ui` 108/0; `signals-nav` 3,886/0; `smoke-fixes` 114/0; `signals-swelldir-ui` 82/0; `signals-bandplan-ui` 80/0; as in the earlier handovers.
- **C1, on `signals-c1-build` at `504a4ded` only** (Claude's runs, 12 Dec): `signals-suvi-ui` 78/0 (needs the private outputs served by `phase1/signals/suvi-preview-server.mjs <dir> 8898`), `worker.test.mjs` 18/0, `build-suvi.test.py` 17/0, solar-ui 76/0, c8-solar-ids 29/0, signals-ui 66/0; 14 breaks each exit 1. Logs on the Mac in `_review/_retained-signals-2026-12-12-c1/signals-c1-preview-r2/logs/`.
- **Served comparison on a clean export:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-11-signals-c13-rc-manifest.json --out reviews/evidence/2026-12-11-signals-c4-rc-manifest.json --check` gives "equal: 175 paths; added 2, changed 3, removed 0".

## 8. Exceptions, limits, owner decisions and remaining work
All carried in **`START-HERE.md` §6** with IDs and sources.
- **C1 public activation is gated**, in this order of dependence: NOAA/NCEI's answer on reuse (D4: enquiry sent, response pending; no duplicate or follow-up email automatically); the XRS byte-identity check **at or after 18 Dec 2026** (both files 346,913 B, sha256, plus a same-size changed-content control; on Chad's go); a public RC built from the accepted preview (no derived images in the public repo until D4 allows); GPT's final public-release review; Chad's exact-candidate public Approve line. No further SUVI downloads.
- **C1 limits carried:** 137 B headroom on the first-image sum; GPT's lifecycle probes are not browser memory measurements; GPT's signed-in smoke was bounded (not an all-60 walk; Claude's all-60 walk passed); the duplicate SUVI transfer (178,312,320 B against 89,156,160 B approved) stays disclosed.
- **SIGNALS remaining (each on Chad's go):** C1 (public activation, gated), **C5 proposed next**, C6, C7, C9, C11, C12, C14 (C10, C11-route, C14-route, C15 blocked by access or external response; C16 by evidence); C3b optional; §11 receiver capture cancelled.
- **Verification work:** V1–V4 (devices, browser), G11, F11, L13, A12; not-freshly-re-proven sets; Sources at 320 px; phones, Safari/iPhone, VoiceOver, real bfcache, slow networks.
- **Carried from C4 (not fixed):** principal-checkbox reset through the missing half-hour; the `11fcc552` commit-message slip (history not rewritten); module headroom 304 B; science limits as recorded.
- **Owner decisions:** O1 Privacy 1; O2 Privacy 2; O3 seven kept branches; O4 resolved; O5 external routes; O6 ATAP (follow-up only after 15 Jan 2027, drafted to Chad first); O7 C8 cached commits; O8 two C13 branches; **O9 two C1 branches**.
- **Rechecks:** NOAA GOES XRS re-release 18 Dec; Zenodo, ScienceBase and ICASA yearly; SARAO and NOAA NRS/HMD before any rebuild; other features' queued items (START-HERE §6.4).

## 9. Next agreed action
- **The next thread orients** (preferences, memory, past chats, this handover; repository attached with push and verified; main by `git ls-remote`; bounded C4 served-manifest check; access discovery incl. scoped delete probe), reports in a few lines, then **HOLDS**.
- **Proposed next item (not started): C5**, a bounded **docs-only** assessment of a second seismic station for the §6 Türkiye M7.8 example, on its own branch from current main, for GPT's review. It starts only on Chad's go. EarthScope authentication applies from 15 Dec; Chad's free account exists.
- Receiving this handover authorises no deploy, acquisition, contact, broad test run, assessment or feature. GPT continues in its current reviewer thread.

## 10. Opener
In the close-out reply.
