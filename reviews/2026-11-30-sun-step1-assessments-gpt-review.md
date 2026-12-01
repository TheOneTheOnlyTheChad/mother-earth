# Sun step 1 — independent review of assessments A and B

30 November 2026 · GPT · docs-only review

**A: REVISE. B: REVISE.** C1 is a credible route to a dated coronal reference visualization; the retained COHO sample supports a historical magnetic-field view and a substantial plasma gap. The findings below concern interpretation, decision wording and reproducible evidence. They do not call for production work, a broad test sweep or bulk acquisition.

## Review identity and checks

Reviewed the actual package at `/Users/chadobie/Documents/Mother Earth/_review/sun-step1/`, including the unchanged original spec, scope, both assessments, scripts, JSON outputs and preview. All **13/13** entries in SHA256SUMS verify. The extra transfer tar is not one of those entries.

| File | SHA256 |
|---|---|
| Original spec | b106d2d7604cbf31e9ce5a40dea07cec3fcbfd23d53a59a0fb4e42b26c5d37a3 |
| Assessment A rev 1 | 774ad4ed196aec0c000cdba0b244d47d5bd90e34f174bde4469d88df70323910 |
| Assessment B rev 1 | 6a90bed7dc79179073495006891027a02f817d578478e69ff81dd12cd13b2eae |
| Package SHA256SUMS | 4f4efedb9b6423c3f48e87562a635d6e9252e7900971a6a0d54127ca9f8716e4 |

Independently checked the three retained FITS hashes and S1 CSV hash/size; parsed all 240 S1 rows; reproduced fill counts, ranges and B/component ratios. The 20 copied position rows agree with S1, and rerunning position_check_1.py against the local existing catalogue reproduces its JSON exactly. Independently recalculating spherical viewing geometry from the supplied observer coordinates reproduces the rounded 99.16/94.61/85.24% areas; at mu=0.25 the fully covered equatorial band is -54.375 to +54.875 degrees. This geometric calculation does not rerun FITS decoding, WCS transformations or the finite-image mask.

I inspected the PNG preview and reprojection code, but did not rerun the SunPy pipeline: its scientific dependencies are absent here. S2–S4 raw responses and their analysis code are absent from this package. Their numerical summaries are supplied evidence, not independently reproduced results.

The claimed GitHub identity is main at 6ffbbe8. Direct retrieval of its two assessment files was unavailable. This review therefore identifies the local package by the hashes above and does **not** claim independent byte authentication against that commit. Claude should preserve that distinction when filing it.

## A — imagery: REVISE

### A1. State the spherical-projection assumption and qualify coverage

The selected method assigns EUV image rays to a sphere of radius 695,700 km. That is a useful visualization convention, not reconstruction of a physical solar surface. Coronal emission comes from a range of heights, and different viewpoints can see different line-of-sight structures. Equalizing RSUN_REF makes the coordinate transformation consistent; it does not establish physical co-registration of coronal structures.

Add this limitation to the assessment and proposed display contract. Call 94.61% the **fraction of the adopted sphere covered by accepted reprojected image samples**, not measured coverage of a unique coronal surface. The mu cut is a geometric selection rule, not a positional-accuracy or calibration guarantee. Do not attribute overlap differences entirely to exposure/passband/contrast; viewing geometry and emission height can also matter.

Correct the polar description: every longitude is covered within the stated equatorial band, but there is partial coverage beyond that band, followed by genuine gaps. The preview is not a pair of uniformly blank caps beginning at 54 degrees. Preserve the actual per-pixel mask rather than blanking everything outside the fully covered band or implying that area has no data.

Official SunPy documentation supports this distinction: https://docs.sunpy.org/en/stable/topic_guide/rsun.html and the full-Sun example at https://docs.sunpy.org/en/stable/generated/gallery/map_transformations/reprojection_aia_euvi_mosaic.html .

### A2. Withdraw global exclusivity and availability claims

“Exists only in extreme ultraviolet, and only for 2011–2014”, “no visible-light picture ... for any date”, and C4 being “the only route” to a recent all-longitude map exceed this bounded search. A global longitudinal composite, a near-simultaneous multi-view composite and a same-time visible-light far-side observation are different requirements. The assessment itself lists rotational visible-light mapping and a C2 archive extending outside 2011–2014.

Replace these with scoped findings: C1 was demonstrated for this 2012 example; no suitable contemporary visible-light all-longitude observational asset was validated in this assessment. Retain other candidates as inspected alternatives with specific limitations, without claiming all possible routes are exhausted. An account gate also does not by itself establish restrictive data rights; “not accessible without sign-in in this assessment” is sufficient for C6. No new search programme is required to close this wording finding.

### A3. Make D3's processing choice match the preview

The preview already scales EUVI-A by 0.322917 and EUVI-B by 0.297940, then applies a shared clipped log stretch and false colour. It is not an unadjusted seam example. This processing is disclosed in section 3, which is good; carry that disclosure into the D3 decision itself.

Separate brightness normalization from seam-line annotation: seam lines can accompany either normalized or unnormalized images. Describe the current preview as a **disclosed visual normalization, not instrument cross-calibration**. No common physical brightness readout follows from these pixels. Source-selection IDs and gap masks must remain available for verification; a user-facing source overlay is optional, not a newly imposed feature requirement.

### A4. Keep validation gates explicit before an implementation commitment

D1/C1, D2/193–195 Angstrom, D4/1 June 2012 and D5/mu=0.25 are reasonable provisional choices. D2 alternatives and D4's 2011 alternative are unassessed, not interchangeable ready assets. D6 already defaults to sun.html under Chad's recorded scope; it does not need asking again.

Independent orientation/seam checks, mission-source identity, appropriate processing/calibration and redistribution/retention terms remain unresolved. Name these as prerequisites for the final asset recommendation and implementation proposal. A choice to investigate C1 can precede them; a build go should not be requested while the intended release asset is still unvalidated. If the proposal replaces these sample inputs with full-resolution or newly calibrated data, regenerate coverage, processing and size evidence for that exact set. The current preview costs and masks do not automatically transfer.

**Accepted aspects:** distinct recent/reference modes; explicit date and wavelength; retained gaps; no copied back side; no automatic reuse of expired recent imagery; truthful archived orientation; independent Parker time; unchanged Sky/Tides scope. The near-simultaneous C1 route is honest **with A1's projection and coronal limitations stated**. Seams need disclosure and a deliberate visual treatment, not invented content.

## B — Parker: REVISE

### B1. Correct the plasma gap boundaries from the retained CSV

S1 contains these consecutive missing rows:

| First missing tag (UTC) | Last missing tag (UTC), inclusive | Rows | First valid tag after gap |
|---|---|---:|---|
| 22 Dec 2024 13:00 | 26 Dec 2024 13:00 | 97 | **26 Dec 14:00** |
| 29 Dec 2024 14:00 | 29 Dec 2024 22:00 | 9 | **29 Dec 23:00** |

The statement that plasma resumes at 26 Dec 13:00 is false. Correct section 3 and all summaries. Record inclusive missing tags separately from half-open bin intervals: if start-tag plasma semantics are later verified, the first unavailable interval is [22 Dec 13:00, 26 Dec 14:00), 97 hours. Until O1 is resolved, describe missing row tags rather than silently borrowing field bin semantics for plasma.

### B2. Make the central averaging evidence reproducible and scope its conclusion

S1 independently confirms B is consistent with sqrt(BR^2+BT^2+BN^2) within printed rounding (ratio 0.99974765–1.00014762). This supports the **magnitude-of-average-vector** interpretation when combined with source-vector averaging. It does not alone prove how those components were averaged.

S2's four rows are persuasive supplied evidence for start-of-hour averaging, and the reported mean-magnitude differences are physically meaningful. But only hand-recorded summaries remain: neither the 18,100-byte source response nor the executable aggregation is present. A hash of unavailable bytes cannot reproduce the computation. Retain a small source response and metadata, and provide the actual calculation with fill/quality handling, counts, bin edges and unrounded residuals. If re-fetching changes its hash, identify it as a new sample; do not silently replace the historical identity.

Change “each row is the plain mean” to “the four tested field hours agree with ...”; these hours are on 20 December, outside the proposed 22–27 December display. Before freezing that display's semantics, check a small in-window field interval or authoritative bin documentation. No full-history download is needed. Minimum accepted-sample rules remain unknown; do not imply 60 valid source samples in every displayed hour.

### B3. Qualify encounter coverage and preserve the evidence used to rank P3

S3 identifies encounters by the **first minimum of distance rounded to 0.01 AU**, then counts 97 hourly tags within plus/minus 48 hours. This is an approximate near-perihelion window, not a verified exact perihelion-centred four-day interval. Ties can shift the anchor by hours and alter plasma percentages.

Label the 22-window statistics and “39% best encounter” accordingly, or recompute using independently established perihelion epochs before selecting P3. Provide the calculation and enough retained input to reproduce any ranking carried into the decision. Otherwise demote this table to an exploratory, unreproduced diagnostic and choose based on the already retained December example. Do not present future trajectory-only rows as encounters with missing observed measurements. The official COHOWeb table independently supports the April/May 2026 field/plasma coverage endpoints, but not the supplied last-valid-hour or per-window counts.

### B4. Separate supported position timing from a UI requirement

The position script reproduces exactly and shows better agreement at the tag than at tag+30 minutes in the tested cases. This supports a start-tag interpretation; it does not independently identify the remaining frame discrepancy. Similarity to an older 0.85-degree bound is not proof of its cause.

An hour-long orbit highlight is a sensible proposal, not a consequence that makes a historical point marker forbidden. A point labelled as the **bin start**, accompanied by the hour interval, can also be honest. Neither representation makes the hourly aggregate a measurement taken continuously at each place along the arc. Keep all archived measurements detached from the current-position marker, and define selection and trajectory-boundary behaviour in the proposal.

**Accepted aspects and options:** leaving temperature out is sound. P1 is a legitimate scope reduction for Chad to choose, not automatic fulfilment of the original three-chart intent. P2 retains that intent with honest gaps, subject to O1/O2 and the corrections above. P3 requires a checked interval and trajectory; P4 is a separate quality/partial-moment/reduction assessment and is not required now. Missing SPC values do not prove a particular instrument mode or quality-rejection cause. Use “unavailable in this product” until verified.

I independently read the SPASE record: the data AccessInformation RightsList states Open/CC0, separately from the metadata licence. It requests acknowledgement of N.E. Papitashvili, data providers and CDAWeb. Incorporate that direct source evidence in O3 along with FIELDS/SWEAP attribution and DOI/access date. SPASE schema version 2.7.2 is not a science-data file version. Source: https://spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H . COHOWeb coverage: https://omniweb.gsfc.nasa.gov/coho/html/cw_data.html . Product notes: https://cdaweb.gsfc.nasa.gov/misc/NotesP.html#PSP_COHO1HR_MERGED_MAG_PLASMA .

## Return for recheck

Revise A1–A4 and B1–B4 with updated package sums. Keep unresolved source/calibration/rights and plasma semantics gates visible; closing this review need not implement the feature, assess every optional channel or resolve all future proposal work. No page, hub, collector, retention-policy or production change is authorised by this review. Moon remains closed with its accepted carried limits.
