# Mother Earth — Sun reference globe and Parker measurements

Spec rev 1 and initial data feasibility assessment, 25 November 2026. Prepared by GPT for Chad and Claude.

## Intent and sequence

Chad wants the Sun page to feel complete when rotating around the Sun and examining Parker Solar Probe's orbit. The current single Earth-facing HMI image with striped unseen regions does not fulfil that visual intent. Investigate a genuine observed all-longitude reference composite instead of copying the near-side photograph onto the back.

Mother Earth is Chad's personal control centre and foundation for building other things. Soil remains the active implementation/release stream. Chad explicitly selected Tides as next after soil is deployed and closed out. This Sun enhancement is a recorded scope for assessment and later sequencing, not permission to replace that priority or start a second implementation. Its asset assessment can inform Tides, but must not silently expand the Tides build. Claude implements; GPT independently reviews; Chad approves releases.

This document requests a proposal and records research. No merge, production upload, deployment, new spending, provider contact or collector/retention change is authorised.

## A. Sun globe specification

### A1. Two clearly distinct viewing modes

Proposed default, subject to asset validation: **Reference Sun — observed composite**, a rotatable, dated all-longitude map using genuine observations. Always show: **Reference composite — not the Sun now**. Name the instrument(s), wavelength, dates/time span and false-colour processing. If observations from different dates were stitched together, say so beside the scene.

Retain the existing **Recent Earth-facing image** as a separate mode, with unchanged freshness checks, observed-image mapping and unseen-region treatment. Do not fill its back using the reference while implying the result is recent. Preserve its accurate timestamp wording: the current HMI file does not establish an exact observation time.

Use mode-appropriate controls. “Earth-facing side” on an archived reference must refer to the reference epoch or be relabelled to a neutral reference view; it must not imply current orientation. Reset must restore a documented camera/mode state. Do not reset the Parker timeline or alter its trajectory merely because the image mode changes.

### A2. Asset feasibility is the first gate

NASA's 2011 STEREO observations demonstrate real 360-degree longitudinal coverage, but NASA explicitly notes minor polar gaps. Its imagery is extreme ultraviolet, unlike the current visible-light HMI photo. The cited far-side picture is not itself a validated equirectangular full-sphere texture. Do not take a disc screenshot and wrap it around a sphere.

Locate a source-published global map or documented mapping inputs. Record actual file, instrument/channel, projection, latitude/longitude convention, coverage mask, epoch/time span, processing, resolution, size, hash, attribution and reuse terms. Check seams, poles, orientation and missing regions before recommending it. A rotation-built synoptic composite is another candidate, but its different longitudes represent different observation times; magnetic-field maps are not ordinary surface photographs.

Preserve real gaps explicitly; do not invent polar pixels or claim complete surface observation where only longitudes are covered. Do not mirror/repeat near-side imagery, blend incompatible channels as if one observation, or generate surface detail. If no suitable genuine map is available, return that finding with concrete alternatives for Chad; do not quietly substitute an illustration.

Prefer a pinned, reproducible reference asset independent of the hourly collector. Review archival rights and retention rules explicitly; current live-serving rights do not automatically establish archival permission. A reference remains available as a reference regardless of the recent-mode three-hour expiry. Conversely, never revive an expired recent image by relabelling it a reference automatically.

### A3. Parker context

Retain the existing Parker orbit/position view and its distinction between historical examples and current-time source trajectories. The reference Sun is visual context; its image date is not the trajectory date. Put a short mismatch label wherever both can be read as a synchronized scene.

The Sun globe and orbit diagram currently use separate scales. Preserve or clearly replace that scale explanation. Propose a shared scene only as an explicit, separately measured change; do not imply it exists already. Existing Parker calculations, zoom behaviour, source validity and freshness rules must remain intact.

### A4. Acceptance

Show reference rotation through all longitudes, truthful polar/gap rendering, correct orientation, the seam, mode switching, the recent-mode expired/unavailable path, reference failure and plain-body fallback. Test keyboard controls, visible focus, reduced motion, phone-width layout, real-device checks where needed and no-WebGL behaviour. Preserve explanatory content when imagery fails. Record actual asset requests and paused rendering cost. No extra live feed/cron is assumed.

Sources/REGISTER must distinguish reference imagery, recent imagery and calculated orbit positions. GPT reviews the asset/mapping proposal and branch preview; Chad judges appearance and approves release.

## B. Parker science measurements — initial feasibility

**Yes: public released science products exist.** This screen verified official instrument descriptions, data portals and product metadata; it did not download or validate numerical science samples.

| Instrument | What it measures | Potential Mother Earth use |
|---|---|---|
| FIELDS | Electric/magnetic fields and waves near Parker | First slice: magnetic-field strength time series; later vector/wave views only with product-specific interpretation |
| SWEAP | Solar-wind electron, proton and helium-ion properties | First slice: proton flow speed and density; radial proton temperature if accurately labelled |
| IS☉IS | Energetic particles | Later species/energy-specific flux view; do not collapse to a generic radiation danger score |
| WISPR | Remote images of corona and solar-wind structures | Optional dated encounter still/movie with processing label; not a 360 surface texture or a local plasma measurement |

A promising starter is **PSP_COHO1HR_MERGED_MAG_PLASMA**, DOI **10.48322/19ed-kz70**, a published hourly magnetic-field/plasma/ephemeris product. Metadata identifies FIELDS and SPC/SWEAP inputs and documents good-quality fitted plasma inputs. Its data access is marked Open/CC0, with provider/PI acknowledgements. Confirm exact variables, units, fill values, time-bin semantics and source notes from the fetched product before implementation. Metadata licence and actual product rights should be recorded distinctly.

Availability differs by product. CDAWeb's September 2026 notice reports PSP products extended into June 2026 depending on dataset. COHOWeb's table inspected on 25 November instead lists magnetic-field coverage through 30 April 2026 and plasma through 30 May 2026. These are different scope/availability statements, not evidence that every series reaches June. Neither establishes the last valid sample or uninterrupted coverage. WISPR's data page lists encounters through 27, 6–17 March 2026. This is delayed science data, not a live dashboard of Parker's present environment.

### B1. Proposed first slice, after data assessment

Add **What Parker measured — released observations**, with a bounded, source-checked historical encounter and a shared time cursor for magnetic-field strength, proton speed and density. Temperature is optional after verifying its exact definition. Retain gaps; never convert fill values to zero or draw connecting lines across long missing intervals without explicit treatment.

Display observation/bin UTC, bin duration/averaging, unit, data product/version, quality status and source. A proton temperature is a particle-distribution property at Parker, not the Sun's photospheric temperature, spacecraft temperature or a single temperature for the whole corona. Radial temperature and scalar/isotropic temperature must not be conflated. Likewise, radial flow velocity is not automatically scalar flow speed, and the mean of field magnitude is not necessarily the magnitude of a mean vector.

Align the historical position marker to the observation epoch using documented time/frame conversion and appropriate ephemeris. Do not attach old measurements to the existing current-time marker. If the selected observation lies outside the checked trajectory interval, show a clear unavailable position instead of extrapolating. An image/movie and numeric series may be synchronized only if their observation times and frame/exposure conventions are verified. Do not infer a solar-surface source, Earth-arrival time, storm forecast or global field from local samples.

### B2. Claude's data-assessment deliverable

Retrieve a small real interval, inspect documentation and quality/fill metadata, reproduce a published source plot/readout where feasible, and measure bytes/processing cost. Compare source hourly products with higher-cadence data only if necessary; avoid needless bulk downloads. Prefer published calibrated/reduced products over inventing a reduction pipeline. Inspect per-variable availability and the chosen encounter before choosing the demonstration period; do not assume the existing December 2024 orbit example has every requested measurement.

Recommend exact first variables, date range, plotted semantics, gaps, provenance, rights, storage and update approach. Propose archived pinned data first rather than adding a polling collector. Later release checks for new archive versions can be proposed but are not a scheduled automation. IS☉IS and WISPR are optional later increments, not dependencies for the first numerical view.

The public portals opened without sign-in. No account is presently needed for the proposed data sources; the IS☉IS site separates public data from its optional access-request visualization toolkit and internal logins. Do not request membership for public data. Direct HAPI/API and CDF-directory opens failed through the research tool, so sample retrieval remains an explicit feasibility check, not a proven working ingest.

## Primary source record

Read on 25 November 2026 unless noted:

- NASA STEREO historic full-longitude imagery, polar gaps and EUV channels: https://science.nasa.gov/earth/earth-observatory/far-side-of-the-sun-49316/
- NSO explanation of synoptic composites: https://nso.edu/data/nisp-data/synoptic-maps/
- NASA Parker instrument descriptions: https://science.nasa.gov/mission/parker-solar-probe/parker-solar-probe-instruments/
- CDAWeb current release notices: https://cdaweb.gsfc.nasa.gov/
- Hourly product metadata, DOI, access and variable definitions: https://spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H
- COHOWeb methods and product-specific time coverage: https://omniweb.gsfc.nasa.gov/coho/html/cw_data.html
- WISPR released products/processing: https://wispr.nrl.navy.mil/wisprdata/
- IS☉IS public host: https://spp-isois.sr.unh.edu/

WISPR browse PNGs/movies are appropriate for viewing; its documentation says not to use those browse products for quantitative science. Quantitative work needs the appropriate documented science product. Do not process a bright movie feature into a numerical emission or speed claim without a separate validated method.

## Requested next proposal

Return a concise asset assessment for A and a separate small-data assessment for B, listing knowns, unresolved choices, file changes and measured costs. Keep Tides' priority intact. No need to re-approve Chad's standing principle that clearly dated model/reference data may be used with limitations and sources; individual imagery choices and implementations still need review.
