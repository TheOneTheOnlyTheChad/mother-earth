# SIGNALS section 9 (ionosphere subchunk): one documented ionogram image. Assessment and bounded proposal (rev 1, for GPT's review)

6 Dec 2026 · Claude · docs only. No build, page, hub, account, correspondence, merge or deployment. Times are UTC clock readings from tool output (SAST = UTC + 2). The magnetic part of section 9 is live and closed; this is the separate ionosphere subchunk.

- **Chad's go (6 Dec):** "Go: SIGNALS §9 ionosphere—bounded docs-only assessment of one documented ionogram image. Reuse your completed orientation checks, with attribution; no new full live sweep." Start from GIRO/DIDBase and Rules of the Road; verify access and reuse for the actual image and for Mother Earth as his personal control centre, currently publicly reachable during development; establish provenance, time, axes and units, processing state, automatic vs manual interpretation, quality limits, acknowledgement and transformations; propose a guided explanation of transmitted frequency and virtual height (not true altitude), separating observed traces from derived quantities; state files and sizes before downloading. No account requests, correspondence, bulk numerical acquisition, hardware or hub change. Numerical DIDBase/SAOExplorer access is separate scope. §11, §12A and 12B G8 stay unselected; the five hub observations stay uninvestigated.
- **Orientation reused (Claude, 5 Dec, not repeated):** main `d877630`; live manifest `50b4e574…7f3a` gate true, 154/154 (12:28:02–12:29:00 UTC); hub 0.6.25 (12:28:13 UTC; five jobs not ok: opensky-bbox, history:drifter-fixes, firms:recovery, ships, and drifters HTTP 500). `git ls-remote` on 6 Dec still gave main `d877630`; this branch starts there.
- **Download go:** Chad, in chat, "yes download", after a five-item proposal (estimate ≤ 400 KB). Saved: 7 files, **212,104 B** (§2).
- **Evidence:** `reviews/evidence/2026-12-06-signals-iono-assessment/`
  - `acquisition-and-retrieval.json`: URLs, fetch times, sizes, hashes, the IP redaction.
  - `source-pages.json`: rights and documentation pages read, with HTML hashes at clock times.
  - `measure_iono_sample.py` → `iono-assessment-results.json` (sha256 `a2b06009…4ef1`; two runs gave identical bytes): image structure, re-encode sizes, list counts, Kp.
  - **The GIRO bytes (3 PNG, 3 lists) are not in this repository** (§3.2). They are on the Mac only.

## 0. Bottom line

- **Feasible to read and explain; not yet cleared to publish the image itself.**
- **Image:** GIRO **Grahamstown (Makhanda), URSI code GR13L**, a SANSA-operated Digisonde DPS-4D at 33.3° S 26.5° E. **2 May 2024, 10:25:00 UT** (12:25 SAST; about 12:11 local mean solar time). **Autoscaled by ARTIST-5** (the image reads "Auto: Artist5"; the list's Scaler field is "unknown"), with C-level **11**, the best band of the scale. 900 × 600 PNG, **66,135 B**, sha256 `21eb509a…5aad`.
  - It is a clear daytime example: an E trace near 100 km, F-region ordinary (O) and extraordinary (X) traces split by about 0.7 to 0.9 MHz, the O trace rising steeply towards 11.3 MHz, **and second-hop and third-hop echoes at about two and three times the virtual height**. Those multiples are the plainest visual proof that the height axis is an echo delay, not a height in the sky.
  - Geomagnetic context (GFZ definitive Kp, CC BY 4.0): **Kp 3+ (3.333) for 09–12 UTC**. That is unsettled, not stormy; a storm built later that day (Kp 5 for 12–15 UTC, 7− for 15–21 UTC).
- **Access:** anonymous and public through GIRO's IonoWeb portal (no account, no key). The back-end lists echo the requester's IP address. It was removed before anything was kept and appears in no record.
- **Rights, the main finding.** LGDC's Rules of the Road put the data under **CC BY-NC-SA 4.0**, with GIRO's own rules on top:
  - **NC:** free online access is arranged only for educational and non-commercial research purposes. Mother Earth is non-commercial and personal, so this looks compatible, but "research or educational" is GIRO's framing and it is not established that a personal control centre fits it.
  - **SA, as GIRO words it:** data obtained from LGDC are to be shared **only with users who hold an up-to-date LGDC account**. Shared, modified or annotated data keep the licence.
  - **Showing the GIRO image on a publicly reachable page would share LGDC data with people who have no LGDC account.** That conflicts with GIRO's SA wording, whatever CC BY-NC-SA 4.0 alone would allow. Mother Earth is publicly reachable during development.
  - Development of substantially derivative products is not restricted (GIRO's rule 5, the ND clause not enforced).
- **Recommendation (D2):** for now, **do not serve the GIRO image or its scaled values from Mother Earth**. Build, later and on Chad's go, a guided explanation that:
  - uses **Mother Earth's own illustrative diagram**, clearly labelled as illustrative and not data;
  - **links out** to this exact ionogram on GIRO's site;
  - credits GIRO, LGDC and SANSA.
  
  Embedding the real image needs written confirmation from LGDC (with SANSA informed). That is correspondence, so Chad decides whether and when (§9, D2).
- **Measured delivery sizes, if embedding is ever cleared:**
  - original PNG 66,135 B;
  - **lossless WebP 19,256 B, pixel-identical** (checked pixel by pixel);
  - the PNG re-optimised by Pillow is 57,532 B.
  
  For the recommended link-out route, no data or image is served. The page growth is an **estimate**: ≤ 14,000 B of static HTML and inline SVG.

## 1. What was done, by evidence level

| Level | What |
|---|---|
| Read in full in the browser pane | GIRO DIDBase portal page; **LGDC Rules of the Road**; **LGDC Acknowledgements List**; GIRO "Ionogram Data Info"; GIRO IonoWeb portal and its `DIDBaseAccess.js` (the back-end routes); NOAA NCEI "Vertical Incidence Soundings (Ionograms)"; Angeo 38, 347 (2020) abstract (licence page) |
| Read through a summarising fetch (discovery only, flagged for GPT) | Galkin, Reinisch, Huang and Khmyrov (2013), *Confidence Score of ARTIST-5 Ionogram Autoscaling*, INAG technical memorandum (C-level digits and the CS → C-level table); Themens, Reid and Elvidge (2022), URSI Radio Science Letters 4 (confidence-score best practice); RMI-Dourbes TN-RMI-2010-02 (characteristic definitions and units) |
| Search snippets only | NASA CCMC DONKI, X2.2 flare of 9 May 2024 (08:45–09:36 UTC, peak 09:13); BoM glossary (virtual height); RAL ionosonde pages. **The RAL site failed in the pane with a certificate error** (ERR_CERT_COMMON_NAME_INVALID), so it is not relied on. |
| Measured on the retained sample | PNG structure and metadata; distinct colours; lossless re-encode sizes and pixel identity; ionogram-list counts, codes and gaps; Kp per 3-hour interval (`measure_iono_sample.py`) |
| Read by eye from the image (approximate, stated as "about") | Trace positions and multiples in §5.3. These are readings of a plot at 2.5 km and about 0.1 MHz per pixel, not measurements. |
| Not done | No numerical DIDBase or SAOExplorer access; no SAO or SAO.XML file; no manual rescaling; no contact with LGDC, SANSA or anyone else; no SANSA SANDIMS terms read for this subchunk |

## 2. Retained sample (Mac `_source-data/signals-ionosphere/`; checksum list `SHA256SUMS-sample.txt`, 7/7 OK)

| ID | File | Bytes | sha256 | Role |
|---|---|---|---|---|
| A1 | `signals-iono-GR13L_20240502_102500.png` | 66,135 | `21eb509a…5aad` | **Primary candidate** |
| A2 | `signals-iono-GR13L_20240509_100500.png` | 63,773 | `bda2bfd2…12fb` | Comparison: geomagnetically quiet (Kp 1+), about 30 min after the X2.2 flare ended |
| A3 | `signals-iono-GR13L_20240511_100500.png` | 58,883 | `5bbb3cab…5ec3` | Comparison: storm main phase (Kp 9o) |
| B1–B3 | `signals-iono-GR13L-ionolist-2024-05-{02,09,11}.json` | 6,358 / 6,124 / 7,450 | `30296210…3251` / `ab00c79e…370c` / `70bffe3f…61dd` | Provenance lists (IP field replaced) |
| C1 | `signals-iono-gfz-kp-2024-05-01-to-12.json` | 3,381 | `66f13e9d…96fc` | Kp, definitive, GFZ, CC BY 4.0 |

- All were fetched 04:25:40–04:26:48 UTC on 6 Dec, through the browser pane, hashed in the page, and then checked on the Mac and again after staging.
- The image server sends **no Content-Length**, so sizes could only be known after fetching. A2 was fetched twice, about a minute apart, with an identical sha256.
- The PNGs carry **no text, time or licence chunks** (IHDR, IDAT and IEND only): nothing in the file states its rights or provenance. Provenance lives in the request URL and the drawn header.
- **Server-side rendering:** "DIDBasePortal_Servlet 0.1" draws the image on request. Re-renders may change if the servlet changes. Any future pin must compare bytes, not assume them (D10).

## 3. Access, rights and attribution (checked 6 Dec 2026)

### 3.1 Retrieval route
- **Portal:** `https://giro.uml.edu/ionoweb/`. Its script calls `lgdc.uml.edu/ionoweb/` routes in turn: locations → years4loc → months4yearloc → days4monyearloc → ionolist → **ionoimage?ursiCode=…&mid=…&time=…**. All are anonymous.
- **The RequesterIp field:** the list responses carry the caller's IP address in `RequesterIp`. Before saving, Claude replaced it with a fixed string. Raw and saved sizes are both in the acquisition record. A later build must never fetch these routes from visitors' browsers in the background (D3).
- **Coverage in the Lowell archive for May 2024:**
  - **Hermanus (HE13N):** only 2–5 ionograms a day on 9–12 May. Too sparse for a pairing with the live magnetic section (also Hermanus), so not chosen.
  - **Grahamstown (GR13L):** 62–91 a day. Cadence mostly 5–15 min, largest gaps 60–90 min (B1–B3).
  - The GIRO portal notes mirror sites, including SANSA for Africa. They were not consulted.
- **List codes:** the list field `C` takes the values `SI` and `_I`. The portal code does not define them. Inferred, **not verified**: S = scaled record present, I = image present. The three selected entries are all `SI`.

### 3.2 Rules of the Road (LGDC; the text says it was last updated 14 Jan 2021; the server file was modified 23 Nov 2026; HTML sha256 `f25e982a…a5fe` at 04:30:07 UTC)
Paraphrased from the full read. There is one short quotation per source in this document.
- **Licence:** LGDC collections are released under **CC BY-NC-SA 4.0**. The page lists GIRO's own rules beside it.
- **NC:** free online access is arranged only for educational and non-commercial research purposes.
- **BY:**
  - users are strongly encouraged to contact the data supplier before using the data;
  - publications should offer the data owners co-authorship and cite Reinisch and Galkin (2011) plus the SPASE identifier for GIRO.
- **SA:** LGDC data are to be shared **"only with users who have an up-to-date LGDC account"**. Shared, modified or annotated data keep the original licence.
- **ND not enforced:** substantially derivative products are not restricted. Manual editing of autoscaled records counts as modification, not derivation.
- **Ownership:** records belong to the observatories that run the instruments. LGDC acts on their behalf, and its listed duties include enforcing data acknowledgements and monitoring secondary use.
- **Read-only accounts** are requested by email to Prof. Reinisch for SAOExplorer. **Not requested; out of scope.**

**What this means for Mother Earth** (Claude's reading, for GPT to test; not legal advice):
1. **Viewing** in Chad's own browser is the public access GIRO offers.
2. **Keeping a copy** on Chad's Mac for this assessment is non-commercial and private.
3. **Committing the bytes** to the public GitHub repository would redistribute them to anyone. That conflicts with the SA account rule, so **they were kept out of the repository**.
4. **Serving the image (or an annotated or re-encoded version) from the publicly reachable site** would share LGDC data with people who have no LGDC account. Re-encoding or annotation does not change that; the rules say modified or annotated data keep the licence. **This conflicts with GIRO's SA wording.** It stays a conflict while the site is public. A private site would change the audience, not the rule: the visitors would still need LGDC accounts.
5. **Quoting a few autoscaled numbers** (for example foF2 11.3 MHz) in Mother Earth's own explanation: unclear. They are LGDC data, but the use is small and explanatory. **Open question for GPT (O2).** The recommended route quotes none.
6. **An original illustrative diagram** that is not traced from the GIRO image and uses no GIRO values is Mother Earth's own work. A link to GIRO's public page shares nothing. **This route is clear.**
7. **GPT's review:** handing GPT Claude's copies of the GIRO bytes would arguably be sharing them too. The review packet carries URLs and hashes only. GPT can open the same public URLs itself and compare hashes (D11).

### 3.3 Acknowledgement and citation (from the LGDC Acknowledgements List, read in full; HTML sha256 `39abc617…a4c4`)
- **South African network** (Grahamstown, Madimbo, Louisvale, Hermanus): the list names a network contact and a data-access contact at SANSA (names and addresses are in the source, not repeated here). It gives this required statement: *"Data from the South African Ionosonde network is made available through the South African National Space Agency (SANSA), who are acknowledged for facilitating and coordinating the continued availability of data."* (quoted because the provider prescribes this exact wording).
- **GIRO citation:** Reinisch, B. W., and Galkin, I. A. (2011), Global ionospheric radio observatory (GIRO), *Earth, Planets and Space* 63, 377–381, doi:10.5047/eps.2011.03.001. Persistent identifier: `http://spase.info/SMWG/Observatory/GIRO`.
- **Recommended credit line for any later build (D8):** station and date, "Lowell GIRO Data Center (LGDC), DIDBase", the SANSA statement above, the GIRO citation and SPASE ID, CC BY-NC-SA 4.0 with GIRO's Rules of the Road link, and "autoscaled by ARTIST-5; not manually checked".

### 3.4 SANSA
- SANSA owns the Grahamstown data. For the magnetic part, the master spec notes that SANSA's own archive needs registration for academic use and a contract for commercial use. Neither applies here: no SANSA route was used.
- An LGDC-distributed file keeps its source conditions (lesson carried from section 9 O1). The rules strongly encourage contacting the supplier before use. **No contact was made.** That is Chad's decision (D2).

### 3.5 GFZ Kp
- Definitive Kp, **CC BY 4.0** (from the API's own `meta`). A text line such as "Kp 3+ at the time (GFZ Potsdam, definitive)" is clear to use with attribution. It would need a REGISTER entry (D7).

## 4. What an ionogram is (the explanation the page would give)

- **The instrument:** an ionosonde sends short radio pulses straight up while stepping its **transmitted frequency** across the HF band (here about 1.5–16 MHz). It records how long each echo takes to come back.
- **Horizontal axis:** the transmitted frequency, in MHz. The image prints "[MHz]" only on its MUF row; the tick labels 2–16 are shared.
- **Vertical axis:** **virtual height**, in km. It is the echo delay converted to a height **as if the pulse had travelled at the speed of light the whole way** (h′ = c·t/2).
  - The image prints no unit on this axis or on its left-hand table. The units (MHz, km) come from the characteristic definitions (RMI TN-RMI-2010-02 table; GIRO's own description of the ionogram as "frequency vs travel time").
- **Why virtual height is not true height:**
  - Near reflection, the pulse slows down: its group velocity tends towards zero. The delay grows, so the **virtual height is greater than the true reflection height**.
  - As the frequency approaches a layer's peak plasma frequency (its **critical frequency**, for example foF2), the virtual height shoots upwards. Just above it, the pulse escapes the layer and no echo returns (NOAA NCEI, read in full).
  - Echoes that bounce twice (ground → ionosphere → ground → ionosphere) appear at **twice** the virtual height. Those multiples cannot be real layers at 450 or 900 km over Grahamstown. They show directly that the axis is a delay.
- **O and X traces:** Earth's magnetic field splits each echo into two polarisations, ordinary (O) and extraordinary (X). GIRO's legend colours them (red or pink for O, green for X). X reflects at a slightly higher frequency.
- **True height** (the real altitude of a given electron density) is **not observed**. It is **derived** by inverting the O trace, for which ARTIST computes an electron-density profile (EDP). Above the F2 peak, no echo returns at all, so the profile there is a **model**.

## 5. The selected image, read field by field (A1)

### 5.1 Provenance and time
- **Request:** `https://lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00`. Header: "Station Grahamstown 2024 May02 123 102500". Footer record name `db gr13l 20240502 102500.rsf`.
- **Time:** 2024-05-02 10:25:00 UT (day of year 123). The list gives the same time and `mid`.
- **Instrument:** "DPS-4D GR13L", at 33.3 S 26.5 E (footer). The station list gives −33.30, 26.50.
- **Printed, not decoded:** "P1 RSF FFS S AXN PPS IGA PS" with values "1 713 100 03+ 8C", the footer "146fx512h 5 kHz 2.5 km", and "933". A plausible reading of 146fx512h is 146 frequencies × 512 height bins, with 2.5 km the height step. It is **not verified**, so a page would not interpret these fields.

### 5.2 Left-hand table: what kind of quantity each is

| Printed | Value | Kind |
|---|---|---|
| fmin | 2.60 | Lowest echo frequency: **read from the observed traces** by ARTIST |
| h′E, h′F, h′F2 | 102.7, 192.5, 192.5 | Minimum **virtual** heights of traces: **scaled from observed traces** (autoscaled) |
| foE, foF2, fxI | 3.30, 11.300, 12.20 | Critical frequencies and the top of the F trace: **scaled from observed traces** (foF2 "incl. adjustment by the true height profile algorithm", per RMI) |
| foF1p, foEp | 4.65, 3.34 | **Predicted** values (not measured) |
| foF1, foEs, h′Es, hmF1, yF1 | N/A | Not found or not scaled |
| hmF2, hmE | 272.6, 99.0 | Peak **true** heights: **derived** by profile inversion |
| yF2, yE, B0, B1 | 87.3, 8.8, 104.6, 1.48 | **Model** shape parameters of the derived profile (parabolic half-thickness; IRI B0/B1) |
| MUF(D), M(D), D | 34.799, 3.08, 3000.0 | **Derived** propagation estimate for a 3,000 km path; the bottom row repeats MUF for 100–3,000 km |
| C-level | 11 | ARTIST confidence code: the **best** band. Under ARTIST-5 it corresponds to a confidence score of 81–100 (Galkin et al. 2013, discovery level) |
| Auto: Artist5 500200 | | Autoscaled by ARTIST-5 (version string as printed); **no manual edit** shown |

Units are not printed. They are MHz for frequencies and km for heights, except B1 and M(D), which are dimensionless. A page must add them and say so.

### 5.3 The plot: observed vs drawn by ARTIST (approximate readings by eye)
- **Observed echoes** are the coloured dots. Per the image's legend, colours mark direction and polarisation: NNE, E, W, Vo−, Vo+, SSW, X−, X+.
  - **E trace:** about 2.6–3.3 MHz near 100–110 km.
  - **F trace, O mode** (red or pink): from about 3.8 MHz near 200 km, rising slowly, then steeply towards about 11.3 MHz near 400–460 km.
  - **F trace, X mode** (green): parallel, about 0.7–0.9 MHz higher, ending near 12 MHz.
  - **Second hop:** about 440–490 km for about 9–11.5 MHz, plus a lower-frequency piece near 520–570 km at about 6.5–8.5 MHz. That is roughly twice the F-trace virtual height at the same frequencies.
  - **Third hop:** about 880–940 km near 9.0–9.7 MHz.
  - **Off-trace echoes:** scattered yellow and blue dots at about 250–330 km for 12–15 MHz, beyond fxI. Yellow is **not in the image's legend**. These are probably off-vertical (oblique) echoes. **Not interpreted.**
- **Drawn by ARTIST (derived, not observed):**
  - a **thin black line along the O trace**: ARTIST's identified O trace (GIRO's description);
  - a **solid black curve** from about 100 km rising to about 270 km at 11.3 MHz: the computed **bottomside true-height profile** (plasma frequency against true height). GIRO's description mentions uncertainty bars on this line; **none are visible at this resolution**;
  - a **dashed curve** from about 650 km at 1.5 MHz down to the profile's peak near 11.3 MHz. This is consistent with a **modelled topside** above hmF2. Angeo 38, 347 notes that the ionogram topside is modelled with a fixed scale height. **GIRO's page does not describe the dashed line, so this identification is to be confirmed (O3).**
- **The teaching contrast inside one image:**
  - near 11 MHz, the O-trace **virtual** height is about 400 km or more;
  - the derived **true** peak is 272.6 km (hmF2);
  - the minimum virtual height of the F trace is 192.5 km (h′F).
  
  All three are "heights", and they are different things.

### 5.4 Quality and limits
- **Autoscaled only.** No operator check is recorded (Scaler "unknown"; "Auto: Artist5"). ARTIST is known to miss F1 traces fairly often. foF1 is N/A here, with a *predicted* foF1p of 4.65 MHz; whether an F1 ledge exists was not judged.
- **C-level 11 is a confidence code, not a verdict on the picture.** The storm image A3 is coded **22** even though it shows almost no echoes and every characteristic is N/A. The page must not present the code as "good data" (D4).
- **Best-practice literature** (Themens et al. 2022, discovery level): confidence-score filtering depends on the parameter. Scores useful for foF2 are not the same as for hmF2. **hmF2 (272.6 km) is therefore the least certain number shown and is model-dependent.**
- **No calibration statement** applies to virtual height beyond the 2.5 km bin (as printed). Frequencies and heights are read from a 900 × 600 rendering.
- **Geophysical state:** unsettled (Kp 3+). Not a quiet-day climatology example, and not a storm example.

## 6. Why not the comparison images
- **A2, 9 May 2024 10:05 UT:** geomagnetically quiet (Kp 1+), but with a high fmin of 5.10 MHz and no E trace. The X2.2 flare had ended at 09:36 UTC (DONKI). **The cause of the high fmin was not established**, so this image would invite an unsupported story.
- **A3, 11 May 2024 10:05 UT:** storm main phase (Kp 9o). Almost no echoes; every characteristic N/A; C-level 22. It is powerful as a contrast with the live Hermanus magnetic storm, but it explains nothing about frequency and virtual height on its own, and the reason for the missing echoes was not established. **Kept for a possible later, separate step (D6).**
- **A quieter day** (for example 4 May, Kp ≤ 1) might give an equally clean example without the "unsettled" caveat. It was not fetched (D1 alternative).

## 7. Delivery options and costs

| Route | What Mother Earth serves | Size | Rights status |
|---|---|---|---|
| **R1 (recommended): own diagram plus link-out** | Static text and an inline SVG drawn by Mother Earth, labelled illustrative; one link to the A1 URL and one to the GIRO portal; credit block | **≤ 14,000 B static growth (estimate)**: SVG about 6–9 KB, text about 4–5 KB. No module, no data file | Clear: nothing from LGDC is served |
| R2: embed the GIRO image | A1 unchanged (PNG 66,135 B) or as pixel-identical lossless WebP (**19,256 B, measured**), lazy-loaded behind an Open button, with Mother Earth's overlay labels in a separate layer | +19,256 B (measured) on open | **Needs written confirmation from LGDC** (SA account rule); SANSA informed |
| R3: private only | Nothing public; Chad views the GIRO image himself via the link | 0 | Clear |
| Not recommended: hotlink | The page loads the image from lgdc.uml.edu in each visitor's browser | 0 from us | Still sharing through our page; each visitor's IP goes to the GIRO back end, which echoes IPs; depends on a servlet "0.1" |

## 8. Proposed guided explanation (route R1; for a later build go; nothing is authorised)
A static block in `signals.html` §9, under "Ionosphere (one ionogram)". It has no new JavaScript module, unless GPT or Chad want a stepper.
1. **What was measured:** station, date and time (UT and SAST), "an ionosonde stepped its frequency from about 1.5 to 16 MHz and timed the echoes". Historical example, not live.
2. **Read the axes:** frequency across; virtual height up; "virtual height = echo delay × speed of light ÷ 2". On the illustrative diagram, the label reads "not a real altitude".
3. **The traces:** E near 100 km; F rising to a critical frequency where the echo time shoots up; O and X traces split by Earth's magnetic field.
4. **The proof:** the second-hop echoes at about twice the height. "Nothing sits at 450 km; the pulse bounced twice."
5. **What is derived:** "a computer program (ARTIST-5) fitted the O trace and computed a true-height profile and a peak height". Model parts are named as models (the topside above the peak).
6. **See the real one:** a link to GIRO's ionogram for that exact time, with the full credit block (§3.3) and a line saying that GIRO's image legend, numbers and black overlay lines are GIRO's and ARTIST's, not Mother Earth's.

**Diagram rules:**
- drawn from first principles, not traced from A1;
- generic shapes, no GIRO values, a visible "Illustrative" tag;
- axes labelled with units;
- observed traces drawn as dots, derived curves drawn as lines with a key that says which is which.

## 9. Decisions for Chad (recommendations first)
- **D1, image:** GR13L, 2 May 2024 10:25:00 UT (A1). *Alternatives:* a Kp ≤ 1 day such as 4 May (a new small download, about 65 KB, on a separate go); A2; Hermanus (too sparse in May 2024).
- **D2, rights route:** **R1** now (own diagram plus link-out, no LGDC bytes or values served). R2 only if Chad later chooses to ask LGDC (and inform SANSA) in writing. Any wording would be drafted for Chad to send himself, with "personal, non-commercial control centre" stated. R3 if he prefers nothing public.
- **D3, if R2 is ever cleared:** serve the pixel-identical lossless WebP (19,256 B), unaltered. Overlays in a separate layer, labelled as Mother Earth's. Licence line kept. No background calls to GIRO routes from visitors' browsers.
- **D4, labelling:** every quantity is tagged observed, scaled from observed, predicted, derived or model, as in §5.2. The C-level is described as "the program's own confidence code", never as "good data".
- **D5, explanation:** the six steps of §8.
- **D6, storm contrast (A3):** not in this subchunk. A possible later step, only if it can be explained honestly.
- **D7, Kp line:** include "Kp 3+ at the time (GFZ Potsdam, definitive, CC BY 4.0)", with a REGISTER entry.
- **D8, credit block:** §3.3.
- **D9, caps (estimates):** R1 static growth ≤ 14,000 B. R2 adds ≤ 20,000 B on open (measured 19,256 B).
- **D10, recheck cadence:** yearly, and before any build. Covers the Rules of the Road and Acknowledgements hashes (any change means a re-read), the A1 URL bytes (compare with `21eb509a…5aad`) and the IonoWeb routes. Last checked 6 Dec 2026.
- **D11, GPT's review:** packet with URLs and hashes, no GIRO bytes. GPT opens the public URLs itself.

## 10. Open items and limits
- **O1:** whether "educational and non-commercial research" covers a personal control centre. Not resolved; no contact.
- **O2:** whether quoting a few autoscaled values counts as sharing LGDC data under GIRO's SA rule. R1 avoids it.
- **O3:** the dashed line's identity (modelled topside) and the missing uncertainty bars are inferred from GIRO's text and literature, not from GIRO documentation of this servlet.
- **O4:** the C-level mapping and the confidence-score guidance were read through summarising fetches (Galkin et al. 2013; Themens et al. 2022). GPT may wish to read them directly.
- **O5:** the meaning of list code `C` (SI, _I) and of the header fields (P1 … PS, "146fx512h 5 kHz 2.5 km", "933") is not documented here.
- **O6:** the image is rendered on request by "DIDBasePortal_Servlet 0.1". Bytes may change over time (D10). Within this session, two fetches of A2 gave identical bytes.
- **O7:** SANSA's own terms for ionosonde data and the SANSA GIRO mirror were not read. The RAL explanation pages could not be opened (certificate error).
- **O8:** no manual scaling; ARTIST's F1 handling is a known weakness; hmF2 is model-dependent.
- **Testing:** docs only. Checks run: the sample checksums (7/7, twice), the measurement script's repeatability (identical output), and pixel identity of the WebP re-encode. No suites ran: no page or code changed (testing rule).

## 11. Sources
- GIRO DIDBase portal, Rules of the Road, Acknowledgements List, Ionogram Data Info, IonoWeb portal: `https://giro.uml.edu/didbase/`, `…/didbase/RulesOfTheRoad.html`, `…/didbase/acknowledgements.html`, `https://giro.uml.edu/ionogram-data.html`, `https://giro.uml.edu/ionoweb/`
- A1: `https://lgdc.uml.edu/ionoweb/ionoimage?ursiCode=GR13L&mid=56584324&time=2024-05-02T10:25:00`
- Reinisch, B. W., and Galkin, I. A. (2011), *Earth Planets Space* 63, 377–381, doi:10.5047/eps.2011.03.001; SPASE `http://spase.info/SMWG/Observatory/GIRO`
- Galkin, I. A., Reinisch, B. W., Huang, X., and Khmyrov, G. M. (2013), Confidence Score of ARTIST-5 Ionogram Autoscaling, INAG technical memorandum: `https://www.ursi.org/files/CommissionWebsites/INAG/web-73/confidence_score.pdf`
- Themens, D. R., Reid, B., and Elvidge, S. (2022), ARTIST ionogram autoscaling confidence scores: best practices, URSI Radio Science Letters 4, doi:10.46620/22-0001
- Klipp, T. S., et al. (2020), *Ann. Geophys.* 38, 347–357, doi:10.5194/angeo-38-347-2020 (CC BY 4.0)
- Stankov, S., Stegen, K., Jodogne, J.-C., and Warnant, R. (2010), RMI-Dourbes ionosonde database: status 2010, TN-RMI-2010-02
- NOAA NCEI, Vertical Incidence Soundings (Ionograms): `https://www.ngdc.noaa.gov/stp/IONO/ionogram.html`
- GFZ Potsdam, Kp index API (definitive, CC BY 4.0): `https://kp.gfz.de/`
- NASA CCMC DONKI, flare of 2024-05-09: `https://kauai.ccmc.gsfc.nasa.gov/DONKI/view/FLR/30605/2`

## 12. Changes
- rev 1 (6 Dec 2026): first issue, for GPT's review.
