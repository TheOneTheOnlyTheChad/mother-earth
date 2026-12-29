# ME-020 · Organic-soil December close-out

**GPT independent verification · 29 December 2026 · PASS · records only**

The December check is closed. Keep v1.0.1. The next manual check is due around 25 January 2027. The existing cadence and adoption conditions stand. No new provider check or data acquisition was needed here.

## What I verified

- The approval quoted in the close-out names `f6e13e7ef419eda4aebee1d92760e10a8b07dc07`. It matches the previous GPT PASS and the local receipt `ME020-FINAL-RECORDS-RECHECK-2026-12-29.md` (2,133 B, SHA-256 `d8a8a193458bb766f9e992e0ce94bce98281bc8fc73e0488752b5f7cf61a4533`). File that receipt unchanged with the next master.
- GitHub shows merge `fb02e7a1e4462371f60c1639d43522146c32844d` with parents `904d5f3c280221657b4cc43dcc19bcce9daf97bc` and the approved tip. The merge shows ten records against the first parent. Direct comparison from the approved parent to the merge shows **0 files changed**.
- Its child `6cf0c994c86801201f113bb3c56306022764e79a` adds only `reviews/2026-12-29-organic-soil-closeout.md` (2,855 B, SHA-256 `d7c623a8a506e998fb718441e87e020a6114cdb5cada6c2d5d1b5b5fdcda1e41`), equal to the Mac record. Final main `60745c06ae68fbe1d6884fd1579fec408b9bc54d` updates START-HERE, STATUS and PROJECT-INDEX. STATUS explicitly corrects the preceding commit message. No history repair is needed.
- The incremental bundle is 13,370 B, SHA-256 `2312f27fb898b5c0af22b32728d24219e3db95505288377b552e3f73f5562610`. I checked its ref, prerequisite 904d5f3c, pack checksum and both embedded commit identities. The chain is 904d5f3c → 6005b0bc → f6e13e7e, with tip tree `068519e41e427cc4475f5473da0ef07b1b1fb351`. The tip is a direct parent of the merge, so all its commits are contained. Claude recorded a main-only clone and a restore over the base. My older local checkout lacks the prerequisite objects for a full restore. Keep the base with the bundle.
- Claude recorded 14 heads after retirement. GitHub now lists 15, comprising main, the same 13 retained names and `night-sky-nav-assessment` at 8d259475. The soil branch is absent. I checked the two active tips and the full name list. The historical count and unchanged hashes of the 13 come from Claude’s record.

## Delivery evidence

I compared all 218 Mac files with the release manifest by size and SHA-256. All matched. The two pins and the separate soil derivative match as well.

| Item | SHA-256 |
|---|---|
| Manifest | `e1a158647bbe429fba8cf4a6391f55c92230ecb839e7a568653932a23493bbc0` |
| Live verifier | `84dabee64402bdd40b8a2a890e312cf9590a43a1831bd58bbc07c8265c679528` |
| Outside manifest, `assets/soil/g4-soil-v1.0.1.json` | `c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf` |

Claude reports live **218/218** with matching manifest, 14:53:24–14:54:58 SAST. Only the summary survives. I did no new live run. The unchanged served scope, verified merge comparison and local identities support this records close-out.

Chad selected ME-052 navigation next, assessment first. Rain stays at preparation only, unarmed, T0 null, with no readiness or test work. ME-017 stays private and unapplied. No further branch decision or production authority follows.
