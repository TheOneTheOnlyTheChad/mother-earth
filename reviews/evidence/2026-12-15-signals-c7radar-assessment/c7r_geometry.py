"""C7 radar assessment (rev 2): crop coverage, target grid, time offsets and byte sums.

Docs/metadata only. Every input is PARSED from the retained response bodies in ./bodies/
(see RESPONSES.md for each request, its SHA-256 and who fetched it). Nothing is fetched here,
so this is a deterministic recomputation from retained metadata, not a fresh catalogue check.
Run: python3 c7r_geometry.py   (shapely 2.x, pyproj 3.x)
"""
import json, os, hashlib, xml.etree.ElementTree as ET
from datetime import datetime, timezone
import shapely
from shapely.geometry import Polygon, box, shape, Point
from shapely.ops import unary_union
import pyproj

HERE = os.path.dirname(os.path.abspath(__file__))
B = os.path.join(HERE, "bodies")

def body(name):
    p = os.path.join(B, name)
    data = open(p, "rb").read()
    print(f"input {name}: {len(data)} B sha256 {hashlib.sha256(data).hexdigest()}")
    return data

def to32734(geom):
    t = pyproj.Transformer.from_crs(4326, 32734, always_xy=True)
    return shapely.transform(geom, lambda xy: __import__("numpy").column_stack(t.transform(xy[:, 0], xy[:, 1])))

# --- crop: section 1 rectangle, released in EPSG:32634 with negative northings
#     (x 250035..299595, y -3807585..-3739305); the same UTM zone 34 south coordinates
#     carry the 10,000,000 m false northing in EPSG:32734 (Sentinel-2 assessment rev 2.5, 2.2).
crop = box(250035, -3807585 + 10_000_000, 299595, -3739305 + 10_000_000)
print("crop EPSG:32734 bounds", crop.bounds, "area km2", round(crop.area / 1e6, 3))

# --- tile valid-data polygons from the retained STAC items
tiles = {}
for t in ("S34E018", "S35E018"):
    item = json.loads(body(f"gpt-{t}-metadata.json"))
    tiles[t] = to32734(shape(item["geometry"]))
cov = unary_union(list(tiles.values())).intersection(crop)
print("crop covered by tile valid-data polygons (%)", round(100 * cov.area / crop.area, 4))
for t, g in tiles.items():
    print(f"share of crop in {t} (%)", round(100 * g.intersection(crop).area / crop.area, 2))
print("clearance, crop NE corner to S34E018 data edge (m)",
      round(Point(crop.bounds[2], crop.bounds[3]).distance(tiles["S34E018"].exterior)))

# --- target grid: the released Sentinel-2C 60 m picture grid (assets/signals/s2pair/SOURCE.json)
src = json.load(open(os.path.join(HERE, "..", "..", "..", "assets", "signals", "s2pair", "SOURCE.json")))
gx, gy = src["grid"]["edges_x"], src["grid"]["edges_y"]
ncol, nrow = src["grid"]["display_cells"]
assert src["grid"]["crs"] == "EPSG:32734" and (gx[1] - gx[0]) == 60 * ncol and (gy[1] - gy[0]) == 60 * nrow
print(f"target grid EPSG:32734, affine (60, 0, {gx[0]}, 0, -60, {gy[1]}), {ncol} x {nrow} cells")
x0, x1, y0, y1 = crop.bounds[0], crop.bounds[2], crop.bounds[1], crop.bounds[3]
cols_in = [i for i in range(ncol) if gx[0] + 60 * i >= x0 and gx[0] + 60 * (i + 1) <= x1]
rows_in = [j for j in range(nrow) if gy[1] - 60 * (j + 1) >= y0 and gy[1] - 60 * j <= y1]
print(f"cells fully inside the crop: {len(cols_in)} x {len(rows_in)} = {len(cols_in) * len(rows_in)}"
      f" (cols {cols_in[0]}..{cols_in[-1]}, rows {rows_in[0]}..{rows_in[-1]})")
print(f"cells touching the crop: {ncol * nrow}")
print("5 % of the fully-inside population =", round(0.05 * len(cols_in) * len(rows_in)), "cells")

# --- source cell footprint size at the crop (0.0002 deg)
g = pyproj.Geod(ellps="WGS84")
lat = -34.08
dx = g.inv(18.5, lat, 18.5002, lat)[2]; dy = g.inv(18.5, lat, 18.5, lat - 0.0002)[2]
print(f"source cell at lat {lat}: {dx:.2f} m (E-W) x {dy:.2f} m (N-S); {3600 / (dx * dy):.1f} source cells per 60 m cell")

# --- times from the retained CDSE GRD STAC body
grd = json.loads(body("gpt-cdse-grd.json"))
L9 = datetime(2025, 11, 25, 8, 35, 57, 990000, tzinfo=timezone.utc)   # Landsat 9 scene centre (section 1 record)
S2N = datetime(2025, 11, 25, 8, 50, 1, 797118, tzinfo=timezone.utc)   # S2C N tile-average sensing time
iso = lambda s: datetime.fromisoformat(s.replace("Z", "+00:00"))
for f in sorted(grd["features"], key=lambda f: f["properties"]["start_datetime"]):
    p = f["properties"]; a, b = iso(p["start_datetime"]), iso(p["end_datetime"])
    print(f"{f['id'][:48]} orbit {p['sat:relative_orbit']} {p['sat:orbit_state']} "
          f"{a:%Y-%m-%d %H:%M:%S}-{b:%H:%M:%S} UTC; start minus Landsat 9 = {(a - L9).total_seconds() / 3600:+.3f} h")
d26 = [f for f in grd["features"] if "20251126" in f["id"]]
s = min(iso(f["properties"]["start_datetime"]) for f in d26); e = max(iso(f["properties"]["end_datetime"]) for f in d26)
print(f"26 Nov datatake span {s:%H:%M:%S.%f}-{e:%H:%M:%S.%f} UTC: from Landsat 9 {s - L9} to {e - L9}; from S2C N tile average {s - S2N}")

# --- object sizes from the retained S3 listings
ns = {"s3": "http://s3.amazonaws.com/doc/2006-03-01/"}
sizes = {}
for t in ("S34E018", "S35E018"):
    root = ET.fromstring(body(f"gpt-{t}-listing.xml"))
    for c in root.findall("s3:Contents", ns):
        sizes[c.find("s3:Key", ns).text.split("/")[-1]] = int(c.find("s3:Size", ns).text)
want = ("_VV.tif", "_VH.tif", "_MASK.tif", "_ANGLE.tif", "_metadata.json", "_metadata.xml", "_userdata.json")
rec = {k: v for k, v in sizes.items() if k.endswith(want)}
for k in sorted(rec): print(f"  {k}: {rec[k]}")
setR = sum(v for k, v in rec.items() if not k.endswith("_ANGLE.tif"))
ang = sum(v for k, v in rec.items() if k.endswith("_ANGLE.tif"))
print(f"recommended set: {len(rec)} files, {sum(rec.values())} B ({sum(rec.values()) / 2**20:.2f} MiB);"
      f" of which ANGLE {ang} B, the other 12 files {setR} B")
print(f"not proposed (AREA): {sum(v for k, v in sizes.items() if k.endswith('_AREA.tif'))} B")
