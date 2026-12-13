# SIGNALS C7 rev 2.1 — downloader review

13 December 2026 · GPT independent review · **REVISE downloader; assessment R2/R4 corrections closed at specification level.**

Candidate: `ece18b7b71e3505f08ee2b366e67a43592cb7bc2`, signals-c7-assessment. Reviewed script SHA256: `826474f4296e660714c2a05eec9872ff8bc9ea4e5a18fe07c38004b4d2d6468d`. Git object and Mac packet script hashes agree. Pinned acquisition list SHA256: `d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712`. No provider requests, login, imagery download or build ran in this review.

## R1 — persist manifest validation and reconcile retained files before resuming

`fetch_one` records a manifest as verified before `run` calls `check_manifest`. A mismatch stops the current process, but is not recorded as a blocking validation failure. On restart, `State.verified()` includes that manifest and `todo` omits it. Thus its failed validation is skipped. An offline fixture rejects the southern manifest on run 1; run 2 skips it and proceeds to the northern manifest.

Also, stage prerequisites and completed-file skipping trust historical journal entries without checking that retained files still exist and match their pinned hashes. The same fixture starts batch 1 with a verified journal entry for an absent pilot.

Required: distinguish file-transfer verification from product-manifest validation; persist a manifest failure as a blocking condition and validate retained manifests on resume. Before asking for credentials or downloading anything new, reconcile all previously completed prerequisites and skipped files against actual size/hash, and validate any retained manifest chain. A missing/corrupt prior file or unresolved manifest mismatch must HOLD, without automatically re-fetching it. Add negative controls for a restarted manifest failure and missing/altered previously verified files, proving no login or next request occurs.

## P1 — match Chad’s unattended workflow

Current CLI runs exactly one stage per process. Each nonempty `--batch N` calls `Token.login` and prompts again; in-memory tokens do not survive to the next command. Therefore the current four-batch procedure requires four separate authentications, in addition to the pilot. The broad wording about typing credentials once should say once per invocation.

Requested improvement: retain the separately approved pilot-and-stop command; after its report and Chad’s separate go, offer one explicit remaining-files mode that runs batches 1–4 sequentially under one in-memory login, refreshing tokens as needed. Keep all byte limits, checkpoints, validation holds and stop-on-first-failure behavior. It saves directly to the private Mac folder; Chrome Allow/Keep prompts are not part of this route. No password/token persistence is necessary. This is preparation only, not acquisition approval.

## Scope and checks

Read script and corrected assessment sections. SCL 0 exclusion, unknown-SCL rejection, HOLD on unverifiable mask meanings, retained initial snapshot, deadline origins, host byte accounting and same-page versus fresh-page reopen counts now address the prior narrow R2/R4 specification findings. Actual implementation remains for later build review.

Ran the supplied offline self-test: 11/11, exit 0; dry run: pilot 1 file/205,483 B; batches 30/2,292,966 B, 6/53,192,961 B, 3/77,567,305 B, 4/73,084,342 B. Total 44 files/206,343,057 B. Ran a separate offline restart fault probe confirming R1. These are local Python checks; no claim of successful real CDSE authentication or network acquisition. The probe deliberately replaces transfer/authentication with fixtures and tests the actual run/state control flow.

The existing Chrome sign-in is not consumed by this script. This review does not establish that whole-product downloads are Chrome’s only possible route; that stronger platform-wide claim is unnecessary. The proposed reviewed per-file Terminal route can meet Chad’s goal of fewer manual saves.

**Next:** Claude fixes R1 and adds the requested one-login remaining-files mode, returns exact head/script for focused review, then Chad can approve the single-file pilot. No acquisition Approve line recommended yet.
