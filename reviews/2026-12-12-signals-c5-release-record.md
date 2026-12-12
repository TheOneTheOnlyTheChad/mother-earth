# SIGNALS C5 release record: §6 second station (II.MBAR.00.BHZ, 6 Feb 2023 Türkiye M7.8)

12 December 2026 · Claude · **released** (prepared with the RC; §3–§5 completed after the release on Chad's Approve line). Times SAST.

## 1. Candidate and reviews

| | |
|---|---|
| Main before | `9cb17b1bd8ba563cc15d6936be70e4741d397068` |
| Served candidate | `f5aa961a01b4aac670b7c5eb7868acfd98cccd83` (preview r1, GPT recheck PASS) |
| RC branch | `signals-c5-rc`; head given in the RC hand-back; records only after the candidate |
| RC record | `reviews/2026-12-12-signals-c5-rc.md` |
| Manifest | `reviews/evidence/2026-12-12-signals-c5-rc-manifest.json`, 178 paths, sha256 `11f4959989e65a6e423688a82748d6fa3cc63ee27b1939abd91c42457820e836` (base: C4 manifest `cc969bba…0a9e`; added 3, changed 3, removed 0) |
| Pinned verifier | `reviews/evidence/2026-12-12-signals-c5-rc-live-verify.js`, sha256 `ecb69b0a034c1a738ded646505882bf5a9c789eb8d398b4c2d30b65fcc6955c0` |

**GPT reviews filed unchanged so far:**
- assessment review, R2 recheck and R5 closure (PASS);
- acquisition review (PASS);
- preview review (REVISE R1/R2);
- preview r1 recheck (PASS).

**GPT's final RC review: PASS** ("Ready for Chad's exact-head production approval"), written before the Approve line and filed unchanged:
- `reviews/2026-12-12-signals-c5-rc-review-gpt.md` (7,007 B, sha256 `646b27fb99237cd360508669b85ea8fdbeb435ae3c31531149d2180db76fd268`);
- `reviews/evidence/2026-12-12-signals-c5-rc-review-gpt/SIGNALS-C5-FINAL-RC-REVIEW-EVIDENCE-2026-12-12.zip` (35,032 B, sha256 `c3aeafe0511e01ee77e1d4244056640cac863532ceca54895ee804b7775bf8cc`; internal SHA256SUMS 9 OK).
- Both equal GPT's originals on the Mac.

**Chad's decisions:**
- D1–D9 (assessment rev 2.1);
- acquisition Approve line (12 Dec);
- P1 module cap ≤ 18,000 B (12 Dec), with the first-use ≤ 78,800 B in 4 requests retained;
- P2 reopen contract accepted through GPT's recheck.

## 2. Release procedure (to run only on the Approve line)
1. Confirm that the remote RC head equals the approved head and that main is still `9cb17b1` (or an ancestor of the RC head).
2. Merge `signals-c5-rc` at the approved head into main with `--no-ff`. Check that the merge tree equals the RC head tree and that every served path equals the candidate.
3. Push, then record the GitHub Pages run, its result and its time.
4. Fetch the live manifest first: require HTTP 200 and sha256 `11f49599…e836`.
5. Run the pinned verifier unchanged in a browser tab on the live site: require **manifest_ok true and 178/178**.
6. Focused live checks:
   - the §6 first open is unchanged;
   - the comparison's first use is 4 requests and reopen 3;
   - the predicted-marks and notes wording;
   - Close and reopen.
7. Complete §3–§5 below, file GPT's RC review unchanged, and update REGISTER's MBAR entry status line from "release candidate" to "live since …".

## 3. Approval
**Chad's Approve line (12 Dec 2026, after GPT's final RC PASS):** "Approve: release SIGNALS C5 by merging signals-c5-rc at f09ecfd83e7e07cd310ada4dd268d50b183fdc49 (served candidate f5aa961a01b4aac670b7c5eb7868acfd98cccd83) into main with --no-ff and deploying through GitHub Pages. Recheck the heads and merge-tree identity. Verify the live manifest hash first, then run the pinned verifier unchanged; require manifest_ok true and 178/178. Complete focused live checks, file GPT's final review/evidence unchanged, and finish release records and close-out. Keep C1 unchanged; start no next item yet."

## 4. Merge and deployment

| | |
|---|---|
| Heads rechecked (20:11 SAST) | remote main `9cb17b1b…7068`; remote `signals-c5-rc` `f09ecfd8…dc49` (the approved head); main an ancestor of it |
| **Merge** | **`d3f35f3af32f8e52f68412968178f11ba32b3054`** (`--no-ff`), parents `9cb17b1` and `f09ecfd8`; pushed 20:12:01 SAST |
| Tree identity | merge tree = approved RC head tree; every served path (root `.html`/`.js`/`.css` and `assets/`) equals the candidate `f5aa961a` |
| Pages | run **#1417** "pages build and deployment" on `d3f35f3a`: completed, success, 20:13:14 SAST |

The approved head was merged exactly. This record, the filed final review and the other release records come after the merge and change no served path.

## 5. Live verification (Claude, built-in browser pane; fresh)
1. **Live manifest first** (20:13:36 SAST): `reviews/evidence/2026-12-12-signals-c5-rc-manifest.json`, HTTP 200, 29,672 B, sha256 `11f49599…e836`, **equal to the pin**.
2. **Pinned verifier, unchanged.** It was fetched from the live site (HTTP 200, 22,529 B), its sha256 checked equal to the pin `ecb69b0a…55c0`, then run as is. Run 20:14:35–20:15:49 SAST: **manifest_ok true, 178/178, bad none**, candidate `f5aa961a`.
   - *Disclosed:* an identical attempt about a minute earlier exceeded the browser tool's 45 s call limit before returning, so its result was not collected. The run above stored its report on the page and was read back.
   - The per-path report was not exported; the header values are recorded as read.
3. **Focused live checks**, on fresh page loads:
   - **Before the click:** nothing fetched. The button read "Compare with a second station (first use: 4 files, about 0.08 MB)".
   - **First use:** exactly 4 requests (module 17,872 + Sutherland envelope 28,800 + Mbarara envelope 28,800 + comparison JSON 1,601 = **77,073 B**); ready in 0.8 s.
     - Two traces were drawn on the shared scale (the default), with the predicted-times table headed "not picks" (P 3 min 58.5 s).
     - Six notes were shown, and the readout names one-second bins.
   - **Close:** idle and hidden. The button changed to "…again (3 data files, about 0.06 MB)".
   - **Reopen:** ready. The module was not fetched again; each data file was fetched once more.
   - **Second load of the module** (probe): same controller, still ready.
   - **§6 first open on a fresh page:** unchanged, 5 requests, 199,845 B (module 51,834 B); the comparison was not loaded.
   - **Sources:** `sources.html#signals-seismic-mbar` is present with the file hashes, CC BY 4.0 and "not picks".
   - **Console:** one error, caused by the probe itself (its script tag had an invalid integrity value), not by the page.
   - Evidence: `reviews/evidence/2026-12-12-signals-c5-release-live-checks.json`.
4. **In force from this release:** manifest `reviews/evidence/2026-12-12-signals-c5-rc-manifest.json` (178 paths, `11f49599…e836`) and verifier `reviews/evidence/2026-12-12-signals-c5-rc-live-verify.js` (`ecb69b0a…55c0`).
   - **Rollback:** `git revert -m 1 d3f35f3af32f8e52f68412968178f11ba32b3054`, on Chad's authority. C4's manifest `cc969bba…0a9e` and verifier `451f8700…ed06` then apply.

## 6. Carried
- **Untested:** phones, Safari/iPhone, VoiceOver, a real back-forward cache, slow networks and Pages transfer. No GPT live run.
- **Scientific limits:** predictions are model times, not picks. The association is records only. Two stations cannot locate the source. Absolute UTC accuracy is not established at either station.
- **Thin margin:** 128 B of module headroom; any later change must be re-measured against both caps.
- **Carried and not fixed:**
  - `signals-spectral-oli-ui` 0d and `kept-ui`, failing identically on main;
  - the C4 principal-checkbox reset and the `11fcc552` commit-message slip.
- C1 is unchanged (protected private preview).
