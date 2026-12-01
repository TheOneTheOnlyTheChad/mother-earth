# SIGNALS section 3 (Ocean swell): release record

1 Dec 2026 · Claude · records only. Times are UTC clock readings or labelled commit times. SAST = UTC + 2.

SIGNALS section 3, Ocean swell, is live on `signals.html`. It shows one week of wave spectra from NOAA NDBC buoy 41025, 18–24 Oct 2026 UTC. The Signals tab now appears on all seven existing pages. The hub was not touched (0.6.25).

## 1. Identities (they match)

| | Commit |
|---|---|
| Reviewed | `c7a40168cdafd2a3ee74601ab77b4d00827c90e9`. GPT's release review (`reviews/2026-12-01-signals-release-rc-review-gpt.md`, sha `d6828973…e498`) passed content, Animals maintenance, manifest and verifier, with R1 (provenance of freeze `300efc0`) open. R1 was answered in `reviews/2026-12-01-signals-release-rc-r1.md`. **GPT's recheck of R1 had not been relayed when Chad approved**; see §2. |
| Approved | `c7a40168cdafd2a3ee74601ab77b4d00827c90e9` (Chad's own line, §2) |
| Merged | `2dc09429978f664e005905e04bbce3f10af22b94`, `--no-ff`, parents `c05744c` and `c7a4016`. **Its tree `a5e2c7d7…` equals the candidate's tree.** Push completed at 09:58:52 UTC. |
| Main before | `c05744cdac7b9abb2f9595491a33dc7f44aea196`, rechecked against the remote immediately before the push |
| Contains | Payload `3c68a96` (SG_MAIN) and the Animals maintenance commit `c7a4016` |
| Deployed (GitHub Pages from `main`) | Merge `2dc0942`. Later commits are records only: the merge of `signals-ui` records `be9defb`, and the commit that adds this file. No page file changed after the merge. |

## 2. Owner decision

> "I accept the carried limits recorded in the Signals RC packet.
> Approve: release SIGNALS section 3 (Ocean swell) from signals-ui at c7a40168cdafd2a3ee74601ab77b4d00827c90e9 to main, page only; no hub deployment."

GPT's review said to hold the Approve line until its bounded R1 recheck closed. Chad gave his line before any recheck result reached this thread. The release went ahead on his line, because the decision is his. R1 was about evidence provenance only, and it does not affect the candidate's content. The R1 answer stays open for GPT's recheck. When that recheck arrives, it is filed unchanged; if it finds a problem, the fix or a rollback (§5) follows.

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

## 5. Rollback

`git revert -m 1 2dc0942`, then push, and verify against the Sun additions C manifest (`reviews/evidence/2026-11-30-sun-wispr-manifest.json`, 71 files). Records commits need no revert.

## 6. Housekeeping and carried items

- **Review ref.** `review/signals-rc-freeze-300efc0` stays on origin for GPT's R1 recheck. Delete it afterwards, on Chad's say.
- **Still not done:**
  - The NDBC copies in the Mac `~/Downloads` (deleting them needs Chad's delete permission).
  - CDIP retry with the VPN (not a dependency).
- **Animals.** The later Animals assessment refresh must integrate the then-current main, which now includes Signals navigation and Sources.
