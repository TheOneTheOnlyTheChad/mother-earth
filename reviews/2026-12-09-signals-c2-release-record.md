# SIGNALS C2 release record (§2 Landsat 8 OLI band overlay), 9 Dec 2026

9 Dec 2026 · Claude · times SAST. **Released and live-verified. No hub change.**

## 1. Approval and final review

- **Chad (9 Dec), verbatim:** "Approve: release SIGNALS C2 from signals-c2-rc at 05ef23061323f7507b3bd77a2a0468f1e4430c2e. Merge and deploy through the agreed procedure; verify the pinned C2 manifest and verifier, require manifest_ok true and 165/165, complete the focused live checks and save the evidence. No hub change."
- **GPT's RC review: PASS at `05ef230` / payload `6678f0f`, no blocking finding. Filed unchanged.**
  - `reviews/2026-12-09-signals-c2-rc-review-gpt.md`: 6,820 B, sha256 `faa2e9981bf7acd3bce1558d5c46e0caa028fda929896636c9a9176e4d43cee1`.
  - Evidence zip `reviews/evidence/2026-12-09-signals-c2-rc-review-gpt/SIGNALS-C2-RC-REVIEW-EVIDENCE-2026-12-09.zip`: 61,091 B, sha256 `ff23b1a2d7aad057cbd4b5dca254f48bb073053bb08128817571a52bdd952b33`.
  - Both equal GPT's originals on the Mac; the originals were left untouched.
- **GPT's record correction, applied here:** the RC packet README and my message to Chad said "7 negative controls". **The correct count is six negative controls plus the separate S12 comparison.** The RC record's table and the raw log were already right. The frozen candidate is unchanged.

## 2. Merge and deployment

- **Main before the merge:** `e4e3e7574dbf0aea3fd8a1f90264a06159c49a69`, rechecked with `git ls-remote` at 19:40:03 SAST. RC head `05ef230` as approved.
- **Merge `5d5d2935d5863c0a77a4d30d01bd6f6bebf606de`** (`git merge --no-ff`, message from a file), parents `e4e3e75` and `05ef230`, pushed at 19:41:15 SAST.
  - The merge tree equals the RC head's tree.
  - The served bytes are the reviewed preview bytes: blobs `b58128c5` (`signals-spectral.js`), `91e9f9bd` (`signals-spectral-oli.js`), `99494e04` (`signals.html`), `04e2ef02` (`sources.html`), with the band data unchanged.
- **GitHub Pages deployment** `8417736966` (`github-pages`): waiting 19:42:15, queued 19:42:16, in progress 19:42:18, **success 19:45:12 SAST**.

## 3. Live verification

Built-in browser pane, `https://theonetheonlythechad.github.io/mother-earth/`. Evidence: `reviews/evidence/2026-12-09-signals-c2-release/live-verify-and-focused-checks.json`.

- **Pins checked first (19:46:59), both fetched with `cache: 'no-store'`:**
  - manifest 27,336 B, sha256 `e199a154…f667`, equal to the pin;
  - verifier 20,949 B, sha256 `7f9af5b6…b3e1`, equal to the pin.
- **Pinned verifier, unchanged, run detached:** verifier hash rechecked before execution. **Candidate `6678f0f`, `manifest_ok` true, 165/165, no bad paths, 19:47:09–19:48:30 SAST. PASS.**
- **Focused live checks** on a fresh page load (the verifier had fetched every file, so request counts were taken afterwards), 19:49:48:

| Check | Result |
|---|---|
| Bands off by default | checkbox unchecked, state `off`, panel hidden, 0 intervals, **0 overlay requests** |
| First switch on | `on` in 611 ms; **2 requests** (overlay module and band file); 7 intervals; nothing left hidden; panel visible; band B7 |
| B7 comparison | "Kaolinite CM9: band value 0.40712 ± 0.00196; curve at the USGS centre about 0.30127; difference −0.10585"; 3 panel bars; centre tick and response present |
| B5 withholding | no kaolinite bar in the panel or on the main graph (2 panel bars); readout gives 95.3 % and the qualified USGS 0.79111 |
| Band selection | B2 selected, `aria-pressed` true, readout "B2 Blue (Landsat 8 OLI) …" |
| Off/on within the Open | intervals removed when off; on again with **0 new requests**; selection kept |
| Base graph | runs 3/1/3, dots 470/474/457 (released counts) |
| Leave (synthetic `pagehide`) | §2 `idle`, overlay `off`, overlay code released |
| Reopen | switch unchecked, `off`, 0 intervals; switching on again works. One new resource entry, the band data: the overlay script was re-evaluated from the browser's memory cache, as disclosed in the preview record |
| Static table and wording | Landsat 8 named; the OLI-2 sentence; "not satellite measurements"; no identification; 7 rows; B5 cell "withheld: 95.3 % … (USGS publishes 0.79111; its gap handling is not documented)" |

- A screenshot of the live §2 graph showed the seven intervals and labels B1, B3, B5, B6 and B7 at the pane's width.
- This is the desktop app's Chromium only: not Safari/iPhone, a screen reader or real bfcache.

## 4. Private-material scan (run at RC head `05ef230`, filed here as promised in the RC record)

Files are in `reviews/evidence/2026-12-09-signals-c2-release/`.
- **`check-activated` against `e4e3e75` and against `48ac68e`:**
  - activated true; 7,252 blobs; 3,434 archive members;
  - 8 forbidden hashes, 2 pixel references, the permit reference, 5 private text files with 78 markers;
  - exactly one permitted copy (the GR13L WebP);
  - the `pre_existing_in_base` set equals S12's.
  - **No new private material.**
- **`signals-iono-activated` in local mode:** **56/56.** The historical 0g/0k checks, which failed at S12, were repaired and frozen by the historical-gates work.
- The private inputs were staged from the Mac for the scan only and deleted from the cloud workspace at 17:44:06 SAST. GPT reviewed the reports and the scanner logic but did not rerun them with the private inputs.

## 5. Now in force

- **Manifest** `reviews/evidence/2026-12-09-signals-c2-rc-manifest.json` (165 paths, `e199a154…f667`) and **verifier** `reviews/evidence/2026-12-09-signals-c2-rc-live-verify.js` (`7f9af5b6…b3e1`). They replace S12's (`6c6197ec…5643` / `5d3e9d3b…4a08`).
- **Rollback:** `git revert -m 1 5d5d293`, on Chad's authority. The S12 manifest and verifier would then apply again.
- **Hub:** untouched (0.6.25). There was no Cloudflare change.

## 6. Carried

- **Byte margins** on the two modules: 19 B (§2) and 11 B (overlay). Any later change needs bytes found elsewhere or a cap decision by Chad.
- **Untested:** Safari/iPhone, VoiceOver, real bfcache, slow networks and device performance.
- **Unchanged:** Chad's two privacy decisions; the 320 px Sources overflow from three older entries; the source rechecks due (NOAA GOES 18 Dec; EarthScope 15 Dec).
- **Branches:** `signals-c2-assess`, `signals-c2-ui` and `signals-c2-rc` are fully merged and go at close-out. The 7 kept branches are unchanged.

## 7. Addendum, 10 Dec 2026: GPT's release review

- **GPT: PASS for the released C2 payload; no rollback recommended.** Filed unchanged:
  - `reviews/2026-12-10-signals-c2-release-review-gpt.md` (6,392 B, sha256 `b04c7af6b669b82a7fb252f61b4d8019ee37ead7e346d9419ca7f2bb21a013b8`);
  - evidence zip `reviews/evidence/2026-12-10-signals-c2-release-review-gpt/SIGNALS-C2-RELEASE-REVIEW-EVIDENCE-2026-12-10.zip` (16,269 B, sha256 `d17d2557308ed21e2af1f85707b2553481a08783aecb9926fb460a58e8d826b9`).
  - Both equal the originals in GPT's folder.
- **GPT confirmed independently:**
  - the merge and RC trees are equal (`495c7ea8…`);
  - records follow-up `fef3a7e` changed no served path;
  - deployment `8417736966` succeeded at 19:45:12 SAST and was later marked inactive when the records-only follow-up, deployment **`8417985757`**, succeeded at **19:52:52 SAST** with the payload unchanged;
  - a brief live UI smoke passed (bands off by default, B7, B5 withheld, B2, off/on);
  - the Mac served copies are 165/165 against the C2 manifest.
- **Reused and attributed, not rerun by GPT:** Claude's live run of the pinned verifier (165/165) and Claude's private-input activation result (56/56). The `pagehide` check stays synthetic.
- **Records reconciled:** completion plan rev 1.29, checklist rev 126. This record's six-negative-controls wording is carried into the close-out unchanged.
