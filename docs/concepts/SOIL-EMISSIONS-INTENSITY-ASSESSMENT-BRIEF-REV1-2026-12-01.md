# Mother Earth — Soil emissions intensity assessment

Revision 1 · 1 December 2026 · GPT for Chad and Claude.

**Queued docs-only brief. Do not start on receipt.** Chad gives a separate go; the active programme and other queued work retain their existing order.

## Question and existing baseline

Would an area-normalised emissions view make the released soil-emissions globe easier to interpret alongside its existing whole-cell totals?

The deployed feature shows drainage and burning separately as **2021–2024 yearly-average tonnes CO₂e per whole 4° cell**. It explicitly warns that cells shrink towards the poles and that colours compare totals, not emissions per unit area. No intensity view is implemented. This brief assesses that omitted view; it does not concern stored carbon or the separate stock-change assessment.

Read fresh main, START-HERE, STATUS, REGISTER, the existing soil proposal/research, `soil.js`, its page integration and Sources. Inspect the pinned table and builder before proposing acquisition:

`assets/soil/g4-soil-v1.0.1.json`, SHA256 `c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf`.

The table supplies period/component totals, mapped organic-soil area and explicit coverage states. Its `incomplete_source_footprint_km2` is the overlap area of missing source raster cells, **not the organic-soil area lacking estimates**. Do not subtract it from `organic_km2` to manufacture a valid organic-soil denominator.

## Resolve the denominator before designing controls

Assess both meanings and recommend one first view:

| Denominator | Question answered | Principal limitation |
|---|---|---|
| Whole geographic 4° cell area | How much modelled emissions are assigned per unit area of this geographic cell? | Includes non-organic land and any ocean; not emissions per unit organic soil or per unit land. Coastal cells can be diluted by water. |
| Mapped organic-soil area | How much modelled emissions are assigned per unit mapped organic-soil area? | Not the area actually drained or burned, and not an emission factor. Small fragments and extent/model uncertainty can dominate the ratio. |

**Preferred route to assess first:** whole-cell geographic area, in **t CO₂e yr⁻¹ km⁻² of the whole 4° cell**. It addresses the existing cell-size limitation with an area derived from cell geometry, without adding a new land mask. Keep the scientific meaning explicit: area normalisation does not establish local source strength, reduce model uncertainty or make cells otherwise equivalent.

For that route, document a reproducible spherical/ellipsoidal area convention and why it is compatible with the numerator's aggregation. Use the actual latitude/longitude bounds, including polar cells. Do not use one constant cell area or merely label an approximate degrees-to-km conversion as exact. Distinguish full geographic cell area from the source raster footprint or valid land area.

For the organic-soil alternative, check the extent mask's temporal support, how its area was computed, and whether it is appropriate for each emissions period. It must not be presented as the period-specific drained/burned area. Do not imply that selecting a different period supplies a new organic-soil extent map.

Do not quietly substitute land-only, drained-only or burned-only area. Those require their own data/method assessment.

## Coverage, small areas and uncertainty

- Keep the numerator, component, period, geographic support and denominator compatible.
- **Recommended first treatment of incomplete coverage: withhold intensity**, retaining the existing available-component total and its incomplete warning. Do not present a partial emissions sum divided by the full area as a complete intensity estimate, rescale it to the missing area, or estimate a missing-soil denominator from the footprint field.
- An explicitly labelled partial contribution per whole-cell area could be assessed as an alternative, but is a different quantity and should not share the complete-intensity label or colour treatment.
- Preserve unknown/no estimate, unavailable input, outside domain, no mapped organic soil, and model-assigned zero as distinct states. No-soil is not automatically a displayed zero-intensity measurement. Check source domain and masks; table extraction completeness does not establish real-world completeness.
- Refuse non-finite, negative or non-positive denominator inputs. Resolve zero numerator/zero denominator before division; never produce a plausible zero from NaN or infinity.
- If the organic-soil route is proposed, inspect the smallest mapped areas and the resulting ratio distribution against source resolution, fractional overlaps and area precision. The current table includes tiny mapped fragments, so this is a real issue, not just a hypothetical edge case.
- Do not choose a suppression threshold solely because an extreme value looks untidy. Justify any threshold scientifically, label suppressed/unreliable cases and retain their underlying totals. Do not silently clamp numeric readouts.
- Keep source/model uncertainty visible. Normalising by area does not turn modelled estimates into measurements. For a modelled organic-soil denominator, discuss numerator–denominator dependence; do not invent ratio confidence intervals from unrelated uncertainty bounds.

## Bounded display proposal

Assess a clearly labelled **Total / per-km²** mode in the existing off-by-default soil card. Total remains the default; drained and burned remain separate. Start with the existing 2021–2024 period unless the independently authorised reporting-period control has already been released. Do not bundle its implementation into this assessment.

Intensity needs its **own reviewed, fixed colour thresholds and units**. Do not reuse total-emissions numerical bins under a new unit label, or automatically rescale for each component/period. Globe, hover, key, status counts and soil inspector must use the same selected metric and coverage rules.

Recommend keeping Everything here on its explicitly labelled whole-cell totals for the first slice, independently of globe mode; state the difference when moving between views. An alternative coupling requires an explicit design decision. No new top-level tab is assumed.

Preserve period-comparison cautions and separation from stock, stock change, current fires, habitat conclusions and causal claims. This is not a trend map, emissions forecast or carbon-credit calculation.

## Deliverable, checks and authority

Return a **docs-only scientific/display proposal**: denominator decision and interpretation, formulas, valid-domain/coverage rules, worked examples from retained data, proposed fixed scale, exact affected files, bytes/requests/processing costs and open decisions. No new source acquisition should be proposed unless a necessary missing input is established; no bulk/global download is authorised.

Future checks should include independently verified cell areas at low/high latitudes and coasts, dimensional/unit conversions, separate components, incomplete positive and incomplete model-zero cases, no-soil/unknown/unavailable states, tiny/zero denominators and misleading extreme ratios. Prove totals stay unchanged and units/colours/readouts switch consistently. Test rapid switching, loading/failure paths, keyboard/narrow layouts and relevant shared-page protections.

No feature build, asset replacement, new collector, schedule, account, enquiry, purchase, merge, hub change, deployment or release is authorised. Proposal work starts only on Chad's later go; a build and production release require their own subsequent review and approval steps.
