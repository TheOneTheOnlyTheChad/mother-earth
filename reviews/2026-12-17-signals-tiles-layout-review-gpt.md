# SIGNALS central-viewer layout — GPT review

17 December 2026. **REVISE two focused usability/context placements before expanding the pattern to other subjects.** The central layout is a clear improvement; the thermal readout and startup cleanup checked successfully. Earlier startup R1 and queued-update N1 remain resolved. No merge, deployment or D-2 expansion is approved here.

## Exact review scope

Branch `signals-tiles-layout` at **`f0dfbde9234ecef9e8ef714778c6765e41abd7c9`**, code commit **`49a8dcc67d74e1961fe926cb036de2ec313b5e8b`**, built on the passed recovery proof `34fa62a7`. Remote main remains **`d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`**.

Read POINTER and proof record rev 3 §9, the host/CSS changes and relevant test assertions. Viewed six supplied screenshots and operated all three actual viewers independently in CUA desktop Chromium at localhost, **1280 × 720**. Packet's 11 checksums pass. The frozen export checks **204/204 proof-local manifest paths**, zero mismatches. The supplied host JS/CSS/HTML equal their exact Git blobs; they are the only served files changed since `34fa62a7`. Viewer modules/data are unchanged. Later commits are records/evidence only. The prior GPT review/evidence are filed byte-identically; measurement receipt identities match the candidate files.

## L1 — put the reference-place choice beside its readout

`signals-tiles.js`, `pickReadout()` and satellite layout.

The new readout appears beside the picture **after** a reference place is selected, and its values correctly reflect the active view. But the actual eight reference-place buttons remain in the full table below the picture/stage. On initial load there is no selected-place readout and the place line is empty. Choosing a place still sends the user down to the table, then requires returning up to see the picture and new readout together.

The reviewed satellite journey called for the picture, controls, selected place and readout to work together. Add a compact selector for the **existing eight references** beside the view controls/readout, with the equivalent usable phone placement. Reuse the existing selection behaviour and keep the full table available as evidence; no arbitrary-pixel inspection, new reference point or data feature is requested. Give the unselected state an obvious action, or show a clearly identified initial reference only if that choice is explicitly agreed.

Check at least two references across optical/thermal views, with keyboard selection, marker/readout/table agreement and no extra data fetch. Returning from another subject must retain the chosen reference under the reviewed state policy.

## L2 — keep the recording's essential context beside the experience

`signals-tiles.js`, `aboutAfterStage()` and the sound layout.

Moving long background explanations below the stage is sensible. Moving every introductory paragraph by a generic paragraph filter also moves the **NRS11/Cordell Bank recorder, location/depth and recorder-not-sound-source distinction** below the whole player/spectrogram/disclosures. The immediate sound panel now has the date/class, original-speed label and spectral units, but no concise recorder/place cue.

Keep a short, source-grounded context line beside the sound visual/player identifying the recorder/place and that this is the recorder's location, not an identified sound source. Retain the detailed original paragraph in About if useful. Apply the same principle to the three current viewers: essential instrument/place/time/interpretation context stays with the affected experience; explanatory depth can follow below.

Text-preservation multiset check K0 is useful but does not establish correct placement. Add a small statement-to-placement check for this cue. The GW player already keeps its strain-as-sound/not-a-recording and transformation/relative-level labels locally; preserve that successful placement. The satellite already retains its thermal measurement/resampling and surface-not-air context locally.

## F1 — qualify or complete the viewport-fit claim

Independent loaded-satellite geometry at 1280 × 720: picture **top 321.64, bottom 851.63, height 529.99 px**. Header bottom is 56; subject-bar top is 64 (the earlier header overlap is fixed). The picture preserves aspect and is short enough to fit *somewhere* below the header, but it is not wholly inside the current viewport without scrolling.

K3 checks only picture height against viewport-minus-header. It does not check the current top and bottom. If the intended behaviour is a whole-picture initial stage, account for the actual stage position or deliberately scroll the stage into a suitable position, preserving its essential context and controls. Otherwise describe this as a viewport-relative **height cap**, not evidence that the whole picture is currently on screen. Add a position-aware assertion if claiming full visibility. This can be addressed alongside L1; it does not call for a new measurement source or a redesign of the whole page.

## Independent successes

- Satellite Open is deliberate and reaches Ready. Selecting Kirstenbosch through the current table yields the expected optical numbers. In the thermal view, the new readout is **35.6 ± 2.4 °C**, under “Surface temperature ± USGS estimated uncertainty”, and matches the selected source-table row. The adjacent legend retains 100 m measurement, 30 m resampled product, 60 m display and no-added-independent-detail / not-air-temperature wording.
- The sound plot/player/readout layout is present. Playing then switching to GW pauses audio at 0.187453 s; returning remains paused at the same position. No automatic restart was observed.
- GW detector data reaches Ready; its full-width strain chart and player/spectrogram arrangement are present. The player locally states that detector strain is rendered as sound, not a recording, with original/+400 Hz labels and levelled-to-own-peak context.
- Repeating the late-route startup fault restores **17 visible sections**, removes About/host additions, and logs **no signals-tiles error**. The queued-update N1 cleanup works. Normal responses were restored afterward.
- The two temporary tabs were closed and the review server stopped. Candidate files were not modified.

## Evidence and limits

Claude reports **233/0** focused checks and **22/22** deliberate-break detections, plus the listed unflagged regressions. Those full suites were not independently rerun here. Their passing results do not settle the missing adjacent selector/context or the distinction in F1. Tests for preserving text, numerical equality, layout geometry and lifecycle answer different questions.

Host overhead is **30,213 B** (22,426 JS + 7,787 CSS), with matching `49a8dcc6` receipt identities. Canvas pixels remain an inventory, not total memory. The four viewer-module cap overruns remain open; no module changed in this step, and no cap increase is granted. No independent physical phone, phone-width browser run, Safari/Firefox, screen-reader, bfcache classification, total-memory or production-delivery test was done. The supplied phone views preserve the disclosed original player-before-spectrogram order; this is not a new defect finding.

## Next step

Keep the same three-subject branch scope. File this review/evidence unchanged, address L1 and L2, and correct the viewport-fit implementation or claim/test in F1. Return the exact patched head for focused review. Keep the numerical assets, reference set, viewer-module semantics, masks/credits/required caveats, routing and lifecycle safeguards intact. No expansion to the remaining eleven, other pages, main publish or deployment yet.

R12 remains parked; Unified Workspace and its preserved branches remain paused; C1 public protections/gates remain intact; GloTEC remains its reviewed dated frame and main's in-force comparison stays at 202 paths. Production still requires Chad's own exact-candidate Approve line.
