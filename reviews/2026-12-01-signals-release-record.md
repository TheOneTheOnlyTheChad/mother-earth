# SIGNALS section 3 (Ocean swell): release record

1 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times. SAST = UTC + 2.

SIGNALS section 3, Ocean swell, is live on `signals.html`. It shows one week of wave spectra from NOAA NDBC buoy 41025, 18–24 Oct 2026 UTC. The Signals tab now appears on all seven existing pages. The hub was not touched (0.6.25).

## 1. Identities (they match)

| | Commit |
|---|---|
| Reviewed | `c7a40168cdafd2a3ee74601ab77b4d00827c90e9`. GPT's release review (`reviews/2026-12-01-signals-release-rc-review-gpt.md`, sha `d6828973…e498`) passed content, Animals maintenance, manifest and verifier, with R1 (provenance of freeze `300efc0`) open. R1 was answered in `reviews/2026-12-01-signals-release-rc-r1.md`. **GPT's R1 recheck: PASS, R1 closed** (`reviews/2026-12-01-signals-release-rc-r1-recheck-gpt.md`, sha `245f46dc…c17d`; Mac file time 09:57:11 UTC). It was relayed to this thread only after the release; see §2. |
| Approved | `c7a40168cdafd2a3ee74601ab77b4d00827c90e9` (Chad's own line, §2) |
| Merged | `2dc09429978f664e005905e04bbce3f10af22b94`, `--no-ff`, parents `c05744c` and `c7a4016`. **Its tree `a5e2c7d7…` equals the candidate's tree.** Push completed at 09:58:52 UTC. |
| Main before | `c05744cdac7b9abb2f9595491a33dc7f44aea196`, rechecked against the remote immediately before the push |
| Contains | Payload `3c68a96` (SG_MAIN) and the Animals maintenance commit `c7a4016` |
| Deployed (GitHub Pages from `main`) | Merge `2dc0942`. Later commits are records only: the merge of `signals-ui` records `be9defb`, and the commit that adds this file. No page file changed after the merge. |

## 2. Owner decision

> "I accept the carried limits recorded in the Signals RC packet.
> Approve: release SIGNALS section 3 (Ocean swell) from signals-ui at c7a40168cdafd2a3ee74601ab77b4d00827c90e9 to main, page only; no hub deployment."

Chronology, as recorded at the time:
- GPT's R1 recheck (PASS) is saved on the Mac at 09:57:11 UTC (file time).
- Chad's Approve line reached this thread with no recheck result relayed. The release went ahead on his line; the push completed at 09:58:52 UTC.
- GPT's PASS was relayed after the release, at close-out. So **R1 is closed**, and the candidate was the one GPT passed. The original wording of this record ("had not been relayed when Chad approved") stays true as a statement of what this thread knew; nothing is rewritten.

**Limits accepted by Chad:**
- 10 px tabs at 320–340 px.
- No check on a real phone, Safari or a screen reader.
- The forced mixed-stylesheet case.
- The unexplained earlier parallel-run failure.
- The scientific limits in the Sources section.

## 3. Served-file checks against the reviewed manifest

- **Verifier.** `reviews/2026-12-01-signals-live-verify.js` was fetched from the live site at about 10:06 UTC.
  - HTTP 200, 10,087 B.
  - sha256 `409f24fea7d8ffb60c676b44e90109b69e932983803a83f2d66e6bea4de90ac1`, equal to the reviewed pin.
  - It was run unchanged (the exact fetched bytes, evaluated) in the browser pane.
- **Run: 10:06:56–10:07:27 UTC (12:06:56–12:07:27 SAST).**
  - The manifest gate is true: `reviews/evidence/2026-12-01-signals-manifest.json`, HTTP 200, 11,477 B, sha256 `26265457cdea957f681a7fa7318111c61385fe3ca2493f906aff708b105aeb27`.
  - **expected 76, checked 76, ok 76, bad none.**
  - Every path returned 200 with the manifest's bytes and sha256, including:
    - `signals.html` `6e79d3d9…`
    - `signals.js` `15096659…`
    - `signals.css` `4ce5ca61…`
    - `assets/signals/swell/SOURCE.json` `213043ce…`
    - `assets/signals/swell/ndbc41025-2026-10-18_24-R1.json` `1fb5fd1b…`
  - The full report was read in the pane. A summary is in `reviews/evidence/2026-12-01-signals-live-verify-run1.json`.

## 4. Functional look (browser pane, live site, about 10:08–10:12 UTC)

- **`signals.html` before loading:** "Not loaded. Nothing is fetched until you ask." The panel is hidden.
- **After "open":**
  - The status reads "Loaded: 335 half-hourly records and one missing half-hour, 18–25 October 2026 (UTC)".
  - The default readout is Mon 19 Oct 2026, 19:10 UTC: Hm0 4.9 m, peak period 12.9 s (band centred on 0.0775 Hz), both labelled COMPUTED.
  - The credit links to `sources.html#signals-swell`.
- **Missing half-hour:** moving the slider to record 124 gives "Tue 20 Oct 2026, 14:10 UTC: no record in the source file". The readout says "Missing… Nothing is filled in."
- **Period axis:** the axis is labelled "Wave period (s); density still per Hz". The note says the heights are still m²/Hz and are not converted to per-second-of-period.
- **Sources:**
  - The `#signals-swell` heading is present.
  - The section-list shortcut is present.
  - Opening the link scrolls to the section.
- **Navigation:**
  - All seven existing pages, fetched live, carry the Signals tab (`data-view="signals"`), the Menu link and the style key `?v=202612311100`.
  - On `index.html` (588 px pane) the seven tabs fit without overflow.
  - Clicking the Signals tab opens `signals.html`.

## 4a. GPT's independent live check

**PASS, no rollback recommended** (`reviews/2026-12-01-signals-section3-independent-live-check-gpt.md`, sha `03daa5e2…5a54`).
- **Byte check:** GPT ran the same verifier bytes (sha confirmed first) from a local runner in Chrome, 12:19:40–12:20:19 SAST. The manifest gate was true and **76/76** files matched.
- **Release identity:** the merge tree equals the candidate tree.
- **Functional:** on-demand load, 4.9 m / 12.9 s at 0.0775 Hz, the missing 20 Oct 14:10 half-hour, period-axis units, the Sources link, and seven tabs on all pages, including the Animals page's Signals tab.
- **Hub:** `/status` read at about 12:21 SAST showed 0.6.25. The latest fires run was ok; ships were degraded.
- **Scope:** a desktop smoke and byte check only. It was not a phone, Safari, screen-reader or performance test.

## 5. Rollback

`git revert -m 1 2dc0942`, then push, and verify against the Sun additions C manifest (`reviews/evidence/2026-11-30-sun-wispr-manifest.json`, 71 files). Records commits need no revert.

## 6. Housekeeping and carried items

- **Review ref.** `review/signals-rc-freeze-300efc0` served GPT's R1 recheck (PASS). It is an unmerged evidence ref. It is removed at close-out once its bundle (sha `8b4a5c68…8c34`) and hash evidence are preserved; see the close-out handover.
- **Housekeeping status at close-out:**
  - ~~The NDBC copies in the Mac `~/Downloads`~~: removed at close-out after hash checks against `_source-data/signals-ndbc/` (handover §9).
  - CDIP retry with the VPN (not a dependency).
- **Animals.** The later Animals assessment refresh must integrate the then-current main, which now includes Signals navigation and Sources.

## 7. Carried, not resolved

- **Display and devices:**
  - Tabs are 10 px at 320–340 px wide, with no real-device readability check.
  - No check on a real phone, Safari, a screen reader or a hardware GPU.
  - No measured live transfer, compression or phone performance.
- **Compatibility:** the forced mixed-stylesheet case. A new `timeline.html` with the old cached `style.css` at 390 px overflows (timeline-mixed-assets 15/3 against 16/2 on main).
- **Testing:**
  - One earlier `signals-ui` run failed under parallel load. The cause is unproven and its log is kept; later runs were serial.
  - Baseline lanes that fail identically on main:
    - kept-ui 18/3;
    - osmc-reliability-ui 40/1;
    - quakes-ships-status-ui 123/1;
    - ux-round1 33/1;
    - smoke-fixes: 10 failing assertions, then a harness timeout;
    - moon-height-ui: incomplete source-input check (`LOLA_SRC` not staged).
  - moon-lolapts-ui passes only with its retained input staged.
  - tides-ui T1a is a historical branch-scope mismatch.
  - Two stale Animals tamper definitions remain: `mh-sources-section-edited` and `tl-script-edited`.
- **Science** (stated on the Sources page):
  - It is one buoy and one week of non-directional spectra; there is no wave direction.
  - The archive's computed Hm0 is about +1.8 % (median) above the realtime file's. Pairing the records at a +10-minute offset is inferred, and the cause is not established.
  - Timestamp uncertainty is ±10 minutes.
  - Printed zeros show as 0.00 m²/Hz.
  - Band 1 (0.020 Hz) is dropped.
  - Hm0 and peak period are computed by Mother Earth, not taken from NDBC.
- **Sources:**
  - **CDIP:** HTTP 403 from Chad's network on every surface. Parked; retry with Chad's VPN on in the next thread. Not a dependency.
  - **41120:** no spectral archive.
- **Housekeeping:** the freeze bundle is now kept in git at `reviews/evidence/2026-12-01-signals-rc-r1/signals-rc-freeze-300efc0.bundle` (sha `8b4a5c68…8c34`, prerequisite `c05744c`).
