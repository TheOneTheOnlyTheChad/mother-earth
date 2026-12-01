# Sun additions B (IS☉IS): bounded private-build proposal

30 Nov 2026 · Claude · rev 1 · docs only, for GPT's review. **Not a build or acquisition go:** fetching the four further day files and building need Chad's own go. Basis: assessment rev 2 §4 (`docs/concepts/SUN-ADDITIONS-ASSESSMENT.md`) and GPT's rev 2 recheck (`reviews/2026-11-30-sun-additions-rev2-recheck-gpt.md`, `77a0b57d…a2a8`), which answered B1–B4 and raised B5.

**Use question:** Chad and GPT are preparing a note to Colin Joyce (IS☉IS SOC contact for use questions), which Chad sent himself (30 Nov). **Correction (1 Dec, from Gmail Sent headers read by GPT):** original to `cjjoyce@princeton.edu` sent 30 Nov 19:36:30 SAST and bounced ("User unknown"); replacement to `dmccomas@princeton.edu` (Prof. David McComas, IS☉IS PI) sent 30 Nov 22:18:21 SAST (Gmail Sent headers, read by GPT 1 Dec). Sent status is not delivery or permission; no reply recorded. The earlier "reply pending" wording for the first message is withdrawn. No permission is inferred from sending or silence. The note covers the hourly chart, the small derived JSON in the public repo and its served copy, the credit, and that the raw CDF is never redistributed. Until the answer is recorded, B is **private**: nothing numeric from IS☉IS goes into a public commit or the live site.

**Decision recorded (Chad, 30 Nov 2026, after GPT's candidates review B1):** for B's first public version, the **disclosed hour-level context** is accepted: each IS☉IS record is shown against the matched COHO hour's arc, its own midpoint and offset are stated, and Parker's position at that exact moment is not computed. Exact measurement-epoch positioning may follow later. This is not described as exact synchronisation. The public-use question (first send to Colin Joyce bounced; replacement sent to David McComas 30 Nov 22:18:21 SAST; no reply recorded) and a release approval remain separate gates. Private prototype: `sun-isois-proto` (code only); GPT matched all 120 private readings against the five CDFs.

## 1. What "private" means in this repo

The GitHub repository is public, and so are its branches. So:
- **Code** (builder, page module, tests) may be committed on a branch. It carries no IS☉IS numbers.
- **Data:** the five CDFs, the derived `isois-het-a-h-2024-12-22_26.json` and any CSV or screenshot showing values stay **off GitHub**. Their homes:
  - the Mac `_source-data/sun-additions-b/` (CDFs, with checkpoints);
  - `_review/` (derived JSON and evidence for GPT);
  - the test container (staged for runs).
- **The page module** loads the JSON from `assets/sun/isois/…`. That path gets a `.gitignore` entry so it cannot be committed by accident, and the module is not referenced from `sun.html` on any branch until the release decision.
- **Tests** run with the private JSON staged into the working tree, then removed.
- Release then needs the use record resolved, a reviewed candidate, and Chad's Approve line.

## 2. Acquisition (on Chad's go only)

- **Files:** `psp_isois-epihi_l2-het-rates3600_2024122{2,3,5,6}_v27.cdf` from `https://spp-isois.sr.unh.edu/data_public/EPIHi/level2/`. Listed sizes are 873K, 870K, 863K and 862K (KiB), about 3.55 MB in total. 24 Dec is already retained (`798fb161…5496`).
- **One at a time:**
  - HEAD (status, length, last-modified);
  - fetch in the pane, then hash;
  - browser download, then the Mac hash must equal the pane hash;
  - copy to `_source-data/sun-additions-b/`, append to `CHECKPOINTS.md` and `SHA256SUMS`;
  - only then the next file.
- **Failed or error responses** are not samples. No other days or products.
- **Release check:** if the listing shows a different version than `v27` or a newer release, stop and report.

## 3. Interval and endpoints (from the actual files, not round-number filters)

- **Selection:** every record in the five files whose interval `[Epoch − Epoch_DELTA, Epoch + Epoch_DELTA]` lies wholly inside the COHO window `[22 Dec 00:00, 27 Dec 01:00)` UTC.
- **Expected count:** 120 per file count (24 × 5). It is **confirmed or corrected after acquisition**; no padding or invention.
- **Midpoint offsets:** on 24 Dec the midpoints are HH:30:11.901640 → HH:30:11.922738 (half-width 1,800 s). Each file's actual offsets are read and recorded. The "00:00:12" shorthand in rev 2 was explanatory, not a filter.
- **Matching to COHO hours:** each IS☉IS record is matched to COHO hour H when its interval overlaps [H, H+1h) by more than half. The builder records the overlap in seconds and refuses any record that overlaps two hours equally or none by more than half.
- **Endpoints:**
  - COHO hour 27 Dec 00:00 (row 120) has no IS☉IS record in the five files, and the readout says so ("no IS☉IS record for this hour in the files used").
  - No 121st value. No epoch shifting.

## 4. Position and time (B5 corrected)

Rev 2 said Parker's position at an IS☉IS midpoint would be "interpolated as Parker's track already is". **That was wrong.** `craft.js` selects exact catalogue samples only: "no neighbour, no interpolation"; `indexOf` returns −1 off-grid; `ME.craftXY(i)` takes an integer sample index.

**Proposed method: no interpolation and no change to shared code.**
- The IS☉IS chart uses the **same hour arc** as the other Parker charts. The arc already spans the COHO hour's 10-minute samples i0…i0+6, and the matched IS☉IS record's interval differs from that hour by its measured offset (about 12 s on 24 Dec).
- The readout states the record's own midpoint and the offset, e.g. "IS☉IS hour centred 12:30:12 UTC (12 s after the hour's middle)". No separate position is drawn for the record, so no new position is computed.
- If a dedicated IS☉IS marker is ever wanted, it would be a separate reviewed proposal: nearest exact sample with the time difference stated, or a verified interpolation module kept out of `craft.js`, with Moon and Sky protection. That is not part of this proposal.
- `craft.js`, `sunglobe.js` and the existing three-plus-one charts' contracts stay unchanged.

## 5. Builder, data and page

- **`phase1/sunref/build_isois_het.py`** (pure standard library plus `cdflib`, version pinned):
  - inputs: the five CDFs pinned by sha;
  - asserts `Logical_source`, `Data_version` 27, `A_H_Flux` units, and the bin-3 edges 11.3137–13.4544 MeV (to 1e-4);
  - reads `A_H_Flux[:,3]`, `A_H_Uncertainty_Plus[:,3]`, `A_H_Uncertainty_Minus[:,3]`, counts `A_H[:,3]`, `Quality_Flag[:,0:4]`, `Epoch`, `Epoch_DELTA`;
  - writes the JSON with exact edges, per-record midpoint, half-width, matched COHO hour, overlap seconds, value, ± uncertainty, counts, flags, the display status, the source shas, and the use-record status (pending/resolved).
- **Status rule** (Mother Earth's policy, labelled as such; assessment §4 B3):
  - Categories 0 Warmup, 1 Livetime and 3 Testing apply to this flux. Category 2 (pitch angle) is ignored for unsectored flux. Indices 4–9 are unused.
  - Fill: gap.
  - Max relevant flag 1–31: value, with the flag in the readout.
  - 32–63: value, with "caution (team flag)".
  - ≥ 64: gap.
- **Zero and negative values** (GPT B5 note):
  - A valid flux with **zero counts** is drawn at the log floor, labelled "0 counts".
  - A valid **negative or otherwise nonpositive flux with nonzero counts** is not labelled "0 counts". It is shown as "not plottable on this scale (value v)" and listed in the evidence.
  - None occur on 24 Dec; the other files are checked individually.
- **Page:**
  - a fifth Parker chart, log scale, "Energetic protons 11.3–13.5 MeV (cm⁻² sr⁻¹ s⁻¹ MeV⁻¹) · IS☉IS EPI-Hi HET side A (sunward) · hourly";
  - whiskers for the published ± values, labelled "counting uncertainty (published)";
  - a note: "Energetic protons arriving from the sunward direction at the spacecraft; not a radiation-danger level or a forecast."
  - credit line: "Thanks to the Integrated Science Investigation of the Sun (IS☉IS) Science Team (PI: David McComas, Princeton University)", plus McComas et al. (2016) in Sources.

## 6. Acceptance checks (private preview)

1. The builder refuses wrong shas, the wrong version, wrong edges, a record matching two hours equally, and a missing file. `--check` reproduces the private JSON.
2. The record count equals the confirmed count. Every value traces to file and record (spot-check 5 records per day in the evidence).
3. Fill → gap. Flags drive the readout per the rule. Break tests: category 2 wrongly applied; ≥ 64 shown; fill drawn as zero; "0 counts" on a nonzero-count record.
4. The readout shows the record midpoint and offset. Row 120 says "no IS☉IS record". The cursor and arc are identical to the other charts.
5. `parker-data-ui` and A's checks are unchanged. Narrow layout at 360 px. The chart fails closed ("IS☉IS values unavailable") without affecting the other charts.
6. No IS☉IS number appears in any pushed commit (`git grep` on the branch for the edge values and a sample flux returns nothing).

## 7. Order

1. Chad's go for the four files.
2. Acquire with checkpoints.
3. Private build and preview.
4. GPT review.
5. The use answer recorded.
6. Then a release candidate, with the JSON committed only then.

A (built on branch `sun-temp-rc`) and C (pending its input-version gate) are independent of this.
