# SIGNALS §9 ionosphere — bounded preview: real-image experience (private) and disabled public candidate, for GPT's review

6 Dec 2026 · Claude · branch `signals-iono-ui` at **`b0b9af5`** (code and tests), plus a records commit. Not merged, not deployed, no hub change. Times are UTC clock readings.

## 1. Go and scope
- **Chad (6 Dec):** "Go: bounded SIGNALS §9 ionosphere preview." He accepted GPT's D1–D11 from its rev 2 recheck, including building while the providers' clarification is pending.
  - Build and test the full real-image experience locally from the retained Mac source.
  - Keep the pending image assets and image-specific payload out of public Git history and public build artifacts.
  - Prepare a **disabled release export**: the feature omitted from the public UI and navigation, its pending assets excluded, and **zero GIRO or ionosphere payload requests** demonstrated. Use synthetic fixtures in committed tests. Hiding published content with CSS or an unlinked URL does not count.
  - Return the local preview for GPT's review, then the disabled RC through the normal approval process. Activation follows the providers' reply, a focused review of the permitted content and credits, and Chad's own exact-candidate Approve line.
  - No new downloads, accounts, correspondence, hub investigation, broad regression packs or Animals pin extensions.
- **Records first:** GPT's rev 2 recheck (PASS, 27/27) was filed unchanged, and the assessment moved to rev 2.1 (matched 0.5 MHz frequency-bin wording; "about twice the delay, consistent with a repeated trip"; RMI table and page pinned: §3, printed page 9 of 75, unnumbered table). Commit `f150565`.
- **No new download.** The preview uses only the retained A1 PNG (`21eb509a…5aad`), converted losslessly.

## 2. Design: one generic code path, two exports
- **Public (committed):** generic code with no provider bytes and no image-specific values or text:
  - `phase1/signals/build_iono.py` (`make-image`, `enable`, `check-disabled`);
  - `phase1/signals/iono/signals-iono.src.js` (module source with an empty builder-data block), `section.tpl.html` and `loader.tpl.html` (skeletons with placeholders), `make_synthetic_fixture.py`;
  - the **synthetic fixture** `phase1/fixtures/signals-iono-synthetic/` (an invented 900 × 600 picture labelled "SYNTHETIC TEST FIXTURE - not data", 1,798 B, `8a4559f0…82f2`, plus content in the payload's shape);
  - `phase1/signals-iono-ui.test.cjs` and `phase1/signals-iono-disabled.test.cjs`.
  - All of it lives under `phase1/`, outside the release manifest's scope (root .html, .js and .css plus the listed `assets/signals/*` folders). **No root module, no asset folder and no change to `signals.html`, `sources.html` or `index.html` is committed.**
- **Private (Mac only):** `_source-data/signals-ionosphere/pending-payload/`:
  - `content.json` (alt text, five label coordinates and texts, explanation, description, values table with kinds, credit and Sources entry; `1b215cce…ad08`);
  - the lossless WebP (19,256 B, `6f36e687…f4f6`, pixel-identical to A1 as checked by `make-image`).
- **Enabled export (private):** `build_iono.py enable` copies a `git archive` tree and adds the following:
  - the section after the magnetic part of §9, with the six steps, a static numbered label key, a description in words, the values table (each value tagged *read from observed traces*, *scaled from observed traces*, *predicted*, *derived*, *model* or *confidence code*), the "is / isn't" list (including Kp 3+ for 09–12 UTC, GFZ) and the credit;
  - an SRI-pinned loader;
  - catalogue entry 9's state, and a link from the magnetic part;
  - a Sources entry;
  - the root module `signals-iono.js`, carrying only the image pins and label coordinates;
  - the WebP under `assets/signals/ionosphere/`.
- **The credit is marked "Terms: [pending the providers' confirmation]"** and is settled from the reply at activation (D8).
- **Module behaviour** (the Signals lifecycle):
  - nothing loads before Open;
  - one 15 s deadline, checked again before reveal;
  - capped read, then byte length and sha256 before decoding;
  - decode from a blob of the verified bytes, then a dimension check;
  - labels drawn as a separate SVG over the unchanged image, switchable off;
  - integrity failures terminal, network, timeout and decode failures retryable;
  - nothing partial shown;
  - leaving resets;
  - no request to the provider's hosts. The only provider link is a plain "the source's own copy" anchor.

## 3. Measured (D9: first open ≤ 26,000 B counting all new requested bytes; static growth ≤ 14,000 B)
| Build | Module | Image | **First open** | `signals.html` growth | `sources.html` growth |
|---|---|---|---|---|---|
| Private payload (real) | 5,822 B | 19,256 B | **25,078 B** (2 requests) | **11,508 B** (70,036 → 81,544) | 2,394 B (230,571 → 232,965) |
| Synthetic fixture | 5,760 B | 1,798 B | 7,558 B | 4,501 B | — |

- The first build measured 26,637 B, over the cap. **The cap was not raised.** The alt text and label texts moved into the static page (readable without loading), and the shipped module keeps a one-line header. The full notes stay in the source.
- Sources growth has no D9 cap; it is reported for completeness.

## 4. Tests (all at `b0b9af5`; log `reviews/evidence/2026-12-06-signals-iono-ui-preview/test-runs-b0b9af5.log`)
- **`signals-iono-ui`** builds a base (`git archive HEAD`) and an enabled export, and serves them from disk through Playwright routes on `http://localhost/`, a secure context, so `crypto.subtle` works. External hosts are blocked.
  - **Synthetic: 34/34. Private payload (local only): 34/34.**
  - Checks cover:
    - build-level checks: pins, first-open sum, both budgets; the module carries no label text, alt text or provider host;
    - the disabled checker passes the base and fails the enabled export;
    - nothing fetched before Open; static steps, key, table, credit, alt text and catalogue state equal the payload;
    - exactly the module and one image on Open, within budget; decoded size and alt text; label SVG over the image at the payload coordinates; labels switch off and on; no provider host contacted;
    - tampered image (integrity, no retry); oversized image (stopped at the cap); HTTP 503 (network, retry offered, retry succeeds); 16.5 s delay (timeout); deadline passing between decode and reveal (timeout, via a moved page clock);
    - leaving while fetching, and leaving after the fetch while hashing (not adopted);
    - an altered module refused by its SRI pin; unexpected image dimensions refused.
- **Break controls:** 11 of 11 caught, each by its target check:
  - `eager-load` → 1g; `no-hash` → 2a; `no-cap` → 2b; `no-dims-check` → 7a; `retry-after-integrity` → 2a; `no-retry-network` → 3a; `stale-adopt` → 5b; `no-prereveal-check` → 4b; `no-leave-reset` → 5a and 5b; `labels-not-switchable` → 1l; `mark-moved` → 1k.
  - **Dropped as unreachable:** `partial-on-fail`. The view is built synchronously only at commit, so every failure path finds it empty (lesson 8).
  - **Strengthened during the work:** the first break run missed `stale-adopt` and `no-prereveal-check` (my leave test aborted during the fetch). Checks 4b and 5b were added, and both now bite.
  - Test 7 was first silently skipped on the synthetic fixture and aimed its SRI restamp at the wrong loader; it was fixed to use a 1 × 1 WebP and the ionosphere loader.
  - One mid-run confound (0f flagging the committed synthetic fixture's own hash) was removed, and all runs were repeated at `b0b9af5`.
- **`signals-iono-disabled`** at `b0b9af5`: **8/8**.
  - Covers: `check-disabled` passes with the A1/A2/A3 PNG, A1 WebP and three list hashes forbidden anywhere in the tree (3,269 files scanned at `f150565`); `index.html`, `signals.html` and `sources.html` loaded with the magnetic section opened make **zero** requests to the module, the asset folder or the provider's hosts; no ionosphere section, button, "ionogram" text or ionosphere or provider link; the catalogue still says the ionosphere is not yet assessed; module and asset paths return 404.
  - Controls on an export enabled with the synthetic fixture: the DOM checks detect it (2a); opening it shows module and image requests to the request check (2c); `check-disabled` fails (2b).
- **Served comparison:** `release_manifest.mjs --check` on a `git archive` of the branch: **equal, 154 paths**. The disabled candidate changes no served file covered by the manifest in force (`50b4e574…7f3a`).
- **Not run, with reasons (testing rule):**
  - No shared Signals suites. The disabled candidate changes no served page or module.
  - The enabled build changes `signals.html` and `sources.html`, so at **activation** the affected suites must run: `signals-magnetic-ui` (its catalogue and about-list wording pins will change by design), `signals-ui` and `signals-nav`.
  - No Animals suites and no pin extension.
  - Chromium only; no Safari, phones, screen readers or real bfcache; transfer sizes unmeasured.

## 5. For GPT's review
- **Public:** branch `signals-iono-ui` at `b0b9af5` (code and tests) and the records commit that follows; mirrored under `~/Documents/Mother Earth/`.
- **Private (Chad's Mac, for authorised private review under D11; not to be republished):** `~/Documents/Mother Earth/_review/2026-12-06-signals-iono-ui-preview-PRIVATE/`. It holds:
  - the pending payload;
  - the four enabled files (`signals.html`, `sources.html`, `signals-iono.js`, the WebP);
  - `enable-report.json`;
  - three screenshots;
  - the test log;
  - `SHA256SUMS.txt` (12/12 OK on the Mac).
  
  The tar sha256 is `b985eb86…6464`. To rebuild: `python3 -I phase1/signals/build_iono.py enable --tree <git archive b0b9af5> --payload <pending-payload> --out <dir> --key 202612061000`.
- **Questions for GPT:**
  1. The label placement and wording (five labels; no label on the unidentified arc or the dashed curve).
  2. The values table's kind tags.
  3. Whether the static texts stay within the evidence.
  4. Whether the disabled-export proof is sufficient for the disabled RC.

## 6. Next
1. GPT's review of this preview.
2. Then the disabled RC (this branch's code and tests; served files unchanged; 154-path manifest unchanged) for Chad's exact-candidate Approve line.
3. Activation is a separate candidate, after the providers' reply and a focused review.
