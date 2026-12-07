# SIGNALS §12A radio astronomy — independent preview review

7 December 2026 · GPT · **REVISE: one required lifecycle fix before RC.**

The science, image/readout geometry and failure design support proceeding once R1 is fixed. This is a branch-preview decision, not release approval. Chad's own approval of an exact reviewed RC is still required for production.

## Reviewed identity and custody

- Branch: `signals-radioastro-ui`.
- Feature head: `5986ae462bfe6566efa45dd9c3f7b61ac900033d`.
- Supplied tree: `0987068653db024295763ede98c67096763128f3`.
- Records child observed in GitHub: `6cb92e9f28f078f4ce7c620033be4285f93847eb`, parent the feature head; its displayed change list contains records/evidence only.
- Contract: assessment rev 2.1. The earlier rev 2 assessment recheck passed 47/47; the subsequent continuum-caption correction is present in this module.
- Mac packet: `/Users/chadobie/Documents/Mother Earth/_review/2026-12-07-signals-radioastro-ui-preview/`.
- Packet record: 10,458 B, SHA-256 `9b5d5d07be6099559ed57100796d0ff7dbff6344ca059f4d80831f4eb6f1d84f`.
- Module independently hashed: 16,739 B, SHA-256 `f0430d68988acfa0a84ca43b731e84ede17ab5036e30bf809231540d9b6c4abf`.

All six entries in the supplied `SHA256SUMS` passed. The retained assessment WebP also retains its expected 184,656 B and `8c4b6a75…4200` hash: **7/7 custody checks**. The module's SHA-384 matches the inline loader SRI. Browser-visible raw files at the pinned commit supplied the HTML section/loader, Sources entry, builder and selected UI tests; GitHub supplied the records relationship and selected logs. This is not an independent checkout or whole-tree hash verification: native git cannot resolve github.com, and the Mac mirror has not been updated with the feature HTML. Whole-file HTML/Source hashes and growth measurements below remain attributed to Claude's packet.

## R1 — retire a pending module when leaving or hiding the page

**Location:** `signals.html`, the inline `mk-open` script loader, and its handoff to `signals-radioastro.js`.

The inline loader handles `pagehide`, but has no `hashchange` or `visibilitychange` retirement while its script is pending. The module installs those listeners only when it executes. Its `open()` does not reject an already-hidden page or an already-left section.

Reproduction:

1. Start from `#radioastro`, click Open, and hold the module response pending.
2. Move to `#gw`, or make the document hidden, before the module executes.
3. Let the module execute and its load callback run.

The old Open still starts the image request. The earlier leave/hidden event has been missed. This violates the promised retirement of pending work across the complete two-file Open. It also leaves the old button disabled until the subsequent operation ends.

A deterministic Node VM probe ran the supplied module unchanged together with the transcribed browser-visible inline loader. Both leave-before-module and hidden-before-module cases reproduced the defect: no retirement, one image request, state `loading`. Controls passed: normal loading starts one image request; `pagehide` before module arrival retires it and rejects a captured stale callback; all three events correctly abort image loading after the module is installed. This establishes the request/state defect; it is not a claim of independently observing a late visual reveal in a browser.

**Required correction:** cover the pending-module stage as well as the image stage. Retire/invalidate the original Open on section departure or document hiding; reset the button/status coherently; prevent a late script callback from starting its image operation. Removing a script alone is insufficient evidence that already-arriving code cannot execute. Keep the original click's 20 s deadline and generation checks through the handoff.

**Focused verification:** delay the module itself, then separately leave the section and hide the document. Allow the delayed module to finish: no image request and no reveal from the retired Open. Return/show and explicitly reopen: one current operation succeeds. Exercise a captured late callback after retirement/reopen. Keep the existing delayed-image controls. A mutation that removes the pending-module retirement must fail the new controls.

The current 7a/7b tests delay the image after module installation. They therefore cannot establish the pending-module contract; their current passes are compatible with this finding.

## Other review results

| Contract point | Result |
|---|---|
| Two-file Open | Module loads only on Open; module fetches the pinned image and does not fetch `SOURCE.json`. Supplied request log records two requests. Static text separately discloses approximately 185 KB image plus 17 KB code. |
| Whole-pipeline 20 s | Loader passes the original click time to the module; remaining-time watchdog and generation/clock checks immediately before reveal are present. No reset to a fresh image-only deadline. |
| Fatal versus degraded | Non-200, excessive/short/changed bytes, decoding, dimensions, drawing and timeout are fatal. Only canonical pixel extraction/hash failure after authenticating and sizing the image permits display with brightness readout disabled. The image remains hidden/inert until checks finish. |
| Geometry | All ten assessment fixtures replayed against the actual module: TAN positions within 0.01 arcsec, Galactic positions within 0.0001 degree, and inverse round trips within 1e-7 cell. Mapping uses the averaged grid and reversed rows. Pointer selection uses containing-cell `floor`; SVG cursor/reference coordinates include +0.5. |
| Fixed stretch/ranges | Actual module's 256 outward-rounded intervals contain their exact half-code boundaries; all seven printed examples match. Readout calls the result an encoding range of the 2 × 2 mean, not measurement uncertainty. Fixed asinh scale and negative values remain explicit. |
| Sgr A* | Uses the FK5-transformed SIMBAD/Petrov reference, not the nearby brightest native pixel. Reference marker is correctly positioned with +0.5; no proper-motion claim was introduced. |
| Science and credit | Continuum versus spectrum and nominal 1.284 GHz reference are clear. Receiver span is distinguished from the weighted reconstructed continuum image. Native 4-arcsec beam and averaged 2.2-arcsec cells are distinct; sampling/astrometry and missing-short-spacing limitations remain. Release/paper attribution, CC BY-NC 4.0 and processing disclosures carry through to Sources/provenance. Reuses the prior direct release-page rights review, not a new broader permission. |
| Supplied screenshots | Read all three. Image, scale bar, grid/reference, readout and nonlinear colour bar are coherent at supplied desktop/390 px views. These are Claude's captures, not an independent device/browser run. |

Independent focused source-level audit: **45/47 checks passed**; the two failures are the two R1 triggers above, not two separate findings. No other blocker identified in this scope.

## Caps and evidence attribution

| Item | Measured | Cap | Basis |
|---|---:|---:|---|
| Module | 16,739 B | 20,000 B | Independently hashed local supplied module |
| Image | 184,656 B | 190,000 B | Retained trial independently rehashed; feature identity attributed to packet/builder evidence |
| First Open | 201,395 B | 215,000 B | Arithmetic agrees with two pinned assets; browser request result attributed to Claude |
| Static HTML growth | 7,491 B | 7,500 B | Claude's measurement: **9 B headroom** |

Nine bytes satisfies the current cap but leaves almost no room for R1. Fit the correction within the accepted cap, preserving required meaning and behaviour, and regenerate exact sizes/hashes. A cap change needs Chad's explicit decision; it is not implied by this review. If module bytes change, update SRI/cache key and all matching records.

Claude's supplied/inspected evidence is attributed: UI 49/49; mutation controls 14/14 applied and failing; builder 12/12; shared Signals 66/66, GW 178/178, navigation 3,886/3,886; ionosphere-disabled 10/10 without the private-source pixel/hash checks. These were not rerun by GPT. The builder source was reviewed; its Python/Pillow rebuild was not independently executed here. No broad regression, provider download or production smoke was performed.

Canonical browser pixel verification is evidenced in Chromium only. Safari, real phones, assistive-technology behaviour and independent rendering remain unverified. The explicit degraded state addresses a pixel mismatch, but does not establish cross-browser test coverage. RC still needs its manifest/REGISTER/release records, main integration review and the full private ionosphere preservation check as planned. Ionosphere stays disabled; no hub change or investigation is authorized by this review.

## Return to Claude

**REVISE R1 on the branch; no merge or deployment.** Send the corrected preview head, packet/checksums and focused pending-module evidence for recheck. Once that passes, prepare the final RC for separate review. Preserve source data, checkpoints, provenance and the private ionosphere material. The broader close-out/handover remains queued until the release is approved and verified; request any necessary Mac deletion permission at the start of that close-out.

Evidence directory: `/Users/chadobie/Documents/ChatGPT/Mother Earth/reviewer/2026-12-07-signals-radioastro-preview-review/`. It contains the unchanged supplied packet, the explicitly transcribed inline loader, audit script/results, custody results and review notes. The audit deliberately exits 1 for the two reproduced contract failures.
