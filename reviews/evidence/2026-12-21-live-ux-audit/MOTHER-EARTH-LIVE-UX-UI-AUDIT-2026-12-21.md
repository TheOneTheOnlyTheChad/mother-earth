# Mother Earth — independent live UX/UI audit
Date: 21 December 2026  
Site: https://theonetheonlythechad.github.io/mother-earth/  
Scope: review only; no repository, deployment, collector, source data or site-content changes.

## Verdict

The tested live paths were functional. All seven requested pages activated their JavaScript layouts, and representative controls worked. The default viewers are materially different from the optional full-page layouts. This audit found one definite explanatory-copy error, plus specific layout frictions and optional design improvements. No blocking failure was observed in the controls exercised; that is not an exhaustive regression pass.

Preserve deliberate loading gates, the bare Earth start, observation dates, coverage qualifications, evidence labels and source access. There is no basis here for a wholesale rewrite.

## Test environment and limits

- Main browser: connected Chrome, with JavaScript and working WebGL.
- Desktop viewport measured from the page: 1470 × 801 CSS pixels.
- Narrow viewport measured from the page: 390 × 844 CSS pixels.
- Waited for active viewer navigation and rendered content, rather than treating the initial document as the finished layout.
- All seven default pages were inspected at both widths. Their document scroll width was 390 CSS pixels in the narrow states sampled.
- No real phone, touch hardware, Safari, Firefox or screen reader was tested.
- No performance benchmark, contrast audit, network-byte audit or scientific recalculation was performed.
- Deliberate off-by-default behaviour was exercised through normal controls. Network requests were not independently instrumented to prove every loading promise.
- Checked console output at representative stages; no errors/warnings were returned by those sampled checks. This does not establish that every feature is error-free.
- Initial viewport attempts affected an unused temporary tab. Those screenshots remained desktop-sized and are explicitly named as desktop attempts. The temporary tab was closed, then the actual audit tab was verified at 390 × 844 before narrow testing.
- A separate cloud Chrome fallback was attempted while diagnosing emulation. It had no supported viewport-resize capability and displayed the site's “The globe needs 3-D graphics” fallback. That is an environment limitation, not evidence that the working desktop globe is broken.
- One tool navigation rejected a relative URL. The visible full-page link subsequently navigated successfully; this is not a site defect.
- The browser viewport was restored and the working audit tab returned to Earth now with no layers selected.

## Coverage and observed results

| Page | Default live layout and representative checks | Narrow check | Result |
|---|---|---|---|
| Earth now | Globe and side readings rendered. Opened Layers, enabled earthquakes, verified count/key update, closed with Escape. | Globe rendered; opened drawer, enabled earthquakes and closed it. | Tested path passed. Fire data unavailable was explicitly labelled unknown. |
| Timeline | Active time explorer; selected Last 400,000 years; opened Omo I evidence inspector; closed with Escape. | Scale controls wrapped; opened the Omo I inspector, read dated evidence and closed it. | Tested path passed. |
| Moon | Active tile viewer; Far side; selected Height, explicitly loaded LOLA, obtained centre readout. | Chooser jump and Height selection worked; Far side remained operable. | Tested path passed; mobile ordering friction below. |
| Sun | Active tile viewer; selected recent-image radio; selected Parker measurements and advanced Later sample from 12:00 to 12:10 UTC. | Recent-image choice worked and showed a dated file-update/retrieval note. | Tested path passed. |
| Tides | Active model layout; First quarter produced 90°/37% model readout; Moon ArrowRight interaction; Play and Pause. | Full Moon produced 180°/100% model readout. | Tested path passed. Percentages are the site's model readouts, not observed coastal tides. |
| Animals | Active archive layout; selected zebra, explicitly enabled its switch; stepped recorded-fix slider, played and paused. | Selected and enabled zebra, producing dated replay controls. | Tested path passed; factual wording issue below. |
| SIGNALS | Active tile viewer; opened GW150914, explicitly loaded data, selected whitened view and enabled detector alignment. | Loaded the same detector data; “Choose another signal” returned to the chooser. | Tested path passed; optional information-order improvement below. |

Audio output was not audited. An available Play button should not be interpreted as a verified listening test. Only the named representative controls were tested.

## Default viewers versus optional full pages

The following visible links were followed and the resulting URLs and content verified:

| Page | Verified optional mode | Difference |
|---|---|---|
| Timeline | timeline.html?design=full | Expanded dated entries, finds, undated account and revision records. |
| Moon | moon.html?design=full | Full set of map/overlay controls together rather than the default tile-selected presentation. |
| Sun | sun.html?...&design=full#parker-data | Expanded spacecraft/instrument content; selected historical time was carried into the link. |
| SIGNALS | signals.html?design=full | Catalogue and the full sequence of scientific sections rather than one selected viewer. |

Earth now, Tides and Animals did not expose an equivalent full-page link in the inspected UI. No guessed query parameter was treated as a supported mode.

The greater length of an intentionally expanded full page is not itself a defect in the default viewer. Full modes were compared on desktop; they were not exhaustively tested at narrow width.

## Finding 1 — confirmed content problem: Animals misstates the rest of the site's freshness

**Page:** animals.html, “Recorded animal journeys” explanatory text.  
**Viewport verified in screenshot:** 390 × 844. The paragraph is also in the desktop document.  
**Priority:** medium; factual clarity.

**Reproduction**
1. Open Animals.
2. Scroll to “Recorded animal journeys.”
3. Read the paragraph beginning “An archive feature.”

**Observed text**
“Every other layer on Mother Earth shows live or regularly updated data.”

That categorical statement conflicts with the dated reference maps, historical instrument examples and idealized models inspected on Moon, Sun, Tides and SIGNALS, as well as dated material on Earth now.

**Recommended direction**
Replace the categorical comparison with a narrowly accurate statement, for example:

“Mother Earth includes current observations, dated records, reference material and models. These journeys are finished studies, replayed against their recorded dates.”

Keep the individual journey dates, fix/path qualifications, source references and future-freshness note.

**Evidence:** screenshots/17-animals-freshness-wording.jpg

## Finding 2 — observed layout friction: Moon puts explanation before the visual on narrow screens

**Page:** moon.html, default Picture view.  
**Viewport:** 390 × 844.  
**Priority:** medium usability opportunity; not a broken control.

**Reproduction**
1. Open Moon at 390 × 844.
2. Wait for the tile viewer and globe to render.
3. Inspect the initial screen without scrolling.

**Observed**
After the page introduction, the stacked viewer begins with the “About this view / Picture” block. The Moon itself is only partly visible near the bottom of that first screen; its rotation/zoom controls require further scrolling. Sun uses a different ordering, placing its viewer controls before its explanatory detail.

**Recommended direction**
Keep a compact title, evidence badge and date above the globe; place the visual and its controls before the longer About text. Preserve the explanation in the same view or an expandable panel. Do not auto-load optional science products.

This is a recommendation about priority/order, not a claim that the globe fails to load.

**Evidence:** screenshots/13-moon-narrow.jpg; compare screenshots/14-sun-narrow.jpg

## Finding 3 — optional preference: reduce the initial metadata weight in the SIGNALS viewer

**Page:** signals.html#gw, default viewer, before data loading.  
**Viewports:** 1470 × 801 and 390 × 844.  
**Priority:** low-to-medium; editorial/layout preference.

**Reproduction**
1. Open the default SIGNALS page.
2. Select Gravitational waves.
3. Inspect the unloaded viewer and its expanded “The event at a glance” content.

**Observed**
The viewer correctly preserves an explicit Show-data gate. It also presents a substantial location explanation and expanded technical event table. On the narrow layout, the Show-data button is visible in the first screen but much of that screen is explanatory material. On desktop the event table occupies the lower part of the unloaded viewer.

**Optional improvement**
Keep the essential event date, detector locations, evidence type and loading-size notice visible. Consider making the longer event table collapsed by default and placing a short “What you will see” sentence beside the load control. Keep the complete table one action away.

This is not a recommendation to remove provenance or auto-fetch data. The loaded plots and tested processing controls worked.

**Evidence:** screenshots/06-signals-open-desktop.jpg; screenshots/08-signals-narrow-viewer.jpg

## Finding 4 — optional preference: standardize the label for returning to the main view

**Pages:** global navigation plus Moon, Sun and Animals return links.  
**Viewports:** desktop and narrow.  
**Priority:** low.

**Reproduction**
Navigate among the pages and compare the main navigation label with the local return links.

**Observed**
The same destination is called “Earth now” in the main navigation, “Back to Earth” on Moon/Sun and “World View” on Animals.

**Optional improvement**
Use a consistent primary destination name, for example “Back to Earth now.” Preserve any necessary distinctions in explanatory copy. The links themselves worked; this is naming consistency, not broken navigation.

## Operational observations, not UI regressions

- Earth now's Fire detections card showed unknown/unavailable data and reported an empty collector response. It explicitly said this was not a validated zero. Retain that distinction; investigate collection health separately if desired.
- Earth imagery was visibly dated 19 December 2026. The interface identified it as dated, not live; it should not be classified as a UI failure merely for having a different date from the page clock.
- Sun's recent-image note gave a file update and hub retrieval time and stated that the file did not specify observation time. Preserve those distinctions.
- The cloud browser lacked WebGL. The site explained that limitation and offered access to readings rather than presenting a blank unexplained globe.

## What is working and should survive further work

- Deliberate bare/off state and explicit data-loading actions.
- Clear state differences between selected subject and loaded/drawn data.
- Tile-selected central viewers on Moon, Sun and SIGNALS.
- A purpose-specific time explorer on Timeline; do not force it into a globe layout.
- Explicit dates for archived journeys and instrument records.
- Clear distinction between observed records, calculations, models and reference material.
- Accessible alternatives exercised here: lunar rotation buttons, time-step buttons, tide keyboard input and recorded-fix stepping.
- Functional narrow record inspector and navigation.
- Separate optional full pages for users who want the expanded material.

## Suggested order, with no implementation authorization

1. Correct the Animals freshness sentence.
2. Review Moon's narrow content order against Sun and the main page.
3. Decide whether to collapse the longer SIGNALS event table by default.
4. Standardize return-link wording when next touching navigation.

Do not make these changes solely from this report without the current project review process. No new collector, automatic loading, source reinterpretation or wider rewrite is justified by these findings.

## Evidence notes

SCREENSHOTS.json records the captured screenshot files, sizes and SHA-256 fingerprints.

- 07-* files are desktop screenshots from the initial unsuccessful viewport attempt.
- 09-earth-narrow-initial.jpg and 16-animals-narrow.jpg captured transient loading states. Their later controls and loaded globe states were checked; these images are not evidence of persistent rendering failure.
- 12-timeline-details-and-moon-narrow.jpg contains the Timeline inspector only; the subsequent automated close action encountered two Close-labelled controls and stopped before the intended Moon screenshot. The explicitly labelled close button was then used successfully.
- Screenshots were captured during normal interaction; a scrolled page partly beneath its sticky header is not, by itself, treated as a defect.
- No contrast ratios, load-duration measurements, network transfer totals or usability-study results are asserted.


