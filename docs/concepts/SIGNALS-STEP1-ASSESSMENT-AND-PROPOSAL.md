# SIGNALS step 1: shared shell + section 3 (ocean swell). Assessment and bounded proposal

Rev 1 · 1 Dec 2026 · Claude · for GPT's independent review. Docs only: nothing built, merged or deployed; no hub change, account or provider contact. Branch `signals-assess`. Spec: `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (unchanged, sha256 `dfc2acc4…6f1`). Scope and Chad's go: `docs/concepts/SIGNALS-SCOPE-AND-SEQUENCE.md`. Times are UTC clock readings (SAST = UTC + 2).

## 0. Bottom line

- **Section 3 is feasible with NDBC data only.** The recommended first chunk is **NDBC buoy 41025 (Diamond Shoals, NC; owned and maintained by NDBC)**: a seven-day spectrogram plus a chosen-time spectrum, **18–25 Oct 2026 UTC**, from NDBC's **quality-controlled October 2026 file**. The rolling capture stays retained as the provenance cross-check.
- **The spec's suggested buoy 41120 is not the best first choice.** It is a Scripps/CDIP Waverider ("Information submitted by Scripps Institution of Oceanography"). NDBC holds **no spectral archive** for it, and its spectral history and band widths live at CDIP. CDIP returned **403 Forbidden** to Chad's network on every surface tried: browser pane, Chad's Chrome and the site root. CDIP also sets its own reuse terms. The rolling 41120 file reads cleanly, but without provider band widths its variance cannot be checked.
- **Rolling vs archive (41025): same acquisitions, not the same numbers.** Matching an archive record to the rolling record 10 minutes later (714 pairs) gives the same spectral shape. The archive's variance is consistently higher: Hm0 ratio median **1.018** (5–95 %: 1.011–1.032). The cause is not established from documentation. Only 24 % of cells agree at 2 dp. The two routes are different processing versions, and the page must name which one it shows.
- **Derivative cost (measured):** the seven-day, 46-band grid is 80,585 B as compact JSON and **21,673 B gzipped**; a whole month is 64,859 B gzipped. It is drawable with the project's hand-built SVG/canvas pattern, with no chart library and no hub change.
- **Shell:** one `signals.html` page with a catalogue of the 12 stable labels, where only section 3 is live. One reusable observation panel (record card, chart, table fallback). Audio requirements are written down in §6 and nothing audio is built.
- **Decisions for Chad:** D1–D9 in §8.

## 1. What was done, by evidence level

| Item | Level reached |
|---|---|
| NDBC "Real Time Raw Spectral Wave Information" (`data_spec.shtml`) | documentation read in full (browser pane; the spec's 403 did not recur) |
| NDBC measurement descriptions (`faq/measdes.shtml`): Sep_Freq sentinel, missing-value rules | documentation read (searched sections quoted below) |
| NDBC "Description of NDBC wave spectra" (`faq/wavespectra.shtml`): WPM band table | documentation read in full (47 bands, centres, widths) |
| NDBC wave calculations (`faq/wavecalc.shtml`), acquisition times (`faq/acq.shtml`), realtime access (`faq/rt_data_access.shtml`) | documentation read (relevant passages) |
| Station pages and history pages, 41120 and 41025 | response read |
| NWS/NOAA disclaimer (linked from NDBC station pages) | response read; operative sentence quoted in §4 |
| `realtime2/41120.data_spec`, `realtime2/41025.data_spec`, `swden/Oct/41025.txt` | **bytes fetched, retained, hashed, parsed** |
| 41025 rolling vs archive comparison; frequency↔period check | **data parsed and compared** (script below) |
| Seven-day display derivative | **sized** from the parsed archive (built in memory only; not validated as a page asset) |
| CDIP archive / THREDDS / data-access page | blocked (403 from Chad's network); data-access terms read only through a summarising fetch (discovery, not a full read) |
| NDBC `wavemeas.pdf` (19,071,209 B) | fetched into the pane's memory by a search loop, **not read and not retained**; noted for honesty |

Reproduction: `python3 phase1/signals/ndbc_step1_check.py <dir>` checks each file's sha256 first, then prints every number below. Output: `reviews/evidence/2026-12-01-signals-step1-check.json`.

## 2. Retained sample (Mac `_source-data/signals-ndbc/`, with `CHECKPOINTS.md` and `SHA256SUMS`)

| File | URL | Fetched (pane clock, UTC) | HTTP headers kept | Bytes | sha256 |
|---|---|---|---|---|---|
| `ndbc-41120-data_spec-realtime2-20261201T052207Z.txt` | `https://www.ndbc.noaa.gov/data/realtime2/41120.data_spec` | 05:22:06.912–05:22:07.544 | Last-Modified 05:20:23 GMT; ETag `"f4317-6618baef2c90e-gzip"` | 1,000,215 | `abb937cd…a1b5` |
| `ndbc-41025-data_spec-realtime2-20261201.txt` | `…/data/realtime2/41025.data_spec` | 05:24:37.643–05:24:38.143 | Last-Modified 05:10:22 GMT; ETag `"15a2e2-6618b8b1c4c16-gzip"` | 1,417,954 | `5aae41e2…6b2b` |
| `ndbc-41025-swden-2026-10-qc.txt` | `…/data/swden/Oct/41025.txt` | 05:24:39.650 (first download did not land; re-fetched 05:24:58.429, same headers and hash) | Last-Modified Mon 16 Nov 2026 15:02:15 GMT; ETag `"7d304-66066103e58cc-gzip"` | 512,772 | `c540e00c…9563` |

All three are fetched with `cache: no-store`. The pane digest equals the Mac digest, which equals the container digest. Downloads in total: 2.93 MB. Nothing is committed to git (public-domain NDBC text; the repo keeps the hashes and the check script).

## 3. Section 3 findings

### 3.1 Format (both rolling files)
- ASCII, LF line ends, header `#YY MM DD hh mm Sep_Freq < spec_1 (freq_1) … >`. Every record rebuilds exactly from its parsed (value, frequency) pairs. No `MM`, no duplicates, newest first.
- **41120:** 1,086 records, hourly at minute 00, 17 Oct 00:00 – 1 Dec 05:00, no gaps. **64 bins, 0.025–0.580 Hz**, one grid throughout, 3 dp values. **Sep_Freq is 9.999 in all 1,086 records.** NDBC: *"NDBC inserts the value 9.999 if Sep_Freq is missing."* (`faq/measdes.shtml`). It is not a frequency.
- **41025:** 2,120 records, 17 Oct 00:20 – 1 Dec 04:40, mostly at minutes 20 and 50, some at 10/40 and one at :21. Gaps exist, the longest 14.5 h (2 Nov 13:50 → 3 Nov 04:20). **46 bins, 0.033–0.485 Hz** labelled to 3 dp; they match WPM bands 2–47 (0.0325–0.4850) within rounding. Sep_Freq is real in 2,052 records and 9.999 (missing) in 68.
- **Resolution:** values carry 3 dp (rolling) or 2 dp (archive). A printed `0.000`/`0.00` is "below the printed resolution", not a measured true zero (12.6 % of archive cells in the chosen week). The page must say so; the spec's "missing versus true-zero" requirement becomes "missing versus below resolution".

### 3.2 Archive (41025 October 2026 QC file)
- Header gives 47 centre frequencies `.0200 … .4850`. Band 1 (0.02 Hz) is 0.00 in all 1,481 records; NDBC calls it *"a noise band and not used in the calculations for WVHT, DPD, or APD"* (`faq/wavespectra.shtml`). It is dropped from display and calculation.
- 1,481 records at minutes 10 and 40; four gaps (4 Oct, 14 Oct, 20 Oct, 27 Oct; the longest 2.5 h). Missing rows are absent, not filled.
- **Three cells read `9.99`** (19 Oct 01:40 at .0875 Hz and 06:40 at .0825, 20 Oct 19:10 at .0725). The rolling records 10 minutes later read 9.900 / 9.990 at the same bins, beside neighbouring bins up to 15–18.5 m²/Hz in the same records. They are **real values**. NDBC says historical files mark missing data with *"a variable number of 9's"*, so a naive all-nines rule would delete real storm values. The rule must be exact per column (e.g. `999.00`), never "any run of nines".

### 3.3 Rolling vs archive, same buoy (41025, 17–31 Oct overlap)
- **Timestamps don't line up exactly.** The archive stamps minutes 10/40; the rolling file stamps 20/50 (mostly). NDBC's acquisition page says wave times are *"rounded to the nearest hour for 40 minute acquisition systems or nearest half hour for 20 minute acquisition systems"*, which neither file follows. Pairing archive t with rolling t + 10 min matches 714 records with the same spectral shape; pairing with t − 20 min (711 records) gives mean absolute differences 12× larger. **Inference, not documented:** the two routes stamp the same acquisition 10 minutes apart. The page must show the source's own timestamp, unadjusted.
- **Values differ systematically.** On the +10 pairing, 7,976 of 32,844 cells are equal at 2 dp. The mean absolute difference is 0.037 m²/Hz (max 0.445). Hm0 from the archive over Hm0 from the rolling record, both with NDBC's band widths, has median 1.018 (p05 1.011, p95 1.032). The documentation read does not explain the difference. Possible causes (reprocessing, calibration) are **not** asserted.
- **Consequence:** "historical archive" and "pinned rolling capture" are not interchangeable copies. Whichever is shown is named with its version ("NDBC quality-controlled monthly file, last modified 16 Nov 2026" or "NDBC realtime file, captured 1 Dec 2026 05:24 UTC").

### 3.4 Frequency, period and density (checked numerically)
- f = 1/T: 5 s = 0.20 Hz, 10 s = 0.10 Hz, 20 s = 0.05 Hz; the peak bin of the chosen week, 0.0775 Hz, is 12.9 s.
- The provider's band widths (0.005 Hz for bands 2–14, 0.010 for 15–40, 0.020 for 41–47) give m0 = Σ S(f)·Δf. Transforming to density per second of period (S_T = S_f·f², with each band's period width 1/f₁ − 1/f₂) gives m0 within 0.12 % for 19 Oct 19:10. The residual is the centre-point discretisation, not an error.
- On the page, either (a) per-Hz density stays per-Hz on a period axis, labelled as such, or (b) the per-second-of-period density is plotted with its own unit (m²/s). Relabelling the axis without saying which is not allowed (spec). Decision D5.

### 3.5 The proposed interval
- **41025, 18 Oct 2026 00:00 – 25 Oct 2026 00:00 UTC**, archive file. 335 of 336 half-hourly records; **20 Oct 14:10 is missing** and is shown as a gap.
- It contains a storm: Hm0 computed from the spectrum ranges 1.63–4.91 m, peaking 19 Oct 19:10, when the highest density in the week is 46.47 m²/Hz at 0.0775 Hz (12.9 s). Computed Hm0 is a derived figure, not NDBC's WVHT column; NDBC's WVHT for these times was not fetched.

### 3.6 Station choice (41025 recommended over 41120)
| | 41025 Diamond Shoals | 41120 Cape Hatteras East |
|---|---|---|
| Operator | "Owned and maintained by National Data Buoy Center"; 3-m foam buoy, SCOOP payload; 35.026 N 75.380 W; depth 61 m | "Information submitted by Scripps Institution of Oceanography"; Waverider (CDIP 250); 35.258 N 75.285 W; depth 29 m |
| Spectral archive at NDBC | 2003–2025 yearly, 2026 monthly (Jan–Oct) | **none listed**; history at CDIP |
| Band widths | NDBC WPM table | not given by NDBC; CDIP blocked |
| Terms | NWS/NOAA public domain (§4) | NDBC page credits Scripps; CDIP terms apply (§4) |
| Directional files | alpha1/alpha2/r1/r2 (not in the first chunk) | not assessed |

## 4. Rights, access and credit

- **Access:** no account, key or contact for any NDBC file used. The container shell and the Mac shell are refused by the egress proxy for `www.ndbc.noaa.gov` (status 000), so acquisition went through the browser pane, as for earlier NOAA hosts. **Mother Earth would host a static derivative**; visitors never call NDBC.
- **NDBC/NOAA terms (verbatim, weather.gov/disclaimer, linked from NDBC station pages, read 1 Dec 2026):** *"The information on National Weather Service (NWS) Web pages are in the public domain, unless specifically noted otherwise, and may be used without charge for any lawful purpose so long as you do not: 1) claim it is your own (e.g., by claiming copyright for NWS information -- see below), 2) use it in a manner that implies an endorsement or affiliation with NOAA/NWS, or 3) modify its content and then present it as official government material."* This is the same text as REGISTER's NOAA SWPC row. **Commercial use: yes, U.S. public domain; credit "NOAA NDBC" with link, no NOAA/NWS logo, derivatives labelled as Mother Earth's.** A REGISTER entry is written at release, not now.
- **41120 / CDIP:** the NDBC station page says "Information submitted by Scripps Institution of Oceanography", so "unless specifically noted otherwise" may apply. CDIP's data-access page was read only through a summarising fetch (CDIP blocks Chad's network). It says CDIP data are free for public use *provided that they are not altered in any way*, and asks for a link to CDIP on web displays. Whether a resampled or period-axis display counts as "altered" is **unresolved**. This is a second reason not to start with 41120.
- **Fees, quotas, embargo:** none found for NDBC files. Realtime files cover the last 45 days (`faq/rt_data_access.shtml`). QC monthly files appear later (October's file was last modified 16 Nov 2026).
- **Maintenance:** a pinned historical sample needs no schedule. Review cadence proposal: check once a year whether NDBC replaced the October 2026 monthly file with a yearly `41025w2026` file and whether values changed. Keep the pinned bytes either way.

## 5. Shared shell (assessment)

### 5.1 Current navigation (main `c05744c`)
- Seven HTML pages (`index`, `timeline`, `moon`, `sun`, `tides`, `animals`, `sources`). Each carries the same header: a `nav.tabs` with **six tabs** (Earth now, Timeline, Moon, Sun, Tides, Animals) and a `nav.menu` with seven items (the six plus Sources & Details).
- Header widths have been tuned for every tab added: `style.css` lines 365–374 hold compact rules for 721–1279, 1280–1365 and ≤ 480 px. Tides' tab addition needed `phase1/tides-nav.test.cjs` (2,882 checks across pages and widths).
- The Animals suite pins page files to commits (13e and others). Any page edit means updating its pins, as on every release since 21 Nov.
- Charts are hand-built SVG (`parkerdata.js`, `mooncrater.js`, `animals-census.js`); no chart library. There is no audio anywhere on the site.

### 5.2 Proposed shell (first build, bounded)
- **One new page `signals.html`** with `signals.js` and `signals.css`, and assets under `assets/signals/`. No globe and no WebGL: a section list, one observation panel and text.
- **Catalogue:** all twelve section names in the spec's numbering, as the stable labels. **Only section 3 is live.** The other eleven are listed as plain text ("not yet assessed" / "assessment pending"), with no controls, no links to empty views and no placeholder data. They could also be hidden (D2).
- **Observation panel (reusable):** a record card (every field of the spec's shared contract that applies; §5.3), the chart area, a data table fallback, and a "what this is / isn't" box. Section 3 fills it once; section 4 onwards reuse it.
- **Navigation (D1):** (a) a seventh tab "Signals" on all seven pages, which re-opens the header-width work and the nav test; or (b) a Menu item only on all seven pages, which is cheaper but less visible. Either way, seven page edits (nav markup only) and the Animals pins move.
- **Sources:** a `#signals-swell` section in `sources.html`, and a REGISTER entry at release.
- **No hub change, no collector, no schedule.** A static file.

### 5.3 Observation record for the section 3 sample (fields from the spec's contract)
Stable ID `sig-03-ndbc41025-2026-10-18`; physical family "ocean surface waves (sea-surface elevation variance)"; producer NOAA NDBC; product "Spectral wave density, quality-controlled monthly file, October 2026" (URL, Last-Modified 16 Nov 2026 15:02:15 GMT, sha256 `c540e00c…9563`); station 41025, 3-m foam buoy, SCOOP payload, 35.026 N 75.380 W, depth 61 m (position from the station page; watch circle radius 134 yd); interval 18–25 Oct 2026 UTC, half-hourly records stamped as in the file; quantity "non-directional spectral wave density" in m²/Hz; 46 bands 0.0325–0.485 Hz with the WPM widths (band 1 noise band dropped); resolution 0.01 m²/Hz; missing record 20 Oct 14:10 shown as a gap; processing "none beyond parsing; Hm0, if shown, computed by Mother Earth as 4√Σ S·Δf"; licence/credit per §4; access "public HTTPS, no account; captured through the browser pane"; limitations (§7); retrieval 1 Dec 2026 05:24:39 UTC. No tokens or signed links.

### 5.4 Display proposal for section 3 (for D3–D7)
- **Spectrogram:** time × frequency, half-hour columns, 46 rows with **row heights proportional to each band's width**, so wider high-frequency bands aren't visually compressed. A fixed colour scale with a visible colour bar in m²/Hz (log, with "below 0.01" as its own colour). Gaps drawn as gaps. Canvas for the grid, with the table fallback for text.
- **Chosen-time spectrum:** click, or arrow keys, on a column to show that record's density against frequency (default), with an optional period axis (D5) and 5/10/20 s marks.
- **Optional readouts (D6):** Mother Earth's computed Hm0 and peak period, labelled "computed from the spectrum by Mother Earth", or none.
- **Separation frequency (D7):** NDBC's Sep_Freq as a dashed line where present, labelled as NDBC's approximate swell/wind-sea split; absent where 9.999.
- **Not in this chunk:** directional spectra (alpha/r files), any surf or beach forecast wording, South African stations (a separate source assessment), live updating.

### 5.5 Measured and estimated costs
- **Measured:** derivative 80,585 B compact JSON / 21,673 B gzip-9 for the seven days, or 64,859 B gzip for the whole month. Source acquisition 2.93 MB (three files; only the 0.51 MB archive feeds the proposal).
- **Estimated, not measured:** page code about 15–25 KB for `signals.js` + `signals.css` (by comparison with `parkerdata.js` 13,358 B and `mooncrater.js` 10,970 B). There is no third-party code. Rendering one 335 × 46 canvas is trivial, but frame time would be measured at the preview.
- **Build effort (estimate):** a page preview plus builder and tests is about one working session; adding a seventh tab adds the header-width pass.

## 6. Future audio contract (assessed, not built)

Sections 4, 5, 6 and 12B need sound; section 3 does not. Requirements for the eventual shared player, from the spec plus what the site has today:
1. **Starts only on a user action.** One player on the page at a time: starting one stops any other. Stop and volume controls, no autoplay and no background sound. The tab or page being hidden stops or pauses playback (pattern: the `visibilitychange` handlers already in `aircraft.js` and `skyscene.js`).
2. **Three labelled kinds:** original recording; transformed recording (declared speed factor and/or frequency shift, with original and playback times and frequencies both shown); sonification of a non-sound quantity (seismic, strain), declared as a rendering.
3. **Playback cursor tied to the displayed interval.** The clip fetched is only the shown interval, never a whole deployment.
4. **Honest limits:** no ultrasound recreated from audible audio (Nyquist); loudness normalisation changes playback level, not the source level; for an uncalibrated recording, "relative digital level" not dB re 1 µPa.
5. **Accessibility:** everything meaningful is available as text and table without sound. The player is keyboard-operable with visible focus, and `prefers-reduced-motion` is honoured for moving cursors.
6. **Platform checks to plan:** iOS Safari's audio unlock on first tap, decoding cost per clip, and a byte budget per clip. These are measured on a real device later and never claimed from desktop emulation.
7. **No audio code ships in the section 3 build.** The record schema leaves room for `sample_rate`, `calibration` and `playback_transform` fields.

## 7. Failure states and limitations (section 3)

- **Asset fails to load, or its fingerprint fails:** the panel says the pinned sample could not be loaded and draws nothing, with no stale or partial picture. Wrong shape, bad grid or a non-numeric cell: refuse the file. The page builder checks the source sha256 and the band table.
- **Gaps:** drawn as gaps and listed. Nothing is interpolated.
- **Below resolution:** its own colour and wording; never called zero energy.
- **Labels:** "Historical replay, 18–25 Oct 2026 (UTC). Not current conditions." One buoy is not a regional picture, and the spectrum is no beach or surf forecast. Non-directional only.
- **Version:** "NDBC quality-controlled file. NDBC's realtime values for the same times differ slightly (about 2 % in wave height); see Sources."
- **Timestamps:** shown exactly as the file stamps them. That they mark the end of a 20-minute acquisition is not established, and the page doesn't say so.

## 8. Decisions for Chad (after GPT's review)

- **D1 Navigation:** (a) a seventh tab "Signals" on all pages, with header-width work and its tests; or (b) a Menu item only. *Recommended: (a) if SIGNALS is meant to stand beside Moon/Sun/Tides; (b) to keep the first chunk smallest.*
- **D2 Catalogue:** the other eleven sections (a) listed as "not yet assessed", or (b) hidden until each has evidence. *Recommended: (a), plain text, no controls.*
- **D3 Station and source:** (a) 41025 QC monthly archive (recommended); (b) 41025 pinned rolling capture (more precision, newer realtime version); (c) 41120 rolling capture (CDIP terms unresolved, no band widths). Switching to GWOSC instead stays Chad's call.
- **D4 Interval:** 18–25 Oct 2026 (storm, one gap), or another seven days in October.
- **D5 Period axis:** (a) per-Hz density on a period axis, labelled; (b) transform to m²/s per second of period; (c) frequency axis only, with 5/10/20 s marks. *Recommended: (c) default, with (b) as a switch.*
- **D6 Computed Hm0 and peak period:** show, labelled as Mother Earth's calculation, or leave out.
- **D7 NDBC separation frequency line:** show where present, or leave out.
- **D8 Colour scale:** fixed log scale over the week with a "below 0.01" class (recommended), or per-panel automatic (must then be visible).
- **D9 CDIP:** park, and retry later through Chad's VPN (Chad, 1 Dec) only if 41120 or other CDIP stations are wanted.

## 9. Open items carried (not resolved)

- The cause of the archive–rolling difference (Hm0 +1.8 % median) and the 10-minute stamp offset: not documented in what was read. NDBC's WVHT columns for the same times were not fetched, so whether WVHT tracks the archive or the realtime spectrum is unchecked (one small stdmet file would settle it, if wanted).
- NDBC's `wavemeas.pdf` (technical document) not read.
- CDIP terms read only by summary; CDIP is blocked from Chad's network.
- Real-device Safari, screen-reader and narrow-width checks belong to the preview stage.
