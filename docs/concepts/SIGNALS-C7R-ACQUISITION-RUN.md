# SIGNALS C7 radar: acquisition run instructions (draft for GPT's recheck)

**Rev 3, 15 Dec 2026** · Claude · **preparation only; nothing has been run against the bucket.**
- **Governing:** `docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md` rev 2.2 (D0–D12 accepted by Chad, 15 Dec).
- **Rev 2 answers GPT's downloader review** (REVISE R1–R2; filed unchanged as `reviews/2026-12-15-signals-c7r-downloader-r1-review-gpt.md`, sha256 `b9449568…8af5`, with evidence `reviews/evidence/2026-12-15-signals-c7r-downloader-r1-review-gpt/SIGNALS-C7R-DOWNLOADER-R1-REVIEW-EVIDENCE-2026-12-15.zip`, `03609264…7d25`).
- **Rev 3 answers GPT's focused recheck of r2** (R2 PASS; R1 partly fixed, REVISE R1a/R1b; filed unchanged as `reviews/2026-12-15-signals-c7r-downloader-r2-recheck-gpt.md`, sha256 `2296de9e…ade59`, with evidence `reviews/evidence/2026-12-15-signals-c7r-downloader-r2-recheck-gpt/SIGNALS-C7R-DOWNLOADER-R2-RECHECK-EVIDENCE-2026-12-15.zip`, `417a1596…722ae`). Only R1a and R1b change; the R2 accounting, the list (rev 2) and the ceiling are unchanged.
- **The acquisition needs Chad's separate go after GPT checks this exact command, script and list.** The accepted science scope is unchanged.

## 0. Rev 3 changes (R1a, R1b only)
| GPT item | Change |
|---|---|
| **R1a: expiry between the entry check and the GET** | The time left is checked again **after the write-ahead intent is fsync'ed** and again **after the connection is set up**, immediately before the GET. If it has run out at either point the attempt stops as `deadline` with no request sent (the intent stays, so the attempt is charged its reservation, as R2 requires). An expired allowance is never turned into a small positive timeout: the connection's own time limits are taken from the time left, and setup refuses to start when it is zero or less |
| **R1a: setup bounded** | Connection setup is now done by the script, phase by phase, each bounded by the time left: DNS lookup in a background thread abandoned at min(30 s, time left); TCP connect and TLS handshake with socket timeouts of min(30 s, time left). `http.client` gets the finished socket, so `request()` does no hidden connecting |
| **R1b: an absolute bound while blocked** | Each request arms a **watchdog** (`SIGALRM`/`ITIMER_REAL`, Mac and Linux, main thread) for exactly the time left, after the intent is written. When it fires, `Late` is raised inside whatever is blocking: connect, TLS handshake, send, **header parsing**, a body read or the checks; the attempt stops as `deadline` at the bound, not when the operation returns. It is switched off before the final time check and before the file is kept, and first on every error path, so it never fires during publication or journalling; the previous handler is restored. If a watchdog can't be set (no `SIGALRM`, or not the main thread) the run stops before any request. The shrinking per-read socket timeouts, `read1`, and all post-operation checks are kept |
| Regression cases | GPT's three memory-only reproductions are in the self-test, plus the bound itself: intent-write expiry and setup expiry send no GET; GPT's 1 B/s header stream through a real `HTTPResponse` stops at **121 s with 120 of 128 header bytes** (was 128 s, all 128); a blocking send stops at the bound; the same two with a **real `SIGALRM`** scaled to 0.3 s (headers trickled at 0.01 s per byte stop at about 0.30 s after 29 bytes; a 3 s blocking send stops at about 0.30 s); DNS abandoned at 0.2 s; the watchdog off and the old handler restored afterwards; switched off before the file is kept; refused outside the main thread; an ordinary success through the real parser with the real watchdog. **75/75** pass (§7) |

GPT's `remaining_deadline_probes.py`, run **unchanged** against r3: both R1a cases now send no GET. Its header case still reports 128 s, because r3's real watchdog is armed for 121 *real* seconds and the probe's simulated clock can't reach it. The packet includes `remaining_deadline_probes_r3_adapted.py`: GPT's fixtures and byte stream unchanged, plus the header case with a watchdog driven by the same simulated clock → **121 s, 120 header bytes, `deadline` (watchdog), not kept, closed**. Results in `remaining-deadline-results-r3.json`.

## 0a. Rev 2 changes (kept)
| GPT item | Change |
|---|---|
| **R1 deadline enforcement** | A request's deadline is min(start + its allowance, the run deadline). **No request is sent once it has passed:** no intent, no GET. Every blocking step waits at most min(its phase limit, the time left): connect ≤ 30 s; headers and each body read ≤ 60 s. The time left is checked after sending, after the headers, after **every** read including the final empty one, and after the integrity and content checks, immediately before the file is kept. The body is read with `read1`, so control returns after each network arrival and a trickling body can't outlast the deadline. If a time limit can't be applied to the connection, the run stops. A late file is a `deadline` stop and is never kept or recorded as verified. The connection is closed on every path |
| **R2 conservative accounting** | Each attempt **reserves** its size + 1 B (the one byte allowed past the size, to detect an oversize body). The journal records **`received`** (bytes this program read, measured) and **`charged`** (counted against the ceiling). A verified attempt is charged exactly what it received. **Any other attempt, once started, is charged its full reservation**, because bytes buffered below the program before a failure can't be measured. Uncertain attempts (crash) are charged their reservation. **Charges are never released**, also not by `--resolve`. An attempt whose reservation doesn't fit under the remaining ceiling is not started |
| List | The ceiling now includes the probe bytes: every reservation once plus one repeat reservation of the largest file = **528,873,443 B** (was 528,873,428). Rows, URLs, sizes, ETags, times and deadlines are unchanged. The list was regenerated by the builder |
| Regression cases | GPT's cases are added to the offline self-test: late EOF, late headers, late send, late validation, run already expired (no request), run expiring mid-run, trickling body, ordinary success, unbounded connection, a buffered partial read through a real `HTTPResponse` (charged; charge survives resolve), resolve and restart, repeated failures exhausting the ceiling, and the exact-boundary oversize probe. **64/64** pass (§7) |

GPT's own probe script (`independent_probes.py` in its evidence) targeted r1's interfaces: a connection factory without a timeout argument, `read()`, and `status(rows)`. It doesn't run unchanged against r2. Its four cases are reproduced in the r2 self-test with the same fixtures, including the real `HTTPResponse`/`BufferedReader` memory stream.

## 1. What runs
| Item | Path in Git | Bytes | SHA-256 |
|---|---|---|---|
| Downloader (r3) | `phase1/signals/fetch_c7r_deafrica.py` | 60,523 | `bed9670a91a2302cc50ef0b4aca5b32bdc3bf8dadeb0a7b9eacf34dc0cc2128b` |
| Pinned list, rev 2 (the script refuses any other) | `phase1/signals/c7r-acquisition-list.json` | 9,376 | `8ba5b5d6e5626d48036f313819d7df145bb0c808b3b7d5856b0702626cfd45d6` |
| List builder (not run by Chad) | `phase1/signals/build_c7r_list.py` | 5,126 | `e0405e6a21b49b217fb9957c0f7ac095dfe12969e9cdb5f7749da2a718661eaf` |

The list is generated from the retained, reviewed S3 listings and metadata bodies. It asserts that each metadata body's MD5 equals its ETag, and a rerun reproduces it byte for byte.

## 2. The 14 requests (order = run order; unchanged from rev 1)
| # | File | Bytes | Deadline |
|---|---|---|---|
| 1–2 | `…_S34E018_…_metadata.json`, `…_S35E018_…_metadata.json` | 4,416; 4,225 | 121 s each |
| 3–4 | `…_metadata.xml` ×2 | 21,527; 21,360 | 121 s each |
| 5–6 | `…_userdata.json` ×2 | 3,110; 3,110 | 121 s each |
| 7–8 | `…_MASK.tif` ×2 | 130,640; 130,479 | 121 s each |
| 9–10 | `…_ANGLE.tif` ×2 | 6,248,370; 2,118,716 | 145 s; 129 s |
| 11–12 | `…_VV.tif` ×2 | 91,008,809; 106,569,427 | 485 s; 547 s |
| 13–14 | `…_VH.tif` ×2 | 94,367,407; 114,120,916 | 498 s; 577 s |

Every URL is `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/s1_rtc/<tile>/2025/11/26/07C36A/<file>`, as `--dry-run` prints.

## 3. Ceilings and deadlines (complete)
| Limit | Value | Rule |
|---|---|---|
| Plan | **414,752,512 B in 14 files** (≈ 396 MiB) | the object sizes in the reviewed listings |
| Reservation per attempt | size + 1 B | the probe byte that detects an oversize body |
| Body per attempt | exactly the size | Content-Length must be present and equal it; reading stops at size + 1 (→ oversize stop); fewer → stop |
| Transfer ceiling, all runs | **528,873,443 B** | Σ(size + 1) over the 14 files = 414,752,526 B, plus one repeat reservation of the largest file (114,120,917 B). Charged as in R2 above; never released |
| DNS, connect, TLS handshake | each ≤ min(30 s, time left) | rev 3: DNS in a thread abandoned at the bound; setup refused when no time is left |
| Absolute bound (rev 3) | the time left, per request | `SIGALRM` watchdog armed after the intent is written; stops any blocking step at the deadline |
| Headers, and each body read | ≤ min(60 s, time left) | applied before every read; `read1` returns after each network arrival |
| Per request | 120 s + bytes ÷ 250,000 B/s, rounded up (121–577 s), capped by the run deadline | hard: the watchdog stops it at the bound → `deadline`, not kept; no GET once it has passed |
| Whole run | **3,600 s** | no request is sent after it; the per-request allowances sum to 3,349 s |
| Disk | free space ≥ remaining plan + 512 MiB | checked before any request |
| Requests | 14, sequential, no automatic retry, no Range | a repeat needs Chad's `--resolve`, then restarts from byte 0 |

**What the ceiling permits in practice:**
- one complete re-fetch of any file;
- one failed attempt on any file, then its successful repeat;
- failed attempts on smaller files, as long as their reservations fit.

Two failed attempts of the largest file use more than the spare margin, so the next attempt is refused before it is sent.

## 4. Checks on every file (unchanged)
- **Same object as reviewed:** ETag equals the pinned ETag, and Last-Modified equals the pinned time. Otherwise it's an **"object changed" HOLD**; `--resolve` can't clear it and a new review is needed.
- **Integrity:** the body's MD5 equals the pinned ETag. The six metadata files must also equal the retained, reviewed bodies (sha256).
- **TIFFs:** must start with a TIFF header. Full decoding belongs to the later science checks.
- **Request rules:** only `identity` encoding; no redirects followed; GET only; no credentials, cookies or signatures. Error bodies are never read or stored.

## 5. Journal and safe restart
**`fetch-state.jsonl`** (fsync'ed, append-only) has three record types:
- **`intent`:** `order`, `file`, `url`, `bytes`, `reserved`. Written before each request.
- **`outcome`:** `order`, `result`, `received` (measured), `charged` (reservation, or the exact bytes if verified), `detail`, allow-listed `headers`, `seconds`. Verified outcomes add `sha256`, `md5`, `bytes` and `content`.
- **`resolved`:** `order`, `partial_set_aside`, `charged_for_uncertain` (the reservation, if the attempt had no outcome).

**Charged so far** = sum of the outcome charges + resolved uncertain charges + the reservations of intents still without an outcome.

**Every run starts with a reconcile, before any request.** Each verified file must exist with its recorded size, sha256 and MD5. Any of the following is a HOLD, and no request is made:
- a file or `.part` with no verified record;
- an uncertain intent;
- an unresolved stop;
- an object-changed stop;
- an unexpected `s1_rtc_07C36A_…` file.

**Stops:** a stopped request leaves its partial renamed `.rejected-<time>`. Nothing is resumed or retried automatically.
- **Crash or power loss:** the next run holds. After looking, Chad runs `--resolve N`; the charge stays, and a later `--run` fetches that file again from byte 0.
- **Ctrl-C:** recorded as `interrupted`; resolve as above.
- **Verified files are never fetched again.** A completed run is idempotent.

## 6. The command (for GPT's check; Chad runs it only after his acquisition go)
**Before the run**
1. Be on a good connection (the deadlines assume ≥ 250 kB/s sustained), with the MacBook on power. Expect about 3–30 minutes.
2. No sign-in, browser or VPN is needed.

**One command, in Terminal.** It checks both hashes, shows the Python version and the plan, then runs. `caffeinate -i` keeps the Mac awake for the run only.
```
cd ~/Documents/Mother\ Earth/_review/signals-c7r-downloader-r3 && shasum -a 256 -c DOWNLOADER-SHA256SUMS && python3 --version && python3 fetch_c7r_deafrica.py --dry-run && caffeinate -i python3 fetch_c7r_deafrica.py --run
```
- `DOWNLOADER-SHA256SUMS` holds exactly the two §1 hashes (downloader r3, list rev 2). A failed check stops before any network use.
- Python 3.9 or newer, standard library only. The run stops if this Python lacks `HTTPResponse.read1`, or if the watchdog can't be set. Run it directly in Terminal (it needs `SIGALRM` in the main thread).

**Afterwards (no network):**
```
cd ~/Documents/Mother\ Earth/_review/signals-c7r-downloader-r3 && python3 fetch_c7r_deafrica.py --verify
```

**If it prints `STOPPED:`:** don't run `--resolve` straight away. Send the lines to Claude (and GPT), who read the journal and recommend: resolve and rerun, wait, or hold.

## 7. Self-test and fault controls (offline; no network, no sockets)
`python3 fetch_c7r_deafrica.py --self-test`: **75/75** in the cloud workspace (Python 3.13), about 2 s (the real-`SIGALRM` cases wait up to 0.3 s each). The Mac VM run is recorded in the packet (`SELFTEST-MAC-VM.txt`).

| Area | Cases |
|---|---|
| Success | ordinary response; exact charges equal received; every connection closed; every wait ≤ its phase limit; sums; idempotent rerun; tampered verified file holds |
| Stops (each: request 1 only, nothing kept, charged its full reservation, closed, a later run holds) | ETag changed, Last-Modified changed, redirect, 403, Content-Length missing or wrong, gzip, short body, oversize at size + 1, MD5 mismatch, socket timeout, connection reset, Ctrl-C |
| Content | metadata differing from the retained body; non-TIFF |
| **Deadlines (R1a/R1b, rev 3)** | expiry during the intent write or during setup: no GET; trickled headers through a real `HTTPResponse` stop at 121 s (120 of 128 bytes), not 128 s; blocking send stops at the bound; real `SIGALRM`: trickled headers and a 3 s send each stop at about 0.30 s; DNS abandoned at 0.2 s; watchdog off and handler restored afterwards, and off before the file is kept; refused outside the main thread; ordinary success through the real parser with the real watchdog |
| **Deadlines (R1, rev 2)** | late EOF (caught at the read itself); late headers; late send; late validation (not kept); trickling body (stops near 121 s, read waits shrinking with the time left); run already expired (no request, no intent); run expiring mid-run (late file not kept, no later request); unbounded connection stops |
| **Accounting (R2)** | real `HTTPResponse` with 4,096 B buffered before a timeout: charged the full reservation, and the charge survives `--resolve`; resolve-and-restart total = failed reservation + exact successes; repeated failures exhaust the ceiling and the next attempt is refused before sending; budget = size refused, budget = size + 1 runs; oversize reads at most size + 1 |
| Restart | uncertain intent holds, is charged its reservation before and after resolve, then completes from byte 0; `--resolve` refuses an object-changed stop |
| Other holds | insufficient disk; unexpected file; unpinned list; foreign host; a ceiling missing a probe byte; the real list's pin, rows, plan and ceiling |

**Deliberate faults** (each run separately on a copy; each makes the self-test fail):
- **R1:** removing the check after each read (fails "late EOF is caught at the read itself"); removing the check after validation; removing the check before sending; a fixed 60 s read wait instead of the time left; tolerating an unbounded connection; using buffered `read()` instead of `read1` (the self-test errors).
- **R2:** charging failed attempts only their measured bytes (22 cases fail); a reservation without the probe byte.
- **R1a/R1b (rev 3):** removing the check after the intent write (fails the intent-write case); removing the check after setup (fails the setup case); never arming the watchdog (4 cases fail: both header cases, the fake-clock send and the real send); a watchdog handler that doesn't raise (both real-`SIGALRM` cases fail); waiting for DNS without a bound (fails the DNS case); leaving the watchdog armed until cleanup (fails "switched off … before the file is published"). Each rev 2 fault above still fails.

## 8. After acquisition (not authorised yet)
The assessment's §8 science checks, on the retained files, with results to GPT and Chad. No preview, build, merge or deployment follows from the acquisition itself.
