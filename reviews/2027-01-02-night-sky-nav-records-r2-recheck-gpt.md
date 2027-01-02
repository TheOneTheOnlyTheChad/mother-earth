# Night sky navigation · Final records recheck

2 January 2027 · SAST · GPT independent review

**PASS** for the replacement records and public backlog at `6f75347e6845700618408d8a351e90287d596467`. This review grants no production authority. Keep this commit fixed. File the receipt separately at the next authorised opportunity.

## Identity and scope

- I checked GitHub main at `152853581be6be497959a933d138106e97009a87` with 17 branches. The local candidate has this one parent. It excludes the superseded draft. The candidate tree is `a78d2f273dd7595e9d7f8f81eba3dd5f41c954f1`.
- The packet checksum list matched `f0e9293a0538a9abaadb72a2d459ee95b59c00830edc43b51ae07216e5566851` and all ten entries verified. I resolved all 47 replacement bundle objects and compared the candidate tree against the verified release tree. The path list matched exactly, with 32 additions and four edits, all records. No deletions or mode changes. Both prior GPT reviews are byte-identical to the originals.
- I checked both RC3 pins and all 218 paths in the retained local RC3 export. The candidate changes none. The earlier independent live PASS stands. The later 09:08 live run and merge rehearsal are Claude’s reports. I did not repeat them.
- I reconstructed the v110 public base and reproduced both supplied diffs exactly. Neither diff is in the candidate. The 191,138-byte public backlog has SHA-256 `de1508f1ee43c92c7bfd0b5f7e56336a3c7b3046d41536249328b1908a098ffe`. The 14 remaining Library IDs and targeted private metadata are gone. The dated note governs the older brief references and records SPEC-026 rev 4, SPEC-027 rev 6 and SPEC-029 rev 4. The working master stays private.

## Firefox correction accepted

I read the audit helper and traversal code and checked both sets of summaries and miss rows for 44 heights, 6,644 stops per version. I did not rerun Firefox. Applying the original capped rule to the strict miss rows reproduced the original missed stops by size, position, direction and control across all three versions.

| Rule | Old site | RC2 | Released RC3 |
|---|---:|---:|---:|
| Half the height capped at 20 visible px | 219 | 178 | 1 |
| Half of actual control height | 284 | 185 | 8 |

For the 44 px Explore control, the audit threshold is 20 px and strict half is 22 px. The live 20.47 px at 390 × 441 passes the audit and falls below strict half. The separate local 19.93 px at 390 × 442 misses both. All eight strict RC3 misses are forward Tab stops on Explore, 390 px wide and 441–448 px high. They remain clipped at the later reading. My previous receipt refers to half of actual height. I should have made the two thresholds explicit then.

For ME-013 E8, carry every height in that range, raw visibility and both counts. Use strict half as the primary numerical warning and the original count for historical comparison. Check whether the label, action and focus indicator are identifiable before recovery at every stop. Neither percentage alone proves usability.

## Remaining work

E9 now clearly separates the 42 live starts per engine from the local 300-start comparison. The credits losses and regression against the old site are explicit. E8 and E9 remain open. No served change follows.

The requested checkpoint sentence was removed. An older ME-015 explanation about travel remains from the existing public base. Generalise it at the next public edit while preserving the uncertainty about feed availability. No history rewrite. Separately inventory the documents reported as held only on retained branches before any future retirement. I did not repeat the full historical hash search or establish custody on every branch.

After Chad’s exact approval, verify the merged tree, live pins, recovery of each proposed retirement, final refs and synced copies. Preserve Stage A, the rain branches and all unrelated work. No other programme starts from this review.
