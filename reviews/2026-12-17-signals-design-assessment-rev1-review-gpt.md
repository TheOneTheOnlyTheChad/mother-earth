# SIGNALS tiles/central-viewer assessment rev 1 — GPT review

17 December 2026. **Direction supported; REVISE the design before a build go.** The main layout revision follows Chad's new steering, not an implementation failure: Claude prepared rev 1 before receiving the two-sided desktop / viewer-first phone clarification. No production approval or code change is given here.

Reviewed: branch `signals-design-assessment` at `4d8e086e6e58be2ae8989eee155815477759f2f1`, from main `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`; POINTER first, full assessment, all four static PNGs and R12. Remote refs match; assessment and filed GPT brief match their originals/Git blobs. Packet checksums pass; all four loose PNGs equal the ZIP members. None of the branch's changed paths overlaps the 202 served manifest paths. No broad tests or new source research ran.

## Owner steering to carry into rev 2

Chad now proposes proving the approach on SIGNALS, then adapting the successful pattern page by page to Moon, Sun, Timeline and possibly others. He wants tiles evenly distributed on both sides of the desktop viewing area, and on phone below the actual view, like the Earth landing page. This does not resume the paused whole-site Unified Workspace programme or approve changes to other pages.

The useful common pattern is subject selection, a main experience and accessible evidence, with deliberate loading and sound lifecycle control. The actual viewer must suit each page; Timeline may need a wide timeline, while Moon and Sun have different controls. Prove SIGNALS before designing a site-wide framework or migrating the other pages.

## Revisions before D-1

### R1 — Desktop and phone layout (new owner direction)

Replace the desktop single left rail with compact, equal-width tile rails on both sides of a dominant central viewer. Balance the tile distribution while keeping stable order and meaningful grouping; do not shuffle tiles when a different subject is selected. The current 14-tile grouping permits a simple starting proposal: seven left (light/materials, ocean, solid Earth/air), seven right (fields/upper air, Sun/space, human-made). Keep At a glance and All sections in a shared, discoverable navigation position. This is a proposed arrangement, not a fixed future subject count.

Show satellite and audio mockups at realistic desktop widths. The centre must retain enough space for the picture/player, its controls and essential readout; do not shrink it merely to make the rails symmetrical. Preserve aspect ratios and provide a sensible intermediate-width layout.

On phone, show the selected subject's viewer and immediate controls first, with the subject tiles below. Replace the mandatory separate chooser-first route with this default flow; an optional jump to “Choose another signal” can help reach the tiles. Keep methods/table disclosures from putting the chooser below pages of expanded detail. Preserve anchor, Back/Forward and focus behaviour in the revised DOM order. State and show the no-hash initial view; tile selection still must not fetch/play automatically. Do not silently choose a new default source or persist user state as part of this layout decision.

### R2 — Bound the first proof's unsupported routes

D-1 proposes three subjects with lifecycle hooks while every other subject remains routable as its released section. Specify safe behaviour for those unported subjects. Hiding an unported audio/loading section would recreate the very lifecycle problem the proof is meant to solve.

A small first-proof solution is same-tab navigation to the ordinary, unflagged full-page subject for unported subjects and All sections, letting normal page teardown occur. Another explicit safe solution is acceptable, but unported modules must never enter a host-hide path without the required contract. Include route-exit and in-flight/audio checks. Adapt the radar companion too if D-1 hosts it; it is not one of the five old proven modules.

`?design=tiles` is a preview selector, not a deployment safeguard. Keep D-1 on the review branch/local or otherwise approved preview surface; do not publish it on main merely because it is behind a query flag. Review the exact extraction of old host/lifecycle code before treating it as current proof.

### R3 — Carry interpretation-critical context into the actual mockups

The satellite assessment correctly states the thermal-resolution caveat, but its mockups show **35.6 ± 2.4 °C** alongside “one 30 m product pixel” and “60 m cell” without the approximately **100 m independent thermal resolution/resampling** caveat. Wherever temperature is shown, keep that qualification and identify ± as the **USGS estimated uncertainty**, not an error bound. Alternatively show the thermal readout only with its full context in the thermal view. This is a compact placement fix, not a request for a new data feature.

The combined Ionosphere tile currently carries Observed + Modelled but only the ionogram's 2 May 2024 date. Distinguish its two entries/times: the permitted historical station image and the GloTEC model explanation (15 Dec 2026 frame, displayed on Earth). Do not let one date or classification label appear to describe both. Keep the shared subject if useful; preserve `#ionosphere`, `#glotec` and the explicit Earth-page link. Do not move the Earth globe layer into SIGNALS without a separate assessed scope.

## Decisions and answers

| Topic | GPT recommendation |
|---|---|
| D1 | Revise to the latest desktop/phone direction above. No D-1 build go yet. |
| D2 / grouping | Domain grouping is useful and does not itself assert causality. Keep labels precise and the current numbering. Avoid inventing relationships or using equal frequency as evidence of one. |
| D3 / tile text | Compact tiles are sensible. Prove essential label/date legibility on both rails and on phone; do not rely on hover for meaning. |
| D4 / loading | Preserve deliberate Open actions and no automatic audio. Static icons/labels can aid discovery; data thumbnails would need a separate disclosed loading decision. |
| D5 / pause | Pause with playhead retained is appropriate for switching; return stays paused. Existing Stop-and-rewind remains a distinct action. Cancelling incomplete loads remains distinct from pausing ready audio. |
| D6 / phone controls | Under the picture/player is reasonable; keep controls near it and touch/keyboard usable. Tiles follow the viewer. |
| D7 / initial view | Rev 2 should show and specify the initial view rather than leave a chooser-first assumption. Keep existing direct links authoritative and no automatic fetching. |
| D8 / retained subjects | Three is a **provisional subject-count cap**, not a measured memory budget. Account for secondary viewers and decoded image/audio/canvas buffers; measure worst-case retained resources and release behaviour before accepting the complete-preview budget. A lower bound may be needed on constrained devices. |
| D9 / reuse | Recommend selectively porting the five reviewed lifecycle adaptations/patterns onto a fresh SIGNALS-only branch when Chad authorizes D-1. Independently confirmed those five main files still equal their old merge-base versions. This supports reuse feasibility, not automatic acceptance of the new host. Do not merge/cherry-pick the whole paused programme or its unrelated records/routes. Re-run focused lifecycle and fault checks against current code, including radar and new routing. |
| D10 / staging | The three-subject proof is a sensible next implementation stage **after** the revised design is reviewed and Chad gives the separate go. First prove the difficult transitions, then extend; other pages come later on their own decisions. |

The “nothing else loading or playing” load-line claim must be derived from actual tracked state if used; a static mockup sentence is not a guarantee. Prove no hidden work, late-result adoption, audio overlap, restoration at visible size, accessible focus, and full-page fallback/host-init failure handling. A three-subject proof is not evidence for all remaining modules.

The mockups are clear static proposals with labelled stand-ins. They are not render/lifecycle/performance/accessibility test results. Most meaning and evidence placement is sound; no implication of live data was seen in the shown satellite/audio experiences. The remaining science, source, credit and quality details still require the planned statement-to-placement and capability checks against actual implemented viewers.

## Backlog and budgets

**R12 is appropriately parked** and matches the intended per-source freshness/permissions/usefulness/retention/cost investigation. Keep it separate from the UI proof; no feed, schedule, acquisition or infrastructure work starts here. Historical examples remain useful; update cadence should suit each quantity rather than promise continuous streaming everywhere.

The known tight caps are honestly disclosed. Measure the preview and propose revised caps before RC; this review grants no numerical increase. Any performance or retained-resource claims need measurements for the actual preview and attribution to the tested environment.

## Next handoff

File this review unchanged, record Chad's latest steering as a new dated owner decision, and produce assessment/mockups rev 2 addressing R1–R3 plus the decisions above. Preserve rev 1 and its evidence. Return for focused review; no implementation yet. C1 public protections/gates, the private source, all paused Workspace branches and the in-force GloTEC 202-path pins remain unchanged. The later page-by-page application is recorded direction, not authority to start Moon/Sun/Timeline now.
