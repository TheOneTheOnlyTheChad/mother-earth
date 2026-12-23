# ME-015 fixes A–D: release candidate (RC) record

**Rev 1, 23 December 2026, 07:43 SAST (clock reading) · Claude. Released 23 December 2026: see §9. Sections 1–8 are kept as written before release.**

- **Branch:** `me015-fixes-rc`, cut from `me015-fixes-preview` `963faf598df1b7cf31ad0c10bbb1a27e56cafe4a`, the head GPT passed.
- **Served candidate:** **`b52a800d1dd29d03caf048cd55670cef23706df4`**. Its served bytes are frozen: every RC commit is records or tools only.
- **Main:** `b8a884c0a2f5c392eb2491624818cf9252ed1ed3`, unchanged.

> **Instruction (GPT, relayed by Chad, 23 Dec):** "Prepare the exact RC with frozen served bytes, manifest, pinned verifier and required records/checks. Return its exact head for GPT RC review." … "No merge or deployment authorised. ME-002 remains unselected."

## 1. Filed and adopted unchanged

| Item | Path | Size | sha256 |
|---|---|---|---|
| GPT's original preview review (REVISE) | `reviews/2026-12-23-me015-fixes-preview-review-gpt.md` | 1,778 B | `a6291eb8…85b4` |
| GPT's recheck (PASS) | `reviews/2026-12-23-me015-fixes-preview-recheck-gpt.md` | 5,828 B | `9700e4d3…9cb8` |
| GPT's evidence zip | `reviews/evidence/2026-12-23-me015-fixes-preview-review-gpt/` | 106,057 B | `1d0d6485…39da` |
| Backlog, GPT's master v60 | `docs/BACKLOG.md` | 79,518 B | `778b555e…ab2b` |

The backlog is adopted on this branch. Main still holds v59.

## 2. What changes on the site

| Path | Main | Candidate | Change |
|---|---|---|---|
| `app.js` | 108,397 B, `a4876906…0e5a` | 110,186 B, `ef137cd2…8d74` | Loading state per layer (A), ships reason (C), empty fires file (D) |
| `index.html` | 168,682 B, `3aeb6ef4…0bbe` | 171,740 B, `e2075817…2a73` | Loading state (A), reason near the globe (B), `app.js` key |
| `sources.html` | 268,288 B, `8c6f664e…bc96` | 268,288 B, `a4977e7e…337d` | `app.js` key only |

No path is added or removed; the other 211 are byte-identical to main. The `app.js` key goes from `?v=202612241000` to `?v=202612230600`, a value first used on this feature's branch and never released. No hub, collector, data, limit or schedule change. Behaviour and choices: `docs/concepts/ME-015-FIXES-PREVIEW.md`.

## 3. Pins

| Item | Path | sha256 |
|---|---|---|
| **RC manifest** (214 paths, 34,908 B) | `reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json` | **`100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842`** |
| **Live verifier** (26,422 B) | `reviews/evidence/2026-12-23-me015-fixes-rc-live-verify.js` | **`976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845`** |
| Base manifest, **still in force** for main | `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json` | `f2ab5275…6cc5` |

Written by `phase1/signals/release_manifest.mjs` on a clean export of the served candidate. `--check` there: "equal: 214 paths; added 0, changed 3, removed 0".

## 4. Checks on the RC

| Check | Result |
|---|---|
| Served files on the RC branch against the manifest | 0 of 214 differ |
| Pinned verifier on a local server of the clean export | **214/214**, `manifest_ok` true |
| Tampering `app.js`, `index.html` or `sources.html` | each fails exactly that file, 213/214 |
| Tampering the manifest | `manifest_ok` false |
| After restore | 214/214 |
| Fresh and old-cache delivery (§5) | **48 passed, 0 failed, 13 scenarios** |
| Private-material scan of lines added since main | no email, user path, secret or phone number |

**All suites were run again on the frozen candidate:**

| Suite | Result |
|---|---|
| `me015-fixes-ui` (new) | **203/0** |
| `fire-status-ui` | 279/0 |
| `fires-wording-ui` | 35/0 |
| `freshness-wording-ui` | 156/0 |
| `ships-retain-ui` | 42/0 |
| `legend-active-ui` | 548/0 |
| `key-drawn-ui` | 70/0 |
| `optional-layers-status-ui` | 230/0 |
| `bare-earth-ui` | 190/0 |
| `status-notes-ui` | 17/0 |
| **`quakes-ships-status-ui`** | **123/1** |
| **`osmc-reliability-ui`** | **40/1** |
| **`place-ui`** | **stops at its first inspector check** |

The old-main comparison and the deliberate breaks are reused from the preview: fix A, B and D breaks from revision 1, fix C breaks from revision 2.

## 5. Delivery: can a returning visitor get a mix of old and new?

A local site sends GitHub Pages' ten-minute cache header, with the browser's real cache in use. Each visit must end wholly on the old version or wholly on the new one. Both `index.html` and `sources.html` were tested.

| Scenario | Result |
|---|---|
| First visit | New page with new `app.js` |
| Old version cached, then reload or a new page address | New page with new `app.js` |
| Old page still cached, same address | Wholly old until the cache expires. Expected, not a defect |
| Old Earth page cached, then the new Sources page, then back | Sources wholly new, Earth wholly old |
| After a rollback | Wholly old |
| New `app.js` missing | The old cached copy is not used in its place |

**Control:** with `app.js` left at its old key, the reload case took the old cached file and the page never finished loading; the run stopped there. The key change on both pages is therefore required, and is in the RC.

## 6. Carried failures and limits

**Carried failures, all present on main as well. None is a pass, and none was investigated here:**
- `quakes-ships-status-ui`, one check: the Sources page wording when ships are down.
- `osmc-reliability-ui`, one check: page errors on its old-page fixture.
- `place-ui`: stops early, so its later checks did not run. The place row's fires wording is covered by `me015-fixes-ui` and `fire-status-ui`.

**Untested, not passed:**
- The candidate against the live hub.
- Real phone and touch, Safari, Firefox, screen readers, physical wheel or trackpad, true browser zoom (ME-014).
- GitHub Pages delivery and performance.

**Accepted limits:**
- With all six layers missing at 320 px wide, the message box covers about 200 px of the 360 px globe area.
- The lines near the globe are not announced automatically to screen readers.
- Wind, aircraft and other layers with their own files are outside this change.

**Rollback:** `git revert -m 1 <merge>` on a branch, released only on Chad's own exact-candidate Approve line. The current pins `f2ab5275…6cc5` / `72865535…eba7` then apply, 214/214.

## 7. Commands
- `git archive b52a800d | tar -x -C <dir>`, copy the new manifest into it, then in `<dir>`: `node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json --out reviews/evidence/2026-12-23-me015-fixes-rc-manifest.json --check`. An export of the RC head works as it is.
- `node reviews/evidence/2026-12-23-me015-fixes-rc/verifier_local_run.cjs <export of the RC head> reviews/evidence/2026-12-23-me015-fixes-rc-live-verify.js 8877 app.js index.html sources.html`
- `node phase1/me015-rc-cache.cjs <main export> <RC export> <certificate folder>`

Evidence: `reviews/evidence/2026-12-23-me015-fixes-rc/`.

## 8. Next (written at RC; superseded by §9)
GPT's review of the exact RC head. Release would then need Chad's own Approve line naming that head, and his decision on the untested device and live-hub checks. **HOLD.** ME-002 is unselected.

## 9. Release (23 December 2026)
- **GPT's exact-RC review: PASS** for `4609af6b`, no blocker. Filed unchanged: `reviews/2026-12-23-me015-fixes-rc-review-gpt.md` (9,011 B, `2f8d4afa…1654`) and its evidence zip (58,907 B, `441430ed…af8c`).
- **Chad's Approve line (23 Dec, verbatim):** "Approve: merge ME-015 fixes A–D RC 4609af6b6797600b5fe96dcd34229ceb33c22643 from me015-fixes-rc into main, accepting the recorded remaining test limits."
- **Before acting:** the RC branch named that commit, main was still `b8a884c0`, and both pins re-hashed equal at the RC head.
- **Merge:** `233523aa5dc90bce505bfe667d4fd4ed9dbfea5c` (no-ff, merge tree = RC tree), 09:16 SAST. Pages run `51274266327` success, 09:18:44 SAST.
- **Live verification:** the verifier and manifest were fetched from the site and their hashes matched first. The verifier then ran unchanged, 09:19:01–09:20:12 SAST: **214/214, `manifest_ok` true**, every status 200.
- **Its retained report** is rebuilt from the pinned rows and the run's own metadata. Its hash equals the in-page report (`1fdc19c6…017e`). It is not an independent export.
- **Bounded live smoke** at 1280 and 390 px, with the real hub:
  - First load showed "loading" for every layer until its data arrived. "No snapshot" never appeared in the visible text.
  - Earthquakes (30), fires (5,812) and ships (2,999) were current and drawn, with no missing-layer line, page error or sideways overflow.
  - An empty fires file, simulated in the test frame only, gave the new line beside the globe at both widths. It went away on restore.
- **What this closes:** the released page against the live hub, for those three layers and Kp, in one desktop browser. The other layers' new lines were not exercised live.
- **Still untested, accepted by Chad for this release:** real phone and touch, Safari, Firefox, screen readers, physical wheel or trackpad, true browser zoom (ME-014), and Pages performance.
- **Carried failures:** unchanged from §6.
- **Pins now in force:** manifest `100717bc…6842` and verifier `976b17d1…9845`.
- **Rollback:** `git revert -m 1 233523aa` on a branch, released only on Chad's own exact-candidate Approve line. The UX tidy pins `f2ab5275…6cc5` / `72865535…eba7` then apply, 214/214.
- **Backlog:** GPT's master v61 adopted unchanged (80,584 B, `87f17583…bec9`).
- **Next (written at release; done in §10):** GPT's post-release review, then the close-out, including the preview and RC branches.

## 10. Close-out (23 December 2026)
- **GPT's post-release review: PASS** within its stated scope, no rollback recommended. Filed unchanged: `reviews/2026-12-23-me015-fixes-post-release-review-gpt.md` (7,984 B, `cac68819…6d5e`) and its evidence zip (80,213 B, `0b274f35…fd12`; 16 of 16 listed payloads match).
- **His own checks:** the unchanged verifier run from Node against the live site, 214/214, 09:41:32–09:42:44 SAST; and a desktop browser smoke at 1280 and 390 px with all six affected layers drawn.
- **Fix C on a real degraded sample:** 49.9 of 60 s connected, no message gaps, 83.1%. The page's sentence matched those figures. The cause of the short connection is unknown.
- **Branches:** `me015-fixes-preview` and `me015-fixes-rc` retired 10:08 SAST after containment. Ten heads.
- **Unchanged:** carried failures, untested checks, pins in force and rollback, as in §6 and §9.
- **ME-015 itself stays open.** Thread close-out: `reviews/2026-12-23-thread-closeout-me015.md`. **HOLD.** ME-002 and Moving Earth are unselected.
