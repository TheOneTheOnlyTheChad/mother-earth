/* Mother Earth · Signals §6: one earthquake at two stations (C5 branch preview, 12 Dec 2026). Loaded only by its own button (pinned SRI).
 * Assessment rev 2.1 D1-D9: three pinned files plus this module; one absolute 20 s deadline from the click to the reveal; one whole-attempt
 * retry on a network failure only; everything prepared hidden and revealed at once; predicted marks only; shared scale by default;
 * the readout names one-second bins. It reads nothing from signals-seismic.js. */
(() => {
'use strict';
// R1: one controller per page; a repeated or late evaluation returns before creating state, listeners or exports
if ('__sgSeismicCompare' in window || '__sgSeismicCompareState' in window) return;
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"files":{"sur":["sur-bhz-20230206T0115-vel-minmax-1s-R1.f32",28800,"2ed0c84342cdea12cf83cc71995605bdf1c6b205f8956d2be38304c3aea4d2ad"],"mbar":["mbar-bhz-20230206T0115-vel-minmax-1s-R1.f32",28800,"7e59c6f1d6cbdaa935d9565f9a0225bb836e41f0550b50666e3e958a3065acac"],"cmp":["mbar-bhz-20230206T0115-compare-R1.json",1601,"1b04784cfe8ca375f11104cd27e6c9dfe54e6127194cff0f37274c2133fbba96"]}};
/* END BUILDER DATA */
const DIR = 'assets/signals/seismic/', DEADLINE_MS = 20000, DUR = 3600, LATE = 'it took longer than 20 seconds';
const NAME = { sur: 'Sutherland file', mbar: 'Mbarara file', cmp: 'comparison file' }, KEYS = ['sur', 'mbar', 'cmp'];
const S = { state: 'idle', why: '', gen: 0, ctl: null, C: null, E: null, scale: 'shared', sel: 600, tries: 0, reqs: 0 };
const EXPORT = (k, v) => Object.defineProperty(window, k, { value: v, writable: false, configurable: false, enumerable: true });
EXPORT('__sgSeismicCompareState', Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get gen() { return S.gen; }, get scale() { return S.scale; },
  get sel() { return S.sel; }, get tries() { return S.tries; }, get reqs() { return S.reqs; } }));
const btn = $('sc-open'), status = $('sc-status'), view = $('sc-view'), LABEL = 'Compare with a second station again (3 data files, about 0.06 MB)';   // P2: a reopen reuses this code
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const p2 = n => String(n).padStart(2, '0');
const utc = (t, dp) => { const q = 10 ** dp, x = Math.round((4500 + t) * q) / q, h = Math.floor(x / 3600), m = Math.floor((x - 3600 * h) / 60);   // 4500 s = 01:15 UTC; no Date: it keeps whole ms only
  return `${p2(h)}:${p2(m)}:${(x - 3600 * h - 60 * m).toFixed(dp).padStart(dp ? 3 + dp : 2, '0')}`; };
const mms = v => (v * 1e3).toPrecision(3).replace('-', '−');
const dur = s => { const m = Math.floor(s / 60), r = s - 60 * m; return m ? `${m} min ${r.toFixed(1)} s` : `${r.toFixed(1)} s`; };

if (!$('sc-style')) { const st = document.createElement('style'); st.id = 'sc-style'; st.textContent = `
#seismic .sc-row{display:grid;grid-template-columns:70px minmax(0,1fr);gap:6px;margin:4px 0}
#seismic .sc-box{position:relative;height:170px;border:1px solid var(--line);background:#05070b}
#seismic .sc-box canvas{position:absolute;inset:0;width:100%;height:100%}
#seismic .sc-box canvas:focus-visible{outline:2px solid var(--accent)}
#seismic .sc-y{position:relative;font-size:11px;color:var(--dim)}
#seismic .sc-y span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}
#seismic .sc-x{position:relative;height:18px;font-size:11px;color:var(--dim);margin-left:76px}
#seismic .sc-x span{position:absolute;transform:translateX(-50%)}
#seismic .sc-mark{position:absolute;top:0;bottom:0;border-left:1px dashed #c8ccd2;pointer-events:none}
#seismic .sc-mark.A{border-left-color:#ff9b9b}
#seismic .sc-ml{position:absolute;font-size:11px;color:#c8ccd2;background:rgba(5,7,11,.85);padding:0 3px;white-space:nowrap;pointer-events:none}
#seismic .sc-cur{position:absolute;top:0;bottom:0;width:2px;background:#ff5ea8;pointer-events:none}
#seismic .sc-read{font-size:14px;margin:8px 0;padding:6px 10px;border:1px solid var(--line);background:var(--card)}
#seismic .sc-ctl label{font-size:13px;color:var(--dim);margin-right:12px}
#seismic .sc-close{float:right}`; document.head.appendChild(st); }

function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clear() { view.hidden = true; view.style.visibility = ''; view.inert = false; view.innerHTML = ''; S.C = S.E = null; S.scale = 'shared'; }
function reset(state, msg, label) { retire(); clear(); S.state = state; btn.hidden = false; btn.disabled = false; btn.textContent = label; status.textContent = msg; }
function fail(gen, why) { if (gen !== S.gen) return; S.why = why; reset('failed', `Couldn’t load the comparison (${why}). Nothing is shown.`, 'Try again'); }
function close(msg) { S.why = ''; reset('idle', msg || 'Closed. Nothing is shown; open it again to load.', LABEL); }

async function readCapped(r, cap, kind) {
  const n = +r.headers.get('content-length'); if (n > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw new Error(`stopped reading the ${kind}: larger than expected`); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw new Error(`stopped reading the ${kind}: larger than expected`); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw new Error(`stopped reading the ${kind}: larger than expected`); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
async function getAll(ctl) {
  return Promise.all(KEYS.map(async k => { S.reqs++; let r;
    try { r = await fetch(DIR + PINS.files[k][0], { signal: ctl.signal, cache: 'no-cache' }); }
    catch (e) { if (e.name !== 'AbortError') e.net = true; throw e; }
    if (!r.ok) { const e = new Error(`${NAME[k]}: HTTP ${r.status}`); e.net = r.status >= 500; throw e; }
    return readCapped(r, Math.floor(PINS.files[k][1] * 1.25), NAME[k]); }));
}
function check(C) {
  const ok = C && C.schema === 'me-signals-seismic-compare-1' && C.axis && C.axis.start_utc === '2023-02-06T01:15:00.000000Z' && C.axis.seconds === DUR
    && Array.isArray(C.stations) && C.stations.length === 2 && C.stations.map(s => s.key).join() === 'sur,mbar'
    && C.stations.every(s => s.samples_per_bin === s.rate_hz && s.bins === DUR && s.t0_s >= 0 && s.t0_s < 1 && Number.isFinite(s.distance_km) && Array.isArray(s.file)
      && s.file[0] === PINS.files[s.key][0] && s.file[2] === PINS.files[s.key][2])
    && C.stations[0].rate_hz === 20 && C.stations[1].rate_hz === 40
    && ['sur', 'mbar'].every(k => Array.isArray(C.marks[k]) && C.marks[k].length === 3 && C.marks[k].every(m => / \(predicted\)$/.test(m.label) && m.t_s >= 0 && m.t_s <= DUR))
    && ['P', 'S', 'A', 'R30'].every(k => Number.isFinite(C.delays_s[k]));
  if (!ok) throw new Error('the comparison file does not have the expected shape');
}

async function open(t0) {
  retire(); clear();
  const gen = S.gen, left = () => DEADLINE_MS - (performance.now() - t0), alive = () => gen === S.gen && S.state === 'loading';
  S.state = 'loading'; S.why = ''; S.tries = 0; btn.disabled = true; status.textContent = 'Loading both recordings…';
  const timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  try {
    let bufs;
    for (;;) { const ctl = new AbortController(); S.ctl = ctl; S.tries++;
      try { bufs = await getAll(ctl); break; }
      catch (e) { if (!alive()) return; ctl.abort(); if (e.net && S.tries < 2 && left() > 0) continue; throw e; } }
    if (!alive()) return;
    const hs = await Promise.all(bufs.map(hex));
    if (!alive()) return;
    KEYS.forEach((k, i) => { if (hs[i] !== PINS.files[k][2]) throw new Error(`the ${NAME[k]} does not match its fingerprint`); });
    const C = JSON.parse(new TextDecoder().decode(bufs[2])); check(C);
    const E = { sur: new Float32Array(bufs[0]), mbar: new Float32Array(bufs[1]) };
    for (const k of ['sur', 'mbar']) { if (E[k].length !== 2 * DUR) throw new Error(`the ${NAME[k]} has an unexpected length`);
      for (let i = 0; i < E[k].length; i++) if (!Number.isFinite(E[k][i]) || (i % 2 && E[k][i] < E[k][i - 1])) throw new Error(`the ${NAME[k]} holds an invalid value`); }
    if (!alive()) return;
    if (left() < 0) return fail(gen, LATE);
    S.C = C; S.E = E;                                      // prepare hidden, then reveal everything at once (no await from here on)
    view.style.visibility = 'hidden'; view.inert = true; view.hidden = false;
    try { build(); draw(); } catch (e) { throw new Error('the comparison could not be shown'); }
    if (!alive() || left() < 0) return fail(gen, LATE);
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true;
    status.textContent = 'Loaded: the same hour at Sutherland and Mbarara on one clock. Dashed lines are model predictions, not picks.';
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the comparison could not be shown'));
  }
}

function st(k) { return S.C.stations.find(s => s.key === k); }
function build() {
  const C = S.C, [su, mb] = C.stations, d = C.delays_s, row = s => `<tr><th scope="row">${s.key === 'sur' ? 'Sutherland' : 'Mbarara'} (${s.id})</th><td>${s.place}</td>`
    + `<td>${Math.round(s.distance_km).toLocaleString('en-US')} km (${s.distance_deg}°), towards ${s.azimuth_deg}°</td><td>${s.sensor}</td><td>${s.rate_hz} (${s.samples_per_bin} per 1-s bin)</td>`
    + `<td>first sample ${utc(s.t0_s, 4)} UTC</td><td>${(s.peak_um_s / 1e3).toFixed(2)} mm/s at ${utc(s.peak_t_s, 0)}</td></tr>`;
  const mk = k => C.marks[k].map(m => `<div class="sc-mark ${m.kind}" style="left:${(m.t_s / 36).toFixed(4)}%"></div>`
    + `<span class="sc-ml" style="left:calc(${(m.t_s / 36).toFixed(4)}% + 3px);top:${{ P: 2, S: 18, A: 34 }[m.kind]}px">${m.label}</span>`).join('');
  const plot = k => `<div class="sc-row"><div class="sc-y" id="sc-y-${k}"></div><div class="sc-box"><canvas id="sc-cv-${k}" tabindex="0" role="img" `
    + `aria-label="${k === 'sur' ? 'Sutherland' : 'Mbarara'}: ground velocity, one-second lowest and highest values, 01:15 to 02:15 UTC; use the arrow keys to move the readout"></canvas>${mk(k)}<div class="sc-cur" id="sc-cur-${k}"></div></div></div>`;
  let x = ''; for (let m = 0; m <= 60; m += 10) x += `<span style="left:${(m * 60 / 36).toFixed(3)}%">${utc(m * 60, 0).slice(0, 5)}</span>`;
  view.innerHTML = `<button type="button" class="sc-close" id="sc-close">Close comparison</button>
<p><b>One earthquake, two stations.</b> The same M7.8 Türkiye earthquake reached Mbarara, about half as far from the epicentre, before Sutherland. Both recordings are drawn on one clock (UTC), each at its own sample times.</p>
<table class="sg-table" id="sc-table"><caption>The two stations (Global Seismograph Network II; distances and directions from the USGS epicentre)</caption>
<thead><tr><th scope="col">Station</th><th scope="col">Where</th><th scope="col">From the epicentre</th><th scope="col">Sensor</th><th scope="col">Samples per second</th><th scope="col">Timing</th><th scope="col">Peak of the processed recording</th></tr></thead>
<tbody>${row(su)}${row(mb)}</tbody></table>
<p class="sc-ctl" role="radiogroup" aria-label="Vertical scale"><label><input type="radio" name="sc-scale" id="sc-s-shared" value="shared" checked> One shared scale (amplitudes comparable)</label>
<label><input type="radio" name="sc-scale" id="sc-s-own" value="own"> Each trace scaled to its own peak (amplitudes not comparable)</label></p>
<p class="dim" id="sc-scalemsg"></p>
<p><b>Sutherland</b></p>${plot('sur')}<p><b>Mbarara</b></p>${plot('mbar')}
<div class="sc-x">${x}</div>
<p class="sc-read" id="sc-read" aria-live="polite"></p>
<table class="sg-table" id="sc-delays"><caption>Predicted arrival times (iasp91 model, from the USGS origin), not picks of the recordings</caption>
<thead><tr><th scope="col">Wave</th><th scope="col">Mbarara</th><th scope="col">Sutherland</th><th scope="col">Sutherland later by</th></tr></thead><tbody>
${['P', 'S', 'A'].map(k => { const a = C.marks.mbar.find(m => m.kind === k), b = C.marks.sur.find(m => m.kind === k); return `<tr><th scope="row">${a.label}</th><td>${utc(a.t_s, 1)}</td><td>${utc(b.t_s, 1)}</td><td>${dur(d[k])}</td></tr>`; }).join('')}
<tr><th scope="row">Surface waves at a nominal 3.0 km/s (a speed, not a pick)</th><td>${utc(C.surface_3kms_s.mbar, 0)}</td><td>${utc(C.surface_3kms_s.sur, 0)}</td><td>${dur(d.R30)}</td></tr></tbody></table>
<ul class="dim" id="sc-notes">
<li>The dashed lines are model predictions, not picks: where a wave is expected, not where the recording shows it.</li>
<li>The recordings differ for more than distance alone: the paths, the instruments, the sites and their responses differ too.</li>
<li>Aftershocks: from about ${utc(C.overlap_from_s.mbar, 0).slice(0, 5)} UTC at Mbarara and ${utc(C.overlap_from_s.sur, 0).slice(0, 5)} UTC at Sutherland the recordings mix the main shock with arrivals from its aftershocks.</li>
<li>Two stations don’t locate the earthquake: distances are measured from the USGS epicentre. Absolute UTC accuracy is not independently established at either station.</li>
<li>Both are processed the same way: instrument response removed to ground velocity, 0.008–8 Hz; each bin is one second (20 samples at Sutherland, 40 at Mbarara). Peaks are of the processed recording.</li>
<li>Not live: a fixed historical hour, 6 February 2023.</li></ul>`;
  $('sc-close').addEventListener('click', () => close());
  for (const r of view.querySelectorAll('input[name=sc-scale]')) r.addEventListener('change', () => { S.scale = r.value; draw(); });
  for (const k of ['sur', 'mbar']) { const cv = $('sc-cv-' + k);
    cv.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); pick(Math.floor((e.clientX - b.left) / b.width * DUR)); });
    cv.addEventListener('click', e => { const b = cv.getBoundingClientRect(); pick(Math.floor((e.clientX - b.left) / b.width * DUR)); });
    cv.addEventListener('keydown', e => { const m = { ArrowLeft: -1, ArrowRight: 1, PageUp: -60, PageDown: 60 }[e.key];
      if (m) { e.preventDefault(); pick(S.sel + m); } else if (e.key === 'Home') { e.preventDefault(); pick(0); } else if (e.key === 'End') { e.preventDefault(); pick(DUR - 1); } }); }
}
function range(k) { const e = S.E[k]; let a = 0; for (let i = 0; i < e.length; i++) a = Math.max(a, Math.abs(e[i])); return a; }
function draw() {
  const lim = { sur: range('sur'), mbar: range('mbar') }, sh = Math.max(lim.sur, lim.mbar);
  for (const k of ['sur', 'mbar']) {
    const cv = $('sc-cv-' + k), dpr = window.devicePixelRatio || 1, W = Math.max(1, Math.round(cv.clientWidth * dpr)), H = Math.max(1, Math.round(cv.clientHeight * dpr));
    cv.width = W; cv.height = H; const cx = cv.getContext('2d'), e = S.E[k], t0 = st(k).t0_s, y = (S.scale === 'shared' ? sh : lim[k]) * 1.05;
    cx.fillStyle = '#05070b'; cx.fillRect(0, 0, W, H); cx.strokeStyle = '#2a3340'; cx.beginPath(); cx.moveTo(0, H / 2); cx.lineTo(W, H / 2); cx.stroke();
    cx.strokeStyle = '#d8dee6'; cx.lineWidth = 1; cx.beginPath();
    for (let px = 0; px < W; px++) {   // each pixel column draws the lowest and highest of the one-second bins it overlaps
      const ta = px / W * DUR, tb = (px + 1) / W * DUR; let lo = Infinity, hi = -Infinity;
      for (let b = Math.max(0, Math.floor(ta - t0)); b < DUR && t0 + b < tb; b++) { lo = Math.min(lo, e[2 * b]); hi = Math.max(hi, e[2 * b + 1]); }
      if (lo > hi) continue; cx.moveTo(px + 0.5, H / 2 - hi / y * H / 2); cx.lineTo(px + 0.5, H / 2 - lo / y * H / 2 + 1);
    }
    cx.stroke();
    $('sc-y-' + k).innerHTML = [[y, 0], [0, 50], [-y, 100]].map(([v, p]) => `<span style="top:${p}%">${mms(v)} mm/s</span>`).join('');
  }
  $('sc-scalemsg').textContent = S.scale === 'shared' ? `One shared scale: ±${mms(sh * 1.05)} mm/s for both, so heights can be compared.`
    : `Each trace has its own scale (Sutherland ±${mms(lim.sur * 1.05)}, Mbarara ±${mms(lim.mbar * 1.05)} mm/s): heights are not comparable.`;
  pick(S.sel);
}
function pick(s) {
  S.sel = Math.min(DUR - 1, Math.max(0, s)); const t = S.sel + 0.5;
  const part = k => { const z = st(k), b = Math.floor(t - z.t0_s), e = S.E[k];
    if (b < 0 || b >= DUR) return `${k === 'sur' ? 'Sutherland' : 'Mbarara'}: no bin here`;
    return `${k === 'sur' ? 'Sutherland' : 'Mbarara'} ${utc(z.t0_s + b, 3)}–${utc(z.t0_s + b + 1, 3)} UTC: lowest ${mms(e[2 * b])}, highest ${mms(e[2 * b + 1])} mm/s within this second`; };
  let near = null; for (const k of ['sur', 'mbar']) for (const m of S.C.marks[k]) if (!near || Math.abs(m.t_s - t) < Math.abs(near.m.t_s - t)) near = { k, m };
  $('sc-read').textContent = `${part('sur')} · ${part('mbar')} · nearest prediction: ${near.m.label} at ${near.k === 'sur' ? 'Sutherland' : 'Mbarara'}, ${utc(near.m.t_s, 1)} UTC`;
  for (const k of ['sur', 'mbar']) $('sc-cur-' + k).style.left = `${(t / 36).toFixed(4)}%`;
}

document.addEventListener('visibilitychange', () => { if (document.hidden && S.state === 'loading') close('Stopped because the page was hidden. Nothing is shown; open it again to load.'); });
addEventListener('pagehide', () => { if (S.state === 'loading' || S.state === 'ready') close('Stopped when you left. Nothing is shown; open it again to load.'); });
addEventListener('resize', () => { if (S.state === 'ready') draw(); });
EXPORT('__sgSeismicCompare', Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, close: m => close(m) }));
})();
