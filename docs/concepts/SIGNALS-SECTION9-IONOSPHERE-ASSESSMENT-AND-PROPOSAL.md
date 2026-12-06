# SIGNALS section 9 (ionosphere subchunk): one documented ionogram image. Assessment and bounded proposal (rev 2.1: GPT's rev 2 recheck PASS, 27/27; wording tidy and RMI pin; Chad accepted D1–D11 as GPT recommended, 6 Dec)

6 Dec 2026 · Claude · docs only. No build, page, hub, account, merge or deployment. Times are UTC clock readings from tool output (SAST = UTC + 2). The magnetic part of section 9 is live and closed; this is the separate ionosphere subchunk.

- **Chad's go (6 Dec):** "Go: SIGNALS §9 ionosphere—bounded docs-only assessment of one documented ionogram image. Reuse your completed orientation checks, with attribution; no new full live sweep." Start from GIRO/DIDBase and Rules of the Road; verify access and reuse for the actual image and for Mother Earth as his personal control centre, currently publicly reachable during development; establish provenance, time, axes and units, processing state, automatic vs manual interpretation, quality limits, acknowledgement and transformations; propose a guided explanation of transmitted frequency and virtual height (not true altitude), separating observed traces from derived quantities; state files and sizes before downloading. No account requests, correspondence, bulk numerical acquisition, hardware or hub change. Numerical DIDBase/SAOExplorer access is separate scope. §11, §12A and 12B G8 stay unselected; the five hub observations stay uninvestigated.
- **Orientation reused (Claude, 5 Dec, not repeated):** main `d877630`; live manifest `50b4e574…7f3a` gate true, 154/154 (12:28:02–12:29:00 UTC); hub 0.6.25 (12:28:13 UTC; five jobs not ok: opensky-bbox, history:drifter-fixes, firms:recovery, ships, and drifters HTTP 500). `git ls-remote` on 6 Dec still gave main `d877630`.
- **Download go:** Chad, in chat, "yes download", after a five-item proposal (estimate ≤ 400 KB). Saved: 7 files, **212,104 B** (§2). **No new download for rev 2.**
- **GPT's review of rev 1 (candidate `bcc88c8`):** feasibility PASS; assessment and proposal REVISE before a build:
  - **R1:** state an unresolved inconsistency in the rights wording, not an established prohibition;
  - **R2:** the multiple-echo demonstration and the height wording;
  - **R3:** keep quality, overlays and uncertainty within the evidence;
  - plus **C1–C5** (redaction guard, RMI citation, flare citation, Kp scope, complete delivery cost).
  - Custody: 31/31 checks passed.
  - Filed unchanged: `reviews/2026-12-06-signals-ionosphere-assessment-review-gpt.md` (sha256 `b7cdd39e…b9bc`, equal to the Mac copy and to its zip member). Zip: `reviews/evidence/2026-12-06-signals-ionosphere-assessment-review-gpt/SIGNALS-IONOSPHERE-ASSESSMENT-REVIEW-EVIDENCE-2026-12-06.zip` (`282cf83d…6ee1`); all 10 MANIFEST entries matched by size and sha256.
- **GPT's focused recheck of rev 2 (`004766c`): PASS at assessment level, 27/27.** Filed unchanged: `reviews/2026-12-06-signals-ionosphere-assessment-rev2-recheck-gpt.md` (`c32b15dd…a42a`) with its zip (`8ca7823a…c41e`; 12/12 MANIFEST; no GIRO bytes). Remaining points, addressed in rev 2.1: call the ratios **matched 0.5 MHz frequency-bin readings**, say **"about twice the delay, consistent with a repeated trip"**, do not treat pixel quantisation as a total uncertainty, and pin the exact RMI table and page before any detailed table is published (§11).
- **Chad's decisions (6 Dec):** "I accept GPT's D1–D11 recommendations in its rev 2 recheck, including proceeding with the build while provider clarification is pending." The build go is for a **bounded preview**: the real-image experience built and tested locally from the retained Mac source, its image and image-specific payload kept out of public Git history and public build artifacts, plus a **disabled release export** (feature absent from the public UI and navigation, no pending assets, zero GIRO or ionosphere payload requests; synthetic fixtures in committed tests). Activation follows the providers' reply, a focused review of the permitted content and credits, and Chad's own Approve line for an exact candidate.
- **Enquiry sent by Chad (6 Dec, 07:08 SAST, his own send):** to the GIRO/LGDC technical contact listed in the Rules of the Road, copied to SANSA data access. Subject: "One Grahamstown ionogram for my personal, noncommercial Mother Earth control centre". The text is GPT's unsent draft, as Chad sent it.
  - It asks whether the A1 image may be hosted on the site and kept in the repository (original PNG or pixel-identical lossless WebP), with separately labelled overlays, full acknowledgement, and a few quoted autoscaled values.
  - It asks whether visitors need accounts, and how to obtain any separate permission and credit wording.
  - Record: Mac `research/signals-correspondence/2026-12-06-giro/CORRESPONDENCE-LOG.md` (addresses are kept there, not in this repository). **No reply yet; no permission assumed; no follow-up without Chad.**
- **Evidence:** `reviews/evidence/2026-12-06-signals-iono-assessment/`
  - `acquisition-and-retrieval.json` (unchanged);
  - `source-pages.json` (unchanged);
  - `measure_iono_sample.py` (rev 2, C1: refuses a list whose requester IP is not redacted, and outputs only a redaction flag) → `iono-assessment-results.json` (rev 2, sha256 `65fcf6b7…6c6b`; the only change from rev 1 is `RequesterIp` → `requester_ip_redacted: true`);
  - **`measure_iono_traces.py` → `iono-trace-results.json` (new, R2; sha256 `884aa0b8…32a4`)**: the same-frequency comparison in §5.3.
  - Both scripts ran twice with identical output. A control list with an unredacted test address (a documentation-range IP, not retained) was refused.
  - **The GIRO bytes (3 PNG, 3 lists) are not in this repository.** They are on the Mac only, pending the providers' answer.

## 0. Bottom line

- **Feasible to read and explain. Publishing the real image waits on the providers' answer.** Chad's enquiry went out on 6 Dec. The recommended route is the real image if GIRO/LGDC and SANSA clear it, with Mother Earth's own illustrative diagram as the fallback (D2). No build in the meantime.
- **Image:** GIRO **Grahamstown (Makhanda), URSI code GR13L**, a SANSA-operated Digisonde DPS-4D at 33.3° S 26.5° E. **2 May 2024, 10:25:00 UT** (12:25 SAST; about 12:11 local mean solar time). **Autoscaled by ARTIST-5** (the image reads "Auto: Artist5"; the list's Scaler field is "unknown"), with C-level **11**, the best band (confidence score 81–100). 900 × 600 PNG, **66,135 B**, sha256 `21eb509a…5aad`.
  - It is a clear daytime example: an E trace near 100 km, F-region ordinary (O) and extraordinary (X) traces, and the O trace's virtual height rising steeply towards about 11.3 MHz.
  - **Matched 0.5 MHz frequency-bin readings** (§5.3): one higher trace sits at **about twice the delay** of the O trace in every bin from 6.5 to 10.5 MHz (bin ratios 1.96–2.03), **consistent with a repeated trip**. Another sits at **2.80–2.98×** over 8.5–10.5 MHz, consistent with a third trip. A third arc, near 440–465 km, is at only 1.34–1.43× and **stays unlabelled**.
  - Geomagnetic context (GFZ definitive Kp, CC BY 4.0): **Kp 3+ (3.333) for the 09–12 UTC interval**. That is planetary three-hour context, not a local quality measure. It was unsettled, not stormy; activity rose later that day (Kp 5 for 12–15 UTC, 7− for 15–21 UTC).
- **Access:** anonymous and public through GIRO's IonoWeb portal (no account, no key). The back-end lists echo the requester's IP address. It was removed before anything was kept and appears in no record.
- **Rights: an unresolved inconsistency, not an established prohibition (rev 2, GPT R1).**
  - LGDC's Rules of the Road release the collections under **CC BY-NC-SA 4.0**.
  - They also say LGDC data are to be shared only with users who hold an up-to-date LGDC account. Standard ShareAlike governs the licence on adaptations; it does not limit recipients to account holders. The two statements do not sit together cleanly.
  - This assessment does **not** decide which governs, or whether the extra rule is enforceable. It recommends written clarification for this exact use, which Chad has now asked for.
  - Mother Earth is Chad's personal, non-commercial control centre and a foundation for other work. Being publicly reachable during development does not by itself make the use commercial. Whether GIRO's "educational and non-commercial research" framing covers it is part of the question asked.
  - Positive replies from earlier providers are encouraging, not permission from these providers.
  - Any future commercial use would need a fresh assessment.
- **Measured delivery sizes for the real-image route:**
  - original PNG 66,135 B;
  - **lossless WebP 19,256 B, pixel-identical** (Claude's measurement; GPT had no Pillow to repeat it).
  
  The complete first-open and static costs are set out in §7 (C5). The fallback serves no data or image: static growth of ≤ 14,000 B (**estimate**).

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Read in full in the browser pane | GIRO DIDBase portal page; **LGDC Rules of the Road**; **LGDC Acknowledgements List**; GIRO "Ionogram Data Info"; GIRO IonoWeb portal and its `DIDBaseAccess.js` (the back-end routes); NOAA NCEI "Vertical Incidence Soundings (Ionograms)"; NOAA SWPC news item "Yet Another X Flare Observed" (9 May 2024; rev 2); RMI ionosphere reports index (rev 2, C2); Angeo 38, 347 (2020) abstract (licence page) |
| Read through a summarising fetch (discovery only; GPT read the originals in its review) | Galkin, Reinisch, Huang and Khmyrov (2013), INAG technical memorandum (C-level digits; CS → C-level table, p. 6, confirmed directly by GPT); Themens, Reid and Elvidge (2022); RMI-STR-2010-02 (characteristic definitions and units) |
| Search snippets only | BoM glossary (virtual height). The RAL ionosonde pages failed in the pane with a certificate error and are not relied on. The DONKI flare record would not load (rev 2), so its precise times are no longer used. |
| Measured on the retained sample | PNG structure and metadata; distinct colours; lossless re-encode sizes and pixel identity; ionogram-list counts, codes and gaps; Kp per 3-hour interval (`measure_iono_sample.py`); **trace heights at matched frequencies (`measure_iono_traces.py`, rev 2)** |
| Read by eye from the image (approximate, stated as "about") | Remaining trace descriptions in §5.3 not covered by the measurement |
| Not done | No numerical DIDBase or SAOExplorer access; no SAO or SAO.XML file; no manual rescaling; no SANSA SANDIMS terms read for this subchunk (GPT read SANDIMS and the network page in its review). Correspondence: Chad's own enquiry only. |

## 2. Retained sample (Mac `_source-data/signals-ionosphere/`; checksum list `SHA256SUMS-sample.txt`, 7/7 OK; GPT's custody checks 31/31)

| ID | File | Bytes | sha256 | Role |
|---|---|---|---|---|
| A1 | `signals-iono-GR13L_20240502_102500.png` | 66,135 | `21eb509a…5aad` | **Primary candidate** |
| A2 | `signals-iono-GR13L_20240509_100500.png` | 63,773 | `bda2bfd2…12fb` | Comparison: geomagnetically quiet (Kp 1+ for 09–12 UTC), on the morning of an X2.2 flare |
| A3 | `signals-iono-GR13L_20240511_100500.png` | 58,883 | `5bbb3cab…5ec3` | Comparison: storm main phase (Kp 9o for 09–12 UTC) |
| B1–B3 | `signals-iono-GR13L-ionolist-2024-05-{02,09,11}.json` | 6,358 / 6,124 / 7,450 | `30296210…3251` / `ab00c79e…370c` / `70bffe3f…61dd` | Provenance lists (IP field replaced) |
| C1 | `signals-iono-gfz-kp-2024-05-01-to-12.json` | 3,381 | `66f13e9d…96fc` | Kp, definitive, GFZ, CC BY 4.0 |

- All were fetched 04:25:40–04:26:48 UTC on 6 Dec, through the browser pane, hashed in the page, and then checked on the Mac and again after staging.
- The image server sends **no Content-Length**. A2 was fetched twice, about a minute apart, with an identical sha256. GPT's fresh views were visual, not byte comparisons.
- The PNGs carry **no text, time or licence chunks** (IHDR, IDAT and IEND only). Provenance lives in the request URL and the drawn header.
- **Server-side rendering:** "DIDBasePortal_Servlet 0.1" draws the image on request. Any future pin must compare bytes, not assume them (D10).

## 3. Access, rights and attribution (checked 6 Dec 2026)

### 3.1 Retrieval route
- **Portal:** `https://giro.uml.edu/ionoweb/`. Its script calls `lgdc.uml.edu/ionoweb/` routes in turn: locations → years4loc → months4yearloc → days4monyearloc → ionolist → **ionoimage?ursiCode=…&mid=…&time=…**. All are anonymous.
- **The RequesterIp field:** the list responses carry the caller's IP address in `RequesterIp`. It was replaced with a fixed string before saving. A later build must never call these routes from visitors' browsers (D3).
- **Coverage in the Lowell archive for May 2024:**
  - **Hermanus (HE13N):** only 2–5 ionograms a day on 9–12 May. Too sparse; not chosen.
  - **Grahamstown (GR13L):** 62–91 a day; cadence mostly 5–15 min; largest gaps 60–90 min.
  - The SANSA mirror was not consulted.
- **List codes:** the list field `C` takes the values `SI` and `_I`. They are not defined in the portal code. Inferred, **not verified**: S = scaled record present, I = image present.

### 3.2 Rules of the Road (LGDC; the text says it was last updated 14 Jan 2021; the server file was modified 23 Nov 2026; HTML sha256 `f25e982a…a5fe` at 04:30:07 UTC)
Paraphrased from the full read. There is one short quotation per source in this document.
- **Licence:** LGDC collections are released under **CC BY-NC-SA 4.0**.
- **NC:** free online access is arranged only for educational and non-commercial research purposes.
- **BY:**
  - users are strongly encouraged to contact the data supplier before using the data;
  - publications should offer the data owners co-authorship and cite Reinisch and Galkin (2011) plus the SPASE identifier.
- **The account sentence:** LGDC data are to be shared **"only with users who have an up-to-date LGDC account"**. Shared, modified or annotated data keep the original licence.
- **ND not enforced:** substantially derivative products are not restricted. Manual editing of autoscaled records counts as modification.
- **Ownership:** records belong to the observatories that run the instruments. LGDC acts for them, and its listed duties include enforcing acknowledgements and monitoring secondary use.
- **Read-only accounts** are requested by email for SAOExplorer. **Not requested; out of scope.**

**What this means for Mother Earth** (rev 2, GPT R1; Claude's reading, not legal advice):
1. **The inconsistency.** CC BY-NC-SA 4.0 grants non-commercial reproduction and sharing, including format changes. Its ShareAlike term concerns the licence on adaptations, not who may receive the work. The account sentence adds a recipient restriction that the standard licence does not contain. GPT's review cites the CC legal code and FAQ on this. Which governs, and whether the extra rule binds this use, **is not decided here**. It is the question Chad has asked the providers.
2. **Viewing and private custody.** Chad viewing the image in his own browser, and keeping a copy on his Mac for this assessment, is the public access GIRO offers and is non-commercial.
3. **Public repository and site.** Hosting A1 on the publicly reachable site, or committing it to the public repository, is exactly what the enquiry asks about. Until the providers answer, **neither is done**: the bytes stay off the repository and nothing is built.
4. **Quoting a few autoscaled values** (for example foF2 11.3 MHz). Individual factual values are not automatically protected because they appear in a licensed image; database rights and access terms are separate questions. Neither a ban nor clearance is established. The enquiry asks about this explicitly (O2).
5. **An original illustrative diagram** that is not traced from A1 and uses no GIRO values, plus a link to GIRO's public page, raises no sharing question. That is the fallback route.
6. **Private review tools (rev 2: D11 narrowed).** Whether giving Chad's own review tool (GPT) a local copy counts as sharing is unsettled. This assessment no longer treats it as presumptively prohibited. For this review, GPT used the public URLs plus local custody checks, without republishing anything.

### 3.3 Acknowledgement and citation (from the LGDC Acknowledgements List, read in full; HTML sha256 `39abc617…a4c4`)
- **South African network** (Grahamstown, Madimbo, Louisvale, Hermanus): the list names a SANSA network contact and a data-access contact (in the source; not repeated here). It gives this required statement: *"Data from the South African Ionosonde network is made available through the South African National Space Agency (SANSA), who are acknowledged for facilitating and coordinating the continued availability of data."* (quoted because the provider prescribes the wording).
- **GIRO citation:** Reinisch, B. W., and Galkin, I. A. (2011), Global ionospheric radio observatory (GIRO), *Earth, Planets and Space* 63, 377–381, doi:10.5047/eps.2011.03.001. Persistent identifier: `http://spase.info/SMWG/Observatory/GIRO`.
- **Recommended credit block for any later build (D8):** station and date, "Lowell GIRO Data Center (LGDC), DIDBase", the SANSA statement, the GIRO citation and SPASE ID, the licence terms the providers confirm (CC BY-NC-SA 4.0 as stated, plus any condition in their answer), a Rules of the Road link, and "autoscaled by ARTIST-5; not manually checked". Use any credit wording the providers give in their reply in place of this.

### 3.4 SANSA (rev 2, GPT R1)
- SANSA owns the Grahamstown data. SANSA's SANDIMS archive has an academic-registration route and a commercial-contract route (GPT read the page). **SANDIMS was not the acquisition route here, and no separate SANSA clearance was established.**
- SANSA is the data provider, so it was addressed directly in Chad's enquiry, alongside GIRO/LGDC.

### 3.5 GFZ Kp
- Definitive Kp, **CC BY 4.0** (from the API's own `meta`). A line such as "Kp 3+ for 09–12 UTC (GFZ Potsdam, definitive; planetary three-hour index)" can be used with attribution and a REGISTER entry (D7).

## 4. What an ionogram is (the explanation the page would give)

- **The instrument:** an ionosonde sends short radio pulses straight up while stepping its **transmitted frequency** across the HF band (here about 1.5–16 MHz). It records how long each echo takes to come back.
- **Horizontal axis:** the transmitted frequency, in MHz. The image prints "[MHz]" only on its MUF row; the tick labels 2–16 are shared.
- **Vertical axis:** **virtual height**, in km. It is the echo delay converted to a height **as if the pulse had travelled at the speed of light the whole way** (h′ = c·t/2).
  - The image prints no unit on this axis or on its left-hand table. The units (MHz, km) come from the characteristic definitions (RMI-STR-2010-02) and GIRO's description of the ionogram as frequency against travel time.
- **Why virtual height is not true height:**
  - Near reflection, the pulse slows down: its group velocity tends towards zero. The delay grows, so the **virtual height is greater than the true reflection height**.
  - As the frequency approaches the ordinary-mode critical frequency (foF2 for the F2 layer), the O-mode virtual height rises steeply. Above it, the O wave is no longer returned by that layer (NOAA NCEI, read in full).
  - **This cutoff is mode-specific:** the extraordinary (X) echo continues to a slightly higher frequency (here to fxI, about 12.2 MHz).
- **Repeated trips (rev 2, GPT R2):** an echo can return to the ground, reflect back up and return again. It then arrives later and plots higher. **A longer echo delay does not by itself place a reflecting layer at that altitude; repeated paths can produce additional traces.** In A1, one higher trace sits at about twice the O trace's virtual height at the same frequencies (§5.3). The page would say exactly that, and no more.
- **O and X traces:** Earth's magnetic field splits each echo into two polarisations, ordinary (O) and extraordinary (X). GIRO's legend colours them.
- **True height** is **not observed**. It is **derived** by inverting the O trace, for which ARTIST computes an electron-density profile. Above the F2 peak, no vertical echo returns, so the profile there must come from a **model**.

## 5. The selected image, read field by field (A1)

### 5.1 Provenance and time
- **Request:** `https://lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00`. Header: "Station Grahamstown 2024 May02 123 102500". Footer record name `db gr13l 20240502 102500.rsf`.
- **Time:** 2024-05-02 10:25:00 UT (day of year 123); the list gives the same time and `mid`.
- **Instrument:** "DPS-4D GR13L", at 33.3 S 26.5 E.
- **Printed, not decoded:** "P1 RSF FFS S AXN PPS IGA PS" with values "1 713 100 03+ 8C", the footer "146fx512h 5 kHz 2.5 km", and "933".
  - A plausible reading of 146fx512h is 146 frequencies × 512 height bins with a 2.5 km height step. It is **not verified**.
  - **The printed 2.5 km is not an established uncertainty** (rev 2, GPT R3).
  - A page would not interpret these fields.

### 5.2 Left-hand table: what kind of quantity each is

| Printed | Value | Kind |
|---|---|---|
| fmin | 2.60 | Lowest echo frequency: **read from the observed traces** by ARTIST |
| h′E, h′F, h′F2 | 102.7, 192.5, 192.5 | Minimum **virtual** heights of traces: **scaled from observed traces** (autoscaled) |
| foE, foF2, fxI | 3.30, 11.300, 12.20 | Critical frequencies and the top of the F trace: **scaled from observed traces** (foF2 includes an adjustment by the true-height profile algorithm, per RMI-STR-2010-02) |
| foF1p, foEp | 4.65, 3.34 | **Predicted** values (not measured) |
| foF1, foEs, h′Es, hmF1, yF1 | N/A | Not found or not scaled |
| hmF2, hmE | 272.6, 99.0 | Peak **true** heights: **derived** by profile inversion |
| yF2, yE, B0, B1 | 87.3, 8.8, 104.6, 1.48 | **Model** shape parameters of the derived profile (parabolic half-thickness; IRI B0/B1) |
| MUF(D), M(D), D | 34.799, 3.08, 3000.0 | **Derived** propagation estimate for a 3,000 km path (D is a prescribed distance); the bottom row repeats MUF for 100–3,000 km |
| C-level | 11 | ARTIST's own confidence code: **best band, CS 81–100** (Galkin et al. 2013, p. 6). It does not give the exact score or an accuracy for any value. |
| Auto: Artist5 500200 | | Autoscaled by ARTIST-5 (version string as printed); **no manual edit** shown |

Units are not printed. They are MHz for frequencies and km for heights, except B1 and M(D), which are dimensionless. A page must add them and say so.

### 5.3 The plot: observed vs drawn by ARTIST

**Matched 0.5 MHz frequency-bin readings** (`measure_iono_traces.py`; rev 2, GPT R2; wording rev 2.1). These are ratios of pixel medians within the same 0.5 MHz bins and selected height bands, not frequency-by-frequency soundings and not a solved propagation path. The two-decimal ratios are readings, not a validated uncertainty.
- **Method:** axes calibrated from the image's own grid lines (1 MHz and 50 km steps; one rendered pixel ≈ **0.023 MHz** across and ≈ **2.63 km** up). Median heights of marker pixels in 0.5 MHz bins. The O trace is selected by its legend colours (Vo−, Vo+). The higher traces use all legend colours.
- **Limits:** this reads a rendering, not the sounder's numbers. Marker size and drawing order are GIRO's. The height bands are analysis choices, and the higher-trace selection uses several legend colours. Pixel quantisation is one limit among several; it is not a total uncertainty (rev 2.1).

| Frequency (MHz) | O trace (km) | Trace at 500–700 km | Ratio | Trace at 840–1,000 km | Ratio | Arc at 425–500 km | Ratio |
|---|---|---|---|---|---|---|---|
| 6.5–7.0 | 260.5 | 528.9 | 2.03 | — | | — | |
| 7.0–7.5 | 271.1 | 542.1 | 2.00 | — | | — | |
| 7.5–8.0 | 278.9 | 551.3 | 1.98 | — | | — | |
| 8.0–8.5 | 286.8 | 563.2 | 1.96 | — | | — | |
| 8.5–9.0 | 294.7 | 586.8 | 1.99 | 878.9 | 2.98 | — | |
| 9.0–9.5 | 307.9 | 609.2 | 1.98 | 901.3 | 2.93 | 439.5 | 1.43 |
| 9.5–10.0 | 326.3 | 646.1 | 1.98 | 930.3 | 2.85 | 450.0 | 1.38 |
| 10.0–10.5 | 344.7 | 675.0 | 1.96 | 965.8 | 2.80 | 463.2 | 1.34 |

- **The 500–700 km trace** shows **about twice the delay** of the O trace in every bin (1.96–2.03), **consistent with a repeated trip**. It is the one feature a page could point to, worded as in §4.
- **The 840–1,000 km pieces** sit at about 2.8–3.0× in their bins, possibly a further repeated trip. They are sparse and fall away from 3× at higher frequency, so a page would not label them.
- **The 425–500 km arc** (rev 1 wrongly called it a second hop) is at 1.34–1.43×. **It is not identified and stays unlabelled.**

**Other observed echoes (by eye, approximate):**
- E trace at about 2.6–3.3 MHz near 100–110 km;
- O trace from about 3.8 MHz near 200 km, rising steeply towards about 11.3 MHz;
- X trace (green) parallel and slightly higher in frequency, ending near 12 MHz;
- scattered yellow and blue dots at about 250–330 km for 12–15 MHz, beyond fxI. Yellow is **not in the image's legend**. These are not interpreted.

**Drawn by ARTIST (derived, not observed):**
- a **thin black line along the O trace**: ARTIST's identified O trace (GIRO's description);
- a **solid black curve** from about 100 km to about 270 km near 11.3 MHz: the computed **bottomside true-height profile**. GIRO's description mentions uncertainty bars; **none are discernible in this rendering**, which is not proof that none were calculated;
- a **dashed curve** from about 650 km at 1.5 MHz down to the profile's peak: **plausibly a modelled topside continuation**. Klipp et al. (2020) support the general distinction between the reconstructed bottomside and a modelled topside. **Neither they nor GIRO identify this servlet's curve or its algorithm.** It stays provisional (O3) and gets no definitive label on a page.

**The teaching contrast inside one image:**
- the O trace's **virtual** height near 10–10.5 MHz is about 345 km (measured median), rising further towards foF2;
- the derived **true** peak is 272.6 km (hmF2);
- the minimum virtual height of the F trace is 192.5 km (h′F).

All three are "heights", and they are different things.

### 5.4 Quality and limits (rev 2, GPT R3)
- **Autoscaled only.** No operator check is recorded. ARTIST is known to miss F1 traces fairly often (Themens et al. 2022). foF1 is N/A here, with a predicted foF1p of 4.65 MHz; whether an F1 ledge exists was not judged.
- **C-level 11 means CS 81–100.** It is the program's own confidence code. It does not give an exact score, an accuracy bound, or a ranking of the displayed quantities. The storm image A3 is coded **22** (CS 61–80) although its scaled layer characteristics are unavailable (its predicted foF1p and foEp and the prescribed distance D are still printed). **C-level 22 does not certify an interpretable observed trace.**
- **hmF2 (272.6 km) is derived** and depends on scaling and inversion assumptions. No image-specific uncertainty, and no ranking of all displayed quantities, was established.
- **No calibration statement** is made for frequency or virtual height. Neither the screenshot geometry (about 0.023 MHz and 2.63 km per rendered pixel) nor the undecoded footer establishes instrumental precision. The sounding-frequency steps are a separate, unverified matter.
- **Geophysical state:** Kp 3+ for 09–12 UTC (planetary three-hour context). Not a quiet-day climatology example, and not a storm example.

## 6. Why not the comparison images
- **A2, 9 May 2024 10:05 UT:** Kp 1+ for 09–12 UTC, but fmin is high (5.10 MHz) and there is no E trace. NOAA SWPC reported an X2.2 flare "around 0900 UTC" that day (read directly). **The cause of the high fmin was not established**, so this image would invite an unsupported story. (Rev 2, C3: the DONKI start, peak and end times used in rev 1 could not be re-read and are withdrawn.)
- **A3, 11 May 2024 10:05 UT:** Kp 9o for 09–12 UTC. Almost no echoes; the scaled layer characteristics are N/A; C-level 22. It is a strong contrast with the live Hermanus magnetic storm, but on its own it explains nothing about frequency and virtual height, and the reason for the missing echoes was not established. **A possible later, separate step (D6).**
- **A quieter alternative (rev 2, C4):** on 4 May 2024 the retained Kp values are 0.333–1.0 for 00–18 UTC (including 0.667 for 09–12 UTC), and 1.333 and 3.0 later. A late-morning UT ionogram that day would sit in Kp ≤ 1. It was not fetched (D1 alternative).

## 7. Delivery options and costs (rev 2, C5)

| Route | What Mother Earth serves | Bytes | Status |
|---|---|---|---|
| **R2: the real image (preferred if the providers clear it)** | A1 as pixel-identical lossless WebP, lazy-loaded behind an Open button; Mother Earth's overlay labels drawn as a separate SVG layer; text explanation and credit block | **First open:** 19,256 B image (**measured**) + overlay SVG ≤ 6,000 B (**estimate**) = ≤ 26,000 B (**estimate**), 1–2 requests. **Static page growth:** ≤ 14,000 B (**estimate**). No data file. | Waiting on the GIRO/LGDC and SANSA answer |
| **R1: own diagram plus link-out (fallback)** | Static text and an inline SVG drawn by Mother Earth, labelled illustrative; one link to the A1 URL and one to the GIRO portal; credit block | Static growth ≤ 14,000 B (**estimate**); no module; nothing on open | Clear |
| R3: private only | Nothing public | 0 | Clear |
| Not recommended: hotlink | The page loads the image from lgdc.uml.edu in each visitor's browser | 0 from us | Sends each visitor's IP to a back end that echoes IPs; depends on servlet "0.1"; still sharing through our page |

**The rest of the R2 contract, to settle at proposal stage (not a build):**
- **Accessible text:** a full text description of what the image shows, plus the overlay labels as real text.
- **Loading and failure:** nothing loads before Open. On failure, a clear message and the link to GIRO's copy; never a partial overlay over a missing image.
- **Integrity and custody:** the served asset is pinned by sha256 and byte length in the manifest. The original PNG's sha256 (`21eb509a…5aad`) is recorded, and the WebP's pixel identity with it is re-checked at build.
- **Overlay rules:** the overlays never alter GIRO's pixels; every label says whether it marks an observed feature, an ARTIST-derived line or a model; no labels on the unidentified arc or the dashed curve's algorithm.

## 8. Proposed guided explanation (for a later build go; nothing is authorised)
A block in `signals.html` §9, under "Ionosphere (one ionogram)".
1. **What was measured:** station, date and time (UT and SAST), "an ionosonde stepped its frequency from about 1.5 to 16 MHz and timed the echoes". Historical example, not live.
2. **Read the axes:** frequency across; virtual height up; "virtual height = echo delay × speed of light ÷ 2".
3. **The traces:** E near 100 km; the F trace rising steeply as the frequency approaches the O-mode critical frequency; O and X traces split by Earth's magnetic field, with X continuing a little higher.
4. **Repeated trips (rev 2):** "A longer echo delay does not by itself place a reflecting layer at that altitude. Repeated paths can produce additional traces." In R2, point only to the measured about-2× trace. In R1, show the idea with a generic illustrative path.
5. **What is derived:** "a computer program (ARTIST-5) fitted the O trace and computed a true-height profile and a peak height". A model is named as a model wherever one is confirmed; the dashed curve stays undescribed unless GIRO confirms it.
6. **See the source:** the link to GIRO's ionogram for that exact time, the full credit block (§3.3), and a line saying the legend, numbers and black lines on GIRO's image are GIRO's and ARTIST's, not Mother Earth's.

**Diagram rules (R1 fallback):**
- drawn from first principles, not traced from A1;
- generic shapes, no GIRO values, a visible "Illustrative" tag;
- axes labelled with units;
- **echo dots labelled "illustrative echo traces", never "observed"**;
- derived curves drawn as lines, with a key that says which is which.

## 9. Decisions for Chad (recommendations first)

**Accepted (rev 2.1):** Chad accepted D1–D11 as GPT recommended them in its rev 2 recheck (6 Dec), including building now while the providers' clarification is pending. GPT's versions govern where they differ from the lines below: **D2** build and review locally now and prepare a disabled release export now, illustrative diagram as fallback only if selected; **D5** a short plain-language description before advanced values, image-specific values published only in the reviewed activation scope; **D8** credit prepared now, exact terms and wording settled from the reply, no implied endorsement, the code's licence not applied to the third-party asset; **D9** 26,000 B on first Open counting **all** new requested bytes (module included) and 14,000 B static growth, measured on the finished preview; a PNG-only permission returns to Chad with a measured budget; the disabled export requests zero ionosphere bytes; **D11** Chad's retained Mac sources for private review, source image and list copies excluded from public evidence while clarification is pending.
- **D1, image:** GR13L, 2 May 2024 10:25:00 UT (A1). *Alternatives:* a late-morning UT ionogram on 4 May 2024 (Kp 0.667 for 09–12 UTC; a new small download of about 65 KB, on a separate go); A2.
- **D2, rights route (rev 2):** **the real image (R2) if GIRO/LGDC and SANSA clear it, on the terms they state; otherwise R1.** Chad's enquiry is sent; no reply yet. No follow-up without Chad. R3 remains open to him.
- **D3, real-image contract:** the pixel-identical lossless WebP, unaltered, with the §7 contract (accessible text, lazy Open, failure state, sha256 pin, overlay rules). No calls to GIRO routes from visitors' browsers. If the providers allow only the original PNG, use it (66,135 B).
- **D4, labelling:** every quantity is tagged observed, scaled from observed, predicted, derived or model, as in §5.2. The C-level is described as "the program's own confidence code, best band", never as "good data" or a ranking.
- **D5, explanation:** the six steps of §8.
- **D6, storm contrast (A3):** not in this subchunk.
- **D7, Kp line:** "Kp 3+ for 09–12 UTC (GFZ Potsdam, definitive)", with a REGISTER entry.
- **D8, credit block:** §3.3, replaced by the providers' wording if they give it.
- **D9, caps:**
  - R2 first open ≤ 26,000 B (image 19,256 B measured, overlay estimated);
  - static growth ≤ 14,000 B (estimate);
  - R1 static growth ≤ 14,000 B (estimate).
  
  All are to be measured at build.
- **D10, recheck cadence:** yearly, and before any build: the Rules of the Road and Acknowledgements hashes, the A1 URL bytes (compare `21eb509a…5aad`), and the IonoWeb routes. Last checked 6 Dec 2026.
- **D11, review custody (rev 2, narrowed):** GPT reviewed from the public URLs and local custody checks. Whether passing local copies to a private review tool is "sharing" is unsettled. It is not ruled on here and can be included in any follow-up question to the providers if Chad wishes.

## 10. Open items and limits
- **O1:** whether GIRO's "educational and non-commercial research" wording covers a personal control centre. Asked in Chad's enquiry; unresolved.
- **O2:** whether quoting a few autoscaled values needs permission. Asked in Chad's enquiry; unresolved.
- **O3:** the dashed curve's identity (plausibly a modelled topside) and the absence of visible uncertainty bars. Provisional; GIRO could confirm.
- **O4 (narrowed):** the C-level mapping is confirmed from the original note by GPT. No image-specific score, uncertainty or ranking is available.
- **O5:** the meaning of list code `C` and of the header fields is not documented here.
- **O6:** the image is rendered on request by "DIDBasePortal_Servlet 0.1", so bytes may change over time (D10).
- **O7:** the SANSA mirror was not read; no SANSA clearance beyond the enquiry. The RAL pages could not be opened (certificate error). RMI-STR-2010-02's table was read through a summarising fetch of the ORBi copy; GPT reached the index but not the PDF.
- **O8:** no manual scaling; ARTIST's F1 handling is a known weakness; hmF2 is model-dependent.
- **O9 (new):** the 425–500 km arc in A1 is unidentified.
- **Testing:** docs only. Checks run: both evidence scripts run twice with identical output; the C1 guard refused an unredacted control input; sample checksums 7/7. No suites ran: no page or code served changed (testing rule).

## 11. Sources
- GIRO DIDBase portal, Rules of the Road, Acknowledgements List, Ionogram Data Info, IonoWeb portal: `https://giro.uml.edu/didbase/`, `…/didbase/RulesOfTheRoad.html`, `…/didbase/acknowledgements.html`, `https://giro.uml.edu/ionogram-data.html`, `https://giro.uml.edu/ionoweb/`
- A1: `https://lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00`
- Reinisch, B. W., and Galkin, I. A. (2011), *Earth Planets Space* 63, 377–381, doi:10.5047/eps.2011.03.001; SPASE `http://spase.info/SMWG/Observatory/GIRO`
- Creative Commons BY-NC-SA 4.0 deed and legal code; Creative Commons FAQ (cited by GPT's review, S2–S4)
- Galkin, I. A., Reinisch, B. W., Huang, X., and Khmyrov, G. M. (2013), Confidence Score of ARTIST-5 Ionogram Autoscaling, INAG technical memorandum, p. 6: `https://www.ursi.org/files/CommissionWebsites/INAG/web-73/confidence_score.pdf`
- Themens, D. R., Reid, B., and Elvidge, S. (2022), ARTIST ionogram autoscaling confidence scores: best practices, URSI Radio Science Letters 4, doi:10.46620/22-0001
- Klipp, T. S., et al. (2020), *Ann. Geophys.* 38, 347–357, doi:10.5194/angeo-38-347-2020 (CC BY 4.0)
- **Stankov, S., Stegen, K., and Warnant, R. (2010), RMI-Dourbes Ionosonde Database – Status 2010, Technical Report RMI-STR-2010-02, version 1.0, 75 pp., Royal Meteorological Institute, Brussels**, as listed at `https://ionosphere.meteo.be/reports.html` (rev 2, C2). **Table used (rev 2.1 pin):** the unnumbered, uncaptioned table in §3, "Ionosonde measurements at the RMI Geophysical Centre in Dourbes", **printed page 9 of 75**, headed "DGS-256/ARTIST Ionogram Screen Display", with its subheading for the autoscaled characteristics and columns Char., Unit, Description. Read via a summarising fetch of the ORBi copy `https://orbi.uliege.be/bitstream/2268/87604/1/TN-RMI-2010-02_DB049%20Ionosonde%20Database.pdf`. **That copy's title page and running header read TN-RMI-2010-02 and name four authors (Stankov, Stegen, Jodogne, Warnant)**, while the RMI index lists the report as RMI-STR-2010-02 with three; both identifiers are recorded. The table describes Dourbes's DGS-256 display, which uses the same ARTIST characteristic names as the GR13L DPS-4D image; it is used for names and units only.
- NOAA NCEI, Vertical Incidence Soundings (Ionograms): `https://www.ngdc.noaa.gov/stp/IONO/ionogram.html`
- NOAA SWPC, "Yet Another X Flare Observed", 9 May 2024: `https://www.swpc.noaa.gov/news/yet-another-x-flare-observed` (read 2026-12-06 05:12 UTC)
- SANSA SANDIMS and the SANSA ionosonde network page (read by GPT): `https://sandims.sansa.org.za/`, `https://www.sansa.org.za/the-south-african-ionosonde-network/`
- GFZ Potsdam, Kp index API (definitive, CC BY 4.0): `https://kp.gfz.de/`

## 12. Changes
- rev 1 (6 Dec 2026): first issue (`bcc88c8`).
- rev 2.1 (6 Dec 2026): GPT's rev 2 recheck PASS (27/27) filed; matched 0.5 MHz bin wording and "about twice / consistent with a repeated trip"; pixel quantisation not a total uncertainty; RMI table and page pinned (with the ORBi copy's TN number and author list); Chad's acceptance of D1–D11 and the bounded preview go recorded.
- rev 2 (6 Dec 2026), GPT's review of rev 1:
  - **R1:** rights reframed as an unresolved inconsistency; the real image is preferred pending the providers' answer, with R1 as fallback; Chad's sent enquiry recorded; SANSA wording narrowed; D11 narrowed.
  - **R2:** the multiples re-measured at matched frequencies (new `measure_iono_traces.py`); rev 1's "second hop" at 440–490 km withdrawn; "nothing sits at 450 km" and the 900 km claim deleted; the critical-frequency wording made mode-specific.
  - **R3:** the C-level kept to CS 81–100 with no ranking; the hmF2 sentence replaced; the dashed curve kept provisional; uncertainty bars described as "none discernible"; A3's N/A statement corrected; the diagram's dots labelled illustrative; the 2.5 km and px-per-MHz statements corrected.
  - **C1:** redaction guard. **C2:** RMI citation. **C3:** flare citation (DONKI times withdrawn; SWPC read directly). **C4:** Kp scope and the 4 May interval. **C5:** the full R2 delivery contract and costs.
