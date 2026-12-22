# ME-013 UX tidy — exact-RC review
21 December 2026 · GPT independent reviewer · PASS

Exact RC: ux-tidy-rc, 36a92e72b5086e968fd7c4cb7fced3b1e80aac3b.
Passed served preview: afe837bc7fe8b45e22d0b3b18e48ba74ac507676.
Fresh remote main remains fca4195cb14ee7fb1640315881c1dff22557fd83.

## Decision
PASS for this exact RC. No served revision requested. Production still requires Chad's own exact-candidate Approve line and explicit acceptance of releasing this change with the applicable device/browser checks untested.

This is a release review, not approval from GPT. If later records commits change the head, keep the new head explicit and establish served identity before asking Chad to name it.

## Independently verified
- Fresh remote main, preview and RC ref IDs.
- All 21 Mac-packet files match the exact RC's git blob IDs.
- All eight entries in the RC evidence SHA256SUMS pass.
- Served files at the RC equal the passed preview. RC-only changes are records/test tools.
- Both pins match their stated complete SHA256 values:
  - Manifest reviews/evidence/2026-12-21-ux-tidy-rc-manifest.json: 35,351 B, f2ab5275f6456b13d449b464745f8ed13d087bdbc75de8341cae704cb3076cc5.
  - Verifier reviews/evidence/2026-12-21-ux-tidy-rc-live-verify.js: 26,414 B, 7286553523e8058b2df247f0e7a219fbcac09811d874117cdb73932d5230eba7.
- Manifest has 214 unique paths, exactly the in-force Animals path set. No additions/removals, exactly five changes: animals.html, moon.html, moon-tiles.css, sun.html and signals.html.
- All 214 file lengths/hashes independently match the manifest and the exact RC's git blob IDs, using the five packet files plus unchanged implementation-mirror files. Total served bytes: 24,405,888.
- Verifier's embedded 214 expected rows equal the manifest, in order. Candidate, manifest path/hash and site constants are correct.
- Filed preview review and its evidence zip match GPT's originals by git blob ID.
- No new script/data/shared-style/hub/collector delta appears in the commit-tree comparison.

## Fresh verifier functional controls (GPT)
Executed the byte-for-byte pinned verifier source in Node VM, with an injected file-backed fetch restricted to the site's exact expected URL prefix. This is an OFFLINE FIXTURE execution, not a live HTTP or browser verification. No upstream request was made and no source file was mutated.

Eight executions, each with 215 fixture requests (manifest plus 214 files):
- Normal: 214/214, manifest_ok true.
- Append one byte to each of the five changed file responses individually: exactly that file fails, 213/214, manifest_ok true.
- Append one byte to the manifest response: manifest_ok false, file rows remain 214/214.
- Restore normal responses: 214/214, manifest_ok true.

Full results and exact harness are in the review evidence.

## Delivery evidence review
Read the cache harness, JSON and log. It uses a real browser HTTP cache (no Playwright routing), with local hub/globe fixtures. The JSON has 13 scenario records and 38 passing checks, no failing check. It covers fresh wide/narrow loads, old-cache reload/navigation, design=full, a wholly held old page, missing/tampered CSS, rollback shape and unchanged script bytes at the new key.

The new CSS integrity barrier prevents host startup on a missing/altered stylesheet. The changed key delivers the new CSS to updated pages; cached old pages can remain coherent old pages until normal expiry. No blocking delivery issue found in the inspected evidence.

Those browser/cache runs and the clean-export manifest rerun remain Claude's evidence. GPT did not rerun the browser-cache harness, live site, full clean-export tool, device smoke or behavioural suites in this exact-RC review. The fresh offline functional controls and file/commit checks above are GPT's own.

## Kept limits and gate
- Animals 133/1 stays explicit. A22 is the historical file-scope guard anchored to 00b9c778; the ME-013 successor check handles the intentional five-file change. No wholly green Animals suite is claimed.
- Chromium ARIA evidence is not a screen-reader pass.
- Real phones/touch/rotation, Safari, Firefox, screen reader, physical wheel/trackpad and true browser zoom remain untested as applicable. Chad must explicitly accept that release scope or commission the checks; do not infer a new pass from older deferrals.
- N1/N2, header reduction, moving separate Moon stages, scientific/source/feed work and Unified Workspace remain outside scope.
- The previous 214-path Animals pins are the rollback baseline: manifest 3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68; verifier 5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d.

After Chad's approval: merge the named exact candidate without served changes, confirm Pages success, hash-check and execute the pinned live verifier unchanged, preserve the full per-file report, and return for GPT's bounded post-release review. Then close out the UX work and retire only its three redundant branches after recovery/containment checks. Keep the other thirteen.

The bounded NOAA XRS recheck follows UX release and close-out. It remains unstarted, is not an email, and does not itself clear C1 for public release. No provider contact or source/collector action was performed.

## Evidence
UX-TIDY-RC-REVIEW-EVIDENCE-2026-12-21.zip: this review, GPT static-verification JSON, offline verifier source/results and the inspected RC packet. SHA256SUMS covers every other member.

