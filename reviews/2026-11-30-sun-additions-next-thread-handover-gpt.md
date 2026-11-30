# Mother Earth — Claude next thread: Sun additions assessment

30 November 2026 · Handover prepared by GPT for Chad to send to Claude

## Start here

We are continuing **Sun**, assessing three possible additions before deciding its final scope and moving to Animals:

1. Radial proton temperature at Parker.
2. IS☉IS energetic-particle measurements.
3. WISPR encounter imagery/movies.

**Hold the overall Sun close-out.** The first Sun reference/Parker release is accepted, live and verified; it is not being reopened or rolled back. These additions were optional in the original spec, and I now want their feasibility assessed before deciding which to include. Do not interpret this as a commitment to build all three.

Read in and report the current state first. Then proceed with the bounded assessment below under this instruction; do not ask for another routine go. Return three separate findings and a bounded implementation recommendation for GPT review. **No feature build, production merge, deployment, new spending, bulk acquisition or provider contact is authorized.**

## Roles, access and project purpose

- I, Chad, own the project, choose scope and approve production. You, Claude, implement/test/prepare candidates and deploy only after my approval. GPT is the independent reviewer and spec partner.
- Production needs my own fresh `Approve:` line naming the exact candidate and action. GPT's suggested approval text is never my approval. No earlier production approval authorizes these additions.
- You have my standing authorization to use the Mac project folders, Chrome extension/browser pane, GitHub and Cloudflare within Mother Earth's agreed scope. Discover available tools and browser surfaces before assuming access is missing. GPT used connected desktop Chrome successfully for this release and read the signed-in GitHub UI. Cloudflare was not rechecked in that pass. If a session-specific grant actually needs renewal, identify exactly which one.
- Never print or paste secrets from `KEYS.md`. Keep private correspondence private; public records carry factual summaries.
- Mother Earth is my personal control centre and foundation for building other things. It is temporarily reachable during development, not intended as a public product. Do not infer what “IS” or the deeper motivation means.
- Call me bro. Lead with the outcome; user-facing times in SAST. Scientific observation/bin times can remain explicitly UTC.

## Read first

In `~/Documents/ChatGPT/Mother Earth/`:

1. `SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md` — GPT's new assessment brief. **SHA256 `f3baa85c53571dde068dda667ae28cbc691038c7f368830b4f26fa7d46107f4f`.** Read this in full. File it unchanged in the repo's concepts/records location under the docs-only assessment scope, checking equality with the Mac original.
2. `SUN-REF-RELEASE-RC-REVIEW-2026-11-30.md` — final technical PASS and release conditions.
3. `SUN-LIVE-RELEASE-CHECK-2026-11-30.md` — bounded GPT live check, PASS; includes the Mac-mirror warning and verification limits.

In `~/Documents/Mother Earth/`, read current `START-HERE.md`, `HANDOVER.md`, newest `STATUS.md` entries, plus:

- `docs/concepts/SUN-REFERENCE-GLOBE-AND-PARKER-DATA-SPEC-REV1-2026-11-25.md` — unchanged original spec, not a new build approval.
- `docs/concepts/SUN-SCOPE-AND-SEQUENCE.md`.
- `docs/concepts/SUN-STEP2-VALIDATION-AND-PROPOSAL.md` rev 2.
- `docs/concepts/SUN-PARKER-DATA-ASSESSMENT.md` rev 2.1 and the retained step-2 plasma evidence/scripts.
- `reviews/evidence/2026-11-30-sun-ref-live-verification.json` and the filed GPT release/live reviews.

**Mirror warning:** when GPT checked at approximately 18:13–18:17 SAST, the main Mac mirror still lacked the new Sun release records, although the separate RC packet and remote records were present. Verify whether the prior thread has since synced it. If it is still stale, preserve older versions as needed, sync and verify the relevant current records before treating local READ FIRST files as authoritative. Do not overwrite raw inputs or the GPT originals. Do not confuse a review packet with a current main checkout.

## Released baseline — preserve it

- Reviewed candidate: `9dac16c653d23c032f1cc79d5ea447c4867538b4`.
- Release merge: `6e2e41abe0940d710c83548dfc369b766fb33086`.
- Main before release: `a7bb315b6bc119ee245efc31fa5a025a8c8ff191`.
- Last release-record commit GPT inspected: `f05092d0c076c6b832d24a619ac05ed283ab7bc9`. **Recheck current main; this is not a claim that HEAD cannot move.**
- Page-only release; no hub deployment. Hub reported unchanged at 0.6.25.
- Reviewed manifest: `reviews/evidence/2026-11-30-sun-ref-manifest.json`, 68 files, SHA256 **`ca098af3b4c5c4242c2e002bb111d45bb9b81715b8e84a7f208b708eb506458c`**.
- Pinned live verifier: filed as `reviews/evidence/2026-11-30-sun-ref-rc-live-verify-9dac16c.js`, SHA256 **`b456884ce64e62dabfec01cae45a45071a28a1763e73245050ed857f191d1dec`**.
- Claude's first live run: 67/68, a 503 error response for `tides-model.js`. Rerun: **68/68 at 18:05:47–18:06:13 SAST**. Both runs retained. A rebuild was the reported context; the 503 itself does not prove root cause.
- GPT independently read the published evidence and checked the actual live Chrome UI: Reference/Recent switching, polar-gap readout, stop-75 partial-hour values and endpoint label inside the SVG. GPT did **not** independently rerun all 68 live fetches or the full browser suites.
- `sun-ref-ui` was reported fully merged and deleted; GPT did not independently audit its deletion. Start new assessment work from current main on a new docs-only branch; do not assume that branch remains available.
- The live reference is the genuine three-image 1 June 2012 AIA/EUVI composite, with real polar gaps, disclosed visual normalization and source toggle. Recent HMI is separate. Parker has field, proton speed and density, linked only to historical positions/hours.

The release's accepted limits stand: adopted-sphere/coronal projection, limited calibration/registration, polar gaps/texel steps and unlocated plage; unexplained SPC gap, sampled partial-hour support and unsampled restart; unexplained roughly 0.85° position-longitude offset; deferred idle pausing; no real-phone/Safari/screen-reader or hardware-GPU verification; `_probe` retained. Two stale Animals tamper definitions and unchanged baseline test exceptions are carried, not fixed. The earlier twelve alleged Animals baseline failures were caused by shallow Git history and passed once full history was available.

## A. Proton temperature — reuse the retained evidence first

Official metadata: <https://spase-metadata.org/NASA/NumericalData/ParkerSolarProbe/MAGandPLS/PT1H>.

The existing product `PSP_COHO1HR_MERGED_MAG_PLASMA` includes `protonTemp`: a **radial-component proton temperature**, hourly, kelvin. It is not the Sun's surface temperature, a whole-corona temperature or spacecraft temperature.

Retained input:

`_source-data/sun-parker-b/PSP_COHO1HR_MERGED_MAG_PLASMA_20241220_20241230_hapi.csv`

SHA256 **`68ead111c2e90e47818c313f4cba8c76adac3e4e9bb349a02fe27742f74d05fd`**, 28,993 bytes, 240 rows, 16 columns. GPT rechecked this hash.

GPT's preliminary inspection of the last column in the existing 121-row display window found **24 non-fill values and 97 fill rows**; fill row tags run 22 Dec 13:00 through 26 Dec 13:00 inclusive. Non-fill values ranged 73,082–385,117; the 22 Dec 12:00 row was 182,754. **Explicitly confirm column mapping against the HAPI parameter order before using these as validated temperature values.**

Prior step-2 work already compared four hours: averaging per-record `m_p*w²/(2k)` was closer to COHO than converting the hour's average thermal speed. It did not prove exact constants, per-variable sample populations or the global pipeline. Do not repeat that whole acquisition or overstate its result.

Assess the exact definition, averaging/time support, quality/fill rules, temperature-specific coverage and partial-hour treatment, and a few source readout comparisons. Do not borrow density's sampled 13-minute support as independently verified temperature exposure. Prefer the published values over our own reduction. A fourth linked chart is the obvious candidate, subject to this assessment and review.

## B. IS☉IS — one carefully selected numerical series

Official sources GPT opened on 30 November:

- <https://spp-isois.sr.unh.edu/>
- <https://spp-isois.sr.unh.edu/Release-Notes.html>
- <https://spp-isois.sr.unh.edu/ISOIS_Terms_of_Use.html>
- <https://spp-isois.sr.unh.edu/data_public/>

There is a public science-data route without requesting access to the optional visualization toolkit. Release notes list **release 27, 16 November 2026, extending through 25 September 2026**; that is release coverage, not proof of valid continuous samples for a selected variable. Current notes include calibration updates, detector effects, quality flags and species-dependent caveats. The public directories distinguish EPIHi, EPILo and ISOIS products.

Assess **one exact public calibrated product**, preferably a manageable proton species/energy-band series first. Establish detector/telescope/look direction, energy boundaries, units, flux versus counts/rate, integration interval, timestamp convention, flags/fill, uncertainty, processing version and applicable dated anomalies. COHO's hourly convention cannot simply be applied to this product. Read the current instrument user guide and use/credit instructions.

Try the existing December 2024 period if suitable; otherwise explain a different interval and the extra trajectory work. Take only one short numerical sample needed to validate the proposed quantity. A quicklook image alone does not validate numerical measurements. Do not silently use high-level summary data as a science series, aggregate incompatible channels or make a radiation-danger/forecast claim. Source/version, attribution and retention/rehosting terms need an explicit record.

## C. WISPR — dated imagery, with a realistic delivery size

Official sources GPT opened:

- <https://wispr.nrl.navy.mil/wisprdata/>
- <https://wispr.nrl.navy.mil/encounter22-summary>

Encounter 22 covers **19–29 December 2024**, aligning with the current orbit example in date range. Its source page lists an overview **115 MB MP4** and a **668 MB LW MP4**, plus much larger FITS/PNG collections. These are published sizes, not downloaded/tested media in GPT's check. Some page wording about release/access age needs checking for the particular asset.

The official documentation distinguishes calibrated/processed FITS from browse PNGs/movies. Browse media are appropriate for viewing, not quantitative measurement. The encounter movie's spacecraft speed/distance annotations must not be presented as measured solar-wind-feature speeds.

Start with a couple of individual browse stills and the metadata/size of one suitable sequence. Record exact assets, camera, observation dates, processing/version, dimensions, bytes, hashes, source credit and rehosting/retention rights. Confirm the selected asset actually opens. Compare a still panel, a small explicitly processed clip and an on-demand source link; do not assume a 115 MB automatic page download is appropriate. No full encounter archive download merely to prove feasibility.

Potential presentation: “What Parker saw,” clearly dated and processed. It is not a full-Sun texture or a local plasma reading. Synchronizing it with the position slider requires verified **frame observation times**, not just seconds elapsed in the movie. Otherwise keep the imagery honestly independent.

## Acquisition discipline and output

- Reuse retained files first. Small new scientific samples only as needed for this assessment: one short IS☉IS product interval and a couple of WISPR stills. Inspect movie metadata/size before requesting its bytes. If the only route is unexpectedly large, report it and propose a smaller route; no bulk authority is implied.
- Checkpoint **each file before starting the next**: exact source/request, version, expected size where available, start/end/result, actual bytes/hash and durable retained location. Failed/error responses do not count as samples.
- No new live feeds, hub jobs, collector/expiry changes, full encounters, broad test sweep, spending, account/toolkit access request or outbound enquiry.
- Return **three separate assessments**: feasible / feasible with conditions / not recommended on current evidence. Include actual files and small-sample evidence, scientific meaning, gaps/quality, rights/credit, dependencies, measured bytes/processing cost, proposed UI/files, unresolved issues and bounded build acceptance checks.
- Recommend an implementation order and what is useful to include. Temperature appears nearest to existing integration; WISPR stills offer a bounded visual option; IS☉IS needs careful variable selection. These are preliminary judgments, not implementation estimates or final decisions.
- GPT reviews the actual documents/evidence; I choose additions and give any build go. The current release and frozen manifest remain unchanged during assessment. Any later build/release gets its own exact candidate, relevant checks, reviewed manifest and my approval.

## Boundaries and what follows

Sky and Tides stay unchanged unless I explicitly widen scope. Shared `craft.js` affects LRO/Parker; `sunglobe.js` feeds the Tides builder. Preserve those contracts in any later proposal. Moon remains closed, and its historical manifests remain unchanged.

Do not spend this assessment on unrelated Animals work. After the Sun additions decision and completion of any selected work: **Animals assessment card first, then IWC-only whale summary**. IUCN R1/R2 and the bounded IWC permissions are cleared; fresh integration/review/approval remain. Chris's call/data and Cape Vidal do **not** block Animals. After Animals, review/tidy the control centre overall; then the next major feature in manageable chunks.

Before ending this thread, preserve the current release/assessment records and prepare a concrete next-thread starting point. Do not mark all three additions delivered, discarded or approved merely because this handover exists.
