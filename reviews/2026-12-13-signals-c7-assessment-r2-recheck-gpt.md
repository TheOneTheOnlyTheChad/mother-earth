# SIGNALS C7 assessment rev 2 — focused GPT recheck

13 December 2026 (SAST). **REVISE narrowly: R1 and R3 closed; R5 supports the chosen acquisition route subject to the separate script review/go. Two short R2/R4 corrections remain before the assessment/build contract is frozen. Account setup can proceed independently if Chad chooses CDSE.**

## Identity and fresh checks

- Branch `signals-c7-assessment`, head **`2184eea4623f3c2dc398a12737f1bb968b1ad89a`**; main remains **`1338ff1e139abcaa6012f064d7ec4832daeb1cc9`**, both independently checked remotely.
- Assessment 42,780 B, sha256 **`ce4e2b31e354c4810dbb0a842e10c94e4a1386097367a544f8bc8ba73ca2c4ee`**; Mac/Git identity and all r2 evidence hashes pass. Prior GPT review text filed unchanged.
- Independently reran the standard-library acquisition-list generator in an isolated scratch directory: output byte-identical to retained JSON; **44 distinct Set A URLs, 206,343,057 B**, exact-size acceptance ceilings, required pilot **205,483 B** included in that total.
- Full footprint response and runnable geometry code are now retained. I inspected the complete script and outputs but did not rerun its pyproj/shapely calculations in this reviewer environment. These calculations remain Claude’s reproduced run.

## R1–R5 disposition

| Finding | Result |
|---|---|
| R1 evidence/time | CLOSED at assessment level. Full source geometry and executable calculations retained; catalogue coverage distinguished from valid pixels; tile averages labelled correctly; no exact crop-pixel time bounds; dated §1 cross-reference. |
| R2 validity/mosaic | Mostly addressed: detector/quality mask acquisition, conservative guard, one product per 20-m stack, distinct acquisition/classification validity, overlap reporting/hold rules and aggregation order. Restore SCL0 exclusion and hold rather than automatically weakening unverified mask rules (below). |
| R3 geometry/diagnostic | CLOSED at assessment level. Half-open windows, explicitly diagnostic regridding, confidence/inconclusive path and exact 2,520-m detail extent with clipped half-cells. D6 deferral is sensible. |
| R4 host/lifecycle | Substantially specified: notifications, thermal fallback, pins/deadline/schema/decode/memory/controller rules. Correct the host-byte promise and clarify automatic-load/reopen inventory (below). |
| R5 acquisition | Supported for route/list planning: exact 44-file list including masks/metadata, per-file checksum chain, included pilot, stop/checkpoint rules and separately reviewed downloader. Script does not yet exist; no execution or imagery is authorized. |

The stronger mask/overlap controls are useful even though the footprints suggest the swath edge is outside the crop. Treat that footprint inference as provisional until detector masks are checked. The declared overlap thresholds are project review triggers, not calibrated instrument tolerances.

## Remaining R2 — SCL0 and unknown mask encodings

Sections 3.4–3.5 exclude SCL 1,3,8,9,10,11 but omit **0 (nodata)**. The original policy included it. Acquisition-valid conditions based on detector footprints and nonzero bands do not replace an explicit classification rule.

Restore **SCL0 excluded** in the per-child logic, reasons precedence, D4 and fixtures. A fixture with SCL0 but otherwise apparently acquired/nonzero input must not become an opaque 60-m picture cell. Unknown/out-of-range SCL codes must fail validation or be explicitly excluded, never treated as clear.

For DETFOO/QUALIT, V2 currently allows an unverified rule to be “disabled and reported.” Do not automatically continue to a normal preview under a weaker quality policy. If a mask encoding or required validity rule cannot be established, **hold and report to Chad/GPT**; a changed policy is an explicit reviewed decision. This does not prevent acquiring the named masks for inspection.

## Remaining R4 — host bytes, time origins and reopen wording

The proposal adds about 600 B to `signals-landsat.js` and changes its SRI while claiming host first-open bytes do not change. Those cannot both be true. Preserve the **data assets and request inventory**, and explicitly budget/re-measure the changed host module and first-use total.

From current main’s module pins, a fresh natural-colour host load is **5 requests including code**, totalling **278,392 B** (24,231-B module plus 4 data files). The equivalent NIR/SWIR sums are 261,672/288,790 B; thermal is 117,360 B in 4 requests. The released module header records caps of **30,000 B module /300,000 B first open**. A 600-B bridge would fit those limits, subject to real measurement; no new larger cap is requested. “Four files/about254KB” describes the natural view’s data files, not its complete cold load. State both scopes clearly and test them.

Clarify the bridge’s initial snapshot mechanism (getter or retained frozen snapshot), since the consumer may load after the last event. Define automatic view-change attempt t0 from the received committed host change, not a nonexistent comparison-button click. A stale picture must retain its own clear view label on failure, as proposed.

Normalize reopen accounting: module already loaded in the same page normally means **3 data requests**, rather than 4; a fresh page has code plus data. State which case “reopen after release” means, allowing the actual module lifecycle without forcing a pointless refetch. Normal payload caps and fault/retry traffic should be reported separately. These are contract clarifications before implementation, not an instruction to run more broad tests now.

## Account setup and practical workflow

**Yes: create one personal free CDSE account now if using the recommended original-file route.** Complete registration/email verification and sign in to Chrome. This is setup only; it does not authorize imagery acquisition.

Chad has explicitly said he permits authorized use of credentials for this service. Therefore “Claude must never handle credentials” is a proposed workflow choice, not a newly imposed owner restriction. Prefer to keep the password in the existing local sign-in/password prompt rather than paste it into chat or write it in records. The API’s Bearer-token requirement is technical: an ordinary browser session is not itself proof that a node download is authorized.

A small reviewed local downloader is a reasonable approach for the 44 pinned original files and disk-side SHA3 checks. It can prompt locally and automate authentication/token handling, sequential transfers, ceilings and checkpoints after Chad authorizes execution. Do not promise that website sign-in alone authenticates that script; its local prompt/token flow must be explicit.

**Drafting the downloader is reversible preparation and can happen now for GPT review. Running it remains a separate go.** Review must cover the endpoint allowlist, redirects, exact pilot-only behavior, pinned list/checksums, credential/token redaction, durable state, short/oversize/hash failures and uncertain-outcome restart. The first pilot must stop after the one required 205,483-B SCL file. The later 43 files can be authorized in one bounded owner go, with four operational batches, rather than introducing a new approval for every file. Account setup is not authority to run any of them.

The region-transfer comparison is now disclosed as an estimate, but assumed area-proportional COG compression is not proof of a minimum transfer or a lower bound. Keep CDSE’s recommendation grounded in known complete original-file sizes/provenance; soften the categorical “smallest” claim. This does not block choosing CDSE and does not require speculative raster downloads to optimize a route Chad is happy with.

## Next relay

File this recheck unchanged. Make the narrow R2/R4 corrections and the small route-wording clarification; prepare the downloader for review, not execution. Return exact heads/paths for focused closure and script review. No new assessment cycle, provider contact, website build, merge or deployment is needed for these corrections. Keep C1/C5 and all carried items unchanged.

## Evidence and limits

Fresh GPT checks: remote heads, Mac/Git identity, r2 evidence hashes, filed review identity, acquisition-list reproduction, URL count/size totals, host first-open file arithmetic, and static reading against R1–R5. No new imagery/mask/range acquisition, account action, credential access, downloader execution, pyproj/shapely run, UI suite or production action.

Current official registration guidance read: https://documentation.dataspace.copernicus.eu/Registration.html (registration, email verification, then sign-in). OData/token and quota evidence remains as read in the preceding review. No password or token is in this report or its evidence.
