# Mother Earth — Atlantic Sargassum

Revision 3 · 22 December 2026 · SPEC-016 / ME-047

**Queued capability assessment, not selected for implementation.** This incorporates the final browser access report into project revision 2; retain both earlier versions as evidence. Documentation, reported browser previews, saved bytes and scientific validation are separate states. The access report is attributed evidence from a different GPT session, not a repetition of those browser tests here.

## 1. Question and site home

Where does a selected satellite product indicate floating algae, and where does a separate coastal product assess potential Sargassum accumulation, at their stated dates?

Use **Earth now → Optional layers → Sargassum**, beside existing ocean context. “Oceans” is a subject grouping, not an existing top-level tab or a reason to redesign navigation. Use the existing globe, layer controls, key, inspector and Sources & Details. Historical regional charts belong in this subject's expanded details. No new page, globe, graph infrastructure or Unified Workspace dependency is assumed.

Mother Earth is Chad's personal control centre and foundation for building other things, currently accessible during development. Floating Sargassum is habitat as well as a potential coastal accumulation problem; do not label the entire subject pollution or hazard.

## 2. Existing work to reuse

The current Earth page already has an off-by-default layer group, Ocean Heat's dated raster/readout pattern, drifting buoys, dated microplastic samples, source details and selected-location inspection. Ocean Heat also demonstrates pinned delivery and cancellation of a late load after switch-off. These are implementation patterns, not a generic Sargassum renderer or a new route already available for use.

No Sargassum implementation or existing queue entry was found in the bounded code/record search. Ocean temperature, wind, plastic samples and planned coral heat stress do not deliver algae detection, wet biomass or inundation risk. Keep their existing meanings and source clocks.

## 3. Smallest useful first proposal

Assess two independent increments within this one item:

1. **Coastal assessment:** one NOAA SIR date, source-supported coastal segments and categorical legend.
2. **Offshore index:** one small numerical NOAA/AOML AFAI subset and, if useful and feasible, a bounded regional display derived from that same verified product.

A dated proof may show both after source validation. Failure of one does not automatically block the other: return a narrower proposal to Chad. Do not require Copernicus authentication, historical charts, high-resolution imagery, playback or a collector before this first proof can be reviewed.

Preserve the broader goals as later increments: regional monthly biomass history; compatible same-month comparisons; selected high-resolution cases; then purposeful updating and playback. A useful maintained current view remains the longer-term aim, with its collection scope decided separately.

## 4. Candidate source register

### A. NOAA Sargassum Inundation Risk

[SIR service](https://cwcgom.aoml.noaa.gov/SIR/) identifies v1.5 as an experimental daily assessment, explicitly not a forecast. Its legend includes low, warning, medium, high and insufficient data. The current page publishes CC0-1.0 reuse terms, requests attribution, separates modified data from NOAA originals and reserves logo/trademark rights. It describes USF algae inputs, so SIR and the offshore view must not be presented as independent confirmation.

On 22 December the page's latest report was dated 20 December 2026. Report date is not automatically an acquisition instant or the full input interval. The submitted brief reports a 1,546,611 B KMZ, 12,519,173 B expanded KML, 10,706 features and 560,548 coordinate tuples for that date. Those are **attributed prior measurements**, not independently reproduced in this review.

On a later assessment go, recover that acquisition and its receipts/hashes if available; otherwise retrieve only the justified sample. Verify risk-code and style mappings against documentation and displayed report, date fields, missing/omitted segments, actual footprint, duplicates and geometry. Do not infer a missing coastline's state or an ordinal code's meaning. Retain the applicable rights notice; extract reviewed data, not embedded logos or arbitrary remote resources.

### B. NOAA/AOML AFAI

Exact candidates: `noaa_aoml_atlantic_oceanwatch_AFAI_1D` and `noaa_aoml_atlantic_oceanwatch_AFAI_7D`.

[Daily metadata](https://cwcgom.aoml.noaa.gov/erddap/info/noaa_aoml_atlantic_oceanwatch_AFAI_1D/index.html) and [seven-day metadata](https://cwcgom.aoml.noaa.gov/erddap/info/noaa_aoml_atlantic_oceanwatch_AFAI_7D/index.html) describe a reflectance-based floating-algae index over 98°W–38°W, 0°–38°N, approximately 0.015° spacing. AFAI can respond to other surface organisms/material and is affected by clouds, aerosols and glint. Metadata permits free use/redistribution with stated limitations, including unsuitability for legal use. This review obtained metadata, not numerical data.

The seven-day title says cumulative, while `temporal_extent` is 86,400 seconds; `time` is a reference time. Resolve compositing, window bounds, observation support and quality interpretation before publishing an interval or playback. Advertised archive endpoints do not establish continuity. Inspect native scale, units and masks; NaN is advertised as fill, while negative index values exist. Neither zero nor a negative index establishes algae-free water. Do not use display colour limits as physical thresholds or assume every contaminated retrieval becomes fill.

Prefer one of these routes for the initial offshore assessment; selecting both is unnecessary unless it answers a specific comparison question. The supplied CSV test remains prior reported evidence until the actual response and request are recovered or reproduced.

### C. USF historical biomass

[Version 1](https://digitalcommonsdata.usf.edu/datasets/zcyd5wvncc/1), DOI [10.17632/zcyd5wvncc.1](https://doi.org/10.17632/zcyd5wvncc.1), published 5 August 2025, describes model-derived monthly regional wet biomass for March 2000–February 2024 under CC BY 4.0.

The 22 December final access report records signed-in Chrome previews of `READ ME.docx` and `Sargassum_biomass_subregions.xlsx`, both displaying CC BY 4.0. The workbook preview showed NSS, SSS, GSR, ACR, GASB and NW_GoM, dates and million metric tons. This resolves the earlier uninspected-inventory/preview state and supports a regional chart proposal. The displayed deposit is a workbook and README, not an established gridded archive. Keep NW_GoM distinct from the whole Gulf.

The report's provider-displayed SHA256 values are not locally computed verification. The bulk ZIP attempt failed with `ERR_BLOCKED_BY_CLIENT`; mandatory registration remains unproved because no logged-out control was run. Actual originals, full workbook validation, uncertainty and precise region geometry remain open. No matching originals were found in this review's bounded Downloads/filename search. Recover them or obtain a justified sample only on a later assessment go.

The separate SaWS bulletin [reuse notice](https://optics.marine.usf.edu/projects/SaWS.html) still applies to bulletins; the repository licence is not a blanket grant. Keep bulletins optional, and do not compare changing screenshot colour stretches as a consistent numerical series.

### D. Copernicus Marine alternative or later extension

[MULTIOBS_GLO_BGC_SURFACE_NRT_015_016](https://data.marine.copernicus.eu/product/MULTIOBS_GLO_BGC_SURFACE_NRT_015_016/description), DOI [10.48670/mds-00363](https://doi.org/10.48670/mds-00363), contains different regional, sensor and temporal products. “GLO” does not establish worldwide observations.

The final access report records the full English [service licence](https://marine.copernicus.eu/user-corner/service-commitments-and-licence) read in Chrome. It permits derivatives and redistribution under credit, DOI and traceability conditions. Resolve the old general-licence-unreadable item. Retain the actual current notice when admitting selected data; product/upstream conditions still require checking. The browser download form required sign-in and unlocked after Chad signed in. That is a route-specific observed login requirement, not proof about every access route or unattended Toolbox operation. Chad handled the accounts himself.

Reported configured sample: `cmems_obs-mob_glo_bgc_nrt_mr_multi_P7D-m`, UI version `202611`, reference date 21 December 2026, longitude −61 to −60, latitude 10 to 11, variables `nfai` and `flag_nfai`. The form estimated 80.81 kB and the generated automation command was not executed. The version's displayed 1 October–21 December range is not the whole archive. Newer service listings included VIIRS and versioned endpoints; reconcile current catalogue/notifications with older manual leads before selecting a series.

**Local retention update, this review:** a matching-named download was found and moved into the dated private intake folder. Actual length **92,295 B**, SHA256 `75b5f19c42c18bb0c7cf9356e1f8465f61eebe1b843325e1ac7bcd80de051f55`. It has an HDF5 signature. No parser was available in the existing environment; full NetCDF structure, variables, coordinates, flags, time support and numerical contents have not been validated. Its name and timing do not independently bind it to every selected UI parameter. The estimate-versus-file-size difference alone proves neither failure nor corruption. Preserve it as a candidate original, not an admitted dataset or browser-ready asset.

Other prior leads remain conditional: `cmems_obs-mob_glo_bgc_nrt_mr_olci_P1D-i`, `cmems_obs-mob_car_bgc_nrt_hr_msi_P1D-i` and `cmems_obs-mob_nbs_bgc_nrt_hr_msi_P1D-i`. Current exact versions, manual/QUID, time bounds/compositing, masks, source transitions, rights and automation remain open. Earlier MODIS-freeze/interruption notes need current verification. Copernicus and historical charts remain optional; the narrow NOAA proof is unchanged.

### E. Later context

NASA SVS historical media, PACE-derived products, permitted USF outlooks and appropriately licensed coastal reports remain options. A mission data portal is not an operational Sargassum feed. Verify each actual asset/product and rights before reuse; no outreach is necessary merely to retain these options.

## 5. Meaning and interaction contract

Keep spectral index, estimated surface fraction, estimated wet biomass, coastal risk and field observations distinct. Never share a numerical legend or imply a conversion without a validated product-specific method. Label the offshore mode **Floating-algae index** and the SIR mode **Experimental coastal assessment — not a forecast**. Choose evidence badges from what is processed, not merely the fact that satellites were involved.

The layer starts off. Loading occurs only after an explicit action; switching modes requests only the selected product. Keep the camera and selected location unless Chad explicitly chooses a view change. Switch values, legend, footprint and timestamps atomically. A late response cannot replace a newer selection or draw after switch-off. Unavailable modes must not pretend to load a different source.

Show a short quantity/interpretation line and source date beside the map; put extended methods in existing disclosure controls. Inspector values describe the displayed cell or coastal segment and its actual support, not a beach forecast or a point measurement. Opening Everything here alone must not enable the layer. Propose and review the exact segment-to-selection rule before integrating risk into that listing.

Use separate map treatments for outside product extent, missing/insufficient observations and a usable value/category. Do not fabricate a distinction the source cannot supply. No algae detection does not prove an empty ocean; no assessed segment does not mean a safe beach. Keep risk categories distinguishable without colour alone.

## 6. Processing and delivery proposal

Decode outside the hub for a first dated proof. Retain immutable raw inputs privately with request, status, retrieval time, length, hash, version and rights evidence; retain a reproducible transformation and output hashes. Identify source time, represented interval and retrieval time separately.

For coastal data, preserve category transitions, source dates and stable segment identity. Measure simplification displacement and check representative islands/coastlines; do not expand a risk segment into an invented inland hazard zone or average category codes. For rasters, validate orientation, native/display resolution, masks, sampling and any aggregation against source values. Do not convert AFAI to biomass or infer species solely from a chosen threshold.

Measure compressed transfer, expanded memory, decode work, browser draw/inspection cost and derived storage from the real samples. Propose explicit bytes, requests and retention budgets before a preview. Reuse existing immutable-delivery patterns where suitable, without assuming a new Worker route or hub change. Avoid upstream requests on every globe visit; determine fixed asset versus mediated delivery in the proposal. No recurring job is selected.

If updating is later chosen, define successful publication ordering, same-date revisions, older-frame rejection, missed updates, rate limits and recovery. Set product-specific current/stale/expired thresholds from measured lag and useful validity; recheck on resume. Retain original timestamps and remove expired overlays according to the reviewed rule. A fixed historical chart remains historical rather than becoming stale as a failed live feed.

## 7. History and explanation

For later comparisons, keep product, method, region and temporal support compatible. Gaps stay gaps. Do not splice sensors or releases into an apparent trend without a reviewed compatibility treatment. Monthly standing biomass must not be added into annual production. A rolling seven-day composite is not an independent new observation each day, and playback must not imply tracked mat motion.

Show offshore habitat and coastal impacts with scope appropriate to the evidence. [EPA's drivers overview](https://www.epa.gov/habs/origin-and-drivers-great-atlantic-sargassum-belt-gasb) and [Jung et al.](https://doi.org/10.1038/s41561-025-01812-2) support discussion of interacting processes and the study's equatorial-phosphorus/N₂-fixation result. Attribute that research claim rather than treating one explanation as settled for every region or date. Wind, temperature and current overlays do not establish causation. Do not derive exposure, health risk, cleanup cost, animal outcomes or economic damage from offshore index/biomass.

## 8. Deliverable, checks and authority

On Chad's later assessment go, return documentation and the smallest justified sample evidence, exact source selection, access/rights register, measured costs, proposed affected files and budgets, failure rules and annotated desktop/narrow-screen sketch. A narrower product, link-out, defer or no-go is valid.

The future preview must check:

- Source-value/category agreement, masks, omitted geometry and low/zero/negative/unknown interpretation.
- Dated imagery versus actual represented intervals; same-date revised bodies and archive gaps.
- Coastline simplification/category boundaries and source-supported segment inspection.
- Off/no-request behaviour, cancellation, rapid switching, corruption and unavailable sources.
- Expiry/resume and rollback if an updating capability is later included.
- Key/layer counts, camera preservation, keyboard/focus, narrow screens and reduced motion.
- Historical units/regions/method continuity if a chart is included.
- Explicit evidence for each rights/credit claim and truthful browser/device test limits.

Then HOLD for GPT's assessment review and Chad's decision. No further sample acquisition, feature implementation, bulk download, new account, provider contact, schedule, spending, merge, repository upload or deployment is selected by this refresh. Any later implementation has its own reviewed branch and Chad's exact-candidate production approval.

## 9. Access evidence and retention

Source report: `../records/MOTHER-EARTH-MARS-SARGASSUM-ACCESS-REPORT-2026-12-22.md`. The access-reconciled source draft is retained unchanged beside it and its preserved revision 2 suffix was byte-compared with the project original.

Record the tested route as **accessible through Chrome with the Netherlands VPN enabled, as reported by Chad/the access session**. No controlled VPN-off comparison was run; browser tooling and authentication also changed. Do not claim a VPN is required or caused success. Do not disable browser protection to retry a transfer. General licence, signed-in preview, initiated transfer, retained file, parsed data and validated scientific output remain separate statuses.

Permanent local source root: `/Users/chadobie/Documents/ChatGPT/Mother Earth/source-intake/2026-12-22-mars-hcl-sargassum/`. See its README and manifest; raw files and the private intake archive stay out of public Git/site assets. This is custody of research inputs, not implementation.
