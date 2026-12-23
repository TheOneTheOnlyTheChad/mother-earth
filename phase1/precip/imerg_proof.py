#!/usr/bin/env python3
"""ME-002 / SPEC-001 source proof: read ONE IMERG Early half-hour HDF5 granule and report what is actually in it.
Offline assessment tool. Not a collector, not served, no network. Usage: imerg_proof.py GRANULE.HDF5 [--out report.json]
Refuses, rather than guesses: a wrong product/run/version, shape, axis order, coordinates, units, fill or interval stops the run."""
import argparse, datetime as dt, hashlib, json, re, sys, time
import h5py, numpy as np

NAME = re.compile(r'^3B-HHR-E\.MS\.MRG\.3IMERG\.(\d{8})-S(\d{6})-E(\d{6})\.(\d{4})\.(V07C)\.HDF5$')
EPOCH = dt.datetime(1980, 1, 6, tzinfo=dt.timezone.utc)
FILL = np.float32(-9999.900390625)
NLON, NLAT = 3600, 1800

class Refused(Exception): pass
def need(c, why):
    if not c: raise Refused(why)
def text(v):
    if isinstance(v, bytes): return v.decode('utf-8', 'replace')
    if isinstance(v, np.ndarray): return [text(x) for x in v.tolist()] if v.size > 1 else text(v.reshape(-1)[0])
    return v.item() if isinstance(v, np.generic) else v
def attrs(o): return {k: text(v) for k, v in o.attrs.items() if k not in ('DIMENSION_LIST', 'REFERENCE_LIST')}

def interval(name, tb):
    """File bounds -> [start, end). An inclusive end (…:59 or …59.999) is normalised; the length must be exactly 30 minutes."""
    m = NAME.match(name); need(m, f'file name is not an IMERG Early V07C half hour: {name}')
    start = dt.datetime.strptime(m[1] + m[2], '%Y%m%d%H%M%S').replace(tzinfo=dt.timezone.utc)
    a, b = int(tb[0]), int(tb[1]); s = EPOCH + dt.timedelta(seconds=a)
    need(s == start, f'time_bnds start {s} is not the file name start {start}')
    need(b - a in (1799, 1800), f'time_bnds span {b - a} s is not a half hour')
    last = (start + dt.timedelta(seconds=1799)).strftime('%H%M%S'); need(m[3] == last, f'file name end E{m[3]} is not the last second of this half hour, E{last}')
    need(int(m[4]) == start.hour * 60 + start.minute, 'minute-of-day field disagrees with the start')
    return start, start + dt.timedelta(minutes=30), {'time_bnds_raw': [a, b], 'normalised_by_s': 1800 - (b - a)}

def contract(name, header):
    """The V07C contract seen on 23 Dec 2026: the NAME says V07C, the header says ProductVersion=07B and repeats the name. The header alone cannot identify V07C."""
    h = dict(x.strip().split('=', 1) for x in str(header.get('FileHeader', '')).split(';') if '=' in x)
    need(h.get('AlgorithmID') == '3IMERGHH' and h.get('ProductVersion') == '07B', f"header AlgorithmID/ProductVersion {h.get('AlgorithmID')}/{h.get('ProductVersion')}, expected 3IMERGHH/07B")
    need(h.get('FileName', '').rsplit('.', 1)[0] == name.rsplit('.', 1)[0], f"header FileName {h.get('FileName')} is not this file's name")
    return h

def read(path):
    raw = open(path, 'rb').read(); name = re.split(r'[\\/]', path)[-1]; t0 = time.perf_counter()
    with h5py.File(path, 'r') as f:
        need('Grid/precipitation' in f, 'no Grid/precipitation')
        G = f['Grid']; P = G['precipitation']
        need(P.shape == (1, NLON, NLAT), f'shape {P.shape}, expected (time, lon, lat) = (1, 3600, 1800)')
        need(P.dtype == np.dtype('<f4') or P.dtype == np.float32, f'dtype {P.dtype}')
        pa = attrs(P); units = str(pa.get('units', pa.get('Units'))); need(units in ('mm/hr', 'mm/h'), f'units {units!r}: not a rate in mm/h')
        fills = [np.float32(pa[k]) for k in ('_FillValue', 'CodeMissingValue') if k in pa]
        need(fills and all(x == FILL for x in fills), f'fill attributes {fills}')
        need(not any(k in pa for k in ('scale_factor', 'add_offset')), 'scale/offset present: not handled')
        lon, lat = G['lon'][:].astype('f8'), G['lat'][:].astype('f8')
        need(np.allclose(lon, -179.95 + .1 * np.arange(NLON), atol=2e-4), 'longitudes are not -179.95 … 179.95 ascending')
        need(np.allclose(lat, -89.95 + .1 * np.arange(NLAT), atol=2e-4), 'latitudes are not -89.95 … 89.95 ascending (south first)')
        start, end, tinfo = interval(name, G['time_bnds'][0])
        inv = []; f.visititems(lambda n, o: inv.append({'name': n, 'shape': list(o.shape), 'dtype': str(o.dtype), 'chunks': o.chunks and list(o.chunks),
              'compression': o.compression, 'stored_bytes': o.id.get_storage_size(), 'attrs': attrs(o)}) if isinstance(o, h5py.Dataset) else None)
        p = P[0]; q = G['precipitationQualityIndex'][0] if 'precipitationQualityIndex' in G else None
        liq = G['probabilityLiquidPrecipitation'][0] if 'probabilityLiquidPrecipitation' in G else None
        header = attrs(f); gh = attrs(G)
    contract(name, header)
    bad = ~np.isfinite(p) | ((p < 0) & (p != FILL)); need(not bad.any(), f'{int(bad.sum())} values are neither valid nor the fill')
    valid = p != FILL; need(valid.any(), 'no data: every cell is missing')                 # deliberate: never a successful, empty picture
    return dict(name=name, bytes=len(raw), sha256=hashlib.sha256(raw).hexdigest(), start=start, end=end, tinfo=tinfo, header=header, grid_header=gh,
                inventory=inv, p=p, valid=valid, q=q, liq=liq, lon=lon, lat=lat, decode_s=time.perf_counter() - t0)

def aggregate(p, valid, n=10, cutoff=.75):
    """Area-weighted mean rate over VALID source area in n x n source cells (n=10: 1 degree). Missing area is never zero.
    Returns rate (NaN where unusable), valid-area share, both [lat, lon], south and west first."""
    need(NLON % n == 0 and NLAT % n == 0, 'not aligned')
    e = np.deg2rad(np.linspace(-90, 90, NLAT + 1)); w = np.diff(np.sin(e))                      # area per source row; longitude widths are equal
    W = np.broadcast_to(w, p.shape); v = np.where(valid, p, 0).astype('f8')
    box = lambda a: a.reshape(NLON // n, n, NLAT // n, n).sum(axis=(1, 3))
    num, good, tot = box(v * W * valid), box(W * valid), box(W * np.ones_like(v))
    share = np.where(good == tot, 1.0, good / tot); rate = np.full(num.shape, np.nan); np.divide(num, good, out=rate, where=good > 0)
    rate[share < cutoff] = np.nan
    return rate.T, share.T

def report(d):
    p, v = d['p'], d['valid']; x = p[v]; lat = d['lat']
    band = lambda a, b: (lat >= a) & (lat < b)
    out = {k: d[k] for k in ('name', 'bytes', 'sha256', 'header', 'grid_header', 'inventory')}
    h = contract(d['name'], d['header']); out['version'] = {'file_name': NAME.match(d['name'])[5], 'header_ProductVersion': h['ProductVersion'], 'header_FileName': h['FileName'], 'produced': h.get('GenerationDateTime')}
    out['interval_utc'] = [d['start'].isoformat(), d['end'].isoformat()]; out['interval_note'] = d['tinfo']; out['decode_seconds'] = round(d['decode_s'], 3)
    out['cells'] = {'total': int(p.size), 'missing': int((~v).sum()), 'zero': int((x == 0).sum()), 'positive': int((x > 0).sum()),
                    'positive_below_0.03': int(((x > 0) & (x < .03)).sum()), 'min_positive': float(x[x > 0].min()) if (x > 0).any() else None, 'max': float(x.max()) if x.size else None}
    out['missing_by_band'] = {f'{a}..{b}': round(float((~v[:, band(a, b)]).mean()), 5) for a, b in ((-90, -80), (-80, -60), (-60, 0), (0, 60), (60, 80), (80, 90))}
    if d['q'] is not None:
        q = d['q']; qv = q >= 0; out['quality_index'] = {'missing': int((~qv).sum()), 'min': float(q[qv].min()), 'max': float(q[qv].max()), 'missing_where_rate_valid': int((v & ~qv).sum()), 'present_where_rate_missing': int((~v & qv).sum())}
    if d['liq'] is not None:
        l = d['liq']; out['liquid_probability'] = {'missing': int((l < 0).sum()), 'min': int(l[l >= 0].min()), 'max': int(l[l >= 0].max())}
    for n in (10, 5):
        r, s = aggregate(p, v, n); u = np.isfinite(r)
        out[f'grid_{n / 10:g}deg'] = {'cells': int(r.size), 'usable': int(u.sum()), 'partly_sampled': int((u & (s < 1)).sum()), 'zero': int((r[u] == 0).sum()),
            'trace_below_0.03': int(((r > 0) & (r < .03)).sum()), 'at_or_above_0.03': int((r >= .03).sum()), 'max': float(np.nanmax(r))}
    return out

if __name__ == '__main__':
    a = argparse.ArgumentParser(); a.add_argument('file'); a.add_argument('--out'); a = a.parse_args()
    try: R = json.dumps(report(read(a.file)), indent=1, default=str)
    except (Refused, OSError) as e: print('REFUSED:', e); sys.exit(2)                    # OSError: h5py on a truncated or damaged file
    open(a.out, 'w').write(R + '\n') if a.out else print(R)
