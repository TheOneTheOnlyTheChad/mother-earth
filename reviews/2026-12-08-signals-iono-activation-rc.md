# SIGNALS §9 ionosphere activation (C17), with the overview's ionosphere row: release candidate, for GPT's final review

8 Dec 2026 · Claude. **Not merged, not deployed.** Production needs Chad's own `Approve:` line naming **the RC head to merge** and the manifest payload candidate.

## 1. Identity and authority
- **Chad (8 Dec):** "I accept the overview HTML-growth cap of 16,500 B. GPT's focused recheck PASSES integrated preview `6fe0cb154fe13c76ea505a5a3ae726912b7bd142`. File the review and evidence unchanged. Update the single cap constant and capture the passing overview suite. Go: prepare the RC, preserving the reviewed served bytes, with REGISTER, the 162-path manifest, pinned verifier, integrity negative control and final private-material checks. Return the actual RC head for final review. No release yet; cleanup and handover follow approved release and live verification."
- **GPT's r2 recheck: PASS**, filed unchanged:
  - review: `reviews/2026-12-08-signals-iono-activation-preview-r2-recheck-gpt.md` (9,069 B, `5fc1a0d8…7698`);
  - evidence: `reviews/evidence/2026-12-08-signals-iono-activation-preview-r2-recheck-gpt/` (zip 261,683 B, `f3d08af9…113b`; MANIFEST 32/32);
  - checked before filing: no image bytes, no forbidden hash and no private marker.
- **Branch `signals-iono-activate`**, from main `48ac68e`:
  - **Manifest payload candidate: `35bf378ab8e82b2e58321dc117d0a8d14fbe2989`.** It adds the filed recheck, the cap constant, the REGISTER entries and the manifest script's coverage of `assets/signals/ionosphere/`.
  - **RC head:** the records commit that follows (this file, the manifest, the verifier and the evidence). **Chad's Approve line must name the RC head explicitly**, with the payload candidate (GPT, overview RC lesson).
- **Served bytes are identical to the reviewed preview `6fe0cb1`** (all six files):

| Path | Bytes | sha256 |
|---|---|---|
| `signals.html` (changed) | 114,437 | `57b235a85327f6e24c4e235840d162be7dac471e91936b4c21ac765830b302ca` |
| `sources.html` (changed) | 242,292 | `f4e7c4e14487cee2bf537b2c86cb6aecf7345fd59c02fe71d40e38a7ea0e9ccd` |
| `signals-overview.js` (changed) | 13,432 | `eb07dee95a48ff26ef466e853ee671fda3e918edfbc52861394d9c7dd51582a5` |
| `signals-iono.js` (added) | 6,189 | `87df399df621e934feb8240d1a5a74a0f770611b9a5916870e3641dc3b730ede` |
| `assets/signals/ionosphere/signals-iono-GR13L_20240502_102500.webp` (added) | 19,256 | `6f36e687ecd96675cbbd6e558b02e5b3307f0db1752b94c613c087b64af7f4f6` |
| `assets/signals/ionosphere/SOURCE.json` (added) | 2,434 | `0c673d1b96a7ea491f3637ce31dc7ee8a32dc57e0dae5fdefcf77012659d0b9a` |

- **Loader pins:**
  - ionosphere: key `202612081300`, `sha384-mvUVRp/yU7wdgaTzyVvHEatRccOBIPByVmG5uyVT2ie9AEsgPc7zq9W1kdrLMhOC`;
  - overview: key `202612081300`, `sha384-z2b904b3QwTk8qDmocyzccD3ic4xa7i2tmtKW7CCerQnvg014OiL/XMGGF18qsr2`.

## 2. Caps (all met)
| Budget | Measured | Cap |
|---|---|---|
| Ionosphere first Open (module + image) | 25,445 B | 26,000 B |
| Ionosphere `signals.html` growth (overview row excluded) | 13,689 B | 14,000 B |
| Overview module and its first Open | 13,432 B | 13,500 B |
| Overview `signals.html` growth vs `bdcea3b` (ionosphere section excluded) | 16,255 B | **16,500 B** (Chad, 8 Dec; was 16,000) |

The overview's cap constant is the only test change: `phase1/signals-overview-ui.test.cjs`, `CAPS.growth` 16000 → 16500. No other assertion changed.

## 3. REGISTER
- **New entry:** "SANSA Space Science (GR13L operator), via GIRO and the Lowell GIRO Data Center (LGDC) — one ionogram …". It records:
  - the source page and the retrieved PNG pins (not published);
  - the permission and what it does not cover;
  - the four conditions and where each is met, with the acknowledgement verbatim;
  - the WebP asset pins;
  - the Kp context (GFZ, CC BY 4.0);
  - what is shown and not shown, the limits, and that commercial use is **not** permitted.
  
  No correspondence text, names, addresses or message details.
- **Overview entry:** a dated update for the added row (42 rows, 67 marks; module 13,432 B; growth 16,255 B; cap 16,500 B).

## 4. Served-file manifest and verifier
- Written from a clean `git archive` export of `35bf378`, with the in-force overview manifest as base (`reviews/evidence/2026-12-08-signals-overview-rc-manifest.json`, `5a24a022…11dc`, 159 paths).
- **`reviews/evidence/2026-12-08-signals-iono-activation-rc-manifest.json`: 162 paths, 27,013 B, sha256 `756b72ab766634a7f06d01b99b016494e6715e984c54efe570ec8d80c615a965`.**
  - Added 3: `signals-iono.js` and the two ionosphere assets.
  - Changed 3: `signals.html`, `sources.html` and `signals-overview.js`.
  - Removed 0. `--check`: equal.
  - The script's console line still lists only the older asset folders, but the manifest's coverage includes `assets/signals/ionosphere/` (cosmetic; the file is correct).
- **Verifier: `reviews/evidence/2026-12-08-signals-iono-activation-rc-live-verify.js`, 20,627 B, sha256 `b51e76b752c72d857e737564385ff16ab1017c1f558ecf230e618bc858305a52`.** It pins the manifest path, the manifest sha256 and candidate `35bf378`.
- **Local integrity** (`evidence/…-rc/local-verify-and-negative-controls.txt`; runner `local-verify.mjs`). The runner serves the clean export and replaces only the verifier's `SITE` constant.

  | Mode | `manifest_ok` | Result |
  |---|---|---|
  | clean | true | **162/162** |
  | one byte of `signals.html` flipped | true | **161/162**, exactly `signals.html` bad |
  | one byte of the manifest flipped | **false** | 162/162 |
  | the image removed (404) | true | **161/162**, exactly the WebP bad |
- **After an approved release:** check the live manifest sha first, then run this verifier unchanged and detached. **Pass = `manifest_ok` true and 162/162.** Until then the overview's 159-path manifest and verifier stay in force.

## 5. Private material: final checks
- **At the candidate:** `signals-overview-ui` **46/46** at the 16,500 B cap (`signals-overview-ui-at-candidate.txt`). The activation suites' results at `e00cce5` and `6fe0cb1` stand, since the served and tooling bytes they test are unchanged.
- **Final local private-material scan, after all records are present.** It runs on the RC head itself, after this commit, so that every new record is scanned:
  - `signals-iono-activated` in local mode, with the private inputs; its `check-activated` uses the candidate base `48ac68e`;
  - plus a standalone `check-activated`.
  
  The results are delivered with GPT's packet on the Mac and filed in the release record. They are not committed here, because a log of the head cannot be inside that head.
- **The two pre-existing public items** (the 6 Dec GPT assessment review's enquiry text and provider addresses; Chad's Gmail address in REGISTER and its archived copies) are unchanged and recorded for Chad's separate decision. Nothing was redacted and no history was rewritten.

## 6. Release plan (only on Chad's own Approve line naming the RC head and the payload `35bf378…`)
1. Confirm `origin/main` is still `48ac68e` and the RC branch is still at the approved head.
2. Merge with `--no-ff`; the merge tree must equal the RC head's tree.
3. Push; wait for Pages.
4. Live: the manifest sha first, then the pinned verifier unchanged and detached. Pass = `manifest_ok` true and 162/162.
5. A focused smoke:
   - the ionosphere section's static acknowledgement and link;
   - Open loads the module and the image, with labels separate;
   - the values table at 390 px without widening the page;
   - the overview showing 67 marks with the ionosphere row.
6. Hub `/status`, read only.
7. Records-only follow-up: the release record, STATUS, START-HERE and the checklist. Then cleanup and the handover.

Rollback: `git revert -m 1 <merge>`.

## 7. Carried
- **Limits:** Chromium only (no Safari, phones, VoiceOver, real bfcache or compressed-transfer measurement); the sound suite's 12 baseline failures.
- **Builder portability:** the overview builder's CLI entry guard compares `process.argv[1]` with its resolved URL, so a symlinked temp path (macOS `/var`) makes it a silent no-op (GPT r2 note). It is carried into the handover.
