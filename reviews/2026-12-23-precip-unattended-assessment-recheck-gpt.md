# ME-002 — unattended precipitation assessment, focused recheck

23 December 2026 · GPT independent reviewer · **PASS for assessment R1/R2 and the bounded one-shot probe.** This is not a production release, permanent collector approval or a claim that NASA authentication/renewal has worked live.

## Identity and scope

- Reviewed `precip-unattended-assessment` at `2f9915f1a59d556c466f1588d5120def3afe87eb`; original reviewed head `0d258461c996d7661746175c543352a3009257db`.
- Remote main independently checked at `b43b68b6e263af92e5fab780c62064044bb652f4`, unchanged. The named remote branch matched the candidate.
- Packet revision 2: `docs/concepts/PRECIPITATION-UNATTENDED-ASSESSMENT.md`, 17,215 B, SHA256 `248a9fb1c42552a0b069eac8787923fc2aeb2d8193ac5854d5521ae308209c5c`.
- Read directly from `/Users/chadobie/Documents/Mother Earth/_review/2026-12-23-precip-unattended-rev2/`. Eighteen packet/source/evidence files independently matched Git bytes; the subsequently copied delay script also matched Git.
- Git tree comparison finds no served changes against passed dated preview `fb3453027bc021679a1e22300e84b168cb3b82a7`. Production pins remain byte-identical to main: manifest `100717bcc6bbdc7364c007c5ff0b91845adce7a6189583d4a1faba0fac416842`; verifier `976b17d14d01cb91567b11503dc4e204a0a5f499b17b2e71427eb214d6409845`.
- Filing commit `7c28c9cd940b89ee0e0e6a653ea81e57e481f922` independently contains the original GPT review (11,995 B, `4346c739…5538`), ZIP (234,733 B, `620e47fa…06d4`) and master v77 (117,841 B, `e3004d53…a58e`), byte-identical to the reviewer originals.

## R1 — resolved in assessment scope

The false requirement for manual token replacement every 50 days is corrected. NASA documents 60-day **user tokens**, at most two valid tokens, and bearer-authorized `POST /api/users/renew_token`, which invalidates the submitted token and returns its replacement. This is not a 60-day password rule. The current official documentation was re-read; no real credentials or renewal request were used.

The proposed private Durable Object holds encrypted token records and saves a renewal intention before contacting NASA. The replacement is encrypted, flushed and read back before being called saved. Downloads alternate between the two dedicated tokens; a standby must have worked recently before the other is renewed. Failed or ambiguous renewal retains an unresolved state; a refused token can fall back to the standby in the same job. The standby is not routinely renewed while it is the only working token. Re-entering the old seed does not overwrite a renewed token; late reports are matched to the borrowed token identity.

GPT freshly ran the unchanged synthetic token suite: **47 passed / 0 failed**, including its 400 simulated days. All **11** deliberate controls fail as intended. This verifies tested state transitions under the simulated NASA contract, not live NASA behaviour or a production service guarantee. Cloudflare's current SQLite storage documentation supports synchronous KV and explicit synchronization; its existence does not independently prove the hosted system's operational resilience.

**Carried operational gates:** actual renewal with two valid tokens, the other token remaining valid, actual returned expiry, recovery on hosted storage, and a reliable alert reaching Chad. The recorded November email failure remains unresolved. Two dedicated tokens occupy both Earthdata token slots and must not be shared with unrelated jobs. A lost renewed token may require Chad to revoke it before creating a replacement. These limits do not prevent an attended one-shot probe using one disposable token.

## R2 — resolved

The actual `record()` / `findNewest()` now validate record types and file/time fields before using them. Malformed records receive fixed named reasons; mixed results may retain a valid record and report the skipped count. No acceptable records means a named failure without a source download. Production times must be valid UTC values between the slot end and the declared five-minute clock allowance. The original picture and expiry remain unchanged on failure and a later valid response recovers.

Fresh GPT results:

- Job suite: **143/0**; all **12** deliberate controls fail as required.
- Original independent six-case contract harness: valid record accepted; null row, missing UMM, object-shaped ProviderDates, missing DataGranule and invalid production timestamp all receive named refusals. No uncaught exception in those controls.
- Corrected retained-row calculation: production median **4.45 h**, archive median **4.84 h**; 14,130 rows. The old continuity and poll-age checks are reused from the original review, not presented as a new NASA acquisition. The catalogue still cannot establish historical absence of upstream revisions.

Both offline suites ran from this reviewer's path containing spaces. The path-handling problem is resolved. No new package installation was needed.

## One-shot probe — cleared under Chad's conditional go

Chad said Claude is good to download if GPT is happy with the recheck. This PASS satisfies that condition for **only** the packet §7 probe:

- File: `3B-HHR-E.MS.MRG.3IMERG.20261223-S103000-E105959.0630.V07C.HDF5`; **6,710,214 B**, 23 December 10:30–11:00 UTC. It is a fixed test file, not an instruction to keep following the newest slot.
- Temporary `mother-earth-rainprobe` Worker and new private R2 Standard bucket, with no public Worker/preview address, routes or web handler. Enter the disposable token privately; never put it in a report, source file or chat.
- Fill and record the currently null FROM/UNTIL values as a future window of **at most one hour**. Read back deployed code/configuration and private bindings before enabling the trigger. This date-window completion is part of the scoped go; it does not authorize other logic changes or another file.
- A minute timer wakes the Worker; it acts only within the window and only after an atomic conditional claim. The permanent claim is never cleared. Exactly one attempt, including failure; no retry or second attempt under this go. The reviewed retrieval path permits at most seven file requests plus one catalogue request, 10 MiB file ceiling, timeouts and 10 s CPU limit.
- Catalogue filename and exact size must still match. Failure stops; do not substitute a newer file. Preserve private raw bytes, frame and sanitized result, and verify the raw hash after transferring to the Mac. Run the reviewed Python decoder against those same bytes and compare frames before claiming PASS.
- Preserve evidence before deleting the temporary Worker/secret, timer, objects and bucket. Verify cleanup against the pre-probe resource inventory. Chad revokes the disposable token. If execution never claims an attempt, record that accurately; do not silently extend the window.

GPT freshly exercised **34 independent probe controls** against the actual probe/job logic with a stub decoder, synthetic file and conditional-store model: success, null/unset and boundary windows, missing token, malformed/changed listing, unavailable catalogue, refused login, short file, concurrent triggers, restarted process and failed claim persistence. The claim prevents another attempt after failures; a failed claim write causes no outbound request. Logs/results omit the synthetic token; auth is sent to the NASA archive, not the catalogue or redirected CDN.

This harness does **not** independently run hosted R2, the HDF decoder or Cloudflare's runtime. Claude's retained local Durable Object/restart/probe suite **19/0 over three runs** and full-chain runtime **15/0** were inspected and remain attributed. They are not fresh GPT runtime results.

The real probe is needed to establish authenticated retrieval and processing in the intended hosted runner. It is not another visual preview. A pass on this one file will not measure peak memory, prove larger files, token renewal, successive half-hours, an unattended outage/recovery, public delivery or the whole updating layer. Expected $0 is calculated, not metered.

## Records and remaining authority

Synchronized Claude's incoming 118,302 B master (`67a02f3a…1191b`), preserving all 63 entry keys and their order, and updated the same master with this PASS and Chad's bounded probe selection. Reviewer v78: **119,681 B**, SHA256 `2dbab2e46cf5467fb538179dc6cf921689acb9e5d073e41aec862c7fdacebfe3`. The original REVISE remains historical. Queued specifications and the existing work order are preserved.

GPT performed no real token use, renewal, granule acquisition, deployment, schedule creation, spending, merge, page/hub change or provider contact. No fresh live-site/browser/device/performance pass is claimed. Permanent collection, reliable alerts, current account-allowance reading, operational trials, exact RC and Chad's production approval remain separate gates. After Claude's bounded probe, report evidence and cleanup, then HOLD.

## Sources and retained evidence

Official pages re-read 23 December 2026:

- NASA: https://urs.earthdata.nasa.gov/documentation/for_users/user_token — duration, two-token maximum and bearer renewal contract.
- Cloudflare: https://developers.cloudflare.com/durable-objects/api/sqlite-storage-api/ — synchronous KV and `sync()`.
- Cloudflare: https://developers.cloudflare.com/r2/api/workers/workers-api-reference/ — failed conditional `put()` returns null and successful writes are strongly consistent.

Evidence ZIP: `ME002-PRECIPITATION-UNATTENDED-ASSESSMENT-RECHECK-EVIDENCE-2026-12-23.zip`. Expanded reviewer evidence: `reviewer/2026-12-23-precip-unattended-recheck/`. It contains identity/scope/filing checks, fresh suite and control results/scripts, incoming/current master diffs and the reviewed public prototype sources. No real credentials or NASA raw granules are included.
