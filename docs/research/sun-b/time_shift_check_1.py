"""Sun completion assessment (18 Dec 2026), item 4: is the Horizons-vs-SPDF longitude difference an angle or a time shift?

Input: the cross-product check points already committed in phase1/skycraft/catalogue/craft-sun-2024-12-R1.json
(`checks.points`: Horizons vectors rotated by us to Heliographic Inertial axes, against NASA/GSFC SPDF PSP_HELIO1HR_POSITION,
angles to 0.001 deg). No new data is fetched.

Method: for each check point, the implied time offset = longitude difference / Horizons' longitude rate at that hour
(rate from the neighbouring hourly check points). Then a least-squares fit dlon = a + b * rate over all points:
a is a constant angle (a frame rotation would show here), b is a time shift in minutes.
Usage: python3 docs/research/sun-b/time_shift_check_1.py phase1/skycraft/catalogue/craft-sun-2024-12-R1.json
"""
import json, sys, datetime as dt

pts = json.load(open(sys.argv[1]))['checks']['points']
P = {p['utc']: p for p in pts}
seq = sorted(P)
ts = lambda s: dt.datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()


def rate(t):
    """Horizons HGI longitude rate in deg/min from neighbouring check points no more than an hour away."""
    i = seq.index(t)
    nb = [seq[j] for j in (i - 1, i + 1) if 0 <= j < len(seq) and abs(ts(seq[j]) - ts(t)) <= 3600]
    a, b = (nb[0], nb[-1]) if len(nb) == 2 else (min(t, nb[0]), max(t, nb[0]))
    return (P[b]['horizons']['hgi_lon_deg'] - P[a]['horizons']['hgi_lon_deg']) / ((ts(b) - ts(a)) / 60)


rows = [(t, P[t]['difference']['hgi_lon_deg'], rate(t)) for t in seq]
for t, dl, r in rows:
    print(f"{t}  dlon {dl:7.4f} deg  rate {r:8.5f} deg/min  implied {dl / r:5.2f} min")
n = len(rows)
mx = sum(r for _, _, r in rows) / n
my = sum(d for _, d, _ in rows) / n
b = sum((r - mx) * (d - my) for _, d, r in rows) / sum((r - mx) ** 2 for _, _, r in rows)
a = my - b * mx
res = max(abs(d - (a + b * r)) for _, d, r in rows)
print(f"fit: dlon = {a:.4f} deg + {b:.2f} min x rate; max residual {res:.4f} deg; n = {n}")
