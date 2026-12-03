# SIGNALS section 6 (Seismic frequencies): release record

2 Dec 2026 · Claude. **Live.** Page only; no hub deployment (hub unchanged). Times are UTC clock readings (SAST = UTC + 2).

## 1. Identities

| | |
|---|---|
| Approval | **Chad's own line (2 Dec 2026):** "Approve: release SIGNALS section 6, page only, by merging candidate 6aa7ce4718e30cebb9e7710578adb8430e03ec27 and pushing main." With it: "Reconfirm main and verify the merge tree. No hub deployment. After publication, run the pinned verifier and the short live functional checks, retain the results, then complete close-out. No further blanket regression or deliberate-break sweeps." |
| Reviewed | `6aa7ce4718e30cebb9e7710578adb8430e03ec27` (payload `9ccf1f4` plus the Animals-suite maintenance), tree `d3157bcab61a6070a2411e46445c9cb3ba5b71ca`. GPT's release review is **PASS** (`reviews/2026-12-02-signals-seismic-release-rc-review-gpt.md`, 7,223 B, sha256 `9b427cf479bded21367d3cd78e41d16572697f0c61b450b67d0b7524c4bb6a3f`, equal to the Mac original). |
| Main before | `48dd5a80e9f528fc090445efac5cf8e4c606cdac`. `git ls-remote` at 15:51:30 UTC, immediately before the merge, showed it unchanged since the branch started. It is an ancestor of the candidate. |
| Merged | **`6b6ec58f0200718686afc082504f9e47052bcf78`**, `--no-ff`, parents `48dd5a8` and `6aa7ce4`. **Its tree `d3157bca…71ca` equals the candidate's tree.** Pushed; `git ls-remote` showed it at 15:51:37 UTC. |
| Deployed (GitHub Pages from `main`) | Merge `6b6ec58`. Later commits are records only: `b2c3e07` (merge of the branch records `f5d77c5`: RC record, logs, STATUS, checklist) and the commit that adds this file. No page file changed after the release merge. |
| Hub | Unchanged: `collector_version` **0.6.25**, read from `https://mother-earth.chadoberholzer.workers.dev/status` at 16:00:14 UTC. |

## 2. Served-file check against the reviewed manifest

- **Verifier:** `reviews/2026-12-02-signals-seismic-live-verify.js`, fetched from the live site at 15:53:45 UTC: HTTP 200, 13,348 B, sha256 `719bdb7d57074340750a32bfcb7e537bba10298a493925d6ad91cc7b3e4f5916`, equal to the pin GPT accepted. Those exact fetched bytes were run unchanged in the browser pane.
- **Run 1: 15:53:50–15:54:28 UTC (17:53:50–17:54:28 SAST).**
  - Manifest gate true: `reviews/evidence/2026-12-02-signals-seismic-manifest.json`, HTTP 200, 15,679 B, sha256 `d66b56a2c1ed9f7ac1aeeab38a829cead48ec73f53fdad2b804dc741eba59619`.
  - **Expected 99, checked 99, ok 99, bad none.** Every path returned 200 with the manifest's bytes and sha256. Among them:
    - `signals-seismic.js` 51,657 B `566b2a11…`;
    - `signals.html` 19,030 B `83002144…`;
    - `sources.html` 192,152 B `36328a90…`;
    - all seven `assets/signals/seismic/` files;
    - sections 3–5 unchanged.
- **Run 2, after the page settled: 15:59:06–15:59:50 UTC.** The same pinned verifier (fetched live: 200, 13,348 B, `719bdb7d…5916`) ran unchanged. Manifest gate true (`d66b56a2…9619`); **expected 99, checked 99, ok 99, bad none.**
- **Report:** `reviews/evidence/2026-12-02-signals-seismic-live-verify-report.json` (run 1).
  - The summary fields are copied from the run.
  - The per-path entries are written from the reviewed manifest because the run returned ok 99 and bad []. The run's own per-path list was read in full and agrees.

## 3. Short live functional check (browser pane, live site, 15:55–15:59 UTC)

The page was loaded fresh with a cache-busting query after Pages had published. Every listed action was a real click unless stated otherwise.

- **Before Open:**
  - Catalogue item 6 reads "available: historical recording".
  - The button reads "Show the earthquake recording (5 files, about 0.2 MB)", and the status line "Not loaded. Nothing is fetched and nothing plays until you ask."
  - **No section 6 resource was fetched**, there is no module and no audio element, and the view is hidden. The loader names `signals-seismic.js?v=202612021600`.
- **Open:**
  - Exactly 5 requests: the module (`?v=202612021600`), the velocity envelope, the grid PNG, the data JSON and the ×800 FLAC.
  - Status: "Loaded: one hour at Sutherland, its spectrogram, spectra and sound. Nothing plays until you press Play."
  - The view is shown; the audio is paused at 0 of 4.5 s; the tables are present.
- **Full ×800 Play/Stop:**
  - Logged from the element's own events: play at 0, progress 0.29 → 4.29 s in 4.0 s of page time, then pause and ended at 4.5 s. The clock reads "4.5 / 4.5 s · 02:15:00 UTC".
  - Play then Stop: paused, back to 0, clock "0.0 / 4.5 s · 01:15:00 UTC", message "Stopped."
- **Excerpt with inherited volume:**
  - Volume set to 0.3 (the slider set by script), then the P-wave excerpt chosen with a real click.
  - **One** more request (`sur-bhz-20230206T0128-P-x800-R1.flac`). Both audio elements at volume 0.3 (4.5 s and 0.7 s); the slider still 0.3.
  - Clock "0.0 / 0.7 s · 01:28:40 UTC". Message: "P-wave excerpt, 01:28:40–01:38:00 UTC, 800× faster (0.7 s). Separately levelled: 30.89 dB louder than the full recording, so its loudness can't be compared with it."
  - Played to the end: "0.7 / 0.7 s · 01:38:00 UTC", the correct time mapping. The full element stayed paused.
  - The first click, on the label's reference point, did not select the radio. A second click on the radio itself did.
- **Counts switch:** one more request (`…counts-minmax-1s-R1.i32`). The label reads "Raw digitiser output in counts, as recorded: not ground motion and not corrected for the instrument."
- **P1 range and pointer readout:**
  - Legend "fixed −200 to −60 dB (0.55 dB steps)", ticks −200 … −60 every 20 dB, and the pooled-pixel wording.
  - A real click in the compressed top rows read: "Pixel: the highest of 7 cells drawn here (4.52–4.58 Hz, 01:34:24.8–01:34:50.4 UTC): ≈ −187.8 dB re 1 (m/s)²/Hz (0.55 dB steps) · that cell: …".
- **One player across sections 4, 5 and 6** (sections 4 and 5 loaded by their own buttons):
  - Section 4 playing, then section 6 Play: section 6 plays, section 4 pauses.
  - Section 6 playing, then section 4 Play: section 4 plays, section 6 pauses with "Paused because another recording started."
  - Section 5 (blue whale) playing, then section 6 Play: section 6 plays, section 5 pauses with "Paused because another recording started."
- **Sources:**
  - The credit link is `sources.html#signals-seismic`.
  - The live Sources page has that heading, followed by six paragraphs ("What it is.", "Source.", "Processing, by Mother Earth.", "Limits.", "Files.", "Credit and terms.") and then `#search`.
  - The shortcut "Signals: seismic frequencies" is present.

**Live finding (minor, wording; not a playback fault):** when a recording plays to its natural end, the status line keeps its "Playing the …" text. The module's `ended` handler stops the cursor loop but does not update `ss-pmsg`. This is in the reviewed and released module (and was in the preview), and it was not caught by the suites. It is left unchanged here, since any fix changes the module and needs its own review and approval. It is carried as a finding.

**Not repeated live** (covered by the suites): leave-page release, the delayed-excerpt orderings, failure and text-only states, keyboard inspection.

## 4. Carried limits and findings

- The natural-end status wording above.
- GPT's nonblocking `S.pool` retention after `clearView`: bounded, unchanged.
- Not checked: other browser engines, real phones, Safari/iOS audio unlock, screen readers, hardware audio timing and a real bfcache navigation.
- Science: absolute UTC accuracy is not independently established. Arrivals are iasp91 predictions, not picks. Aftershock waves overlap from about 01:38 and their association is tentative. Peaks are of the processed 0.008–8 Hz recording. Magnitude is not station amplitude. The digitiser's full scale is undocumented.
- EarthScope's dataselect needs an account from 15 Dec 2026, which matters only for a future re-acquisition.
- The two stale Animals-suite break definitions (`tl-script-edited`, `mh-sources-section-edited`) remain as test debt.

## 5. Rollback

`git revert -m 1 6b6ec58`, push, then verify against section 5's manifest (`reviews/evidence/2026-12-02-signals-animals-manifest.json`, 91 files, `54f9ac44…2ae0`) with `reviews/2026-12-02-signals-animals-live-verify.js`. Records commits need no revert.

## 6. Close-out addendum (2 Dec 2026, appended; nothing above rewritten)

- **Reviewed = approved = merged = deployed:** candidate `6aa7ce4` (tree `d3157bca…71ca`) = Chad's Approve line = merge `6b6ec58` (same tree) = the deployed page files (99/99 against the reviewed manifest, twice: 15:53:50 and 15:59:06 UTC). Hub 0.6.25 untouched (16:00:14 UTC).
- **GPT files:** all five section 6 reviews are filed, each sha-equal to the Mac copy (checked at close-out).
- **Pre-amend sweep commit:** `e3fb685` (never pushed; differs from `6aa7ce4` only in `phase1/animals-tab-ui.test.cjs`) is preserved as `~/Documents/Mother Earth/_preserved/signals-seismic-sweep-e3fb685.bundle` (2,640,040 B, sha256 `e069e32314763a1a07e705921c17e19da0bda8f80f01487879999d55e94642b8`, prerequisite `48dd5a8`), verified on the Mac.
- **Branches:** `signals-seismic-ui` (`f5d77c5`) and `signals-seismic-assess` (`51fb612`) deleted on GitHub and locally after confirming both in main (0 ahead).
- **Independent GPT live check:** not done (optional, checklist E17).
- **Carried, not resolved:** everything in §4.
