# Signals ionosphere activation preview — independent review, 8 December 2026

**Verdict: REVISE R1–R2 before RC.** The permitted image, attribution, scientific explanation and main interaction checks pass. Two bounded fixes remain: narrow-table containment and the new private-correspondence baseline comparison. No release approval is recommended yet; this is still a preview.

## Frozen identity and custody

- Branch `signals-iono-activate`, preview head **`38cabafec571f3bf494b9f8e33998ef0a5ee7700`**.
- Base main **`48ac68e457e1edbbaef3351c041200c411f40ee5`**.
- Reported served payload `553143f`; activation-suite update `6f2ec87`.
- `git ls-remote` independently agrees on the full main and preview heads, checked twice.
- Packet checksums **43/43** match. Matched **35/35** committed packet inputs to their Git blob IDs.
- Reconstructed the exact **3,479-file** preview snapshot: 35 packet files, 3,431 unchanged/local mirror files and 13 missing committed files fetched from the frozen GitHub revision. Every file matches the remote recursive Git tree; no tree truncation. Exactly five served paths change; 45 other changed paths are tooling, tests, planning or records. No deletions against main.
- Independently reproduced all five served outputs with the submitted builder and confirmed its inverse restores both main pages exactly. The five placement coordinates/constraints, value rows and alt text match the previously reviewed private r1 inputs.

## R1 — opening the values table widens the entire page at 390 px

**Observed in the independent local Chromium check:** with viewport 390 × 844, the page's scroll width is **390 px** while the values disclosure is closed and **435 px** when it is opened. The ionogram's table is about **419.2 px** wide inside a **358 px** container. The container's computed `overflow-x` is **visible**.

Cause: `phase1/signals/iono/section.tpl.html` uses `<div class="sm-scroll">`, but the existing rule is scoped to **`#magnetic .sm-scroll`**, so it does not apply inside `#ionosphere`. The longer required value labels expose this. This is a rendered page-width defect, not an objection to a locally scrollable table.

**Required:** give this table a scroll container styled within the ionosphere section, retaining every value, unit and required label. Keep the fix scoped to this feature. There is 380 B of HTML-growth headroom before the current 14,000 B activation cap; measure the actual result.

**Check:** at 390 px, open the values disclosure and verify that document width stays within the viewport while the table can scroll locally and its full contents remain reachable. Check with the image both loaded and unopened. Removing the new containment rule must fail that check. Retain a desktop check.

## R2 — a new private marker can replace an old one and pass the baseline gate

In `phase1/signals/build_iono.py`, `check_activated()` stores a **count** of matching private strings per baseline path and accepts candidate counts that are no larger. This does not establish that the same strings were already public.

**Reproduced using invented text only:** baseline `record.txt` contains marker A; candidate `record.txt` contains marker B instead; both A and B are in the synthetic private-reference file. The submitted checker returns **`activated: true`** and reports one marker as pre-existing. Marker B is newly introduced. Adding B alongside A correctly fails, so the missed case is specifically replacement with an unchanged count. Evidence: `baseline-marker-replacement-control.json` and `focused-results.json`.

**Required:** retain the actual matching-marker sets internally per path/archive member and reject `candidate_matches - baseline_matches`. Do not print, persist or encode those private strings in public files. Keep reports to paths and counts. Preserve the distinction between already-public material and new exposure.

**Checks:** unchanged baseline match passes; added marker fails; same-count replacement fails; a new path fails; apply the same rule to archive-member labels. Use synthetic markers in committed controls. Rerun the real local-mode scan without saving its marker text.

**Current candidate is not shown to leak new correspondence:** I independently compared exact matching sets against the exact main snapshot, including archive members, using the five private text files and **78 markers**. **No new marker path was found.** The requested fix repairs a false-negative rule before it is used as the RC safeguard; it does not allege a new leak in these bytes.

## Checks that passed

- Original PNG hash unchanged; independently decoded the permitted WebP and PNG again through macOS ImageIO/stdlib PNG decoding: **pixel-identical, 900 × 600**. This is a disclosed decoding adapter, not native Pillow.
- Actual builder validates the payload, accepts the five unchanged anchor placements, reproduces all five served files, and rejects a missing acknowledgement, missing source link or unlabelled quoted value.
- Full exact-preview `check-activated` run through that adapter passes: **6,492 blobs**, including **3,013 archive members**, eight forbidden hashes, two other-image pixel references, the permitted reference, five correspondence files/78 markers, and exactly one permitted image copy. `images_pixel_compared` is zero because no additional non-allowlisted image has the reference dimensions; this is not a claim of zero image inventory.
- Independent runtime fixtures: **18/18**, covering lazy fetch, successful Open, all five leaders, label-layer toggle, hash/size/dimension failures, retry, absolute deadline and late results after leaving during hash/decode. These are logic fixtures, not real browser lifecycle tests.
- Independent Chromium at localhost: no module/image before Open; static acknowledgement visible; Open gives the original-size image plus five separate SVG label groups; off hides the SVG and leaves the image; on restores it; all ten displayed value rows carry the required label. Rendered Sources entry has the exact acknowledgement, original LGDC link and single-image permission/limits.
- Released overview remains byte-identical and opens alongside the ionogram: four panels, **66 marks**, with its own single module request in the local server log. The ionogram remains shown.
- Budget: module **6,189 B** plus image **19,256 B** = first Open **25,445 / 26,000 B**. HTML activation growth **13,620 / 14,000 B**.
- Native Playwright/Pillow packages are absent in GPT's Mac shell. Used the discovered in-app Chromium browser and the disclosed ImageIO adapter; did not install dependencies or rerun the entire pack.

Independent focused audit: **15/16** expectations pass; the failing expectation is R2's deliberately tested same-count replacement. Browser R1 is separately reproduced. These counts are not a replacement for Claude's suite totals.

## Reused evidence and limits

Claude reports activation **42/42 public, 43/43 local**, eight deliberate faults detected, ionosphere UI **38/38**, magnetic **110/110**, overview **44/44**, Animals **108/108**, shared Signals **66/66**, and unchanged GW/solar/infrasound checks. Logs inspected and attributed; not relabelled as independent GPT reruns. His sound suite has the same 12 failures on main and candidate; it remains test debt, not twelve demonstrated new product defects.

Earlier scientific interpretation and trace-placement review is reused where the image/rows/coordinates are unchanged. No real Safari, physical phone, VoiceOver, controlled real back/forward-cache or hidden-page lifecycle check, compressed-transfer measurement, full regression or production smoke was performed. The exact-string scan does not detect paraphrases or arbitrary encodings.

## Additional decisions and evidence wording

1. **Overview completeness:** the new ionogram is deliberately absent from the shared overview. This is an explicit completion decision, not a technical necessity imposed by freezing the previous release. Given Chad's request for the fuller experience, I recommend including a properly sourced transmitted-frequency/chart-coverage row before closing this workstream. Do not invent a sampling interval, sounding duration or record length from this one image. This would change overview inputs/module/table and require focused review; return measured sizes and obtain Chad's decision if either existing overview cap is exceeded. This is a scope recommendation, separate from R1–R2.
2. **One permitted image copy:** the helper currently accepts an identical extra image under `reviews/evidence/`, despite its docstring saying once at its path. The full activation suite's **0b** rejects the extra `permitted_copies` entry, so this is not an uncovered release gate. Either enforce the exact path/count inside the helper too or clarify that the suite supplies the count restriction. Keep future GPT evidence free of the image bytes so filing it does not add a duplicate.
3. **Previously public correspondence/contact text:** confirmed as baseline material in the earlier assessment review/evidence and REGISTER copies, including the overview review evidence. This branch adds no new matching marker. No address or correspondence text is reproduced in this review. Any removal/redaction or history decision belongs to Chad; do not rewrite history or mark this concern resolved automatically.
4. Builder header still describes all real material as pending permission/private. Refresh this stale explanatory header when making R2; the implemented one-image permission boundary is now different.

## Focused return path

File this review unchanged. Fix R1 and R2; add the described rejection checks and prove they fail on the old defects. Return the exact revised preview head, changed-file list, measured budgets, activation/local exclusion results and the relevant layout evidence. Reuse unchanged science, image and unrelated suite results. If Chad also chooses the overview row, include its focused builder/value/layout/integration checks and disclose any cap decision.

After the focused recheck passes, prepare the RC with REGISTER, the updated manifest and pinned verifier, local integrity/negative control, and the final local private-material checks. The current five-served-file scope would give 162 manifest paths; an overview integration would also change its existing module entry. Return the actual RC head for review. Chad's own exact-head `Approve:` line still precedes production. Cleanup and handover follow verified release, not this preview.

No mirror/code modification, email, merge, deployment, provider retrieval, hub or travel work was performed by GPT. The local preview server was stopped. This public-fileable evidence deliberately excludes private correspondence, original/non-permitted images, payload r0/r1, screenshots, the newly permitted image bytes, and the complete source snapshots.
