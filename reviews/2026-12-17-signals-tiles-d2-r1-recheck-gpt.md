# SIGNALS tiles D-2 rev 2 — focused recheck and permission clarification

17 December 2026 · GPT independent reviewer · **PASS for RC preparation**

Reviewed `signals-tiles-d2` at **`ffd1c02c14249bbc087b84fabb39e9303f1b01cf`**, following the REVISE at `fff0906d`. The R1 builder defect, R2 historical-image mutation and N1 measurement wording are resolved. No new served-code defect was found. Correct the small record issues below while preparing the RC. This is not permission to merge to main, deploy, rewrite history or acquire data.

## Exact identity

- Fresh remote main: `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa`; named branch matches the reviewed head.
- Packet checksums: 3/3. All 18 packet files match their committed Git blob IDs. All 28 root SIGNALS files in the composed reviewer site match the candidate tree; 12 builder/fixture inputs also match it.
- Local proof manifest: **204/204** entries match bytes and SHA256; added 2, changed 21, removed 0 relative to GloTEC's 202-path baseline. Manifest SHA256 is `67458e86c79f9d5695aa5215ec9cc06eac33f6fd9818da0c73f4b1026387abf4`.
- Compared with the previously reviewed D-2 served files, only two `signals.html` lines change: overview cache key `202612081300` → `202612171500`, with the same module/SRI, and ionogram Open size 25 → 26 KB. Every module and host remains byte-identical. The HTML is still 148,861 B.

## R1, R2 and N1: passed

**R1:** the actual source and loader template now carry the lifecycle exports and loader-cancel hook. I independently executed the current builder's disable and enable functions, including its Node overview rebuild and image/anchor/condition checks, on the exact composed export. All five current activated files are reproduced byte for byte. The module is 6,468 B, SHA256 `899f5fa09f5f7a0c3bcdfcb0e403a75bdecad9af266bd2f3d283be3a3513a8ea`; first Open is 25,724 B. The updated loader exactly matches its template after key/SRI substitution. Re-running `pins.py` with the current key is idempotent.

Two independent generator-input controls also work: reverting the source hooks changes the rebuilt module and HTML; removing only the template cancel hook changes rebuilt HTML. The current-tree round-trip assertion detects both. 0e/0f remain active, with no candidate-hash replacement or historical disposition.

The independent execution uses the previously reviewed stdlib PNG/macOS ImageIO adapter for the Pillow calls this builder needs. It is actual builder logic with a disclosed image-decoding adapter, not a claim of native Pillow or a rerun of the entire Node browser suite. Eleven local expectations pass, including export controls described below.

**R2:** the C4 evidence PNG is restored to main's exact 105,003 B and SHA256 `1bd5ab080f4a7729b2048326bb75120d8979dd256b4bfb48eb7e3cb939606c59`. The source of the accidental change and the named-file commit practice are recorded.

**N1:** the 3,013,632 B total is now clearly the sum of scripted first-opening sequences; the heap reading is observational, the cap=3 result is visit-order dependent, the 8.45 Mpx figure is limited to sampled canvas states, and the higher `cap` setting is identified as a measurement/test override. The named owner-accepted caps and default retention of three are recorded. Their acceptance remains in force.

**Browser:** fresh local in-app Chromium check of the patched HTML: ionogram Open → Ready, correct acknowledgement, decoded image and separate SVG labels; switching labels off leaves the image. Hosted overview loads with its new key, reaches Ready and shows four panels/67 marks. No captured console errors. No provider-image screenshot was saved.

**Attributed evidence:** Claude's exact-head logs report focused tiles 508/0, ionogram activation 55/0, overview 46/46, ionogram UI 38/0 and Signals UI 66/0, with both source/template controls failing the active round-trip check. These totals are not relabelled as GPT reruns. Prior independent D-2 lifecycle checks are reused because their host/module bytes are unchanged.

## What is restricted, and by whom?

I read the locally retained GIRO/LGDC reply of 7 December and SANSA reply of 8 December, as relayed by Chad. No provider was contacted. The private correspondence is not reproduced in this public-fileable record.

| Authority | Recorded scope or requirement |
| --- | --- |
| SANSA Space Science, 8 December | Permission for the specified GR13L sounding of 2 May 2024 10:25 UT in Mother Earth, for noncommercial educational use, including site hosting and public-repository retention as original PNG or pixel-identical lossless WebP. Visitors need no LGDC account for this image. |
| SANSA | Retain the required acknowledgement and original source link, keep explanatory overlays visibly separate, and label quoted autoscaled values as not manually verified. Additional SANSA data, automated/bulk retrieval or commercial use needs a separate request. |
| GIRO/LGDC, 7 December | Educational use as described is acceptable; massive repetitive downloads are protected. A live feed needs a custom account/technical arrangement, and LGDC does not supply data-owner commercial permission. |
| Mother Earth release/export safeguards | Exactly one pinned permitted WebP at its canonical path; canonical payload JSON only at allowlisted paths; no other retained private images/lists/correspondence, no duplicate image/payload copies in evidence archives, and a conservative filename rule for ionosphere images. These are project checks, carried in earlier GPT reviews as well as Claude's tooling. |

The provider replies do **not** impose a literal one-file-copy-at-one-path limit or explicitly discuss screenshots/history rewriting. Do not turn the checker message into a statement that SANSA banned every screenshot. Conversely, the reply does not explicitly approve arbitrary cropped/flattened screenshot derivatives; attribution and use conditions still matter. Keep the current conservative gate in place and the removed render out of the RC.

I inspected `d2-1440-ionosphere.png`: it contains a cropped part of the already permitted sounding, embedded in the page screenshot. It is not one of the other retained, unapproved soundings. The checker rejects it through **the ionosphere-filename rule**, not through a proof that its pixels are a complete second canonical asset or a legal determination. That distinction should be recorded accurately.

## GPT evidence ZIP: corrected filing copy

My earlier evidence ZIP inadvertently bundled the committed `gr13l/content.json` again. This is a duplicate of already committed display metadata, not newly acquired confidential provider data, but it conflicts with our project export allowlist. It should not be filed in Git in that form. The original is preserved unchanged in GPT's private records and saved files.

A separately named public-filing derivative removes just that 18,257 B JSON member, refreshes the archive checksum list/readme, and records its origin and omission. All other original evidence members are retained unchanged. Do not describe the derivative as the unchanged original.

- Original SHA256: `2aa0c45bc801a6e4483c26c39ca8ea59175dca8814aaa59477298935f42ad713`.
- Public-filing derivative: `SIGNALS-TILES-D2-PREVIEW-REVIEW-EVIDENCE-PUBLIC-2026-12-17.zip`, SHA256 `ef020564ad471b27876e5d80e89d6dace1116e0975a9005077899b0d2d673447`.

I independently ran the current `check_activated` on the bounded exact served export plus verified builder/fixture inputs and this public-filing derivative: it passes (289 scanned blobs, 68 archive members, eight forbidden hashes, two non-permitted pixel references, permitted reference checked, one canonical permitted WebP). Adding the original evidence ZIP fails specifically on the duplicate JSON payload. Adding the historical screenshot fails specifically on its ionosphere filename. No private-correspondence marker scan or full-repository/history scan is claimed by these bounded checks.

## History recommendation and RC preparation

**Do not rewrite/force-push history solely because of this current-export gate.** It walks the current file tree and archive members and excludes `.git`; it does not require Git-history erasure. A backed-up branch reference can be restored after rewriting, while rewriting does not itself guarantee removal from caches, clones or other refs. The old history issue should be accurately recorded, not declared erased or automatically a provider-permission breach.

Recommended route: prepare an off-main RC from unchanged current main, carrying the reviewed changes and required records with clean ancestry, so the image-containing preview commits are not merged into main's history. Keep the original preview head recorded for custody. This avoids a force push and does not purge the already pushed preview history. If Chad chooses an actual purge later, scope and approve that separately; do not contact providers automatically or alter protections.

Before the RC review, tidy these records:

1. Replace the wrong abbreviated original-evidence hash ending `…d42db` with the actual hash above; identify the separate public-filing derivative.
2. Distinguish project export restrictions from the providers' explicit conditions and keep the screenshot-history fact qualified as above.
3. Remove stale §9/§10 wording saying the accepted caps still await Chad's decision.

Prepare the exact RC with final caps/page and first-open accounting, a decision on the measurement override, default and full-page fallback routes, current active checks versus historical byte gates, accurate manifest description/candidate, pinned verifier and rollback. Return its exact head for GPT's final review. Production still requires Chad's own exact-candidate `Approve:` line.

No production, history rewrite, private-source acquisition or external contact occurred. Main remains unchanged; Unified Workspace is paused, R12 parked and C1 blocked/protected. The previous physical-phone/browser/accessibility/total-memory limits remain. Raise only: XRS from 18 December, soil around 25 December on its recorded process, ATAP after 15 January 2027 drafted to Chad first.
