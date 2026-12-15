# SIGNALS C7 radar downloader r1 — independent acquisition review

15 December 2026 (SAST) · GPT.

**Verdict: REVISE R1–R2; acquisition HOLD.** Candidate `58bb573ec8933b161772afd30d0bcde6a54e051a` on `signals-c7radar-assessment`, one commit after reviewed assessment `d4d50106f70bb9f29f7171722dfe9bf76909de45`. No request was made to the bucket. The data choice and assessment remain accepted; these findings concern the downloader's promised bounds.

## Identity and checks that passed

- Read packet pointer, run instructions, complete downloader, pinned list and list builder. The downloader is 33,980 B, SHA256 `caa0e74bc62f29d79ed15ad4bbeca5182cf549e3a9971e33641a3ee6da2ab3e4`; list is 9,115 B, SHA256 `3276fc01fd6393a978ed80a064465b20ec2ef272a1b2d8a958a46d2460377c85`. Both match DOWNLOADER-SHA256SUMS.
- GitHub compare shows seven documentation/tooling/evidence files changed and no served files. Six supplied/reviewer files were checked against candidate Git blob IDs: runner, list, builder, instructions, prior review and prior evidence zip. The prior review/evidence are filed unchanged.
- Independently matched all 14 rows' keys, bytes, ETags and LastModified against the retained reviewed S3 listings. All six metadata SHA256 and MD5 pins match the retained bodies. No fresh bucket reads were needed.
- Rebuilt the list using an isolated copy of the builder and the retained reviewed bodies. It reproduces the pinned list byte for byte.
- Plan **414,752,512 B**, proposed cumulative body-transfer ceiling **528,873,428 B**, 14 sequential whole-object requests. Deadlines match the published formula and sum to **3,349 s**. No redirect or retry is automatic. Metadata comes first.
- Ran the supplied offline self-test independently: **45/45, exit 0**. It uses injected in-memory responses; no network requests. The four reported mutation runs and Claude's Mac run were not independently repeated.
- Added four independent offline probes without modifying the reviewed downloader. Results and runnable probe source are in the review evidence. One probe uses Python's real HTTPResponse and BufferedReader over an in-memory fake socket; no TCP socket is opened.

## R1 — deadline enforcement permits late verification and requests after expiry

**Locations:** `fetch_c7r_deafrica.py` lines 175–183, 206–234, 318–321.

The monotonic deadline is checked only before each body read. There is no check after EOF, after content validation or immediately before retaining the file. A new request is opened before checking whether the overall run has already expired. The socket timeout is set to a fixed 60 s, with errors ignored, rather than bounded by the remaining request/run time. A buffered `read(n)` can also receive many small arrivals without returning control in time for the outer clock check.

**Reproduced:**

| Probe | Observed r1 behaviour |
|---|---|
| EOF read advances the fake clock to 200 s on a 121 s request | File kept; outcome `verified`; journal seconds 200 |
| Content validation finishes at 200 s on a 121 s request | File kept; outcome `verified`; journal seconds 200 |
| Overall deadline is already past when fetch_one is entered | One GET is sent, then a `deadline` stop is recorded |

These violate the documented hard request/run bounds even though the self-test passes.

**Required fix:** check remaining time before issuing a request and before every blocking phase, after headers and every read including EOF, and after validation/before publication. Bound each wait by the smaller of its phase timeout and the remaining request/run allowance. Use a read strategy that returns often enough to enforce a wall-clock bound under a trickling body; a timeout on each socket arrival is not that bound. Do not silently continue if the timeout cannot be applied. A late body must never get a verified outcome or be published as verified. Close the connection on every path.

Add focused offline controls for the cases above, a late body/headers, run-deadline expiry, trickling data and an ordinary response that must succeed. Reuse the earlier C6 deadline regression cases where appropriate; no live bucket trial is requested.

## R2 — a failed buffered read can consume bytes while accounting records zero

**Locations:** body read/byte accounting at lines 211–218; error outcomes at lines 238–253; `State.status` and `resolve`.

`n` counts only byte strings successfully returned by `resp.read(...)`. The underlying buffered reader can receive part of a response and then time out before returning that read. The exception path records only the earlier `n`. Because an outcome exists, this attempt is not treated as uncertain; resolving it adds zero conservative bytes. Repeating such resolved failures can therefore exceed the claimed cumulative transfer ceiling without the journal showing it.

**Reproduced using real HTTPResponse/BufferedReader over a memory-only stream:** 4,096 body bytes were supplied to the reader before a timeout. The outcome says `received: 0`, result `timeout`; State.status counts **0** both before and after `--resolve`. No partial file survives to reveal those buffered bytes. This reproduces Python buffering behaviour without making a request to any host.

**Required fix:** distinguish bytes delivered to the application from conservatively charged transfer bytes. For timeout/reset/interruption or any failed read where consumed bytes cannot be established, charge a safe bound for that attempt (for example its reserved full object allowance), persist it, and keep it charged after resolution. If partial byte counts are recoverable, account for them too without double counting. Budget reservation must include any deliberately permitted oversize probe byte, so the strict total ceiling cannot be crossed by that probe. Preserve exact successful counts and crash/uncertain handling. Update the run instructions/journal schema to describe what is measured versus conservatively charged.

Add an offline buffered-partial-read regression, its resolve/restart path, repeated failures exhausting the budget before the next request, and the exact-boundary oversize case. No automatic retry or cap increase is needed.

## Scope and next step

Do not run r1 against the bucket. Correct R1–R2, retain the original report and this evidence, update the script pin/instructions and submit the exact new packet for a focused recheck. The object list need not change unless the implementation genuinely requires it. No additional science acquisition, redesign, broad test campaign or production action is requested.

No imagery, masks, ANGLE, DEM or ranges were downloaded; no user source folder was altered. All execution used reviewer-owned temporary fixtures. Final full TIFF decoding remains in the later approved science stage. C1 protection and Unified Workspace pause remain unchanged.
