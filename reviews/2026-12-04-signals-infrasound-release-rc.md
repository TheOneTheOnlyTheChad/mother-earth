# SIGNALS section 7 (Infrasound): release candidate for GPT review

4 Dec 2026 · Claude · branch `signals-infrasound-rc`. **Not merged, not deployed; no hub change; no new source bytes; no provider contact.** Times are UTC clock readings unless marked SAST.

## 0. Bottom line

- **Payload = the GPT-passed preview r1 `88b368b7db1f04ca55cef677f982a9716b9fb45b`.**
  - The RC branch starts at the records-only head `ea41743`, which filed GPT's r1 PASS; served files there equal `88b368b`.
  - It adds records and one tool change only: this packet, the REGISTER entry, the BGR freshness recheck, the manifest and verifier, `phase1/signals/release_manifest.mjs` (§4), checklist and STATUS.
  - **No served file differs from the payload** (checked, §5).
- **Chad, 4 Dec 2026:** "I accept P1 (module ≤ 18,000 B, first open ≤ 20,000 B) and the disclosed static growth. Go: prepare the bounded section 7 RC."
  - The accepted static growth is `signals.html` **+10,607 B** against main `62bef71`, 3,607 B over the assessment's ≤ 7,000 B estimate.
- **Measured (unchanged from preview r1):**
  - data 1,742 B (cap 3,000);
  - module 17,652 B (accepted cap 18,000);
  - first open 19,394 B in 2 requests (accepted cap 20,000).
- **Manifest:** `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json`, **142 paths**, 23,349 B, sha256 `4be388799692614b794e091393a15701d2637684eb01aaaaccc4579e15898d2b`.
  - It extends the in-force section 8 manifest (139, `e94e0791…70b3`).
  - **Added 3:** `signals-infrasound.js`, `assets/signals/infrasound/SOURCE.json`, `assets/signals/infrasound/is26-2013-02-14-16-maw.json`.
  - **Changed 2:** `signals.html`, `sources.html`. Removed 0.
  - Candidate field = payload `88b368b`.
- **Pinned verifier:** `reviews/evidence/2026-12-04-signals-infrasound-rc-live-verify.js`, 18,379 B, sha256 `26b4634fee94438b74385c24bd43d383f9ec2247515af1b10ed6110b758b3197`. Local trial 142/142 with `manifest_ok` true; negative control 141 (§4).
- **BGR freshness recheck (metadata only, D11):** 11:47:25 UTC, the maw ZIP's size, Last-Modified and ETag match the acquisition reading; no change is indicated by those headers. No archive bytes were re-fetched or re-hashed. The NUMIS catalogue record answered 429 twice and was not reread (§3).

## 1. GPT's preview reviews (filed unchanged, on the branch before this RC)

- **Preview review of `dc10163`: REVISE R1** (malformed required fields). Filed: `reviews/2026-12-04-signals-infrasound-ui-preview-review-gpt.md` (`0df89180…b2e1`); zip (`8f428d70…49e6`, 20/20 members).
- **Focused recheck of r1 `88b368b`: PASS, R1 closed.**
  - 18 malformed fixtures end as terminal schema. Positive controls (Q 0, a zero multi-detection spread, a 5,000 s duration) load.
  - The three isolated breaks reproduce the original defects. The data is byte-identical. The P1 figures are confirmed, and "reasonable", with acceptance left to Chad.
  - Filed: `reviews/2026-12-04-signals-infrasound-ui-preview-r1-recheck-gpt.md` (`4a6612c7…dcd7`); zip (`f56495f9…e326`, 24/24 members).
- All equal to the Mac copies. GPT's checks used model execution and DOM stubs (its local server could not bind). **The browser suite, break and shared-suite results are Claude's evidence**, as GPT records.

## 2. What the RC adds (records and tool only)

| Path | Change |
|---|---|
| `REGISTER.md` | New entry: BGR maw product v1.0, IS26, 14–16 Feb 2013 (source, rights CC BY 4.0, shown, assets, limits, coverage, review cadence with last check, not used, commercial use). Not a served path in the manifest. |
| `reviews/evidence/2026-12-04-signals-infrasound-rc/bgr-recheck-2026-12-04.json` | Pre-freeze freshness recheck |
| `phase1/signals/release_manifest.mjs` | Also covers `assets/signals/infrasound/`; the note names section 7; nothing else changed |
| `reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json`, `…-rc-live-verify.js` | New manifest and pinned verifier |
| `reviews/2026-12-04-signals-infrasound-release-rc.md` | This packet |
| `docs/concepts/SIGNALS-CHECKLIST.md`, `STATUS.md` | Records |

## 3. BGR freshness recheck before freeze (D11)

- **ZIP header read:** browser pane, same-origin page on `download.bgr.de`, `fetch(HEAD, no-store)` of `BGR_infrasound_maw_product.zip`, 11:47:25.544 UTC.
  - Result: HTTP 200; 135,729,707 B; Last-Modified Mon, 24 Nov 2025 11:54:28 GMT; ETag `"0322016395ddc1:0"`.
  - **The size, Last-Modified and ETag match the acquisition reading** (09:40:17 UTC); no change is indicated by those headers (Claude's header read). No fresh archive or member digest was computed. Byte-level custody rests on the retained file's sha256 and the provider-index CRC-32 `f554a88d` (assessment §2).
- **Catalogue record:** the maw-specific NUMIS record (read directly by GPT today) answered **HTTP 429 Too Many Requests** at 11:47 and again at 11:48:05 after a 30 s pause. It was not retried further.
- File: `reviews/evidence/2026-12-04-signals-infrasound-rc/bgr-recheck-2026-12-04.json`. Its `result` line ("the archive … is unchanged") is to be read as header equality only, per this paragraph (GPT RC review C1; the evidence file is left as recorded). REGISTER "Last checked" set to this reading, with the 429 noted.

## 4. Served-file manifest and pinned verifier

- **Written** by the updated `release_manifest.mjs` from a clean `git archive` export of the payload `88b368b`:
  - `--base reviews/evidence/2026-12-04-signals-schumann-rc-manifest.json --out reviews/evidence/2026-12-04-signals-infrasound-rc-manifest.json --candidate 88b368b7…b45b --verifier reviews/evidence/2026-12-04-signals-infrasound-rc-live-verify.js`;
  - then `--check`: **equal, 142 paths; added 3, changed 2, removed 0**.
- **Local trial of the verifier mechanics** (not the live site): a copy differing only in `SITE` (one line, diff-checked), run in Chromium from a no-CSP page (the manifest URL) of a local server of the export.
  - 11:49:07 UTC: **`manifest_ok: true, checked 142, ok 142`**.
  - Negative control, one byte of the section 7 data file flipped in the served copy, 11:49:08 UTC: **`ok 141`**; bad = `assets/signals/infrasound/is26-2013-02-14-16-maw.json`. Then restored (sha256 `9e139cdf…`).

## 5. Payload identity and focused validation

- **Identity:** all 142 manifest paths in the working tree are byte-identical to the payload `88b368b` (`git show 88b368b:<path>`) and to the manifest's sizes and sha256: 0 differences (11:49:16 UTC).
- **Evidence reused** (served files unchanged since preview r1, per the testing rule):
  - section 7 suite 122/122;
  - affected r1 breaks 10/10, plus run 1's 32/32 (with the counts-unchecked and eager-load reruns);
  - builder 145/145 and `--check`;
  - shared Signals suites from the preview (`signals-ui` 66, `signals-nav` 3,886, `signals-sound-ui` 86, `signals-spectral-ui` 87, `signals-landsat-ui` 95, `signals-seismic-ui` 71, `signals-solar-ui` 76, `signals-schumann-ui` 98; `signals-animals-ui` 107/108 with the disclosed historical 19b gate at +10,607 B);
  - all loader SRI checks OK.
  - Not rerun: nothing they test changed.
- **Rerun because the RC changed it:** the manifest tool (`--check` equal) and the verifier (local trial and negative control above).

## 6. Release plan (only on Chad's own Approve line naming the final head)

1. Merge the final RC head into main `--no-ff`, no force-push. Confirm the merge tree's served paths equal the payload's.
2. Wait for GitHub Pages ("pages build and deployment") to succeed for the merge.
3. From a no-CSP page on the live site, fetch the verifier, check its sha256 (`26b4634f…3197`), then run it unchanged and detached. Require **`manifest_ok === true` and 142/142**; save the full report.
4. Inspect the live section:
   - nothing fetched before Open, and module + data on Open;
   - the published entry selected by default, and 15 Feb 08:00 (1 of 2, 6.4°);
   - 16 Feb 20:30 (491 m/s);
   - a no-detection window and the state strip;
   - Sources `#signals-infrasound`.
5. Records: release record, REGISTER status line, checklist, STATUS, handover at close-out.

- **Rollback:** `git revert -m 1 <merge>`, then verify against the section 8 manifest (139 paths, `e94e0791…70b3`) and its verifier (`f52d15db…8929`).

## 7. Carried (disclosed, not resolved)

- Real phones, Safari or a second engine, screen readers, real bfcache (synthetic `pagehide`/`pageshow` only), slow real networks, hardware.
- `signals-animals-ui` 19b, the historical whole-page growth gate (+10,607 B): kept, not raised, no Animals cleanup or pin extension.
- P1 caps accepted by Chad (module ≤ 18,000 B; first open ≤ 20,000 B), against D9's 14,000 B estimate and 17,000 B cap.
- Source qualifications as in REGISTER and assessment §11:
  - amplitude excluded (peak-to-peak anomaly, cause not established);
  - the `num` order follows the file attribute;
  - the paper's 24.8 s figure;
  - provider-rounded coordinates;
  - detection only, not silence.

## 8. Final records-only head

- **This commit** (the one that adds this packet; see `git log -1 -- reviews/2026-12-04-signals-infrasound-release-rc.md`) is the frozen RC head for GPT's review. Its changes against the payload are records, evidence and `phase1/signals/release_manifest.mjs` only (§2).
- If GPT passes it, any later records-only head (filing GPT's RC review) will be checked the same way and named for Chad's Approve line.

## 9. GPT's RC review and the final records-only head

- **GPT's RC review: PASS for `1051ae12568c692f4778a4d75e87673bb906ffa6`, no technical release blocker.**
  - Filed unchanged: `reviews/2026-12-04-signals-infrasound-release-rc-review-gpt.md` (sha256 `78d574c422a29e84ac4d027c127b0d95b278d4ac85a81eced82f0f903809ead8`); zip `reviews/evidence/2026-12-04-signals-infrasound-release-rc-review-gpt/SIGNALS-INFRASOUND-RELEASE-RC-REVIEW-EVIDENCE-2026-12-04.zip` (`da12df7112f1504e2f09da977035a3f299a78e472a39285a6191022425729af7`). Both equal to the Mac copies; the zip's 18 members equal its MANIFEST.
  - GPT checked 142/142 local files against the manifest and reproduced the manifest and verifier byte-identically.
  - It ran the unchanged verifier offline: exact bytes give `manifest_ok` true and 142/142; a corrupted data byte gives 141 with that path flagged; a corrupted manifest byte gives `manifest_ok` false.
  - It confirmed the REGISTER entry, the header comparison and the accepted P1 sizes.
- **Record tidies (nonblocking):**
  - **C1:** §0, §3 and the REGISTER cadence line now say the ZIP's size, Last-Modified and ETag match the acquisition reading, with no fresh byte verification.
  - **C2:** the preview record §9 now says 25 breaks were reused, not 23.
  - No test was repeated; no served file changed.
- **Final records-only head:** the commit that adds this section (`git log -1 -- reviews/2026-12-04-signals-infrasound-release-rc.md`). Its changes against `1051ae1` are records only: GPT's review and zip, this section, the C1 and C2 wording, REGISTER, checklist and STATUS. All 142 manifest paths in it are byte-identical to the payload `88b368b` and to the manifest (checked after commit; result in STATUS).
