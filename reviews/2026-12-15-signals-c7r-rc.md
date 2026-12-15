# SIGNALS C7 radar release candidate: §1 Sentinel-1A radar beside the Landsat views

15 December 2026 · Claude · **release candidate for GPT's final RC review. Not merged, not deployed.** Production needs Chad's own "Approve: …" line naming the exact candidate commit. C1 is untouched; Unified Workspace stays paused. The C6 pins stay in force until a C7 radar release. No cleanup until release verification is complete.

## 0. Chad's go (15 Dec 2026, verbatim)
"GPT’s review is complete: radar preview and P1 accepted, with a narrow correction required before RC. File the review and evidence unchanged, restore the C4 screenshot to main’s exact bytes, and correct the manifest description and pointer’s head typo. Then prepare the RC with the reviewed served bytes unchanged, REGISTER, release records, manifest and pinned verifier. Return the exact candidate for final review. No merge or deployment."

## 1. Identity
| | Commit |
|---|---|
| Current main (base) | `3b0b531dc7a39b425926ce5badec4750e2b173ce` (checked with `git ls-remote` at RC preparation); an ancestor of the candidate |
| Reviewed preview | head `b216891bf378b4debe873bc9d8b410ab0a33d03b`; served build `9bf13f25d6f7a8d8d0b201e6c71de410d4e83db1` |
| **Served candidate** | **`b6835f35f066fd9cd654dd9daea67bec7b38916a`** on `signals-c7r-build`. **No served path differs from `9bf13f25`** |
| RC branch head | `signals-c7r-rc` head, given in the hand-back; records only after the candidate |

**Served changes against main:**
- **added (7):** `signals-s1pair.js` and the six files of `assets/signals/s1pair/`;
- **changed (2):** `signals.html`, `sources.html`;
- **removed:** none.

After the candidate, only `REGISTER.md` and `reviews/` change.

## 2. Filed unchanged
GPT's preview review, both files equal to the Mac originals:
- `reviews/2026-12-15-signals-c7r-preview-review-gpt.md`, sha256 `6db3089f28dbee762444846a70a665ccf15eb27b28cbff141186d877d53bc47a`;
- its evidence zip, `7df705d983b41758efc658f085f00b609f3f846ec4b4d5da6da3035980bb4f5a`.

## 3. GPT's corrections and RC notes
| Item | Done |
|---|---|
| **R1 C4 screenshot** `reviews/evidence/2026-12-11-signals-c4-ui-preview-r1/c4-r1-390.png` | **Restored to main's exact bytes:** 105,003 B, sha256 `1bd5ab08…6c59`. Cause: `signals-swelldir-ui` writes that screenshot whenever it runs; my preview regression run overwrote it, and `git add -A` staged it. From the candidate on I stage named paths only. `signals-swelldir-ui` was not rerun for the RC (it would rewrite the file); nothing it covers changed. The candidate's diff against main has no path outside the radar work. |
| **Manifest description** | `release_manifest.mjs`'s note now describes the radar release (Sentinel-1A, DE Africa `s1_rtc`; 7 added, 2 changed, none removed). The RC manifest is fresh, built for the exact candidate. The preview dry run is kept as history, not as a release manifest. |
| **Pointer head typo** | The Mac packet pointer read `b2168911`; corrected to `b216891b` (`b216891bf378…3d03b`). The pointer is a packet file, not in Git. |
| **`log-before-mean` wording** | The builder now says this break is a stand-in shift that shows output sensitivity, not a direct proof about log-domain averaging. The preview record's description is superseded by this line. |
| **P1 (C6 historical gates)** | Accepted by GPT; unchanged. |
| Served bytes | Unchanged from the reviewed build `9bf13f25` (0 served paths differ). |

## 4. New in the RC (records only; no served change)
- **`REGISTER.md`:** a new C7 radar entry covering source and download, checks, terms and credit (including the precautionary DEM wording), access and caps (with Chad's replacements, and the VH picture's original failure kept on record), processing (A1), built files with hashes, results, limits, coverage, review cadence, what was not used, and commercial use.
- **Manifest** `reviews/evidence/2026-12-15-signals-c7r-rc-manifest.json`:
  - 199 paths, sha256 **`8e3d8f2894a36be68a2b1be21834acf06406e84944c29a9d2ee2876c0d3873f7`**;
  - built against the in-force C6 manifest (192 paths, `8b74855d…fcb0`) by the candidate's own `release_manifest.mjs`, in a clean `git archive` export of `b6835f35`;
  - **added 7, changed 2, removed 0**;
  - `--check` on that export: "equal: 199 paths; added 7, changed 2, removed 0".
- **Pinned verifier** `reviews/evidence/2026-12-15-signals-c7r-rc-live-verify.js`, sha256 **`bc821c1369a86ca2a4a43bc3a5ffda74cbd0e392f03e6fa1757e68e4e05b7175`**. The tool wrote it from that manifest. It fetches the manifest from the site first and compares its hash, then checks all 199 paths.
- **Release record prepared:** `reviews/2026-12-15-signals-c7r-release-record.md`. Procedure and rollback are filled in; approval, merge and live sections are pending.
- Plan and checklist entries wait for close-out on the records branch, because the scope-decision branch that holds plan rev 2.06 is not merged.

## 5. Verification (fresh, Claude; evidence `reviews/evidence/2026-12-15-signals-c7r-rc/`)
| Check | Result |
|---|---|
| Served paths, `9bf13f25` → `b6835f35` | 0 changed |
| Non-radar paths in `3b0b531d..b6835f35` | none (the C4 screenshot equals main) |
| Manifest `--check` (clean export of the candidate) | equal: 199 paths; added 7, changed 2, removed 0 |
| Pinned verifier on a local server of the export (only SITE pointed locally) | **manifest_ok true, 199/199** |
| Verifier controls | Tampering `signals-s1pair.js`, either picture, either reasons map, `places.json`, `SOURCE.json`, `signals.html` or `sources.html` each fails exactly its own path (198/199). A tampered manifest gives manifest_ok false. |
| Builder on the export (cloud, Python 3.13, Pillow 12.3.0, NumPy 2.2.6, rasterio 1.4.4) | `--check` OK; `test_build_s1pair.py` 14/0 |
| SRI checks on the export | radar `202612151501`, Sentinel-2C `202612131100`, §1 host `202612130700`, C6 `202612131930`, C5 `202612122010`: all OK |
| `signals-s1pair-ui` | **59/0** against a server of the export |
| Privacy scan of `3b0b531d..b6835f35` | No private source file (tif, mseed, npy, jp2) in Git or inside any GPT evidence zip; no email address or credential |

**Reused, not rerun:** the 19 UI breaks, the other SIGNALS suites and the historical gates (66/0) from the preview. The served bytes and those tests are unchanged since then.

## 6. Caps (accepted, all met)
| Item | Measured | Cap |
|---|---:|---:|
| First use (module + table + VV + VV reasons) | **251,988 B, 4 requests** | 275,000 B, 4 |
| Selecting VH | **255,000 B, 2 requests** | 268,000 B, 2 (Chad) |
| Same-page reopen | **237,179 B, 3 requests** | 280,000 B, ≤ 3 (Chad) |
| Module | 14,809 B | 15,000 B |
| VV / VH picture | 234,252 / 253,062 B | 240,000 / 260,000 B (Chad) |
| Reasons VV / VH | 1,762 / 1,938 B | 8,000 B each |
| Table / SOURCE.json | 1,165 / 3,550 B | 8,000 / 6,500 B |
| `signals.html` / `sources.html` growth | 2,102 / 2,221 B | 2,500 B each |

## 7. Carried limits and open items
- **Untested:** phones, Safari/iPhone, VoiceOver, a real back-forward cache, slow networks, Pages compression.
- **Science limits:** as in REGISTER and the panel (33 h; zero-clipped means with residual upward bias; non-positive means near the noise floor; layover; relative offset only).
- **Carried and untouched:**
  - C1, the protected private preview;
  - the SIGNALS remainder per Chad's bounded finish;
  - the XRS recheck on or after 18 Dec (raise, don't act);
  - ATAP only after 15 Jan 2027, drafted to Chad first;
  - Unified Workspace paused.
- **After release verification only (Chad):**
  - delete the cloud-cache copies of the radar inputs;
  - move the `_review` C7 radar packets to `_to_delete`;
  - delete merged branches after containment.

## 8. Next
1. GPT's final RC review of the served candidate `b6835f35` and the RC head.
2. Then, only on Chad's own "Approve: …" line naming the candidate, the release procedure in the release record:
   - merge `--no-ff`;
   - Pages;
   - the live manifest, then the pinned verifier (199/199 with manifest_ok);
   - focused live checks;
   - GPT's post-merge check before close-out and cleanup.
