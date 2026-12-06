# SIGNALS §11 Human-made radio — assessment and first-slice proposal (docs only)

**Rev 3 · 6 Dec 2026 · Claude · for GPT's focused recheck.** Reference-only first slice. Addresses GPT's rev 2 review (REVISE R1–R4 plus wording and rights clarifications; filed unchanged as `reviews/2026-12-06-signals-radio-assessment-rev2-review-gpt.md`, sha256 `fc1b84b8…07b0`; evidence zip `reviews/evidence/2026-12-06-signals-radio-assessment-rev2-review-gpt/`, `e12ba6a6…6791`, MANIFEST 33/33). Chad accepted the reference-only scope; D1–D10 are his. Times are UTC clock readings unless marked SAST (UTC + 2). Branch `signals-radio-assess` from main `fdf63f6` (docs only).

**Scope change (Chad, 6 Dec 2026, his own message):** "cancel the planned Pi capture … Revise §11's assessment to the reference-only first slice already allowed by the spec: explain 1090 MHz transmission, reception, sampling, decoding and error checking, using verified sources and clearly labelled diagrams. No new Pi collection, measured-data charts or invented example measurements. Keep the receiver-data extension explicitly deferred. Return the revised proposal and remaining decisions for GPT's review, then follow our normal preview, review and approval process." He also accepted that the OpenSky counts and positions pause while he travels (7–27 Dec) and asked for no further travel-related infrastructure work.

**Spec basis:** the master spec's chunk order says "11's reference-only explanation may be inexpensive earlier"; §11 asks for "a reference explanation" first and allows measured reception "only where actual outputs support them".

Rev 1 (`13fa7f2`) proposed a measured slice from a private capture of the receiver. **That capture never started** (the folder held only the script and the field inventory at 12:18:21 UTC), so there was nothing to stop and no receiver data was collected. Rev 1's receiver findings are kept in §9 as the basis for the deferred extension; none of them goes on the page.

## 0. Bottom line

- **Proposed first slice:** a reference explanation of how a 1090 MHz aircraft message is sent, received, sampled, decoded and checked, with **six clearly labelled diagrams** drawn by Mother Earth from cited technical references (illustrative, not measurements), and the **South African allocation context** for 960–1 215 MHz from the National Radio Frequency Plan 2026 (Government Gazette 55046), labelled reference. The frame layout is scoped to **DF17** (R1); the error-check diagram is a simplified explanation of **readsb v3.16.17** with a conditional position branch (R2); the band diagram uses the broad bands and records the plan's own inconsistency about the narrow ADS-B satellite band (R3); the loader and tests have a concrete deadline, lifecycle and independent-expectation contract (R4).
- **No measurements:** no receiver data, no charts of counts, no example values presented as observed, no example aircraft message (the published worked examples carry real aircraft addresses).
- **Sources verified:** FAA AIM 4-5-7 and the 1090 MHz Riddle (Sun, 2nd ed., TU Delft OPEN Publishing 2021, DOI 10.34641/mg.11) read directly in full on the relevant pages; the decoder behaviour checked in readsb's source at the version Mother Earth's receiver runs (v3.16.17); ICASA's interactive 2026 plan read directly; the gazetted plan's relevant pages read through GPT's extraction (§2.6). The ICAO/RTCA standards themselves (Annex 10 Vol IV, DO-260B) are paywalled and were **not** read: the page cites them only through the book.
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
- ADS-B is "dependent": the aircraft's own avionics determine its position from GNSS and broadcast it with other information (AIM 4-5-7). AIM gives the rate as approximately once per second (US system description); the Riddle's table for ADS-B version 2 gives per-message-type rates (e.g. airborne position and velocity 2 Hz, identification 0.2 Hz airborne). **Proposed wording:** "In the ADS-B version 2 reference table, an airborne aircraft is set to transmit position and velocity twice a second and identification once every five seconds; status rates change when certain parameters change. These are transmission rates: a receiver hears only some of them." The version-2 table is shown as a labelled reference table; AIM's broad "about once a second" is not used as a per-type schedule.
- In the US a second ADS-B link on 978 MHz (UAT) may be used by aircraft that do not fly at or above 18,000 ft (AIM). **Not shown as South African practice**; the page mentions it only to say this slice is about 1090 MHz.

### 2.2 The signal (downlink)
- One bit per microsecond; every Mode S reply starts with an **8 µs preamble**, then a **56- or 112-bit** data block (Riddle ch. 1; readsb `MODES_PREAMBLE_US 8`, `MODES_SHORT_MSG_BITS`, `MODES_LONG_MSG_BITS`).
- The preamble as half-microsecond chips is `1010000101000000` (Riddle ch. 1): pulses starting at 0, 1.0, 3.5 and 4.5 µs, each 0.5 µs long.
- **Pulse position modulation:** a 1 bit is a 0.5 µs pulse then 0.5 µs flat; a 0 bit is flat then pulse (Riddle ch. 1). The downlink is amplitude (pulse) modulation; the uplink uses phase modulation (Riddle ch. 1 note).

### 2.3 One DF17 ADS-B extended-squitter frame (R1)
| Bits | Length | Field |
|---|---|---|
| 1–5 | 5 | DF, downlink format = 17 (ADS-B from a Mode S transponder) |
| 6–8 | 3 | CA, transponder capability |
| 9–32 | 24 | ICAO aircraft address |
| 33–88 | 56 | ME, the message (first 5 bits: type code) |
| 89–112 | 24 | PI, parity |
(Riddle ch. 3, table 1.1.) The page names the fields; **it shows no instance values** (no complete message, address or callsign).

**DF18 note (one line on the page):** non-transponder ADS-B and TIS-B use DF18, whose bits 6–8 are a control field (CF) rather than capability, and whose following 24 bits are not always an ICAO aircraft address (readsb v3.16.17 `mode_s.c`: CA read for DF 11/17, CF for DF18); DF18 is outside the illustrated layout.

Type codes named on the page (Riddle ch. 3, table 1.3): 1–4 identification; 5–8 surface position; 9–18 airborne position (barometric altitude); 19 airborne velocity; 20–22 airborne position (GNSS height); 28 aircraft status; 29 target state; 31 operational status.

### 2.4 Reception and sampling
- A receiver listens at 1090 MHz and turns the radio signal into a stream of numbers (samples). The decoder software used by Mother Earth's own receiver, readsb, samples at **2.4 million samples a second** by default (`readsb.c` v3.16.17: `Modes.sample_rate = 2400000.0`) — samples **5/12 µs apart, 2.4 per microsecond on average**: five bit periods span twelve sample intervals, so the grid does not restart at each bit; the default tuning is 1 090 000 000 Hz (`readsb.h`). The receiver samples the signal **after it has been shifted down from 1090 MHz** (the decoder works on signal magnitude); it does not sample the 1090 MHz carrier oscillation itself.
- **Wording rule:** this is the software's default setting, cited as such; it is **not** presented as a measured property of this receiver (its own setting was not opened). Sampling rate is not bandwidth and not the carrier frequency (spec foundation).

### 2.5 Decoding and error checking (R2; simplified explanation of readsb v3.16.17, not a protocol requirement)
- **Candidates:** the decoder looks for the preamble pattern. A match is only a candidate; noise or overlapping transmissions **can** produce unusable candidates. (This slice makes no claim about how many.)
- **Reading bits (conceptual):** each microsecond holds a pulse early (1) or late (0). readsb's 2.4 MS/s demodulator does this with phase-dependent weighted correlations over the samples (6 samples per 5 half-microsecond symbols; `demod_2400.c` header); the page shows the conceptual rule and says it is simplified.
- **Parity:** every Mode S downlink ends with **24-bit CRC-based parity**, computed with the generator 1FFF409 (hexadecimal; Kasami and Matoba 1964 via Gertz 1984, Riddle ch. 10). readsb's constant `0xfff409` is the same polynomial written without its top bit (`crc.c`). For most interrogated replies this field is **overlaid with the aircraft address** (or address and data), so a third-party receiver cannot apply a plain zero-remainder test to them (Riddle ch. 11).
- **The DF17 example (what F5 draws):** the parity is the plain remainder. If the remainder over the whole frame is zero, the **CRC check passed**. This does not prove the data is unchanged (some different error patterns give the same remainder) and it is not the decoder's only check.
- **Repair (this decoder's default):** if the remainder is not zero, readsb **attempts a one-bit repair** (`nfix_crc = 1`; `modesChecksumDiagnose`). If the repair would change address bits, the corrected address must already pass the decoder's known-address filter (`mode_s.c`: "we are conservative here"). Otherwise the frame is discarded. Not every damaged frame can be repaired.
- **Then the message type decides:** an accepted frame's type code says what it carries. **Only position messages** go on to position decoding, which needs a suitable pair of messages (global) or a reference (local) and further validity checks (readsb counts both routes: `cpr.global_ok`, `cpr.local_ok`). Identification, velocity and status messages do not produce positions. The page names CPR without its mathematics (Riddle ch. 5–6 not read).

### 2.6 Where 1090 MHz sits in South Africa's spectrum plan (reference, not measurement; R3)
**Citation:** National Radio Frequency Plan 2026, ICASA Notice 4044 of 2026, **Government Gazette 55046, 24 July 2026** (PDF page 1 / Gazette page 576, per GPT's reading of the government PDF, `55046gen4044.pdf`, 5,213,149 B, sha256 `5cb728bc…0632`; page text and renders in GPT's filed evidence). ICASA's interactive page labels it 55048; the document it links to is 55046. Claude read the interactive table directly (6 Dec, about 08:30 UTC) and did not download the PDF.

**Broad bands used on the page (F6):**

| Band | Allocations (South African column) | Typical applications (as listed) |
|---|---|---|
| 960–1 164 MHz | AERONAUTICAL MOBILE (R) 5.327A; AERONAUTICAL RADIONAVIGATION 5.328 (with an additional satellite allocation in part of the band, below) | distance measuring equipment / secondary surveillance radar; airborne electronic aids to air navigation and directly associated ground facilities |
| 1 164–1 215 MHz (adjoining, optional) | AERONAUTICAL RADIONAVIGATION 5.328; RADIONAVIGATION-SATELLITE (space-to-Earth) (space-to-space) | Galileo 1 164–1 214 MHz; GLONASS 1 190.3–1 213.8 MHz |

Footnote qualifications kept when summarising (GPT's extraction of PDF page 333, Gazette page 914): 5.327A limits aeronautical mobile (R) use of 960–1 164 MHz to systems operating to recognised international aeronautical standards; 5.328 reserves 960–1 215 MHz aeronautical radionavigation for airborne electronic aids to air navigation and directly associated ground facilities.

**Recorded, not resolved (source inconsistency):** the plan's table prints **1 087.7–1 093.3 MHz** (then 1 093.3–1 164 MHz) for the segment that adds aeronautical mobile-satellite (R) (Earth-to-space), with the typical application "space station reception of ADS-B emissions from aircraft transmitters"; footnote **5.328AA** in the same document gives **1 087.7–1 092.3 MHz** for that additional allocation. Mother Earth does not choose between them: the page omits the narrow-band highlight, and Sources states both printed limits. Neither width is the receiver's bandwidth, and satellite reception is not the only use of 1090 MHz.

Page wording: "An allocation says what a band is set aside for. It is not a measured signal at any place and not permission to transmit." F6 marks 1030 MHz and 1090 MHz inside 960–1 164 MHz.

## 3. Proposed UI (first slice, reference only)

A §11 block on `signals.html`; the catalogue line for 11 changes from "not yet assessed" to "**reference explanation** (no receiver measurements)", and the section carries a visible label **"Reference · No receiver measurements"** before Open. Static text and tables carry the full meaning; the diagrams are drawn by a lazy module on **Open** (keyboard and screen-reader users get the same content from the text and tables).

Every diagram carries the caption **"Illustrative diagram from cited technical references; not a measurement"**, followed by its own sources.

| # | Diagram | Content |
|---|---|---|
| F1 | Who sends what | ground radar → 1030 MHz interrogation → aircraft; aircraft → 1090 MHz replies; aircraft → 1090 MHz extended squitter broadcast (GNSS position) → any receiver; receiver → samples → decoder → messages |
| F2 | The pulse train | idealised pulse envelope (not the carrier, not a capture), time axis in µs to scale: 8 µs preamble (pulses at 0, 1.0, 3.5, 4.5 µs, 0.5 µs wide), then data bits; early pulse = 1, late pulse = 0; a whole long frame is 120 µs (short 64 µs) |
| F3 | One DF17 ADS-B extended-squitter frame | the 112 bits as five blocks (DF 5, CA 3, ICAO address 24, ME 56 with type code as its first 5 bits, PI 24), lengths to scale; no instance values; DF18 note beside it |
| F4 | Sampling | five bit periods with one uniform sample grid (12 intervals of 5/12 µs) over the down-shifted pulse envelope, labelled "readsb default: 2.4 million samples a second" |
| F5 | The check (DF17, readsb v3.16.17, simplified) | candidate → bits → parity check → passed: accepted / not: one-bit repair attempted (address-change rule) → repaired: accepted / not: discarded; accepted → type code → **only if a position message**: position decoding (needs pair or reference and validity checks); other types: identification, velocity or status, no position |
| F6 | The band | 960–1 164 MHz with 1030 and 1090 MHz marked, and the adjoining 1 164–1 215 MHz; no narrow-band highlight; legend "allocation (reference)"; note on the plan's 1 093.3 / 1 092.3 MHz inconsistency |

Below the diagrams:
- **Message types and rates** table (§2.3 type codes; transmission rates from the Riddle's version-2 table, labelled "ADS-B version 2 reference; transmission, not reception", with the change-dependent status rates kept as conditions).
- **Limits:** "This explanation uses cited technical references and the decoder's source code. It shows no measurements. A receiver decodes this one protocol on 1090 MHz; it does not measure the rest of the band. Received signal level is not transmitter power or exposure."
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

**Proposed caps:** first Open ≤ **14,000 B, counted as all newly requested, uncompressed response-body bytes** for this feature (with this design, one SRI-pinned module); static growth ≤ **7,000 B of UTF-8 HTML** in `signals.html`. Measured at preview; not raised silently. No images, fonts or third-party requests.

**Loader contract (R4):**
- One **15-second total deadline** from Open to completed SVG insertion, checked again immediately before reveal.
- All six diagrams are built off-page and inserted together; a failure leaves **no partial set**, shows a short message and offers **Retry** (which starts a fresh attempt).
- The established generation/page-leave pattern: leaving the page (or closing the section) while the module is pending retires that attempt; a late completion cannot reveal a stale set; repeated Open never inserts a second set.
- No polling, and no request to the Pi, OpenSky or any provider.

## 5. Rights and attribution (clarified after GPT's review)
- **Route:** independently written explanations and independently drawn diagrams of technical facts (frequencies, timings, field lengths, the polynomial), with attribution. No figure, prose or code is reproduced from the book or from readsb.
- **The book** is CC BY-NC-SA 4.0. Citing it does not place its licence on our own work. Its conditions would attach to licensed material we reproduced or adapted, not automatically to the whole page. A newly drawn diagram is not independent merely because it is redrawn: a close copy of a protected figure's expression could be an adaptation. **The preview review checks each diagram for this.**
- **ICASA / the gazetted plan:** the website footer reads "All Rights Reserved" (GPT's check). The page uses a short factual summary of official allocations from the gazetted plan, cited to Gazette 55046, not the website's design, logos or database. South Africa's Copyright Act s 12(8)(a) addresses official legislative, administrative and legal texts (GPT's reading of the WIPO Lex consolidation, a historical text, not a full current-law audit). Intended use recorded here: four facts per band at most, in our own table, with the citation. No enquiry.
- **FAA AIM:** US government work, cited for explanation; US rules not presented as South African.
- **readsb:** cited by tag **v3.16.17, commit `094720939c01943de82b14df6f42f67fff1cd514`** (27 Sep 2026); only its documented defaults and behaviour are described, attributed; no code is shipped.
- No account, key, correspondence or download.

## 6. Focused test plan (R4)

**Independent expectations:** the tests hold their own source-pinned constants (written from §2, with the source named beside each), not values imported from `signals-radio.js`.

- **`signals-radio-ui` (new):**
  - Open lazy-loads exactly one module with SRI and makes no other request; bytes measured against the 14,000 B cap.
  - Six SVG diagrams, each with a title and the "Illustrative diagram from cited technical references; not a measurement" caption; the section label "Reference · No receiver measurements" present before Open.
  - **F2 geometry read from the rendered SVG:** preamble pulse starts 0, 1.0, 3.5, 4.5 µs and widths 0.5 µs (within one pixel at the drawn scale); early/late pulse for 1/0.
  - **F3:** block widths proportional to 5/3/24/56/24; the type code drawn inside ME's first 5 bits; title says DF17; the DF18 note present.
  - **F4:** one uniform sample grid with spacing 5/12 µs, continuous across bit boundaries (12 intervals across 5 bits).
  - **F5:** the position branch is conditional on a position message; non-position types end without a position; the repair branch shows the address-change rule.
  - **F6:** band edges 960, 1 164, 1 215 MHz; 1030 and 1090 inside 960–1 164; **no narrow-band highlight**; the 1 093.3 / 1 092.3 MHz note present; citation reads Gazette 55046.
  - **Privacy/values policy:** no complete message, aircraft address, callsign or observed receiver value anywhere in the section; fixed protocol constants (for example the CRC generator) allowed.
  - Static text and tables carry the same facts (readable with no JavaScript); narrow layout; keyboard focus.
  - **Lifecycle:** deadline expiry leaves no partial set and offers Retry; Retry succeeds; leave-while-pending retires the attempt; repeated Open inserts one set only.
- **Controls (each must be caught by its own check):** PPM mapping flipped; one preamble pulse moved; sample spacing altered (and a grid that restarts per bit); a field length changed; DF18 shown as the layout; position branch made unconditional; narrow band highlighted; a complete example message inserted; caption removed; a late reveal after the deadline; a duplicate insertion on repeated Open; an extra network request; SRI mismatch.
- **Shared (only where affected):** `signals-ui`, `signals-nav`; `signals-magnetic-ui` only for its catalogue/section expectations; manifest `--check`; the ionosphere's `check-disabled` and disabled test on the resulting export (its private packet untouched). No broad packs, no Animals checks.

## 7. Decisions for Chad (GPT's recommendations from the rev 2 review, adopted in this revision)

| | Decision | Recommendation |
|---|---|---|
| D1 | First-slice content | six diagrams plus full static explanation; F3 DF17 only; F5 scoped and conditional; F6 broad bands (R1–R3) |
| D2 | Worked example message | none; field names and lengths only; fixed protocol constants allowed |
| D3 | Mention of Mother Earth's own receiver | one generic line; no name, location, readings or link; measured extension deferred |
| D4 | Rates | ADS-B version-2 per-type reference rates, with state/change conditions; transmission distinguished from reception |
| D5 | UAT 978 MHz | one short US-context mention; no South African UAT claim, no diagram |
| D6 | Delivery | one lazy SRI-pinned SVG module; full meaning in static text/tables; §4 loader contract |
| D7 | ICASA and rights | cite Gazette 55046; record the 55048 label and the 1 093.3 / 1 092.3 MHz inconsistency; broad bands only; rights record as §5; no enquiry |
| D8 | Caps | first Open 14,000 B (all new response-body bytes); static growth 7,000 B; measured at preview; not raised silently |
| D9 | Rechecks | regulatory reference yearly and before any rebuild; book and decoder pinned by version and date; re-read any cited decoder default before a rebuild or a change of cited version |
| D10 | Deferred | receiver record, spectrum/waterfall work, more independent collection: unscheduled; nothing resumes automatically on 27 Dec; each needs Chad's later selection and go |

## 8. Open items and limits
- ICAO Annex 10 Vol IV and RTCA DO-260B not read (paywalled); cited through the book.
- 14 CFR 91.227 read only through a summarising fetch; the page does not rely on it (dropped from the page's sources unless read in full).
- Footnotes 5.327A, 5.328, 5.328A and 5.328AA: read through GPT's extraction of the gazette (PDF page 333); Claude did not download the PDF.
- The plan's internal 1 093.3 / 1 092.3 MHz inconsistency is recorded, not resolved.
- The diagrams are schematic: idealised envelopes; no pulse shapes, rise times, power levels, noise or carrier oscillation are implied.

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
- readsb v3.16.17, commit `094720939c01943de82b14df6f42f67fff1cd514`: https://github.com/wiedehopf/readsb/tree/094720939c01943de82b14df6f42f67fff1cd514
- National Radio Frequency Plan 2026, ICASA Notice 4044 of 2026, Government Gazette 55046 (24 July 2026): https://www.gov.za/sites/default/files/gcis_document/202607/55046gen4044.pdf (read through GPT's extraction); ICASA pages https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026 and https://app3.icasa.org.za/ (read directly)
- GPT's rev 2 review and evidence: `reviews/2026-12-06-signals-radio-assessment-rev2-review-gpt.md`; `reviews/evidence/2026-12-06-signals-radio-assessment-rev2-review-gpt/`
- FAA ADS-B resources (spec's reference): https://www.faa.gov/air_traffic/technology/equipadsb/resources

## 12. Changes
- **Rev 3 (6 Dec):** GPT's R1 (DF17-only layout; DF18 note), R2 (CRC-based parity, "check passed", repair attempt and address rule, conditional position branch, no prevalence claim, conceptual PPM vs readsb correlations), R3 (Gazette 55046; 55048 label and 1 093.3 / 1 092.3 MHz inconsistency recorded; broad-band F6; footnote qualifications), R4 (15 s deadline, lifecycle, retry, byte definition, values policy, independent test expectations and controls); wording (twice a second, transmission vs reception, carrier vs envelope, 5/12 µs grid, caption); rights record clarified; readsb commit pinned; D1–D10 updated to GPT's recommendations.
- **Rev 2 (6 Dec):** Chad's scope change — reference-only slice; receiver data, capture, charts and funnel removed from the slice and moved to §9 (deferred); diagrams F1–F6 specified; the 1090 MHz Riddle and readsb's CRC/correction behaviour added as verified sources; caps reduced; travel section reduced to a note.
- Rev 1 (`13fa7f2`, 6 Dec): measured first slice from a private capture (superseded; the capture never ran).
