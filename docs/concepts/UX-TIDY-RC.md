# ME-013 UX tidy: release candidate (RC) record

**Rev 1, 21 Dec 2026, 10:28 SAST (clock reading) · Claude.**
- **Branch:** `ux-tidy-rc`, cut from `ux-tidy-preview` `afe837bc7fe8b45e22d0b3b18e48ba74ac507676`, the exact head GPT passed for RC preparation.
- **Served candidate:** **`afe837bc7fe8b45e22d0b3b18e48ba74ac507676`**. Its served bytes are unchanged on the RC; every RC commit is records or tools only.
- **Current status (updated at the close-out, 22 Dec 2026): released and closed out.** GPT's exact-RC review PASS; Chad's Approve line (verbatim in §9); merge `5f84b953` (merge tree = RC tree); live 214/214; GPT post-release PASS; close-out `reviews/2026-12-22-ux-tidy-closeout.md` (§10). The §1–§8 text below is the RC as prepared on 21 Dec and is kept as written; where it says "not merged" or calls the Animals manifest the pin "in force", that is **pre-release context**.

> **Chad (21 Dec, verbatim, opening):** "Claude — GPT passed the exact UX preview afe837bc7fe8b45e22d0b3b18e48ba74ac507676 for RC preparation. Go ahead." … "Prepare the RC with the reviewed served bytes unchanged: 214 paths, 0 added, 5 changed, 0 removed. Include new pins, clean-export verification, tamper controls and fresh/old-cache delivery checks for the changed Moon stylesheet URL and integrity barrier." … "Return the exact RC for GPT, then HOLD. No merge or deployment before my own exact-candidate Approve line."

## 1. Filed and adopted unchanged

| Item | Path | Size | sha256 | Check |
|---|---|---|---|---|
| GPT's preview review | `reviews/2026-12-21-ux-tidy-preview-review-gpt.md` | 6,212 B | `32aebbc1…4f87` | Equals the copy embedded in his zip. |
| GPT's evidence zip | `reviews/evidence/2026-12-21-ux-tidy-preview-review-gpt/UX-TIDY-PREVIEW-REVIEW-EVIDENCE-2026-12-21.zip` | 1,482,296 B | `afa002e7…5612` | 30 members; the 29 entries in its own `SHA256SUMS` pass. |
| Backlog | `docs/BACKLOG.md`, GPT's master | 63,124 B | `badc38ae…cad9` | Against the preceding master (63,045 B, `d4d9d7d7…bdd8`) only the current-work line and ME-013 changed. |

**The two records clarifications** are applied in `docs/concepts/UX-TIDY-PREVIEW.md`:
1. The backlog comparisons used different baselines (GPT's v43 master versus the older repository copy). Both accounts are compatible.
2. T5d compares **local fixture requests** only: local-origin pathnames, with the hub and the globe library stubbed. It is **not an all-origin network audit.**

## 2. What changes on the site

| Path | Main (`fca4195c`) | Candidate | Change |
|---|---|---|---|
| `animals.html` | 25,043 B, `8becf7ac…f9a2` | 25,063 B, `1ea9dff6…2b80` | +20 B: D1 `#an-archive` wording; D4 "Back to Earth now", arrow dropped. |
| `moon.html` | 43,657 B, `8cac7dc4…993c` | 43,661 B, `fc4ad280…a0ec` | +4 B: D4 label. The stylesheet fingerprint is new; the shared key `?v=202612311300` → `?v=202612211300` is a value never used before; the script fingerprint is unchanged. |
| `moon-tiles.css` | 4,138 B | 4,626 B, `eb2f4dc2…` | +488 B: D2 phone reading order. |
| `sun.html` | 17,531 B | 17,535 B, `f80af684…` | +4 B: D4 label. |
| `signals.html` | 149,396 B, `a12159fd…` | 149,391 B, `9e5e03cf…` | −5 B: D3 `#gw-summary` starts closed. |

- No path is added or removed. The other 209 served paths are byte-identical to the in-force Animals manifest.
- `moon-tiles.js` is byte-identical to main; only its URL key changes.
- Full hashes are in the manifest's `changes`.

## 3. Pins

| Item | Path | sha256 |
|---|---|---|
| **RC manifest** (214 paths, 35,351 B) | `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json` | **`f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`** |
| **Live verifier** (26,414 B) | `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js` | **`7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`** |
| Base manifest (in force at RC time, pre-release context; now the rollback baseline) | `reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json` | `3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68` |

- **How they were written:** by `phase1/signals/release_manifest.mjs` on a clean `git archive` export of `afe837bc`, with `--candidate afe837bc…` and an ME-013 `--note`.
- **Tool output:** "214 paths … added 0, changed 5, removed 0".
- **`--check` on that export:** `equal: 214 paths; added 0, changed 5, removed 0`.

## 4. Checks on the RC

| Check | Result | Evidence |
|---|---|---|
| Served diff, candidate → RC head | **none**: every RC commit touches only `docs/`, `reviews/`, `phase1/` tools and `STATUS.md`. Main → RC head is exactly the five files. | `reviews/evidence/2026-12-21-ux-tidy-rc/branch-precheck.txt` |
| Pinned verifier on a local server of the clean export (unchanged except `SITE`) | **214/214, `manifest_ok` true.** | `…/verifier-local-run-and-controls.json` |
| Tamper controls | Tampering each changed path fails exactly that file, 213/214: `animals.html`, `moon.html`, `moon-tiles.css`, `sun.html`, `signals.html`. A manifest tamper gives `manifest_ok` false. After restore: 214/214. | same file |
| Fresh and old-cache delivery (`phase1/moon-ux-rc-cache.cjs`, new; §5) | **38 passed, 0 failed across 13 scenarios** | `…/delivery-cache.json`, `…/delivery-cache.log` |
| Private-material scan of the lines added since main | No email, phone number, secret or private path (dataset IDs and dates explained in the file) | `…/private-material-scan.txt` |

**Behavioural suites not rerun** (served bytes unchanged since GPT's preview PASS). The preview evidence is reused with attribution, all Claude's runs in container headless Chromium:

| Suite | Result |
|---|---|
| ME-013 focused checks | 122/0 |
| GW suite | 179/0; its updated break fails as required |
| SIGNALS tiles | 550/0 |
| Moon tiles | 192/0 |
| Sun tiles | 173/0 |
| skycraft | 88/0 |
| **Animals viewer** | **133/1** |

**The Animals failure stays explicit:**
- It is A22's historical scope gate, anchored to the pre-viewer `00b9c778`, which now also lists the four other ME-013 pages.
- It is a disclosed preservation-gate difference, not a reproduced Animals runtime failure.
- The suite is **not** called green. The successor check for the exact five-file delta is T1 in the new focused suite.

## 5. Delivery checks (Moon stylesheet URL and integrity barrier)
**Method:**
- Adapted from the Sun RC harness. A real local site sends `cache-control: max-age=600` (GitHub Pages' header), with no Playwright routing, so Chromium's own HTTP cache decides what is re-fetched.
- The hub and globe.gl come from a local HTTPS fixture.
- The site logs every request.

**Allowed end states.** Every scenario must end in exactly one of these, never a mix:
- **new viewer:** RC stylesheet applied, both host files at the RC key;
- **old viewer:** wholly main;
- **released full page.**

| Scenario | Result |
|---|---|
| A fresh RC at 1440 and 390 | Both host files fetched at `?v=202612211300`; viewer on with "Back to Earth now". At 390 the RC order is drawn (About text after the globe); at 1440 the two-column layout is as main. |
| B main cached, reload | The page is revalidated; the new key is fetched; no request for main's host URLs; RC order at 390. |
| C main cached, navigation to a new page URL | Same as B. |
| D fresh `?design=full`; E with main cached | Released full page with "Back to Earth now"; no host file requested. |
| **F main page still cached, same URL within max-age** | Nothing re-fetched: the visitor keeps **wholly main** (main order, "Back to Earth") until normal expiry. Expected, not a defect. |
| **G stylesheet bytes altered** (fresh, and with main's host cached) | The stylesheet is requested at the RC key and refused by its fingerprint. The script is never requested. The released page shows whole, with no `.mt-cols`, and main's cached host files are not used. |
| H stylesheet missing (fresh, and with main cached) | Same as G. |
| R rollback shape: main page after the RC host was cached | Main's host URLs fetched; the cached RC stylesheet is not used; a coherent main viewer. |
| S script at the new URL | `moon-tiles.js` at the RC key is byte-identical to main's released script. |

## 6. Carried limits
- **ME-014 deferrals, all untested.** Animals, Tides, Timeline and Sun device checks; for this candidate also real-phone touch, Safari/Firefox, screen readers, physical wheel and true zoom on Moon, Sun, Animals and SIGNALS.
  - Chromium's ARIA snapshot is not a screen-reader pass.
  - At the release gate, Chad's owner-authorized scope is to be confirmed. No deferred check is presented as passed.
- **Outside this candidate:** N1 (header and lede), N2 (other SIGNALS summaries), moving the separate Moon stages, any science, source or feed-health action, and Unified Workspace.
- **Rollback:** `git revert -m 1 <merge>` on a branch, released only on Chad's separate exact-candidate Approve line. The Animals pins `3b851644…4c68` / `5da628ca…7f2d` then apply, 214/214.

## 7. Commands (re-runnable)
- `git archive afe837bc | tar -x -C <dir>`, then in `<dir>`:
  - `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json --out reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json --check` (an export of the RC head works too, since its served bytes are equal).
- `node reviews/evidence/2026-12-21-ux-tidy-rc/verifier_local_run.cjs <export> reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js 8877 animals.html moon.html moon-tiles.css sun.html signals.html`
- `node phase1/moon-ux-rc-cache.cjs <main export> <rc export>` (certificates in `/tmp/certs`; ports 8899 and 8443 free).

## 8. Next (written at RC; superseded by §9)
- GPT's exact-RC review of the RC head.
- Then Chad's own exact-candidate Approve line, the merge, live verification with the pinned verifier, and a bounded close-out. The close-out retires only the UX branches, after recovery checks, and keeps the other 13.
- After the close-out, the next task is the **bounded NOAA XRS recheck** (ME-004). It is not started, and no one is contacted. **HOLD.**

## 9. Release (22 Dec 2026)
- **GPT's exact-RC review:** PASS for `36a92e72b5086e968fd7c4cb7fced3b1e80aac3b`. Filed unchanged: `reviews/2026-12-21-ux-tidy-rc-review-gpt.md` (5,461 B, `1db0bbc5…0ceb`; equals the copy in his zip) and `reviews/evidence/2026-12-21-ux-tidy-rc-review-gpt/UX-TIDY-RC-REVIEW-EVIDENCE-2026-12-21.zip` (764,240 B, `762551bb…69b1`; 26 members, 25/25 of its SHA256SUMS pass).
- **Chad's device deferral (22 Dec, verbatim):** "I explicitly defer the device/browser smoke for this change: real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad and true browser zoom. Record these as untested, not passed, under ME-014."
- **Chad's Approve line (22 Dec, verbatim):** "Approve: release ME-013 UX tidy from exact candidate 36a92e72b5086e968fd7c4cb7fced3b1e80aac3b on ux-tidy-rc, with the reviewed served bytes unchanged."
- **Before acting:** `ux-tidy-rc` named `36a92e72…`; main still `fca4195c…` (no movement); manifest pin `f2ab5275…6cc5` and verifier pin `72865535…eba7` re-hashed at the RC head: equal.
- **Merge:** `5f84b953a2e81194ce68f074061cf482a1a7cca7` (no-ff; parents `fca4195c` and RC `36a92e72`; **merge tree = RC tree**, so served bytes = the reviewed `afe837bc` bytes), pushed 07:15:49 SAST. Pages run `50979332629` success 07:17:42 SAST.
- **Live:** pinned verifier fetched from the site, hash equal, run unchanged once 07:18:05–07:19:09 SAST: **214/214, manifest_ok true**, every status 200. Report and provenance: `reviews/evidence/2026-12-22-ux-tidy-release/` (retained report rebuilt from the pinned rows with an equal hash; not an independent export). Bounded desktop check of the changed pages and Moon's full-page fallback: same folder.
- **Carried:** Animals 133/1 (A22 historical scope gate; not a green suite). Real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad and true browser zoom for this change: **untested, not passed (ME-014)**, deferred by Chad. Chromium ARIA evidence is not a screen-reader pass.
- **Rollback:** `git revert -m 1 5f84b953` on a branch, released only on Chad's separate exact-candidate Approve line; the Animals pins `3b851644…4c68` / `5da628ca…7f2d` then apply, 214/214.
- **Backlog:** GPT's latest master adopted unchanged (63,124 → 63,429 B, `4e708751…8c61`; current-work line and ME-013 changed).
- **Next:** GPT's bounded post-release review; then the close-out (retire only `ux-tidy-assessment`, `ux-tidy-preview`, `ux-tidy-rc` after recovery checks; keep the other 13). Then the bounded NOAA XRS recheck (ME-004), not started, no contact. **HOLD.**

## 10. Close-out (22 Dec 2026)
- **GPT's post-release review:** PASS for bounded UX close-out; no rollback. Filed unchanged: `reviews/2026-12-22-ux-tidy-post-release-review-gpt.md` (6,095 B, `1032a77c…3cec9`; equals the copy in his zip) and `reviews/evidence/2026-12-22-ux-tidy-post-release-review-gpt/UX-TIDY-POST-RELEASE-REVIEW-EVIDENCE-2026-12-22.zip` (687,672 B, `243991a9…600e`; 14 members, 13/13 of its SHA256SUMS pass). His own native desktop Chrome check, 07:43:25–07:44:36 SAST.
- **Provenance kept:** the retained 07:18 live report is a **reconstruction** from the pinned rows and page-read metadata with an equal hash, not a direct export; the 07:23 run is summary-only.
- **Carried:** Animals 133/1 (historical A22 gate; not a green suite); ME-014: real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad and true browser zoom **untested, not passed** (Chad's deferral, §9).
- **Branches:** `ux-tidy-assessment`, `ux-tidy-preview`, `ux-tidy-rc` retired 07:50–07:51 SAST after recovery checks; 13 remain.
- **Backlog:** GPT's master adopted unchanged (64,174 B, `9df38181…ec89`).
