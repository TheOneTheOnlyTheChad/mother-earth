# SIGNALS C4 acquisition and methods — independent review

11 December 2026 · GPT independent reviewer.

**Acquisition PASS. The spread method is supported for D3(a)/D6(a), subject to two explicit interpretation/rendering corrections below.** These can be incorporated into the records and preview acceptance criteria without another acquisition or a new assessment cycle. No build or production approval is given by this report; the preview go remains Chad’s.

## Identity and fresh checks

Remote main remains `74c07b56fbecb54d74a8c0238d0ee8e4ae56898c`; `signals-c4-assessment` is `85adabbf5bbfb54c23efd2d32601c8c0c0b9304b`. The packet results document, check script and report match the branch’s Git blobs. The preceding GPT rev 3 closure and evidence were filed unchanged, also independently verified through their Git-blob hashes. The revision contains only documents, tests/evidence and governing-record updates; no served file changes.

Read the full acquisition/results document, provenance copy and the complete check script. Reran the script read-only on the six retained Mac originals and the retained §3 density source: its parsed JSON report is **identical** to Claude’s filed report.

Fresh supplementary parsing verifies that each of the five spectral files has 1,481 ordered, unique records, each with 47 values. The gzip hashes match the acquisition record. The density file matches §3’s SHA256 and retained bytes. All directional headers and timestamps align. The window has 335 present records and the known missing 20 Oct 14:10 half-hour. The replay confirms integer representations, ranges and absence of missing coefficients, and the internal MWD result: **333 usable matches, 2 peak ties excluded, 1 absent density record, all angular differences 0°**. This is consistency with another output of the same processing, not independent instrument validation.

The six compressed files total 538,676 B. They were read locally; GPT made no new source download. The payload-array sizes (189,462 B / 94,573 B) remain Claude’s preliminary measurements without the SOURCE block, not final asset or first-use measurements. Module and integration budgets remain unproven until preview.

## Methods evidence

Verified the private PDF hashes against the provenance record. Visually inspected Kuik PDF pages 3–7 and 11 (printed pp.1022–1026 and 1030), including the actual scanned equations 19, 24 and 34, the comparison of circular and linear widths, and the interpretation/error discussion. This avoids relying on OCR for the formula. Also inspected the Ewans definition text at Eq.2.6. GPT did not independently read either entire paper; Claude’s full Kuik reading and partial Ewans reading remain attributed as such.

Kuik’s first-moment magnitude and chosen circular width support applying sqrt(2(1-r1)) to the normalized NDBC r1, with conversion from radians to degrees. The primary source supports the stated restrictions: this is a directional-distribution width, close to an ordinary rms angular spread in the narrow-distribution regime, not uncertainty in the mean or an energy-containing interval. Kuik’s secondary-lobe example is indeed an example, not a universal doubling rule. Noise/response discussions are conditional model results, not a calibrated error budget for buoy 41025. Do not transplant the paper’s simulated 5–10° or 10–15% figures onto this station.

The inspected primary equations and interpretation resolve the formula-discovery gap for the proposed method. Ewans’s later unread results, Earle’s reconstruction methods and McAllister’s discovery-only bias figures are not needed for this limited implementation and must not become page claims.

## Required correction 1 — 81° does not establish uniform directions

The limit is **sqrt(2) radians = 81.028…° when the first resultant r1 is zero**. A uniform directional distribution reaches it, but so do non-uniform distributions with zero first moment, including equal opposing wave trains. A large spread alone cannot establish uniformity or diagnose the number of wave systems.

Use wording such as: “The measure is bounded by about 81°. At that limit the first directional resultant is zero; this can occur for evenly distributed directions or for opposing wave systems. This number alone does not identify the distribution’s shape.” Keep the existing mean-undefined rule at reported r1 = 0.

Correct both the results summary and any intended public wording, rather than carrying the current “maximum … directions spread evenly” parenthesis into the page. Add a constructed uniform-versus-equal-opposing case to the interpretation tests; both give the same width and neither should produce a distribution-shape claim.

## Required correction 2 — one reported zero r2 needs principal-direction handling

Fresh supplementary inspection finds **one r2 = 0 cell in the displayed 46-band week**, at **21 Oct 2026 14:40 UTC, 0.0525 Hz**. The results correctly mention no zero r1, but that does not settle the optional second-moment mark.

At a reported zero second resultant, a unique principal axis is not defined by that reported moment. Preserve NDBC’s alpha2 and r2 in the source table, qualify the principal direction as undefined at reported r2 = 0, and withhold its optional mark for that cell. This does not erase alpha1 or its spread. It is a rendering rule for an already proposed product, not a bimodality detector or reconstructed-spectrum feature.

Add the explicit rule to the assessment/decision record and test the real zero-r2 cell plus a constructed counterpart. No near-zero threshold is requested, and no physical claim beyond the precision of the reported coefficient should be made. Preserve normal alpha2 behavior otherwise.

## Recommendation to Chad and preview boundary

Support finalizing **D3(a) and D6(a) with the two corrections above**, the existing source/interpretation limitations, and the accepted parent/child lifecycle contract. A further assessment round is unnecessary if those bounded changes are recorded and tested in the preview. If Chad grants the build go, Claude should:

1. File this review and evidence unchanged; record D3/D6 and the zero-r2/81° corrections in the governing documents.
2. Build only the assessed selected-record direction panel, bridge and narrowly scoped parent pagehide repair; no extra diagnostic, direction-over-time view, reconstruction, data acquisition or contact.
3. Preserve source precision and per-product null states. Retain all T1–T24 obligations, add the two cases above, and measure final data/module/first-use/HTML/integration deltas at the unchanged provisional targets. Disclose overruns rather than remove required facts or widen scope.
4. Return the branch preview and evidence for independent review. No merge or deployment; the C13 manifest/verifier remain in force.

## Verification limits and evidence

Fresh GPT work: exact source replay, supplementary record/shape checks, gzip identity checks, remote scope and preservation, targeted visual primary-equation/interpretation checks and the mathematical zero-first-moment counterexample. No UI, bfcache, accessibility, device, builder mutation or live-site test was run. The acquisition script is a reporting tool, not the future strict builder: the production builder must enforce the separately specified pins, shapes, representations and sentinel rules.

The evidence ZIP includes the script, replayed and original reports, structured independent checks, identities and preservation, and reading-scope/hash notes. It contains **no original NDBC files, private provenance copy, PDFs, OCR text or page renders**. Reproduction of the acquisition replay requires the retained private source paths given in the packet README. This review does not authorise publishing the paper copies or source records.
