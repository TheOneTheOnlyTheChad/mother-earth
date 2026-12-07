# SIGNALS §12A radio astronomy (MeerKAT Galactic Centre) — release candidate, for GPT's RC review

7 Dec 2026 · Claude. Times are UTC clock readings unless marked SAST (UTC + 2).

**Status: prepared, two items open.** GPT's R1 recheck files are not yet filed in the repository, and the full private ionosphere checks have not run. Both need Chad's Mac, which the session could not reach (bridge: "device not connected") at 17:40 UTC. Sections 2 and 6 say what is done and what remains. This record is updated in place when they are done; GPT's RC review should wait for that update.

## 1. Identity and authority
- **Chad (7 Dec):** "Prepare the release candidate for GPT review, including the manifest, REGISTER and full private ionosphere preservation checks. All caps hold; static headroom is 7 B. No merge or deployment yet. File this review and evidence unchanged."
- **Branch `signals-radioastro-rc`** from `signals-radioastro-ui` records head `d27eab1` (R1 code `01817f1`, GPT focused recheck PASS, 63/63 probes, as relayed by Chad). Main `dc3f27d`.
- **Payload commit (the candidate named in the manifest): `79934b2ae246e90b42af902445612f892dbb3301`.** Manifest and verifier commit `424e84e`. **RC head:** the records commit that follows (this file).
- Not merged, not deployed. No hub change, no download, no provider contact. Production needs Chad's own Approve line naming the exact candidate.

## 2. GPT's R1 recheck — filing pending
- Relayed by Chad: PASS at `01817f16…`, 63/63 independent probes; one nonblocking records correction (the break count is 20/20, not 21/21).
- **Not yet filed.** The review `.md` and evidence zip are on the Mac (`~/Documents/ChatGPT/Mother Earth/`); they are not among the files uploaded to this session. They will be filed unchanged under `reviews/2026-12-07-signals-radioastro-ui-preview-r1-recheck-gpt.md` and `reviews/evidence/2026-12-07-signals-radioastro-ui-preview-r1-recheck-gpt/`, with their sha256 and the zip's MANIFEST checked, once the Mac is reachable.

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

## 6. Ionosphere preservation
- **Done (public inputs only):** `signals-iono-disabled` at `424e84e` **10/10**, run without the private pixel reference (`signals-iono-disabled-public.txt`). The RC changes no ionosphere file.
- **Open — needs the Mac:** the full private checks as in §11's RC record §6:
  - stage `_source-data/signals-ionosphere/` (sample set; `SHA256SUMS-sample.txt` checked);
  - `build_iono.py check-disabled` on `git archive` of the RC with the nine private hashes and `--forbid-pixels` using the private A1 PNG;
  - the negative control (a re-encoded copy of the A1 PNG must fail);
  - `signals-iono-disabled` with the private reference (expect 10/10);
  - remove the private files from the container afterwards; commit outputs only.
- Until these run, this RC is not ready for GPT's review.

## 7. REGISTER
New entry "SARAO — The 1.28 GHz MeerKAT Galactic Center Mosaic, version 1.0 …" before the GWOSC entry (whose heading now says "12A radio astronomy separate"): decisions and reviews; source (the DOI release site, file name, size, ETag, Last-Modified); retrieval (byte ranges, two identical passes, never committed, no whole-file hash per D10); what is shown; assets and caps; licence CC BY-NC 4.0 and credit; limits; review cadence. **Release page last checked 7 Dec 17:38:29 UTC** through Chrome: licence, DOI and file listing unchanged.

## 8. Records in this RC
- This file; `STATUS.md` entry; `docs/concepts/SIGNALS-CHECKLIST.md` rev 85 (K6c GPT recheck; K7 split: RC prepared, two items open); the 20/20 corrections (§3); evidence `reviews/evidence/2026-12-07-signals-radioastro-rc/`.

## 9. Release plan (only on Chad's own Approve line naming the exact candidate)
Merge `--no-ff` of the RC head into main; Pages deploy; detect deployment (`signals-radioastro.js` served with its committed sha); live check with the new pinned verifier (manifest sha first; pass = `manifest_ok` true and 158/158); a short live look at §12A (Open, two requests, readout verified, credit and licence line); ionosphere still absent (module/asset/WebP 404); hub `/status` read only. Rollback: `git revert -m 1 <merge>`, returning to the 155-path manifest.

## 10. Limits (carried)
Chromium only (no Safari, phones, screen readers, real bfcache); compressed transfer sizes unmeasured; 7 B static headroom; image is historical (2018), not live; the Sgr A* label is a 0.24″ consistency check, not an accuracy measurement. Unchanged and separate: ionosphere disabled pending SANSA; 12B G8 wording; the Signals close-out; the five hub observations; the OpenSky pause.
