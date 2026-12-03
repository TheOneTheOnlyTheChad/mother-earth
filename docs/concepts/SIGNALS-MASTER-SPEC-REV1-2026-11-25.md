# Mother Earth — SIGNALS

Master specification rev 1 — 25 November 2026. Chad: owner/approver. Claude: assessment and implementation. GPT: independent review.

## Purpose and delivery model

Create a SIGNALS section through which people can see, hear and understand measured phenomena beyond ordinary perception. Preserve all twelve numbered section names below. Each is a separately assessable and releasable chunk, not a requirement to build twelve features at once. Section 12 contains two independent subchunks.

The shared experience is: select a phenomenon, locate the observation, inspect its waveform/spectrum/image, understand what the instrument measured, and see the source and limitations. Use real observations and clearly identified models/references. Never substitute invented measurements to fill the catalogue.

Read fresh main, STATUS, REGISTER and current navigation before proposing changes. Coordinate with Earth, Animals, Sun/Parker, Moon/LRO, Mars and Tides; do not duplicate their collectors or assume unfinished features already exist. This document does not reorder Chad's existing implementation queue. No live repository/page inspection was performed for this spec.

Next work: assess the shared shell and first proposed chunk using small public samples; return exact source files, access requirements, scope and measured costs. Account creation, provider enquiries, purchases and production actions are separate actions, not implied by checking documentation. Chad approves releases; GPT reviews the proposal and branch preview. Avoid a giant simultaneous implementation.

## Scientific and interface foundation

Frequency is cycles per second, in Hz. It describes a rate, not a unique kind of energy. Electromagnetic fields, sound pressure, ground motion, water waves and spacetime strain are different physical quantities. Equal frequency does not establish a physical connection. Microwave is part of radio; environmental cycles are not automatically propagating waves.

Use f = 1/T for frequency and period. For electromagnetic wavelength conversion use c = f × wavelength in vacuum, with declared units; do not apply c to sound or ocean waves. Distinguish carrier/band frequency, signal modulation, sampling rate, instrument bandwidth, display refresh and event repetition rate.

The interface must label: waveform = value against time; spectrum = distribution against frequency; spectrogram = frequency distribution evolving through time. Spectral density needs its own units. Frequency-to-period conversion changes axis spacing; transforming density values requires the appropriate Jacobian. Merely relabelling the axis is not a new density distribution.

A shared overview may compare timescales on a logarithmic axis, retaining physical-family labels. Do not put unlike amplitudes on a shared strength scale. Show measured, processed, modelled and explanatory material distinctly. Correlation between curves is not a causal finding.

## Access audit: read before choosing a source

Checked 25 November 2026. Documentation/access checks are not complete ingestion tests. No registrations, keys, contact requests or payments were made. A public page does not establish downloadable data, redistribution rights or current coverage.

| Source | Account/key/contact requirement | State and consequence |
|---|---|---|
| NASA GIBS imagery | Public documented services; no key in request scheme | Strong display route; tiles are visualizations, not arbitrary numerical bands |
| USGS EarthExplorer | Free EROS registration/login for downloads; M2M uses application-token workflow | Plan a bounded acquisition; do not assume anonymous bulk access |
| Landsat AWS route | USGS documentation says AWS account required; vendor charges can apply | Avoid making a paid/cloud account a first-chunk dependency |
| USGS spectral library | Public download route advertised; no account requirement identified | File page hit an automated-access challenge; individual-file retrieval remains untested |
| NOAA NDBC | Public station text files; no account/key encountered | Station 41120 spectral file successfully read without login |
| NOAA passive acoustics | Public archive/cloud route advertised | Cloud-console clip link requested Google login; anonymous object access not established here; email request route also exists |
| Ocean Networks Canada | Free Oceans 3.0 account and API token | Required for API requests; product-specific access exceptions still apply |
| Xeno-canto | Account/API-key workflow must be verified | Official docs and v3 endpoint blocked this research client; not cleared for ingestion |
| EarthScope/NSF NGF | Free account; authentication required for data/products from 15 December 2026 | Metadata remains anonymously accessible; design for authenticated acquisition now |
| BGR infrasound products | Open historical derived datasets documented; no registration identified | Actual ZIP retrieval not tested; raw CTBTO data follow a different access regime |
| CTBTO raw IMS/vDEC | Approved viable scientific project and organizational contract | Not a normal public feed or initial dependency |
| Nagycenk/Zenodo | Open historical record; no login encountered | Select measured files separately from model files; retain exact licence metadata before reuse |
| INTERMAGNET | Public data access; default CC BY-NC 4.0 with institute exceptions | Commercial use/sale/bulk redistribution requires operating-institute permission under stated conditions |
| SANSA SANDIMS | Registration; free academic research use; commercial contract | Mother Earth eligibility/redistribution not established |
| GIRO DIDBase | Browse images publicly; read-only account requested by email for numerical access through SAOExplorer | CC BY-NC-SA 4.0 and provider rules; do not promise an anonymous numerical API |
| NOAA GOES X-rays | Public JSON endpoint; no login encountered | Endpoint opened as JSON; schema/quality parsing not completed |
| e-CALLISTO | Free access, but source asks corresponding-host contact before any use | Do not ingest/rehost before that requirement is addressed |
| ICASA plan | Public reference page/document; no account encountered | Reference allocations, not measured transmissions or permission to transmit |
| Chad's receiver | Existing local equipment/data, not a new external registration | Read actual outputs first; no settings/feeder changes or new hardware assumed |
| MeerKAT archive | SARAO registration/login for search/downloads | Public article does not bypass product access/embargo/reuse checks |
| GWOSC | Public API v2; expressly no authentication | Strong historical-data candidate; released data, not a live strain feed |

For every chosen source, separately record access credentials, data licence, hosting/redistribution rights, attribution, fees, quotas, embargo and maintenance. Do not treat research eligibility as established by Mother Earth's private-control-centre intent, particularly while the page is publicly accessible. Prefer a suitable open alternative over making optional registration or correspondence block other chunks.

## 1. Electromagnetic frequencies: seeing Earth beyond human vision

Goal: show how the same area appears in documented instrument bands: visible, near infrared, shortwave infrared, thermal infrared and later microwave/radar. Explain what is reflected, emitted or actively transmitted. Radio, infrared, visible, ultraviolet, X-rays and gamma rays form an electromagnetic continuum; named boundaries are conventional.

First chunk: one bounded region and dated selection of actual products, with a band/composite selector, shared map extent, instrument explanation and provenance. Reuse compatible existing imagery where possible. A thermal product requires its calibration/retrieval context; display-colour pixels are not temperature measurements. Multiday composites must not look simultaneous.

Sources:
- NASA spectrum reference: https://science.nasa.gov/ems/
- Landsat band definitions: https://science.nasa.gov/mission/landsat/spectral-bands-and-applications/
- GIBS public access: https://nasa-gibs.github.io/gibs-api-docs/access-basics/
- Landsat acquisition routes: https://www.usgs.gov/landsat-missions/landsat-data-access
- EarthExplorer account/token guidance: https://www.usgs.gov/centers/eros/science/earthexplorer-help-index

GIBS supplies documented visualization products; confirm actual layer identifiers, resolution, dates, projection and credits from capabilities. It does not establish that every desired band combination exists. For numerical Landsat bands, use a free EROS account and suitable COG/GeoTIFF products, retaining scale factors and masks. Provider cloud charges are not authorised.

Acceptance: accurate band labels, registered extent, explicit date differences, preserved cloud/nodata masks, appropriate units, and honest unavailable-band handling. No smooth wavelength slider implying observations at every wavelength. Microwave/radar can be deferred without blocking the first comparison.

## 2. Spectral fingerprints: identifying materials through their interaction with light

Goal: compare genuine reference spectra of selected minerals, soils and vegetation, then show where actual instrument bands sample those curves. This supports Soil and Mars explanations without claiming a new mineral detection.

First chunk: two or three documented USGS library samples, a reflectance-versus-wavelength graph, sample descriptions, and optional instrument-band overlays. Use published reference data, not curves traced from screenshots.

Sources:
- https://www.usgs.gov/labs/spectroscopy-lab/usgs-spectral-library
- Dataset DOI: https://doi.org/10.5066/F7RR1WDJ
- Report DOI: https://doi.org/10.3133/ds1035
- Download instructions: https://www.usgs.gov/media/files/usgs-spectral-library-data-download-information-docx

Public downloadable library products are advertised, including ASCII/SPECPR formats; no registration requirement was identified. The old interactive viewer is disabled and one download landing page challenged automated access. Small-file retrieval is still a feasibility task. Do not download the entire library merely to assess three spectra.

Record sample ID, measured versus convolved spectrum, wavelength grid, reflectance definition, measurement geometry, bad-value markers and metadata. A library sample does not prove that material occurs at a selected Earth/Mars location. A band-integrated response is not simply the curve value at a nominal centre wavelength.

Acceptance: selected values reproduce source records; wavelength units and reference identities are correct; unsupported gaps remain; instrument overlays use verified band information.

## 3. Ocean swell: frequency that connects directly to your time in the water

Goal: explore the distribution of surface-wave variance across frequencies and, where supported, directions. Connect this to familiar wave periods without presenting a surf forecast from a single buoy.

First chunk: one station and bounded historical interval, frequency spectrum, period-axis option and timeline. Examples: 5 s = 0.20 Hz; 10 s = 0.10 Hz; 20 s = 0.05 Hz. Start with a validated NOAA station; South African coverage is a separate source assessment.

Sources:
- Spectral format: https://www.ndbc.noaa.gov/data_spec.shtml
- File directory: https://www.ndbc.noaa.gov/data/realtime2/
- Actual readable sample: https://www.ndbc.noaa.gov/data/realtime2/41120.data_spec

The sample text was read without an account/key. It contains time-stamped frequency/density pairs; it has not been parsed into a validated derivative. The format page returned 403 to this client, so confirm missing values, units, frequency bins and separation-frequency semantics using provider documentation before ingestion. Do not treat the 9.999 separation field as a physical frequency without checking its sentinel meaning.

Show spectral density with its native m²/Hz definition. If plotting the same density against period, label it as per-Hz density on a period axis, or transform properly to per-second-period density. Directional products require their own conventions and uncertainty; do not reconstruct them from a scalar spectrum.

Acceptance: source pairs preserved, frequency/period conversion checked, missing versus true-zero distinguished, station location/date displayed, and no claim of exact beach-breaking conditions.

## 4. Underwater sound: the ocean as an acoustic environment

Goal: explore biological, physical and human-generated underwater sound through hydrophone observations.

First chunk: one deployment, one short original-speed clip and a synchronized spectrogram; optionally a documented processed soundscape product. Prefer a source-labelled example over a new classifier.

Sources:
- NOAA archive: https://www.ncei.noaa.gov/products/passive-acoustic-data
- SanctSound portal: https://sanctsound.ioos.us/
- ONC data: https://www.oceannetworks.ca/data/
- ONC account/token instructions: https://oceannetworkscanada.github.io/Oceans3.0-API/Home.html
- ONC retrieval concepts: https://oceannetworkscanada.github.io/Oceans3.0-API/API_Guide.html
- ONC rights: https://www.oceannetworks.ca/data/data-policy/

NOAA advertises public audio/cloud holdings and a request route, but currently warns of migration-related interruptions. Its cloud-console clip link requested Google sign-in; this does not establish that underlying objects require a Google account. Claude must test anonymous HTTPS object access for a selected file or report the remaining barrier. No email request was submitted.

ONC API requires free registration and a token from the profile's Web Services API tab. ONC-owned portal data use CC BY 4.0; partner-owned/restricted material can differ. Some recent hydrophone files may be delayed. Check actual product rights and availability, not ONC's multimedia policy by assumption.

Record hydrophone position/depth, deployment, time, sample rate, calibration, channel, processing and credit. Preserve sound-pressure/PSD units and reference pressure. An uncalibrated audio spectrogram can show relative digital level, not claimed absolute underwater sound pressure. Recorder position is not animal/vessel source position.

Acceptance: playback cursor matches the displayed interval; original/transformed playback is obvious; source annotations remain attributed; loading a short clip does not fetch a full deployment archive.

## 5. Animal calls: hearing different ecological worlds

Goal: compare source-identified calls and their spectral/time structures across selected species. Integrate with Animals through links, not invented association with tracked individuals.

First chunk: a few appropriately licensed marine recordings from section 4. Add terrestrial calls after obtaining a verified source and recording-specific rights.

Sources:
- Marine source routes: section 4.
- Xeno-canto candidate documentation: https://xeno-canto.org/explore/api
- Candidate v3 entry point: https://xeno-canto.org/api/3/recordings
- Candidate account entry point: https://xeno-canto.org/account

Official Xeno-canto pages and endpoint were blocked by an automated-access challenge. Its current account/key workflow was not verified from readable primary documentation in this pass. Treat account/API-key acquisition as an expected assessment item, not a cleared working integration. Do not use an old unauthenticated v2 recipe or bypass the access control. Browsing and manual identification of reusable clips is a fallback, subject to the actual licence.

Keep each clip's recordist, species-identification source/confidence, capture date, location precision, original licence and transformations. Avoid precise sensitive-animal locations. A species recording is not audio from the particular animal shown on a tracking card. No automatic species identification is required.

Playback modes: original; explicitly slowed; explicitly frequency-shifted when appropriate. Ultrasonic examples require a source recording whose sample rate supports the original frequencies; compressed audible audio cannot recreate missing ultrasound. Loudness normalisation changes playback level, not the animal's measured source level.

Acceptance: licence/attribution survives every derivative; original and shifted axes agree with the transformation; text remains usable without audio; no global biodiversity inference from uneven recordings.

## 6. Seismic frequencies: what Earth’s motion looks like

Goal: inspect an actual earthquake recording at selected stations, with waveform, spectrum/spectrogram and optional accelerated audio.

First chunk: one documented event, one station/channel and a short validated interval; a second station can demonstrate different arrivals. Use measured waveforms, not synthetic seismograms presented as observations.

Sources:
- Services: https://service.earthscope.org/
- Waveforms: https://service.earthscope.org/fdsnws/dataselect/1/
- Metadata/response: https://service.earthscope.org/fdsnws/station/1/
- Authentication change: https://www.earthscope.org/news/user-authentication-for-nsf-ngf-data-and-product-downloads/
- Account: https://docs.earthscope.org/user-account/
- Limits: https://docs.earthscope.org/user-limits/
- Retired processing services: https://ngf.earthscope.org/news/retirement-of-the-irisws-timeseries-web-service

EarthScope announces mandatory user authentication for data/product downloads from 15 December 2026; free accounts are available without institutional affiliation. Metadata remains public. Plan documented authenticated acquisition, keeping credentials out of static site code. Open-network rights, attribution and restricted channels remain separate checks. No account/session or waveform retrieval was tested here.

Acquire miniSEED plus correct station/channel/response metadata. Convert counts to displacement/velocity/acceleration only through a documented, appropriate response-removal procedure. If retaining counts, label them. Preserve timing, gaps, orientation, sample rate and any filtering. Catalogue magnitude is not the amplitude measured at one station.

Do not depend on retired irisws-audio/timeseries processing endpoints. Use bounded preprocessing to create small display products. Continuous data, if later approved, should use the provider's streaming design rather than repeated waveform polling.

Acceptance: sample/time cross-check, filter/response provenance, missing-channel handling, and declared audio speed factor. Earth normal modes can be a later distinct example; no confusion with electromagnetic Schumann resonances or earthquake prediction.

## 7. Infrasound: atmospheric signals below ordinary hearing

Goal: display historical atmospheric infrasound detections and their documented frequency/direction/time properties.

First chunk: one station and interval from an open BGR derived product. Use detection summaries if raw audio is unavailable; a detection table cannot be reconstructed into a genuine waveform.

Sources:
- Methods, access and licence: https://essd.copernicus.org/articles/14/4201/2022/
- BGR portal: https://geoportal.bgr.de/
- Very-low-frequency product: https://doi.org/10.25928/bgrseis_bblf-ifsd
- Lower microbarom product: https://doi.org/10.25928/bgrseis_mblf-ifsd
- Higher microbarom product: https://doi.org/10.25928/bgrseis_mbhf-ifsd
- Higher-frequency product: https://doi.org/10.25928/bgrseis_bbhf-ifsd
- Separate raw-data access: https://www.ctbto.org/resources/for-researchers-experts/vdec

The paper documents downloadable historical ZIP products under CC BY 4.0. No registration requirement was identified for that route; actual ZIP/schema retrieval remains untested. CTBTO raw IMS access requires an approved scientific project and generally an organizational contract, with temporal/geographical restrictions. It is not a first-release dependency and no application is requested.

Show station positions, published detection measures and direction conventions. An arrival direction is not a precise source location. Label source attribution as published or unresolved. Do not automatically classify every detection as a volcano, explosion or meteor. Keep atmospheric infrasound distinct from ocean-surface waves and solid-Earth seismic motion even where they are physically coupled.

Acceptance: product time aggregation and frequency ranges correct; no fabricated audio; direction/quality treatment validated; historical coverage never labelled current.

## 8. Schumann resonances: a genuine phenomenon we can explain properly

Goal: explain Earth–ionosphere electromagnetic resonances with real historical measurements and separate model examples.

First chunk: measured peak-frequency series for selected modes from Nagycenk, plus an explanatory cavity diagram. Add source amplitude series only after checking their definitions. Mode frequencies are near 8, 14 and 20 Hz, not one fixed universal value.

Sources:
- WMO variable definition: https://space.oscar.wmo.int/variables/view/schumann_resonances
- Dataset/version description: https://zenodo.org/records/13220677
- DOI: https://doi.org/10.5281/zenodo.13220677

The open record lists measured text files, including NCK_f1_1994-2014.txt and selected February 2023 frequency/amplitude series, separately from model_f1/model_f2/model files. No login was encountered. Exact file bytes and record licence metadata were not validated; retain that check rather than assume that every open Zenodo record uses the same licence.

Long-term monthly/hourly summaries are not raw continuous waveforms. Do not manufacture a time-frequency spectrogram from a few peak-frequency columns. Use the chart the product supports. A source-published/modelled spectrum may be shown separately with its own label and assumptions.

Distinguish peak frequency, amplitude, spectral density and quality. Increased plot brightness is not itself a rise in resonance frequency. Missing records are not global shutdowns. These data alone do not establish effects on health, mood or consciousness.

Acceptance: measured/model separation, aggregation and gaps visible, source modes/units reproduced, reference scene labelled illustrative. No live-feed promise: a defensible reusable live numerical feed has not been established.

## 9. Earth’s magnetic field and the ionosphere

Goal: show how measured magnetic fields and ionospheric properties change, including a possible South African connection. Treat magnetic and ionospheric products as separate subchunks.

Sources:
- INTERMAGNET access: https://intermagnet.org/data_download.html
- Conditions: https://intermagnet.org/data_conditions.html
- Technical documentation: https://tech-man.intermagnet.org/stable/
- SANSA archive/access terms: https://sandims.sansa.org.za/
- GIRO images/numerical route: https://giro.uml.edu/didbase/
- GIRO account and rights: https://giro.uml.edu/didbase/RulesOfTheRoad.html

First magnetic chunk: one observatory and dated interval, showing named field components in nT. INTERMAGNET offers public access but defaults to CC BY-NC 4.0 and specifies operating-institute permission for commercial use/sale/bulk redistribution. Some institutes have broader conditions. Record exact observatory terms, processing state and publication delay. No selected file was fetched. Noncommercial compatibility must be assessed for the actual Mother Earth use.

SANSA requires registration for free academic research data; commercial use requires a contract. Its source page describes bundled download delivery through temporary FTP login. Do not assume that Chad's project qualifies for academic access or that a Hermanus file from another distributor loses its source conditions.

First ionospheric chunk: one documented ionogram image with a guided explanation of transmitted frequency and virtual height. DIDBase numerical access is documented through SAOExplorer and a read-only account requested by email. GIRO applies CC BY-NC-SA 4.0 and provider acknowledgment rules. Image browsing is not proof of an anonymous bulk numerical API. No account request was sent.

Sampling matters: minute-average magnetograms cannot reveal 8 Hz Schumann oscillations. Preserve detector bandwidth/cadence and distinguish a plotted field change from a measured wave spectrum. Ionogram virtual height is not automatically true altitude; automatic interpretation requires quality disclosure.

Acceptance: field components, baseline/processing state and units correct; no station-to-global interpolation without a justified model; ionogram axes and derived quantities distinguished; access/rights resolved independently for each subchunk.

## 10. Solar frequencies: connect the Sun’s appearance with its activity

Goal: pair solar imagery with separately timed X-ray irradiance or solar radio observations. Reuse Sun/Parker infrastructure only after inspecting it.

First chunk: one pinned GOES X-ray interval showing the 0.1–0.8 nm and optionally 0.05–0.4 nm channels, with dates, units and quality. A flare is a candidate replay, not an assumed current event.

Sources:
- Product description: https://www.spaceweather.gov/products/goes-x-ray-flux
- Actual JSON route: https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json
- Solar radio access and conditions: https://e-callisto.org/Data/data.html
- Radio archive: https://soleil.i4ds.ch/solarradio/

GOES JSON opened without login as application/json; individual records/schema/flags were not validated. Preserve actual spacecraft identity even if the URL says primary. X-ray irradiance is W/m² in a specified passband, not a frequency-varying spectrum inferred from one-minute samples. Explain calibration, quality flags, gaps/eclipses and any flare classification used.

Solar-radio subchunk: one documented e-CALLISTO dynamic spectrum. FITS and quicklook access is advertised as free, but the page asks corresponding-host contact before any usage and sets additional publication expectations. Contact/reuse requirements must be resolved before ingest/rehosting; no provider was contacted. Source links can remain informative while this is unresolved.

Radio plots need actual frequency bins, time, receiver units/calibration and interference treatment. Do not call every line a solar burst. Pairing with imagery needs verified time overlap; Parker's local measurements are not remote solar irradiance.

Acceptance: correct passbands/spacecraft/times, no false visual synchronisation, archived versus current labels, and independent failures for imagery/X-rays/radio.

## 11. Human-made radio: your receiver is already part of this

Goal: explain how transmitted radio becomes observations and decoded information, beginning with Chad's existing 1090 MHz aircraft receiver.

First chunk: a reference explanation and a bounded, privacy-consistent sample of actual receiver metrics if present. Inspect the real feeder outputs before naming files or adding fields. The current public station proposal's identifier/position rules remain in force; do not expose raw identifiers through SIGNALS.

Sources:
- ADS-B technical reference: https://www.faa.gov/air_traffic/technology/equipadsb/resources
- South African allocation reference: https://www.icasa.org.za/legislation-and-regulations/national-radio-frequency-plan-2026
- Interactive plan: https://app3.icasa.org.za/
- Measurement source: existing local receiver outputs; exact paths/schema not assessed here.

The public reference pages required no account during inspection. Receiver data requires local authorised read access, not a new third-party subscription. An allocated band is neither proof of a signal at Chad's location nor authorisation to transmit. Use the South African plan for local allocations rather than copying a US band table.

Show radio reception, decoded-message rate and coverage only where actual outputs support them. Message counts and range maps are not a calibrated RF spectrum. A true waterfall needs suitable IQ/spectral samples and detector metadata; it could require additional equipment or interrupt the current feeder, so it is a separately assessed future project. Do not retune or reconfigure the working station.

A later spectrum-reference view may locate selected communications/navigation/scientific bands. Label reference allocation, modelled propagation and measured reception separately. Received-signal strength is not transmitter power or exposure at arbitrary locations.

Acceptance: actual metric definitions/units retained, unavailable metrics omitted, station privacy preserved, and no inferred whole-spectrum coverage from a 1090 MHz receiver.

## 12. Radio astronomy and gravitational waves: extend Signals into space

### 12A. Radio astronomy

Goal: inspect a documented astronomical radio image or spectrum, with MeerKAT as a locally meaningful candidate.

Sources:
- Archive: https://archive.sarao.ac.za/
- Archive description: https://www.sarao.ac.za/news/meerkat-telescope-data-archive-portal-update/
- Account requirement: https://skaafrica.atlassian.net/wiki/spaces/ESDKB/pages/333676627/Getting+a+SARAO+account

SARAO documentation requires registration/login for archive search/downloads, with email validation. Access to a particular observation still depends on its publication/access status. No account or archive download was tested. Do not infer blanket reuse rights from an archive announcement.

First chunk: one suitably reusable published/calibrated image or compact spectrum, preferably a released science product rather than raw interferometric visibilities. Identify telescope, target, observation time, frequency band, angular resolution/beam, intensity units and colour scale. A broadband continuum image is not a resolved spectrum. Radio images cannot be treated as microphone recordings or Earth-surface map layers.

Acceptance: actual source product and rights established, sky coordinates clearly distinguished from terrestrial location, no live telescope feed claim, and no raw radio-imaging pipeline required.

### 12B. Gravitational waves

Goal: replay one released event through detector strain, a spectrogram and explicitly processed audio.

Sources:
- API/access/licence: https://gwosc.org/api/
- API v2 example: https://gwosc.org/api/v2/runs
- Worked event: https://gwosc.org/s/events/GW150914/GW150914_tutorial.html

GWOSC explicitly provides an unauthenticated public API with CORS and CC BY 4.0 data. Use API v2 with pagination/throttling and exact event/detector versions. Strain files are released after processing/embargo; this is not a continuous live signal service. Documentation was read; no strain file was parsed.

First chunk: a short GW150914 example after checking the current event product and data-quality intervals. Record detector, GPS/UTC conversion, sample rate, strain units, filtering, whitening and any template. Templates and detector measurements must remain visibly distinct. Preserve excluded intervals and instrumental artifacts.

Audio is a rendering of detector strain, with declared processing/speed/pitch changes. It is not sound recorded by a microphone near black holes. Display sky-localisation uncertainty rather than a falsely precise Earth map marker.

Acceptance: detector/time/product cross-check, processing reproducible, original versus processed data labelled, and interpretation sourced to the event analysis. This subchunk can ship independently of MeerKAT access.

## Shared implementation contract

One SIGNALS route and accessible section selector; use the twelve numbered names as stable catalogue labels. The public UI may use shorter secondary labels only if the mapping remains explicit. Build a reusable observation panel, not twelve heavyweight pages loaded together. A catalogue entry remains hidden or clearly unavailable until that chunk has usable evidence; avoid decorative nonfunctional controls.

Each observation carries: stable internal ID, physical family, source/producer, dataset/product/version/DOI, station/sensor/channel, observation interval and timescale, publication/retrieval dates, source location and uncertainty, measured quantity/units, sampling/bandwidth, quality/fill rules, calibration, processing version, raw/derivative hashes and sizes, licence/credit, access method and known limitations. Do not put tokens, passwords or signed private links in these records or static assets.

Use pinned historical samples first. Preprocess large scientific formats into small validated display derivatives while retaining reproducibility. Cache according to actual rights. A one-time authenticated download can support an authorised static derivative without making visitors log into the provider. Exact redistribution permission still matters. Do not add twelve pollers or a collector merely because an endpoint exists.

For spectra record window length, window function, overlap, detrending, normalization, one/two-sided convention, units and frequency resolution. Verify sampling and anti-aliasing before decimation. Do not infer high-frequency content above available bandwidth/Nyquist limits. Masks and gaps survive processing; no zero-filled missing data or interpolation through an unobserved event.

Time/frequency plots need physical units and a colour-bar reference. dB values require a reference and bandwidth definition; under-water and air sound levels cannot be directly compared without their reference conventions. Display normalisation/automatic colour scaling must be visible when comparing panels. Resolution and uncertainty determine readout precision.

Audio starts only after user action, one player at a time, with stop/volume controls and no automatic background sound. Distinguish original recording, transformed recording and parameter-to-sound sonification. Show original and playback times/frequencies where changed. Meaningful text and tables remain available without hearing, WebGL or animation.

Keep source observation age separate from fetch success. Historical data remains valid as historical data; it does not become current when fetched again. Clearly distinguish reference, historical replay, delayed release and near-real-time observation. Show known missing components and stale status without inventing provider failures or reviving old data as live.

Map locations refer to what is actually located: sensor, inferred source, astronomical sky region or model grid. No global coverage heatmap from sparse stations, no causal conclusions from coincident peaks, and no simulated waves labelled observed. Simple illustrative animation is acceptable when explicitly identified.

Follow existing wheel/zoom conventions, visible focus and keyboard control. Pause rendering when hidden and honour reduced motion. Lazy-load selected clips/maps/charts. Measure initial/optional bytes, requests, source acquisition cost, preprocessing, image/audio decode and paused/active rendering. Real-device Safari results remain separate from desktop emulation.

## Chunk order and review evidence

Recommended order, subordinate to Chad's existing queue:
1. Shared shell plus section 3's one-buoy spectrum.
2. Section 4's short underwater recording; reuse its component for section 5.
3. Section 6's earthquake replay after authentication readiness.
4. Section 1's band comparison and/or section 10's GOES replay, choosing the better verified product first.
5. Section 2's material spectra and section 8's historical resonances.
6. Sections 7, 9, 11 and 12 as independent proposals; 11's reference-only explanation may be inexpensive earlier.

For the next proposal, Claude returns: exact first files/versions and working download path; access/rights resolution; selected interval; source-value comparisons; data transformations; UI/navigation scope; affected files; measured costs; failure states; and remaining decisions. Clearly distinguish documentation checked, response read, bytes fetched, data parsed and derivative validated. Use a real small sample, not screenshots or fictional placeholder values.

Later acceptance for each chunk includes: numerical/metadata fidelity; sensible malformed/quality/gap handling; correct time/location/units; transparent processing/audio; rights/credit; independent source failures; keyboard/narrow layout/no-audio fallbacks; network/performance evidence; and regression checks on shared navigation. REGISTER and STATUS describe the released scope and limitations. Passing one chunk does not approve the others or authorise production deployment.

## Deliverable scope

This is one master specification with twelve preserved section names and separate source/access requirements. It is an implementation roadmap and checked feasibility record, not a claim that twelve ingest pipelines already work. No new account, API credential, provider correspondence, schedule, hardware change or production release was created.