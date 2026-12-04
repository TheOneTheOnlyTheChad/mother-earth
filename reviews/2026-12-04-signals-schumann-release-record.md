# SIGNALS section 8 (Schumann resonances): release record

4 Dec 2026 · Claude · **live**. Times are UTC clock readings or labelled commit times (SAST = UTC + 2).

## 1. Approval

Chad, verbatim: "Approve: release SIGNALS section 8 (Schumann resonances) from signals-schumann-rc at 74efdd7502ec9aae98794dc3e2069c5c87e46d73 — payload 8898ac5, 139-path manifest e94e0791…70b3, pinned verifier f52d15db…8929. Merge to main without force-push, deploy via Pages, run the pinned verifier unchanged and require manifest_ok true and 139/139, inspect the live section and save the evidence." **Used up by this release.**

## 2. Identity

| Role | Commit |
|---|---|
| GPT-passed payload (preview) | `8898ac53ca29aac1c584fb2c1070eaec5169b344` |
| GPT-passed RC | `ea09be37fe69d68c38daa499f66b0bb21369023d` |
| Chad-approved head (records-only) | `74efdd7502ec9aae98794dc3e2069c5c87e46d73` |
| Release merge (deployed) | `20cefc9368b7b69907da9d96a65d559e468345d7`, `--no-ff`, parents `03b8e64` (main, confirmed by `ls-remote` just before) and `74efdd7`; commit time 08:47:05 UTC; pushed 08:47:17 UTC (clock), no force |

- Merge tree `80a48213a5df791eea5731da89dab643327eac75` = the approved head's tree (checked before the push).
- All 139 manifest paths at the merge are byte-identical to the payload `8898ac5` and to the manifest (checked before the push).
- GitHub Pages "pages build and deployment" run #1299 for `20cefc9`: **success**, created 08:47:18, completed 08:48:38 UTC (GitHub API read in the browser pane).
- Page only. **Hub untouched** (no Cloudflare action).

## 3. Live served-file check

- Verifier fetched from the live site and sha-checked in the page: 18,032 B, sha256 `f52d15db8a710c6e0f64787b05ed4809cb92e1be67124aa96cf8e7b4dba08929` (= pinned).
- Run **unchanged**, detached, from the live manifest URL (no CSP): **08:49:13.403–08:50:05.804 UTC: `manifest_ok` true (manifest sha256 `e94e0791…70b3`), checked 139, ok 139, bad none.**
- Report `reviews/evidence/2026-12-04-signals-schumann-live-verify-report.json`, 29,323 B, sha256 `9053246e670678bde18221ae05a3be48aed7ea9eea80485b5b63ecb696438187`: **rebuilt from the manifest and the run's scalars, then verified byte-identical** (length and SHA-256) to the pane's own `JSON.stringify(report, null, 2)`; every result had status 200 and ok true. Not a direct browser export, not an unverified reconstruction.

## 4. Live functional inspection (`reviews/evidence/2026-12-04-signals-schumann-release/live-inspection.json`)

08:51:08–08:51:31 UTC, browser pane: catalogue entry 8 live; **nothing fetched before Open**; on Open exactly the module (13,195 B decoded, 5,898 B transferred) and the data file (9,655 B decoded, 2,863 B transferred); state ready; each mode 3 line pieces and 525 points; default readout "10 Feb 2023, 00:00 UT … Mode 1: 7.967 Hz; Mode 2: 14.24 Hz; Mode 3: 19.65 Hz."; 19 Feb 18:30 reads "no value in the source" for all three modes; 19 Feb 19:30 (valued, between the gaps) reads 7.744 / 13.95 / 19.62 Hz; static table as built; no audio or video element; **synthetic** `pagehide` released the panel (idle, view empty, Open label back) and reopening worked; Sources `#signals-schumann` live with its index link and data hash line. No screenshot file saved this release (the cloud workspace cannot reach github.io).

## 5. Attribution and reviews

- **Claude** sha-checked the live verifier, ran it unchanged (manifest_ok true, 139/139) and inspected the section live.
- **GPT** reviewed the assessment (rev 1 REVISE, rev 2 PASS, rev 2.1 tidy), the preview (PASS for RC preparation) and the RC (PASS for `ea09be3`), reproduced the manifest and verifier, and compared all 1,584 values/nulls with the sources. GPT's headless suite rerun was not possible; 98/98 and the break/shared-suite results are Claude's evidence.
- **GPT independent live functional smoke (close-out, corrected from "GPT has not inspected section 8 live"):** PASS, no rollback recommended, **08:56:05.304–08:56:34.220 UTC** in GPT's in-app browser on the live page: unloaded before Open (DOM observation, not a request count), three panels with 3 pieces and 525 points per mode, default readout 7.967 / 14.24 / 19.65 Hz, 19 Feb 18:30 "no value in the source", 19:30 7.744 / 13.95 / 19.62 Hz, static table, no audio/video, Sources link live with the data-hash line, Back navigation then Open again (not a real bfcache restore). GPT also checked Claude's saved report bytes and identities against the frozen manifest; it did not repeat the 139-path sweep or witness the export comparison. Filed unchanged: `reviews/2026-12-04-signals-schumann-live-smoke-gpt.md` (sha256 `cb397231826e8abaf24e2dd93b52b04d81a9bdefcdb9180952ec2c84145da788`), zip `reviews/evidence/2026-12-04-signals-schumann-live-smoke-gpt/SIGNALS-SCHUMANN-LIVE-SMOKE-EVIDENCE-2026-12-04.zip` (`66e86d3a67c3a670c8ddc551f19cd233d6038dc78cb4aa2d9b40ce343013a1a7`), both equal to the Mac copies; zip 4/4 members equal to its MANIFEST.
- Reviews filed unchanged: `reviews/2026-12-04-signals-section8-assessment-review-gpt.md`, `…-section8-assessment-rev2-recheck-gpt.md`, `…-signals-schumann-ui-preview-review-gpt.md`, `…-signals-schumann-release-rc-review-gpt.md` (with evidence zips).

## 6. Rollback

`git revert -m 1 20cefc9`, on Chad's authority, reviewed against later main; then verify against the section 2 manifest (136 paths, `3825ca5f…7bc2`) with its verifier `…-spectral-rc-live-verify.js` (`3b1b2932…504d`).

## 7. Carried (not resolved)

- Real phones, Safari or a second engine, screen readers, real bfcache (synthetic `pagehide` only, here and in the suite), slow real networks, hardware.
- 390 px x-axis caption clipping (GPT, nonblocking; later polish with its own review).
- `signals-animals-ui` 19b historical whole-page growth gate (+8,580 B): kept, not raised; no Animals cleanup or pin extension.
- Source qualifications (REGISTER): averaging-interval position undocumented; amplitude calibration undocumented (not shown); no per-value quality flags; one station.
- Close-out: done 4 Dec 2026 on Chad's word (§8).

## 8. Close-out (4 Dec 2026)

- Identity: payload `8898ac5` → GPT RC `ea09be3` → approved `74efdd7` → merge `20cefc9` (tree `80a48213…` = approved head's) → records `3717194`; all 139 served paths identical across them (checked at each step; GPT confirmed at `3717194`). Served payload unchanged since; no fresh full sweep was needed for handover (GPT agreed).
- Hub 0.6.25 untouched (Claude's read 08:53:01 UTC).
- Branches `signals-schumann-ui` (`8898ac5`) and `signals-schumann-rc` (`74efdd7`) deleted on GitHub (branches page) and locally after ancestry checks on full history (0 commits ahead of main).
- Mac cleanup, Project and container: see the handover `reviews/2026-12-04-signals-handover-after-section8.md` §9 and STATUS.
- Next (GPT, on Chad's go only): section 7, Infrasound (handover §10).
