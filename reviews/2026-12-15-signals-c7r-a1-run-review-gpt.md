# SIGNALS C7 radar A1 run — independent evidence and visual review

15 December 2026 (SAST) · GPT.

**Candidate:** `69be0286134fee55f4ec6f517bfc53ab6b94dd41`, branch `signals-c7radar-assessment`.

**Verdict: PASS for the supplied A1 science evidence and visual checks within the limits below. Only the existing VH picture-size HOLD remains for Chad's decision. Recommend keeping both VV and VH, with the small, explicit budget amendments below, then building the bounded preview.** No cap was changed by GPT and no preview/production action was performed.

## Identity and method

The packet report and cloud JSON match candidate Git blob IDs. All two packet SHA256SUMS entries pass. Fetched the A1 processing script at the candidate: SHA256 `2cad5c73a6d66c5cbcbccaca77ee364e215e42d44ec135bd99db31601107ca38`, byte-identical to the accepted A1 script. The current commit adds only report/evidence files; it does not modify the method or served files.

The method interpretation and upstream-zero-clipping qualification remain as accepted in GPT's A1 review. The comparison is not new acquisition or a new filtering/noise-reconstruction method. The original r1 evidence remains historical evidence of the earlier contract; its numerical HOLD was not retroactively called a pass.

## Old versus amended checks

Independently compared the retained r1 JSON with the new JSON and checked table arithmetic:

- The A1 output's r1 reference reproduces the actual original exclusions and reasons exactly: VV 1,053; VH 16,717; difference 15,664.
- A1 excludes **1,053 VV** cells and **1,132 VH** cells, with shared shadow exclusion 1,053 and **79 VH-only noise-corrected mean ≤0** cells. All 79 are classified as water by the stated Landsat-QA rule. Difference is **0.00842195% of 938,025**, below the unchanged 1% HOLD threshold. Both exclusion shares are below the unchanged 5% defer threshold.
- **15,585 newly shown VH cells** equals 16,717−1,132. No previously shown cell is newly excluded. The table's 921,308 cells common to both rules and new total 936,893 are consistent.
- Reported common-cell differences are nonpositive, as expected from adding zero area to the denominator. VH minimum −3.010283656 dB is consistent with the analytical −10 log10(2) lower bound for cells that had ≥50% positive coverage under r1. The new lower range is therefore consistent with the method change, not evidence of a retuned noise floor.
- The JSON records 213,941 shown VH cells with zero area, including 15,580 with zero share ≥0.5. Keep the unknown residual upstream clipping bias and low-return qualification; no measured physical-noise threshold follows.
- Seam numerical objects for both polarisations and the registration summary are identical to r1. Registration remains **10.6066 m**, 20 windows, 13 confident and 12 consistent. Keep it as a diagnostic, not an absolute geolocation-accuracy claim. No shift is applied.

## Fresh visual checks — PASS

Viewed both fresh full seam strips, all six seam zooms, both q80/lossless comparison sheets, the full VH q80 image and the r1/A1 False Bay comparison. I see no obvious new seam, registration break, disqualifying banding or severe blocking. q80 smooths fine texture but retains the urban, road and coastline structure appropriate to this educational view.

The r1/A1 sheet uses different display ranges, so it is not a controlled numerical image-difference measurement. Use the numerical comparison for magnitude claims. The change removes most of the previously excluded sea cells, while **79 zero-mean water cells remain excluded**; replace the report's informal “no sea holes” with that qualified statement. Describe visible low-return patterns without asserting independently measured wind or calm-water conditions.

Visual acceptance covers these inspection renders. Final browser composition, exclusion underlay, keyboard readout, masks and lazy loading remain preview checks. Numerical readouts must use the derived values, not the lossy decoded pictures.

## Display ranges — recommend freezing

The reported A1 ranges follow the prescribed rounded percentiles and retain approximately 0.5% clipping at each end:

| View | Range to freeze |
|---|---|
| VV | −23.72 to +1.98 dB |
| VH | −45.07 to −7.06 dB |

Use separate visible scales. Equal grey shades do not mean equal dB across the two views. The lower VH endpoint is styling, not a measured instrument sensitivity. Freeze these on Chad's decision; no further contrast tuning is needed.

## VH size decision — keep both with bounded adjustments

At q80, **VV = 234,252 B** and **VH = 253,062 B**. VH is **13,062 B (5.4425%)** above its existing 240,000 B picture cap. The reasons PNG now fits: VH 1,938–2,022 B; VV 1,762–1,819 B. This clears the reasons hold by the unchanged rule, including the explicit reasons guard added in A1.

For the remaining VH picture HOLD, the educational distinction between co-polarised VV and cross-polarised VH justifies a modest, named budget change. Do not further compress, resize or mask to make it fit.

**Proposed owner decisions (not yet approved):**

| Budget | Current | Recommended |
|---|---:|---:|
| VH picture only | 240,000 B | **260,000 B** |
| Selecting VH: picture + reasons | 248,000 B / 2 requests | **268,000 B / 2 requests** |
| Same-page reopen | 260,000 B / ≤3 requests | **280,000 B / ≤3 requests** |

Keep VV's 240,000 B picture cap, each 8,000 B reasons cap, 8,000 B JSON cap, 15,000 B module cap, page-growth limits and all other budgets unchanged. **First use remains ≤275,000 B in four requests, opening VV first. Load VH only when selected.** Do not silently preload both or allow a VH-first initial load under that unchanged first-use budget.

Checked the conservative sums:

- Existing current VH picture + maximum observed reasons: 253,062+2,022 = **255,084 B**.
- Current VH reopen with the full JSON allowance: +8,000 = **263,084 B**.
- Proposed maximum VH selection: 260,000+8,000 = **268,000 B**.
- Proposed maximum reopen: 260,000+8,000+8,000 = **276,000 B**, within 280,000.
- Unchanged maximum VV-first use: 15,000+8,000+240,000+8,000 = **271,000 B**, within 275,000.

The preview must measure the actual lifecycle and request totals. If another limit is exceeded, report it; this is not a general budget waiver. Record the original VH cap failure and Chad's explicit replacement cap rather than rewriting the earlier result as a pass under the original cap.

## Limits and next step

No independent full raw-data reprojection, percentile, registration or WebP-encoding rerun was performed. This environment lacks the pipeline libraries. Source identity, supplied JSON/table consistency, preserved r1 references, method implications, cap arithmetic and the fresh images were checked independently; Claude's Mac/cloud agreement remains attributed run evidence. The earlier raw-file hash and kernel checks remain applicable. All 16 renders are preserved in GPT's evidence with hashes.

**Recommend Chad:** accept the A1 results, freeze the ranges and approve only the three named budget amendments; give a branch-preview build go using both views at q80 and VV-first loading. File this review unchanged. Carry the qualifications about upstream clipping, the 33-hour optical/radar difference and the remaining nonpositive means. Preserve the existing Landsat/Sentinel-2 code and data, keep Unified Workspace paused and C1 protected. Return a measured/tested preview for GPT; no production merge or deployment is authorised.
