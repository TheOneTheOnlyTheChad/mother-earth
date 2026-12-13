/* Mother Earth · Signals §6: Earth's normal modes, Tohoku 2011 (C6). Pinned SRI and files; 20 s deadline; one network retry; no test computed; no audio. */
(() => {
'use strict';
if ('__sgSeismicModes' in window || '__sgSeismicModesState' in window) return;
const $ = id => document.getElementById(id);
/* BEGIN BUILDER DATA */
const PINS = {"files":{"json":["sur-lhz-20110311T1200-modes-R1.json",6152,"de3a4b4eb399ca5dc0c25d201221baf6a2456c38f46bf5b484a374abf9403f49"],"spec":["sur-lhz-20110311T1200-modes-spectra-f32-R1.bin",14656,"7f42f33863913c8b4b7561be7a772f97fa33a2477e222825c5a7053de572cc36"],"env":["sur-lhz-20110311T1200-acc-minmax-10min-R1.f32",5760,"596a64f5bde8e8ef6f7b73f4e9d1bcb377f253a9069b7519fce16d9eb99c221b"]}};
/* END BUILDER DATA */
const DIR = 'assets/signals/seismic-modes/', DL = 20000, LATE = 'it took longer than 20 seconds', KEYS = ['json', 'spec', 'env'];
const NAME = { json: 'results file', spec: 'spectra file', env: 'five-day file' }, LO = 0.2, HI = 1.2;
const S = { state: 'idle', why: '', gen: 0, ctl: null, J: null, A: null, E: null, log: false, sel: 0, tries: 0, reqs: 0 };
const EX = (k, v) => Object.defineProperty(window, k, { value: v, writable: false, configurable: false, enumerable: true });
EX('__sgSeismicModesState', Object.freeze({ get state() { return S.state; }, get why() { return S.why; }, get gen() { return S.gen; },
  get log() { return S.log; }, get sel() { return S.sel; }, get tries() { return S.tries; }, get reqs() { return S.reqs; } }));
const btn = $('nm-open'), status = $('nm-status'), view = $('nm-view'), AGAIN = 'Show Earth ringing again (3 data files, about 0.03 MB)';
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('');
const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = s => s.replace(/(\d)([ST])(\d)/g, (m, a, t, b) => SUB[a] + t + SUB[b]);
const fx = (v, d) => v.toFixed(d).replace('-', '−'), mhz = k => (S.J.grid.k0 + k) / S.J.grid.nfft * 1e3;
const per = m => 1000 / 60 / m;   // mHz -> minutes

if (!$('nm-style')) { const st = document.createElement('style'); st.id = 'nm-style'; st.textContent = `.nm-row{display:grid;grid-template-columns:64px minmax(0,1fr);gap:6px;margin:4px 0}.nm-box{position:relative;border:1px solid var(--line);background:#05070b}
.nm-box canvas{position:absolute;inset:0;width:100%;height:100%}.nm-box canvas:focus-visible{outline:2px solid var(--accent)}
.nm-y,.nm-x{position:relative;font-size:11px;color:var(--dim)}.nm-x{height:18px;margin-left:70px}.nm-y span,.nm-x span,.nm-t{position:absolute;white-space:nowrap}
.nm-y span{right:0;transform:translateY(-50%)}.nm-x span,.nm-t{transform:translateX(-50%)}.nm-t{font-size:11px;padding:0 2px;pointer-events:none;background:#05070bcc}
.nm-read{margin:8px 0;padding:6px 10px;border:1px solid var(--line)}.nm-ctl label{font-size:13px;color:var(--dim);margin-right:12px}.nm-close{float:right}`; document.head.appendChild(st); }

function retire() { S.gen++; if (S.ctl) { S.ctl.abort(); S.ctl = null; } }
function clear() { view.hidden = true; view.style.visibility = ''; view.inert = false; view.innerHTML = ''; S.J = S.A = S.E = null; S.log = false; }
function reset(state, msg, label) { retire(); clear(); S.state = state; btn.hidden = false; btn.disabled = false; btn.textContent = label; status.textContent = msg; }
function fail(gen, why) { if (gen !== S.gen) return; S.why = why; reset('failed', `Couldn’t load this view (${why}). Nothing is shown.`, 'Try again'); }
function close(msg) { S.why = ''; reset('idle', msg || 'Closed. Open it again to load.', AGAIN); }

async function readCapped(r, cap, kind) {
  const big = () => new Error(`stopped reading the ${kind}: larger than expected`);
  if (+r.headers.get('content-length') > cap) { try { await r.body.cancel(); } catch (e) { /* ignore */ } throw big(); }
  if (!r.body || !r.body.getReader) { const b = await r.arrayBuffer(); if (b.byteLength > cap) throw big(); return b; }
  const rd = r.body.getReader(), parts = []; let tot = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; tot += value.byteLength;
    if (tot > cap) { try { await rd.cancel(); } catch (e) { /* ignore */ } throw big(); } parts.push(value); }
  const out = new Uint8Array(tot); let o = 0; for (const v of parts) { out.set(v, o); o += v.byteLength; } return out.buffer;
}
function getAll(ctl) {
  return Promise.all(KEYS.map(async k => { S.reqs++; let r;
    try { r = await fetch(DIR + PINS.files[k][0], { signal: ctl.signal, cache: 'no-cache' }); }
    catch (e) { if (e.name !== 'AbortError') e.net = true; throw e; }
    if (!r.ok) { const e = new Error(`${NAME[k]}: HTTP ${r.status}`); e.net = r.status >= 500; throw e; }
    return readCapped(r, Math.floor(PINS.files[k][1] * 1.25), NAME[k]); }));
}
function check(J) {
  const g = J && J.grid, b = J && J.bands, F = J && J.files, fin = Number.isFinite;
  const ok = J.schema === 'me-signals-seismic-modes-1' && g && g.k0 === 329 && g.nfft === 1728000 && g.points === 1832
    && J.envelope && J.envelope.bins === 720 && J.envelope.bin_s === 600 && fin(J.envelope.aftershock.t_s)
    && Array.isArray(b) && b.length === 7 && b[6].label === '3S1 / 1S3 region (ambiguous)'
    && b.every(x => [x.lo_mHz, x.hi_mHz, x.rem1d_mHz, x.peak_mHz, x.C1_dB, x.C2_dB].every(fin) && x.peak_mHz >= x.lo_mHz && x.peak_mHz <= x.hi_mHz
      && x.pass === (x.C1_dB >= J.test.C1_dB && x.C2_dB >= J.test.C2_dB)
      && x.result === (x.pass ? 'enhanced peak consistent with ' + x.label : 'not established by this test'))
    && J.text && typeof J.text.legend === 'string' && Array.isArray(J.text.notes) && J.text.notes.length === 7 && ['env_title', 'spec_title', 'env_note', 'caption', 'aria_env', 'aria_spec'].every(k => typeof J.text[k] === 'string')
    && J.test.C1_dB === 10 && J.test.C2_dB === 15 && F && ['spec', 'env'].every(k => F[k === 'spec' ? 'spectra' : 'envelope'][2] === PINS.files[k][2]);
  if (!ok) throw new Error('the results file does not have the expected shape');
}

async function open(t0) {
  retire(); clear();
  const gen = S.gen, left = () => DL - (performance.now() - t0), alive = () => gen === S.gen && S.state === 'loading';
  S.state = 'loading'; S.why = ''; S.tries = 0; btn.disabled = true; status.textContent = 'Loading the spectra…';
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
    let J; try { J = JSON.parse(new TextDecoder().decode(bufs[0])); } catch (e) { J = null; } check(J);
    const A = new Float32Array(bufs[1]), E = new Float32Array(bufs[2]);
    if (A.length !== 2 * 1832 || E.length !== 1440) throw new Error('a data file has an unexpected length');
    for (let i = 0; i < A.length; i++) if (!(A[i] > 0) || !Number.isFinite(A[i])) throw new Error('the spectra file holds an invalid value');
    for (let i = 0; i < E.length; i++) if (!Number.isFinite(E[i]) || (i % 2 && E[i] < E[i - 1])) throw new Error('the five-day file holds an invalid value');
    if (left() < 0) return fail(gen, LATE);
    S.J = J; S.A = { ev: A.subarray(0, 1832), bg: A.subarray(1832) }; S.E = E; S.sel = idx(J.bands[0].peak_mHz);
    view.style.visibility = 'hidden'; view.inert = true; view.hidden = false;
    try { build(); draw(); } catch (e) { throw new Error('the view could not be shown'); }
    if (!alive() || left() < 0) return fail(gen, LATE);
    clearTimeout(timer); S.ctl = null; S.state = 'ready';
    view.style.visibility = ''; view.inert = false; btn.hidden = true; btn.disabled = false;
    status.textContent = `Shown: ${J.bands.filter(b => b.pass).length} of 7 search bands pass the frozen test.`;
  } catch (e) {
    clearTimeout(timer);
    if (!alive()) return;
    fail(gen, e.name === 'AbortError' ? 'the request was cancelled' : (e.message || 'the view could not be shown'));
  }
}

const idx = m => Math.round(m / 1e3 * S.J.grid.nfft) - S.J.grid.k0;
const K1 = () => Math.ceil(LO / 1e3 * S.J.grid.nfft) - S.J.grid.k0, K2 = () => Math.floor(HI / 1e3 * S.J.grid.nfft) - S.J.grid.k0;
const xp = m => (m - LO) / (HI - LO) * 100;
function build() {
  const J = S.J, B = J.bands;
  const row = b => `<tr><th scope="row">${sub(b.label)}</th><td>${b.nick}</td><td>${[...new Set(b.singlets_mHz)].map(v => v.toFixed(4)).join('–')}</td>`
    + `<td>${b.rem1d_mHz.toFixed(4)} (${per(b.rem1d_mHz).toFixed(1)} min)</td><td>${b.peak_mHz.toFixed(4)}</td><td>${fx(b.C1_dB, 1)}</td><td>${fx(b.C2_dB, 1)}</td><td>${b.pass ? '<b>' + sub(b.result) + '</b>' : b.result}</td></tr>`;
  let xs = '', xt = '', xe = '';
  for (let m = 2; m <= 12; m++) xs += `<span style="left:${xp(m / 10).toFixed(2)}%">${(m / 10).toFixed(1)}</span>`;
  for (const p of [60, 40, 30, 20, 15]) xt += `<span style="left:${xp(per(p)).toFixed(2)}%">${p}${p > 15 ? '' : ' min'}</span>`;
  for (let d = 0; d < 5; d++) xe += `<span style="left:${d * 20}%">${11 + d} Mar</span>`;
  const tags = B.map((b, i) => `<span class="nm-t" style="left:${xp((b.lo_mHz + b.hi_mHz) / 2).toFixed(2)}%;top:${i % 2 ? 20 : 3}px;color:${b.pass ? '#8fe0b5' : '#9aa3ad'}">${sub(b.id === '3S1' ? '3S1/1S3' : b.label)}</span>`).join('');
  view.innerHTML = `<button type="button" class="nm-close" id="nm-close">Close</button>
<p><b>Five days at Sutherland</b> <span class="dim">(${J.text.env_title})</span></p>
<div class="nm-row"><div class="nm-y" id="nm-ye"></div><div class="nm-box" style="height:120px"><canvas id="nm-env" role="img" aria-label="${J.text.aria_env}"></canvas></div></div>
<div class="nm-x">${xe}</div>
<p class="dim" id="nm-envnote">${J.text.env_note}</p>
<p><b>The spectrum</b> <span class="dim">(${J.text.spec_title})</span></p>
<p class="nm-ctl" role="radiogroup" aria-label="Amplitude scale"><label><input type="radio" name="nm-sc" value="lin" checked> Linear scale</label><label><input type="radio" name="nm-sc" value="log"> Logarithmic scale</label></p>
<div class="nm-x" style="margin-bottom:2px">${xt}</div>
<div class="nm-row"><div class="nm-y" id="nm-ys"></div><div class="nm-box" style="height:240px"><canvas id="nm-spec" tabindex="0" role="img" aria-label="${J.text.aria_spec}"></canvas>${tags}<div id="nm-cur" style="position:absolute;top:0;bottom:0;width:2px;background:#ff5ea8;pointer-events:none"></div></div></div>
<div class="nm-x">${xs}</div><p class="dim" style="text-align:center;margin:0">frequency, mHz (top: period)</p>
<p class="nm-read" id="nm-read" aria-live="polite"></p>
<p class="dim" id="nm-legend">${J.text.legend}</p>
<table class="sg-table" id="nm-table"><caption>${J.text.caption}</caption>
<thead><tr><th scope="col">Band</th><th scope="col">Nickname</th><th scope="col">Published singlets (Ding &amp; Shen 2013)</th><th scope="col">REM1D reference</th><th scope="col">Peak here</th><th scope="col">vs week before (dB)</th><th scope="col">vs nearby (dB)</th><th scope="col">Result</th></tr></thead>
<tbody>${B.map(row).join('')}</tbody></table>
<ul class="dim" id="nm-notes">${J.text.notes.map(t => `<li>${t}</li>`).join('')}</ul>`;
  $('nm-close').addEventListener('click', () => close());
  for (const r of view.querySelectorAll('input[name=nm-sc]')) r.addEventListener('change', () => { S.log = r.value === 'log'; draw(); });
  const cv = $('nm-spec'), at = e => { const b = cv.getBoundingClientRect(); pick(idx(LO + (e.clientX - b.left) / b.width * (HI - LO))); };
  cv.addEventListener('pointermove', at); cv.addEventListener('click', at);
  cv.addEventListener('keydown', e => { const m = { ArrowLeft: -1, ArrowRight: 1, PageUp: -50, PageDown: 50 }[e.key];
    if (m) { e.preventDefault(); pick(S.sel + m); } else if (e.key === 'Home') { e.preventDefault(); pick(K1()); } else if (e.key === 'End') { e.preventDefault(); pick(K2()); } });
}
function canvas(id) { const cv = $(id), d = window.devicePixelRatio || 1, W = Math.max(1, Math.round(cv.clientWidth * d)), H = Math.max(1, Math.round(cv.clientHeight * d));
  cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.fillStyle = '#05070b'; c.fillRect(0, 0, W, H); return [c, W, H, d]; }
function draw() {
  const J = S.J, E = S.E; let [c, W, H] = canvas('nm-env'), y = 0;
  for (let i = 0; i < E.length; i++) y = Math.max(y, Math.abs(E[i])); y *= 1.05;
  c.strokeStyle = '#2a3340'; c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); c.strokeStyle = '#d8dee6'; c.beginPath();
  for (let px = 0; px < W; px++) { let lo = Infinity, hi = -Infinity;
    for (let b = Math.floor(px / W * 720); b < 720 && b < (px + 1) / W * 720; b++) { lo = Math.min(lo, E[2 * b]); hi = Math.max(hi, E[2 * b + 1]); }
    if (lo <= hi) { c.moveTo(px + .5, H / 2 - hi / y * H / 2); c.lineTo(px + .5, H / 2 - lo / y * H / 2 + 1); } }
  c.stroke(); const ax = J.envelope.aftershock.t_s / 432000 * W; c.setLineDash([4, 3]); c.strokeStyle = '#ff9b9b'; c.beginPath(); c.moveTo(ax, 0); c.lineTo(ax, H); c.stroke();
  $('nm-ye').innerHTML = [[y, 0], [0, 50], [-y, 100]].map(([v, p]) => `<span style="top:${p}%">${fx(v, 0)} nm/s²</span>`).join('');
  [c, W, H] = canvas('nm-spec'); const k1 = K1(), k2 = K2(), X = m => (m - LO) / (HI - LO) * W;
  let mx = 0, mn = Infinity; for (let k = k1; k <= k2; k++) for (const a of [S.A.ev[k], S.A.bg[k]]) { mx = Math.max(mx, a); mn = Math.min(mn, a); }
  const top = S.log ? Math.log10(mx) + .1 : mx * 1.08, bot = S.log ? Math.log10(mn) - .1 : 0, Y = a => H - ((S.log ? Math.log10(a) : a) - bot) / (top - bot) * H;
  for (const b of J.bands) { c.fillStyle = b.pass ? 'rgba(110,210,160,.22)' : 'rgba(160,165,175,.14)'; c.fillRect(X(b.lo_mHz), 0, X(b.hi_mHz) - X(b.lo_mHz), H); }
  c.lineWidth = 1; c.strokeStyle = 'rgba(230,200,120,.6)';
  for (const b of J.bands) { c.setLineDash([]); c.beginPath(); c.moveTo(X(b.rem1d_mHz), 0); c.lineTo(X(b.rem1d_mHz), H); c.stroke(); }
  c.setLineDash([2, 3]); for (const r of J.ref_only) { c.beginPath(); c.moveTo(X(r[1]), 0); c.lineTo(X(r[1]), H); c.stroke(); } c.setLineDash([]);
  for (const [a, col] of [[S.A.bg, '#5f88b8'], [S.A.ev, '#f2f5f8']]) { c.strokeStyle = col; c.beginPath();
    for (let k = k1; k <= k2; k++) { const p = X(mhz(k)), q = Y(a[k]); k === k1 ? c.moveTo(p, q) : c.lineTo(p, q); } c.stroke(); }
  const yl = S.log ? [10 ** top, 10 ** ((top + bot) / 2), 10 ** bot] : [top, top / 2, 0];
  $('nm-ys').innerHTML = yl.map((v, i) => `<span style="top:${i * 50}%">${v === 0 ? 0 : v < 0.1 ? v.toPrecision(2) : v.toFixed(2)} nm/s²</span>`).join('');
  pick(S.sel);
}
function pick(k) {
  S.sel = Math.min(K2(), Math.max(K1(), k)); const m = mhz(S.sel), b = S.J.bands.find(x => m >= x.lo_mHz && m <= x.hi_mHz);
  $('nm-read').textContent = `${m.toFixed(4)} mHz (period ${per(m).toFixed(2)} min): after the earthquake ${S.A.ev[S.sel].toPrecision(3)} nm/s², a week before ${S.A.bg[S.sel].toPrecision(3)} nm/s²`
    + (b ? `. Inside the ${sub(b.label)} search band: ${sub(b.result)} (peak ${b.peak_mHz.toFixed(4)} mHz).` : '. Outside the search bands.');
  $('nm-cur').style.left = `${xp(m).toFixed(3)}%`;
}

document.addEventListener('visibilitychange', () => { if (document.hidden && S.state === 'loading') close('Stopped: the page was hidden. Open it again to load.'); });
addEventListener('pagehide', () => { if (S.state === 'loading' || S.state === 'ready') close('Stopped when you left. Open it again to load.'); });
addEventListener('resize', () => { if (S.state === 'ready') draw(); });
EX('__sgSeismicModes', Object.freeze({ open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, close: () => close() }));
})();
