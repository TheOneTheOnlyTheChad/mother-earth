# SIGNALS C7 radar downloader r2 — focused recheck

15 December 2026 (SAST) · GPT.

**Verdict: R2 PASS; R1 partly fixed, REVISE remaining deadline enforcement. Acquisition HOLD.** Exact candidate `c914047babbf17228e837add0ccd86322e0a044b`, one commit after r1 `58bb573ec8933b161772afd30d0bcde6a54e051a`. No bucket requests, sockets or real acquisition were used in the independent execution.

## Identity and successful checks

- Candidate comparison changes seven documentation/tooling/evidence files, no served files. Packet runner, list and instructions match candidate Git blob IDs. The filed r1 review/evidence also match GPT's originals against candidate blob IDs.
- Downloader: 46,944 B, SHA256 `fa5f3d8ae5c9f62cc983190fbc056e66bc636c44828be99c5de31ddae9fb138f`. List: 9,376 B, SHA256 `8ba5b5d6e5626d48036f313819d7df145bb0c808b3b7d5856b0702626cfd45d6`. Both DOWNLOADER-SHA256SUMS pins pass.
- All 14 request rows are structurally identical to r1, whose object pins were checked against the retained listings. Plan remains 414,752,512 B. Ceiling is now **528,873,443 B**, correctly including 14 probe-byte reservations plus one repeat reservation of the largest file. No new source selection or size change.
- Independently ran the supplied offline self-test: **64/64, exit 0**; raw output retained. Claude's separate mutation controls and Mac run were not repeated.
- Adapted GPT's original four probes for the changed r2 interfaces (factory accepts timeout; response read1; State.status has no rows argument; a not-started request has no journal outcome). Original functional scenarios and byte stream retained. Late EOF and late validation now stop without keeping files; an already-expired entry sends no GET. On the real HTTPResponse/BufferedReader fixture, 4,096 received bytes are measured and the **full 8,197 B reservation** stays charged before and after resolution.

## R2 — closed

Started failed attempts are charged their complete reservation even when lower-level buffering makes exact consumption unknown. Verified attempts use exact counts, unresolved intents reserve conservatively, and resolving an attempt does not release its charge. The probe byte is reserved before sending. This addresses the prior cumulative-accounting defect. The list and instructions distinguish measured bytes from charged bytes.

## R1 — late verification fixed; two hard-bound gaps remain

The new post-read/post-validation checks prevent late files being marked verified, read1 fixes the demonstrated body trickle behaviour, and connections close on the tested paths. However, the stated hard time bound and no-GET-after-expiry promise still do not hold throughout setup/header parsing.

### R1a: deadline can expire after the entry check but before the GET

In `fetch_one`, the initial `left() <= 0` check precedes the write-ahead journal fsync. The next clock check is after `conn_factory(...)` **and** `c.request(...)`. Passing `max(0.001, ...)` to the factory when time is already negative does not refuse a request.

Independent deterministic fixtures advance the clock to 200 s either during the intent write or during connection-factory setup, on a 121 s request. **Both issue a GET at t=200**, then record a deadline stop. Connections close and no files are kept, but the request has already happened.

**Fix:** check expiry after durable intent/setup and before issuing network operations. Ensure connection establishment and sending are bounded by the remaining absolute allowance, including any internal phases. Do not turn an expired allowance into a positive minimum timeout and proceed.

### R1b: socket timeout does not bound the complete response-header parse

`getresponse()` parses status/headers using buffered line reads. The fixed timeout applied before it is a socket inactivity timeout. If header bytes keep arriving within it, parsing can outlast the absolute request/run deadline; the outer `left()` check executes only when parsing finally returns.

Independent fixture uses **real `http.client.HTTPResponse.begin()`** and a memory-only RawIOBase that supplies one header byte per simulated second. Each arrival is faster than the configured 60 s socket timeout. The 121 s request returns from header parsing at **128 s**, after consuming all 128 header bytes, and only then stops as `deadline`. The fixture does not wait 128 real seconds or open a socket. Longer legal header sequences can extend that overrun.

**Fix:** enforce an absolute deadline while the blocking connection/header operations are in progress, rather than solely inspecting elapsed time after they finish. A suitable cancellable deadline/watchdog for the supported Mac/Linux CLI, or a deadline-aware connection/header reader, can provide this. Keep the shrinking body-read timeouts and post-operation checks as well. Do not weaken the documented hard bound or run a live bucket trial to demonstrate it.

## Requested focused follow-through

Address R1a/R1b only, retain the closed R2 accounting, update the script pin and instructions, and add these memory-only regression cases. The tests must demonstrate that an operation stops at the bound, rather than merely eventually records a deadline after overrunning. Include an ordinary successful header/connection case. Preserve the original r1/r2 results; no source/list change, acquisition, broad test campaign or new science scope is needed.

Evidence includes both adapted original probes and the new remaining-deadline probes, with JSON results and the 64/64 self-test output. This is static/offline acquisition-runner review; no TLS/DNS or live network timing test, image decoding, processing or browser test was performed. Existing source and assessment approvals stand; acquisition awaits the corrected runner recheck and Chad's separate go.
