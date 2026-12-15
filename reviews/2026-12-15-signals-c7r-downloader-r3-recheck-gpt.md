# SIGNALS C7 radar downloader r3 — focused independent recheck

15 December 2026 (SAST) · GPT.

**Verdict: PASS. R1a/R1b closed; R2 remains closed.** Reviewed candidate `837552f4f32454e155f7596fff6b71ba3d157778` on `signals-c7radar-assessment`, one commit after r2 `c914047babbf17228e837add0ccd86322e0a044b`. Suitable for Chad's separate acquisition go using the exact r3 packet and command. No acquisition or production action was performed or authorised by GPT.

## Identity and scope

- Candidate comparison changes the assessment packet reference, run instructions, downloader, and the filed previous review/evidence. No served file changes.
- Packet downloader and instructions match candidate Git blob IDs. The filed r2 review and evidence zip match GPT's unchanged originals against their Git blob IDs.
- Script: **60,523 B**, SHA256 `bed9670a91a2302cc50ef0b4aca5b32bdc3bf8dadeb0a7b9eacf34dc0cc2128b`.
- List rev 2: **9,376 B**, SHA256 `8ba5b5d6e5626d48036f313819d7df145bb0c808b3b7d5856b0702626cfd45d6`; byte-identical to reviewed r2. Both DOWNLOADER-SHA256SUMS pins pass.
- The 14 object rows and their pins are unchanged. Plan remains **414,752,512 B**; cumulative conservative transfer ceiling **528,873,443 B**; 3,600 s run allowance, per-request allowances unchanged. No automatic retries.

## R1a — PASS

The request time is checked after the intent write and after connection setup, before the GET. Connection setup now receives a remaining-time callback and performs bounded DNS wait, socket connection and TLS handshake under the watchdog. There is no GET if setup has exhausted the allowance.

Independently reran GPT's previous remaining-deadline probe script unchanged in a reviewer-owned folder: expiry during journal write and during factory setup both produce **zero GETs**. The setup connection is closed; no file is kept. In the intent-write case no connection exists to close.

## R1b — PASS

The SIGALRM/ITIMER_REAL watchdog raises Late while blocking work is in progress, including header parsing, rather than relying only on the post-operation clock check. The timer is disarmed before publication and on error paths, with the previous handler restored. Unsupported contexts stop rather than silently dropping the absolute deadline. Existing read1, shrinking socket timeouts and late-file checks remain.

The old simulated-clock header probe still reports 128 simulated seconds with the real timer. That is expected: it advances a fake clock instantaneously and does not spend the 121 real seconds needed to fire the real alarm. It is not evidence that the real alarm fails. Claude's adapted fixture adds a simulated-clock timer; independently running it stops at **121 simulated seconds, 120/128 header bytes**, with no file kept.

To avoid relying solely on that adapted timer, GPT added and ran a separate real-time, memory-only probe using the actual HTTPResponse parser and actual AlarmTimer, with a **0.15 s** allowance:

| Case | Actual elapsed | Result |
|---|---:|---|
| Headers trickle at 0.01 s per byte | 0.154 s | deadline; only 10 header bytes consumed; no file kept |
| Send blocks for a planned 2 s | 0.158 s | deadline; no file kept |
| Ordinary response | 0.004 s | verified; exact successful byte charge |

Both stopped attempts retain their full 105 B fixture reservation. All three close their connection, leave the timer off and restore the prior signal handler. Elapsed values include cleanup/journalling and normal scheduling overhead; this is a practical deadline interruption check, not a claim of zero-overhead real-time scheduling.

## R2 — preserved

Compared parsed source trees for State, reservation, resolve, reconcile, write_sums and load_list: unchanged from r2. The pinned list is unchanged. Conservative failed-attempt charges, crash/uncertain charges, probe-byte reservation and no release of charges on resolution remain. All existing accounting cases also pass in the independently run self-test.

## Verification and limits

Independently ran the exact candidate's offline self-test: **75/75, exit 0**. It includes scaled real-time watchdog cases, bounded DNS with a sleeping injected resolver, ordinary success and prior content/state/accounting checks. Raw output saved. Claude's Mac VM receipt and reported deliberate mutation runs were not independently repeated.

No bucket, DNS service, TLS server or other network endpoint was contacted by these executions. The HTTP fixtures use memory streams; no TCP socket is opened. GitHub metadata retrieval was used only for candidate identity. Actual TLS/download throughput, source responses at acquisition time and full TIFF decoding are not established by this review. The later science checks remain pending.

## Acquisition recommendation and command

Chad may give a separate acquisition go for **this candidate and packet only**, with the existing 14-file plan and 528,873,443 B ceiling. Run directly in Mac Terminal (Python 3.9+, standard library, main thread; Mac/Linux signal support required). The reviewed instruction is:

```sh
cd ~/Documents/Mother\ Earth/_review/signals-c7r-downloader-r3 && shasum -a 256 -c DOWNLOADER-SHA256SUMS && python3 --version && python3 fetch_c7r_deafrica.py --dry-run && caffeinate -i python3 fetch_c7r_deafrica.py --run
```

This command is provided for review/use after Chad's go; it was not executed by GPT. If it stops, retain the journal/rejected files and report before any resolve/retry. Afterwards run the packet's offline verify, check acquisition receipts and report. No preview, merge or deployment follows from this acquisition approval. C1 protection and the Unified Workspace pause remain unchanged.
