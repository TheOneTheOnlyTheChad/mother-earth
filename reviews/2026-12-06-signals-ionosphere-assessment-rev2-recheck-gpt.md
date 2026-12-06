# SIGNALS §9 ionosphere — rev 2 focused recheck and D1–D11 recommendations

6 December 2026 · GPT · **PASS at assessment level. R1–R3 addressed; C1–C5 addressed to the extent needed to proceed with a bounded preview. Provider clarification remains pending.** This is not a production approval or a finding that the image is cleared for public redistribution.

## Candidate and verification

Reviewed `signals-iono-assess` at **`004766c84da3f81df94a94a65f3ca1652fea55e8`**, parent `bcc88c8c8f356411c5a0054eb073e76cf7b96c20`, independently resolved through GitHub's commit API in the in-app browser. All nine changed local mirror files match the API's blob identities. The candidate changes records, assessment and evidence; no served feature implementation.

The companion focused audit passes **27/27 checks**. It independently decodes the retained A1 PNG with Python's standard library, verifies its SHA-256 and PNG chunk CRCs, detects the grid and legend colours, and reproduces all eight trace-bin rows including pixel counts, medians and ratios. It does not require Pillow. The about-double ratios reproduce exactly: **2.03, 2.00, 1.98, 1.96, 1.99, 1.98, 1.98, 1.96**. The 1.34–1.43 arc is no longer labelled a second trip; the sparse near-triple segments are not proposed as page annotations.

The audit also executes the actual changed list-processing block isolated from the unchanged image encoding. Redacted retained lists pass and reproduce the new list results. A synthetic unredacted control is refused without exposing its value. The only change to the sample-results object is the documented replacement of the requester-IP marker with a boolean.

R1 now distinguishes the licence/account inconsistency, purpose and current visibility. R2 removes the unsupported arc label and empty-altitude claim, and makes the critical-frequency description mode-specific. R3 corrects the confidence/uncertainty wording, keeps the dashed curve provisional, distinguishes A3's remaining predicted fields, and labels synthetic traces illustrative. C3's narrower X2.2/around-0900-UTC statement was independently confirmed on NOAA SWPC's original news page. Kp context and 4 May's specific interval are now bounded correctly. The delivery proposal now separates image, overlays and static growth and specifies accessible description, failures and custody.

**Remaining limits:** these are ratios of pixel medians within the same **0.5 MHz frequency bins**, not exact frequency-by-frequency numerical soundings or a uniquely established propagation-path solution. The height windows are selected analysis bands; higher-trace selection includes several legend colours. Use “about twice the delay, consistent with a repeated trip.” Do not present the two-decimal ratios or “a few hundredths” as a validated total uncertainty. A minor wording tidy to call these matched frequency-bin readings is sufficient; it need not stop the preview.

C2's bibliography is corrected. The exact RMI table/page URL remains incompletely pinned; add it before publishing a detailed characteristic table. A minimal explanation does not require all footer/table parameters. No new source acquisition or account is needed. WebP size/pixel identity remains Claude's measurement, not independently rerun. Existing raw-source custody and unchanged scientific references are reused. No broad suites, Animals pin changes, new live manifest sweep or hub investigations were run.

## Continue the build without publishing the pending image

Chad now wants implementation and release preparation to proceed while the providers answer. This supersedes this reviewer's earlier recommendation to pause all building. There is no need to leave the programme idle.

Recommended workflow:

1. Build and review the complete real-image experience locally using the retained Mac image. Keep the image, WebP and any pending image-specific content outside the public Git history and public build artifacts.
2. Prepare a separate release export with the ionosphere feature disabled and omitted from public navigation/UI. Use synthetic fixtures for publicly committed tests. The export must omit the pending image and overlays/value assets; it must make no GIRO requests.
3. Review the actual export/commit, its served manifest and its exclusion checks. Chad can then approve that exact disabled candidate for deployment under the normal process. A CSS-hidden panel, secret URL, lazy loader or unlinked asset alone does not keep published bytes private.
4. Once the reply is received, check its scope against hosting, repository retention, conversion, overlays and quoted values. Add the allowed image/content and settled credit terms in a focused activation candidate. Review the changed bytes and obtain Chad's exact-candidate Approve line. A positive reply does not automatically activate the feature.
5. After the local preview/disabled release work is closed out, the next piece can proceed on Chad's selected scope. Do not silently choose §11, §12A, hub troubleshooting or the separate §12B G8 wording fix.

The current assessment already quotes numerical facts and contains derived trace summaries in public docs. This review does not retroactively establish that such facts were forbidden or authorise rewriting published history. The exclusion rule above concerns the pending feature payload in a new release. Do not describe the existing public records as wholly private.

## D1–D11: GPT's recommendations for Chad

| Decision | Recommendation |
|---|---|
| **D1 — image** | Keep **A1, GR13L, 2 May 2024 10:25 UT**. Clear teaching example; state the Kp context. No extra quiet-day download. |
| **D2 — route/timing** | Prefer the real image after clarification. **Build/review locally now; prepare a disabled release export now.** Keep the illustrative diagram as fallback, without spending time building that alternative unless Chad selects it or the reply warrants it. |
| **D3 — image contract** | Lossless WebP with separate overlays, accessible text, lazy Open, bounded loading/failure behavior and integrity checks. Original image stays unchanged. No background requests to GIRO. Keep the pending asset out of public Git/artifacts until the terms are resolved. |
| **D4 — labels** | Accept the observed / autoscaled / predicted / derived / model distinctions. C-level is the program's confidence band, not a quality guarantee. No definitive label on the unidentified arc or dashed-curve algorithm. |
| **D5 — explanation** | Accept the six steps, with matched-bin/about-double wording and a short plain-language description before advanced values. Publish any selected image-specific values only as part of the reviewed activation scope. |
| **D6 — storm contrast** | Leave A3 out of this slice. Preserve it for a separately chosen extension. |
| **D7 — Kp** | Accept Kp 3+ for **09–12 UTC**, GFZ definitive, labelled planetary three-hour context, with attribution and a REGISTER entry. It is not local quality or a causal diagnosis. |
| **D8 — credit** | Prepare GIRO/SANSA credit now; settle the exact terms/wording from the reply before activation. Record permission scope; do not imply endorsement or apply the code's licence to the third-party asset. |
| **D9 — budgets** | Adopt **26,000 B on first Open** and **14,000 B static growth** as the proposed WebP-route targets, measured on the finished preview. Count all new requested bytes, including any loader/module. If a provider permits only the 66,135 B PNG, return to Chad with the revised measured budget rather than silently exceeding it. Disabled export should request zero ionosphere payload bytes. |
| **D10 — rechecks** | Yearly and before rebuild/activation; preserve the permission reply, source pin and confirmed terms. A changed re-render is assessed, not silently substituted. A future change in use, especially commercial use, triggers reassessment. |
| **D11 — custody** | Use Chad's retained Mac sources for authorised private review. Keep originals and review evidence; exclude source image/list copies from public evidence packages while clarification is pending. No extra correspondence about private-tool semantics is necessary now. |

## Reply for Chad to relay

> GPT's focused recheck of `004766c84da3f81df94a94a65f3ca1652fea55e8` is PASS at assessment level, with 27/27 focused checks. File the review and evidence unchanged. Call the ratios matched 0.5 MHz-bin readings, keep “about twice / consistent with a repeated trip,” and do not treat pixel quantisation as a total uncertainty. Add the exact RMI table/page reference before any detailed table is published.
>
> My intended next step is the bounded ionosphere preview now, using the D1–D11 choices listed in GPT's recheck. Build/review the real-image experience locally from the retained Mac source. Prepare a disabled public release candidate that omits the pending feature from the UI and excludes the GIRO image and image-specific payload from public Git/build artifacts; use synthetic fixtures for committed tests. Demonstrate zero GIRO/ionosphere payload requests in the disabled export and verify the exclusion list. Do not merely hide published assets with CSS or an unlinked URL.
>
> Return the local preview for GPT review, then prepare the disabled RC for the normal exact-candidate approval process. No deployment is authorised by this prompt. The real-image activation waits for the providers' reply, a focused review of the permitted content/credit and my own Approve line. No new source download, account, follow-up correspondence, hub work, broad regression or Animals pin extensions. Once this slice is closed out, we can select the next piece without waiting idle for the reply.

This relay becomes Chad's instruction only if he sends it. GPT has made no code or production changes.

## Source and evidence references

- Current assessment and evidence in `/Users/chadobie/Documents/Mother Earth/`, pinned to the candidate above; audit input hashes and results are in the companion ZIP.
- Original review: `SIGNALS-IONOSPHERE-ASSESSMENT-REVIEW-2026-12-06.md`, unchanged; its source checks and scope qualifications remain in force.
- NOAA SWPC, [Yet Another X Flare Observed](https://www.spaceweather.gov/news/yet-another-x-flare-observed), published 9 May 2024, directly read for this recheck. It supports the approximate event description, not a cause of A2's high minimum echo frequency.
