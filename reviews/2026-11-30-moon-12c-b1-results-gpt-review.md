# Moon 12c B-1 — offline displacement results review
30 November 2026 • GPT independent review

**Verdict: PASS as bounded feasibility evidence. I recommend option A: close 12c as assessed, not pursued.** The experiment demonstrates working displacement and a modest visible benefit under the tested setup; it does not justify the integration work for this release in my judgement.

No production feature is approved. Chad must choose A or further proposal work. No new experiment, acquisition or broad test run is required to support A. The record qualifications below can be appended during close-out without another review round.

## 1. Evidence identity and independent checks

Reviewed main `f0553ad`, record `reviews/2026-11-30-moon-12c-b1-results.md`, evidence `docs/research/moon-12c/b1/`, and Mac `_review/moon-12c-b1/`.

I retrieved the results record, harness, texture builder, results JSON and analysis JSON directly at `f0553ad`; all match their synced Mac copies.

| File | SHA256 |
| --- | --- |
| B-1 results record | acba028b82ee6c7e410a187b8696ea3662cebe564422f4117728049d11600cff |
| run_b1.cjs | 01aa3d7dcfbb47b8da2b8e928e23ca4cd95369e945f9da45fa8ec0bfebd3706d |
| build_b1_disp.py | 9f67e80a28d2f223627c078ec10ca16ebb12785d224a6193242742ca2ffe7d61 |
| b1-results.json | 537ced67eaf3bc57b5412ea11304be9d1b87c7dcbc9f225397b5f8c9e10f8b68 |
| b1-analysis.json | 3b29a86eb2a7134fd83954074557a53e7db6cf3f4115878c07c1b10de7dee794 |

Independent checks completed:
- All six entries in PARTS-SHA256SUMS verify, including the record, evidence tree and four transfer parts.
- Reconstructed capture archive SHA256 matches `d8056587657ab8bd5f836262818b4a7a81c195428fc9065669a57b1b52c3bf19`.
- All **381 lossless PNGs** match caps-SHA256SUMS: 378 lunar captures and three calibration captures.
- Rebuilt the displacement texture and encoding output from the released grid: encoding output reproduces byte for byte, including texture SHA256 `705b64b4ab05797a4202dc84e9850fbc4893996224a31ad49994a0a4b2ef4aa1`.
- Reran analyse_b1.py against the verified lossless PNGs and results metadata: analysis JSON reproduces **byte for byte**.
- Inspected the harness, matched contact sheets, north/limb presentation and full-size raw intermediate near-side control, ×1 and ×10 captures.
- Checked the reported timing summaries against the stored repeats.

I did not independently rerun the browser capture or performance experiment. Reproducing the analysis is not an independent renderer benchmark.

## 2. Experiment contract and calibration: PASS

The run includes the requested nine conditions: 4° baseline, 1°/0.5° undisplaced controls, and ×1/×5/×10 on each candidate mesh. It includes both pictures, desktop/phone-width layouts, intermediate limb-visible views, cropped closest views, both polar orientations and the small rotation pair.

The same-mesh controls correctly separate tessellation from displacement. Captures wait for the visible intro to settle. The phone-width browser context is not evidence from a physical phone.

Calibration establishes that the displacement path works, with measured silhouette radii of 197, 219 and 208 px against predictions of 197.54, 219.80 and 208.57 px. The declared 1.5 px tolerance is met. This demonstrates scale and bias within the image measurement's resolution, not exact subpixel agreement or scientific accuracy.

The two preliminary harness failures are disclosed and did not contribute lunar captures. Fixing the mesh lookup and excluding the box border from the calibration scan addresses defects in the measurement apparatus. There is no evidence here of relaxing the calibration threshold to force a pass.

The encoding and layout are explicit:
- reviewed V3.1 grid as input;
- south-first data rows, rolled longitude layout, linear filtering and declared wrap/mipmap policy;
- pole-row treatment stated;
- physical zero encoded at byte 115, leaving a reported −33.196 m residual before exaggeration.

The ±37.8 m figure is **quantisation error**, not a total error bound for all final texels: the intentional polar-row replacement and filtering are additional transformations. Keep that distinction if quoting the number.

## 3. Visual result and usefulness

I agree with the limited visual judgement:
- At ×1, the control and displaced images are difficult to distinguish in the inspected normal-size views, despite measurable pixel changes.
- At ×5, the outline change is modest.
- At ×10, the altered silhouette is readily visible, alongside shifts in the projected texture.
- The experiment adds no directional terrain shading. It does not reveal a new, strongly readable hillshade across the disc.

This is evidence about these particular views, pictures, meshes, lighting and renderer. It does not prove that true-scale relief is invisible in every possible display or that displacement can never show useful interior effects.

The pixel metrics are valid as the declared image-difference measures. Their interpretation should remain narrow:
- A changed-pixel count is not a perceptual visibility score.
- The “outline” metric is based on a background-colour threshold, not an independent geometrical silhouette measurement.
- Similar totals between the meshes do not establish pixelwise or perceptual equivalence. The supplied visual comparison supports a qualitative judgement of similarity in the inspected views.
- The rotation pair was captured, but differential parallax was not separately quantified.
- Sheet-scale checks do not establish globally tear-free poles or seams at all resolutions.

These limits do not undermine A. An owner can reasonably decide the observed benefit is insufficient without proving the absence of every possible benefit.

## 4. Performance and resource findings

### Supported

The actual geometry buffers confirm the assessment:
- 4°: 181,472 B;
- 1°: 2,864,192 B;
- 0.5°: 14,532,512 B.

Those are typed-buffer payloads, not total process or graphics-memory measurements. R8/no-mipmap texture payload estimate is 4,147,200 B.

The stored software-renderer repeats support the reported warmed frame-interval summaries: approximately 16.7 ms baseline, 66.6 ms for the 1° control and 150.1 ms for the 0.5° control, with the ×10 conditions reaching approximately 83.3 and 200.1 ms respectively.

These are requestAnimationFrame intervals in that browser environment, including presentation scheduling and CPU/software-renderer effects. They are not isolated GPU execution times, physical-phone measurements, or a hardware-GPU prediction. Matching the ×1 interval to its control means no extra interval was resolved there, not zero computational cost.

### Correction to “first use”

The timing phase occurs **after** the capture phase and calibration have already exercised displacement shaders and textures. During that phase, B1.disp can reuse an existing grid texture and previously compiled shader program. Its reported value is time waiting for two animation frames after a change.

Therefore the record's statement that first-use shader compilation and upload are indistinguishable from an ordinary frame is **not established** by that measurement.

Append a correction:
> The two-frame values measure a post-change wait on an already exercised page. Cold shader-compilation and texture-upload costs were not separately measured.

No rerun is needed if closing with A. A later implementation proposal would need its own cold and warmed measurements, appropriately scoped.

### Cleanup and texture count

The desktop run demonstrates restoration of the 4° geometry and removal of the displacement-map binding, with texture count falling from 5 to 4 after disposal. The phone context did not execute that explicit restoration; it was closed.

The increase from one texture at page start to four after picture swaps remains **untriaged**. These counts alone do not identify a leak in production or establish its cause. It should remain recorded as an observation in this offline harness, not quietly closed as harmless and not promoted to a confirmed site defect.

No production modification is required by this review to pursue that observation.

## 5. Decision recommendation

**Choose A for the current Moon programme.**

The reason is the balance of observed benefit and known integration work:
- Existing height colours already provide a full-disc height display.
- The tested displacement gives modest true-scale/×5 changes and a more visible exaggerated outline at ×10.
- A production feature would still need agreement between picking and rendered terrain, rules for the dated path and markers, polar handling, disclosures and device validation.

This is a judgement that the extra feature is not worthwhile **for this release**, not a finding of technical infeasibility.

The evidence does not establish a strict “at most ×10 on a 1° mesh” limit. Those are tested candidates, not a proven maximum or optimal design. If Chad prefers to pursue B, a new implementation proposal is required; the current experiment does not authorise one or supply all its decisions. C (computed relief shading) remains separate.

## 6. Close-out on Chad's choice of A

Suggested owner instruction:
> Choose A: close Moon 12c as assessed, not pursued. The tested visual gain does not justify the picking, overlay and rendering integration for this release. Keep the B-1 evidence and GPT's qualifications. No page or hub change. Reconcile the complete Moon checklist against the original brief and return the close-out for GPT's review and my acceptance.

Suggested classification text:
> 12c — assessed, not pursued for this release. Offline tests with the retained V3.1 grid demonstrated displacement. In the tested views, true-scale changes were difficult to see; stronger exaggeration chiefly altered the outline and shifted the texture under the existing lighting. Further production integration was not justified by the observed gain. Existing height colours remain the delivered height representation. This does not establish technical infeasibility or exclude later work.

Append the record qualifications in sections 2–4, retain the full evidence and existing unresolved observations, and bring the Project checklist into line during final reconciliation.

A PASS on this results review does not itself classify the item on Chad's behalf, accept the full Moon programme, or start Sun/Parker. After his A decision, the next task is the full Moon reconciliation against the original brief, including delivered features, explicit non-pursued decisions, deviations and carried verification limits.

