# SIGNALS C1 SUVI pairing — independent assessment review

12 December 2026, 06:58:04 SAST · GPT for Chad. Review of assessment rev 1, exact head `710bd272e25a13263e33d6fe2fd07a07430b59d1`, branch `signals-c1-assessment`, base `dc14c9b0297a93db4e74a92027b59f41c82ad618`.

**Verdict: REVISE R1–R6, docs only.** The channel/pairing direction is supported, but rev 1 is not ready for blanket acceptance of D1–D14 or the full acquisition/build go. No production concern or rollback: the exact remote diff is one docs-only commit, six paths, no served changes.

## What checks out

- The assessment and the 6,600 B file listing independently match their exact remote Git blobs; every packet SHA256SUMS entry passes.
- Listing arithmetic independently verifies 60 contiguous four-minute windows from 08:00 to 12:00 UTC, all 240 XRS-minute containment mappings, and the three download choices: 97,289,280 B / 60; 26,017,920 B / 16; 16,277,760 B / 10. This checks the retained metadata, not FITS contents or new server HEAD requests.
- One spacecraft, one channel, explicit composite windows, no interpolation, no X-ray localisation, private raw inputs, an optional lazy image panel and leaving out flare-location classification are sensible boundaries.
- The instrument paper supports 131 Å as a useful hot-flare channel with a cooler contribution outside flares. Its Table 4 values used in the assessment match the table. Those fractions arise from the paper's model conditions, not measurements of this particular flare [S3, §2.1 and Table 4].
- Keeping any changed XRS data out of C1's payload, and separating acquisition/preview from the re-release RC gate, is the right direction. The gate's actual evidence test needs R6.

## R1 — reconcile source-use evidence before recommending D4(a)

Rev 1 §4 treats format conversion and a government-work label as enough to recommend rendered-image publication despite the reported source-specific redistribution instruction. That does not establish the scope of the instruction or resolve conflicting metadata.

My retrieved federal catalogue snapshot exposes a CC0 URL, plus `rights: otherRestrictions` and `accessLevel: non-public`; rev 1 instead reports a no-licence field and different catalogue dates. These may be different snapshots/records. Establish the exact record/version/date and compare it with the current NCEI source-specific ReadMe; do not silently choose the convenient field [S2]. No blanket finding that raw or derived use is forbidden, or cleared, follows from these inconsistent fields alone.

Also correct the paper-licence record: NOAA's repository labels it CC BY, while the actual PDF's first-page notice says Attribution-NonCommercial. Record the discrepancy and the PDF notice accurately. The paper's licence is separate from the SUVI data-use decision [S3].

**Required revision:** supply reproducible source references, dates, version/hash where available, and private source-text evidence for the current ReadMe's relevant clauses and spacecraft/date scope. Reconcile the catalogue fields, distinguish fact from the proposed interpretation, and restate D4 as an informed unresolved source-use decision until that evidence is settled. Keeping raw FITS private is a valid conservative project boundary; merely changing their format does not itself prove permission. If clarification is still needed, put that choice/draft to Chad first; no automatic provider contact.

**Access limit:** the migrated current L2/L1b PDFs could not be opened by my web reader; Chrome and the in-app pane returned ERR_BLOCKED_BY_CLIENT on the L2 PDF. I therefore do not claim an independent reading of those current ReadMes. This is an access limit, not evidence that they are missing. Claude's quoted warnings remain attributed to Claude pending reproducible source evidence.

## R2 — make feasibility conditional on the affected product being usable

On the assessment's own account, the defect changes the inputs to HDR weighting, not just the label on the radiance axis. A constant display scale and visual inspection cannot establish that the composite's solar brightness relationships are preserved. Rev 1's conclusion that the affected product can therefore be shown as relative brightness is too strong (§1, §5, §9).

**Required revision:** verify the exact warning's applicability to GOES-18, 131 Å, this period and the proposed migrated/reprocessed version. Describe any eventual rendering as an illustrative image of the archived product, with known processing limitations; make no physical brightness-comparison claim. Replace the claim that a brighter display proves a brighter source measurement; an input-value mapping is not validated radiometry, and resampling/lossy encoding further limits pointwise claims. Replace “same moments” with the explicit containing-window relationship. Do not guarantee which channel will best reveal this event before inspecting it [S3; S4].

I recommend an owner-authorised **private feasibility pilot before the full 60-file acquisition**. Five exact listed windows starting 08:00, 09:48, 10:04, 10:16 and 10:36 total **8,133,120 B**. This spans background/rise/peak/end/decay. Inspect metadata and the source/product appearance, document what a visual audit can and cannot establish, and return the result before a full-build go. If the known issue defeats the intended explanation, return a scoped alternative to Chad; do not silently change date, product or spacecraft. All-frame audit and explicit withholding remain necessary later; 60 existing files do not guarantee 240 minutes of usable imagery. This pilot is a recommendation, not acquisition authority.

## R3 — specify the read-only bridge and atomic image/readout state

An event publishing only S.sel is underspecified (§10). The current parent commits at the X5.1 peak, index 124, and resets selection on reopen; fail/clear/pagehide retire the data. A child loaded after the selection event can miss its initial state or keep a stale image across parent retry/failure.

**Required revision:** define an initial current snapshot on subscription/read, the ready/unavailable states and required selection/time/generation fields, publication on committed parent readiness, selection and retirement, and subscription cleanup. Keep the parent authoritative and reject child writes. Define what remains visible while a new image loads: image, window caption and selected XRS-minute text must not form a falsely matched combination. State explicit behavior for parent failure, reopen, section leave, hidden page and pending module callbacks.

Add checks for: first opening SUVI after the parent is already ready without moving the cursor; changing selection during module/index load; parent fail/retry with an old image/request; and leave/return followed by explicit reopen. Use the existing reviewed read-only bridge lessons rather than creating an independent selection state.

## R4 — complete the deadline, integrity and resource contract

Generic “timeout” and “behave as in §10” (§11/§15) do not define the new module/index/frame/decode chain.

**Required revision:** specify one absolute attempt deadline (normally the existing 20 s contract, or an explicit owner decision), covering settlement delay, load, bounded reads, hashing, decode and preparation. Recheck ownership, visibility and elapsed time immediately before exposing image plus labels. Detail cancellation of in-flight and stale module/index/frame/decode work, bounded retry, object-URL/bitmap/decoded-image cleanup and bounded retention when traversing all 60 frames.

Pin/validate the index identity and schema, exact frame set/windows, safe relative frame paths, sizes and hashes, expected dimensions and validity/withheld states. Explain how a stale index is recognised. Add focused controls for late module callbacks, deadline exceeded during hash/decode/preparation, corrupt/oversized index/frame, stale selection after decode, retry and complete teardown. No broad regression is requested.

## R5 — define the numerical transform and correct the budget assertions

§9 leaves the domain of percentile limits and processing order ambiguous. If L is a percentile of linear values, it cannot also be a bound on log10 values without conversion. Nonpositive/NaN/BLANK pixels and off-disk masking are not specified. Averaging logged values is not a 2×2 linear area mean.

**Required revision:** state the valid-data/disk mask, treatment of NaN/BLANK/nonpositive values, the percentile population, the units/domain of L/H and deterministic degenerate cases. Give an unambiguous order: valid-data handling, the chosen 2×2 aggregation, then a correctly defined fixed tone map (or explicitly justify a different display-only operation). Define the population used for clipped fractions. Prove the arithmetic on a small nonconstant 2×2 fixture plus invalid/nonpositive and degenerate-range cases. Record transform/codec versions and checksum outputs. Nominal 5 arcsec is pixel sampling, not a proved effective image resolution.

Correct §14/acceptance 1: adding up to 400 B to signals-solar.js changes X-ray-only bytes. The current module/data sum is 24,991 + 16,255 = 41,246 B; the provisional bridge maximum would make it 41,646 B, still below 50,000 B. Keep the two requests/no early SUVI requests, measure the actual delta and preserve caps; do not demand byte identity that conflicts with the authorised edit. Identify whether SOURCE.json is a separate asset or the index carries the provenance; make manifest membership, request count and the 65,000 B first-use budget consistent.

## R6 — require byte identity at the XRS re-release gate

§2 and STATUS call server bytes unchanged on the basis of equal Content-Length and Last-Modified. Those headers establish equal metadata, not equal contents. §13 repeats that weak condition for a planned same-version re-release.

**Required revision:** qualify today's claim as “matching size/date headers; contents not rehashed.” At or after the announced re-release, compare both source files against the retained cryptographic hashes by acquiring and hashing the actual bodies, or by an explicitly established trustworthy digest mechanism. Equal size/date headers alone must not satisfy the gate. The listed two files total **346,913 B**; include this separately announced retrieval and its timing in D12/D13, on Chad's go. If changed, stop at preview and return the separate XRS data decision exactly as proposed. Include a same-size/same-date changed-content control in the gate procedure.

## Other records and decisions

The new C1 selection still sits beside current-state “No next item selected” sentences in START-HERE/checklist. Update those current summaries with rev 2; preserve dated historical entries. No extra cleanup cycle is needed.

D1/D2 and D7 full-disk/D8 one-way/D14 excluded classifier are supported in direction, subject to the corrected contracts and feasibility. D3: staged pilot first, full coverage considered after results. D4 needs R1. D5/D6/D9 need R2/R5. D10/D11 need R3–R5. D12 needs R6. D13 remains a separate explicitly sized acquisition go. These are reviewer recommendations, not Chad's decisions.

**Next:** revise the assessment and return the exact head for a focused R1–R6 recheck. No science-file/PDF acquisition, build, provider contact, merge or release is authorised by this review. Keep all other SIGNALS work, limits, owner decisions and future rechecks unchanged; Unified Workspace remains parked.

## Evidence, attribution and source access

Fresh GPT: exact remote six-path docs-only diff; packet/hash and two Git blob identity checks; local listing/window/option arithmetic; all 240 containment mappings; released solar code/SOURCE inspection; full text of the cited AIA guide and the paper sections relevant to channel choice and rights. No FITS body/header, image, complete historical/live suite or new 360-file HEAD run. Availability/ETag/server-date observations and the current ReadMe quotations are Claude's evidence; I checked the retained list, not the source bodies.

Sources read 12 Dec 2026, with access/cache limits stated:

- **S1:** [NCEI SUVI product page](https://www.ncei.noaa.gov/products/goes-r-solar-ultraviolet-imager-suvi). Current page confirms migration and updated archive links.
- **S2:** [Federal SUVI L2 catalogue record](https://catalog.data.gov/dataset/goes-r-series-solar-ultraviolet-imager-suvi-level-2-products), retrieved text lines 59–185 (metadata/Access & Use). Returned snapshot says last checked 8 September 2026. Compare against Claude's different record; do not call this a freshly verified live licence change.
- **S3:** [Instrument-paper PDF](https://repository.library.noaa.gov/view/noaa/39478/noaa_39478_DS1.pdf), p.1 rights notice, §2.1/Table 4; [repository landing record](https://repository.library.noaa.gov/view/noaa/39478), which labels it CC BY.
- **S4:** [NCEI guide for SDO/AIA users](https://www.ncei.noaa.gov/sites/g/files/anmtlf171/files/2024-12/SUVI%20data%20guide%20for%20SDO_AIA%20users.pdf), 4 Dec 2024, pp.2, 4, 6–8. This guide predates the reported 2025 problem and cannot independently clear the affected composites.
- **S5, access failed:** current [L2 ReadMe](https://archive.data.noaa.gov/satellite-spaceweather/GOES-R/docs/SUVI/GOES-R_SUVI_L2_Full_Maturity_ReadMe.pdf) and linked L1b ReadMe. The NCEI metadata landing page also failed in the web reader. No failed route was described as missing or independently read.

Public review/evidence includes no provider contact details or private raw science data. Evidence archive contains the supplied assessment packet, arithmetic/identity checker and results, and this review's source/access summary. It does not contain full PDFs.
