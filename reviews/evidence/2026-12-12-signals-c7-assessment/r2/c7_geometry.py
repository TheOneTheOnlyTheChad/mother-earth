"""C7 rev 2: footprint coverage, grid windows (half-open), the split boundary, swath-edge relevance and the
optional detail-window geometry. Input: cdse-odata-l2a-footprints.json (verbatim CDSE OData response,
sha256 dad579c6e8f3da5cf68f4b0baad089c95ac72aa86408030188ebc4047e2618df).
Run: python3 c7_geometry.py   (needs pyproj and shapely; no network). Prints results; writes geometry-results.json."""
import json, math, hashlib, os
from pyproj import Transformer
from shapely.geometry import Polygon, box, Point
from shapely.ops import transform as shp_transform

HERE = os.path.dirname(os.path.abspath(__file__))
src = os.path.join(HERE, "cdse-odata-l2a-footprints.json")
raw = open(src, "rb").read()
assert hashlib.sha256(raw).hexdigest() == "dad579c6e8f3da5cf68f4b0baad089c95ac72aa86408030188ebc4047e2618df", "footprint input changed"
prods = {("N" if p["Name"].endswith("140511.SAFE") else "S"): p for p in json.loads(raw)["value"]}

to34s = Transformer.from_crs("EPSG:4326", "EPSG:32734", always_xy=True)
n34_to_s34 = Transformer.from_crs("EPSG:32634", "EPSG:32734", always_xy=True)
proj = lambda g: shp_transform(lambda x, y, z=None: to34s.transform(x, y), g)
R = {}

# 1. The Landsat crop (§1 §5.1): pixel edges in EPSG:32634; converted to EPSG:32734 with pyproj (not assumed)
LX0, LX1, LY0, LY1 = 250035, 299595, -3807585, -3739305
(cx0, cy0), (cx1, cy1) = n34_to_s34.transform(LX0, LY0), n34_to_s34.transform(LX1, LY1)
R["crop_32734_edges"] = [cx0, cx1, cy0, cy1]
R["false_northing_check_m"] = [cy0 - LY0, cy1 - LY1]          # expected 10,000,000 each
crop = box(cx0, cy0, cx1, cy1)
N, S = proj(Polygon(prods["N"]["GeoFootprint"]["coordinates"][0])), proj(Polygon(prods["S"]["GeoFootprint"]["coordinates"][0]))
A = crop.area
R["crop_area_km2"] = round(A / 1e6, 4)
R["footprint_coverage_pct_of_crop"] = {
    "north_only": round(100 * crop.intersection(N).difference(S).area / A, 3),
    "south_only": round(100 * crop.intersection(S).difference(N).area / A, 3),
    "both": round(100 * crop.intersection(N).intersection(S).area / A, 3),
    "neither": round(100 * crop.difference(N.union(S)).area / A, 3)}
ov = crop.intersection(N).intersection(S)
R["overlap_in_crop"] = {"area_km2": round(ov.area / 1e6, 3), "min_y": round(ov.bounds[1]), "max_y": round(ov.bounds[3])}

# 2. Tile and swath: do the footprints reach the tile's west and east edges (so no swath edge crosses the tile)?
TX0, TY1, TS = 199980, 6300040, 109800
tile = box(TX0, TY1 - TS, TX0 + TS, TY1)
for k, P in (("N", N), ("S", S)):
    b = P.bounds
    R[f"{k}_footprint_bounds_32734"] = [round(v) for v in b]
    R[f"{k}_gap_to_tile_west_east_m"] = [round(b[0] - TX0, 1), round(TX0 + TS - b[2], 1)]
R["union_covers_tile_pct"] = round(100 * tile.intersection(N.union(S)).area / tile.area, 3)

# 3. Grid windows, half-open [start, stop), on the S2 tile grids (UL 199980, 6300040)
win = {}
for res in (10, 20, 60):
    c0 = math.floor((cx0 - TX0) / res); c1 = math.ceil((cx1 - TX0) / res)
    r0 = math.floor((TY1 - cy1) / res); r1 = math.ceil((TY1 - cy0) / res)
    win[res] = {"cols": [c0, c1], "rows": [r0, r1], "shape_wh": [c1 - c0, r1 - r0],
                "edges_x": [TX0 + c0 * res, TX0 + c1 * res], "edges_y": [TY1 - r1 * res, TY1 - r0 * res],
                "crop_edge_offsets_m": {"west": cx0 - (TX0 + c0 * res), "east": TX0 + c1 * res - cx1,
                                        "south": cy0 - (TY1 - r1 * res), "north": TY1 - r0 * res - cy1}}
R["s2_windows_half_open"] = win

# 4. Optional detail window (D6): 84 x 84 Landsat 30 m pixels (2,520 m) on the Landsat grid, centred near
#    the V&A Waterfront (33.9050 S, 18.4200 E: my pick); the S2 10 m cells that intersect it (half-open)
px, py = to34s.transform(18.4200, -33.9050)
lc = math.floor((px - cx0) / 30) - 42; lr = math.floor((cy1 - py) / 30) - 42     # Landsat crop col/row of the NW pixel
dx0, dy1 = cx0 + lc * 30, cy1 - lr * 30; dx1, dy0 = dx0 + 84 * 30, dy1 - 84 * 30
s0 = math.floor((dx0 - TX0) / 10); s1 = math.ceil((dx1 - TX0) / 10); t0 = math.floor((TY1 - dy1) / 10); t1 = math.ceil((TY1 - dy0) / 10)
dwin = box(dx0, dy0, dx1, dy1)
R["detail_window"] = {"centre_pick_utm": [round(px, 1), round(py, 1)], "landsat_crop_cols": [lc, lc + 84], "landsat_crop_rows": [lr, lr + 84],
    "extent_32734": [dx0, dx1, dy0, dy1], "s2_10m_cols": [s0, s1], "s2_10m_rows": [t0, t1], "s2_shape": [s1 - s0, t1 - t0],
    "s2_overhang_m": {"west": dx0 - (TX0 + s0 * 10), "east": TX0 + s1 * 10 - dx1, "north": TY1 - t0 * 10 - dy1, "south": dy0 - (TY1 - t1 * 10)},
    "inside_crop": crop.contains(dwin), "north_only": N.contains(dwin) and not S.intersects(dwin)}

out = os.path.join(HERE, "geometry-results.json")
json.dump(R, open(out, "w"), indent=1)
print(json.dumps(R, indent=1))
