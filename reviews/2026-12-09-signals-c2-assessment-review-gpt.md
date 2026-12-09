# SIGNALS C2 assessment rev 1 — independent GPT review

9 December 2026, SAST. Assessment branch `signals-c2-assess`, head `41ad54867ec9a83dfbe8c0adffd8455062f6c374`, base/main `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`.

**Feasibility and direction PASS. REVISE the assessment before a build go: R1 loading/failure contract and R2 complete budgets.** The retained data support the proposed Landsat 8 slice. This is an assessment review, not build or production approval. No implementation, acquisition, contact, merge, deployment or site test was performed by GPT.

Reviewed local assessment sha256 `64ab541055a9126bf60be136cab18250793cb97214979bad787d7ab9d27f3bd9`, 30,460 B. Read the packet, current §2 module, §1/§2 assessments and release records, master-spec requirements, retained numerical members and the relevant primary XML metadata. GitHub's branch and comparison pages confirm the exact head, one commit and nine changed paths, all assessment/records/evidence. Main remains `e4e3e75`. This was a browser scope check, not a new whole-tree Git-blob audit.

## Evidence checked independently

- Packet hashes **7/7**, retained top-level input hashes **6/6**, extracted-member hashes **48/48**. All 48 retained members also match their archive contents when read directly from the three zips into memory.
- A separate Python-standard-library checker made **242/242** checks of hashes, member equality, identities, published values/error bars, centre values, response geometry and source coverage. These are source checks, not 242 site tests or a new spline-method proof.
- Kaolinite B7: USGS source **0.40712222**, rounded to **0.40712**; interpolated native curve at the supplied centre **0.3012704576**. B5: source **0.79111445**, coverage **0.9534613806**, hence withheld by the retained rule.
- The 20 response functions' half-maximum endpoints and outside-nominal-box fractions agree with the new results. The trimmed OLI representation has **880 nodes**. The supported-pair count remains **57/60**, including **20/21 OLI**.
- Exact Beckman sample records are retained: kaolinite 5976 BECKb, hematite 4865 BECKa, grass 21373 BECKa. The primary retained XML supports the ENVI 5.3/pre-launch OLI provenance, the spline-oversampled source and the change-disclosure/credit/no-endorsement conditions.

**Reused with attribution:** the previously reviewed 4 December rev 2 cubic-spline integration and its controls. Claude's 9 December unchanged rerun is documented by `rev2-rerun-check.json`; GPT did not independently rerun that scipy script here. The original rights finding is reused with the retained metadata qualifications; no new legal/source-currentness survey was made. The 7,107 B scratch candidate and its gzip size are Claude's measurement, not independently reproduced by GPT (the exact candidate/encoder is not included). No new external primary-paper read or instrument-version search was performed.

## R1 — extend the released loading/failure contract explicitly

**Assessment §7 and A10.** The proposed extra file is only described as abortable and schema-validated; it has no explicit pinned length/hash or absolute deadline, and it expressly offers Try again after malformed data. The released §2 contract (§8.4 of its assessment and the current module) instead has capped reading, hash-before-parse, a 15-second deadline through preparation/reveal, generation ownership, and terminal integrity/schema failures. The new text must preserve these distinctions for the new path.

State the overlay contract explicitly:

- Pinned byte length and SHA-256; cap the body before parse, check bytes/hash, then exact versioned schema. Retain module SRI and update pins together at build time.
- One bounded elapsed-time deadline for the first overlay request through validation/preparation and final reveal, checked after asynchronous work and synchronous preparation. Propose a concrete duration (15 seconds is consistent with §2) for Chad's later decision.
- Off, section leave and pagehide retire pending work; late fetch/hash/preparation results cannot turn the overlay back on or replace a newer selection. State cache ownership: reuse validated data on Off/On within an open if desired; say what is discarded on section/page leave.
- Network/timeout/drawing failures may offer an explicit fresh retry. Integrity/parse/schema failures are terminal for that attempt and must not offer an immediate same-file retry. An overlay failure leaves the valid base spectra and static explanation available, with no stale/partial overlays or misleading ready state.
- Extend focused acceptance with meaningful size/hash/schema, deadline, pending-Off/leave and stale-result controls. A10's single malformed-band-count control cannot certify all of that lifecycle. Reuse existing helpers/checks where they cover this exact path; no broad regression is requested.

This is a missing/newly contradictory assessment contract, not a claim that an unbuilt loader already has defects.

## R2 — reconcile D8 with total module and loading budgets

**Assessment §7 and D8.** Growth-only caps omit the still-recorded §2 module and first-open limits. Current committed files measure **14,324 B module + 26,115 B native data = 40,439 B**. The earlier assessment sets module **18,500 B** and first open **45,000 B**.

The proposed maximum 9,000 B module growth permits **23,324 B module**, and **49,439 B** for opening §2 before OLI is selected. With a further 9,000 B lazy band file, the cumulative module/native/band bytes can reach **58,439 B**. These are arithmetic ceilings from the proposal, not measurements of implementation or compressed transfer sizes.

Rewrite D8 as an explicit decision covering total module size, initial §2 open, incremental first-OLI data, and cumulative bytes through first OLI use, alongside the HTML cap and selected static-table option. Either retain the old caps (the old module cap leaves **4,176 B** growth) or explicitly propose revised totals for Chad to accept. Moving the extra data behind a switch does not defer module code that is bundled into the initial module. Do not silently raise any accepted cap. At preview measure the complete chosen encoding, metadata and static HTML, not only a data skeleton.

## C1–C3 — scientific/acceptance clarifications in the same revision

**C1: nominal boxes versus measured FWHM crossings.** D3(a) is defensible only as a clearly labelled **nominal box centred on USGS's supplied centre, with the supplied FWHM as its width**. It is not exactly the half-maximum interval of the plotted response. The assessment acknowledges this, but §6 calls it simply the half-maximum box/from the response file. The small offset is visible when zoomed: B2 is about **2.6 px** at a 240 px detail plot using the proposed positive-support-plus-margin domain. My recommendation is **D3(b), actual linearly interpolated half-maximum crossings**, retaining the supplied centre as a separate tick/readout and checking width against the FWHM file. If Chad chooses (a), make the nominal definition visible and keep the actual crossings distinct; do not label nominal edges as exact crossings. No acquisition is needed for either.

**C2: processed precision and gap wording.** The source band files contain more than five decimal places (examples above); replace “printed to 5 decimals”/“printed value (5 decimals)” with **rounded from the USGS source to 5 decimals**. State that the centre readout is a **linear estimate between adjacent valid native channels**, not a separately measured channel. Describe the 4.65% unsupported response as falling outside supported native runs across **0.828–0.851 µm**, containing deleted channels at 0.835–0.843; do not assign that whole percentage just to the narrower deleted-channel interval. In educational wording, call these **USGS response-weighted resamplings of laboratory reflectance**; avoid suggesting they are actual satellite radiance measurements. No new comparison with an Earth pixel follows.

**C3: responsive acceptance counts.** A2's “20 bars” must mean the 20 supported values across all detail-band selections; D5 deliberately hides some main-graph bars below 8 px. A6 should preserve the full graph's 3/1/3 runs and 470/474/457 source dots; the zoomed panel uses wavelength-clipped subsets. A7 must compare to the documented four-decimal, zero-clipped drawing representation while coverage/outside fractions use the specified unrounded source calculation. These are test-scope clarifications, not requests to repin unrelated historical gates. Run affected current §2 lifecycle/rendering checks; reuse unchanged source/builder evidence explicitly.

## Decision guidance after revision

The seven-band detail panel is justified by the measured narrow overview bands. Recommend D1(a) OLI only, D2(a) USGS values with the existing independent numerical-consistency check, D3(b) as above, D4(a) no supported B5 bar but a clearly qualified provider number, D5(a) width threshold, D6(a) qualified numeric error bars, D7(a) full-response detail, D9(a) leave §1/overview unchanged, D10(b) static accessible table, D11 Off, D12(a) no OLI-2 acquisition now. **D8 needs the revised explicit budget choice.** These are recommendations, not Chad's decisions.

There is no objection to retaining and clearly qualifying the provider's B5 number in explanatory text. It must stay outside the supported-value series, and the static table's affected cell must state “withheld” with the explanation. The unknown centre/error-bar/gap-handling methods remain disclosures, not reasons to invent provider algorithms or contact anyone.

## Next step and limits

Claude should file this review unchanged, revise the docs/evidence on the assessment branch for **R1/R2 and C1–C3**, then return the exact head for a focused recheck. No build go is implied. Do not reopen completed Signals test debt, start new acquisitions, touch the hub or rerun the full live manifest for this docs-only revision.

The overview and single permitted ionogram remain live. Privacy decisions and all carried testing limits remain as in the current handover. Claude's attributed S12 live result remains 162/162, `manifest_ok` true, 13:14:29–13:15:20 SAST; GPT performed no new live run or functional regression in this review.

Companion evidence: `SIGNALS-C2-ASSESSMENT-REV1-REVIEW-EVIDENCE-2026-12-09.zip`; working checker/results under `reviewer/2026-12-09-signals-c2-assessment-review/` in GPT's folder.
