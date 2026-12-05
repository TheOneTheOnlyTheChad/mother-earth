# SIGNALS section 12B (gravitational waves, GW150914): release candidate `signals-gw-rc`, for GPT's RC review

5 Dec 2026 · Claude · not merged and not deployed. Times are UTC clock readings from tool output (SAST = UTC + 2).

- **Not done:** no hub change; no source data downloaded (the recheck in §3 reads metadata only); no account or correspondence; no Animals pin extension.
- **Authority:**
  - Chad's go (5 Dec, after GPT's records recheck PASS at `cff261a`): "GO". Claude's preceding message had said the release-candidate stage would wait for his go.
  - Production still needs Chad's own `Approve:` line naming the exact RC head commit, after GPT's RC review. GPT's PASSes are not that approval.
- **Branch:** `signals-gw-rc`, from payload `5c743f2`.
- **The frozen RC head is the tip of `signals-gw-rc`.** It is records only on top of the payload.

## 1. Identity

| Role | Commit / file |
|---|---|
| GPT-passed preview | `cff261a975043e33942475cbae4a2fbd308252f7` (GPT records recheck PASS, filed unchanged) |
| **RC payload** (served bytes) | **`5c743f2aa1dbd781df697260d517b17df43de850`**: `cff261a` plus GPT's filed records recheck and its evidence (records only). The manifest's `candidate`. |
| RC head (records) | The tip of `signals-gw-rc`: this record, REGISTER, the manifest tool extension, the manifest, the verifier, the RC evidence, checklist and STATUS. **No served path differs from `5c743f2`**, and REGISTER is not served. |

- **No wording or code change after the preview.**
  - The served bytes of `5c743f2` equal `cff261a`'s: `git diff --name-only cff261a 5c743f2` lists only records and GPT's filed recheck.
  - `signals-gw.js` 30,456 B, sha256 `100cd44b…7eee`, SRI key `202612050915`; `signals.html` 70,036 B; `sources.html` 230,571 B.
  - The eight files under `assets/signals/gw/` are unchanged since `50f0a91`.
- **GPT's reviews, filed unchanged on the branch:**
  - preview review: `reviews/2026-12-05-signals-gw-ui-preview-review-gpt.md` (`0f107cf7…1526`, ZIP `e7147f7b…c3cf`);
  - r1 recheck: `…-r1-recheck-gpt.md` (`c62ffa9d…7915`, ZIP `efa9e70d…88fb`);
  - records recheck: `…-records-recheck-gpt.md` (`fb201117…b1b5`, ZIP `5940a049…e40f`).
  - Each ZIP's MANIFEST verified when it was filed (15/15, 23/23 and 28/28).

## 2. Checks (focused; `reviews/evidence/2026-12-05-signals-gw-rc/payload-checks.txt`)

All runs are against a clean `git archive` export of payload `5c743f2` served at 127.0.0.1:8897, in Chromium 158.0.8127.88.

| Check | Result |
|---|---|
| `signals-gw-ui` (11:10:37–11:12:46) | **178 passed, 0 failed**. Module 30,456 B (cap 30,500); first open 73,378 B (cap 80,000). |
| `signals-ui` (11:12:46–11:13:11) | 66 / 0 |
| `signals-animals-ui` (section 5; 11:16:53–11:17:33) | 107 / 1: **19b historical whole-page growth gate at +9,123 B**. Disclosed, not raised, not used as validation. |
| `gw_sri.mjs --check` | OK, key `202612050915`, `sha384-fEE1zjiN3H5pLBEs/LTkV+V04VZga10tx4dfsqI6JRX4KiLW9/z7x6RbF7Xq0R5I` |
| `build_gw.py --check --module` | CHECK OK (assets and module PINS byte-identical) |

- **How the Animals suite was run (disclosed).** It was run from the repository checkout against the export's server, because its 19b gate calls `git show origin/main`, which a `git archive` export cannot do. The three served files it reads (`signals.html`, `sources.html`, `signals-gw.js`) were `cmp`-checked identical to the export.
- **A discarded first attempt (disclosed).** The first Animals attempt in the export printed no result: the 19b `git` call threw. A second attempt from the checkout timed out because the 8899 server had stopped. Neither is counted.
- **Reused, not rerun:** the 57 UI break controls, the builder suite (55/55) and its 8 breaks, the other shared Signals suites, the R1–R4 evidence and GPT's independent probes. Their code and inputs are unchanged since the GPT-passed preview; the evidence is in `reviews/evidence/2026-12-05-signals-gw-ui-preview/`.

## 3. Source/version recheck (metadata only; `gwosc-recheck-2026-12-05.json`)

Run 11:17:50–11:18:04 UTC in the browser pane, against public GWOSC pages; no strain or data file was requested.

- **v3 event record** (`eventapi/json/GWTC-1-confident/GW150914/v3/`): 13,903 B, `1ce014e3…e37e`, byte-identical to the assessment capture. It still lists the two retained 4 kHz 32 s files by name.
- **v4 event record** (`…/GWTC-2.1-confident/GW150914/v4/`): 6,934 B, `6fefd971…4733`, byte-identical to the assessment capture. Its values (34.6 +4.4/−2.6, 30.0 +2.9/−4.6 and 61.5 +3.4/−2.9 M☉; 470 +140/−160 Mpc; SNR 26) match the page's table.
- **All-versions endpoint:** lists v4 as the current version.
- **Acknowledgement page:** 14,246 B, `e4383282…58e1`, byte-identical to the 5 Dec snapshot, with the paragraph present.

This is a change indicator. The retained raw pins are enforced by the builder.

## 4. Served-file manifest and verifier

- **Tool:** `phase1/signals/release_manifest.mjs` now also covers `assets/signals/gw/` and names section 12B in its note. Nothing else changed.
- **Manifest:** written from a clean `git archive` export of payload `5c743f2`, with the repository-relative output path from the first write. Its base is the in-force section 9 manifest (`reviews/evidence/2026-12-04-signals-magnetic-rc-manifest.json`, 145 paths, `3eef34aa…c8a4`).
  - **`reviews/evidence/2026-12-05-signals-gw-rc-manifest.json`: 154 paths, 25,524 B, sha256 `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a`.**
  - Added 9: `signals-gw.js` and the eight files in `assets/signals/gw/` (`SOURCE.json`, `gw150914-R1.json`, two grid PNGs, four FLAC clips).
  - Changed 2: `signals.html`, `sources.html`.
  - Removed 0.
  - `--check` from the export: equal.
- **Verifier:** **`reviews/evidence/2026-12-05-signals-gw-rc-live-verify.js`, 19,723 B, sha256 `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73`.** Generated by the tool from that manifest, with the same mechanics as section 9's. Its site constant is the live Pages site.
- **Local run** (11:10:24 UTC): a copy of the verifier, with only its site constant pointed at a local server of the exported payload plus the manifest, gave `manifest_ok` true, **154/154**.
- **Negative control:** one byte of `signals-gw.js` flipped in transit gave `manifest_ok` true, **153/154**, bad exactly `signals-gw.js`. Evidence: `reviews/evidence/2026-12-05-signals-gw-rc/local-verify.json`.
- **After an approved release:** run the verifier unchanged, detached, from a no-CSP page on the live site. **Pass = `manifest_ok` true and 154/154.**
- **Rollback reference:** the section 9 manifest (145 paths) and its verifier stay in force until a release.

## 5. REGISTER

A new entry, "GWOSC — LIGO Hanford (H1) and Livingston (L1) strain around GW150914, GWTC-1 strain release R1 …", is inserted before the section 9 INTERMAGNET entry. It covers:
- the decisions and reviews;
- the retained sources with their sizes and sha256;
- the version state (strain v3; parameters labelled GWTC-2.1 v4 with the check date);
- rights: CC BY 4.0, the acknowledgement snapshot and the verbatim paragraph;
- what is shown, the assets and caps, the limits and the coverage;
- the review cadence, with today's recheck;
- what is not used, and commercial use.

## 6. Carried limits

- **Not tested:** Safari or a second engine, real phones, screen readers, real bfcache, slow real networks. Audio decoding was checked in Chromium only.
- **Not measured:** transfer sizes; that happens only at release.
- **Source qualifications:**
  - agreement with Fig. 1 is close, not identical;
  - the calibration uncertainty is quoted from the detection paper;
  - the L1 continuous-wave injections are disclosed with GWOSC's "probably too weak to detect";
  - the noise estimate uses the 4096 s files, which include the event;
  - the +400 Hz clips are transformed.
- **Test debt:** 19b (historical, +9,123 B); `smoke-fixes`; the two stale Animals tamper definitions.
- **Scope:** 12A (radio astronomy) stays separate and not assessed. The four hub observations remain uninvestigated.

## 7. For GPT, then Chad

- **For GPT:** review payload `5c743f2` and this records head against the passed preview, the manifest and the verifier.
- **Mac packet:** `~/Documents/Mother Earth/_review/2026-12-05-signals-gw-rc-<head>/` (with `INDEX.txt`).
- **For Chad:** production needs his own `Approve:` line naming the exact RC head commit, after GPT's RC review. After approval:
  1. merge `--no-ff` without force;
  2. let Pages deploy;
  3. run the pinned verifier unchanged (`manifest_ok` true and 154/154);
  4. inspect the live section and save the evidence.

## 8. GPT's RC review (REVISE, records only) and the RC-R1 correction

5 Dec 2026 · Claude.

- **GPT's RC review of `86670f4`**, read from GPT's Mac folder, is filed unchanged:
  - review: `reviews/2026-12-05-signals-gw-release-rc-review-gpt.md` (9,510 B, `c4de2ead…7b7d`);
  - evidence: `reviews/evidence/2026-12-05-signals-gw-rc-review-gpt/SIGNALS-GW-RC-REVIEW-EVIDENCE-2026-12-05.zip` (454,781 B, `2bff05c2…bf06`; CRC clean, 37/37 MANIFEST entries match).
- **GPT's result: REVISE, records only.** No served-payload, manifest or verifier defect was found.
  - The manifest and verifier regenerate byte-identically.
  - All 154 files match their actual bytes.
  - The four offline checker cases (clean, altered module, altered manifest, missing clip) behave as expected.
  - Custody audit 264/265; the one failure is RC-R1.
- **RC-R1 (corrected in REGISTER).** The entry said the page and Sources both carry GWOSC's acknowledgement paragraph verbatim. That was wrong: `signals.html` carries the opening GWOSC credit sentence, and only `sources.html` carries the full paragraph. The sentence now reads, as GPT worded it: "The Signals page carries the opening GWOSC credit sentence; Sources carries the full acknowledgement paragraph verbatim. Both identify the data DOI and licence." The citation sentence after it is unchanged.
- **Review-history line (clarified, as GPT suggested).** It now reads "Preview review `63778ef`: REVISE R1–R4; functional fixes closed at `818d4c0`; final preview `cff261a`: PASS after N1/N2", with the three review files named.
- **Unchanged:**
  - payload `5c743f2`;
  - manifest `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a` (154 paths, 25,524 B);
  - verifier `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73` (19,723 B).
  - REGISTER is not served. The new head changes no path in the 154-file manifest. The manifest's `--check` against a `git archive` export of the staged records tree is equal, with 0 served paths changed against `5c743f2` (`reviews/evidence/2026-12-05-signals-gw-rc/manifest-check-final-head.txt`, git tree `41f2a970…`). The final head adds only that evidence file, which is not served.
- **No UI or science run**, as Chad directed for a prose correction. The RC checks in §2 stand.
- **The frozen records-only RC head** is the tip of `signals-gw-rc`, for GPT's brief final recheck. Production still needs Chad's own Approve line naming that exact head.

## 9. GPT's final RC recheck: PASS at `122e009`; filed

5 Dec 2026 · Claude.

- **GPT's final RC recheck**, read from GPT's Mac folder, is filed unchanged:
  - recheck: `reviews/2026-12-05-signals-gw-release-rc-final-recheck-gpt.md` (4,445 B, `709708a6…0c91`);
  - evidence: `reviews/evidence/2026-12-05-signals-gw-rc-final-recheck-gpt/SIGNALS-GW-RC-FINAL-RECHECK-EVIDENCE-2026-12-05.zip` (153,313 B, `58360f01…f397`; CRC clean, 14/14 MANIFEST entries match).
- **GPT's result:** **PASS** at `122e0092c95c9af8fc07f6f9fa4c7ab3b8034393`. RC-R1 is closed and no review blocker remains for that exact candidate.
- **Candidate identity.** Filing this recheck adds a records-only commit on `signals-gw-rc`. That commit is the proposed final RC head; its exact identity is reported to Chad in chat and in STATUS's next entry.
  - It changes only the filed recheck, its evidence ZIP, this record, the checklist and STATUS. None is a served path.
  - Payload `5c743f2`, manifest `50b4e574c1ccea268d95351dc8025bc8f26cba24559345d5dd43900841d17f3a` (154 paths) and verifier `e96c385fc9d3a55215e19334a7bd4b4d2e9062a2a9b65e2202d84110dee0dc73` are unchanged.
- **Hold.** Nothing is merged or deployed. The release waits for Chad's own `Approve:` line naming the exact candidate commit.
- **After approval:**
  1. merge `--no-ff` without force;
  2. let Pages deploy;
  3. run the pinned verifier unchanged (`manifest_ok` true and 154/154);
  4. inspect the live section, update REGISTER's status line to live, and save the evidence.

## Correction (5 Dec 2026, close-out)

- The abbreviation of the RC review's sha256 above (`c4de2ead…7b7d`) has the wrong suffix. The filed file `reviews/2026-12-05-signals-gw-release-rc-review-gpt.md` is 9,510 B, sha256 `c4de2eadc70259165df5a78d546f62c0637ec12fe495654e90074d7521b7cb7d` (`c4de2ead…cb7d`), as GPT's final recheck states in full. The file itself was always correct; only the shortened form was mistyped. Found by the close-out self-check, which compares every abbreviated hash in the 12B records with the committed bytes.
