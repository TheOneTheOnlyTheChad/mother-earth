# SIGNALS satellite section — worked experience proposal

16 December 2026. GPT's design proposal, requested by Chad following his confirmed SIGNALS experience direction. No implementation or release authorised. Source basis: current released `signals.html#em`, `signals-landsat.js`, the Landsat SOURCE/places records, and the existing Sentinel-2/Sentinel-1 comparisons. The local branch preview retains the released satellite section; GPT opened its natural-colour, near-infrared and thermal views in the browser during this design exercise.

## Intended experience

Entry title: **Cape Town beyond visible light**.

Short introduction: **Explore one satellite overpass in four views. See reflected light outside human vision and surface temperature retrieved from emitted thermal radiation.**

Persistent context: **Historical · Landsat 9 · 25 November 2025, 08:35:58 UTC / 10:35:58 SAST · Cape Town and the peninsula**. Observed satellite data; thermal values are USGS surface-temperature retrievals. Do not imply that all display values are unprocessed direct measurements.

The user should first recognise the landscape, then discover how changing measured bands reveals a different property. The interaction teaches the meaning of the data. Frequencies, source tables and processing details remain available as a deeper view.

## First journey, using existing capabilities

1. Choose “Beyond visible light” from compact subject navigation. Keep the precise heading and source explanation inside the subject; preserve the existing `#em` link.
2. See the place, date, short premise and a clear **Open satellite view** action. Preserve deliberate loading and honest load/failure states. Request the selected assets only; do not introduce silent preload of companion comparisons.
3. Open on the existing natural-colour image, fitted without distortion to the available main viewing area. Keep the four view choices near the picture and make the current choice unmistakable.
4. Switch to near infrared. Retain the same place and selected reference location, show its false-colour mapping, and supply one brief cue about what that mapping reveals. Switching views changes what was measured/displayed; it does not advance time.
5. Choose one of the eight existing reference places to mark its source location and inspect the relevant quantities. Present the selected reference's short readout near the image, with the complete eight-place table behind an accessible disclosure.
6. Switch to surface temperature. Keep the same selected reference and explain emitted thermal radiation, surface-skin temperature, uncertainty and the thermal instrument's coarser independent resolution.
7. Open a deliberate companion comparison if desired: Sentinel-2C, then separately Sentinel-1A radar. Show each acquisition time and its different measurement basis before comparing it with Landsat.
8. Return to the subject chooser without losing navigation history or leaving hidden viewers/audio/work running. Exact retained state and resource behaviour need a reviewed implementation contract.

## Proposed main viewer states

| View | What the user does | Immediate interpretation | Essential context |
| --- | --- | --- | --- |
| Natural colour | Recognise the coastline and choose a reference place | Reflected visible-light bands mapped to display red, green and blue | Corrected surface reflectance and a fixed stretch; an image representation rather than a literal human-eye reconstruction |
| Near infrared | Switch while staying over the same landscape | Near-infrared reflectance is mapped to red; vegetation can appear bright red in this mapping | It is reflected sunlight, not heat; red is an assigned display colour |
| Shortwave infrared | Compare the same landscape through another measured band combination | Different materials have different reflectance across these bands | State the actual band-to-colour mapping; do not infer mineral identity, moisture or a cause from colour alone |
| Surface temperature | Inspect a named reference point and the temperature legend | Thermal emission supports a USGS estimate of surface-skin temperature | Not air temperature; retain estimated uncertainty, quality exclusions and native thermal resolution |

The four buttons can remain scientifically familiar: **Natural colour · Near infrared · Shortwave infrared · Surface temperature**. Put their short explanatory cues immediately under the selected view; provide the complete numerical band definitions on demand. Do not invent a continuous wavelength slider: the instruments sample discrete bands with gaps.

## One concrete reference-place example

Select **Kirstenbosch Garden**, one of the existing eight reference locations. The released table reports red-band reflectance 0.0479 and near-infrared-band reflectance 0.4390 for its selected 30 m product pixel. A compact readout could show those named values while the near-infrared image explains that band 5 is mapped to red. This illustrates differing band reflectance at that reference; it is not a plant-health diagnosis or an identification of all vegetation in the image.

The same reference table gives surface temperature **35.6 ± 2.4 °C**, where ± is the USGS estimated uncertainty and not a proven error bound. Keep the historical acquisition time attached. The displayed picture has 60 m cells; the reference values are from one 30 m product pixel; thermal measurement has about 100 m independent resolution and was resampled in the supplied product. Selecting a point must not imply new independent 30 m thermal detail or an average over the displayed cell.

This proposal uses only the existing eight reference places. It does **not** promise arbitrary-pixel numerical inspection. That would need a separately assessed data and processing change.

## What stays visible, and what opens on demand

Always near the viewer: active view, time/place, units or band-mapping explanation, its fixed scale where relevant, quality masking/marking, selected reference marker and meaningful readout, required credit and clear route to evidence. High-aerosol marking remains enabled by default for the relevant optical views, with its warning; missing/excluded pixels keep their reason treatment and are not filled with invented detail.

Accessible detail: full eight-place table, exact bands/wavelengths/frequency conversion, complete processing/stretches, source hashes, retrieval records, exclusions and caveats. Required permissions/acknowledgements must remain in the placements their terms require. Technical byte counts can be secondary load information rather than the main invitation, while actual load state remains visible.

The current module's opening experience contains all of these facts, but long paragraphs, a tall image and the full table distribute the task over a large scroll. This is a proposal to bring the active picture, selected-place readout, controls and interpretation into a coherent viewing area; it does not delete scientific content.

## Companion comparisons

Sentinel-2C is approximately 14 minutes later on the same morning; Sentinel-1A radar is approximately 33 hours later. Retain the exact source times already recorded by their modules. They are not simultaneous alternate eyes on precisely the same moment. Their grids, masks, processing and quantities remain distinct; radar backscatter is not optical brightness or temperature. Do not turn a difference into a change detection or causal claim without separate evidence.

Preserve existing comparison assets, permissions, quality overlays, reference selections and lifecycle safeguards. A spatial reveal between appropriately aligned existing pictures could be proposed later, but no crossfade through unmeasured wavelengths or temporal interpolation is implied by this example.

## How to judge a future mockup

- A user can identify the place, date, selected measurement and next action without reading the full methods.
- The selected image, controls and reference readout remain easy to use together on desktop and narrow screens.
- Switching bands visibly changes the view and immediately explains the mapping; colour is not mistaken for human sight, heat or a scientific diagnosis.
- The eight-place table and evidence are easily reachable; essential quality and uncertainty information remains beside the display.
- Existing reference values, pictures, masks, sources and acknowledgements are preserved; comparison times stay distinct.
- Deep links and Back/Forward work; loading, cancellation, focus, keyboard access and screen-reader descriptions are designed and tested. No unwanted audio or background work.

The next design step would be a reviewable layout/mockup of this journey, followed by Chad's choice of how it fits the paused Workspace programme or another explicitly selected UI scope. This document itself does not authorise either implementation route.
