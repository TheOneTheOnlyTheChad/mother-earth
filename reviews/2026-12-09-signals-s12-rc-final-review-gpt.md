# SIGNALS S12 release candidate — GPT final review

9 December 2026 · operational times SAST.

**PASS at RC head `85bf85ab915b8dfa35093157f885ffa6336be4d8`, payload `366571ac278f2adbb7dd99cfdc61fb928c30a228`.** No blocking implementation or integrity finding. Three record corrections below belong in the release follow-up; they do not require changed served bytes or another preview. This review is not Chad's production approval.

## Identity, scope and preservation

Authoritative Git objects were checked for the head and payload. Remote main remained `fb19437034c95d87f9c89e08ddf9d04e16716be2` at the review's ref read. The packet passes **14/14** checksums; its committed RC artifacts, tool and page match their authoritative Git blobs. The head's changes after the payload are records and integrity artifacts only.

All **162 served blobs** at both payload and RC head equal the passed preview `6eb6ddd5aec3456f85e85273999a5f7ddccaec4c`. Against base main, the only changed served path is **sources.html**: 242,310 bytes, SHA-256 `4f83ff48d34473b5d1fa7d5ad3359d8dc83367dfe3a74016e2a421f8de7c8321`. The page's +18 bytes are the previously reviewed code wrapper and heading wbr; no served addition or removal. The reviewed payload and smoke suite remain unchanged; REGISTER is unchanged against base.

GPT's preview review and evidence are filed byte-identical to the originals (`cab58966…7598`; `eb52ff30…a049`). The only further non-record change is the manifest tool's header/note; an independent normalized comparison confirms that its executable logic beyond that note is unchanged from the reviewed T1/T2 tool.

## Manifest and pinned verifier

GPT independently reconstructed all 162 served files from local reviewed bytes, checking every length, SHA-256 and Git blob against the authoritative candidate. This is a complete served-file reconstruction, rather than a claim to have cloned/exported every non-served repository file.

Using the RC tool in that clean reconstruction, the in-force F1 manifest and the same **relative output paths**, GPT regenerated both artifacts **byte-for-byte identical** to the RC:

- Manifest `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json`: **26,234 bytes**, SHA-256 `6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`.
- Verifier `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js`: **20,603 bytes**, SHA-256 `5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`.

The manifest keeps the same 162 paths and order as F1 `30138af2…e2b8`, with **0 added, 1 changed (sources.html), 0 removed**. Its base pin and payload identity are correct. The verifier embeds that relative manifest path, its exact hash, all expected files and the payload identity. The tool's `--check` also passes independently. No absolute container path is pinned.

## Independent local integrity controls

GPT ran the submitted runner against the reconstructed candidate, changing only the verifier SITE for loopback, and independently obtained:

| Case | manifest_ok | File result | Bad paths |
|---|---|---|---|
| Clean | true | 162/162 | none |
| Sources byte flipped | true | 161/162 | sources.html |
| Manifest byte flipped | false | 162/162 | none; manifest pin rejects it |
| Permitted WebP missing | true | 161/162 | exactly that WebP |
| Sources missing | true | 161/162 | sources.html |
| Main's old Sources served | true | 161/162 | sources.html |
| F1 verifier on S12 served bytes | true | 161/162 | sources.html |

All **7/7** expected outcomes match. A file count of 162/162 alone is insufficient when manifest_ok is false. The F1 verifier remains valid for current production before release, but must not be reused to certify S12 afterwards.

## Privacy and test evidence

Claude's final-head private checks are reviewed and attributed, not independently rerun with private inputs. Both standalone results report activated true, and their `pre_existing_in_base` objects equal the corresponding preview results against fb19437 and 48ac68e. The local activation log ends **54 passed, 2 failed**, exactly the disclosed 0g/0k historical scope gates. The permitted image and all other protected served blobs are unchanged. No new private source material or image bytes are included in GPT's review evidence.

The passed preview's focused evidence is reused because the reviewed page, payload and suite are the same blobs: Claude's smoke 114/0, guard and markup fault controls, real-font layouts and builder round-trip; GPT's ten guard probes and independent fallback layouts/controls. No broad regression, device run or production verifier was added for this RC review.

The newly disclosed **tooling-t1-t2 2a** failure is accepted as carried test debt for the historical-gates step. Its test source still hard-codes `reviews/evidence/2026-12-08-signals-polish-rc-manifest.json`; a legitimate Sources change causes its no-change comparison to fail. The submitted run reports **13 passed, 1 failed**; progress-line checks 2b–2d pass. The independently regenerated S12 manifest and controls establish the relevant release integrity without repinning or concealing that failure.

## Record corrections for the release follow-up

1. RC §6 says 2a fails “until its own manifest is in force.” Its hard-coded F1 path does not update itself after deployment: **2a remains a known failure until separately repaired**. State that explicitly; do not repin it in this RC.
2. RC §6 says Schumann draw-failure-ready was established “in isolation only.” The accepted repair evidence caught it **3/3 isolated and 3/3 in parallel alongside seismic-ui**. Preserve the earlier isolated false-pass history where relevant, but do not discard the successful repaired parallel evidence or claim a universal scheduling guarantee.
3. RC §4 attributes the entire 511-byte manifest reduction to the note. The note is **69 bytes shorter**; candidate/base/changes metadata also differs. Record the measured total without the incorrect single-cause explanation.

These are documentation corrections, not reasons to rebuild the approved page or repeat unchanged tests.

## Release boundary

Ready for Chad's own exact approval of RC head **85bf85ab915b8dfa35093157f885ffa6336be4d8**, with manifest payload **366571ac278f2adbb7dd99cfdc61fb928c30a228**. Before merging, recheck identities and main; verify the merge tree and reviewed served bytes. After deployment settles, check the live manifest hash first, then run the pinned verifier unchanged: require **manifest_ok true and 162/162**. A focused narrow Sources check should establish that heading and hash fit without clipping and retain the complete text. Carry the record corrections into the release records and file this review/evidence unchanged.

No GPT live 162-file run or independent private-input scan is claimed here. The historical gates, unrerun faults, older 320 px Sources overflow, privacy decisions, branch cleanup and device/accessibility/bfcache/network/audio/transfer limits remain carried. Hub work is outside scope. C2, later repairs and the handover remain held pending Chad's next instruction.
