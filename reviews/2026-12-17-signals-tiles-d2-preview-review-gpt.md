# SIGNALS tiles D-2 — independent preview review

17 December 2026 · GPT reviewer · **REVISE (focused correction before RC)**

The complete viewer is a sound continuation of the three-subject proof. Independent local browser samples passed for the newly hosted subjects, audio pause/release, cancellation and startup rollback. One current build-tool invariant is broken and must remain an active check. Also restore an unrelated historical evidence image and narrow two measurement claims. No further redesign is requested in this review.

## Exact identity and scope

- Branch: `signals-tiles-d2`.
- Reviewed head: `fff0906d758f7788a22daa90b000dc9ed917e210`.
- Served-code commit: `76e8e2d821d77219232cec7e0049481a44131a29`.
- Remote main remained `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa` on fresh `ls-remote`; the named branch also matched.
- All 19 packet checksums passed. All 28 root SIGNALS files in the composed reviewer export match the head's Git blobs. The measurement receipt's 27 file hashes match those bytes.
- The composed local export matches **204/204** proof-manifest entries by bytes and SHA256. Proof manifest SHA256: `e9339e297ad267fe8c4d78819f87b0a4753b8ce8d84091ace8fe7e9f2e8ff13f` (2 added, 21 changed, none removed versus GloTEC's 202 paths). This is a local preview check, not a live verification or a release manifest approval. The copied manifest still has GloTEC descriptive text and a null candidate; replace those during RC preparation.
- No other page, hub code, collector, source data or access setting changes appear in the reviewed diff. The unrelated historical PNG below is an evidence-file exception to the claimed scope.

## R1 — keep the ionogram regeneration check active and repair its sources

`phase1/signals-iono-activated.test.cjs:100`, test **0e**, checks `enable(disable(current tree))` against five current activated files. It is not a comparison against a frozen historical release. The adjacent comments explicitly distinguish it from historical gates 0g/0k and retain 0e/0f as current inverse checks.

The candidate edits `signals-iono.js` and its inline loader but leaves the actual builder inputs unchanged:

- `phase1/signals/iono/signals-iono.src.js:83` still exports only `{ open }`, with no pause/resume/release.
- `phase1/signals/iono/loader.tpl.html` still has no `window.__sgLoaders.io` cancel adapter.
- `phase1/signals/build_iono.py:168` and `:192` read these two inputs whenever `enable` runs.

I independently repeated the builder's module emission (data injection and shipped header, without the image-processing or whole-tree enable step). It produces **6,189 B**, SHA256 `87df399df621e934feb8240d1a5a74a0f770611b9a5916870e3641dc3b730ede`: exactly the old main module, without pause/release exports. The candidate is **6,468 B**, SHA256 `899f5fa09f5f7a0c3bcdfcb0e403a75bdecad9af266bd2f3d283be3a3513a8ea`.

Claude's actual branch log independently corroborates this: 0e fails and reports a rebuilt 6,189 B module; main passes 55/0, branch 54/1. The permitted-image/privacy check passes in that log; the failure is reproducibility/lifecycle source drift, not a finding that another image was published.

**Required correction:** update the ionogram source and loader template, regenerate/reconcile the served output and pins, and make the existing current-tree 0e/0f checks pass. Preserve the permission, acknowledgement, autoscaled-label and privacy checks. Do not move 0e into history or replace it with a hash of this candidate. A future rebuild must preserve the lifecycle exports and cancellation hook that this host requires.

**Focused evidence:** current enable/disable round trip; permitted-image checks; hosted ionogram Open, leave during code/data load, retry and cap=1 eviction. A control that removes the new source/template hooks must fail the active check. No new image acquisition or provider contact is needed.

## R2 — restore the unrelated historical evidence PNG

The branch changes `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png`:

| Tree | Bytes | SHA256 |
| --- | ---: | --- |
| Main | 105,003 | `1bd5ab080f4a7729b2048326bb75120d8979dd256b4bfb48eb7e3cb939606c59` |
| D-2 | 105,002 | `1c06d2c7ffdb59e655ad31e2ffd972e13454f2d35e0e3d0963e0af9e634d7181` |

Restore main's exact historical file before RC and identify the restoration in the record. This is not a defect in the new viewer; it is an unrelated mutation of retained evidence and should not travel in this release.

## N1 — qualify the cost and retention record

These are record corrections, not demands for more data or a large performance exercise:

- `measure-d2.cjs` opens each subject using a specific `PLAN`: one animal recording, default satellite views plus comparisons, and GW data without triggering its lazy audio. **3,013,632 B** is the sum for that scripted first-opening sequence across 15 subjects. It is not every recording, every optional asset, a session ceiling or a full-cache total. Say which choices were measured; change the script comment “every view” accordingly.
- The approximately **+3.21 MB** JS-heap delta after the cap=3/cap=1 walks is an observed reading in that environment. The script does not attribute every retained object to code/closures or establish an irreducible memory floor. Retain the measurement and qualify its interpretation. The 8.45 Mpx figure is a canvas inventory for the sampled large-subject states, not total browser/GPU/decoded-image/media memory.
- Keep default retention at 3. The `cap=1..15` measurement override means this is a default, not an unconditional maximum in this preview. RC should state its disposition and the applicable resource budget explicitly.

The earlier 0.64 Mpx cap=3 walk is order-dependent (the last three visited subjects), not a bound on every set of three. The record already gives the larger sampled combination; carry that context.

## Accepted owner decisions

Chad's current instruction is: “new limits are fine by me, they were always going to go slightly over”. Record this as acceptance of the proposed size limits in D-2 §8, including the D-1 items. Do not leave them described as ungranted proposals.

| Item | Accepted cap (bytes) | Reviewed bytes |
| --- | ---: | ---: |
| Animal calls module | 55,500 | 55,290 |
| Band-plan module and its first Open | 20,500 | 20,321 |
| Spectral module | 19,000 | 18,760 |
| `signals.js` integration delta, using its recorded baseline | 2,000 | 1,802 |
| GW module | 33,000 | 32,843 |
| Sentinel-2 comparison module | 16,500 | 15,998 |
| Sentinel-1 comparison module | 16,500 | 15,936 |
| Whole-day soundscape module | 16,000 | 15,343 |
| Tiles host JS + CSS combined | 42,000 | 39,123 |

These are the named caps, not blanket permission to change arbitrary limits or replace behavioural assertions with candidate hashes. RC must give final page/first-open totals and comparison baselines, update applicable size assertions, and distinguish historical frozen-file gates from active build invariants. Keep the subject default at 3 as recommended. This message is not production approval.

## Checks and evidence

### Fresh independent checks

- Packet SHA256 checks; remote main/branch; root Git-blob identity; local 204-path manifest; measurement receipt hashes.
- Source comparison of all 16 named observation/overview sections against the released main served file: unchanged except the already disclosed D-1 satellite/GW markup. Reviewed the D-2 adapters and host routing, multi-section handling, About placement, cancellation and explicit `fit === null` guard.
- Desktop in-app Chromium, composed exact export, actual viewport **1280 × 720**. Opened magnetic, spectral, swell, seismic, infrasound, Schumann, solar, radio sky, human-made radio (both diagram and band chart), the ionogram, and overview. Sampled states reached Ready; the eight-subject walk showed no sideways overflow and no playing audio. Overview showed 67 marks in four SVG panels. This is not a claim to have independently exercised every control/view or replayed Claude's whole suite.
- Played a humpback recording using the actual Play button; it entered Playing. Switching away paused it at about 0.77 s. With cap=1, loading another subject evicted it: audio elements and its canvases were removed, and returning gave a truthful Released state. Magnetic eviction/reopen also worked. The hidden-panel redraw guards did not cause a failure during this sample.
- `#glotec` opened the GloTEC explanation and permitted ionogram together, with focus at the explanation and no model frame rendered on this page; the permitted ionogram opened normally on request.
- Independent slow-response server: delayed magnetic JSON for 8 s. Leaving during Loading restored a working Open button and the explicit stopped message. Returning remained Not loaded, with the chart hidden; opening spectral in between worked. No browser globals were called to drive these interactions.
- Independent startup fault: the reviewer server threw after the first route and repinned the modified response so integrity enforcement was still active. The host rolled back to all 17 main sections visible, removed its shell/About additions and showed an honest released-page banner. No captured page-console error. The local files remained byte-identical to the preview manifest.
- Builder module-emission reproduction described in R1; actual full round-trip failure is from Claude's logs, not a full round-trip run by GPT. System Python lacks Pillow; no package installation was needed for the decisive module/source comparison.
- Inspected Claude's desktop calls and narrow magnetic renders. Narrow image inspection is author-render evidence, not a fresh physical-phone test by GPT.

### Reused evidence, explicitly attributed

Claude's identified focused log reports **508/0**. His break summary reports **40/40 caught**; the revised magnetic pause/release/loader checks and fit-zero control fail at the intended behavioural assertions. I inspected their harness and logs; I did not rerun the full matrix or all module suites independently.

The correction to earlier `landsat-pause-keeps-load` break evidence is accepted and must stay in the records: the old interception bypassed the intended mutated module and caused an integrity failure. That specific old negative-control claim is withdrawn; the corrected fallback route catches a late load commit. Earlier independently observed normal cancellation is not invalidated by this harness correction. Do not describe every historical break run as sound without that exception.

The other branch-only regression failures require explicit disposition during RC: accepted sizes can be updated; genuine frozen-release identity assertions can be preserved historically with a current successor. **R1's active regeneration invariant cannot be treated that way.**

## Limits and next step

This remains an off-main, flagged local preview. No live Pages delivery, production verification, real phone, Safari, Firefox, touch, screen reader or total memory/performance measurement is claimed. The accepted short-screen satellite Where-line trade-off and the newly hosted subjects' one-column layout remain disclosed. The pre-existing spectral “about 15 KB” wording remains a small separate correction, not a science or data change.

File this review and evidence unchanged. Fix R1, restore R2, correct N1 and record the accepted caps, then return the exact patched head and focused evidence for recheck. Keep the current scope and avoid another design expansion. After a pass, prepare the exact RC with final caps, active checks, manifest/verifier, default/fallback routing and rollback; GPT reviews that candidate before Chad's own exact-candidate Approve line.

Main/site/hub are unchanged. Unified Workspace remains paused; R12 remains parked; C1 remains blocked/protected. Raise only: NOAA XRS from 18 December, organic soil around 25 December on its recorded process, ATAP after 15 January 2027 drafted to Chad first.
