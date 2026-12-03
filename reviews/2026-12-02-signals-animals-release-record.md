# SIGNALS section 5 (Animal calls): release record

2 Dec 2026 · Claude. **Live.** Page only; no hub deployment (hub unchanged). Times are UTC clock readings (SAST = UTC + 2).

## 1. Identities

| | |
|---|---|
| Approval | **Chad's own line (2 Dec 2026):** "Approve: release SIGNALS section 5 (Animal calls) from signals-animals-ui at 302a370dc55b6d79c777c77f10bc1bb8e8dffb53 to main, page only; no hub deployment." |
| Reviewed | `302a370dc55b6d79c777c77f10bc1bb8e8dffb53` (payload `7980d84` plus the Animals-suite maintenance), tree `9471859d…e047`. GPT's release review: REVISE with one reproducibility hold (`reviews/2026-12-02-signals-animals-release-rc-review-gpt.md`, `0fda6c43…14eb`). Its R1 recheck: **PASS for this exact candidate** (`reviews/2026-12-02-signals-animals-release-rc-r1-recheck-gpt.md`, 3,850 B, sha `7bca18c1e12a6e38ffb0a0848aa1ac4968e182bc1f0d9303f2afaa68c33a3892`, equal to the Mac original). |
| Main before | `aae04b036068710f92f62016b850778656f13c5e`, unchanged since the branch started (rechecked with `git ls-remote` immediately before the merge); an ancestor of the candidate. |
| Merged | **`42fe011a09cfe92f2e3e73501b671dd75d695797`**, `--no-ff`, with parents `aae04b0` and `302a370`. **Its tree `9471859d…e047` equals the candidate's tree.** Pushed; `git ls-remote` showed it at 08:32:48 UTC. A first merge attempt at 08:32:35 failed before committing (a message-file error in my command); nothing was committed or pushed by it. |
| Deployed (GitHub Pages from `main`) | Merge `42fe011`. Later commits are records only: the merge of the branch records (RC record, logs, RC r1, GPT's release review) and the commit that adds this file. No page file changed after the merge. |
| Hub | Unchanged. |

## 2. Served-file check against the reviewed manifest

- **Verifier:** `reviews/2026-12-02-signals-animals-live-verify.js` fetched from the live site at 08:34:04 UTC: HTTP 200, 12,305 B, sha256 `2c85a7678281571476abf5dda2c1d3d75a8b42c154653977ba53c7d7026b60a2`, equal to the pin GPT accepted. I ran those exact fetched bytes unchanged in the browser pane.
- **Run 08:34:10–08:34:51 UTC (10:34:10–10:34:51 SAST).**
  - Manifest gate true: `reviews/evidence/2026-12-02-signals-animals-manifest.json`, HTTP 200, 14,229 B, sha256 `54f9ac44…2ae0`.
  - **Expected 91, checked 91, ok 91, bad none.**
  - Every path returned 200 with the manifest's bytes and sha256. Among them: `signals-animals.js` 54,829 B `3a6b29da…`; `signals.html` 16,370 B `9ea5fad0…`; `sources.html` 186,132 B `882e2540…`; all nine section-5 FLAC and PNG files and `SOURCE.json`; and section 4's and section 3's files unchanged.
- **Report:** `reviews/evidence/2026-12-02-signals-animals-live-verify-report.json`. The summary fields are copied from the run. The per-path entries are written from the reviewed manifest because the run returned ok 91 and bad [].

## 3. Functional look (browser pane, live site, about 08:38–08:46 UTC)

The page was loaded fresh with a cache-busting query. A first look showed the copy loaded before Pages had rebuilt, because adding `#calls` alone doesn't reload a page.

- **Before a choice:**
  - Catalogue item 5 reads "available: historical recordings"; the four buttons are present.
  - The status line reads "Not loaded. Nothing is fetched … the first choice also loads this section's code, 0.05 MB."
  - No section-5 resource has been fetched, there is no audio element and no module.
- **Blue whale (a real click):**
  - Exactly 3 requests: the module (`?v=202612021300`), the 4 kHz playback FLAC and the grid.
  - State "ready": "Loaded blue whale: 60.0 s of sound and its spectrogram. Nothing plays until you press Play."
  - Audio paused at 0, duration 60 s; 60 table rows; the canvas drawn; a default readout of a real cell.
- **Play (a real click):** plays at rate 1 and volume 1.0, clock 0:03.1 after about 3 s, the cursor loop running. **Stop (a real click):** back to 0:00.0, paused, loop off.
- **Volume carried to 6×:**
  - Volume set to 0.3, then "NOAA's 6× version (+1 file, 30 KB)" chosen with a real click.
  - One more request; variant x6; both elements at volume 0.3 (60 s and 10 s), and the slider still 0.3.
  - Clock "0:00.0 / 0:10.0 played (original 0:00.0)", with NOAA's-version message.
  - 6× playback (a real click) ran to "0:05.8 / 0:10.0 played (original 0:34.7)".
  - Original chosen again: the variant is orig, both elements still at 0.3.
- **One player across sections 4 and 5** (with section 4 loaded by its own button):
  - Section 5 playing, then section 4 Play (a real click): section 4 plays, section 5 pauses and says "Paused because another recording started."
  - The reverse: section 4 playing, then section 5 Play: section 5 plays, and section 4 pauses with its loop off.
- **The other three recordings** each reached "ready", with only their own one audio element and one live object URL:
  - B humpback: 35.33 s, 36 rows.
  - C midshipman: 5.17 s, 6 rows. Second 2 → 96.68–102.5 Hz "above −40.0 dB", the pre-rounding winner GPT reproduced.
  - D dolphins: 5.04 s, 6 rows.
- **Sources:** the credit link is `sources.html#signals-animals`. The live page has that heading and seven paragraphs before Search, and the shortcut is present.
- **Not repeated live:** the leave-page release and the delayed-6× orderings (covered by the suite: 9a, 16a/b, 20d–20h).

## 4. Carried limits

- Not checked: other browser engines, real phones, Safari/iOS audio unlock, screen readers and hardware audio timing.
- Source times are nominal. Exact animal positions and individuals are not identified. NOAA exemplar labels come with differing levels of same-deployment context; the dolphin species is not identified.
- Clip levels are relative and uncalibrated (NOAA's processing is undocumented). The blue whale detector timing is unresolved.
- NOAA's quality bands and processing caveats apply. The 6× version carries content only to about 166.7 Hz; its 21.45 dB loudness is an RMS estimate.
- The Watkins and Orcasound enquiries remain separate and imply no permission.

## 5. Rollback

`git revert -m 1 42fe011`, push, then verify against section 4's manifest (`reviews/evidence/2026-12-01-signals-sound-manifest.json`, 80 files, `00cf2804…89cf`) with `reviews/2026-12-01-signals-sound-live-verify.js`. Records commits need no revert.

## 6. Housekeeping

- The merged `signals-animals-ui` and `signals-animals-assess` branches are deleted with this record (standing rule). Both heads are in main.
- The temporary review ref `review-signals-animals-sweep-1d01688` (the original broad-sweep freeze) is kept until close-out, then deleted, as GPT allowed. Its bundle is retained in GPT's packet folder on the Mac.
- Still to do: GPT's independent live check (optional, as for section 4); the Mac mirror and Project copies; the close-out and handover on Chad's word.

## 7. Close-out addendum (2 Dec 2026, appended; nothing above rewritten)

- **Live re-verification after the page settled:** the same pinned verifier (fetched live: 200, 12,305 B, sha `2c85a767…60a2`) ran unchanged in the browser pane at 09:50:30–09:51:08 UTC (11:50:30–11:51:08 SAST). Manifest gate true (sha `54f9ac44…2ae0`); **expected 91, checked 91, ok 91, bad none.**
- **Hub:** `collector_version` **0.6.25**, read from `https://mother-earth.chadoberholzer.workers.dev/status` at 09:51:35 UTC. **Untouched** by this release.
- **Reviewed = approved = merged = deployed:** candidate `302a370` (tree `9471859d…e047`) = Chad's Approve line = merge `42fe011` (same tree) = the deployed page files (91/91 against the reviewed manifest, twice).
- **GPT after release** (relayed by Chad in chat at close-out): GPT "has read this report but has not independently verified the live release." No live-check file was provided, and none is filed. An independent GPT live check is therefore **not done**, and is carried as optional (checklist A8).
- **Temporary review ref:** `review-signals-animals-sweep-1d01688` was deleted at close-out, after its bundle (`signals-animals-sweep-1d01688.bundle`, 6,653,153 B, sha256 `bd0895bc9925b3e1ce1374fe69695c6674a9c31b262f6bfa8dc2bd8a662dc884`, prerequisite main `aae04b0`) was moved into `~/Documents/Mother Earth/_preserved/` with its hash rechecked. See the handover §9.
- **Carried, not resolved:** everything in §4. Also: Chad's listening ("sounded good") is subjective feedback that does not identify the exact freeze; there is no second engine, phone, Safari/iOS, screen-reader or hardware-timing check; the leave-page and delayed-6× orderings are covered by the suite only.
