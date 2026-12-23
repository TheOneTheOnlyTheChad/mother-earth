# ME-014 carried-test repair pass: close-out

23 Dec 2026, 11:34 SAST (clock reading) · Claude · tests and records only

> **Chad (23 Dec, verbatim):** "Approve: merge tests-and-records candidate 0b0ae3982a13800e2b41be2405b5ed77a17679bc from carried-test-repair into main." … "File GPT’s review, evidence and latest master v67 unchanged at the appropriate records step, then complete the normal close-out. Preserve A22’s historical disposition and all device limitations. No new RC is needed for unchanged served files. Don’t start rain until this work is closed."

**Both jobs Chad selected on 23 Dec are closed:** the Moving Earth public-spec correction (`2d2280ea`) and this repair pass. **ME-014 itself stays open** for the device and browser checks.

## 1. Merge
- Merge `6ee907d94ab8e1a4a5cdf1015ba7216f2d292652`, parents `2d2280ea` and approved head `0b0ae398`. The merge tree equals the approved tree. Neither main nor the branch had moved since the review.
- GPT's review was read at its exact path before merging: **PASS** for that head.
- Code changed: three test files. **Served files: none.** Clean export of the merge: "equal: 214 paths; added 0, changed 3, removed 0". Pins unchanged: manifest `100717bc…6842`, verifier `976b17d1…9845`.

## 2. Final dispositions

| Suite | Result | Disposition |
|---|---|---|
| `quakes-ships-status-ui` | 124/0 | Outdated fixture, repaired |
| `osmc-reliability-ui` | 42/0 | Outdated fixture, repaired; one dead control re-anchored |
| `place-ui` | 36/0 on both local servers | Wrong server, plus one outdated expectation; repaired |
| Animals | **133/1** | **A22 unchanged:** a historical release-scope check, explained. Not a current defect, and not a fully green suite |

**GPT's qualifications, kept:**
- The Sources check compares text values with the written page. It does not prove where each passage came from or whether it is visible. Keep its controls when that text changes.
- The first `positions-copy-without-records` attempt ("break anchor missing") counts as no protection. Only the corrected run in `osmc-final.log` does.
- GPT ran 18 of 18 independent assertion checks and recomputed A22's file sets. He did not run the full browser suites; those counts are Claude's.
- The date the Sources failure began is Claude's evidence, not checked independently.
- The wrong-server cause for the older `ux-round1` and `drifters-ui` results is a likely explanation, not a finding.

## 3. Filed unchanged

| File | Size | sha256 |
|---|---|---|
| `reviews/2026-12-23-carried-test-repair-review-gpt.md` | 8,191 B | `a3639dddac3a62b3980afcdeff6f28f2106cb8df095b359140b93a6d047e7c86` |
| `reviews/evidence/2026-12-23-carried-test-repair-review-gpt.zip` | 134,880 B | `72154d36eece797c9eda55e726794e2d207ce32fd8c7570bc52ca9f18e6d4ee5` |
| `docs/BACKLOG.md` at `8d3d35af` (master v67) | 97,442 B | `dad1d81f58a85ddd68184ab4b905a7fc8cc1740135dba8e6835f4ae280d760ee` |

All 13 payloads listed in the evidence zip match. The same master was then reconciled with the merge and close-out facts only, in the current-work, work-order, ME-014 and ME-018 lines: **97,882 B, `6105af3dfe958b59a8d2306fd0af5ed8e4159ab9a6dd245c334ecf31c3ea0134`**, awaiting GPT's sync.

## 4. Branch
`carried-test-repair` `0b0ae398`: ancestor of main, 0 commits outside. Deleted on GitHub's branches page, 11:33 SAST. **11 → 10 heads**; the nine kept feature heads did not move.

## 5. Still open
- **ME-014:** real phone and touch, Safari, Firefox, screen readers, physical wheel or trackpad, and true browser zoom are **untested, not passed**.
- **ME-013, unselected:** the place panel's "nothing is shown" wording beside the soil row.
- **ME-017, Chad's decision:** the connection detail that remains in other public records.
- **Broader ME-015** stays open; fixes A–D stay closed.

Mac sync, review-copy cleanup and Project update: results in the close-out reply.

**Next:** precipitation (ME-002) is Chad's next item. It has not been started. **HOLD for his go.**
