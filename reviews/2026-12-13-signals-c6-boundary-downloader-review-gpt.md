# SIGNALS C6 boundary downloader r1 — narrow review

13 December 2026 · GPT independent review · **REVISE R1–R2 before recommending the live repair command. Ten-request scope and source preservation remain accepted.**

Candidate `d23fa0f431bf96f21ad1dd46537cc55135faa5ea`, branch `signals-c6-assessment`, parent `b96d86869995bc14d1525ac5a04ff5726e8f2dcd`. GitHub's signed-in internal pane confirms identity and the 13 changed records/tooling/evidence paths, with no served product path in that diff. Mac packet: `/Users/chadobie/Documents/Mother Earth/_review/signals-c6-boundary-r1/`.

Exact reviewed bytes:
- `c6_boundary.py`: SHA256 `a7a68d0f1c603abacc3b780f5731521df90d0ffa7af9630f9f4d538c13fb2cd9`.
- `c6-boundary-list.json`: SHA256 `b0da55c755a6ba9bcf03cabf30970408264d9e1f254812b8994ab1f4773ab907`, pinned in script. All ten selections, dates, target timestamps and 8,192/81,920 B caps match the agreed scope.

## Passing evidence

I ran the supplied offline self-test on the native Mac Python: **47/47 pass**, exit 0. Ran `--decode-check`, which decodes the 15 originals/722 records/1,295,985 samples and checks Steim reverse integration constants. No live request was made. The original-file/journal pins validate against the actual retained files.

I also wrote an independent restricted Steim-1 decoder and compared **every decoded integer of all 722 retained records** with the candidate; all agree. All retained records use big-endian headers and payloads with encoding 10 (Steim-1). This is useful independent support for these existing files, not an ObsPy/libmseed cross-check or a proof for every supported encoding. No scientific processing or mode detection ran.

The local private paper exists at its recorded research path and hashes to `591af45fa388120f31f1c7e2e47d913715fe070951be6b918165d60fbbbd5f4b`. No paper move or deletion performed by GPT. The source PDF was not reproduced in this evidence archive.

## R1 — Validate declared payload order; do not silently accept a contradictory record

`parse_records()` discovers fixed-header byte order from the year and uses it for payload decoding, but ignores blockette 1000's word-order byte at offset +5, including invalid values. My fixture gives a big-endian header and an int32 payload stored little-endian, with blockette 1000 declaring little-endian. Input sample **123456789** is decoded as **365779719**, and `check_repair_body()` accepts it as containing the target.

Important qualification: SEED 2.4 Appendix G requires the fixed-header order to match the blockette-1000 declaration. This fixture is therefore an inconsistent record that must be refused, not proof that the candidate mishandles a conforming all-little-endian integer record. My initial progress wording calling it valid was too broad. The reproducible problem is **silent acceptance of a contradictory declaration and a wrongly interpreted sample value**. A repair can consist of a single uncompressed integer with no Steim reverse-constant protection, so do not rely on that check to reject malformed byte order.

Required: validate word order is 0 or 1 and either reject a header/declaration mismatch explicitly (the simplest narrow solution), or support an intentionally documented broader input convention using separately validated header/payload orders. Correctly decode or explicitly refuse each advertised encoding/order. Add a known-value fixture for matching little-endian int32, matching big-endian int32, invalid order and header/declaration contradiction. Prove the contradiction test fails on this candidate. Check record/blockette/data offsets and lengths sufficiently to prevent reading outside the current record; a malformed response must stop and leave a durable failed/uncertain state, never be marked verified.

## R2 — Deadline can be crossed during a read and still end as verified

`fetch_one()` checks elapsed time only before `resp.read()`. If that read reaches EOF after the request or run deadline, it breaks straight out of the loop and proceeds through content validation, rename and a verified receipt. My fake response returns a valid 512-B target record and then advances the injected clock to **200 seconds** on its final EOF read. The declared request limit is **120 seconds**, but the function returns normally and journals **verified**. This is an offline deterministic reproduction, not a real slow EarthScope test.

Required: recheck request and run deadlines after blocking operations, including EOF, and before adopting/renaming/verifying the body. Expired bodies must stop, retain an appropriate receipt and hold a restart. Bound each connect/header/body blocking operation by remaining request/run time; an inactivity timeout is not by itself an absolute elapsed deadline. Use bounded-progress reads so a slowly arriving body cannot hide arbitrarily long inside a fill-buffer read. Keep connections closed on every exit. Add late-header, late-body and late-EOF controls for both request and run deadlines, including a drip-progress control. No automatic retry or scope widening.

Python's HTTPConnection timeout describes blocking operations; the overall deadline remains the client's responsibility. This candidate's fake-clock deadline test did not cover the post-read adoption path.

## P1 — Strengthen the claimed decoder test; retain honest limits

The supplied R9a fixture constructs each element with a newly seeded `random.Random(3)`. All **1,200 values are identical**, so it does not establish the claimed coverage of 8-, 16- and 32-bit differences. A separate varying-value fixture I ran does round-trip correctly and its Steim-1 control words include all three nonzero packing codes. Replace R9a with such a deterministic varying sequence and assert the packing codes actually exercised. Add known-value Steim-2 cases if that support stays advertised, or reject untested encodings explicitly. Integration constants are consistency checks, not cryptographic checksums or independent instrument validation.

The absence of ObsPy here need not force a new software install for this narrow repair. The independent real-data Steim-1 comparison above can be reused. The later response-removal/processing environment and independent library checks remain part of the outstanding science review, not silently passed by this review.

## Scope retained and next action

The ten fixed one-second requests, pinned originals, separate repair subdirectory, hashes, persistent intent/outcome journal, no automatic retries and overlap/target-based assembly remain the right direction. No expansion of station/channel/windows/caps or full-day re-download is recommended. Keep science/preview held. Assembly still needs its own post-repair count/timestamp/overlap report and the outstanding processing review before a product build.

Claude should file this review/evidence unchanged, fix R1–R2 and P1 on the same assessment branch, return the exact new script hash/head and focused offline controls, then obtain the narrow recheck. The acquisition list can remain unchanged. **Do not run the quoted r1 command as a GPT-passed candidate.** Chad's willingness to run it once ready is understood; this is a code finding, not a missing access grant or new owner decision.

## Evidence and limits

Fresh: complete script/list/prep read, exact local hashes, original pins, native offline 47/47, native `--decode-check`, independent full original Steim-1 sample comparison, known-value order fault, varying-difference probe and late-EOF fault; GitHub candidate/parent/path inspection. Evidence includes candidate script/list/prep, test logs, probe code and sample-hash summaries, with no waveform, StationXML or credential payloads. No EarthScope request, account action, production mutation or implementation edit performed by GPT. No full rev 2 science/processing review is claimed.

Primary references:
- SEED 2.4, blockette 1000 (printed p123; PDF p127), Appendix G (printed p197): https://www.fdsn.org/pdf/SEEDManual_V2.4.pdf — word-order declaration and header-order agreement.
- Python HTTP client timeout behavior: https://docs.python.org/3/library/http.client.html — blocking-operation timeout semantics.
