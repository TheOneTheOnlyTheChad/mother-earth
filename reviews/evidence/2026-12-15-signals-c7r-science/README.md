# C7 radar science checks: evidence (15 Dec 2026)
- `c7r_science_checks.py`: r1, run for the record (frozen rules in its header).
- `c7r-science-checks-r1-cloud.json`: r1 output, cloud workspace (Python 3.13). The same script on the Mac VM (Python 3.10.12) gave identical counts, decisions and WebP sizes; its output sha256 is `5d56f235678be85bc7fa3dc1a06d24c7096f0d2d2a62f0609c1170908775ca0a`. It stays on the VM.
- `run0/`: the first run's script and its output (reproduced in the cloud). Two implementation faults, fixed in r1, with no rule change: area-sum precision and a tie fixture defeated by float noise. Mac VM run-0 output sha256 `930f12c4ba18b9a407e523381ec30630e68663de75b521e6500e925d0e85397b`.
- Review renders (60 m greyscale, seam zooms, q80 comparison, VH exclusion map) are kept on the Mac only, in `_review/signals-c7r-science/review-renders/`: not served, not in Git.
- Inputs are private on the Mac: `_source-data/signals-sentinel1-c7r/` and `_source-data/signals-landsat/`.
