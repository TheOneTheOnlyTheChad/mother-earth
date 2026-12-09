# SIGNALS S12 release record, 9 Dec 2026

9 Dec 2026 · Claude · times SAST. **Released and live-verified.**

## 1. Approval and final review
- **Chad (9 Dec):** "Approve: merge and deploy S12 RC head `85bf85ab915b8dfa35093157f885ffa6336be4d8`, with manifest payload `366571ac278f2adbb7dd99cfdc61fb928c30a228`, preserving the reviewed served bytes. File GPT's final review and evidence unchanged. Apply its three record corrections in the release follow-up. After deployment settles, check the manifest hash first, run the pinned verifier unchanged requiring `manifest_ok` true and 162/162, then check the narrow Sources layout. Keep later test debt, C2 and the handover held."
- **GPT RC final review: PASS at `85bf85a` / `366571a`, filed unchanged.**
  - `reviews/2026-12-09-signals-s12-rc-final-review-gpt.md`: 7,137 B, sha256 `b3cb6613b415741c2a2bfd674ec4616889a94cf4ff24f3d8033847278347e48c`.
  - Evidence zip `reviews/evidence/2026-12-09-signals-s12-rc-final-review-gpt/SIGNALS-S12-RC-FINAL-REVIEW-EVIDENCE-2026-12-09.zip`: 40,163 B, sha256 `8c09af6cd5013a4578fb877743fd8f7c108eec06569d851cc900f93d5fb22b76`.
  - Both values checked equal to GPT's originals on the Mac; the originals were left untouched.

## 2. Merge
- Main before the merge: `fb19437034c95d87f9c89e08ddf9d04e16716be2` (rechecked with `git ls-remote` just before merging); RC branch head `85bf85a` as approved.
- **Merge `e8622a26e8c2f926235424c74c9e4a1934976c94`** (`git merge --no-ff`, message from a file), parents `fb19437` and `85bf85a`, pushed at 07:12:50 SAST.
- The merge tree equals the RC head's tree. Against the RC head, 0 of the 162 served paths differ; against `fb19437`, only `sources.html` (sha256 `4f83ff48…8321`).
- GitHub Pages deployment for `e8622a2`: queued 07:13:42, success 07:13:53 SAST.

## 3. Live verification (built-in browser pane, `https://theonetheonlythechad.github.io/mother-earth/`)
Evidence: `reviews/evidence/2026-12-09-signals-s12-release/live-verify-and-narrow-sources.json`.
- **Manifest first:** fetched with `cache: 'no-store'`, sha256 `6c6197ec…5643`, equal to the pin. The verifier fetched the same way, sha256 `5d3e9d3b…4a08`, equal.
- **Pinned verifier, unchanged, run detached:** started 07:23:11, finished 07:23:59 SAST. Candidate `366571a`, **`manifest_ok` true, 162/162, no bad paths. PASS.**
- **Narrow Sources layout, live page, fonts loaded (Barlow Condensed, IBM Plex Mono):**

| Viewport | Page width | Ionosphere heading | Hash paragraph |
|---|---:|---|---|
| 360 | 360 | 320 = 320 (no overflow) | 320 = 320 |
| 390 | 390 | 350 = 350, `<wbr>` present, text intact | 350 = 350, hash in `<code>`, text intact |
| 430 | 430 | 390 = 390 | 390 = 390 |

  No element extends past the viewport at 360 or 430. Before S12 the live page was 644 px wide at 390. This is Chromium viewport emulation, not Safari/iPhone; the viewport was reset to desktop afterwards.

## 4. Final private scan (at RC head `85bf85a`, filed here as promised in the RC record)
Files under `reviews/evidence/2026-12-09-signals-s12-release/`:
- `check-activated` against `fb19437` and against `48ac68e`: activated true; 8 forbidden hashes, 2 pixel references, the permit reference, 5 private text files with 78 markers; exactly one permitted copy (the GR13L WebP); the `pre_existing_in_base` set equals the preview's. No new private material.
- `signals-iono-activated` in local mode: **54 passed, 2 failed**, the historical 0g/0k (0k names `sources.html`).
- The private inputs were staged from the Mac for the scan only and deleted from the cloud workspace afterwards.

## 5. GPT's three record corrections (applied)
Applied to `reviews/2026-12-09-signals-s12-rc.md` with a correction note at its top:
1. **`tooling-t1-t2` 2a:** it does not clear itself once S12 is live. Its source hard-codes the F1 manifest path, so **2a stays a known failure until it is separately repaired**. It is not repinned here.
2. **Schumann `draw-failure-ready`:** the repaired check caught the fault **3/3 isolated and 3/3 in parallel alongside `signals-seismic-ui`** (`reviews/2026-12-09-signals-testdebt-repairs.md`). The earlier false pass, before the repair, stays in the history; it happened **under parallel load** (see the clarification below). No general scheduling guarantee is claimed.
3. **Manifest size:** the S12 manifest is 26,234 B, 511 B smaller than the F1 manifest (26,745 B). Measured parts: the note is 69 B shorter; the changes record lists one changed file instead of three; the base pin names a shorter path. In compact JSON the content is 459 B smaller, and the other 52 B is indentation and line breaks. The note is not the single cause.

### Clarification, 9 Dec 2026 (close-out)
- **Schumann false pass, history:** the one false pass of `draw-failure-ready` before the repair happened **under parallel load** (8 Dec, F1 preview sweep; `reviews/2026-12-08-signals-polish-preview.md`, STATUS 8 Dec: "one parallel-load false pass … (3/3 isolated runs bite)"). One sentence of GPT's RC final review calls it "isolated". This record's first wording of correction 2 repeated that word; it is corrected above. GPT's review stays filed unchanged. The repaired evidence stands: **3/3 isolated and 3/3 in parallel**. No new run was needed.

## 5a. Live evidence added at close-out (9 Dec 2026)
- **Per-file live results (Claude, 07:27:01–07:27:54 SAST, after the records commit `b9e4cc5` deployed):** `reviews/evidence/2026-12-09-signals-s12-release/live-verify-per-file-results-0727.tsv`, one row per path: path, HTTP status, bytes, sha256, ok. The verifier's own `results` table was hashed in the browser as the same tab-separated text: 162 rows, every status 200, every row ok, 18,386 B, sha256 `88596575181c25582f59560ac8d56325daccae7fe892a6133ea59c3a7b847389`. The file here was written from the manifest with status 200 and hashes to the same value, so it is the live table byte for byte.
- **GPT (independent, read-only; working folder `~/Documents/ChatGPT/Mother Earth/reviewer/2026-12-09-signals-s12-release-review/`, not a filed review):** at 05:32:09 UTC (07:32:09 SAST) GPT fetched the **three live artifacts**: `sources.html` (200, 242,310 B, `4f83ff48…8321`), the manifest (200, 26,234 B, `6c6197ec…5643`) and the verifier (200, 20,603 B, `5d3e9d3b…4a08`), all equal to the reviewed RC. It also recorded the merge tree equal to the approved RC and all 162 served blobs at main `b9e4cc5` unchanged since the RC. GPT did **not** run the full 162-path live verification, a browser smoke or a regression.

## 6. In force from now
- **Manifest** `reviews/evidence/2026-12-09-signals-s12-rc-manifest.json` (162 paths, `6c6197ec18a0b98b51452cd29814087da793c231173691922cdb26c8ac575643`) and **verifier** `reviews/evidence/2026-12-09-signals-s12-rc-live-verify.js` (`5d3e9d3b5bc0571830d18d510aff805a6d90258c0a5ee93b0287d56cb3cb4a08`). The F1 manifest and verifier are superseded and must not be used to certify the site after S12.
- Live check pattern unchanged: fetch the manifest and verifier with `cache: 'no-store'`, check both sha256 values first, then run the verifier unchanged and detached. Pass = `manifest_ok` true and 162/162.

## 7. Carried, unchanged
- Later test debt in order, each on Chad's go: frozen historical gates (separate from current functional and privacy checks; including `tooling-t1-t2` 2a and the activation 0g/0k), sound 1c retirement (keeping its "historical recording" assertion), the Animals separation.
- The 320 px Sources overflow from three older entries; Chad's two privacy decisions; Safari/iPhone, VoiceOver, slow-network limits.
- Branches for Chad to delete once he chooses: the earlier list plus `signals-testdebt-assess`, `signals-s12` and `signals-s12-rc` (all now merged into main).
- C2 and the handover held. Hub untouched (0.6.25).
