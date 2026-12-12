# SIGNALS C5 assessment rev 2 — focused GPT recheck

12 December 2026 (SAST). **Verdict: REVISE, narrowly on one remaining R5 recovery instruction. R1–R4 are closed at assessment level.** MBAR, the scientific direction and the revised planning budgets remain supported. No acquisition or build is authorized by this review.

## Exact identity and scope

- Reviewed head: `f540d28e161a63cd722271f0a8ff6b941074059d`, branch `signals-c5-assessment`.
- Remote main remains `9cb17b1bd8ba563cc15d6936be70e4741d397068`.
- Assessment rev 2: 48,852 B, sha256 `36a656a5e238ddb5b356561c6a8cd303a0c2a039e8171463dc3969e1ede5e3dc`; Mac copy equals Git byte for byte.
- The five original evidence files pass their hashes, equal their rev 1 packet copies and are unchanged in Git since `963b762c`.
- GPT's rev 1 report (10,943 B, sha256 `014213fbbb904ebaaef46a771c8b9e1229f57387f52e831565e7c5ece7204993`) and evidence ZIP (35,978 B, sha256 `02e5adfd43eafd2ce09c584169547bd513ce3007977313f0fd05dadf690d9ab6`) are filed byte-identically to my originals.
- Changes since rev 1 are the assessment, plan, checklist, STATUS and those two filed review files. No served code or assets changed.

## R1–R5 results

| Finding | Result | Basis |
|---|---|---|
| R1 — SUR data contract | CLOSED for assessment | Independent pinned SUR-envelope fetch; no parent-state bridge; four-file normal load budget ≤78,800 B; button estimate corrected; parent module and six derivatives preserved; independence scenarios specified. |
| R2 — bounded attempt | CLOSED for assessment | One absolute 20-second deadline through reveal, whole-attempt retry within it, atomic reveal, cancellation and late-result controls. Actual implementation remains for preview review. |
| R3 — processing and timing | CLOSED for assessment | Explicit False/False response flags match SUR builder; native-grid half-open padded interval and crop specified; real t₀ per station; one-second interval readout; STA/LTA parameters and an explicit association rule. |
| R4 — metric precision | CLOSED | Rounded compatibility replaces exact-match/service-validation claim. Assumed-word ratios no longer establish actual headroom; clipping remains conditional on acquired bytes. |
| R5 — acquisition | PARTLY CLOSED | Correct Chrome route, streaming acceptance ceiling, named requests, separate go/Keep clicks, independent hashes, quota stop rules and durable checkpoints added. Missing-receipt inference below remains unsafe. |

The ±10-second association window is a declared project heuristic, not a calibrated confidence interval or clock tolerance. Its use as a records-only consistency screen, with an inconclusive result permitted, is acceptable.

## Remaining R5 correction — write ahead; missing means unknown

**Location:** §5 procedure steps 3–5, specifically “A missing receipt means the request was never sent.”

That conclusion does not follow. The receipt lives in `window.__c5receipts`, while the durable Mac checkpoint is written after the request. A page reload, tab replacement or browser-context loss can remove the in-page receipt after the server has already received the request. Reissuing on that basis can repeat a download: precisely the recovery failure this procedure is meant to prevent. The ordering of `started` versus the actual `fetch()` must also be explicit.

Replace that recovery instruction and clarify ordering along these lines:

> Before each fetch, write a durable Mac checkpoint naming the request number, URL, ceiling, timestamp and state “prepared; outcome not yet known”. Set the matching in-page receipt to “started” immediately before invoking fetch. Update the durable checkpoint after completion/refusal and verify the kept file before moving to the next request.
>
> After a tool timeout, inspect the original tab/receipt, Chrome download state, Mac files and durable checkpoint. A missing or lost receipt means **unknown outcome**, not “never sent”. Do not automatically reissue. If completion cannot be established, stop and report the uncertainty to Chad; any replacement request requires his explicit go and is recorded separately. Request #3 remains the only planned repeat.

This is a short procedure correction, not a request to redesign acquisition or revisit the station/access decisions. Return the amended paragraph and exact new head for a narrow closure check. No new science evidence, computations, broad tests or full reassessment are needed for it.

## Carry into implementation

The four-request/78,800-B payload budget describes a normal successful load. A permitted network retry creates extra traffic and must be recorded separately in fault tests; do not report retried traffic as literally four network requests. This clarification does not change the accepted component caps or add a blocking assessment finding.

The 01:18–01:24:30 interval in §2.4 is before predicted local P, not before the earthquake origin (01:17:34.342). Prefer “pre-arrival” when next editing that wording. This is a minor wording note, not a new assessment blocker.

## Decision and next step

D1–D6 and D9 remain supported. D8's revised four-file maximum and absolute deadline are supported as planning limits, to be measured and tested in preview. D7's three named request bodies remain supported after the short recovery correction:

1. Padded MBAR waveform: ≤1,048,576 B.
2. Full response XML: ≤200,000 B.
3. Intentional repeat of request 1: ≤1,048,576 B.

Total accepted-body ceiling: **2,297,152 B**, excluding wire overhead. Chad's separate acquisition go, with him at the Mac, is still required. First acquire and report the waveform/response checks; the website build is a later go. C1 and its public gates remain untouched.

## Evidence and limits

Fresh GPT work: direct reading of rev 2 against R1–R5, remote candidate/main identity, Mac/Git identity, original evidence identities, unchanged filed review identities, docs-only diff, and comparison of pinned processing/STA-LTA details to existing source. The missing-receipt scenario above is a logical failure scenario in the proposed procedure, not a claim that I triggered a new download.

Reused with attribution: rev 1 station/quality metadata, TauP predictions, source documentation readings and my prior geometry checks. No new waveform or response request, account use, email, build, UI suite, browser test, live verifier or production action was performed. Closing an assessment finding does not certify unbuilt code.
