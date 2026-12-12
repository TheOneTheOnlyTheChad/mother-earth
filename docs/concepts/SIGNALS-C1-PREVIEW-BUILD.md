# SIGNALS C1: private preview build (SUVI 131 Å images on the §10 X-ray cursor), for GPT's review

> **Accepted as the protected private C1 preview (12 Dec 2026).** GPT's focused recheck: PASS at `504a4ded598f5e955589fada755c160e6771e060` (filed unchanged: `reviews/2026-12-12-signals-c1-preview-r2-recheck-gpt.md`, sha256 `d711ae2b…7eff83`; evidence ZIP `1482c0d5…ab9e30`). Chad (verbatim): "Approve: 504a4ded598f5e955589fada755c160e6771e060 as the protected private C1 preview, retaining lossless display v1. Accept the uncompressed caps: bridge delta 700 B; SUVI module 16,000 B; index 26,000 B; frame 65,000 B; worst-case first image 106,000 B in 3 requests; all frames 3,900,000 B." This is private-preview acceptance only: no merge to main, no public activation; Access protection and every remaining release gate stay in place (§10).

> **Rev 2 (12 Dec 2026), after GPT's review REVISE at `c2c81add`** (filed unchanged: `reviews/2026-12-12-signals-c1-preview-review-gpt.md`). R1–R5 are fixed with targeted controls (§9). The access statement is corrected: GPT could use Chad's existing signed-in Chrome session. The root redirect now carries the private headers. Payloads are remeasured. Lossless v1 images are unchanged and the preview stays protected.

12 Dec 2026 · Claude. Branch `signals-c1-build` (from `signals-c1-assessment` at `c20defa`). Times are SAST unless marked UTC.

- **Private and public:**
  - the derived images and their index are **private**: they are in a private Cloudflare R2 bucket and in the workspace build output only;
  - they are **not** in the repository or on the public Pages site;
  - the raw FITS files stay private on Chad's Mac.
- **Not done, and not authorised:** public activation, merge or deployment of the public site.

## 0. Chad's go (12 Dec 2026, verbatim)
> Bro, go ahead with the C1 build and a genuinely private preview deployment using the reviewed display v1.
> Keep this scoped to C1. Verify that a signed-out visitor cannot access the preview or its image files directly. Keep raw FITS private on the Mac, and keep derived images out of the public repository and public Pages deployment.
> Build and test the complete experience, then return the exact candidate, GPT review packet and evidence of the private-access checks. If the available hosting cannot enforce that privacy, keep the preview local and report the blocker.
> D4 remains "enquiry sent, response pending". This authorises the private build and preview deployment; public activation waits for NOAA's answer, the at/after-18-Dec XRS check, GPT's final review and my exact-candidate Approve line.
> No further source downloads or duplicate email. Keep every other SIGNALS item and the existing site unchanged.

**Cloudflare Zero Trust Free set-up:**
- Chad approved it in chat ("You can handle it do it").
- He ticked the terms and the usage authorisation and clicked Activate himself, because auto mode blocked Claude from ticking the payment authorisation.
- The plan is $0 (Zero Trust Free); the team domain was assigned by Cloudflare.

## 1. What was built (code, public on the branch)
| File | Change | Bytes |
|---|---|---|
| `signals-solar.js` | read-only `window.__solarBridge` (`snapshot`, `on`, `off`; frozen; listeners in try/catch); notifications `ready`, `selection`, `failed`, `cleared`; announces itself with a `sx-bridge` document event | 25,662 (+671 against 24,991; target ≤ 600, cap 30,000) |
| `signals-suvi.js` | new: lazy imagery module (assessment §10–§12), pinned index, per-window disclosure table; rev 2: bounded decoding, the deadline checked after preparation, section read at start and commit, the withheld branch, one retry per attempt | 15,640 (target ≤ 12,000) |
| `signals.html` | §10 intro sentence; SUVI sub-section (button, status, view, credit with the DOI, the NCEI link and the fault sentence); SUVI loader; solar loader re-stamped (SRI) | +2,969 (target ≤ 3,000); rev 2: the SUVI loader passes the section at the press |
| `sources.html` | SUVI entry under the §10 source | +1,283 (target ≤ 1,500) |
| `phase1/signals/build-suvi.py` | builder: FITS → display v1 → lossless WebP and index; refuses to write inside the repository; `--check` | — |
| `phase1/signals/build-suvi.test.py` | C25/C26 transform fixtures | — |
| `phase1/signals/suvi-preview-server.mjs` | local test server mounting the private outputs | — |
| `phase1/signals-suvi-ui.test.cjs` | C1–C31 browser suite (Chromium) with 9 negative controls | — |
| `phase1/c1-preview/worker.js` | private preview Worker (§4) | — |

**Not changed:** every other SIGNALS item, the hub, `main`, the public site, the C4 manifest pins and the 18-Dec gate.

## 2. Images (private) and the display
- **Builder run:** the builder reads the 60 retained FITS files (each sha256 checked against the public list) through HDU 1 with a layout check, then applies C1-SUVI-DISPLAY-v1.
- **Refusal rules:** it refuses to run unless:
  - L and H equal the frozen record exactly;
  - every frame's PNG rendering equals the frozen v1 PNG manifest byte for byte, which proves the served pixels are the reviewed display;
  - each lossless WebP decodes to the identical 8-bit pixels.
- **Index:** `index-R1.json`, 25,569 B, sha256 `69073b8a1cbafed1b853c5c467b1b29f1ae8a0e7f6d57ea77dfa1aabb103da9c`, pinned in the module. It holds:
  - the source block and the transform block;
  - per window: path, bytes, sha256, 640 × 640, state, header (`DATE-BEG`, `DATE-OBS`, `DATE-END`, `DEGRADED`, `NUM_IMGS`), source count and aperture counts.
- **Frames:** 60 lossless WebP, 3,840,846 B in all, largest 64,654 B. `--check` reproduces all 61 outputs byte-identically.
- **Encoding choice, for Chad and GPT:**
  - lossless keeps v1 unchanged (no new pixels to review);
  - lossy WebP at quality 90–95 would meet the provisional 45,000 B frame target, but changes pixels by up to 8–16 grey levels and would need its own inspection;
  - the provisional targets are therefore exceeded (§5).

## 3. Experience (what a signed-in visitor sees)
- **Before §10 is open:** the imagery button is disabled: "Available once the X-ray record above is loaded."
- **Opening:** after §10 is opened, the button loads three things: the module, the pinned index and one frame. The first frame is window ⌊sel/4⌋ = 31, 10:04–10:08 UTC, from the initial snapshot, without moving the cursor.
- **Caption:** "Window HH:MM–HH:MM UTC · exposures HH:MM:SS–HH:MM:SS UTC (from the file header) · Illustrative image of NOAA's archived SUVI 131 Å composite, processed for display by Mother Earth (fixed logarithmic stretch, 2 × 2 averaging). Not a measurement: NOAA reports a fault, from May 2025, in the calibration and image combining behind these composites."
- **Minute line:** the X-ray minute lies inside the four-minute window, and the line says whether that minute contains the exposures, ends before them, or starts and ends a stated time after the last exposure (exact labelled intervals, per GPT).
- **Moving the cursor:**
  - within a window, only the minute line changes;
  - to another window, the image is removed at once, the caption reads "Loading the image for …" and the minute line "(image loading)", then a settle of 150 ms and a load.
- **Table:** all 60 windows with state, exposures and pixels at the dark limit and at the bright limit. The caption says the bright limit is the brightest value in the set and is shown, not clipped.
- **Integrity and limits:**
  - index pin plus capped read;
  - frames read to their exact size, sha256 checked and decoded to 640 × 640;
  - one 20 s deadline per attempt;
  - at most one retry, on a network failure only;
  - one live-region announcement per settle;
  - at most one decoded frame (closed after drawing).

## 4. Private preview: hosting and the lock
- **Separate Worker** `mother-earth-c1-preview` on its workers.dev address. It is not the hub (`mother-earth`) and not the public Pages site.
- **Images:** a new R2 bucket `mother-earth-c1-preview`. Public access was shown as Disabled in the dashboard: no r2.dev address and no custom domain. It holds the 61 private objects, read only through the Worker's `PRIV` binding.
- **Lock 1, Cloudflare Access:** on the Worker, **All traffic** ("Require login on every URL: production and previews"). The policy is the Cloudflare account members only (Chad's account); the session lasts 24 hours.
- **Lock 2, the Worker itself:**
  - it verifies the Access token on every request: RS256 signature against the team's published keys, issuer, audience = the Access application's tag, and expiry;
  - with no token, a bad token, or missing variables, it serves nothing (403 or 503, `no-store`).
- **Content:**
  - every non-private path is fetched from `raw.githubusercontent.com` at the exact commit in `COMMIT`, so the preview is that commit;
  - all responses are `private, no-store`, `noindex`, `no-referrer`, `nosniff`.
- **Deployed code:** Worker version a6f43995. The dashboard editor re-indented the typed code. The deployed text was read back through the Cloudflare API, equalled the committed file once whitespace was ignored, and the committed `phase1/c1-preview/worker.js` was then replaced by the deployed text: sha256 `3962b06b4c45f555c6fa3c39fed741df4019f943a376cd4ed86a5e4ad4782e97`.
- **Variables** (plain, no secrets): `COMMIT`, `ACCESS_TEAM`, `ACCESS_AUD`. They are recorded in the dashboard, not in Git.

## 5. Tests and measurements
- **New browser suite** `phase1/signals-suvi-ui.test.cjs`: **57 passed, 0 failed**. It covers:
  - C1, C3–C24 and C26–C27;
  - C30's release boundary (no FITS, frames or index tracked in Git);
  - C31 (390 px, accessible label, one announcement per settle);
  - static checks: index against disk, module pin, SRI on both modules, forbidden phrases, credit, DOI and NCEI link.
- **Negative controls:** each fails the suite.

| BREAK | Result |
|---|---|
| nearest-window | detected (C3, C14, C20, C17 among the failures) |
| no-hash | 54 passed, 2 failed |
| no-exact | 56 passed, 1 failed |
| stale-commit | 56 passed, 1 failed |
| no-close | detected (C23, C24 and others) |
| retry-on-any | 56 passed, 1 failed |
| no-off | 55 passed, 2 failed |
| keep-old-image | 55 passed, 2 failed |
| no-late-check | 55 passed, 1 failed |

- A first atomicity control (a 30 ms delayed image append) was not detected. On inspection it could not produce a mismatch, because the cross-window move already removes the old image. It was replaced by `keep-old-image`, which the suite catches.
- **Builder fixtures** `build-suvi.test.py`: 17 passed, 0 failed:
  - 112, not 88: the log of the mean, not the mean of logs;
  - invalid blocks, the low and high clips, degenerate ranges;
  - a fixed map against an autoscale control.
- **Builder:** `--check` 61 of 61 byte-identical; it refuses output inside the repository.
- **Existing suites with the bridge in place:** `signals-solar-ui` 76/0 (C2; no re-pin needed), `signals-c8-solar-ids` 29/0, `signals-ui` 66/0.
- **Measured against the provisional targets (caps are Chad's):**

| Item | Measured | Target |
|---|---|---|
| X-ray first open | 41,918 B in 2 requests, no SUVI request | cap 50,000 B |
| Bridge delta | 672 B | ≤ 600 B |
| `signals-suvi.js` | 14,522 B | ≤ 12,000 B |
| Index | 25,569 B | ≤ 14,000 B |
| One frame | 61,406 B (largest 64,654 B) | ≤ 45,000 B |
| Imagery first use | 101,497 B in 3 requests | ≤ 71,000 B |

  The overruns come from lossless frames and the per-window disclosure in the index. They are decisions for Chad (lossless versus a reviewed lossy encoding; table data in the index).
- **Not run:**
  - the C28 XRS gate (it waits for the at/after-18-Dec go);
  - device checks V1–V4 (deferred, as before);
  - the C4 release-manifest extension (an RC step).

## 6. Private-access checks (12 Dec 2026)
- **Signed out:** Claude's browser pane, which has never signed in to this Access application. Every address went to the Access login page `empty-darkness-b9b9.cloudflareaccess.com/cdn-cgi/access/login/mother-earth-c1-preview…`, which shows "Log in to mother-earth-c1-preview — Sign in with: Cloudflare". None was served:
  - `/`
  - `/signals.html`
  - `/assets/signals/suvi/index-R1.json`
  - `/assets/signals/suvi/frames/ci131-1004.webp`
  - `/ci131-1012.webp` (a bucket key guessed directly)
- **Cloud workspace:** the host is refused by the workspace's network allowlist, so no signed-out result was taken from there.
- **Public Pages:** `theonetheonlythechad.github.io/mother-earth/assets/signals/suvi/index-R1.json` → 404.
- **R2:** the bucket shows Public Access: Disabled.
- **Signed in (Chad's Chrome, after his own sign-in):** see §7.

## 7. Signed-in check (12 Dec 2026, Chad's Chrome, signed in through Access with his Cloudflare account)
- **Page:** `…/signals.html#solar` loaded from the Worker at the pinned commit. Both modules loaded under their SRI hashes.
- **Opening:**
  - §10 opened; the imagery button became enabled ("Not loaded. Nothing is fetched until you ask…");
  - the first image opened on window 31, "Window 10:04–10:08 UTC · exposures 10:04:08–10:04:28 UTC (from the file header) · Illustrative…";
  - the minute line read "X-ray minute 10:04–10:05 UTC lies inside this image's four-minute window; this minute contains the exposures.";
  - the canvas was shown, and the table had 60 rows.
- **Cursor moved 12 minutes** (sel 136): window 34, 10:16–10:20 UTC, exposures 10:16:08–10:16:28 UTC.
- **Requests seen through the Worker:**

| Request | Transfer size | Body |
|---|---|---|
| `signals-solar.js` | 11,539 B | 11,239 B compressed by Cloudflare |
| X-ray JSON | 4,838 B | 4,538 B |
| `signals-suvi.js` | 6,478 B | 6,178 B |
| `index-R1.json` | 4,909 B | 4,609 B |
| `ci131-1004.webp` | 61,706 B | 61,406 B |
| `ci131-1016.webp` | 62,496 B | 62,196 B |

  Over the wire, imagery first use was about 73 KB. The byte targets in §5 are the uncompressed file sizes.
- **All 60 windows walked by keyboard:** 60 of 60 committed and shown, with no failures. Each frame passed the module's exact-size, sha256 and 640 × 640 checks against the pinned index, so the private objects in R2 equal the builder's outputs.
- **End state:** the panel showed the 11:56 window correctly.

## 7a. Proposed size exceptions (lossless v1 kept, on Chad's instruction of 12 Dec 2026)
Chad chose to keep the lossless images, so the pixels stay identical to the reviewed C1-SUVI-DISPLAY-v1. The provisional targets in assessment §14 are exceeded. Proposed exceptions, for his acceptance at the RC Approve line:

| Item | Provisional target | Measured | Proposed cap |
|---|---|---|---|
| `signals-solar.js` bridge delta | ≤ 600 B | 672 B | 700 B (module cap 30,000 B unchanged; X-ray first open 41,918 B under 50,000 B) |
| `signals-suvi.js` | ≤ 12,000 B | 14,522 B | 15,000 B |
| `index-R1.json` | ≤ 14,000 B | 25,569 B (carries the per-window exposure and clipping disclosure) | 26,000 B |
| One frame | ≤ 45,000 B | 61,406 B at 10:04; largest 64,654 B | 65,000 B |
| Imagery first use | ≤ 71,000 B in 3 requests | 101,497 B in 3 requests (about 73 KB over the wire, compressed) | 105,000 B in 3 requests |
| All frames on disk (never fetched together) | ≤ 2,700,000 B | 3,840,846 B | 3,900,000 B |
| `signals.html` growth | ≤ 3,000 B | 2,991 B | within target |
| `sources.html` growth | ≤ 1,500 B | 1,283 B | within target |

Nothing else changes: still no prefetch, 3 requests at first use, and at most one decoded frame.

## 9. Rev 2: GPT's findings R1–R5 and the record items
| # | Finding | Fix | Targeted control (all in `phase1/signals-suvi-ui.test.cjs`) |
|---|---|---|---|
| R1 | decoding not bounded across superseded attempts | `decode()` runs one decode at a time. A later attempt waits for the earlier one under its own deadline, keeps only the latest selection, and counts the bitmap **before** the await; the owner closes a superseded result | a browser wrapper holds native decode completions. With 5 rapid window changes, at most 1 decode started and ≤ 2 resources live. On release, the latest window shows and all bitmaps close. The same holds under retirement, under a timeout while held, and on reopening. Break `unbounded-decode` is detected |
| R2 | deadline not checked after canvas preparation | elapsed time, ownership, visibility and section are checked after the canvas is prepared, immediately before the synchronous commit | `drawImage` advances the clock by 21 s, giving failed with no image attached. Break `no-prep-check` is detected; the hash and decode deadline tests are kept |
| R3 | late module start ignored a section change it never saw | the loader passes the address at the press. The module derives "left the section" from the current address (not from events) before starting work, before each frame and before commit. Policy: **a press counts as presence**, so a press while the address names another section loads; moving to a further section afterwards pauses | the module completes after the user left: no index or frame request, state pending; returning loads the current window. An explicit press off-section loads; a later move away pauses. Break `events-only-section` is detected |
| R4 | withheld index branch not implemented | records are split: shown/degraded need path, bytes, sha256 and 640 × 640; withheld needs a non-empty reason, carries no asset fields, and is never fetched | a valid withheld entry is accepted, shows "No usable image … (reason)", is never requested, and is listed in the table. Malformed mixed entries are refused: withheld still carrying an asset, shown without a sha256, withheld with an empty reason. Break `withheld-strict` is detected |
| R5 | a retry allowed per request, not per attempt | one shared allowance per attempt (index plus first frame on opening); each new frame attempt gets its own | network failures at both the index and the first frame of one opening give 1 retry, then failed; Try again works; a new frame attempt retries once and shows. No retry on size, hash or decode errors (HTTP and schema covered earlier). Breaks `retry-per-request` and `retry-on-any` are detected |

**Record items:**
- **Access statement:** GPT could use Chad's existing signed-in Chrome session for the preview; the earlier packet's "GPT cannot sign in" was wrong.
- **Root redirect:** it now carries `private, no-store`, `noindex`, `no-referrer` and `nosniff`. The Worker was redeployed (version 89de899b), and the deployed text read back through the Cloudflare API equals the committed `phase1/c1-preview/worker.js` (sha256 `6373a2b9d255c3cd2bb5d014b48e7c9ff04040497ac6c977fab78d10d8787c2c`).
- **New offline Worker checks** `phase1/c1-preview/worker.test.mjs` (generated RSA keys, mocked certificates, R2 and repository): 18 passed. They cover:
  - refusals with no fetch for 10 token faults;
  - 503 when the configuration is missing;
  - private index and frame from R2;
  - other private-folder paths returning 404;
  - site files from the exact commit;
  - the redirect headers;
  - dot segments;
  - writes.
- **Bridge diff:** the trailing whitespace was removed.
- **Logs:** fresh complete logs for every suite and every negative control, run at the revised head, are in the review packet, each with its exit code.

**Remeasured (uncompressed, at the revised head) and revised proposed caps:**

| Item | Measured | Proposed cap |
|---|---|---|
| Bridge delta | 671 B | 700 B |
| `signals-suvi.js` | 15,640 B | **16,000 B** (was 15,000; the R1–R5 fixes) |
| Index | 25,569 B | 26,000 B |
| Largest frame | 64,654 B | 65,000 B |
| First image at 10:04 (default) | 102,615 B in 3 requests | — |
| First image at the largest window (worst case) | 105,863 B in 3 requests | **106,000 B in 3 requests** (was 105,000) |
| All frames stored | 3,840,846 B | 3,900,000 B |
| `signals.html` growth | 2,969 B | within the 3,000 B target |
| X-ray first open | 41,917 B, 2 requests | under the 50,000 B cap |

These supersede §7a's table. **Accepted by Chad on 12 Dec 2026** (§10). The resource, deadline and integrity behaviour was not weakened to fit.

## 10. Acceptance (12 Dec 2026)
- **GPT focused recheck:** PASS for the protected private preview at `504a4ded`, filed unchanged with its evidence ZIP (see banner).
- **Chad's Approve line** (quoted in the banner) accepts `504a4ded` as the protected private C1 preview, keeps lossless display v1 and accepts the caps: bridge delta 700 B; module 16,000 B; index 26,000 B; frame 65,000 B; worst-case first image 106,000 B in 3 requests; all frames 3,900,000 B.
- **Headroom note (GPT):** the worst-case first-image cap has 137 B of headroom, so later code or index changes are measured against the sum, not only each component cap.
- **Record correction (GPT, when filing):** the packet's "two lower totals" shorthand was incomplete. Five negative-control logs counted fewer than 78 assertions: nearest-window 74, no-hash 77, no-late-check 77, retry-per-request 73, withheld-strict 74. A thrown test stops its remaining assertions; every control was applied and exited 1.
- **Preview pin:** the Worker's `COMMIT` stays `504a4ded`, the accepted candidate. Records-only commits after it on this branch are not served.
- **Still not authorised:** merge to main, public hosting, removing Access, any download or email.

## 8. Carried
- **D4:** enquiry sent, response pending.
- **Before public activation:**
  - NOAA's answer;
  - the at/after-18-Dec XRS byte-identity gate;
  - GPT's final review;
  - Chad's exact-candidate Approve line.
- **No further source downloads or duplicate email.**
- **Unchanged:** all other SIGNALS items and the existing site. Unified Workspace stays parked.
