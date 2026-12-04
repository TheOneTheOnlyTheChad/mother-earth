# SIGNALS section 8 (Schumann resonances): release candidate for GPT review

4 Dec 2026 · Claude · branch `signals-schumann-rc`. **Not merged, not deployed; no hub change; no new source bytes; no provider contact.** Times are UTC clock readings unless marked SAST.

## 0. Bottom line

- **Payload = the GPT-passed preview `8898ac53ca29aac1c584fb2c1070eaec5169b344`.** The RC branch starts at that commit and adds records and one tool change only: GPT's preview review (filed unchanged), this packet, the REGISTER entry, the Zenodo metadata recheck, the manifest and verifier, `phase1/signals/release_manifest.mjs` (§4), checklist and STATUS. **No served file differs from the payload** (checked, §5).
- **Chad, 4 Dec 2026:** "I accept the disclosed static-page growth. Go: prepare the bounded section 8 RC and return the frozen candidate to GPT. No merge, deployment or hub change." The accepted growth is `signals.html` **+8,580 B** against main `03b8e64` (33,912 → 42,492 B; 1,580 B over the assessment's ≤ 7,000 B estimate), as recommended by GPT's preview review.
- **Measured (unchanged from the preview):** data 9,655 B (cap 11,000), module 13,195 B (target 16,000), first open 22,850 B in 2 requests (cap 27,000).
- **Manifest:** `reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json`, **139 paths**, 22,875 B, sha256 `e94e0791ffcb63bac6fc1074428edc18f0329675ce6d2674c4e16179a0fd70b3`; extends the in-force section 2 manifest (136, `3825ca5f…7bc2`): **added 3** (`signals-schumann.js`, `assets/signals/schumann/SOURCE.json`, `assets/signals/schumann/nck-2023-02-10-20-freq.json`), **changed 2** (`signals.html`, `sources.html`), removed 0; candidate field = payload `8898ac5`.
- **Pinned verifier:** `reviews/evidence/2026-12-04-signals-schumann-rc-live-verify.js`, 18,032 B, sha256 `f52d15db8a710c6e0f64787b05ed4809cb92e1be67124aa96cf8e7b4dba08929`. Local trial 139/139 with `manifest_ok` true; negative control 138 (§4).
- **Zenodo pre-freeze recheck (metadata only):** 08:30:20 UTC, equal (§3).

## 1. GPT's preview review (filed unchanged)

- `reviews/2026-12-04-signals-schumann-ui-preview-review-gpt.md`, sha256 `961bf4c7238859e47e0758ca722bc35b0175f5856123349bb2a80b7b0767d62d`; evidence zip `reviews/evidence/2026-12-04-signals-schumann-ui-preview-review-gpt/SIGNALS-SCHUMANN-UI-PREVIEW-REVIEW-EVIDENCE-2026-12-04.zip`, `ca98109413d20c363eeea5b7e4d3706870d35a83947517b47982d067b0091fc8`. Both equal to the Mac copies; the zip's 13 members equal its MANIFEST.
- **Verdict: PASS for RC preparation, no blocking revision.** GPT compared all 1,584 values/nulls with the sources, reran the builder suite (32/32), checked rendering, readouts, gaps, narrow layout and local fault fixtures in its browser pane, accepted the 12b hardening, and recommended accepting the static growth. GPT's headless suite rerun could not launch a browser; **98/98 and the other break and shared-suite results are Claude's evidence, not a GPT rerun** (as GPT records).
- **Carried, nonblocking (GPT):** at 390 px the long x-axis caption ("February 2023, source UT labels (day ticks at 00:00)") clips at the chart edge; ticks, the explanation above the chart and the readout stay complete. Not changed in this RC (it would change the reviewed module); later polish, with its own review.

## 2. What the RC adds (records and tool only)

| Path | Change |
|---|---|
| `reviews/2026-12-04-signals-schumann-ui-preview-review-gpt.md` + zip | GPT's preview review, filed unchanged |
| `REGISTER.md` | New entry: Zenodo 13220677 v2.0 (source, rights CC BY 4.0, shown, assets, limits, coverage, review cadence with last check, not used, commercial use). Not a served path in the manifest. |
| `reviews/evidence/2026-12-04-signals-schumann-rc/zenodo-recheck-2026-12-04.json` | Pre-freeze metadata recheck |
| `phase1/signals/release_manifest.mjs` | Also covers `assets/signals/schumann/`; note names section 8; nothing else changed |
| `reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json`, `…-rc-live-verify.js` | New manifest and pinned verifier |
| `reviews/2026-12-04-signals-schumann-release-rc.md` | This packet |
| `docs/concepts/SIGNALS-CHECKLIST.md`, `STATUS.md` | Records |

## 3. Zenodo metadata recheck before freeze

Browser pane, `GET https://zenodo.org/api/records/13220677` (no-store), 08:30:20.609 UTC: HTTP 200; version **2.0**; licence **cc-by-4.0**; record updated 2026-04-30T13:21:50Z (unchanged since the assessment read at 06:39:47 UTC); 14 files listed; `NCK_f1/f2/f3_2023_02_10-20.txt` each 5,662 B with MD5s `1d2417b6…1818`, `a440d20d…d7de`, `4dd4bf3f…65d9` — **equal to the retained files and to `build_schumann.py`'s pins**. File: `reviews/evidence/2026-12-04-signals-schumann-rc/zenodo-recheck-2026-12-04.json`. REGISTER "Last checked" set to this reading.

## 4. Served-file manifest and pinned verifier

- Written by the updated `release_manifest.mjs` from a clean `git archive` export of the payload `8898ac5`: `--base reviews/evidence/2026-12-04-signals-spectral-rc-manifest.json --out reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json --candidate 8898ac53…b344 --verifier reviews/evidence/2026-12-04-signals-schumann-rc-live-verify.js`; then `--check`: **equal, 139 paths; added 3, changed 2, removed 0**.
- **Local trial of the verifier mechanics** (not the live site): a copy differing only in `SITE` (1 line, diff-checked), run in Chromium from a no-CSP page of a local server of the export: **`manifest_ok: true, checked 139, ok 139`**. Negative control, one byte of the section 8 data file flipped in the served copy: **`ok 138`**, bad = `assets/signals/schumann/nck-2023-02-10-20-freq.json` (08:31 UTC).

## 5. Payload identity and focused validation

- Served paths at the RC head are byte-identical to the payload `8898ac5` for all 139 manifest paths (checked with `git diff --name-only 8898ac5 HEAD` against the manifest list and a blob comparison before commit; result recorded in §8).
- **Evidence reused** (served files unchanged since the preview, per the testing rule): section 8 suite 98/98 and 25/25 breaks; builder 32/32 and `--check`; shared Signals suites (`signals-ui` 66, `signals-nav` 3,886, `signals-sound-ui` 86, `signals-spectral-ui` 87 plus its three adjacent loader controls, `signals-landsat-ui` 95, `signals-seismic-ui` 71, `signals-solar-ui` 76; `signals-animals-ui` 107/108 with the disclosed historical 19b gate at +8,580 B); all loader SRI checks OK. No rerun: nothing they test changed.
- **Rerun because the RC changed it:** the manifest tool (`--check` equal) and the verifier (local trial and negative control above).

## 6. Release plan (only on Chad's own Approve line naming the final head)

1. Merge the final RC head into main `--no-ff`, no force-push; confirm the merge tree's served paths equal the payload's.
2. Wait for GitHub Pages ("pages build and deployment") to succeed for the merge.
3. From a no-CSP page on the live site, fetch the verifier, check its sha256 (`f52d15db…8929`), then run it unchanged, detached; require **`manifest_ok === true` and 139/139**; save the full report.
4. Inspect the live section (nothing fetched before Open; module + data on Open; three panels with the breaks; readouts at 19 Feb 18:30 and 19:30; Sources `#signals-schumann`).
5. Records: release record, REGISTER status line, checklist, STATUS, handover at close-out.
- **Rollback:** `git revert -m 1 <merge>`, then verify against the section 2 manifest (136 paths, `3825ca5f…7bc2`) and its verifier (`3b1b2932…504d`).

## 7. Carried (disclosed, not resolved)

- Real phones, Safari or a second engine, screen readers, real bfcache (synthetic `pagehide`/`pageshow` only), slow real networks, hardware.
- 390 px x-axis caption clipping (GPT, nonblocking).
- `signals-animals-ui` 19b historical whole-page growth gate (+8,580 B): kept, not raised, no Animals cleanup or pin extension.
- Source qualifications as in REGISTER and assessment §11 (averaging-interval position undocumented; amplitude calibration undocumented; no per-value quality flags).

## 8. Final records-only head

- **This commit** (the one that adds this packet; see `git log -1 -- reviews/2026-12-04-signals-schumann-release-rc.md`) is the frozen RC head for GPT's review. Checked before commit: **all 139 manifest paths in the working tree are byte-identical to the payload `8898ac5` and to the manifest's sizes and sha256** (Python comparison against `git show 8898ac5:<path>`, 0 differences). Its changes against the payload are records, evidence and `phase1/signals/release_manifest.mjs` only (§2).
- If GPT passes it, any later records-only head (filing GPT's RC review) will be checked the same way and named for Chad's Approve line.

## 9. GPT's RC review and the final records-only head

- GPT's RC review **PASS for `ea09be37fe69d68c38daa499f66b0bb21369023d`, no blocking revision**, filed unchanged: `reviews/2026-12-04-signals-schumann-release-rc-review-gpt.md` (sha256 `d6888be1acf7d6e476196ce661ab44fc90088d8cbc0893583b2ce482347128e5`), zip `reviews/evidence/2026-12-04-signals-schumann-release-rc-review-gpt/SIGNALS-SCHUMANN-RELEASE-RC-REVIEW-EVIDENCE-2026-12-04.zip` (`bb8cc78a3cfb27df163375dee12a22f1ba536762aad81a220bfdd75c32ddd8b1`); both equal to the Mac copies; zip 12/12 members equal to its MANIFEST. GPT reproduced the manifest and verifier byte for byte, confirmed 139/139 payload identity, and showed that a corrupted manifest byte gives `manifest_ok: false` while the 139 asset checks pass: **release success requires both `manifest_ok === true` and 139/139**.
- Its clerical tidy applied: the checklist's section 8 summary row no longer says "recommended example … no build".
- **Final records-only head** (the commit that adds this section): changes only this packet, the checklist, STATUS and the filed GPT review and zip. Checked before commit: all 139 manifest paths byte-identical to the payload `8898ac5` and to the manifest's sizes and sha256 (result in STATUS). Its hash is given to Chad for his Approve line.
