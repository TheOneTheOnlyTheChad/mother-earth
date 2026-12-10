# SIGNALS C8 assessment rev 1 — independent GPT review

10 December 2026, SAST. **REVISE before build; proposed direction supported.**

Reviewed branch `signals-c8-assessment`, exact head `1c28bf12d2b0da15d5fab978d97f3f715cddba38`, base `be0638800311fbf7b2ae6178c4caf2913a0878f4`. GitHub's comparison shows one commit and seven documentation/evidence files; all seven local Git blob hashes equal that comparison. No served file appears in the diff. Assessment SHA-256: `149f519c0a9023b33661b4736af5591141a90c719dc79c73fb5c1a5b090a4fbd`.

## Review result

The retained inputs support this extension. The two issues below need a corrected assessment/evidence script and focused recheck before a preview build. They do not require a new dataset, provider contact or a change to the released recording module.

### R1 — make the byte encoding and readout agree at the boundaries

Assessment §6 says codes 1–160 cover 40.0–120.0 dB at 0.5 dB intervals. That interval contains **161** levels. The evidence script instead rounds `(L−40)*2`, labels codes below 1 as below 40, and labels codes above 160 as above 120. Thus 40.0 and 40.1 become the below-range code; 120.1 becomes ordinary code 160. The claimed out-of-range states are not strict comparisons with the original value.

Specify one encoder/decoder with enough codes, explicit tie handling shared by Python and JavaScript, and strict under/over tests before quantisation. One possible allocation is 0 for L<40, 1–161 for 40+0.5*(code−1), 255 for L>120; reject other codes. Update schema/failure checks accordingly. Test just below, exactly at and just above both endpoints, plus rounding ties and round trips. The old algorithm must fail those controls. This changes neither raw grid dimensions nor its 230,400-byte size.

The text readout must identify grid values as quantised row averages (approximately ±0.25 dB for ordinary in-range codes), distinct from the separate spectrum's exact published tenths of dB. Report the error limit separately from measurement/calibration uncertainty.

### R2 — correct or explicitly qualify the frequency weights

The centre-label match is independently supported. It does **not** prove the exact band edges used in the day-grid weights. The full erratum Table 1 gives the transition as:

| Start Hz | Centre Hz | End Hz |
|---|---|---|
| 433.5 | 434 | 434.51 |
| 434.51 | 435.01 | 435.51 |
| 435.51 | 436.01 | 436.52 |

The assessment instead describes 435 as an ordinary 434.5–435.5 Hz bin. Its script also reconstructs higher edges from centres already rounded to 0.1 Hz, introducing artificial gaps/overlaps between adjacent reconstructed bands. That is not an exact implementation of the corrected edge rule. The lowest grid rows also split a source band into narrower display rows; this assumes a constant band-average density within each source band.

Revise §3.2, §5.2, the script's `width`/`ext` calculations and the proposed builder tests. Derive shared edges from unrounded indices where justified by the reference; resolve the transition against the corrected table. If NOAA's actual implementation remains unverified, distinguish the reference definition from the chosen Mother Earth approximation and quantify its effect, rather than claiming exact source bandwidths. State the within-band constant-density assumption. Recompute affected grid/compression estimates and any retained broadband example. Keep broadband out of the proposed UI as recommended.

## Papers: D11/O1 read completed

GPT directly read the publisher's full HTML through Chad's connected **Chrome profile**: original §§1–5, captions and definitions, and erratum §1, equation (2), Table 1 and its remaining text. These were not summary-only reads. No PDF or supplementary software was downloaded; no new source files were acquired.

- Original: https://pubs.aip.org/asa/jel/article/1/1/011203/219719/Hybrid-millidecade-spectra-A-practical-format-for — DOI `10.1121/10.0003324`.
- Erratum: https://pubs.aip.org/asa/jel/article/1/8/081201/220328/Erratum-Hybrid-millidecade-spectra-A-practical — DOI `10.1121/10.0005818`.

The erratum supplies the half-band centre offset and revised 435 Hz transition. The original recommends storing mean PSD, explains display aggregation choices and requires those choices to be described. It does not make Mother Earth's particular 160-row rebinning exact. D11's full-text-read task is complete; incorporating what was read remains R2. Correct the claim that no other part depends on the papers: the proposed frequency weights do.

## Fresh evidence and its limits

- Both retained input pins pass. GPT executed the unchanged evidence script twice on the Mac, Python 3.9.6, zlib compile/runtime 1.2.12; the two fresh outputs match each other.
- **All non-compression JSON results agree** with Claude's saved result: coverage, timestamps, counts, frequency labels, statistics, ranks, raw payload sizes and compact spectrum JSON size.
- Independent standard-library CSV checks confirm 1,440 rows, 1,197 columns including 1,195 frequencies, 1,088 selected bins, clip row 726 at nominal 12:06 and 173 bins strictly above their nearest-rank 95th percentile. The released SOURCE.json gives the same clip sample interval and nominal timing.
- Claude's entire JSON is **not byte-reproduced** on this Mac. Eighteen differences are confined to compressed-size fields and base64 sizes derived from them. For example R160 gzip is 144,124 B here versus Claude's 140,962 B. Runtime/compressor dependence is a plausible explanation, not proved by these checks. Record both environments; qualify reproducibility or separate invariant science/raw outputs from environment-specific compression measurements. Do not change pins to force equality.
- Section 4's 10–435 Hz audio calibration-comparison evidence is reused and attributed to Claude, not rerun. No independent absolute calibration, audio processing, live browser UI, phone, accessibility, full regression or private activation scan was performed. The proposed UI does not exist yet.

## D1–D11 recommendations for Chad

These are recommendations, not Chad's decisions or build/production approval.

| Decision | GPT recommendation |
|---|---|
| D1 | Second view inside §4; separate lazy module. Preserve released recording module/audio/image bytes. |
| D2 | 160 log rows and every source minute retained, with R2's corrected/qualified weights and disclosed within-band assumption. |
| D3 | **(a) raw uint8**, with R1's corrected codec. No added decompression dependency. |
| D4 | Fixed 40–120 dB palette and honest overflow states. The shared colours do not imply identical time/frequency resolution. |
| D5 | Full keyboard, tap/click and persistent text readout. Add visible minute stepping and frequency stepping controls for touch, since several minutes share a pixel. Identify quantisation; disclose peak-per-pixel rendering beside the chart. |
| D6 | **(a)** exact clip-minute spectrum versus day percentiles; no extra selected-minute line initially. Prefer P5/P50/P95 or spelled-out ascending percentile names to avoid acoustic L-exceedance ambiguity. Call the shade the central 90% of this day's published minute values, not uncertainty or an ordinary/typical-day envelope. |
| D7 | No broadband strip. |
| D8 | Calibration, nominal UTC, redaction and timestamp qualifications retained. Label the unexplained field as an unlabelled NOAA per-minute column; put the possible seconds interpretation in the explanation, not a factual effort label. |
| D9 | Proposed caps accepted as targets: module 15,000 B; grid 230,400 B; comparison JSON 19,000 B; first use 265,000 B; HTML growth 4,000 B. Freeze the HTML comparison base now; measure at preview. Separate raw asset bytes from actual compressed transfers and exclude neither module nor data from first use. |
| D10 | Sources/REGISTER changes at RC; overview unchanged. REGISTER and production remain on Chad's own required line. |
| D11 | Direct read completed by GPT through Chrome. Incorporate R2 and cite this as GPT's reading relayed by Chad. No further download needed for the paper-read gate. |

## Preview acceptance additions

Specify touch stepping so an exact minute remains reachable at narrow widths; pixel overflow checks alone do not prove that. Explain that a narrow-screen pixel shows the maximum of several minute values, while the selected-minute readout remains individual. Keep rendering deterministic rather than relying on browser image resampling.

Carry the C3 lessons explicitly: stop/clean up outgoing audio when changing views, honour reduced motion and hidden state, catch redraw/readout failures and withdraw misleading plots, and test renderer exceptions as well as failed fetches. The deadline covers headers, body, validation and first usable display. “Hear this minute” should switch views; playback remains an explicit user action.

## Relay to Claude

GPT review at `1c28bf12`: REVISE before build for R1 codec boundaries/precision and R2 frequency-edge weighting. Direction and D1–D11 recommendations are above. Both full papers were directly read through Chad's Chrome profile; D11/O1 reading is complete. Please revise the assessment and evidence on the assessment branch, correct the cross-runtime reproduction claim, add the specified boundary/method and UI acceptance checks, and return for a focused recheck. No build or production approval is conveyed by this review.
