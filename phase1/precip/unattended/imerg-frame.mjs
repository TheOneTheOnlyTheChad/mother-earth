/* ME-002 unattended assessment PROTOTYPE: one IMERG Early V07C HDF5 file -> the approved 0.5-degree frame, in plain JavaScript for the Workers runtime.
 * Same contract, arithmetic and encoding as the reviewed Python (imerg_proof.py, imerg_measure.py). Not deployed, not served, no network.
 * jsfive (public domain) finds the datasets and attributes; the 25 compressed blocks of Grid/precipitation are then opened one at a time with the
 * platform's own DecompressionStream, so the 26 MB grid is never held whole. Anything unexpected throws Refused. */
import * as h5 from 'jsfive';
export class Refused extends Error { }
const need = (c, why) => { if (!c) throw new Refused(why); };
export const FILL = Math.fround(-9999.900390625), NAME = /^3B-HHR-E\.MS\.MRG\.3IMERG\.(\d{8})-S(\d{6})-E(\d{6})\.(\d{4})\.(V07C)\.HDF5$/;
const NLON = 3600, NLAT = 1800, N = 5, COLS = 720, ROWS = 360, CELLS = COLS * ROWS, STEP = .004, CUTOFF = .75, EPOCH = Date.UTC(1980, 0, 6), MAX_DECODED = 800000;
const str = v => String(Array.isArray(v) ? v[0] : v).replace(/\0+$/, '');
/** Name -> slot. The end label must be the last second of the half hour; the minute-of-day field must agree. */
export function slotOf(name) {
  const m = NAME.exec(name); need(m, `file name is not an IMERG Early V07C half hour: ${String(name).slice(0, 90)}`);
  const iso = `${m[1].slice(0, 4)}-${m[1].slice(4, 6)}-${m[1].slice(6)}T${m[2].slice(0, 2)}:${m[2].slice(2, 4)}:${m[2].slice(4)}Z`, start = Date.parse(iso); need(Number.isFinite(start) && start % 18e5 === 0, 'not a half-hour start');
  need(m[3] === new Date(start + 1799e3).toISOString().slice(11, 19).replace(/:/g, ''), 'file name end is not the last second of this half hour'); need(+m[4] === start % 864e5 / 6e4, 'minute-of-day field disagrees');
  return { start, end: start + 18e5 };
}
async function inflate(bytes, want) {
  const rd = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader(), out = new Uint8Array(want); let n = 0;
  try { for (;;) { const { done, value } = await rd.read(); if (done) break; need(n + value.length <= want, 'a block is larger than its shape'); out.set(value, n); n += value.length; } } catch (e) { if (e instanceof Refused) throw e; throw new Refused('a compressed block is damaged'); }
  need(n === want, 'a block is shorter than its shape'); return out;
}
function blocks(dv, at, depth = 0) {   // version 1 B-tree of raw data chunks, three dimensions plus element size
  need(depth < 4 && at > 0 && at + 24 <= dv.byteLength && dv.getUint32(at) === 0x54524545 && dv.getUint8(at + 4) === 1, 'block index unreadable');
  const level = dv.getUint8(at + 5), used = dv.getUint16(at + 6, true), out = []; let o = at + 24;
  for (let i = 0; i < used; i++, o += 48) { need(o + 48 <= dv.byteLength, 'block index runs past the file'); const size = dv.getUint32(o, true), mask = dv.getUint32(o + 4, true), lon = Number(dv.getBigUint64(o + 16, true)), lat = Number(dv.getBigUint64(o + 24, true)), addr = Number(dv.getBigUint64(o + 40, true));
    if (level) out.push(...blocks(dv, addr, depth + 1)); else { need(mask === 0 && addr + size <= dv.byteLength && lat === 0, 'unexpected block'); out.push({ lon, addr, size }); } }
  return out;
}
export async function makeFrame(buf, name) {
  const slot = slotOf(name); let f, P, G;
  try { f = new h5.File(buf, name); G = f.get('Grid'); P = G.get('precipitation'); } catch (e) { throw new Refused('not a readable HDF5 file: ' + String(e && e.message || e).slice(0, 80)); }
  const head = Object.fromEntries(str(f.attrs.FileHeader).split(';').map(x => x.trim()).filter(x => x.includes('=')).map(x => [x.slice(0, x.indexOf('=')), x.slice(x.indexOf('=') + 1)]));
  need(head.AlgorithmID === '3IMERGHH' && head.ProductVersion === '07B', `header version ${head.AlgorithmID}/${head.ProductVersion}`); need(String(head.FileName).replace(/\.[^.]*$/, '') === name.replace(/\.HDF5$/, ''), 'header names another file');
  const a = P.attrs; need(JSON.stringify(P.shape) === '[1,3600,1800]' && P.dtype === '<f4', `shape ${P.shape} ${P.dtype}`); need(str(a.units ?? a.Units) === 'mm/hr', `units ${str(a.units ?? a.Units)}`); need(Math.fround(a._FillValue) === FILL, 'fill value'); need(!('scale_factor' in a) && !('add_offset' in a), 'scale or offset');
  const tb = G.get('time_bnds').value.map(Number); need(EPOCH + tb[0] * 1e3 === slot.start && [1799, 1800].includes(tb[1] - tb[0]), 'time bounds disagree with the name');
  const lon = G.get('lon').value, lat = G.get('lat').value; need(lon.length === NLON && lat.length === NLAT && lon.every((v, i) => Math.abs(v - (-179.95 + .1 * i)) < 2e-4) && lat.every((v, i) => Math.abs(v - (-89.95 + .1 * i)) < 2e-4), 'coordinates');
  const D = P._dataobjects; void D.chunks; const [, cw, ch] = D.chunks, dv = new DataView(buf), list = blocks(dv, D._chunk_address), filt = D.filter_pipeline;
  need(ch === NLAT && filt.length === 1 && filt[0].get('filter_id') === 1, 'unexpected compression'); need(list.length === Math.ceil(NLON / cw) && new Set(list.map(b => b.lon)).size === list.length && list.every(b => b.lon % cw === 0 && b.lon < NLON), 'blocks missing or repeated');
  const w = new Float64Array(NLAT), sin = j => Math.sin((-90 + j * 180 / NLAT) * Math.PI / 180); for (let j = 0; j < NLAT; j++) w[j] = sin(j + 1) - sin(j);
  const num = new Float64Array(CELLS), good = new Float64Array(CELLS), cnt = new Uint8Array(CELLS), tot = new Float64Array(ROWS); for (let j = 0; j < NLAT; j++) tot[j / N | 0] += w[j] * N;
  const src = { missing: 0, zero: 0, positive: 0, max: 0 };
  for (const b of list) {
    const raw = await inflate(new Uint8Array(buf, b.addr, b.size), cw * ch * 4), v = new DataView(raw.buffer);
    for (let x = 0; x < cw && b.lon + x < NLON; x++) { const col = (b.lon + x) / N | 0; for (let j = 0; j < NLAT; j++) { const p = v.getFloat32((x * ch + j) * 4, true), c = (j / N | 0) * COLS + col;
      if (p === FILL) { src.missing++; continue; } need(p >= 0 && p <= 1e4, 'a value is neither valid nor the fill'); num[c] += p * w[j]; good[c] += w[j]; cnt[c]++; if (p > 0) { src.positive++; if (p > src.max) src.max = p; } else src.zero++; } }
  }
  need(src.zero + src.positive > 0, 'no data: every cell is missing');
  const out = new Uint8Array(CELLS * 3), od = new DataView(out.buffer), stats = { no_estimate: 0, zero: 0, trace: 0, rate: 0, partly_sampled: 0, max_code: 0 }; need(out.length <= MAX_DECODED, 'over the ceiling');
  for (let i = 0; i < CELLS; i++) { const full = cnt[i] === N * N, share = full ? 1 : good[i] / tot[i / COLS | 0]; if (share < CUTOFF) { stats.no_estimate++; continue; }
    const q = num[i] / good[i] / STEP, r = Math.floor(q), k = num[i] === 0 ? 0 : Math.max(1, q - r === .5 ? r + (r & 1) : Math.round(q)); need(k <= 65535, 'rate above the code range');
    od.setUint16(2 * i, k, true); out[2 * CELLS + i] = full ? 100 : Math.min(99, Math.floor(share * 100 + 1e-9)); if (!k) stats.zero++; else if (k < 8) stats.trace++; else stats.rate++; if (!full) stats.partly_sampled++; if (k > stats.max_code) stats.max_code = k; }
  need(stats.no_estimate < CELLS, 'no data: no cell reaches the cutoff');
  return { frame: out, slot, stats, source: { ...src, produced: head.GenerationDateTime, header_version: head.ProductVersion, bytes: buf.byteLength } };
}
