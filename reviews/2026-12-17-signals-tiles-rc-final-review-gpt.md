# SIGNALS tiles RC — final independent review

17 December 2026 · GPT · **REVISE R1 before production approval**

Candidate **`e88bdba43d2a6131bb8ca016a5c351c40e11628c`**, RC head **`ef3ef24003f35bfbfada78631c80c99e2cd9eb93`**, branch `signals-tiles-rc`. Main remains `d5a9e2f74c6c878aeb0cf33ee468426ddb01deaa` at the remote check. No approval line is recommended for this candidate yet.

The candidate has the intended clean ancestry, correct content/pins, bounded retention and working script/startup fallback. One material part of the default-viewer fallback is missing: a stylesheet fetch or integrity failure still starts the host and hides the full page. Fix that narrowly, refresh the exact candidate/manifest/verifier and return for a focused final recheck. The passed subject layouts/lifecycle/science do not need another design round.

## R1 — viewer CSS failure does not preserve the full-page fallback

**Independent browser reproduction on the exact local RC export:**

| Case | Result |
| --- | --- |
| Normal default `signals.html` | Viewer starts; shell uses grid layout and the selected/full-page links are correct. |
| `signals-tiles.css` returns HTTP 404 | Viewer script still starts, body has `st-on st-home`, host shell remains, 16 hosted sections are hidden, shell display becomes `block`, and there is no fallback banner. |
| Same CSS served with a changed byte, failing its unchanged SRI pin | Same unstyled host and hidden sections, with no fallback banner. |
| Viewer JS returns 404 | Honest fallback banner, no host, all 17 original main sections visible. |
| Viewer JS fails SRI | Same successful full-page fallback. |
| Controlled throw after the first startup route, with the modified script response correctly repinned | Rollback restores all 17 original sections and gives an honest fallback banner. |
| Explicit `?design=full` | No viewer script/CSS elements; all 17 original main sections visible. |

Visual inspection confirmed the CSS-failure state: the two tile rails collapse into long inline link text, controls run together, and the intended central layout is absent. The normal control shows the expected grid. No screenshot is bundled in this evidence.

**Cause:** the default bootstrap at the end of `signals.html` (around lines 959–963) appends the stylesheet and immediately appends the self-starting host script. Only the script has an error handler. The stylesheet has neither a success barrier before host startup nor a failure path. Therefore the host can move/hide the original sections after its CSS was rejected. The RC record §2 says either viewer file failing fetch/fingerprint gives the full page; the actual CSS path does not.

**Required:** confirm successful stylesheet load/integrity before initializing the host. On CSS fetch/integrity failure, retain the original full page with a truthful notice and working section links/Open buttons. Keep failure handling terminal so late load/error callbacks cannot later start a partially failed viewer. Preserve the existing JS-failure and guarded-startup rollback behavior. A bootstrap-only fix can satisfy this; no subject module/data/layout redesign is requested.

**Focused checks:** normal default, warm-cache normal, CSS 404, CSS SRI rejection, delayed CSS success, JS 404/SRI failure, partial-start failure, and `?design=full`. While CSS is pending the original page must remain usable; after failure all 17 original main sections remain visible. Selection must still request no subject data. A deliberate bypass of the CSS-success barrier must fail the new checks. Retain the cap and existing anchor checks. Refresh the served candidate, manifest and pinned verifier after the fix; do not reuse this candidate's approval identity.

The existing `layout-css-off` break mutates a valid stylesheet and repins it; that checks layout when CSS loads, not this missing/rejected-file bootstrap path. The 517/0 and 44/44 logs do not establish CSS-failure fallback coverage.

## Checks passed / reusable evidence

### Exact payload, scope and ancestry

- All six packet checksums match. All 204 served ZIP members match the candidate's Git blobs, the RC head's corresponding blobs, and the manifest's exact bytes/SHA256. The records ZIP also matches the head's Git objects.
- The manifest is **204 paths**, **2 added / 21 changed / 0 removed**, with 181 unchanged paths relative to the independently retained GloTEC baseline. The two additions are host JS/CSS. No provider asset, other page or hub code changes appear among the served differences.
- Manifest SHA256: `5178ddbd94a994e39791d3b1a9c29dbed2ff42b7e1cb8cc2c3549b00f182069b`.
- Verifier SHA256: `09d60b32174f89b000773a3296438a8e20559b291e4a63bb41d072bb209381d7`. It embeds exactly the same 204 path/byte/hash entries, the correct candidate and manifest hash.
- Main is an ancestor of the candidate. Preview refs `679f4071`, `fff0906d`, `ffd1c02c` and design head `2dd13794` are not ancestors. The excluded screenshot is not being merged through that preview ancestry. No history was rewritten by GPT.
- Every served file after the candidate remains identical at the RC head. Later commits change tests and records. The readable module deltas reconstruct **all 20** listed modules/integration files exactly from the declared main baseline; current section modules remain the previously reviewed bytes. The new bootstrap and small host route/cap/copy changes were separately inspected.

### Verifier and controls

Independently executed the **unchanged pinned verifier source** in a Node VM with WebCrypto and an explicit fetch-origin redirect to the exact localhost export (not a live/browser verification):

- Normal: manifest_ok true, **204/204**, no failures.
- CSS byte tamper: manifest_ok true, **203/204**, only `signals-tiles.css` fails.
- Manifest byte tamper: manifest_ok false, **204/204** content files pass.

This is a disclosed execution adapter, not a claim of production delivery. Claude's broader 24 tamper controls and second-clean-export comparison are attributed evidence. The record correctly defines the 24 as 23 changed/added paths plus the manifest; the hand-back's phrase “24 changed or added files” should use that precise count.

### Browser and retention

Fresh in-app Chromium on localhost, real UI controls and read-only DOM inspection:

- Bare default viewer and normal grid layout; explicit full-page route as above.
- Loaded magnetic, spectral, radio and solar sequentially through their own Open buttons with `?cap=15`. The visible diagnostics show `solar, radio, spectral · cap 3`; magnetic is released with the truthful cap-three message. No audio elements are playing.
- Existing `signals.html#glotec` opens both GloTEC explanation and permitted ionogram sections and focuses `glotec`.
- Script-fetch/SRI failure and post-route startup rollback restore the full page as above.

The prior independently reviewed layouts, no-autoaudio, cancellation, eviction and ionogram regeneration evidence remain applicable where the source bytes are unchanged. The active ionogram round-trip assertion remains in the test source; it was not converted into a historical row.

### Gates, caps, costs and attributed suite results

The named owner-accepted caps remain in force; this is not a request to decide them again. Host JS+CSS remains 39,123 B against the accepted 42,000 B. Default retention 3 is implemented with the query clamped to 1–3. The readable-delta successors and retained historical comparisons are consistent with the reviewed module changes; no new candidate-only hash baselines were substituted for active build logic.

Claude's logs report focused **517/0**, **44/44** deliberate breaks, active ionogram **55/0**, GloTEC **102/0**, and historical gates **66/0**. Other section suite results pass or match the disclosed main failures. The S1 comparison has four carried failures; Timeline's one failure and the missing globe.gl dependency for Animals are also disclosed, not represented as clean passes. I inspected the relevant test source/logs and did not rerun that full suite matrix.

Page accounting is attributed to Claude's local uncompressed run: default first visit +47,727 B versus main, full-page route +8,604 B, with no subject data requested. The qualified per-subject opening and canvas/heap readings remain carried; these are not total-memory or session ceilings.

## Return path

File this review and image/payload-free evidence unchanged. Fix only R1 and its focused controls; update affected size/accounting records if the bootstrap grows, regenerate the release manifest/verifier from the new exact candidate, and return the new head/pins for focused review. Keep the accepted budgets and all current source/privacy/lifecycle gates intact. No new science/data acquisition, provider contact, other page work or broad redesign is requested.

Once that candidate passes, Chad can approve its exact merge/publish action. Then require a fresh drift check, Pages build, live manifest/hash verification, pinned verifier and focused default/full-page/anchor/Open/off/no-autoaudio checks before cleanup and handover. The next page remains Chad's separate selection.

No merge, deployment, cleanup of project branches or history rewrite occurred. Main/hub remain unchanged. Real phone, Safari, Firefox, touch, screen reader, Pages delivery and total memory are untested here. Unified Workspace stays paused; R12 parked; C1 blocked/protected. Carried dates: XRS from 18 December, organic soil around 25 December on its existing process, ATAP after 15 January 2027 drafted to Chad first.
