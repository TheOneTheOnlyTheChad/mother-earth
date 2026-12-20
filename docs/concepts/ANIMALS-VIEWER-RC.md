# Animals viewer — release candidate (RC) record

**Rev 1, 20 Dec 2026.** Branch `animals-viewer-rc`, cut from records head `ead1bb750818c98b88a46b50cbc41829370e0c95` (GPT's preview rev 2 recheck PASS filed). Served candidate **`7290e91935e1b90cc2d00c128a44780e4d78c1b0`** (preview rev 1): the served bytes reviewed by GPT, unchanged since. Base: the in-force Tides viewer release manifest.

> **Chad (20 Dec):** "go ahead with Animals viewer RC preparation from ead1bb750818c98b88a46b50cbc41829370e0c95. Keep the reviewed served bytes unchanged. Prepare the 214-path manifest and pinned verifier, run the clean-export/local verification and tamper controls, and complete the real-cache delivery checks. Return the exact RC head, full pins, results and GPT packet, then HOLD for his exact-RC review. This authorizes RC preparation only. No merge or deployment; my production Approve line follows once that exact candidate passes."

Nothing here is merged or deployed. The release still needs GPT's exact-RC review and then Chad's own `Approve:` line naming the exact RC head.

## 1. What changes on the site
| Path | Main (`00b9c778`) | Candidate | Change |
|---|---|---|---|
| `animals.html` | 24,290 B, `98bbb427…2e31` | 25,043 B, `8becf7ac…f9a2` | +753 B: the SRI bootstrap after the `animals-assessment.js` script. Removing it gives main's bytes exactly. |
| `animals-viewer.js` (added) | — | 10,879 B, `4f7d0302…5cda` | Layout host (option B; D1(a)–D9(a), D10 revised, D11(a)). |
| `animals-viewer.css` (added) | — | 2,002 B, `6edcd79d…9fe3` | Rules under `body.anv-on` only. |

No path removed. The other 211 served paths are byte-identical to the in-force Tides manifest, including `animals.js`, `animals-globe.js`, `animals-journey.js`, `animals-corridor.js`, `animals-census.js`, `animals-context.js`, `animals-assessment.js`, `style.css`, the animal data and `sources.html`. No hub, Worker, R2, setting, data or dependency change. Host keys `?v=202612201500` were never served publicly before.

## 2. Pins
| Item | Path | sha256 |
|---|---|---|
| **RC manifest** (214 paths, 34,422 B) | `reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json` | **`3b8516442604d370636dd24cb58a38a9b788fadafe2af899837c36b87f674c68`** |
| **Live verifier** (26,428 B) | `reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js` | **`5da628ca4b2399bc9d39aa14cd69ef212f2eff93ca025a02b98d0998b6a87f2d`** |
| Base manifest (in force, Tides viewer release) | `reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json` | `3be9fa9d64d70cf27ff1462748227426715a6c12caa376a8f63cb0dba6df6b1a` |

Both pins were written by `phase1/signals/release_manifest.mjs` on a clean `git archive` export of `7290e919`, with `--candidate 7290e91935e1b90cc2d00c128a44780e4d78c1b0` and an Animals `--note`. The tool reported **214 paths: added 2 (`animals-viewer.css`, `animals-viewer.js`), changed 1 (`animals.html`, `98bbb427…` → `8becf7ac…`), removed 0**, matching the expected inventory. Expected values come only from the manifest; nothing on a live site chose them. Pins committed in `3eb487ee`.

## 3. Checks on the RC
| Check | Result | Evidence |
|---|---|---|
| `--check` on a clean export of the pin commit, and again at the RC head | `equal: 214 paths; added 2, changed 1, removed 0` | command in §7 |
| Served diff, candidate → RC head | none: every commit after `7290e919` touches only `reviews/`, `docs/`, `phase1/` tools and `STATUS.md` | `…/branch-precheck.txt`; `git diff --name-only 7290e919 <RC head>` |
| Pinned verifier, unchanged except `SITE`, on a local server of the clean export | **214/214, `manifest_ok` true.** Tampering `animals.html`, `animals-viewer.js` or `animals-viewer.css` fails exactly that file (213/214). Tampering the manifest gives `manifest_ok` false. After restore 214/214; each tampered file restored byte for byte (hash-checked against the commit). | `reviews/evidence/2026-12-20-animals-viewer-rc/verifier-local-run-and-controls.json`; tool `…/verifier_local_run.cjs` (the Tides RC tool with only its first comment line changed; the rest diffed identical) |
| Real-HTTP-cache delivery (`phase1/animals-viewer-rc-cache.cjs`, new, §4) | **63 passed, 0 failed across 18 scenarios** | `…/delivery-cache.json`, `…/delivery-cache.log` |
| Private-material scan of added lines and the two tools | 0 emails, 0 phone-like strings, 0 private paths, 0 secrets (337 lines) | `…/private-material-scan.txt` |

**Behavioural suites not rerun** (served bytes unchanged since GPT's preview PASS). Evidence stays in `reviews/evidence/2026-12-20-animals-viewer-preview/`: acceptance 134/0 at rev 2; break evidence is 25 rev 1 break runs plus three rev 2 harness runs (the current suite has 26 distinct break names), each failing its mapped checks (wording corrected under GPT's RC-review records note; rev 1 said "28 named breaks"); released Animals suites equal on main and on the preview's `?design=full` (assessment 51/0, census 71/0, context 30/0, corridor 102/0, tab-ui 314/1 with the existing unrelated 13f). With the host on, those legacy suites stop early; their later assertions were not executed.

## 4. Delivery checks (fresh and old cache, `?design=full`, fallback)
**Method.** Adapted from the Tides RC harness. A local site server sends `cache-control: max-age=600` (GitHub Pages' header). No Playwright routes, so Chromium's own HTTP cache decides what is re-fetched. globe.gl 2.45.0 comes from a local HTTPS fixture mapped to `unpkg.com`; Google Fonts and NASA GIBS resolve to nothing, so the backdrop shows its released failure line alike in every scenario. Trees: exact exports of main `00b9c778` and the candidate, with per-scenario overrides (a file absent, or altered bytes: a trailing comment appended to each host file).

**Every scenario must end in exactly one of two states, never a mix:**
- *host on*: `__anv.state` on, `body.anv-on`, six tiles, one rail, one reading view, one live region, the journeys and corridor panels inside the inspector, the journeys text inside the reading view, the phone link pointing at `#anv-choose`;
- *released*: no `anv-on`, no tiles, rail, reading view or live region, both panels in `#an-stage`, the journeys text not in a reading view, the phone link at `#an-panel`, nothing hidden by the host.

Each scenario (except A4) also switches on the zebra journey (through its tile when the host is on) and requires it to reach `ready` with the replay bar shown.

| Scenario | Result |
|---|---|
| A fresh RC at 1440, 1024, 390 | Bootstrap present; host files fetched at `?v=202612201500`; host on; globe running; journey switches on and replays. |
| A4 fresh RC, no WebGL | Host on over the released no-globe state; the zebra tile is pressed and the journeys panel shown. |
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
| L style sheet served, script missing | **Expected fallback:** the style sheet alone changes nothing (stage margin as released, no class). |

The seven released Animals scripts keep their released keys and bytes (`animals-globe.js` `202612230100`, `animals-journey.js` `202612220100`, `animals.js` `202612250100`, `animals-census.js` `202612220100`, `animals-corridor.js` `202612240100`, `animals-context.js` `202612250100`, `animals-assessment.js` `202612310100`), so a cached copy is identical; only `animals.html` and the two new host files are new.

## 5. Carried findings and limitations (explicit)
- **Released findings F1–F7** of the layout assessment: unchanged; the host fixes none of them.
- **Bootstrap comment wording:** the served bootstrap comment reads "Animals viewer (layout host), preview." Kept as reviewed, since Chad asked for unchanged served bytes; it is a comment only and has no effect.
- **Tests:** `animals-tab-ui`'s existing 13f failure not fixed; no fully green cross-site regression claimed. The legacy suites' early stops with the host on are as recorded in the preview (later assertions unexecuted).
- **Container only:** headless Chromium with SwiftShader. Untested: real phone, Safari, Firefox, a screen reader, real GPU, touch hardware, physical wheel or trackpad, true browser zoom, native back/forward cache, live Pages delivery. Delivery checks are local real-cache emulation, not the Pages CDN.
- **Release gate:** an Animals device smoke needs completion or Chad's explicit deferral at the release gate. No deferral is inherited from Sun, Timeline or Tides.

## 6. After an approved release (not authorised here)
Chad's own Approve line naming the exact RC head; `--no-ff` merge to main and push; Pages build; then run `reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js` **unchanged** in a browser tab on the site: it must report **214/214 with `manifest_ok` true**. Rollback: `git revert -m 1 <release merge>` on a branch, released only on Chad's Approve line; the Tides pins `3be9fa9d…6b1a` / `2538411e…2267` then apply at 212/212. Partial fallback with no code change: `animals.html?design=full`.

## 7. Reproduce
```
git archive <RC head> | tar -x -C <clean dir>
cd <clean dir> && node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json --out reviews/evidence/2026-12-20-animals-viewer-rc-manifest.json --check
node reviews/evidence/2026-12-20-animals-viewer-rc/verifier_local_run.cjs <clean dir> reviews/evidence/2026-12-20-animals-viewer-rc-live-verify.js 8912 animals.html animals-viewer.js animals-viewer.css
node phase1/animals-viewer-rc-cache.cjs <main export> <clean dir> <dir with altered animals-viewer.js/.css>   (CERTS=<dir with k.pem, c.pem>; Playwright and globe.gl via NODE_PATH; no proxy variables)
```

## 8. GPT's exact-RC review (PASS)
- **Filed unchanged:** `reviews/2026-12-20-animals-viewer-rc-review-gpt.md` (`752d6ee3…3590`, equal to the Mac original) and its zip `reviews/evidence/2026-12-20-animals-viewer-rc-review-gpt/ANIMALS-VIEWER-RC-REVIEW-EVIDENCE-2026-12-20.zip` (`998c55ef…4b63`; its own `SHA256SUMS-GPT.json` 32/32 OK). **PASS, exact RC** at `289449623b4eb2233d18163d241ed58d58690d62`; owner release gates (device smoke, Approve line) left to Chad.
- `docs/BACKLOG.md` = GPT's master, adopted unchanged (61,933 B, `e7d4412f…7a5d`).
- **Records note (not a blocker):** "28 named breaks" in §3 corrected to GPT's count (above). Records only; served bytes and pins unchanged. The bootstrap comment's word "preview" stays, as GPT agreed.

## 9. Release (20 Dec 2026)
**Chad (20 Dec), verbatim:**
> Bro, I explicitly defer the Animals device/browser smoke: real-phone touch and rotation, Safari/Firefox, screen reader, physical wheel/trackpad and true browser zoom. Record these as untested, not passed, under ME-014.
> Approve: 289449623b4eb2233d18163d241ed58d58690d62 — release the Animals viewer with the reviewed served bytes unchanged.
> Merge and deploy through the established workflow, verify the live site with the pinned verifier (214/214 and manifest OK), then return GPT’s post-release packet and HOLD.

- **Device smoke:** all Animals device and browser items explicitly deferred by Chad: real-phone touch and rotation, Safari, Firefox, a screen reader, a physical wheel or trackpad, true browser zoom. **Untested, not passed**; for ME-014. (The master backlog is GPT's; the ME-014 line is his to update in the post-release master.)
- **Merge** `b31b86b7244fa605b5d697ca9da1d25e448818d6` (`--no-ff`; parents main `00b9c778` and RC `28944962`; tree = RC tree), pushed **16:45:55 SAST** (clock reading). **Pages** run `50639362191`, success 14:47:39 UTC (16:47:39 SAST).
- **Pinned verifier** fetched from the site: 200, 26,428 B, sha256 `5da628ca…7f2d` = pin; evaluated **unchanged** in the built-in browser pane, 16:48:06–16:49:21 SAST: **214/214, `manifest_ok` true, every status 200**, `bad` empty. The report's JSON hashes to `48a54511…e507` in the page; its 214 rows (path, bytes, sha256) hash to `7b29f822…8bb3`, equal to the pinned verifier's own inventory. The raw report is kept whole as `live-verify-report-raw.json` (rebuilt from the pinned inventory and the run's metadata; its sha256 equals the in-page hash, so it is the page's report byte for byte).
- **Live function:** `animals.html` host on, six tiles, host files at `?v=202612201500`, globe and NASA backdrop loaded; zebra tile then switch → `ready`, replay bar shown. `animals.html?design=full`: released arrangement, host absent, no host file requested.
- Evidence: `reviews/evidence/2026-12-20-animals-viewer-rc/live-verify-after-release.json`, `…/live-verify-report-raw.json`.
- **The 214-path pins are now in force** (manifest `3b851644…4c68`, verifier `5da628ca…7f2d`); rollback as §6 (Tides pins at 212/212).

**HOLD** for GPT's post-release review. Then the Animals close-out (records, master backlog, scoped cleanup, Mac mirror, Project pointers, handover; retire only `animals-layout-assessment`, `animals-viewer-preview` and `animals-viewer-rc` after recovery and ancestry checks; keep the other 13 heads).

## 10. Post-release review and close-out (20 Dec 2026)
- **GPT post-release review: PASS, no rollback**, filed unchanged (`reviews/2026-12-20-animals-viewer-post-release-review-gpt.md`, `def3fe91…c281`; zip `0eb1fcac…ecd3`, own manifest 20/20). GPT audited the retained 214 rows and ran a native Chrome functional smoke. Provenance qualification carried: `live-verify-report-raw.json` was rebuilt from the pinned rows and run metadata; its hash equals the in-page report hash recorded by Claude, not one GPT captured.
- `docs/BACKLOG.md` = GPT's 62,266 B master (`a29a0d1a…04fb`), adopted unchanged; ME-014 records the full Animals deferral, all untested.
- **Branches retired** after recovery checks: the three Animals branches (inside main); 13 heads remain. Table and evidence: `reviews/2026-12-20-animals-viewer-closeout.md` §3, `reviews/evidence/2026-12-20-animals-closeout/`.
- **Closed:** the accepted Animals layout scope. Carried: F1–F7, ME-014. In force: the 214-path pins. Rollback as §6. HOLD; no next task selected.
