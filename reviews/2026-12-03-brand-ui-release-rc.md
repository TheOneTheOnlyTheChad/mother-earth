# Mother Earth logo and favicon: release candidate (`brand-ui`), for GPT's final review

3 Dec 2026, Claude. Times are UTC clock readings (SAST = UTC + 2). **Candidate only: no merge, no deployment, no hub change.** Production needs Chad's own Approve line naming the exact candidate commit. GPT's suggested lines are never that approval.

## 0. Bottom line

- **Candidate:** the commit that adds this file on `brand-ui` (its hash is given in the chat report and in the release record). It contains:
  - the reviewed preview `b3dbcd1`;
  - this record, the 103-file manifest and the pinned live verifier.
- **Served files:** identical to `b3dbcd1`, which GPT passed (revised-preview PASS, R1 closed, D1 accepted). This commit adds only records under `reviews/`.
- **Release:**
  - `git merge --no-ff` of the candidate into main `0172b2d`, then push;
  - page only, with no hub, Worker or data change;
  - after the push, the live check runs with the pinned verifier.

## 1. Decisions and approvals on record

- **Chad's go for the preview** (3 Dec 2026): the eight pages; the mark beside the heading (regular mark at about 32 px, the heavier small version where smaller); `favicon.ico`, an SVG favicon and an Apple touch icon; local assets, explicit dimensions, empty alt text; subtitle, clock, navigation and current marks preserved; proportionate checks; no blanket sweep and no automatic Animals pin extension; production on his own Approve line.
- **GPT, preview `a838e60`:** REVISE, R1 (fallback-font heading clipping on narrow clocked pages); D1 accepted (mark hidden at 721–960 px). Relayed by Chad in chat.
- **GPT, revised preview `b3dbcd1`:** PASS; R1 closed; D1 accepted. Relayed by Chad in chat.
- **Chad's go for this candidate** (3 Dec 2026): "prepare the bounded release candidate with its 103-file manifest and pinned live verifier. Reuse unchanged evidence; no further blanket sweep."

## 2. What the release changes (against main `0172b2d`)

| Path | Change | Bytes | sha256 |
|---|---|---|---|
| `index.html`, `timeline.html`, `moon.html`, `sun.html`, `tides.html`, `animals.html`, `sources.html`, `signals.html` | each gets three icon links; the mark in `<h1>` inside `<picture>`; `style.css?v=202612311200` | see manifest | see manifest |
| `style.css` | BRAND-MARK block only | 92,229 | `f80d1fab2acf…` |
| `assets/brand/me-mark.svg` | new | 450 | `52e3753e4338…` |
| `assets/brand/me-mark-small.svg` | new | 449 | `1d33a37f5de0…` |
| `assets/brand/favicon.ico` | new | 4,837 | `2f354bfdd049…` |
| `assets/brand/apple-touch-icon.png` | new | 8,549 | `61b4974335a2…` |

Not served to visitors, but in the release: `phase1/brand-ui.test.cjs`, the preview record and its evidence, and this record with its manifest and verifier.

## 3. Served-file manifest and live verifier

- **Manifest:** `reviews/evidence/2026-12-03-brand-ui-manifest.json`.
  - 103 paths: 50 root page files and 53 assets.
  - 16,251 B, sha256 **`646a8048944c0a828951b806212ef1eeeee861e591b3befd8ed2264f7195daf8`**.
  - Same format as section 6's (`indent=1`, UTF-8, trailing newline).
  - Section 6's 99 paths keep their order and the four `assets/brand/` files follow.
  - Every entry was computed from the candidate tree.
  - Against section 6's live manifest: changed 9 (the eight pages and `style.css`); added 4 (`assets/brand/*`); removed none. The other 90 entries are byte-equal.
- **Verifier:** `reviews/2026-12-03-brand-ui-live-verify.js`.
  - 13,763 B, sha256 **`82c2c4ede6d5af2fd0d07ee1ca49730ec03d36a0e93224a6a9902d1b0192a6b1`**.
  - Made from the reviewed section 6 verifier. Only the header comment, the manifest identity (path, sha256, bytes) and the embedded list differ; `diff` of the rest is empty.
  - `node --check` passes.
- **Dry run before release:** the verifier ran unchanged except for `SITE` pointed at a local static server on the candidate tree. Result: manifest gate true, 103/103, bad none. This only shows the list matches the tree; the real check is live, after release.
- **Live check after release, as for section 6:**
  - In a browser-pane tab on the live site, fetch the verifier's bytes and check their sha256 in the page.
  - Evaluate those exact bytes detached and poll for the result.
  - Expect: manifest gate true, 103/103, bad none.
  - Run it twice, and record times in UTC and SAST.

## 4. Evidence reused (unchanged inputs since it was produced)

| Run | On | Result |
|---|---|---|
| `phase1/brand-ui.test.cjs` | `b3dbcd1` | 2,204 passed, 0 failed |
| Its five breaks | `b3dbcd1` | each fails: 38, 38, 64, 56, 96 |
| R1 assertion | `a838e60` / `b3dbcd1` | fails on `a838e60` (24 fallback clip failures); passes on `b3dbcd1` |
| `phase1/signals-nav.test.cjs` | `b3dbcd1` | 3,886 passed, 0 failed (= main) |
| `phase1/desktop-overflow.test.cjs` | `a838e60` and main | 286/0 each; R1 only applies below 430 px |

Details: `reviews/2026-12-03-brand-ui-preview.md` §4 and §6. The served files of the candidate equal those of `b3dbcd1`, so no suite was re-run. In line with the standing testing rule, there was no blanket sweep and no Animals pin extension.

## 5. Carried limits (disclosed)

- **D1:** the mark is hidden at 721–960 px (accepted).
- **R1 rule:** below 430 px the mark is not shown on the six clocked pages. Browsers without `:has()` show it there, and with fallback fonts it then clips the heading, as `a838e60` did.
- **Fallback-font heading clipping, as on main:** 21 px at 320 px and 1 px at 340 px on the clocked pages. This predates this work.
- **Not observed:** the favicon as drawn in real browser tabs, iOS home-screen use of the touch icon, Safari, a second engine, a real phone or a screen reader. Only links, files and header layout were checked (headless Chromium).
- **Animals suite** (`phase1/animals-tab-ui.test.cjs`): not run. Its historical whole-site pins flag changed shared files by design; the pins are not extended. Animals code and data are unchanged.
- **`smoke-fixes`:** not run; its 11 FAIL lines are carried as on main.

## 6. Rollback

`git revert -m 1 <release merge>`, on Chad's authority, reviewed against later main. Then verify against section 6's manifest `reviews/evidence/2026-12-02-signals-seismic-manifest.json` (99 files, `d66b56a2…9619`) with `reviews/2026-12-02-signals-seismic-live-verify.js` (`719bdb7d…5916`).

## 7. Approval line (for Chad only, after GPT's final review)

Chad writes his own line naming the candidate commit given in the chat report. Suggested shape, not an approval:

"Approve: release the Mother Earth logo and favicon, page only, by merging candidate <commit> and pushing main."
