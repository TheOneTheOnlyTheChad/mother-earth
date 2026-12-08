# Mother Earth: next-thread handover after the SIGNALS programme close-out (8 Dec 2026). No next programme is selected: orient, report and hold

8 Dec 2026 · Claude. This file supersedes `reviews/2026-12-06-signals-handover-after-section11.md`, which is kept. Operational times are in SAST (UTC + 2), with the recorded UTC in brackets where useful. Every identity below was checked against the repository in this thread.

## 1. Roles and how Chad works
- **Roles:**
  - **Chad** owns the project, chooses the scope and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. After that approval it deploys, verifies live and keeps the records.
  - **GPT** reviews independently. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:** call him "bro". Bottom line first, then short sections. Use SAST for operational times; science times stay in UTC and are labelled. Tell him up front when he's needed at the Mac, and warn before anything long.
- **Downloads:** before any download, give the exact files, purpose and size, then wait for his go.
- **Human verification:** try the browser pane first so he can click, then his Chrome extension, then his VPN. Never bypass a check.
- **Records:**
  - Times must be printed clock readings or a commit time labelled as such; never estimated.
  - Copy hashes from committed bytes.
  - File GPT reviews and zips unchanged.
  - **Before writing "not received", look in `~/Documents/ChatGPT/Mother Earth/`.** This was missed again for §12A and G8 (both RC reviews were sitting there) and corrected in place.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook; the Pi stays at home. **OpenSky aircraft counts and positions are paused for that period (accepted).** No travel infrastructure work. A more independent home setup is to be assessed after 27 Dec.

## 2. Main, releases and in-force evidence

| | |
|---|---|
| Main at hand-over | Main before the close-out was `1b0eb0695145198f27ae960e091a6765f5ce3722`, by `git ls-remote origin main` in this thread. The close-out commit that carries this file is a **records-only** descendant. **No served path changed after the merge `e73be90`.** The next thread rechecks with `git ls-remote origin main`; any newer main must also be records only. |
| Last release (12B G8 wording fix) | RC head **`3c2d884f03274a53c724eff9284f8cf3988b349b`** (approved). Payload `7c4280b` (the manifest's candidate). Merge **`e73be9073eec753bea818f6bd7377430a7e6b0ff`** (parents `4429e5a` and `3c2d884`; tree = RC), pushed 05:33:09 SAST (03:33:09 UTC), 8 Dec. Records commit `1b0eb06` (checklist rev 90). Chad's Approve line was used once. |
| Live verification (**Claude's**) | Manifest `reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json`: **158 paths**, 25,607 B, sha256 `844683cb…0100`. Verifier `reviews/evidence/2026-12-07-signals-gw-g8-rc-live-verify.js`: 20,160 B, `64705db3…9d6a`. Both hash-checked from the live site first; verifier run unchanged and detached: **`manifest_ok` true, 158/158, 05:34:21–05:35:12 SAST (03:34:21–03:35:12 UTC), 8 Dec**. Functional check: four requests, 73,378 B, matching the wording. |
| GPT | G8 RC review **PASS 54/54**, filed unchanged. G8 **live functional smoke PASS**, filed unchanged and added to the release record as a dated entry. GPT did not rerun the 158 files. **No GPT live smoke exists for §11 or §12A; none is claimed.** |
| §12A | Merge `c1c69c7` of approved `2622f9f` (payload `79934b2`), pushed 20:35:06 SAST, 7 Dec. Claude's 158/158 against the §12A manifest `751778a5…9452` (now history). GPT RC review PASS 52/52. |
| Rollback | `git revert -m 1 e73be90`, on Chad's authority. This returns to the §12A manifest and verifier. |
| Hub | **0.6.25, untouched**, read only at 05:35:33 SAST, 8 Dec. Observations, **timestamped, not permanent states**: opensky-bbox, history:drifter-fixes, firms:recovery and ships down; drifters OK at that read (it was HTTP 500 on 6 Dec). These are the five carried observations: separate and uninvestigated. *Corrected 8 Dec (GPT's read-only triage, `reviews/2026-12-08-hub-status-readonly-triage-gpt.md`): public `/status` shows the latest logged row per job name, not current health of each published layer. Of these rows, opensky-bbox dates from 31 Oct (before the trip; the accepted OpenSky pause is separate) and history:drifter-fixes from 3 Dec 22:08 SAST (historical; drifter history has since received data). firms:recovery is a separate recovery job; main FIRMS runs were OK. ships' last Mac collection attempt failed (connect timeout), while the published ships envelope stayed ok through the cloud fallback. So these are not four dead feeds; no root cause beyond the Mac connect timeout is claimed, and nothing was investigated or repaired.* |
| Served comparison in force | **The G8 158-path manifest and its verifier.** A future release extends it with `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json …`. |
| Records | Programme close-out `reviews/2026-12-08-signals-programme-closeout.md`; checklist `docs/concepts/SIGNALS-CHECKLIST.md` **rev 91**; G8 release record `reviews/2026-12-08-signals-gw-g8-release-record.md`; §12A release record `reviews/2026-12-07-signals-radioastro-release-record.md`. |

## 3. Preserved private material (Mac only; never commit or publish)
- **§9 ionosphere:**
  - `~/Documents/Mother Earth/_source-data/signals-ionosphere/`: the sample, `pending-payload/` r1 and `_previous-r0/`.
  - `_review/2026-12-06-signals-iono-ui-preview-PRIVATE/` (r0) and `…-r1-PRIVATE/` (activation-ready).
  - **Before any public release, `check-disabled` must pass with the nine private hashes and `--forbid-pixels <A1 png>`, and the re-encoded negative control must be caught.** This was done for §12A and G8.
- **§11:** `_source-data/signals-radio/`. No receiver coordinates, identifiers, names, serial, range figures or address anywhere public.
- **Correspondence:** `research/signals-correspondence/` (GIRO/LGDC and Watkins). Private.
- **Kept:** every `_source-data/signals-*` folder (including the §12A MeerKAT header and cutout), `_preserved/`, and the Sun review packets (`_review/sun-*`, another workstream).

## 4. Reading order
1. `START-HERE.md`: §2 standing rules (including the testing rule), the top live lines, and the "SIGNALS PROGRAMME CLOSED OUT" pointer.
2. `STATUS.md`, newest first (8 Dec).
3. This file.
4. `reviews/2026-12-08-signals-programme-closeout.md`.
5. `docs/concepts/SIGNALS-CHECKLIST.md` rev 91 (programme rows; P0–P6).
6. `reviews/2026-12-08-signals-gw-g8-release-record.md`.

## 5. Decisions in force
- **SIGNALS is closed out. No next programme is selected.** Chad chooses what comes next.
- **§9 ionosphere activation (N7) is deferred**, pending provider conditions. GIRO/LGDC replied 7 Dec (a single educational image is acceptable on their side). **SANSA has not replied.** No follow-up without Chad.
- **§11 receiver capture is cancelled.** Receiver data, waterfall and the spectrum-reference view are deferred.
- **Deferred extensions (each only on Chad's go):**
  - §1 radar/Sentinel-2;
  - §2 band overlays;
  - §3 South African and directional spectra;
  - §5 terrestrial calls (Watkins reply pending);
  - §6 second station and normal modes;
  - §8 amplitude;
  - §10 imagery pairing and e-CALLISTO;
  - §12A spectrum;
  - a shared timescale overview.
- **Testing workflow (standing rule):**
  - focused tests from the changed feature and its shared dependencies;
  - reuse evidence when inputs are unchanged;
  - prove new checks bite;
  - run broader packs only with a stated reason;
  - disclose carried failures.
- **Not authorised without Chad's go:** any assessment, download, build, broad test, merge, deployment, hub change, account, provider enquiry or follow-up, hardware/Pi change or feature start. Production also needs his own Approve line.

## 6. Unresolved findings and testing limits (carried)
- **Untested everywhere:** Safari/iOS, real phones, screen readers, real bfcache, slow networks, hardware audio timing. Compressed transfer sizes are unmeasured.
- **Baseline exceptions (identical on main):**
  - `signals-animals-ui` 19b (+9,123 B);
  - `smoke-fixes`;
  - two stale Animals tamper definitions;
  - `animals-tab-ui` historical Signals pins;
  - **`signals-radioastro-ui` 0b**: its growth gate compares against `origin/main`, so it fails by construction on main now that §12A is live, and passes only on a branch with growth between 1 and 7,500 B. It is a historical gate.
- **Findings:**
  - E13/E14 (§6 status line wording; pool retention);
  - X14 (harness error after detection);
  - F11, L13, A12;
  - science limits as shown on the page.
- **Source rechecks due:**
  - NOAA GOES v2-2-2 re-release listed for 18 Dec 2026 (recheck bytes before any rebuild);
  - EarthScope authentication from 15 Dec 2026 (rebuild only);
  - ICASA, ScienceBase and Zenodo yearly;
  - SARAO before any rebuild.
- **Headroom:** `signals.html` sits 7,504 B above pre-§12A main (§12A 7,493 within its 7,500 cap, plus the reviewed G8 +11).
- **GPT's G8 smoke limit:** GPT's native HTTP check could not resolve the host; its result is an access limit, not a live failure.

## 7. Checklist status (rev 91)

| Status | Items |
|---|---|
| Done, closed out | §§1–8, 9 magnetic, 10, 11 (reference only), 12A, 12B; G8 closed; §9 ionosphere tooling |
| Deferred | N7 activation; §11 receiver data; the extensions in §5 above; device and accessibility testing |
| Cancelled | §11 receiver capture |
| Remaining (external) | Watkins reply; SANSA reply |
| Not done (optional) | GPT live smokes A8, E17, L9, F9, I9, M13, X11, §11, §12A |

## 8. Access, tools and browser surfaces
**Chad's access paragraph, verbatim:**

> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

- **What worked this thread:**
  - **Container git:** `git push` worked after `add_repo` with push access. `gh api` compare worked.
  - **Chrome extension:** used for live checks on github.io and workers.dev (tabs closed afterwards).
  - **Mac bridge:** `device_stage_files`, `device_commit_files` (text only; it re-encodes binaries), `device_list_dir` and `device_bash`.
  - **Mac outages:** the bridge dropped once when the Mac slept, and reconnected after Chad woke it.
  - **Session-specific permission:** deletion in `~/Documents/Mother Earth` and `~/Downloads` was granted for this session. A new thread must request it again.
- **Branch deletion:** `git push origin --delete` was **refused** by the session's safety check ("Destructive or Unwanted Actions"). The refusal was honoured and no other route was tried. It was also refused on 6 Dec. Treat branch deletion as Chad's own step unless he approves it explicitly in that thread.
- **Live verifier pattern:**
  1. Open a page on the live site in the browser.
  2. Fetch the manifest and verifier with `cache:'no-store'` and check both hashes.
  3. Indirect-eval the verifier text unchanged and store its promise result on `window`.
  4. Read the result back in later calls; a single call times out at 45 s.
  5. Load the page with a query string so the browser cache can't serve an old `signals.html`.

## 9. Fresh-container test setup
- `NODE_PATH=/opt/npm-tools/node_modules`.
- `signals-ui` and `signals-nav` need a static server on 127.0.0.1:8899 (`python3 -m http.server 8899 --bind 127.0.0.1` from the repo root). `signals-nav` also needs `/home/claude/spike/node_modules/@fontsource` (`npm install`).
- Suites and their check counts:
  - `signals-gw-ui`: 179 checks, 58 `BREAK=` definitions;
  - `signals-radioastro-ui`: 57 checks, 16 module breaks plus 4 loader breaks;
  - `signals-ui`: 66;
  - `signals-nav`: 3,886;
  - `signals-iono-disabled`: 10. `SIGNALS_IONO_SRC=<staged private folder>` (the folder, not the PNG) adds the pixel reference.
- Manifest check, on a clean `git archive` export: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-07-signals-radioastro-rc-manifest.json --out reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json --check`. Expect equal, 158.

## 10. Cleanup at this close-out (8 Dec)
- **Permission:** deletion in `~/Documents/Mother Earth` and `~/Downloads` was granted up front, at the start of this session. GPT's folder was not touched; its originals are preserved. The Trash was not emptied.
- **Mac, deleted: 80 files, 81,984,067 B** (from 05:54:55 SAST).
  - **Nine finished Signals review packets** in `_review/`: 71 files, 80,026,585 B. Covered: 12B RC ×2, 12B UI preview with its superseded zip, the G8 RC, and §12A assessment, assessment rev 2, UI preview, UI preview r1 and RC. Every file was proved committed (blob hash in full git history) or a member of a filed GPT evidence zip. Every member of the four 12B zips was committed.
    - The **seven files found nowhere else** were archived first to `_preserved/review-packets-signals-12a-12b-g8-2026-12-08-unique-files.tgz`, 1,395,906 B, sha256 `cab580bf…168e`. The archive was extracted and compared byte for byte (7/7) before deletion.
  - **`_sync-preserved`:** 6 byte-identical duplicates, 1,395,661 B. These were the four Diviner screenshots repeated across two tags and two sky checksum files repeated in the same tag; one copy of each is kept. 97 unique files remain.
  - **`~/Downloads`:** `Watkins-application-signed-2026-12-03.pdf` (479,283 B), identical to the kept `research/signals-correspondence/2026-12-03-watkins/final-gpt-2026-12-03/` copy.
  - Two temporary index files (82,538 B).
- **Retained, with reasons:**
  - `_review/*-PRIVATE` (ionosphere);
  - `_review/sun-*` (Sun workstream; mostly unique);
  - all `_source-data`, `_preserved`, correspondence and research.
  - Other Downloads files have no copy in Mother Earth and are left alone, including the soil `organic_soil_*` tif and zip (the only local copies), the brand signature PNG and `tabular_data_v1_0_1.zip`.
- **GitHub:** seven merged Signals branches **remain**; deletion was refused (§8). For Chad to delete:
  - `signals-gw-g8` (`3c2d884`);
  - `signals-radio-assess` (`0f4d9b5`);
  - `signals-radio-rc` (`b232e15`);
  - `signals-radio-ui` (`ced00c5`);
  - `signals-radioastro-assess` (`e116cf3`);
  - `signals-radioastro-rc` (`2622f9f`);
  - `signals-radioastro-ui` (`d27eab1`).
  - **Containment proof (full history, not shallow):**
    - The clone has 2,223 commits back to the root `4455dd7`.
    - `git merge-base --is-ancestor` passes for each tip, with `origin/main..tip` = 0.
    - GitHub's own compare API independently reports `ahead_by=0` for each.
  - Unrelated branches are kept: `animals-prep`, `cape-town-*`, `earth-from-space-*`, `sun-isois-proto`, `widths-preview-rc` (they hold unique work).
- **Project:**
  - Two superseded docs removed, each read first and kept in GitHub: `claude/reviews/2026-12-01-signals-release-rc.md` (superseded by `-rc-r1`) and `claude/reviews/2026-11-21-earth-from-space-stage-b-candidate.md` (by `-r2`).
  - `claude/HANDOVER-SIGNALS.md` is replaced by this file. The checklist copy and the new close-out and release records were written.
  - Usage before cleanup: 1,846,924 / 2,000,000 B. Usage after is in STATUS.
- **Container:** scratch, exports and staged copies were removed; the tree is clean.

## 11. Next agreed action
1. **The next thread orients:**
   - establish main and a clean tree;
   - run the served-manifest check with the **G8 158-path manifest** and pinned verifier;
   - confirm the ionosphere paths still 404;
   - read hub `/status`;
   - check tools and browser surfaces.
   Then it reports in a few lines and **holds**.
2. **Nothing starts because of this handover.** No assessment, download, broad test, feature or deployment.
3. **Chad selects what's next.** No programme is selected.

## 12. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. The SIGNALS programme is closed out (8 Dec 2026): all twelve sections have a released first slice except the §9 ionosphere feature (tooling released, feature disabled, activation deferred pending provider conditions; GIRO/LGDC replied, SANSA not yet), and §11 is reference only (receiver capture cancelled, receiver data deferred). The 12B G8 wording fix went live 8 Dec and is closed. No next programme is selected. I'm in Durban 7–27 Dec with the MacBook; the Pi stays home; the OpenSky pause is accepted; no travel infrastructure work.

Read START-HERE.md first (§2 standing rules incl. the testing rule; the top live lines; the "SIGNALS PROGRAMME CLOSED OUT" pointer), then STATUS.md (newest first), then reviews/2026-12-08-signals-handover-after-programme-closeout.md (Project copy claude/HANDOVER-SIGNALS.md), then reviews/2026-12-08-signals-programme-closeout.md, then docs/concepts/SIGNALS-CHECKLIST.md rev 91. Also read my memory and search past chats so you know who I am and what we've built.

State: last release = merge e73be90 (8 Dec) of approved RC head 3c2d884f03274a53c724eff9284f8cf3988b349b (payload 7c4280b; page only), followed by records-only commits (1b0eb06, then the close-out records). Served comparison in force: reviews/evidence/2026-12-07-signals-gw-g8-rc-manifest.json (158 paths, sha 844683cb…0100) with verifier reviews/evidence/2026-12-07-signals-gw-g8-rc-live-verify.js (20,160 B, sha 64705db3…9d6a); Claude's live run 158/158 with manifest_ok on 8 Dec 05:34:21–05:35:12 SAST. GPT passed the G8 RC review (54/54) and a focused live functional smoke; the full verifier was Claude's; there were no GPT live smokes for §11 or §12A. Rollback: git revert -m 1 e73be90. Hub 0.6.25 untouched; the five observations (opensky-bbox, history:drifter-fixes, firms:recovery, ships, drifters — states as read at a timestamp, not permanent) stay separate and uninvestigated. Ionosphere UI absent, its paths 404. Private, never in the repo: Mac _source-data/signals-ionosphere/, _review/2026-12-06-signals-iono-ui-preview-PRIVATE/ and -r1-PRIVATE/, _source-data/signals-radio/, research/signals-correspondence/. No receiver coordinates, identifiers, names, serial, range figures or address anywhere public. Seven merged Signals branches remain for me to delete (deletion was refused by the session's safety check; tips proven in main).

Testing workflow (standing rule, START-HERE §2): focused tests from the actual changed feature and its shared dependencies; reuse evidence when inputs are unchanged; prove new tests bite; broader packs only with a stated reason; disclose carried failures, including the historical signals-radioastro-ui 0b and signals-animals-ui 19b baseline gates.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the reviewed verifier unchanged, detached; pass = manifest_ok true and 158/158); confirm the ionosphere paths still 404; read the hub /status (report states with their read time); discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines and hold. Do not start any assessment, download, broad test, feature or deployment because of this handover. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.
```
