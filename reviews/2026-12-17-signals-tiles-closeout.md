# SIGNALS tiles (signal viewer): close-out, 17 Dec 2026

17 Dec 2026 · Claude. Times are SAST, read from a clock. Built from `docs/workflow/THREAD-CLOSEOUT-TEMPLATE.md` v1.3.

**Chad (17 Dec), verbatim:** "Bro, GPT's post-release review is PASS. File his review and evidence unchanged, correct the retention wording, then proceed with scoped cleanup and close-out.

Preserve recoverable tips and unique content before retiring superseded preview branches; keep C1 and paused Unified Workspace work untouched. Update the governing records to the current 204-path pins, sync the Mac and Project preserve-first, and prepare the handover with final main and branch inventory.

Record Moon as next, Sun after it. Finish this close-out before starting the Moon assessment; no Moon build yet."

## 0. Delete capability
- **Repository:** `TheOneTheOnlyTheChad/mother-earth` attached with push.
  - Pushes to `main` work.
  - The proxy refuses ref deletes (`git push --delete`: HTTP 403), so branches were deleted in the GitHub branches page (§3).
- **Probes:** 19:36 SAST in `~/Documents/Mother Earth` and `~/Downloads` only. Write and delete succeeded in both, under the grant already active in the session. No probe touched GPT's folder or `~/mother-earth`.
- **Trash:** not emptied.

## 1. Release boundary
- **Release merge:** `d33dfd7542d1c45e379546586422ab9657edd769`.
  - Parents: `d5a9e2f7` and the filed-PASS RC head `9c0045f8`.
  - Served candidate: `620da741cf6da2b08eb68520e80e5f91ae66d8f1`.
  - Before the push, all 204 served paths of the merge equalled the manifest.
- **Pages runs:**
  - `50108102405` for the merge, success at 19:02:01 SAST;
  - `50109848636` for the records commit `c3ec77ae`, success.
- **Served paths changed since the release:** 0 of 204. Every later commit is records only.
- **In force:**
  - Manifest: `reviews/evidence/2026-12-17-signals-tiles-rc2-manifest.json`, 204 paths, 37,920 B, `d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`.
  - Verifier: `reviews/evidence/2026-12-17-signals-tiles-rc2-live-verify.js`, 25,501 B, `3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef`.
- **Rollback:** `git revert -m 1 d33dfd75` on Chad's Approve line. The GloTEC pins (`e90e809c…7b46`, `ae1fabb4…4481`, 202/202) then apply.
- **Live runs:**
  - Claude: 204/204 with manifest_ok, 19:03:56–19:05:32 SAST, in the built-in browser (fresh). Six focused smoke checks passed.
  - GPT (post-release, fresh): five files re-fetched with exact hashes; all 204 result rows compared to the pinned manifest; visible-pane UI checks.

## 2. Records
- **GPT's post-release review: PASS, no rollback**, filed unchanged.
  - Review: `reviews/2026-12-17-signals-tiles-post-release-review-gpt.md`, `a145e358d8fb9472430d4c02684ae273114d6eff29ac7ac221c5060d8f1274cc`, equal to the Mac original.
  - Evidence: `reviews/evidence/2026-12-17-signals-tiles-post-release-gpt/SIGNALS-TILES-POST-RELEASE-REVIEW-EVIDENCE-2026-12-17.zip`, `b61927df724e0e391e72f18c0d644655cd8784e6bf74bc434e3952cd20c07b9a`.
  - Earlier GPT files (final recheck `e3014ec8`, evidence `8ee8fbf4`) were filed before the merge.
- **Retention wording corrected**, as GPT asked: `live-smoke.json` S4, and record `reviews/2026-12-17-signals-tiles-rc.md` §12.
  - The cap is enforced on two paths: `show()` on a subject change, and `refresh()`'s animation-frame `enforceCap()` after observed loads.
  - Claude's hidden-pane run saw eviction only at the next switch; GPT's visible run saw it right after the fourth Open.
  - Background timing and total memory remain unmeasured. No code change.
- **Governing records now point to the RC2 204-path pins:**
  - START-HERE §0, §2 (main, last release, pins, rollback, branches), §5 (SIGNALS tiles; next: Moon, then Sun), §6 (O16; §6.3b SIGNALS tiles limits; Moon row);
  - `HANDOVER.md`;
  - `docs/PROJECT-INDEX.md` (feature row and direction);
  - record §13; STATUS; this file;
  - the handover `reviews/2026-12-17-handover-signals-tiles-closeout.md`.
- **Unchanged as reference:** the SIGNALS plan (rev 2.08) and checklist (rev 205). The tiles work sits outside the closed completion programme.
- **Next (Chad):** Moon, then Sun. No Moon assessment or build was started here.

## 3. Branches
- **Retired after custody (O16):**

| Branch | Tip | Relation to main |
|---|---|---|
| `signals-design-assessment` | `2dd13794` | not an ancestor (clean-history release) |
| `signals-tiles-proof` | `34fa62a7` | not an ancestor |
| `signals-tiles-layout` | `d6dde1d6` | not an ancestor |
| `signals-tiles-d2` | `3a0dc695` | not an ancestor |
| `signals-tiles-rc` | `9c0045f8` | merged |

- **Custody evidence** (`reviews/evidence/2026-12-17-signals-tiles-closeout/BRANCH-MAPPING.md`):
  - No tip path is missing from main.
  - Every file ever added on these branches and absent from main by path falls into one of two groups:
    - the eight rev 1 mockups: their PNGs are blob-identical under `docs/concepts/signals-design/mockups/rev1/`, and three of the HTML files differ only by one extra `../` in an image path;
    - the excluded opened-ionogram render.
  - All five tips are in a private bundle: Mac `_preserved/2026-12-17-signals-tiles-branches/signals-tiles-branches-2026-12-17.bundle`, `242d160f86b6f0a9f396eb740292b05c78ec883c987ba1aefb7c3da23e5fc74c`. It was verified on the Mac: checksums OK, and it restores all five tips with complete history, including the render's commit.
  - The bundle stays private, because it holds the render.
- **Deletion:** in the GitHub branches page (built-in browser), one exact-name search each. Every row then showed "Deleted … Restore".
  - Deleting a ref purges no published object, and there was no force-push or history rewrite.
- **Kept (18 in all, `branches-after.txt`):**
  - `main`;
  - O3's seven (`animals-prep`, `cape-town-public-proposal`, `cape-town-station-rc`, `earth-from-space-fixtures-rc`, `earth-from-space-rc`, `sun-isois-proto`, `widths-preview-rc`);
  - O8's two C13 branches;
  - O9's two C1 branches (untouched);
  - the six paused Unified Workspace branches (untouched).

## 4. Mac and Downloads
- **`_review/`:** this thread's eleven packets, 99 files.
  - 59 Git-identical files deleted (18,501,142 B).
  - 40 unique files moved unchanged to `_review/_retained-2026-12-17-signals-tiles/` (71,558,783 B; sha256 re-verified; log inside).
  - Other packets untouched: the private SIGNALS ones, Unified Workspace, Sun and the earlier `_retained-*` folders.
  - Summary: `reviews/evidence/2026-12-17-signals-tiles-closeout/mac-review-cleanup.txt`.
- **Mirror:** synced preserve-first at the final close-out commit. Counts are in the STATUS addendum and the close-out reply.
- **Downloads:** nothing from this thread; untouched. Trash and `_to_delete/` were left for Chad.

## 5. Container
- **Named scratch removed:**
  - `/tmp/mx`, `/tmp/rh.txt`, `/tmp/notin.txt`, `/tmp/allobj`, `/tmp/mainobj`, `/tmp/mainblobs`, `/tmp/live.*`;
  - `/mnt/user-data/outputs/signals-tiles-rc2`, `signals-tiles-release`, `signals-tiles-branches`.
- **Kept:** `/tmp/code-sign` (checked present) and the clone.

## 6. Project (lean)
- **Removed after proof:** four SIGNALS tiles documents.
  - `claude/concepts/SIGNALS-TILES-CENTRAL-VIEWER-ASSESSMENT.md`, `claude/concepts/SIGNALS-TILES-D1-PROOF.md` and `claude/concepts/SIGNALS-TILES-D2-PREVIEW.md` match their `docs/concepts/` files on main. They were matched by revision header and closing lines, and were written from those files.
  - `claude/releases/SIGNALS-TILES-RC-2026-12-17.md`: its §0–§10 are text from the Git record. Its Project-only §11–§12 summaries are archived verbatim in `docs/archive/project-2026-12-17/SIGNALS-TILES-RC-PROJECT-ONLY-TEXT.md`.
- **Kept:** the ten-document lean set. `claude/START-HERE.md`, `claude/PROJECT-INDEX.md` and `claude/HANDOVER-CURRENT.md` were replaced from Git.
- **Counts:** 14 → 10 documents. The knowledge figures are in the STATUS addendum.

## 7. Handover
`reviews/2026-12-17-handover-signals-tiles-closeout.md`, with its Project copy `claude/HANDOVER-CURRENT.md`. The opener is in the close-out reply.
