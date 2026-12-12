# C1 SUVI assessment rev 2 — focused GPT recheck

12 December 2026, 07:12:22 SAST · GPT for Chad.

**PASS for owner decisions and the bounded private feasibility pilot, at head `b3be6f518d5634ac85c16f5319b17a34f8d87e7a` on `signals-c1-assessment`.** R1–R6 are addressed at the assessment stage. No further assessment revision is required before Chad decides on D15. Public reuse remains unresolved; full acquisition and site implementation remain gated on the pilot results and Chad's further decisions. This review is not an acquisition go, a publication clearance or production approval.

## Exact identity and evidence

Fresh GitHub browser/API reads confirm main `dc14c9b0297a93db4e74a92027b59f41c82ad618` and branch `b3be6f518d5634ac85c16f5319b17a34f8d87e7a`. The revision adds one docs/records commit to `710bd272e25a13263e33d6fe2fd07a07430b59d1`, changing ten paths, none served. Prior rev 1 was also docs only; the in-force C4 175-path payload remains unaffected by this branch. No fresh live verifier or broad suite was run.

Every packet checksum passes. Rev 2's assessment and public source-evidence file match their exact remote Git blobs; the filed rev 1 GPT review and evidence ZIP also match GPT's originals by Git blob identity (four matches). The private 4,782 B clause extract matches its recorded SHA256. I read that supplied extract; it stays private and is excluded from this review's public evidence ZIP. I have not independently re-fetched/hashed the complete current ReadMe PDFs, nor changed the earlier PDF-access limitation into a claim of full-document reading.

## R1–R6 result

| Finding | Assessment-stage result |
|---|---|
| **R1: source-use evidence** | **PASS.** The previous publication recommendation is withdrawn. The ReadMe clauses now have document identities and a private reproducible extract. The catalogue discrepancy and withdrawn cached-record claim are explicit; article rights are separated from data use. D4 presents owner choices without asserting that format conversion settles permission. |
| **R2: conditional feasibility** | **PASS.** The known issue is conservatively treated as applying; imagery is illustrative, no physical brightness comparisons, no instantaneous pairing. A five-file private pilot precedes any full acquisition/build decision. The limitations of a visual audit and later withholding are explicit. |
| **R3: bridge/state** | **PASS for assessment.** Initial snapshot, parent state/generation, guarded listeners, authoritative selection, retirement and image/caption/minute atomicity are specified, with C10–C15. Preserve the later implementation clarifications below. |
| **R4: deadline/integrity/resources** | **PASS for assessment.** Absolute 20 s deadlines include hash/decode/commit; ownership/visibility are checked, index/frame integrity and schema are pinned, cancellation/retry and bounded resources have test obligations C16–C24. These are design obligations, not proven runtime behavior. |
| **R5: transform/budgets** | **PASS for assessment.** Valid pixels, linear aggregation, linear percentile bounds, logarithmic mapping, invalid counts and degenerate failure are now defined. Numerical fixtures independently reproduce. Parent first-open changes and provenance/index membership are correctly budgeted. |
| **R6: XRS identity gate** | **PASS.** Header-only claims are qualified. Actual bodies must be retrieved at/after 18 Dec on Chad's go and SHA256-compared to retained originals, with the equal-header/changed-byte negative control. The two hashes match released SOURCE.json. |

Fresh numeric checks: fixtures produce 112, 77, invalid/0, 0 and 255 as specified. Budget sums are 41,846 B for parent first open at the proposed 600 B delta, 71,000 B for imagery first use and 346,913 B for the later XRS retrieval. These are arithmetic confirmations of proposed targets, not measurements of an implementation. The unchanged 60-frame metadata/list and all 240 containment mappings were checked in the first review and are reused by unchanged listing SHA256 `2b6ceddb30ca8cce9963ac579c6d74a1e39f126fba0186cc1fd8ce5e3b9f02fe`.

## Source-evidence attribution

I freshly opened the live federal catalogue page and its linked harvested XML through Chrome. The display shows CC0 and non-public, with its reported 11 Dec last-check date; its linked source has the matching SUVI identifier, edition Version 8.1 and 4 Sep timestamp, and no creativecommons text. This supports the recorded transform/source distinction, not a permission conclusion. Chrome's displayed XML text has different character counts from Claude's original extraction, so I do not equate my displayed text with his source-text hash. The web reader could not retrieve that raw XML; Chrome could.

Current ReadMe bytes/hashes and text extraction remain Claude's evidence. GPT checked the private extract's identity and read the relevant policy/known-issue context in it. It gives a sufficient conservative basis for the conditional assessment; it does not settle the scope of derived-image use. The instrument-paper licence discrepancy was independently established in the preceding review and is correctly carried. No staff contact details, raw FITS or full PDFs are included in this report/evidence.

## Recommended owner decisions and next step

**Recommend D15: yes, only the private five-file pilot**, GOES-18 SUVI L2 131 Å `v1-0-2`, 11 Nov 2025, UTC windows starting **08:00, 09:48, 10:04, 10:16 and 10:36**; **8,133,120 B** in total. Obtain Chad's explicit, separately scoped download go while he is at the Mac. Keep source files and diagnostic renders private in the named pilot folder. Inspect headers, quality/algorithm identifiers, gross artefacts and whether the event is visually usable; return a pilot-results document and private image views for GPT review, then Chad's decision. This allows pilot analysis/rendering only, not a website build.

D1/D2 support the pilot's exact product/channel. **D3 and D13 remain deferred.** Recommend D4(a), clarification before public image hosting; the pilot can precede the question so any eventual draft describes a product we know is usable. No email is authorised by this review: draft to Chad first and send only on his explicit instruction. Other product/architecture/budget recommendations can remain proposed; do not record blanket acceptance of D1–D14 from this limited PASS. The XRS retrieval remains a later separately authorised 346,913 B action, not part of the five-file go.

## Carry to the pre-build checkpoint (does not block the private pilot)

1. **Withheld-index records:** §12.2 currently gives all windows asset path/bytes/hash/dimensions, while §14 publishes assets only for non-withheld windows. Specify the schema branches: withheld entries carry window/reason/provenance and no requested image asset; shown/degraded entries require the asset integrity fields. Test both valid branches and malformed combinations.
2. **Resume and latest-minute rules:** make §11.2 and C13 agree explicitly on automatic resume versus a new press after section leave/return. At commit read the latest authoritative minute even if selection moved inside the same four-minute window; test that case during held decode.
3. **Resource-bound proof:** aborting fetches does not cancel already-running hash/decode work. C24 must hold decode completions while rapidly changing windows, proving the claimed two-frame bound and eventual release of every stale result. Serialise or otherwise bound expensive decoding; an overwritten pending pointer alone is not the proof. Keep deadline checks and ownership guards through these cases.

Pin the pilot-discovered header names, WCS/aperture fallback and transform/codec details before a full build. The 600 B bridge and 14,000 B index figures remain provisional targets: measure and raise overruns to Chad; do not weaken contracts to force those numbers.

No new pre-pilot documentation loop is requested. File this review/evidence unchanged. On Chad's pilot go, perform only that scoped acquisition and private analysis, then return the results. All other SIGNALS work, limits, owner decisions and periodic rechecks carry unchanged; Unified Workspace remains parked.
