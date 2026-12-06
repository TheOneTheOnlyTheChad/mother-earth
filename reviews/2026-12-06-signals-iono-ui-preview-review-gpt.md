# SIGNALS §9 ionosphere preview — independent GPT review

6 December 2026 · **Disabled route: PASS for preparation of the disabled RC. Enabled private preview: REVISE before activation** (R1 label targeting and R2 evidence wording). No production approval is issued here. The private-preview corrections do not need to hold up an RC that excludes the feature and its pending payload.

## Identity and scope

- Code/tests: **`b0b9af5b61bf64671aa1de6ab22ccdbfcf691802`**.
- Records: **`38ee80eaa9599d878e6f494fc76b3cb747f25645`**.
- Base: `d877630980a12d7d360ae900706cb41b751bec7b`.
- Independently read GitHub's comparison API: records head is nine commits ahead of the base, with 25 changed paths. The implementation additions are generic tooling, skeletons, tests and the synthetic fixture. There is no root module, root HTML/JS/CSS change or new real-image asset in that changed-file inventory. Twelve relevant local code/fixture/record files match their GitHub blob identities.
- Read the preview record, builder, module/loader/section templates, both test suites, private payload, enabled files and supplied screenshots. The private packet's **12/12** checksum entries match. No provider image, list, private payload JSON or private screenshot is included in the companion public-fileable evidence ZIP.

## Independent verification and its limits

- **154/154 local manifest paths** match the in-force 12B manifest by length and SHA-256. This is an offline check of the Mac mirror, not a live check.
- Rebuilt the enabled private export from the 154-path baseline plus the generic builder/templates and retained private payload. Its four changed files are **4/4 byte-identical** to the private packet: Signals, Sources, module and WebP. This is a reconstruction from a pinned baseline subset, not a fresh complete Git archive.
- Independently confirmed the byte sums: module **5,822 B** + image **19,256 B** = **25,078 B** on first Open, under **26,000 B**. Signals growth **11,508 B**, under **14,000 B**; Sources growth **2,394 B**. WebP pixel identity still rests on Claude's encoding check; this reviewer did not independently decode WebP pixels.
- **11/11 independent Node VM/minimal-DOM probes pass**: no eager fetch; positive Open; leave/reset/revoke; tampered bytes; oversized response; network retry and success; absolute prereveal deadline; leaving during hashing; leaving during decoding; wrong dimensions. These use the generated synthetic module and synthetic bytes. They are logic probes, not native decoding, SRI/browser enforcement, layout, real page-cache or device tests.
- Reviewed Claude's frozen logs: synthetic **34/34**, private **34/34**, disabled **8/8**, all **11 mutations detected**. Two mutation summaries show their intended failing assertion followed by a stack tail rather than a completed suite total; count them as detected, not uniformly clean completed runs. Their results remain attributed to Claude.
- Did not rerun shared/Animals packs, install Playwright, perform a live smoke or investigate the five hub observations. The mirror is not a Git checkout; Claude's Chromium suites require one. The supplied screenshots are reviewed evidence, not screenshots taken by GPT in an independently operated preview browser.

## Answers to the four review questions

### 1. Five labels: wording mostly sound; placement needs revision (R1)

The screenshot and payload show the badges floating off their named features without leader lines. In particular:

- **1** is near an apparent height around 180 km, while its text identifies the E echoes near 100 km.
- **2** is above the ordinary F trace, with no connector identifying the intended dots.
- **3** sits beyond the visible extraordinary trace's high-frequency end.
- **4** is above the approximately double-delay trace.
- **5** is below the calculated black profile it names.

Avoiding overlap with the dots is reasonable, but a nearby unconnected badge is not an unambiguous scientific annotation. **Move badges onto carefully selected features or, preferably, add leader lines with endpoint dots on the actual trace/profile pixels.** Preserve readability and the switch-off control. Do not point at the unidentified arc or assign an algorithm to the dashed curve.

Check target positions against the real source and then verify the rendered endpoints/geometry. The present `mark-moved` test proves only that rendered coordinates equal the payload: it cannot prove the payload coordinates identify the correct physical feature. Add a focused endpoint/placement check tied to approved anchors and an updated screenshot; no broad new mutation pack is needed.

For the repeated-trip label, keep **“about twice the delay, consistent with a repeated trip.”** The supporting measurement is a comparison of median marker positions in matched 0.5 MHz bins. Avoid implying exact frequency-by-frequency sounding values or a unique propagation diagnosis.

### 2. Kind tags: acceptable for the selected table

The observed-trace/autoscaled, predicted, derived, profile-model-parameter and confidence-code distinctions are suitable. The static caption must make clear that all quoted trace characteristics were identified by ARTIST rather than independently read or manually verified by Mother Earth. Preserve the profile-adjustment qualification on foF2. The B0/B1 row can more plainly say **“model/profile parameter estimates”** in explanation while retaining its schema tag. The C-level is a band, not an image-specific accuracy or exact confidence score.

There is no need to expand the table or add more source acquisition. The recorded RMI index/title-page discrepancy is now disclosed instead of silently choosing one reference. Before activation keep the specific page/table citation beside the detailed definitions in Sources.

### 3. Text: two corrections before activation (R2), plus one small tidy

The private caption says **“not checked by a person”** and the about-list says **“no person checked this ionogram.”** The evidence is an ARTIST label and no recorded manual scaler. That establishes **“autoscaled; no manual scaling recorded”**, not proof that no person ever examined it. Use the bounded wording consistently in the caption, description, about-list, credits and Sources.

The explanation also says **“above the peak no echo returns, so anything there comes from a model.”** Restrict this to the displayed electron-density profile: **the topside profile is not directly recovered by vertical sounding from below; any continuation above the peak is modelled.** Do not imply all material, structure or possible echoes above that altitude are absent or modelled. Keep the specific dashed curve unidentified unless confirmed.

Small tidy: the image does print MHz and km on its bottom MUF/distance rows. Replace the broad caption **“The image prints no units”** with **“Units for the main plot and quoted left-hand values are supplied here.”** This keeps the useful clarification without claiming the whole rendering lacks units.

The historical/one-station wording, virtual-height explanation, mode-specific cutoff, planetary Kp qualification and cautious treatment of unidentified echoes otherwise remain within the assessment evidence. Pending credit text is appropriate in the private packet and must not be mistaken for settled redistribution permission.

### 4. Disabled-export proof: sufficient to prepare the disabled RC

The separation works for this candidate: the private export contains the pending payload; the public candidate adds generic tooling and synthetic tests while the 154 existing manifest paths remain unchanged. The disabled browser test has positive controls for the DOM, requests and file checker. **Proceed with the disabled RC without waiting for GIRO/SANSA's reply or for completion of R1/R2 in the private payload.**

For the actual frozen RC, keep three checks together:

1. The complete tracked/exported file inventory contains no pending provider image/list/content payload, including in newly added archives. The current hash/name scans are useful but do not alone establish absence of every possible re-encoding or archive member.
2. The 154-path manifest remains unchanged/equal, and the disabled behavioral checks still demonstrate no feature UI, module/image requests or provider calls.
3. The release record says **tooling prepared; ionosphere feature disabled and unpublished**. Do not describe the real-image experience as live.

“Outside the manifest scope” does not mean a file in the public repository is private or necessarily unserved by Pages. That is fine for the generic source and synthetic fixtures; it is why the actual pending assets must remain off the public tree altogether. Existing assessment/review records already contain factual values and descriptions; do not claim the whole branch contains no image-specific facts. The feature payload itself remains private.

Chad's own exact-candidate Approve line remains necessary before merging/publishing the disabled candidate. A later enabling candidate must incorporate any permission scope, final credit wording, the private-preview fixes, affected validation and its own reviewed manifest/approval.

## Holiday waiting and next work

There is no reason for the pending correspondence to hold up the disabled release or the next selected piece. Preserve the local payload, source pins, packet and correspondence record. It may remain disabled into next year if the answer takes that long; no reply deadline or follow-up is assumed. Silence is not recorded as permission. Do not send another message without Chad's instruction.

Once the disabled release is reviewed, approved and closed out, return to Chad for the next bounded programme choice. §11, §12A, §12B G8 and hub troubleshooting do not become selected by this review.

## Relay for Chad to send Claude

> GPT review: **PASS for disabled RC preparation; REVISE the private enabled preview before activation.** Prepare the disabled RC now; R1/R2 need not block it because that feature/payload is excluded.
>
> R1: the five badges are offset from their targets without connectors. Add leader lines/endpoints or move them onto approved feature anchors, keeping the source image unchanged. The coordinate-equality test needs a real-feature placement check and a fresh screenshot.
>
> R2: replace assertions that no person checked it with “autoscaled; no manual scaling recorded.” Bound the topside explanation to the inferred electron-density profile; tidy the broad “image prints no units” caption. Table kind tags are acceptable; keep the autoscaling and foF2-adjustment caveats.
>
> At the frozen disabled RC verify the complete export/added archives exclude pending payload, retain the unchanged 154-path manifest and disabled behavior checks, and report “tooling prepared, feature disabled and unpublished.” No production action until my own exact-candidate Approve line. Keep the local preview ready through the holiday wait; no automatic follow-up. After close-out we can select the next piece.

## Reviewer evidence handling

Original: `/Users/chadobie/Documents/ChatGPT/Mother Earth/SIGNALS-IONOSPHERE-UI-PREVIEW-REVIEW-2026-12-06.md`.

The companion ZIP contains only generic/synthetic inputs, reviewer logic fixtures, hashes/custody results and this report. It excludes real GIRO imagery, private payload JSON, enabled real-image files and private screenshots. Retain the private source packet in its existing Mac location; do not attach it to the public review filing.
