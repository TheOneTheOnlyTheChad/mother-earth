# Mother Earth: next-thread handover after SIGNALS C2 (10 Dec 2026). C2 is released and closed out. No next item is selected. Orient, report and HOLD

10 Dec 2026 · Claude. This supersedes `reviews/2026-12-09-signals-handover-testdebt-to-c2.md`, which stays in Git.
- **Project copy:** `claude/HANDOVER-SIGNALS-C2-TO-NEXT.md`, which replaces `claude/HANDOVER-SIGNALS-TESTDEBT-TO-C2.md`.
- **Close-out record:** `reviews/2026-12-10-signals-closeout-c2.md`.
- **Times:** operational times are SAST (UTC + 2).
- **Checked:** every identity below was checked against the repository at close-out.

## 1. Roles and how Chad works
- **Chad** owns the project, chooses scope, and approves production with his own "Approve: …" line naming the exact candidate commit.
- **Claude** implements and tests, prepares candidates, deploys only after approval, verifies live and keeps the records.
- **GPT** reviews independently. Its reviews are in `~/Documents/ChatGPT/Mother Earth/`. **GPT's suggested approval lines are never Chad's approval.** Relay messages stay in chat.
- **Style:** call him "bro". Be direct, friendly and concise, with the bottom line first and concrete evidence. Use SAST for operational times. Tell him up front when he's needed at the Mac, and warn before anything long. Don't keep asking for approval of authorised, reversible work.
- **Email:** drafts come to Chad first. Send only on his explicit instruction. Sign off "Ta".
- **Downloads:** name the files, purpose and size first, then wait for his go.
- **Records:**
  - use printed clock times only, and hashes from committed bytes;
  - file GPT reviews and zips unchanged, with sha256 checked against GPT's originals;
  - before writing "not received", look in GPT's folder.
- **Testing:**
  - run tests selected from the changed feature and its shared dependencies, and reuse evidence when inputs are unchanged;
  - prove that new checks bite, and disclose carried failures;
  - no blanket repinning; keep fresh, reused and composed results apart;
  - no broad reruns merely for orientation.
- **What Mother Earth is:** Chad's personal control centre and a foundation for building other things. It is non-commercial, with no advertising and no charge. It is currently reachable online (page and repository) during development; a link is not an access restriction. He intends to restrict access once the features he's building are in place. Every outgoing provider email says so.
- **Travel:** Chad is in Durban 7–27 Dec with the MacBook. The Pi stays home. The OpenSky pause is accepted and receiver capture is cancelled. No hub, Pi or travel work.

## 2. Access (Chad, verbatim)
> You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted. The next thread must discover and check its tools, deferred tools and browser surfaces before assuming access is missing (GitHub and Cloudflare may already be signed in). If a session-specific permission genuinely needs renewing, say exactly which one.

**Access surfaces as found at this close-out.**
- **Mac bridge**, with four connected folders:
  - `~/Documents/Mother Earth`
  - `~/Documents/ChatGPT/Mother Earth`
  - `~/Downloads`
  - `~/mother-earth`

  It provides `device_bash` (a Linux VM shell over the connected folders), stage and commit file transfer, and folder and delete permission requests.
- **Delete permission** is per session: `device_request_delete_permission` raises one prompt, which Chad can answer from his phone. Without it, `rm` in a connected folder fails.
- **Browser pane** (preferred browser), signed in to GitHub. The Chrome extension and computer use are available as deferred tools.
- **Proxy limits:** the cloud session's proxy refuses `git push --delete` and GitHub API ref writes. **Delete branches through the signed-in GitHub branches page in the pane.** If the pane is narrow, widen the tab with `resize_window` to 1400×900 to reach the trash icons, then reset it to desktop. The Pages-builds API is blocked; the deployments API works.
- **File transfer** can re-encode PNGs: move them in a zip, check the hashes, and write them in place.
- **Project tool:** knowledge was at 97 % of 2 MB before this close-out's cleanup (see §9). Read a doc before replacing it.

## 3. Main, release and in-force evidence
| | |
|---|---|
| Main at hand-over | The close-out commit that carries this file, and then the live-result records commit (see the close-out §3a and `git log`). Recheck with `git ls-remote`; anything newer must be explained before work starts. |
| Production release: **C2** | Merge **`5d5d2935d5863c0a77a4d30d01bd6f6bebf606de`**, parents `e4e3e75` and approved RC head **`05ef23061323f7507b3bd77a2a0468f1e4430c2e`**. Tree `495c7ea8…` equals the RC tree. Payload **`6678f0f969044057966364ab811f029104c8a4a8`**. Pages `8417736966` succeeded at 19:45:12 SAST on 9 Dec. Records-only deployments since: `8417985757`, `8429224994`, `8429520147`, `8429569280`, and the close-out's own. **0 of 165 served paths changed** since the merge. |
| Manifest in force | `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json`: 165 paths, 27,336 B, sha256 **`e199a154845604faa77d2e4a6bf4937d6107348804cb2944abb597031f30f667`** |
| Verifier in force | `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js`: 20,949 B, sha256 **`7f9af5b69a4c57a45210375f10072fa61dd9133ba50dd3089b35ceef9314b3e1`** |
| Live evidence | **Claude (fresh at release):** pinned verifier, `manifest_ok` true and 165/165, 19:47:09–19:48:30 SAST on 9 Dec, plus the focused checks (release record §3). **Claude (fresh at close-out):** a final unchanged pinned run after the records build settled, recorded in close-out §3a. **GPT (independent, 10 Dec):** a brief live DOM/UI smoke only; not a full live run or a performance measurement. |
| Private-input activation | **56/56 at RC head `05ef230`, baseline `e4e3e75`.** This is Claude's evidence; GPT reviewed the reports but did not rerun them. Private inputs are staged from the Mac only for a run and deleted afterwards. |
| Rollback | `git revert -m 1 5d5d293`, on Chad's authority. S12's manifest `6c6197ec…5643` and verifier `5d3e9d3b…4a08` would then apply again. |
| Hub | **0.6.25, untouched.** |

## 4. What C2 is (released 9 Dec)
- **Off by default:** Landsat 8 OLI only, behind a switch that is off by default; its own lazy, SRI-pinned module `signals-spectral-oli.js` (8,989 B) and data file `assets/signals/spectral-oli/usgs-splib07-oli-bands.json` (8,741 B, `0888253e…b23d`).
- **Main graph:** measured half-maximum intervals (D3(b)).
- **Band detail panel:** the full response, USGS's centre as a tick, the measured channels, **band values as bars**, and the curve's estimate at the centre.
- **Kaolinite B5 withheld** (95.3 % coverage).
- **Static table:** in `signals.html`.
- **Wording it carries:** Landsat 8 OLI responses, not OLI-2; laboratory resamplings, not satellite measurements; no scene identification.
- **Records:**
  - assessment `docs/concepts/SIGNALS-C2-BAND-OVERLAYS-ASSESSMENT-AND-PROPOSAL.md` rev 2.1;
  - RC record `reviews/2026-12-09-signals-c2-rc.md`, with "six negative controls plus the separate S12 comparison";
  - release record `reviews/2026-12-09-signals-c2-release-record.md` (§7 GPT addendum);
  - GPT RC review `faa2e998…cee1` and release review `b04c7af6…13b8`;
  - REGISTER entry (added at close-out).
- **Byte headroom:** 19 B on the §2 module (18,481 of 18,500) and 11 B on the overlay (8,989 of 9,000). Any change there needs bytes found elsewhere, or a cap decision by Chad.

## 5. Reading order
1. Memory, then `/projects/…/preferences.md` (current rules come before old assumptions).
2. `START-HERE.md`: §2 standing rules, the top live line, the Signals pointer.
3. `STATUS.md`, newest first (10 Dec).
4. This file, then `reviews/2026-12-10-signals-closeout-c2.md`.
5. `docs/concepts/SIGNALS-COMPLETION-PLAN.md` **rev 1.30**: §1, §3, §4c and §9.
6. `docs/concepts/SIGNALS-CHECKLIST.md` **rev 127**.
7. When an item is chosen: its plan section, the released section's assessment and release record, and the master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (unchanged).

## 6. Folders
- **Repo:** GitHub `TheOneTheOnlyTheChad/mother-earth`; Pages serves main.
- **Mac mirror:** `~/Documents/Mother Earth`, synced preserve-first. Review packets go in `_review/`; unique non-Git packet files are in `_review/_retained-signals-2026-12-08-09/` and `_review/_retained-signals-2026-12-09-c2/` (with the cleanup log). Earlier differing copies are in `_sync-preserved/`. `_to_delete/` is empty.
- **GPT's folder:** `~/Documents/ChatGPT/Mother Earth/`. Originals are left untouched.
- **Private, Mac only; never commit or publish:**
  - `_source-data/signals-ionosphere/`;
  - the `_review/…-PRIVATE/` folders;
  - `research/signals-correspondence/`;
  - `research/animals-correspondence/` (including ATAP 2026-12-09: Taryn's email and the Elston et al. 2024 paper);
  - `_source-data/signals-radio/`.

  Only the one GR13L WebP is public.
- **Retained source data:** `_source-data/` (for example `signals-spectral/`, with the USGS archives and `SHA256SUMS`).
- **Collector folder:** `~/mother-earth` (KEYS.md; never type, print or paste secrets).

## 7. Fresh-container setup and tests
- **Clone:** `add_repo` (push), then clone to `/home/claude/mother-earth` with **full history**. Run `git fetch --unshallow` if shallow; a fixed depth is not proof of complete history. Historical gates and ancestry proofs fail closed on a shallow clone.
- **Toolchain:** `NODE_PATH=/opt/npm-tools/node_modules:/home/claude/spike/node_modules`. Playwright is in `/opt/npm-tools`. In `/home/claude/spike`, run `npm install pngjs @fontsource/ibm-plex-mono @fontsource/barlow-condensed globe.gl@2.45.0` (registry only).
- **Servers:**
  - most UI suites: `python3 -m http.server 8899 --bind 127.0.0.1` from the repo root;
  - **`smoke-fixes`: `python3 phase1/serve-core-on.py`** (its check 0 refuses Bare Earth).
- **Expected results**, to rerun only when a change touches them:
  - C2: `signals-spectral-oli-ui` 85/85 (23 controls; `ONLY=` groups);
  - native spectral 87/87;
  - `signals-ui` 66/66;
  - `signals-sound-ui` 87/87;
  - `signals-iono-activated` public 55/55 (local 56/56 with the private inputs);
  - `signals-overview-ui` 46/46;
  - `signals-radioastro-ui` 57/57;
  - `signals-animals-ui` 108/108;
  - `tooling-t1-t2` 14/14;
  - `historical-gates.test.cjs` 22/22;
  - `smoke-fixes` 114/114;
  - `animals-tab-ui` 315/0 **by composition**.
- **C2 builder:** `phase1/signals/build_spectral_oli.py` needs `SIGNALS_SPECTRAL_SRC` pointing at a staged copy of the two retained USGS archives.
- **Manifest tooling:** `phase1/signals/release_manifest.mjs` (covers `assets/signals/spectral-oli/`).
- **Private boundary:** `python3 phase1/signals/build_iono.py check-activated …`. Public mode needs no private inputs; local mode needs the 13 private files staged from the Mac and deleted afterwards.
- **Live verifier pattern:**
  1. open a live page in the pane;
  2. fetch the manifest and verifier with `cache:'no-store'`;
  3. check both sha256 values first;
  4. indirect-eval the verifier **unchanged**, detached, storing the result on `window`;
  5. read it back.

  Pass means `manifest_ok` true and **165/165**. A `javascript_tool` call times out at 45 s. Never regenerate pins to make a check pass.

## 8. Remaining exceptions and limits
- **No formerly failing suite fails by construction.**
- **Not freshly re-proven:** the full sound BREAK set after T3 (5 selected re-proven); the Animals non-13 mutation controls.
- **Sources at 320 px:** 36 px overflow (DOI, LROC terms, MODIS).
- **Investigations:** G11 (an old cached mixed stylesheet) and F11 (real leave/reopen and bfcache). Neither is an established defect.
- **Disclosures:** L13 (reconstructed live report) and A12 (subjective listening). These are not defects.
- **Untested (V1–V4):** Safari/iPhone, VoiceOver, real bfcache, slow networks, hardware audio timing, compressed transfer sizes.
- **Source rechecks due:**
  - **EarthScope authentication, 15 Dec** (C5/C6; a separate decision for Chad);
  - NOAA GOES v2-2-2, 18 Dec;
  - ICASA, ScienceBase and Zenodo, yearly;
  - SARAO, before any rebuild.

## 9. Cleanup results (detail in close-out §6)
- **Branches:** the three C2 branches were deleted after containment proofs. GitHub = main + 7 kept.
- **Mac:**
  - 78 Git-identical copies (6.49 MB) and 9 transfer and scratch files (2.67 MB) deleted;
  - 11 unique packet files moved to the C2 retained folder;
  - 28 empty folders removed;
  - Downloads: 1 duplicate (the paper, 2.0 MB) deleted, everything else kept;
  - Trash not emptied.
- **Container:** about 936 MB of thread scratch removed; the clone and toolchain kept.
- **Project:** 4 superseded docs removed (290,905 B by Git size); the old handover and close-out removed after their replacements were verified. Before and after figures are in close-out §3a.

## 10. Unresolved owner decisions (Chad)
- **Privacy 1:** GPT's 6 Dec ionosphere review and zip contain the enquiry text and two provider addresses.
- **Privacy 2:** Chad's Gmail appears in REGISTER's GFW line and in three evidence archives.

  For both, nothing has been redacted and history has not been rewritten.
- **The seven kept branches.**
- **C5/C6:** an anonymous EarthScope download before 15 Dec, or an account later. No automatic download.
- **External routes:** C10, C11 (Xeno-canto), C14 (MALS), C15.
- **ATAP (Animals):** waiting on SAIAB/NRF permission and terms. Chad's reply went out on 10 Dec (04:42:15 SAST). No chasing over the festive break and no data-use or build clearance. Record: `ENQUIRIES-ANIMALS.md` rev 10.

## 11. Remaining Signals programme (plan §9). C2 is done. Nothing is selected or authorised by this handover
| Item | Status / dependency |
|---|---|
| C3 §8 Schumann long-term context; C8 §4 soundscape context | Remaining. The retained inputs permit an assessment, not build approval. Each needs Chad's go |
| C13 §11 spectrum reference | Remaining. Confirm the source, then Chad's go. Reference only |
| C1 §10 SUVI pairing; C4 §3 directional swell | Remaining. Assessment and announced acquisition, on Chad's go |
| C5 §6 second seismic station; C6 §6 normal modes | Remaining. The EarthScope 15 Dec authentication decision is separate: act before then only on Chad's go, or accept an account later. No automatic download |
| C7 §1 Sentinel-2, then radar; C9 §7 microbaroms | Remaining. Larger or optional scope as recorded, each on Chad's go |
| C11 §5 terrestrial calls | Remaining source search. The Xeno-canto route is blocked by access |
| C12 §3 South African ocean data | Remaining source search, on Chad's go |
| C14 §12A resolved radio spectrum | Remaining source search. The MALS route is blocked by access |
| C10 Watkins collection; C15 e-CALLISTO | Blocked by access or an external response. No automatic chase or acquisition |
| C16 §8 Schumann amplitude | Blocked by evidence |
| V1–V4 | Deferred: Safari/iPhone, VoiceOver, real bfcache, slow network, hardware audio timing, compressed transfer sizes. Keep their actual scopes |
| G11 / F11 | Remaining investigations, not established defects |
| L13 / A12 | Disclosures, not defects |
| §11 receiver capture | Cancelled; does not restart |
| Privacy decisions 1 and 2 | Open. Do not silently redact or rewrite history |
| Seven kept branches | Keep. Their unique work awaits Chad's disposition |

- **Also carried:** C2's 19 B / 11 B headroom and the older 320 px Sources overflow.
- **Live and unchanged:** the overview and the sole permitted GR13L ionogram. The other ionograms and the correspondence stay private.
- **Suggested order from the plan (a choice to present, not a selection):** C3, C8 or C13 next among the retained or small-source options, with C5's 15 Dec date brought to Chad separately.

## 12. Next agreed action
1. **The next thread orients:**
   - read preferences, memory, past chats and this handover;
   - establish main with `git ls-remote`, and a clean, full-history tree;
   - do the bounded served-manifest check: the manifest and verifier sha256 pins, and that the served comparison is the C2 165-path one (a pinned live verifier run, or `release_manifest.mjs --check` on a clean export);
   - discover and test tools, deferred tools and browser surfaces;
   - report understanding and actual limits in a few lines, then **HOLD**.
2. **Receiving this handover does not authorise:** deploying, acquiring data, contacting anyone, running broad tests, or starting an assessment or feature. One item at a time, the next only on Chad's go.

## 13. Opening message
The copy-and-paste opening message is at the end of the close-out reply and in the Project copy of this file.

## 14. Opening message for the next thread (copy and paste)

```
Bro — new Mother Earth thread. Read in, check, report, then HOLD.

1. Read in: your memory (preferences first), past chats, then the current handover
   reviews/2026-12-10-signals-handover-c2-to-next.md (Project copy claude/HANDOVER-SIGNALS-C2-TO-NEXT.md),
   the close-out reviews/2026-12-10-signals-closeout-c2.md, START-HERE.md §2 and its top live line,
   STATUS.md (newest first), SIGNALS-COMPLETION-PLAN.md rev 1.30 (§1, §3, §4c, §9) and SIGNALS-CHECKLIST.md rev 127.

2. Establish main with git ls-remote. Main at hand-over was daa3736415a419ab2f05b0f6a095ff6faea67ae9;
   explain anything newer before doing anything else. Use a clean, full-history clone (unshallow if needed).

3. Bounded served-manifest check only: confirm the in-force C2 pins — manifest
   reviews/evidence/2026-12-09-signals-c2-rc-manifest.json (165 paths, sha256 e199a154…f667) and verifier
   reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js (sha256 7f9af5b6…b3e1) — and that the served
   comparison is the C2 165-path one (pinned verifier unchanged on the live page, pins checked first; or
   release_manifest.mjs --check on a clean export). No broad test runs for orientation.

4. Discover and test your access before assuming anything is missing: tools and deferred tools, the Mac bridge
   (connected folders; delete needs a per-session grant), the browser pane (GitHub may already be signed in),
   the Chrome extension, Cloudflare, the Project. Name any session permission that genuinely needs renewing.

5. Report in a few lines: your understanding, current main, the pin check result, your actual access and limits.
   Then HOLD.

Access (mine, standing): you may use the Mac files and folders, Chrome extension, browser pane, GitHub and
Cloudflare for this project, including creating, editing and deleting within the agreed scope. Production
still needs my own "Approve: …" line naming the exact candidate commit; GPT's suggested lines are never my
approval. Secrets are in KEYS.md: never typed, printed or pasted.

Receiving this handover does NOT authorise deploying, acquiring data, contacting anyone, running broad tests,
or starting an assessment or feature. C2 is released and closed out; no next item is selected. The remaining
Signals items each wait for my go, one at a time. The EarthScope 15 Dec decision (C5/C6) is separate — raise it
with me, don't act on it.
```
