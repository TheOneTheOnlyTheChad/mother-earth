# Moon item 12c — terrain displacement: feasibility assessment

Rev 1 · 30 Nov 2026, 06:16 UTC (clock reading) · Claude · **docs only: no acquisition, no prototype in the page, no build, merge, deployment or hub change.** For GPT's review, then Chad's classification.

**Chad's go (30 Nov, his own line):** "Go: 12c" — on the scope agreed in the 12b handover §9 step 6: a docs-only feasibility assessment of terrain displacement (raising the sphere's surface by height) for GPT, covering what it would and would not show, the exaggeration and how the page would state it, the height source and mesh resolution, effects on the existing layers, performance and memory as estimates, testing needs, risks, and options A–D with a recommendation.

**Evidence:** `docs/research/moon-12c/assess_12c_1.py` and its output `assess_12c_1.out.json`. The script reads only files already served on the live site (the released 12a height grid and LRO's dated path). Nothing was downloaded. Library facts come from the pinned build's source: globe.gl 2.45.0 → three-globe 2.45.6 → three.js 0.187.0, installed from npm into the test container to read their code. **Every screen, memory and timing figure below is calculated or estimated, not measured.**

## 0. Bottom line

- **Displacement is technically feasible with the pinned library, and the height source is already on the site.** The globe's `MeshPhongMaterial` has a built-in displacement map. The 12a grid (V3.1, 0.125°, raw sha256 `80decf67…`, the reviewed identity) can drive it with no new acquisition.
- **On this page it would show much less than it sounds, because the globe is evenly lit by ambient light only.** Displacement moves the surface but does not change the lighting normals. So across the face of the disc the Moon would look the same as now. Relief would appear only **at the limb (the silhouette) and as parallax while turning**. Shading every crater across the disc would need a computed relief shading, which is a separate and larger choice (option C).
- **Relief is tiny at true scale:** 19,282 m from the lowest to the highest cell, **1.11% of the radius**. On the default 560 px view that whole range is about **2 px** at the limb (calculated), so an exaggeration is required. At ×5 it is about 11 px, at ×10 about 22 px, and at closest zoom about three times those.
- **The exaggeration collides with the existing overlays:**
  - **LRO's dated path** is never lower than **64.9 km** above the reference sphere, and its altitude is not exaggerated. Above **×6.15** the highest peak (10.553 km) would rise through it on screen. Below that, exaggerated terrain beside a true-scale orbit still invites the "clearance above terrain" reading the brief rules out (requirement 6).
  - **The 12b markers** sit at a fixed 5.21 km above the sphere. **1.55% of cells are already higher than that at ×1**, and at any exaggeration most highland returns would be buried.
  - **The LROC locator** (altitude 0) and the **withheld polar cap** (altitude 0.001) would sit under or float off the raised surface.
  - **Clicks** ray-cast the *undisplaced* sphere on the CPU. Near the limb a click would land on the wrong cell: at ×10, for 5 km terrain 60° from the disc centre, about **87 km (2.9°)** away (geometric estimate).
- **Performance is a cost every frame:** the globe redraws continuously (about one draw per frame, measured 26 Nov). A useful mesh has about 16 or 62 times today's 4,186 vertices (1° or 0.5°: 65,341 or 260,281), at about 3.6 to 14.5 MB of geometry buffers (estimate), with a texture read per vertex. None of this is measured.
- **Recommended classification: B, "assess further", as one bounded measurement step** (§6), only on Chad's go after GPT. That step is an offline harness in the test container: no page change and no acquisition. It would show whether the limb relief at ×5 and ×10 is actually visible on fixed views, and measure the geometry build and memory (software renderer, relative only). Chad then chooses between building B and A.
- **A (not pursued, colour layer stands) is a legitimate outcome now.** The colour height layer is the brief's own "smaller initial change", and it is live (12a). If Chad prefers to move to the Moon close-out sooner, A closes 12c with the reasons in §4.

## 1. What the page has now (read from the code)

| Element | Now | Source |
|---|---|---|
| Library | globe.gl 2.45.0 from unpkg (three-globe 2.45.6, three.js 0.187.0) | `moonglobe.js` `LIB` |
| Globe mesh | `SphereGeometry(100, 90, 45)`: the default `globeCurvatureResolution` of 4°, 4,186 vertices, 7,920 triangles. The page never sets the resolution. | three-globe `update()` |
| Material | `MeshPhongMaterial`, shininess 0, specular black | `moonglobe.js` start |
| Lights | ambient only, intensity π, white: "No direction of sunlight is implied" | `moonglobe.js` start |
| "Lit as now" | a fragment patch that darkens by the **sphere direction** `normalize(vMgP)`, where `vMgP = position` (the undisplaced attribute), with a fixed night floor. Not normal-based lighting. Its disclosure says "A smooth sphere: no crater shadows…" | `patchShading` |
| Height layer | texture swap on the same mesh (`height.texture`), 2880 × 1440 colour PNG; readout from the int16 grid (1440 × 2880, whole metres, north of 89.5°N withheld), 6,933,600 B gzip, fetched on first use | `moonsci.js` |
| Other science layers | texture swaps on the same mesh (Diviner, LEND, LAMP, Mini-RF) | `moonsci.js` |
| LRO dated path | `pathsData` at the true altitude above the 1737.4 km sphere (64.9–115.1 km in this file) and an "LRO" label | `moonglobe.js` |
| LROC locator | `htmlElementsData`, altitude 0 | `moonlroc.js` |
| 12b markers | `particlesData`, fixed altitude 0.003 radii (5.21 km) | `moonpts.js` `ALT` |
| Polar cap | `polygonsData` north of 89.5°N, altitude 0.001 | `moonglobe.js` `height.cap` |
| Clicks | `globe.toGlobeCoords(x, y)`: a three.js raycast against the globe mesh's geometry | globe.gl `toGlobeCoords` |
| Camera | fov 50 (three.js default), distance 100 × (1 + 2.2) desktop, 2.6 phone, closest 0.5; Earth view at 100 radii with a narrowed fov | `moonglobe.js` |
| Intro | globe.gl `animateIn`: 2π → 0 spin over about 1.2 s; screen picking is offset meanwhile (carried, not gated) | 12b lessons 1 |

## 2. What displacement would and would not show

**Mechanism (three.js 0.187, read from `meshphong.glsl.js` and `displacementmap_vertex`):** after `#include <begin_vertex>`, each vertex moves along its normal by `texture.r × displacementScale + displacementBias`. The normals are not recomputed.

**It would show:**
- the shape of the Moon's outline at the limb, at a stated exaggeration: basins as dips and highlands as bumps on the silhouette;
- some parallax of large features while turning, especially at closest zoom.

**It would not show:**
- **relief across the face of the disc.** With ambient light only, a raised and a lowered patch of the same colour look identical face-on. "Lit as now" shades by sphere direction, which displacement does not change (`vMgP` is the undisplaced position, read before the displacement step), so the terminator stays where it is now and craters cast no shading. Showing relief face-on needs computed shading from the heights (option C), which is a new computed picture and must be labelled as such;
- anything finer than the mesh. The mesh, not the 0.125° grid, sets the detail. The median spread of the grid's cells *inside* one mesh cell is 805 m at 4°, 370 m at 1°, 205 m at 0.5° and 91 m at 0.25° (`assess_12c_1`). That spread is smoothed away;
- true scale. Any visible version is exaggerated, and the true range is about 2 px on the default view;
- accuracy. The surface would show the released V3.1 heights. The page's statement that the difference against laser returns is consistency, not accuracy, carries over.

## 3. Exaggeration, mesh and the height source

### 3.1 Calculated limb scale (fov 50°, the page's camera distances)

| View | Disc radius (px) | px per km at ×1 | Whole range (19.3 km) ×1 / ×5 / ×10 / ×20 | Typical spread (std 2.2 km) ×5 / ×10 |
|---|---|---|---|---|
| Default desktop, 560 px box | 197.5 | 0.114 | 2.2 / 11 / 22 / 44 px | 1.3 / 2.5 px |
| Default phone, 300 px box | 93.0 | 0.054 | 1.0 / 5 / 10 / 21 px | 0.6 / 1.2 px |
| Closest zoom, 560 px box | 537.1 | 0.309 | 6.0 / 30 / 60 / 119 px | 3.4 / 6.8 px |

- These are calculations from defaults, not observations. Whether a few pixels of limb relief are *visible* against the dark background is a hypothesis for the §6 step.
- **Proposed range for assessment: ×5 and ×10.** ×5 keeps the highest peak (52.8 km raised) below LRO's lowest point (64.9 km). ×10 does not (105.5 km).
- **How the page would state it:** whenever displacement is drawn, one visible line beside the globe, never only in a tooltip: "Relief exaggerated ×N (heights from LOLA V3.1; true relief is about 1% of the radius)". The same in the readout and on Sources. The number is fixed per release; no free slider, so every screenshot carries one stated factor.

### 3.2 Mesh (`globeCurvatureResolution`, a supported globe.gl 2.45 setter that rebuilds the sphere)

| Spacing | Segments | Vertices | Triangles | km per cell at the equator | Geometry buffers (estimate) |
|---|---|---|---|---|---|
| 4° (now) | 90 × 45 | 4,186 | 7,920 | 121.3 | 0.2 MB |
| 1° | 360 × 180 | 65,341 | 128,880 | 30.3 | 3.6 MB |
| **0.5° (proposed for assessment)** | 720 × 360 | 260,281 | 516,960 | 15.2 | 14.5 MB |
| 0.25° | 1440 × 720 | 1,038,961 | 2,070,720 | 7.6 | 58.1 MB |

- The buffer estimate is position, normal and uv at 32 B per vertex plus a uint32 index, on the GPU. three.js also keeps a CPU copy of about the same size.
- 0.25° is excluded: 58 MB is a doubtful cost for every phone.
- 1° and 0.5° are the candidates to compare.

### 3.3 Height source and the displacement texture

- **Source:** the released 12a grid only (`ldem8-v31-m-R1.i16.gz`, already fetched by the height layer). No new product and no acquisition.
- **Texture:** built in the page from the grid already in memory, as a one-channel 8-bit texture in the same 0°-at-centre layout as the colour picture. 19,282 m in 255 steps is 75.6 m a step, which is below a pixel at every view in §3.1. That means no new served file, and about 4.1 MB of graphics memory for 2880 × 1440 (more with mipmaps). An alternative is a pre-built derived PNG. It is a new served file to pin, size not measured, so it is not preferred.
- **Withheld cells (north of 89.5°N):** not displaced (bias to the reference sphere), under the existing grey cap. The cap must then sit above the highest displaced neighbour, or it is buried (§4).
- **Seams and poles:**
  - The ±180° seam needs horizontal wrapping in the texture, otherwise the two edge columns can sample different texels.
  - three.js puts one vertex per segment at each pole, each with its own u, so pole vertices would sample different heights and tear. Pole rows need a single value. The south pole is a test case: −90° is in the data, unlike the north.
- **Device check:** displacement needs vertex texture units. three.js reads `MAX_VERTEX_TEXTURE_IMAGE_UNITS`, and a device reporting 0 must fall back to the undisplaced globe with a stated reason, as the 12a texture-size check does.

## 4. Effects on existing layers and behaviour

| Layer or behaviour | Effect of displacement | What a build would need |
|---|---|---|
| Even lighting (default) | unchanged face-on; relief at the limb only | nothing, plus the disclosure in §3.1 |
| "Lit as now" / Earth view | terminator unchanged (`vMgP` undisplaced); still no crater shading. Its "A smooth sphere" disclosure would be wrong while displaced. | reword to "the shading treats the Moon as a smooth sphere; the outline shows exaggerated relief", or switch displacement off in "Lit as now" (decision) |
| Height colours | the natural pairing: the shape and the colour show the same quantity | none beyond the label |
| Temperature, LEND, LAMP, Mini-RF | the shape would show height while the colour shows another quantity | either height-only scope (recommended) or a "shape: height ×N; colour: …" label on each |
| LRO dated path | true-scale orbit beside exaggerated terrain; peaks cross it above ×6.15; invites the clearance misreading (brief req. 6) | hide the path while displaced, or cap N ≤ 5 with a both-scales note (decision) |
| LROC locator | drawn at altitude 0, so it sits below raised ground near the limb (an HTML element is not depth-hidden, so it is drawn but offset) | place it at the site's displaced height |
| 12b markers | fixed 5.21 km; under raised terrain they are hidden by depth | place each return at its own displaced height plus a margin, or hide while displaced |
| Polar cap | altitude 0.001 (1.74 km); buried by displaced neighbours | raise it above the displaced ring, or flatten the ring |
| Clicks and readouts | raycast hits the undisplaced sphere: the right cell at the disc centre, the wrong cell near the limb (§0 example; offset ≈ raise × tan(view angle)) | CPU ray-march against the grid already in memory, or refuse readouts beyond a stated view angle while displaced |
| Intro spin | unchanged; the carried startup-picking limitation applies equally to any new picking code | no new claim; keep it carried |
| Sky zoom-out and Tides Moons | not touched (separate pages; 10b is a closed decision) | none |

## 5. Performance, memory and testing (estimates and needs, nothing measured)

**Estimates:**
- **Draw calls:** unchanged. It is still one globe mesh.
- **Vertex work:** 15.6× (1°) or 62× (0.5°) today's, plus one texture read per vertex. It is paid every frame, because the render loop runs continuously (26 Nov measurement, unchanged since).
- **Memory while displaced:** geometry 3.6 or 14.5 MB plus the CPU copy, and the displacement texture about 4.1 MB. All of it is added to the height layer's existing grid and colour picture.
- **Rebuild:** switching the mesh resolution rebuilds the sphere and disposes the old geometry (three-globe `update()`). On switch-off the 4° mesh would be restored.
- **Software renderer only (container):** frame times there are relative at best. Phones, Safari, hardware graphics and device performance stay unverified until measured on devices, as for every Moon item.

**Testing a build would need:**
- geometry identity (segments, vertex count) on and off, and exact restoration of the 4° mesh;
- the displacement texture byte-identical to a reference built from the reviewed grid, with the layout pinned (0° at the centre);
- seam continuity at ±180°, both poles, and the withheld cap above the displaced ring;
- the exaggeration line present whenever displacement is drawn, and absent otherwise;
- picking against reference cells at the centre, at 60° and near the limb, with and without displacement;
- coexistence: LRO path rule, LROC locator, 12b markers, every science texture, "Lit as now" and Earth view, the height layer's lock and restore;
- device fallback (vertex texture units 0, texture size), failure and cleanup (geometry and texture freed), narrow layout, keyboard access;
- deliberate breaks for each, applied-pattern logged (26 Nov rules); baseline exceptions compared with main the same day.

## 6. Options

| Option | What | For | Against |
|---|---|---|---|
| **A** | Not pursued. Record and close 12c; the colour height layer (live since 26 Nov, V3.1 since 29 Nov) stands as the brief's "smaller initial change". | no new risk; the Moon close-out comes sooner; honest reason on record (§0, §2) | no relief at the limb |
| **B** | **Limb relief, height layer only:** a sub-switch inside the height layer, "Show exaggerated relief (×N)". Fixed N (×5 proposed), 0.5° or 1° mesh, displacement built in the page from the grid already loaded (no new file). Lighting unchanged. While on, overlays are re-placed or hidden per §4, and clicks go by ray-march. | smallest honest form; one quantity for shape and colour; no acquisition | modest visible gain (about 11 px of whole range at ×5 on the default view, 30 px at closest); real work on picking and overlays; per-frame cost |
| **C** | B plus **computed relief shading** from the grid's slopes, so craters read across the whole disc | the most visible relief | a new computed picture with a chosen light direction, in tension with "evenly lit, no direction implied" and with "Lit as now"; heavier tests and wording |
| **D** | Displacement on every layer and the default appearance, every overlay re-placed | consistent shape everywhere | largest change; shape and colour of different quantities mixed; not recommended now |

**Recommendation: B, "assess further", in one bounded measurement step before any build decision.**

**Step B-1 (on Chad's go after GPT):**
- **What:** an offline harness in the test container only, using the retained, already-served grid. No page change, no new acquisition, no merge or deployment.
- **Renders:** the existing globe code with displacement applied from outside, at ×5 and ×10 on 1° and 0.5° meshes, on fixed views (default desktop, default phone width, closest zoom; near side, far side and a pole). The LRO path, LROC locator and 12b markers are off in these renders.
- **Measures:** geometry build time, renderer-reported memory (`renderer.info`), and frame time in the software renderer, all labelled relative.
- **Returns:** the images, the numbers, and a recommendation between building B and closing with A.

The step costs about one working session and changes nothing on the site.

**A is a fully acceptable choice instead of B-1** if Chad wants to reach the Moon close-out first. C and D are recorded as possible later work, not recommended now.

## 7. Decisions for Chad (after GPT's review)

- **D1** Classification: B (with step B-1), or A now, or another option.
- **D2** If B: the exaggeration ceiling. ×5 keeps peaks below LRO's lowest point; ×10 needs the path hidden while displaced.
- **D3** If B: overlays while displaced. Recommended: LRO path hidden; LROC locator and 12b markers re-placed at displaced height; cap raised.
- **D4** Scope: height layer only (recommended), or also under the other science textures.
- **D5** Mesh: 1° or 0.5°, chosen after B-1 measures both.
- **D6** Picking while displaced: CPU ray-march against the grid (recommended), or readouts refused beyond a stated view angle.
- **D7** "Lit as now" while displaced: reworded disclosure, or displacement off while it is on.

## 8. Verification limits

- **Calculated, not measured:** every pixel, memory and cost figure here comes from code constants and three.js defaults.
- **Not checked:** visibility of limb relief, phones, Safari, a screen reader, hardware graphics and device performance.
- **Picking offsets:** a first-order geometric estimate (raise × tan of the view angle from the disc centre), not a ray-traced result.
- **Library behaviour:** read from the pinned build's source, not exercised in a running page.
- **Carried from earlier items, unchanged:** startup picking during the intro spin; moon-lit picture-check flakiness in the container; the 12b label-end convention.

## Change log

- Rev 1 (30 Nov 2026, 06:16 UTC, clock reading): first issue, on Chad's "Go: 12c". Docs only.
