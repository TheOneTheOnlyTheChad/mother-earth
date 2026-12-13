# C6 assessment rev 1: metadata and documentation reads (13 Dec 2026)

Claude, docs only. Read in the built-in browser pane (tab opened for this assessment) between the orientation clock reading 12:44 SAST and the clock reading 14:24:43 SAST (12:24:43 UTC) taken after the last read. **No waveform, response file or data product was requested or kept.** Rows below are copied from what the pages and services returned; nothing here is a download.

## 1. EarthScope documentation (read in full in the pane)
- `https://ngf.earthscope.org/news/`: newest items are 3 Dec (board election) and **2 Dec "Update to user authentication requirement and download quotas"**. No notice after 2 Dec on authentication or quotas.
- `https://ngf.earthscope.org/news/update-to-user-authentication-requirement-and-download-quotas` (2 Dec 2026): authentication for downloads "by December 15, 2026", extending to fdsnws-dataselect, outside the AWS Open Data Program; **from 15 Dec users without an account can still download up to 1 gigabyte a day**, tracked by IP; account quota 1 terabyte a day; no authentication for station metadata (fdsnws-station); ObsPy token support "in the next ObsPy release"; reading from S3 does not count toward quota; a subset of networks is on AWS Open Data with no account.
- `https://docs.earthscope.org/user-limits/` (undated): anonymous 1 GiB/day and 3,000 requests/min, tracked by IP; authenticated 1 TiB/day, 200 GiB/hour; daily windows reset 00:00 UTC; over quota, dataselect returns 429 with Retry-After (metadata still served); station metadata needs no account; sponsored AWS open data "Requires: Nothing. Free from anywhere, no account needed."
- `https://www.fdsn.org/networks/detail/II/`: II = Global Seismograph Network - II, operated by EarthScope Consortium since Sept 2024 (formerly Project IDA, UCSD); DOI 10.7914/SN/II.
- fdsnws-availability: `https://service.earthscope.org/fdsnws/availability/1/query?...` returned **404 "This service has been retired"** for every query (as §6 found on 2 Dec).

## 2. Station metadata (fdsnws-station, text, level=channel; no account)
Query: `https://service.earthscope.org/fdsnws/station/1/query?net=II&sta=SUR,BFO&cha=LH?&level=channel&format=text&nodata=404`. Rows relevant to C6 (verbatim):

```
II|SUR|00|LHZ|-32.3797|20.8117|1770.0|0.0|0.0|-90.0|Streckeisen STS-1 Seismometer with Metrozet E300|5.6302E9|0.05|m/s|1.0|2010-06-25T08:00:00.0000|2020-08-12T14:59:59.0000
II|SUR|00|LHZ|-32.3797|20.8117|1770.0|0.0|0.0|-90.0|Streckeisen STS-1 Seismometer with Metrozet E300|5.6302E9|0.05|m/s|1.0|2020-08-12T15:00:00.0000|
II|SUR|00|LHZ|-32.3797|20.8117|1770.0|0.0|0.0|-90.0|Streckeisen STS-1V/VBB Seismometer|3.70368E9|0.05|m/s|1.0|2007-06-14T08:00:00.0000|2010-06-25T07:59:59.0000
II|SUR|10|LHZ|-32.3797|20.8117|1770.0|0.0|0.0|-90.0|Streckeisen STS-2 Seismometer|2.4934E9|0.05|m/s|1.0|2010-06-25T08:00:00.0000|2012-06-04T14:59:59.0000
II|BFO|00|LHZ|48.3301|8.3296|638.0|160.0|0.0|-90.0|Streckeisen STS-1V/VBB Seismometer|9.08036E10|0.05|m/s|1.0|2008-01-16T00:00:00.0000|2012-06-21T14:29:59.0000
II|BFO|00|LHZ|48.3301|8.3296|638.0|160.0|0.0|-90.0|Streckeisen STS-1V/VBB Seismometer|3.73774E9|0.05|m/s|1.0|2019-12-03T20:00:00.0000|
```
SUR 2004 epoch (for the Sumatra alternative): `II|SUR|00|LHZ|…|Streckeisen STS-1V/VBB Seismometer|6.86655E9|…|2002-07-15T06:58:00.0000|2007-06-14T07:59:59.0000`.

**Reading:** the 2011 and 2025 windows at SUR both fall in the STS-1 + Metrozet E300 epochs (one epoch boundary on 2020-08-12 with identical stated sensitivity). The proposed 2011 windows lie inside one epoch (2010-06-25 → 2020-08-12).

## 3. AWS sponsored open data: object listings only (S3 ListObjectsV2; nothing downloaded)
Bucket `earthscope-geophysical-data`, prefix `miniseed/II/<year>/<day>/<STA>`; each object is one station's **all channels** for one UTC day.

| Station, year, day-of-year | Object sizes (B) |
|---|---|
| SUR 2011 069–080 | 22,474,752; 24,390,656 (070, 11 Mar); 22,453,248; 22,282,240; 23,514,624; 23,589,888; 23,454,208 (075); 23,036,928; 23,119,872; 22,590,464; 22,685,184; 23,614,464 |
| SUR 2011 062–067 (control) | 22,129,664; 21,150,720; 20,745,216; 21,277,696; 21,958,656; 22,477,312 |
| BFO 2011 069–080 | 12,255,232; 12,673,024; 11,808,768; 11,530,240; 11,616,256; 11,706,368; 11,931,648; 12,001,280; 11,653,120; 10,952,704; 10,870,784; 11,395,072 |
| SUR 2025 209–220 | 18,958,336; 19,191,808; 22,181,888; 22,589,440; 21,952,512; 20,807,680; 21,379,072; 22,177,792; 21,600,256; 21,331,968; 20,086,784; 19,636,224 |
| BFO 2025 209–220 | 42,396,672 … 44,423,680 (12 objects, all present) |
| SUR 2004 360–366 | 15,806,464; 29,057,024 (361, 26 Dec); 15,921,152; 15,863,808; 16,375,808; 16,502,784; 16,457,728 |

Object presence shows the archive holds those station-days; it does **not** show that LHZ is gap-free (fdsnws-availability is retired). Gaps are an acquisition-time check (assessment §6, A3).

## 4. USGS ComCat (fdsnws-event, GeoJSON; read, not kept)
- M ≥ 8.6 since 2004: us6000qw60 2025-07-29T23:24:52.483Z M8.8 mww Kamchatka (52.4948 N, 160.2395 E, 35 km); 2012-04-11 M8.6 Wharton Basin; **official20110311054624120_30, 2011-03-11T05:46:24.120Z, M9.1 mww, 2011 Great Tohoku Earthquake (38.297 N, 142.373 E, 29 km)**; 2010-02-27 M8.8 Maule; 2005-03-28 M8.6 Nias; official20041226005853450_30 2004-12-26T00:58:53.450Z M9.1 Sumatra-Andaman.
- M ≥ 6.5, 2011-03-11 05:00 → 2011-03-17 00:00: mainshock; 06:08:29 M6.7; 06:15:40 M7.9; 06:18:49 M6.6; 06:20:04 M6.5; 06:25:50 M7.7; **08:19:24 M6.5; 11:36:40 M6.6; 2011-03-12 01:47:15 M6.5** (the last two inside or near the proposed window; disclosed in the assessment).
- M ≥ 6.0, 2011-03-02 → 03-09 00:00 (control): 2011-03-06 12:31:59 M6.3 Peru; **2011-03-06 14:32:36 M6.5 South Sandwich Islands**; 2011-03-07 00:09:36 M6.3 Solomon Islands. (The 9 Mar M7.3 foreshock is after the control window.)
- M ≥ 6.0 before Kamchatka (2025-07-20 → 07-29 23:00): includes 2025-07-20 06:49:04 M7.4 Eastern Kamchatka and 2025-07-28 22:10:35 M7.0 Macquarie Island.

## 5. Published mode tables and observations
- **REM1D** (Moulik & Ekström 2025a, PEPI, doi:10.1016/j.pepi.2025.107319; dataset Moulik 2025, Zenodo doi:10.5281/zenodo.8407693, v1.0, published 10 Feb 2025, **licence CC BY 4.0** per the Zenodo API). Files read as text in the pane, not kept: `FITS_SFUND.txt` (9,290 B), `FITS_RADIAL.txt` (2,069 B), `FITS_TFUND.txt` (8,464 B), `FITS_SOVER.txt` (28,534 B). Header: eigenfrequencies in mHz; quality factors as 1000/Q; `fobs` observed, `fpred` REM1D prediction. Columns: SFUND/TFUND `n ST l fobs fpred fcrust fsigma fchi qobs qpred qsigma qchi`; RADIAL/SOVER `n ST l fobs fpred fsigma fchi qobs qpred qsigma qchi`. Rows used (verbatim):
```
SFUND  0 S 2  0.30945 0.30921 0.00000 0.00011  2.18 2.19822 1.83324 0.23801  1.53
SFUND  0 S 3  0.46848 0.46834 0.00000 0.00004  3.50 2.55489 2.29034 0.06958  3.80
SFUND  0 S 4  0.64679 0.64673 0.00000 0.00003  2.00 2.65887 2.57639 0.04581  1.80
SFUND  0 S 5  0.84001 0.83996 0.00000 0.00003  1.67 2.77091 2.71661 0.03630  1.50
SFUND  0 S 6  1.03758 1.03764 0.00000 0.00004 -1.50 2.88791 2.80427 0.04038  2.07
RADIAL 0 S 0  0.81419 0.81381 0.00019  2.00 0.18250 0.20687 0.00949 -2.57
RADIAL 1 S 0  1.63152 1.63194 0.00008 -5.25 0.51935 0.50754 0.02263  0.52
TFUND  0 T 2  0.37800 0.37929 0.00000 0.00050 -2.58 3.53000 3.63507 0.65000 -0.16
TFUND  0 T 3  0.58652 0.58643 0.00000 0.00050  0.18 4.45000 3.80715 0.50000  1.29
TFUND  0 T 4  0.76594 0.76605 0.00000 0.00015 -0.73 3.93000 4.02432 0.21239 -0.44
SOVER  1 S 2  0.68013 0.67989 0.00006  4.00 2.93562 2.97475 0.10365 -0.38
SOVER  1 S 3  0.93997 0.94001 0.00004 -1.00 3.06290 3.24314 0.07126 -2.53
SOVER  2 S 1  0.40417 0.40379 0.00004  9.50 2.41546 2.32560 0.40841  0.22
SOVER  3 S 1  0.94435 0.94303 0.00003 44.00 1.17736 1.14341 0.02852  1.19
```
- **Ding & Shen** (Annals of Geophysics 56(5) S0563, 2013, published 13 Jan 2014, doi:10.4401/ag-6400; CC Attribution licence stated on the article page). **Abstract and article page read in full; the PDF's tables were not readable as text in the pane and were not read** (a script-based PDF extraction was refused by the session's safety check and was not retried). The abstract states that, from superconducting-gravimeter records after the 2010 Maule and 2011 Tohoku earthquakes, singlet frequencies were determined for 0S2, 2S1, 0S3, 0S4, 1S2, 0S0 and 3S1 and degenerate frequencies for 0T2, 0T3 and 0T4 below 1 mHz.
- Discovery only (search snippets, not read in full, not relied on): Zábranová et al. AGU 2011 abstract (Tohoku free oscillations at Pecný SG); EGU2013-10947 (0S2 splitting in SG records of Sumatra 2004, Chile 2010, Tohoku 2011, "f ≈ 0.3 mHz, Q ≈ 500").
