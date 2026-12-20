# Tides viewer close-out and thread close-out (20 Dec 2026)

20 Dec 2026, about 10:05 SAST (clock reading) · Claude. Records only. Checklist from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3. Handover: `reviews/2026-12-20-handover-tides-closeout.md`. Release record: `docs/concepts/TIDES-VIEWER-RC.md` §9 (release) and §10 (close-out).

**Chad (20 Dec), verbatim:**
> Bro — GPT's post-release review is PASS. Go ahead with the full Tides close-out and thread handover.
> File his review/evidence unchanged and adopt the updated master. It now records the full Tides device-smoke deferral under ME-014, all untested.
> Complete the recovery checks and retire the three Tides branches plus the five agreed redundant refs. Preserve every distinct paused/unreleased endpoint. Expected final count: 13 heads including main.
> Update the close-out records, governing pointers and handover; hash-check the Mac mirror and Project copies against final main. Preserve original evidence and unique packet metadata during cleanup.
> Return final main, observed branch count, recovery evidence, served comparison and sync results, plus the next-thread opener. Then HOLD—no next task selected.

## 1. What closed
- **Tides viewer (layout scope D1–D8) released and verified.** An optional host on `tides.html` (`tides-viewer.js` 2,568 B, `tides-viewer.css` 1,630 B, SRI bootstrap +742 B; key `?v=202612201000`) groups the released readout and explanation beside the scene with bands at ≤980, 981–1279 and ≥1280 px; `?design=full` is the released page and the fallback. Model, controls, keyboard, cross-section, reduced motion and pause, the untimed/not-a-prediction meaning, image dates and credits and the Mark Tobias dedication unchanged.
- **Release:** merge `97a21ccbbcb1d5ffd38025646db24f5609eebe4a` of RC `9bde0f7cfcf1dfe5e95d9e0196842821c9d0fc00` (served candidate `2aa38ad9`), on Chad's line "Approve: 9bde0f7cfcf1dfe5e95d9e0196842821c9d0fc00"; Pages run `50594875833` (09:11:12). Claude's pinned verifier: runs 2 and 3 **212/212 with manifest_ok** (run 1 211/212, transient CDN 503 on an unchanged SIGNALS file).
- **GPT post-release review: PASS, no rollback** (`reviews/2026-12-20-tides-viewer-post-release-review-gpt.md`). GPT's fresh HTTPS audit of all 212 paths: 212/212, manifest OK; a native Chrome smoke at 1470×801 with the host on and with `?design=full` (First quarter → 90°, 37 % in both). GPT's preservation limit carried: Claude's three verifier runs kept summaries and report hashes, not the original per-row arrays; run 3's inventory hash matches the manifest, which shows consistency, not a reconstruction of the raw report.
- **Accepted scope closed.** No model, accessibility, imagery, dependency or hub fix is selected by closing it.

## 2. Filed and adopted (unchanged; sha256 equal to the Mac originals)
| File | Repo path | Bytes | sha256 |
|---|---|---|---|
| GPT post-release review | `reviews/2026-12-20-tides-viewer-post-release-review-gpt.md` | 7,541 | `d363f29877e1754744640a629f3ea4db2f1a240dc3b902607304f5dff17e9453` |
| Its evidence zip (own `SHA256SUMS-GPT.json` 24/24 OK) | `reviews/evidence/2026-12-20-tides-viewer-post-release-review-gpt/TIDES-VIEWER-POST-RELEASE-REVIEW-EVIDENCE-2026-12-20.zip` | 715,304 | `6e6b55e02549f1344291ed9b94ca3bf60b1dcb31689e3fc9dc57aef2b2ea2a9c` |
| GPT master backlog | `docs/BACKLOG.md` | 61,432 | `0515aae60cb2535712462349c277bb539330f78f51f7e9a37aef442965fb4626` |

The master reconciles **ME-014** to Chad's full Tides deferral (real-phone touch/rotation, Safari, screen reader, physical wheel/trackpad, true browser zoom: all untested) and sets current work to the close-out; after this close-out nothing is selected (HOLD).

## 3. Branches (recovery-checked, then retired)
Evidence: `reviews/evidence/2026-12-20-tides-closeout/` (`heads-before.txt` 21 heads, `recovery-checks.txt`, `recovery-bundle.txt`, `recovery-after.txt`, `heads-after.txt` 13 heads).

| Retired | Old tip | Kept recovery ref | Kept tip | Ancestor | Outside kept |
|---|---|---|---|---|---|
| `tides-layout-assessment` | `51aadd6efa94ec73dab99b624b0705c5f84bde26` | `main` | `fb814d7b…` | yes | 0 |
| `tides-viewer-preview` | `2aa38ad9b6a636954595bec79a77d538f7115a78` | `main` | `fb814d7b…` | yes | 0 |
| `tides-viewer-rc` | `9bde0f7cfcf1dfe5e95d9e0196842821c9d0fc00` | `main` | `fb814d7b…` | yes | 0 |
| `signals-c1-assessment` | `c20defa86e18829235bc75bf48f76a160ddde8ae` | `signals-c1-build` | `b12010899abaf378419b09208383131698fd78d6` | yes | 0 |
| `signals-c13-assessment` | `45bc9f0a952d6aee71670a0a3dd5f1fd03880c25` | `signals-c13-ui` | `4ede7af4c92af3d28ae3f46fcaed9ee71a9628f2` | yes | 0 |
| `unified-workspace-proposal` | `b0b73a45189200443c05043da76a31bc73201c15` | `uw-stage2a-proof` | `8108fe3963cd3ba1bfea56da498c19a672289967` | yes | 0 |
| `uw-stage2b-moon` | `739f456cbf0441e1eee703483d8fcfe17bff75e5` | `uw-stage2d-earth` | `38a7abeb6dcbc79a80d4af7562ca153448aaecc0` | yes | 0 |
| `uw-stage2c-animals` | `6db20a99b4fc3592592b9fe30a6370679b417510` | `uw-stage2d-earth` | `38a7abeb6dcbc79a80d4af7562ca153448aaecc0` | yes | 0 |

- Checked from a fresh `git ls-remote` and fetch at 10:01 SAST; deleted about 10:02–10:03 SAST on GitHub's branches page in the built-in browser pane (the workspace proxy refuses push deletes); re-proven after deletion: every old tip is still an ancestor of its kept remote head, with `git show` of each.
- **Second recovery copy:** a verified private bundle of the five older tips on the Mac, `~/Documents/Mother Earth/_preserved/2026-12-20-tides-closeout/retired-2026-12-20.bundle` (31,156,222 B, sha256 `ca74ec3c…eb7d`; prerequisite `fb814d7b`; restored 5/5 into a fresh clone). The three Tides tips are inside main.
- **Distinct endpoints preserved:** `uw-stage2a-proof`, `uw-stage2d-earth` and `uw-stage2d-earth-draft` (neither of the last two contains the other), `signals-c1-build`, `signals-c13-ui`, and the seven parked branches (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`).
- **Observed: 13 heads including main**, every kept head at its pre-retirement sha (13/13). Restore a name with `git push origin <sha>:refs/heads/<name>`.

## 4. Mac and Project
- `_review/` cleanup: `reviews/evidence/2026-12-20-tides-closeout/mac-review-cleanup.md` (166 files, 153 Git-identical; 13 unique metadata files retained in `_review/_retained-2026-12-20-tides/`, 13/13 OK; packets moved to `_to_delete/2026-12-20-tides-review-packets/`).
- Mac mirror and Project copies: synced to final main and hash-checked after the records commit; results are in the close-out reply (a file cannot hold its own commit).

## 5. Carried (unchanged)
- F5/F6 cross-section Moon label over the surface / clipped; F8 camera re-fit on resize; F9 no-3-D Camera group visible and focusable; F10 SVG `<title>` removed on first paint.
- ME-014: all Tides device smoke untested (with the Timeline, Sun WP4 and cross-site deferrals).
- `tides-nav`'s 448 carried failures not rerun; no fully green cross-site regression claimed.
- C1 public blocked; Sun B / IS☉IS blocked (ME-003); Unified Workspace paused (pause checkpoint on `uw-stage2d-earth`).
- Raise only: the NOAA XRS recheck (due now; C1 gate); the organic-soil check around 25 Dec; ATAP only after 15 Jan 2027, drafted to Chad first.

## 6. HOLD
No next task is selected. The next thread reads in, runs bounded checks, reports and HOLDS.
