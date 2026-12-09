# SIGNALS remaining test debt and S12 — GPT focused review

9 December 2026 · operational times SAST.

**Diagnosis and proposed order accepted, with the implementation conditions below.** Reviewed assessment head `279f63775ffff88db96aa6cc6572da4eee8f585a`, against main `fb19437034c95d87f9c89e08ddf9d04e16716be2`. No production approval is given. No additional assessment-only round is necessary: carry these corrections into the bounded S12 preview and the later proposals.

## Independent checks

The Mac packet passes 5/5 checksums; its assessment equals the authoritative Git blob. The head adds only the assessment and its three evidence files. Main was independently read at `fb19437`; the implementation and served paths are unchanged by the assessment.

Read the submitted S12 logs and the actual smoke suite, adapter server, page, CSS, relevant historical gates and ionosphere builder. The adapter replaces exactly one `const START_ON = [];` in the served index response with the four core layers. The suite calls `ME.openCell('firms', ...)` without first enabling the layer. Thus the documented adapter is material, rather than a cosmetic server choice. The six Sources failures on that adapter are distinct from this run-lane issue.

GPT independently inspected the production Sources page, read only. At viewport/client widths **360, 390 and 430 px**, document scrollWidth is **644 px**; at 1200 px it is 1200 px. At 390 px the ionosphere paragraph is 350 px wide with scrollWidth 624 px, and the PNG hash is not in code markup. The existing `.doc p code,.doc li code{overflow-wrap:anywhere}` rule supplies the proposed wrapping. These observations support the real overflow diagnosis. They are independent responsive browser measurements, not a full live smoke or full S12 rerun. Computed font family was inspected; actual font-file loading was not independently established. The browser inspection API could not create text ranges, so GPT measured document and paragraph overflow rather than reproducing Claude's exact text-run probe. Viewport reset and temporary tab closed.

## S12: first repair, with two requirements

**R1 — keep the generated source in step.** `phase1/signals/iono/gr13l/content.json` owns `sources_html`. The builder inserts that string into `sources.html`; disable removes that exact string. The bare hash is present in both. Editing only the served page leaves regeneration stale and makes the existing exact inverse fail. Update the payload markup and the generated page together, preserving every hash character and the surrounding acknowledgement, permission and source wording. This remains one served-path fix, with a supporting payload change; no CSS change is indicated.

Prove the payload/page correspondence and relevant disable/enable reproducibility, plus the current ionosphere boundary check. Keep known historical scope exceptions visible until separately repaired. In the preview, verify narrow widths 360/390/430 with real fonts as well as the ordinary suite's fallback lane, and one wide width. Restoring the bare hash must bring back the intended overflow failures. No extra image, source download or permission change is needed. At the later RC, extend the in-force F1 manifest for the changed Sources bytes; no RC or manifest is needed merely to prepare the preview.

**R2 — guard the served response, not the source file.** The disk index legitimately remains Bare Earth on both servers. A disk read of START_ON would reject the correct adapter too. Inspect the actual served index or equivalent served-page state before the dependent fire interactions, with a clear error naming `python3 phase1/serve-core-on.py`. A missing/ambiguous prerequisite or fetch error must fail clearly. Prove plain-server rejection and adapter acceptance, and remove/defeat the guard as a fault control. Keep the real Bare Earth default and all existing FRP, layout, text-integrity and buoy checks intact. Report the resulting assertion count rather than forcing the old total if the guard adds a check.

## Later shortlist: retain useful protection

The proposed order is sound: **S12 → historical scope/growth gates → sound 1c → Animals separation**, each bounded and on Chad's go.

- Historical scope/growth checks should name exact immutable candidate/base pairs. Resolve the currently abbreviated or unspecified bases before coding. Prefer the activation-reviewed overview pair when proving its added ionosphere row; an earlier overview pair establishes only that earlier release. Separate historical inputs from current fixtures: current functional checks, current budgets where applicable, and privacy checks must continue to examine current code. In particular, do not retarget the activation suite's whole REF/tree or privacy scan merely to fix 0g/0k. Label historical results as historical. Missing Git objects fail clearly; they must not silently skip. Each historical fault must reach and fail its intended gate, rather than merely causing an unrelated current functional failure. Current release scope/manifest review remains necessary.
- Sound 1c is a conjunction. Its obsolete global catalogue list overlaps the current `signals-ui` 1e ownership, **but it also asserts that section 4 says “historical recording”**. Retire the duplicated catalogue-list portion; preserve that section-specific assertion as its own check or identify an existing equivalent owner before retiring it. Do not remove the whole assertion on the evidence currently supplied.
- Animals preservation pins and stale mutation targets can be separated or retired with recorded reasons. Keep functional checks on the current Animals code. A mutation must demonstrably apply and exercise its retained check. Do not refresh old preservation hashes to today's files or expand the Animals feature in this work.

## Evidence wording and limits

The provided plain-server log contains **10 failed functional assertions and one logged harness timeout at line 109**, followed by no final suite summary. It does not substantiate “two harness timeouts.” Correct that wording or supply the second run/trace separately. The adapter log records **107 passed, 6 failed**. No broad suite or mutation pack was rerun by GPT for this assessment; the other historical diagnoses are code/evidence review, not newly executed repairs.

Privacy decisions, branch cleanup, unrerun mutations and device/accessibility/bfcache/network/audio/transfer limits remain carried. Keep C2 and the handover held. Next proposed action is an S12-only branch preview incorporating R1/R2; release requires focused review, an exact RC and Chad's own approval.
