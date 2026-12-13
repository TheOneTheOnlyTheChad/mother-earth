# SIGNALS C7 science checks r2 (13 Dec 2026)

GPT's science review items 1–5 on the retained files, with D11(a) and D12 adopted (assessment rev 2.3).

- `c7_science_checks_r2.py`: the script, standard scientific Python; reads the private files on the Mac, writes only the JSON.
- `c7-science-checks-r2.json`: its output.

Run: `python3 c7_science_checks_r2.py "<path to the Mother Earth folder>" c7-science-checks-r2.json`
(Python 3.10, rasterio 1.4.4 with GDAL 3.10.3 JP2OpenJPEG, numpy, scipy, scikit-image; no network).
Ran twice in separate fresh processes on the Mac's Claude VM (165 s, 164 s); both outputs byte-identical.
No imagery or derived picture is held here. Report: `reviews/2026-12-13-signals-c7-science-checks-r2.md`.
