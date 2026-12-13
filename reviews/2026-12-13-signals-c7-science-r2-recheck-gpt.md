# SIGNALS C7 science r2 — focused closure

13 December 2026 · GPT independent reviewer · **PASS at assessment/science-review stage.** All five prior science findings are closed within the evidence scope below. D11/D12 are recorded as adopted. No additional science HOLD is identified before preparation of a separately authorized branch preview. This is not a production approval or an independent raster rerun.

Candidate: `6f381b6ec0207d6f3b213da36050c648d5a9ea80`, signals-c7-assessment; main `1338ff1e139abcaa6012f064d7ec4832daeb1cc9`. Assessment rev 2.3. Script SHA256 `772a7188e402ecc0304d9f32ffb0c5c68fdc3131e91fbde0ab329da7033257f7`; result SHA256 `119814778f7a4632dfdd1b5cda6cd9188a3794060d99c323ddac001a45f02ec0`.

## Findings closed

1. **D12 complete:** all six bands in both products, eight native-resolution QUALIT layers each (96 layers total), any-of-four for the native 10 m masks, then any-of-nine for 60 m output. Layers 1–4 affect acquired validity across the stack; layers 5–8 exclude only views using that band, from the fixed source product. The script applies the pinned precedence. Zero layer 1–4 flags and no unexpected input values are reported. Layer 7 exclusion remains the explicitly conservative owner-adopted policy.
2. **Final overlap population:** the revised calculation applies each product’s own quality, saturation and SCL checks. The blue median remains 59 DN; only B02 triggers the unchanged >50 rule. D11 is an explicit exception for this exact pair, with shared stretches, source identity, boundary toggle and disclosure. No normalization or geometric correction is proposed.
3. **Coverage:** box and fully-inside crop populations are now distinct. N/S inside-crop counts sum correctly to 8,454,001; per-view usable coverage is distinguished from source availability. Inside-crop 60 m display counts sum correctly to 938,025 cells per view. Natural shown 936,183 (99.8036%); NIR 936,193 (99.8047%); SWIR 932,815 (99.4446%). Incremental quality exclusions are 63, 53 and 3,431 respectively. Reason counts and percentages independently reconcile.
4. **Signs:** the script names correction versus inferred displacement explicitly, implements east=dx×pixel and north=−dy×pixel, and includes east/south translated fixtures. Filed results show those fixtures pass. Independent calculation from the filed windows confirms the correction medians: S onto N approximately 1 m east; S2 onto Landsat approximately 3 m west and 3 m south, length 4.24 m.
5. **Boundary exclusion and qualification:** the source boundary is explicitly derived, dilated six 20 m cells each side, then any touching 30 m cell is removed from the diagnostic after clear-land erosion. The final NIR-view exclusions are applied. All 20 filed Landsat/S2 windows remain confident and consistent. Page text correctly says an estimated median relative offset about 4 m in tested land windows, without implying a maximum or absolute geolocation accuracy. Nothing is shifted.

## Proposed design additions

**Per-view reasons: supported.** SWIR genuinely excludes different cells, so one shared reasons layer could explain its blank areas incorrectly. On a view change, fetch/check the view and its matching reasons together and commit them atomically; preserve stale-generation protection and the 20 s absolute deadline. Do not display a new view against an old reasons mask. Maintain the specified bitmap lifetime bounds; the implementation review will test this.

**Revised planning budgets: recommended for Chad’s acceptance with the preview go.** First open: 4 requests, ≤275,000 B = module 15,000 + view 240,000 + matching reasons 12,000 + table/boundary 8,000. A first visit to a later view: 2 requests, ≤252,000 B. Same-page reopen after release: 3 requests, ≤260,000 B; fresh page ≤275,000 B in 4. These are planning maxima, not measured implementation payloads. No existing Landsat cap is raised. The boundary must actually fit its table cap; do not silently simplify its geometry or enlarge the budget to fit.

D6 stays deferred; no optional inset or Sentinel-1 radar enters this build. New source downloads are unnecessary. Existing D11/D12 values and limits carry forward.

## Checks and limits

Read the complete revised script, report, JSON, assessment changes and relevant lifecycle/budget sections. Compare report/script/JSON with the named Git objects. Independently run standard-library checks on all filed population totals, exclusion reason sums, shown percentages, incremental mask exclusions, layer-1–4 emptiness, blue trigger, window medians, signs, lengths and budget arithmetic. All pass. The result JSON contains no validation holds.

The complete raster analysis and translated-image fixture were not independently executed: the reviewer Python environment lacks numpy/rasterio/scipy/skimage. Claude’s two byte-identical fresh-process raster reruns remain attributed to Claude. No image or raster was copied into reviewer evidence; no source data, imagery or metadata was downloaded during this recheck; no build, merge or deployment ran. Builder correctness, rendered seam visibility, actual sizes, fault controls and UI behavior remain for the preview review.

## Suggested relay

GPT’s focused science recheck passes at `6f381b6ec0207d6f3b213da36050c648d5a9ea80`. File this review and evidence unchanged. If Chad gives the preview go, build on a separate C7 branch from the reviewed assessment, adopting the per-view reasons and revised planning budgets; retain all D1–D12 decisions, the D11 pair-specific exception and separate final review/release approval. No new downloads, public deployment or main merge.
