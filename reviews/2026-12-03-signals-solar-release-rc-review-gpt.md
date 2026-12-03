# SIGNALS section 10 — final release-candidate review

3 December 2026, SAST · GPT · **PASS for candidate `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`.**

Branch `signals-solar-ui`; reported base main `3a1f4e9db1f93bc082df3c2c4a7d86611506e299`. The RC record identifies `6a0c82a` as a later records-only commit, not the candidate to merge. No implementation change, merge, deployment, provider contact or NOAA source download by GPT. This review is not Chad's production approval.

The release packet, final payload pins and release tools are consistent with the passed preview. No new blocker was found. Chad still decides the proposed size caps and must supply his own approval naming the exact candidate.

## What GPT checked independently

All five entries in the Mac RC packet's SHA256SUMS pass, including the manifest, verifier, RC record, NOAA recheck record and revision diff. The diff's served-page change is confined to the dated Sources recheck sentence; other modified paths are REGISTER, checklist and manifest-generator maintenance.

### Manifest and payload identity

Compared the new manifest with the pinned logo-release manifest, whose SHA256 remains `646a8048944c0a828951b806212ef1eeeee861e591b3befd8ed2264f7195daf8`:

| Comparison | Independently checked result |
|---|---|
| Prior / new path count | 103 / **106**, no duplicates |
| Root page files / assets | **51 / 55** |
| Added | `signals-solar.js`; `assets/signals/solar/SOURCE.json`; `assets/signals/solar/goes18-xrs-20251111T0800-240m-R1.json` |
| Existing files changed | **Only `signals.html` and `sources.html`** |
| Removed | **None** |
| Unchanged entries | **101**, each also checked against its actual local Mac file's byte count and SHA256 |

The new manifest's Signals page, module and two solar-asset pins equal the already reviewed preview files. Applied the supplied Sources diffs to the existing local file in an isolated review directory; the resulting complete file equals the final manifest's size/hash. This is an independent local reconstruction, not a fresh checkout of the RC branch. The branch/frozen-tree and suite-run assertions in Claude's record are attributed to Claude.

| Final payload | Bytes | SHA256 |
|---|---:|---|
| `signals.html` | 22,355 | `ca8f97f3c05128a2071ea659f96c2252b4a0ac4910512a515efa36f5a6c810f8` |
| `signals-solar.js` | 24,991 | `694c2e7062aa71e57a76805b78762cdb639e634996b215b068c29495ac6e6604` |
| Solar derivative | 16,255 | `119e0586557610016713a3cae954c35ce625b41e502a9bb966dfc25270cd35ca` |
| Solar `SOURCE.json` | 6,788 | `1751dbdd67c9cb6e4e1355970a4861dbf8b38d045b9c8807338bd21b6519efc3` |
| `sources.html` | 198,292 | `19f496454b69429f497ddc262aa1c2d0b228baa923a170ceee6b47075eeee68b` |

The module and data identities preserve the preview's SRI/encoding, stored classes, quality fields, five markers and corrected loading behavior. No repeated science decode, layout sweep or mutation sweep was needed.

### Generator and pinned verifier

Applied the generator diff to a review-only copy. Its Git blob is `9fddd5dd185957446fa9b1bc0b2c8381e3732d48`, matching the diff. Created a local projection of the 106 pinned files from the verified existing files and reviewed payload, then ran the candidate generator's `--check`: **106 files match**, 51 root + 55 assets. The additions of four already-live brand assets and two solar assets are correct; automatic root-file enumeration includes the new module. No existing manifest is overwritten by this check.

The verifier's embedded file list equals the new manifest **exactly, in order**. Its site, manifest path, size and SHA256 are correct. After removing only the header comment, manifest-identity declaration and embedded file-list declaration, its body is byte-identical to the reviewed logo verifier (`82c2c4ede6d5af2fd0d07ee1ca49730ec03d36a0e93224a6a9902d1b0192a6b1`).

Executed the **unchanged** new verifier under a controlled Node VM with filesystem-backed fetch stubs. No network/server/live request was made:

| Control | Result |
|---|---|
| Correct manifest and all files | manifest gate passes; **106/106**, no bad paths |
| One byte changed in solar data, same length | **105/106**, exact solar-data path reported bad |
| One byte changed in manifest | gate fails; **0 file checks**, only the manifest requested |
| Solar-data response returns HTTP 503 with otherwise correct body | **105/106**, path reported with status 503 |

These confirm release-tool behavior and local pin consistency. They are not live publication evidence.

## NOAA recheck and evidence reuse

Claude records the pre-freeze NOAA recheck at **3 December 2026 10:18:53 UTC / 12:18:53 SAST**, with HTTP 200, original sizes/hashes, Last-Modified headers, per-day listing entries and unchanged ReadMe. I checked the record's three source pins against the actual retained files: all match. The ReadMe pin, 157,280 bytes / `878a88b909d0ead032ff0968fd676600178a161e172ff9a5272f2f1e8968d623`, equals the copy independently retrieved during the earlier assessment review.

This is **Claude's provider recheck**, not a second GPT fetch or an independently witnessed browser hashing run. The dated record satisfies the planned recheck requirement; the values require no reconciliation or rebuild. There is no need to wait for 18 December. Future changed source bytes still require explicit reconciliation before reuse.

Reuse the completed independent science check and preview-r1 lifecycle recheck: the relevant files/pins remain unchanged. Claude reports on the frozen tree: manifest check, SRI checks for sections 4/5/6/10, identical builder rebuild, builder 32/32, solar UI 76/76, Signals UI 66/66, navigation 3,886/0 and verifier dry-run/tamper control. GPT did not repeat those browser suites or the netCDF4 builder. The current record says the 7,035-byte GPT r1 recheck is filed unchanged with SHA256 `1199df05371574869cc23405554c18373292affa7fcca9154d4879200e25c2bd`; that matches GPT's original identity. Its new repository copy was not separately downloaded in this RC check.

Carried disclosures stay explicit: Animals tab suite unavailable in Claude's environment (`globe.gl` missing); historical Animals preservation pins expected to mismatch, with **no automatic RC pin extension**; Tides T1a not run and expected to flag generator edits by its preservation rule; nine-markers negative control detected the fault before its later harness error. No broad sweep, real bfcache, Safari/iOS, real-phone, screen-reader or hardware/performance measurement was performed. No live section 10 check is claimed and no production access was changed.

## Frozen publication pins

| Record | Bytes | SHA256 |
|---|---:|---|
| `reviews/evidence/2026-12-03-signals-solar-manifest.json` | **16,722** | `663901879c37a37c105bc0a7abdc732bee83c9b3e050305bfaef10e108b50c45` |
| `reviews/2026-12-03-signals-solar-live-verify.js` | **14,121** | `a65c21f4eab90be1a3fd3b8ac3cbc0e10e26d9d0f93f7d20da79a96fa25db579` |

These are the files to pin and run unchanged after Chad approves and publication completes. Normal result: manifest gate true, 106 checked, 106 OK, bad empty, with full reports retained for both planned runs.

## Owner decisions and release boundary

GPT recommends accepting **30,000 bytes for the module** and **50,000 bytes for first open**. Actual values are **24,991** and **41,246** uncompressed file bytes, respectively; first open is two successful requests, excluding existing page assets and transport overhead. The recommendation and test enforcement do not constitute Chad's acceptance.

Only Chad can authorise production. The release target is **`ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`**, not the later records-only branch head. The recorded procedure is appropriate: confirm main remains the reviewed base, merge the exact candidate, verify merge-tree equality before pushing, publish, run the pinned live verifier twice and retain both reports. If main has moved or the tree differs, stop and report before production. Hub changes are outside this release.

The proposed rollback remains on Chad's authority: revert the release merge with `-m 1`, then use the previous brand manifest/verifier identities. Their pins remain intact. No release or rollback was executed by GPT.

Companion evidence: `SIGNALS-SECTION10-FINAL-RC-REVIEW-EVIDENCE-2026-12-03.zip`, containing review-only verifier-control code/results and identity receipt. Candidate implementation files remain in their project records.
