# Mother Earth logo and favicon: release record

3 Dec 2026, Claude. Times are UTC clock readings, with SAST (UTC + 2) where Chad reads them.

## 1. Approval and review

- **Chad's Approve line** (3 Dec 2026, his own words): "Approve: release the Mother Earth logo and favicon, page only, by merging candidate c1bd7fadc1c9783e913b366dd7ce673e2a324eb2 and pushing main." **Used up by this release.** It authorises no later code change.
- **GPT's final release-candidate review: PASS.** It is pre-release, not a live check.
  - Filed unchanged as `reviews/2026-12-03-brand-ui-release-rc-review-gpt.md`.
  - 6,303 B, sha256 `47643885ba189295f87c278899d14b4e05fc7a03fb807b094fd18fc5da0f45b7`, equal to the Mac copy `~/Documents/ChatGPT/Mother Earth/BRAND-UI-RELEASE-RC-REVIEW-2026-12-03.md`.
- **Earlier GPT verdicts, relayed by Chad in chat** (no review files were provided; recorded in `reviews/2026-12-03-brand-ui-preview.md` §6 and in the RC record):
  - preview `a838e60`: REVISE R1, D1 accepted;
  - revised preview `b3dbcd1`: PASS, R1 closed.

## 2. Release

- **Main reconfirmed** with `git ls-remote` at 04:49:14 UTC (06:49 SAST): `0172b2d8dc9e0cf38ea6863d5867428af26b24eb`.
  - Main was an ancestor of the candidate, so there were no later main commits to account for.
- **Merge:** `git merge --no-ff` of `c1bd7fadc1c9783e913b366dd7ce673e2a324eb2` → **`3b92cf58d3bea322e24c0239b10e926f6de54ebb`**, parents `0172b2d` and `c1bd7fa`.
  - **Merge tree `f3b1da7daaa3d7692301932370af3e9c4f159adb` = the candidate's tree.** Reviewed = approved = merged.
- **Pushed;** `git ls-remote` showed main at `3b92cf5` at **04:49:22 UTC (06:49:22 SAST)**.
- **Page only.** No hub, Worker, R2 or data change.

## 3. Live checks

**Verifier:** the pinned `reviews/2026-12-03-brand-ui-live-verify.js`, fetched from the live site in a browser-pane tab. Its bytes were checked in the page before running: 200, 13,763 B, sha256 `82c2c4ed…a6b1`. Those exact bytes were then evaluated, detached.

| Run | Time | Result |
|---|---|---|
| 1 | 04:50:48.705–04:51:29.949 UTC (06:50:48–06:51:29 SAST), on `sources.html` | Manifest gate **true** (200, 16,251 B, `646a8048…daf8`); **103/103**; bad none |
| 2 | 04:52:05.005–04:52:36.558 UTC (06:52:05–06:52:36 SAST), on `index.html` | Manifest gate **true**; **103/103**; bad none |

**Reports kept:**
- **Run 2, full report:** `reviews/evidence/2026-12-03-brand-ui-live-verify-report-run2.json`, 21,527 B, sha256 `f877c7317b832f1c23d04114062a3a2a0d0f48f9d1f555251049620179795084`.
  - In the page, the returned object was serialised as `JSON.stringify(report, null, 2)`, the same form the verifier logs, and its sha256 was computed there: `f877c731…5084`.
  - The filed bytes were written from the manifest and the run's reported times and fields. **Their sha256 equals the in-page value, so the file is byte-identical to the original return.**
- **Run 1:** the summary above is from the returned object (gate, counts, bad list, times). **Its full per-path report was not kept:** the tab moved to `index.html` for the functional check before it was saved. This is disclosed, not reconstructed.

**Short live functional check** (browser pane, 588 px wide, which is the two-row phone layout; real webfonts, 4 faces loaded), 04:51:54 UTC:
- **All eight pages, fetched fresh:**
  - heading text "Mother Earth";
  - mark `assets/brand/me-mark.svg` with `alt=""`;
  - three icon links;
  - `style.css?v=202612311200`;
  - seven tabs and eight Menu items.
- **The four brand files:** each 200 with the expected bytes.

  | File | Content type |
  |---|---|
  | `favicon.ico` | `image/vnd.microsoft.icon` |
  | `me-mark-small.svg` and `me-mark.svg` | `image/svg+xml` |
  | `apple-touch-icon.png` | `image/png` |

- **World View, as rendered:**
  - mark shown, regular file, 32 × 32, natural width 120;
  - heading not clipped;
  - header height 94 px;
  - no sideways scroll;
  - Menu clickable; it opened (`aria-expanded="true"`) and closed.
- **Not repeated live:** the other widths, which the suites cover; the favicon as drawn in a real browser tab; phones; Safari.

## 4. Hub

Untouched; this release is page only. Hub `collector_version` 0.6.25 was last read at 18:18:56 SAST on 2 Dec. It was not re-read for this release.

## 5. Served comparison in force

- **Manifest:** `reviews/evidence/2026-12-03-brand-ui-manifest.json`, 103 files, `646a8048…daf8`.
- **Verifier:** `reviews/2026-12-03-brand-ui-live-verify.js`, `82c2c4ed…a6b1`.
- Section 6's manifest and verifier stay as their own records.

## 6. Rollback

`git revert -m 1 3b92cf5`, on Chad's authority, reviewed against later main. Then verify against section 6's manifest `reviews/evidence/2026-12-02-signals-seismic-manifest.json` (99 files, `d66b56a2…9619`) with `reviews/2026-12-02-signals-seismic-live-verify.js` (`719bdb7d…5916`).

## 7. Carried limits

As in the RC record §5:
- D1 (hidden at 721–960 px);
- the R1 rule and browsers without `:has()`;
- main's fallback clipping at 320/340 px;
- favicon display, iOS, Safari, phones and screen readers not observed;
- Animals pins not extended;
- smoke-fixes carried.
