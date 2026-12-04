# SIGNALS section 2 (Spectral fingerprints, USGS Spectral Library 7): release candidate packet

4 Dec 2026 · Claude · branch `signals-spectral-rc`. **Not merged, not deployed, not approved for release.** A release needs Chad's own "Approve: …" line naming the exact candidate commit. Times are UTC clock readings. Written 05:33:43 UTC.

## 1. Candidate

- **Served tree:** `2f2bb0937ba6df51dcb608fe3d057390d450c6a6`, preview r1, which GPT passed (R1 closed; C1, C2 addressed), unchanged.
  - The RC branch starts at that commit and adds records and one tool change only: this packet, the manifest and verifier, the ScienceBase recheck, GPT's filed recheck, the record corrections (§3), REGISTER's "Last checked" line, checklist, STATUS, and `phase1/signals/release_manifest.mjs` (§5).
  - No served path differs from `2f2bb09`. The manifest is written from a clean `git archive` export of `2f2bb09` and checks equal to it.
- **Base on main:** `58f6a8f93107bb05771dea965d6301fb7d95b248` (`git ls-remote`, 4 Dec, unchanged). Main is an ancestor of the candidate; a trial merge into main is clean. The served change against main is the 28-file section 2 preview diff (+1,125/−7 lines).

## 2. GPT reviews on this candidate line

| Review | Result |
|---|---|
| Branch preview (`e766d19`) | REVISE R1; C1, C2. Filed `reviews/2026-12-04-signals-spectral-ui-preview-review-gpt.md` (`23f86caa…03bd`), zip `2229683a…024e` |
| Preview r1 (`2f2bb09`) | **PASS, R1 closed.** Filed unchanged now: `reviews/2026-12-04-signals-spectral-ui-preview-r1-recheck-gpt.md` (`3c9a3dfd5e3cbb597161f752d87954dbcac77a610a34416402d76b4f9c31e986`), zip `reviews/evidence/2026-12-04-signals-spectral-ui-preview-r1-recheck-gpt/` (`55cccf0b6cf91bc22c7de910156dcd694193b290bba2a0f7d3c60724bee38fb3`); both equal to the staged copies of GPT's Mac files |

## 3. Record corrections GPT asked for (appended, nothing rewritten silently)

- **Break count:** 22 break definitions (19 module + 3 page/loader), not 23. At r1 the two affected band breaks were rerun (`band-default-on` retargeted, `band-state-retained` new); the results of the 20 unchanged definitions were reused. Corrected in the preview record (r1 addendum and §2 table, marked) and checklist F4a.
- **§0 sizes:** the preview record's 14,224 B module / 40,339 B first open are now labelled as `e766d19` measurements, with r1's 14,324 B / 40,439 B beside them.
- **Hash suffix:** the preview review's sha256 is `23f86caa…03bd`; "…024e" was the zip's suffix. Corrected (marked) in the preview record; STATUS keeps its 05:17 entry and gets this correction appended in the RC entry.

## 4. Source metadata recheck before freeze (metadata only)

- **Read:** ScienceBase item `586e8c88e4b0f5ce109fccae` (`?format=json`) in Chad's Chrome at **05:31:38 UTC**. No source bytes downloaded.
- **Result: equal.** `ASCIIdata_splib07a.zip` listed at 21,812,828 B, MD5 `bfe74068d85811e52e5e07d017720a17` (uploaded 2017-03-03; item last updated 2020-09-30), the same as the retained file and the builder's pins.
- **Evidence:** `reviews/evidence/2026-12-04-signals-spectral-rc/sciencebase-recheck-2026-12-04.json`. REGISTER "Last checked" updated to this reading.

## 5. Served-file manifest and pinned verifier

- **Base:** the in-force section 1 manifest `reviews/evidence/2026-12-03-signals-landsat-rc-manifest.json` (133 paths, sha256 `61bffef2…57b7`), kept unchanged.
- **Tool:** `phase1/signals/release_manifest.mjs`, changed only to also cover `assets/signals/spectral/` (plus neutral wording). Regression: run on an export of `25e67bb` against the Animals base, it still checks **equal** to the 133-path section 1 manifest. The unchanged `2f2bb09` tool reports **NOT EQUAL** against the new manifest (it misses the two spectral data files).
- **Manifest:** `reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json`, **136 paths**, sha256 `3825ca5fd7caa0122d7f9b038b54e9648f2d9c5fb38a00fa67e2278448037bc2`.
  - Keeps all 133 base paths: 131 byte-identical, 2 changed (`signals.html`, `sources.html`).
  - Added 3: `signals-spectral.js`, `assets/signals/spectral/SOURCE.json`, `assets/signals/spectral/usgs-splib07a-beck-3.json`. Removed 0.
  - `--check` against the export: equal.
- **Verifier:** `reviews/evidence/2026-12-04-signals-spectral-rc-live-verify.js`, sha256 `3b1b293250b0907a30e38242181d2cec1c0bcab923383e128cb511cd785b504d`. Expected values embedded from the manifest only; candidate `2f2bb09…`. It first checks the manifest's own sha256 on the site, then every path. To be run unchanged, detached, from a no-CSP page on the live site after an approved deployment.
- **Local trial of the verifier mechanics** (not the live site): a copy differing only in `SITE` (diff-checked), against a local server of the export: `manifest_ok: true, checked 136, ok 136`. Negative control, one byte of the spectral data file flipped in the served copy: `ok 135`, bad = that path.

## 6. Evidence reused (served files unchanged since GPT's PASS)

- Preview record `reviews/2026-12-04-signals-spectral-ui-preview.md` with the r1 addendum: page suite 87/87; 22 break definitions all failing it; builder 27/27 and `--check` byte-identical; `spectral_sri.mjs --check`; shared Signals suites; screenshots.
- Measured at `2f2bb09`: module 14,324 B, data 26,115 B, first open 40,439 B; SRI key `202612040700`, `sha384-HFiiM2ew…KDq`.
- Disclosed, unchanged: `signals-animals-ui` 107/108 (19b, historical whole-page growth gate, +8,521 B; not section 2's budget). No Animals testing detour.
- No test was rerun: the RC changes no served file and no code under test; the only code change is the manifest tool, checked above.

## 7. At release (after Chad's Approve line), not now

1. Merge `signals-spectral-rc` into main (fast-forward possible).
2. Change REGISTER's USGS Spectral Library entry from "branch preview, not released" to live, with the release time.
3. After deployment, run the pinned verifier unchanged on the live site and file its report.

## 8. GPT RC review and final records-only head (appended 05:47:12 UTC)

- **GPT: PASS for `5176ccf900c9d562c73f0b4dd9da1024ce00bea6`.** Filed unchanged: `reviews/2026-12-04-signals-spectral-release-rc-review-gpt.md` (`2a431722a80854508ea848029fd3dedb5b0a8415b3c0d48055485380fe780dc4`) and zip `reviews/evidence/2026-12-04-signals-spectral-release-rc-review-gpt/` (`0791381299a56232c9d83b2869d999d6b228d92102c5922187e3bec10a9ec6bf`); both equal to GPT's Mac files.
- Correction GPT asked for: checklist F4 now gives the preview review's sha as `23f86caa…03bd`.
- 19b attribution, as GPT asked: **107/108 at +8,521 B** is the `e766d19` run; current static growth at `2f2bb09` is +8,529 B. No Animals run or pin update.
- **Identity of the final records-only head** (the commit that adds this section; its hash is given to Chad for his Approve line and recorded in STATUS and the release record): it changes only this packet, the checklist, STATUS and the filed GPT review. Checked before commit: all 136 manifest paths byte-identical to the reviewed RC `5176ccf` and to payload `2f2bb09`; manifest sha256 `3825ca5f…7bc2` and verifier sha256 `3b1b2932…504d` unchanged; main `58f6a8f` is an ancestor (integrated, fast-forward possible); working tree clean after commit.
- **At release:** merge without force-push; verify the deployed tree/payload identity; wait for Pages; fetch and sha-check the verifier, then run it unchanged; require `manifest_ok === true` **and** 136/136; save the full result; inspect the settled section (on-demand load, three curves with gaps, readout, band toggle, reopen/retry where practicable, synthetic vs real bfcache stated). Approved head, merge commit and payload `2f2bb09` recorded separately. Rollback: for a merge commit `git revert -m 1 <merge>`, then verify against the section 1 133-path manifest/verifier, on Chad's authorization; for a fast-forward, the actual release-range revert.
