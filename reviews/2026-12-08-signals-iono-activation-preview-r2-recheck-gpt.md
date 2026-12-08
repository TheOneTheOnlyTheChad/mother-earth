# Signals ionosphere + overview — integrated preview r2 recheck, 8 December 2026

**Verdict: PASS for integrated preview `6fe0cb154fe13c76ea505a5a3ae726912b7bd142` on `signals-iono-activate`. R1–R2 are resolved and the added overview row passes focused review. Proceed to RC preparation, preserving these served bytes. This is not production approval.**

## Cap decision

Chad explicitly selected **“Accept 16,500 bytes (recommended)”** in this chat on 8 December, for the overview's HTML-growth budget. This supersedes 16,000 B for this integration only; the other caps remain unchanged. These are project-set payload/performance budgets, not Cloudflare service quotas or spending limits.

The frozen preview's test still uses 16,000 B and honestly reports 45/46. **Record Chad's decision, update only that cap to 16,500 B, and rerun the overview suite before returning the RC.** Do not describe the existing log as 46/46 or weaken another assertion. No further served-code preview cycle is required for that test/records update.

## Identity and independent custody

- Preview head: **`6fe0cb154fe13c76ea505a5a3ae726912b7bd142`**; r2 code reported at `e00cce5`, following r1 `64df043`.
- Main remains **`48ac68e457e1edbbaef3351c041200c411f40ee5`**, independently read with `git ls-remote` alongside the preview ref.
- Packet **24/24** checksums match; **21/21** committed packet inputs match their remote Git blobs.
- Reconstructed an exact **3,506-file** preview snapshot from the frozen Git tree: 21 packet files, 3,468 unchanged files reused from the previous verified snapshot, and 17 missing committed files fetched at the exact revision. No tree truncation; every file matches its Git blob.
- The ionosphere module, permitted image, SOURCE.json, science payload and Sources page are byte-identical to the previously reviewed preview. No repeated science or pixel review was needed; prior independent pixel equality and permission-condition checks remain applicable.

## R1 — resolved

The values table has its own scoped local scroll styling. Independent Chromium measurements at **390 × 844**:

| State | Document width |
|---|---:|
| Values closed, image unopened | 390 px |
| Values open, image unopened | 390 px |
| Values open, image loaded | 390 px |

The approximately 419.2 px table stays inside its 358 px container, whose computed `overflow-x` is `auto`. At **1200 × 900**, table and container are both 1168 px wide, so it fits without horizontal overflow. The image loads normally with the same five separate overlay groups. This directly resolves the previous 435 px page-width finding. Claude's 421/437 px numbers differ slightly with rendering/font environment; both runs establish the same containment fix.

## R2 — resolved

The submitted helper now keeps actual matching-marker sets internally per path/archive member and rejects `candidate_matches - baseline_matches`, reporting paths and counts only.

Executed the actual revised helper with invented marker controls:
- unchanged baseline marker: accepted;
- added marker: rejected;
- same-count replacement: rejected;
- existing marker moved to a new path: rejected;
- same-count replacement inside an archive member: rejected.

For both replacement cases, independently executed the previous helper against the same invented inputs and reproduced its incorrect acceptance. The helper also now rejects an identical permitted-image copy under review evidence itself, closing the earlier discrepancy between its docstring and suite 0b. Its explanatory header has been refreshed.

Repeated the real local-mode scan on the exact final preview: **activated true; 6,549 blobs, including 3,043 archive members; eight forbidden hashes; two other-image pixel references; permitted-image reference; five private text files and 78 markers; exactly one permitted image copy.** No newly introduced private correspondence marker was found. Actual marker strings were not saved or printed. The existing public-contact/enquiry items remain reported as baseline material, for Chad's separate decision.

Image-reference comparisons use the disclosed macOS ImageIO/stdlib decoding adapter, not native Pillow. `images_pixel_compared` is zero for additional non-allowlisted images of matching dimensions; it does not mean no images were inventoried. Unchanged image bytes reuse the prior pixel-identical result.

## Overview integration — pass

- **All 41 released row definitions remain identical and in order.** Exactly one new row is added, in Panel B's Radio family, linking to `#ionosphere`.
- Its single mark is **approximate transmitted-frequency chart coverage, 1.5–16 MHz**, read from the ionosphere section's “Across” description. It is not presented as an autoscaled value or a nominal receiver passband. No cadence or record duration is invented.
- Both builder and module use Panel B domain **10⁶–10¹⁹ Hz**, containing the new range. The actual overview builder's `--check` passes.
- The new module's SHA-384 matches the loader; its cache key changes to `202612081300`.
- Independently opened the overview beside the loaded ionogram at **390 and 1200 px**: four panels, **67 marks**, exactly one figure link for the ionosphere. No tick/axis label pair overlaps or comes within the checked four-pixel horizontal clearance on the same line. Neither width expands the page.
- Executed the actual builders: disabling removes the ionosphere row and passes the disabled check; enabling again reproduces **all six served outputs byte for byte**, plus `overview_rows.json`. Outside generated overview parts, the disabled Signals page restores the main page exactly; Sources restores exactly.

Independent focused script: **21/21** checks pass. Browser measurements are recorded separately. No full browser test pack was rerun.

## Measured budgets

| Budget | Measured | Accepted cap | Remaining |
|---|---:|---:|---:|
| Overview module / first Open | 13,432 B | 13,500 B | 68 B |
| Overview HTML growth vs `bdcea3b`, ionosphere section excluded | 16,255 B | **16,500 B** | 245 B |
| Ionosphere first Open | 25,445 B | 26,000 B | 555 B |
| Ionosphere HTML growth, overview row excluded | 13,689 B | 14,000 B | 311 B |

Whole `signals.html` is 114,437 B. These measurements use the builder's exact size-only inverse, keeping the new overview row counted to the overview. They are uncompressed file sizes, not measured transfer sizes.

## Attributed checks, limits and portability note

Claude's r2 logs are reused: activation **55/55 public and 56/56 local**, all ten activation faults caught; overview **45/46 with only the now-authorised cap change pending**, all 18 deliberate faults detected beyond that cap failure; ionosphere **38/38**, magnetic **110/110**, shared Signals **66/66**, Animals **108/108**. Earlier old-fault proof and unchanged image/science/lifecycle results carry forward. The sound suite's same 12 baseline failures remain carried; they were not investigated here.

Safari, physical phones, VoiceOver, real hidden-page lifecycle, controlled real bfcache and compressed transfer sizes remain unverified. No full regression or production live smoke was performed.

**Mac test setup qualification:** use canonical filesystem paths for temporary builder exports. The Node overview builder's CLI entry guard compares `process.argv[1]` with its resolved import URL. A macOS `/var` symlink path caused a silent no-op in an initial reviewer staging run; repeating with a canonical, non-symlinked export path executed the builder and passed all checks. This is a tooling portability limitation, not a defect in the reviewed page bytes or a claimed resolution of arbitrary symlink-path support. Carry the setup note into handover; normalising the CLI entry guard can be a separate tooling improvement.

## RC relay

File this review/evidence unchanged. Record Chad's accepted 16,500 B cap, update the one test constant and capture the passing overview result. Preserve the six reviewed served files. Prepare REGISTER, the 162-path manifest extending the released 159-path overview manifest (three added and three changed), the pinned verifier, local integrity with a deliberate negative control, and the final local private-material scan **after all new review/RC records are present**.

Return the **actual RC head** for final review. The manifest may name a preceding payload commit, but Chad's eventual `Approve:` line must explicitly include the actual head to merge. No automatic merge or deployment follows this preview PASS. Cleanup and handover remain after approved release and live verification.

The two older public privacy items remain unresolved by owner choice; no redaction or history rewrite was done. No provider data acquisition, email, hub/Pi/travel change, production action or mirror modification was performed by GPT. Local browser tabs were closed and the reviewer server stopped. Public-fileable evidence excludes private correspondence, raw/non-permitted images, real payload JSON, image bytes, screenshots and complete source snapshots.
