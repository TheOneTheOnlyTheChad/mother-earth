# Mother Earth: next-thread handover after SIGNALS §11 human-made radio (reference only; live and closed out). Next: Chad selects the next item (§12A suggested by Chad as a candidate)

6 Dec 2026 · Claude. Supersedes `reviews/2026-12-06-signals-handover-after-section9-ionosphere-tooling.md` (kept). Times are UTC clock readings unless marked SAST (= UTC + 2).

## 1. Roles and talk style
- **Roles:**
  - **Chad** owns the project, chooses scope and approves production with his own "Approve: …" line naming the exact candidate commit.
  - **Claude** implements, tests and prepares candidates. It deploys only after that approval, then verifies live and keeps the records.
  - **GPT** reviews independently. **GPT's suggested approval lines are never Chad's approval.**
- **Talk style:** call him "bro". Bottom line first, then short sections. SAST for operational times; science times in UTC, labelled. Say up front when he's needed at the Mac; warn before anything long.
- **Before any download,** give him the exact files, purpose and size, and wait for his go. **Human verification:** open the site in his Chrome extension, tell him straight away; never bypass.
- **Records:** every time is a printed clock reading (print in the same command, copy it; never type a time). Copy hashes and sizes from committed bytes; abbreviate from one printed full value (first 8, last 4). File GPT reviews and zips unchanged. Read GPT's files from `~/Documents/ChatGPT/Mother Earth/` and look there before writing "none filed".
- **Travel (Chad):** Durban 7–27 Dec with the MacBook; **the Pi stays at home**. OpenSky aircraft counts and positions pause (home network only); accepted. **No travel infrastructure work.** A more independent setup is assessed after 27 Dec.

## 2. Main, release, live state and evidence

| | |
|---|---|
| Main at hand-over | **The close-out commit(s) after `16b50a0`** (records only). Recheck with `git ls-remote origin main`. |
| §11 release | Merge **`16b50a0dfaa0efa9fb07f5236654a9df449ae9c7`** (`--no-ff`; parents `fdf63f6` and **`b232e15f020c5f44eb8ac10514695b235efd7bb2`**); tree = RC. Pushed 17:16:23 UTC, fast-forward, no force. Pages run success 17:17:29 UTC. |
| What it is | **Reference-only explanation** of how a 1090 MHz aircraft (Mode S / ADS-B) message is sent, received and checked: static text and three tables in `signals.html` `#radio`; six illustrative SVG diagrams in a lazy, SRI-pinned module `signals-radio.js` (13,199 B) opened on demand; Sources entry `#signals-radio`. **No measurements, no receiver data, no Pi collection.** Each figure is captioned "Illustrative diagram from cited technical references; not a measurement." |
| Approval | Chad, verbatim: "Approve: merge and deploy signals-radio-rc at b232e15f020c5f44eb8ac10514695b235efd7bb2 for SIGNALS §11, reference only. Keep ionosphere disabled. Run the pinned live verification (manifest_ok true, 155/155), focused live checks, then close out and prepare the handover." **Used up.** |
| GPT reviews, §11 (filed unchanged) | Rev 2 REVISE (`fc1b84b8…`), rev 3 recheck PASS (`aa2ea2a5…`), preview review PASS (`17357518…0241`; zip `679ee3a1…2a69`, 51/51); **RC review PASS** (`7a79c6cd…7aea`; zip `1484a981…0e65`, 28/28; GPT audit 170/170 plus four verifier controls). |
| Live check (Claude, browser pane) | Manifest `reviews/evidence/2026-12-06-signals-radio-rc-manifest.json` (**155 paths**, `e9099b0c…200c`, 25,342 B) and verifier `reviews/evidence/2026-12-06-signals-radio-rc-live-verify.js` (`aa4a1eb8…0508`, 19,823 B), both hash-checked first; verifier unchanged and detached: **manifest_ok true, 155/155, all 200** (17:17:47–17:18:49 UTC). Report `reviews/evidence/2026-12-06-signals-radio-live-verify-report.json` (`d5f2a9ad…cb18d`), byte-identical to the pane's. Settle check on the records deploy 17:21:59 UTC: manifest + 3 changed served files equal. |
| Focused live checks | `reviews/evidence/2026-12-06-signals-radio-release/live-inspection.json`: nothing loads before Open; Open fetches only `signals-radio.js?v=202612061400`; six captioned figures. **Ionosphere still disabled:** module, folder and WebP 404; no section/link/text/requests. |
| Hub | **0.6.25, untouched** (read 17:19:48 UTC). Five carried observations, uninvestigated: opensky-bbox, history:drifter-fixes, firms:recovery, ships (now "down"; earlier "degraded"), drifters (HTTP 500). |
| Rollback | `git revert -m 1 16b50a0 && git push origin main`, on Chad's authority; the 12B 154-path manifest and verifier are then back in force. |
| **Served comparison in force** | **The §11 155-path manifest `e9099b0c…200c` and verifier `aa4a1eb8…0508`.** A future release extends it as its base: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-06-signals-radio-rc-manifest.json …`. |
| Records | Release record `reviews/2026-12-06-signals-radio-release-record.md`; RC record `reviews/2026-12-06-signals-radio-rc.md`; preview record `reviews/2026-12-06-signals-radio-ui-preview.md`; assessment `docs/concepts/SIGNALS-SECTION11-ASSESSMENT-AND-PROPOSAL.md` **rev 3** (D1–D10 accepted); REGISTER "Reference only (no data source) — SIGNALS section 11"; evidence folders `reviews/evidence/2026-12-06-signals-radio-*`. |
| Earlier sections (still live) | §9 ionosphere tooling `c716f45` (feature disabled). 12B `787b49b`. §9 magnetic `73d4b11`. §7 `75b27dd`. §8 `20cefc9`. §2 `7886f89`. §1 `049d1a3`. §10 `112731a`. §6 `6b6ec58`. §5 `42fe011`. §4 `7e2cc53`. §3 `2dc0942`. All their files are among the 155. |

## 3. Private material (Mac only; never commit or publish)
- **§9 ionosphere** package unchanged: `~/Documents/Mother Earth/_source-data/signals-ionosphere/` and `_review/2026-12-06-signals-iono-ui-preview-r1-PRIVATE/` (activation-ready). **`check-disabled` must pass with the nine private hashes and `--forbid-pixels <A1 png>` before any public release** (done for §11 on the final export: pass; re-encoded control caught).
- **§11 receiver material:** `~/Documents/Mother Earth/_source-data/signals-radio/` holds `capture-stats.sh` (**never run**) and `field-inventory.json` (read-only inspection notes). The receiver extension is **deferred**; no Pi collection, no measured charts, no invented example measurements.
- **§11 privacy rule (standing):** no receiver coordinates, identifiers, station/feeder names, serial, distance/range figures or address in the repo or the page.

## 4. Reading order for the next thread
1. `START-HERE.md`: §2 standing rules (testing rule), the top lines (`16b50a0` first), the "SIGNALS §11 … CLOSED OUT" pointer and lessons.
2. `STATUS.md`, newest entries (6 Dec).
3. This file.
4. `docs/concepts/SIGNALS-CHECKLIST.md` rev 79 (§11 block H0–H7; programme rows).
5. `reviews/2026-12-06-signals-radio-release-record.md`.
6. For the next spec item: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md`, `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`, and the latest assessments (§11, §9 ionosphere, 12B) for the pattern.

## 5. Decisions and permissions in force
- **SIGNALS** is the active programme: assess → proposal → GPT → Chad's go → preview → GPT → RC → (GPT) → Chad's Approve line → release → records.
- **§11 decisions D1–D10** accepted as recommended (assessment rev 3). Caps: first Open ≤ 14,000 B (13,199); static growth ≤ 7,000 B (6,953; **47 B headroom**). Sources cited, not copied: Sun, *The 1090 Megahertz Riddle* 2nd ed. (doi 10.34641/mg.11, CC BY-NC-SA 4.0); readsb v3.16.17 (`09472093…`); ICASA National Radio Frequency Plan 2026 (Gazette 55046; the interactive page labels it 55048; the plan's table 1087.7–1093.3 MHz vs footnote 5.328AA 1092.3 MHz, both recorded, neither drawn). Recheck ICASA yearly and before any rebuild.
- **§11 deferred:** the receiver-data extension (measured stats from Chad's Pi). Only on Chad's go, after his return, with files/sizes announced first.
- **§9 ionosphere:** activation (N7) waits on GIRO/LGDC and SANSA's reply to Chad's 6 Dec enquiry. No follow-up without Chad. Conditions as in the previous handover §5.
- **Unselected:** **§12A radio astronomy** (Chad said he may select it after §11); the 12B G8 wording fix; the five hub observations. **Chad selects.**
- **Testing workflow (standing rule):** focused tests from the changed feature and shared dependencies; reuse evidence when inputs are unchanged; prove new checks bite; no broad packs or Animals pins without a reason; disclose carried failures.
- **Not authorised without Chad's go:** any build, merge, deployment, hub change, data download, broad test run, account, provider enquiry or follow-up, hardware/Pi change, remote-access install, router change, assessment start or feature start. Production also needs his own Approve line.

## 6. Unresolved findings and testing limits (carried)
- **§11:** Tested in Chromium only (no Safari, real phones, screen readers, real bfcache); transfer sizes unmeasured.
- **§9 ionosphere:** O1–O9 and its testing limits, as in the previous handover §6.
- **12B:** G8, G10; earlier sections as in earlier handovers.
- **Test debt:** `smoke-fixes`; two stale Animals tamper definitions; test 19b (+9,123 B).

## 7. Checklist status (rev 79)

| Status | Items |
|---|---|
| Done | Sections 3, 4, 5, 6, 1, 2, 8, 7, 9 (magnetic), 10, 12B, **11 (H0–H7)**; §9 ionosphere tooling (N0–N6c, N8) |
| Remaining | §9 ionosphere N7 (waiting on providers); **§12A** (unselected) |
| Not done (optional) | Independent GPT live checks (A8, E17, L9, F9, I9, M13, X11, 12B G10) |
| Deferred / carried | §11 receiver extension; as in rev 76 otherwise |

## 8. Access, tools and browser surfaces
- **Chad (6 Dec):** "i am giving explicit access to github, cloudflare, my mac folders to write, edit and delete and whatever else you need to continue with our work". Access does not authorise an unrelated change, provider correspondence, account request, hardware change or production release. Secrets are in KEYS.md: never typed, printed or pasted.
- **What worked this thread:** container `git push` after `add_repo` (push access); `gh api` Actions query returned run status this time; browser pane (github.io, workers.dev, GitHub, Cloudflare) for live checks; **Chrome extension** for the Pi (`adsb-feeder.local`), which the pane cannot reach; Mac via `mcp__remote-devices__*` (`device_bash` VM, `device_stage_files`, `device_commit_files` re-encodes binaries; `device_list_dir`).
- **Live verifier pattern:** open the live manifest URL in the pane (no CSP); fetch manifest and verifier with `cache:'no-store'`, check both sha256 against the pins, then run the fetched verifier text unchanged by indirect eval, store the promise result on `window`, read it back in a second call (a pane call times out at 45 s).

## 9. Fresh-container test setup (§11)
- `NODE_PATH=/opt/npm-tools/node_modules node phase1/signals-radio-ui.test.cjs`: **35 checks** on a `git archive HEAD` export served at `http://localhost/`; **16 break definitions** via `BREAK=<name>`.
- `signals-ui` (66; pin 1e includes `#radio`), `signals-nav` (3,886), `signals-iono-disabled` (10; `SIGNALS_IONO_SRC=<staged private folder>` adds the pixel reference).
- Manifest check: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-05-signals-gw-rc-manifest.json --out reviews/evidence/2026-12-06-signals-radio-rc-manifest.json --check` on a clean export; expect equal, 155.
- SRI restamp for `signals.html`'s loader after any module change (recompute sha384 of `signals-radio.js`).

## 10. Cleanup at this close-out
- **Branches `signals-radio-assess` (`0f4d9b5`), `signals-radio-ui` (`ced00c5`), `signals-radio-rc` (`b232e15`) are NOT deleted.** Each tip is in main (0 ahead). `git push --delete` from the container returned HTTP 403 (as before), and the `gh api` ref delete was refused by the session's safety check; Claude did not work around that refusal. Chad can delete them on GitHub's branches page, or tell the next thread to do it.
- Mac mirror: the 51 paths changed by `fdf63f6..9262740` written to `~/Documents/Mother Earth/` and verified 51/51 by git blob hash (43 new; 8 were the previous committed version, no hand edits).
- Mac `_review/2026-12-06-signals-radio-{assessment,rc,ui-preview}/` moved to `_to_delete/2026-12-06-signals-radio-review-copies/`; each file was first matched by blob hash to a committed file (current or in history). Chad can delete that folder.
- Kept: `_source-data/signals-radio/`, all ionosphere private material, GPT's folder, every record, manifest, verifier and live report.
- Container: private staged inputs already removed at RC; working tree clean.

## 11. Next agreed action
1. **The next thread orients** (main, clean tree, served-manifest check with the **155-path** manifest and pinned verifier, ionosphere still 404, hub `/status`, tools), reports in a few lines, and holds.
2. **Chad selects the next item** (§12A suggested by him as a possibility; nothing pre-selected).
3. If GIRO/LGDC or SANSA reply, report the scope findings to Chad; activation only on his go.

## 12. Opening message for the next thread (copy and paste as one block)

```
Mother Earth, new thread. Programme: SIGNALS. Sections 1–11 and 12B are live and closed out for their released parts (§11 human-made radio went live 6 Dec as a reference-only explanation with six illustrative diagrams, no receiver data; §9 ionosphere TOOLING released with the feature disabled and unpublished, waiting on GIRO/LGDC and SANSA). I'm in Durban 7–27 Dec with the MacBook; the Pi stays home; no travel infrastructure work. Next: I'll select the next item after you report (possibly §12A). Nothing starts until I say go.

Read START-HERE.md first (§2 standing rules incl. the testing rule; the top live lines; the "SIGNALS §11 … CLOSED OUT" pointer and lessons), then STATUS.md (newest first), then reviews/2026-12-06-signals-handover-after-section11.md (Project copy claude/HANDOVER-SIGNALS.md), then docs/concepts/SIGNALS-CHECKLIST.md rev 79, then reviews/2026-12-06-signals-radio-release-record.md. Also read my memory and search past chats so you know who I am and what we've built.

State: main = merge 16b50a0 of approved b232e15f (§11, page only) plus records commits. Served comparison in force: reviews/evidence/2026-12-06-signals-radio-rc-manifest.json (155 paths, sha e9099b0c…200c) with verifier reviews/evidence/2026-12-06-signals-radio-rc-live-verify.js (19,823 B, sha aa4a1eb8…0508); live 155/155 with manifest_ok on 6 Dec (17:17:47–17:18:49 UTC). Ionosphere UI absent, module/image paths 404. Hub 0.6.25 untouched; five observations (opensky-bbox, history:drifter-fixes, firms:recovery, ships, drifters HTTP 500) stay separate and uninvestigated. Private, never in the repo: Mac _source-data/signals-ionosphere/, _review/2026-12-06-signals-iono-ui-preview-r1-PRIVATE/, _source-data/signals-radio/. No receiver coordinates, identifiers, names, serial, range figures or address anywhere public. §11 receiver extension deferred.

Testing workflow (standing rule, START-HERE §2): focused tests from the actual changed feature and its shared dependencies; reuse evidence when inputs are unchanged; prove new tests bite; broader packs only with a stated reason; disclose carried failures.

First, and only this: establish current main (git ls-remote) and a clean tree; run the served-manifest check against the live site (manifest sha first, then the reviewed verifier unchanged, detached; pass = manifest_ok true and 155/155); confirm the ionosphere paths still 404; read the hub /status; discover and check your tools, deferred tools and browser surfaces; then report to me in a few lines and hold. Tell me before any download.

You have my explicit authorization to use the Mac files and folders, Chrome extension, browser pane, GitHub and Cloudflare as needed for this project, including creating, editing and deleting within the agreed scope. This does not authorize an unapproved production release or unrelated changes: production still needs my own "Approve: …" line naming the exact candidate commit, and GPT's suggested lines are never my approval. Secrets are in KEYS.md: never typed, printed or pasted.
```
