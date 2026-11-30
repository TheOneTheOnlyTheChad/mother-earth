# Sun reference and Parker branch preview — independent review

30 November 2026 · GPT · tested head reported as `8e4026f`, packet reported on `1067247`

**Verdict: REVISE.** The shader mask and explicit texture ownership are appropriate approaches, and the screenshots demonstrate the intended reference view and historical charts. Two focused reproductions expose uncontained map-placement failure and an uncancelled sibling fetch. Correct R1–R4 before returning the preview. R5 is a visible presentation issue for correction or explicit owner acceptance.

Nothing is approved for merge or deployment. D9 is separate from this technical verdict.

## Identity, evidence and limits

Reviewed `/Users/chadobie/Documents/Mother Earth/_review/sun-ref-ui-preview/`, excluding `_to_delete/`.

- All **7/7** entries in SHA256SUMS pass.
- Packet SHA256: `b44dcc1dd44a84cc4a3c8c5fd550e6bb77905bb2d1a4362660a9321d6e816905`.
- Page diff SHA256: `49e2b172f255f94322242e61f8328ac53f9289a94c971d8c0d9b330f60052329`.
- Applied the patch to scratch copies of the existing local mirror's four changed files; it applies cleanly. All seven resulting file blob hashes match the new blob prefixes in the patch. This validates the reconstruction against the supplied patch, not against independently fetched GitHub commit objects.
- Read the reconstructed `sunref.js`, `sunglobe.js`, `parkerdata.js`, relevant HTML/CSS and `craft.js` change. Inspected the unaltered PNGs from `evidence/screens.tgz`, including the close polar gap, source key, partial-hour charts, barely visible arc and final-stop label.
- Read supplied logs, including failed/abandoned and later rerun records. Normal logs report reference 107/107 and Parker 42/42. Moon-lit's initial 0/0 is not treated as a pass; its later 138/0 log is present. Height and LOLA-return later reruns report 120/0 and 125/0.
- Ran two focused Node VM probes against the reconstructed actual page files. These use a minimal DOM/globe/fetch test environment and are identified below. They demonstrate JavaScript control-flow/resource failures; they are not hardware-GPU or browser reproductions.
- The package lacks the new UI-suite source, offline builders, builder tests and committed asset bytes. Consequently I did not rerun those suites or independently verify their GPU readback algorithm, builder outputs, source-to-asset transformations or Tides rebuild. No new browser smoke or broad regression sweep was performed.

## R1 — high: map-placement exceptions escape, leaving a false ready state and retained textures

`sunglobe.js` assigns `ref = res; refState = 'ready'` inside `loadRef`'s try, then performs `applyMap(); tick()` **after** its catch/finally. A failure while applying the material map is therefore uncontained. `applyMap` and the recent texture-construction path also have no general resource-ownership guard around placement.

**Reproduction:** execute the actual reconstructed `sunglobe.js` with an ordinary successful prepared reference pair, and a material whose map setter throws only when that reference texture is assigned. The initial plain map and startup work normally. Result:

```json
{"unhandled":"injected map placement failure","refState":"ready","map":"plain","commits":1,"freed":0,"state":"Loading the reference picture…"}
```

Both prepared textures remain owned by `ref`; neither is disposed, no unavailable explanation is presented, and the internal ready state disagrees with the visible plain map/loading words. This is a missing failure path, not a finding that ordinary material assignment fails in normal use.

**Required:** contain reference placement and readiness reporting in one transaction. Commit ready only after the required material/shader state is successfully installed; on failure restore a coherent plain state, withdraw failed bindings and dispose owned resources exactly once after detachment. Cover creation/placement failures in the changed recent-mode path too: `texFrom` can construct a texture before a later property assignment throws, and ownership must start at construction.

Add behavioural injections at the real boundaries, including material placement and texture configuration. Demonstrate that the old faults fail the new assertions. An upload/setter returning must not be described as a measured GPU upload completion. Do not promise to catch every possible driver failure; cover the synchronous failure boundaries introduced or controlled by this code.

## R2 — medium: one failed member of the pair does not cancel its sibling

`SunRef.prepare` uses Promise.all for the texture and mask fetches with the caller's AbortSignal. On one fetch failing, `loadRef` clears its timer and drops `refCtl` in finally without aborting that controller. The other fetch can remain pending, beyond the stated deadline, and a subsequent mode selection no longer has that controller to cancel it.

**Reproduction using the actual `sunref.js` and `sunglobe.js`:** let the description validate in the harness, return 404 for the picture, and keep the mask fetch pending with an abort listener. After failure reporting:

```json
{"maskStarted":true,"maskAborted":false,"refState":"failed","state":"Reference picture unavailable"}
```

**Required:** abort outstanding work on every retired/failed load, including pair failure, before relinquishing its controller. Keep the generation check and absolute deadline. Test both failed-sibling orderings and a late response after failure; verify no pending sibling and no unowned decoded/texture resources. A failure message alone does not establish cleanup.

The existing step checks and absolute elapsed check address the previously requested fetch/preparation deadline in ordinary success and cancellation paths. Starting that deadline when reference loading actually starts is a disclosed, acceptable interpretation; retain the separate startup-library timeout and clear loading states.

## R3 — medium: restore the scientific caveats in the actual page and Sources

The reviewed assessment carefully distinguished a chosen spherical projection of coronal emission from a measured surface. The shipped text drops that distinction:

- `sources.html#sunreference` says “94.6% of the surface is covered” and describes where an instrument “saw the surface”.
- `sun.html` calls the omitted area “about 5% of the surface” and presents the texture as a map of the whole Sun without explicitly stating the adopted-sphere assumption and coronal line-of-sight/height limit.

**Required:** describe accepted image samples covering about 94.6% of an **adopted sphere**, with the gaps retained; explain concisely that EUV emission comes from an extended corona and the reprojection is a viewing convention, not a reconstructed physical surface or measured temperature map. Keep the normalization and calibration disclosures already present.

Also make the missing plasma interval unambiguous in the actual copy: missing **row tags** run from 22 Dec 13:00 through 26 Dec 13:00 inclusive; values resume with the 26 Dec 14:00 row. Do not leave “from ... to ...” as if the gap ended at 13:00. The partial-hour disclosure should say the roughly 13-minute span was checked in sampled density/flag records, not imply verified exposure or completeness for all plasma variables.

The separate reference/Parker dates, no current-marker attachment and temperature omission are otherwise correctly carried into the preview.

## R4 — medium: make the tested sources and final break evidence reviewable

This packet contains the seven-page-file diff and logs, but not the actual new suites/builders/tests/assets described by it. In particular the only supplied break log is explicitly a **first pass**, where `no-gen` and `recent-paints` both report **107 passed, 0 failed**. The packet explains later changes and reports that final breaks fail, but the final break-run log and mutations are not supplied.

**Required for the recheck:** refresh the local review package with the exact tested versions of:

- both new UI suites and their final named-break runner/logs, including proof each mutation applied and reached the intended behavioural assertion;
- the two builders, builder tests and committed `assets/sun/` files;
- the source versions needed for any changed regression assertion and the Tides rebuild command/result, with the exact baseline/candidate identities.

A frozen source archive or separately verifiable per-file snapshot is sufficient; retained scientific inputs need not be duplicated. Do not overwrite the tested tree while suites run. Keep superseded first-pass logs as history. This request is to review the evidence already claimed, not to run an extra broad sweep by default.

Animals' candidate-specific byte-pin maintenance can remain for RC as proposed. The supplied main comparison is useful; the new mismatches must stay identified as pending, and the baseline exceptions re-established at RC rather than permanently excused. This preview is not regression-clean merely because those pin failures are expected.

## R5 — presentation: the chosen hour arc and final-stop label need a decision

The actual screenshots support the packet's candid finding: most of the one-hour arc is hidden under the marker at the present scale. The final-stop screenshot additionally clips the “hour continues beyond the checked path” text against the SVG boundary. The readout explains the hour, but the chosen orbit cue is not reliably legible.

Prefer a contrasting halo/wider visible cue around the selected segment and position the final-stop label within the SVG bounds. Preserve the actual time interval and marker; do not lengthen the arc to imply extra coverage. Alternatively Chad may explicitly accept the limited arc with the readout as the useful cue. Record that choice before RC; keep the final-stop information readable in at least its existing text equivalent.

## Other reviewed decisions

- **Direct map ownership:** justified by the stated cancellation/disposal limitations. Preserving the three pure functions and a byte-identical Tides output is the right contract. R1/R2 must close because ownership now sits with this page.
- **Categorical shader mask:** technically appropriate and materially stronger than relying on JPEG/canvas edge treatment alone. Nearest sampling and no mask mipmaps are explicit. Acceptance of the claimed GPU tests awaits R4's source; the screenshots and first-pass no-shader/linear-mask failures are useful supplied evidence.
- **Greyscale PNG:** a reasonable deviation from an indexed PNG; category validation reads actual channel values. No objection to 0–3 encoding.
- **Test hook `_probe`:** not a release blocker by itself and no security issue is established. It is mutable access to live scene state, so “test aid only” is a purpose label, not an enforcement mechanism. Keep it documented and narrow, or gate it in a way that still exercises the same renderer path. Tests must restore modified textures/uniforms/camera/output settings and free their probe resources.
- **Memory:** renderer.info counts and payload estimates are correctly separated from measured device memory. Cached reference textures remaining live after selecting Recent are not by themselves a leak; document cache ownership/lifetime and keep repeated-switch counts bounded.
- **Sources shortcuts:** their omission is a discoverability choice, not a scientific blocker. Keeping new detail links usable matters more than adding navigation in this preview.
- **SOURCE span:** with exact pinned inputs a fixed matching value is not a blocker; deriving it from timestamps would better prevent future drift.

## Separate D9 record for Claude

I independently read the sent Gmail message, not only Chad's report:

- **To:** `jinmeng@lmsal.com`.
- **Sent:** **30 November 2026, 14:37:11 SAST** (12:37:11 UTC).
- **Subject:** `SDO/AIA Rule 9 notice — reprojected AIA 193 Å image in a personal, non-commercial visualisation`.

This confirms notification sent, not provider endorsement or a reply. The packet's historical unsent wording belongs to its earlier snapshot; the separate current notification record should carry these facts. No additional message was sent by GPT, and no reply gate is introduced.

## Next

Correct R1–R4, decide or improve R5, and return the refreshed frozen preview package for recheck. Then proceed to the planned RC work only on Chad's instruction. No production approval is supplied by this review.
