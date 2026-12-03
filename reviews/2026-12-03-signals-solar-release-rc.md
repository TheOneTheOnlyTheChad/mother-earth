# SIGNALS section 10 (Solar frequencies, GOES-18 X-rays): release candidate for GPT's final review

3 Dec 2026 · Claude · branch `signals-solar-ui`. **Candidate: `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`.** The commit that adds this record is records only. **Page only:** nothing has been merged, deployed or changed on the hub, and this PASS authorises no merge or deployment.

## 1. Authority and base

- **Chad's go** (3 Dec, relaying GPT's r1 PASS): "Prepare the frozen RC with manifest and pinned live verifier after the planned NOAA byte/version recheck. Reuse unchanged evidence; no automatic Animals pin step or broad sweep. … Return the exact RC for final review. This PASS authorises no merge or deployment."
- **GPT's preview r1 recheck** (PASS; R1, C1, P1, E1 and E2 closed) is filed unchanged as `reviews/2026-12-03-signals-solar-ui-preview-r1-recheck-gpt.md`: 7,035 B, sha256 `1199df05371574869cc23405554c18373292affa7fcca9154d4879200e25c2bd`, equal to the Mac original.
- **Base:** main `3a1f4e9db1f93bc082df3c2c4a7d86611506e299`, which `git fetch` showed unchanged at the start and end of the RC work. It holds the live logo release plus the section 10 assessment documents. No merge from main was needed.

## 2. Pre-freeze NOAA recheck (planned)

**3 Dec 2026 10:18:53 UTC.** In the built-in browser pane, I read the day's directory listings and fetched each file with `cache: no-store`, hashing it in the page. Nothing was saved to disk, and Chad was told before the fetch. Record: `reviews/evidence/2026-12-03-signals-solar-rc/noaa-recheck-2026-12-03.json`.

| File | Server bytes | Server sha256 | Last-Modified | vs retained |
|---|---|---|---|---|
| `sci_xrsf-l2-avg1m_g18_d20251111_v2-2-2.nc` | 300,960 | `81394ea3…050a` | 16 Nov 2026 07:51:01 GMT | identical |
| `sci_xrsf-l2-avg1m_g19_d20251111_v2-2-2.nc` | 301,307 | `010ac577…7b` | 16 Nov 2026 08:35:43 GMT | identical |
| `sci_xrsf-l2-flsum_g18_d20251111_v2-2-2.nc` | 45,953 | `cc36df6b…d47f` | 16 Nov 2026 07:54:20 GMT | identical |
| ReadMe PDF | 157,280 | `878a88b9…d623` | 24 Nov 2026 16:54:17 GMT | equals GPT's retrieved copy |

- Only v2-2-2 is listed for that day. The ReadMe still announces the 18 Dec re-release.
- **No reconciliation was needed and nothing was rebuilt.**
- The recheck date is recorded in REGISTER (review cadence) and in one Sources sentence.
- `SOURCE.json`'s `last_checked` already reads 2026-12-03, so it is unchanged.

## 3. Commits since the passed preview `048040c`

| Commit | What |
|---|---|
| `2148dcd`, payload | GPT's r1 recheck filed; the NOAA recheck record; REGISTER header "release candidate, not live" and last-checked line; Sources: "Rechecked on 3 December 2026: NOAA still serves the same three files, byte for byte, as version 2-2-2. They are checked again before any rebuild, and once a year."; checklist row |
| **`ece7f0f`**, candidate | `phase1/moonsci/served_manifest.mjs`, which now lists `assets/brand/*` and `assets/signals/solar/*`; the manifest; the pinned verifier |

`git diff --name-status 048040c ece7f0f` lists eight paths:
- `REGISTER.md`, `sources.html`, the checklist and `served_manifest.mjs` (modified);
- the r1 recheck, the NOAA record, the manifest and the verifier (added).

**Byte-identical to the passed preview:**
- `signals-solar.js` (24,991 B, `694c2e70…6604`, SRI `sha384-ZbEPW35/…XFifDCco`, key `202612031200`);
- `signals.html` (22,355 B, `ca8f97f3…10f8`);
- both files of `assets/signals/solar/`;
- the builder, its tests and the page suite.

**On the page, only `sources.html` changes** (the recheck sentence): 198,292 B, `19f49645…e68b`.

## 4. Served-file manifest and live verifier

- **Manifest:** `reviews/evidence/2026-12-03-signals-solar-manifest.json`: **106 paths** (51 root page files + 55 assets), 16,722 B, sha256 **`663901879c37a37c105bc0a7abdc732bee83c9b3e050305bfaef10e108b50c45`**.
  - Compared with the logo release's live manifest (103):
    - added: `signals-solar.js`, `assets/signals/solar/SOURCE.json` and `goes18-xrs-20251111T0800-240m-R1.json`;
    - changed: `signals.html` and `sources.html`;
    - removed: none.
  - The other 101 entries are byte-equal.
  - `served_manifest.mjs --check` matches the frozen tree. The generator now carries the four `assets/brand/` files the logo manifest listed but the script had not yet included.
- **Verifier:** `reviews/2026-12-03-signals-solar-live-verify.js`, sha256 **`a65c21f4eab90be1a3fd3b8ac3cbc0e10e26d9d0f93f7d20da79a96fa25db579`**.
  - It was made from the reviewed logo verifier. Only the header comment, the manifest identity (path, sha256, 16,722 bytes) and the embedded list differ; a `diff` of the rest is empty.
  - It fetches the live manifest first and gates on its sha256. It then fetches every path (no-store, 20 s each) and reports status, bytes and sha256 for each.
- **Dry run** (`vdry.cjs`; SITE pointed at a local static server on the frozen tree for the run only):
  - unchanged: manifest gate true, **106/106**;
  - with one byte of the section 10 data file flipped in transit: **105/106**, with that path named.
  - This shows the list matches the tree; the real check is live, after release.

## 5. Final checks (frozen detached tree at `ece7f0f`; focused, no sweep)

| Check | Result |
|---|---|
| `served_manifest.mjs --check` | 106 files match |
| SRI `--check`, sections 4, 5, 6 and 10 | all OK |
| `build_solar.py --check --module signals-solar.js` | 2 files byte-identical |
| `test_build_solar.py` | 32/32 |
| `signals-solar-ui` (including R1's test 16) | **76/76** |
| `signals-ui` | 66/66 |
| `signals-nav` (every page's navigation, with `sources.html` changed) | 3,886/0 |
| Verifier dry run | 106/106; tamper caught 105/106 |

- **Logs:** `reviews/evidence/2026-12-03-signals-solar-rc/review-logs.tgz` (sha256 `b1af95ce9c88b700b20bd2eaec3f2f5d53c7b3205b2386e16193a702411ca98a`), with `tree-commit.txt`.
- **Reused unchanged:**
  - the preview's and r1's mutation runs (23 page + 2 builder);
  - the section 4–6 suites;
  - `signals-seismic-targeted`;
  - the screenshots;
  - GPT's independent science checks.
  - The module, `signals.html`, the data and the builder are byte-identical to what those runs and checks covered.
- **Not run, and disclosed:**
  - `animals-tab-ui` (`globe.gl` is missing in this workspace). Its historical Signals preservation pins are expected to mismatch, and there is no Animals pin step (Chad's rule).
  - `tides-ui` T1a, which fails by design on any branch touching `served_manifest.mjs`.
  - No whole-site sweep, real bfcache, Safari/iOS or screen-reader runs.

## 6. Sizes (static server, no compression) and Chad's cap decision

| Item | Measured | Proposed cap (Chad to decide) |
|---|---|---|
| Module `signals-solar.js` | 24,991 B (9,945 B gzip) | 30,000 B |
| First open: module + data, 2 requests | 41,246 B | 50,000 B |

GPT recommends these caps. They are enforced by the suite already. They are not Chad's acceptance until he says so.

## 7. Release steps, only after Chad's own Approve line naming `ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`

1. `git fetch`, then check main is still `3a1f4e9`. If it has moved, stop and report.
2. On main: `git merge --no-ff ece7f0f75c2b1ebe3733cba4f136ddb246fb11ec`.
3. Check that the merge tree equals the candidate's tree (`git diff --quiet ece7f0f HEAD`).
4. Push main.
5. After GitHub Pages builds, run the pinned verifier unchanged on the live site, twice. Expect: manifest gate true, 106/106, bad none.
6. Then file the release record and close out.

**Rollback:** `git revert -m 1 <release merge>`, on Chad's authority. Then verify against the logo manifest `reviews/evidence/2026-12-03-brand-ui-manifest.json` (103 files, `646a8048…daf8`) with `reviews/2026-12-03-brand-ui-live-verify.js` (`82c2c4ed…a6b1`).
