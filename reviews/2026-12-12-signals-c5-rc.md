# SIGNALS C5 release candidate: §6 second station (II.MBAR.00.BHZ, 6 Feb 2023 Türkiye M7.8)

12 December 2026, 19:56 SAST (clock reading) · Claude · **release candidate for GPT's final RC review. Not merged, not deployed.** Production needs Chad's own "Approve: …" line naming the exact candidate commit. C1 untouched.

Chad's go (12 Dec 2026, his words): "GPT passes preview r1 at f5aa961a01b4aac670b7c5eb7868acfd98cccd83. File the recheck/evidence unchanged and record my acceptance of the 18,000-B module cap. Prepare the RC with REGISTER, clean-export manifest, pinned verifier and release record, then return the exact candidate for GPT's final review. Omit the checksum manifest's self-entry in the next packet. No merge or deployment; keep C1 unchanged."

## 1. Identity

| | Commit |
|---|---|
| Current main (base) | `9cb17b1bd8ba563cc15d6936be70e4741d397068`, an ancestor of the candidate (no integration merge needed: main has not moved since the C5 branch was cut) |
| Passed preview r1 (GPT recheck PASS) | `f5aa961a01b4aac670b7c5eb7868acfd98cccd83` |
| **Served candidate** | **`f5aa961a01b4aac670b7c5eb7868acfd98cccd83`**, the passed head itself. Its served bytes equal those of code commit `f645fe08`. |
| RC branch head (merge head for review) | `signals-c5-rc` head, given in the hand-back. It holds records after the candidate only. |

- Every commit after the candidate changes only `reviews/`, `REGISTER.md` and `docs/`, plus `STATUS.md`. No served path changes after `f5aa961a`.
- The RC's served changes against main are exactly those of the passed preview:
  - **added:** `signals-seismic-compare.js`, `assets/signals/seismic/mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32` and `assets/signals/seismic/mbar-bhz-20230206T0115-compare-R1.json`;
  - **changed:** `signals.html`, `sources.html` and `assets/signals/seismic/SOURCE.json`.

## 2. Filed unchanged, and Chad's decision recorded
- `reviews/2026-12-12-signals-c5-preview-r1-recheck-gpt.md`: 5,211 B, sha256 `bfab89c7c41ea980bced2c6776437694081e7784cb084024cc84ace2efa8126c`, equal to the Mac original.
- `reviews/evidence/2026-12-12-signals-c5-preview-r1-recheck-gpt/SIGNALS-C5-PREVIEW-R1-RECHECK-EVIDENCE-2026-12-12.zip`: 12,196 B, sha256 `797b876714845978fcdcdd000c10f367865652fbf48f61cf86a9bd2fdc148e5e`; internal SHA256SUMS 7 OK. Scanned: no source data, correspondence or contact details.
- The reviewed preview r1 ZIP stays as received. GPT's packaging note (the packet manifest listed a stale checksum of itself) is applied to this RC packet, whose `SHA256SUMS-PACKET` has no entry for itself.
- **P1 accepted by Chad (12 Dec 2026): module cap ≤ 18,000 B**, GPT-recommended. The **first-use aggregate ≤ 78,800 B in 4 requests is retained**. Measured: module 17,872 B (128 B spare); first use 77,073 B (1,727 B spare).
- **P2 contract:** a reopen in the same page costs 3 data requests (59,201 B), each hash-checked again. Recorded in the assessment's rev 2.2 note, the plan and the checklist.

## 3. New in the RC (records only; no served change)
- **`REGISTER.md`:**
  - a new MBAR entry covering source, retained files and hashes, station, terms, credit, access with the first-use and reopen costs, acquisition checks, processing, built files, computed values (including 240.37 s), limits, coverage, review cadence and commercial use;
  - a **dated access note** on Sutherland's entry. That entry's "account from 15 Dec" sentence predates EarthScope's 2 Dec notice, which keeps anonymous downloads up to 1 GB a day. The original text is kept.
- **`reviews/evidence/2026-12-12-signals-c5-rc-manifest.json`:**
  - 178 paths, sha256 **`11f4959989e65a6e423688a82748d6fa3cc63ee27b1939abd91c42457820e836`**.
  - Built against the in-force C4 manifest (175 paths, `cc969bba…0a9e`) by the candidate's own `release_manifest.mjs`, run in a clean `git archive` export of `f5aa961a`.
  - **Added 3, changed 3, removed 0**, exactly as listed in §1.
  - `--check` on that export: "equal: 178 paths; added 3, changed 3, removed 0".
  - The tool's coverage of `assets/signals/seismic/` came in with the preview, so the new MBAR files are in the manifest.
- **`reviews/evidence/2026-12-12-signals-c5-rc-live-verify.js`:** pinned live verifier written by the tool from that manifest, sha256 **`ecb69b0a034c1a738ded646505882bf5a9c789eb8d398b4c2d30b65fcc6955c0`**. It fetches the manifest from the site first and compares its hash, then checks all 178 paths.
- **Release record prepared:** `reviews/2026-12-12-signals-c5-release-record.md`. Identity, reviews and the release procedure are filled in. The merge, Pages and live sections stay pending until an Approve line.
- Records: assessment P1 line, STATUS, plan rev 1.77, checklist rev 174.

## 4. Verification (fresh, Claude, on the clean export of the candidate)

| Check | Result |
|---|---|
| Manifest `--check` | equal: 178 paths; added 3, changed 3, removed 0 |
| Pinned verifier, local server of the export (SITE only pointed locally) | **manifest_ok true, 178/178** |
| Verifier controls | tampered module, MBAR envelope and comparison JSON each fail exactly their own path (177/178); tampered manifest gives manifest_ok false |
| Builder `--check` | OK, 9 files byte-identical (`candidate-export-checks.txt`) |
| SRI checks | §6 loader `202612081900` OK; comparison loader `202612122010` OK |
| Privacy scan of the RC diff (`9cb17b1..` RC head) | no `.mseed`, `.xml` source files, PDFs, correspondence, contact details, addresses or provider staff names |

**Reused, not rerun.** The served bytes equal preview r1's, so these results carry, per the testing workflow:
- comparison UI 91/0 and the 28-break sweep;
- builder 24/0 and §6 builder 23/0;
- `signals-seismic-ui` 80/0, `signals-seismic-targeted` 53/0, `signals-ui` 66/0, `signals-nav` 3,886/0, `signals-overview-ui` 46/46 and `signals-swelldir-ui` 82/0 (preview r1 logs);
- historical gates 44/0, and `smoke-fixes` 114/0 with the other SIGNALS suites (preview logs).

**Carried, not C5's:** `signals-spectral-oli-ui` 0d and `kept-ui` fail identically on main.

Evidence: `reviews/evidence/2026-12-12-signals-c5-rc/`.

## 5. Caps (accepted, all met)

| Item | Measured | Cap |
|---|---|---|
| Module `signals-seismic-compare.js` | 17,872 B | ≤ 18,000 B (Chad, 12 Dec) |
| First use | 4 requests, 77,073 B | ≤ 78,800 B in 4 (binding) |
| Reopen | 3 requests, 59,201 B | P2 contract |
| Deadline | one absolute 20 s, click to final reveal | as R2 of the assessment |
| `signals.html` growth | 2,178 B | ≤ 2,500 B |
| `sources.html` growth | 2,187 B | ≤ 4,000 B |
| `SOURCE.json` growth | 3,715 B | ≤ 4,000 B |
| §6 module and first open | unchanged | ≤ 55,000 B; ≤ 210,000 B in 5 |

## 6. Carried limits and open items
- **Untested:** phones, Safari/iPhone, VoiceOver, a real back-forward cache, slow networks and Pages compression.
- **Scientific limits:** predicted marks are model times, not picks. The association is records only. Two stations cannot locate the source. Absolute UTC accuracy is not established at either station.
- **Carried and untouched:**
  - C1, the protected private preview;
  - the C4 principal-checkbox reset and the `11fcc552` commit-message slip;
  - O7–O9 (keep or delete is Chad's);
  - the ATAP follow-up, only after 15 Jan 2027 and drafted to Chad first;
  - the XRS re-release recheck on or after 18 Dec.

## 7. Next
1. GPT's final RC review of the served candidate `f5aa961a` and the RC head.
2. Then, only with Chad's own "Approve: …" line naming the candidate:
   - merge `--no-ff`;
   - GitHub Pages deployment;
   - live manifest hash first, then the pinned verifier unchanged (manifest_ok true, 178/178);
   - focused live checks;
   - the release record completed.
3. Rollback after release: `git revert -m 1 <merge>`.
