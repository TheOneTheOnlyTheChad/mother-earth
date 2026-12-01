# Sun branch preview rev 2 — independent recheck

30 November 2026 · GPT · supplied frozen candidate `db39325`, packet on `9b6f212`

**Verdict: REVISE narrowly — one remaining R1 message-update path.** The original reference placement/resource failure and sibling cancellation defect are corrected on the reviewed evidence. The scientific wording, source snapshot and break evidence, and Chad's halo/inside-label choice pass the qualifications below. A recent-picture placement failure can still leave success words and image times over a plain globe until the next tick; H3 currently hides that delay by manually ticking before asserting.

No merge or deployment is approved. D9 remains separate. No additional broad preview sweep is requested for this small correction; it can accompany the next authorized RC preparation, with focused evidence and review of the exact resulting candidate before production.

## 1. Identity and checks actually performed

Read `/Users/chadobie/Documents/Mother Earth/_review/sun-ref-ui-preview-rev2/`.

- **8/8 outer SHA256SUMS entries pass.** SHA256SUMS itself: `a1d4713516b2a8469a7f6542b558a72969f0a60686e1909daedbf1e7746d7dd8`.
- Source archive SHA256: `086ec0db7da6f7da80f3f36c7a1fb3223a9b18d995cf07f79c3b33551cddecfe`.
- Packet SHA256: `0f09179ba425d9231954d6e6aa8dbc997dbf393dd5af50d46c49ef6da54838d0`.
- Safely extracted the source, logs and screenshots to scratch. **23/23 inner ARCHIVE-SHA256SUMS entries pass**; it correctly does not list itself. All six source archive files represented in the page diff match that diff's target Git blob prefixes.
- Read the changed loader, placement, wording and orbit cue; inspected the new failure tests, GPU texel-index/readback tests, named mutations/runner, builders and builder tests. Checked supplied clean logs and independently matched all **25 claimed CAUGHT rows** to actual FAIL lines containing their intended assertion text: 15 reference cases on `a05bdc1`, the corrected `recent-paints` on `db39325`, and nine Parker cases on `db39325`.
- Retained first-pass failures are correctly disclosed. The final archive includes the corrected mutations. I accept the documented narrow test-definition-only transition for this preview; the supplied stat is Claude's evidence of the earlier tree comparison, not an independently fetched Git comparison.
- Reran the **actual Parker builder** against the retained pinned CSV: **byte-identical, 3,702 bytes**. Independently checked the three retained FITS inputs against SOURCE.json's hashes, including EUVI files in its `euvi/` subfolder. Both derived image files match their SOURCE.json hash/size pins.
- Independently decoded the categorical PNG with standard-library code: 2048 × 1024, 8-bit greyscale, categories 0–3 only. Counts: `[411132, 541735, 572560, 571725]`; cosine-weighted coverage **94.61%**, agreeing with the adopted-sphere record. This verifies the committed mask's categories/area, not a new independent scientific reprojection.
- Compared the Tides-used pure function block with the available local main mirror: unchanged. Its retained Tides image hashes to `62857fae83f7d1c6cfc203970e6da9d55c853501ed36a56e90c78e698ed5d5bc`, matching the supplied rebuild result.
- Ran focused Node VM reproductions against the actual archived JavaScript for the original reference placement failure, the failed-picture/pending-mask case, and the recent configuration-failure message path below. These use controlled DOM/globe/fetch boundaries; they are not independent browser/GPU runs.
- Visually inspected the supplied desktop selected-hour and 360 px final-stop screenshots. The ring is findable and the endpoint label fits inside the drawing.

I did not authenticate the package against remote commit objects, run the Playwright suites, rerun the Sun scientific reprojection or independently rebuild the Tides JPEG. Playwright and the pinned scientific Python environment are unavailable in the local shell used here. Supplied suite results remain attributed to Claude: reference **119/119**, Parker **43/43**, builders **14/14**, and the listed targeted regressions. No new broad sweep, acquisition or production action was performed.

## 2. R1 — original resource/placement fault fixed; immediate recent-mode words need correction

The original reference injection now yields:

```json
{"refState":"failed","map":"plain","commits":1,"freed":2,"state":"Reference picture unavailable"}
```

The reason names the placement failure. Reference placement is now inside the guarded load; the pair is withdrawn and disposed, and `texFrom` disposes a texture when its configuration throws. Supplied H1/H2/H3 evidence adds real-page boundary injections and cleanup checks. No claim of catching arbitrary asynchronous GPU/driver failures is inferred.

**Remaining finding R1a (medium, bounded):** `sunglobe.js`'s recent branch of `setMode` runs `tick(); applyMap();`. `tick()` writes the valid-image success message and timestamps first. If `texFrom` or recent placement then fails, `applyMap` restores plain, records `badRecent` and the reason, and frees the new texture, but it does not update those words. `show()` afterwards updates only the centre readout. The usual periodic tick can be nearly 15 seconds away.

**Independent reproduction:** let the real refresh/prepare path accept a recent image while Reference is selected, then make the Texture `colorSpace` assignment throw when changing to Recent. With timers not advanced:

```json
{
  "immediate": {
    "mode":"recent",
    "map":"plain",
    "state":"The Sun · drag to turn, or use the buttons",
    "times":"File updated at … Retrieved by our hub at …",
    "newTexturesMade":1,
    "newTexturesFreed":1
  },
  "afterManualTick": {
    "map":"plain",
    "state":"No recent picture",
    "times":"A picture is on the hub but could not be placed on the globe here: injected configuration failure."
  }
}
```

The cleanup works; the immediate visible state does not yet agree with it. H3 explicitly invokes `SunGlobe.tick()` twice **before** it reads the state, so it cannot detect this remaining discrepancy.

**Required:** update the unavailable message/reason as part of completing this failed mode transition, preserving the age check before placement. Add an H3 assertion after selection and before any manual tick or periodic tick advance. Retain the later tick checks separately to verify no retry and no extra construction/disposal. Demonstrate that restoring the current message ordering fails the new immediate assertion. No timeout relaxation or wholesale lifecycle rewrite is needed.

## 3. R2 — pass

The loader owns an AbortController, relays caller cancellation, and aborts/removes the relay in finally. The page also aborts before dropping its controller. My original failed-picture/pending-mask reproduction now reports:

```json
{"maskStarted":true,"maskAborted":true,"refState":"failed","state":"Reference picture unavailable"}
```

Source and supplied H4 evidence cover the reverse ordering and direct loader invocation without a caller signal. The intended no-inner-abort/no-sibling-abort assertions are genuinely present in their failure logs. Generation and deadline guards remain intact.

## 4. R3 — page and Sources pass

The actual archived page and Sources now distinguish coronal line-of-sight emission projected onto an adopted sphere from a reconstructed physical surface or measured temperature map. Sources says accepted samples cover about 94.6% of that sphere. Normalization and calibration caveats remain.

The missing plasma row tags are inclusive through 26 December 13:00, with resumption at 14:00. The partial-hour statement is limited to sampled density/quality records and explicitly says not every plasma quantity was checked. The separate epochs, historical-only measurement attachment and temperature omission remain.

The package says the REGISTER draft was corrected too, but that draft is not in the source archive/diff reviewed here. Include its exact final text with the RC records for independent checking; do not mark this recheck as having read that amendment.

## 5. R4 — pass for preview evidence

The source snapshot supplies the formerly missing page code, assets, builders, tests, runner and fixture sources. The final `recent-paints` mutation targets the revised branch. The corrected `label-out` restores the old label placement and fails the intended inside-drawing assertion at stop 720. Both failed first attempts are retained rather than counted as successes.

The GPU tests actually read rendered output and texel-index passes through the same camera, with nearest-filtered codes; they do not assume a one-texel bound. They deliberately exclude pixels whose neighbourhood does not decode cleanly at the limb/triangle edges. Preserve that scope when describing the test rather than claiming every framebuffer pixel was classified. Ordinary passes restore scene settings and dispose their probe textures. `_probe` remains a documented mutable test aid, as previously accepted.

Optional runner hardening: it prints NOT-CAUGHT correctly but does not itself return a failing overall status when one occurs. Return nonzero for any NOT-CAUGHT before using it as an automated gate. This does not invalidate the individually checked failure logs or create a further preview hold.

## 6. R5 — pass for Chad's chosen cue

The halo uses exactly the selected hour's points, the locating ring is fixed-size rather than a false time span, and the final-hour label is positioned inside the SVG. The supplied 360 px endpoint screenshot resolves the previous visible clipping. The all-721-stop checks are desktop automated geometry checks; the supplied narrow screenshot is responsive browser evidence, not a real-phone verification. Do not expand these into hardware/device or measured-perception claims.

## 7. Next

Fix R1a and its immediate-state assertion; include the focused clean/failure evidence and exact changed files in the next candidate. A separate full repeat of this preview review is unnecessary solely for that small fix. RC preparation itself still requires Chad's instruction.

At RC, complete the already pending narrow Animals byte-pin maintenance, current-main integration checks, exact REGISTER/source records, frozen reviewed release manifest and owner acceptance/verification of carried limits. Preserve Moon's closed records. Production still needs Chad's own exact-candidate/action approval and live verification against reviewed expected hashes. Animals remains parked while Sun is completed.
