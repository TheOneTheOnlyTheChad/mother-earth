# Mother Earth: next-thread handover after F1, tooling, test repairs and S12 (9 Dec 2026). Next programme: SIGNALS remaining test debt, historical gates first, tests only, on Chad's go. Orient, report and hold

9 Dec 2026 · Claude (rewritten after the branch cleanup, 9 Dec ~08:00 SAST). Supersedes `reviews/2026-12-08-signals-handover-ionosphere-to-f1.md` (kept in Git). Project copy: `claude/HANDOVER-SIGNALS-S12-TO-TESTDEBT.md` (replaces `claude/HANDOVER-SIGNALS-IONOSPHERE-TO-F1.md`). Operational times are SAST (UTC + 2). Every identity below was checked against the repository in this thread; close-out record `reviews/2026-12-09-signals-closeout-f1-tooling-s12.md`.

## 1. Roles and how Chad works
- **Chad** owns the project, chooses scope and approves production with his own "Approve: …" line naming the exact candidate commit.
- **Claude** implements and tests, prepares candidates, deploys after that approval, verifies live and keeps the records.
- **GPT** reviews independently. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:** call him "bro". Direct, practical, focused; bottom line first. SAST for operational times. Tell him up front when he's needed at the Mac; warn before anything long.
- **Downloads:** give files, purpose and size first, then wait for his go. **Email:** drafts shown to Chad first, sent only on his explicit send instruction.
- **Records:** printed clock times only; hashes from committed bytes; GPT reviews and zips filed unchanged with sha256 checked against `~/Documents/ChatGPT/Mother Earth/`. Before writing "not received", look there.
- **Testing:** selected tests, not blanket; reuse evidence when inputs are unchanged; prove new checks bite; disclose carried failures; no blanket repinning of historical tests.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; the Pi stays home. OpenSky pause accepted; receiver capture cancelled. No hub, Pi or travel work.

## 2. Main, releases and in-force evidence
| | |
|---|---|
| Main at hand-over | `b9e4cc5fe1c63b2008015d7a2d11a3b22fba4f70` before the close-out; the close-out commits (`8b53daa`, `81ee7ba` and the branch-cleanup records commit) are **records-only** descendants. The next thread rechecks with `git ls-remote`; anything newer than the close-out must also be records only. |
| Last release: S12 | Reviewed preview `6eb6ddd5aec3456f85e85273999a5f7ddccaec4c` (change `08e3143`); payload **`366571ac278f2adbb7dd99cfdc61fb928c30a228`**; approved RC head **`85bf85ab915b8dfa35093157f885ffa6336be4d8`**; merge **`e8622a26e8c2f926235424c74c9e4a1934976c94`** (tree = RC head), Pages success 07:13:53 SAST 9 Dec. Only `sources.html` changed (242,310 B, `4f83ff48…8321`): ionosphere hash in `<code>`, `<wbr>` in its heading, text unchanged. |
| Served comparison in force | Manifest `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json`: 162 paths, 26,234 B, sha256 `6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`. Verifier `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js`: 20,603 B, sha256 `5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`. |
| Live verification | **Claude:** `manifest_ok` true, 162/162 at 07:23:11–07:23:59 and 07:27:01–07:27:54 SAST, 9 Dec (per-file table `reviews/evidence/2026-12-09-signals-s12-release/live-verify-per-file-results-0727.tsv`); narrow Sources fits live at 360/390/430. **GPT:** the three live artifacts equal to the RC (07:32:09 SAST), merge tree equal to the RC; not a full 162-path run. |
| Rollback | `git revert -m 1 e8622a2` (Chad's authority); the F1 manifest `30138af2…e2b8` and verifier `a186c7bb…af44` then apply again. |
| Earlier this thread | F1 merge `b76cf9c` (RC `a4609e4`, payload `755b37f`); tooling and test repairs merge `076ca70` (approved head `6da8322`; tooling, tests and records only, 0/162 served changed). |
| Hub | **0.6.25, untouched.** GPT's read-only triage (`reviews/2026-12-08-hub-status-readonly-triage-gpt.md`): `/status` shows the latest row per job, not layer health; old rows do not establish dead feeds; no root cause beyond the Mac ships connect timeout. |

## 3. Reading order
1. `START-HERE.md`: §2 standing rules, the top live line, the Signals pointer.
2. `STATUS.md`, newest first (9 Dec).
3. This file.
4. `reviews/2026-12-09-signals-closeout-f1-tooling-s12.md`, then `reviews/2026-12-09-signals-s12-release-record.md`.
5. `reviews/2026-12-09-signals-testdebt-assessment.md` (§2 shortlist, §3 order) and GPT's review of it.
6. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.14** and `docs/concepts/SIGNALS-CHECKLIST.md` **rev 111**.
7. Master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, unchanged.

## 4. Folders
- **Repo:** GitHub `TheOneTheOnlyTheChad/mother-earth` (Pages serves main). In a fresh container: `add_repo` (push), clone to `/home/claude/mother-earth`; fetch `--unshallow` before any ancestry proof.
- **Mac mirror:** `~/Documents/Mother Earth` (synced preserve-first at this close-out; earlier differing copies under `_sync-preserved/<tag>/`, 97 files, all unique). Review packets go to `_review/`; this thread's non-Git packet files are kept in `_review/_retained-signals-2026-12-08-09/`.
- **GPT's folder:** `~/Documents/ChatGPT/Mother Earth/` (reviews, zips, `reviewer/` working folders). Originals untouched.
- **Private, Mac only, never commit or publish:** `_source-data/signals-ionosphere/`; `_review/2026-12-06-signals-iono-ui-preview-PRIVATE/`, `…-r1-PRIVATE/`, `_review/2026-12-08-signals-screens-PRIVATE/`; `research/signals-correspondence/`; `_source-data/signals-radio/`. Only the one GR13L WebP is public.
- **Collector folder:** `~/mother-earth` (KEYS.md; never type, print or paste secrets).

## 5. Decisions and checklist status
| Status | Items |
|---|---|
| Done, live, closed out | SIGNALS §§1–12 as released; overview C0; ionosphere C17; **F1** (F1a, F1b, E14); **S12** |
| Done on main (tooling, tests, records) | **T1**, **T2**, **T3** sound re-stamp, **X14** solar harness, **Schumann check 12** repair; test-debt assessment |
| **Next, tests only, on Chad's go** | Historical scope/growth gates, first bounded group (§7) |
| Later, each on its own go | Sound `1c` retirement; Animals preservation-pin / stale-mutation separation |
| Held | **C2** spectral band overlays; completion items C1, C3–C16 |
| Chad's decision | Two privacy items; the 7 kept branches (keep, archive or drop) |
| Cancelled / paused | §11 receiver capture (cancelled); OpenSky (travel pause accepted) |

**Not authorised without Chad's go:** any assessment, repair, download, broad test, merge, deployment, hub change, account, provider contact, hardware change or feature start.

## 6. Unresolved and carried (named, not fixed)
- **Remaining test debt** (§7 and the later two steps). These checks still fail by construction and are **not** fixed: activation `0g`/`0k` (local 54/2, public 53/2), overview `0g`, radio astronomy `0b`, Signals Animals `19b`, `tooling-t1-t2` `2a` (hard-codes the F1 manifest; 13/1), sound `1c` (86/87), Animals 13\* (42 plus 13bf) and the two stale tamper definitions.
- **Privacy, Chad's decision:** GPT's 6 Dec ionosphere review and zip contain the enquiry text and two provider addresses; REGISTER (and three evidence archives) contain Chad's Gmail in the GFW line. Nothing redacted; history not rewritten.
- **Sources 320 px:** 36 px overflow from three older entries (DOI, LROC terms, MODIS), outside S12's 360+ contract.
- **Clarification (9 Dec):** the pre-repair Schumann false pass was **under parallel load**; one sentence of GPT's S12 RC final review says "isolated" (filed unchanged). Repaired evidence: 3/3 isolated, 3/3 parallel.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes; unrerun faults.
- **Source rechecks due:** NOAA GOES v2-2-2 (18 Dec); EarthScope authentication (15 Dec); ICASA, ScienceBase, Zenodo yearly; SARAO before any rebuild.

## 7. Next programme: SIGNALS remaining test debt, historical gates first (tests only, on Chad's go)
**First bounded group:**
- Activation `0g` / `0k` (`phase1/signals-iono-activated.test.cjs`): the activation candidate's inverse and served scope.
- Overview `0g` (`phase1/signals-overview-ui.test.cjs`): overview payload bounded against `bdcea3b`.
- Radio astronomy `0b` (`phase1/signals-radioastro-ui.test.cjs`): §12A static growth (RC `2622f9f` against its base).
- Signals Animals `19b` (`phase1/signals-animals-ui.test.cjs`): §5 growth ≤ 3,500 B (candidate `302a370` against its base).
- Tooling `2a` (`phase1/signals/tooling-t1-t2.test.mjs`): no-change comparison against a hard-coded manifest.

**Rules:** historical comparisons use exact immutable candidate/base pairs with meaningful fault controls; current functional and privacy checks keep examining current code (kept separate from the frozen historical gates). No blanket repinning, silent skips or weakened assertions.

**After that, each on a separate go:** retire sound `1c`'s duplicated catalogue list while keeping its "historical recording" assertion; then the bounded Animals preservation-pin / stale-mutation separation.

## 8. Cleanup at this close-out (detail: close-out record §7)
- **Branches:** **Deleted 9 Dec 2026 (finished before 07:58 SAST, when the remote branch list was read), on Chad's explicit permission**, in the signed-in GitHub web UI (the session proxy refuses `git push --delete` with HTTP 403; the earlier in-session refusal is superseded by Chad's instruction). Each was proven contained in main first (full history): `signals-gw-g8`, `signals-iono-activate`, `signals-overview-assess`, `signals-overview-rc`, `signals-overview-ui`, `signals-polish`, `signals-polish-rc`, `signals-radio-assess`, `signals-radio-rc`, `signals-radio-ui`, `signals-radioastro-assess`, `signals-radioastro-rc`, `signals-radioastro-ui`, `signals-s12`, `signals-s12-rc`, `signals-testdebt-assess`, `signals-tooling` (17 merged), plus `earth-from-space-stage-d-docs-r2` (no unique patch; every file equal to main). GitHub keeps a Restore button for each. **GitHub now has `main` and 7 branches.** Stale remote-tracking refs removed in the container; local branches: `main` only. No git clone exists on the Mac. Kept, because each holds file versions that exist nowhere in main's history (checked file by file): `animals-prep` (whale-summary brief), `cape-town-public-proposal` (proposal rev 1), `cape-town-station-rc` (11 files: station spec, radiosonde first look, review packets, balloon page and test), `earth-from-space-fixtures-rc` (37 files: the D1 measurement fixtures), `earth-from-space-rc` (18 files: older page and test versions plus earthview fixtures and alarm-test worker), `sun-isois-proto` (5 files: the private Sun B prototype), `widths-preview-rc` (4 files: widths preview round 2). Deleting any of them would lose work; each waits for Chad's decision (keep, archive as a tag or bundle, or drop).
- **Mac:** `_review/` 52,752 KB freed (467 Git-retained files and `.tgz` duplicates removed after re-verification; 30 non-Git files kept); `_sync-preserved/` all 97 unique, none pruned; Downloads `LICENSE` duplicate removed; Trash not emptied.
- **Container, Mac sync and Project:** recorded in STATUS (close-out follow-up entry).

## 9. Access, tools and browser surfaces
**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use this Mac’s files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for Mother Earth, including creating, editing and deleting within the agreed project scope. I use this MacBook for this project and you do not need to ask again for general project access. This does not authorize an unapproved production release or unrelated changes: production still needs my own “Approve: …” line naming the exact candidate commit, and GPT’s suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing; GitHub and Cloudflare may already be signed in. If a session-specific permission genuinely needs renewing, identify exactly which one and request it once.

- **What worked this thread:** container git push after `add_repo` (push); the built-in browser pane for live checks (Chromium; viewport emulation); the Mac bridge (`device_bash` is a Linux VM with connected folders under `$HOME/mnt/`; `device_stage_files`, `device_commit_files`, `device_list_dir`); `gh api …/deployments` and `…/deployments/<id>/statuses` for Pages status (`…/pages/builds` is refused by the proxy).
- **Limits met:** `git push --delete` is refused by the session proxy (HTTP 403), so branch deletion goes through the signed-in GitHub web UI in the browser pane, only with Chad's permission; the bridge sometimes disconnects (Chad reconnects the desktop app); a browser `javascript_tool` call times out at 45 s, so run the verifier detached and read the result back.
- **Session-specific permissions:** `~/Downloads` connection and delete permission in `~/mother-earth`, `~/Documents`, `~/Downloads` were granted for this session only; a new thread asks again, once, only if it needs them.
- **Live verifier pattern:** open a live page; fetch the manifest and verifier with `cache:'no-store'`; check both sha256 first; indirect-eval the verifier text unchanged, detached, storing the result on `window`; read it back. Pass = `manifest_ok` true and 162/162.

## 10. Fresh-container test setup
- `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules` (Playwright is in `/opt/npm-tools`). In `/home/claude/spike`: `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` (Chad's go is needed only for downloads outside the package registries).
- Static server for most UI suites: `python3 -m http.server 8899 --bind 127.0.0.1` from the repo root.
- **`smoke-fixes` needs `python3 phase1/serve-core-on.py`** (port 8899; serves the index with the four core layers on; `index.html` itself stays Bare Earth `START_ON = []`). Its check 0 refuses a served startup state without those layers.
- **Current functional checks (expected now):** `smoke-fixes` 114/114 on `serve-core-on.py`; `signals-ui` 66/66; `signals-seismic-ui` 80/80; `signals-seismic-targeted` 53/53; `signals-schumann-ui` 153/153; `signals-solar-ui` 76/76; `tooling-t1-t2` 13 pass with **2a historical**; `signals-sound-ui` 86/87 with **1c historical**.
- **Historical exceptions (labelled; fail by construction):** activation `0g`/`0k`; overview `0g`; radio astronomy `0b`; Signals Animals `19b`; tooling `2a`; sound `1c`; Animals 13\* (42 + 13bf) and two stale tamper definitions.
- **Ionosphere boundary:** `python3 phase1/signals/build_iono.py check-activated …` (public without private inputs; local with the 13 private files staged from the Mac, then deleted).
- **Manifest check on a clean `git archive` export of main:** `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-08-signals-polish-rc-manifest.json --out reviews/evidence/2026-12-09-signals-s12-rc-manifest.json --check` → equal, 162.

## 11. Next agreed action
1. **The next thread orients:** read preferences, memory and past chats; read this handover; establish main (`git ls-remote`) and a clean tree; check the manifest and verifier SHA pins, then run the pinned 162-path check against the live site; check tools, deferred tools and browser surfaces. Report understanding and concrete limitations in a few lines, then **hold**.
2. This handover does **not** authorise starting the historical-gates assessment, any repair, download, broad test, feature or deployment. One bounded item at a time, on Chad's go.

## 12. Opening message for the next thread
The copy-and-paste opening message is in the close-out reply and in the Project copy of this file (it names the final close-out commit, which this file cannot contain).
