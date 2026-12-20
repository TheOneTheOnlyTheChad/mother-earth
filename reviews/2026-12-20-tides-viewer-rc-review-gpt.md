# Mother Earth — Tides viewer exact-RC review and branch audit

20 December 2026 · GPT independent reviewer

**PASS for the release gate** at exact RC `b19274751ea433fe70cd3ed735ac407d76ab3d95` on `tides-viewer-rc`. Served candidate: `2aa38ad9b6a636954595bec79a77d538f7115a78`, unchanged since the preview PASS. Main remains `d8f0b4d8bad5ee79fb97c6cd4b19e38b217c4f18`.

No code revision is requested. One minor records correction, N1, is below. Production still needs Chad's device-smoke completion or explicit Tides deferral and his own exact-candidate Approve line. No merge, deployment or branch deletion was performed by GPT.

## Exact candidate and pins

| Item | Verified value |
|---|---|
| Manifest | `reviews/evidence/2026-12-20-tides-viewer-rc-manifest.json` — 212 paths, 34,117 B |
| Manifest SHA-256 | `3be9fa9d64d70cf27ff1462748227426715a6c12caa376a8f63cb0dba6df6b1a` |
| Verifier | `reviews/evidence/2026-12-20-tides-viewer-rc-live-verify.js` — 26,234 B |
| Verifier SHA-256 | `2538411e7940ed9184074e4666d30652ec9d3975efc89596a6309d9f46d22267` |
| Base manifest | Timeline's `670a11eaf2b1837cebc6dcaf5d4ea42ab567c357b04941320d5d1243a5589c11` — 210 paths, still in force |
| Served changes | Added `tides-viewer.css`, `tides-viewer.js`; changed `tides.html`; removed none |

Fresh remote refs confirm the candidate and main. All 16 packet hashes match; the 14 committed payloads match exact-head Git blobs. README and CHANGED-SINCE-PREVIEW are correctly identified as metadata. The changed-path list equals the actual preview→RC diff, which is confined to records/tools/STATUS.

GPT checked every manifest path's bytes and SHA-256 against the RC's Git content and confirmed every served blob equals the reviewed preview. The verifier's embedded inventory equals all 212 manifest rows, with the correct manifest hash and served-candidate identity. The earlier preview review and evidence zip are filed unchanged; its own 52 hashes match. Candidate backlog is the preceding 60,751 B master.

## Independent execution and supplied delivery evidence

On a pristine exact-RC archive export, GPT reran the manifest tool and Tides generated-page check:

- `equal: 212 paths; added 2, changed 1, removed 0`
- `tides: cross-section and 3 image records agree`

GPT then executed the exact pinned verifier source unchanged in Node's VM, with fetch supplied by a memory-backed fixture of the export. Normal and restored runs return 212/212 and manifest_ok true. Appending one byte to each changed/new file in the fixture fails exactly that file (211/212). Altering the manifest fixture gives manifest_ok false while the served files remain 212/212. All six cases pass, with 213 requested paths per run (manifest plus 212 files). These are functional verifier checks, not a browser, HTTP-cache, CDN or live-site run.

Claude's supplied local browser verifier/tamper results match those outcomes. GPT also reviewed the cache harness and raw cache results: Chromium's cache is used without Playwright routing, the local server sends max-age=600, and the raw results contain 63 passing assertions with no failures. Every recorded state is exactly host-on or exactly released. Coverage includes fresh visits, old-page reload/new-URL navigation, the still-cached old page staying whole, no-3-D startup, `?design=full`, rollback shape, missing assets and integrity-rejected assets. The request/state evidence supports the described delivery behavior.

**N1 — minor record correction:** there are **18 scenario objects**, not 19. The 63/0 assertion count is correct. Correct the scenario count when filing this review; do not rerun the suite solely for this typo. If that filing creates a new RC records head, report it and confirm the served blobs/pins remain identical before Chad names the production candidate. This finding does not require new served bytes or pins.

The cache executions are Claude's supplied container evidence, reviewed by GPT rather than independently rerun. Local cache emulation does not prove live Pages delivery. Preview behavioral evidence is reused with attribution because the served bytes are unchanged: focused 144/0, UI 60/0, model 42/0. No broad suite or device pass is newly claimed.

## Carried scope and release gate

F5/F6 cross-section label defects, F8 resize camera re-fit, F9 no-3-D Camera visibility/focus and F10 first-paint removal of the SVG title remain explicit and unchanged. Chad's recorded RC-preparation instruction carries F10 and excludes an accessibility/model fix from this change.

Real phone, Safari, screen reader, physical wheel/trackpad and true zoom remain untested. Sun/Timeline deferrals do not automatically apply to Tides. Chad must complete or explicitly defer the Tides smoke before release. Then his own exact-candidate Approve line is required. After an approved deployment, run the pinned live verifier unchanged, require 212/212 with manifest_ok true, and return the release evidence for GPT's post-release review. Close out only after that review and the recorded dispositions.

## Branch audit: why 21 remain

Fresh `ls-remote --heads` lists **21 heads: main + three current Tides branches + 17 older retained branches**. Cleanup has happened: the Timeline assessment/preview/RC, Sun pause/viewer branches and Sun completion assessment are absent. The older retained branches were deliberately excluded from those cleanups because they hold paused/unreleased work or require a separate custody decision.

| Group | Count | Present purpose |
|---|---:|---|
| main | 1 | Production history |
| Tides assessment, preview, RC | 3 | Current delivery; assessment is an ancestor of preview, which is an ancestor of RC |
| Unified Workspace | 6 | Paused proposal and several distinct proof/draft endpoints |
| SIGNALS C1 | 2 | Blocked assessment/private-build history |
| SIGNALS C13 | 2 | Retained original branch history after the released work was rebuilt elsewhere |
| Other parked/unreleased work | 7 | Animals prep; Cape Town public proposal/private station RC; Earth-from-Space fixtures and tab RC; Sun B prototype; widths preview |

The three Tides branches can be retired at feature/thread close-out after the approved RC is merged and ancestry/recovery is rechecked. That returns 21→18, including main. Keeping all 18 names indefinitely is unnecessary, however: five older branch tips are wholly reachable from other retained heads.

| Candidate redundant ref | Commits outside main | Retained descendant proving recovery |
|---|---:|---|
| `signals-c1-assessment` `c20defa8` | 7 | `signals-c1-build` `b1201089` |
| `signals-c13-assessment` `45bc9f0a` | 3 | `signals-c13-ui` `4ede7af4` |
| `unified-workspace-proposal` `b0b73a45` | 3 | `uw-stage2a-proof` `8108fe39`, also both Earth endpoints |
| `uw-stage2b-moon` `739f456c` | 21 | `uw-stage2d-earth` `38a7abeb`, also the Earth draft |
| `uw-stage2c-animals` `6db20a99` | 28 | `uw-stage2d-earth` `38a7abeb`, also the Earth draft |

The numbers above are commits outside main, **not work lost by removing those refs**: each full tip is an ancestor of its named retained descendant. Their original commits and exact SHA identities stay reachable there. Record exact old/kept SHAs and demonstrate recovery with `git show`/ancestry before any retirement, on Chad's explicit instruction. Existing keep decisions are not silently overridden by this audit. Retiring these five after the three Tides refs would leave **13 heads including main**.

Preserve the distinct endpoints: `uw-stage2a-proof`, `uw-stage2d-earth` and `uw-stage2d-earth-draft`; neither Earth endpoint contains the other. Keep `signals-c1-build`, `signals-c13-ui`, the seven other parked/unreleased branches and main. The C13 UI history may be an additional archive candidate because its feature shipped, but it is not an ancestor of main and has no current descendant; no deletion recommendation without a verified archive/recovery decision is made here. Earth-from-Space remains unreleased; do not confuse it with a redundant shipped-feature branch.

The companion branch-audit.json records all 20 non-main tips, exact SHAs, outside-main counts and ancestor relationships. No remote ref was changed. This is a bounded audit, not authority to resume any paused feature or start another implementation stream.

## Records

The same master backlog records this RC PASS, N1, the device/production gate and branch audit; all 45 ME rows and all specification sections remain unchanged. Claude should file this review/evidence unchanged and adopt that master. The companion zip contains the hash-bound RC packet, independent checks/results, branch audit and master reconciliation. GPT did not edit the implementation mirror.
