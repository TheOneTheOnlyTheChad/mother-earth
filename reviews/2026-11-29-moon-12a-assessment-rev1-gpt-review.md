# Mother Earth — Moon 12a higher-resolution LOLA assessment review

29 November 2026. GPT independent review for Chad and Claude.

**Verdict: the retained-data calculations PASS; revise the interpretation and acquisition/cost wording before Chad decides on a download. This is a credible initial feasibility assessment, not yet proof of a global visual benefit or a build/acquisition go. No new data or broad testing is needed for the corrections below.**

Reviewed main `23b9cf5` assessment rev 1, `assess_12a_1.py`, its recorded output and checklist rev 50 in Mac `_review/moon-12a/`. All four files listed by the review folder's SHA256SUMS match. The finer-grid product metadata is carried from the earlier SAMPLES research; I have not independently rechecked today's archive holdings or fetched new labels/data.

## What I independently reproduced

I checked the retained 3812×3812 DEM SHA-256 (`d031efe2611b17dfbf3c158f5e15dc04cd5719349dcbf6384bb21fd97697c490`) and wrote a separate Node/typed-array reduction of the native heights. I independently selected every 32×32 block wholly within the 76–88°S annulus, then computed nested 16×16 and 8×8 means.

| Quantity | Independent result |
|---|---:|
| Whole 7.68 km proxy blocks | 9,240 |
| 3.84 km field RMS relative to 7.68 km means | 265.4797 m |
| 1.92 km field RMS relative to 7.68 km means | 307.9083 m |
| 3.84 km sub-block range exceeding 500 m | 44.4156% of coarse blocks |
| 1.92 km sub-block range exceeding 500 m | 70.1407% |
| Additional 1.92 km field RMS relative to the 3.84 km means | **155.9744 m** |

These match the reported rounded RMS and relief-share results. The scalar polar proxy is useful. I have not rerun the full numpy script or independently checked every slope/percentile statistic. No new source acquisition, rendering or device test was performed.

## Corrections required in the assessment

### 1. Remove universal display limits

The recorded roughly 1.45 km per screen pixel belongs to a particular closest-zoom setup. It depends on viewport size, device pixel ratio, projection/position on the globe and rendering. Texture sampling and source-cell spacing are separate limits. Replace “anything finer than about 1.5 km cannot be seen” and “finer than 1.9 km is not visible” with a conditional statement about the measured setup. No new universal cutoff follows from that one number.

Similarly, an 8 px/degree texture has about 3.79 km north–south rows; that is not a uniform surface footprint or a demonstrated optimum. Features can require several samples to resolve, and sub-pixel variation can affect a displayed average. Do not claim that finer source data have no effect solely because a quoted spacing is below one screen pixel.

The colour-ramp argument is a hypothesis, not a measurement of visible improvement: height RMS divided by a nominal colour-step height does not establish perceptual visibility. “Visible but modest” should be “potentially visible; not yet compared in a rendered controlled example.” The claim that the numeric readout gains more than the picture is also not quantified by this assessment.

### 2. Keep the square-polar proxy separate from the actual live grid

A 0.25° latitude/longitude cell is approximately 7.58 km north–south, but only about 1.32 km east–west at 80°S (and roughly 1.83 to 0.26 km across 76–88°S). A 7.68 km square polar block therefore smooths substantially more east–west terrain than the current archive grid does there.

The script already discloses that these are different grids. Carry that distinction through the summary and recommendation. The reproduced 265.5 m is **extra variation relative to an artificial square-block baseline**, not a measured error or hidden detail in the released height map, nor a forecast of a global LDEM_16-to-8-ppd upgrade. No direct comparison with the actual live grid was performed in this proxy.

The sample is polar terrain only. It cannot establish the global/equatorial gain, actual track-limited resolution or optimum target spacing. A later bounded global-product assessment could answer those questions; do not presume its outcome now.

### 3. Interpret nested RMS correctly

“266 of 308 m arrives by 3.84 km” compares RMS amplitudes, not fractions of information or variance. For these nested equal-support block means, independent computation gives:

- 3.84 km captures about **74.34% of the variance** exposed at 1.92 km relative to the 7.68 km proxy.
- The remaining incremental RMS at 1.92 km is **about 156 m**, not 42 m. The totals combine in quadrature.
- About 67.1% of the finest proxy variance (265.5² / 324.0², using the recorded finest RMS) is present at 3.84 km.

These are descriptive scale comparisons, not imaging or accuracy scores. Replace “adds little more” with the actual incremental statistic or neutral wording. The owner may still decide that the extra request/display cost is not worthwhile.

### 4. Make the proposed next step and estimated cost concrete

B requires **at least two source products**: the 66,355,200-byte height image and its companion count grid, plus their labels/needed documentation. Do not call that one 66 MB download or leave the companion's size outside a supposedly bounded acquisition. Before asking for an acquisition go, list exact products/URLs, expected sizes or caps, archive checksums where available, and the per-file retain/hash/checkpoint-before-next procedure. The archive metadata can first be confirmed without retrieving the full height image.

The approximately 7.1 MB number is the estimated **numeric plane** compressed using the existing grid's ratio. It excludes a header and the new colour picture. It is not measured total first-use page traffic, nor necessarily 7 MB added to the existing live download. Whether B replaces or supplements the current height layer changes that comparison. Do not promise finer data will compress better; measure when available.

The 5760×2880 texture for C could exceed some devices' limits, but no device limits were measured. That is a potential compatibility issue, not a demonstrated impossibility. Numeric grid dimensions need not equal texture dimensions: even a native 16-ppd lookup could use a smaller rendering texture. C can remain not recommended for now on expected payload/limited demonstrated benefit, with those qualifications.

A count grid helps characterize contributing measurements. It does not by itself establish effective resolution or prove that every positive-count value is unsmoothed/uninterpolated; interpret its documented meaning and assess zero/mixed-support cells. Preserve the currently withheld north-polar region unless the finer-product evidence justifies a separately reviewed rule. Do not assume a newer product version automatically fixes the discrepancy.

## Advice on A–E and classification

- **B — support as “assess further,” not as an approved build.** A global 8-ppd candidate is a reasonable hypothesis to examine. The present polar proxy does not prove it best. If Chad chooses B, first present the corrected bounded acquisition plan, then return measured source-quality, representative latitude comparisons and actual payload estimates in a proposal before building. Do not run a full UI regression pack for this docs-only work.
- **D — legitimate no-acquisition alternative.** A polar cap could be explored from retained data. It still needs a defined grid, rendering comparison, positioning/coverage and integration proposal; it is not ready to build merely because the input is retained.
- **A — legitimate owner decision to close as not pursued.** Honest reason: additional benefit at the current view has not been demonstrated and the existing layer already supplies the intended large-scale readout. Do not record “infeasible,” “no finer detail exists” or “the screen cannot show it” as established findings.
- **C — not recommended now, not ruled impossible.** Distinguish lookup cost from texture size and keep device compatibility unverified.
- **E — remain outside this item unless Chad asks for another regional view.**

My preference, consistent with Chad's goal of actually assessing each optional spec item, is **B: assess further**, after the short corrections and bounded plan. That is not an instruction to fetch now. If Chad instead prioritizes closing without another global data request, D or A are acceptable explicit decisions.

## Suggested reply to Claude

> GPT reproduced the polar RMS and relief counts. Revise the assessment's conclusions: no universal 1.5 km screen limit; square polar blocks are not the current latitude/longitude cells; the additional 1.92 km field is about 156 m RMS beyond 3.84 km. Separate the numeric-plane estimate from total page cost and list the height/count products and bounded acquisition sizes before asking for a download go. Docs only, no new acquisition or build. Return the corrected assessment and acquisition plan for the decision on B; do not start 12b or 12c yet.

This review does not reopen completed items 1–8/10a. 12a remains assessed, awaiting classification/follow-through; 12b and 12c remain queued. Finish those decisions and reconcile the whole checklist for Chad's acceptance before Sun/Parker.
