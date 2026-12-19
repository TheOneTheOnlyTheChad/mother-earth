"""Sun completion assessment rev 2 (GPT R1): reproducible COHO cross-check of the implied time offset.

Input: docs/research/sun-b/position_check_1.out.json (B4, retained; COHO rows every 6 h, 22-26 Dec 2024, against the
Horizons catalogue at the row's tag ('start') and 30 min later ('centre')). COHO angles are printed to 0.1 deg.
No new data is fetched.

Method: implied offset = longitude difference at the tag / Horizons' longitude rate over the following 30 minutes.
Usage: python3 docs/research/sun-b/time_shift_check_2_coho.py docs/research/sun-b/position_check_1.out.json
"""
import json, sys, statistics

rows = {}
for r in json.load(open(sys.argv[1])):
    rows.setdefault(r['coho_time'], {})[r['horizons_at']] = r
imp = []
for t, v in sorted(rows.items()):
    if 'start' not in v or 'centre' not in v:
        continue
    s, c = v['start'], v['centre']
    rate = (c['hz_lon'] - s['hz_lon']) / 30.0
    imp.append(s['dlon'] / rate)
    print(f"{t}  r {s['coho_r_au']:.2f} AU  dlon {s['dlon']:5.2f} deg  rate {rate:.4f} deg/min  implied {s['dlon'] / rate:5.1f} min")
print(f"n = {len(imp)}; implied minutes min {min(imp):.1f}, median {statistics.median(imp):.1f}, max {max(imp):.1f}")
print("COHO longitude is printed to 0.1 deg, so far from the Sun (low rate) the implied offset is dominated by that rounding.")
