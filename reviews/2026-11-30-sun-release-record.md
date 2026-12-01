# Sun reference globe and Parker measurements: release record

30 Nov 2026 · Claude · records only. Times are UTC clock readings or labelled commit times. SAST = UTC + 2.

The first Sun release is accepted, live and verified. **The overall Sun close-out is held** (Chad, 30 Nov): three optional additions are being assessed first, under `docs/concepts/SUN-OPTIONAL-ADDITIONS-ASSESSMENT-BRIEF-2026-11-30.md` and GPT's next-thread handover (`reviews/2026-11-30-sun-additions-next-thread-handover-gpt.md`).

## 1. Identities (they match)

| | Commit |
|---|---|
| Reviewed (GPT release review PASS, `reviews/2026-11-30-sun-ref-ui-release-rc-gpt-review.md`) | `9dac16c653d23c032f1cc79d5ea447c4867538b4` |
| Approved (Chad's own line, quoted in §2) | `9dac16c653d23c032f1cc79d5ea447c4867538b4` |
| Merged | `6e2e41abe0940d710c83548dfc369b766fb33086`: `--no-ff`, parents `a7bb315` + `9dac16c`; **its tree equals the candidate's tree**. Pushed 15:57:42 UTC |
| Deployed (GitHub Pages from `main`) | merge `6e2e41a`. Later commits on main are records only: `729fb2c`, `33a703f`, `f05092d`, and this close-out commit. **No page file changed after the merge.** The settled check below matches the reviewed manifest |
| Main before | `a7bb315b6bc119ee245efc31fa5a025a8c8ff191` |
| Payload / pins | `SR_MAIN` `ec0dfc600c755e10c643c01aac391311178f0a43`; Animals pins `9dac16c` (this suite only) |

## 2. Owner decisions

- **"Accept:** the carried limits in Sun RC packet §5 and the unchanged baseline verification gaps recorded in GPT's release review."
- **"Approve:** release Sun reference globe and Parker measurements from sun-ref-ui at 9dac16c653d23c032f1cc79d5ea447c4867538b4 to main, page only; no hub deployment. Merge that exact candidate, file the verified records-only follow-up, and verify live using GPT's pinned 68-file verifier."
- **D9:** SDO Rule 9 notice sent by Chad to `jinmeng@lmsal.com`, 12:37:11 UTC (`docs/concepts/SUN-D9-SDO-RULE9-NOTIFICATION.md`). No reply is required by the terms.

## 3. Served-file checks against the reviewed manifest

The manifest is `reviews/evidence/2026-11-30-sun-ref-manifest.json`, **sha256 `ca098af3b4c5c4242c2e002bb111d45bb9b81715b8e84a7f208b708eb506458c`**, 68 files.

1. **Release check, GPT's pinned verifier.** The verifier is `reviews/evidence/2026-11-30-sun-ref-rc-live-verify-9dac16c.js`, sha `b456884c…1dec`. It was run unchanged in the browser pane, its bytes fetched at commit `729fb2c` and the sha checked first.
   - First run, 16:03:40–16:04:08: **67/68**. `tides-model.js` answered HTTP 503 with a 54,887-byte error body. That is a transient service response, not changed content. A rebuild after a records push is the plausible context; the response does not prove the cause.
   - Rerun, 16:05:47–16:06:13: **68/68**.
   - Both runs are kept in `reviews/evidence/2026-11-30-sun-ref-live-verification.json`.
2. **Close-out check, after the page settled** (16:32:10–16:32:45 UTC; `reviews/evidence/2026-11-30-sun-ref-closeout-served-check.json`).
   - The manifest was fetched from the live site and its sha256 checked first: equal.
   - Then each of the 68 paths was fetched with no-store, giving status, bytes and sha per file: **68 of 68 status 200 with bytes and sha equal**.
   - GPT's verifier in the same pass: 68/68 (16:32:37–16:32:44).
3. **Live functional check** (16:06:28 UTC, `reviews/evidence/2026-11-30-sun-ref-live-verification.json`):
   - Reference opens by default with its words.
   - The polar gap at 85°N reads "not seen … (drawn plain)".
   - Recent shows the hub's 15:00 UTC picture, and switching back to Reference works, with 2 textures live.
   - Parker stop 75 (row 12) is a partial hour.
   - At stop 720 the label sits inside the drawing.
   - A screenshot from the browser pane, taken at 16:06:38, matched.
4. **GPT's bounded live check** (about 16:13–16:16 UTC, `reviews/2026-11-30-sun-live-release-check-gpt.md`): PASS. GPT read the published runs, but did not rerun the 68 fetches.

**Rollback:** `git revert -m 1 6e2e41abe0940d710c83548dfc369b766fb33086`. It needs Chad's authority and must be reviewed against any later main changes.

**Hub:** untouched. `/status` reads `collector_version` "0.6.25" at 16:32:50 UTC.

## 4. Carried, not resolved

**Accepted limits (RC packet §5):**
- **Reference picture:**
  - one date and passband per instrument;
  - EUVI at level 0.5 with bias removed only;
  - display normalisation, not cross-calibration;
  - registration checked only as single overall shifts;
  - about 5.4% of the adopted sphere unsampled near the poles and drawn plain, with texel steps at close zoom;
  - plage 1489 not located.
- **Parker:**
  - the cause of the 97-row SPC gap is not established;
  - the partial hour comes from sampled records only;
  - the restart was not sampled;
  - temperature is not shown;
  - the ~0.85° position-longitude offset against SPDF is unexplained.

**Platform:**
- No real-phone, Safari, screen-reader or hardware-GPU verification.
- The idle render loop is unchanged (deferred).
- `SunGlobe._probe()` remains a test aid in page code.

**Tests:**
- Two stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`) do not apply, identically on main. This is test debt, not a pass.
- **Unchanged baseline exceptions, identical on main:**
  - `timeline-mixed-assets` 16/2;
  - `kept-ui` 18/3;
  - `ux-round1` 33/1;
  - `osmc-reliability-ui` 40/1;
  - `smoke-fixes` stops at a 5 s wait;
  - `tides-ui` T1a fails on any branch by design.
- GPT did not rerun broad suites.

**Not audited by GPT:** branch deletion, or a Cloudflare version read (Claude read the hub's `/status`).

## 5. Scope boundaries kept

- Sky and Tides are unchanged. The Tides Sun texture rebuilds byte-identical from the released `sunglobe.js`.
- Moon is closed, and its manifests are unchanged.
- Later Sun additions (radial proton temperature, IS☉IS, WISPR) are **not delivered**: they are under assessment only.
