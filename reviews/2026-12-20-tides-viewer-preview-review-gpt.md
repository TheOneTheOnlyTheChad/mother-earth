# Mother Earth — Tides viewer preview: independent review

20 December 2026 · GPT

**PASS for release-candidate preparation** at `2aa38ad9b6a636954595bec79a77d538f7115a78` on `tides-viewer-preview`. No code revision is requested by this review. Main remains `d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18`. This verdict does not authorize a production merge or deployment.

The implementation follows Chad's recorded D1–D8 decisions: one regrouped viewer, whole-node movement of the existing readout/explanation, scoped CSS, a no-3-D layout, the aside's corrected accessible name and a documented `?design=full` fallback. Model behavior, imagery, scientific wording and dedication remain unchanged.

## Independent checks

- Fresh remote refs confirmed the named preview and unchanged main. Main and the reviewed assessment are ancestors of the preview.
- All 43 packet hashes match; 41 committed payloads match exact-head Git blobs. README and the standalone diff are correctly identified as packet metadata.
- Served scope is exactly two additions (`tides-viewer.js`, `.css`) and one change (`tides.html`), none removed. All other 209 old served blobs and both in-force Timeline pins are unchanged. A future RC should therefore cover 212 paths. This is a Git comparison, not a live-site run.
- Actual host bytes fit their caps: JS 2,568 B / 3,000; CSS 1,630 B / 2,500; HTML growth 742 B / 1,100. Removing the loader restores main's exact HTML. Both embedded SHA-384 integrity values match the files, and both new URLs use the new cache key.
- The generated Tides check passed on a small exact-head export: cross-section and three image records agree.
- The previous GPT recheck and zip are filed unchanged; all 53 entries in that zip's checksum manifest match. Candidate backlog equals the preceding 60,566 B master.

## Host lifecycle and failure recovery

Code inspection confirms synchronous activation and reverse-order teardown. Nodes retain their existing identity and module-held references. The observer watches only the scene's 3-D state; there are no host timers, data requests, input handlers or model calls. Scoped CSS is inert until the activation class is set. The loader waits for the stylesheet before loading the host; missing or integrity-rejected assets leave the released layout usable.

GPT independently exercised the exact host in a separate Node VM with a small DOM model. Ten cases passed: normal activation/teardown, no-3-D activation, missing prerequisites, a failed second-node append, label-setting failure, observer construction failure, observe failure, initial state-reading failure, activation-class failure and a later observer callback failure. Checks cover original node order and label restoration, class/wrapper removal, observer shutdown, repeated teardown, no restart after death and no model access. Three independent controls—omitted restore, retained label and leaked observer—were all rejected.

This VM check tests control flow and restoration. It does not replace a browser's layout, event loop, rendering or accessibility behavior.

## Browser evidence reviewed

Claude's final supplied suite is 144 passed / 0 failed; supplied unchanged released UI suite is 60/0 and model suite 42/0. Twelve deliberate breaks fail their named checks. The corrected `full-ignored` mapping is A11; `camera-grid` is A7. The old mapping header in the break log is explicitly attributed in the record, not presented as a newly rerun log.

GPT checked raw measurements rather than relying only on the summary:

- Fourteen viewport pairs satisfy no shrink outside 1280–1439 px and at most 5% shrink within that band. Both 1280 (about 0.959) and 1300 (about 0.990) are smaller; avoid shortening that finding to “only 1280”. At 1024×768 controls still start at 754 px.
- All eight real-keyboard comparison pairs match, including exact reverse traversal for both viewer and fallback. Counts are 13, or 12 without the Moon handle. Open-disclosure traversal matches at 20 stops. The supplied suite also exercises radio arrows and Moon-handle keys.
- Delayed-script runs at 5 s and 15 s each supply 151 whole-state samples and retain mode/Play. These delay the script, not the stylesheet. The host's lack of model calls supports state preservation; the late-run assertion itself does not quantitatively test angle continuity. Keep that narrower attribution rather than treating the check name as an independent angle proof.
- Partial-start and later observer faults restore the released arrangement. Missing assets and bad integrity hashes are expected fallback passes.

GPT visually inspected the actual 1440×900 first-screen and 390×844 full-page screenshots. They agree with the accepted placement. These are Claude's container screenshots; GPT did not independently rerun the Playwright browser suite. Hidden-tab behavior is emulated in that suite, and touch is synthetic. No real-device claim follows.

## Carried defects and scope

F5/F6 cross-section Moon-label overlap/clipping and F9 visible/focusable Camera controls without 3-D remain unchanged as agreed. F8 resize camera re-fit remains attributed to released behavior.

F10 is confirmed pre-existing by source: unchanged `tides.js` assigns `M.xsec(...)` into `#td-xsec.innerHTML`, while the unchanged generated fragment has no title. The original title is therefore removed at the first repaint. The preview did not introduce this; the aside's D8 label is a separate matter. Recommend carrying F10 explicitly and recording any later fix as a separate bounded decision. This review does not approve a silent `tides.js` change or claim the accessibility defect is harmless.

No Tides device-smoke deferral has yet been inherited or granted by this review. Real phone, Safari, screen reader, physical wheel/trackpad, true zoom and real delivery/cache behavior remain untested here. The supplied carried `tides-nav` failures were not rerun; no fully green cross-site regression is claimed.

## RC requirements and next gate

On Chad's go, prepare the RC with these served bytes unchanged. File this review and evidence unchanged and adopt the updated same backlog. Produce a new 212-path manifest and pinned verifier; independently recheck a clean exact-RC export and exercise individual changed/new-file and manifest tamper controls.

Run fresh-cache and old-cache reload/navigation delivery checks, including `?design=full`, integrity/missing-asset fallback and confirmation that the intended host actually runs. Preserve the complete old page while its cache remains valid, and distinguish expected fallback from a mixed-version failure. If delivery requires a served-byte change, report it for recheck and regenerate the pins; do not treat it as records-only.

Return the exact RC head, full pins and evidence for GPT's exact-RC review, then HOLD for Chad's own exact-candidate `Approve:` line. Device smoke needs its own completion or explicit owner deferral at the release gate. No provider contact, acquisition, hub/model/dependency change, merge or deployment is authorized by this review.

The companion evidence zip contains the hash-bound packet, independent audit/build/VM checks, backlog reconciliation, this report and its own checksum manifest. No implementation mirror files were edited.
