# SIGNALS C7 radar: acquisition run instructions (draft for GPT's review)

**Rev 1, 15 Dec 2026** · Claude · **preparation only; nothing has been run against the bucket.** Governing: `docs/concepts/SIGNALS-C7-RADAR-ASSESSMENT.md` rev 2.2 (D0–D12 accepted by Chad, 15 Dec) and GPT's recheck `reviews/2026-12-15-signals-c7radar-assessment-r21-recheck-gpt.md` (PASS). **The acquisition needs Chad's separate go after GPT checks this exact command, script and list.**

## 1. What runs
| Item | Path in Git | Bytes | SHA-256 |
|---|---|---|---|
| Downloader | `phase1/signals/fetch_c7r_deafrica.py` | 33,980 | `caa0e74bc62f29d79ed15ad4bbeca5182cf549e3a9971e33641a3ee6da2ab3e4` |
| Pinned list (the script refuses any other) | `phase1/signals/c7r-acquisition-list.json` | 9,115 | `3276fc01fd6393a978ed80a064465b20ec2ef272a1b2d8a958a46d2460377c85` |
| List builder (not run by Chad) | `phase1/signals/build_c7r_list.py` | — | `725780c73fad0a034109209851c9419669440b289173f5ee457e196d73de1540` |

- The list is generated, not typed. The builder reads the retained, reviewed S3 listings and metadata bodies (`reviews/evidence/2026-12-15-signals-c7radar-assessment/bodies/`) and asserts that each retained metadata body's MD5 equals its listed ETag.
- Rerunning the builder reproduces the list byte for byte.

## 2. The 14 requests (order = run order)
Small metadata first, so a reprocessed or changed product is caught before any large transfer; then MASK, ANGLE, VV, VH.

| # | File | Bytes | Deadline |
|---|---|---|---|
| 1–2 | `…_S34E018_…_metadata.json`, `…_S35E018_…_metadata.json` | 4,416; 4,225 | 121 s each |
| 3–4 | `…_metadata.xml` ×2 | 21,527; 21,360 | 121 s each |
| 5–6 | `…_userdata.json` ×2 | 3,110; 3,110 | 121 s each |
| 7–8 | `…_MASK.tif` ×2 | 130,640; 130,479 | 121 s each |
| 9–10 | `…_ANGLE.tif` ×2 | 6,248,370; 2,118,716 | 145 s; 129 s |
| 11–12 | `…_VV.tif` ×2 | 91,008,809; 106,569,427 | 485 s; 547 s |
| 13–14 | `…_VH.tif` ×2 | 94,367,407; 114,120,916 | 498 s; 577 s |

Every URL is `https://deafrica-sentinel-1.s3.af-south-1.amazonaws.com/s1_rtc/<tile>/2025/11/26/07C36A/<file>`, exactly as `--dry-run` prints.

## 3. Ceilings and deadlines (complete)
| Limit | Value | Rule |
|---|---|---|
| Plan | **414,752,512 B in 14 files** (≈ 396 MiB) | the object sizes in the reviewed listings |
| Per request, bytes | exactly the pinned size | Content-Length must be present and equal it; reading stops at one byte past it (oversize → stop); fewer bytes → stop |
| Transfer ceiling, all runs | **528,873,428 B** | plan + one complete repeat of the largest file (114,120,916 B). Counts every byte received in every attempt, partial or complete, from the journal. An uncertain outcome (no recorded result) counts at its full size, also after it is resolved. A request that could pass the ceiling is not started |
| Connect | 30 s | per connection |
| Read stall | 60 s | no bytes for 60 s → stop |
| Per request | 120 s + bytes ÷ 250,000 B/s, rounded up (121–577 s) | assumes a sustained floor of 250 kB/s (2 Mbit/s); slower → a deadline stop, never a retry |
| Whole run | **3,600 s** | the per-request deadlines sum to 3,349 s |
| Disk | free space ≥ remaining plan + 512 MiB | checked before any request |
| Requests | 14, sequential, no automatic retry, no Range | a repeat needs Chad's `--resolve`, and then restarts from byte 0 |

## 4. Checks on every file
- **Same object as reviewed:** the response ETag equals the pinned ETag, and Last-Modified equals the pinned time. Otherwise it's an **"object changed" HOLD**: nothing more is fetched, and `--resolve` can't clear it (a new review is needed).
- **Integrity:** the body's MD5 equals the pinned ETag. All 14 are single-part MD5 ETags; the builder proved this for the six metadata bodies.
- **Metadata:** each of the six metadata files must equal the retained, reviewed body byte for byte (sha256).
- **TIFFs:** must start with a TIFF header. Full decoding is part of the later §8 science checks, not this downloader.
- **Encoding:** only `identity` Content-Encoding is accepted. Redirects aren't followed, and nothing but GET is sent: no credentials, cookies or signatures.

## 5. Safe restart
- **Journal:** `fetch-state.jsonl` in the destination folder is written with fsync. An `intent` is recorded before each request and an `outcome` after.
- **Every run starts with a reconcile, before any request.** Each verified file must exist with its recorded size, sha256 and MD5. Any of the following is a HOLD, and no request is made:
  - a file or `.part` with no verified record;
  - an uncertain intent;
  - an unresolved stop;
  - an unexpected `s1_rtc_07C36A_…` file.
- **Stops:** a stopped request leaves its partial file renamed `.rejected-<time>` and kept. Nothing is resumed, overwritten or retried automatically.
- **Crash or power loss mid-file:** the intent has no outcome, so the next run holds. After looking, Chad runs `--resolve N`: the partial is set aside, the uncertain transfer stays counted at full size, and a later `--run` fetches that file again from byte 0, then continues.
- **Ctrl-C:** recorded as `interrupted`; the partial is set aside; resolve as above.
- **Verified files are never fetched again.** A completed run is idempotent: rerunning `--run` makes no requests.

## 6. The command (for GPT's check; Chad runs it only after his acquisition go)
**Before the run**
1. Be on a good connection (the deadlines assume ≥ 250 kB/s sustained), with the MacBook on power. Expect about 3–30 minutes depending on speed.
2. Nothing else is needed: no sign-in, no browser, no VPN.

**One command, in Terminal.** It checks the two files' hashes, prints the plan, then runs. `caffeinate -i` keeps the Mac awake for the run only.
```
cd ~/Documents/Mother\ Earth/_review/signals-c7r-downloader-r1 && shasum -a 256 -c DOWNLOADER-SHA256SUMS && python3 --version && python3 fetch_c7r_deafrica.py --dry-run && caffeinate -i python3 fetch_c7r_deafrica.py --run
```
- `DOWNLOADER-SHA256SUMS` lists exactly the two hashes in §1. If either fails, the command stops before any network use.
- Python 3.9 or newer, standard library only.

**Afterwards (no network):**
```
cd ~/Documents/Mother\ Earth/_review/signals-c7r-downloader-r1 && python3 fetch_c7r_deafrica.py --verify
```
This rewrites `SHA256SUMS` and `MD5SUMS` in `~/Documents/Mother Earth/_source-data/signals-sentinel1-c7r/`.

**If it prints `STOPPED:`:** don't run `--resolve` straight away. Send the printed lines to Claude (and GPT), who read the journal and recommend: resolve and rerun, wait, or hold for review.

## 7. What the run must not do (verified by the self-test)
- **Self-test:** `python3 fetch_c7r_deafrica.py --self-test` makes no network use: **45/45** in the cloud workspace (Python 3, 15 Dec).
- **Faults:** four deliberate faults each make it fail (removing the ETag check, the MD5 check, the oversize cut, or the uncertain-byte counting).
- **Covered paths:**
  - success, verify and an idempotent rerun;
  - a tampered verified file;
  - ETag or Last-Modified changed (object-changed HOLD, not resolvable);
  - redirect, 403, missing or wrong Content-Length, gzip, short body, oversize body, MD5 mismatch, metadata different from the retained body, non-TIFF;
  - timeout, connection reset, Ctrl-C, per-request deadline;
  - uncertain intent (hold, resolve, counted at full size, rerun from byte 0);
  - transfer ceiling reached before a request;
  - insufficient disk;
  - an unexpected file;
  - an unpinned list, a foreign host in the list;
  - the real list's pin, row count, plan and ceiling.

## 8. After acquisition (not authorised yet)
The assessment's §8 science checks, run in the private workspace on the retained files, with results to GPT and Chad. No preview, build, merge or deployment follows from the acquisition itself.
