# ME-004 / R6 XRS source recheck: merge and close-out (22 Dec 2026)

Claude · records only · 09:46 SAST (clock reading). The dated R6 check is **completed**. **C1 public stays blocked. HOLD, with no next task selected.**

> **Chad (22 Dec, verbatim):** "Approve: merge records-only candidate 87629458ebece76696043451c74eaad665643fe1 from xrs-r6-recheck into main, with no served-file, source-data, derivative, hub or collector changes."

## 1. Result carried
- At retrieval on 22 Dec 2026 (07:07 UTC, 09:07 SAST), the two GOES-18 v2-2-2 bodies were byte-identical to the retained pins, and C28 passed. Record: `reviews/2026-12-22-xrs-r6-recheck.md`.
- Whether NOAA's previously announced 18 December re-release occurred, completed, affected these files or left their contents unchanged remains unverified.
- GOES-19 was not rechecked; its last check stays 3 Dec 2026.
- **Still required before any C1 RC freeze:** repeat the source-body and version check, on Chad's go. If an input has changed, C1 stops at preview and the §10 data decision goes to him. No schedule is set.
- **Other C1 gates outstanding:** the NOAA/NCEI answer (D4), a public RC, GPT's final review and Chad's exact-candidate Approve line.

## 2. Merge
- **Before:** `xrs-r6-recheck` named `87629458ebece76696043451c74eaad665643fe1`; main was `e4eae4cb836d215b1728d3e2b74d745780e3809b`, unmoved. GPT's rev 2 review (PASS) was read at its exact path first.
- **Merge:** `0aeadbfb489e17bbd7509ffd29bbb2d712c2cb84` (no-ff; those two parents; merge tree = candidate tree), pushed about 09:43 SAST. Pages run `51003007410`: success, 09:45:00 SAST.
- **Served files:** clean export of the merge, "equal: 214 paths; added 0, changed 5, removed 0". Pins unchanged: manifest `f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5`, verifier `7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7`. The live verifier was not rerun, because no served file changed.

## 3. Filed and adopted unchanged
| Item | Bytes | sha256 |
|---|---|---|
| `reviews/2026-12-22-xrs-r6-recheck-rev2-review-gpt.md` | 3,655 | `40d379e505868a5543428fc321d679fb686db679c13406cd134e8019a9da2a5b` |
| `reviews/evidence/2026-12-22-xrs-r6-recheck-rev2-review-gpt/XRS-R6-RECHECK-REV2-REVIEW-EVIDENCE-2026-12-22.zip` (9/9 of its SHA256SUMS) | 14,865 | `a23517709f449ded2768623052fb3996679c5c32fdf6323fbd7bae6e6bb5179a` |
| `docs/BACKLOG.md`, GPT's master | 65,144 | `0153606191824c43fd7009021f1b4d0ab1638f2b75d95bc556a3e37a4c0ef1a4` |

The backlog was written before the merge, so its current-work and ME-004 lines still say "awaiting records-only merge" and "not merged". It is adopted unchanged; this close-out is the later state.

## 4. Branch
- `xrs-r6-recheck` (`87629458`): an ancestor of main with 0 commits outside. Deleted on GitHub's branches page in the browser pane, 09:45 SAST; the search showed that one row only. The tip stays reachable from main.
- **13 heads remain**, the same thirteen as before. Every one except main is at its previous commit. Evidence: `reviews/evidence/2026-12-22-xrs-r6-closeout/`.

## 5. Mac, private data and Project
- **Private, kept:** `_source-data/signals-goes-r6-2026-12-22/` (fresh files and C28 fixture) and the originals in `_source-data/signals-goes/`. Both sets passed their SHA256SUMS at close-out. No NetCDF file is in Git.
- **Review packet:** all 7 files were equal to Git blobs, then moved from `_review/` to `_to_delete/2026-12-22-xrs-r6-review-packet/` for Chad to empty.
- **Mirror and Project pointers:** synced after this commit; results are in the close-out reply.

No further download, email, provider contact, deployment of site changes, repinning, derivative, hub or collector change. **HOLD.**

## 6. GPT's close-out sync (added 10:03 SAST, 22 Dec 2026)
- **PASS**, bounded records and identity check, at `18dd68b658084470022e2be051874aedb4fc5d2e`. Filed unchanged: `reviews/2026-12-22-xrs-r6-closeout-sync-gpt.md` (3,227 B, `2e12ea122a58bffaa69f7e3b9f8791f766f1cfb031d11b6a950ffa179e10b49e`) and `reviews/evidence/2026-12-22-xrs-r6-closeout-sync-gpt/XRS-R6-CLOSEOUT-SYNC-EVIDENCE-2026-12-22.zip` (`d06523ce62327c21e838116a51974df0c1eabf24e8af4bc52f789b8725d59a89`). Its limits are stated in the note.
- **Backlog:** GPT's newer master adopted unchanged, 68,181 B, `04c0a131e3acf663a5ab825d2be7b2d4002131a96e917910fe837e92e5156a60`. It replaces the 65,144 B copy in §3, records R6 as merged and completed, and adds ME-047 / SPEC-016 (Atlantic Sargassum), which is **unselected**.
- C1 public stays blocked, and the check before any C1 RC freeze stays required. **HOLD.**
