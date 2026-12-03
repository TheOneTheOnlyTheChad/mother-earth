# SIGNALS section 4 (Underwater sound): release record

1 Dec 2026 · Claude. **Live.** Page only; no hub deployment (hub unchanged). Times are UTC clock readings (SAST = UTC + 2).

## 1. Identities

| | |
|---|---|
| Approval | **Chad's own line (1 Dec 2026):** "Approve: release SIGNALS section 4 (Underwater sound) from signals-sound-ui at 437a362db7c0eb4feeb2cc07970b162cb30452aa to main, page only; no hub deployment." |
| Reviewed | `437a362db7c0eb4feeb2cc07970b162cb30452aa` (payload `b8e6ab5` + Animals-suite maintenance). GPT's release review: **PASS** for this exact candidate, no blocker (`reviews/2026-12-01-signals-sound-release-rc-review-gpt.md`, 6,613 B, sha `dca13549…63a4`, equal to the Mac original). Its one records correction (smoke-fixes) is appended to the RC record. |
| Main before | `1d165442af8f0ebf7bf65112126996bd9adf893e`, unchanged since the branch started (rechecked with `git ls-remote` before the merge); an ancestor of the candidate. |
| Merged | **`7e2cc536f42ceeb38ad17b0772a6131d03b1cf6e`**, `--no-ff`, parents `1d16544` and `437a362`. **Its tree `c2a616bd…87f1` equals the candidate's tree** (the tree GPT reviewed). Pushed; `git ls-remote` showed it at 16:08:48 UTC. |
| Deployed (GitHub Pages from `main`) | Merge `7e2cc53`. Later commits are records only: the merge of the branch records `db64d77` and the commit that adds this file. No page file changed after the merge. |
| Hub | Unchanged. |

## 2. Served-file check against the reviewed manifest

- **Verifier** `reviews/2026-12-01-signals-sound-live-verify.js` fetched from the live site at 16:09:44 UTC: HTTP 200, 10,725 B, sha256 `35041c9997502830abe002609f65c834b2045bc83a4fe0203b9ea4e6354f7337`, equal to the pin GPT accepted. Run unchanged (the exact fetched bytes, sha checked first, then evaluated) in the browser pane. It first returned 404 at 16:09:02 (Pages not yet built); polling found it served at 16:09:44.
- **Run 16:09:50–16:10:23 UTC (18:09:50–18:10:23 SAST).** Manifest gate true: `reviews/evidence/2026-12-01-signals-sound-manifest.json`, HTTP 200, 12,149 B, sha256 `00cf2804…89cf`. **Expected 80, checked 80, ok 80, bad none.** Every path returned 200 with the manifest's bytes and sha256, including `signals-sound.js` `a4d13e7d…`, `signals.html` `2d6f53f9…`, `sources.html` `6aa70ee7…`, the FLAC `1903d768…`, the PNG `40d91b49…` and `SOURCE.json` `79f10a8b…`. Summary: `reviews/evidence/2026-12-01-signals-sound-live-verify-run1.json`.

## 3. Functional look (browser pane, live site, about 16:10–16:14 UTC)

- Catalogue: entries 3 (Ocean swell) and 4 (Underwater sound, "available: historical recording") are live.
- **Nothing loads until asked:** before "Show the recording", no sound resource, no module and no audio element. After it: exactly 3 requests (module, FLAC, PNG); state "Loaded … Nothing plays until you press Play"; audio paused at 0, duration 60 s, no loop.
- **Play (a real click):** plays at rate 1 and full digital level (volume 1.0); clock 0:03.9 after about 3.9 s. **Stop** returns to 0:00.0, paused.
- **Readout:** clicking the spectrogram moved playback to 30 s; ArrowRight gave "Clip time 30.0544–30.1568 s (nominal UTC 12:06:30.1) · 139.2–144.0 Hz · ≈ 67.0 dB re 1 µPa²/Hz (0.5 dB steps)". Text summary present (60 rows plus header); one plot canvas.
- **Leaving stops sound:** with playback running (32 s), navigating to Sources recorded the clip paused and reset to 0 at `pagehide`. Back returned the truthful "Show the recording (3 files, about 0.54 MB)" / "Not loaded" state with nothing playing.
- **Sources:** `#signals-sound` heading, six paragraphs, the shortcut present; the credit's "Sources & Details" link is on the page.
- **Section 3 still works:** swell loads, 4.9 m / 12.9 s.
- Limits shown on the page and in Sources: nominal UTC, calibration comparison 10–435 Hz only, recorder/mooring noise, Navy redactions, unidentified tones.

## 4. Carried limits

Second browser engine, real phones, Safari and screen readers unverified; the earlier headless gap on the back/forward cache (real restore checked by GPT in Mac Chrome at preview; the live Back above came back in the "Not loaded" state); absolute UTC accuracy not established; HMD agreement only 10–435 Hz; Navy redactions' appearance undocumented; tone sources not identified; self-noise included; the stale Animals tamper definitions (`tl-script-edited`, `mh-sources-section-edited`); `smoke-fixes` has ten failed assertions before its harness timeout, identically on main; CDIP parked.

## 5. Rollback

`git revert -m 1 7e2cc53`, push, then verify against section 3's manifest (`reviews/evidence/2026-12-01-signals-manifest.json`, 76 files, `26265457…7b27`) with `reviews/2026-12-01-signals-live-verify.js`. Records commits need no revert.

## 6. Still to do

GPT independent live check; Mac mirror and Project copies; handover after section 4. The merged `signals-sound-ui` branch is deleted with this record (standing rule); its head `db64d77` is in main.
