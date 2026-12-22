# Mother Earth — Sargassum overlap and source review

22 December 2026 · SPEC-016 / ME-047 · Recommendation: retain, assessment first

The supplied version 1 is a useful, substantive new capability proposal. Its scientific distinctions and staged delivery are worth keeping. Revision 2 makes the first proof smaller and separates independently checked documentation from research reported in the supplied text.

## Baseline and existing coverage

Fresh remote main was `b08a7ded9ba904cec44a0b0c99fa5c3ede40a202`. The R6 branch had already disappeared while this spec review ran; the main log records its records-only merge/close-out. This is not a separate full R6 close-out review. No main/backlog status was changed on that basis here.

Seven inspected mirror files match that main's Git blob IDs: `index.html`, `oceanheat.js`, `wind.js`, `sources.html`, `phase1/worker.js`, `docs/PROJECT-INDEX.md` and `START-HERE.md`. A bounded text search of mirror JS/HTML/Markdown/JSON and the existing master found no Sargassum implementation or queue entry. This is not an audit of every kept branch or a live-site test.

| Already covered | What remains new |
|---|---|
| Earth globe, optional off-by-default layers, key and inspector | Source-supported algae raster and coastal categorical geometry |
| Dated Ocean Heat raster, immutable checks and late-load cancellation | Sargassum encoding, masks, risk mapping and measured budgets |
| Buoys and dated plastic records | Neither is algae, biomass nor coastal inundation assessment |
| Source details and explicit dates | Product-specific time windows, rights and revisions |
| Planned coral heat stress and ocean-by-depth work | Separate quantities; no duplicate ocean programme required |

**Placement:** Earth now → Optional layers → Sargassum. Historical charts expand within that subject. There is no current Oceans tab to populate, and no reason to introduce a new header destination for this spec.

## Fresh documentation versus reported acquisition

| Source | Checked in this review | Still open |
|---|---|---|
| NOAA SIR page | v1.5, experimental/not forecast, named categories, report dated 20 Dec; explicit CC0 notice and separate trademark conditions | Actual KMZ/PDF body, category code mapping, missing geometry, intervals, archive and operational lag |
| NOAA 1D/7D AFAI metadata | Product identities, regional grid, index/fill/time fields and use conditions | Numerical sample, quality handling and exact composite support; seven-day title versus one-day temporal attribute needs resolution |
| USF repository record | Version/date/DOI, monthly regional biomass description and CC BY 4.0 | Actual distributed files, regions/uncertainty, whether gridded maps are downloadable |
| SaWS bulletin page | Separate permission/noncommercial notice and post-Jan-2025 colour-stretch note | Selected asset clearance, if later wanted |
| Copernicus product description | Product identity/DOI and different regional datasets | Manual/licence/registration returned JS/cookie barriers; current versions and authenticated sample not checked |
| EPA and Jung et al. paper | Drivers overview and primary paper abstract | No numerical attribution exercise or source-to-source scientific revalidation |

Primary URLs are in the rewrite. The primary article was readable through its [ETH repository copy](https://www.research-collection.ethz.ch/server/api/core/bitstreams/e1a82132-1951-4fb4-959d-af21ac5c11b5/content) after the publisher page failed. Copernicus barriers were observed through web retrieval only; native Chrome, a South African route, VPN and existing-account access were not tested. They are not proven network/account blocks.

No scientific dataset, numerical subset, KMZ, PDF report, image or historical file was downloaded or parsed by this reviewer. Reading the paper through the web service was documentation inspection, not acquisition into the scientific ingest pipeline. The source brief's KMZ counts and CSV result remain attributed claims pending their files/receipts. No registration, provider enquiry, collector, recurring cost, implementation, test suite or production action occurred.

## Material refinements

1. Start with NOAA coastal risk and one offshore product, independently gated. History and Copernicus are options, not prerequisites.
2. Show different meanings with different legends, clocks and footprints; no combined algae/risk score.
3. Record common USF input lineage. Side-by-side products do not independently corroborate one another.
4. Do not equate a valid zero/negative index, or an unrepresented coastline, with absence or safety.
5. Resolve temporal semantics before showing a half-invented seven-day interval or animating apparent movement.
6. Extract data rather than republishing embedded logos. Preserve source category boundaries when simplifying geometry.
7. Specify product-specific lag/expiry, history and revision rules only after sample proof. A refresh date does not make a fixed historical model current.
8. Keep the complete longer-term experience under one stable backlog item; no build selected and no change to Claude's current close-out work.

## Saved records

- Rewrite: `SARGASSUM-SPEC-REV2-2026-12-22.md`.
- Original: byte-identical attached `Pasted text(20261222-074451).txt`, retained in the evidence archive with its Library identity and hash.
- Evidence: `SARGASSUM-SPEC-REVIEW-EVIDENCE-2026-12-22.zip` (source record, baseline comparison and original; not raw provider data).
- Queue: ME-047 / SPEC-016 in the same `MOTHER-EARTH-BACKLOG.md`; pending Claude adoption, no new queue or research order.

The master current-work and ME-004 lines are intentionally left as they were pending the separate close-out sync. This spec review must not silently overwrite Claude's in-flight R6 bookkeeping.
