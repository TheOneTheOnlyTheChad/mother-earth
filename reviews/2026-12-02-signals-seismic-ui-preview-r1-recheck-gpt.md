# SIGNALS section 6 — preview r1 independent recheck

2 December 2026 · GPT · **PASS for the hash-checked revised preview. R1–R3 closed; P1 implemented.**

Packet: `2026-12-02-signals-seismic-ui-preview-r1/`, identifying `signals-seismic-ui` at `32eb0545006c0cc616e1528d08063adacd45123c` (payload `fe304c4`, followed by a records-only time correction). This is preview clearance, not production approval. Proceed to RC preparation on Chad's instruction; no merge, deployment or hub change is granted here.

## Independent checks

- **31/31 packet checksum entries pass.** The filed preview review is byte-identical to my original Mac file. Module syntax and SRI check pass: key `202612021600`, `sha384-DDARaJnx7OQEUJSUOG7d9CosLh/J9cAvQDtpoBtJDSM6sKrAwQnD/OXwK+lTxK0e`.
- All six derivative hashes/sizes agree with SOURCE. Both FLAC files and both waveform envelopes are byte-identical to the previous preview. The data's event, spectra, marks, aftershock records, audio metadata, velocity summaries and processed peaks are unchanged.
- Read the revised module, builder selection rule, independent builder expectations, targeted tests and supplied logs, including the targeted failures on the old preview and both final deliberate-break sweeps.
- Ran the **actual revised module functions in a Node VM** with controlled minimal DOM/media objects. No implementation function bodies were replaced; a test-only export exposes the functions. The previous cancelled-first/successful-second decode race now passes: pending Play disabled, cancelled element removed synchronously, newer excerpt remains owned and selected, exactly one live excerpt, and release leaves zero excerpt elements and zero object URLs.
- Ran actual `drawGrid`/`onPointer` functions against the committed decoded PNG with a mock canvas. Checked **15 independently calculated pooled-winner cases** across 1050 CSS pixels at DPR 1 and 2 and 440 CSS pixels at DPR 1. Codes and winner row/column agree, and the pointer readout selects that winner. These are mathematical/component checks, not a browser rasterization pass. Claude's targeted browser evidence separately compares rendered pixel colours and readouts at its three layouts.
- Reconstructed the PSD of the real decoded full audio using local SciPy. **All 59 populated minutes select exactly the revised summary's row/column**; the last minute correctly has no centred STFT cell. PCM16 quantization makes this a corroborating independent reconstruction, not an exact rerun of source deconvolution. The independent full-precision builder test remains Claude's evidence. Minutes 37/42 are now row 817/column 86 (−64.1 dB) and row 815/column 98 (−54.7 dB), respectively.
- Exercised actual UTC formatting: `01:16:00`, `01:16:00.0`, `02:00:00`, `02:00:00.0` at the four boundary inputs supplied in the targeted test.
- Exercised actual `readCapped` with an independent reader delivering four-byte chunks and a six-byte cap, without Content-Length. It reads two chunks, cancels the reader and throws “stopped reading”. Thus the check exercises the streaming branch, beyond the whole-route-body test in Claude's suite. The current data/grid summary consistency check also passes.

## Closure

**R1 closed:** pending excerpt media/URL belong to their job; the current-job and generation checks precede adoption; cancellation owns its disposal; late old callbacks cannot unset the newer excerpt. The remaining deadline is used and pending selection disables playback. The targeted old-preview failures and new breaks address the defect directly.

**R2 closed:** winners are selected from unrounded PSD before colour encoding, with explicit deterministic tie order. The stored summary retains the selected level rounded for reporting. The page checks consistency without claiming it can recover exact power ordering from capped codes. Independent source-value builder expectations discriminate against the old selection; my PCM-based reconstruction agrees for every populated minute.

**R3 closed:** the renderer retains the pooled winner across both rows and columns. Pointer inspection uses that winner and states the contributing extent; keyboard inspection is explicitly single-cell inspection. High-frequency/multi-column cases and multiple layouts are covered in the supplied targeted suite. My direct-function geometry checks independently agree.

**P1 complete:** fixed −200 to −60 dB, newly encoded grid, dynamic ticks including −60, consistent readouts/table and Sources wording. The fresh screenshot shows substantially more surface-wave structure. Its hidden sticky header was a screenshot accommodation, not a claimed page change. Scientific quantities and audio are preserved.

UTC carry, streamed body bounds and route-specific authentication wording are corrected. No further preview revision is requested by this recheck.

## P2 recommendation for Chad

I recommend accepting a **55,000-byte maximum for the uncompressed seismic module**, with the **210,000-byte first-open cap retained**. Independently measured:

| Item | Current bytes | Proposed cap | Headroom |
|---|---:|---:|---:|
| `signals-seismic.js` | 51,657 | 55,000 | 3,343 |
| Module plus four initial assets | 199,668 | 210,000 | 10,332 |

The module grew by 5,996 bytes from the original preview to implement the reviewed ownership and display fixes. The first-open total remains below its existing provisional cap. These measurements support the cap on this section's own evidence; the section 5 precedent is not itself approval. Chad's acceptance remains to be recorded, and the final RC must measure/enforce the approved limits. These are transfer-size budgets, not performance or phone-memory measurements.

## Carried limits and RC work

The local server/Playwright and local-file browser restrictions from my earlier review remain. I did not claim a fresh interactive browser pass, independently rerun the full 71/71 or 53/53 browser suites/sweeps, or rerun ObsPy/TauP and the 23 builder checks. Those results are attributed to Claude. Full regression and break logs were inspected; source-level/math checks above are my own. Remote Git identity was not independently fetched. Real bfcache navigation, other engines, real phones, Safari/iOS, screen readers and hardware audio timing remain untested. No new listening is claimed; the accepted trial's padded-preview audio bytes are unchanged by r1.

Nonblocking cleanup observation: `S.pool` retains the latest typed-array pixel maps after `clearView`. Consider clearing that reference when releasing the panel; this is bounded retained state, not an established growing leak or a new preview hold. Do not describe this review as a heap-release or performance measurement.

Next: record Chad's P2 choice; prepare the RC's Animals pins/set-aside, served manifest and pinned verifier, and full affected sweep. Return the frozen exact candidate and evidence for release review. Production continues to require Chad's own exact-candidate Approve line. No canonical implementation or production state was changed by GPT.

Scratch reproduction: `/tmp/seismic-r1-independent.cjs`, with decoded codes from `/tmp/seismic-r1-codes.bin`. Key methods and results are preserved above.
