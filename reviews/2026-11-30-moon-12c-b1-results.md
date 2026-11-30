# Moon 12c B-1 — offline visual and cost comparison: results

30 Nov 2026 · final run 06:45:37–07:07:47 UTC (the run's own start and finish stamps in `b1-results.json`; two earlier harness attempts stopped before any lunar capture, §1) · Claude · **offline only, in the test container: no page or served-file change, no acquisition, no merge, deployment or hub change.** For GPT's review, then Chad. No implementation is proposed here.

## Authority
- **GPT's rev 2 recheck:** PASS for assessment rev 2 and the B-1 plan, with three execution notes (both poles; explicit zero-displacement encoding; a known-height calibration). Filed unchanged as `reviews/2026-11-30-moon-12c-assessment-rev2-gpt-recheck.md` (sha256 `58fee3a597302cb12eab6bfb1c10e725a303b7f724064c2affe14400e70e1e5b`, equal to the Mac copy `MOON-12C-TERRAIN-DISPLACEMENT-REV2-RECHECK-2026-11-30.md`).
- **Chad's own go:** "Go: Moon 12c B-1 offline comparison under proposal rev 2 and GPT's recheck notes. File the recheck unchanged first. Include true scale ×1, both poles, the undisplaced mesh controls and the declared timing comparisons. Refresh the review folder. No new acquisition, production feature, merge, deployment or hub change. Return the evidence for GPT before proposing implementation."
- **Review folder refreshed (GPT's delivery note):** `~/Documents/Mother Earth/_review/moon-12c-assessment/` now holds rev 2 with a SHA256SUMS that verifies; the rev 1 set is preserved in `rev1/` (its own SHA256SUMS verifies). The duplicate `moon-12c-assessment-rev2/` folder went to `_to_delete/moon-12c-review-dup/`.

## 1. What was run (as declared in assessment rev 2 §6, plus the recheck notes)

**Page and library:**
- The unchanged `moon.html` on main (served files equal to the 61-file manifest), served locally.
- globe.gl 2.45.0 from the pinned npm build (three-globe 2.45.6, three.js r187), under SwiftShader. Device pixel ratio 1, reduced motion.
- Displacement was applied **from outside** through the page's existing test aid `MoonGlobe.globe()`: the mesh through `globeCurvatureResolution`, and the displacement map, scale and bias on the globe's own `MeshPhongMaterial`. No page file was changed.

**Displacement texture:** built by `docs/research/moon-12c/b1/build_b1_disp.py` from the released 12a grid (raw sha256 `80decf67…`, asserted).
- **Output:** 4,147,200 B, sha256 `705b64b4ab05797a4202dc84e9850fbc4893996224a31ad49994a0a4b2ef4aa1`.
- **Encoding (note 2):** b = rint((h + 8729) / 19282 × 255). The shader offset along the normal is (b / 255) × scale + bias, with scale = E × 19282 × 100 / 1737400 and bias = E × (−8729) × 100 / 1737400 (globe units; 100 = 1737.4 km).
- **Step and error:** 75.616 m; quantisation error at most 37.8 m (mean 18.9 m).
- **Physical zero is byte 115, not byte 0.** It decodes to **−33.196 m**, so withheld cells and zero sit at −33.2 m × E.
- **Withheld cells** (north of 89.5°N, 11,520): byte 115.
- **Pole rows:**
  - the southernmost row is replaced by the byte of its ring mean (809.78 m, byte 126);
  - the northernmost row is withheld (byte 115).
- **Layout:** data row 0 = south (`flipY` false); 0° longitude at the centre.
- **Sampling:** RedFormat / UnsignedByte, Linear min and mag filters, no mipmaps, wrapS Repeat, wrapT ClampToEdge, unpackAlignment 1.
- Full declaration: `disp_encoding.json`.

**Calibration (note 3), before any lunar capture:**
- **Setup:** constant synthetic textures on the 1° mesh, default desktop view (560 px box, camera distance 320 units, fov 50 read back from the camera), near side.
- **Measured silhouette radius against the projection formula:**

| Control | Expected (px) | Measured (px) |
|---|---|---|
| no displacement | 197.54 | 197 |
| byte 255 × scale 10 (+10 units) | 219.80 | 219 horizontal, 219 vertical |
| byte 0 with bias 5 (+5 units) | 208.57 | 208 |

- **Pass** (tolerance 1.5 px). Displacement is active, and both scale and bias apply as declared. The stop rule was not triggered.
- **Harness note:** the first two attempts did not reach the lunar captures, and no lunar capture from them is used.
  - **First attempt:** the harness's lookup of the globe mesh found its tagged parent group, not the sphere, and errored.
  - **Second attempt:** the calibration's edge scan counted the box's 1 px border, so it measured 280 px for every image. The stop rule stopped the run.
  - **Both were fixed in the harness:** the sphere is now taken as the child of the group tagged `globe`, and the edge scan skips the border.

**Conditions (9):**
- the 4° undisplaced baseline (as the page is today);
- undisplaced controls on the 1° and 0.5° meshes;
- ×1, ×5 and ×10 displacement on each of the two meshes.

**Views:**

| Viewport | Box | Setups | Orientations |
|---|---|---|---|
| Desktop (1000 × 900) | 560 px | default (alt 2.2), intermediate limb-visible (alt 1.65, one Zoom in), closest (alt 0.5, labelled a cropped close-up) | near side, far side, **south pole (lat −89), north pole (lat 89)** |
| Phone width (366 × 800) | 300.1 px | default (alt 2.6), intermediate (alt 1.95) | the same four |

- **Rotation pair:** the intermediate desktop near view turned 5°.
- **Pictures:** each view in both the appearance picture and the height colours.
- **Capture timing:** every capture was taken after the intro settled (globe group visible, rotation 0, scale 1).
- **Totals:** 378 captures, plus 3 calibration captures.

## 2. Visual results

**Measures:** pixels changed (largest channel difference > 8/255) and outline pixels (Moon in one image, background in the other), each displaced capture against the undisplaced control **on the same mesh**. Medians are over orientations and both pictures. Full tables are in `b1-analysis.json`.

| View | ×1 changed / outline | ×5 changed / outline | ×10 changed / outline |
|---|---|---|---|
| Desktop default (0.5°) | 1,559 / 300 | 15,646 / 1,643 | 28,274 / 3,414 |
| Desktop intermediate (0.5°) | 2,955 / 440 | 28,898 / 2,532 | 49,489 / 5,554 |
| Desktop closest, cropped (0.5°) | 575 / 0 | 18,222 / 0 | 41,172 / 0 |
| Phone width intermediate (0.5°) | 382 / 115 | 3,533 / 593 | 7,222 / 1,230 |
| Desktop intermediate (1°) | 2,840 / 420 | 28,459 / 2,393 | 48,549 / 5,222 |

- **Tessellation effect** (undisplaced mesh control against the 4° baseline): desktop intermediate 1,013 (1°) and 1,112 (0.5°) changed, 183 and 188 outline pixels. At ×1, displacement changes about 2.5 to 3 times as many pixels as the finer mesh alone does.
- **1° and 0.5° look nearly alike at every factor:** they agree within about 6% on these measures.

**By eye**, from the contact sheets (`b1/sheets/`: columns are 4° baseline, control, ×1, ×5, ×10, then the three differences amplified ×4; rows are the two pictures):
- **×1 (true scale):** not distinguishable from its control at sheet scale. The differences sit in a thin ring at the limb and in scattered sub-pixel shifts. Measurable, but I could not see it.
- **×5:** a slightly roughened outline is visible on close inspection; the face of the disc looks unchanged.
- **×10:** a clearly ragged outline (see `b1/north_and_limb.jpg`, right: a full-size crop of the near-side limb). The face still shows **no visible relief**; the difference images show only textures shifting position.
- **Poles:**
  - at sheet scale, no tear at the south pole's ring-mean row and no seam artefact at ±180°;
  - the withheld north looks no different from its surroundings at ×10.
  - A finer inspection at full resolution was not done for every capture.
- **Closest zoom** shows no limb, as rev 2 calculated (0 outline pixels). Its interior changes are texture shifts only.
- **Rotation pair:** displacement-against-control differences are of the same order at 0° and 5°. Parallax was not separately quantified beyond listing both pairs.

**In short:**
- Under the page's ambient lighting, displacement shows as an exaggerated silhouette, and as textures shifting position across the face, with no relief shading.
- At true scale it was not visible to me.
- At ×5 it is marginal; at ×10 the outline is plainly rough.

## 3. Costs

**Typed-buffer payloads** (read from the actual geometries; equal to rev 2's figures):

| Mesh | Bytes | Index type |
|---|---|---|
| 4° | 181,472 | Uint16 |
| 1° | 2,864,192 | Uint16 |
| 0.5° | 14,532,512 | Uint32 |

- **Displacement texture estimate:** 4,147,200 B (R8, no mipmaps). Not measured.
- **CPU and GPU:** each has its own copy of those payloads, as separate estimates; no VRAM figure.

**Software renderer (SwiftShader), relative only, desktop default view, near side, appearance picture.** Each condition: 3 s warm-up, 5 s of frames, 3 repeats.

| Condition | Frame median (ms, median of 3) | Worst p95 of 3 (ms) | Sphere build (ms, median of 3) | First two frames after the change (ms) |
|---|---|---|---|---|
| 4° baseline | 16.7 (the 60 Hz cap) | 33.3 | 1.4 | — |
| 1° control | 66.6 | 83.4 | 21.4 | — |
| 1° ×1 / ×5 / ×10 | 66.6 / 66.7 / 83.3 | 66.8 / 83.4 / 116.5 | 21.6 / 17.7 / 22.3 | 65 / 74 / 75 |
| 0.5° control | 150.1 | 200.0 | 79.7 | — |
| 0.5° ×1 / ×5 / ×10 | 150.1 / 183.4 / 200.1 | 250.0 / 216.8 / 300.1 | 70.4 / 68.6 / 61.9 | 164 / 212 / 179 |

- **In this renderer, the mesh is the main cost:** about 4× (1°) and 9× (0.5°) the baseline frame. Displacement adds up to about 25% (1°) and 33% (0.5°) at ×10, and nothing measurable at ×1.
- **First use** (shader recompile and texture upload) is not distinguishable from an ordinary frame here.
- **These are not device timings.** A hardware GPU behaves differently. No phone or device claim follows.

**Renderer counts** (`renderer.info.memory`, counts only):
- the mesh stays 1 geometry throughout;
- textures go from 4 to 5 while displaced, and back to 4 at cleanup;
- after cleanup the mesh is back to 90 × 45 (4,186 vertices) with no displacement map;
- programs: 2.
- **Not attributed:** the texture count rose from 1 at page start to 4 across the harness's picture swaps (through the page's existing `height.texture` hook) in both viewports. That is outside B-1's scope and is reported as observed.
- **Phone context:** it ran no cleanup step, so its final count includes the displacement texture.

## 4. Recommendation (for Chad, after GPT's review)

**The evidence:**
- At true scale the relief was not visible to me.
- At ×5 it is marginal.
- At ×10 it is plainly visible, but only as a rough silhouette plus shifted textures, with no relief across the face.
- Getting it costs a finer mesh, which in this renderer is the dominant cost (4–9× per frame), plus the picking and overlay work rev 2 §4 sets out. None of that was built.

**My recommendation: A**, close 12c without displacement.
- The height colours (live, V3.1) already show height everywhere on the disc.
- Displacement at a legible factor adds a rough outline at real integration and frame cost.
- It does not show relief across the face without computed shading (C), which rev 2 kept separate and nobody has proposed.

**If Chad prefers to keep the visual:** the evidence supports at most B at ×10 on a 1° mesh, height layer only. 1° looks the same as 0.5° at about a fifth of the payload and less than half the frame cost. That would still need a full proposal (picking contract, overlay rules, the stated factor, device measurement) for GPT before any build.

Either way, implementation choices stay deferred to Chad's decision on this evidence.

## 5. Evidence

| File | What |
|---|---|
| `docs/research/moon-12c/b1/build_b1_disp.py`, `disp_encoding.json` | encoding and texture identity |
| `docs/research/moon-12c/b1/run_b1.cjs` | harness (calibration, captures, timing, cleanup) |
| `docs/research/moon-12c/b1/b1-results.json` | per-condition payloads, counts, calibration, timing, camera read-backs, capture list |
| `docs/research/moon-12c/b1/analyse_b1.py`, `b1-analysis.json` | pairwise comparisons and summaries |
| `docs/research/moon-12c/b1/sheets/*.jpg` (10), `north_and_limb.jpg` | contact sheets (JPEG, for viewing only; metrics were computed on the lossless PNGs) |
| `docs/research/moon-12c/b1/caps-SHA256SUMS` | sha256 of all 381 lossless captures |
| Mac `_review/moon-12c-b1/caps.tgz` (71,580,455 B, sha256 `d8056587657ab8bd5f836262818b4a7a81c195428fc9065669a57b1b52c3bf19`) | the 381 PNG captures (too large for the repo) |

## 6. Limits

- **Software renderer only.** No phone, Safari, hardware graphics, screen reader or device performance.
- **Visibility** was judged by me, from contact sheets and one full-size crop. Pixel counts are measures of change, not of perception.
- **Pole and seam checks** were at sheet scale only.
- **Not tested:** production picking, overlays and lighting interplay ("Lit as now", the Earth view). That was by design.
- **One timing view** only (desktop default, near side). Timings are single-machine and relative.
- **Carried, unchanged:** startup picking during the intro spin; moon-lit picture-check flakiness; the 12b label-end convention.

## 7. Addendum (30 Nov 2026, 07:37 UTC, clock reading): GPT's record corrections and Chad's decision

**GPT's B-1 results review:** PASS as bounded feasibility evidence; recommends A. Filed unchanged as `reviews/2026-11-30-moon-12c-b1-results-gpt-review.md` (sha256 `e4ac47cf651f86748d402b5490d0b20178e920e070eb5a93974997f602e27725`, equal to the Mac copy `MOON-12C-B1-RESULTS-REVIEW-2026-11-30.md`). GPT reproduced the encoding output and the analysis JSON byte for byte and verified all 381 lossless captures. It did not rerun the browser capture or timing.

**Chad's decision (his own line):** "Choose A: close Moon 12c as assessed, not pursued for this release. The tested visual gain does not justify the picking, overlay and rendering integration. Keep the evidence and GPT's qualifications. File GPT's B-1 review unchanged and append its record corrections. No page or hub change."

**Classification (GPT's text, adopted):** 12c — assessed, not pursued for this release. Offline tests with the retained V3.1 grid demonstrated displacement. In the tested views, true-scale changes were difficult to see; stronger exaggeration chiefly altered the outline and shifted the texture under the existing lighting. Further production integration was not justified by the observed gain. Existing height colours remain the delivered height representation. This does not establish technical infeasibility or exclude later work.

**Corrections to this record (GPT §2–§5).** Where they conflict, these override the text above:
1. **Quantisation, not total error.** The ±37.8 m figure (§1) is quantisation error only. The polar-row replacement and linear filtering are further intentional transformations, so it is not a total error bound for the final texels.
2. **Calibration resolution.** The calibration (§1) shows that scale and bias apply within the image measurement's resolution (1.5 px tolerance). It shows neither exact sub-pixel agreement nor scientific accuracy.
3. **Narrow reading of the metrics** (§2):
   - a changed-pixel count is not a perceptual visibility score;
   - "outline" is a background-colour-threshold measure, not an independent geometric silhouette measurement;
   - similar totals for the 1° and 0.5° meshes do not establish pixel-by-pixel or perceptual equivalence (their similarity is a qualitative judgement in the inspected views);
   - differential parallax was not quantified;
   - sheet-scale pole and seam checks do not establish tear-free poles or seams at every resolution.
   The visual findings hold for these views, pictures, meshes, lighting and renderer only. They do not prove true-scale relief invisible in every display, or that displacement can never show useful interior effects.
4. **Phone width is not a phone.** The phone-width browser context is not evidence from a physical phone.
5. **"First use" withdrawn** (§3). The two-frame values measure a post-change wait on an already exercised page: the capture phase and calibration had already compiled the displacement shaders and uploaded the grid texture. **Cold shader-compilation and texture-upload costs were not separately measured.** The statement that first use is not distinguishable from an ordinary frame is not established.
6. **Frame intervals.** The timings are requestAnimationFrame intervals in that browser environment, including presentation scheduling and CPU/software-renderer effects. They are not GPU execution times, phone measurements or a hardware prediction. ×1 matching its control means no extra interval was resolved, not zero computational cost.
7. **Texture count stays untriaged** (§3). The rise from 1 to 4 textures across the harness's picture swaps is an observation in this offline harness. It does not identify a production leak, and it is not closed as harmless. The phone context was closed without the explicit restoration step.
8. **"At most ×10 on a 1° mesh" withdrawn** (§4). Those were tested candidates, not a proven maximum or an optimal design. Pursuing B would need a new implementation proposal, and this experiment neither authorises one nor supplies its decisions. C (computed relief shading) stays separate.

**Kept:** all B-1 evidence (repository and Mac), the assessment trail and GPT's qualifications. No page, served-file or hub change.
