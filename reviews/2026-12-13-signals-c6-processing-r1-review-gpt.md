# SIGNALS C6 processing r1 — focused independent review

13 December 2026 · **PASS for the frozen method and bounded real-data processing candidate.** No blocking finding. Chad's separate go remains required; preview and production remain held.

Candidate: `fd14fc83a10e326a6db68fdab2a9f8bf6bf5c7f9`, branch `signals-c6-assessment`, parent `3b3e338a5e1641ae4db06f3d9694b8d0c9178672`. Verified the named commit, parent, branch association and changed-file inventory in the signed-in GitHub pane. The Mac packet's 11 manifested files and nested evidence manifest all match their SHA-256 entries. Browser inspection establishes the named remote candidate, not a complete remote/local byte comparison.

| Frozen input | SHA-256 |
|---|---|
| c6_process.py | `c31b26985dfb8124f748920fa975081d85a802b1982adb07898f89641b7a4b61` |
| c6_method_evidence.py | `c08841ce172e58f979307658817de60de15674f838af89007a34040a77a7deac` |
| c6-mode-bands.json | `4d8086139b6e5616fbc10c6c731f9b3b281c951e13b2ecd24a4091741cb8db30` |
| c6-input-provenance.json | `5edfc842fba5ada09422b15ba2b51419bee3843225796a951a57a2b4484c579b` |

## Checks and conclusions

**Taper correction accepted.** Official ObsPy 1.5.2 source confirms that response removal calls `cosine_taper` with SAC behavior and the quarter-cosine option. Its fraction is total: 0.05 means 2.5% per end. The corrected description preserves the chosen setting. Sources: https://docs.obspy.org/_modules/obspy/core/trace.html and https://docs.obspy.org/_modules/obspy/signal/invsim.html .

A separate scalar implementation, using Python's standard library and the published taper formula, independently reproduces:

- Hann sum: 216,000.
- Product-window sum: **215,994.83378705033**.
- Weighted 0S2 decay expectation: **0.6390981557021882**; Hann-only **0.6390994947232252**.

The candidate detrends counts, removes the retained response to acceleration with the specified pre-filter and no water level, applies the periodic Hann, uses the 4N grid and normalizes in nm/s². The response taper is not applied twice. Treat the product window as the chosen normalization backed by these synthetic controls; response deconvolution and time multiplication do not generally commute, so this is not a universal exact-amplitude theorem for arbitrary real signals.

**Synthetic evidence accepted with attribution.** Inspected both scripts, the environment inventory and machine-readable results. All eight reported amplitude errors recompute correctly and satisfy ±1.5%; all seven reported detection controls match their expected labels; the output records zero passes in 150 white-noise runs. This supports the method in those specified cases, not calibrated significance or a guarantee under coloured, nonstationary seismic noise. The recorded environment is Python 3.13.18 / ObsPy 1.5.2 / NumPy 2.5.3 / SciPy 1.18.1, Linux x86_64. GPT did not independently reproduce that environment or rerun the full ObsPy pipeline: this session's Python has none of those three scientific packages.

**Classifier independently probed.** Executed the unchanged classifier function with a minimal standard-library vector adapter. Positive contrast passes; a tied peak chooses the lower frequency; identical event/background passes nothing; zero, NaN and infinite background refuse a label; insufficient C1, insufficient C2 and insufficient flanks refuse labels. Inspected the amplitude-ratio dB convention, inclusive band edges and other-band exclusion. These adapter checks do not substitute for NumPy/ObsPy integration tests.

**Bands and language accepted for this illustrative comparison.** Re-read the relevant Ding & Shen tables in the primary paper and independently checked all seven extrema-plus-Hann-width band calculations. The existing 0S4 lower value **0.631015 mHz is printed in Table 6**, rather than an introduced transcription error; preserve the citation and qualified interpretation. Bands represent published observations from other stations and methods, not resolved singlets at Sutherland. Keep 3S1/1S3 ambiguous and use only 'enhanced peak consistent with …' / 'not established by this test'. Source: Ding & Shen (2013), https://www.annalsofgeophysics.eu/index.php/annals/article/download/6400/6304 .

**Provenance accepted.** The new file carries the independently verified assembled hashes, sample counts, times and correct repeat distinctions. The old assembly report remains historical. The reported hashes for GPT's prior review and archive agree with GPT's retained originals.

## Bounded next run

On Chad's explicit go for this candidate:

1. Recheck packet hashes, exact environment versions, original/repair manifests and both assembled hashes before processing. Copy only the scoped C6 private inputs needed into the same private cloud cache, outside Git, with source/destination hash checks. Originals remain unchanged; no provider request or fallback.
2. Read the retained miniSEED files with ObsPy/libmseed. Compare decoded sample values and corrected timestamps with the prior decoders, including every repair target. Each assembled window must reproduce all 432,000 integer samples and its approved hash. Check response identity/epoch for both start times. Stop on mismatch; no interpolation, phase shift or silent merge.
3. Report A4 clipping/step/spike evidence and explicit criteria for both windows. A neighbour-only check is insufficient. Check finite values before spectra; flag unsuitable input and hold rather than change the method to improve a result.
4. Run the pinned processing identically for event/background. Keep the full flank range for testing even though the eventual display is 0.20–1.20 mHz. Return spectrum hashes, units, versions, options, all seven rows with peak frequency/amplitude/C1/C2/label and the corrected provenance. Zero mode passes is an acceptable outcome; do not retune after seeing it.
5. Return the result to GPT before preview implementation. No additional acquisition, audio, provider/account action, merge or deployment is included.

Minor documentation carry: assessment rev 2.1's opening still says nothing was downloaded and its downloader never ran; that is historical rev 2 status and now needs an explicit historical label or current-status pointer. Its R3 summary still quotes the superseded 0.639083; point current readers to 0.6390982 in §5.6. These do not change the pinned numerical method or block this run.

Evidence archive includes the exact submitted packet, independent probe code/results and these review findings; no private waveform or StationXML copy is included. GPT ran no real-data processing.
