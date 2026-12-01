# Moon item 12c — terrain displacement: feasibility assessment

Rev 2 · 30 Nov 2026, 06:32 UTC (clock reading; rev 1 06:16) · Claude · **docs only: no acquisition, no prototype in the page, no build, merge, deployment or hub change.** For GPT's recheck, then Chad's choice between A and authorising B-1.

**Chad's go (30 Nov, his own line):** "Go: 12c". The scope is the one agreed in the 12b handover §9 step 6: a docs-only feasibility assessment of terrain displacement (raising the sphere's surface by height) for GPT.

**Chad (30 Nov, relaying GPT's rev 1 review):** "Verdict: revise the assessment and B-1 plan before testing. Address R1–R3, update the script/output, and return for recheck. Recommendation remains a bounded offline comparison, including ×1. No new acquisition or production build. Sun/Parker still wait."

**Review:** GPT's rev 1 review is filed unchanged as `reviews/2026-11-30-moon-12c-assessment-rev1-gpt-review.md` (sha256 `17494e6d4ec034dbe8b4be4b8d9a8021457bff712a4fdf5d28c2b92ec0245e2e`, equal to the Mac copy `MOON-12C-TERRAIN-DISPLACEMENT-ASSESSMENT-REVIEW-2026-11-30.md`). GPT reproduced the rev 1 output byte for byte and confirmed its inputs and arithmetic. R1–R3 are answered in §8.

**Evidence:**
- **rev 2:** `docs/research/moon-12c/assess_12c_2.py` and `assess_12c_2.out.json`;
- **rev 1 record, kept unchanged:** `assess_12c_1.py` and `.out.json`.

Both read only files already served on the live site: the released 12a grid (raw sha256 `80decf67…`, asserted in full) and LRO's dated path. Nothing was downloaded. Library facts come from the pinned build's source: globe.gl 2.45.0 → three-globe 2.45.6 → three.js r187. **Every screen, memory and cost figure is calculated from stated assumptions. None is rendered or measured.**

## 0. Bottom line

- **Feasible with the pinned library from data already on the site.** The globe's `MeshPhongMaterial` has a built-in displacement map, and the released V3.1 0.125° grid can drive it with no acquisition. A finer mesh than today's 4° is needed for finer geometry.
- **What the current lighting means:**
  - The page is lit by ambient light only, and "Lit as now" darkens by the *undisplaced* sphere direction. Displacement does not recompute normals.
  - **So the current lighting adds no directional relief shading:** no hillshade, no crater shadows, no new terminator.
  - **Silhouette, projection/parallax and possible occlusion effects remain to be tested.** It has not been established how visible they are, at the limb or across the disc.
  - Exaggeration may be useful for legibility. Whether true scale (×1) is visible is also untested, so ×1 is part of the comparison.
- **Calculated scale (shell envelopes, not predicted relief in a view):**
  - **Default desktop view (560 px):** the span between concentric shells at R + E·h_min and R + E·h_max is 2.43 / 12.16 / 24.34 px at ×1 / ×5 / ×10.
  - **Intermediate limb-visible view** (one Zoom in press): 3.17 / 15.85 / 31.76 px.
  - **Closest zoom:** the reference outline is outside the box entirely, so it is a cropped close-up, not a limb test.
- **Overlay bounds:**
  - **LRO's dated path:** below about **×6.15**, even the highest grid value stays below the path's lowest sampled altitude (64.9 km). Above that the envelopes overlap, which does not by itself show an actual crossing.
  - **12b markers:** they sit at a fixed 5.21 km, and 1.554% of *global grid cells* are higher at ×1. That is a potential conflict, not a share of the 5,813 displayed returns.
  - **Picking:** clicks ray-cast the undisplaced sphere, so a raised or lowered surface would be picked at the wrong place away from the disc centre. Any fix must agree with the surface actually drawn (§4).
- **Geometry payloads** (typed buffers only): 2.86 MB at 1° (16-bit index) and 14.53 MB at 0.5° (32-bit index), against 0.18 MB now. That is 15.6× and 62.2× today's vertices, which are counts, not frame-time multipliers.
- **Recommendation: B-1, a bounded offline visual and cost comparison** (§6), on Chad's separate go after GPT's recheck. It includes ×1, undisplaced controls on each candidate mesh, and a limb-visible view.
- **A** (not pursued) **remains a legitimate owner decision now**, on integration cost and the height colours already delivered, not on any claim that relief cannot be seen.
- Implementation choices (old D2–D7) are **deferred until after B-1**.

## 1. What the page has now (read from the code)

| Element | Now | Source |
|---|---|---|
| Library | globe.gl 2.45.0 from unpkg (three-globe 2.45.6, three.js r187) | `moonglobe.js` `LIB` |
| Globe mesh | `SphereGeometry(100, 90, 45)`: the default `globeCurvatureResolution` of 4°, 4,186 vertices, 7,920 triangles. The page never sets the resolution. | three-globe `update()` |
| Material | `MeshPhongMaterial`, shininess 0, specular black | `moonglobe.js` start |
| Lights | ambient only, intensity π: "No direction of sunlight is implied" | `moonglobe.js` start |
| "Lit as now" | a fragment patch darkening by `normalize(vMgP)` with `vMgP = position` (the undisplaced attribute), fixed night floor. Not normal-based. Disclosure: "A smooth sphere: no crater shadows…" | `patchShading` |
| Height layer | texture swap on the same mesh; 2880 × 1440 colour PNG; int16 readout grid 1440 × 2880 (north of 89.5°N withheld), 6,933,600 B gzip, fetched on first use | `moonsci.js` |
| Other science layers | texture swaps on the same mesh | `moonsci.js` |
| LRO dated path | `pathsData` at true altitude above the 1737.4 km sphere (64.9–115.1 km in this file) and an "LRO" label | `moonglobe.js` |
| LROC locator | `htmlElementsData`, altitude 0 | `moonlroc.js` |
| 12b markers | `particlesData`, fixed altitude 0.003 radii (5.21 km) | `moonpts.js` |
| Polar cap | `polygonsData` north of 89.5°N, altitude 0.001 | `moonglobe.js` |
| Clicks | `globe.toGlobeCoords`: a three.js CPU raycast of the globe mesh's geometry | globe.gl |
| Camera | fov 50 (three.js default), distance 100 × (1 + 2.2) desktop, 2.6 phone width, closest 0.5; Zoom buttons ×0.75 / ÷0.75; Earth view at 100 radii with a narrowed fov | `moonglobe.js` |
| Intro | `animateIn` spin over about 1.2 s; screen picking offset meanwhile (carried, not gated) | 12b lesson 1 |

## 2. What displacement would and would not show

**Mechanism (three.js r187, `meshphong.glsl.js`, `displacementmap_vertex`):** after `#include <begin_vertex>`, each vertex moves along its normal by `texture.r × displacementScale + displacementBias`. The normals are not recomputed.

**Established from the code:**
- The current lighting adds **no directional relief shading**. With ambient light, shading does not depend on slope. "Lit as now" reads the undisplaced position, so its terminator does not move with the terrain.
- The geometry *does* change. That can alter the outline (silhouette), where texture points land on screen (projection), how features shift as the globe turns (parallax), and what hides what (occlusion).

**Not established (for B-1):**
- how visible those effects are at ×1, ×5 and ×10, at the limb and across the disc;
- whether they are distinguishable from tessellation effects (hence undisplaced controls on each mesh).

**Out of scope here:** relief shading computed from the heights (hillshade or a changed lighting model) is option C. It is not part of B-1.

**Detail:** the mesh, not the 0.125° grid, sets the geometric detail.
- The median spread of source cells inside one mesh cell is 805 m at 4°, 370 m at 1°, 205 m at 0.5° and 91 m at 0.25°.
- These figures describe variation in the source. They are not measured mesh error. Vertex sampling and triangle interpolation can alias that variation as well as smooth it.

**Accuracy:** the surface would show the released V3.1 heights. The page's existing wording, that the difference against laser returns is consistency, not accuracy, carries over.

## 3. Scale, mesh and the height source

### 3.1 Calculated screen scale (assumptions in the script's header)

**Assumptions:** vertical fov 50°, square box H px, focal length f = H / (2 tan 25°), camera on the line through the centre at distance d. For a shell of radius s, the projected tangent radius is p(s) = f s / √(d² − s²), and the local sensitivity is dp/ds = f d² / (d² − s²)^(3/2). (Rev 1 used p/s, which is not the sensitivity at finite distance: GPT's R1b.)

| Setup | d (R) | Reference outline (px) | Outline in the box? | px per km at R | Shell-envelope span ×1 / ×5 / ×10 (px) | Horizon (central angle) |
|---|---|---|---|---|---|---|
| Default desktop, 560 px | 3.2 | 197.5 | whole outline | 0.126 | 2.43 / 12.16 / 24.34 | 71.8° |
| Default phone width, 300 px | 3.6 | 93.0 | whole outline | 0.058 | 1.12 / 5.60 / 11.20 | 73.9° |
| **Intermediate desktop (one Zoom in, alt 1.65), 560 px** | 2.65 | 244.7 | whole outline | 0.164 | 3.17 / 15.85 / 31.76 | 67.8° |
| **Intermediate phone width (one Zoom in, alt 1.95), 300 px** | 2.95 | 115.9 | whole outline | 0.075 | 1.45 / 7.27 / 14.57 | 70.2° |
| Closest desktop (cropped close-up), 560 px | 1.5 | 537.1 | **outside the box entirely** (537 > 396, the half-diagonal) | 0.556 | 10.74 / 54.07 / 109.35 | 48.2° |

- **What the envelope spans are:** the difference in projected radius between concentric shells at R + E·h_min (−8,729 m) and R + E·h_max (+10,553 m). They are envelope calculations, **not predicted relief in a particular view**. The global extremes need not lie on the visible limb, and a sampled mesh may not keep them.
- **Closest zoom** shows no reference limb. It stays in B-1 only as a cropped close-up for interior projection effects, labelled as such.
- **How a page would state it, if ever built** (deferred until after B-1): one visible line beside the globe whenever displacement is drawn: "Relief exaggerated ×N (heights from LOLA V3.1; true relief is about 1% of the radius)". One fixed factor per release, no free slider.

### 3.2 Mesh (`globeCurvatureResolution`, a supported globe.gl 2.45 setter that rebuilds the sphere)

| Spacing | Segments | Vertices | × today | Triangles | Index | Typed-buffer payload (vertex + index) |
|---|---|---|---|---|---|---|
| 4° (now) | 90 × 45 | 4,186 | 1.0 | 7,920 | 16-bit | 181,472 B |
| 2° | 180 × 90 | 16,471 | 3.9 | 32,040 | 16-bit | 719,312 B |
| **1°** | 360 × 180 | 65,341 | 15.6 | 128,880 | 16-bit | **2,864,192 B** |
| **0.5°** | 720 × 360 | 260,281 | 62.2 | 516,960 | 32-bit | **14,532,512 B** |
| 0.25° | 1440 × 720 | 1,038,961 | 248.2 | 2,070,720 | 32-bit | 58,095,392 B |

- **What the payloads include:** position, normal and uv at 32 B per vertex, plus the index at the triangles' actual count. They exclude object, driver and temporary-copy overhead. CPU-side and GPU-side copies are separate estimates (a payload exists on each side).
- **Vertex ratios** are counts, not frame-time multipliers.
- **Candidates:** 1° and 0.5° (rev 1 corrected: 1° fits a 16-bit index). 0.25° is excluded on cost.

### 3.3 Height source and displacement texture

- **Source:** the released 12a grid only. No new product, no acquisition.
- **Texture for B-1:** built from the grid already in the repository, one channel, 8-bit, 2880 × 1440, laid out like the colour picture (0° at the centre). 19,282 m in 255 steps is 75.6 m a step.
  - **Size estimates:** 4,147,200 B as R8 with no mipmaps; 5,529,600 B with a full mip chain; 16,588,800 B if uploaded as RGBA8. B-1 declares the format, type, filtering and mipmap policy before running.
- **Withheld cells (north of 89.5°N):** bias to the reference sphere (no displacement). That choice is declared in B-1.
- **Seam and poles:**
  - The ±180° seam needs horizontal wrapping.
  - three.js gives each pole one vertex per segment, each with its own u, so pole rows need a single value or they tear.
  - Both poles are fixed views in B-1.
- **Device check:** displacement needs vertex texture units (three.js reads `MAX_VERTEX_TEXTURE_IMAGE_UNITS`). A device reporting 0 would need a stated fallback. That is a later concern, not part of B-1.

## 4. Effects on existing layers (bounds and design needs, not demonstrated conflicts)

| Layer or behaviour | What is established | What any later design would need (not B-1) |
|---|---|---|
| Even lighting | no directional relief shading | the exaggeration line; B-1 shows the rest |
| "Lit as now" / Earth view | terminator unchanged (`vMgP` undisplaced); its "A smooth sphere" disclosure would be wrong while displaced | reworded disclosure, or displacement off while it is on |
| Height colours | shape and colour would show the same quantity | the label |
| Temperature, LEND, LAMP, Mini-RF | shape would show height while colour shows another quantity | height-only scope, or a per-layer label |
| LRO dated path | **envelope threshold ×6.15** (lowest sampled path altitude 64.9 km ÷ highest grid value 10.553 km). Below it, even the highest value stays below the lowest path altitude in radius. Above it the envelopes overlap; an actual crossing is not shown. Exaggerated terrain beside a true-scale orbit still risks the "clearance above terrain" reading (brief requirement 6). | hiding the path in a height-only displaced mode remains a reasonable proposal even at ×5 |
| LROC locator | drawn at altitude 0 (an HTML element, not depth-hidden), so it is offset from raised or lowered ground away from the centre | place at the site's displaced height |
| 12b markers | fixed 5.21 km; 1.554% of **global grid cells** exceed it at ×1. That is a potential conflict, not the share of the 5,813 displayed returns or of a rendered mesh. | per-return displaced height plus a margin, or hide while displaced |
| Polar cap | altitude 0.001 (1.74 km); displaced neighbours may rise above it | raise the cap or flatten its ring |
| Bounds and culling | GPU-displaced vertices can extend beyond the CPU-side bounding sphere used for culling | enlarge bounds by the maximum displacement |
| Clicks and readouts | the CPU raycast hits the undisplaced sphere (diagnostic below) | an agreement contract (below) |
| Intro spin | unchanged; the carried startup-picking limitation applies equally to any new picking | keep it carried |
| Sky zoom-out and Tides Moons | not touched | none |

**Picking diagnostic** (`picking_shell_diagnostic` in the output):
- **Method:** in the plane through the camera and a point, terrain is stood in for by one shell of radius R + E·h. A point at central angle θ on that shell (measured at the Moon's centre from the sub-camera point) is drawn on screen, and today's raycast to the reference sphere is applied at that pixel.
- **Reported:** the hit's central-angle offset; "hidden" beyond the shell's horizon; "outside reference outline" when the ray misses the reference sphere.
- **Examples:**
  - Default desktop (d = 3.2 R) at ×10: +2.2 km at θ = 45° gives +1.34° (40.7 km), and −5 km at 45° gives −2.77° (−84.1 km).
  - Intermediate view at ×5: +5 km at 60° is outside the reference outline, and θ = 70° is hidden.
- **Limits:** single shell only. It is not a terrain raycast and not a general near-limb result. At d = 1.5 R the reference horizon is at 48.2°, so 60° and 75° points are hidden there (GPT's R2b, correcting rev 1).

**Agreement contract for any later picking design (GPT's R2b):**
- The CPU intersection uses the displaced *rendered* mesh, or an explicitly equivalent representation. A ray-march of the full 0.125° grid is not equivalent to a 1° or 0.5° triangulated surface, and can hit the same ray at a different place.
- Texture sampling, filtering, seam wrap, pole treatment and withholding agree between rendering and picking.
- Points beyond the displaced horizon are rejected, and rays that hit terrain outside the reference sphere's outline are handled.
- Tests cover centre, near-limb, positive and negative heights.

None of this is built in B-1.

## 5. Performance, memory and testing

**Estimates and needs, not measurements:**
- Draw calls unchanged (one globe mesh).
- Vertex count 15.6× (1°) or 62.2× (0.5°), with one texture read per vertex, in a render loop that runs continuously (26 Nov measurement).
- Geometry payloads in §3.2; texture in §3.3.
- **`renderer.info` reports object counts, not bytes** (r187 `WebGLInfo`: geometries and textures). No measured VRAM or driver figure is claimed anywhere.
- Container figures come from the software renderer and are relative only. Phones, Safari, hardware graphics and device performance stay unverified. No device-performance claim or phone threshold follows from the container.

**Testing a later build would need** (unchanged in substance from rev 1, carried as a list):
- geometry identity and exact restoration of the 4° mesh;
- texture identity against a reference built from the reviewed grid;
- seam, poles and withheld cap;
- the exaggeration line;
- picking under the agreement contract;
- coexistence with every overlay and science texture, "Lit as now" and the Earth view;
- device fallback, failure and cleanup, narrow layout, keyboard access;
- deliberate breaks with applied patterns logged, and exceptions compared with main.

## 6. Options and the B-1 contract

| Option | What |
|---|---|
| **A** | Not pursued. Record and close 12c. The colour height layer (live; V3.1 since 29 Nov) stands as the brief's "smaller initial change". Supportable now on integration cost (picking, overlays, rendering) and the height colours already delivered. |
| **B** | Displacement inside the height layer only (shape and colour the same quantity), at one stated factor. Designed only after B-1, with picking under §4's contract and overlays per §4. |
| **C** | B plus computed relief shading. A new computed picture, in tension with "evenly lit, no direction implied". Not in B-1. Recorded only. |
| **D** | Displacement under every layer and the default appearance. Largest. Recorded only. |

**Recommendation: B-1, on Chad's separate go after GPT's recheck.** It is a bounded offline visual and cost comparison in the test container. It is not a page feature, not an integration exercise, and needs no acquisition. Chad then judges whether the visible gain warrants an implementation proposal (B) or closes with A.

**B-1 contract, declared before running:**

1. **Fixed inputs:**
   - the released grid (raw sha256 `80decf67…`) and the page's appearance picture `lroc_color_2k.jpg` and height colour PNG, both already on main;
   - viewport 560 × 560 and 300 × 300, device pixel ratio 1;
   - camera fov 50 at the distances in §3.1;
   - texture R8 / UnsignedByte, linear filtering, mipmaps off for displacement, horizontal wrap on, pole rows set to the mean of their ring;
   - withheld cells at bias 0;
   - globe.gl 2.45.0 from the same pinned build, loaded locally.
2. **Conditions:**
   - the present 4° undisplaced baseline;
   - **undisplaced controls on the 1° and 0.5° meshes** (to separate tessellation from displacement);
   - displacement at **×1, ×5 and ×10** on both meshes.
   - That is 9 conditions in all.
3. **Views:**
   - default desktop and phone width;
   - **intermediate limb-visible** desktop and phone width (one Zoom in);
   - closest zoom, labelled as a cropped close-up;
   - each on the near side, far side and the south pole;
   - plus one small rotation pair (5° turn) on the intermediate desktop view to test parallax.
4. **Matched pictures:** the same lighting (ambient only, as the page opens) and the same colour picture across conditions. Both the appearance picture and the height colours are captured. Captures only after the intro and loading settle (globe group visible, rotation 0, scale 1; 12b lesson 1).
5. **Outputs:**
   - every capture;
   - per-view difference images against the matching undisplaced control, plus the pixel counts that differ;
   - attribute and index `byteLength` totals read from the actual geometries;
   - texture dimensions, format, type and mipmap policy with estimated bytes;
   - `renderer.info` geometry and texture counts before, during and after cleanup (counts only);
   - CPU and GPU payloads labelled separately.
6. **Timing (software renderer, relative only):**
   - geometry construction time, separately from first shader compile and texture upload;
   - frame time after a 3 s warm-up, sampled for 5 s, repeated 3 times per condition;
   - median and 95th percentile reported.
7. **Not in B-1:** terrain shading, a new UI, production picking, overlay integration, any page or served-file change, any acquisition.
8. **Stop rule:** if the pinned library cannot apply displacement as described, B-1 stops and reports. It does not work around the library.
9. **Estimated effort:** one working session. The full run and its evidence go to GPT, then to Chad.

## 7. Decisions for Chad (after GPT's recheck)

- **D1** Close 12c with **A** now, **or** authorise **B-1** as contracted in §6.
- The implementation choices of rev 1 (exaggeration, overlay rules, scope, mesh, picking method, "Lit as now" handling) are **deferred until after B-1**, as GPT advised.

## 8. GPT's rev 1 points and where they are answered

| Point | Answer |
|---|---|
| R1a: no relief shading ≠ no visible interior effect; ×1 control; C not implied | §0, §2 reworded ("no directional relief shading; silhouette, projection/parallax and occlusion to be tested"); "required" → "may be useful for legibility"; ×1 in B-1 (§6.2); C kept separate |
| R1b: perspective factor | `assess_12c_2.py` uses p(s) and dp/ds; §3.1 table replaced (0.126 / 0.556 px/km; envelope spans equal to GPT's to two decimals); envelope meaning labelled |
| R1c: closest view shows no limb | §3.1 marks it "outside the box entirely"; intermediate limb-visible views added (one Zoom in, alt 1.65 / 1.95); closest kept as a labelled cropped close-up |
| R2a: ×6.15 is an envelope threshold; 1.554% is of grid cells | §0, §4 reworded; no crossing claimed; populations kept separate |
| R2b: picking must agree with the drawn surface; diagnostic angles; culling | §4 agreement contract; the raw-grid ray-march is no longer called a fix; diagnostic redefined (central angle, shell horizon, outline miss) and limited; bounds and culling added |
| R3a: memory accounting | §3.2 with 16-bit index at ≤ 65,535 vertices and actual triangle counts (equal to GPT's figures) |
| R3b: `renderer.info` is counts | §5, §6.5: byteLength totals and counts only; no VRAM claim |
| R3c: B-1 minimum contract; within-cell spread label | §6 contract (fixed inputs, 9 conditions incl. undisplaced controls per mesh, limb-visible views, matched pictures, settled captures, timing with warm-up, repeats, median and p95, counts and payloads, cleanup); §2 spread labelled descriptive |
| D2–D7 not before B-1 | §7 |

## 9. Verification limits

- **Calculated, not measured:** every pixel, payload and cost figure, from stated assumptions.
- **Not rendered:** no displacement image exists yet.
- **Not checked:** phones, Safari, a screen reader, hardware graphics, device performance.
- **Picking diagnostic:** a single-shell, in-plane calculation, not a terrain raycast.
- **Library behaviour:** read from the pinned build's source, not exercised.
- **Carried, unchanged:** startup picking during the intro spin; moon-lit picture-check flakiness in the container; the 12b label-end convention.

## Change log

- Rev 1 (30 Nov 2026, 06:16 UTC, clock reading): first issue, on Chad's "Go: 12c". Docs only. With GPT.
- Rev 2 (30 Nov 2026, 06:32 UTC, clock reading): answers GPT's rev 1 review R1–R3 (filed unchanged): visibility wording, perspective-correct scale and envelope table, limb-visible views, envelope thresholds and populations, picking agreement contract, payload accounting, B-1 contract incl. ×1 and undisplaced controls; decisions reduced to D1. New evidence `assess_12c_2.py` / `.out.json`; rev 1 evidence kept. Docs only.
- Decision (30 Nov 2026, 07:39 UTC, clock reading): Chad chose **A** after B-1 (`reviews/2026-11-30-moon-12c-b1-results.md`, with GPT's corrections in §7): 12c assessed, not pursued for this release. No page or hub change. This assessment stays as the record.
