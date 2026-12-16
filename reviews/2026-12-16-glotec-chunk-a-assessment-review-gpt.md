# GloTEC Chunk A — independent GPT review

16 December 2026. **Numerical findings PASS; assessment/proposal REVISE R1–R3 before Chunk B.** These are focused interpretation and wording corrections. No further source download, provider contact or Worker deployment is needed to address them. This review authorises no later chunk or production action.

## Exact scope and identity

- Branch `glotec-assessment`, reviewed head `0826877ac40d60bb6bd79a8bf72418b725908c98`; parent and current main `1476930533ab9d184ce5305bb32e53b0445a736d`, independently checked through GitHub's signed-in browser.
- Read the packet's POINTER first, the full assessment, checker, recorded output and private sample headers/hash/retrieval records. Reused the previously read original Rev 1 and intake review as governing context.
- Assessment: 23,264 B, SHA256 `61a50fa2828445d978a66146cd259512d22eda9be166f70f3a1c3960144537be`.
- Checker: 5,650 B, SHA256 `dfb36dedadd17d197585aacb00ad79b72dfea2ac277ed43c6f3251dc88445b76`.
- Both hashes match the exact commit's raw text obtained through browser navigation. The implementation mirror remains a main mirror, so its absence of these branch-only files is expected, not a missing packet.
- GitHub shows five changed paths: STATUS, assessment, checker and the two filed GPT inputs. No production file is among them. No merge/deploy performed by GPT.

## What independently passes

Both supplied source files match the recorded bytes and local SHA256s:

| File | Bytes | SHA256 |
| --- | ---: | --- |
| GloTEC_TEC_2026_12_15.nc | 15,010,516 | `5e7dc60ea63a2b8955e27634ad773e25a42776b9e10b908a52713faf8cb4434d` |
| glotec_icao_20261215T120500Z.geojson | 2,504,794 | `2f66bdeea43a178df5e19d7582f5aa65ff03db032d80c3d5bfb5e29089b60527` |

The preserved response headers give HTTP 200, matching lengths, Last-Modified and etags. These are historical response evidence supplied with the sample; GPT did not freshly download either numerical file. The checksums are local integrity identities, not publisher signatures.

I reran Claude's checker in an isolated temporary Python environment. All deterministic JSON fields match his recorded output exactly; decode timing differs, as expected (his 0.066 s, this run 0.017 s). These timings describe their own runtimes, not Worker or browser performance.

A separately written read-only check confirms:

- NetCDF4, unlimited time dimension, 144 ten-minute timestamps, 72 × 72 positions, the stated coordinates, variables, units, absence of explicit fill/scale/range attributes and no compression filters.
- Exactly 5,184 unique GeoJSON Point coordinates at 12:05 UTC, a complete one-to-one match to NetCDF frame 72, not merely 5,184 successful lookups that could conceal duplicate points.
- All five fields agree across representations within float32 rounding; support integers agree exactly. Largest relative difference is approximately 5.93e-8, in anomaly. This is conversion agreement, not independent scientific accuracy.
- TEC range 0.567277–61.743969 TECU over this day, no NaN/inf/masked TEC, stated support counts and zero-support cell shares, and the five coincident NmF2/hmF2 NaNs.
- The Cape Town display-bin grid point (-33.75°, 17.5°) has 28.678398 TECU and flag 0 at 12:05 UTC. Boundary/polar reference points were also extracted.
- The proposed quantisation can represent this pinned frame without overflow. A reviewer-only compression/decompression and byte decoding round trip gives 15,552 raw B, 9,659 zlib B, identical flags and maximum TEC error 0.004999161 TECU. It is not a shipped asset or a measurement of total first-open cost.
- Five meaningful fault controls reject duplicate coordinates, a missing point, a wrong timestamp, NaN TEC and incorrect support. These controls exercise GPT's independent comparison; they are not claimed as tests of Claude's future builder or UI.

NOAA documentation supports the model-based classification, observation-count-derived support and broad grid spacing. I independently read the current NWS disclaimer in the browser: the general public-domain rule is qualified by exceptions and third-party content; attribution, no endorsement and clear identification of Mother Earth processing remain appropriate. No product-specific exception was found in the material inspected. This does not require treating GNSS input-provider data as separately acquired or importing their raw-data permissions into this derived NOAA output.

## Required focused revisions

### R1 — distinguish source grid points from display bins

Locations: §6.2 and B4/B7 (also §1's description of cells if applied to this source).

The half-step offsets establish a convenient midpoint partition, but do not establish whether NOAA values are area averages or representative cell quantities. The GeoJSON explicitly stores Points; neither file provides cell bounds or cell_methods. The assessment acknowledges the inference, then B4 describes a column above each cell and B7 calls the proposed bounds source-cell bounds. That loses the qualification in the product wording.

Use the source grid point as the scientific location. If rectangles are drawn, explicitly describe them as Mother Earth's midpoint/nearest-grid-point display bins; do not imply area means or NOAA-specified cell footprints. Proposed text:

> Estimated vertical TEC at NOAA grid points (2.5° latitude × 5° longitude). Each coloured bin displays its grid-point value; it is not an area average.

Readout: source coordinate plus **derived display-bin bounds**, with a documented seam, pole and boundary-picking rule. A suitable processing note is “No numerical interpolation; each display bin uses one source grid-point value.” If later authoritative metadata establishes actual cell semantics, revise with that evidence. No provider enquiry is required for this qualified preview.

### R2 — scope missingness to this sample and require validation before packing

Locations: §6.3 and B2/B6/B9.

The finite TEC result is established for the inspected day. It does not establish that missing/invalid TEC can arise only from Mother Earth failures. Lack of explicit fill attributes does not make all future numbers valid. Preserve the distinction between finite zero, source missing/nonfinite values and a failed load.

Replace the generalisation with “All TEC values in the inspected day are finite and positive; missingness in other files is not established.” For this one-frame preview, require the builder and loader to reject an invalid or incomplete frame atomically before integer casting/rendering, with a clear unavailable state. Check source masks/nonfinite values, intended value limits, support integer range, shape/time/coordinate correspondence and byte layout. Do not silently cast NaN, sentinel values, negative TEC or overflow into uint16, or turn missing support into zero.

Define little-endian TEC ordering, support ordering, quantisation/rounding, uncompressed length and actual compression format in the manifest/builder contract. The 9,659 B number is zlib for a payload, not automatically a served browser asset or total feature budget. Browser decoder compatibility and first-open/rendering costs remain for the preview. No new source sample is needed.

Keep flag-zero wording about absent reported F-region support and reliance on the model. Do not strengthen it into a claim that the whole column is exclusively unmodified IRI or unaffected by earlier/nearby assimilation; NOAA describes relaxation toward its background. Unknown support stays distinct.

### R3 — distinguish Last-Modified lag, first availability and stable identity

Locations: §4, §7 Q5/Q6 and any corresponding summary.

Last-Modified minus valid time measures timestamp lag, not the moment an object first became accessible. The two reported differences are 18 min 48 s and 19 min 7 s. Record those as **Last-Modified lags**, with the latest discovered valid-time age separately labelled. First-availability/end-to-end latency has not been measured.

Likewise, describe next-day daily-file Last-Modified times as observations of those files, not proof of their first posting time. A completed day is a useful pinned snapshot, but is not proven immutable; “only complete days have a stable identity” conflicts with open Q6. Pin the exact bytes/hash and retain the possibility of later revisions. Etags and Last-Modified are useful metadata; neither replaces the content hash or proves a software/product release version.

## Additional source finding: vertical TEC can be labelled with evidence

NOAA/NWS Service Change Notice 25-04 (15 January 2025) explicitly states that GloTEC's estimated electron density is vertically integrated to produce regional and global TEC. It also documents ten-minute daily-NetCDF appends and GeoJSON cadence. Add it to §3/Q1; the direction of integration is no longer unsupported solely because the sampled attributes omit “vertical.” The notice does **not** establish integration limits or exact assimilation-window time semantics; retain those as unresolved and do not invent them.

Official notice: https://www.weather.gov/media/notification/pdf_2025/scn25-04_glotec_ionosphere_model_t2o.pdf

Its linked product-description resource could not be retrieved through GPT's web tool. No contact or additional numerical acquisition was attempted.

## View on A3 and B1–B9

**A3:** leave deferred while preparing a dated static preview. It is not a prerequisite for that preview. If Chad later selects a production-route experiment, prefer a separately reviewed disposable Worker over modifying the live hub for a probe. Specify one bounded invocation, allowed URLs, request/body limits, timeouts, response validation, access guarding and cleanup in that exact proposal. A public endpoint that can be triggered repeatedly is not bounded merely because it has no cron. Measure Worker CPU through actual platform evidence, separately from wall time; a timer inside JavaScript does not establish CPU usage. A one-off success cannot establish scheduled reliability. No deployment is authorised by this review.

**B1/B2:** the dated sample and static delivery direction are reasonable after R1–R3. Keep source samples private by default; do not commit the 17.5 MB originals merely because reuse appears permitted. Pin source identities and provide reproducible build instructions/dependencies.

**B3:** placement remains Chad's choice. Reusing the Earth globe with conspicuous historical time and a SIGNALS explanation is consistent with the direction; SIGNALS-only is also viable. Do not implement both as an unselected expansion or revive Unified Workspace.

**B4/B5/B7:** model classification, TECU, support at every readout, source/retrieval time separation and no outage framing are sound, subject to R1/R2. Keep the time tag as NOAA's model time; do not invent a ten-minute averaging interval. Support categories are a rounded/capped count summary, not accuracy, percentages or nearby-instrument counts. Grid-cell shares must remain cell shares, not global area percentages.

**B6:** 0–70 TECU is reasonable for the selected historical frame/day, with explicit above-scale handling; it is not a validated universal range. Actual palette thresholds, zero treatment and final byte/performance budgets must be explicit in the preview proposal/candidate. No permission is inferred to adjust future scales per frame.

**B9:** retain the focused tests; add the R1 boundary/picking contract and R2 invalid-value/packing controls. Desktop-only evidence must remain labelled; phone, Safari, touch, screen-reader and performance checks cannot be claimed from the numerical assessment.

Anomaly, replay, Kp context and live collection remain later decisions. SIGNALS closure, the separate SANSA/GIRO image permission, C1 gates and the Workspace pause are preserved. Q3/Q4/Q6 and the actual collection route remain appropriately unresolved.

## Review limits and next return

Independent access/identity checks: local sample reads/hashes, Python decoding and round trip; browser GitHub head/parent/change list/raw-text hashes; official documentation web reads and browser NWS-terms read. Claude's original network-environment tests, inventory counts, first acquisitions and browser download timings are evidence reported in his assessment, not tests repeated by GPT. No fresh numerical downloads, Worker route, production settings readback, full Git clone, UI, platform smoke, sustained latency or operating-cost measurements were performed.

Return a focused assessment revision addressing R1–R3 and adding the vertical-integration notice. Reuse the unchanged sample and numerical evidence; no broad tests, new data or build required. GPT can then recheck that revision before Chad selects Chunk B and its placement. GPT's review is not Chad's build go or production Approve line.

Evidence ZIP contains reviewer checks/outputs, input identity hashes, environment versions and this review; it excludes the private source data and response-header bodies. Scientific source references additionally checked: https://www.spaceweather.gov/products/glotec ; https://www.weather.gov/disclaimer ; https://www.ncei.noaa.gov/products/space-weather/ionospheric-program/total-electron-content .
