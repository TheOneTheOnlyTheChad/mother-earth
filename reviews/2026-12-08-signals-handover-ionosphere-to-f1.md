# Mother Earth: next-thread handover after the overview (C0) and §9 ionosphere (C17) releases (8 Dec 2026). Next programme: F1 focused polish fixes, only on Chad's go. Orient, report and hold

8 Dec 2026 · Claude. This file supersedes `reviews/2026-12-08-signals-handover-after-programme-closeout.md` (kept). Project copy: `claude/HANDOVER-SIGNALS-IONOSPHERE-TO-F1.md`. Operational times are SAST (UTC + 2); science times stay UTC and are labelled. Every identity and count below was checked against the repository in this thread.

## 1. Roles and how Chad works
- **Chad** owns the project, chooses scope and approves production with his own "Approve: …" line naming the exact candidate commit.
- **Claude** implements, tests and prepares candidates; after that approval it deploys, verifies live and keeps the records.
- **GPT** reviews independently. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:** call him "bro". Bottom line first, then short sections. SAST for operational times. Tell him up front when he's needed at the Mac; warn before anything long.
- **Downloads:** give the exact files, purpose and size first, then wait for his go.
- **Email:** future emails are **drafts shown to Chad first**, sent only on his explicit send instruction. No provider follow-up without him.
- **Records:** printed clock times only (or a commit time labelled as such); hashes copied from committed bytes; GPT reviews and zips filed unchanged. **Before writing "not received", look in `~/Documents/ChatGPT/Mother Earth/`.**
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; the Pi stays home. **OpenSky pause accepted.** No hub, Pi or travel work.

## 2. Main, releases and in-force evidence
| | |
|---|---|
| Main at hand-over | Before this close-out: `32da27b0b855788fd7af8680978e52678542dc34` (`git ls-remote origin main`). The commit that carries this file is a **records-only** descendant; no served path changed after merge `dd93a33`. The next thread rechecks with `git ls-remote`; anything newer must also be records only. |
| Last release: §9 ionosphere activation (C17) with the 67-mark overview | Approved RC head **`aed762711d8ca2c654236139d75e94334600ab70`**; payload **`35bf378ab8e82b2e58321dc117d0a8d14fbe2989`**; merge **`dd93a331b0544a72101ee84cfac4136084ba4c48`** (tree = RC head); records `32da27b`. One permitted GR13L ionogram only. |
| Live verification (**Claude's**) | Manifest `reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json`: **162 paths**, 27,013 B, sha256 `756b72ab766634a7f06d01b99b016494e6715e984c54efe570ec8d80c615a965`. Verifier `reviews/evidence/2026-12-08-signals-iono-activation-rc-live-verify.js`: 20,627 B, sha256 `b51e76b752c72d857e737564385ff16ab1017c1f558ecf230e618bc858305a52`. **`manifest_ok` true, 162/162, 17:24:29–17:25:26 SAST, 8 Dec.** Smoke passed (record). |
| GPT | Final RC review **PASS** (filed unchanged). **Live smoke PASS, 8 Dec** (`reviews/2026-12-08-signals-iono-activation-live-smoke-gpt.md`, `1e646ded…4dcb`; evidence zip `466745bf…b1df`, MANIFEST 7/7): manifest and verifier pins, the six release paths (7/7 responses), focused UI. GPT did **not** run all 162 paths, a full regression, Safari, phones, VoiceOver, bfcache or transfer sizes. |
| Previous release: overview (C0) | RC head `2953308`, payload `19374f7`, merge `66d8d11`, records `48ac68e`; Claude 159/159 at 11:45:32–11:46:26 SAST. Its 159-path manifest is now historical; its ionosphere-404 expectations apply only to that disabled state. |
| Rollback | `git revert -m 1 dd93a33` (Chad's authority) returns to the overview release and its 159-path manifest; the ionosphere routes then 404. |
| Hub | **0.6.25, untouched, read only.** Per GPT's triage (`reviews/2026-12-08-hub-status-readonly-triage-gpt.md`): `/status` shows the latest row per job, not layer health; it ships degraded rows; no root cause beyond the Mac ships connect timeout is claimed. |
| Served comparison in force | The 162-path manifest and its verifier. A future release extends it: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json --out … --candidate … --verifier …`. |
| Served files (sha256 at main) | `signals.html` 114,437 `57b235a8…02ca`; `sources.html` 242,292 `f4e7c4e1…9ccd`; `signals-overview.js` 13,432 `eb07dee9…82a5`; `signals-iono.js` 6,189 `87df399d…0ede`; `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp` 19,256 `6f36e687…f4f6`; `assets/signals/ionosphere/SOURCE.json` 2,434 `0c673d1b…0b9a`. |

## 3. Reading order
1. `START-HERE.md`: §2 standing rules (incl. the testing rule), the top live lines, and the Signals pointer.
2. `STATUS.md`, newest first (8 Dec).
3. This file.
4. `reviews/2026-12-08-signals-iono-activation-closeout.md`.
5. `reviews/2026-12-08-signals-iono-activation-release-record.md` (and the overview's `reviews/2026-12-08-signals-overview-release-record.md`).
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.6** (§4 F1 and T1–T3) and `docs/concepts/SIGNALS-CHECKLIST.md` **rev 100** (blocks I-a–I-j and Q0–Q6).
7. Master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, unchanged.

## 4. Folders
- **Repo:** container clone `/home/claude/mother-earth` (re-clone in a new container after `add_repo` with push access); GitHub `TheOneTheOnlyTheChad/mother-earth`; Pages serves main.
- **Mac mirror (records and working copy):** `~/Documents/Mother Earth` (synced preserve-first at this close-out; earlier differing copies under `_sync-preserved/<tag>/`).
- **GPT's folder:** `~/Documents/ChatGPT/Mother Earth/` (reviews, evidence zips, openers). Originals untouched.
- **Private, Mac only, never commit or publish:**
  - `_source-data/signals-ionosphere/` (sample, payloads); `_review/2026-12-06-signals-iono-ui-preview-PRIVATE/` and `…-r1-PRIVATE/`; `_review/2026-12-08-signals-screens-PRIVATE/` (8 Chromium screenshots from the 8 Dec reviews);
  - `research/signals-correspondence/` (GIRO/LGDC, SANSA, Watkins; includes the SANSA thank-you, `SENT-2026-12-08-thanks-to-kate.txt`);
  - `_source-data/signals-radio/`. No receiver coordinates, identifiers, names, serial, range figures or address anywhere public.
- **Collector folder:** `~/mother-earth` (KEYS.md lives there; never type, print or paste secrets).

## 5. Decisions in force
- **C0 and C17 are complete and closed out. The rest of Signals is not.** Only the one permitted GR13L image is public; correspondence and every other image stay private.
- **Next programme: F1 focused polish fixes (§7), only on Chad's go.** Production needs his own Approve line naming the exact candidate commit.
- **§11 receiver capture is cancelled** and does not restart without a new go. OpenSky pause stands. No hub, Pi or travel work.
- **Completion items C1–C16** (plan §2) each need their own go; EarthScope's authentication change on 15 Dec affects C5 and C6.
- **Testing workflow (standing rule):** focused tests from the changed feature and its shared dependencies; reuse evidence when inputs are unchanged; prove new checks bite; broader packs only with a stated reason; disclose carried failures. Release boundary always: `build_iono.py check-activated` with its negative control; manifest extended from the in-force base; pinned verifier; Claude's live run after deployment.
- **Not authorised without Chad's go:** any assessment, download, build, broad test, merge, deployment, hub change, account, provider contact, hardware change or feature start.

## 6. Unresolved items (named, not resolved)
- **Privacy, Chad's separate decision:**
  1. GPT's 6 Dec ionosphere assessment review and its evidence zip (public on main) contain the enquiry text and the two provider contact addresses.
  2. `REGISTER.md`, and copies in three evidence archives, contain Chad's own Gmail address in the GFW access line.
  Nothing redacted; no history rewritten. `check-activated` reports both as pre-existing, by path and count only.
- **T1:** the overview CLI is a silent no-op on macOS symlinked temp paths. `phase1/signals/build_overview.mjs`'s entry guard compares `process.argv[1]` with `fileURLToPath(import.meta.url)`; through a symlink they differ. Workaround: canonical, non-symlinked paths.
- **T2:** `phase1/signals/release_manifest.mjs`'s progress message omits the ionosphere folder; coverage is correct.
- **T3:** the sound suite's same 12 failures on main: 1c, 9 ×4 ("PNG not an image", "PNG wrong size", "PNG decodes to other codes", "PNG holds reserved code 200"), 10a, 10c, 10d, 10e, 11c, 11d, 13f. Cause not established.
- **Untested:** Safari/iOS, real phones, VoiceOver, real bfcache, slow networks, hardware audio timing; compressed transfer sizes (plan V1–V4).
- **Baseline exceptions (fail on main by construction; historical, unchanged):** `signals-overview-ui` 0g (scope gate vs `bdcea3b`); `signals-radioastro-ui` 0b; `signals-animals-ui` 19b; `smoke-fixes` (S12); two stale Animals tamper definitions; `animals-tab-ui` historical Signals pins; X14 harness error after detection.
- **Investigations (not defects):** G11, F11, L13, A12.
- **Source rechecks due:** NOAA GOES v2-2-2 re-release (18 Dec 2026); EarthScope authentication (15 Dec 2026); ICASA, ScienceBase, Zenodo yearly; SARAO before any rebuild.
- **GitHub:** eleven merged branches for Chad to delete (§9).

## 7. Next programme: F1 focused polish fixes (one small `signals-polish` RC; nothing else in its payload)
- **F1a (E13, §6 seismic):** after a natural end, the status keeps "Playing …". The `ended` handlers in `signals-seismic.js` (lines ~213 and ~252, one per audio variant: full hour and P-wave excerpt) call `stopLoop(); drawCursor();` but do not update `ss-pmsg`.
  - Fix: set "Finished. Press Play to hear it again." for both variants.
  - Check: an ended-event test for each variant. Break: `ended-keeps-playing`.
- **F1b (R12, §8 Schumann):** at 390 px the x-axis caption "February 2023, source UT labels (day ticks at 00:00)" (`signals-schumann.js` line ~147) clips at the chart edge.
  - Fix: a shorter or wrapped caption at narrow widths, keeping the meaning.
  - Check: a rendered 390 px caption-fit test, re-measured. Break: `caption-clips`.
- **E14 (hygiene, rides with F1a only):** `S.pool` is not cleared by `clearView()`; check it is null after a clear.
- **Package:** the two modules, their updated SRI and cache pins in `signals.html`, their tests and new checks with proven breaks, the extended manifest and verifier, REGISTER only if wording requires. `check-activated` and its negative control run. **T1–T3 stay out.**
- **Sequence:** Chad's go → preview branch from current main → GPT focused review → RC → Chad's Approve line → release → Claude's live run → records.

## 8. Checklist status (rev 100)
| Status | Items |
|---|---|
| Done, live, closed out | §§1–8; §9 magnetic; §9 ionosphere (N0–N8; C17 I-a–I-j); §10; §11 (reference only); §12A; §12B (G8 closed); programme close-out P0–P5; shared overview C0 (O-a–O-f) |
| Next, on Chad's go | Q1 F1a, Q2 F1b, Q3 E14 |
| Recorded, not in F1 | Q4 T1–T3 |
| Chad's decision | Q5 privacy items; Q6 branch deletion |
| Remaining completion items | C1–C16 (plan §2), each on its own go |
| Deferred / cancelled | §11 receiver data (deferred); §11 receiver capture (cancelled) |
| External | Watkins reply |
| Not done (optional) | GPT live smokes A8, E17, L9, F9, I9, M13, X11, §11, §12A, O-g |

## 9. Cleanup at this close-out (detail in the close-out record §5)
- **Branches, not deleted (exception):** `git push --delete` got a 403 from the session proxy; the API route was refused by a safety check; no other route was tried. Proven merged into `32da27b`: `signals-gw-g8`, `signals-iono-activate`, `signals-overview-assess`, `signals-overview-rc`, `signals-overview-ui`, `signals-radio-assess`, `signals-radio-rc`, `signals-radio-ui`, `signals-radioastro-assess`, `signals-radioastro-rc`, `signals-radioastro-ui`. **For Chad (GitHub → Branches).** Kept (unique): `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `earth-from-space-stage-d-docs-r2`, `sun-isois-proto`, `widths-preview-rc`.
- **Container:** 31 private inputs verified against the Mac originals, then removed with scratch, worktree and servers (about 2.33 GB). Tree clean after the records commit. Remaining: the repo, `/home/claude/spike`, Chad's upload.
- **Mac project folder:** seven 8 Dec review packets (119 files) and four `.tgz` copies removed after sha256 verification (103 files in git; 4 READMEs and 4 diffs regenerable; 8 screenshots kept in `_review/2026-12-08-signals-screens-PRIVATE/`), 8,020 KB freed in `_review/`; `_to_delete/overview-release-sync.tgz` removed. `_sync-preserved/`: 97 files, all unique, none pruned. Folder total after cleanup 3,078,168 KB. Trash not emptied; GPT's originals untouched.
- **Downloads:** nothing deleted; the eight Mother Earth-looking files have no retained copy.
- **Mac sync and Project:** recorded in STATUS (8 Dec close-out entry).

## 10. Access, tools and browser surfaces
**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

- **What worked this thread:** container git push after `add_repo` (push); the browser pane (built-in browser) for live checks; the Mac bridge (`device_bash`, `device_stage_files`, `device_commit_files`, `device_list_dir`). The device shell is Linux: use `stat -c`, not `stat -f`.
- **Session-specific permission:** deletion in `~/Documents/Mother Earth` and `~/Downloads` was granted for this session only; a new thread must request it again.
- **Live verifier pattern:** open a live page with a query string; fetch the manifest and verifier with `cache:'no-store'` and check both sha256 first; indirect-eval the verifier text unchanged, detached, storing its promise result on `window`; read the result back in later calls (one call times out at 45 s).

## 11. Fresh-container test setup
- `NODE_PATH=/opt/npm-tools/node_modules`.
- Static server for UI suites: `python3 -m http.server 8899 --bind 127.0.0.1` from the repo root. `signals-nav` also needs `/home/claude/spike/node_modules/@fontsource` (`npm install` there).
- F1 suites: `phase1/signals-seismic-ui.test.cjs`, `phase1/signals-seismic-targeted.test.cjs`, `phase1/signals-schumann-ui.test.cjs`; shared `signals-ui` (66) when the loader or catalogue changes.
- Ionosphere boundary: `python3 phase1/signals/build_iono.py check-activated …` (public run without private inputs; the local run needs the private folder staged, then removed).
- Manifest check on a clean `git archive` export: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-08-signals-overview-rc-manifest.json --out reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json --check`. Expect equal, 162.
- Known: T1 (run the overview builder from canonical paths).

## 12. Next agreed action
1. **The next thread orients:** read preferences and this handover; establish main (`git ls-remote`) and a clean tree; verify the manifest and verifier SHA pins, then run the pinned 162-path check against the live site; check tools, deferred tools and browser surfaces. Then it reports in a few lines and **holds**.
2. **F1 starts only on Chad's go.** Production needs his exact-candidate Approve line.

## 13. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Signals: the shared overview (C0, merge 66d8d11) and the §9 ionosphere activation (C17, merge dd93a33, one permitted GR13L ionogram, with the 67-mark overview) are released and closed out (8 Dec 2026). The rest of Signals is not complete. The next programme is F1 focused polish fixes, and it starts only on my go. I'm in Durban 7–27 Dec with the MacBook; the Pi stays home; the OpenSky pause stands; no hub, Pi or travel work; receiver capture stays cancelled.

Read your preferences and memory, and search past chats so you know who I am and what we've built. Then read START-HERE.md (§2 standing rules incl. the testing rule; the top live lines; the Signals pointer), STATUS.md (newest first), reviews/2026-12-08-signals-handover-ionosphere-to-f1.md (Project copy claude/HANDOVER-SIGNALS-IONOSPHERE-TO-F1.md), reviews/2026-12-08-signals-iono-activation-closeout.md, docs/concepts/SIGNALS-COMPLETION-PLAN.md rev 1.6 and docs/concepts/SIGNALS-CHECKLIST.md rev 100.

State: last release = merge dd93a331b0544a72101ee84cfac4136084ba4c48 of approved RC head aed762711d8ca2c654236139d75e94334600ab70 (payload 35bf378ab8e82b2e58321dc117d0a8d14fbe2989), followed by records-only commits (32da27b, then the close-out records). Served comparison in force: reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json (162 paths, sha 756b72ab766634a7f06d01b99b016494e6715e984c54efe570ec8d80c615a965) with verifier reviews/evidence/2026-12-08-signals-iono-activation-rc-live-verify.js (sha b51e76b752c72d857e737564385ff16ab1017c1f558ecf230e618bc858305a52); Claude's live run manifest_ok true, 162/162, 8 Dec 17:24:29–17:25:26 SAST. GPT: final RC review PASS; live smoke PASS (pins, six release paths, focused UI; not all 162 paths, no full regression, no Safari/phone/VoiceOver/bfcache/transfer). Ionosphere-404 expectations apply only to historical disabled manifests. Rollback: git revert -m 1 dd93a33. Hub 0.6.25 untouched; it ships degraded /status rows per GPT's triage; no root cause invented. Private, never in the repo: Mac _source-data/signals-ionosphere/, the _review/*-PRIVATE folders, _source-data/signals-radio/, research/signals-correspondence/; only the one GR13L image is public. Future emails are drafts for me first, sent only on my explicit send instruction.

Carried and unresolved (keep named, don't fix unasked): my two privacy decisions (GPT's 6 Dec ionosphere review/zip with the enquiry text and provider addresses; my Gmail in REGISTER's GFW line and three evidence archives); T1 build_overview.mjs silent no-op on macOS symlinked paths (entry guard process.argv[1] vs fileURLToPath(import.meta.url); use canonical paths); T2 manifest progress message omits the ionosphere folder (coverage correct); T3 the sound suite's same 12 failures on main (cause not established); Safari, phone, VoiceOver, bfcache and transfer-size gaps; baseline exceptions incl. signals-overview-ui 0g, signals-radioastro-ui 0b, signals-animals-ui 19b. Eleven merged branches remain for me to delete (deletion was refused in-session; ancestry proven).

F1 (next, on my go only; one small signals-polish RC, nothing else in the payload): F1a seismic natural-end status for both audio variants (signals-seismic.js ~213 and ~252, ss-pmsg → "Finished. Press Play to hear it again."; break ended-keeps-playing); F1b Schumann axis caption fits at 390 px (signals-schumann.js ~147; break caption-clips); E14 S.pool cleared in clearView(). T1–T3 stay separate.

First, and only this: establish current main (git ls-remote) and a clean tree; verify the manifest and verifier SHA pins, then run the pinned 162-path check against the live site (pass = manifest_ok true and 162/162); discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines and hold. Do not start F1, any download, broad test or deployment because of this handover.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
