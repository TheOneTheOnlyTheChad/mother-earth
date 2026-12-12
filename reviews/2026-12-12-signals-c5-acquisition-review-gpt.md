# SIGNALS C5 acquisition — independent GPT review

12 December 2026 (SAST). **PASS for acquisition and readiness for a bounded branch preview.** No new source acquisition is needed on this evidence. A website build still requires Chad’s separate go; this review is not a production approval.

## Exact candidate and scope

- Branch `signals-c5-assessment`, head **`ac1e1dee5a2ee8f8dcbfd43a3cef819161dc1dc4`**, independently confirmed on the remote.
- Main remains `9cb17b1bd8ba563cc15d6936be70e4741d397068`.
- Acquisition record: 12,521 B, sha256 `d8d75eee9537325fcabcffa8b09d528223e18e34b25b5f8fbfa335375b8a2375`; Mac packet equals the Git file.
- Supplied ZIP sha256: `91aa9f1d23067d0e5c0a2edf43c7a5e0bc268c210e0be9721423449ac2d908f1`; archive integrity passes. All five evidence hashes pass; packet evidence equals Git.
- Diff from approved assessment `69964c34`: acquisition documentation, evidence, plan, checklist and STATUS only. No served-code or asset change.

## Acquisition result

The retained private files match the source hashes and the public fetch log. Waveform #1 and intentional repeat #3 are byte-identical: 299,008 B each, sha256 `aa8017fa52bfd8139463e83a8d890463915f67e7ce9b0c8f5ac03b777b3454a2`. The XML is 10,795 B, sha256 `6342870b72cd57ecea29ab7e1a9b52d5546763629bef7cfaf554036978e4f5d1`.

Total accepted bodies: **608,811 B**, below **2,297,152 B**. The private checkpoint records preparation before each fetch and completion before the next preparation, followed by the requested batched saves and Mac hash verification. The private/public fetch logs and source-hash lists match. I inspected the checkpoint sequence; I did not witness the original Chrome prompts or network operations. The evidence supports the stated approved sequence, not an independent network audit.

## Fresh independent science checks

I read the private Mac inputs without copying their raw bytes into my evidence package. A small standard-library checker independently parses the miniSEED record headers and STEIM2 differences, checks each reverse integration constant, and inspects the StationXML response. Results:

| Check | GPT result |
|---|---|
| Records and decode | 73 records ×4,096 B; all Xn integrity checks pass; one MBAR/00/BHZ/II identity, quality M |
| Timing/continuity | All record boundaries contiguous; 192,000 samples at 40 Hz |
| First/last sample | 01:05:00.019538–02:24:59.994538 UTC |
| Native crop | Indices 24,000 through 167,999 give 144,000 samples from 01:15:00.019538 UTC |
| Hour counts | Minimum −2,557,364; maximum 2,513,916; longest identical run 4 |
| Flags | Every record clock-locked, timing quality 100; all data-quality/activity flags and time-correction values zero |
| Stage-gain product | 1,987,558,317.6; ratio to stated sensitivity 0.9999790287784261 |
| Response magnitude at 0.05 Hz | 1.0000018094969954 × sensitivity, agreeing with supplied evalresp |
| Response −3 dB band | 0.0028973749824–16.1859184245 Hz, agreeing with supplied result |

The response calculation evaluates the XML’s analog stages and digital coefficients, including the FIR’s DC normalization. It is an independent magnitude check, not a complete reimplementation of evalresp phase/delay semantics. The 0.43045-second FIR delay/correction stays reported metadata, not independent timing validation.

These checks support “no evidence of clipping in these checks,” with the existing qualification that the digitiser’s true full scale is undocumented. Zero flags and a fraction of an assumed 24-bit word are not a universal clipping guarantee.

## Processing and interpretation

Claude’s supplied compute evidence reports byte-identical reproduction of the retained SUR envelope, the pinned processing flags, independent bin-membership agreement, the MBAR trial-envelope hash and records-only association results. The consolidated script uses the specified detrend/taper/response-removal flags and native crop; I inspected it. I did **not** rerun ObsPy/TauP or the velocity/STA-LTA processing: NumPy, SciPy and ObsPy are absent from this reviewer environment. Those results remain attributed to Claude’s compute run, supported by my independent input/response checks.

The check figure uses the intended common time axis and shared mm/s scale and labels the model marks as predicted. It supports the comparison design. Do not turn visually plausible energy changes near predicted S or the nominal surface-wave time into measured phase picks. Sequence overlap, response/site/path differences, model limits and the records-only nature of association stay explicit.

The new MBAR P/S predictions differ from the assessment’s printed times by about 0.01 second; call them agreement within that precision, rather than exact printed equality. Preserve unrounded values for subtraction and document the final builder’s pins. The reported 240.37-second observed trigger separation and 238.54-second predicted separation are consistency evidence, not independent clock accuracy.

## Carry-forward record and reproduction work

These are bounded preparation actions, not reasons for another acquisition or assessment cycle:

1. **File the already-issued R5 PASS.** My rev 2.1 closure at `69964c3445b74cb819771d8aa71a1bb3440cf5bf` exists: `SIGNALS-C5-ASSESSMENT-R21-CLOSURE-2026-12-12.md` (4,181 B, sha256 `6148f07bf3c1270c9f7c740ea3c473ae40a821af50401efcc172847656deb7d8`) and evidence ZIP (23,894 B, sha256 `af0e49dbcc9bba683ec0f6fb85507f1483e76311da760b05f484b519a8181008`). File unchanged and append the closure to current records. The historical statement that it had not yet been relayed at approval may remain if accurate; current state must say closed. Batching was explicitly accepted.
2. **Complete the reproduction script/evidence contract during preview preparation.** The supplied `c5_acquisition_check.py` reproduces a subset, not the whole 8,880-B JSON: it omits several reported output fields/checks, including the independent envelope-bin loop, longest-run reporting and some prediction/cross-station details. It records SUR byte identity as a Boolean without failing on False, and reports response consistency without acceptance assertions. Do not describe it as a full exact reproduction of all published values. Either preserve the actual complete cells or extend the script to cover the claimed checks, fail on required invariants, and retain its fresh output. This can share the later builder’s strict checks and fixtures; no source re-download is warranted.
3. **Use the final builder to establish served derivatives and their pins.** The MBAR envelope is trial evidence, not an approved website asset. Check all six existing SUR derivatives and the parent module remain byte-identical, and measure the entire four-file comparison against 78,800 B, not only the individual caps. Retain the absolute 20-second lifecycle contract and the specified fault controls.

## Recommended next go

Chad can authorize a bounded branch preview from this reviewed head under assessment rev 2.1 D1–D9. Preserve the original §6 module/first-open assets, common UTC and actual sample offsets, predicted-only marks, shared scale, records-only automatic association, and the four-file payload/deadline contract. No additional source downloads, merge, public deployment, hub changes or provider contact are included. Keep C1 protected and unchanged. Return the exact preview head and focused evidence for GPT review.

## Evidence, provenance and limits

This review ZIP contains the report, original public packet/evidence, fresh identity checks, my small independent checker and summary results. It contains no miniSEED, StationXML, private checkpoints or raw sample arrays. The source files remain in the Mac private folder.

STEIM2 bit-packing/integration rules were cross-checked against EarthScope’s primary implementation: https://github.com/EarthScope/libmseed/blob/main/unpackdata.c . The independent checker is scoped to these known big-endian 4,096-byte STEIM2 records; it is not a general miniSEED validation library.

No new science-data request, account use, email, production action, preview UI test or live verifier was run. No claim of fully independent velocity processing, phase picking, absolute timing validation or complete source-history audit is made.
