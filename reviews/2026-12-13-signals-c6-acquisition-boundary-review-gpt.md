# SIGNALS C6 — acquisition and boundary repair review

13 December 2026 · GPT independent review · **PASS retained-transfer evidence and boundary diagnosis; PASS proposed ten-request repair scope. A2/A3 remain HOLD; exact repair downloader/list still to be prepared and reviewed.**

Record commit `b96d86869995bc14d1525ac5a04ff5726e8f2dcd`, parent `828d606b038a1a29aba83e4823b0a4e72a193819`. The signed-in GitHub internal pane confirms three changed record paths: STATUS, ACQUISITION-RESULT and its SHA256SUMS. The local result hash equals the committed checksum `6c18e9646a98d12f1cf4af3e58568e27a3e48fd17a4c087f0382c02bbfedc7e7`. No production or provider request was performed by GPT.

## Independently checked

- All 16 retained bodies match their journal sizes/hashes and SHA256SUMS. Combined 2,966,869 B; every body is within its individual ceiling and combined bytes below 6,344,000 B.
- Five original/repeat pairs are byte-for-byte identical. The journal contains 16 intents, 16 verified outcomes and five identical-repeat checks; no incomplete intent, failed outcome, .part or .rejected file is present. Journal SHA256 `0f7182d9949cb324d545886dcb1eb860cbe2c095ef3b51bde6450e2bc3bc5e9c`.
- Runnable script/list equal the rev 2 packet: script `d6a073bd5436bcd96c0564ddcaf521cd1172f09989eed90b09c4c3ad925cf37a`; list `d52cb7c85dbefbed1d5da6b9b8bc4f00557a832742c35c3e688e7af807ba0886`. “Same candidate bytes” is not a claim that GPT approved that downloader before execution. The record explicitly attributes the early live run to Chad's decision.
- An independent restricted miniSEED-v2 header audit inspected 722 records across the 15 waveform bodies. II.SUR.00.LHZ, 1 Hz, 4,096-B records, quality M; sample encoding 10 (Steim-1). Timing corrections are zero; no nonzero blockette-1001 offset was found. Blockette-100 rates, where present, also equal 1 Hz. Header-derived sample intervals are continuous within each file. Each chunk has 86,399 samples; each event/control collection has 431,995.
- Every sample grid is offset by 69,500 microseconds. First sample each day: 12:00:00.069500. Last retained sample: next day 11:59:58.069500. All ten missing times are 11:59:59.069500 on the dates below.

This is a header/identity audit, not decompression, clipping/glitch validation, response removal, mode detection or independent live HTTP verification. Receipt statuses/times describe the recorded run, not fresh network requests.

## Why the diagnosis is correct

FDSN's inclusive endtime may be pruned by the service. Ending at 11:59:59 excludes 11:59:59.069500, although that sample belongs to the intended half-open daily window. This is a request-boundary error, not evidence of an archive outage. GPT's rev 1 review also offered an end-one-second-early option; that option implicitly assumed a whole-second sample phase. It should have required sample-phase-safe requests plus actual-timestamp trimming. The timestamp-assembly checks correctly caught the flaw before science.

The existing downloader's `verified` state validates transport/format, not full coverage. Keep that distinction explicit; A2/A3 are not passed by 16/16 transfer success. The old header validator does not apply the complete timing corrections or validate whole-window continuity, and is not the final timing authority.

## Recommended bounded repair

Use ten GETs to `https://service.earthscope.org/fdsnws/dataselect/1/query`, each selecting only `net=II&sta=SUR&loc=00&cha=LHZ`, `nodata=404`, and the following inclusive spans on the named date:

| Group | Dates in March 2011 | Start → end (UTC, same date) | Target sample |
|---|---|---|---|
| Event | 12, 13, 14, 15, 16 | 11:59:59 → 12:00:00 | 11:59:59.069500 |
| Control | 4, 5, 6, 7, 8 | 11:59:59 → 12:00:00 | 11:59:59.069500 |

Ceiling 8,192 B per body and 81,920 B combined. These are caps, not guaranteed body sizes: a service may return complete records containing overlap. If it exceeds a cap or returns a missing/wrong target, stop; no automatic widening, re-fetch of full days or AWS fallback. Original bytes plus the maximum repair would be 3,048,789 B, still inside the original 6,344,000 B ceiling, assuming no other transfer/retry. Keep cumulative accounting and record any new approved attempt separately.

Required implementation/validation:

1. One local command for all ten requests, sequentially, with no browser Save/Keep prompts. Use a separately pinned repair list and explicit repair mode/script. Re-hash all 16 originals before any network request. Keep original files, script, list, journal and SHA256SUMS unchanged; put repair bodies and their journal/checksums in a separate private subdirectory. Do not use the old `--resolve` mechanism to re-request successful chunks.
2. Retain the bounded HTTP, timeouts, receipt allowlist, streaming caps, no automatic retry, durable intent/outcome state, stop-on-failure and restart reconciliation. No account/identity switch on refusal. A crash or unknown outcome holds rather than silently reissuing a request.
3. Parse actual corrected timestamps, channel/rate/phase and decoded sample values for assembly. Require the target timestamp from each repair; preserve any returned whole-record padding, but select only the ten missing timestamps into the derived assembly. Compare any returned timestamp overlapping an original sample for exact value equality. A conflict, missing target, unexpected phase/rate or extra in-window missing sample holds. No interpolation, zero-filling, shifting or resampling.
4. Derived assembly must contain exactly 432,000 unique samples per window, one-second spacing at phase +0.0695 s. Event retained bounds: 11 Mar 12:00:00.069500 through 16 Mar 11:59:59.069500. Control: 3 Mar 12:00:00.069500 through 8 Mar 11:59:59.069500. Report all gaps, identical overlaps, dropped padding and each inserted sample's source-file hash/index/timestamp. The original ten daily chunks must remain intact.
5. Regression fixtures must reproduce the +0.0695 s boundary loss and successful repair, and cover zero/other fractional phases, corrected record times, exact/conflicting overlaps, missing/wrong target, oversize/HTTP failure, interrupted run and altered original/repair on restart. Include a successful full batch fixture. Do not mistake a mocked format-only test for complete timestamp coverage.
6. The original five repeated days are independently byte-identical only for the original transfers; the ten repair responses are not independently repeat-fetched. Label the repaired assembly's provenance accordingly. Reusing an event repair in any reconstructed repeat is composed equality, not a new repeat acquisition. No additional repeat downloads are implied by this review.

**Next:** Claude prepares the exact repair downloader/list and offline evidence, then returns their commit/hashes and one command for a narrow check before Chad's live repair go. No need to re-download the ten full days. After successful repair, validate A2–A5 and complete the outstanding assessment/processing review before any preview build. This report does not retroactively close the rev 2 science/downloader review or declare R1/R3 passed; their exact implementation and numerical evidence still need focused checking. Do not tune the predeclared mode test after seeing these data.

## The paper in Downloads

The Ding & Shen PDF is separate research material, not an accidental duplicate waveform. Keep one private research copy with path/hash if not already retained; move only a redundant Downloads copy to `_to_delete` after proving preservation. No public Git filing and no unique-paper deletion is recommended. GPT did not inspect, move or delete that PDF in this pass.

## Evidence and limits

`reviewer/2026-12-13-c6-acquisition/check_headers.py` and `header-audit.json` retain the independent local audit. Original input files remain private at the recorded Mac source path; the evidence archive contains only audit code/outputs, the acquisition-result copy and an input identity manifest, not the raw waveforms, StationXML or full journal. The parser initially rejected a blockette-100 rate rather than ignoring it; explicit 1-Hz handling was added before the passing audit. This is a restricted independent reader, not a general miniSEED library or sample decoder.

FDSN primary specification: https://www.fdsn.org/webservices/fdsnws-dataselect-1.1.pdf (Table 1 endtime and response pruning). No new full regression or provider acquisition. No production, source-folder mutation, Trash or cleanup action performed by GPT.
