# SIGNALS C6 boundary r2 — focused recheck

13 December 2026 · GPT independent review · **PASS for the initial, single ten-request repair acquisition. No manual resolve/retry/resume or wider download is approved by this review. Science and preview remain held.**

Reported candidate `ec6fe6cb4a4e9db8793eae80463035789aa70b5b` on `signals-c6-assessment`. Reviewed exact Mac packet `/Users/chadobie/Documents/Mother Earth/_review/signals-c6-boundary-r2/`:
- `c6_boundary.py`: SHA256 `9dae17fcd3d6fe9b99c581b7146b10e006b1905572c107dff708c28a050837f3`.
- `c6-boundary-list.json`: SHA256 `b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907`.

The list is byte-identical to the r1 list preserved in GPT's prior evidence archive: same ten one-second requests, targets, original identities and ceilings (8,192 B/body, 81,920 B combined). I compared the new script with the archived r1 script, read the changed validation/deadline/test paths and reviewed the r2 record. This pass establishes the local executable bytes by hash; it does not independently compare them to a freshly fetched Git blob. No production operation is involved.

## Findings closed for this acquisition

**R1:** The contradictory header/blockette-1000 record now stops before target acceptance. Independent known-value Int32 checks return 123456789 in both matching big- and little-endian forms. The parser validates 0/1 word order and agreement with the header, improves record bounds/rate/content checks and explicitly rejects little-endian Steim. It no longer silently accepts the reproduced wrong-value record. This is a restricted miniSEED reader, not a general standards-conformance certification.

**R2:** The exact late-EOF fault now journals `deadline`, retains no adopted body and holds a restart. Independent late-header and late-body controls likewise stop, as does the run-deadline-at-EOF case. The code checks elapsed deadlines after reads including EOF and before adoption, uses progress reads and remaining-time socket settings, and closes the connection in its finalizer. These are offline behavioral controls; I have not measured real TLS, slow-header, socket-stall or provider timing. A post-operation rejection is not a guarantee that every operating-system blocking call returns at an exact wall-clock instant.

**P1:** The supplied tests now use varying Steim-1/2 sequences and assert the packing modes exercised. The suite's matched-order known-value, contradiction, invalid-order and malformed-content controls pass. Decoder claims remain scoped to the advertised supported orders/encodings and these controls.

## Fresh verification

- Native Mac Python self-test: **63/63**, exit 0.
- Native `--decode-check`: **15 files, 722 records, 1,295,985 samples**, integration constants consistent.
- Native `--verify`: originals unchanged; **no repair folder yet**.
- Independent probes replay the byte-order contradiction and late headers/body/EOF, including the run deadline; each refuses adoption and the tested restart holds.
- All 15 waveform files were decoded with r2 and their decoded Int32 hashes compared with GPT's prior independent Steim-1 decoder outputs: all agree. The prior independent algorithm is reused unchanged; this is not an ObsPy cross-check.
- No EarthScope request, new response, source-folder mutation, scientific analysis or preview build performed by GPT.

## Carried limit and the failure path

There is one accounting qualification: the post-read deadline guard runs before adding that read's chunk length to `n`. The independent late-body fixture therefore records `received=0` although its fake response delivered 512 B before being rejected. The failed response is not adopted and restart holds, so this does not widen a successful fresh ten-request batch. It does mean the failed-receipt byte total must not be treated as exact for a subsequent manual retry budget.

**If any request fails, times out or holds: stop, preserve its output/journal/files and return for review. Do not run `--resolve`, resume or retry under this PASS.** Before any further attempt, correct or conservatively reconcile the failed-byte accounting and agree the remaining attempt/byte allowance. This review deliberately permits the fresh one-shot batch only; the original caps, no automatic retry and no fallback remain in force.

Do not reuse the old 16-file downloader without its separately recorded deadline repair. Do not regard byte transfer success as A2/A3 completion: after the repair, Claude must report exact retained bounds/counts, corrected sample phase, inserted targets with provenance, and overlap/gap results. The ten repair samples are not independently repeat-fetched. Science and preview remain held for the outstanding processing review; no mode-test tuning after inspecting the acquired spectra.

## Suggested owner go (not approval until Chad sends it)

Approve: Run only the initial SIGNALS C6 ten-request boundary repair using `c6_boundary.py` from `ec6fe6cb4a4e9db8793eae80463035789aa70b5b`, script SHA256 `9dae17fcd3d6fe9b99c581b7146b10e006b1905572c107dff708c28a050837f3`, with unchanged list SHA256 `b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907`. Maximum 8,192 B per request and 81,920 B combined; save separately and keep originals unchanged. Stop on any failure; no resolve, retry, resume, wider acquisition, account switch, science, preview, merge or deployment. After success, return the transfer receipts and offline assembly/validation report for GPT.

Single command, run once by Chad after the owner go:

```sh
cd ~/Documents/Mother\ Earth/_review/signals-c6-boundary-r2 && shasum -a 256 -c BOUNDARY-SHA256SUMS && python3 c6_boundary.py --run
```

The evidence archive retains exact candidate files, logs, independent probe code/output and the prior independent decoded-sample identity output. No raw waveforms, StationXML or credential material is included. The prior r1 review remains preserved unchanged.
