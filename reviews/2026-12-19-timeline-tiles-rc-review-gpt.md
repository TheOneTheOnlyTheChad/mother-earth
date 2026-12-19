# Timeline tiles — exact release-candidate review

**PASS on technical RC checks at `e486786b18cfa8750bf3491bd443212ae7e0cf89`.** No new code or pin blocker found. Production remains Chad's decision: the Timeline-specific device-test disposition is still open, and his own exact-candidate Approve line is required before merge/deployment.

19 December 2026, SAST · GPT independent review · ME-045

Branch: `timeline-tiles-rc`. Code passed at `b2ed7442b2ef8707aeee91b342a06dcad0bb3816`; main remains `d0185dfada57064bf80c71770af8ed38c5194d86`. Fresh `ls-remote` confirmed main and RC. The passed preview is an ancestor of the RC; every one of the 210 served blobs is identical between them. Changes after that preview are records/tooling only. GPT changed no implementation file, remote ref, setting or deployment.

## Identity and scope

- **18/18 packet hashes** pass. **17 committed packet payloads** match exact-RC Git blob identities; README is packet metadata. The separately committed nested checksum file also matches Git and verifies its five entries.
- GPT's preview rev 2 recheck/evidence are filed byte-identically to the originals. All **71** entries in that zip's internal checksum manifest verify.
- `docs/BACKLOG.md` is the latest master before this review: **59,542 B**, SHA256 `3e77afbd9e64f0de010997a0114473447ef0822a269c2de42000fd7546a0bd41`. SPEC-013, SPEC-014 and SPEC-015 are preserved under ME-010. No concurrent spec is lost.
- Against the current 208-path release, only `timeline.html` and `timeline.js` change. The only additions are `timeline-tiles.css` and `timeline-tiles.js`; no path is removed. Other served paths, including the R4 catalogue and shared stylesheet, remain unchanged. No hub/Worker/R2 change.
- The four served Timeline files remain the independently rechecked preview bytes: HTML 74,923 B (+1,009 outside generated region), module 78,004 B (+1,143), new host JS 11,671 B and CSS 3,161 B. Caps and SRI are unchanged from the passing recheck. The R1 repair and its limits are not reopened by this records-only RC.

## Exact pins and independent manifest checks

| Item | Path | Bytes / SHA256 |
|---|---|---|
| RC manifest | `reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json` | 34,349 B; `670a11eaf2b1837cebc6dcaf5d4ea42ab567c357b04941320d5d1243a5589c11` |
| Pinned live verifier | `reviews/evidence/2026-12-19-timeline-tiles-rc-live-verify.js` | 26,053 B; `9239ce6ba704af570db7c35daaffa76d22ce7271bd5eb02e2c493e8241a0f711` |

GPT independently checked all **210 file lengths and SHA256 values** against a fresh served-path Git archive of the exact RC. The complete root/covered-asset inventory was compared with the Git tree, so an unlisted eligible root/covered-directory asset is not silently omitted. The manifest tool on that clean export reports:

`equal: 210 paths; added 2, changed 2, removed 0`

This export contains the full served inventory, the manifest tool and old/new pins; it is not a full repository/archive export. The manifest's base identity, changes, code candidate, expected values and the verifier's embedded 210 tuples all agree. The verifier's code-candidate field correctly names the served preview `b2ed7442…`; Chad's approval must name the **RC head `e486786b…`**, which includes the release records and pins.

GPT also executed the **unchanged pinned verifier source** with local file-backed fetch responses. Normal and restored runs pass **210/210 with manifest_ok true**. Each of the four Timeline-file alterations produces exactly its own failure, with 209/210 passing. A manifest alteration makes manifest_ok false while all 210 file checks remain passing. This is fresh functional verifier testing, **not browser, HTTP/cache, CDN or live-site verification**.

The scripts, exact source identities and fresh results are retained in the review evidence. Claude's supplied browser-local verifier run reports the equivalent normal/tamper/restoration outcomes; GPT did not rerun that browser harness.

## Delivery evidence assessed

The committed cache harness uses a real local HTTP server and browser cache, with no Playwright routing. It supplies a 600-second cache header, a fixture of the committed R4 catalogue and blocked external fonts. This tests local cache behaviour, not GitHub Pages' deployed CDN.

The hash-bound JSON contains **18 scenarios / 67 checks / 0 failures**. GPT inspected its assertion paths and results; these browser executions are **Claude's runs**, not newly repeated GPT browser runs. Evidence covers:

- Fresh candidate at 1440, 1024 and 390: new module executing; active host; panel, inline and sheet entry open/close paths.
- Main cached, then reload or navigation to a new page URL: the new module's query key is fetched and executed, with the host active.
- Fresh/cached `?design=full`: host code does not run; the new module keeps the released panel behaviour, including at 1024. The fresh/main-cached cases also assert no host requests.
- Whole old main page retained within its cache lifetime: old behaviour stays coherent until revalidation. This is an expected deployment delay, not an immediate-update guarantee.
- Negative control retaining the old module key: the cached old module is reused, demonstrating the purpose of the changed key. This scenario checks module delivery; unlike the positive/mismatch cases, it does not perform an entry-open/close assertion.
- New page with old module: the existing build guard turns the axis off, all lists remain available, and the entry works from its list. This is a degraded fallback, not a fully functioning new axis.
- Missing or SRI-mismatched host files: host stands down and released entry behaviour remains available, including a missing-host phone case.

### Private-preview cache caveat is acceptable for this RC

The host URLs retain the rev 1 private-preview query key while the host bytes/SRI changed. A browser primed on that private preview can therefore receive cached bytes that fail SRI and fall back to the released layout. H/H2 record that outcome explicitly.

The current released site has no such host URLs; its prior pinned inventory and page establish this. The tested public transition is **main → RC**, which passes. No evidence here requires changing the served files and restarting the RC solely for an unreleased tester-cache state. Do not claim the preview-cache case yields the new host, and do not generalize this into permission to reuse keys for future public host changes. A tester can use a fresh context or revalidate its cache without changing this candidate.

## Retained limits and remaining owner decision

The passing preview's accepted design, D9(b) toolbar fallback, older layout/screenshot attribution, unresolved phone first-screen position and scientific catalogue meaning remain unchanged. Rev 1 position figures are historical measurements, not fresh rev 2/RC geometry proof.

Released regression failures remain carried: timeline-ui 1, travel-ui 1, mixed-assets 11, finds-ui 3 on the preview (main has the additional build-key artefact). Host-on adds the six old-panel assertions superseded by D3(d). No fully green regression claim is made. Broad behavioural suites were reused because the served bytes are identical; no unrelated repair is requested.

**Still untested here:** real phone touch/rotation, Safari, screen reader/VoiceOver, physical wheel, true browser zoom and live Pages behaviour. The RC record §5 explicitly leaves any device-test deferral to Chad; Sun's prior deferral applies to Sun only. Before release, record Chad's Timeline decision to complete the bounded smoke or explicitly defer it as untested. Do not silently mark those checks passed or inherit a deferral. Live verification remains required after an approved deployment regardless of the device decision.

The candidate's private-material scan reports no matches in added text lines. That is a bounded supplied scan, excluding filed evidence zips, not a claim that the entire repository or all historical evidence is free of private material.

## Next actions and approval boundary

1. File this exact review and evidence unchanged, with hashes checked.
2. Update the same ME-045 register with this exact-RC PASS; preserve all ME-010 specs and unrelated rows. GPT's latest master includes that reconciliation; Claude's RC adoption was correct at its stated point in time.
3. Record Chad's Timeline device-smoke disposition. Production remains held for his own approval naming **`e486786b18cfa8750bf3491bd443212ae7e0cf89`**.
4. After approval, preserve the candidate served bytes through merge, wait for successful Pages deployment, then run the pinned verifier unchanged on the live site. Require **210/210 and manifest_ok true**, record exact merge/build/time and request GPT's bounded post-release review.

No new code departure, data acquisition, provider contact, spend or design decision is requested. This PASS does not itself merge, deploy, close ME-045 or approve another tab.
