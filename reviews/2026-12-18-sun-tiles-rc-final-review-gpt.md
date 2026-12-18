# Sun viewer — final release-candidate review

18 December 2026 · GPT independent final RC review

**PASS for served candidate `31b8784345b0748c7f1baf30fe304e280113008e`.** The RC cache correction closes the remaining release requirement. Ready for Chad’s exact-candidate approval. No merge or deployment was performed by GPT.

## Exact release identity

| Item | Verified value |
| --- | --- |
| Served candidate | `31b8784345b0748c7f1baf30fe304e280113008e` |
| Sole candidate parent / unchanged main | `8bfffe226cab505643e2e196088f78ed8c3b78b8` |
| Reviewed RC branch head | `942cd372768f272a970b653bb6c4900e781eb4e9`, direct records-only child of the candidate |
| Passed preview | `65b6e72f1bb59c466669e4043023e7cbe63d20fd` |
| Manifest | `reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json` |
| Manifest SHA256 | `6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c` |
| Pinned verifier | `reviews/evidence/2026-12-18-sun-tiles-rc-live-verify.js` |
| Verifier SHA256 | `76c58a2de0f3497dc3dbb7af03962b71d34325effda584d633c905aa2c97cb86` |

Fresh remote reads agree with main and RC head. The working review checkout was clean. All twenty packet checksum entries pass; the packet’s pins and RC record equal the reviewed branch head. GPT’s preview rev 2 recheck and zip are filed byte-identical to their originals (`f31e79ab…ca40e`, `fa10ea53…bbeb0`).

The candidate is one commit directly on main, with no preview/assessment branch commits as ancestors. Every one of the 208 served Git blobs is identical between candidate and reviewed RC head. Records/pin artifacts are in the later records commit. This review names the served candidate separately from that branch head.

The superseded `d4fd554d` build is explicitly retired in the RC record. Claude states its served bytes were the same and that all candidate checks were rerun after rebuilding the stale records. I did not review or approve that superseded identity; the independent checks below bind only `31b87843`, so this PASS does not rely on a result bearing the old candidate identity. Claude’s suite-run chronology remains attributed to his record, rather than inferred from the bare count logs.

## Served scope and preservation

Against main, the manifest has **208 paths: 2 added, 4 changed, none removed**:

- New: `sun-tiles.js`, `sun-tiles.css`.
- Changed: `sun.html`, `sunglobe.js`, `wisprstill.js`, `parkerdata.js`.

Against the passed preview, the **only served difference is three `sun.html` script query values**: sunglobe, Parker data and WISPR all use `?v=202612181930`, distinct from main. I constructed that exact three-replacement HTML and compared it byte-for-byte to the candidate; it equals it. The host, stylesheet, module code, scientific text, data assets and shared `craft.js` remain as passed. The two requested preview-record wording corrections are present.

Both SHA384 host/style fingerprints match. Sizes remain host **13,308/14,000 B**, CSS **3,206/5,000 B**, HTML growth **1,130/3,000 B**, supporting modules **2,176/2,200 B** (24 B spare), shared `craft.js` +0. Chad’s module cap and retained phone jump-link layout are carried as recorded decisions.

## New independent verification

1. **Actual source hashes:** read and hashed all **208 candidate Git blobs**, checking actual bytes and SHA256 against the pinned manifest. **208/208 match.** This is a Git-source check, not a live HTTP result.
2. **Inventory and reconstruction:** rebuilt the path inventory from the exact candidate tree and in-force base manifest, using the independently measured hashes. Root/data counts, file order, changes, base binding and candidate identity match. The reconstructed manifest is **byte-identical** to the pin. The unchanged manifest generator’s verifier template regenerates a **byte-identical** pinned verifier. I did not rerun the clean-export CLI `--check`; Claude’s run is separately supplied.
3. **Pinned-verifier logic:** ran the exact unmodified verifier source in a restricted Node VM with a Git-backed, in-memory fetch adapter. The candidate, manifest URL/hash and all embedded expectations bind correctly. **208/208 and manifest_ok true.**
4. **Controls:** altered one response byte for each of the six added/changed served files. Each produced **207/208 with exactly that path failing**. Altering the manifest response set manifest_ok false while file checks remained 208/208. Restoring responses returned **208/208, manifest_ok true**. No file or production bytes were changed by these controls.

These tests use actual Git bytes and a controlled response adapter. They are not a browser, local HTTP-server or live-site verifier run. Claude supplies the separate local HTTP/browser verifier result and controls; they agree with the independent outcomes.

## Cache requirement closed

I audited the cache harness source and all **46 recorded assertions**. All are true; the scenarios use a real max-age=600 HTTP server and the browser’s own cache, with no Playwright request routing. Controlled local HTTPS fixtures provide the hub/library responses in isolated Chromium. This is sound local cache evidence and avoids the cache-disabling interception problem.

- Fresh RC and both old-cache candidate arrivals fetch the three **new module URLs**, expose the new APIs, commit Reference with truthful host labels, preserve explicit WISPR Show and display the still only after Show.
- The passed preview used as a negative control reuses main’s old URLs and reproduces the exact stale composition: active viewer, missing APIs, “starting” and no Show. This demonstrates that the test detects the defect rather than merely finding an image.
- Fresh and old-cache **real `?design=full` navigations** fetch the new module URLs, load no host files, set no deferral, offer no Show button and retain WISPR scroll loading.
- A still-fresh cached copy of main’s HTML stays a coherent old page until revalidation in the recorded scenario. This is a disclosed cache limit, not an immediate-update promise.

The incorrect fallback claim and the “both whole caveat blocks are required by R1” wording have been corrected. The cache gate is closed for the candidate. Production CDN behavior, refresh frequency and cross-browser cache behavior remain unmeasured. No new browser/cache run was made by GPT at RC; our earlier native Chrome observations are reused only for the behavior they actually covered.

## Supplied exact-candidate checks and reused evidence

Claude’s record assigns these new runs to `31b87843`, after supersession:

| Check | Recorded result |
| --- | --- |
| Clean-export manifest check | equal: 208; added 2, changed 4, removed 0 |
| Local pinned verifier and controls | 208/208; six single-file failures; manifest negative; restored 208/208 |
| Fresh/cache/full-page suite | 46/0 |
| `wispr-still-ui` | 22/0 |
| Focused viewer suite | 173/0 |
| Header / tab suites | 2,204/0 and 3,886/0 |
| Private-material scan | no new private content or credentials reported; matched contact/path strings already on main |

I reviewed the evidence and code delta; I did not rerun these UI suites. No changed/new provider asset or private prototype content is in the served delta. The previously reviewed GPT zips and public Sun screenshots are disclosed binary record additions, not served-feature data.

Reuse is properly bounded: old released Sun suites, layout/phone observations, thirteen breaks and screenshots remain attributed to Claude at `ad85809d`; R1/R2 controls and E1 memory remain attributed to `65b6e72f`. The old WISPR suite is superseded by the fresh exact-candidate 22/0. No executable code changed after the passed preview, so repeating unchanged memory and all deliberate breaks is unnecessary. The carried Moon `skycraft-ui` stop is not repaired or reclassified by this release.

## Release and post-release requirements

After filing this PASS and evidence unchanged, the merge tip may gain records-only review filing. Before pushing production, confirm its **208 served blobs and both pin artifacts remain equal to this reviewed RC** and that main has not drifted incompatibly. Any served delta beyond the approved candidate requires review.

On Chad’s exact-candidate approval: merge/release, confirm Pages success, fetch both live pins and verify hashes first, run the pinned **208-path live verifier**, and save its actual raw result object. Preserve failed attempts and rechecks separately; do not reconstruct response rows from expected manifest data. Perform bounded live checks of the viewer/new module URLs, explicit WISPR Show and keyboard focus, real full page, and the current-time full-page link. Return post-release evidence to GPT before cleanup or branch retirement.

Rollback remains the reviewed merge revert on Chad’s line, returning to the 206-path Moon pins; `?design=full` provides the full-page route. No hub, Worker, collector, Cloudflare or settings change is part of this approval scope. C1 protections/public block, Unified Workspace pause, `sun-isois-proto`, hub 0.6.26 and the other carried findings remain intact.

## Limits carried

Phone tiles start at the previously measured 2,862 px at width 390; the top chooser link is the accepted route. Memory remains a bounded instrumented desktop/SwiftShader comparison, not real GPU/device allocation. The hidden-control blur-to-body test is emulated in Chromium. Real phone, Safari/Firefox, touch, screen reader, real bfcache, slow-network delivery, production Pages caching and performance are not established by this review. Idle rendering, existing recent prefetch, source/science caveats and the separate Moon texture finding remain carried.

## Evidence

Companion zip includes this report, exact pin files, reviewed RC record, identity/ancestry/packet checks, 208 actual Git hash results, independent verifier/control and reconstruction outputs and sources, cache-evidence audit, and the supplied bounded RC text evidence. Every payload is hash-checked and zip integrity checked. No provider image/audio bytes, credentials or private prototype copies are added.

**Suggested owner line, only if Chad chooses to release:**

> Approve: merge and release Sun viewer candidate 31b8784345b0748c7f1baf30fe304e280113008e from sun-tiles-rc, after filing GPT’s final RC PASS and evidence unchanged. Preserve the reviewed served bytes and pins, confirm Pages success, run the pinned 208-path live verification and focused smoke checks, and return the raw evidence for GPT’s post-release review before cleanup. No hub, Worker or settings changes.
