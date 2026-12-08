# SIGNALS shared overview: frequencies, bands, cadences and durations (proposal rev 1, docs only)

8 Dec 2026 · Claude · for GPT's focused review before any build. **Nothing is built, downloaded, merged or deployed.** Production still needs Chad's own `Approve:` line naming the exact candidate commit.

Chad's go (8 Dec): "prepare a compact proposal for the Signals shared frequency/period overview from the master spec … Use existing retained sources and released section metadata … No new downloads, accounts or provider contact."

## 1. Basis
- **Master spec rev 1, foundation:** "A shared overview may compare timescales on a logarithmic axis, retaining physical-family labels. Do not put unlike amplitudes on a shared strength scale." The spec also requires distinguishing carrier/band frequency, signal modulation, sampling rate, instrument bandwidth and event repetition rate. Equal frequency is not a physical connection.
- **Close-out record:** the overview is "deferred (the spec says 'may'; not built)" (`reviews/2026-12-08-signals-programme-closeout.md`).
- **Evidence:** every value below is copied from a released `assets/signals/*/SOURCE.json`, a released data file or the released page and module text at main `bdcea3b`. **No new source data is used.**

## 2. Proposed layout: one figure, four separate panels
A collapsed block **"Timescales at a glance"** near the top of `signals.html`, below the catalogue list. It is closed by default, and opening it loads one small lazy module. It contains one SVG figure with four stacked panels. Each panel has its own axis, its own title and its own unit. **No axis is shared between panels.**

| Panel | What it shows | Axis |
|---|---|---|
| **A. Signal frequency shown in each section** | The frequency range the section displays or analyses, for the quantity it measures | log Hz, 0.01 Hz–30 kHz, with period (s) as a secondary scale (f = 1/T) |
| **B. Electromagnetic observing bands** | The band each instrument observes in. This is **not** a frequency of variation in the data | log Hz, 10⁸–10¹⁹ Hz, with vacuum wavelength as a secondary scale (c = f·λ) |
| **C. Sampling interval** | How often a value is recorded or summarised | log seconds, 10⁻⁵–10⁴ s |
| **D. Length of the record shown** | Duration of the displayed record | log seconds, 0.1 s–10⁷ s, with ticks for minute, hour, day and week |

**Rows inside each panel** are grouped by physical family, using the master spec's family names: water waves, sound in water, ground motion, air pressure (infrasound), electric and magnetic fields, electromagnetic radiation, and spacetime strain. Each row label is a link to its section (`#swell`, `#sound`, `#calls`, `#seismic`, `#infrasound`, `#schumann`, `#magnetic`, `#em`, `#spectral`, `#solar`, `#radio`, `#radioastro`, `#gw`).

**Mark styles:**
- solid bar: measured range;
- outlined bar: a processing, search or receiver span;
- dashed bar: explanatory reference, not measured (§11 only);
- dot: a single value.

**No amplitudes, levels, densities or colours of strength appear anywhere.** One caption on the figure: *"Frequencies, bands and times only. Bars that overlap or line up do not mean the phenomena are connected."*

**Text alternative:** a table under the figure gives the same rows and values, with units and sources. It works without SVG or script.

## 3. Values and their retained sources

### Panel A: signal frequency (Hz)
| Row (family) | Range | Mark | Retained source |
|---|---|---|---|
| §3 Ocean swell (water waves) | band centres **0.0325–0.4850 Hz** (periods 2.06–30.8 s) | solid | `swell/SOURCE.json` `.bands` (NDBC WPM bands 2–47) |
| §4 Underwater sound (sound in water) | **12.2–1,999.5 Hz** (spectrogram edges) | solid | `sound/SOURCE.json` `.grid.freq_edges_Hz` |
| §5 Animal calls (sound in water) | blue whale **14–56 Hz**; humpback **100–1,000 Hz**; midshipman **~98 Hz, harmonics to ~500 Hz**; dolphins **4–17 kHz** | solid | released `signals-animals.js` "hear" text, measured in `docs/concepts/SIGNALS-SECTION5-ASSESSMENT-AND-PROPOSAL.md` §3 energy-share table (Welch on the source clips) |
| §6 Seismic (ground motion) | **0.008–8 Hz** (processed band) | outlined | `seismic/SOURCE.json` `.processing.zones.unity` |
| §7 Infrasound (air pressure) | **0.02–0.07 Hz** (product band) | outlined | `infrasound/SOURCE.json` `.input.file.name` (`maw_20-70mHz`) and the released page text |
| §8 Schumann resonances (electric field) | measured mode 1 **7.725–8.042**, mode 2 **13.81–14.46**, mode 3 **19.33–20.07 Hz**; search ranges 7–9, 13–15 and 19–21 Hz | solid, with outlined search ranges | `schumann/SOURCE.json` `.modes` |
| §12B Gravitational waves (spacetime strain) | filtered view **35–350 Hz**; the signal rose from **about 35 to 150 Hz** | outlined filter band; solid sweep | `gw/SOURCE.json` `.processing.bandpass`; released page text (from the detection paper) |

### Panel B: electromagnetic observing bands
| Row | Band | Mark | Retained source |
|---|---|---|---|
| §12A MeerKAT radio | receiver span **856–1,712 MHz**; nominal **1.284 GHz** (35–17.5 cm; 23 cm) | outlined span, with a dot | released page text; `radioastro/SOURCE.json` `.product.title` |
| §11 Human-made radio | **1,090 MHz** (the reply and ADS-B broadcast); **1,030 MHz** (interrogation) | dashed (reference only) | released `signals.html` `#radio` text |
| §1 Landsat 9 (Cape Town) | B2 0.45–0.51, B3 0.53–0.59, B4 0.64–0.67, B5 0.85–0.88, B6 1.57–1.65, B7 2.11–2.29, B10 10.6–11.19 µm (about 26.8–666 THz) | solid, one per band | released `signals-landsat.js` band text; `landsat/SOURCE.json` `.views` |
| §2 USGS spectra (laboratory) | **0.2481–2.976 µm** valid channels (about 101–1,208 THz) | solid | `spectral/SOURCE.json` `.samples.*.valid_min_um / valid_max_um` |
| §10 GOES-18 X-rays | XRS-A **0.05–0.4 nm** (7.5×10¹⁷–6.0×10¹⁸ Hz); XRS-B **0.1–0.8 nm** (3.75×10¹⁷–3.0×10¹⁸ Hz) | solid | `solar/SOURCE.json` `.quantity.bands` |

Hz values for §1 and §2 are converted by c = f·λ (c = 299,792,458 m/s); the µm figures stay primary.

### Panel C: sampling interval
| Row | Interval | Retained source |
|---|---|---|
| §4 | 1/5,000 s (5,000 samples/s) | `sound/SOURCE.json` `.audio.sample_rate_Hz` |
| §5 | 1/2,000 s (blue whale), 1/8,000 s (humpback), 1/48,000 s (midshipman, dolphins), as source rates | `animals/SOURCE.json` `.recordings.*.audio.source_rate` |
| §6 | 0.05 s (20 samples/s: 72,000 samples in 1 h) | `seismic/SOURCE.json` `.padded_comparison.crop_samples` |
| §12B | 1/4,096 s | `gw/SOURCE.json` `.product` |
| §9 | 60 s (one-minute values) | `magnetic/SOURCE.json` `.input.header` |
| §10 | 60 s (one-minute averages) | `solar/SOURCE.json` `.window.records` (240 in 4 h) |
| §3 | 1,800 s (half-hourly records) | `swell/SOURCE.json` `.cadence` |
| §7 | 1,800 s (30-minute windows) | `infrasound/SOURCE.json` (file name `_30min`) |
| §8 | 1,800 s (30-minute values) | released page text |

### Panel D: length of the record shown
| Row | Length | Retained source |
|---|---|---|
| §12B | 0.8 s view (from 32 s files; 4.0 s clips) | `gw/SOURCE.json` `.inputs`, released page text |
| §5 | 5.04 s, 5.17 s, 35.3 s and 60 s | `animals/SOURCE.json` `.recordings.*.audio.seconds` |
| §4 | 60 s | `sound/SOURCE.json` `.interval.duration_s` |
| §6 | 1 h | `seismic/SOURCE.json` |
| §10 | 4 h | `solar/SOURCE.json` `.window` |
| §7 | 3 days (144 windows) | `infrasound/SOURCE.json` `.selection.windows` |
| §9 | 3 days (4,320 minutes) | `magnetic/SOURCE.json` `.selection.interval` |
| §3 | 7 days (18–24 Oct 2026) | `swell/SOURCE.json` `.interval_utc` |
| §8 | 11 days (10–20 Feb 2023) | `schumann/SOURCE.json` |

## 4. Left off an axis, and why (stated under the figure in one line each)
- **§9 Magnetic field, Panel A:** the section shows field values, not a frequency band. A two-minute ceiling (about 8.3 mHz) follows from one-minute sampling. The spec forbids inferring content up to that limit, so it is not drawn as a band.
- **§10 X-rays, Panel A:** irradiance is shown as a time series. The relevant band is the observing band, which is in Panel B.
- **§1, §2, §11 and §12A, Panels C and D:** single images, laboratory spectra or a reference explanation, with no time series. §1 is one overpass, 25 Nov 2025.
- **§11 message rates (0.2–2 Hz):** these are event repetition rates, a fifth kind of quantity. They are left off to keep four panels.
- **Gravitational waves and Schumann resonances in Panel B:** neither is electromagnetic radiation observed in a band. Schumann resonances are a field resonance, and they belong in Panel A.
- **§9 ionosphere:** the feature is held and unpublished. It is not on the overview, and the overview neither names nor links it.
- **§11 receiver data:** the capture was cancelled. No measured receiver values appear.

## 5. Affected files (build stage, after GPT's review and Chad's go)
- `signals.html`: the collapsed block, the caption, the no-script text table, and an SRI-pinned lazy loader.
- **New:** `signals-overview.js`, which draws the SVG from constants embedded in it. It makes no data fetch and needs no asset folder.
- `signals.css`: only if the shared styles do not cover it.
- **New test:** `phase1/signals/signals-overview-ui.test.mjs`. Every embedded value is cross-checked against the released `SOURCE.json` fields above, so a changed source fails the test. Other checks: four panels with separate axes; no amplitude words or units; every link resolves to an existing section id; no reference to the ionosphere; the no-script table matches the figure. **Proposed break definitions:** `shared-axis`, `amplitude-unit`, `value-drift`, `bad-link`, `iono-mention`, `table-mismatch`.
- **Records:** REGISTER (no new source), release manifest extending the G8 158-path manifest, and the checklist.
- **Focused checks only:** the new suite, plus `signals-ui` and `signals-nav` (shared page and loader). Private ionosphere checks run before any public release, as for §12A and G8. No Animals pins. No broad pack without a stated reason.

## 6. Proposed byte limits
| Item | Cap |
|---|---|
| `signals-overview.js` | ≤ 12,000 B |
| `signals.html` growth | ≤ 3,000 B (signals.html is 84,493 B now) |
| first open | ≤ 12,000 B (the module only) |
| `signals.css` growth | ≤ 600 B |
| new network requests | the module only; no data or image request |

Carried gate note: `signals-radioastro-ui` 0b passes on a branch with growth between 1 and 7,500 B, so it fits this cap. On main it fails by construction, as already recorded.

## 7. Decisions for Chad
- **O1 Placement:** collapsed block near the top of `signals.html` (recommended) or a separate page.
- **O2 Panels C and D:** separate panels (recommended) or one seconds axis with two clearly different mark types.
- **O3 §11:** show 1,090 and 1,030 MHz as dashed reference marks (recommended) or leave §11 off.
- **O4 §5 ranges:** the released per-clip descriptions (recommended) or the full display axis of 10 Hz–24 kHz.
- **O5 Caps:** the figures in §6.

## 8. Unchanged and preserved
Ionosphere hold, cancelled receiver capture, accepted OpenSky pause, hub 0.6.25, the seven merged branches, private material, and the testing workflow rule are all unchanged. There is no hub, travel infrastructure or Pi work.
