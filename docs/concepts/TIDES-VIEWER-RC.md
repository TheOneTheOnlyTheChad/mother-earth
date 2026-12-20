# Tides viewer: release candidate (for GPT's exact-RC review)

**RC, 20 Dec 2026 · Claude.** Branch `tides-viewer-rc` from the reviewed preview head `2aa38ad9b6a636954595bec79a77d538f7115a78`. Records only after it: **the served bytes are exactly the preview's** (served candidate `2aa38ad9`). Main `d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18` and its 210-path pins stay in force until an approved release. **No merge or deployment.** A file cannot hold its own commit sha: the exact RC head is given in the reply that returns this record.

**Chad (20 Dec), verbatim:**
> Bro — GPT's preview review is PASS at 2aa38ad9b6a636954595bec79a77d538f7115a78. Go ahead with RC preparation.
>
> File his review and evidence unchanged and adopt the updated master backlog.
>
> Keep the reviewed served bytes unchanged. Carry F10 explicitly alongside the existing findings; no accessibility or model fix in this change.
>
> Prepare the expected 212-path manifest and pinned verifier, clean-export and tamper checks, plus fresh/old-cache delivery checks and fallback evidence.
>
> Return the exact RC head and full pins for GPT, then HOLD. No merge or deployment. Tides device smoke still needs completion or my explicit deferral at the release gate.

**Filed unchanged:** GPT's preview review `reviews/2026-12-20-tides-viewer-preview-review-gpt.md` (sha256 `9bf19066…b087a`, equal to the Mac original) and its zip `reviews/evidence/2026-12-20-tides-viewer-preview-review-gpt/TIDES-VIEWER-PREVIEW-REVIEW-EVIDENCE-2026-12-20.zip` (`26e55430…18e8`; its own `SHA256SUMS-GPT.json` 52/52 OK). `docs/BACKLOG.md` = GPT's master, adopted unchanged (60,751 B, `c4e0a425…5d84`).

## 1. What changes on the site
| Path | Main | Candidate | Change |
|---|---|---|---|
| `tides.html` | 23,390 B, `9b0db556…8cbc` | 24,132 B, `e906874e…71ac` | +742 B: the SRI bootstrap, outside the generated regions. Removing it gives main's bytes exactly. |
| `tides-viewer.js` (added) | — | 2,568 B, `4529990b…b442` | Layout host (D1–D8). |
| `tides-viewer.css` (added) | — | 1,630 B, `0f8bdbf8…c887` | Rules under `body.tides.tdv-on` only. |

No path removed. The other 209 served paths are byte-identical to the in-force manifest, including `tides.js`, `tides-model.js`, `tides.css`, `style.css`, the dated pictures, `SOURCE.json`, `sources.html` and `REGISTER.md`. No hub, Worker, R2, setting, model or dependency change.

## 2. Pins
| Item | Path | sha256 |
|---|---|---|
| **RC manifest** (212 paths, 34,117 B) | `reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json` | **`3be9fa9d64d70cf27ff1462748227426715a6c12caa376a8f63cb0dba6df6b1a`** |
| **Live verifier** (26,234 B) | `reviews/evidence/2026-12-20-tides-viewer-rc-live-verify.js` | **`2538411e7940ed9184074e4666d30652ec9d3975efc89596a6309d9f46d22267`** |
| Base manifest (in force, Timeline viewer release) | `reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json` | `670a11eaf2b1837cebc6dcaf5d4ea42ab567c357b04941320d5d1243a5589c11` |

Both pins were written by `phase1/signals/release_manifest.mjs` on a clean `git archive` export of `2aa38ad9`, with `--candidate 2aa38ad9b6a636954595bec79a77d538f7115a78` and a Tides `--note`. The tool reported **212 paths: added 2 (`tides-viewer.css`, `tides-viewer.js`), changed 1 (`tides.html`), removed 0**, matching GPT's expected inventory. Expected values come only from the manifest; nothing on a live site chose them.

## 3. Checks on the RC
| Check | Result | Evidence |
|---|---|---|
| `--check` on a clean export of the RC head (and again at the final head) | `equal: 212 paths; added 2, changed 1, removed 0` | command in §7 |
| `build_tides.mjs --check` on the clean export | cross-section and 3 image records agree | command in §7 |
| Served diff, preview → RC head | none: every commit after `2aa38ad9` touches only `reviews/`, `docs/`, `phase1/` tools and `STATUS.md` | `git diff --name-only 2aa38ad9 <RC head>` |
| Pinned verifier, unchanged except `SITE`, on a local server of the clean export | **212/212, `manifest_ok` true.** Tampering `tides.html`, `tides-viewer.js` or `tides-viewer.css` fails exactly that file (211/212). Tampering the manifest gives `manifest_ok` false. After restore 212/212; each tampered file restored byte for byte (hash-checked). | `reviews/evidence/2026-12-20-tides-viewer-rc/verifier-local-run-and-controls.json`; tool `…/verifier_local_run.cjs` (the Timeline RC tool with only its first line changed) |
| Real-HTTP-cache delivery (`phase1/tides-viewer-rc-cache.cjs`, new, §4) | **63 passed, 0 failed across 18 scenarios** (rev 1 of this record said 19; corrected under GPT's N1) | `…/delivery-cache.json`, `…/delivery-cache.log` |
| Private-material scan of added lines and the new tool | 0 emails, 0 phone-like strings, 0 private paths, 0 secrets (516 lines) | `…/private-material-scan.txt` |

**Behavioural suites not rerun** (served bytes unchanged since GPT's preview PASS). Evidence stays in `reviews/evidence/2026-12-20-tides-viewer-preview/`: focused suite 144/0 with 12 named breaks each failing its mapped check; `tides-ui` 60/0 on the preview; `tides-model` 42/0.

## 4. Delivery checks (fresh and old cache, `?design=full`, fallback)
**Method.** A local site server sends `cache-control: max-age=600` (GitHub Pages' header). No Playwright routes, so Chromium's own HTTP cache decides what is re-fetched. globe.gl 2.45.0 comes from a local HTTPS fixture mapped to `unpkg.com`; fonts resolve to nothing. Trees: exact exports of main `d8f0b4d8` and the RC, with per-scenario overrides (a file absent, or altered bytes). **Every scenario must end in exactly one of two states**, never a mix: *host on* (`__tdv.state` on, `tdv-on`, readout and explanation in `.tdv-say`, aside named "Cross-section") or *released* (no host classes, readout and explanation in the aside under its released name, no `.tdv-say`); and in every scenario First quarter must give 90° and a readout that says so.

| Scenario | Result |
|---|---|
| A fresh RC at 1440, 1024, 390 | Bootstrap present; host files fetched at `?v=202612201000`; host on; 3-D running; controls work. |
| A4 fresh RC, no WebGL | Host on with `tdv-flat`; controls drive the model. |
| B main cached, reload | Page revalidated; host fetched and on. |
| C, C2 main cached, navigation to a new page URL (1440, 390) | Host fetched and on. |
| D fresh `?design=full` | Released page; host files never requested. |
| E `?design=full` with main cached; E2 with the RC host cached | Released page; no host code runs, even with its files in cache. |
| **F main page still cached, same URL within max-age** | Nothing re-fetched; the cached main page runs **whole** (no bootstrap, released page). Expected, as for every release, until revalidation. |
| N negative control: main's page while the site serves the RC files | Released page, no host request: the bootstrap is what delivers the host. |
| R rollback shape: main page after the RC host was cached | Released page; cached host files are never used without the bootstrap. |
| I host files missing (1440, 390) | **Expected fallback:** released page; the script is never requested (it waits for the style sheet). |
| J host script bytes differ | **Expected fallback:** script fetched and refused by SRI; released page; style sheet inert. |
| K host style sheet bytes differ | **Expected fallback:** style sheet refused; script never requested; released page. |
| L style sheet served, script missing | **Expected fallback:** the style sheet alone changes nothing (max-width 1320 px, no class). |

`tides.js`, `tides-model.js` and `tides.css` keep their released keys and bytes, so a cached copy is identical; only `tides.html` and the two new host files are new. The host keys `?v=202612201000` were never served publicly before (the preview existed only on the branch and in local tests).

## 5. Carried findings and limitations (explicit)
- **F5/F6** cross-section "Moon" label over the surface at new and full Moon, clipped at first quarter (`tides-model.js` `xsec()`): unchanged.
- **F9** no-3-D Camera group visible and focusable although `hidden`: unchanged; preview A7 proves the viewer leaves it exactly as released.
- **F10** the released first paint removes the cross-section SVG's `<title id="td-xsec-t">`, so its `aria-labelledby` resolves only to the readout (pre-existing since 25 Nov; confirmed by GPT from source). **No accessibility or model fix in this change** (Chad, 20 Dec); any fix is a separate bounded decision.
- **F8** camera re-fit on scene resize: released behaviour, attributed.
- **Tests:** `tides-nav`'s 448 carried failures not rerun; no fully green cross-site regression claimed. The A18 late-activation check proves mode and Play are kept and activation is whole; angle continuity rests on the host making no model call (GPT's narrower attribution).
- **Container only:** headless Chromium with SwiftShader. Untested: real phone, Safari, a screen reader, physical wheel or trackpad, true browser zoom, live Pages delivery. Delivery checks are local real-cache emulation, not the Pages CDN.
- **Release gate (Chad, 20 Dec):** Tides device smoke needs completion or Chad's explicit deferral at the release gate. No deferral is inherited from Sun or Timeline.

## 6. After an approved release (not authorised here)
Chad's own Approve line naming this exact RC head; `--no-ff` merge to main and push; Pages build; then run `reviews/evidence/2026-12-20-tides-viewer-rc-live-verify.js` **unchanged** in a browser tab on the site: it must report **212/212 with `manifest_ok` true**. Rollback: `git revert -m 1 <release merge>` on a branch, released only on Chad's Approve line; the Timeline pins `670a11ea…9c11` / `9239ce6b…f711` then apply at 210/210. Partial fallback with no code change: `tides.html?design=full`.

## 7. Reproduce
```
git archive <RC head> | tar -x -C <clean dir>
cd <clean dir> && node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json --out reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json --check
cd <clean dir> && node phase1/tides/build_tides.mjs --check
node reviews/evidence/2026-12-20-tides-viewer-rc/verifier_local_run.cjs <clean dir> reviews/evidence/2026-12-20-tides-viewer-rc-live-verify.js 8911 tides.html tides-viewer.js tides-viewer.css
node phase1/tides-viewer-rc-cache.cjs <main export> <clean dir> <dir with altered tides-viewer.js/.css>   (CERTS=<dir with k.pem, c.pem>; Playwright and globe.gl via NODE_PATH; no proxy variables)
```

## 8. GPT's exact-RC review (PASS) and the release gate
- **Filed unchanged:** `reviews/2026-12-20-tides-viewer-rc-review-gpt.md` (sha256 `092e7da1…f11c`, equal to the Mac original) and its zip `reviews/evidence/2026-12-20-tides-viewer-rc-review-gpt/TIDES-VIEWER-RC-REVIEW-EVIDENCE-2026-12-20.zip` (`0d641c79…2e83`; its own `SHA256SUMS-GPT.json` 26/26 OK). **PASS for the release gate** at `b19274751ea433fe70cd3ed735ac407d76ab3d95`; no code revision. `docs/BACKLOG.md` = GPT's master, adopted unchanged (61,036 B, `31ea7b55…f5bd`).
- **N1 (minor, records):** the delivery run has **18 scenario objects**, not 19; the 63/0 assertion count stands. Corrected in §3 and STATUS; the suite was not rerun for this (`delivery-cache.json` already holds 18 scenarios). The correction is records only: served bytes and pins unchanged (re-checked at the new records head, `--check` equal at 212).
- **Device smoke (Chad, 20 Dec), verbatim:** "we can retire the smoke test for the phone for now". Recorded as Chad's explicit deferral of the **real-phone** Tides smoke (untested, not passed). Safari, a screen reader, a physical wheel or trackpad and true browser zoom are not named in that line and **remain open for Chad's release-gate decision** (complete or defer).
- **Close-out plan (Chad, 20 Dec), not done yet:** at Tides close-out, after the approved release and GPT's post-release review, retire `tides-layout-assessment`, `tides-viewer-preview` and `tides-viewer-rc` after recovery checks; also retire the five redundant older refs in GPT's branch audit (`signals-c1-assessment` → kept `signals-c1-build`; `signals-c13-assessment` → kept `signals-c13-ui`; `unified-workspace-proposal` → kept `uw-stage2a-proof`; `uw-stage2b-moon` and `uw-stage2c-animals` → kept `uw-stage2d-earth`), each after rechecking the named kept descendant and recording recovery evidence. Every distinct paused or unreleased endpoint is preserved (`uw-stage2a-proof`, `uw-stage2d-earth`, `uw-stage2d-earth-draft`, `signals-c1-build`, `signals-c13-ui`, the seven other parked branches). Expected result: 13 heads including main.

## 9. Release (20 Dec 2026)
**Chad (20 Dec), verbatim:**
> Bro — explicitly defer the remaining Tides device smoke: real-phone touch/rotation, Safari, screen reader, physical wheel/trackpad and true browser zoom. Keep everything recorded as untested under ME-014 for later testing when I’m home.
> Approve: 9bde0f7cfcf1dfe5e95d9e0196842821c9d0fc00
> Release this exact Tides candidate, run the pinned live verifier unchanged and return the 212/212 result for GPT’s post-release review. Branch retirement follows that review and close-out, under the recorded recovery checks.

- **Device smoke:** all Tides device items explicitly deferred by Chad (with his earlier phone line, §8): real-phone touch and rotation, Safari, a screen reader, a physical wheel or trackpad, true browser zoom. **Untested, not passed**; carried under ME-014 for testing when he is home.
- **Before merging:** GPT's folder listed for the exact head. No separate review file exists for `9bde0f7c`; GPT's master backlog (saved 07:06 SAST, 61,619 B, `38ec5d39…8150`, adopted unchanged) records the exact-RC PASS at `b1927475` extended by a records-only identity check to `9bde0f7c`.
- **Merge** `97a21ccbbcb1d5ffd38025646db24f5609eebe4a` (`--no-ff`; parents main `d8f0b4d8` and RC `9bde0f7c`; tree = RC tree), pushed **09:09:42 SAST** (clock reading). **Pages** run `50594875833`, success 07:11:12 UTC (09:11:12 SAST).
- **Pinned verifier** fetched from the site: 200, 26,234 B, sha256 `2538411e…2267` = pin; run **unchanged** in the built-in browser pane:
  - run 1, 09:11:46–09:13:59: 211/212, `manifest_ok` true; the one failure was an HTTP 503 error body (54,887 B) from the CDN on the unchanged SIGNALS file `assets/signals/seismic-modes/sur-lhz-20110311T1200-modes-R1.json` (pinned 6,152 B), transient; every Tides path ok;
  - **run 2, 09:14:37–09:16:47: 212/212, `manifest_ok` true**, every status 200;
  - **run 3, 09:18:28–09:20:58: 212/212, `manifest_ok` true**, every status 200, verifier re-fetched and pin-matched; the 212 result rows (path, bytes, sha256) hash to `90a58678…ab5e`, equal to the pinned verifier's own inventory.
- **Live function:** `tides.html` host on, 3-D and all three pictures loaded, First quarter → 90° with the 37 % readout, dedication last; `tides.html?design=full` released arrangement, host files not requested.
- Evidence: `reviews/evidence/2026-12-20-tides-viewer-rc/live-verify-after-release.json`. The in-page copy of run 2's raw rows was lost when the tab navigated (Claude's slip); its summary and JSON hash are kept, and run 3 binds every row by hash.
- **The 212-path pins are now in force** (manifest `3be9fa9d…6b1a`, verifier `2538411e…2267`); rollback as §6 (Timeline pins at 210/210).

**HOLD** for GPT's post-release review. Then the Tides close-out: branch retirement under the recorded recovery checks (§8), records, Mac mirror and handover. No other work is started.

## 10. Post-release review and close-out (20 Dec 2026)
- **GPT post-release review: PASS, no rollback**, filed unchanged (`reviews/2026-12-20-tides-viewer-post-release-review-gpt.md`, `d363f298…9453`; zip `6e6b55e0…2a9c`, own manifest 24/24). GPT's fresh HTTPS audit 212/212, manifest OK; native Chrome smoke with the host on and with `?design=full`. Preservation limit carried: Claude's verifier runs kept summaries and report hashes, not the raw per-row arrays (run 3's inventory hash matches).
- `docs/BACKLOG.md` = GPT's 61,432 B master (`0515aae6…4626`), adopted unchanged; ME-014 records the full Tides deferral, all untested.
- **Branches retired** after recovery checks: the three Tides branches (inside main) and the five redundant older refs (each inside its kept descendant); 13 heads remain. Table and evidence: `reviews/2026-12-20-tides-viewer-closeout.md` §3, `reviews/evidence/2026-12-20-tides-closeout/`.
- **Closed:** the accepted Tides layout scope. Carried: F5/F6, F8, F9, F10, ME-014. In force: the 212-path pins. Rollback as §6. HOLD; no next task selected.
