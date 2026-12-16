# GloTEC spec intake review — 16 December 2026

Decision: PASS for the direction; revise the handover before sending it as a current assessment instruction. This is a spec intake review, not approval of a source file, scientific validation, implementation or production.

Input: Pasted markdown(5).md, Library libfile_d78fbcfe70ac819192e57851255863c4, GloTEC implementation handover Rev 1 dated 1 December 2026; full 849-line attachment read.

## Findings

The proposed modelled vertical-TEC layer and accompanying observation-support view fit Mother Earth's control-centre purpose. The source-to-readout checks, fixed scales, missing-versus-zero distinction, time separation and staged delivery are sound requirements. The existing SIGNALS ionosphere feature is one permitted GR13L ionogram; GloTEC is a separate follow-up, not an unfinished requirement of the closed programme. GIRO/SANSA permissions must not be treated as covering NOAA products or extended by this work.

NOAA's GloTEC documentation confirms a data-assimilative model using ground GNSS and radio-occultation input, an IRI-2016 background, default 2.5-degree latitude by 5-degree longitude horizontal grid, and NetCDF TEC and quality_flag variables. The quality flag is a ceiling-rounded mean number of F-region observations per vertical profile, capped at five. It is neither a count of nearby instruments nor a calibrated accuracy/confidence scale. Actual file attributes, integration extent, registration, variable units and values still require inspection. NOAA documents anomaly relative to a 30-day median, but this review does not establish its numerical encoding.

## Required handover updates

1. Date and scope: retain Rev 1 as historical input, then issue a dated assessment-only brief. SIGNALS remains closed; C1 public gates and Unified Workspace pause remain intact. No production permission is conveyed by the old document's authorised-next-step language.
2. Access: mark 1 December failures historical. Discover and test current ordinary access first. Do not assume the VPN is available, enabled or required; if a user-operated VPN step is necessary, explain the observed failure and ask then. No access-control changes or alternate-endpoint evasion.
3. Assessment bound: discover metadata and exact sizes, then obtain at most one minimal time-consistent TEC/support set; a second adjacent timestamp only for a stated need. Return an assessment for GPT review and Chad's choice. Substantial transfers require a size proposal before acquisition.
4. Later stages: no UI, replay, anomaly, recurring job or production settings changes in the first task. Future stages require a named go; acceptance of the initial assessment is not blanket implementation authority. A production-route test must be separate from Mac/VPN success. Propose any infrastructure needed for that test rather than deploying it under assessment authority.
5. Meaning: keep TEC separate from ionogram frequency/virtual-height and magnetic field quantities. Do not derive local outage forecasts, a 3D field, confidence percentages or cause attribution from the displayed TEC/support products. Preserve source flag semantics, including rounding and capping.
6. First deliverable: distinguish confirmed metadata and tested routes from unresolved questions. Do not require a first acknowledgement to claim findings that need sample decoding.

Recommended first deliverable: bounded assessment/proposal with source identities, rights/access findings, hashes and bytes of any sample, decoded TEC/support metadata and representative values, grid/time/missingness checks, current source cadence evidence, actual access by environment, measured conversion/payload costs, unresolved items and a separately scoped proposal for one dated preview. No UI or collector build yet.

## Independent checks and limits

Read the full attachment and local governing reviewer preferences/workflow; searched current SIGNALS master spec, completion plan, checklist, REGISTER and programme handover for GloTEC/ionosphere scope. No GloTEC item was found in the searched current programme records. Existing ionogram scope remains separate.

Opened NOAA SWPC GloTEC and TEC explanations and NCEI TEC archive documentation via web retrieval on 16 December 2026. A search-engine result exposed an indexed output listing with geojson_2d_urt/, netcdf_2d_urt/ and a JSON index, but direct directory retrieval failed through this web tool. Indexed metadata is not proof of a successful live fetch. NCEI's documentation currently carries a cloud-migration access-delay notice; that is relevant context, not a diagnosis of the SWPC failure. NWS disclaimer retrieval also failed, so current reuse terms and selected-file notices remain unresolved here.

No numerical files downloaded or decoded. No new browser/VPN, Worker/container source access, collection reliability or performance test. No account creation, contact, automation, code/repository change, merge or deployment. This review cannot establish sample sizes, source cadence, current product version, file-specific rights or live collection feasibility.

Primary references checked:
- https://www.spaceweather.gov/products/glotec
- https://www.spaceweather.gov/phenomena/total-electron-content
- https://www.ncei.noaa.gov/products/space-weather/ionospheric-program/total-electron-content
- https://services.swpc.noaa.gov/products/glotec/ (direct retrieval failed; indexed listing only)
- https://www.weather.gov/disclaimer (retrieval failed)
