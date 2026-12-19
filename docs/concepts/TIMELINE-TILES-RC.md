# Timeline tiles and one central viewer: release candidate record

19 Dec 2026 · Claude. Backlog **ME-045** (Chad's D1–D10, caps unchanged). The RC branch is `timeline-tiles-rc`, cut from `timeline-tiles-preview` at `b2ed7442b2ef8707aeee91b342a06dcad0bb3816`. GPT's rev 2 recheck passed that commit for RC preparation (`reviews/2026-12-19-timeline-tiles-preview-rev2-recheck-gpt.md`, filed unchanged with its evidence zip). After that commit this branch carries **records only**: the served bytes are those of `b2ed7442`. **Released 19 Dec 2026** on Chad's Approve line naming this RC head (§9); GPT post-release PASS; **closed 19 Dec** (§10).

## 0. Authority
**Chad (19 Dec), verbatim:**
> GPT's rev 2 recheck is PASS at `b2ed7442b2ef8707aeee91b342a06dcad0bb3816`.
> File his recheck and evidence unchanged, then prepare the RC with its manifest, verifier and clean-export check. Complete fresh/old-cache delivery checks, including `?design=full`, and return the exact RC head for GPT's review.
> Adopt GPT's latest master backlog, 59,542 B, preserving ME-010/SPEC-013, SPEC-014 and SPEC-015. Your preview copy predates the latter two. ME-045 is updated to PASS for RC preparation.
> Keep the existing test failures and device/browser limitations explicit. No merge or deployment before RC review and my exact-candidate Approve line.

**Filed unchanged:**
- **The recheck:** `reviews/2026-12-19-timeline-tiles-preview-rev2-recheck-gpt.md`, sha256 `1935b20a…c62c`, 8,178 B.
- **Its evidence zip:** `reviews/evidence/2026-12-19-timeline-tiles-preview-rev2-recheck-gpt/TIMELINE-TILES-PREVIEW-REV2-RECHECK-EVIDENCE-2026-12-19.zip`, sha256 `b036dee4…2f0c`, 7,399,897 B. Its own `SHA256SUMS-GPT.json` verifies 71/71.
- Both files are byte-equal to the Mac originals.

**Backlog:** `docs/BACKLOG.md` is GPT's latest master, adopted unchanged: 59,542 B, sha256 `3e77afbd…bd41`. It is byte-equal to the copy inside his zip. It carries ME-010, SPEC-013, SPEC-014 and SPEC-015. ME-045 already reads PASS for RC preparation, so no row was edited.

## 1. What changes on the site

| Path | Main (in-force manifest `e7c2547e…`) | Candidate | Change |
|---|---|---|---|
| `timeline.html` | 73,914 B | 74,923 B | +1,009 B outside the generated region. It adds the SRI bootstrap for the host; the generated region changes only `data-build`. |
| `timeline.js` | 76,861 B | 78,004 B | +1,143 B: optional `ME_TL` hooks, the R1 fallback order and `MeTimeline.reapply`. `BUILD` is 202612192100. |
| `timeline-tiles.js` (added) | — | 11,671 B | Viewer host: four tiles, inline entries at 721–1199 px, ordered teardown. |
| `timeline-tiles.css` (added) | — | 3,161 B | Rules scoped to `body.tv-on`. |

No path is removed. The other 206 served paths are byte-identical to the in-force manifest, including `style.css` and the R4 catalogue `tl-2026-11-R4.json` (sha256 `74b1f8b1…00ca`). No hub, Worker, R2 or setting change.

## 2. Pins

| Item | Path | sha256 |
|---|---|---|
| RC manifest (210 paths, 34,349 B) | `reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json` | `670a11eaf2b1837cebc6dcaf5d4ea42ab567c357b04941320d5d1243a5589c11` |
| Live verifier (26,053 B) | `reviews/evidence/2026-12-19-timeline-tiles-rc-live-verify.js` | `9239ce6ba704af570db7c35daaffa76d22ce7271bd5eb02e2c493e8241a0f711` |
| Base manifest (in force, Sun pause release) | `reviews/evidence/2026-12-19-sun-pause-rc-manifest.json` | `e7c2547e8b5376ad3e717ca13a7b56227451a7bc6002d5b0cfcd8ab202682927` |

Both pins were written by `phase1/signals/release_manifest.mjs` on a clean export of `b2ed7442`, with `--candidate b2ed7442b2ef8707aeee91b342a06dcad0bb3816`. The tool reported 210 paths: added 2, changed 2, removed 0. Expected values come only from the manifest; nothing on the live site chose them. This matches GPT's expected inventory of 210.

## 3. Checks on the RC

| Check | Result | Evidence |
|---|---|---|
| `--check` on a clean export of the RC branch (records commit `24916774`, and again at the final head) | `equal: 210 paths; added 2, changed 2, removed 0` | Command in §6. |
| Pinned verifier, unchanged except `SITE`, on a local server of the export | 210/210 with the manifest OK. Tampering one changed or added file (`timeline.html`, `timeline.js`, `timeline-tiles.js` or `timeline-tiles.css`) fails exactly that file. Tampering the manifest gives `manifest_ok` false. After restore, 210/210. | `reviews/evidence/2026-12-19-timeline-tiles-rc/verifier-local-run-and-controls.json`. The tool is `…/verifier_local_run.cjs`: the Sun pause RC tool with only its first line changed. |
| Real-HTTP-cache delivery (`phase1/timeline-tiles-rc-cache.cjs`, new, §4) | **67 passed, 0 failed** across 18 scenarios | `…/delivery-cache.json`, `…/logs/delivery-cache.log` |
| Private-material scan, added lines vs main | No emails, phone-like strings, private paths or secrets | `…/private-material-scan.txt` |

**Behavioural suites were not rerun:** the served bytes are those GPT rechecked at `b2ed7442`. That evidence is in `reviews/evidence/2026-12-19-timeline-tiles-preview-r2/`:
- focused suite 317/0;
- 15 deliberate breaks, each failing named assertions;
- negative control on main: host 0/117, released 199/0;
- released Timeline suites with the host off and on.

## 4. Delivery checks (fresh and old cache, `?design=full`, mismatches)

**Method:**
- A local site server sends `cache-control: max-age=600` (GitHub Pages' header). No Playwright routes are used, because routing disables the browser cache, so Chromium's own HTTP cache decides what is re-fetched.
- The hub catalogue comes from a local HTTPS fixture serving the committed R4 bytes.
- The trees are exact exports: main `d0185dfa`, the rev 1 private preview `1ee7d2aa`, and this RC. The mismatch cases swap single files between exports.
- **Signals checked:**
  - New module executing: `MeTimeline.reapply` is present and `data-build` is 202612192100. Main has neither.
  - Host on: `body.tv-on`, viewer started, hooks installed.
  - Fail-closed: `__tvDead` set, no `tv-on`, no hooks, no host DOM.
- Every scenario also opens and closes an entry (the end-Cretaceous mark) and checks its mode and that focus returns.

| Scenario | Result |
|---|---|
| A fresh RC at 1440, 1024 and 390 | New module running. Host on. Host files fetched at the page's keys. The entry shows as panel, inline and sheet respectively. |
| B main cached, reload | Page revalidated, new `timeline.js` key fetched, new module running, host on, panel. |
| C main cached, navigation to a new page URL | New module running, host on. |
| D, D2 fresh `?design=full` at 1440 and 1024 | Released page: host files never requested, no viewer. New module running. Released panel at both widths, so 1024 is the panel, not inline. |
| E `?design=full` with main cached; E2 with the RC host cached | Released page, no host code runs, new module running, panel. |
| F main page still cached, same URL within max-age | Nothing re-fetched: the visitor keeps exact main, whole, until revalidation. This is expected and is the same as for every previous release. |
| N negative control: main's page (old key) while the site serves new bytes | The cached released `timeline.js` is reused and the new module does not run. This shows the `?v=` change is what delivers the new module. |
| G new page with the old module at the new key | Host retires ("page structure": no `MeTimeline`). The released mismatch guard turns the axis off with reason "build", as in `timeline-mixed-assets` "new page + OLD script". All four lists are shown, and the entry opens and closes from the Dated list. |
| I, I2 host files missing (1440, 390) | Fail-closed on "style sheet". Released panel and sheet work. |
| J host script bytes differ (SRI) | Fail-closed on "script". Released page works. |
| K host style sheet bytes differ (SRI) | Fail-closed on "style sheet". The host script is never requested. |
| H, H2 rev 1 private preview cached, then the RC (reload, and a new page URL) | New `timeline.js` key fetched, new module running. The host files are **not re-fetched**: the keys `?v=202612191700` are unchanged since rev 1 and within max-age. The cached rev 1 bytes fail the RC page's SRI, so the host **fails closed** to the released page and entries work. |

**Attribution of H (GPT's note).** The rev 1 preview was never deployed: it existed only on the branch and in local test contexts. No public visitor can have its host files cached, so H describes a tester's or reviewer's browser, not a released transition. Its outcome is fail-closed (the released page), never a mixed host. Even so, the RC keeps the host keys of rev 1. If Chad prefers, the keys could be bumped to the build id before release; that would be a served change to `timeline.html` (same length) and would need a new manifest, verifier and recheck. **It is not made here.**

## 5. Test failures and limitations kept explicit
- **Released Timeline suites have failures carried on main**, unchanged in name by this candidate, with the host off and on:
  - timeline-ui: 1 (request check);
  - timeline-travel-ui: 1 (390 with WCAG text spacing);
  - timeline-mixed-assets: 11 (7 passed);
  - timeline-finds-ui: 3 (main shows 4, including the build-key artefact).
  - With the host on, timeline-ui also fails the 6 old side-panel layout checks at 721–1100 px. Accepted D3(d) supersedes them: those widths now show entries inline.
  - **No fully green released regression is claimed.**
- **Container only:** headless Chromium. Untested here: a real phone, Safari, a screen reader, a physical wheel, true browser zoom and a live Pages check. These are the ME-014-pattern limitations, as in the preview record. Sun's device deferral does not cover Timeline: any deferral is Chad's decision at the release or close-out gate.
- **Fonts:** intended fonts came from `@fontsource`, not Google's stylesheet. The delivery checks resolve Google Fonts to nothing, so fallback fonts are used.
- **Layout evidence:** the screenshots and positions in `TIMELINE-TILES-PREVIEW.md` §§1–7 are rev 1 evidence. Rev 2 changed only the navigation-link height, which was measured separately (44 px at 12 widths).
- **Explorer position:** the explorer starts 29–80 px lower than on the released page (F1), an accepted qualification. D9(b) keeps the released phone toolbar; the phone first-screen issue is unresolved.
- **Teardown:** the MutationObserver and focusout listener are retired. This is not a leak-free or performance certification.
- **Delivery checks** are local real-cache emulation with `max-age=600`, not GitHub Pages' CDN.

## 6. Reproduce
```
git archive <RC head> | tar -x -C <clean dir>
cd <clean dir> && node phase1/signals/release_manifest.mjs --base reviews/evidence/2026-12-19-sun-pause-rc-manifest.json --out reviews/evidence/2026-12-19-timeline-tiles-rc-manifest.json --check
node reviews/evidence/2026-12-19-timeline-tiles-rc/verifier_local_run.cjs <clean dir> reviews/evidence/2026-12-19-timeline-tiles-rc-live-verify.js 8911 timeline.html timeline.js timeline-tiles.js timeline-tiles.css
node phase1/timeline-tiles-rc-cache.cjs <main export> <1ee7d2aa export> <clean dir>      (CERTS=<dir with k.pem, c.pem>; Playwright via NODE_PATH; no proxy variables)
```
After an approved release, run `reviews/evidence/2026-12-19-timeline-tiles-rc-live-verify.js` unchanged in a browser tab on the site. It must report 210/210 with `manifest_ok` true.

## 7. Rollback
On a branch, run `git revert -m 1 <release merge commit>`, released only on Chad's Approve line. The Sun pause pins `e7c2547e…2927` and `b1f62851…fd4a` then apply, at 208/208. The two host files would then no longer be served. A visitor holding a cached new page within max-age would request them, get a 404 and fail closed to the released page (scenario I).

## 8. Next
GPT reviews this exact RC head. Then Chad's own Approve line naming that head, merge to main, the Pages build, and the pinned verifier run on the live site. No merge or deployment before then.

## 9. Approval, device deferral and release

**GPT's exact-RC review (PASS on technical RC checks at `e486786b…`)** is filed unchanged:
- **The review:** `reviews/2026-12-19-timeline-tiles-rc-review-gpt.md`, sha256 `250c68e6…d1b5`, 8,999 B.
- **Its evidence zip:** `reviews/evidence/2026-12-19-timeline-tiles-rc-review-gpt/TIMELINE-TILES-RC-REVIEW-EVIDENCE-2026-12-19.zip`, sha256 `632dc149…55c5`, 8,146,213 B. Its own `SHA256SUMS-GPT.json` verifies 29/29.
- Both files are byte-equal to the Mac originals.

**Backlog:** `docs/BACKLOG.md` is GPT's latest master (59,614 B, sha256 `e227b988…805a`, equal to the copy in his zip), with only the ME-045 row then updated for the release. ME-010/SPEC-013/014/015 and ME-020 are preserved. GPT's synchronization note at the top of the register is left as he wrote it, before the release.

**Chad (19 Dec), verbatim:**
> Claude — GPT's exact-RC review is PASS.
>
> I explicitly defer Timeline's device smoke: Safari, real-phone touch/rotation, VoiceOver/screen reader, physical wheel and true browser zoom. Record these as untested, preserving the existing limitations. This is a Timeline-specific decision.
>
> Approve: merge timeline-tiles-rc at e486786b18cfa8750bf3491bd443212ae7e0cf89 into main and deploy that exact Timeline release candidate through GitHub Pages.
>
> Preserve the approved served bytes. File GPT's review and evidence unchanged, and record my approval and device deferral in records-only commits. Update ME-045 in the same backlog, preserving ME-010/SPEC-013/014/015.
>
> After Pages succeeds, run the pinned live verifier unchanged. Require 210/210 with manifest_ok: true, confirm the merged served files match the approved candidate, and record the merge, build and verification times.
>
> Return the release evidence for GPT's bounded post-release review before close-out. Select no next task

**Device smoke: deferred by Chad, Timeline-specific, untested.** The following are **untested** for this release and are not marked passed:
- Safari;
- real-phone touch and rotation;
- VoiceOver or another screen reader;
- a physical wheel;
- true browser zoom.

The limitations in §5 stand unchanged.

**Release (times SAST, 19 Dec 2026):**

| Step | Result |
|---|---|
| Merge | `git merge --no-ff e486786b…` onto main `d0185dfa`, giving merge commit **`e18856ac96fa91bf18ac99cef5c66f45e703b070`**. The merge tree equals the RC tree exactly (`git diff e486786b e18856ac` is empty). Pushed **17:23:38**; `ls-remote` main = `e18856ac`. |
| Pages | Run 50504514605 on `e18856ac`, **success**: build 17:23:48–17:24:43, deploy 17:24:49–17:25:04, run completed 17:25:05. |
| Pinned verifier | Fetched from the site: 200, 26,053 B, sha256 `9239ce6b…f711` = pin. Run **unchanged** in the browser pane on the live site, **17:25:24–17:26:33**: **210/210, `manifest_ok` true**, nothing bad, every status 200. |
| Served files = approved candidate | The live paths/bytes/sha256 digest of all 210 results equals that of the manifest (`9db750b8…bfce`). The live `timeline.html`, `timeline.js`, `timeline-tiles.css` and `timeline-tiles.js` hashes equal the `e486786b` blobs. |
| Live page | One load of `timeline.html` in the browser pane (592 px wide): new module (`data-build` 202612192100), host on, four tiles, axis on, catalogue R4 requested. This was desktop Chromium only, not a device check. |

Evidence: `reviews/evidence/2026-12-19-timeline-tiles-rc/live-verify-after-release.json`.

**After the records commit** `2bdafa78` was deployed (Pages run 50504955266, success at 17:29:36), `--check` on its clean export was still equal at 210. The pinned verifier was run again unchanged, 17:30:30–17:31:39: **210/210, `manifest_ok` true**, with the same digest (`…/live-verify-after-records.json`). The Actions API lists that run's head as `e18856ac`, but the site was then serving the new records files.

**Rollback:** see §7, with merge commit `e18856ac`.

**Next (at release):** GPT's bounded post-release review of this evidence, then close-out. No next task is selected.

## 10. Close-out (19 Dec 2026)
GPT's bounded post-release review is **PASS**, with no rollback recommended. It was filed unchanged: `reviews/2026-12-19-timeline-tiles-post-release-review-gpt.md` (`686028b7…0bd4`) and its zip (`ff3b72e5…9263`, 28/28 OK). The review found:
- a fresh independent live HTTP audit, 210/210 (18:21:59–18:26:32 SAST);
- a bounded desktop Chrome functional smoke.

ME-045 is closed. Device smoke stays deferred and untested under ME-014, and the limitations in §5 and the Actions-head discrepancy in §9 stand. The three Timeline branches were retired after recovery checks (ancestors of main, 0 commits outside). Close-out record: `reviews/2026-12-19-timeline-tiles-closeout.md`. HOLD, no next task selected.
