# Soil reporting periods and emissions intensity — intake review

23 December 2026 · GPT for Chad · **ACCEPT as queued proposal briefs; no soil implementation or source acquisition selected.**

## Disposition and source custody

Both supplied briefs already exist in Chad's saved files, dated 1 December. Their complete text has been read and their original bytes recovered into GPT's shared folder, retaining the existing Library identities. They are kept unchanged; no replacement or duplicate Library original is created. This dated review supplies current-main context and proposal clarifications. The two briefs become **SPEC-019** and **SPEC-020**, both within existing **ME-010**; there are no new ME tickets or a second backlog.

| Brief | Existing saved-file identity | Original bytes / SHA256 |
|---|---|---|
| `SOIL-REPORTING-PERIOD-CONTROL-BRIEF-REV1-2026-12-01.md` · Enhancement 3 · SPEC-019 | `libfile_7445e58003188191abf45c14b734ab5a` | 5,525 B · `c9e8e8d10bdd7c1132d893c272e302b1711db725722eebf62155e092ecd25ea8` |
| `SOIL-EMISSIONS-INTENSITY-ASSESSMENT-BRIEF-REV1-2026-12-01.md` · Enhancement 4 · SPEC-020 | `libfile_da41edcc569c8191b7496b2379dcc5d8` | 7,691 B · `62e175196dc85fe4ba58bf563096fc5042b1baa8e14990a994ada8c3701e9983` |

## Current implementation check

Remote main remained `b43b68b6e263af92e5fab780c62064044bb652f4`. Fourteen inspected implementation inputs match that exact Git head, including START-HERE, STATUS, REGISTER, soil.js, index.html, app.js, Sources, table, proposal, builder/reference and soil/place suites. Source and table inspection only; no browser or regression-suite execution, new provider research, version check, raster rebuild or live deployment is claimed.

The pinned table is still **684,135 B**, SHA256 `c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf`, with **790 listed 4° cells** and every listed record carrying both components for all five periods. `soil.js` already accepts a period in its text/class helpers and exposes all periods in disclosure, but globe drawing, legend, captions and inspector integration still use the fixed 2021–2024 default. There is no globe period selector or intensity mode in the inspected implementation.

An important real-data distinction:

| Reporting period | Complete listed cells | Incomplete listed cells |
|---|---:|---:|
| 2001–2005 | 790 | 0 |
| 2006–2010 | 790 | 0 |
| 2011–2015 | 784 | 6 |
| 2016–2020 | 785 | 5 |
| 2021–2024 | 790 | 0 |

No listed period has `coverage=none`; that state still needs a deliberate future fixture. These are extraction/coverage flags, not real-world model completeness or confidence. Earlier-period drawing cannot reuse the latest coverage flags. The smallest positive stored mapped-soil area is **0.000250837 km²**, supporting the brief's warning that tiny fragments deserve inspection before any organic-soil-area ratio is offered.

## SPEC-019 — reporting-period control

This is a useful extension of the released emissions layer using data already retained. Keep the brief's five-period native selector, latest default, drained/burned separation, fixed bins and two-component/ten-combination evidence. The period averages are already annualised; four versus five years does not justify a second division. Retain the warning against interpreting differences as measured local change.

Recommended first proposal: **Everything here remains an explicitly labelled 2021–2024 summary**, with its existing all-period disclosure, independently of layer visibility. The soil-specific inspector follows the globe selection. Keep immutable summary default and mutable globe selection separate.

Concrete integration clarifications for the later proposal/build:

- `soil.js` and `index.html` are the likely functional surfaces: labels, key/legend line, draw classification, tooltip values, inspector and selected-cell lifecycle. Sources/REGISTER and delivery/cache pins follow the exact eventual change. Confirm affected files and byte caps then; this intake does not approve code/CSS growth.
- Switching period must refresh only the appropriate open soil inspector. Do not reopen a closed inspector or overwrite another subject/Everything-here panel after a late load completes. Preserve focus, selected cell and all other layers.
- After the table has validated, period selection uses it in memory. During its first load, retain only the current desired period and reuse the pending request. No extra period-specific data request or silent layer activation.
- The current loader retains an unavailable result; a future failure/retry check must specify whether retry is explicit or a fresh-page action. Period changes must not become hidden retries or a request loop. No extra persistence is needed.
- A later RC checks its exact new script cache key and any relevant shared-page/Animals pin maintenance. Preserve the meaning of historical release guards, including A22; do not blanket-rebaseline tests to achieve green output.

No global source download, new table, hub route or new tab is needed by the proposed scope. Code size, accessibility and lifecycle behaviour remain future proposal/preview evidence, not passed checks.

## SPEC-020 — emissions intensity

The brief correctly treats denominator choice as a scientific/display decision. Recommend assessing **per whole geographic cell km²** first, alongside unchanged whole-cell totals. A geographic-cell quantity includes water/non-organic area; it is not a land-only or organic-soil emission factor. Normalisation addresses unequal cell area without turning the model into a measurement.

A concrete method starting point is already available: `soil_build.py` validates a **WGS84 ellipsoidal cylindrical equal-area CRS (`cea`, `lat_ts=30`, `lon_0=0`, metres)** and builds overlaps using projected meridian/parallel boundaries. First assess whole-cell area from those same boundaries/projection, or independently verified equivalent ellipsoidal area, so the denominator convention agrees with the numerator aggregation. Do not mistake the builder's `total_km2` source-raster overlap accumulator for the full geographic cell area: the raster footprint and full cell are different supports. No new land mask or raster acquisition follows from this recommendation. Area formulas, polar checks and worked numerical intensity examples remain part of the future selected assessment.

Retain these rules unchanged:

- Prefer withholding intensity for incomplete coverage, while retaining the available total and its warning. An incomplete model zero is still incomplete. If periods are later enabled, the six/five incomplete cells above matter immediately.
- `incomplete_source_footprint_km2` describes missing raster footprint, not missing organic-soil area. Never subtract it from `organic_km2` to invent a valid denominator.
- The organic-soil alternative needs temporal/extent support and tiny-fragment sensitivity assessment. It is not drained/burned area and does not gain a new extent mask when the reporting period changes.
- Separate units, a reviewed fixed intensity scale and honest numerical precision are mandatory. Existing totals and total-colour thresholds stay unchanged. Any mode must keep map, inspector, labels and counts consistent.
- Keep Everything here on labelled whole-cell totals for the first proposal. Latest-period intensity can be assessed without waiting for SPEC-019; if a period selector has independently shipped, use its actual selected state and guards. Neither feature secretly commissions the other.

## Queue and active-work boundary

Both specs are filed under ME-010 and remain **unselected for proposal/build**. Within these two soil enhancements, the reporting-period selector is the smaller, direct reuse opportunity; the intensity assessment needs denominator/method/scale work first. This is a scope comparison, not a new priority ahead of rain or the agreed work order.

The same master also records Chad's subsequent rain decision: **0.5° and 800,000 B decoded numerical-frame ceiling**, inclusive of required state/coverage and frame header. ME-002's goal is an interactive updating precipitation layer; the dated interactive fixture is a development checkpoint. Source-assessment R1/R2 correction/recheck remains active, and no globe build, collector or production is selected by this soil intake. Production always requires Chad's own exact-candidate Approve line.

The organic-soil version-check reminder around 25 December remains in ME-020. Inspecting this pinned derivative today does not complete that separate upstream check.

## Evidence and filing

`source-intake/2026-12-23-soil-enhancements/evidence/` holds exact-main input hashes, table inventory and original identities. The companion intake evidence ZIP retains the two unchanged briefs, this review, table-inventory script/output, relevant code excerpts, and the before/after master and diff. Source fact inspection does not validate a new denominator, UI or underlying science afresh.

Claude can file these records with his next authorised records step, reading the latest same master and preserving intervening rain work. No merge, branch cleanup, acquisition or deployment instruction is contained here.
