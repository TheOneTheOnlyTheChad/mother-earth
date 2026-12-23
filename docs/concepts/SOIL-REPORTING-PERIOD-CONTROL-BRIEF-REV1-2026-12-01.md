# Mother Earth — Soil reporting-period control

Revision 1 · 1 December 2026 · GPT for Chad and Claude.

**Queued proposal brief. Do not start on receipt.** No change to the active programme or existing queue is implied. Chad gives a separate go before proposal work, and a later go before building.

## Existing capability and proposed addition

The released **Organic-soil emissions (modelled)** globe draws the **2021–2024 yearly average** only. The soil inspector and Everything-here row already provide all five reporting periods behind “Show all reporting periods”. They do not offer a globe period selector.

Assess adding a small, accessible period selector to the existing emissions layer so earlier reporting periods can be explored spatially, one at a time.

Read fresh main, STATUS, REGISTER, `soil.js`, its `index.html` integration, Sources and the existing soil proposal/tests before proposing changes. Reuse the pinned `assets/soil/g4-soil-v1.0.1.json`:

SHA256 `c5c01ff5a4300ace1e7348d6d25edb079ea424810e70d50a291afd0ffadb30cf`.

It already contains **2001–2005, 2006–2010, 2011–2015, 2016–2020 and 2021–2024**. No new source acquisition, raster processing, table rebuild or hub route is expected.

## Behaviour to propose

- Default to **2021–2024**, retaining the off-by-default layer and existing component controls. Show **drained or burned separately**, never combined.
- Use a labelled native selector unless an existing accessible control is clearly better. No animation, autoplay, trend line, difference map or interpolated year slider.
- Values remain **yearly averages**, in tonnes CO₂e per year per whole 4° cell. The last reporting interval has four years and the others five; do not divide the already annualised values again or imply these are period totals.
- Preserve the existing fixed bins, colour ramp and units across every period and component. Do not rescale colours to each selection.
- Keep the selected period consistent in the globe polygons and hover labels, key, layer/card captions and counts, and soil inspector. Update an already-open inspector as well as one opened later. Preserve the selected cell and keyboard focus.
- Carry the existing warning beside the control or immediately associated explanation: differences between periods are **not measured local change**; input coverage/timing and static infrastructure can affect them. This is not the separate queued soil-carbon stock-change feature.
- Preserve model-zero, incomplete positive/zero, unknown/no estimate, no mapped organic soil, outside-domain and unavailable-table distinctions. Check period validity before applying sparse-table omission rules. Use the chosen period's coverage and values; never reuse the latest period's colours or counts with an earlier label.
- Period selection uses the already validated table. It must not trigger another source/data request or turn the layer on silently. Specify what happens on off/on and page reload; recommended: retain selection within the page session and reset to 2021–2024 on a fresh load, with no new persistence mechanism.

## Everything-here behaviour — make the decision explicit

Recommended first scope: **keep Everything here on its existing 2021–2024 summary**, explicitly labelled, with all five reporting periods in its existing disclosure. It remains available independently of whether the globe layer is on. State that its summary does not follow the globe's period selector.

The soil-specific inspector follows the globe's selected period. If it links to Everything here, the destination's own 2021–2024 label must prevent an apparent silent period switch. Keep the latest-summary period and selected globe period separate in code; do not mutate a shared default and accidentally change place-panel behaviour.

An alternative where Everything here also follows the selection may be proposed, but must define the layer-off/default behaviour and shared-panel implications for Chad to choose before build.

## Small proposal and checks

Return a bounded proposal naming the state/control design, exact affected files, Everything-here decision, initial-byte impact and relevant regression tests. Include any narrow Animals pin maintenance and Sources/REGISTER wording that a later RC would need. No new top-level tab is assumed.

The future preview should prove:

- all **five periods × two components** use independently checked pinned-table values and the same fixed bins;
- globe, hover, key, counters and the open/new soil inspector agree after switching; old values/labels cannot linger;
- Everything here obeys its explicitly chosen policy, with the layer both on and off;
- incomplete, model-zero, unknown, no-soil, invalid-period and failed-table fixtures remain distinct;
- rapid selection changes, switching during loading, layer off/on and failure/retry do not revive stale rendering;
- selector keyboard operation, visible focus, narrow layout and retained cell selection work;
- period changes make no extra data requests, and the source table remains byte-identical;
- existing soil, place-panel and affected shared-page checks remain meaningful, with deliberate regressions for wrong-period values, stale labels and changed colour thresholds.

**Authority:** proposal only when Chad later starts it. No build, data download, collector, hub change, merge, deployment or release is authorised. A preview needs its own go and independent review; production still needs Chad's exact-candidate Approve line.
