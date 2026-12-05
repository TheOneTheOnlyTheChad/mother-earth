# Signals §12B GW150914 — records recheck

5 December 2026 (SAST). **PASS** at `cff261a975043e33942475cbae4a2fbd308252f7`, branch `signals-gw-ui`. **N1 and N2 are closed. No outstanding preview-review blocker remains.** R1–R4 and C1/C2 retain their prior closure. This is a preview records recheck, not an RC review or production approval.

## What was checked

Read the Mac packet directly: `~/Documents/Mother Earth/_review/signals-gw-ui-preview/signals-gw-ui-preview-cff261a.zip`, **21,325,413 B**, SHA-256 `b78c62374e46d9611d3891cc8a897b050a5f9c16e2d77323737eaa411f3ee761`. Its checksum and ZIP CRC verify. Read preview record §8, checklist rev 64, STATUS, revised check 0g, both new run logs, replacement image and capture record.

GPT independently read the [GitHub comparison](https://api.github.com/repos/TheOneTheOnlyTheChad/mother-earth/compare/818d4c0...cff261a975043e33942475cbae4a2fbd308252f7). It shows the single records-correction commit after `818d4c076ecab0eafc2c90c395d814495708e836`. All 12 returned changed/added/renamed blobs match the packet. Combining those with the verified unchanged prior blobs, **46/46 candidate paths match their committed Git identifiers**, with the old screenshot correctly represented as a rename.

**124 independent custody/records assertions pass, 0 fail.** They include packet identity, committed files, unchanged files, filed-review custody, the exact Sources/test changes, all seven printed asset fingerprints and capture identities. Separately, four executions of the candidate's exact check 0g give the expected results below.

## N1 — correct printed data fingerprint and meaningful guard

Closed. `sources.html` differs from `818d4c0` by exactly one 64-character fingerprint replacement. The JSON now prints:

```text
gw150914-R1.json
24,031 B
950f8875ce709314ee6a343d74630e2a681ac131f8ec4de6f6266d1ce74f5842
```

GPT independently matched all seven printed file sizes/hashes to actual committed bytes and SOURCE.json. The JSON, working pins and scientific assets were not changed to make the text agree.

The UI test differs by only the added 0g block. It derives each expected filename/size/hash string from actual bytes, scopes the assertion to Sources §12B and rejects unexpected printed fingerprints. GPT executed that exact block in isolation under Node, with real candidate assets:

| Input | Expected | Actual |
| --- | --- | --- |
| Corrected Sources | Pass | Pass |
| Retained `818d4c0` Sources | Fail, stale JSON hash named | Fail, stale JSON hash named |
| Corrected Sources with an extra fingerprint inserted | Fail | Fail |
| Corrected Sources with the JSON byte count altered | Fail | Fail |

The isolation avoids rerunning the unchanged browser suite. Claude's recorded full-page results remain credited to Claude: **178/178** against corrected Sources and **177 pass / 1 fail (0g)** against the old page.

## N2 — final narrow screenshot and capture record

Closed. GPT visually inspected `gw-final-w390-filtered-chart.png`. Its five tick labels are readable, and the caption ends at **“14 Sep 2015”** without the old clipped GPS suffix. This is inspection of Claude's supplied capture, not a new GPT browser capture.

The 48,364 B image matches SHA-256 `f851301036a1b1c050eca1dc16d95fb0871b852b4f76b7844e1030df9f0f03fc`. Its capture record identifies a 390 × 900 viewport, 358 px chart, the final caption, the five expected ticks and no SVG text outside the chart. The record's served-module size/hash match the actual unchanged module: **30,456 B**, `100cd44b9c945032c9580333f953a983b7bda55d0650fdb5b4f61be520207eee`.

The old screenshot is preserved byte-for-byte under `gw-r1-w390-filtered-chart-SUPERSEDED-pre-caption-fix.png`. Preview record §8 clearly explains the replacement.

## Custody, reused evidence and scope

GPT's r1 recheck is filed unchanged: 12,531 B, SHA-256 `c62ffa9d6efda15a9112211ad20b49d92da6b35ee8e432f25b8c707927f27915`. Its evidence ZIP is unchanged: 10,655,587 B, `efa9e70d59391ab84237d279d514f595adcf87348b3c5068f96e75165fd588fb`; all **23/23** manifest entries verify.

The module, `signals.html`, every data/grid/audio asset, SOURCE.json, builder, builder tests, SRI helper and previous functional/break/shared-suite evidence are byte-identical to `818d4c0`. Reuse the prior **40/40 independent logic probes and 10/10 targeted break controls**, and Claude's unchanged builder/science evidence. No new functional rerun was needed for a verified records-only delta.

The accepted budgets remain satisfied: module 30,456/30,500 B; first open 73,378/80,000 B; audio 72,117/75,000 B combined and 21,498/22,000 B largest clip. The historical Animals 19b +9,123 B failure remains disclosed; no Animals pins or broad packs were changed.

No independent DSP, PCM decoding/listening, preview browser playback, Safari, phone, screen-reader, real-bfcache or live smoke is added by this recheck. No new source download, provider contact, hub investigation, build, RC preparation, merge or deployment occurred. The Mac project mirror was read only. Main `8f9369f` remains as reported by Chad/Claude; it was not independently rechecked here.

File this report and its evidence unchanged. The preview review is complete; any RC stage remains separate, and production still needs Chad's own exact-candidate Approve line. This PASS is not that approval.

Originals are saved in `~/Documents/ChatGPT/Mother Earth/`. The companion evidence ZIP deliberately contains the relevant record/code/asset snapshots, scripts, results, committed-blob map and manifest rather than another recursive copy of the 21 MB packet. The full custody script can be rerun against that retained, checksum-pinned Mac packet; check 0g can be replayed from the companion archive alone.
