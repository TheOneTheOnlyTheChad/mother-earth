"""SIGNALS C6 processing (assessment rev 2 §5.2 and §5.4, frozen), as importable functions.

Not yet run on the real Tohoku or background windows: science is held until GPT's processing review and Chad's go.
Environment: Python 3.13 with ObsPy 1.5.2, NumPy 2.5.3, SciPy 1.18.1 (Claude Science environment `c6-obspy`).

Steps, in order (identical for the event and background windows):
  1. counts as float64;
  2. ObsPy detrend("linear") (removes mean and trend);
  3. ObsPy Trace.remove_response(inventory, output="ACC", pre_filt=(1.0e-4, 1.5e-4, 2.0e-3, 2.5e-3), water_level=None,
     zero_mean=False, taper=True, taper_fraction=0.05). In ObsPy 1.5.2 this multiplies the series by
     cosine_taper(npts, 0.05, sactaper=True, halfcosine=False): 0.05 is the TOTAL tapered fraction, i.e. 2.5 % at each
     end (10,800 samples of 432,000), not 5 % at each end as assessment rev 2 §5.2 stated;
  4. response-corrected vertical acceleration (m/s^2);
  5. periodic Hann of length N (0.5 - 0.5 cos(2 pi n / N));
  6. rfft zero-padded to 4N; amplitude = 2|X| / sum(w), with w = (ObsPy's taper) x (Hann), in nm/s^2.
"""
import json
import numpy as np

PRE_FILT = (1.0e-4, 1.5e-4, 2.0e-3, 2.5e-3)
TAPER_FRACTION = 0.05
PAD = 4
F_LO, F_HI = 0.19e-3, 1.25e-3          # display/selection range kept (Hz)


def effective_window(n):
    from obspy.signal.invsim import cosine_taper
    hann = 0.5 - 0.5 * np.cos(2 * np.pi * np.arange(n) / n)
    tap = cosine_taper(n, TAPER_FRACTION, sactaper=True, halfcosine=False)
    return tap * hann, tap, hann


def corrected_acceleration(counts, inventory, starttime, net="II", sta="SUR", loc="00", cha="LHZ"):
    from obspy import Trace, UTCDateTime
    tr = Trace(data=np.asarray(counts, dtype=np.float64))
    tr.stats.update(dict(network=net, station=sta, location=loc, channel=cha, sampling_rate=1.0,
                         starttime=UTCDateTime(starttime)))
    tr.detrend("linear")
    tr.remove_response(inventory=inventory, output="ACC", pre_filt=PRE_FILT, water_level=None,
                       zero_mean=False, taper=True, taper_fraction=TAPER_FRACTION)
    return tr.data


def spectrum(acc):
    """Amplitude spectrum (nm/s^2) on the 4N grid, limited to F_LO..F_HI. Returns (f_Hz, A)."""
    n = len(acc)
    w, tap, hann = effective_window(n)
    X = np.fft.rfft(acc * hann, n=PAD * n)          # the response taper is already inside acc
    f = np.fft.rfftfreq(PAD * n, 1.0)
    A = 2.0 * np.abs(X) / w.sum() * 1e9
    sel = (f >= F_LO) & (f <= F_HI)
    return f[sel], A[sel]


def process(counts, inventory, starttime):
    return spectrum(corrected_acceleration(counts, inventory, starttime))


def consistency_test(f, A_event, A_background, bands_doc):
    """Frozen 'consistent with' test (assessment rev 2 §5.4; c6-mode-bands.json). Returns one row per band."""
    fm = f * 1e3
    bands = bands_doc["bands"]
    inb = [(fm >= b["band_lo_mHz"]) & (fm <= b["band_hi_mHz"]) for b in bands]
    anyb = np.any(inb, axis=0)
    rows = []
    for b, m in zip(bands, inb):
        idx = np.where(m)[0]
        fl = (((fm >= b["band_lo_mHz"] - 0.025) & (fm < b["band_lo_mHz"])) |
              ((fm > b["band_hi_mHz"]) & (fm <= b["band_hi_mHz"] + 0.025))) & ~anyb
        row = {"band": b["label"], "peak_mHz": None, "peak_nm_s2": None, "C1_dB": None, "C2_dB": None}
        if len(idx) == 0 or fl.sum() < 20:
            row["label"] = "not established by this test"; row["why"] = "not evaluable"; rows.append(row); continue
        i = idx[np.argmax(A_event[idx])]                     # argmax returns the first (lowest-frequency) tie
        ae, ab, med = A_event[i], A_background[i], np.median(A_event[fl])
        if not (np.isfinite(ae) and np.isfinite(ab) and ab > 0 and med > 0):
            row.update(label="not established by this test", why="not evaluable"); rows.append(row); continue
        c1, c2 = 20 * np.log10(ae / ab), 20 * np.log10(ae / med)
        ok = c1 >= 10.0 and c2 >= 15.0
        row.update(peak_mHz=float(fm[i]), peak_nm_s2=float(ae), C1_dB=float(c1), C2_dB=float(c2),
                   label=(f"enhanced peak consistent with {b['label']}" if ok else "not established by this test"))
        rows.append(row)
    return rows


def forward_counts(acc, inventory, starttime, net="II", sta="SUR", loc="00", cha="LHZ"):
    """Test helper: acceleration (m/s^2) -> counts through the StationXML response (no pre-filter, no taper)."""
    from obspy import UTCDateTime
    n = len(acc); nfft = 1 << int(np.ceil(np.log2(2 * n)))
    resp = inventory.get_response(f"{net}.{sta}.{loc}.{cha}", UTCDateTime(starttime))
    R, f = resp.get_evalresp_response(t_samp=1.0, nfft=nfft, output="ACC")
    X = np.fft.rfft(acc, n=nfft) * R
    return np.fft.irfft(X, n=nfft)[:n]


if __name__ == "__main__":
    print(json.dumps({"pre_filt_Hz": PRE_FILT, "taper_fraction_total": TAPER_FRACTION, "pad": PAD}))
