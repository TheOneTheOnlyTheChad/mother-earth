"""C7 radar assessment: crop coverage, time offsets, byte sums (docs only; metadata inputs).
Inputs are copied from the metadata responses listed in RESPONSES.md (sha256 there)."""
from datetime import datetime, timezone
from shapely.geometry import Polygon, box
from shapely.ops import transform, unary_union
import pyproj

# Section 1 crop, EPSG:32734 (from the C7 assessment rev 2.5, section 2.2)
crop = box(250035, 6192415, 299595, 6260695)
to34 = pyproj.Transformer.from_crs(4326, 32734, always_xy=True).transform
# DE Africa s1_rtc 26 Nov 2025 tile geometries (metadata.json "geometry", lon/lat)
s34 = Polygon([(18.674509085769387,-33),(18,-33),(18,-34),(19,-34),(19,-33.901947344889585),
               (18.970310356137617,-33.83906304708204),(18.906719372600545,-33.66185967244476),
               (18.845773889106983,-33.48391580001469),(18.674509085769387,-33)])
s35 = Polygon([(18,-35),(19,-35),(19,-34),(18,-34),(18,-35)])
P34, P35 = transform(to34, s34), transform(to34, s35)
cov = unary_union([P34, P35]).intersection(crop)
print("crop area km2", round(crop.area/1e6, 3))
print("covered by tile geometries (%)", round(100*cov.area/crop.area, 4))
print("share in S34E018 tile (%)", round(100*P34.intersection(crop).area/crop.area, 2))
print("share in S35E018 tile (%)", round(100*P35.intersection(crop).area/crop.area, 2))
# minimum distance from the crop to the S34 tile's eastern data edge (swath edge)
edge = transform(to34, Polygon(s34.exterior.coords)).exterior
crop_pts = [(299595, 6260695), (299595, 6250000), (299595, 6240000)]
from shapely.geometry import Point
print("swath-edge clearance at crop NE corner (m)", round(Point(299595, 6260695).distance(edge)))
# crop bounds in lon/lat
inv = pyproj.Transformer.from_crs(32734, 4326, always_xy=True).transform
lo = [inv(x, y) for x, y in crop.exterior.coords]
print("crop lon", round(min(p[0] for p in lo),4), round(max(p[0] for p in lo),4),
      "lat", round(min(p[1] for p in lo),4), round(max(p[1] for p in lo),4))
# tile pixel windows (0.0002 deg grid, 5000x5000, pixel centre convention; edges at k*0.0002)
for name, (lon0, lat1) in {"S34E018": (18.0, -33.0), "S35E018": (18.0, -34.0)}.items():
    lon_min, lon_max = min(p[0] for p in lo), max(p[0] for p in lo)
    lat_min, lat_max = min(p[1] for p in lo), max(p[1] for p in lo)
    c0, c1 = int((lon_min-lon0)/0.0002), int((lon_max-lon0)/0.0002)+1
    r0 = max(0, int((lat1-lat_max)/0.0002)); r1 = min(5000, int((lat1-lat_min)/0.0002)+1)
    print(name, "window cols", c0, c1, "rows", r0, r1, "=", (c1-c0)*(r1-r0), "px of 25,000,000",
          f"({100*(c1-c0)*(r1-r0)/25e6:.2f} %)")
# times
L9 = datetime(2025,11,25,8,35,57,990000,tzinfo=timezone.utc)
S2 = datetime(2025,11,25,8,50,1,797118,tzinfo=timezone.utc)
s1_start = datetime(2025,11,26,17,33,58,283137,tzinfo=timezone.utc)
s1_end = datetime(2025,11,26,17,34,52,318032,tzinfo=timezone.utc)
s1_boundary = datetime(2025,11,26,17,34,27,317652,tzinfo=timezone.utc)
for lab, t in [("datatake start", s1_start), ("frame boundary", s1_boundary), ("datatake end", s1_end)]:
    print(f"S1A {lab} minus Landsat 9: {t-L9}  ({(t-L9).total_seconds()/3600:.3f} h)")
print("S1A frame boundary minus S2C N tile average:", s1_boundary - S2)
# bytes (S3 listing, both tiles)
files = {"S34 VV":91008809,"S34 VH":94367407,"S34 MASK":130640,"S34 metadata.json":4416,"S34 metadata.xml":21527,"S34 userdata.json":3110,
         "S35 VV":106569427,"S35 VH":114120916,"S35 MASK":130479,"S35 metadata.json":4225,"S35 metadata.xml":21360,"S35 userdata.json":3110}
print("Set R (VV, VH, MASK, three metadata files per tile):", sum(files.values()), "B")
opt = {"S34 ANGLE":6248370,"S35 ANGLE":2118716}
print("optional ANGLE files:", sum(opt.values()), "B; with them:", sum(files.values())+sum(opt.values()), "B")
cdse = 634278703+471485729+556076107+437015888
print("comparison: CDSE GRD COG VV+VH, both 26 Nov frames (whole files):", cdse, "B")
