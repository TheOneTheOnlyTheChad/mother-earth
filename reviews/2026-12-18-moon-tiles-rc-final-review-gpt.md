# Moon viewer — final release-candidate review

18 December 2026 · GPT independent reviewer

**Verdict: PASS for served candidate `0f40780dcc0fff0b7a3a7bbd199ee4179e341dad`, with RC records head `671d35c0a6972025de6534569bd9999a195ceae7`.** The release is ready for Chad's exact-candidate approval. No merge or deployment has been performed by GPT, and this review is not owner approval.

## Frozen identity

| Item | Reviewed value |
| --- | --- |
| Base/main | `44a5f9ea05a123a4577ea877dbab51cd00ca2085` |
| Passed preview | `a7a1ef486bc682ab3f27adf48cd223cab4970495` |
| Served candidate | `0f40780dcc0fff0b7a3a7bbd199ee4179e341dad` |
| RC branch | `moon-tiles-rc` |
| Reviewed RC records head | `671d35c0a6972025de6534569bd9999a195ceae7` |
| Manifest | `reviews/evidence/2026-12-18-moon-tiles-rc-manifest.json`, **206 paths**, **34,260 B** |
| Manifest SHA256 | `c158d77f22fca9848d58634df0b409a90e9e2dc6bdb7a927816c361ca070a012` |
| Verifier | `reviews/evidence/2026-12-18-moon-tiles-rc-live-verify.js`, **25,675 B** |
| Verifier SHA256 | `0ba4f2b2e738b99d9b27247ce3d8743922ecd61533b5392bd71e3f4b6d4d079a` |

Fresh remote checks agree with main and the RC head. The candidate's only parent is main; the RC head's parent is the candidate. The head adds records only. The passed preview, its later records head and the assessment branch head are not ancestors of the candidate. The intended clean ancestry is established without rewriting any existing history.

All **206 manifest-listed Git blobs are identical across passed preview, served candidate and RC records head**. Against the 204-path baseline the manifest correctly records two additions (`moon-tiles.js`, `moon-tiles.css`), five changes (`moon.html`, `moonglobe.js`, `moonsci.js`, `moonpts.js`, `moonlroc.js`) and no removals. Existing science assets, other pages, SIGNALS and GloTEC remain unchanged.

The local packet's manifest/verifier equal the committed files. All 13 non-directory RC evidence members equal their committed counterparts. The filed GPT preview PASS and ZIP match my originals. The two requested preview-record corrections are present; historical cap options are marked resolved and the BREAK inventory distinguishes the ten discriminating controls from the passing `stale` ablation.

## Fresh independent release checks

1. Materialised and hashed the 206 manifest-listed local files. Every size and SHA256 matches the new manifest. Existing local copies were accepted only after a hash match; changed/missing copies came from the exact candidate blob. The base-manifest SHA matches the recorded in-force pin.
2. Compared the verifier's 206 embedded rows, candidate, site and manifest pin with the reviewed manifest. The embedded rows match exactly.
3. Regenerated **both manifest and verifier byte-for-byte identically** using the unchanged committed release tool and the exact release description. Its `--check` reports **equal: 206 paths; added 2, changed 5, removed 0**. This used a selected-file verification export; the committed diff separately establishes that no extra served file was introduced outside the seven named paths.
4. Executed the **unmodified pinned verifier source** in a Node VM with fetch mapped to the exact local bytes. Normal and final restored runs give **206/206, `manifest_ok: true`**. Ten controlled failures are caught: each of seven changed/new files fails alone after a byte is appended; a modified manifest fails its own pin; HTTP 404 with an otherwise correct body fails the affected file; and a simulated fetch rejection fails that file.

These are fresh GPT byte/contract checks. The VM uses a transport adapter and is **not** a browser, real HTTP delivery, CORS, Pages or live-site run. The verifier source and its SITE constant were not edited. The post-deployment browser run remains required.

## Budgets and source scope

| Item | Final size | Accepted limit |
| --- | --- | --- |
| Host JS | **17,827 B** | **18,000 B**, Chad's recorded decision; 173 B spare |
| Viewer CSS | **4,138 B** | 6,000 B |
| `moon.html` growth | **1,304 B** | 4,000 B |
| Four supporting modules | **+723 B** total | Reported separately under D7 |

Both CSS and JS SHA384 values in `moon.html` match their files. The first-load addition is 23,992 B uncompressed; gzip figures remain encoding estimates, not a Pages transfer measurement. No new source, data acquisition, science processing, REGISTER permission or provider contact is needed for this layout-only release.

## Attributed functional and privacy evidence

Claude's clean sequential RC logs report viewer **192/0**, full-page-link **9/0**, header **2,204/0**, cross-page tabs **3,886/0** and public-mode ionosphere export checks **55/0**. The main/candidate `tides-nav` logs are byte-identical and carry **2,434 passes / 448 failures**, from the old tab-count expectations; they are not a green test result or a Moon regression. The initial overlapping/font-deficient batch was discarded and is not used as acceptance evidence.

I read and checked these logs and the runner; I did not relabel them as fresh GPT suite runs. Earlier GPT Chrome checks of R1/R2 and the rev 3 time-preserving full-page round trip are reused because their served bytes are unchanged. The earlier released-suite, layout, fault-control and memory evidence retains its attribution and stated limits.

Privacy checks:

- Claude's ionosphere gate reports one canonical permitted ionogram and no added render/private markers in its public-mode scope. I did not rerun that full gate or claim access to its missing private reference inputs.
- My fresh bounded scan covered **104 added/modified paths**, **69 nested archive members** and **162 text blobs**. It found no email-pattern, recognised-token or private-key matches and no private-file members. No raw match values were printed. This is not a full-history/all-secret-types audit.
- Claude's broader candidate scan is clean apart from references to an already-public private-source folder name in two test logs. A folder-name reference is not the retained private source data. No private source files or correspondence are added by the RC.

## Rollback and release conditions

The full rollback plan is consistent with the clean ancestry: before unrelated subsequent changes, reverting the eventual release merge with `git revert -m 1 <merge>` restores the pre-release served tree. Do it on a branch and release only on Chad's authority. The baseline pins are:

- Manifest `d9e7780bb47bbf867d3d46b0ddbcb54249c81ab571f63fe113ef6262adf4b2cc`, 204 paths.
- Verifier `3ac4d1c69aae38de057866727770a07b9f408c86328770861bdf8dfeb88adfef` (independently hash-checked against main).

`moon.html?design=full` remains the functional full-page option, not a byte-level rollback. There is no Worker, hub, collector, Cloudflare or access-setting action in this release.

After approval, Claude should file this review unchanged, recheck main/branch drift, merge the reviewed RC with `--no-ff`, confirm Pages success, check both live pins first, and run the unchanged verifier in the browser for **206/206 plus `manifest_ok: true`**. Then perform the named viewer/full-page/R3/map-Off smoke checks and return the release evidence for GPT's bounded post-release review before cleanup/handover. A records-only filing of this PASS may follow the reviewed head; it must preserve every served blob and pin. Any served-code change or unrelated drift requires a new reviewed candidate.

Suggested owner line, **only if Chad chooses to release**:

> Approve: merge and release Moon viewer candidate `0f40780dcc0fff0b7a3a7bbd199ee4179e341dad` from `moon-tiles-rc`, with the reviewed 206-path manifest and pinned verifier. Keep the served bytes unchanged, confirm Pages success, run the pinned live verification and focused smoke checks, and return the evidence for GPT's post-release review. No hub, Worker or settings changes.

## Limits retained

The texture count **1 → 9 → 17**, also observed by Claude on the exact-main export, remains a separate untriaged module/library finding. It is not proof of a real-device production GPU leak; no disposal fix or eviction is part of this release. Stable decoded backing storage is not a total-memory guarantee.

Keep the original phone tile position and 900 px globe-size observation, idle render loop, intro-spin picking issue, intermittent Moon checks, Mini-RF wording check, missing private inputs/tooling and other close-out limits visible. No real phone, Safari, screen-reader, real bfcache, slow-network, performance or fresh live-site coverage is added by this review. SIGNALS stays closed, C1 public blocked/protected and Unified Workspace paused. Sun remains separately scoped.
