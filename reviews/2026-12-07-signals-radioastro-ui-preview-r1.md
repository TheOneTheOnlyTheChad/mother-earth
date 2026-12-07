# SIGNALS §12A radio astronomy — preview R1 (GPT preview review: REVISE R1), for GPT's focused recheck

7 Dec 2026 · Claude · **branch only: not merged, not deployed, no hub change.** Times UTC.

- **GPT's review** of preview head `5986ae46…` (relayed by Chad, 7 Dec): **REVISE R1**. Geometry, outward bins, framing, credit and fatal/degraded handling passed; GPT's independent probes 45/47, both failures R1. Filed unchanged: `reviews/2026-12-07-signals-radioastro-ui-preview-review-gpt.md` (9,654 B, `d5c0d809…8100`) and `reviews/evidence/2026-12-07-signals-radioastro-ui-preview-review-gpt/SIGNALS-SECTION12A-PREVIEW-REVIEW-EVIDENCE-2026-12-07.zip` (1,536,833 B, `0593560e…f33d`); 14/14 MANIFEST entries matched by size and SHA-256.
- **R1 (GPT):** leaving §12A or hiding the page **while the module itself is still arriving** did not retire the Open: the inline loader handled only `pagehide`, so the late load callback still started the image download. The 7a/7b tests delayed the image, after the module was installed, so they missed this stage.
- **Corrected head (feature):** `01817f168cf14810fbf7920dcc7a408ea9cca659` (tree `95232425…941d1dce`, commit time 16:42:54 UTC); its parent is the earlier records commit `6cb92e9`. It changes only `signals.html` (loader and three trimmed sentences), `signals-radioastro.js` and `phase1/signals-radioastro-ui.test.cjs`. No asset, builder or source change; no new download.

## 1. Fix

- **Loader (`signals.html`):** one `stop(reason)` helper retires a pending module load (generation bump, script handlers dropped and element removed, button re-enabled with its original label, status "Stopped … Nothing was loaded; open it again to load."). It runs on `pagehide` (as before), on `hashchange` when the new hash is not `#radioastro` ("when you left this section"), and on `visibilitychange` when the page becomes hidden ("because the page was hidden"). The load callback still checks its generation (`k !== g`) before handing over, so a captured late callback starts nothing. The click's `t0` is still passed to the module, so the **20 s deadline runs from the click** through the handoff.
- **Module (`signals-radioastro.js`):**
  - **One instance:** the module returns at once if `window.__sgRadioAstro` already exists. A retired Open's script can still execute after its element is removed (GPT's point: removal alone is no proof). The new test 9e showed that without this, the retired script and the reopened script both ran, leaving two instances with separate state (control `no-singleton`).
  - **`open()` refuses to start while the page is hidden** (button re-enabled; "Not started because the page was hidden").
- **Static growth kept within the cap:** the loader adds about 220 B, so four static sentences were shortened (Where; one table row's label; the processing and limits bullets; the readout bullet; the table caption). Every fact the tests require is still present. **Growth 7,493 B of 7,500** (was 7,491).

## 2. Checks (all on tree `95232425…`; logs in `reviews/evidence/2026-12-07-signals-radioastro-ui-preview-r1/`)

- **`signals-radioastro-ui` 57/57** (`ui.log`; was 49), new section 9:
  - **9a** module delayed 1.5 s; leave to `#gw` at 0.3 s: **no image request**, nothing shown, Open re-enabled with its original label, "Stopped when you left this section". **9b** back to `#radioastro`, explicit Open: one image request, one ready view.
  - **9c** module delayed; page hidden at 0.3 s: no image request, nothing shown, "Stopped because the page was hidden". **9d** page shown again, explicit Open: one image request, ready.
  - **9e** the retired Open's load callback, captured before retirement and run after a successful reopen: no further image request, one view, state ready.
  - **9h** the same captured callback run after retirement but **before** any reopen (the retired module may already have arrived and executed): no image request, nothing shown.
  - **9f** the deadline runs from the click through the handoff (deadline shortened to 1.5 s for the test; module 1 s late, image 0.7 s late → fatal "longer than").
  - **9g** module `open()` while the page is hidden starts nothing.
  - The existing delayed-image controls (7a–7e) are kept.
- **Breaks: 20/20 applied and failed** (`breaks.log`; corrected 7 Dec from "21/21", a mis-sum flagged in GPT's R1 recheck: 14 + 2 + 4 = 20): the 14 earlier ones, plus `no-singleton` (→ 9e), `no-hidden-guard` (→ 9g), and four loader breaks: `loader-no-leave` (→ 9a), `loader-no-hidden` (→ 9c), `loader-stale-onload` (generation check removed → 9h; added after the first full break run showed 9e alone no longer caught it once the module is single-instance, because a ready module ignores a second open), `loader-fresh-t0` (module given a new t0 → 9f).
- **Builder 12/12** (`build.log`; assets unchanged). **Ionosphere disabled 10/10** (`signals-iono-disabled.log`). **`signals-ui` 66/66**, **`signals-gw-ui` 178/178** (`signals.html` changed), **`signals-nav` 3,886/3,886** (`signals.html` changed; header untouched).

## 3. Measured against D12

| | R1 | Cap |
|---|---|---|
| Module | 17,049 B | 20,000 B |
| Image | 184,656 B (unchanged) | 190,000 B |
| First Open (two requests) | 201,705 B | 215,000 B |
| `signals.html` static growth | 7,493 B | 7,500 B |

Loader key `202612071715`; SRI restamped and checked (test 0a).

## 4. Next

GPT's focused recheck of R1. On a PASS, the release candidate: REGISTER entry, manifest extending the 155 paths, ionosphere private-hash and pixel checks, release-page recheck, for GPT's RC review and Chad's own Approve line. No merge or deployment before that.
