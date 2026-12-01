# Moon item 8 (Mini-RF) — assessment evidence

Docs only. Nothing here is served or drawn. Proposal: `docs/concepts/MOON-MINIRF-PROPOSAL.md`.

- `checkpoints.jsonl`: copy of the Mac checkpoint file (`~/Documents/Mother Earth/_source-data/moon-lro-science-minirf/checkpoints.jsonl`, sha256 `f8aa3eeba1c3d9ee2d35616b16a92f1b1269891724ac989be3e6b92699fa4e48`). One line per acquisition, each written after that file was verified and retained and before the next acquisition started (28 Nov 2026, 18:18:55–18:24:50 UTC):
  1. `minirf-docs-labels-2026-11-28.json` (4,206,478 B): 46 archive documents and labels as exact bytes.
  2. `lsz_xxxxx_3cp_pfu_90s000_v1.img` (6,697,744 B): south polar CPR mosaic; MD5 equals the volume's own list.
  3. `lsz_xxxxx_3s1_pfu_90s000_v1.img` (6,697,744 B): south polar S1 mosaic; MD5 equals the volume's own list.
  4. `global_cpr_32ppd_lines-16-every-32.bin` (8,294,400 B): 180 whole lines (one per degree of latitude) of the 32 ppd global CPR mosaic, by byte range; no archive checksum exists, so three reads were compared (identical). The 265,420,800 B file itself was not fetched.
- `assess_minirf_1.py`: reads every layout from the retained labels and the documented equations, so no sizes are hand-typed. Run: `python3 -I assess_minirf_1.py <minirf source dir> <ldem_75s_240m.img> <output json>`. Sections:
  - A. integrity (inner hashes; image MD5s; the volume's document MD5s against its list; label fields; the S1 label's record layout against the file);
  - B. pixel classes (ISIS special pixels by bit pattern, NaN, infinities) and value distributions;
  - C. geometry (DSMAP rev 1.6 south polar stereographic), coverage by 1° ring, the central gap, ground pixel size, sector medians;
  - D. orientation against LOLA `LDEM_75S_240M` slope under eight readings of the array (declared statistic and pass rule in the script header), then a labelled lag diagnostic with a known-shift and a shuffled control;
  - E. the global line sample (special pixels, coverage, the label's missing constant against the bytes, distribution) and its agreement with the polar mosaic on co-located pixels;
  - F. measured gzip sizes of candidate served grids.

  Output: `outputs/assess_minirf_1.out.json` (sha256 `420f109ab35bd29b6e037d11d0489424452c9df839654749e12a5493bc7389a4`; the script is deterministic).
- **Rev 2 (28 Nov 2026, for GPT's rev 1 review R2–R3):**
  - `assess_minirf_2.py`: Spearman with average ranks for ties (results unchanged to four decimals); every hash, MD5, length and layout check stops the script (`FAIL (closed): …`), with the one documented S1 label conflict accepted only exactly; the slope smoothing comment corrected (5 × 5, 1.2 km); the global negative and >10 counts reported as a descriptive screening threshold; §F the single-rounding hundredths contract (plane 1,031,969 B gzip; two-stage rounding would change 63,920 readouts; 0.25–0.85 clipped counts 3,148 and 13,724); §G the geographic contract (round trip 9 × 10⁻¹³ px; pole pixels; seam; 70°S boundary). Output `outputs/assess_minirf_2.out.json` (sha256 `5266314214eda243cd7239bdc49fa314b2984902db7b943d66dfa4bb99ac28d0`; deterministic). `--selftest` checks the rank code against `scipy.stats.spearmanr` on a tied example.
  - `test_assess_minirf_2.py`: nine focused checks (altered and truncated inputs fail closed, a missing file stops, rank self-test, two intact runs byte-identical): 9/9, `outputs/test_assess_minirf_2.out.txt`. The MD5 and label-layout stops sit behind the sha256 pins and are not reached by these altered inputs.
  - `assess_minirf_1.py` and its output are kept unchanged as the rev 1 record.
- **Reference reads (text extracted on the Mac or read in the browser pane; no PDFs kept: research stays text only):**
  - Spudis et al. (2013), JGR Planets 118, 2016–2029, doi:10.1002/jgre.20156 (NTRS 20150000268 PDF, sha256 `3053c258…5e3fa`): §1–5 read directly.
  - Eke et al. (2014), Icarus 241, 66–78 (arXiv:1312.4749v2 PDF, sha256 `22210957…c3706`): abstract, §1–2 read directly.
  - Fa & Eke (2018), JGR Planets, doi:10.1029/2018JE005668: abstract, plain-language summary, §2.1, §2.4, §3.2.2, §4.1 opening and §5 read directly on the publisher's full-text page (browser pane, 28 Nov 2026, rev 2). Rev 1: Durham repository blocked by a bot check; rev 2: the UCF-hosted PDF (5,577,477 B, sha256 `ee1f948d…b0882`) reached the Mac after Chad confirmed a pending save prompt; its §2.4 and §3.2.2 passages match the publisher text; staged for the Trash, not kept.
  - Campbell et al. (2006), Nature 443, 835–837: abstract and publisher summary only.
