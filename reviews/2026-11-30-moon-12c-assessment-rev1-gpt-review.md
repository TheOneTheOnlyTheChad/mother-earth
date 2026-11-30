# Moon 12c terrain displacement — feasibility assessment review
30 November 2026 • GPT independent review

**Verdict: REVISE the assessment and B-1 plan before running the experiment.** The basic feasibility finding is supported. I support considering **B-1, a bounded offline comparison**, rather than rejecting displacement solely from the present estimates. **A, not pursued, also remains a legitimate owner decision.** No production build or integration is approved.

The required revision is focused documentation/calculation work, not another acquisition or broad suite run. It should answer R1–R3 below and return for recheck.

## Material and independent checks

Reviewed:
- `docs/concepts/MOON-TERRAIN-DISPLACEMENT-ASSESSMENT.md`, rev 1.
- `docs/research/moon-12c/assess_12c_1.py` and `assess_12c_1.out.json`.
- Main `a0260c2`; Mac `_review/moon-12c-assessment/`.

All three supplied file checksums match. I retrieved the same three files directly at `a0260c2`; their bytes match the review copies. I reran the assessment script against the retained released grid and dated-path file: the output reproduces **byte for byte**.

I independently checked the projection and geometry estimates, read the current page's ambient-light and shader code, and inspected tagged primary source for globe.gl 2.45.0, three-globe 2.45.6 and three.js r187. No displacement rendering, device benchmark or page change was performed.

Supported findings:
- The released grid identity, −8,729 to +10,553 m range, 19,282 m total range and standard deviation about 2,204 m.
- GPU displacement support in the material, with a denser mesh required for finer geometry.
- Ambient-only lighting, and the existing custom shading's use of undisplaced sphere coordinates.
- CPU mesh raycasting does not automatically follow material-only GPU displacement.
- Overlay/polar handling and picking need explicit design.
- The vertex counts and the approximately **15.6× / 62.2×** vertex-count increases for 1° / 0.5° are correct; those ratios are not measured frame-time multipliers.

Reproducing the script confirms its arithmetic and inputs, not the validity of every inference drawn from them.

## R1 — correct the visibility and screen-space claims

### R1a. No directional relief shading is not the same as no visible interior effect

The main lighting limitation is real: displacement does not automatically produce normal-based hillshade, crater shadows or a new physically modelled terminator under this page's ambient lighting.

However, the absolute statements that the disc's face would look unchanged, or that visible relief must be confined to the limb, are too strong. Geometry changes can alter projected texture positions, parallax and occlusion away from the limb. The size of those effects has not been rendered here.

Use wording such as:

> The current lighting adds no directional relief shading. Silhouette, projection/parallax and possible occlusion effects remain to be tested; we have not established how visible they are across the disc.

Likewise, replace “exaggeration is required” with “exaggeration may be useful for legibility.” True-scale visibility has not been tested. **Include a ×1 control in B-1**, alongside the undisplaced baseline and ×5/×10 candidates.

Computed hillshade or changed lighting remains a separate option C. Do not add it to B-1 by implication.

### R1b. The screen calculation misses a perspective factor

The script calculates the projected radius of a sphere correctly, then uses projected radius / physical radius as the radial-displacement sensitivity. At finite camera distance, those are different quantities.

For focal length in pixels `f = H / (2 tan(FOV/2))`, physical camera distance `d` and shell radius `s`:

- projected tangent radius: `p(s) = f s / sqrt(d² − s²)`;
- sensitivity: `dp/ds = f d² / (d² − s²)^(3/2)`.

Under the stated camera assumptions, the corrected local sensitivity is about **0.126 px/km** at default desktop distance, rather than 0.114; at closest zoom it is about **0.556 px/km**, rather than 0.309.

As a diagnostic, projecting hypothetical concentric shells at `R + E h_min` and `R + E h_max` gives:

| Setup | Projected reference radius | Global radial-envelope span at ×1 / ×5 / ×10 |
| --- | ---: | ---: |
| Desktop, 560 px, distance 3.2 R | 197.5 px | 2.43 / 12.16 / 24.34 px |
| Phone-width assumption, 300 px, distance 3.6 R | 93.0 px | 1.12 / 5.60 / 11.20 px |
| Closest, 560 px, distance 1.5 R | 537.1 px | 10.74 / 54.07 / 109.35 px |

**These are shell-envelope calculations, not predicted relief in a particular view.** The global minimum and maximum need not occur on its visible limb, and a coarse sampled mesh may not retain them.

Update the script and table, and label the assumptions and envelope meaning.

### R1c. Closest zoom is not a useful limb-visibility test by itself

At the stated closest setup, the projected radius is approximately 537 px in a 560 px square. The nearest reference limb is farther from the centre than even a corner of the viewport: `537 > sqrt(280² + 280²)`. The reference outline is therefore outside that centred view.

Keep closest zoom if useful for interior projection effects, but **add an intermediate, limb-visible setup** and distinguish it from the cropped close-up. Do not promise a visible 30 or 60 px limb effect in a viewport where the limb is not shown.

## R2 — distinguish conservative bounds from actual conflicts, and define picking against rendered geometry

### R2a. The ×6.15 figure is an envelope threshold, not a demonstrated path crossing

The calculation divides the lowest path radius above the reference sphere by the global highest terrain. That gives a useful conservative bound:

> Below about ×6.15, even the highest grid value remains below the lowest sampled orbit altitude in radius.

Above that threshold, the global envelopes overlap. It does **not** establish that a peak actually intersects or visually crosses this path: location and view matter, and the relevant terrain may be reduced or missed by mesh sampling.

Replace the affirmative “peaks cross it”/“would rise through it” statements. Do not interpret the bound as an actual clearance measurement. Hiding the dated path in a potential height-only mode remains a reasonable proposal even at ×5.

The 1.554% figure is a share of global non-withheld grid cells. It establishes a potential marker conflict, not the share of the actual 5,813 displayed returns that would be buried by a particular rendered mesh. Keep those populations separate.

### R2b. Picking must agree with the surface actually drawn

The CPU/GPU disagreement is real. But ray-marching the full-resolution grid is not automatically a correct fix when the GPU displaces only a 1° or 0.5° triangulated mesh. A continuous full-grid surface and that coarse piecewise-triangular surface can intersect the same ray at different locations.

Before any later production proposal, require a clear agreement contract:
- CPU intersection uses the displaced rendered mesh, or an explicitly equivalent representation.
- Texture sampling, filtering, seam wrap, pole treatment and withholding agree between rendering and picking.
- The ray can reject points beyond the displaced horizon and handle rays hitting terrain outside the reference sphere's outline.
- Tests cover near-limb and negative-height cases as well as central and positive-height cases.

This does not require building production picking in B-1. It requires correcting the claim that a raw-grid ray-march alone solves it.

The first-order `raise × tan(angle)` table can remain as a labelled rough diagnostic, but define the angle and projection assumptions. It is not a generally valid near-limb raycast result. For example, at distance 1.5 R the reference-sphere horizon is at about **48.2°** central angle, so 60° and 75° central-angle surface points are already hidden in that view.

Also carry geometry bounds/frustum culling as an implementation concern: GPU-displaced vertices can extend outside CPU-side reference bounds.

## R3 — correct memory accounting and make B-1 a useful bounded comparison

### R3a. Geometry memory

The table assumes 32-bit indices for every mesh. At 1° the 65,341 vertices fit within 16-bit indexing. With the actual triangle count, the usual indexed position/normal/UV payloads are:

| Spacing | Vertex payload plus index payload |
| --- | ---: |
| 4° | 181,472 B |
| 1° | **2,864,192 B**, about 2.86 MB |
| 0.5° | **14,532,512 B**, about 14.53 MB |
| 0.25° | 58,095,392 B, about 58.10 MB |

These are typed-buffer payloads, excluding object/driver overhead and temporary copies. CPU and GPU copies must remain separately labelled estimates. The 0.5° cost finding remains substantial.

### R3b. renderer.info does not report memory bytes

In the inspected three.js implementation, `renderer.info.memory` exposes **geometry and texture counts**, not allocated memory in bytes.

B-1 should report:
- actual attribute and index `byteLength` totals;
- texture dimensions, format, type and mipmap policy, with estimated bytes;
- renderer object counts before/after and after cleanup;
- CPU payload estimates separately from GPU payload estimates;
- no claim to have measured total VRAM or driver allocation.

### R3c. Revised B-1 minimum contract

Keep this an offline visual/cost experiment, not a page feature or an integration exercise.

Before running:
1. Declare fixed camera, viewport, pixel ratio, source/grid pin, views, texture mapping/filtering, missing-data treatment and exaggeration levels.
2. Include the present 4° undisplaced baseline, **undisplaced controls on each candidate mesh**, and ×1/×5/×10 displacement. This separates tessellation effects from displacement effects.
3. Include default and intermediate limb-visible views plus the cropped close-up, clearly labelled; near side, far side and a pole remain sensible.
4. Compare matched lighting and colour pictures, after intro/loading settles. A small rotation pair can test the claimed parallax.
5. Specify warm-up, sample duration and repeated sampling for frame-time summaries; report median and a tail statistic with the software-renderer scope. Label construction time separately from first shader/texture use.
6. Return fixed-view comparisons, counts/payload estimates, timing results and cleanup evidence; let Chad judge whether the visual benefit warrants an implementation proposal.

No fixed device-performance claim or phone acceptance threshold can follow from the container alone. Do not add terrain shading, a new UI, production picking or overlay integration to this experiment.

The reported within-block standard deviations are descriptive variation in source cells. They are **not measured mesh error** and cannot all be described as variation that is necessarily “smoothed away”: vertex sampling and triangle interpolation can also alias it. Label that diagnostic accordingly.

## Decision and next step

**Recommendation: revise the documents/calculations above, then consider B-1 on Chad's separate go.** That is the evidence-led way to determine whether the visible gain is worth the picking, overlay and rendering costs.

**A is also supportable now**, based on integration cost and already delivered height colours. It should not be justified by the untested categorical claims that true-scale relief cannot be seen or that displacement changes nothing away from the limb.

Do not ask Chad to freeze D2–D7 implementation choices before B-1 has answered the visibility question. At present he only needs to choose between closing with A and, after the focused revision/recheck, authorising the bounded B-1 experiment.

No acquisition is needed. No production build, merge, deployment or hub change is authorised. The startup-picking and moon-lit findings remain separate carried issues. The full Moon programme still needs final reconciliation and Chad's acceptance before Sun/Parker.

## Primary implementation references inspected

- https://github.com/vasturiano/three-globe/blob/v2.45.6/src/layers/globe.js
- https://github.com/vasturiano/globe.gl/blob/v2.45.0/src/globe.js
- https://github.com/mrdoob/three.js/blob/r187/src/renderers/shaders/ShaderChunk/displacementmap_vertex.glsl.js
- https://github.com/mrdoob/three.js/blob/r187/src/objects/Mesh.js
- https://github.com/mrdoob/three.js/blob/r187/src/renderers/webgl/WebGLInfo.js
- https://github.com/mrdoob/three.js/blob/r187/src/geometries/SphereGeometry.js

These are implementation references, not additional lunar science acquisitions or measured hardware results.

