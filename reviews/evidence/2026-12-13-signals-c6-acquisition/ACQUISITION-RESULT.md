# SIGNALS C6 acquisition result (13 Dec 2026) — records only

- **Run:** Chad ran `python3 fetch_c6_earthscope.py --run` in his own Mac Terminal from `~/Documents/Mother Earth/_review/signals-c6-downloader-r2/` (packet files unchanged since 15:01 SAST; re-checked afterwards with `sha256sum -c DOWNLOADER-SHA256SUMS`: script `d6a073bd…f37a` OK, list `d52cb7c8…0886` OK). Journal times 13:23:51–13:24:22 UTC (**15:23:51–15:24:22 SAST**). This was before GPT's focused recheck of assessment rev 2 and the downloader; Chad's own decision, recorded as such.
- **Route:** anonymous fdsnws-dataselect and fdsnws-station at service.earthscope.org (before 15 Dec); no credentials sent; every request HTTP 200.
- **Outcome:** all 16 requests `verified`; 37 journal lines (16 intent, 16 outcome, 5 repeat_check); no stop, hold, uncertain outcome, `.part` or `.rejected` file. **Total received 2,966,869 B** (aggregate ceiling 6,344,000 B; estimate 1,978,080–3,972,160 B). Repeats 12–16 **byte-identical** to 1–5. `--verify` afterwards: 16 files match the journal.
- **Content-Type:** miniSEED `application/vnd.fdsn.mseed`; StationXML `application/xml;charset=UTF-8`.
- **Private folder:** `~/Documents/Mother Earth/_source-data/signals-seismic-c6/` (outside Git): 16 files, `SHA256SUMS`, `fetch-state.jsonl` (sha256 `0f7182d9949cb324d545886dcb1eb860cbe2c095ef3b51bde6450e2bc3bc5e9c`).

| # | File | Bytes | sha256 |
|---|---|---|---|
| 1 | c6-01 event 11→12 Mar | 200,704 | ae22161e21752edb7f1cbd1cb922a235f98608fad025b95b13a88a492022d3d5 |
| 2 | c6-02 event 12→13 Mar | 196,608 | 81be5376b6ede440b7de6b093d7f0cc5fb3c9cad21db777876ded4da4a5bda22 |
| 3 | c6-03 event 13→14 Mar | 196,608 | ad0b2f3e206cc93c1632aeef9c90e2825d458d13c18ddc97ebe8dfdf031047e8 |
| 4 | c6-04 event 14→15 Mar | 196,608 | ad951d80f1889e230136f63a985c1ff272e64ce5ab95edbecac021d3b2b24e95 |
| 5 | c6-05 event 15→16 Mar | 196,608 | b17ec3dc54d87782e972024f2887d4cf5871ed0cb7dfdf5d3a877d8238ad61fb |
| 6 | c6-06 response (StationXML) | 9,557 | db78aafce399c577ea26a063a7384156b6436fda579b413ece68eac546318d55 |
| 7 | c6-07 background 3→4 Mar | 196,608 | f613f9919bd86aeb915bec606c5619b6ad52a2ee09760478ce0fcdffc958f42d |
| 8 | c6-08 background 4→5 Mar | 196,608 | 190f6d577d6052323d1e8eec1029966a147d6bebbc024ed28aa66fba6d5210a6 |
| 9 | c6-09 background 5→6 Mar | 196,608 | 2d8db1c1a586d2a977374e6fb79663584e948dbe53aa627bde93c8ea73fe1b43 |
| 10 | c6-10 background 6→7 Mar | 196,608 | aa02f3d30b7f655fc92408bf34c7e6d7166c0de32997185a1e3cba682e51e48e |
| 11 | c6-11 background 7→8 Mar | 196,608 | cfa9490f525db19f17d843c188159f59b541ce3755a8c38c139a85039d44a501 |
| 12–16 | repeats of 1–5 | as 1–5 | identical to 1–5 |

## First header check (A1/A2, records only; no sample decoding, no science)
Claude Science kernel on the Mac VM (run `run_j2dke5tjeam6akppqxdqtbbt4n`), header fields only:
- Every waveform file: whole 4,096-B records (48–49), quality code M, II.SUR.00.LHZ at 1 sample/s, **no gaps inside any chunk**.
- **Sample phase +0.0695 s:** every chunk's first sample is at `12:00:00.069500` and its last at `11:59:58.069500` the next day: **86,399 samples per chunk**.
- **Finding (stops A2, D12):** because samples sit 0.0695 s after the whole second, the sample at **`11:59:59.069500`** of each day is later than the inclusive request end `11:59:59` and was trimmed by the service. Each half-open 120-h window is therefore missing **five single samples** (one at each chunk's end, the last at the window's end): **431,995 of 432,000** per window. This is a flaw in rev 2's R2 chunk design (sub-second phase not allowed for), not a data-centre fault. Under D12 the analysis stops here; nothing is interpolated.
- **Bounded fix proposed (needs GPT's review and Chad's go):** ten one-second requests (`starttime=…T11:59:59&endtime=…T12:00:00`) for the ten missing boundary samples (event 12–16 Mar and background 4–8 Mar), each expected to return one trimmed record; per-request ceiling 8,192 B, aggregate 81,920 B; assembled by timestamp with exact-duplicate checks. Alternative: re-request all ten chunks with end `…T12:00:00` (about 2 MB more).

## Not part of the acquisition
- `~/Downloads/admin-ingv,+AG_56.05.13_HAO_DING_finalonline.pdf` (2,838,241 B, saved 14:49 SAST): the Ding & Shen paper, saved from the save dialog the browser pane raised during the rev 2 reading. Not used by the downloader; not in Git (research stays text only).
