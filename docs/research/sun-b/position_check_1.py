"""Sun spec B: does COHO's hourly position agree with the page's Horizons example, and which time does each hour row carry?
Inputs: phase1/skycraft/catalogue/craft-sun-2024-12-R1.json (Horizons, 10-min, ICRF km) and the COHO rows below
(radialDistance AU, HGI lat, HGI lon; copied from the HAPI CSV sha256 68ead111..., 2024-12-22T00..2024-12-26T23, every 6 h)."""
import json, math, sys
AU = 149597870.7
d = json.load(open(sys.argv[1]))
R = d['frame']['view']['rows']; X = d['xyz_km']; n = d['time']['n']
t0 = 1734825600  # 2024-12-22T00:00:00Z
def at(sec):
    i = (sec - t0) / 600
    if i < 0 or i > n - 1: return None
    k = int(i); f = i - k
    if k == n - 1: k, f = n - 2, 1.0
    p = [X[3*k+j] * (1-f) + X[3*(k+1)+j] * f for j in range(3)]
    v = [sum(R[r][j] * p[j] for j in range(3)) for r in range(3)]
    r = math.sqrt(sum(c*c for c in v))
    return r / AU, math.degrees(math.asin(v[2] / r)), math.degrees(math.atan2(v[1], v[0])) % 360
coho = [l.split(',') for l in open(sys.argv[2]).read().split()]
out = []
for row in coho:
    ts, rau, lat, lon = row[0], float(row[1]), float(row[2]), float(row[3])
    import datetime as dt
    s = int(dt.datetime.fromisoformat(ts.replace('Z', '+00:00')).timestamp())
    for label, off in (('start', 0), ('centre', 1800)):
        h = at(s + off)
        if h: out.append({'coho_time': ts, 'horizons_at': label, 'coho_r_au': rau, 'hz_r_au': round(h[0], 4), 'dr_au': round(h[0] - rau, 4),
                          'coho_lat': lat, 'hz_lat': round(h[1], 2), 'coho_lon': lon, 'hz_lon': round(h[2], 2), 'dlon': round(((h[2] - lon + 180) % 360) - 180, 2)})
print(json.dumps(out, indent=0))
