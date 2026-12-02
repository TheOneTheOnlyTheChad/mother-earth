# SIGNALS section 6 — independent branch-preview review

2 December 2026 · GPT · **REVISE. Three implementation findings before preview clearance.**

Reviewed packet `2026-12-02-signals-seismic-ui-preview/`, identifying `signals-seismic-ui` at `c7af2e20a073143fb6314142b89dadf18f2de2d5` (payload `f526aff`, followed by a records-only correction). The packet still uses −200 to −80 dB. My P1 recommendation is −200 to −60 dB; I have not reviewed a rebuilt P1 candidate. This is not a build expansion or production approval.

The event/station, padded acquisition, filter choices and basic numerical route remain suitable. There is no need to choose another event, fetch another observation, change audio level or touch the hub.

## What I independently checked

- **Packet checksums 25/25 pass.** The filed assessment rev 2 recheck is byte-identical to my Mac original. JavaScript and Python syntax checks pass. The seismic SRI checker passes: key `202612021510`, `sha384-I+FgNqYyj/oTDroVfICsmNRuCkcLpzi7Y0jPf7I56w/tGDS/ZiPhVOZ9JgZo54IJ`.
- Independently decoded the padded miniSEED using the separate Steim-2 decoder from my assessment review: **49 records, 96,000 samples**. Its central crop `[12000:84000]` equals all **72,000 retained-hour samples**, sample for sample. Independently checked the counts envelope against the raw samples.
- All six derivative files match SOURCE's byte sizes and hashes. Decoded PNG shape is **819 × 137**, with the pinned decoded-code hash. The velocity envelope is finite and correctly ordered. All 60 velocity summary maxima agree with the envelope within the declared rounding allowance.
- Decoded the new full and excerpt FLACs: **72,000 and 11,200 samples, both 16 kHz**, durations 4.5 and 0.7 seconds, peaks approximately −0.99985 dBFS and below full scale. This is decoding verification, not a listening or browser-playback claim.
- Inspected the complete builder, builder tests, module, loader, Sources entry, UI suite and supplied evidence. Compared the page to the current Mac mirror: changes are entry 6, the new section and its loader. The two maintained section 3/4 suite edits only add `#seismic` to the expected catalogue controls. The Mac mirror comparison is not an independently fetched remote-tree audit.
- Confirmed R1 below with the **actual module functions in a Node VM**, adding only a test export and substituting minimal DOM/media objects. Confirmed R2's selection algorithm from source and reconstructed large discrepancies from decoded real audio. Independently calculated R3's pooling/selection mismatch from the committed PNG and the rendering geometry.

**Limits:** the local session refuses binding a web server; Playwright/pngjs are not installed here. The browser URL policy also rejected a local `file:` fixture, and I did not bypass that restriction. Thus I did **not** independently rerun Claude's 68/68 browser suite, 24-break sweep, 21 builder checks or regression suites. Their logs were inspected and remain Claude's evidence. ObsPy is still unavailable locally: full response removal, TauP, exact rebuild and padded-versus-hour processing deltas were inspected, not independently recomputed. No new interactive desktop, bfcache, Safari, phone or screen-reader pass is claimed. Remote Git identity was not independently fetched.

## R1 — Own and cancel pending excerpt decoding before it can publish

In `setVariant`, an excerpt request calls `prepareAudio` and checks `j.cancelled` only **after** it resolves. Inside `prepareAudio`, success checks the section generation but not the optional-job identity, and assigns `S.elx = a` before that cancellation check. Two optional requests can share the same section generation.

Reproduction using the actual module functions with controlled media-ready callbacks:

1. Choose the excerpt; let its bytes pass hashing but hold its audio `canplay`.
2. Switch to full, cancelling job 1, then choose the excerpt again (job 2).
3. Complete job 2 first. The state correctly holds its excerpt and selects `pexc`.
4. Complete job 1 late. It assigns its obsolete element into `S.elx`; its caller then drops that element and sets `S.elx = null`.

**Observed source-level result:** `variant` remains `pexc` while `hasExcerpt` becomes false. The newer element remains in the view but is no longer owned by `S.elx`; calling `release()` leaves that element behind. This is an ownership/adoption failure, not merely an unnecessary download. The existing optional cancellation test delays **counts fetching**, so it does not cover this decode-stage race.

Make pending media part of the owning optional job. Check generation **and current job/cancellation identity before assigning any shared slot**. Cancellation/timeout must synchronously retire that job's pending media, listeners/timer and URL. A late callback may dispose of its own resource only; it must not clear or overwrite a newer job's resource. Use the remaining job deadline during decode rather than a fresh `() => OPT_MS` allowance.

Add a targeted test for late first decode after successful second decode, plus cancellation/timeout during decode and page release. Assert correct selected file, current audio ownership, no extra elements/URLs and zero surviving media after release. While a newly selected excerpt is pending, keep the selected control and active playback behavior unambiguous; the current enabled Play can still play the old full recording while the excerpt radio is selected.

## R2 — Choose per-minute maximum before quantization and clipping

The builder labels the per-minute table's result the **“loudest spectrogram cell”**, but calculates `gsum` using `np.argmax` over the **encoded PNG codes**. Above-range values are all 255; below-range values are all 0; in-range rounding also creates ties. First row-major order is then used as if the original powers were equal. This can select a substantially weaker cell and the wrong frequency.

A reconstruction using the decoded full recording (same real samples, with PCM16 quantization) finds **23 minutes** where the apparent raw maximum exceeds the reported cell by more than 1.76 dB. Examples:

- Minute 37: reported row 814 / column 86, 0.048828125 Hz, code 255; reconstructed maximum row 817 / column 86, 0.01953125 Hz, **about 13.16 dB higher**.
- Minute 42: reported row 810 / column 98, 0.087890625 Hz, code 255; reconstructed maximum row 815 / column 98, 0.0390625 Hz, **about 20.58 dB higher**.

These reconstructed differences corroborate the code defect; they are not claimed as an exact full-precision deconvolution rerun. The selection error itself is established by using capped/rounded codes to rank unequal powers.

Choose the winning row/column from the underlying finite PSD/dB values **before** rounding/capping, with an explicit deterministic rule only for genuine equal values. Then encode or label the winner for display. Do not “validate” the corrected winner by recomputing the same capped-code argmax in `gridSummaryOK`; tied codes cannot recover the lost ordering. Preserve appropriate source-derived winner evidence and test it against independent pre-encoding values, including saturated ties, ordinary quantization ties, and all-below cases. A label such as “loudest” must describe the measured/processed values rather than the first pixel at a display limit.

P1 reduces saturation but does not fix this algorithm: the evidence still has values above −60 dB, and quantization ties remain at every range.

## R3 — Make pooled-pixel inspection agree with what was drawn

`drawGrid` max-pools every row touching a device pixel. `onPointer` independently chooses a single original row from the pointer's frequency, and `drawSel` reads that row's code. The resulting readout can disagree materially with the colour at the clicked pixel. The legend discloses individual-cell selection, but this does not fulfil the reviewed contract that pooled display and readout correspond.

Independent reconstruction for the specified **300-device-pixel-high grid (DPR 1)**:

- At grid pixel y = 4, column 0, the pointer-centre mapping selects row 86 (7.158203125 Hz), code **24**. The renderer draws max code **49**, contributed by row 93 (7.08984375 Hz): **11.86 dB difference**.
- At y = 5, column 1, the pointer mapping selects code **0 (“below range”)**, while the drawn pooled code is **45**.

The suite's one pixel-colour test deliberately uses the unpooled bottom row, so it cannot catch this discrepancy. The issue persists after widening P1's scale.

For pointer inspection, report the actual pooled winner and the pixel's contributing frequency/time extent, or provide another implementation where the inspected value matches the rendered aggregation. Individual-bin keyboard inspection can remain, clearly identified separately; its highlight/readout should not imply an unpooled colour is the pooled pixel's value. Include high-frequency compressed rows and any horizontal cell overlap in independent pixel/readout tests at DPR 1 and 2 and a narrow layout. Do not resolve this by changing the numerical source or inventing intermediate cells.

## P1 and small corrections to include with the fixes

**P1 recommendation remains fixed −200 to −60 dB re 1 (m/s)²/Hz.** The supplied area-weighted evidence and screenshot support it. Rebuild from the uncapped PSD, update data and code hashes/SRI and all affected expectations. The legend ticks are currently hard-coded as `[-200, -170, -140, -110, -80]`; changing only the builder constant leaves the new upper endpoint without a tick. Update the whole legend, readouts, Sources wording and screenshots consistently. Keep below/above states and the sound unchanged. No extra acquisition is needed.

Two small implementation corrections can be folded into the same revision:

- **UTC formatting:** the actual `utc` helper gives `utc(59.95, 0) = "01:15:60"` and `utc(59.95, 1) = "01:15:60.0"`. Round the timestamp to the requested precision before extracting hours/minutes/seconds so carries are handled. Add minute/hour rollover checks. This concerns display formatting, not the underlying sample timing.
- **Body bounds:** both main and optional loaders call `arrayBuffer()` before checking the 1.25× size limit. This checks the completed body but does not enforce a transfer/allocation cap while reading. If claiming a bounded body cap, enforce it during reading and cancel excess data; retain the overall deadline and checksum gate. Add an oversized streamed-body check. Otherwise describe the existing behavior accurately rather than claiming a hard read cap.

The Sources entry also reintroduces broad “account for data downloads” wording: keep the earlier qualification that this is the FDSN dataselect route, with the documented anonymous sponsored AWS route distinct. This is a wording correction, not a request to acquire from AWS.

## Next step

Return a bounded revised preview addressing **R1–R3**, P1 once Chad chooses it, and the small corrections above. Include the exact commit, updated packet/checksums, fresh screenshot and targeted test evidence. Preserve the existing numerical/scientific qualifications and regression checks. The new data-selection and ownership cases need tests that fail on this preview; adding more wording checks alone does not close them.

The original assessment remains passed. No production action is approved. No canonical project implementation, branch, live page or hub was changed by this review.

Scratch reproductions used: `/tmp/seismic-ownership-test.cjs`, `/tmp/seismic-preview-data-check.py`, and the prior `/tmp/signals-seismic-independent.py`. Key results and sufficient reproduction steps are preserved above.
