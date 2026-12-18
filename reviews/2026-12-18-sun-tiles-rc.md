# Sun viewer release candidate: tiles and one central viewer on sun.html

18 December 2026 · Claude · **RC rev 1 for GPT's final review.** No merge or deployment. Production needs Chad's own `Approve:` line naming the exact candidate.

## 0. Instruction and decisions
**Chad (18 Dec), verbatim:** "File GPT’s focused PASS and evidence unchanged. Prepare the RC, bumping the three changed-module URLs and correcting the cache/fallback wording. Verify fresh loading, loading with old cached responses, and actual ?design=full navigation; rerun wispr-still-ui on the exact candidate. Preserve attribution for reused evidence. Return the candidate, pins and bounded checks for GPT’s final RC review. No merge or deployment."

**Decisions in force:**
- **Layout:** D1–D10 as recommended in assessment rev 2.1 (Chad: "I agree with all the recommendations"), recorded in `docs/concepts/SUN-LAYOUT-ASSESSMENT.md` §9.
- **Supporting-module cap 2,200 B** and **the phone jump-link layout kept as built** (Chad: "happy with gpts's recommendation", after GPT's preview review). Other caps: host JS 14,000 B, CSS 5,000 B, `sun.html` growth 3,000 B, `craft.js` +0.

**GPT reviews (all filed unchanged in the candidate):**
- assessment rev 1, REVISE; assessment rev 2, PASS;
- preview `ad85809d`, REVISE R1, R2, E1 (`reviews/2026-12-18-sun-tiles-preview-review-gpt.md`, `c5aacb34…`; zip `31ee0f50…`);
- **preview rev 2 `65b6e72f`, PASS for R1, R2 and E1** (`reviews/2026-12-18-sun-tiles-preview-rev2-recheck-gpt.md`, sha256 `f31e79abfeaacae5a6297a54f07439f8ad49e8cc9253b8e088c2fef9e16ca40e`; zip `reviews/evidence/2026-12-18-sun-tiles-preview-rev2-recheck-gpt/…zip`, sha256 `fa10ea53187aa91a558f0fa44219b057b2dd5104501d725653182886159bbeb0`; both equal his originals, and its 28 members check against its SHA256SUMS). It required, before RC review: the three module URLs bumped and verified fresh, with old cached responses and on a real `?design=full` navigation; the record's fallback claim and caveat wording corrected; `wispr-still-ui` rerun on the exact RC.

**Final RC review and approval (18 Dec):**
- **GPT's final RC review: PASS for served candidate `31b8784345b0748c7f1baf30fe304e280113008e`** (reviewed RC head `942cd372`), filed unchanged: `reviews/2026-12-18-sun-tiles-rc-final-review-gpt.md` (sha256 `94232d1d3d0e6d4ade29a5fed4aeda6de161712ddf5a10613c0b761a8f8e7984`) and its zip in `reviews/evidence/2026-12-18-sun-tiles-rc-final-review-gpt/` (sha256 `46fb7c64f76141d90a99980ddf9dfed759dca48ffc5ed623e17b6a261f801472`); both equal his originals, and its 32 members check.
- **Chad's Approve line (18 Dec), verbatim:** "Approve: merge and release Sun viewer candidate 31b8784345b0748c7f1baf30fe304e280113008e from sun-tiles-rc, after filing GPT’s final RC PASS and evidence unchanged. Preserve the reviewed served bytes and pins, confirm Pages success, run the pinned 208-path live verification and focused smoke checks, and return the raw evidence for GPT’s post-release review before cleanup. No hub, Worker or settings changes."

## 1. Candidate
| | |
|---|---|
| Main | `8bfffe226cab505643e2e196088f78ed8c3b78b8` (unchanged; the RC base) |
| Passed preview | `sun-tiles-preview` at `65b6e72f1bb59c466669e4043023e7cbe63d20fd` (GPT PASS); records head `79b3df0bc73dceda832d18da6f1c7964c97531fb` (his recheck filed) |
| RC branch | `sun-tiles-rc`, from main |
| **Served candidate** | **`31b8784345b0748c7f1baf30fe304e280113008e`**: one commit on main carrying the preview tree (as at `79b3df0b`), the assessment rev 2.1 records (`sun-layout-assessment` `ac6b1469`) and the two RC corrections. Later commits are records only. |
| RC branch head | given in the RC hand-back and the packet README (a file can't hold its own commit) |
| Manifest | `reviews/evidence/2026-12-18-sun-tiles-rc-manifest.json`: **208 paths**, 34,458 B, sha256 **`6800446f515242d50582b38038774eda22538c6bdea7ac83a3526750e6fbff0c`**. Base is the in-force Moon tiles manifest `c158d77f…a012` (206). Added 2 (`sun-tiles.css`, `sun-tiles.js`), changed 4 (`sun.html`, `sunglobe.js`, `wisprstill.js`, `parkerdata.js`), removed 0. |
| Pinned verifier | `reviews/evidence/2026-12-18-sun-tiles-rc-live-verify.js`: 25,853 B, sha256 **`76c58a2de0f3497dc3dbb7af03962b71d34325effda584d633c905aa2c97cb86`**, `CANDIDATE` = `31b87843…`. Written by `phase1/signals/release_manifest.mjs` (unchanged tool) from that manifest, run in a clean export of the candidate. |

- **A first build of this candidate, `d4fd554d` (pushed, never reviewed), was superseded.** It took the assessment records from a stale local copy of `sun-layout-assessment` (`186ddf63` instead of `ac6b1469`), so its STATUS, START-HERE and checklist lines and its commit message did not match. Its served files were byte-identical to `31b87843`'s, and its manifest differed only in the candidate field. `sun-tiles-rc` was rebuilt from main and force-pushed, and **every check in §5 was rerun on `31b87843`**; the earlier results are not used.
- **Ancestry:** the candidate's only parent is main. No preview or assessment branch commit is an ancestor (`git merge-base --is-ancestor` for `65b6e72f`, `79b3df0b`, `ac6b1469`, `ad85809d`), so a merge brings no branch history into main.
- **What the RC changes on top of the passed preview** (`git diff 65b6e72f 31b87843`):
  - **served: `sun.html` only, three script URLs.** `sunglobe.js`, `parkerdata.js` and `wisprstill.js` now load at `?v=202612181930` (main: `202612301800`, `202612302101`, `202612302200`). The strings are cache keys only; what matters is that they differ from main's. No code, wording, size or SRI change: `sun.html` stays 17,531 B, and the host's two SRI values are unchanged and present;
  - records: `docs/concepts/SUN-TILES-PREVIEW.md` §5 (the cache/fallback claim) and §6 (the caveat wording) corrected as GPT required (§4 below), plus the filed reviews and assessment records.

## 2. What the release changes on the site
- `sun.html` opens the **Sun viewer**: six view tiles in two rails (*The Sun*: Reference picture, Recent picture, Which spacecraft; *Parker Solar Probe*: Where Parker flew, What Parker measured, What Parker saw), one central viewer showing one stage at a time (the Sun globe, the Parker drawing or the WISPR still, each a released section moved whole with its controls, dates, readouts and caveats), and an inspector. Mission and Sources stay below.
- **Tiles never fetch.** The WISPR still loads only on an explicit "Show the image (39 KB)".
- **`sun.html?design=full` is the released page.** The same page is what a visitor gets when the viewer's files fail to load or fail their fingerprint, when the host faults while starting, or after 15 s without a start. The "Full page" link is a real, always-current `href`.
- The modules gain only public entry points and events: `SunGlobe.drawn()`, `SunGlobe.resize()` and `me:sun-map`; `WisprStill.load/state/auto` and `me:wispr`. Five short wording changes (D6) say what each control affects. Science, data and released behaviour are otherwise unchanged; `craft.js` (shared with the Moon) is unchanged.
- **No new data, source, REGISTER entry or Sources entry.** Every asset is byte-identical to main. The header's Sun tab stays `sun.html`.

## 3. Final sizes and gates (from the candidate blobs; `rc/sizes-sri-and-urls.txt`)
| Item | Cap | Candidate |
|---|---|---|
| `sun-tiles.js` | 14,000 B | **13,308 B** |
| `sun-tiles.css` | 5,000 B | **3,206 B** |
| `sun.html` growth | 3,000 B | **+1,130 B** (16,401 → 17,531) |
| supporting modules | **2,200 B** (Chad) | **+2,176 B**: `sunglobe.js` +1,068, `wisprstill.js` +1,104, `parkerdata.js` +4 |
| `craft.js`, `moon.html` | +0 | +0 |

**Fingerprints in the candidate's `sun.html`**, each equal to its file: CSS `sha384-HtBrZ9g9rWfuBvw2vSgeOTdnEbaK+Um6ylyipQvwsvqFXEY1FsnVfaXE9bhhaJ4O`; JS `sha384-5QolbUueW3m0y7fV1EhEzY7eM7RYOxK4x1wxvv7998Jd9ISm1fhturdp2ALkx3Kv`.

## 4. Record corrections (GPT's rev 2 recheck, item 3)
- **Cache/fallback:** rev 2 of the preview record said an old cached `sunglobe.js` would make the viewer fall back to the released page. **That was wrong.** The host stores a null snapshot when `SunGlobe.drawn()` is missing and starts anyway: an old module beside the new host gives a running viewer with stale lines ("On the globe now: starting.", "The still now: not loaded.") and no Show button. GPT showed this in native Chrome; the RC check N below reproduces it on the passed preview, and checks A–C show the RC avoids it. The record (§5) now says so.
- **Caveat wording:** "both caveat paragraphs, as R1 requires" now reads that R1 requires the displayed content's scientific context, and keeping both whole caveat blocks visible is the preservation design accepted in the assessment (record §6).

## 5. Required checks on the candidate
From clean `git archive` exports (candidate `/tmp/rc-exp2`, main `/tmp/main-exp`, passed preview `/tmp/prev-exp`), each served alone on `127.0.0.1:8899`, one at a time. Headless Chromium with SwiftShader. Logs in `reviews/evidence/2026-12-18-sun-tiles-rc/logs/`.

| Check | Result |
|---|---|
| **Manifest tool `--check`** on the clean candidate export | **equal: 208 paths; added 2, changed 4, removed 0** |
| **Pinned verifier, run unchanged except `SITE`, against a local server of the export** (`verifier_local_run.cjs`, the Moon RC tool with only its first line changed) | **208/208, `manifest_ok` true** |
| **Negative controls:** each of the 6 changed or added served paths tampered (one byte appended) in turn | **exactly that path fails (207/208) each time**; the manifest tamper gives `manifest_ok` **false**; after restore 208/208 (`verifier-local-run-and-controls.json`) |
| **Cache and real `?design=full` navigation** (`phase1/sun-tiles-rc-cache.cjs`, new; below) | **46/0** (`cache-and-full-navigation.json`, `logs/rc-cache-and-full-navigation.log`) |
| **`wispr-still-ui` on the exact candidate** (GPT item 4) | **22/0** (`logs/rc-wispr-still-ui.log`) |
| `sun-tiles-preview` focused suite on the exact candidate | **173/0** (`logs/rc-sun-tiles-preview.log`; same count as on `65b6e72f`) |
| `brand-ui` (header on all eight pages, including Sun) | **2,204/0** (main's served tree, the Moon RC candidate: 2,204/0) |
| `signals-nav` (tabs across pages) | **3,886/0** (main's served tree: 3,886/0) |
| **Private-material scan** of the candidate diff (`private-material-scan.txt`) | no phone numbers, keys or tokens and no private file contents. The five provider contact addresses and all 45 private-folder path names it lists already appear on main; `KEYS.md` appears only as the file name, as on main. Binaries: GPT's four evidence zips and the five rev 1 screenshots. |

**The cache harness** serves the exports from a real HTTP server with GitHub Pages' header (`cache-control: max-age=600`), and uses no Playwright request routing, which would switch the browser's HTTP cache off. The hub and the globe.gl CDN are a local HTTPS fixture (the focused suite's pinned fixtures) reached through Chromium's host-resolver rules, with the session's proxy variables unset so those rules apply. The site logs every request it receives per phase: a URL absent from the log was served from the browser's cache or never asked for. "Old cache" means one browser context first loaded exact main's `sun.html` (globe drawn, WISPR still scrolled into view and loaded, so all three of main's module URLs are cached), then the site switched trees.

| Scenario | What it shows |
|---|---|
| **A. Fresh RC** (new context) | the three `?v=202612181930` URLs fetched; none of main's; viewer running with `SunGlobe.drawn` and `WisprStill.load`; Reference committed and "On the globe now: the reference picture."; Reference badge "on the globe"; WISPR tile selected: "not loaded", Show offered, nothing requested; Show loads the still and the host says "shown" |
| **B. Old cache, page reloaded** (Chromium revalidates the page and reuses cached subresources) | the new `sun.html` served; the three new URLs fetched; **no request for main's three URLs and none used**; everything as in A |
| **C. Old cache, navigation to a new page URL** | as B |
| **N. Negative control: old cache, page reloaded, the passed preview** (its `sun.html` keeps main's URLs) | main's cached modules reused (their URLs never fetched); **the stale composition is reproduced**: viewer running without the new APIs, "On the globe now: starting.", no Show button. This shows the harness detects the problem the RC fixes |
| **D. Fresh `?design=full`** (a real navigation) | the three new URLs fetched; no viewer and no host file requested; no deferral and no Show button; Reference committed; the still loads on scroll, as released |
| **E. Old cache, `?design=full`** | as D: the new module URLs, not the cached old ones |
| **F. Old page still cached** (same URL navigated again within its `max-age`) | nothing re-fetched: the visitor still has exact main, whole and coherent (no viewer, no new APIs mixed in) until the page itself is revalidated, after which B applies |

**Reused, with attribution (not rerun):**
- From the preview rev 1, made on `ad85809d` (Claude): the released Sun suites on the full page (`sun-globe` 103/0, `sun-reference-ui` 120/0, `parker-data-ui` 52/0, and the rev 1 `wispr-still-ui` 22/0, now superseded by the candidate run above), the layout and phone measurements, the 13 deliberate-break runs, the screenshots, and the `skycraft-ui` comparison (stops at the same Moon step on exact main). `sun-tiles.js` and `wisprstill.js` changed after that head only for focus and the badge repaint, which those runs don't exercise (preview record §R2.7; GPT agreed reuse).
- From the preview rev 2, made on `65b6e72f` (Claude): the 15 R1/R2 checks with their negative controls (reviewed head 7/8; `focusdrop`, `nofocusrescue`, `nochartobs`) and the E1 memory comparison. The RC changes no executable code, so GPT saw no reason to repeat the breaks or the memory sequence.
- GPT's native Chrome observations in both preview reviews are his, as filed.

## 6. Rollback
- **Full:** `git revert -m 1 <release merge>` on a branch, released only on Chad's Approve line. The in-force Moon tiles pins then apply again: manifest `c158d77f22fca9848d58634df0b409a90e9e2dc6bdb7a927816c361ca070a012`, verifier `0ba4f2b2e738b99d9b27247ce3d8743922ecd61533b5392bd71e3f4b6d4d079a`, 206/206. The revert also restores main's module URLs, which the then-reverted bodies match.
- **Partial, without a code change:** `sun.html?design=full` is the released page.
- **No hub, Worker, collector, Cloudflare or settings change** is in this release. Hub 0.6.26 is unchanged.

## 7. Release and verification plan (after GPT's RC PASS and Chad's Approve line)
1. Read GPT's RC review from its exact path.
2. Merge `sun-tiles-rc` into main with `--no-ff` and push.
3. Confirm the Pages run succeeded.
4. In the built-in browser: fetch the live manifest and verifier, check their sha256 against §1 first, then run the pinned verifier unchanged (208 paths; read its result after it finishes).
5. Focused live checks: `sun.html` shows the viewer and requests the three `?v=202612181930` URLs; `?design=full` shows the full page; WISPR loads only on Show; the full-page link opens at the selected time.
6. If anything fails: stop, report, and use the §6 rollback on Chad's line.

## 8. Limits carried (unchanged by the RC)
- **Cache:** a visitor whose cached `sun.html` is still within its 10-minute lifetime keeps exact main until it is revalidated (scenario F); that is coherent, not mixed. Pages' real cache behaviour, CDN and frequencies are not measured.
- **Memory:** single headless desktop SwiftShader comparison; retained backing stores equal in pattern across main, full page and viewer; no GPU, real-device or decode-cache claim (GPT's E1 limits).
- **Focus:** the body path of a hidden focused control is emulated in Chromium; no screen reader.
- **Layout:** at 390 px the tiles start at 2,862 px; the jump link at 361 px reaches them in one tap (kept by Chad).
- **Untested:** real phone, Safari, Firefox, touch, screen reader, real bfcache, slow networks, Pages delivery and performance.
- **Carried Sun findings:** F1 recent prefetch in Reference mode (D5(a)); the ~0.85° longitude offset; `SunGlobe._probe()` in page code; idle rendering (the globe draws while its stage is hidden; D10, S12); the Sun handover §5 items; `skycraft-ui` on the Moon page.
- **Host JS has 692 B and the supporting modules 24 B of room:** any later edit needs remeasuring.

## 9. Unchanged
Main, hub 0.6.26, Cloudflare, C1 (blocked public, protected preview untouched), Unified Workspace (paused), `sun-isois-proto` and every other page and asset.

## 10. Release and live verification (18 Dec 2026)
- **Filed first:** GPT's final RC review (PASS on `31b87843`) and its zip, unchanged, with Chad's Approve line (§0), in records-only commit `a447c7a5` on `sun-tiles-rc`. Before pushing: the merge tip's served files equal the candidate's, the two pins equal the reviewed head `942cd372`, and the manifest `--check` on a clean export of the merge tip reads "equal: 208 paths; added 2, changed 4, removed 0". Main had not moved (`8bfffe22`, the candidate's parent).
- **Merge:** `c92b39db1bcd5e061c19521126dd1da82d67be49` (`--no-ff`, parents `8bfffe22` and `a447c7a5`), pushed about 14:03:31 UTC.
- **Pages:** run `50311082613` (pages-build-deployment) for `c92b39db`: build, deploy and report all **success**, completed 14:05:31 UTC (`release/pages-run-50311082613.json`).
- **Pins, live, before running anything:** manifest 34,458 B sha256 `6800446f…0c`, verifier 25,853 B sha256 `76c58a2d…86`, both equal to §1 (fetched with `no-store`, 14:05:47 UTC).
- **Pinned verifier, live and unchanged** (the hashed source evaluated as is, built-in browser on Chad's Mac): **208/208, `manifest_ok` true, `bad` []**, 14:05:50–14:06:57 UTC. Raw result object: `release/live-verify-raw-compact.json` (sha256 `551eef10…9b9f`) and `live-verify-raw-pretty.json` (`c9cea4a4…e355`), each equal to the page's own sha256 of that string. Polling that timed out is recorded; there was no rerun. *Correction at the close-out:* the in-page download that was recorded as having reached a save dialog and not landing **did land**, at 14:07:43 UTC in `~/Downloads` (43,844 B, sha256 `c9cea4a4…e355`, byte-identical to `live-verify-raw-pretty.json`). The check that said nothing had arrived ran too early. The file was removed from Downloads after that hash match (close-out §4); the raw evidence `live-smoke-raw.json` is kept unchanged, with its original wording.
- **Live smoke checks** (`release/live-smoke-raw.json`, raw returns; real clicks and keys; the pane was 592 px wide, so the narrow layout):
  - `sun.html` opens the viewer and loads `sunglobe.js`, `parkerdata.js`, `wisprstill.js` at `?v=202612181930`; `SunGlobe.drawn()` reports Reference committed; "On the globe now: the reference picture."; Reference badge "on the globe"; no WISPR request.
  - The WISPR tile (real click): "The still now: not loaded.", Show offered, no request, no history entry. **Enter on Show (real key): focus on `#ws-h` while loading and after**; the still shown (960×1024) with exactly its two files.
  - The drawing's slider (real ArrowRight, 12:00 → 12:30 in three single steps; one batched attempt sent only its first press, recorded): **"All on one page" follows each step** (`?t=2024-12-24T12:30:00Z&design=full#craft-view`). A real click arrives on the full page at 12:30: no viewer and no host file requested, released section order, the new module URLs, history length unchanged.
  - The full page's WISPR still loads on scroll as released, with a qualification (GPT post-release review, N1): **the first scroll-load attempt in a non-fronted tab did not load the still. Fronting the tab recovered it without reloading** (its two files, no Show button). This is consistent with browser lifecycle or observer timing; **the cause was not isolated**. The explanation first recorded here and in the raw notes ("the background tab … does not paint frames") is an inference, not a finding. Both attempts are kept, and `live-smoke-raw.json` is unchanged. GPT's foreground check passed; no controlled background-tab experiment was run.
  - The repeated key input is kept as an attempted action (a batched three-press sent one press when the page updated its URL) followed by successful single presses; it is not a proven slider defect.
- **No hub, Worker, collector, Cloudflare or settings change.** Branches are not retired and nothing is cleaned up until GPT's post-release review.

## 11. Post-release review and close-out (18 Dec 2026)
- **GPT's post-release review: PASS, no rollback recommended** (`reviews/2026-12-18-sun-tiles-post-release-review-gpt.md`, sha256 `7815a2601747f2b8db4907968100d80c1c42895fcbd2e6197b92efe61fa11a3f`; evidence zip `reviews/evidence/2026-12-18-sun-tiles-post-release-review-gpt/`, sha256 `17b61b71f20032d296c9a99c357956a5d83e612a636b0033b266613abf6615a1`; both equal to his originals; the zip tests clean and its 16 members pass its own `SHA256SUMS`). He confirmed all 208 served blobs identical at the candidate, the merge and post-release main `6caaf83e`, both Pages runs, the saved raw result (208 unique rows, each matching the manifest; his audit of Claude's capture, not an independent witness of it), a fresh bounded six-path live hash check with both pins, and native-Chrome UI checks (viewer, WISPR Show with Enter and focus, the full-page link at 12:10, the foreground full-page still).
- **N1 applied** in §10 (inference wording; both attempts kept; the raw evidence unchanged), with the download correction.
- **Chad (18 Dec), verbatim:** "GPT’s post-release review is PASS. File the report and zip unchanged. Qualify the background-tab explanation as an inference, retaining both attempts. Proceed with scoped Sun viewer branch retirement, recoverable archives, cleanup, Mac sync and handover. Preserve `sun-isois-proto`, C1 and Unified Workspace. Close the viewer release, carry deferred Sun work, then HOLD."
- **Close-out:** `reviews/2026-12-18-sun-tiles-closeout.md` (branches retired after custody, Mac and Downloads cleanup, sync, Project). The Sun **viewer release** is closed; the Sun **programme** stays open (S15 held for B; `docs/concepts/SUN-CHECKLIST.md`).
