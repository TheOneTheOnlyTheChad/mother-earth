Timeline — travelling through time

Concept specification rev 1 · 23 November 2026 · GPT for Chad and Claude

Status: proposal for review and a branch build brief. Chad chose “travelling through time, with the stories opening as you explore”. This document authorises no merge, deployment, source subscription or scheduled task. Mother Earth is Chad’s personal control centre and foundation for building other things; access is temporarily open during development.

1. The experience

Open Timeline and feel able to travel through Earth’s history. A large, readable time landscape fills the main view. Move older or newer, zoom into a period, and open a story without losing your place. The evidence is available within the story. New discoveries can change the story, with the earlier interpretation and reason for change retained.

The existing live page was inspected in desktop Chrome on 23 November: the overview and main axis occupy thin strips; events use small abbreviated labels; three lanes are empty; the entry panel gives evidence and citations similar visual weight. This redesign gives space and hierarchy to the exploration while retaining its evidence model.

Example interaction using the existing catalogue: open the complex-life window → move towards the end-Cretaceous mark → select it → read the event’s supported account and inspect its two timing claims → close it and continue from the same range. Moving the cursor near a mark offers its title; only explicit selection opens the story. Passing near an event never interrupts navigation.

2. Layout and visual direction

Retain Mother Earth’s dark shell and navigation. Make Timeline’s main region substantially taller, with readable type, stronger selected-event contrast, generous space and restrained geological colours.

Top controls: Older, Newer, Zoom in, Zoom out, a scale selector, Reset view and List. A compact persistent overview shows the current window’s position in the whole Earth span.

Main region: labelled time ticks, period bands at appropriate geological scales, event marks and readable titles. Labels may move away from their marks using neutral leaders; time positions never move for layout. Leaders are not event-to-event relationships.

A selected story opens beside the timeline on desktop and in a sheet on narrow screens. It has its own scrolling area. Navigation remains understandable when the desktop region narrows.

Empty space says “No reviewed entries in this range”, with a way to reach the nearest populated range. It does not imply nothing happened.

Revision and coverage information remain visible but compact. Detailed methods and change records sit below the exploration or within an accessible disclosure.

Proposed change to Chad’s 10 November decision: empty lanes hidden initially, with “Show all four lanes” available. Existing four lane names remain. This is a new design choice for Chad, not an already accepted change.

Images can enrich a story when an asset has verified rights, provenance and an accurate caption. Absence of an image must still produce an attractive, complete story. Do not add generic catastrophe imagery or invented ancient Earth scenes as evidence. Photographs of specimens, sites or rocks and clearly labelled research diagrams are preferred candidates. No dependency on obtaining images for the first prototype.

3. Moving through time

Every displayed window has a linear time scale. The current range and units stay visible. Zooming changes the window, rather than secretly changing the spacing law. The overview remains a scale reference.

Proposed preset

Purpose and coverage

Whole Earth

Full pinned Earth span; browse reviewed entries and see where the detailed window lies. Unpopulated earlier history is explicitly identified.

Complex life

Initial landing view, using the current pinned Phanerozoic range and five existing extinction entries. The label is navigation shorthand, not a claim that life began there.

Human relatives

Later populated window; evidence ranges may overlap. Exact bounds chosen with that source packet. Until populated, show a coverage message rather than an apparently complete view.

Human history

Later populated, dated entries. Pliny remains separately accessible without an invented year. Exact range follows the accepted content.

Dragging inside the explorer pans; ordinary page scrolling remains ordinary scrolling. Zoom buttons always work. Wheel zoom requires explicit explorer focus/activation and must not trap the page. Touch pan has button alternatives. Zoom is anchored at the chosen point, clamped to valid bounds, and never allows an inverted or empty range.

Selecting an event centres or reveals its true position without an unnecessary jump in scale. “Zoom to this interval” is a separate action. Crowded marks become an accessible count/list or gain space through zoom; there is no arbitrary spreading of ages. Older/newer story actions mean adjacent reviewed entries in the chosen scope, not causation.

No autoplay in the first delivery. Use short optional transitions, respect reduced motion, and provide no animated background that competes with reading. At very large spans, tiny events have minimum clickable targets while the graphic keeps their real time position and labels any exaggerated width.

4. Stories and evidence

Each story starts with a readable title, date or range, a brief supported account, and why the event is included. Beneath it: “How we know”, “What is uncertain”, and “Sources and changes”. A short source link remains next to each substantive claim; full citations can expand. Material disagreement, correction or withdrawal must never be hidden behind a closed source drawer.

For the first prototype, existing claims and dates are unchanged. Layout can rearrange their presentation. Any new summary, cause, impact, illustration caption or “why it matters” sentence needs a claim-level evidence check before inclusion; the present catalogue deliberately omits causes. Do not promise narrative claims the current evidence packet has not reviewed.

Retain distinctions between event duration, measurement uncertainty, dated proxy, modelled range, approximate point, chart boundary and surviving evidence span. A source’s impact date and a geological boundary may both appear without being averaged together. Human-relative ranges do not establish ancestor relationships, contact or co-location. Earliest surviving evidence is not automatically the origin of a species or behaviour.

Existing entry IDs and Pliny section fragments remain valid. Back closes a newly opened story before leaving the page; Close restores its opener’s focus and the previous time window. Direct links open the same story. List mode and the generated no-JavaScript view contain all reviewed claims and source links. Any optional shareable window state must preserve existing fragment behaviour and validate bounds; decide its exact URL encoding in the build brief.

5. Relevant, current sources

Current means reviewed for the claim and checked for relevant later evidence, not simply published recently. A careful older measurement may remain appropriate. A newer paper is a review candidate, not an automatic replacement or consensus.

Source route

Role

First action

ICS official chart and its official GitHub repository/releases

Geological reference scale and version changes

Compare the retained v2026-06.5 data with newer releases; identify scientific-data changes separately from translations, rendering and packaging. Pin only after review.

Existing six cited extinction papers and their publisher pages

Current five entries’ timing claims

Recheck passages, notices and relevant later work before adding scientific wording. Preserve the existing reviewed sources until replacement is justified.

Crossref REST metadata and available Crossmark update relations

Discovery and correction/retraction signals for registered works

Track the bibliography by DOI and flag meaningful changes. Missing metadata is unknown coverage, not proof of no correction.

Smithsonian Human Origins research pages

Authoritative orientation and leads for a later human-relatives slice

Follow leads to original studies and check publication dates; do not treat a “latest” heading or recent crawl as recent scientific content.

Original research and authoritative collection/site records for each later slice

Evidence for the particular claim

Name the exact institution, paper, passage, scope and rights in that slice’s source packet; no blanket source clearance.

Research observations on 23 November: the official ICS release list includes v2026-06.9 beyond the retained .5. Its scientific differences have NOT been audited here. The Smithsonian “What’s Hot” page’s first dated story is October 2023, although it links a 2025 roundup: it cannot alone cover new 2026 discoveries. Crossref documents post-publication update metadata and warns that Crossmark is not a guarantee. These are reasons for explicit source coverage and checks.

The two end-Cretaceous publisher pages attempted through web retrieval were blocked/unavailable during this pass. The 10 November project evidence record is retained; this is not a fresh full-text/status clearance of those papers or of all five entries.

Rights are recorded separately for facts/text, data, figures and photographs, including storage, served JSON and the currently public repository. An open article does not automatically clear third-party figures. No new token, account, enquiry or paid service is required by this concept.

6. Keeping it current

Extend the existing discovery inbox and immutable catalogue releases. Proposed cadence, for Chad’s decision: weekly discovery/status scan; monthly review of queued relevant leads; an entry-wide evidence review at least every six months, plus review when a material correction or discovery is found. These are a proposed operating procedure, not tasks created now or a guarantee of comprehensive monitoring.

Claude owns running the checks under the agreed procedure; GPT reviews material claim changes; Chad selects priorities and approves releases. Each scan records its scope, date interval, sources attempted, failures, candidate count and completion. Proposed bounded scan: track every currently cited DOI; examine a finite named list of institutional/publisher discovery pages and subject queries from the source register, cap each discovery channel at 20 candidates, and mark truncation/incomplete pagination explicitly. Log duplicate DOIs once. Set provider pacing and request ceilings in an implementation brief, respecting published limits and response headers; there is no browser-side research polling.

Candidate → triage → evidence record → frozen review snapshot → GPT review → Chad’s branch go → tested candidate → Chad’s release decisions → verified release. Existing private-inbox/public-change separation remains. A metadata change alone does not establish a scientific change. A title or abstract alone is insufficient to rewrite a claim that requires methods/results.

The timeline shows entry-wide “Evidence reviewed”, source-specific “Source checked”, and release date separately. Add “Next review due” and an overdue state. An unsuccessful check preserves the last successful date and records its failure; it never refreshes evidence dates. A scan of DOI metadata does not count as an entry-wide scientific review. Overdue material is labelled and remains reviewable; an established invalid/withdrawn claim is visibly qualified or removed from affirmative placement through the reviewed correction path, retaining its ID and historical record.

“What changed” explains old wording/value, new wording/value, the source and reason, and release date. Dates can move with new dating evidence without erasing the earlier record. A future automatic scanner may only fill the review inbox and update its own check status; it cannot publish scientific conclusions. Its scheduler, durable completion record, failure reporting, costs and delivery would require a separate reviewed implementation. A chat thread by itself is not a background service.

7. Data and implementation boundary

Preserve the existing immutable revision IDs, per-revision hub pins, matched catalogue/page hashes and generated fallback. Do not create a second story-data source in client code. Add reviewed summaries/asset metadata and review-due fields only through a documented schema revision when required. A presentation-only prototype can reuse the current catalogue and hub without storage or Worker changes.

For a later expanded catalogue, include stable entry/claim IDs, lane, typed time fields, source IDs and locators, separate interpretations, source check/status records, entry review/due dates, change history, and asset licence/caption. Keep private inbox paths and review notes out of public data. Scientific time conversion and display precision must be explicit; no use of JavaScript calendar dates for deep time, no guessed BP/calendar conversion or missing year.

No new paid backend proposed. The first branch prototype adds no scheduled collection. Measure asset and transfer sizes and incremental serving costs in the build brief if images or scanning are added.

8. Delivery and acceptance

First: Claude writes a short branch build brief against this spec, with two layout sketches, interaction rules, current code baseline, source-audit scope and proposed measurable performance targets. Prototype the explorer with the current five entries and Pliny shelf. This should prove that travelling feels good before commissioning more content or automation.

Then run a bounded source refresh and prepare one small new content slice. Suggested priority is Human relatives, consistent with the original roadmap; early oceans/oxygenation are another separate slice. Names and periods in the roadmap are coverage plans, not verified additions. Source/rights review and content build can proceed independently of the presentation prototype.

Acceptance must demonstrate: pan/zoom/selection and return preserve position; truthful linear placement through scale changes; interval/uncertainty/open-bound distinctions; dense events and empty windows; no unsolicited story opening; usable touch/keyboard/button paths; correct focus and Back/Forward/direct links including Pliny; readable narrow-screen and enlarged-text layouts; reduced motion; matched revision and no-JS fallback; source-check failure and overdue states; a fixture scientific date revision with old/new evidence; a correction fixture that remains visibly flagged; no new source requests on reader navigation. Test meaningful failure cases and mutations, not just static screenshots. Real phone/Safari/screen-reader coverage must be reported honestly and is not claimed by a desktop preview.

9. Source links and local basis

Web pages inspected 23 November 2026:

ICS official repository: https://github.com/i-c-stratigraphy/chart

ICS releases: https://github.com/i-c-stratigraphy/chart/releases

Crossref REST API: https://www.crossref.org/documentation/retrieve-metadata/rest-api/

Crossref Crossmark: https://www.crossref.org/services/crossmark/

Smithsonian research discovery page: https://humanorigins.si.edu/research/whats-hot-human-origins

Local project basis read: TIMELINE-DEEP-TIME-PROPOSAL.md rev 1.3 (including Chad’s four-lane decision); TIMELINE-INBOX-AND-CHANGES-PROPOSAL.md rev 2.1; TIMELINE-CATALOGUE-REVISIONS-PROPOSAL.md rev 1.1; TIMELINE-BIG-FIVE-SOURCE-CHECK.md rev 2 and recorded closures. Earlier proposal status paragraphs are historical, not a fresh assertion of live deployment state.

Recommended decisions for Chad: accept this direction; keep the initial prototype on the existing evidence; decide empty-lane default; adopt the proposed review cadence when its execution mechanism is specified. No additional release approval is implied.