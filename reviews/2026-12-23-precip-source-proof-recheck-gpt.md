# ME-002 precipitation source proof — focused R1/R2 recheck

23 December 2026 · GPT independent review · **PASS for the source-assessment revision at `65daa6c3771df18adfa7755f87d86ec452341a3c`. R1 and R2 are closed within this assessment scope.**

This establishes readiness to select the dated interactive globe fixture. It does not approve a globe build, operational collector, merge, spending or deployment. The intended feature remains an interactive automatically updating precipitation layer; a single dated fixture is its first development checkpoint, not completion.

## Exact identity and filing

- Branch `precip-source-assessment`; base/main `b43b68b6e263af92e5fab780c62064044bb652f4`. Fresh remote identities and head inventory are in the evidence receipt: **11 heads**.
- Assessment revision 2: `docs/concepts/PRECIPITATION-SOURCE-ASSESSMENT.md`, **16,936 B**, SHA256 `3ca79bfbe55691cb29839c1ddb2465e4fb67942530b2c60033cf092e746a9dcb`.
- Twenty paths changed since reviewed `5fc9f6ed`; no served code/assets changed. Nineteen supplied Mac packet files match their Git blobs; STATUS is absent from that packet and was read from Git.
- **214 in-force served blobs are identical to main.** Manifest `100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842` and verifier `976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845` are unchanged. This is a Git identity check, not a fresh live verifier or browser smoke.
- At `e607a560e4cb40eebac9b76422c5f1f7a28b1d25`, GPT's earlier review **12,018 B / `e8e6b326…62e1`**, evidence ZIP **1,366,032 B / `e9f255f8…2353`**, and master v69 **99,610 B / `c9c833ac…d7d4`** are byte-identical to GPT's originals.
- Incoming branch master **100,497 B / `ba2da262fcd3e8b0cebfe633347a5ed570f39ae22654e2c12c35196032c4d62b`** was read and preserved for reconciliation. It is older than reviewer v71's additional spec intakes; it must not replace that newer register wholesale.

## R1 — PASS

Fresh GPT executions on the exact candidate, offline using the already preserved source:

| Check | Result |
|---|---|
| Frame/label synthetic suite | **36 passed, 0 failed** |
| Reader synthetic suite | **28 passed, 0 failed** |
| Real granule and retained provider subset | **17 passed, 0 failed** |
| New frame tests against the original `5fc9f6ed` tools | **25 passed, 11 failed**, reproducing the reported control |
| Four frame deliberate breaks | Missing-as-zero **2 failures**; trace-to-zero **2**; lost partial state **3**; strict exclusion at cutoff **3**. Each runs to its named test summary and fails meaningful assertions. |

The candidate encodes a valid all-zero frame, deliberately refuses all-missing/no-usable-data publication, rejects negative encoder rates and oversized frames, validates the filename end against the half-hour including midnight/New Year, and checks the known V07C filename/07B header contract. The independent byte-wise unpack expectations distinguish zero, missing, trace and partial coverage.

The new cutoff examples construct 15 valid columns out of 20 across every latitude row: the expected area fraction is independently 3/4. The suite checks usability at both poles, the equator and 34–32° S, and refusal with one source cell removed. The useful 0.749995 real/synthetic near-miss is preserved and correctly named rather than misrepresented as exactly 75%.

The real suite again verifies all **6,480,000 values** against pyfive and compares **49 retained OPeNDAP values**, with weighted examples and refusal controls. This is a new offline comparison against Claude's retained provider response, not a fresh NASA request. The original 6,879,366 B hash remains pinned as `003149e2bdf34d3dc9fd83bf57f49b1a6350b6e3de8c4ada6c71dc73b0d69735`.

A separate before/after computation proves that the actual 0.5° numerical payload is **byte-identical despite the guard repairs**:

- **777,600 B**, SHA256 `6f8662e13ddda1e2e4c5fef32876f1e774a4615c0c500a4940e8762c8a7dcead`.
- 259,200 cells; 258,932 usable, with 216,909 zero and 42,023 positive estimates. The remaining 268 cells have no usable estimate at the chosen cutoff.

GPT runtime: Python 3.9.6, numpy 1.26.4, h5py 3.11.0, pyfive 0.4.0. The other reader/real deliberate-break runs are retained and attributed to Claude; they were not repeated wholesale. Unchanged spatial arithmetic/figure comparisons are supported by the prior review and unchanged aggregation code.

## R2 — PASS by qualification and retained replacement evidence

Revision 2 explicitly attributes the catalogue history/682-run lag distribution to Claude's unretained observations and says they cannot support freshness, collection design or a public operational claim. The sample's header production time remains independently retrievable from the pinned file. **No 8/18-hour freshness policy is cleared.** New delay/access evidence belongs in the separately selected unattended assessment, with the records retained then. No repeat catalogue or granule acquisition was needed to close this finding.

`imerg_bench.py` and `bench.json` retain five Linux runs per workload and five 0.5° Node-unpack results. I checked the harness, medians, frame bytes, cell/usable counts and machine description. The reader/report and larger measurement jobs are distinguished; the unretained 0.18 ms figure is superseded. These are **Claude's recorded Linux measurements**, not a new GPT performance benchmark or a browser/device pass. Linux RSS divided by 1024 is MiB despite the loose MB field labels; the script's RSS conversion is platform-specific and should not be reused unchanged on macOS. This notation/portability qualification does not reopen R2.

The revised science wording correctly separates snapshot rate from accumulation/spatial averaging, same-cell missing intermediate fields from absence of satellite information, and estimate state from completeness. It does not manufacture confidence from input/coverage counts. The visibility note correctly says a public branch is not itself private.

## Draft REGISTER entry and owner decisions

The added IMERG entry is appropriately **DRAFT / source assessment / nothing served**. The exact input/DOI, satellite-estimate classification, known header mismatch, retained custody, NASA policy links, credit, commercial-standing qualification and no-silent-V08 transition are consistent with the reviewed source. It is not a claim that Sources/UI or an operational feed has already shipped. The earlier primary-policy/document checks remain attributed; no new terms audit/provider request was made during this focused recheck.

**Chad's P3/P5 decision stands:** 0.5°, **800,000 B for the entire decoded numerical frame**, including state/coverage and any header. Demonstrated channels occupy 777,600 B, leaving 22,400 B. The trial schema is not yet a released contract. Offline gzip/Brotli figures do not prove delivery compression or change the decoded cap. The restricted delivery-compression readout was not retried.

## Next gate and master reconciliation

A separately selected preview should use this one pinned historical half-hour on the existing globe, off on load, with rotate/zoom/tap, a matching inspector, honest UTC/SAST slot labels and zero/trace/missing/partial states. Name its actual preview surface. Measure browser decode, draw, graphics memory, requests and integration budgets against the exact base; preserve unrelated layers and source-table/manifest contracts. Review the concrete preview before an exact RC. This review starts none of those actions.

Automatic retrieval, publication/recovery/cost, latest/stale logic, radar and playback remain later gates. Phones/touch, Safari/Firefox, screen reader, graphics/performance, real delivery compression and updating-feed operation remain untested. No new upstream file/account/contact/spending or production action was performed by GPT.

The **same master** has been reconciled from v71, incorporating the incoming rain qualifications and this PASS while preserving SPEC-019/020 soil and ME-050/051 / SPEC-021/022 data-centre/pollination intakes. Their proposal/build status remains unselected. Claude should adopt the latest same master and file the public spec/review copies on the next authorised records step; private intake archives/raw attachments remain out of public Git. Assessment/offline tools are not a served release, and a docs-only filing does not automatically authorise a production merge.

Evidence: `ME002-PRECIPITATION-SOURCE-PROOF-RECHECK-EVIDENCE-2026-12-23.zip`; selected exact Git inputs, fresh executions/controls, frame identity, filing identity, remote/pin receipt and master before/after/diffs. Original HDF5 is intentionally absent and needed for real-data reproduction. An initial reviewer control-runner import failure was diagnosed and corrected before valid control results were recorded; it is explicitly excluded from test evidence.

**Source assessment PASS; HOLD for Chad's next scope/go.**
