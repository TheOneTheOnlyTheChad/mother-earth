# Mother Earth — F1 signals-polish RC final review

**PASS — suitable for Chad’s exact production approval. No blocking findings. This review is not Chad’s approval.**

GPT independent review, 8 December 2026.

## Frozen identities

| Item | Commit |
| --- | --- |
| Base/main | `3d3c78d73fae0cc5fdc00cf67b6ffa9f7e930d5d` |
| RC branch | `signals-polish-rc` |
| Reviewed RC head to merge | `a4609e4dc45d9c2078c0b0f9cdee09ebc7011741` |
| Manifest payload candidate / RC head’s parent | `755b37f873b1db71a96e8ea77d5c498b059f976f` |
| Previously passed served payload | `5345860d857be9006475797f91bb4a808abfa14e` |

GPT independently confirmed main and RC with `git ls-remote`, checked both commit objects and their ancestry, and compared their untruncated Git trees. Candidate `755b37f` follows reviewed preview head `df16eb42337c4437d7d85df73a8dc860b1cf8cf3`; the RC head adds records, the manifest/verifier and local evidence. It changes no served file relative to the payload.

## Custody, scope and pins

The Mac packet passes 15/15 checksum entries. All nine packet inputs corresponding to committed files match their authoritative RC Git blobs. The final post-head scan logs are supplied evidence, not claimed as part of that commit. GPT’s preview review and zip are filed as identical blobs to the originals, with SHA-256 `c1670a78e344f9e4d4723670183dadedb94b3ff46d8af814c7f3a620acebc766` and `0602e790f44d42e2a386edca3ae38030cbbc886721d9646eabd0d7af9bb8b878` respectively.

Every one of the 162 served blobs is identical to the reviewed preview. Against released main, exactly these three served paths change; no path is added or removed:

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| signals.html | 114,437 | f612e74da9c222902bc6382b4ea0c255091fb6c5ef3584f815b55f9f1e53a693 |
| signals-seismic.js | 51,834 | b387493d7d123c3078b855f7ca64e4c2d55e455191beaa456f64abb9d3198e5b |
| signals-schumann.js | 13,838 | e6c16ea530892574e1945e98c51ef3100d7e984e4dc72c8da5f582ed4b7b499f |

The other 159 served paths are unchanged. Protected ionosphere files, the overview, Sources, source data and REGISTER remain the base blobs. The previously checked HTML change remains only the two module cache keys and their SRIs. The two feature suites remain the reviewed versions. Beyond tests and records, the sole non-served tool change is the manifest generator’s comment and note; GPT compared its complete diff and confirmed its executable behavior is unchanged.

| Pin | Bytes | SHA-256 |
| --- | ---: | --- |
| `reviews/evidence/2026-12-08-signals-polish-rc-manifest.json` | 26,745 | `30138af27de93347e6ad0f25cbf32df05aa086a23a3531f162b7c8c50e5ce2b8` |
| `reviews/evidence/2026-12-08-signals-polish-rc-live-verify.js` | 20,609 | `a186c7bbf34af2637860485ac0bce05cb290ef8499cba55c0d73388db36baf44` |

GPT checked all 162 manifest entries against the actual reconstructed files and Git blobs, the exact path/hash delta against the in-force manifest (`756b72ab…a965`), and all 162 embedded verifier tuples. The verifier pins the correct relative manifest URL, full manifest digest and candidate `755b37f`. Apart from the expected pins/file tuples and generated header, its runtime is identical to the in-force verifier.

GPT independently reproduced both files byte-for-byte with the Git-verified generator and base manifest, using canonical paths in a served-only reconstruction; `--check` reports equal. This was not a full repository export. The disclosed earlier absolute-path verifier is absent from the reviewed output and poses no remaining finding. T2’s incomplete progress message remains carried; actual coverage includes the ionosphere.

## Independent local integrity run

GPT reran the inspected supplied runner against the 162-file reconstruction matched to the RC blobs. Only the verifier’s SITE constant was replaced for localhost. Results were recorded at 19:48:25–19:48:26 UTC (21:48:25–21:48:26 SAST), 8 December 2026.

| Case | Manifest OK | File matches | Expected failure detected |
| --- | --- | --- | --- |
| Clean | true | 162/162 | none |
| Page byte flipped | true | 161/162 | signals.html only |
| Manifest byte flipped | false | 162/162 | manifest identity |
| Ionosphere image missing | true | 161/162 | permitted WebP only |
| Schumann module missing | true | 161/162 | signals-schumann.js only |
| Old main seismic module served | true | 161/162 | signals-seismic.js only |

All five negative controls were caught exactly as intended. A pass requires both `manifest_ok` true and 162/162. These are local Node runs, not live-site or browser manifest checks.

## Boundary evidence and carried limits

Claude’s final private-material checks are attributed and reused. GPT inspected their hashes and contents and compared both base runs and the preview’s pre-existing set. The two standalone RC-head checks pass with identical results against `3d3c78d` and `48ac68e`: the same pre-existing privacy items, one permitted image at its path, 6,732 blobs and 3,165 archive members scanned. No new private material is reported. The local activation suite is correctly disclosed as 54 passed / 2 failed, with 0g/0k unchanged historical activation-scope failures. GPT did not independently stage private inputs or repeat that scan.

The preview’s functional evidence is reused because all served bytes and feature tests are unchanged: Claude’s seismic-ui 80/80, targeted 53/53, Schumann-ui 150/150 and shared Signals 66/66; GPT’s native-browser natural end/replay/Stop/variant-switching checks, eight-width caption measurements, and 16 extracted-function probes. No repeated broad regression or mutation sweep was needed.

Keep these limitations visible:

- Animals 13bf is the accepted narrow historical seismic byte-pin exception; the other 42 failures are unchanged. Do not extend the pin chain or call the whole suite green.
- Activation 0g/0k remain disclosed; the explicit three-path F1 scope audit replaces those historical gates for this release only.
- Schumann `draw-failure-ready` falsely passed once under parallel load and failed three isolated reruns. Its cause remains unestablished; retain the qualified isolated-control evidence.
- Real Safari/iPhone, VoiceOver, genuine bfcache, slow networks and hardware audio timing remain untested. There has been no GPT full production verification of this F1 RC before release.
- T1–T3, Chad’s two privacy decisions, the eleven retained merged branches and other recorded baseline exceptions remain unresolved/carried. No hub, permission, source-acquisition or cleanup work was performed for this review.

## Release relay and suggested approval wording

GPT PASS at the exact RC head above. Keep the candidate frozen. After Chad supplies his own approval, recheck main and RC identities, merge the approved RC head, confirm the merged served bytes match the reviewed payload, and wait for deployment. Check the live manifest’s SHA-256 first, then run the pinned verifier unchanged; require `manifest_ok` true and 162/162. Perform the focused live seismic end/replay and Schumann caption check after the page settles, read the hub without mutation, and file this review/evidence unchanged with release records and actual rollback merge ID. Preserve all carried findings and limits. If served bytes change, return for review before release.

Suggested line for Chad to send himself:

> Approve: merge and release `signals-polish-rc` at RC head `a4609e4dc45d9c2078c0b0f9cdee09ebc7011741`, manifest payload candidate `755b37f873b1db71a96e8ea77d5c498b059f976f`, with the served bytes and manifest reviewed by GPT.

This suggested line is not approval until Chad sends it himself. No production action was taken by GPT.
