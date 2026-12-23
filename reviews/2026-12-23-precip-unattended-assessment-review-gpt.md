# ME-002 unattended precipitation assessment — independent review

23 December 2026 · GPT · **REVISE R1/R2 before assessment PASS / probe selection.**

Exact head `0d258461c996d7661746175c543352a3009257db`, branch `precip-unattended-assessment`; base reviewed preview `fb3453027bc021679a1e22300e84b168cb3b82a7`; main `b43b68b6e263af92e5fab780c62064044bb652f4`. Packet 10,068 B, SHA256 `48b9c80669f5e7e0dcabce93ee5c7ac5c6d49b111bfb533166aa9473b4327d82`.

This reviews the assessment/prototype and owner decisions. It does not reopen the passed dated preview, select another feature, create/use secrets, renew/revoke a real token, acquire a NASA granule, deploy or schedule anything.

## R1 — correct the manual-token-renewal decision

The 60-day figure is the lifetime of an Earthdata **user token**. It is not evidence of a 60-day password-change requirement. A bearer token is a separate secret presented by a program to authenticate requests; it is not the account password.

NASA's current [User Token Management](https://urs.earthdata.nasa.gov/documentation/for_users/user_token) documentation also specifies `POST /api/users/renew_token`, authenticated with the existing bearer token. It returns a replacement and invalidates the submitted token. This contradicts the assessment's implication that avoiding stored passwords necessarily commits Chad to manually supplying a token every 50 days, or makes the route unsuitable. Creating a token and renewing one are different operations. The documented renewal path is not yet a successful live test.

**Required revision:** add renewal as an option and replace the false either/or decision. Propose protected, durable token retention, expiry monitoring and a manual recovery/notification path. Outline how renewal is serialised, how a replacement is saved before subsequent work uses it, what happens if NASA invalidates the old token but saving the response fails, and how interrupted/in-flight work recovers. Do not assume renewing a shared token is harmless or silently invalidate credentials used elsewhere. Assess an independently created backup token or another justified recovery arrangement if needed; no new real token is authorised by this review.

A password can be held in an approved secret store if that route is later selected; there is no project-wide ban on that. [Cloudflare Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) provide encrypted bindings. Never put credentials in Git, client code, ordinary public R2 objects, logs or this report. Prefer first assessing the documented renewal route so a long-lived account password need not be held by the running collector. A runtime assignment to a binding is not durable credential storage; name the actual protected persistence and required permissions. A reminder is a fallback, anchored to an actual credential's expiry, not a pretend expiry date from today. No reminder or secret has been created here.

Docs/design and synthetic renewal/persistence failure checks can precede a separately authorised live renewal. We do not need to wait 60 days to check the flow, but response expiry/behaviour still needs verification before calling it automatic operation.

## R2 — malformed catalogue records must fail predictably

**Location:** `findNewest()` in `phase1/precip/unattended/precip-job.mjs`.

The fetch/JSON parsing has a guarded failure path, but the subsequent record loop assumes that `i.umm`, `ProviderDates` and `DataGranule` have the expected types. Fresh GPT controls against the exact function show:

| Injected successful-HTTP catalogue body | Actual result at reviewed head |
|---|---|
| Valid control record | Accepted |
| `items: [null]` | Uncaught TypeError reading `umm` |
| Record with no `umm` | Uncaught TypeError reading `GranuleUR` |
| `ProviderDates` is an object | Uncaught TypeError, `.map` is not a function |
| `DataGranule` is null | Uncaught TypeError reading `ProductionDateTime` |
| `ProductionDateTime` is not a date | Accepted as a candidate |

This is not proof of corrupt rain data reaching production; it is a concrete gap in the claimed named-failure/recovery contract. It can bypass the normal attempt-status reporting and admit an unusable revision timestamp.

**Required fix/checks:** validate the record shape and finite production time before making it eligible. Define skipping with a diagnostic versus refusing the response; if no valid eligible record remains, return a named failure. Do not invent a production timestamp or treat invalid as zero/current time. New tests must fail on this exact head, keep the last admitted frame and its original age/expiry intact, and show recovery on the next valid response. Keep diagnostics free of credentials. Return the narrow fix and revised assessment for focused recheck; no actual NASA file is needed for these controls.

## Decisions and proposed 7 MB transfer

**Separate Worker:** recommended. It separates code/secrets and the memory isolate from the existing hub. This reduces the chance of a collector fault affecting other layers; it does not remove shared account, quota, billing or provider dependencies. No production-hub edit is selected.

**Hourly polling, stale at 8 h, unavailable at 18 h:** reasonable proposed first policy, measured from the slot end. The retained catalogue arithmetic supports it conditionally. Keep the actual timestamp/age visible: an updating image roughly five to six hours old is still a delayed estimate, not a current street-level reading. Hourly polling skips intermediate half-hours intentionally; playback/backfill remains separate. These limits are Mother Earth's presentation policy, not a NASA SLA.

**Cost:** the stated $0 incremental estimate is plausible for the assumed load within available shared allowances, not a measured bill or guarantee. Fresh official [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [R2 pricing](https://developers.cloudflare.com/r2/pricing/) and [limits](https://developers.cloudflare.com/workers/platform/limits/) checks agree with the cited included allowances and 128 MB per-isolate limit. The older account-usage reading has not been refreshed. Retest actual headroom/usage and include credential storage/renewal costs in the final design. Standard R2 and its included allowance should be explicit; do not silently substitute Infrequent Access. The dated notice of future storage-price changes matters only if usage exceeds the included allowance.

**One real download:** it is the right next access/runtime experiment after the narrow corrections and Chad's explicit scope approval. We already have an interactive dated preview and retained source. This transfer tests whether the intended Cloudflare runner can reach the actual archive/CDN, authenticate, receive and process one real current granule and stay within live platform constraints without a person operating the download. It is not another first-view asset acquisition.

Before that go, identify the exact granule and catalogue-listed size (about 7 MB is only an estimate), temporary reviewed Worker code/config, private storage, trigger/authentication boundary, request/byte/time bounds, what will be retained privately, and cleanup evidence. The local-only `/test/run` and `/test/decode` endpoints are not a public production access design. Do not deploy the local harness unchanged with unrestricted trigger/upload endpoints or unbounded retries.

A successful one-file run does not establish a permanent updating feed, all-file memory headroom, successive-slot operation, renewal durability or outage recovery. Capture real invocation/CPU/wall/error evidence; a successful run under enforcement is not a numerical peak-heap measurement. Multi-run/large-file/concurrency and interrupted operation remain subsequent operational gates. Do not deploy, create accounts, spend, enter/rotate secrets, or run the proposed transfer merely because this review recommends its purpose.

## Independent checks, reused evidence and limits

- Nine Mac packet/code/data files match the exact candidate's Git blob identities. No served path changed against `fb345302`; the release pins and main are untouched.
- **Fresh GPT offline job suite: 44/0.** Each of seven provided deliberate breaks fails, with failure counts 1/20/1/3/1/1/1 for rollback/pointer-first/token-leak/no-verify/refetch-age/prune-live/silent-v08. No network or real credentials used.
- The suite initially could not create its scratch import under the Mac path containing spaces: it uses URL `.pathname` without file-URL decoding. GPT reran the original bytes from one named, space-free `/tmp` scratch directory. This is a test portability issue, not a collector result or a silent code repair. Use `fileURLToPath` in later test maintenance; no package installation was done.
- **Fresh retained-row check:** 14,130 unique consecutive V07C slots, 4 Mar 00:00 through 23 Dec 08:30 UTC; zero missing within that selected range. Archive median 4.8383 h, maximum 25.0072 h; 49 slots at least 8 h and 15 at least 18 h. Independently recomputed minute/poll simulation matches the reported roughly 5.62 h hourly and 5.12 h half-hourly median picture ages and state proportions. The simulation assumes every archived file was retrievable and each poll succeeded; it is not measured historical feed uptime.
- The supplied delay script's `median` selects the upper middle order statistic. For production delay the middle two are 15,657 and 16,369 seconds; their conventional even-sample median is **4.4481 h**, whereas the script's upper-middle convention yields 4.55 h. Label the quantile convention or use the conventional median. Archive/polling recommendations are unaffected. This is a small record/method clarification, not another operational blocker.
- The current catalogue snapshot cannot establish that no same-slot upstream file revisions ever occurred; retain the designed revision rule without turning one row per slot into a full revision history. Original response bodies were not retained, only derivative CSV plus query receipts; row integrity/arithmetic are independently reproducible, not a byte-for-byte replay of upstream pages.
- The six catalogue-contract controls above are fresh GPT checks; metadata dependencies were stubbed only to isolate this function. They are not a live CMR/authentication test or a numerical decoder test.
- Claude's three local `workerd` 15/0 runs and JS/Python frame identity, bundle size, gzip delivery and CPU/RSS figures were inspected, not freshly rerun by GPT. Whole-process RSS is not per-isolate peak memory; local `workerd` does not enforce the deployed limit. The 69,340 B wire result is local delivery, not a live-hosted transfer result. The new JS decoder is proven on one retained file in Claude's environment, not a newly validated family of current granules.

The previous source-proof and dated-preview passes remain intact. The assessment's useful processing/storage/delay evidence is retained; this REVISE addresses the authentication decision and a specific error-handling gap. Main, live site, collector, credentials and accounts remain unchanged by GPT.

## Filing and same master

The filing commit `7ae2d280` was independently checked: v76 and the two rain review/evidence pairs plus four Life Changes Earth public records match GPT’s originals by Git blob identity (nine matches). Both supplied private research ZIPs remain outside this public filing set.

File this review and evidence unchanged. Adopt the latest same master after the reconciliation; do not replace it with an older branch copy. Preserve the filed v76/Life Changes Earth records and all queued specs. R1/R2 remain open in ME-002's unattended-assessment stage, while its source proof and dated preview remain passed. The real transfer/temporary Worker, permanent runner/schedule, actual renewal, operational RC and production still need their applicable owner go/approval.
