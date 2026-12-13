# SIGNALS C6 repair result — independent review, 13 December 2026

**PASS: completed acquisition, boundary repair and sample assembly.** This does not approve scientific processing, mode labels, a preview or production.

Reviewed the actual private Mac files against the pinned r2 packet and the result record. Claude identifies records commit `3b3e338a5e1641ae4db06f3d9694b8d0c9178672`; that remote commit identity was supplied, not independently checked in this result review. No provider request, source modification or scientific processing was made by GPT.

## Independent evidence

A separate standard-library verifier imports none of the candidate code. It parses and decodes every retained waveform record, checks Steim-1 forward/reverse integration constants, uses corrected record timestamps and builds each window independently. It compares the resulting integer bytes directly with the saved assemblies.

- Reviewed script and request list retain their approved hashes: `9dae17fcd3d6fe9b99c581b7146b10e006b1905572c107dff708c28a050837f3` and `b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907`.
- All 16 originals match their pinned lengths and hashes. Their original journal matches `0f7182d9949cb324d545886dcb1eb860cbe2c095ef3b51bde6450e2bc3bc5e9c`. The five event repeats remain byte-identical.
- Repair journal has exactly ten ordered intent/outcome pairs, all verified. Each retained response is 4,096 B and matches its receipt hash: total 40,960 B, within 81,920 B. Each decodes to one record and one sample at its exact target timestamp.
- Independently decoded 25 waveform files: 732 records and 1,295,995 samples including the original event repeats. Every record has the required identity, 1 Hz rate and +69,500 microsecond phase; integration constants agree. These are format consistency checks, not cryptographic checksums or instrument calibration.
- Independent assembly uses original event orders 1–5, background orders 7–11, and the ten repairs. Repeats are excluded. Before repair each window lacks exactly indices 86,399, 172,799, 259,199, 345,599 and 431,999. Repair adds precisely those real samples. No interpolation, shifting, overlap or other replacement is needed.

| Independent result | Event | Background |
|---|---|---|
| Samples | 432,000 | 432,000 |
| First sample UTC | 2011-03-11 12:00:00.069500 | 2011-03-03 12:00:00.069500 |
| Last sample UTC | 2011-03-16 11:59:59.069500 | 2011-03-08 11:59:59.069500 |
| Inserted / gaps / overlaps | 5 / 0 / 0 | 5 / 0 / 0 |
| Saved assembly | Every byte matches | Every byte matches |
| int32 little-endian bytes | 1,728,000 | 1,728,000 |
| SHA-256 | `f005fd675fbf26d03cfb06716590529cca7d07c124563a5e17cd18832eb1b64a` | `07b74e73b9a25bd5851e2c567cc8ef4a5c958709d85e844392036c76e84f3f03` |

Repair journal hash: `451633d1e2415687ae75cead0e7acf6c549cba1ace0402d74f1a806845ad9b7a`. Assembly report hash: `93ba25ccbaa9b1915bbd5fb033806c2ab924a9f6db7a36534929b5f4f213585b`.

Receipt times support 16:19:43–16:20:01 SAST. Successful anonymous access is the recorded outcome for this run, not a forecast of access after 15 December.

## Qualifications and next work

1. Keep the original report as historical evidence. Its background provenance string is wrong; the result record correctly states: event originals transferred twice, background originals once, each repair once. Carry that accurate distinction into future processing metadata. The assembled event is not independently repeated in full.
2. The neighbour comparison is informational. It does not establish calibration, scientific suitability or the full A4 clipping/step/spike check. Do not mark all A2–A5 scientific/data-quality obligations closed on its strength. An ObsPy/libmseed decode comparison and the processing checks remain outstanding.
3. The r2 failed-response byte-accounting limitation from the prior review was not exercised: all ten requests succeeded and receipt bytes match every retained body. No retry or further acquisition is needed.
4. Next prepare the isolated ObsPy environment and a reviewable processing candidate. Prefer checking Claude's cloud scientific environment first, given the reported Mac VM wheel constraint; return exact interpreter/platform and ObsPy/NumPy/SciPy versions, dependency pins and install/import results. Any private input transfer must preserve hashes and stay outside Git. No global Mac installation is needed to make this proposal concrete.
5. Before processing the real signals, finish the outstanding rev 2 method review: actual ObsPy response-removal taper semantics and effective amplitude normalisation, counts-to-units round trips, weighted decay expectations, published mode bands and deterministic detection controls. Report implementation/version details and synthetic evidence against the frozen method. Keep mode claims, preview and production on hold pending that review and Chad's applicable go.

The independent verifier and machine-readable results are included in the evidence archive. The archive contains review evidence and the small acquisition result record, not the private waveform corpus.
