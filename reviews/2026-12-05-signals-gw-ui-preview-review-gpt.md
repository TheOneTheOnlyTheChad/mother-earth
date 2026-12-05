# Signals §12B GW150914 — independent preview review

5 December 2026 (SAST). **Result: REVISE before RC.** Four required UI revisions, demonstrated by five focused failing cases. The accepted P1/P2b size decisions stand. No finding requires changing the retained source data or the four 16-bit, 8 kHz clips.

Candidate: `signals-gw-ui`, **63778ef8350de28f84b584416435e9d022208074**. Comparison base: `5cdcd06ff4c75c6e91df89008c08dee35a22d39f`. Prior preview: `50f0a914a25693e5067a27cfe9a105dd0dea32ba`. Main remains `8f9369f` according to Claude; GPT did not perform a new main/live/hub smoke. Nothing in this review authorises merging, deployment or production changes.

## Identity, access and method

Read the Mac packet directly from `~/Documents/Mother Earth/_review/signals-gw-ui-preview/`, including its README, SHA256SUMS and the frozen ZIP. Read the applicable project preferences, assessment rev 2, preview record, checklist/STATUS and supplied code/test/evidence files. The Mac project folder is a mirror; GPT made no changes there.

The frozen ZIP is 3,444,718 B; SHA-256 `04f2f2480dede171cedf869da6f2126f269869dcb0c4d07666b5a6110496d4ee`. GPT independently read the [GitHub compare API](https://api.github.com/repos/TheOneTheOnlyTheChad/mother-earth/compare/5cdcd06...63778ef8350de28f84b584416435e9d022208074) through the in-app browser, then recomputed Git blob identifiers from all **31/31** changed packet files. They match the returned committed blob identifiers. These independent checks bind the packet to the candidate; a mirror label alone was not treated as proof.

GPT ran a standard-library custody/encoding audit: **122 checks passed, 0 failed**. This includes committed blob identity, extracted bytes, asset pins, module SHA-384 SRI, accepted caps, series/model encoding and containment, FLAC STREAMINFO, PNG headers, fixed grid scale, and acknowledgement custody/credit matching. It is not a DSP or browser suite.

GPT also executed the committed module in a Node VM with a minimal DOM and controlled audio/bitmap callbacks. The only injected module change exposes existing private state/functions at the closure boundary. Real committed assets, real Response streams and SHA-256 hashing are used. Audio, canvas pixels and bitmap decode are stubs; this is a logic/lifecycle probe, not audio playback or browser rendering. **Five failing behaviour cases reproduced the four findings below; seven positive controls passed.** The fixture's monotonic clock and timer callback delivery are controlled separately, allowing a completion callback to arrive after its absolute deadline before the watchdog callback runs. This is a deliberately deferred-callback case, not a measured 20-second browser/network delay.

GPT inspected Claude's supplied desktop whitened/aligned and narrow filtered screenshots. They show the historical-data explanation, two traces, spectrogram, audio controls and static facts table. These are author screenshots, not a new GPT browser session.

## R1 — aligned Livingston readout uses the wrong sample (high)

Location: `signals-gw.js`, `draw()` around lines 198–217 and `readout()` around 241–247; test oracle `phase1/signals-gw-ui.test.cjs:95–99` and aligned readout test 4e.

With whitened view and alignment enabled, the trace plots Livingston at `sourceTime + 0.0069` and reverses its sign. The common cursor remains at the selected displayed time, but `readout()` simply negates Livingston's **same unshifted array index**. Thus the number describes another point, displaced from the cursor by 6.9 ms.

Concrete committed-data example, zero-based index 1280:

| Quantity | Value |
| --- | --- |
| Cursor/display GPS | 1126259462.4250488 |
| Livingston source fractional index under the shifted cursor | 1265.86865234375 |
| Livingston value interpolated along the shifted, inverted trace | −4.86262526085047 σ |
| Value currently reported | +1.3942717678595145 σ, displayed as `1.4 σ` |

The existing `readExp()` oracle repeats the same-index calculation, so an exact-string pass does not establish agreement with the shifted graph.

Required: define the readout in displayed time and apply the inverse shift to Livingston's lookup. Nearest-sample or interpolation is acceptable if accurately labelled and consistent with the cursor. If original detector time is also shown, distinguish it from displayed/aligned time. At the left edge, the first approximately 6.9 ms has no Livingston sample support under this shift: report unavailable rather than indexing, wrapping or inventing zero. Add independent expected-time/value tests for unaligned mode, aligned interior and boundaries; derive the expected lookup from the time transform, not the current implementation.

## R2 — pending audio can begin after the page becomes hidden (high)

Location: `signals-gw.js`, `start()`/`play()` around 261–286 and `visibilitychange` around 290.

The visibility handler pauses only adopted elements in `S.el`. A first-Play job waiting for `canplay` is still in `S.job`, so hiding the page does not cancel it. Its later `canplay` callback adopts the clip and calls `start()` without checking visibility.

Reproduction: open → Play → wait until the verified clip has a pending audio element → mark document hidden and deliver `visibilitychange` → deliver `canplay`. The committed code calls `audio.play()` while `document.hidden === true`. The positive control confirms an already playing/adopted clip does pause on hiding; that narrower case is implemented.

Required: cancel or safely suspend pending playback on hide, and guard the actual start/adoption path so late callbacks cannot start hidden audio. Returning to a visible page must not resume it automatically; require another Play. Add pending-fetch and pending-decode visibility cases alongside the existing-playing case. Keep clip failure/cancellation local to sound and retain the ready waveform/table.

## R3 — grid/audio deadlines depend on watchdog delivery (medium)

Location: `signals-gw.js`, `loadGrids()` around 141–166 and audio `play()`/`oncanplay` around 263–286. Assessment rev 2 §7.3 requires the 15 s deadline to be rechecked before grid draw; the audio job also has its own 15 s deadline.

The panel JSON path correctly checks elapsed time immediately before reveal. The optional grid/audio paths rely on `setTimeout` alone. A timer callback can be delayed, so timer presence does not prove a result is still within its allowed time.

Two controlled callback-order cases:

- Audio: hold `canplay`, advance the monotonic clock to 20,000 ms, deliver `canplay` before the timer. The clip becomes ready, starts playing and clears its timer. A subsequently delivered watchdog cannot undo that adoption.
- Grids: hold bitmap completion, advance to 20,000 ms, resolve both bitmaps before the watchdog. Both grid slots become ready. The watchdog subsequently sees no loading slot and leaves them ready.

Required: retain an absolute monotonic deadline per job and check it after asynchronous stages and before committing/drawing/starting output. Expired optional results must become local, retryable timeouts, with late bitmap/element/URL cleanup. Preserve the ready required panel. Add just-inside successes and over-deadline failures, including deliberately deferred watchdog delivery. The existing positive control, where the timer runs before late audio decode, already times out correctly and must remain passing.

## R4 — retrying one grid cancels the other grid's healthy request (medium)

Location: `signals-gw.js:141–166`, plus the spectrogram retry callback around 229–230.

`loadGrids(gen, t0, only)` unconditionally aborts `S.gctl` and clears its timer. The initial controller owns both grid requests. If H1 fails quickly while L1 remains loading, retrying H1 aborts the unrelated L1 request. L1's catch then reports an unrelated network failure in the same generation.

Reproduction: initial H1 request returns 503; L1 is a valid pending request; required data becomes ready. Invoke the same H1-only retry path used by the retry button. Result: H1 becomes ready; L1 changes from `loading` to `failed:network` due solely to H1's retry. The request log contains the original H1/L1/data requests and one H1 retry, with no independent L1 source fault.

Required: give retries ownership/cancellation that preserves an unaffected in-flight grid. Keep global leave/pagehide cancellation effective for every outstanding request, and keep per-attempt deadlines correct. Add a mixed failed/pending case; the existing test with the other grid already ready does not cover it. A retry must not fabricate an error in, or unnecessarily refetch, a healthy sibling slot.

## What passed and remains accepted

- The data file, module, builder, builder tests and every asset are byte-identical to `50f0a91`. Only STATUS, checklist, page tests, preview record and the new cap-results log differ from that packet.
- The four decoded int16 waveform arrays and both model arrays agree with the previously reviewed rev 2 NPZ to within half a quantisation step. The NPZ model values are in units of 10⁻²¹ strain; the shipped JSON correctly converts them to strain. Their starts, rates and counts match; the event, both peaks and full model support remain inside the shipped window. The earlier crop bug has not returned.
- All seven used assets match exact byte counts and SHA-256 pins; the module's actual SHA-384 matches the page loader. FLAC STREAMINFO reports mono, 16-bit, 8,000 Hz and 32,000 samples for each clip. This confirms headers, not independently decoded PCM or perceptual quality.
- Grid headers are 615 × 32, 8-bit grayscale; metadata keeps the accepted fixed 0–25 scale, 1/16 s window and 1/256 s hop. This audit did not recompute the spectrogram from raw strain.
- The retained 14,246 B acknowledgement snapshot matches `e4383282fc4a21c20ce51085f599ab4014ed4049bdf01a6c4dc9a4047b8b58e1`. The SOURCE acknowledgement matches the retained page text and Sources after whitespace normalisation. No new page retrieval was needed.
- The interface distinguishes measured/processed strain, model, altered-pitch sound and inferred source values. The model is off by default and is omitted from whitened drawing. The reviewed screenshots show the static eight-row table and no map marker. The version/date wording avoids the earlier “latest catalogue” claim.
- Positive VM controls: unaligned readout, opening fetches only JSON/two grids, normal audio start, pausing adopted audio on hide, watchdog-before-decode timeout, pagehide cancelling pending audio, and closure of bitmaps arriving after leave.

Chad accepted these size budgets; they are not outstanding approval requests:

| Item | Measured B | Accepted cap B | Headroom B |
| --- | ---: | ---: | ---: |
| Module | 29,772 | 30,000 | 228 |
| First open, module + JSON + two grids | 72,694 | 80,000 | 7,306 |
| Four clips combined | 72,117 | 75,000 | 2,883 |
| Largest clip | 21,498 | 22,000 | 502 |

First-open figures are the accepted sum of raw asset bytes, not measured transfer, compression, latency or total page-load cost. Keep the accepted four 16-bit clips. Measure the revised code before proposing any additional cap change. If a required fix exceeds a cap, report the exact revised size and the concrete decision needed; this review does not raise it automatically.

## Optional presentation/wording observations

C1: the supplied narrow screenshot shows crowded waveform tick labels. Reduce tick density or shorten labels at narrow widths while retaining full readout precision. This is a small readability improvement, not an extra feature or broad responsive redesign.

C2: the static table says Livingston's continuous-wave injection is “far too weak to see here”, whereas SOURCE preserves the more cautious “probably too weak to detect” wording. Prefer the cautious source wording rather than turning that caveat into certainty. This does not change the source selection or injection-mask finding.

## Author evidence and concrete limitations

Claude's frozen evidence reports page tests **143/143**, **47/47** deliberate UI faults caught, builder **55/55**, and **8/8** deliberate builder faults caught. GPT read these records but did not rerun those suites. Their passes do not negate the new, independently demonstrated cases above.

The shared Signals evidence remains Claude's: sound 86/86, navigation 3,886/3,886, magnetic 110/110, solar 76/76, Signals UI 66/66. Animals 19b remains the disclosed historical page-growth failure (+9,095 B against 3,500 B), not a passing full Animals run. Do not extend Animals pins or run broad packs to address this preview review.

Tool discovery found local file/Node/Python access and an in-app browser capable of reading GitHub. Shell GitHub DNS failed, so identity was read through that browser. A local preview HTTP server could not bind in this session (`PermissionError`). No independent branch UI browser smoke was completed. Python scientific dependencies (NumPy/SciPy/h5py/Pillow/soundfile) were unavailable and an installation attempt did not resolve them; GPT did not rerun signal processing or the full builder. A native audio-conversion attempt also failed; GPT did not independently decode or listen to these 8 kHz clips. None of those access limitations is evidence that the assets themselves are faulty.

No GPT Safari, real phone, screen-reader, real bfcache or real slow-network test is claimed. Claude's successful Chrome decode/playback remains credited to Claude. Existing live checks after section 9 remain credited to Claude and reused. GPT performed no new source download, provider contact, account action, hardware change, build/release, hub investigation or broad regression pack.

## Requested return packet

File this review and its evidence ZIP unchanged. Address R1–R4 on the preview branch, plus the two small comments if practical. Add focused independent-oracle and lifecycle controls for the identified gaps; retain relevant existing positive controls and deliberate-fault checks. Reuse unchanged scientific assets and source evidence. Return one frozen revised head with a complete checksum-verified Mac packet, revised exact byte sizes and the focused results. A later RC review and Chad's own exact-candidate Approve line remain separate steps.

## Evidence archive

The companion `SIGNALS-GW-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-05.zip` contains this review, the original frozen packet and superseded packet, the small reviewed NPZ and acknowledgement snapshot, independent scripts/results, GitHub blob pins and a manifest of every included file. It contains no large raw HDF5 files or secrets. The README explains how to extract the candidate and rerun the offline probes.
