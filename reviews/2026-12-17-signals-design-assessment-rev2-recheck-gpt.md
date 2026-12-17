# SIGNALS design assessment rev 2 — focused GPT review

17 December 2026. **PASS for proceeding to the bounded D-1 branch-only proof, if Chad gives the separate build go.** R1–R3 are addressed at design level. The refinements below are acceptance conditions for that proof; another complete static-mockup round is not needed before starting. This is not an implementation, accessibility or production PASS.

Reviewed candidate: `signals-design-assessment` at `2dd13794e4687f81620b598570ab07da92d6e1ee`, from main `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`. POINTER first, full rev 2 assessment and all six supplied static PNGs (1440 satellite/audio, 1280 thermal, 1024 satellite, 390 satellite/welcome). Identity and preservation checks are in the evidence ZIP. No implementation or production operation was performed.

## Findings resolved

- **R1:** the stable 7 + 7 desktop rails, central viewer, intermediate stacking and viewer-first phone with tiles below reflect Chad's new direction. No-hash welcome avoids a silent default source/load. The visual layout is coherent enough to test with the actual modules.
- **R2:** the first proof hosts satellite (including freshly adapted radar), underwater sound and gravitational waves; unported subjects and All sections leave via same-tab normal full-page navigation rather than hiding unadapted modules. The flag is explicitly not production protection. The preview remains on its branch/local surface. Prior lifecycle work is selectively ported and re-tested against current code; three subjects retained is only a provisional count pending resource measurement.
- **R3:** temperature is confined to the thermal readout with USGS estimated-uncertainty and approximately 100 m independent-resolution/resampling context. The ionosphere tile separately dates and classifies its station image and GloTEC model explanation/Earth-page link.

## Refinements to implement and demonstrate in D-1

### 1. Make the phone welcome compact

The supplied 390 px welcome has a two-column “Reading the tiles” key with a wide label column. Its explanation wraps almost one word per line, making the welcome roughly a screen tall before the subject choices begin. This undermines discovery despite the correct overall DOM order.

Stack each chip with its short explanation on phone, or place the explanatory key in a clearly named optional disclosure. Keep the actual selected-view time/class/units/quality context visible. A short welcome and a clear subject jump are enough; the no-hash view need not teach all labels before someone can choose a signal. Reduce repeated introductory/technical prose above the active picture/player where it does not carry essential meaning. Keep the selected view and immediate controls easy to reach; test actual phone-height viewports, not only full-page screenshots.

Do not remove interpretation-critical thermal, transformation, permission, attribution or quality wording to shorten the page. Tables/methods can remain folded as proposed. On the loaded satellite phone view, choices being about 2,100 px down is not automatically a failure, but the direct “Choose another signal” link must actually move focus and scroll to usable choices.

### 2. Keep the logical viewer-first keyboard order and prove it

A centre/viewer-first DOM can remain. A focus sequence is not required to match left-to-right screen position exactly when it preserves meaning and operation; W3C's explanation explicitly includes a main-content-first arrangement with navigation visually positioned to its left. This supports the approach, not a conformance finding for an unbuilt page.

Add early keyboard-reachable links for **Skip to viewer** and **Choose a signal**, visible on focus; provide labelled viewer/subject-navigation regions. Choosing a hosted tile focuses the selected heading, then proceeds through its visible controls. The subject jump must reach the chooser and its next useful link. Preserve a clear selected indication; hidden content must be unfocusable. Test Tab/Shift+Tab, both skip routes, all three hosted subject switches, full-page exits, Back/Forward and visible focus at desktop/phone widths. Avoid positive-tabindex ordering or duplicated interactive tile trees merely to imitate the visual columns.

Primary guidance read for this review: [W3C Understanding Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html), especially Intent and its main-content-first example; [W3C Understanding Bypass Blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html). The guidance allows several logical orders; the actual proof still needs meaningful keyboard operation and accessible structure. No screen-reader or accessibility certification has run here.

### 3. Use product-facing status text

Continue deriving loading/playback state from the actual host state, but keep internal expressions such as “Status (read from tracked state)”, “code about 22 KB”, or raw “playing: 0” out of the normal exploration flow. Use concise useful states such as loading, ready, paused, released and failed; retain the meaningful size before an Open action and put further diagnostics in details. Transformation, time and required interpretation labels still travel with the affected visual/player. Test the underlying state rather than relying on a reassuring static sentence.

### 4. Make the proof's routing/request promises precise

For **hosted subject selection**, assert no subject-data fetch or playback until its Open action. For an **unported full-page link**, normal document/script navigation requests are expected; assert released loading behaviour and teardown instead of an impossible blanket zero-network promise. Update the preservation/test wording accordingly.

Back from the full page must restore the flagged host's selected hash, a useful focus/scroll position and truthful ready/paused/released/not-loaded state. It must never resume sound or revive a cancelled request. Test both real bfcache restoration and an ordinary reload/back path. No new persistent storage or promise of playhead/data retention across a document teardown is required; retained state inside a live host session remains as proposed.

## Answers to the focused questions

1. **Keyboard order:** viewer → left subjects → right subjects is a defensible logical sequence with the skip routes/regions and tests above. No structural redesign is demanded on this evidence.
2. **Rail balance:** keep equal-width rails and stable domain grouping. Seven each is a sensible current split. Do not pad cards, truncate dates or dynamically move subjects merely to make the bottom edges level; the two-entry ionosphere card naturally needs more room.
3. **Thermal readout:** keep temperature in its own view with the full context. No need to repeat it in NIR. The existing full reference table remains available.
4. **Ionosphere:** the separately dated two-entry tile is clear enough. Keep `#ionosphere` and `#glotec` targeting the appropriate block, and clearly identify GloTEC's Earth-page destination. No additional tile or relocation of the globe layer is needed now.
5. **Back:** route restoration plus useful focus/scroll and safe, honest resource state is necessary. The hash alone does not prove bfcache/lifecycle safety; no extra persisted application state is mandated.

## Scope and next gate

Recommend Chad authorize D-1 only: a fresh SIGNALS-only preview branch; satellite with both comparisons, underwater sound/whole-day and gravitational waves; selective five-module reuse and fresh radar lifecycle; the refinements above; focused preservation/lifecycle/routing/fault checks and measured retained resources/byte costs. Return the exact preview and evidence to GPT before D-2 or RC. Scope remains three hosted subjects; no other-page migration or site-wide framework is approved.

The mockups show a sound starting structure, not the finished experiential design. The proof should establish whether choosing a view and noticing the phenomenon feels straightforward in practice. Keep essential evidence close while shortening repeated explanation. R12 remains parked, C1 public protections/gates remain intact, Unified Workspace and its branches stay paused, GloTEC stays a dated frame, and no collector/feed/schedule/source acquisition starts. Existing size caps remain in force until Chad accepts disclosed measured replacements. Production still needs a later exact-candidate Approve line.
