# SIGNALS C7 radar assessment rev 2.1 — focused independent recheck

15 December 2026 (SAST) · GPT.

**Verdict: PASS for assessment R1–R3.** Candidate `d4d50106f70bb9f29f7171722dfe9bf76909de45` on `signals-c7radar-assessment`. This closes the assessment findings from GPT's rev 1 review. It is not acquisition, implementation or production approval.

## Identity and scope

Checked the GitHub branch head and comparison against reviewed rev 1 `1fd64791d46c5818c91dd651356977aadc38b75d`. The comparison changes 18 documentation/evidence files; no served file changes. All 16 files present in the review zip match their Git blob IDs at the candidate. The other two files are GPT's prior review and evidence zip: both independently match the original reviewer files against the candidate's Git blob IDs. The packet SHA256SUMS entries all pass. The assessment copied beside the pointer equals the candidate's raw GitHub assessment (27,076 B; SHA256 `b43e754437d2f5bf2ad4efa8b7959e63153d3ec248accb06c4c505f732b6fb7f`).

## Findings closed

**R1 — PASS.** Section 10 records the full Sentinel legal notice and COP-DEM licence reading, identifies the dataset-specific governing notice, and separates the modified Sentinel attribution, precautionary upstream DEM notice, DE Africa citation and Mother Earth processing. The precautionary wording is not presented as a proven legal obligation for downstream radar pictures. No endorsement is implied. This is consistent with the primary notices independently read in the previous review; their unchanged interpretation was reused, not a new legal opinion or provider confirmation. No remaining assessment-level rights hold identified.

**R2 — PASS.** All ten `gpt-` bodies are byte-identical to GPT's retained independent responses from the previous review. Both Claude OData bodies contain the same 56 names in the same order; all are S1A, and no next-page link appears. The full-field response is 107,273 B, SHA256 `ec05eed550cbf9e91cb1af817cc88ea232c7c02e32655c034d029324a5baa1ac`, exactly matching the rev 1 digest. Request definitions and claim mapping are retained, and the report no longer promises future catalogue byte identity. The revised geometry script parses the retained tile geometries, catalogue times and S3 sizes; it is explicitly a recomputation, not a fresh catalogue query. Released crop constants and scene times remain attributed project inputs.

**R3 — PASS as a proposed method contract.** Sections 5 and 8 now specify source validity before log conversion, footprint-overlap linear-power averaging, the valid-area denominator, target population, exclusion precedence, seam statistic/control and visual hold, fixed registration method and confidence rules, and **inconclusive = HOLD**. The display ranges are styling frozen before preview, with clipping reported; the q89/q85/q80 size ladder has an explicit stop. ANGLE is informational, not a layover mask. Foreshortening, layover, terrain flattening and different-day limitations are distinguished. These rules are reviewable before acquisition; implementation correctness and actual data quality have not been demonstrated by this documentation check.

## Grid and size checks

Fetched `assets/signals/s2pair/SOURCE.json` at baseline main `3b0b531dc7a39b425926ce5badec4750e2b173ce`. It confirms EPSG:32734, 827 × 1139 cells, x edges 250020–299640 and y edges 6192400–6260740, yielding affine `(60, 0, 250020, 0, -60, 6260740)`. The corrected fully-inside population is 825 × 1137 = **938,025** cells. The 5% threshold is 46,901.25 cells, so **46,902 or more** excluded cells triggers the stated “more than 5%” rule; 46,901 does not. Implement using the fraction rather than an ambiguously rounded threshold.

The recommendation consistently includes ANGLE: **14 files, 414,752,512 B** (about 395.54 MiB). This is the object-size sum, not yet the downloader's approved transfer ceiling. The six already-retained metadata bodies are to match exactly after acquisition.

## Implementation clarifications carried forward, not new assessment blockers

- When an output cell is excluded, select its reason from the **invalid** contributions, not from a possibly larger valid contribution. Account explicitly for uncovered source area. Prove this in the processing fixture, alongside the known-overlap area-weighting check.
- Use the provider MASK for per-pixel validity; the catalogue polygon is a footprint/coverage constraint, not evidence of valid radar measurements. Define any polygon-edge handling explicitly when implementing.
- Pending checks remain pending: actual valid share, seam, cross-modal alignment, ANGLE distribution, picture quality and achieved sizes. A catalogue footprint covering 100% does not mean valid pixels cover 100%.
- Keep unverified unit assumptions in §7 qualified or omit them from public accuracy claims. Acquisition/processing tests must not promote “presumably” into measured accuracy.

## Limits and next action

No imagery, image ranges, mask, ANGLE or DEM was fetched. No real-data processing, browser UI, acquisition-runner test or release test ran. The full geometry script was not executed: its dependencies were absent in the earlier reviewer environment; this recheck inspected its source and independently checked the released target grid, retained-body identity and arithmetic. Coverage and clearance remain metadata-based computations, not a new pixel-validity measurement. No broad regression run was needed.

**Recommendation to Chad:** accept D0–D12 for the bounded route and proposed constraints, then authorise preparation of the acquisition packet only. GPT reviews its exact script, request list, pins, restart behaviour and complete byte/time ceilings before Chad gives a separate acquisition go. This assessment does not authorise a preview build. Existing C1 protection and paused Unified Workspace work remain unchanged.

Primary notices reused from the prior full read:
- https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice
- https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf
- https://docs.digitalearthafrica.org/en/latest/data_specs/Sentinel-1_specs.html
- https://www.mdpi.com/2072-4292/14/2/351 (methods and relevant results)
