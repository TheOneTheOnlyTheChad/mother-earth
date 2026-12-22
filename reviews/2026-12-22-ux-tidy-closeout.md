# ME-013 bounded UX tidy: close-out (22 Dec 2026)

Claude · from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3, bounded to this release: the thread continues; there is no thread handover or opener. Times are SAST clock readings.

> **Chad (22 Dec, verbatim, opening):** "Claude — GPT's post-release review is PASS. Complete the bounded UX close-out." … "Close the bounded UX release without closing unrelated ME-013 ideas. Preserve the reconstructed-report qualification, Animals historical failure and ME-014 deferrals." … "Retire only ux-tidy-assessment, ux-tidy-preview and ux-tidy-rc after recovery/containment checks. Keep the other thirteen branches." … "Then HOLD. The NOAA XRS recheck is next, but do not start it or contact anyone during close-out."

## 0. Delete capability
- [x] Repository attached with push access since 20 Dec (push used for this release).
- [x] Probe 07:49:49: write and delete in `~/Documents/Mother Earth` and `~/Downloads` both passed, under the grant from 21 Dec. No new grant was needed. GPT's folder and `~/mother-earth` were not probed.

## 1. Release boundary
- [x] **Merge:** `5f84b953a2e81194ce68f074061cf482a1a7cca7`. Parents: `fca4195c` and the approved RC `36a92e72b5086e968fd7c4cb7fced3b1e80aac3b`. Merge tree = RC tree; the served bytes are those of `afe837bc`.
- [x] **Deployments:**

| Pages run | Head | Success (SAST) |
|---|---|---|
| `50979332629` | merge | 07:17:42 |
| `50980252830` | records `877b7ded` | 07:23:33 |
| `50980766250` | records `241786f2` | 07:26:57 |

  Served paths changed since the release: 0 of 214 (later commits are records only).
- [x] **In force:** manifest `reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json` (214 paths, 35,351 B, `f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`) and verifier `reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js` (26,414 B, `7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`).
  - Rollback: `git revert -m 1 5f84b953` on a branch, only on Chad's separate exact-candidate Approve line. The Animals pins `3b851644…4c68` / `5da628ca…7f2d` then apply.
- [x] **Live runs:**
  - Claude, 07:18:05–07:19:09: 214/214, manifest_ok true. **The retained report is reconstructed** from the pinned rows and page-read metadata with an equal hash (`4d6e38f2…9049`); it is not a direct export.
  - Claude, 07:23:50–07:24:58: 214/214, **summary only**.
  - GPT, native desktop Chrome, 07:43:25–07:44:36: focused check of the changed presentation, PASS.
- [x] **Bounded served comparison at close-out:** `release_manifest.mjs --check` on a clean export of main → "equal: 214 paths; added 0, changed 5, removed 0" (result in the close-out reply).

## 2. Records
- [x] **GPT's post-release review** filed unchanged: `reviews/2026-12-22-ux-tidy-post-release-review-gpt.md` (6,095 B, `1032a77c…3cec9`; equals the copy in his zip).
  - Evidence zip: `reviews/evidence/2026-12-22-ux-tidy-post-release-review-gpt/…zip` (687,672 B, `243991a9…600e`; 13/13 of its SHA256SUMS).
  - Each was looked up at its exact path in GPT's folder.
- [x] **Backlog:** GPT's master adopted unchanged, 64,174 B, `9df3818199625bcaf8c67a24981b499a50ec1709bcab4127ac3c3b3abed0ec89`.
  - Changed rows: current-work, ME-013 (bounded UX release recorded), ME-014 (deferrals).
  - Only the bounded release is closed. The N1/N2 ideas and the separate Moon stages stay open and unselected.
- [x] **RC record** `docs/concepts/UX-TIDY-RC.md`: the opening now states "released and closed out", where it had said "not merged or deployed". The §1–§8 text that calls the Animals manifest "in force" is marked as pre-release context. §10 records the close-out.
- [x] **STATUS** (new top entry), **START-HERE** (§2 live state, served comparison, rollback, branches; §5 next; §6 O24) and **PROJECT-INDEX** (ME-013 row).
- [x] **Carried:**
  - Animals 133/1: the historical A22 scope gate; not a green suite.
  - ME-014, deferred by Chad: real-phone touch and rotation, Safari, Firefox, screen readers, physical wheel/trackpad and true browser zoom are **untested, not passed**.
  - Chromium ARIA evidence is not a screen-reader pass.
- [x] No private correspondence is involved.

## 3. Branches
- [x] **Containment (07:50:05, main `241786f2`):** all three tips were ancestors of main with 0 commits outside:
  - `ux-tidy-assessment` `8649683144b0dda7b4397bcff1ec2d9ae32643df`
  - `ux-tidy-preview` `afe837bc7fe8b45e22d0b3b18e48ba74ac507676`
  - `ux-tidy-rc` `36a92e72b5086e968fd7c4cb7fced3b1e80aac3b`
- [x] **Deletion:** done on GitHub's branches page in the browser pane, 07:50–07:51; each search showed a single row with that exact name. The git and API proxy refused deletes (`gh api -X DELETE`: 403).
  - `git ls-remote` at 07:51: 13 heads. Only those three are gone, and all three tips remain reachable from main.
  - Evidence: `reviews/evidence/2026-12-22-ux-tidy-closeout/heads-before.txt`, `heads-after.txt`, `recovery-checks.txt`, `recovery-after.txt`.
- [x] **Kept (13), as before ME-013:**

| Branch | Why it stays |
|---|---|
| `main` | |
| `animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc` | the seven kept for Chad's decision (O3) |
| `signals-c13-ui` | O8 |
| `signals-c1-build` | C1, carried as blocked |
| `uw-stage2a-proof`, `uw-stage2d-earth`, `uw-stage2d-earth-draft` | paused Unified Workspace |

## 4. Mac and Downloads
- [x] **`_review/`:** the UX packets were moved to `_to_delete/2026-12-22-ux-tidy-review-packets/` (12,124 KB). The one unique file is retained in `_review/_retained-2026-12-22-ux-tidy/`. Log: `reviews/evidence/2026-12-22-ux-tidy-closeout/mac-review-cleanup.md`.
- [x] **Mirror:** synced preserve-first at the final commit; the result is in the close-out reply, because a file cannot hold its own commit.
- [x] **Downloads:** only this close-out's scratch folder `~/Downloads/_me-ux-closeout/` is removed after use. Trash and `_to_delete/` are left for Chad.

## 5. Container
- [x] Named scratch removed: `/tmp/ux-scratch` and `/home/claude/ux-scratch`, `/tmp/me013-*`, `/tmp/me013-logs`, `/tmp/gptz*`, `/tmp/certs`, `/tmp/added.txt`, `/tmp/served-delta.diff`, `/tmp/d`, `/tmp/me013-rebuilt-report.json`. `/tmp/code-sign` is kept and checked present. The clone and the toolchain stay.

## 6. Project (lean)
- [x] The same ten documents. `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` are updated in place to this close-out (the handover gets a current-state note at its top; there is no new thread handover). The counts are in the close-out reply.

## 7. Handover
Not applicable: the thread continues. The next task, on Chad's go only, is the bounded NOAA XRS recheck (ME-004). It is not started, nobody has been contacted, and it is not a C1 public clearance.

## 8. Final report
In the close-out reply: final main, branch inventory, pins, served comparison, cleanup measurements and Project counts. **HOLD.**
