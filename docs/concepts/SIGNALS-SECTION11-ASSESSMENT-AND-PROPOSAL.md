# SIGNALS §11 Human-made radio — assessment and first-slice proposal (docs only)

Rev 1 · 6 Dec 2026 · Claude · for GPT's review. Times are UTC clock readings unless marked SAST (UTC + 2). Branch `signals-radio-assess` from main `fdf63f6` (docs only; see §13 for push status).

**Chad's go (6 Dec 2026, his own message):** "start a bounded docs-only assessment and proposal for SIGNALS §11, human-made radio, following the master spec. Begin with my existing 1090 MHz aircraft receiver. Read the current station implementation and privacy rules, then inspect the actual feeder outputs available through authorised read-only access before proposing metrics or naming data files. Propose one clear first slice explaining transmitted radio, reception and decoding, supported by a small historical sample of genuine receiver metrics where available. Preserve actual definitions, units and timing; omit unsupported metrics. Keep identifiers and station-position details within the existing privacy rules. Do not present message counts or range maps as a calibrated RF spectrum. No retuning, feeder reconfiguration, hardware changes or waterfall acquisition. Check the primary technical sources and South African allocation reference." No build, deployment, hub change, account or correspondence. The ionosphere stays disabled; §12A, G8 and the five hub observations are outside this assessment.

**Chad's sample go ("Go A", 6 Dec, with refinements):** a private capture of the Pi's `stats.json` until he stops it for departure, capped at 24 h and 18 MB, under `_source-data/signals-radio/` outside Git; six graphs1090 PNGs (both range graphs dropped); receiver metadata reduced to version and refresh; a field-name inventory; no raw aircraft data or Prometheus label values; capture time in UTC, window start/end, failures, gaps and restarts recorded; repeated windows de-duplicated and intervals checked before totals or rates are derived; counter definitions verified against the installed readsb version before any decoding funnel is presented.

## 0. Bottom line

- **The receiver can support a real, honest first slice.** Its own decoder (readsb 3.16.17 on an RTL-SDR) publishes exact per-minute counters of how radio becomes data: preambles detected, rejected as bad, rejected as unknown address, accepted (with 0 or 1 bit corrected), positions decoded, plus mean signal and noise level in dBFS. In the installed version every detected preamble is counted exactly once in one of those outcomes (source checked, §4.2), and a live minute reconciled exactly (§4.3).
- **There is no numeric history to fetch.** graphs1090 serves only rendered PNGs; the underlying round-robin databases sit inside the Pi and would need a shell or the adsb.im backup, both out of scope. So the "small historical sample" is **our own capture** of `stats.json`, running now on Chad's Mac (§2), not a download.
- **Recommended first slice (§8):** a reference explanation (aircraft → 1090 MHz extended squitter → antenna → 2.4 million samples a second → preamble → error check → message → position), one minute's decoding funnel from the capture, and a 24-hour chart of decoded messages and positions per minute with mean signal and noise in dBFS, all from one Cape Town-area receiver, labelled as counts and relative levels, **not a spectrum**. A short South African allocation strip (ICASA NRFP 2026, 960–1 215 MHz) is labelled reference, not measurement.
- **Withheld (privacy rules in force):** any identifier, any aircraft record, receiver coordinates, the coverage outline, distance/range figures, per-aircraft signal strength, station/feeder names and the OpenSky serial.
- **Estimated bytes (to measure at preview):** module about 14 KB, data about 30–35 KB, first Open about 47–50 KB; `signals.html` about +8 KB.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Records read | Master spec §11 and the shared contract; `SIGNALS-SCOPE-AND-SEQUENCE.md`; station spec and A1 record (`cape-town-station-rc` `8012a0f`: `docs/concepts/CAPE-TOWN-STATION-SPEC.md`, `reviews/2026-11-17-cape-town-station-a1.md`); the parked public proposal (`cape-town-public-proposal` `3608a5c`: `docs/concepts/CAPE-TOWN-PUBLIC-AIRCRAFT-PROPOSAL.md`); START-HERE §1–§2 (aircraft, collector, OpenSky conditions, "no remote link to the Pi") |
| Responses read (Pi, read-only GETs in Chad's Chrome; the browser pane could not reach `adsb-feeder.local`) | 08:25:59 UTC to about 08:35 UTC (printed clocks 08:25:59 and 08:27:38; the field-name reads finished before the 08:35 UTC file write): `:8080/data/receiver.json`, `stats.json`, `status.json`, `stats.prom`, `aircraft.json` (field names only), `outline.json` (status and size only), `/graphs1090/` (page, script, PNG status/sizes, three PNGs viewed), `/` and `/info` (feeder page; SDR type, image, container versions read; serial lines and coordinates not read into any record) |
| Not reachable | `data/clients.json` 404, `data/history_0.json` 404, `globe_history/` 403, `graphs1090/graphs/` listing 403, PNG `-1y` 404. Claude's Mac shell: 403 from its proxy, so it cannot read the Pi |
| Source code read | readsb at tag **v3.16.17** (`094720939c01…d514`, commit time 27 Sep 2026 10:20:44 UTC, the installed build's own commit time) — `stats.c`, `demod_2400.c`, `track.c`, `readsb.h`; readsb dev `README-json.md` (`5a43f407…`, 30 Nov 2026); graphs1090 (`2f963148…`, 19 Oct 2026) `README.md`, `dump1090.py`, `graphs1090.sh` |
| References read | ICASA interactive NRFP 2026 (the 960–1 215 MHz rows read in the pane, about 08:30 UTC); FAA AIM 4-5-7 (read in the pane); 14 CFR 91.227 (eCFR, via a summarising fetch: discovery only); FAA ADS-B resources page (summarising fetch) |
| Bytes retained (private, Mac) | §2 — the capture is running; first records validated in §2.2 |
| Data parsed / derivative | none yet (no build) |

## 2. Retained private sample (Mac `~/Documents/Mother Earth/_source-data/signals-radio/`; never in Git)

| File | What | Size |
|---|---|---|
| `capture-stats.sh` | the capture script Chad runs (`caffeinate -i bash …/capture-stats.sh`); read-only GETs; 6 s request limit; one record per new 1-minute window; error, start and stop records; 24 h from first start; stops before 18,000,000 B | 4,933 B, sha256 `3c5c5a7c…c82a` |
| `stats-1min.jsonl` | one line per new `last1min` window: capture time UTC, HTTP status, curl exit, window start/end, the whole `stats.json` (no identifiers or positions: checked field list in `field-inventory.json`) | about 6.3 KB per window; about 9 MB for 24 h |
| `receiver-redacted.json` | readsb version and refresh only; the coordinates in `receiver.json` are never written | about 0.3 KB |
| `graphs/` | six graphs1090 PNGs (message rate, aircraft message rate and signal, 24 h and 7 d), private context only; both range graphs excluded (daily drop-outs show outage timing; range is distance from the receiver) | about 220 KB |
| `field-inventory.json` | names only: endpoints and statuses, 53 aircraft-record fields, `stats.json` keys, 110 `stats.prom` metric names (no labelled metrics were present) | 4,604 B, sha256 `5efb272a…cb5a` (made_utc corrected from a typed time) |

Not retained, by rule: `aircraft.json` (identifiers, positions), `outline.json` (range outline; its shape points back to the receiver), receiver coordinates, the feeder page's serial line, the 7-day range graph.

### 2.1 How the capture is processed before any number is used (planned; part of the build)
1. Parse every line; count windows, errors and run records; list restarts.
2. **De-duplicate** by `l1_end` (the script already skips repeats; the builder re-checks).
3. **Check intervals:** each window should be 60 s and start where the previous one ended. Overlaps are refused; gaps are kept as gaps (no interpolation, no zero-fill), with their length.
4. **Check the identity** on every window: `modes = bad + unknown_icao + Σ accepted`. A window that fails is excluded and counted.
5. Only then derive per-minute rates and window sums (sums only across contiguous, non-overlapping windows).

### 2.2 First records (validation)
See §13; filled in from the running capture.

## 3. The receiver as found (6 Dec 2026, 08:25:59 to about 08:35 UTC)

- **Hardware/software (feeder `/info`):** Raspberry Pi 4 Model B Rev 1.5; ADS-B Feeder Image `adsb-im-raspberrypi64-pi-2-3-4-5-v3.0.15`; SDR type `rtlsdr`; containers `docker-adsb-ultrafeeder` build 969 and `docker-opensky-network` build 848; readsb `3.16.17 wiedehopf git: v3.16.17 (committed: Sun Sep 27 10:20:44 2026 0000)` (`receiver.json`).
- **Running since** 16 Nov 2026 07:57:45 UTC (`total.start`); `status.json` uptime 1,729,709.7 s (20.0 days) at 08:26:15 UTC. So the `total` window covers the station's whole life so far.
- **Sampling:** `samples_processed` 144,048,128 in a 60 s window = 2,400,802 per second. readsb's sample rate for this demodulator is 2,400,000 per second (`readsb.c`, `Modes.sample_rate`); its default tuning is 1 090 000 000 Hz (`readsb.h` `MODES_DEFAULT_FREQ`). **This installation's own tuning setting was not read** (it sits in the feeder's settings pages, not opened); the decoding of 1090 MHz messages shows it receives on 1090 MHz, not the exact centre.
- **Gain** 49.6 dB (`stats.json` `gain_db`), estimated tuner frequency error −3.9 then −2.3 ppm (`estimated_ppm`, two reads).
- **One minute (window 08:24:55–08:25:55 UTC):** preambles 1,450,894; bad 1,031,545; unknown address 410,171; accepted 8,557 with no correction + 621 with one bit corrected; `messages_valid` 9,178; positions 1,702 (1,682 of type `adsb_icao`, 20 of type `adsb_icao_nt`, ADS-B from a non-transponder device); CPR messages 335 surface + 1,538 airborne; mean signal −10.2 dBFS, noise −32.5 dBFS, peak −1.2 dBFS; 455 messages above −3 dBFS; samples dropped 0, lost 0; tracks created 3 (1 single-message).
- **Since start (to 08:27:05 UTC):** 97,322,977 valid messages; 16,892,029 positions; mean signal −11.4 dBFS; noise −33.4 dBFS.
- **Network input:** `remote.accepted` 0 and 0, so the valid messages are all from this antenna (`remote.modeac` 4: Mode A/C from the network, not counted as valid Mode S).
- **Message types seen at that moment:** `adsb_icao` 20 aircraft, `adsb_icao_nt` 4 (non-transponder emitters), `mode_s` 3, `mlat` 0.
- **graphs1090 (viewed, private):** "ADS-B Maxima" (messages per second, aircraft seen, positions per second) and "ADS-B Signal Level" (dBFS: quartiles, median, weakest, noise, peak) for 24 h and 7 d show a strong day/night cycle (night minimum near zero, daytime messages about 100–300 per second). These are pictures of the RRD data, not numbers we can cite.

## 4. Metric definitions (installed version) and what each can and cannot say

### 4.1 Definitions (readsb README-json for the meanings; code at v3.16.17 for what is actually counted)

| Field (`stats.json`, per window) | Meaning | Unit | Notes |
|---|---|---|---|
| `start`, `end` | window bounds | s since 1970 (UTC) | `last1min` is replaced once a minute; may be up to 1 min old (README) |
| `local.samples_processed` / `_dropped` / `_lost` | samples handled / dropped / lost | count | dropped > 0 means CPU overload (README for blocks; samples in code) |
| `local.modes` | Mode S **preambles detected** | count | README: "This is *not* the number of valid messages!" |
| `local.bad` | preambles that did not become a valid message | count | code: bad format or failed check (`demod_rejected_bad`) |
| `local.unknown_icao` | looked possibly valid, address not recognised for a message type where that cannot be trusted | count | code: `demod_rejected_unknown_icao` |
| `local.accepted[n]` | valid messages accepted with n bits corrected | count | index 0 and 1 present |
| `local.signal` | mean signal power of successfully received messages | dBFS (always negative) | power averaged over message samples, relative to the ADC's full scale |
| `local.noise` | mean power of the samples not counted as message signal | dBFS | code (`demod_2400.c`): block power minus message power; **undocumented in the README** |
| `local.peak_signal` | strongest message in the window | dBFS | |
| `local.strong_signals` | messages above −3 dBFS | count | code threshold 0.50119 |
| `messages_valid` | messages passed to tracking (all sources) | count | code: incremented once per decoded message in `trackUpdateFromMessage`; equals Σ accepted when there is no network input |
| `position_count_total`, `position_count_by_type` | positions accepted into tracks | count | code (`track.c`): after duplicate and sanity checks; **not** the number of position messages |
| `cpr.surface`, `cpr.airborne`, `cpr.global_ok` … | compact position report decoding | count | README |
| `max_distance` | furthest position | metres | **withheld** (distance from the receiver) |
| top level `gain_db`, `estimated_ppm`, `aircraft_with_pos`, `aircraft_count_by_type` | settings/state at `now` | dB, ppm, count | snapshot, not window values |

### 4.2 The decoding identity (checked in code, not assumed)
In `demod_2400.c` at v3.16.17, each candidate that passes the preamble test increments `demod_preambles` once and then exactly one of: `demod_rejected_unknown_icao`, `demod_rejected_bad` (both at the scoring stage and at full decode), or `demod_accepted[correctedbits]`. Window sums are plain additions (`stats.c` add functions). Therefore, within any one window, **`modes = bad + unknown_icao + Σ accepted`**, exactly. Positions and `messages_valid` are counted later and elsewhere, so they are not part of that identity.

### 4.3 Reconciliation on live data
- 08:24:55–08:25:55: 1,031,545 + 410,171 + 8,557 + 621 = **1,450,894** = `modes`. `messages_valid` 9,178 = 8,557 + 621 (no network input).
- The builder will repeat this check on every captured window (§2.1 step 4).

### 4.4 What these numbers are not
- **Not a spectrum.** They are counts of decoded messages from one protocol on one frequency. They say nothing about other services in the band, or other bands.
- **dBFS is relative to the receiver's own full scale**, after its gain and antenna. It is not calibrated power, field strength, transmitter power or exposure. Changing the gain would shift it.
- **A "bad" preamble is not a corrupted aircraft message**; most are noise or overlapping signals that happened to pass the preamble test.
- **Counts depend on traffic, antenna siting and obstruction**; an empty minute at night is not an empty sky.
- **Positions per minute** count accepted positions across all aircraft heard; they are not aircraft counts.

## 5. Transmitted → received → decoded: the reference explanation (sources)

- **What the aircraft sends** (FAA AIM 4-5-7, read in the pane): onboard avionics take the aircraft's position from GNSS and broadcast it with other information about once a second; on 1090 MHz this extends the Mode S transponder's message set and is called "extended squitter" (1090ES). The second US link (UAT, 978 MHz) is **not** described on the page beyond naming it as US practice: the South African plan below allocates 1 087.7–1 093.3 MHz for this use and the receiver decodes 1090 MHz.
- **What a message contains** (14 CFR 91.227(d), US rule, via a summarising fetch; to read in full before any wording is final): a list of broadcast elements including position, pressure altitude, velocity, the 24-bit address and the flight identification. On the page this is stated as US requirements, used only to explain what kinds of fields exist; **the page shows none of them.**
- **What our receiver does** (readsb source): samples the radio at 2.4 million samples a second; looks for the 8 µs preamble (`MODES_PREAMBLE_US 8`); decodes 56- or 112-bit messages (`MODES_SHORT_MSG_BITS`, `MODES_LONG_MSG_BITS`); checks each one and can repair one bit (`accepted[1]`); decodes compact position reports into positions.
- **South African allocation** (ICASA National Radio Frequency Plan 2026, interactive table, read about 08:30 UTC; the page cites Government Gazette 55048, Notice 4044 of 24 July 2026, while the linked PDF's file name reads 55046: discrepancy recorded, PDF not downloaded):

| SA band | SA allocations (as listed) | Typical applications (as listed) |
|---|---|---|
| 960–1 087.7 MHz | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL RADIONAVIGATION 5.328 | distance measuring equipment / secondary surveillance radar; airborne aids to air navigation and ground facilities |
| **1 087.7–1 093.3 MHz** | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL MOBILE-SATELLITE (R) (Earth-to-space); AERONAUTICAL RADIONAVIGATION 5.328 | space station reception of ADS-B emissions from aircraft transmitters; airborne aids to air navigation |
| 1 093.3–1 164 MHz | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL RADIONAVIGATION 5.328 | airborne aids to air navigation |
| 1 164–1 215 MHz | AERONAUTICAL RADIONAVIGATION 5.328; RADIONAVIGATION-SATELLITE (space-to-Earth) (space-to-space) | Galileo 1 164–1 214 MHz; GLONASS 1 190.3–1 213.8 MHz |

The first three rows carry the note "Resolution 425 (Rev. WRC-19) applies". **An allocation is not a measured signal and not permission to transmit** (spec). The footnotes (5.327A, 5.328, 5.328AA) were not opened.

## 6. Privacy (rules in force, applied)

From START-HERE §2, the station A1 record and the parked public proposal (§2, §5): no receiver coordinates, distance or bearing from the receiver, no suburb, building, antenna height or receiver serial in the repository or page; no aircraft identifiers, records, tracks or history; "Cape Town area" is the agreed public description.

| Item | Public slice | Reason |
|---|---|---|
| Decoding counters (preambles, bad, unknown, accepted 0/1, valid, positions) per minute and summed | **yes** | aggregate, no identifier or location |
| Mean signal, noise (dBFS), per minute | **yes, proposed (D3)** | receiver-wide average; does not measure toward any aircraft |
| Per-aircraft RSSI, quartiles | no | per-aircraft and distance-like |
| `max_distance`, range graphs, `outline.json` | no | distance from / shape around the receiver |
| Aircraft counts by type | no (D5) | not needed for this slice |
| Gain, ppm, SDR type, software versions | Sources page only (D7) | instrument metadata, no location |
| Station name, feeder name, OpenSky serial or link | no | existing rule |
| Window start/end (UTC) | yes, for the chosen day | timing is part of the observation |
| Gaps | yes, as gaps | honesty; a single day's outage timing is a small disclosure (D8) |

Remaining inference risk: a 24-hour traffic profile reveals nothing about place beyond "Cape Town area" that we can identify; gaps reveal when this receiver was down that day.

## 7. Rights and access

- **Our own reception, our own software output.** No provider's data or API is used; OpenSky data is not involved (the OpenSky conditions govern data from OpenSky). No account, key or correspondence.
- **ICASA plan:** a public regulatory reference; the slice would cite it and summarise four rows, not reproduce the document. Reuse terms of the ICASA site were not read (to read before the build: D9).
- **FAA AIM / eCFR:** US government works, cited for explanation only.
- **readsb (GPL) and graphs1090:** software; we quote no code on the page. Their output numbers are ours.
- **South African law on receiving and republishing aircraft broadcasts:** not assessed (carried from the station proposal); this slice publishes no aircraft data.

## 8. Proposed first slice (UI)

A new §11 block on `signals.html` replacing "not yet assessed" for 11 with "available: one receiver's decoding record (Cape Town area, one day)".

1. **Static explanation (no data):** a short labelled sequence, illustrative not measured: aircraft (GNSS position) → 1090 MHz extended squitter, about once a second → antenna → 2.4 million samples a second → preamble found → checked/repaired → valid message → position. Each step names what it is, with the sources in §5.
2. **"One minute at our receiver" (from the capture):** the funnel for one chosen minute, as a table and a proportional bar: preambles → bad → unknown address → accepted (0 bits / 1 bit) = valid messages; positions shown beside it as "positions accepted into tracks (counted separately)". Exact counts, window start/end in UTC.
3. **"One day" chart:** valid messages per minute and positions per minute (counts), with a second panel of mean signal and noise (dBFS, relative). Gaps drawn as gaps. Keyboard readout per minute with the same values; table fallback (24 hourly sums for counts; signal/noise at native minutes only, no re-averaging of dB means).
4. **"Where this sits in the radio spectrum" (reference):** the four ICASA rows as a labelled strip and table, with 1 087.7–1 093.3 MHz marked, text: "Allocation (reference), not a measurement. This receiver decodes one protocol here; it does not measure the rest of the band."
5. **Limits line:** counts and relative levels from one receiver; not a calibrated spectrum, not transmitter power or exposure; depends on traffic, antenna and siting; no aircraft data is shown.
6. **No audio** (there is no meaningful original recording; sonifying counts is not proposed). **No map, no range.**

Files (estimates, to be measured at preview):

| File | Change | Estimate |
|---|---|---|
| `signals-radio.js` (new, lazy, SRI-pinned, loaded on Open) | funnel, day chart, readout, table | ~14 KB |
| `assets/signals/radio/day-YYYY-MM-DD.json` (new) | per-minute: start offset, valid, positions, signal, noise; one funnel minute in full; window sums; gap list | ~30–35 KB |
| `assets/signals/radio/SOURCE.json` (new) | provenance: capture script sha, readsb version and tag, window counts, checks passed, private input sha | ~2.5 KB |
| `signals.html` | §11 block, explanation, allocation table, limits, Open button | ~+8 KB |
| `sources.html` | `#signals-radio` entry (our receiver; ICASA; FAA; readsb definitions) | ~+3 KB |
| `phase1/signals/build_radio.py` (new) | capture → derivative with §2.1 checks and a privacy allow-list | tooling |
| `phase1/signals-radio-ui.test.cjs`, `phase1/signals/test_build_radio.py` (new) | suites | tooling |
| `phase1/signals/release_manifest.mjs` | add `assets/signals/radio/` | small |
| `REGISTER.md` | entry: our own receiver, aggregate counters only | at release |

**First Open** ≈ module + data ≈ **47–50 KB** (proposed cap 55,000 B); **static growth** ≈ 8 KB (proposed cap 10,000 B). Measured values replace these at preview.

## 9. Focused test plan (from the changed feature and its shared dependencies)

- **Builder (`test_build_radio.py`, private capture via `SIGNALS_RADIO_SRC`, plus a committed synthetic capture):** parse; duplicate windows dropped; overlapping windows refused; gaps kept with length; identity check per window (a broken window excluded and counted); sums only over contiguous windows; **privacy allow-list** (output keys limited to the listed fields; refuses any `lat`, `lon`, `hex`, `flight`, `r_dst`, `r_dir`, `rssi`, `max_distance`, `outline` or six-hex-digit address pattern; refuses the private receiver-metadata bytes); output stable (hash) on rebuild.
- **UI (`signals-radio-ui`, synthetic fixture committed; private derivative locally):** Open lazy-loads one module and one data file; SRI; funnel numbers equal the data; identity shown balances; chart gaps drawn as gaps; readout and table agree with the data; signal/noise units and "relative" wording present; "not a spectrum" wording present; no aircraft fields in DOM or network; keyboard and narrow layout; hidden/reduced motion; failure states (missing file, bad hash, timeout).
- **Breaks (each must be caught by its own check):** duplicate window kept; overlap accepted; gap zero-filled; identity not enforced; a forbidden key leaks; dB means re-averaged into hours; SRI mismatch; missing "not a spectrum" line.
- **Shared, because the catalogue line and navigation change:** `signals-ui`, `signals-nav`, `signals-magnetic-ui` (its catalogue/about pins), and the manifest `--check`. No Animals checks (Animals untouched). The ionosphere's `check-disabled` and disabled test re-run if any file they scan changes.

## 10. Decisions for Chad and GPT (recommendations first)

| | Decision | Recommendation |
|---|---|---|
| D1 | First slice content | explanation + one-minute funnel + one-day counts and signal/noise + allocation strip (§8) |
| D2 | Which day | the most complete 24 h in the capture (fewest gaps); if the capture ends short, the longest contiguous span, stated |
| D3 | Publish receiver-wide mean signal and noise (dBFS) | yes, labelled relative to full scale |
| D4 | Range/distance | omit (rule) |
| D5 | Aircraft counts by type | omit in this slice |
| D6 | Funnel minute | a daytime minute chosen by rule (median valid-message minute between 10:00 and 16:00 SAST), not hand-picked |
| D7 | Instrument metadata on Sources | gain, sample rate, SDR type, readsb version; no names, serials or location |
| D8 | Gaps | shown as gaps with their length; no explanation beyond "no data recorded" |
| D9 | ICASA reuse | cite and summarise four rows; read ICASA's site terms before the build |
| D10 | Caps | first Open ≤ 55,000 B; static growth ≤ 10,000 B (estimates first; measured at preview) |
| D11 | Rechecks | readsb version on any rebuild (definitions pinned to the tag); ICASA plan yearly and before rebuild |
| D12 | Later options (not this slice) | longer series (needs repeated captures at home); per-type positions; a separately assessed spectrum project (IQ/waterfall needs other equipment or would interrupt the feeder) |

## 11. Open items and limits

- 14 CFR 91.227 read via a summarising fetch only (discovery); read in full before wording is final. ICASA footnotes not opened; ICASA PDF (63.96 MB) not downloaded.
- The receiver's own tuning and bandwidth settings were not read (settings pages left closed).
- `noise` is undocumented in the README; its meaning here is from the code.
- graphs1090 PNGs are context only; no numbers are taken from them.
- The capture depends on the Mac staying awake and on the home network; sleep or travel shows as gaps or the end of the capture.
- The public "Aircraft seen by our Cape Town receiver" layer stays parked; nothing here changes it.

## 12. Travel impact (Chad away 7–27 Dec; Pi stays powered at home; read-only check 6 Dec)

| Job | Depends on | From Durban |
|---|---|---|
| Site (GitHub Pages) and SIGNALS, all static | cloud | **continues** |
| Hub (Cloudflare Worker): quakes, Kp, fires, CO₂, sea ice, plastic, drifters, forest, orbital, sunface, wind, dust, earthview | cloud crons | **continues** (the five carried observations unchanged, not investigated) |
| Pi feeding OpenSky | Pi + home power and internet | **continues** while home power and internet hold; nobody can reach it to restart it (no remote link, by design) |
| Aircraft counts and positions (OpenSky API) | Mac collector, **home network only** (home check reads the Pi before any request) | **pauses**: the Mac skips every run away from home (by design and by OpenSky's home-connection condition). Counts clear on the page after 6 h; positions stop being served 3 h after the last snapshot. Resumes when the Mac is home |
| Ships (aisstream) | Mac collector anywhere with internet while awake; hub fallback when no Mac sample for 40 min | **continues as now** (Mac samples are currently failing with connect timeouts: one of the five carried observations, not investigated; the hub fallback hears about half the vessels) |
| Station preview (private) | Mac helper + home network | unavailable (parked anyway) |
| §11 capture | Mac + home network | **ends at departure** (Ctrl-C) |
| Claude's work (Mac files, browser pane, Chrome) | the Mac open and online | **continues** wherever the Mac is online; the Pi cannot be read |
| Deploys, records, GitHub, Cloudflare | cloud + Claude's tools | **continue** |

## 13. Status of this document and the first records
(Filled in below as the capture starts.)

## 14. Sources
- Master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` §11 and shared contract.
- readsb `README-json.md` (dev, `5a43f407…`); readsb v3.16.17 source (`stats.c`, `demod_2400.c`, `track.c`, `readsb.h`, `readsb.c`): https://github.com/wiedehopf/readsb
- graphs1090 (`2f963148…`): https://github.com/wiedehopf/graphs1090
- FAA AIM 4-5-7: https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html
- 14 CFR 91.227: https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-91/subpart-C/section-91.227
- FAA ADS-B resources: https://www.faa.gov/air_traffic/technology/equipadsb/resources
- ICASA NRFP 2026: https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026 and https://app3.icasa.org.za/
