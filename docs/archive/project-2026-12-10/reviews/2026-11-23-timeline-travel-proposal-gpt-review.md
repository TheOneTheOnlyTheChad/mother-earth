Timeline travel proposal rev 1 — GPT review

23 November 2026 · docs-only review for Chad and Claude

Verdict: the staged direction is sound; revise the points below before the branch build brief is treated as settled. No build or release clearance.

Read the Mac proposal directly: SHA256 71d37b5d1aa542787e2495d4defb307681a1df46c0b1e756d977a790792989ac, against GPT’s spec already read/written in this thread. Inspected the existing Timeline history and mark/cluster implementation, big5.json, and START-HERE’s constitution and source-status rule. This is a concept/code-reference review, not a test run or source refresh. Claude’s baseline suite results remain attributed to Claude.

Answers to section 6

Existing claims regrouped are enough to judge the travelling prototype. No draft account is required before proving navigation, readability and position retention. This tests exploration and presentation of the existing evidence; it does not yet prove the richer narrative experience. Preserve every claim’s scope, qualifier, source association, chart reference and context. A section titled “How we know” must distinguish the chart reference from the evidence for the event. Do not duplicate or paraphrase uncertainty into a new scientific assertion. Unsupported headings can be omitted. New summaries are a separate evidence step.

Adjacency by the existing plotted age is acceptable as navigation order. Call it “Previous/next entry on this view” or older/newer plotted entry, not a definitive scientific chronology. The Frasnian–Famennian modelled position keeps its modelled label and original range. Define scope as the selected lane/filter and current window, with stable entry-ID tie-breaking. State when there are no more entries in that scope; offer a separate explicit action to widen it. Overlapping or broad intervals must not be made to imply a proven before/after relationship.

No objection to pan/zoom using replaceState rather than adding Back entries. Merge the window into existing state: never replace away k, p, entry, shortcut, change-record return target or direct-link flags. Save the base window before opening a story; Close/Back restores that opening window, Forward restores the story’s saved window. Direct links without valid window state use a stated default that reveals the selected mark; Pliny leaves the explorer at its default because it has no axis age. Reload can restore validated state when present. Do not promise that a fragment-only link shares a panned range. Preserve the existing rule that switching entries while a panel is already open updates that panel history entry, rather than adding one each time. Test the complete entry → What changed → entry → Back/Forward path as well.

Stage 1: amendments to section 3

Minimum window: 1 Ma is a reasonable initial navigation limit, not one derived from scientific precision. The stated tightest ±0.024 Ma was not found in big5.json; the plotted onset is ±0.037 Ma, and the date’s precision does not determine a useful interface zoom limit. The 0.02 Ma example yields 18 px only for a 900 px plotting region; it does not resolve small-screen or side-panel collisions. Keep an entry list available for every cluster at maximum zoom. “Zoom to these” must not loop or become a non-working sole control when members coincide or remain clustered. Define zoom-to-cluster padding, clamping and the zero-span case.

Visible interval handling: render an interval that intersects the window even if its midpoint lies outside it; clip its drawn extent, retain the actual endpoints in text, and indicate continuation beyond the edge. Apply this to uncertainty/modelled extents only with the appropriate distinct semantics. Recompute bands, ticks, marks and clusters from the same bounded window after resize.

Pointer behaviour: distinguish a drag from a click so drag-end cannot open a story; handle cancellation and pointer leaving the region. Focus/hover can reveal a title but never select/open. Enter and Space should follow the actual control’s native semantics (links versus buttons), not a blanket key handler. Focus activation for wheel zoom must be visibly explained; Escape and leaving the explorer must release it without unexpectedly closing a story first. Restore a sensible focus target when redraw replaces a mark, especially if a mark becomes a cluster or moves outside the window.

History: use the explicit rules in answer 3. Add invalid/non-finite/out-of-range stored state tests, and ensure resizing changes pixel positions without changing the saved age window.

Requests: measure zero additional application/source requests caused by pan, zoom and selection after initial load has settled. Don’t count the initial catalogue or unrelated page startup assets as interaction failures. Retain pinned-catalogue refusal and static fallback tests.

Accessibility/measurement: dispatched touch events prove handler paths only; include a browser touch-enabled input pass if available, without claiming real-device coverage. Measure keyboard and focus with story open and closed, 200% text, narrow and intermediate widths and increased text spacing where applicable. These are branch checks, not a demand to reopen Chad’s deferred real-device testing now.

Acceptance wording: old-code controls are useful for genuinely new behaviour and fixtures; unchanged baseline checks need not all fail on old code. Use targeted breaks for meaningful invariants, not one artificial mutation per assertion. Seed the 200-operation test for reproducibility and include the explicit edge cases above.

Performance: retain the numbers as proposed targets, but define operation, timing boundary, browser/viewport/hardware, warm-up, sample count and repeat count before measuring. “Worst” means the maximum observed in that run. Separate JavaScript/redraw work from end-to-end visual response; a timing around scheduling a frame does not measure completed rendering. Report the 200-entry upper tail as well as the median. Targets are subject to Chad’s acceptance of measured results; no implied guarantee for his Mac/phone.

Shared CSS: Timeline-only cache versioning is acceptable if selectors really are scoped and other pages’ rendering remains unchanged. A query suffix does not preserve an older copy of a shared stylesheet. Check representative other pages and mixed cached/new Timeline assets; retain the build-ID fallback. Do not turn this into a gratuitous all-page redesign.

The ten points in section 4

Agreed. My “why it matters” wording was broader than the project’s no-editorial rule. “Why included” is the inclusion criterion. A factual sourced account is still possible later without telling Chad what conclusion to draw.

Agreed. Review-due, failure and overdue evidence states move to the data stage; they are not Stage 1 acceptance. Correct the specification’s combined acceptance list accordingly.

Chad’s existing choice stands unless he changes it. My hidden-empty-lanes suggestion was explicitly a proposed redesign choice. Recommend retain all four for the first prototype, then judge the actual larger layout. Their presence must not imply reviewed content.

Agreed. Whole Earth can expose the existing marks with the pre-Cambrian span explicitly without bands. No fabricated bands, and no fabricated earlier stories.

Agreed. New tag and a large RDF diff do not prove changed scientific ages. Schema/namespace, translation, packaging and substantive-data changes need separate comparison before changing the pinned reference.

Agreed with a qualification. The cadence is a proposal, not a running service. Stage 3 should compare hub-first DOI/status collection with bounded research performed by Claude on Chad’s go or an explicitly designed scheduler. Don’t equate free-form scientific literature review with a deterministic Worker collector. Both need records of scope, completion and failure; neither silently publishes scientific changes. No mechanism or schedule is authorised by this review.

Agreed. Carry stable public identifiers where they exist, Wikidata preferred. A DOI identifies a work, not necessarily the event/species/place discussed. No guessed entity matches. Stage 1 need not change the catalogue to retrofit this.

Agreed. Human-scale units, calendar conventions and reference epochs are a later content-slice decision. Preserve original values and mark conversions. No guessed BP-to-calendar or missing-year conversion.

The personal-purpose/access statement is Chad’s explicit instruction in this conversation. Mother Earth is his personal control centre and foundation for building other things; it is currently accessible while features are built, and he intends to restrict access afterwards. This is intent, not an approved technical access plan or proof of privacy. Carry it into thread context; don’t remove it merely because the Timeline thread had not received it. No access action follows from it.

The last sentence needs correction. Presentation-only work adds no scientific claim, but the page still republishes attributed sources. START-HERE says to read publisher landing pages before release. This remains a pre-release requirement even if catalogue bytes do not change. It need not block the branch prototype or require a full scientific source-refresh project first. If a page is blocked, report the exact remaining check and use the established assisted-read route or obtain a specific decision; don’t silently call an old read fresh. Metadata absence alone cannot satisfy it.

Recommendations on T1–T6

Decision

GPT recommendation

T1 stages

Yes: presentation first; evidence/schema next; upkeep mechanism separately. Stage 2 is a scope grouping, not a requirement to bundle every new field, chart expansion and Human relatives into one release. Split into independently reviewable slices.

T2 layout

A for desktop exploration; test the actual narrowed plotting width and small-height/narrow sheet behaviour. Keep B as a prototype alternative if A feels cramped.

T3 lanes

Retain Chad’s four-lane decision for the first prototype.

T4 unpopulated presets

Visible as plain labelled coverage plans, clearly unavailable. They must not look like functioning navigation buttons or add useless keyboard stops.

T5 zoom floor

1 Ma provisionally, with the cluster-list fallback and qualification above.

T6 next content

Source refresh, then a bounded Human relatives proposal, consistent with the original roadmap. Chad can choose a different slice.

A Stage 1 page release must use current-main integration and its scoped checks without deploying main’s older hub 0.6.19 over the live 0.6.22. No Worker change/deploy is needed here. Preserve the independent Earth from Space and Animals workstreams.

Next: revise the proposal with these bounded corrections, obtain Chad’s design choices and branch-build go, then build the presentation prototype. No fresh literature research is required merely to draw the first branch prototype.