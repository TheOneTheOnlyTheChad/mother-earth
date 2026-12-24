# ME-002 · Unattended precipitation feed — assessment

**Rev 2 · 23 December 2026 · branch `precip-unattended-assessment` · for GPT's focused recheck, then HOLD.** Nothing here is deployed, scheduled or connected. No granule was downloaded and no real token was created, used or renewed; no account, secret, spending, hub or page change was made.

**Changed since `0d258461` (GPT's REVISE):**
- **R1:** rev 1 wrongly said a token needs replacing by hand every 50 days unless the password is stored. NASA lets a token renew itself. Section 1 now assesses that, with storage and recovery.
- **R2:** malformed catalogue records are now refused by name. The new checks fail 68 times on the reviewed head.
- Also: the median is now the conventional one, one claim about revisions is corrected, the tests run from paths with spaces, and the probe names its exact file.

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
| Refuse malformed catalogue records and recover | **Proved offline**, including GPT's six controls |
| Renew tokens without the password, and survive a failed save | **Proved with synthetic tokens** against NASA's published rules; **never tried live** |
| How late NASA's files arrive | **Measured** on 14,130 retained catalogue rows |
| Cost | **Calculated** from current prices; not metered |
| A Worker can reach NASA, and a token works through its redirects | **Proved once, live**, 23 December (`reviews/2026-12-23-precip-probe-result.md`) |
| Memory inside Cloudflare's 128 MB limit | **One live file ran without a limit error**; peak not measured |
| Real successive half hours, and a real outage and recovery | **Not proved** (operational gate) |

## 1. Login and retrieval

NASA's archive needs an Earthdata token for the file; its catalogue is public. A token lasts 60 days, and at most two can be valid at once.

### Keeping the login alive

NASA documents `POST /api/users/renew_token`: sent with the token itself, and no password, it returns a new token **and kills the one sent**. So the danger is a renewal that succeeds and is then not saved.

| Option | Chad's part | Main risk |
|---|---|---|
| **Two tokens that renew themselves (recommended)** | Create and enter two once; step in only if warned | Renewal is documented but not yet tried live |
| One token that renews itself | Create and enter one | One failed save stops the feed |
| New token by hand | About every 50 days | Forgotten or away |
| Store the password | Enter it once | A copy of it opens the whole Earthdata account |

**Where the tokens live.** In one private Cloudflare Durable Object with no address, reachable only by the collector. Its storage is transactional and encrypted by Cloudflare; we encrypt each token again with a key held as a Worker secret. Cloudflare's own Secrets Store is read-only to a Worker, so saving a renewed token there would need an account key that can change secrets. That is more power than a rain collector should hold.

**How a renewal runs:**
1. It starts when a token has 30 days left, at most one a day.
2. It goes ahead only if the *other* token has worked in the last 48 hours and has at least 7 days left. The two take turns on downloads, so both stay proven.
3. A token out on a download is not renewed.
4. The intention is saved **before** NASA is asked. Overlapping runs cannot send a second request.
5. The new token is encrypted, saved, read back and compared before anything uses it.

**If something goes wrong:**

| Fault | What happens |
|---|---|
| Renewed, but saving fails | Four tries. If all fail, the new token is lost and the old one is dead. **The other token carries the feed in the same run**, is not itself put at risk, and Chad is told which to replace |
| No clear answer from NASA | Treated as unknown. The next download tests the old token: if it works, all is well; if not, as above |
| Stopped halfway | The saved intention shows the next run what was in progress |
| A late "refused" about a replaced token | Ignored |
| Only one token left | Not renewed until its last three days, when it would die anyway |
| Expiry cannot be read | The token is kept and used, and reported as unknown. No date is invented |

A lost token still counts towards NASA's limit of two. Chad would have to revoke it on his Earthdata page before creating a replacement.

**These two tokens must be used for nothing else**, because renewing a shared token would cut off whatever else used it. They also take up both of Chad's token slots.

**Warning Chad.** A failed renewal normally leaves about a month on the other token, and at least 7 days unless only one was left. The store reports its health without revealing tokens. **Corrected 24 December:** this said we had no reliable alarm. The test that missed one of two failures on 23 November was Cloudflare's email alarm. UptimeRobot, which already watches the hub, reached Chad's phone in both directions on 6 November. It has no rain check yet; `PRECIPITATION-ALERT-PROOF-PLAN.md` proposes proving one, as part of the operational gate. Entering tokens by hand stays as the fallback.

**Not known until tried live:** whether renewal works with two tokens held, whether it leaves the other token alone, and the new token's real expiry. NASA's page does not say.

### Finding and fetching the file

The prototype:
- finds the newest file in the public catalogue, builds the download address itself, and accepts only V07C names. A V08 file is reported, never adopted;
- **checks every catalogue record before using it:** its shape, its file name, a real production time that falls after the half hour ended and not in the future, and an archive time. A bad record is skipped and counted in the status. If no good one remains, the run fails as "catalogue records invalid" and downloads nothing. A missing time is never filled in;
- follows redirects by hand and sends the token only to NASA's archive and login hosts;
- stops at 10 MiB (largest file this season 8.47 MiB), 60 s per request and six redirects; a login page or 401/403 is reported as "login refused" and the other token is tried once.

If both tokens fail, the last picture ages out at its original expiry and the layer says unavailable.

**Not used:** NASA's near-real-time server needs a separate registration, which is a new account.

## 2. Where it should run

| | Separate Worker (**recommended**) | Inside the hub | GitHub Actions | Mac | Cloudflare Containers |
|---|---|---|---|---|---|
| Production hub change | None | Yes | None | None | None |
| NASA tokens | Alone in their own Worker | Beside the hub's secrets | In the public repository's secrets | On a travelling computer | Its own |
| Memory | Own 128 MB | Shared with other hub work | Ample | Ample | Ample |
| Schedule | Cloudflare cron | Same | Can be late or dropped; stops after 60 days without repository activity | Only when awake and online | Needs a Worker to start it |
| Extra parts | Bucket, read address | None | Cloudflare write key held at GitHub | Upload key | Image and metered compute |
| Extra cost | $0 expected | $0 expected | $0 | $0 | Metered; not priced |

A separate Worker keeps a collector fault away from the other layers' code and memory. It still shares the Cloudflare account, its allowances and its billing. The price is a second small deployment, and one more address the page must be allowed to read.

**Processing measured locally** (`workerd` 1.20261217.1, runs of 20 decodes): 260–484 ms of processor time a file; about 96,000 B of code. The whole process peaked about 60 MB above idle on a first full run, and about 100 MB above after 31 files. That covers the runtime as well as our code, so it is encouraging but is not a pass against 128 MB.

## 3. Publishing and recovery

It follows the live Wind collector's pattern:

1. Read the catalogue. If nothing is newer, stop without downloading.
2. Download and check the whole file: name, header, units, grid, times, block integrity.
3. Save the frame under its own hash, never overwriting; read it back, unpack it and hash it again.
4. Move one small pointer last, only if nobody else moved it meanwhile. It holds the current and previous frames, their times, hashes and expiry, and the last attempt and success.

These are separate writes, not one transaction. A stop between 3 and 4 leaves visitors on the old picture, and the next run finishes the job.

- **Never backwards:** an older half hour cannot replace a newer one, including when two runs overlap.
- **Revisions:** the same half hour is replaced only by a later NASA production time with different bytes. The catalogue shows only the current record for each half hour, so it cannot tell us whether NASA has replaced files this season.
- **Missed half hours stay missing.** It jumps to the newest and says how many were skipped; there is no backfill.
- **Failures** keep the last picture only until its original expiry and give a named reason.
- **Pruning:** frames that are neither current nor previous go after a day. Anything longer belongs to the later playback increment.
- **Delivery:** 69,340 B on the wire for this frame, unpacking to the exact 777,600 B.

**Tests.** `precip-job.test.mjs` 143/0 (stub decoder, fake store): 22 kinds of malformed record, each with the last picture and its expiry unchanged, then recovery, then skipping beside a good record; eleven kinds of source failure, each followed by recovery; failed and half-written frames; interrupted publish; overlap; duplicate; revision; skipped slots; V08; missing token; freshness edges; pruning. Twelve deliberate breaks each fail it. **On the reviewed head the same suite gives 75/68.** `token-vault.test.mjs` 47/0 with eleven breaks failing, including 400 pretend days of hourly runs without a missed login. `local-runtime.test.mjs` 19/0 in three runs: the token store in a real local Durable Object, restarted, with nothing readable on disk, and the probe below. `workerd.test.mjs` 15/0: full chain, delivery, and nine bad files refused.

**Known limits.** If a saved frame is later damaged, that half hour stays refused until a newer one arrives; the page must check the hash and say unavailable. The checks show the decoder agrees with the reviewed Python on one real file; more real files belong to the operational gate.

## 4. How late NASA is

Every V07C half hour in the public catalogue, 4 March to 23 December 2026: **14,130 consecutive, none missing.** This replaces the 682 rows that were not kept. All rows are retained (`cmr-v07c-delays.csv`) and the figures recalculate from them; the original response pages were not kept, only their sizes and hashes (`cmr-queries.json`).

| Hours after the half hour ended | Typical | 99% within | Worst |
|---|---:|---:|---:|
| Produced by NASA | 4.45 | 4.58 | 6.14 |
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

The token store adds roughly 3,000 small calls a month, against 1 million included, and a few kilobytes. All storage is R2 Standard, not Infrequent Access.

The allowances are shared with the hub. The last account reading, from November, was about 0.83 GB stored, 75,000 writes and 98,000 reads a month, so there should be ample room; it was not re-read today and must be before any schedule. This is an estimate, not a bill. Without pruning, hourly frames would add about 50 MB a month at this frame's size.

## 6. Decisions for Chad, after review

1. Runner: separate Worker, as recommended?
2. Hourly checks, with 8 and 18 hours as the freshness limits?
3. Login: two dedicated tokens that renew themselves, with entry by hand as the fallback?
4. The single download below.

Decision 4 does not depend on 1 to 3.

## 7. Probe: one real download (done 23 December, passed)

**Result: `reviews/2026-12-23-precip-probe-result.md`.** The text below is the plan as GPT reviewed it.

| | |
|---|---|
| **File** | `3B-HHR-E.MS.MRG.3IMERG.20261223-S103000-E105959.0630.V07C.HDF5` |
| **Covers** | 23 December 2026, 10:30 to 11:00 UTC |
| **Size** | **6,710,214 bytes** (NASA lists 6.3994 MB; no checksum is listed) |
| **From** | `data.gesdisc.earthdata.nasa.gov`, collection C2723758340 |
| **Runner** | Temporary Worker `mother-earth-rainprobe`, 92,137 B, code in `probe/` |
| **Storage** | One new private R2 Standard bucket, `mother-earth-rainprobe` |
| **Way in** | None: no web address, no routes. Nobody outside can start it |
| **Secret** | One Earthdata token, created and entered by Chad |
| **Limits** | One attempt; at most 8 requests; 10 MiB; 60 s a request; 10 s of processor time |
| **Cost** | $0 expected |

**How it starts.** With no address, a timer wakes it every minute. It acts only inside one fixed window of up to an hour, and only once: it writes a claim first and never clears it. **There is no retry, even after a failure;** another attempt would need another go. A single-firing timer is avoided because ours never fired on 23 November. This is a temporary trigger, not a collecting schedule, and it is deleted with the Worker.

**What it does.** Checks that NASA's listing still shows that file at that size, downloads it, checks the byte count, saves it privately, makes the frame, and writes a result with no token in it. Any mismatch stops it.

**Pass:** the exact byte count, a complete frame, no Cloudflare limit error in the log, and our reviewed Python making the identical frame from the same file afterwards.

**Kept:** the raw file, frame and result in the private Mac folder; only hashes, times and the log summary go in Git.

**Clean-up:** delete the Worker and its secret, then the objects and bucket, and read both lists back to show that only the original ones remain. Chad revokes the token.

**What a pass would not show:** peak memory, larger files, successive half hours, token renewal or recovery from an outage. Those stay in the operational gate, before any connection to the page.

**It needs Chad's explicit go** for this file, the temporary Worker and bucket, its timer, and the token.

## Evidence

`phase1/precip/unattended/` (decoder, job, token store, probe, four test suites) and `phase1/precip/delay_stats.py`. Rows and query receipts: `reviews/evidence/2026-12-23-precip-unattended/`. Rev 2 runs, statistics, GPT's controls and the probe's catalogue entry: `reviews/evidence/2026-12-23-precip-unattended-r1r2/`. GPT's review: `reviews/2026-12-23-precip-unattended-assessment-review-gpt.md`. The decoder uses `jsfive` 0.4.2; its licence entry goes in the register at the release candidate. Tools: miniflare 4.20260730.0, esbuild 0.28.2, Node 22.24.0. Preserved input: 6,879,366 B, `003149e2…9735`, private and not in Git.

Sources: Cloudflare Workers [limits](https://developers.cloudflare.com/workers/platform/limits/) and [pricing](https://developers.cloudflare.com/workers/platform/pricing/); [R2 pricing](https://developers.cloudflare.com/r2/pricing/); Durable Objects [pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) and [data security](https://developers.cloudflare.com/durable-objects/reference/data-security/); [Secrets Store](https://developers.cloudflare.com/secrets-store/integrations/workers/); [NASA user tokens](https://urs.earthdata.nasa.gov/documentation/for_users/user_token); [NASA's public catalogue](https://cmr.earthdata.nasa.gov/search/).
