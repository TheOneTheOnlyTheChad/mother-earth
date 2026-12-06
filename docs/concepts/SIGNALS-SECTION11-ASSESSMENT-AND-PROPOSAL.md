# SIGNALS §11 Human-made radio — assessment and first-slice proposal (docs only)

**Rev 2 · 6 Dec 2026 · Claude · for GPT's review.** Reference-only first slice. Times are UTC clock readings unless marked SAST (UTC + 2). Branch `signals-radio-assess` from main `fdf63f6` (docs only).

**Scope change (Chad, 6 Dec 2026, his own message):** "cancel the planned Pi capture … Revise §11's assessment to the reference-only first slice already allowed by the spec: explain 1090 MHz transmission, reception, sampling, decoding and error checking, using verified sources and clearly labelled diagrams. No new Pi collection, measured-data charts or invented example measurements. Keep the receiver-data extension explicitly deferred. Return the revised proposal and remaining decisions for GPT's review, then follow our normal preview, review and approval process." He also accepted that the OpenSky counts and positions pause while he travels (7–27 Dec) and asked for no further travel-related infrastructure work.

**Spec basis:** the master spec's chunk order says "11's reference-only explanation may be inexpensive earlier"; §11 asks for "a reference explanation" first and allows measured reception "only where actual outputs support them".

Rev 1 (`13fa7f2`, not pushed) proposed a measured slice from a private capture of the receiver. **That capture never started** (the folder held only the script and the field inventory at 12:18:21 UTC), so there was nothing to stop and no receiver data was collected. Rev 1's receiver findings are kept in §9 as the basis for the deferred extension; none of them goes on the page.

## 0. Bottom line

- **Proposed first slice:** a reference explanation of how a 1090 MHz aircraft message is sent, received, sampled, decoded and checked, with **six clearly labelled diagrams** drawn by Mother Earth from published specifications (illustrative, not measurements), and the **South African allocation** for 960–1 215 MHz from ICASA's 2026 plan, labelled reference.
- **No measurements:** no receiver data, no charts of counts, no example values presented as observed, no example aircraft message (the published worked examples carry real aircraft addresses).
- **Sources verified:** FAA AIM 4-5-7 and the 1090 MHz Riddle (Sun, 2nd ed., TU Delft OPEN Publishing 2021, DOI 10.34641/mg.11) read directly in full on the relevant pages; the decoder behaviour checked in readsb's source at the version Mother Earth's receiver runs (v3.16.17); ICASA's interactive 2026 plan read directly. The ICAO/RTCA standards themselves (Annex 10 Vol IV, DO-260B) are paywalled and were **not** read: the page cites them only through the book.
- **Estimated bytes (to measure at preview):** lazy module about 10–12 KB on Open, no data file, no images, no third-party requests; `signals.html` about +5 KB; `sources.html` about +2.5 KB.
- **Deferred, explicitly:** any receiver-data extension (§9), a spectrum/waterfall project, any change to the Pi or collectors.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Records read | Master spec §11, access audit and shared contract; `SIGNALS-SCOPE-AND-SEQUENCE.md`; station spec and A1 record (`cape-town-station-rc` `8012a0f`); parked public proposal (`cape-town-public-proposal` `3608a5c`); START-HERE §1–§2 |
| References read directly (browser pane, full text) | FAA AIM 4-5-7; the 1090 MHz Riddle chapters 1 (Introduction), 3 (ADS-B basics), 10 (Error control), 11 (Mode S basics); ICASA interactive NRFP 2026 (960–1 215 MHz rows) |
| References via summarising fetch only (discovery) | 14 CFR 91.227 (eCFR); FAA ADS-B resources page; the book's landing page (title, edition, licence, DOI) |
| Source code read | readsb tag **v3.16.17** (`readsb.c`, `readsb.h`, `mode_s.c`, `crc.c`, `demod_2400.c`, `stats.c`, `track.c`) |
| Receiver (6 Dec, rev 1, read-only) | version, SDR type and output fields read; **not used on the page** (§9) |
| Bytes retained | none for this slice. Private Mac folder `_source-data/signals-radio/` holds only the unused capture script and a field-name inventory (§9.3) |

## 2. What the page would explain (verified statements and their sources)

### 2.1 Two frequencies, two directions
- Secondary surveillance radar on the ground **interrogates on 1030 MHz**; the aircraft transponder **replies on 1090 MHz** (Riddle ch. 1 and ch. 11).
- **Extended squitter** messages are broadcast on 1090 MHz **without being asked**; ADS-B uses them (Riddle ch. 1: uplink formats 17–19 are unused because the matching downlink messages are broadcast automatically; AIM 4-5-7: 1090 MHz transponders with ADS-B "extend the transponder message sets", known as 1090ES).
- ADS-B is "dependent": the aircraft's own avionics determine its position from GNSS and broadcast it with other information (AIM 4-5-7). AIM gives the rate as approximately once per second (US system description); the Riddle's table for ADS-B version 2 gives per-message-type rates (e.g. airborne position and velocity 2 Hz, identification 0.2 Hz airborne). **Proposed wording:** "several times a second for position and velocity while airborne; less often for identity and status (rates depend on message type and version)", citing the Riddle's table, with AIM's "about once a second" not repeated as if exact.
- In the US a second ADS-B link on 978 MHz (UAT) may be used by aircraft that do not fly at or above 18,000 ft (AIM). **Not shown as South African practice**; the page mentions it only to say this slice is about 1090 MHz.

### 2.2 The signal (downlink)
- One bit per microsecond; every Mode S reply starts with an **8 µs preamble**, then a **56- or 112-bit** data block (Riddle ch. 1; readsb `MODES_PREAMBLE_US 8`, `MODES_SHORT_MSG_BITS`, `MODES_LONG_MSG_BITS`).
- The preamble as half-microsecond chips is `1010000101000000` (Riddle ch. 1): pulses starting at 0, 1.0, 3.5 and 4.5 µs, each 0.5 µs long.
- **Pulse position modulation:** a 1 bit is a 0.5 µs pulse then 0.5 µs flat; a 0 bit is flat then pulse (Riddle ch. 1). The downlink is amplitude (pulse) modulation; the uplink uses phase modulation (Riddle ch. 1 note).

### 2.3 The message (112-bit extended squitter)
| Bits | Length | Field |
|---|---|---|
| 1–5 | 5 | DF, downlink format (17 for transponder ADS-B; 18 for non-transponder ADS-B and TIS-B) |
| 6–8 | 3 | CA, transponder capability |
| 9–32 | 24 | ICAO aircraft address |
| 33–88 | 56 | ME, the message (first 5 bits: type code) |
| 89–112 | 24 | PI, parity |
(Riddle ch. 3, table 1.1.) The page names the fields; **it shows no values**.

Type codes named on the page (Riddle ch. 3, table 1.3): 1–4 identification; 5–8 surface position; 9–18 airborne position (barometric altitude); 19 airborne velocity; 20–22 airborne position (GNSS height); 28 aircraft status; 29 target state; 31 operational status.

### 2.4 Reception and sampling
- A receiver listens at 1090 MHz and turns the radio signal into a stream of numbers (samples). The decoder software used by Mother Earth's own receiver, readsb, samples at **2.4 million samples a second** by default (`readsb.c` v3.16.17: `Modes.sample_rate = 2400000.0`) — **2.4 samples per microsecond, so about 2.4 samples per bit**; the default tuning is 1 090 000 000 Hz (`readsb.h`).
- **Wording rule:** this is the software's default setting, cited as such; it is **not** presented as a measured property of this receiver (its own setting was not opened). Sampling rate is not bandwidth and not the carrier frequency (spec foundation).

### 2.5 Decoding and error checking
- The receiver looks for the preamble pattern; a match is only a **candidate** (most candidates are noise or overlapping signals).
- It reads the bits by comparing the two halves of each microsecond (pulse position).
- **Error check:** every Mode S downlink ends with a 24-bit CRC remainder. The receiver divides the received message by the generator polynomial and checks the remainder (Riddle ch. 10). Generator: 1FFF409 hexadecimal, from Kasami and Matoba (1964) via Gertz (1984) (Riddle ch. 10); readsb uses the same polynomial (`crc.c`, `MODES_GENERATOR_POLY 0xfff409`, the low 24 bits).
- For ADS-B (DF 17/18) the parity is the plain remainder; for most other Mode S replies it is overlaid with the aircraft address, so a third-party receiver recovers the address rather than checking it directly (Riddle ch. 11).
- **Correction:** readsb by default corrects a **single-bit** error in DF 17/18 messages (`nfix_crc = 1`; `modesChecksumDiagnose`), and accepts a corrected message whose address changed only if that address is already known (`mode_s.c`: "we are conservative here"). The page states this as **this decoder's behaviour**, not as a protocol requirement.
- Only after the check are positions decoded from compact position reports, either from a pair of messages (global) or relative to a known reference (local) — readsb counts both routes separately (`cpr.global_ok`, `cpr.local_ok`). The page names this step without explaining the CPR mathematics (Riddle ch. 5–6 not read for this revision).

### 2.6 Where 1090 MHz sits in South Africa's spectrum plan (reference, not measurement)
ICASA National Radio Frequency Plan 2026, interactive table (read directly, about 08:30 UTC 6 Dec). The site cites Government Gazette 55048, Notice 4044 of 24 July 2026; the linked PDF's file name reads 55046 (discrepancy recorded; the 63.96 MB PDF was not downloaded).

| SA band | SA allocations (as listed) | Typical applications (as listed) |
|---|---|---|
| 960–1 087.7 MHz | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL RADIONAVIGATION 5.328 | distance measuring equipment / secondary surveillance radar; airborne aids to air navigation and ground facilities |
| **1 087.7–1 093.3 MHz** | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL MOBILE-SATELLITE (R) (Earth-to-space); AERONAUTICAL RADIONAVIGATION 5.328 | space station reception of ADS-B emissions from aircraft transmitters; airborne aids to air navigation |
| 1 093.3–1 164 MHz | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL RADIONAVIGATION 5.328 | airborne aids to air navigation |
| 1 164–1 215 MHz | AERONAUTICAL RADIONAVIGATION 5.328; RADIONAVIGATION-SATELLITE (space-to-Earth) (space-to-space) | Galileo 1 164–1 214 MHz; GLONASS 1 190.3–1 213.8 MHz |

The first three rows carry the note "Resolution 425 (Rev. WRC-19) applies". Footnotes not opened. Page wording: "An allocation says what the band is set aside for. It is not a measured signal at any place and not permission to transmit." The interrogation frequency (1030 MHz) falls in the first row; the page marks 1030 and 1090 on the strip.

## 3. Proposed UI (first slice, reference only)

A §11 block on `signals.html`; the catalogue line for 11 changes from "not yet assessed" to "**reference explanation** (no receiver measurements)". Static text and tables carry the full meaning; the diagrams are drawn by a lazy module on **Open** (keyboard and screen-reader users get the same content from the text and tables).

Every diagram carries the caption prefix **"Diagram (illustrative, drawn from the published specification; not a measurement)"**.

| # | Diagram | Content |
|---|---|---|
| F1 | Who sends what | ground radar → 1030 MHz interrogation → aircraft; aircraft → 1090 MHz replies; aircraft → 1090 MHz extended squitter broadcast (GNSS position) → any receiver; receiver → samples → decoder → messages |
| F2 | The pulse train | time axis in µs, to scale: 8 µs preamble (pulses at 0, 1.0, 3.5, 4.5 µs, 0.5 µs wide) then the first data bits; PPM rule shown for one 1 and one 0 |
| F3 | Inside one message | the 112 bits as five blocks (DF 5, CA 3, address 24, ME 56 with type code 5, PI 24), lengths to scale; **no values** |
| F4 | Sampling | three bit periods with sample ticks at 2.4 per µs, labelled "readsb default 2.4 million samples a second" |
| F5 | The check | flow: preamble candidate → bits → CRC remainder → zero: accepted; non-zero: one-bit repair attempted (this decoder, DF 17/18) → repaired: accepted (with the conservative rule) / not: discarded; then position decoding |
| F6 | The band | 960–1 215 MHz strip from §2.6 with 1030 and 1090 marked and the 1 087.7–1 093.3 MHz segment highlighted; legend "allocation (reference)" |

Below the diagrams:
- **Message types and rates** table (§2.3 type codes; rates from the Riddle's version-2 table, labelled with version).
- **Limits:** "This explanation uses published specifications and the decoder's source code. It shows no measurements. A receiver decodes this one protocol on 1090 MHz; it does not measure the rest of the band. Received signal level is not transmitter power or exposure."
- **"Coming later (not yet assessed for release)":** one line saying Mother Earth's own receiver uses this method and that showing its decoding record is a separate, later step. No receiver name, location, numbers or link.
- No audio, no map, no animation (static SVG; reduced motion irrelevant).

## 4. Files and byte estimates (measured at preview)

| File | Change | Estimate |
|---|---|---|
| `signals-radio.js` (new; lazy, SRI-pinned; loaded on Open) | draws F1–F6 as inline SVG from constants; no fetches | ~10–12 KB |
| `signals.html` | §11 block: text, two tables (fields, rates), band table, limits, Open button, catalogue line | ~+5 KB |
| `sources.html` | `#signals-radio`: FAA AIM 4-5-7; the 1090 MHz Riddle (DOI, licence); ICASA NRFP 2026 (gazette reference and discrepancy); readsb v3.16.17 (definitions of defaults) | ~+2.5 KB |
| `phase1/signals-radio-ui.test.cjs` (new) | UI suite | tooling |
| `phase1/signals/release_manifest.mjs` | none expected (no asset folder; the new root module is covered by the base manifest's root list: to confirm at build) | — |
| `REGISTER.md` | reference-only entry (no data source) | at release |

**Proposed caps:** first Open ≤ 14,000 B (module only, one request); static growth (`signals.html`) ≤ 7,000 B. No images, no fonts, no third-party requests.

## 5. Rights and attribution
- **Facts** (frequencies, timings, field lengths, polynomial) are restated in our own words and drawn as our own diagrams. **No figure or text is copied** from the book: it is CC BY-NC-SA 4.0, and copying or adapting its figures would bring ShareAlike and non-commercial conditions onto the page; citing it does not.
- FAA AIM and eCFR are US government works, cited for explanation; the page does not present US rules as South African.
- ICASA: a public regulatory reference, cited and summarised in four rows; **ICASA's site reuse terms are still to be read before the build** (D7).
- readsb is GPL software; we quote no code, only its documented defaults, attributed.
- No account, key, correspondence or download.

## 6. Focused test plan

- **`signals-radio-ui` (new):** Open lazy-loads exactly one module with SRI and makes no other request; six SVG diagrams with titles and the "illustrative … not a measurement" caption; F2's pulse positions equal the constants (0, 1.0, 3.5, 4.5 µs; widths 0.5 µs) and the axis is in µs; F3's block widths proportional to 5/3/24/56/24 and **no hexadecimal values** anywhere in the section; F4 tick spacing 1/2.4 µs; F6 band edges equal the §2.6 table and 1030/1090 sit in the right rows; text tables carry the same facts (keyboard and no-JS readable); catalogue line wording; narrow layout; failure states (module missing, SRI mismatch, timeout) leave the static text intact.
- **Breaks (each caught by its own check):** a preamble pulse moved; a field length changed; a hex value inserted; caption prefix removed; a band edge changed; an extra network request; SRI mismatch.
- **Shared (catalogue line and navigation change):** `signals-ui`, `signals-nav`, `signals-magnetic-ui` (catalogue/about pins), manifest `--check`; the ionosphere's `check-disabled` and disabled test (they scan the tree). No Animals checks.

## 7. Decisions for Chad and GPT (recommendations first)

| | Decision | Recommendation |
|---|---|---|
| D1 | First-slice content | §2 explanation + F1–F6 + two tables + band table (§3) |
| D2 | Worked example message | **none** (published examples carry real aircraft addresses; the slice uses field names only) |
| D3 | Mention of Mother Earth's own receiver | one line, no name/location/numbers, saying a measured extension is separate and later |
| D4 | Transmission-rate wording | per-type rates from the Riddle's version-2 table, labelled; AIM's "about once a second" not used as an exact figure |
| D5 | UAT 978 MHz | named once as US practice, not shown on the SA strip |
| D6 | Diagram delivery | lazy module drawing SVG on Open; full meaning in static text/tables |
| D7 | ICASA reuse | read ICASA's site terms before the build; cite gazette and note the 55048/55046 discrepancy |
| D8 | Caps | first Open ≤ 14,000 B; static growth ≤ 7,000 B (estimates; measured at preview) |
| D9 | Rechecks | ICASA plan yearly and before any rebuild; readsb defaults re-read if the receiver's version changes before the deferred extension |
| D10 | Deferred items (named, not scheduled) | receiver decoding record (§9); spectrum/waterfall project (needs IQ/spectral samples and other equipment or feeder interruption); a more independent home setup for collection, after Chad returns on 27 Dec |

## 8. Open items and limits
- ICAO Annex 10 Vol IV and RTCA DO-260B not read (paywalled); cited through the book.
- 14 CFR 91.227 read only through a summarising fetch; the page does not rely on it (dropped from the page's sources unless read in full).
- ICASA footnotes 5.327A, 5.328, 5.328AA not opened.
- The diagrams are schematic: no pulse shapes, rise times, power levels or noise are implied.

## 9. Deferred: receiver-data extension (not part of this slice)
Kept so the later step does not start from zero. **Nothing here is shown on the page.**

### 9.1 What the receiver exposes (read-only, 6 Dec 2026, 08:25:59 to about 08:35 UTC, Chad's Chrome)
- readsb `3.16.17` on an RTL-SDR (Raspberry Pi 4, ADS-B Feeder Image v3.0.15). `stats.json` gives exact per-window counters (1, 5, 15 minutes and since start): preambles, bad, unknown address, accepted with 0/1 bits corrected, valid messages, positions, mean signal/noise/peak in dBFS. graphs1090 serves only rendered PNGs; no numeric history is reachable without a shell or backup (out of scope).
- In v3.16.17 every detected preamble is counted exactly once as bad, unknown address or accepted; one live minute reconciled exactly (1,031,545 + 410,171 + 8,557 + 621 = 1,450,894).
- Location-revealing outputs (`receiver.json` coordinates, `outline.json`, `aircraft.json`, range graphs) stay out under the existing rules.

### 9.2 Preconditions before any extension is proposed
Chad's selection and go; a privacy-consistent capture plan agreed at the time (the rev 1 plan: dedupe, interval checks, the identity check per window, gaps kept); the home-setup question he will assess after 27 Dec.

### 9.3 Private files currently on the Mac (`_source-data/signals-radio/`, outside Git)
`capture-stats.sh` (4,933 B, `3c5c5a7c…c82a`; **never run**) and `field-inventory.json` (4,604 B, `5efb272a…cb5a`; names only). Kept for the deferred step; can be moved to `_to_delete/` at close-out if Chad prefers.

## 10. Travel note (for the record; no action)
Chad is away 7–27 Dec with the MacBook; the Pi stays powered at home. The OpenSky aircraft counts and positions pause while he is away (accepted by Chad); the site, hub cloud jobs and SIGNALS continue; the Pi keeps feeding OpenSky while home power and internet hold. No travel-related infrastructure work is proposed.

## 11. Sources
- Master spec `docs/concepts/SIGNALS-MASTER-SPEC-REV1-2026-11-25.md` (§11, chunk order, shared contract).
- FAA, Aeronautical Information Manual, 4-5-7: https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html
- J. Sun, *The 1090 Megahertz Riddle: A Guide to Decoding Mode S and ADS-B Signals*, 2nd ed., TU Delft OPEN Publishing, 2021, DOI 10.34641/mg.11, CC BY-NC-SA 4.0: https://mode-s.org/1090mhz/ (chapters 1, 3, 10, 11 read)
- readsb v3.16.17: https://github.com/wiedehopf/readsb (tag v3.16.17)
- ICASA NRFP 2026: https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026 and https://app3.icasa.org.za/
- FAA ADS-B resources (spec's reference): https://www.faa.gov/air_traffic/technology/equipadsb/resources

## 12. Changes
- **Rev 2 (6 Dec):** Chad's scope change — reference-only slice; receiver data, capture, charts and funnel removed from the slice and moved to §9 (deferred); diagrams F1–F6 specified; the 1090 MHz Riddle and readsb's CRC/correction behaviour added as verified sources; caps reduced; travel section reduced to a note.
- Rev 1 (`13fa7f2`, 6 Dec, not pushed): measured first slice from a private capture (superseded; the capture never ran).
