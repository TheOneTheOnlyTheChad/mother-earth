#!/usr/bin/env python3
"""SIGNALS section 1 (Electromagnetic frequencies) builder: assets for signals-landsat.js from the retained Landsat 9 sample.

Usage:
  SIGNALS_LANDSAT_SRC=<retained _source-data/signals-landsat/> python phase1/signals/build_landsat.py <out_dir> [--stamp-module signals-landsat.js]
  SIGNALS_LANDSAT_SRC=... python phase1/signals/build_landsat.py assets/signals/landsat --check [--module signals-landsat.js]

Contract: docs/concepts/SIGNALS-SECTION1-ASSESSMENT-AND-PROPOSAL.md rev 2.3 (GPT R1-R4 closed; R5 answered) and Chad's decisions and
build go of 3 Dec 2026 (D1-D9, D11 Mark; module 30,000 B, first open 300,000 B).
- Inputs: the 12 USGS files of LC09_L2SP_175084_20251125_20251126_02_T1, each checked against its USGS SHA-512 (LandsatLook STAC
  file:checksum) before use.
- Constants are read from MTL.txt by full group path (Level-2 groups) and must equal the USGS values.
- Crop: scene cols 3135..4786, rows 724..2999 (1,652 x 2,276 at 30 m, EPSG:32634 as in the product); display grid 826 x 1,138 at
  60 m with the same outer edges; every 60 m cell is a 2 x 2 block.
- Validity (assessment 8.1): per-band DN 0; QA_PIXEL bits 0-5; QA_RADSAT terrain occlusion (bit 11); saturation only in the view's
  own bands; thermal: ST DN 0 or ST_QA -9999 (ST_QA 0 is valid), QA bits 0-5, occlusion. Conservative 2 x 2: a cell is excluded if
  any of its four pixels is.
- Aerosol (D11 Mark, 8.6): 1-bit overlay of cells with any pixel at SR_QA_AEROSOL level high (bits 6-7 = 3); the validity bit is
  not used; never applied to thermal (that is the page's job; the overlay file is shared by the optical views).
- Outputs: four RGBA WebP views (q90, lossless alpha, method 6; excluded cells alpha 0 and RGB 0), a 4-bit palette reasons
  underlay (classes 1-6, class 0 transparent), a 1-bit aerosol overlay, places.json and SOURCE.json.
--check rebuilds into a temporary directory and requires byte-identical assets (and, with --module, the module's builder block).
BREAK=<name> deliberately breaks the build; tests require the --check or a guard to fail:
  l1-constants (Level-1 reflectance constants), ignore-dn0, mean-only (2 x 2 aggregation that loses a single flagged pixel),
  drop-edge (drops the last native row/column), sat-any-band (saturation from all bands in every view), stqa-positive (requires
  ST_QA > 0), aerosol-validity (uses the validity bit), no-aerosol-caution.
"""
import hashlib, json, os, re, shutil, sys, tempfile
import numpy as np
import rasterio
from rasterio.windows import Window
from PIL import Image, __version__ as PIL_VERSION
import matplotlib

BREAK = os.environ.get("BREAK", "")
SRC = os.environ["SIGNALS_LANDSAT_SRC"]
PID = "LC09_L2SP_175084_20251125_20251126_02_T1"
PIN512 = {  # USGS LandsatLook STAC file:checksum (multihash 0x13 0x40 prefix removed), read 3 Dec 2026
    "MTL.txt": "72bac62b3a5deef3948354167c0143f0d0d4acc01cd12c42476d4edae4a4e14a184d7b236cbe95780d340e05dd5ef13c0419d9da50524c93e396509c0e009db1",
    "QA_PIXEL.TIF": "063a2220ef2a0eec499af5263a82c783ea54ac90a8b0f531ca5fcf9765b3441a24b2cb52eb9733d656a3a10e73b4e2be62c2608e0577bf35b93da387901736b5",
    "QA_RADSAT.TIF": "eeb67f9136332afad04e1bd8029dabc6ebf1f62356b76cdaaf43b2d740b801a2aca1969e61137cc3fcca32240ec960c7bce05ec68453f70184f8b7d54fbec9b6",
    "ST_QA.TIF": "15da452d0fd6ad306c8d0861b451c3adf2941d7756bf035619f53f21430e6c2c91856c607dcf6f69fbec46e9769e0c8b16c831c81e79ecc7cfd8692e8d8322b9",
    "ST_B10.TIF": "38b33576c4573db2c1663406db5529239692807b6c5378ea915477653d4eba82b18b137a0c750813d1d7611a32c81bb2c3d109c90c4b4340ad47486659bdd4bd",
    "SR_B2.TIF": "f23925818adfa34aed13a65668ee3378ae5f742708d476b7ed83824f720068a7399912fe7de5d9e8a42852f8f6e81983ead7398b564686b834377bd1569ebc2c",
    "SR_B3.TIF": "cb989c31fcf054d9ec30ba3fe42e09612db98072a5be67e13c0d05beba709890baedae49070dba49fb6d3a30c904f3a9a87355b57a53fbb54996935015529c09",
    "SR_B4.TIF": "e4cf0a8f4dfbf64a5df28b3e602ce50bce50831ff415568b830f68148e66ee67eb60d9db91af2b8cfd5d6f2470e3b1223525096736e8335974608203906649e5",
    "SR_B5.TIF": "9a15dc63b072312f75a40493841067c385990ebc952838feb73fd3e48da79d121a30434c93fb6ccaa2a06e4259d542b9fff127e20ddf96241c8a5bd369fc1434",
    "SR_B6.TIF": "c2bb2439707a8d8e30174f569988f364192178c6e7e399e1eb9c51143fbda678af8f291a2b1239dcf0c0381cae67bef6203e10f8c2cd4ac85d5420616d57e8c4",
    "SR_B7.TIF": "d4a4133ea35d9fd7fbbfac94d471a2c370fe3eac55af07c537b05ba642bc44aade95d05a1eabb66026ea220ecbe00fa8df5f4ec52460219138540abc25c05856",
    "SR_QA_AEROSOL.TIF": "f5864c45e9cfb74adac3f831265653c73e45943f4729ecdab7993852e6a53bfe2ede874b7310286ff9e56217b80a12dd78c39328ba977789682d3843c4d826a4",
}
COL0, ROW0, W, H = 3135, 724, 1652, 2276
X0, Y0 = 155985.0, -3717585.0            # pixel-edge origin of the scene (PixelIsPoint tiepoint 156000, -3717600 minus half a pixel)
XMIN, YMAX = X0 + 30 * COL0, Y0 - 30 * ROW0
VIEWS = {  # name: (bands red, green, blue), fixed linear reflectance stretch
    "natural": (("B4", "B3", "B2"), (0.0, 0.30)),
    "nir": (("B5", "B4", "B3"), (0.0, 0.45)),
    "swir": (("B7", "B6", "B4"), (0.0, 0.45)),
}
THERMAL_K = (280.0, 335.0)
PALETTE = [0, 0, 0, 255, 0, 255, 255, 255, 255, 90, 90, 90, 0, 200, 255, 255, 140, 0, 160, 160, 160]  # 0 none,1 missing,2 cloud,3 shadow,4 snow,5 saturated,6 occluded
PLACES = [  # name, surface, lon, lat (coordinates chosen in assessment rev 1; sea/land from QA_PIXEL)
    ("Table Mountain plateau", "land", 18.4097, -33.9628),
    ("Atlantic off Sea Point", "sea", 18.3600, -33.9000),
    ("False Bay centre", "sea", 18.6500, -34.1500),
    ("Cape Town CBD", "land", 18.4200, -33.9250),
    ("Mitchells Plain (Cape Flats)", "land", 18.6200, -34.0400),
    ("Sea off Cape Point", "sea", 18.4970, -34.3540),
    ("Kirstenbosch Garden", "land", 18.4320, -33.9880),
    ("Muizenberg, beach sand (land pixel)", "land", 18.4700, -34.1060),
]
CAUTION = "high aerosol: USGS cautions against using these reflectance values for analysis"
LAST_CHECKED = "2026-12-03"

def sha(b): return hashlib.sha256(b).hexdigest()
def fail(msg): sys.exit("build_landsat: " + msg)
def need(cond, msg):
    if not cond: fail(msg)

def mtl_groups(text):
    out, stack = {}, []
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("GROUP = "): stack.append(s[8:])
        elif s.startswith("END_GROUP"): stack.pop()
        elif " = " in s and s != "END":
            k, v = s.split(" = ", 1); out["/".join(stack + [k])] = v.strip('"')
    return out

def block_any(m):
    if BREAK == "mean-only": return m.reshape(H // 2, 2, W // 2, 2).mean(axis=(1, 3)) > 0.5
    return m.reshape(H // 2, 2, W // 2, 2).any(axis=(1, 3))

def mean2(x): return x.reshape(H // 2, 2, W // 2, 2).mean(axis=(1, 3))
def to8(x, lo, hi): return np.round(np.clip((x - lo) / (hi - lo), 0, 1) * 255).astype(np.uint8)

def build(out):
    files = {}
    for k, want in PIN512.items():
        b = open(os.path.join(SRC, f"{PID}_{k}"), "rb").read()
        need(hashlib.sha512(b).hexdigest() == want, f"{k} does not match its USGS SHA-512")
        files[k] = (len(b), sha(b))
    M = mtl_groups(open(os.path.join(SRC, f"{PID}_MTL.txt"), encoding="ascii").read())
    grp = "LANDSAT_METADATA_FILE/LEVEL1_RADIOMETRIC_RESCALING" if BREAK == "l1-constants" else "LANDSAT_METADATA_FILE/LEVEL2_SURFACE_REFLECTANCE_PARAMETERS"
    sr_mult = {b: float(M[f"{grp}/REFLECTANCE_MULT_BAND_{b[1:]}"]) for b in ("B2", "B3", "B4", "B5", "B6", "B7")}
    sr_add = {b: float(M[f"{grp}/REFLECTANCE_ADD_BAND_{b[1:]}"]) for b in ("B2", "B3", "B4", "B5", "B6", "B7")}
    need(all(v == 2.75e-05 for v in sr_mult.values()) and all(v == -0.2 for v in sr_add.values()), "Level-2 reflectance constants differ from USGS's")
    st = "LANDSAT_METADATA_FILE/LEVEL2_SURFACE_TEMPERATURE_PARAMETERS"
    st_mult, st_add = float(M[f"{st}/TEMPERATURE_MULT_BAND_ST_B10"]), float(M[f"{st}/TEMPERATURE_ADD_BAND_ST_B10"])
    need((st_mult, st_add) == (0.00341802, 149.0), "surface temperature constants differ from USGS's")
    need(M["LANDSAT_METADATA_FILE/IMAGE_ATTRIBUTES/DATE_ACQUIRED"] == "2025-11-25" and M["LANDSAT_METADATA_FILE/IMAGE_ATTRIBUTES/SCENE_CENTER_TIME"].startswith("08:35:57.99"), "acquisition time")

    h, w = (H - 1, W - 1) if BREAK == "drop-edge" else (H, W)
    win = Window(COL0, ROW0, w, h)
    A = {}
    for b in ("B2", "B3", "B4", "B5", "B6", "B7"): A[b] = f"SR_{b}.TIF"
    A.update({"B10": "ST_B10.TIF", "STQA": "ST_QA.TIF", "QAP": "QA_PIXEL.TIF", "RAD": "QA_RADSAT.TIF", "AER": "SR_QA_AEROSOL.TIF"})
    ref = None
    for k, f in A.items():
        with rasterio.open(os.path.join(SRC, f"{PID}_{f}")) as ds:
            g = (str(ds.crs), tuple(ds.transform)[:6], ds.shape)
            need(ref is None or g == ref, f"{f} is not on the common grid"); ref = g
            need(tuple(ds.transform)[:6] == (30.0, 0.0, X0, 0.0, -30.0, Y0) and str(ds.crs) == "EPSG:32634", f"{f}: unexpected grid")
            A[k] = ds.read(1, window=win)
    need(A["B2"].shape == (H, W), "crop is not 2,276 x 1,652 (an edge row or column is missing)")
    q = A["QAP"].astype(np.uint16); rad = A["RAD"].astype(np.uint16); aer = A["AER"].astype(np.uint8)
    bit = lambda b: ((q >> b) & 1).astype(bool)
    occl = ((rad >> 11) & 1).astype(bool)
    qa_flag = bit(0) | bit(1) | bit(2) | bit(3) | bit(4) | bit(5) | occl
    refl = {b: A[b].astype(np.float64) * sr_mult[b] + sr_add[b] for b in sr_mult}
    os.makedirs(out, exist_ok=True)
    counts = {}
    for v, (bands, (lo, hi)) in VIEWS.items():
        missing = np.zeros_like(qa_flag); sat = np.zeros_like(qa_flag)
        for b in bands:
            if BREAK != "ignore-dn0": missing |= (A[b] == 0)
        for b in (("B2", "B3", "B4", "B5", "B6", "B7") if BREAK == "sat-any-band" else bands):
            sat |= ((rad >> (int(b[1:]) - 1)) & 1).astype(bool)
        inv = block_any(missing | qa_flag | sat)
        rgb = np.dstack([to8(mean2(refl[b]), lo, hi) for b in bands]); rgb[inv] = 0
        Image.fromarray(np.dstack([rgb, np.where(inv, 0, 255).astype(np.uint8)]), "RGBA").save(
            os.path.join(out, f"{v}-60m.webp"), "WEBP", quality=90, alpha_quality=100, method=6)
        counts[v] = int(inv.sum())
    tmiss = (A["B10"] == 0) | (A["STQA"] == -9999)
    if BREAK == "stqa-positive": tmiss |= (A["STQA"] <= 0)
    tinv = block_any(tmiss | qa_flag)
    lut = (matplotlib.colormaps["cividis"].resampled(256)(np.arange(256))[:, :3] * 255).round().astype(np.uint8)
    K = mean2(A["B10"].astype(np.float64) * st_mult + st_add)
    trgb = lut[to8(K, *THERMAL_K)]; trgb[tinv] = 0
    Image.fromarray(np.dstack([trgb, np.where(tinv, 0, 255).astype(np.uint8)]), "RGBA").save(
        os.path.join(out, "thermal-60m.webp"), "WEBP", quality=90, alpha_quality=100, method=6)
    counts["thermal"] = int(tinv.sum())
    # reasons underlay (shared): missing > cloud/dilated/cirrus > shadow > snow > saturated (bands 2-7) > occluded
    miss_any = block_any(np.any([A[b] == 0 for b in ("B2", "B3", "B4", "B5", "B6", "B7", "B10")], axis=0) | (A["STQA"] == -9999))
    m = np.zeros((H // 2, W // 2), np.uint8)
    m[block_any(occl)] = 6; m[block_any((rad & 0b1111110) > 0)] = 5; m[block_any(bit(5))] = 4
    m[block_any(bit(4))] = 3; m[block_any(bit(1) | bit(2) | bit(3))] = 2; m[miss_any] = 1
    im = Image.fromarray(m, "P"); im.putpalette(PALETTE + [0] * (768 - len(PALETTE)))
    im.save(os.path.join(out, "reasons-60m.png"), optimize=True, transparency=0, bits=4)
    # aerosol overlay (D11 Mark): level high, validity bit not used
    high = (((aer >> 6) & 3) == 3)
    if BREAK == "aerosol-validity": high |= (((aer >> 1) & 1) == 0)
    H60 = block_any(high)
    Image.fromarray((H60 * 255).astype(np.uint8)).convert("1").save(os.path.join(out, "aerosol-high-60m.png"), optimize=True)
    # check: every excluded cell of each view has a non-zero reason in the shared underlay
    for v, (bands, _) in VIEWS.items():
        a = np.array(Image.open(os.path.join(out, f"{v}-60m.webp")).convert("RGBA"))[..., 3]
        need(int((a == 0).sum()) == counts[v], f"{v}: decoded alpha does not match the exclusions")
        need(bool(((a == 0) <= (m > 0)).all()), f"{v}: an excluded cell has no reason in the underlay")
    a = np.array(Image.open(os.path.join(out, "thermal-60m.webp")).convert("RGBA"))[..., 3]
    need(int((a == 0).sum()) == counts["thermal"] and bool(((a == 0) <= (m > 0)).all()), "thermal alpha or reasons")
    # places
    from pyproj import Transformer
    tr = Transformer.from_crs(4326, 32634, always_xy=True)
    rows = []
    for name, surface, lon, lat in PLACES:
        x, y = tr.transform(lon, lat); c, r = int(np.floor((x - XMIN) / 30)), int(np.floor((YMAX - y) / 30))
        need(0 <= r < H and 0 <= c < W, f"{name} outside the crop")
        qv, rv, av = int(q[r, c]), int(rad[r, c]), int(aer[r, c]); lvl = (av >> 6) & 3
        need(((qv >> 7) & 1) == (1 if surface == "sea" else 0), f"{name}: surface does not match the QA water bit")
        row = {"place": name, "surface": surface, "lon": lon, "lat": lat, "scene_row": r + ROW0, "scene_col": c + COL0, "row": r, "col": c,
               "dn": {b: int(A[b][r, c]) for b in ("B2", "B3", "B4", "B5", "B6", "B7", "B10")}, "st_qa_dn": int(A["STQA"][r, c]),
               "refl": {b: round(int(A[b][r, c]) * sr_mult[b] + sr_add[b], 4) for b in sr_mult},
               "st_k": round(int(A["B10"][r, c]) * st_mult + st_add, 4), "st_qa_k": round(int(A["STQA"][r, c]) * 0.01, 2),
               "qa_pixel": qv, "qa_radsat": rv, "qa_flags": [n for n, bb in (("fill", 0), ("dilated cloud", 1), ("cirrus", 2), ("cloud", 3), ("cloud shadow", 4), ("snow", 5)) if (qv >> bb) & 1]
                   + (["terrain occlusion"] if (rv >> 11) & 1 else []) + (["saturated"] if rv & 0b1111110 else []),
               "aerosol_byte": av, "aerosol_level": ["climatology", "low", "medium", "high"][lvl], "aerosol_interpolated": (av >> 5) & 1,
               "aerosol_retrieval_centre_valid": (av >> 1) & 1, "optical_caution": (CAUTION if lvl == 3 and BREAK != "no-aerosol-caution" else None),
               "cell_marked": bool(H60[r // 2, c // 2])}
        rows.append(row)
    need(any(r["optical_caution"] for r in rows), "no place carries the aerosol caution (Mitchells Plain is high)")
    places = {"product": PID, "acquired_utc": "2025-11-25T08:35:57.99Z", "crop": {"edges_x": [XMIN, XMIN + 30 * W], "edges_y": [YMAX - 30 * H, YMAX]}, "places": rows}
    open(os.path.join(out, "places.json"), "w", encoding="utf-8").write(json.dumps(places, separators=(",", ":"), ensure_ascii=False))
    assets = {}
    for f in ("natural-60m.webp", "nir-60m.webp", "swir-60m.webp", "thermal-60m.webp", "reasons-60m.png", "aerosol-high-60m.png", "places.json"):
        b = open(os.path.join(out, f), "rb").read(); assets[f] = [len(b), sha(b)]
    stops = [("#%02x%02x%02x" % tuple(lut[i])) for i in np.linspace(0, 255, 9).round().astype(int)]
    block = {"a": {k: [k, v[0], v[1]] for k, v in assets.items()}, "cb": stops, "ex": counts, "hc": int(H60.sum())}
    src = {"product": PID, "inputs": {f"{PID}_{k}": {"bytes": files[k][0], "sha256": files[k][1], "usgs_sha512": PIN512[k]} for k in PIN512},
           "crop": {"scene_col_off": COL0, "scene_row_off": ROW0, "width": W, "height": H, "crs": "EPSG:32634", "transform_30m": [30, 0, XMIN, 0, -30, YMAX],
                    "transform_60m": [60, 0, XMIN, 0, -60, YMAX], "display_cells": [W // 2, H // 2]},
           "constants": {"sr_mult": 2.75e-05, "sr_add": -0.2, "st_mult": st_mult, "st_add": st_add, "st_qa_scale": 0.01},
           "views": {v: {"bands": list(b), "stretch": list(s)} for v, (b, s) in VIEWS.items()} | {"thermal": {"band": "ST_B10", "stretch_k": list(THERMAL_K), "palette": "matplotlib cividis, 256 steps"}},
           "excluded_cells": counts, "aerosol_high_cells": int(H60.sum()), "reasons_classes": ["none", "missing", "cloud/dilated/cirrus", "shadow", "snow", "saturated (bands 2-7)", "terrain occlusion"],
           "assets": {k: {"bytes": v[0], "sha256": v[1]} for k, v in assets.items()},
           "encoder": {"pillow": PIL_VERSION, "numpy": np.__version__, "rasterio": rasterio.__version__, "matplotlib": matplotlib.__version__},
           "last_checked": LAST_CHECKED, "licence": "USGS: no restrictions on Landsat data; cite DOI 10.5066/P9OGBGM6"}
    open(os.path.join(out, "SOURCE.json"), "w", encoding="utf-8").write(json.dumps(src, indent=1, ensure_ascii=False) + "\n")
    return block

def module_block(block):
    return "/* BEGIN BUILDER DATA */\nconst PINS = " + json.dumps(block, separators=(",", ":")) + ";\n/* END BUILDER DATA */"

if __name__ == "__main__":
    args = sys.argv[1:]; out = args[0]
    if "--check" in args:
        with tempfile.TemporaryDirectory() as t:
            block = build(t)
            for f in sorted(os.listdir(t)):
                need(os.path.exists(os.path.join(out, f)) and open(os.path.join(t, f), "rb").read() == open(os.path.join(out, f), "rb").read(), f"{f} differs from the committed asset")
            need(sorted(os.listdir(t)) == sorted(os.listdir(out)), "asset folder holds other files")
            if "--module" in args:
                js = open(args[args.index("--module") + 1], encoding="utf-8").read()
                need(module_block(block) in js, "module builder block differs")
        print(f"build_landsat --check: {len(os.listdir(out))} files byte-identical" + (" + module block" if "--module" in args else ""))
    else:
        block = build(out)
        if "--stamp-module" in args:
            p = args[args.index("--stamp-module") + 1]; js = open(p, encoding="utf-8").read()
            a, b = js.index("/* BEGIN BUILDER DATA */"), js.index("/* END BUILDER DATA */") + len("/* END BUILDER DATA */")
            open(p, "w", encoding="utf-8").write(js[:a] + module_block(block) + js[b:])
        print("built", out, json.dumps(block)[:300])
