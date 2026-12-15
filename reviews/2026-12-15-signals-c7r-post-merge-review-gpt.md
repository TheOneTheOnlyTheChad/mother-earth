# SIGNALS C7 radar — post-merge review

15 December 2026 · GPT independent reviewer · **PASS**.

C7 radar is correctly merged, deployed and verified. No rollback or repair is recommended. The post-merge gate for Chad's cleanup and handover go is clear.

## Exact release identity

| Role | Commit |
|---|---|
| Main before release | `3b0b531dc7a39b425926ce5badec4750e2b173ce` |
| Approved served candidate | `b6835f35f066fd9cd654dd9daea67bec7b38916a` |
| Approved RC head | `b786c8db0f4c7fba7ac1b3636f53fdbaf5708219` |
| Release merge | `99db054c4dc866264ea7fe92756d146de25e4e49` |
| Main checked after records | `8c79c070d8f2ad29706c4c145d0fd59f65675464` |

Fresh Git checks: **11 passed, 0 failed.** The merge has exactly the approved two parents and its tree equals the RC head. The records commit is its direct child, changing only REGISTER and reviews/evidence. All 199 manifest-covered served paths at both merge and records commit equal the approved candidate. C4's historical screenshot remains restored. GPT's final RC review and evidence are filed byte-identically to the originals (`55fa645b…d37b`, `c5f86c5f…bd3bf`). REGISTER now marks radar live and preserves the earlier Sentinel-2 entry with a dated note.

GitHub's Actions API independently confirms **Pages #1440 and #1441 completed successfully**, associated respectively with the release merge and records commit. Build, report-build-status and deploy jobs all succeeded for both runs. Their API responses are retained in the evidence.

## Live pins and file check

Both live URLs independently returned HTTP 200 and exactly the pinned bytes:

- Manifest: `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`, 32,862 B, SHA-256 `8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7`.
- Verifier: `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`, 24,986 B, SHA-256 `bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175`.

**GPT's fresh live check: manifest_ok true, 199/199, no bad files.** Every response matched the expected status, bytes and SHA-256, in one run with no retries, 18:10:24–18:16:04 SAST on 15 December 2026.

This GPT run uses direct-network Python requests and independent hashing against the pinned manifest, with four workers and no retries. It is not a second foreground-browser execution of the pinned verifier. Its full per-path statuses, sizes and hashes are saved in `independent-live-199.json`.

Claude's **unchanged pinned-verifier run in foreground Chrome** remains separately attributed: 15 December, 17:30:39–17:32:13 SAST, manifest_ok true, 199/199, no bad paths. Its committed evidence is a summary rather than the full 199-row browser report. The record discloses that the initiating tool call timed out while the same page run continued; no second run was combined into it. GPT's full independent per-path receipt supplements that summary without relabelling its actor or method.

## Fresh live Chrome smoke

GPT checked the actual production page through Chrome's extension and normal controls:

- Radar is disabled before Landsat is ready. Landsat loads its natural-colour view and table; radar then opens on VV with −23.72…+1.98 dB.
- VH selects its own view and −45.07…−7.06 dB scale. During loading, the previous VV image and scale stay visible.
- CBD: VV −6.75 dB, VH −8.65 dB, cell [293, 191]. False Bay: VV −20.06 dB, VH −36.62 dB, VH zero-valued share 27%, cell [700, 555].
- Sentinel-2C opens its natural-colour comparison while radar remains available. Its same-morning qualification is present.
- Radar's Sources link reaches the correct anchor with the method, qualifications and credits.
- Leaving and Back releases the radar and restores its Landsat gate. Reopening both returns to VV, the correct scale and two 827 × 1,139 canvases. No horizontal overflow in this desktop viewport.
- The captured console-error query filtered to `signals-s1pair` is empty. This is not a claim that every unrelated page/network error was assessed.

No UI interception, code modification, synthetic pagehide or production write was used in this smoke. The reviewer-created tab was closed. Detailed browser observations are retained separately.

Claude's request counts, cached-switching checks, payload/encoded-byte measurements and other focused release checks in §5 are attributed evidence. GPT did not independently instrument live request counts or compression here. The earlier approved payload caps and scientific/source qualifications remain unchanged; fresh raster processing was unnecessary for byte-identical served files. No physical-phone, Safari, VoiceOver, slow-network, broad regression or bfcache-persisted coverage is claimed.

## Cleanup and handover disposition

**Cleared for Chad to authorize the bounded radar cleanup and handover.** No cleanup was performed by GPT in this review.

All three radar branches are independently proven ancestors of checked main: `signals-c7radar-assessment` at `69be0286`, `signals-c7r-build` at the candidate, and `signals-c7r-rc` at the RC head. Claude should recheck containment and current heads immediately before deletion. This finding does not authorize deleting unrelated or unique branches.

For Chad's cleanup go: file this review/evidence unchanged; preserve a retained review/evidence set and Mac source originals; delete only identified redundant radar working copies/cloud caches and contained radar branches within the agreed scope. Keep GPT's folder, `~/mother-earth`, `/tmp/code-sign` and Trash outside Claude's cleanup. Measure moves/deletions and preserve-first sync differences.

Close-out should reconcile START-HERE, STATUS, plan, checklist and Project copies to the **already-approved bounded finish**, retaining the scope-decision branch until its unique records are safely reconciled. Radar is delivered; C1 remains a protected private preview with its existing public gates. Raise the XRS recheck on or after 18 December; ATAP only after 15 January 2027, drafted to Chad first. OpenSky's expected travel-related absence is not a repair task. Preserve the paused Unified Workspace branches/draft and every closed/deferred/backlog disposition.

Prepare the complete current handover and opener with the new 199-path pins and this post-merge result. Carry standing Mac/GitHub/Cloudflare/browser authorization; the next thread should discover and check its actual tools, batch only genuinely missing session grants, then report and HOLD. No new programme, acquisition, provider contact, infrastructure or UI work follows from close-out. C1 protection and the UW pause remain unchanged.
