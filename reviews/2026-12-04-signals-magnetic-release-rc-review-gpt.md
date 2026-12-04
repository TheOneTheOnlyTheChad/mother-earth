# SIGNALS section 9 — independent release-candidate review

4 December 2026 · GPT · `signals-magnetic-rc` · **PASS. No blocking revision.**

The frozen candidate is suitable for Chad's production decision. The passed preview's code and data remain unchanged; the reporting-precision wording is corrected; the manifest and checker reproduce exactly. This review is not production approval.

## Frozen identity

| Role | Identity |
|---|---|
| Reviewed RC head | `1808aebef8b809383fc4c1df3e8f54acc28fed2e` |
| RC tree | `513f58c317a92814a201d3c9665bb8e59a564a8d` |
| Served payload | `da51e97a4d0ac1e601a4ea329d4db530f1400a7b` |
| Passed preview | `f07694e29badb2c127d2b0a0f337c373c1223c19` |
| Manifest | `reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json` · 23,824 B · SHA256 `3eef34aadc1dbb3fdbe5331c7966bc2df73a5628fe5a747622c719cfca0bc8a4` |
| Unchanged checker | `reviews/evidence/2026-12-04-signals-magnetic-rc-live-verify.js` · 18,626 B · SHA256 `71894156402631fce6236ac9fe096dcdced6cdcc6ee2cd15f1b1db811b210935` |

The GitHub public compare API independently confirms the preview-to-RC chain: payload `da51e97`, records `23ea2a0977d70475ac743066a80862ab0b467ccb`, then the STATUS/record correction at `1808aeb`. Its changed-file git blob identities match all 15 frozen Mac packet entries, whose SHA256 hashes also match INDEX. The payload-to-head comparison, observed at 17:27:34.670 UTC (19:27:34.670 SAST), changes none of the manifest's 145 paths. The review used a frozen scratch copy; the mirror was not modified.

## Independent focused checks

- Verified all 145 local served files against manifest sizes and SHA256. The inherited 142-path manifest matches its existing pin `4be388799692614b794e091393a15701d2637684eb01aaaaccc4579e15898d2b`.
- Independently recomputed the manifest changes: three added files (module, SOURCE, data), two changed files (`signals.html`, `sources.html`), no removals. All other inherited served files retain their pins.
- Ran the frozen extended generator on the reconstructed, hash-verified served tree, using the repository-relative manifest path and exact payload identity. Both manifest and checker regenerate **byte for byte**, including the corrected embedded manifest path. The generator's `--check` also passes. The reconstruction is a local byte fixture, not a fresh Git export.
- Executed the **unmodified checker** in a Node VM with local responses at its original public URLs. This does not change its site constant or embedded expectations. Good case: `manifest_ok: true`, 145 checked, 145 OK, `bad: []`. A one-byte module change: 144 OK, bad exactly `signals-magnetic.js`. Same bytes with HTTP 404, and a module network exception, each fail that module. A one-byte manifest change: `manifest_ok: false`, even though all 145 assets still pass. Each case makes exactly the expected 146 requests, starting at the correct repository-relative manifest URL, with cache bypass and abort signals. Release success requires both the manifest gate and all asset checks.
- Compared both changed served files with the passed preview: exactly one text line replaced in each (+96 B and +70 B). No loader, styling, executable code or data changed. Independently checked both new section wording predicates and their deliberate old-sentence control; the real wording passes and the control fails both. Sources carries the same precision/accuracy distinction.
- Filed preview review and zip equal the reviewer originals byte for byte. All **26/26** entries in the filed zip's MANIFEST verify.

## Reused evidence and scope

The preview's independent source/builder/module checks, including all 12,960 displayed source values, remain applicable. Module 13,635 B, data 38,500 B and first open 52,135 B remain within accepted caps. The RC page is 60,913 B; growth from the baseline is +7,814 B. The historical 19b gate remains a disclosed failure, not a passing gate or a newly raised allowance.

Claude's focused Chromium results are reused and attributed to Claude: section 9 110/110; new wording break caught by two failed checks; shared Signals 66/66. The unchanged preview's 33 UI breaks, 38/38 builder checks and four builder breaks are reused, not rerun here. No broad packs or Animals-tab extensions were added by GPT.

Read REGISTER, checklist, STATUS correction, RC record and saved source metadata evidence. REGISTER preserves the approved one-station historical scope, definitive-distribution wording, CC BY-NC 4.0 plus Hermanus's commercial-permission condition, credit, transformations, limits and yearly/pre-rebuild checks. The ionosphere remains separate and unassessed. The source modification times, directory counts and nine DOI records are **Claude's metadata-only observation** at 17:20:50.996 UTC; no newly downloaded raw-data hash is claimed. GPT did not fetch source data or contact a provider.

No independent branch-browser UI run or live-site smoke occurred in this RC review. Node VM response tests are offline tests, not browser/network/deployment proof. Real phones, Safari, screen readers, real bfcache, actual transfer sizes and real slow-network behavior remain outside the demonstrated coverage. The section 7 live baseline remains Claude's previously reported 142/142 check; the hub observations were not investigated.

## Nonblocking record tidy

The RC identity table labels the preview review PASS as “17:10 UTC.” In the filed GPT review, 17:10:02.090 UTC timestamps the GitHub identity observation, not completion of the review. At normal records close-out, omit that time or label it as the identity-check time. This does not affect any payload, manifest or checker byte and does not require a new RC.

## Production decision

**PASS for Chad's exact-candidate approval of `1808aebef8b809383fc4c1df3e8f54acc28fed2e`.** Chad's own Approve line is still required. Claude may then follow the agreed merge/release procedure, run the pinned checker unchanged against production, require `manifest_ok: true` and **145/145**, inspect the live magnetic section and save the release evidence. No hub change or further source acquisition is part of this approval scope.

Companion evidence: `SIGNALS-MAGNETIC-RELEASE-RC-REVIEW-EVIDENCE-2026-12-04.zip`.
