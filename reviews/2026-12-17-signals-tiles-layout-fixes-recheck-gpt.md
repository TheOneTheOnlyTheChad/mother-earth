# SIGNALS layout L1/L2/F1 — focused GPT recheck

17 December 2026. **PASS for the bounded three-subject layout preview.** L1 and L2 are resolved; F1 now has position-aware evidence and its earlier overstatement is corrected. This is not a production, whole-page accessibility or remaining-subject approval. One small code guard note and the disclosed short-screen context trade-off carry into subsequent preview work.

## Exact identity

- Branch `signals-tiles-layout` at **`d6dde1d633b6cc9d9630b742898ed4468507e5bd`**.
- Code commit **`fe447e6bfb0de86a46d108788ef26bb3e5676e1d`**; later changes are records/evidence only.
- Remote main remains **`d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`**; nothing published.
- Packet's 12 checksums pass. Supplied JS/CSS/HTML equal their Git blobs; only these three served files change since reviewed `f0dfbde9`. Viewer code, data and eight-place reference set are unchanged. Frozen export matches **204/204 proof-local manifest paths**, zero mismatches.
- Filed GPT layout review/evidence match their originals. Both refreshed cost receipts identify the code commit and hashes matching its current files. Host overhead is **34,411 B** (26,216 JS + 8,195 CSS), up 4,198 B. No cap increase is granted.

## Independent checks

Read POINTER first, proof record rev 4 §10, the host/CSS changes, supplied example renders and receipt identities. Operated the exact preview using CUA desktop Chromium at localhost, actual viewport **1280 × 720**.

**L1:** the native Reference place dropdown offers the table's own eight names in order. No reference is silently selected; the prompt explains the action. Selecting Table Mountain plateau updates the marker/selected row and a natural-colour readout matching that row (B2*0.0314, B3 0.0449, B4 0.0527; low aerosol, no quality flags). Selecting Kirstenbosch in thermal gives **35.6 ± 2.4 °C** under the USGS estimated-uncertainty heading. Switching to sound and back preserves that place/readout. Clicking Atlantic off Sea Point in the original table updates the list and the thermal readout (**11.4 ± 2.2 °C**). This now supports the intended local exploration while retaining the full evidence table.

**L2:** the original sound Where paragraph is again before the stage and outside About, with NRS11, Cordell Bank, the nominal 500 m depth and “This is the recorder, not the source of any sound.” intact. The same preservation rule applies to the current three subjects. The relevant thermal interpretation and GW sound-transformation labels are unchanged from the prior reviewed layout.

**F1:** after UI Open, the whole first satellite picture measures **top181.89/bottom711.88 px** in the 720 px viewport. A separate reload and keyboard Enter activation also reaches that fitted position. The new readout/selection functions work at the fitted position. This replaces the previous height-only evidence; the code intentionally fits only the first draw after Open and checks whether the scroll position changed before the picture became ready. I did not independently rerun the delayed-loading scroll-suppression case; Claude's K24 and related breaks are attributed evidence for it.

No signals-tiles console errors were observed in this normal-path recheck. The temporary tab is closed and the local server stopped. No implementation or remote file was changed.

## Carried notes

1. **Short-screen trade-off, accepted for this preview:** the one-time fit can put part of the satellite Where line under the fixed header at 1280 × 720, as explicitly disclosed. Scrolling up reveals it; the context remains before the stage in DOM/read order. Do not claim every caption, control and pixel is simultaneously visible at all sizes. The proof can progress without another cosmetic mockup round; keep this in the responsive/keyboard/user-controlled-scroll checks before final release.
2. **Small code guard to include in the next authorized branch work:** `fit` uses `null` for “not pending” and a numeric scroll position for “pending”, but `fitStage()` starts with `if (!fit ...)`. That also treats a recorded position of zero as not pending. Use an explicit null/sentinel check and cover the function with a zero-position input. My UI mouse/keyboard cases beginning at page top did fit successfully, so this is a static boundary observation, not a claim that those observed runs failed. It is non-blocking for this bounded preview PASS.
3. The four module-size overruns remain open; previous Workspace caps do not transfer automatically. Retained canvas pixels/JS heap do not measure total GPU/process/media memory. A final resource policy and concrete cap decisions still need review.

## Attribution, limits and next gate

Claude reports **279/0** focused checks, **30/30** deliberate-break detections, four passing unflagged regression suites, and position-aware fits at the listed desktop/narrow sizes. I did not independently rerun those entire suites/controls. My new independent coverage is the selection/context/position behaviour above. Earlier passed startup/lifecycle evidence is reused with attribution; this is not a new certification of every case.

No real phone, independent phone-width browser run, Safari/Firefox, screen reader, touch, production network/delivery or total-memory measurement. The supplied phone and short-screen renders are examples, not those missing checks.

The three-subject foundation is now suitable for Chad to select the next bounded SIGNALS-only preview stage. If he chooses D-2, apply the established pattern to the remaining subjects and overview in manageable batches, preserving every capability, anchor, scientific distinction, permission/credit and failure/lifecycle contract. Include the guard cleanup above. Return the complete exact preview with preservation mapping, focused per-view/lifecycle/fault evidence, measured retention and proposed caps before RC. No other-page migration or whole-site framework is implied.

R12 stays parked; Unified Workspace and its branches stay paused; C1 public protections/gates remain intact; GloTEC remains the reviewed dated frame. Main's in-force GloTEC 202-path pins are unchanged. No remaining-subject implementation or production action is authorized by this review itself; production still requires Chad's exact-candidate Approve line.
