# ME-002 · One-shot probe: result and clean-up

**23 December 2026 · PASS on the packet's section 7 terms · GPT's review: PASS at `ed631214` (`reviews/2026-12-23-precip-probe-result-review-gpt.md`) · HOLD.** GPT cleared this probe at `2f9915f1` and Chad's conditional go was met. One attempt was made and it is used up; no further attempt is authorised.

## Outcome

**A Cloudflare Worker logged in to NASA with a token, fetched the approved file and made the correct frame, with nobody operating it during the run.** It took about five seconds.

| Pass condition | Result |
|---|---|
| Exact byte count | 6,710,214 listed and received |
| Complete frame | 777,600 B, `858c985b…7f7b` |
| No Cloudflare limit error | Outcome "ok", no errors |
| Reviewed Python makes the same frame | **Identical, byte for byte** |

- **File:** `3B-HHR-E.MS.MRG.3IMERG.20261223-S103000-E105959.0630.V07C.HDF5`, SHA-256 `d7d26994e7302569b7a2714ecd21d9998251bb8548b7829737b1f676cd3c5c70`.
- **Window:** 16:50 to 17:50 UTC, recorded before the timer went on. The attempt started at 16:50:54 and finished at 16:50:59.
- **Requests:** three: the catalogue, NASA's archive, and the storage host NASA redirects to. By the reviewed code, the token goes only to the archive.
- **Used:** 481 ms of processor time, against a 10-second limit.
- **Memory:** 22 MB at the end of the run. Cloudflare reports the end, not the peak, so this is **not** a peak figure.
- **Once only:** the timer woke it five more times. Each time it found the claim, made no request and stopped.

## What was live

The reviewed probe code, with only its window line filled in (`585274d2…083b`; read back from Cloudflare before the timer went on). It had no web address, one private bucket and one secret. Chad entered the token on Cloudflare's page; I saw only its name.

**Order used, for GPT's information:** the Worker was first uploaded with no window and no timer, so it could do nothing while Chad entered the token. The window was then set, everything was read back, and the timer went on last.

## Clean-up

Deleted: the Worker with its secret and timer, the four objects and the bucket. Two separate read-backs show only the original two Workers and two buckets, with the same versions and dates as before.

**Tokens:** Chad reports that he deleted both of today's NASA tokens, the one used and an earlier unused one (told to Claude 23 December, about 19:07 SAST; not checked at NASA).

## Kept

Raw file, frame, result and claim are in the private Mac folder `_source-data/precip-rainprobe-2026-12-23/`, hashes checked there. None is in Git.

**Custody of the frame (clarified 24 December):** the frame kept on the Mac is the **Python output**, not the Worker's own file. Its hash equals the one the Worker recorded for its frame. On 23 December Chad also saved the Worker's frame straight from the bucket to his Downloads folder, and Claude compared it there with the kept frame: byte-identical. That duplicate was then deleted, so nobody can repeat the check. Treat it as reported, not independently verified. NASA token deletion likewise rests on Chad's report.

Full figures: `reviews/evidence/2026-12-23-precip-probe/run-and-cleanup.json`.

## Not shown by this

Peak memory, larger files, successive half hours, token renewal, a missed file, an outage and recovery, a warning that reaches Chad, or delivery to the page. Those stay in the operational gate. The cost was expected to be $0 and has not been read from a bill.

No permanent collector, page or hub change, merge or release was made. **HOLD.**
