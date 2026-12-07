#!/usr/bin/env python3
"""Build SIGNALS section 12A (radio astronomy) assets from the retained MeerKAT Galactic Centre cutout.

Assessment rev 2.1 (GPT PASS at assessment level, 7 Dec 2026); Chad's D1-D12 (7 Dec 2026).

  python3 phase1/signals/build_radioastro.py <source_dir> [--check]

<source_dir> holds the two retained, never-committed files (Mac `_source-data/signals-radioastro/`):
  gc-stokesI-header-0-28799.bin  first 28,800 B of MeerKAT_Galactic_Centre_1284MHz-StokesI.fits (SARAO, doi:10.48479/fyst-hj47)
  gc-stokesI-cutout.bin          1637 x 1637 big-endian float64, native rows y0=5434.., columns x0=3919.. (0-based)

Writes (or, with --check, verifies byte-for-byte):
  assets/signals/radioastro/gc-mk-1284-818.webp  818 x 818 lossless greyscale: 2x2 mean of native rows/cols 0..1635 (row and
                                                  column 1636 omitted), fixed asinh stretch, 8-bit, rows flipped (north up)
  assets/signals/radioastro/SOURCE.json          provenance and pins (build-only; never fetched by the page)
and stamps the module's BUILDER DATA block (signals-radioastro.js) with the image pins and canonical raster hash.
Refuses any input whose SHA-256 differs from the pins below.
"""
import hashlib, io, json, math, os, platform, sys

import numpy as np
from PIL import Image, features
import PIL

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT, "assets", "signals", "radioastro")
MODULE = os.path.join(ROOT, "signals-radioastro.js")
SRC = {"gc-stokesI-header-0-28799.bin": (28800, "c34231d0f69deccafc52f3ce5de345e6ae07fa562d20b153bf96cfd81428ed51"),
       "gc-stokesI-cutout.bin": (21438152, "7bb7749b0ce65c68801b9592dd9c21d7ef66b762aed2adbd1ec170833e7faefe")}
X0, Y0, N, M = 3919, 5434, 1637, 818
VMIN, VMAX, SOFT = -0.001, 0.71, 0.002          # Jy/beam (assessment §5, D3)
TICKS = [-0.001, 0, 0.001, 0.003, 0.01, 0.03, 0.1, 0.3, 0.7]
IMG = "gc-mk-1284-818.webp"


def stretch(x):
    return np.arcsinh((np.clip(x, VMIN, VMAX) - VMIN) / SOFT) / math.asinh((VMAX - VMIN) / SOFT)


def header_cards(raw):
    txt, cards, end = raw.decode("latin1"), {}, None
    for i in range(0, len(txt), 80):
        c = txt[i:i + 80]
        if c.startswith("END "):
            end = i; break
        if "=" in c[:10]:
            k, rest = c[:8].strip(), c[10:].strip()
            if rest.startswith("'"):
                cards[k] = rest[1:rest.index("'", 1)].strip()
            else:
                v = rest.split("/")[0].strip()
                cards[k] = v if v in ("T", "F") else (int(v) if v.lstrip("-").isdigit() else float(v))
    return cards, end


def build(src):
    raw = {}
    for f, (n, h) in SRC.items():
        b = open(os.path.join(src, f), "rb").read()
        if len(b) != n or hashlib.sha256(b).hexdigest() != h:
            raise SystemExit(f"refused: {f} does not match its pinned length and SHA-256")
        raw[f] = b
    cards, end = header_cards(raw["gc-stokesI-header-0-28799.bin"])
    assert (cards["BITPIX"], cards["NAXIS1"], cards["NAXIS2"], cards["BUNIT"], end) == (-64, 10121, 10527, "JY/BEAM", 3040)
    assert (cards["CTYPE1"], cards["CTYPE2"], cards["EQUINOX"], "RADESYS" in cards) == ("RA---TAN", "DEC--TAN", 2000, False)
    a = np.frombuffer(raw["gc-stokesI-cutout.bin"], dtype=">f8").reshape(N, N).astype(np.float64)
    assert np.isfinite(a).all() and a.min() >= VMIN and a.max() <= VMAX
    g = a[:2 * M, :2 * M].reshape(M, 2, M, 2).mean(axis=(1, 3))          # linear-intensity 2x2 mean, south row first
    img8 = np.round(stretch(g) * 255).astype(np.uint8)[::-1]             # display order: north (top) first
    canon = img8.tobytes()
    bio = io.BytesIO(); Image.fromarray(img8, "L").save(bio, format="WEBP", lossless=True, method=6); webp = bio.getvalue()
    dec = np.asarray(Image.open(io.BytesIO(webp)).convert("L")).tobytes()
    assert dec == canon, "lossless decode differs from the canonical raster"
    crpix = [(cards["CRPIX1"] - X0 + 0.5) / 2, (cards["CRPIX2"] - Y0 + 0.5) / 2]
    cdelt = [2 * cards["CDELT1"], 2 * cards["CDELT2"]]
    pins = {"img": [IMG, len(webp), hashlib.sha256(webp).hexdigest(), M, M, hashlib.sha256(canon).hexdigest()],
            "wcs": {"crval": [cards["CRVAL1"], cards["CRVAL2"]], "crpix": crpix, "cdelt": cdelt},
            "stretch": [VMIN, VMAX, SOFT], "ticks": [[t, round(float(stretch(np.array(t))), 5)] for t in TICKS]}
    source = {"schema": "me-signals-radioastro-source-1", "section": "12A radio astronomy",
              "product": {"title": "The 1.28 GHz MeerKAT Galactic Center Mosaic", "version": "1.0", "publisher": "South African Radio Astronomy Observatory",
                          "doi": "10.48479/fyst-hj47", "file": "MeerKAT_Galactic_Centre_1284MHz-StokesI.fits", "content_length": 852356160,
                          "etag": "\"243351a1dc736c38c6df60cb2f1b6fea-163\"", "last_modified": "Mon, 10 Apr 2023 16:00:57 GMT",
                          "licence": "CC BY-NC 4.0", "paper": "Heywood et al. 2022, ApJ 925, 165, doi:10.3847/1538-4357/ac449a",
                          "acknowledgement": "The MeerKAT telescope is operated by the South African Radio Astronomy Observatory, which is a facility of the National Research Foundation, an agency of the Department of Science and Innovation."},
              "retained_inputs": {f: {"bytes": n, "sha256": h} for f, (n, h) in SRC.items()},
              "cutout": {"x0": X0, "y0": Y0, "n": N, "dtype": ">f8"},
              "processing": ["byte-range crop of the released file (no resampling)", "2x2 mean of native rows and columns 0..1635 (row and column 1636 omitted)",
                             f"fixed asinh stretch: vmin {VMIN}, vmax {VMAX}, softening {SOFT} Jy/beam", "8-bit, rows reversed (north up), lossless WebP"],
              "pins": pins, "canonical_raster": "uint8 grey, 818 x 818, row-major, rows top (north) to bottom; sha256 of the raw bytes",
              "reference_sgr_a_star": {"icrs_j2000": "17h45m40.03599s -29d00m28.1699s", "source": "SIMBAD NAME Sgr A*, bibcode 2011AJ....142...35P (Petrov et al. 2011)",
                                       "fk5_j2000_deg": [266.4168246, -29.0078196], "proper_motion": "none applied"},
              "versions": {"python": platform.python_version(), "numpy": np.__version__, "pillow": PIL.__version__, "libwebp": features.version("webp")},
              "last_checked": "2026-12-07"}
    sj = (json.dumps(source, indent=1, sort_keys=True) + "\n").encode()
    return webp, sj, pins


def stamp(js, pins):
    a, z = "/* BEGIN BUILDER DATA */\n", "/* END BUILDER DATA */"
    i, j = js.index(a) + len(a), js.index(z)
    return js[:i] + "const PINS = " + json.dumps(pins, separators=(",", ":")) + ";\n" + js[j:]


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    check = "--check" in sys.argv[2:]
    webp, sj, pins = build(sys.argv[1])
    js = open(MODULE, encoding="utf-8").read(); js2 = stamp(js, pins)
    targets = {os.path.join(OUT, IMG): webp, os.path.join(OUT, "SOURCE.json"): sj}
    if check:
        bad = [p for p, b in targets.items() if not os.path.exists(p) or open(p, "rb").read() != b] + ([MODULE] if js2 != js else [])
        print("check:", "OK" if not bad else "DIFFERS " + ", ".join(os.path.relpath(p, ROOT) for p in bad)); sys.exit(1 if bad else 0)
    os.makedirs(OUT, exist_ok=True)
    for p, b in targets.items():
        open(p, "wb").write(b)
    open(MODULE, "w", encoding="utf-8").write(js2)
    print(json.dumps({"img": pins["img"], "source_json_bytes": len(sj)}, indent=1))


if __name__ == "__main__":
    main()
