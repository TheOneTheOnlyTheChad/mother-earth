# SIGNALS §12A radio astronomy (MeerKAT Galactic Centre) — release candidate, for GPT's RC review

7 Dec 2026 · Claude. Times are UTC clock readings unless marked SAST (UTC + 2).

**Status: ready for GPT's RC review.** The two items left open at 17:45 UTC (the Mac was unreachable) were closed once Chad's Mac was back: GPT's R1 recheck is filed unchanged (§2) and the full private ionosphere checks pass (§6).

## 1. Identity and authority
- **Chad (7 Dec):** "Prepare the release candidate for GPT review, including the manifest, REGISTER and full private ionosphere preservation checks. All caps hold; static headroom is 7 B. No merge or deployment yet. File this review and evidence unchanged."
- **Branch `signals-radioastro-rc`** from `signals-radioastro-ui` records head `d27eab1` (R1 code `01817f1`, GPT focused recheck PASS, 63/63 probes, as relayed by Chad). Main `dc3f27d`.
- **Payload commit (the candidate named in the manifest): `79934b2ae246e90b42af902445612f892dbb3301`.** Manifest and verifier commit `424e84e`; records `39d5122`. **RC head:** the records commit that follows (this update).
- Not merged, not deployed. No hub change, no download, no provider contact. Production needs Chad's own Approve line naming the exact candidate.

## 2. GPT's R1 recheck, filed unchanged
- `reviews/2026-12-07-signals-radioastro-ui-preview-r1-recheck-gpt.md` — 6,004 B, sha256 `936f17a8687746243afe1ea61cecf5dcf5246f16d60d3bdc2ca25e8fef729f75`, equal to the Mac copy. **PASS for preview; R1 closed; prepare the release candidate.** 63/63 independent probes; packet checks 9/9.
- Evidence zip `reviews/evidence/2026-12-07-signals-radioastro-ui-preview-r1-recheck-gpt/SIGNALS-SECTION12A-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-07.zip` — 42,830 B, sha256 `9b23eec064529ab7fcfc0fd206a87917c487d01047ba8223126a18353f5e0753`; its MANIFEST (`files`) 14/14 members match (the manifest does not list itself). It carries the R1 record as reviewed, with "21/21"; that copy stays unchanged.
- GPT's handoff items and where they are met: REGISTER (§7); reviewed served manifest (§5); integration identity (§1, §4); release evidence (this file, §5); full private ionosphere hash and pixel check (§6); break count 20/20 (§3).

## 3. Correction carried from GPT's recheck: 20 breaks, not 21
- `reviews/evidence/2026-12-07-signals-radioastro-ui-preview-r1/breaks.log` has **20** lines, each `applied=1 fails=1`: 16 module breaks (the preview's 14 plus `no-singleton` and `no-hidden-guard`) and 4 loader breaks.
  - Module (16): origin, no-flip, canvas-offset, cell-round, bin-inward, hash-skip, size-skip, raster-skip, no-prereveal-check, stale-adopt, no-leave-reset, old-caption, extra-request, deadline-long, no-singleton, no-hidden-guard.
  - Loader (4): loader-no-leave, loader-no-hidden, loader-stale-onload, loader-fresh-t0.
  - So the preview had 14 breaks and R1 added 6 (2 module + 4 loader) = 20. The R1 record's "21/21" and "the 14 earlier ones, plus 2 + 4" summed wrongly.
- Corrected in place, with a dated correction note: the R1 record, checklist K6b, the STATUS R1 entry. The log itself was right and is unchanged.

## 4. Implementation delta from the reviewed R1 `01817f1`
- **Served files: none changed.** `git diff 01817f1 79934b2` on served HTML/JS/CSS and `assets/` is empty.
  - `signals-radioastro.js` 17,049 B, `6c056286…afc4`
  - `signals.html` 84,482 B, `382baf92…31d2`
  - `sources.html` 237,939 B, `39403494…2db6`
  - `assets/signals/radioastro/gc-mk-1284-818.webp` 184,656 B, `8c4b6a75…4200`
  - `assets/signals/radioastro/SOURCE.json` 2,700 B, `6489e1f4…5116` (provenance only, never fetched by the page)
- **Not served:** `phase1/signals/release_manifest.mjs` (covers `assets/signals/radioastro/`; note names section 12A); `REGISTER.md` (new entry); records and evidence.
- **Caps unchanged and met:** module 17,049 B (cap 20,000); image 184,656 B (cap 190,000); first Open 201,705 B in two requests (cap 215,000); `signals.html` static growth 7,493 B (cap 7,500; 7 B headroom).
- **Focused checks at the RC (`424e84e`, served bytes identical):** `signals-radioastro-ui` **57/57**; builder `--check` against the retained source **OK** (WebP and SOURCE.json byte-identical). R1's other evidence (20/20 breaks, builder 12/12, signals-ui 66/66, gw-ui 178/178, nav 3,886/3,886) is reused: the code and its inputs are unchanged (testing rule). Outputs in `reviews/evidence/2026-12-07-signals-radioastro-rc/`.

## 5. Served-file manifest and verifier
- **Tool:** `phase1/signals/release_manifest.mjs`, now covering `assets/signals/radioastro/`.
- **Manifest:** written from a clean `git archive` export of `79934b2`, base the in-force 155-path manifest (`reviews/evidence/2026-12-06-signals-radio-rc-manifest.json`, `e9099b0c…200c`).
  - **`reviews/evidence/2026-12-07-signals-radioastro-rc-manifest.json`: 158 paths, 25,932 B, sha256 `751778a57b1a396f3372864c7aff4b91d610b429ece7d6f488157d8256b39452`.** Candidate `79934b2`.
  - Added 3: `signals-radioastro.js`, `assets/signals/radioastro/SOURCE.json`, `assets/signals/radioastro/gc-mk-1284-818.webp`. Changed 2: `signals.html`, `sources.html`. Removed 0. `--check` from the export: equal.
- **Verifier:** **`reviews/evidence/2026-12-07-signals-radioastro-rc-live-verify.js`, 20,170 B, sha256 `491d8c654f25ae024541a60cb96663b7aaf9f96e929e8321281cd4bc8c0be4d4`.** Generated by the tool from that manifest (its `MANIFEST` constant names the repo path); same mechanics as §11's; site constant the live Pages site.
- **Local run** (17:39:25–17:39:26 UTC, the verifier's own clocks): a copy with only its `SITE` constant pointed at a local server of the `79934b2` export (the harness refuses unless that constant appears exactly once; requests to any other host are aborted): `manifest_ok` true, **158/158**. **Negative control** (17:39:26–17:39:27): one byte of `signals-radioastro.js` flipped in transit: `manifest_ok` true, **157/158**, bad exactly `signals-radioastro.js`. Evidence `reviews/evidence/2026-12-07-signals-radioastro-rc/local-verify.json`.
- **After an approved release:** check the live manifest's sha first, then run this verifier unchanged, detached. **Pass = `manifest_ok` true and 158/158.** Until then the 155-path manifest and its verifier stay in force (rollback reference).

## 6. Ionosphere preservation (private inputs staged, used, then removed)
- Private files staged from the Mac `_source-data/signals-ionosphere/` (sample set, `SHA256SUMS-sample.txt` 7/7 OK; `pending-payload/SHA256SUMS.txt` 3/3 OK) into the container for this check only; **removed from the container afterwards** (a search of the container finds none); nothing private committed.
- **`build_iono.py check-disabled` on `git archive 39d5122`** (the RC records head before this update; it holds the manifest, verifier and all served files; later commits add only text records) with the **nine private hashes** — the same nine as §11's RC (A1/A2/A3 PNGs `21eb509a…5aad`, `bda2bfd2…12fb`, `5bbb3cab…5ec3`; WebP `6f36e687…f4f6`; content r1 `fbe837ba…83a9`, r0 `1b215cce…ad08`; lists `30296210…3251`, `ab00c79e…370c`, `70bffe3f…61dd`) **and `--forbid-pixels` with the private A1 PNG**: **passes** — `{"disabled": true, "blobs_scanned": 6174, "archive_members": 2793, "forbidden_sha256": 9, "images_pixel_compared": 0, "allowed_synthetic": 4}`. No same-size image other than the allowed synthetic fixture; the new WebP is 818 × 818. Output `check-disabled.txt`.
- **Negative control:** the same tree plus a re-encoded copy of the private A1 PNG (different bytes, same pixels): **fails**, "pixel-identical to the private source image" (`check-disabled-negative-control.txt`).
- **`signals-iono-disabled` at `39d5122` with the private pixel reference:** **10/10** (`signals-iono-disabled-private.txt`). A first attempt passed the image file instead of its folder to `SIGNALS_IONO_SRC` and failed 9/10 on the missing path; rerun with the folder as the suite expects. The public-input run (10/10, `signals-iono-disabled-public.txt`) is kept.
- The ionosphere feature stays disabled and unpublished; this RC changes none of its files.

## 7. REGISTER
New entry "SARAO — The 1.28 GHz MeerKAT Galactic Center Mosaic, version 1.0 …" before the GWOSC entry (whose heading now says "12A radio astronomy separate"): decisions and reviews; source (the DOI release site, file name, size, ETag, Last-Modified); retrieval (byte ranges, two identical passes, never committed, no whole-file hash per D10); what is shown; assets and caps; licence CC BY-NC 4.0 and credit; limits; review cadence. **Release page last checked 7 Dec 17:38:29 UTC** through Chrome: licence, DOI and file listing unchanged.

## 8. Records in this RC
- This file; `STATUS.md` entries; `docs/concepts/SIGNALS-CHECKLIST.md` rev 86 (K6c GPT recheck filed; K7 RC ready for GPT); the 20/20 corrections (§3); evidence `reviews/evidence/2026-12-07-signals-radioastro-rc/`.

## 9. Release plan (only on Chad's own Approve line naming the exact candidate)
Merge `--no-ff` of the RC head into main; Pages deploy; detect deployment (`signals-radioastro.js` served with its committed sha); live check with the new pinned verifier (manifest sha first; pass = `manifest_ok` true and 158/158); a short live look at §12A (Open, two requests, readout verified, credit and licence line); ionosphere still absent (module/asset/WebP 404); hub `/status` read only. Rollback: `git revert -m 1 <merge>`, returning to the 155-path manifest.

## 10. Limits (carried)
Chromium only (no Safari, phones, screen readers, real bfcache); compressed transfer sizes unmeasured; 7 B static headroom; image is historical (2018), not live; the Sgr A* label is a 0.24″ consistency check, not an accuracy measurement. Unchanged and separate: ionosphere disabled pending SANSA; 12B G8 wording; the Signals close-out; the five hub observations; the OpenSky pause.
