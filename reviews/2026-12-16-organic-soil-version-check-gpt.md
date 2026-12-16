# Mother Earth — organic-soil version check and next-step recommendation

16 December 2026 · GPT · metadata/documentation review only · recorded 2026-12-16T05:15:41.766425+02:00

**No replacement is available in the checked Zenodo release family. Retain reviewed v1.0.1. Record this maintenance check, then complete the thread’s cleanup and handover. No build, bulk acquisition or display change is needed for this outcome.**

## Current evidence

Fresh read in the browser pane of https://zenodo.org/api/records/22137130/versions returned total 1, no next page, record 22137130, concept 22137129, version 1.0.1, is_last true and licence id cc-by-4.0. The description still says open 30 m downloads are being prepared subject to institutional approval; attached files remain the nine existing 1 km products, tables and documentation. This establishes the state of this release family today; it does not prove that no related product exists anywhere else.

No data archive, raster, provider contact or new documentation payload was acquired. The standalone web retrieval failed, but the same official versions endpoint loaded in the browser pane. Its first navigation timed out; the resulting page was then read successfully without repeating the GET.

The three previously acquired source products retain their recorded catalogue sizes and MD5s:

| Product | Bytes | Current catalogue MD5 |
|---|---:|---|
| organic_soil_emissions_1km_v1_0_1.zip | 212,800,018 | 55703ae10c6b0123d773e0b92138b65f |
| organic_soil_cover_percent_1km.tif | 108,618,168 | 3b9649665f97a28ff8ba9f3ca01cdc07 |
| tabular_data_v1_0_1.zip | 842,116 | 2a4dd44b561d0e168b57856a9da2689a |

These are comparisons of provider checksum metadata with the retained assessment, not fresh downloads or hash computations over provider file bytes. Current metadata for the other attached files: state_codes.csv 493,103 B; readme_data.md 13,708 B; CITATION.cff 4,917 B; license_and_attribution.md 5,008 B; release_manifest.csv 3,045 B; data_dictionary.csv 21,410 B.

The Mac mirror’s pinned derivative remains 684,135 B, SHA-256 c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf. This local hash is unchanged from the reviewed 790-cell table. No fresh live-page or complete source-file verification was performed.

## Existing maintenance process

Read NATURE-CONTEXT-SOIL-PROPOSAL.md §5, the organic-soil REGISTER entry and the Nature Context handover. They already require monthly metadata checks while the open 30 m release is pending, then quarterly, plus a check on an erratum. The proposal explicitly states that no automation was created. The handover puts the first monthly check around 25 December 2026; this is not overdue on 16 December.

Treat today’s early read as supplementary maintenance evidence. Preserve the existing cadence and its next planned check rather than silently starting a new interval. No automation inventory, new schedule, reminder or automated source adoption was requested or created. GPT has not edited the implementation records or their last-checked dates.

Each check should consider version identity, attached file inventory/checksums, release/erratum notes and actual 30 m access links. A new public file or changed checksum under the same version also deserves assessment; a version number alone is not a complete change detector. Do not infer usable public access from a reference to request-only data.

## If an actual replacement appears

1. Read the specific release’s methods, licence, coverage/masks, units, periods, uncertainty, state/no-data definitions and schema first. Return a bounded comparison and acquisition plan before large files. Do not assume the existing licence, annualisation or missingness rules carry forward.
2. After authorization for the necessary inputs, compare like-for-like global and 4° cell drainage/fire totals, mapped organic-soil area, incomplete source footprint, sparse inclusion and positive/zero/unknown states. Preserve the documented distinction between raster totals and publisher tables; existing small differences are not an exact numeric target for a new product. Check conservation and state transitions before rounding.
3. Measure transfer/disk size, runtime and peak memory during bounded processing, then derivative size and browser costs if a candidate derivative changes. Do not claim these costs are measured from catalogue metadata alone. Use streaming/windowed processing where supported.
4. Assess adoption into the existing 4° aggregate/display contract first. Native 30 m output does not require 30 m globe rendering. Any finer display is a separate scope, budget and approval decision. Keep v1.0.1 and its provenance until a reviewed exact replacement is approved.

No current data change has been found that warrants those numerical comparisons or processing work today.

## Forest correction housekeeping confirmed

Fresh GitHub main is f59bbfdfe4c62cfdbc52984eef2e0c9b2e6fdc32. The branches page contains 18 branches and no hub-forest-wording-rc. The mirror’s Worker now hashes to the approved 0.6.26 a9f1529e…b616; both filed post-release review artifacts hash-identically to GPT’s originals. Read the containment evidence and preserve-first sync log. Its 4,806/4,806 comparison and eleven preserved old-main copies remain Claude’s recorded checks; GPT did not rehash all 4,806 files. No further forest repair is requested.

Recommended relay: file this finding unchanged, add a concise research/STATUS and handover note with the actual check date and existing cadence, retain all pinned data and current display, then complete scoped cleanup and handover. No production action is approved by this note.
