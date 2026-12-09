# SIGNALS C2 assessment rev 2 — focused GPT recheck

9 December 2026, SAST. **PASS at assessment level. R1/R2 closed; C1–C3 addressed.** Ready for Chad's D1–D12 decisions and, if he chooses, a bounded branch-preview go. This is not implementation verification or production approval.

Branch `signals-c2-assess`, exact head **`0fe8f44ba751ad6ac20f8704ed15c65e541412b3`**. Assessment: 46,944 B, sha256 **`3573abad5b1023bd2db2bfdc0e2951ee92a6c38342af1c8a584c73bf3eadbf00`**. GitHub's current branch view confirms the head; main remains **`e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`**. The comparison shows two commits and fourteen paths, all assessment, records and evidence, including the filed rev 1 review/zip. No served path appears in the comparison. This is a browser scope check, not a new complete Git-blob audit. The new branch files are not yet present in the main Mac mirror; the supplied rev 2 packet was read directly.

## Findings closed

- **R1, §7.2 and A10a–A10j:** now specifies overlay SRI and data length/hash, capped read before parse, exact schema, one 15 s deadline through final reveal, nested generation ownership, retirement on Off/leave/new Open/pagehide, cache scope, failure isolation and distinct retry rules. Network/timeout/draw/module failures may retry; data integrity/parse/schema failures are terminal for that attempt. The module/SRI-error distinction is honestly disclosed. These are sufficient requirements for a later preview; they have not been proven in code yet.
- **R2, §7.3 and D8/A13:** the B1 option separates the overlay code as well as its data. It preserves the accepted §2 module ≤18,500 B and first open ≤45,000 B. It explicitly proposes overlay code ≤9,000 B, data ≤9,000 B, increment ≤18,000 B, cumulative ≤63,000 B, HTML growth ≤3,000 B, and a 15 s overlay deadline. These are new choices for Chad, not accepted budgets or measurements of code.
- **C1:** the recommended D3(b) uses the actual half-maximum crossings and keeps USGS's supplied centre separate. Outside-interval shares are updated consistently to 2.2–8.3%; nominal-box quantities remain separately labelled.
- **C2:** source rounding, the interpolated centre estimate, the unsupported interval containing the deleted channels, and laboratory resampling versus satellite measurement are now distinguished.
- **C3:** counts are scoped to supported values across the panel selections, full-graph counts versus zoomed subsets, and the rounded/clipped drawing representation versus unrounded scientific calculations.

## Fresh focused evidence and reused scope

**33/33 focused checks passed.** The packet's ten hashes match. Five carried evidence files are byte-identical to the rev 1 packet. A separate standard-library reconstruction agrees with all seven bands' response/geometry blocks, all three sample blocks, and both complete candidate outputs:

| Artifact | Independent result |
|---|---|
| Candidate data | **8,741 B**, byte-identical |
| Draft static table | **1,055 B**, byte-identical |
| Response nodes | **880** |
| Supported OLI values | **20**, with kaolinite B5 outside the supported series |
| Half-maximum outside shares | B1 8.0%; B2 2.2%; B3 3.4%; B4 3.8%; B5 7.6%; B6 8.3%; B7 4.9% |

This is an independent reconstruction of the new representation from retained numerical files and previously independently checked endpoints/centre estimates, not execution of Claude's numpy measurement script. Gzip byte counts were not independently re-proven and are not cap bases.

The prior **242/242 source checks**, exact source identities/hashes and the reviewed 4 December integration method are reused explicitly. No new whole source assessment, spline-method proof, site functional test, full live verifier run or device/accessibility test was performed. All carried testing/privacy limits remain.

## Small edits and preview notes — no new assessment round

1. In §6.4's alternative D3(a) wording, restore **centre ± FWHM/2**; the sentence currently omits `/2`. D3(a) is not the recommended choice. Correct it as a wording-only follow-up, without changing the proposed D3(b) geometry.
2. §6.1's first-use summary should mention **one overlay module and one data file**, consistent with §7.2/B1; its current summary mentions only the data file.
3. The 1,055 B table is a **draft measurement**, not the completed A3 experience: its B5 cell says withheld and gives coverage, but does not yet provide the qualified USGS number. At preview, satisfy A3 through the final cell/associated explanation or an explicit explanatory reference. Re-measure the final HTML under the proposed 3,000 B growth cap. This does not invalidate the measured draft size.

These are bounded follow-ups in the records/build, not new HOLD findings. No further assessment recheck is required for those wording edits alone. The new lifecycle and its failure controls must still be demonstrated in the actual preview; an assessment PASS is not a test result.

## Recommendation and next step

Recommend the rev 2 choices: **D1(a), D2(a), D3(b), D4(a), D5(a), D6(a), D7(a), D8 B1 with 15 s, D9(a), D10(b), D11 Off, D12(a)**. In plain terms: Landsat 8 only, provider values, measured half-maximum edges, B5 withheld with its provider value qualified, narrow main-graph bars supplemented by a full-response detail panel, labelled numerical error bars, lazy overlay code/data, static table, and no OLI-2 acquisition now.

Chad may accept those decisions and authorize the bounded branch preview from current main. Claude should file this review unchanged, make the two wording corrections, and carry the table note into the preview. No new acquisition/contact, hub change, unrelated work, broad regression, merge or deployment follows from this review. Production still requires Chad's exact-candidate `Approve:` line after preview and RC review.

S12 remains production (`e8622a2`); Claude's attributed pinned live result remains 162/162 with `manifest_ok` true, 13:14:29–13:15:20 SAST. This recheck did not rerun it.

Evidence: `SIGNALS-C2-ASSESSMENT-REV2-RECHECK-EVIDENCE-2026-12-09.zip`; checker and results in GPT's `reviewer/2026-12-09-signals-c2-assessment-rev2-recheck/`.
