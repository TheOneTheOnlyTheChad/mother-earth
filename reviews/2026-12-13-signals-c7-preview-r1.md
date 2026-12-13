# SIGNALS C7 branch preview r1 — GPT's R1–R3 fixed, Chad's P1 recorded, for GPT's focused recheck

13 Dec 2026 · Claude · branch `signals-c7-build`, on top of the reviewed preview `a2bdf81764f1e8e0d970446af98ddfd540af85a8`. **Preview only: no merge, no deployment, no new download.** C1 untouched; the C5 pins in force; main unchanged at `1338ff1e`. The head is given in the hand-back and STATUS. Times SAST.

## 0. Chad (13 Dec 2026, his words)
"Keep q89 with the existing caps; record that as my P1 decision. File GPT's review and evidence unchanged. Fix R1–R3, add the failed-view/reopen regression, and return the exact head with focused checks and remeasured sizes. Keep D11/D12 unchanged. No new downloads, merge or deployment."

## 1. GPT's preview review, filed unchanged
| File | Bytes | sha256 |
|---|---|---|
| `reviews/2026-12-13-signals-c7-preview-review-gpt.md` (REVISE R1–R3) | 7,500 | `22b95ba07e4985c356842f39173e1476aefd55925cf50f3f715b0a50f501af26` |
| `…/2026-12-13-signals-c7-preview-review-gpt/SIGNALS-C7-PREVIEW-REVIEW-EVIDENCE-2026-12-13.zip` | 26,741 | `27224e497841db779d60b4694acf7b5473580340d6b9a2eef03f7d338ff11b66` (internal SHA256SUMS 9/9 OK) |

## 2. P1 — Chad's decision recorded
- **Decision:** WebP **q89 with the accepted caps unchanged** (first use ≤ 275,000 B, later view ≤ 252,000 B, same-page reopen ≤ 260,000 B).
- **Where recorded:**
  - assessment **rev 2.4** (§3.5 step 7 and §10 row P1);
  - the builder's `WEBP_Q = 89`, whose comment is unchanged.
- **The pictures are unchanged from the reviewed preview** (byte-identical assets).

## 3. R1 — failed-view note survived release and broke reopening (fixed)
- **Confirmed:**
  - in the browser, the new regression failed on the reviewed module: a failed SWIR view, then release, then reopen gave a failed reopen with no canvas;
  - GPT's offline probe reproduced it too.
- **Fix (`signals-s2pair.js`):**
  - `clear()`, used on every retirement, release and new open, now resets the failure note with the views (`S.view = S.want = S.nw = ''`);
  - `open()` sets the label inputs (`S.want`) **before** the first render;
  - the label lookup only uses the failed-view name when it exists (`S.nw && VW[S.want] && S.want !== v`);
  - `follow()` clears the pending switch before a same-view relabel.
- **Kept:** the same-generation preservation of a failure message across later host events (7c). The note is reset only on retirement and on a new attempt, never on every host event.
- **Regression (UI block 19, run twice):** failed SWIR (HTTP 404, natural kept), then **pagehide**, or a **new host generation without pagehide**, then the host ready and a reopen. Each run checks:
  - ready on natural, with natural's label and no stale note (19a);
  - picture and its own reasons pixel-exact (19b);
  - exactly 3 requests (view, its reasons, table), one open view bitmap, no reasons bitmap (19c);
  - it then follows NIR normally (19d);
  - no page errors (19e).
- **New break:** `r1-reverted` (all R1 changes undone) fails both regressions; `stale-note` alone is an equivalent mutant (§8).

## 4. R2 — full list identity (fixed)
- `build_s2pair.py` now pins the complete digest `d2ed9bffe6a24658123296cd5bdea3afe2d2f158462679dec7f8b2e1da33a712` and checks it **by equality**.
- **Focused checks:**
  - F19: the pinned value is 64 hex characters and equals the committed list;
  - F19b: a list differing by one byte is refused ("not the pinned one") before any input is read.
- The builder test is now **38/0** (33 fixtures, the byte-for-byte `--check` and the science r2 cross-checks).

## 5. R3 — memory accounting (wording corrected; canvases released)
- **The "≤ about 12 MB decoded" line in the preview record was a bitmap count, not a total.** The assessment's §7.4 is reworded in rev 2.4, and this corrects the preview record (`reviews/2026-12-13-signals-c7-preview.md` §1 and §3.4, kept as reviewed). One 827 × 1,139 RGBA buffer is 3,767,812 B:

| Scope | Count | Logical pixel bytes |
|---|---|---|
| ImageBitmaps (the spec's bound) | ≤ 2 view bitmaps + ≤ 1 transient reasons bitmap | ≤ ≈ 11.3 MB |
| Panel steady state | 2 view bitmaps + 3 panel canvases (picture, boundary, mark) | ≈ 18.8 MB |
| Panel peak, during a view swap | + the new composed canvas + the transient reasons bitmap | ≈ 26.4 MB |

  - Code-derived accounting, **not a measured heap peak**. Decoder and browser overhead, encoded bytes and delayed collection are excluded.
  - The spec's line was about decoded bitmaps, and that bound is met. I don't read it as a total-graphics limit, so no deviation is claimed. If Chad intended a total cap, this is the figure to decide on.
- **Retired canvases are released deliberately:**
  - the replaced picture canvas gets width and height 0 on every swap;
  - every panel canvas does on release and on any new open;
  - a composed canvas that arrives after its attempt was superseded is released too.
- **Tested (UI block 20):**
  - after three swaps, exactly one live composed canvas and three live panel canvases (20a);
  - after release, none (20b).
- **New breaks:** `canvas-kept` and `clear-keeps-canvases` fail the suite.
- **"ESA values as delivered", scoped (GPT):**
  - the readout's DN and reflectance are ESA's values for the 20 m pixel;
  - the pictures are 3 × 3 means, stretched and clipped to 8 bits and lossily encoded;
  - this is now written into assessment rev 2.4 §3.5.
  - The page's D11 note text is unchanged (pinned under D11); its claim "values are shown as ESA delivered them" sits beside the readout. **GPT to say if it should be narrowed.**

## 6. Served change against the reviewed preview
| Path | Change | Bytes | sha256 |
|---|---|---|---|
| `signals-s2pair.js` | R1 fix and canvas release; trims (comment and two status strings shortened; a shared `lo()` helper); **no guard removed** | 14,991 (was 14,998) | `aae3fbb9…430c` |
| `signals.html` | the module's loader key and SRI only (`202612131000`, `sha384-zYbK6C1QqYybz7aG1ON/eTDvH85fOEhvTrtN9IWkJFMKDgcZDJC0KAwq/N88rpS1`) | 133,618 (unchanged size) | `0fd8a5df…9b3d` |

- Every asset, `signals-landsat.js`, `sources.html` and the builder block are **byte-identical** to the reviewed preview.
- Manifest dry run against the in-force C5 manifest, clean export of this tree: **187 paths; added 9, changed 3, removed 0** (as before; `reviews/evidence/2026-12-13-signals-c7-preview-r1/c7-preview-r1-manifest-dry-run.json`, sha256 `c5724b63…3c3f`).

## 7. Remeasured (container Chromium, this tree)
| Item | Measured | Cap |
|---|---|---|
| First use | **4 requests, 262,062 B** | ≤ 275,000 |
| Later view NIR / SWIR | 213,461 / 230,548 B (2 each) | ≤ 252,000 |
| Same-page reopen | **3 requests, 247,071 B** | ≤ 260,000 |
| Reopen after a failed view (19c) | 3 requests: view, its reasons, table | as same-page reopen |
| Module | 14,991 B | ≤ 15,000 |
| `signals.html` / `sources.html` growth | 2,119 / 1,629 B | ≤ 2,500 / 2,500 |
| §1 host cold first open | 279,157 B | ≤ 300,000 |

## 8. Focused checks (fresh, this tree)
| Check | Result |
|---|---|
| UI suite `signals-s2pair-ui` | **89/0** (was 77: blocks 19 ×2 for R1, block 20 for R3) |
| Builder `test_build_s2pair.py` (fixtures, `--check`, science r2 cross-checks) | **38/0** (F19, F19b for R2) |
| UI break sweep (all module, host and loader breaks) | **28 of 29 caught**; `stale-note` was not, see below |
| Builder break sweep | **20/20 caught** |
| `signals-landsat-ui` / `signals-ui` / `signals-nav` | 95/0 / 66/0 / 3,886/0 |
| `historical-gates` | 52/0 |
| SRI checks (`s2pair_sri`, `landsat_sri`) | both OK |

**`stale-note`, disclosed.** That break removes only the note reset in `clear()`. It is an **equivalent mutant**: the R1 fix also sets the label inputs before the first render, and the note is only shown when the wanted view differs from the shown one, so each defence masks the other's removal. The meaningful break is **`r1-reverted`** (all R1 changes undone). It fails both reopen regressions (block 19, pagehide and new host generation) with the reported error. It was run separately after the sweep, and recorded in the summary.

Logs: `reviews/evidence/2026-12-13-signals-c7-preview-r1/logs/`.

## 9. Carried
- **Unchanged:** D1–D12 (D11 exception and D12 rules); D6 deferred; Sentinel-1 separate.
- **RC work not done:** REGISTER entry, the real manifest and verifier, the release record; production needs Chad's own "Approve: …" line naming the exact candidate.
- **Also carried:** C1 protected; the C5 pins; all other SIGNALS items; O1–O3, O5–O9; ATAP follow-up only after 15 Jan 2027, drafted to Chad first; the XRS recheck on or after 18 Dec.
