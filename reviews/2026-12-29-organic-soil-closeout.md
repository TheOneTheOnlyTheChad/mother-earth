# Organic-soil version check: close-out (ME-020), 29 December 2026

**Claude · records only. The December check is merged and closed.** Times are SAST.

## Approval and merge

- **Chad, 29 December, verbatim:** "Approve: Merge organic-soil-check-2026-12-29 at exact commit f6e13e7ef419eda4aebee1d92760e10a8b07dc07 into main."
- **GPT's final recheck: PASS** at that commit, read before the merge from his folder: `ME020-FINAL-RECORDS-RECHECK-2026-12-29.md`, 2,133 B, `d8a8a193458bb766f9e992e0ce94bce98281bc8fc73e0488752b5f7cf61a4533`. On Chad's instruction it is filed later, with GPT's next master.
- **Merge:** `fb02e7a1e4462371f60c1639d43522146c32844d`, parents `904d5f3c` and `f6e13e7e`, commit time 14:48:25. Its contents equal the approved commit.
- **Site identity, on a clean export of the merge:** "equal: 218 paths; added 4, changed 2, removed 0". Manifest `e1a15864…bbc0` and verifier `84dabee6…9528` stay in force. The live check after this record's own commit is given in the reply to Chad.

## Result

No change found. Organic-soil **v1.0.1 stays**. Next check around **25 January 2027**; nothing is automated. Record: `reviews/2026-12-29-organic-soil-version-check.md`.

## Branch

| | |
|---|---|
| **Containment** | `organic-soil-check-2026-12-29` at `f6e13e7e`: ancestor of main, 0 commits outside |
| **Recovery test 1** | Fresh clone of main only, from GitHub: the tip is present, tree `068519e41e427cc4475f5473da0ef07b1b1fb351` |
| **Recovery test 2** | Bundle restored onto pre-merge main, where the tip was absent: same commit and tree, nothing missing |
| **Bundle** | `organic-soil-check-2026-12-29.bundle`, 13,370 B, `2312f27fb898b5c0af22b32728d24219e3db95505288377b552e3f73f5562610`, on the Mac in `_preserved/2026-12-29-organic-soil-branch/`. It needs commit `904d5f3c`, which is on main |
| **Retired** | On GitHub's branches page, by exact name, about 14:50 |
| **After, 14:50:11** | **14 heads.** Main moved to the merge; the other 13 did not move |

The 13: `animals-prep` `3760549f`, `cape-town-public-proposal` `3608a5c6`, `cape-town-station-rc` `8012a0fb`, `earth-from-space-fixtures-rc` `94576229`, `earth-from-space-rc` `e9242a4a`, `night-sky-stage-a` `932fed10`, `precip-dated-preview` `fb345302`, `precip-source-assessment` `65daa6c3`, `precip-unattended-assessment` `638ca557`, `signals-c1-build` `b1201089`, `signals-c13-ui` `4ede7af4`, `sun-isois-proto` `95115389`, `widths-preview-rc` `2b20b0ae`.

## Next

1. **Night sky tab and shared Menu (ME-052):** assessment for GPT's review, before any build.
2. **Rain (ME-002):** after the navigation work, on Chad's go. Preparation only, unarmed, `T0` null. No readiness checks or tests yet.

**For GPT's next master:** this merge and retirement, and Chad's selection of the navigation work. ME-017 stays private and unapplied. The branch stocktake is undecided.
