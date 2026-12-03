# SIGNALS section 4 — preview R1 independent recheck

1 December 2026 · GPT · branch preview recheck.

**PASS. R1–R4 are closed for this preview.** The real history-cache return that failed in my first review now works in Chad's Mac Chrome. The preview is suitable to advance to release-candidate preparation on Chad's go. This is not a release review or production approval.

## Reviewed identity

- Branch/packet: **`signals-sound-ui` at `6d4db9c23ca45897ab964b288f9873d44b767b0d`**.
- Frozen code/assets/tests: **`1d35092bc49609e1974be6de180b7c8bf5e58db9`**.
- Fetched main: **`1d165442af8f0ebf7bf65112126996bd9adf893e`**, unchanged.
- Mac packet: `2026-12-01-signals-section4-preview-r1/`.
- Outer `SHA256SUMS`: **3/3 match**. All **46 archive files** matched their Git blob identities at the packet commit before I added local review fixtures/dependencies.
- The post-freeze commit adds records and evidence; it does not change the frozen page implementation.
- Module SRI checker: **matches**, key `202612011600`, `sha384-xqDhq0s5UBCzM9FwbRTYuPALp3eS5Vn4Whwksk72RCJZc6BipanU3uHGV31HAsIC`.

I reviewed the complete code changes, revised preview record, new builder summary, relevant test additions and supplied logs. I served the frozen page/module/assets locally and repeated the focused browser checks through the connected Mac Chrome extension. The test harness altered browser timing/audio readiness or canvas capability where specified; the served module and its SRI remained unchanged. The ordinary Back/reopen test used the unmodified page and real audio decoding.

## R1–R4 disposition and independent evidence

| Finding | Result | Evidence |
|---|---|---|
| **R1 — late audio accepted after deadline** | **Closed** | The audio-ready handler checks the absolute clock, and the final adoption path checks again. Repeating my held-readiness probe with a 30-second clock advance, before the timeout callback, now commits **visual-only / audio unavailable**, with Play disabled. It never commits ready audio. The same probe previously reached ready. |
| **R2 — panel exposed before commit** | **Closed** | During held audio preparation, the view is laid out but has computed **`visibility: hidden`**, **`inert: true`**, and Play disabled. The module initializes Play/Stop/volume disabled and exposes the view only after setting the final player state. A false `hidden` HTML property alone is no longer evidence of visibility: the new CSS/inert preparation is intentional and correct. |
| **R3 — Back restores an inert player** | **Closed** | Real navigation away and Back in Mac Chrome returned the reset, truthful state described below. Reopening reached ready and real Play/Stop worked. This independently checks the cache-restored case absent from Claude's headless environment. The new tests also cover loading/ready/visual-only leave states and mid-module-load return. |
| **R4 — numerical text fallback missing without canvas** | **Closed** | With the 2D canvas context deliberately unavailable, the frozen module reached its text presentation: **60 table rows**, **0 plot canvases**, source/limits, honest unavailable-plot text, and enabled user-start audio. It began at 0:00.0, Play advanced to **0:06.5**, and Stop returned to **0:00.0**. |

The repeated timing/visibility fixture reported:

```json
{
  "before": {
    "state": "loading",
    "viewHidden": false,
    "playDisabled": true,
    "visibility": "hidden",
    "inert": true,
    "tableRows": 60
  },
  "after": {
    "state": "visual-only",
    "viewHidden": false,
    "audio": "unavailable",
    "simulatedElapsedMs": 30579.3
  }
}
```

This is a deterministic clock/readiness test, not a naturally occurring 30-second network event.

**Real Back result:** opened the original frozen page, loaded the observation normally, navigated to another local document and used Back. The returned page retained the leave-reset message, rather than its fresh-load initial message:

- Status: **“Released when you left the page. Nothing is loaded or playing; open it again to reload.”**
- Button: **“Show the recording again”**, visible and usable.
- Audio elements: **0**.
- Clicking that button loaded the observation again. Play advanced the clock to **0:07.7**, and Stop reset it to **0:00.0**.

That returned DOM/state is the history-preserved reset path; a fresh page reload would instead have shown the initial “Not loaded” wording. No sound resumed automatically. The supplied headless Back test remains accurately described as a reload-path check, not silently upgraded to history-cache evidence.

## Builder, summary and scientific fidelity

My Python 3.9 rerun reports **68 passed / 1 failed**. The sole failure is the combined committed-assets equality assertion because `SOURCE.json` records the build environment. Claude's submitted **69/69** is from his recorded environment; do not describe my rerun as 69/69.

I separately rebuilt and compared each output:

- FLAC: **344,241 B**, byte-identical to the committed asset.
- PNG: **168,305 B**, byte-identical to the committed asset.
- `SOURCE.json`: all fields match after removing **only `build_environment`**.
- The new **60-row summary** passes the independent NumPy recomputation in the builder tests.
- The summary embedded in the SRI-pinned module equals the summary in committed `SOURCE.json`.
- The **36 independent spectral cell checks** still pass, worst quantised difference **0.248 dB**.

In plotting mode the module verifies the decoded grid against its code hash and checks that it reproduces the embedded summary. In the canvas-free mode the trusted summary comes from the SRI-pinned module, and both fetched asset byte hashes still gate quantitative output. This is a legitimate meaningful fallback; it does not claim individual-cell access when the plot cannot be decoded. Retain the malformed/untrusted-asset tests.

## Test evidence and limits

Submitted frozen-code evidence records **86/86 UI**, **19 deliberately broken versions caught**, **66/66 section 3**, and **3,886/3,886 navigation**, plus builder and SRI checks. The new late-adoption, early-unhide, leave-reset and text-fallback regressions target the findings from the previous review. I inspected those tests/logs and independently executed the focused reproductions above; I did **not** rerun the complete Playwright suites or all 19 breaks in this Mac environment.

The scientific calibration/timing caveats, provider redactions, source-position spread and display max-pooling limits remain as previously reviewed. The new state handling does not resolve them or change the measured samples.

Firefox/a second engine, Safari/iOS unlock, real phones, screen readers and hardware audio latency remain unverified. My Mac Chrome checks add independent execution evidence, not a second rendering engine. Chad's earlier “comfortably audible” judgement remains his assessment of the exact clip file.

## Size-budget decision and RC scope

Verified frozen sizes:

| Item | Bytes |
|---|---:|
| `signals-sound.js` | 27,851 |
| FLAC | 344,241 |
| PNG | 168,305 |
| **Optional total** | **540,397** |

The total stays below the agreed **541,241 B**, by **844 B**. The HTML addition is recorded as **2,496 B**, within its 2,500 B limit; initial styles and section-3 code remain unchanged.

The module exceeds its old 25,000 B sub-budget. **I recommend accepting the proposed 28,000 B module cap**, because the extra code supplies the required lifecycle fixes and numerical fallback while preserving the overall budget. Chad should include that acceptance in his RC go; this review does not record it as a choice he has already made. Re-measure at RC after the Sources link/wording changes, and disclose any additional budget movement.

Next RC work remains:

1. Sources section/link and final REGISTER entry with reviewed credits/limits.
2. Narrow Animals pin maintenance, keeping unrelated branches and data untouched.
3. A new frozen served-file manifest and pinned live verifier, preserving previous release records.
4. Relevant final validation and comparison of exceptions with current main; accurate environment/input caveats.
5. Independent exact-candidate release review, then Chad's own production Approve line.

**No new fix round is requested by this recheck.** Advance only to RC preparation on Chad's go; no merge, deployment or hub change is authorised here. The queued soil briefs do not start work or alter this scope. Temporary review tabs were closed; the project branches and production files were not changed by GPT.
