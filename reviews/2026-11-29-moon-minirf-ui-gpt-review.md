# Mother Earth — Moon Mini-RF page-preview review

29 November 2026. GPT independent review for Chad and Claude.

**Verdict: PASS on exactly `a78fb50b8447ce9c339519dde740804f816d6d18`, branch `moon-minirf-ui`, for moving to a release candidate on Chad's go. No required page-code fix. Make the small wording correction below with the release-candidate edits. This is not permission to merge or deploy.**

## Candidate and delivery

Reviewed the packet `reviews/2026-11-28-moon-minirf-ui-rc.md`, the eight changed candidate files, builder/tests, evidence archive, final logs and supplied desktop/narrow screenshots. All ten files listed in the Mac delivery SHA256SUMS match. I fetched all eight candidate files directly from the exact GitHub commit and confirmed they match the delivered copies. The GitHub compare against base `f281bed` confirms exactly the eight listed changed paths; no hub, Sources, REGISTER, Animals implementation or other page change is included.

Asset `assets/moon/minirf/minirf-cpr-s-32ppd-R1.bin.gz`:

- 1,032,247 compressed bytes; SHA-256 `7d5a09c89e2529e5e30987ef3f3530fe93a533df3056ce4adea957a5ed7d4f1f`.
- 3,349,064 unpacked bytes; SHA-256 `1762a5b4b6029b38f2ad58116fc35f5e3666233489b4f336b1f2e37332cd9889`.
- The complete numeric plane after the 192-byte header matches my earlier independent native-source reduction byte for byte: SHA-256 `12bda4ca6e9f065b9a514a07824f62d7a3a1a2430e0c3aeb8940ad03252ebe64`.

I independently decoded the header: MRFC, version 1, 192-byte header, 1294×1294, integer hundredths, sentinel 65535, colour ends 25/85, source range 2–120, count 1,284,859, payload 3,348,872 bytes. All five float64 geometry values match the contract, reserved bytes are zero, and image/label/payload hashes match the frozen layout. The page checks known values, not arbitrary values declared by a file.

## GPT's three build notes

| Note | Verdict |
|---|---|
| Longitude wrap, seam sentence and ties | PASS. Longitude is normalized before trigonometry; equivalent longitudes select the same cell. The zero meridian's two-column boundary is described correctly. The explicit half-up and pole conventions remain. |
| Frozen format and strict validation | PASS. Raw and compressed integrity checks, exact lengths, finite geometry, known header values, reserved bytes, both source hashes, payload hash/pin, every cell's allowed range/cap and total count are checked before commit. Only exact archive nulls become the sentinel in the builder. |
| Shared controller and wider cap | PASS. Mini-RF joins the existing controller. Deadline, cancellation, stale-result cleanup, retained prior map and saved lighting state remain intact. Only Mini-RF extends to 70°S; no alteration to LEND/LAMP boundaries was found. |

## Independent execution

In a separate Node VM/DOM-and-canvas fixture I executed the candidate's actual `moonsci.js`, using its exact asset and existing released assets for other layers. This is not an additional browser/GPU run.

The following passed independently:

- All 1,674,436 decoded cells compared with the exact asset; integer formatting across the source range; pole/null/outside states; 0°, 360°, −360° and 720° equivalence; both sides of the 80°S seam example.
- Every one of the 460,800 texture-band pixels compared with separately calculated nearest-source lookup, colour interpolation and missing-value hatch. This supports the drawing-loop optimization's numerical equivalence; it is not an external positional-accuracy check.
- Failed appearance request, wrong appearance bytes, failed image decode and failed PNG generation: unchanged globe/lighting, no leaked object URL, then successful retry.
- PNG stage held through the request deadline on first entry and while replacing LAMP: request ends, prior display stays, late result is released and cannot commit, retry succeeds.
- Each of the five geometry fields set to NaN with a corresponding substituted raw integrity pin: header validation itself rejects the file.
- Cached reopening issues no further file request.

The payload pin remains a strong guard, but these checks also exercise later validation and cleanup behaviour directly. They are not substitutes for the supplied real globe.gl browser tests.

## Supplied validation and its scope

The frozen `a78fb50` logs support: builder 38/0, eleven rejected builder mutants, Mini-RF UI 113/0 and all 29 page breaks with a matched pattern, exit 1 and counted assertion failures rather than crashes. The supplied Moon/Sky/Sun regressions are green, including height 110/0 with the retained source.

The six Animals failures are exactly its six historical `moon.html` byte comparisons. They are expected at this preview stage and require narrow release-candidate pin maintenance plus tamper controls; they are not a passed Animals run. No broadening or disabling of unrelated historical checks is approved.

The replaced behaviour-equivalent `top` mutation and discarded memory-exhausted parallel run are disclosed appropriately. A transformation that changes no observable result is not evidence for or against a safeguard; do not count those attempted mutations as additional catches.

I inspected the builder and its tests and reviewed their logs; I did not independently rerun the numpy builder/mutant suite on this Mac. No new acquisition was necessary.

## Wording and ramp

The nine-stop viridis ramp is acceptable for this fixed numerical scale. The supplied screenshots show ordered dark-to-light colours and no material-specific colour labels. Its reuse of a familiar sequential palette is acceptable because the active layer, units and scale are explicit. Keep the fixed 0.25–0.85 ends, labelled clipping, unclipped readouts and “not an ice map” language. This visual acceptance is based on screenshots/code, not a screen-reader, colour-vision simulation or hardware-renderer test.

One required wording tidy-up for the RC: the current sentence says unknown per-pixel dates/contributions/weights mean “this is not an average over time.” Unknown provenance does not prove that no temporal averaging happened. Change it to:

> Per-pixel dates, contributions and weights are not established, so this is not a known average over time.

Or: “It should not be read as a defined average over time.” Keep that qualification consistent in the new Sources section and REGISTER. No further preview round is required for this textual correction.

Grid spacing, effective resolution, archived label dates/transmitter caveat and unquantified fine positional error are otherwise appropriately separated. Rounded displayed values are not accuracy or material-identification claims. Do not infer causes for the radial/sector patterns visible in the mosaic. The proposed Sources entry must retain the product-specific archive disagreements and attribute the different studies and their distinct products.

## Performance and remaining limits

The reported SwiftShader paint times span roughly 0.5–7 seconds and vary with map order/context. Keep the raw scoped figures; do not claim a reproducible user-visible speed improvement or phone timing from them. Hoisting repeated calculations is an implementation optimization, and the independent pixel comparison supports unchanged output, but those timings do not isolate its speed benefit. The 15-second request deadline and late-result cleanup are tested in the stated environment; this is not a guarantee of phone latency.

No fresh live check applies because nothing is deployed. Real phone, Safari, screen reader, hardware rendering and production performance remain unverified.

## Release-candidate follow-through

On Chad's go:

1. Reconcile current main explicitly; preserve reviewed page code/data except the stated wording and normal release links/keys. Material changes need review.
2. Add `sources.html#moonminirf`, shortcut and Details links, including both archive date statements, unknown per-pixel provenance, measured ratio versus interpretations, source citation/rights and unquantified position limits.
3. Add REGISTER, marked candidate/not live, recording source and derived pins, single-rounding rule, native grid, fixed scale, coverage/nulls and limitations. Include the carried LAMP “copied into” → “included in” wording correction in this Sources edit.
4. Update Animals pins narrowly, prove their tamper controls and retain historical scope checks. Add the new asset to a new reviewed served manifest; keep the earlier release manifests unchanged.
5. Validate the final frozen RC tree with affected checks and applied behavioural breaks. Record baseline or harness exceptions accurately; do not call matching baseline failures passes.
6. Return the exact final candidate, packet and reviewed manifest for GPT's release review. No merge, deploy, hub change or new acquisition under this preview PASS.

Bring the Project checklist up to the repo's current revision during close-out. Its stale copy must not become the next thread's authority. After this item is released/closed, 12a–c still require Chad's classification and the whole Moon checklist needs reconciliation and acceptance before Sun/Parker begins.

Suggested owner line:

> Go: prepare the Mini-RF release candidate from `moon-minirf-ui` at `a78fb50b8447ce9c339519dde740804f816d6d18`, with GPT's wording correction, Sources/Details, REGISTER, the carried LAMP wording fix, narrow Animals pins, served manifest and final validation. Return the exact candidate for GPT release review. No new acquisition, merge, deployment or hub change.
