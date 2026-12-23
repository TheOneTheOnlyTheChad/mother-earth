# ME-002 · Unattended precipitation feed — assessment

**23 December 2026 · branch `precip-unattended-assessment` · for GPT's independent review, then HOLD.** Nothing here is deployed, scheduled or connected. No granule was downloaded; no account, secret, spending, hub or page change was made.

## Result

**The processing, publishing and recovery parts work offline. Collecting the file from NASA without Chad present is still unproven, and that decides whether the feed can be built.**

- NASA's raw file goes through the local Cloudflare runtime and comes out **byte-identical** to the reviewed frame (`6f8662e1…dcead`).
- Recommended runner: **a small separate Cloudflare Worker**, not the production hub, GitHub Actions or the Mac.
- Expected extra cost: **$0 a month** within the plan already paid for, at the traffic assumed below.
- Next step, only on Chad's go: one real download from a temporary Worker (last section).

| Question | State |
|---|---|
| Decode the raw file in a Worker | **Proved locally** on the preserved file |
| Publish safely; survive faults, overlaps and restarts | **Proved offline** with a fake NASA and stores |
| How late NASA's files arrive | **Measured** on 14,130 retained catalogue rows |
| Cost | **Calculated** from current prices; not metered |
| A Worker can reach NASA, and a token works through its redirects | **Not proved** |
| Memory inside Cloudflare's 128 MB limit | **Not proved**: local runs do not enforce it |
| Real successive half hours, and a real outage and recovery | **Not proved** (operational gate) |

## 1. Login and retrieval

NASA's archive needs an Earthdata login for the file; its catalogue is public. An Earthdata token lasts 60 days, two can be valid at once, and creating one by program needs the account password. **Storing Chad's password is not proposed.** He would create a token about every 50 days and enter it himself as a Worker secret; two valid tokens allow a changeover without a gap.

The prototype:
- finds the newest file in the public catalogue, builds the download address itself, and accepts only V07C names. A V08 file is reported, never adopted;
- follows redirects by hand and sends the token only to NASA's archive and login hosts;
- stops at 10 MiB (largest file this season 8.47 MiB), 60 s per request and six redirects; a login page or 401/403 is reported as "login refused";
- records the days left on the token, for a warning 14 days ahead. The token never reaches the store, the results or the public answers.

If a token lapses, the last picture ages out at its original expiry and the layer says unavailable.

**Not used:** NASA's near-real-time server needs a separate registration, which is a new account.

## 2. Where it should run

| | Separate Worker (**recommended**) | Inside the hub | GitHub Actions | Mac | Cloudflare Containers |
|---|---|---|---|---|---|
| Production hub change | None | Yes | None | None | None |
| NASA token | Alone in its own Worker | Beside the hub's secrets | In the public repository's secrets | On a travelling computer | Its own |
| Memory | Own 128 MB | Shared with other hub work | Ample | Ample | Ample |
| Schedule | Cloudflare cron | Same | Can be late or dropped; stops after 60 days without repository activity | Only when awake and online | Needs a Worker to start it |
| Extra parts | Bucket, read address | None | Cloudflare write key held at GitHub | Upload key | Image and metered compute |
| Extra cost | $0 expected | $0 expected | $0 | $0 | Metered; not priced |

A failure in a separate Worker cannot take down the other layers. The price is a second small deployment, and one more address the page must be allowed to read.

**Processing measured locally** (`workerd` 1.20261217.1, three runs of 20 decodes): 283–484 ms of processor time a file; 94,446 B of code. The whole process peaked about 60 MB above idle on a first full run, and about 100 MB above after 31 files. That covers the runtime as well as our code, so it is encouraging but is not a pass against 128 MB.

## 3. Publishing and recovery

It follows the live Wind collector's pattern:

1. Read the catalogue. If nothing is newer, stop without downloading.
2. Download and check the whole file: name, header, units, grid, times, block integrity.
3. Save the frame under its own hash, never overwriting; read it back, unpack it and hash it again.
4. Move one small pointer last, only if nobody else moved it meanwhile. It holds the current and previous frames, their times, hashes and expiry, and the last attempt and success.

These are separate writes, not one transaction. A stop between 3 and 4 leaves visitors on the old picture, and the next run finishes the job.

- **Never backwards:** an older half hour cannot replace a newer one, including when two runs overlap.
- **Revisions:** the same half hour is replaced only by a later NASA production time with different bytes. None is recorded this season.
- **Missed half hours stay missing.** It jumps to the newest and says how many were skipped; there is no backfill.
- **Failures** keep the last picture only until its original expiry and give a named reason.
- **Pruning:** frames that are neither current nor previous go after a day. Anything longer belongs to the later playback increment.
- **Delivery:** 69,340 B on the wire for this frame, unpacking to the exact 777,600 B.

**Tests.** `precip-job.test.mjs` 44/0 (stub decoder, fake store): eleven kinds of source failure, each followed by recovery; failed and half-written frames; interrupted publish; overlap; duplicate; revision; skipped slots; V08; missing token; freshness edges; pruning. Seven deliberate breaks each fail it. `workerd.test.mjs` 15/0 in three runs (real decoder, runtime and local storage): full chain, delivery, and nine bad files refused.

**Known limits.** If a saved frame is later damaged, that half hour stays refused until a newer one arrives; the page must check the hash and say unavailable. The checks show the decoder agrees with the reviewed Python on one real file; more real files belong to the operational gate.

## 4. How late NASA is

Every V07C half hour in the public catalogue, 4 March to 23 December 2026: **14,130 consecutive, none missing.** This replaces the 682 rows that were not kept. All rows are retained (`cmr-v07c-delays.csv`) and the figures recalculate from them; the original response pages were not kept, only their sizes and hashes (`cmr-queries.json`).

| Hours after the half hour ended | Typical | 99% within | Worst |
|---|---:|---:|---:|
| Produced by NASA | 4.55 | 4.58 | 6.14 |
| Listed as archived | 4.84 | 5.08 | 25.01 |

- 49 files took 8 hours or more and 15 took 18 or more, in five episodes. The worst was 14–15 May: 35 files, up to 25 hours.
- One October file shows an implausibly short 0.35 hours. It is kept in the figures and not explained.

If every file could be fetched once listed, the picture's age would be:

| Check | Typical age | Under 8 h | 8 to 18 h | 18 h or more |
|---|---:|---:|---:|---:|
| Hourly | 5.6 h | 99.65% | 0.23% | 0.12% |
| Half-hourly | 5.1 h | 99.66% | 0.23% | 0.11% |

This supports the proposed labels: **latest available under 8 hours, stale from 8, unavailable from 18**, counted from the end of the half hour. "Archived" is NASA's record, not proof that a download would have worked, and our own failures would add to these ages.

**Recommendation: check hourly.** Half-hourly gains 30 minutes on a picture already five hours old and doubles the downloads.

## 5. Extra cost

The $5 a month Cloudflare plan is already paid. Prices read 23 December. The assumption is 10,000 layer openings a month and half a second of processing a run.

| | Hourly | Half-hourly | Included each month |
|---|---:|---:|---:|
| Processing | 0.4 M ms | 0.7 M ms | 30 M ms |
| Requests from visitors | 20,000 | 20,000 | 10 M |
| Storage writes and lists | about 2,200 | about 4,500 | 1 M |
| Storage reads | about 33,000 | about 36,000 | 10 M |
| Stored, with pruning | under 3 MB | under 5 MB | 10 GB |
| Downloaded from NASA | about 5.5 GB | about 11 GB | not charged |
| **Extra cost** | **$0** | **$0** | |

The allowances are shared with the hub. The last account reading, from November, was about 0.83 GB stored, 75,000 writes and 98,000 reads a month, so there is ample room; it was not re-read today. Without pruning, hourly frames would add about 50 MB a month at this frame's size.

## 6. Decisions for Chad, after review

1. Runner: separate Worker, as recommended?
2. Hourly checks, with 8 and 18 hours as the freshness limits?
3. Is entering a new NASA token about every 50 days acceptable? If not, this route does not suit an unattended feed.

## 7. Proposed next step (not started)

**One real download, once.** A temporary Worker with no schedule and its own empty bucket fetches one current V07C file (about 7 MB), runs this code, reports status, time and memory, and is then deleted with its bucket. Chad creates the token and enters it himself; he can revoke it straight after. Expected cost $0. It needs Chad's explicit go for the download, the temporary Worker and the token.

If it passes, the operational gate still needs successive half hours, a deliberately missed one, a real failure and restart, and enforced memory, before any connection to the page.

## Evidence

`phase1/precip/unattended/` (decoder, job, local worker, two test suites), `phase1/precip/delay_stats.py`, and `reviews/evidence/2026-12-23-precip-unattended/` (rows, query receipts, statistics, test output). The decoder uses `jsfive` 0.4.2; its licence entry goes in the register at the release candidate. Tools: miniflare 4.20260730.0, esbuild 0.28.2, Node 22.24.0. Preserved input: 6,879,366 B, `003149e2…9735`, private and not in Git.

Sources: Cloudflare Workers [limits](https://developers.cloudflare.com/workers/platform/limits/) and [pricing](https://developers.cloudflare.com/workers/platform/pricing/); [R2 pricing](https://developers.cloudflare.com/r2/pricing/); [NASA's public catalogue](https://cmr.earthdata.nasa.gov/search/).
