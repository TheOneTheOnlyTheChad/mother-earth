/* Mother Earth · Signals §11 human-made radio: how a 1090 MHz aircraft message is sent, received and checked (branch preview; loaded on Open, SRI-pinned).
 * Reference only (assessment rev 3, GPT recheck PASS; Chad's D1-D10, 6 Dec 2026): six illustrative SVG diagrams drawn from constants; no fetches,
 * no receiver data, no example message. Values from cited sources: Sun, The 1090 Megahertz Riddle, 2nd ed. 2021 (ch. 1, 3, 10, 11);
 * readsb v3.16.17 (094720939c01) defaults; National Radio Frequency Plan 2026 (Government Gazette 55046). Lifecycle: one 15 s deadline
 * from Open, rechecked before reveal; all six built off-page and inserted together; one generation per Open; leaving retires it. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const DEADLINE_MS = 15000, NS = 'http://www.w3.org/2000/svg';
const PRE = [0, 1, 3.5, 4.5], PW = 0.5;                  // preamble pulse starts and width, µs (Sun ch. 1: chips 1010000101000000)
const DF17 = [1, 0, 0, 0, 1];                            // the five DF bits of a DF17 frame (17 = 10001), a protocol constant
const FIELDS = [['DF', 5], ['CA', 3], ['ICAO address', 24], ['ME', 56], ['PI', 24]];   // DF17 layout (Sun ch. 3)
const SPS = 2.4;                                         // readsb default samples per µs (readsb.c: sample_rate 2400000)
const BANDS = [[960, 1164, 'aeronautical'], [1164, 1215, 'radionavigation incl. satellite']];
const MARKS = [[1030, '1030 MHz: radar asks', 'end'], [1090, '1090 MHz: replies, ADS-B', 'start']];
const CAP = 'Illustrative diagram from cited technical references; not a measurement.';
const CSS = '<style>#ra-view .ra-fig{overflow-x:auto}#ra-view .ra-svg{width:100%;min-width:600px;height:auto;display:block;font:12px var(--mono,monospace);fill:#c9d3e0}#ra-view .ra-box,#ra-view .ra-field{fill:#16202b;stroke:#7f93a8}#ra-view .ra-ok{stroke:#8fd19e}#ra-view .ra-no{stroke:#e39a8f}#ra-view .ra-pos{stroke:#9fd8ff}#ra-view .ra-pulse{fill:#9fd8ff}#ra-view .ra-tc{fill:#e7c98f}#ra-view .ra-band{fill:#1d2a38;stroke:#7f93a8}#ra-view line{stroke:#7f93a8}#ra-view .ra-ar{stroke:#c9d3e0;marker-end:url(#ra-arr)}#ra-view .ra-mark{stroke:#e7c98f;stroke-width:2}#ra-view .ra-smp{stroke:#8fd19e;stroke-dasharray:2 2}#ra-view .ra-div{stroke-dasharray:3 3}#ra-view .ra-lab,#ra-view .ra-ax{font-size:11px;fill:#9fb0c3}#ra-view .ra-bit{fill:#e7c98f}#ra-view .ra-note{margin:4px 0 0}</style><svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><marker id="ra-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#c9d3e0"/></marker></defs></svg>';
const view = $('ra-view'), status = $('ra-status'), btn = $('ra-open'), LABEL = btn.textContent;
const S = { gen: 0, state: 'idle', timer: 0 };

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const R = (x, y, w, h, c, a = '') => `<rect x="${+x.toFixed(2)}" y="${y}" width="${+w.toFixed(2)}" height="${h}" class="${c}"${a}/>`;
const T = (x, y, t, a = '') => `<text x="${+x.toFixed(2)}" y="${y}"${a}>${esc(t)}</text>`;
const Ln = (x1, y1, x2, y2, c = 'ra-ln') => `<line x1="${+x1.toFixed(2)}" y1="${y1}" x2="${+x2.toFixed(2)}" y2="${y2}" class="${c}"/>`;
function fig(n, title, src, w, h, body, note = '') {
  return `<figure class="sg-fig ra-fig" id="ra-f${n}"><figcaption class="sg-figh"><b>${esc(title)}</b> ${CAP} <span class="dim">${esc(src)}</span></figcaption>`
    + `<svg viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="ra-t${n}" class="ra-svg"><title id="ra-t${n}">${esc(title)}</title>${body}</svg>`
    + (note ? `<p class="dim ra-note">${note}</p>` : '') + `</figure>`;
}
function box(x, y, w, h, t, c = 'ra-box') { return R(x, y, w, h, c) + T(x + w / 2, y + h / 2 + 4, t, ' text-anchor="middle"'); }
function arrow(x1, y1, x2, y2, t, ty) { return Ln(x1, y1, x2, y2, 'ra-ar') + (t ? T((x1 + x2) / 2, ty, t, ' text-anchor="middle" class="ra-lab"') : ''); }

// F1: who sends what (no frequencies beyond 1030/1090; no positions)
function f1() {
  const b = box(20, 20, 150, 40, 'Ground radar') + box(285, 20, 150, 40, 'Aircraft') + box(550, 20, 150, 40, 'Any receiver')
    + box(550, 120, 150, 40, 'Decoder') + box(285, 120, 150, 40, 'GNSS position')
    + arrow(170, 32, 285, 32, '1030 MHz: asks', 16) + arrow(285, 48, 170, 48, '1090 MHz: replies', 76)
    + arrow(435, 40, 550, 40, '', 0) + T(492, 62, '1090 MHz: ADS-B,', ' text-anchor="middle" class="ra-lab"') + T(492, 76, 'sent unasked', ' text-anchor="middle" class="ra-lab"') + arrow(360, 120, 360, 60, '', 0)
    + arrow(625, 60, 625, 120, 'samples', 95) + T(360, 98, 'own navigation', ' text-anchor="middle" class="ra-lab"');
  return fig(1, 'Who sends what', 'Sun 2021 ch. 1, 11; FAA AIM 4-5-7', 720, 170, b);
}
// F2: the pulse train, to scale in µs (idealised envelope)
function f2() {
  const L = 30, sc = 40, y0 = 90, h = 50; let b = '';
  for (let t = 0; t <= 16; t++) b += Ln(L + t * sc, y0, L + t * sc, y0 + 5, 'ra-tk') + (t % 2 ? '' : T(L + t * sc, y0 + 18, `${t} µs`, ' text-anchor="middle" class="ra-ax"'));
  b += Ln(L, y0, L + 16 * sc, y0, 'ra-ax');
  for (const p of PRE) b += R(L + p * sc, y0 - h, PW * sc, h, 'ra-pulse', ` data-kind="preamble"`);
  DF17.forEach((v, i) => { const t = 8 + i + (v ? 0 : 0.5); b += R(L + t * sc, y0 - h, PW * sc, h, 'ra-pulse', ` data-kind="data" data-bit="${v}"`) + T(L + (8 + i + 0.5) * sc, y0 - h - 8, String(v), ' text-anchor="middle" class="ra-bit"'); });
  for (let t = 9; t <= 13; t++) b += Ln(L + t * sc, y0 - h - 4, L + t * sc, y0, 'ra-div');
  b += T(L + 4 * sc, 22, 'Preamble, 8 µs', ' text-anchor="middle" class="ra-lab"') + T(L + 10.5 * sc, 22, 'First 5 data bits: DF = 17', ' text-anchor="middle" class="ra-lab"');
  b += Ln(L + 8 * sc, 30, L + 8 * sc, y0, 'ra-div') + T(L + 14.5 * sc, y0 - 20, '… 112 bits in all', ' text-anchor="middle" class="ra-lab"');
  return fig(2, 'The pulse train: preamble, then one bit per microsecond', 'Sun 2021 ch. 1', 720, 120, b,
    'A pulse early in its microsecond is a 1, late is a 0. An idealised outline, not the 1090 MHz wave and not a recording. A long frame lasts 120 µs (8 + 112).');
}
// F3: one DF17 frame, widths proportional to bit counts; no values
function f3() {
  const L = 20, W = 680, k = W / 112, y = 40, h = 44; let x = L, b = '';
  for (const [n, len] of FIELDS) {
    b += R(x, y, len * k, h, 'ra-field', ` data-bits="${len}" data-name="${esc(n)}"`) + T(x + len * k / 2, y + h / 2 + 4, len >= 8 ? `${n} (${len})` : n, ' text-anchor="middle"');
    if (n === 'ME') b += R(x, y + h + 6, 5 * k, 10, 'ra-tc', ' data-bits="5"') + T(x, y + h + 30, 'type code (first 5 bits of ME)', ' class="ra-lab"');
    x += len * k;
  }
  for (const bit of [1, 6, 9, 33, 89, 112]) b += T(L + (bit - (bit === 112 ? 0 : 1)) * k, y - 8, String(bit), ' text-anchor="middle" class="ra-ax"');
  return fig(3, 'One DF17 ADS-B extended-squitter frame (112 bits)', 'Sun 2021 ch. 3', 720, 130, b,
    'Field names and lengths only; no message, address or callsign is shown. DF18 uses bits 6–8 as a control field and is not drawn here.');
}
// F4: sampling, one uniform grid across five bits (5/12 µs spacing)
function f4() {
  const L = 30, sc = 130, y0 = 100, h = 50, step = 1 / SPS; let b = '';
  DF17.forEach((v, i) => { const t = i + (v ? 0 : 0.5); b += R(L + t * sc, y0 - h, 0.5 * sc, h, 'ra-pulse', ` data-kind="data" data-bit="${v}"`); });
  b += Ln(L, y0, L + 5 * sc, y0, 'ra-ax');
  DF17.forEach((v, i) => { b += T(L + (i + 0.5) * sc, y0 - h - 18, String(v), ' text-anchor="middle" class="ra-bit"') + (i ? Ln(L + i * sc, y0 - h - 4, L + i * sc, y0, 'ra-div') : ''); });
  for (let i = 0; i <= 5; i++) b += Ln(L + i * sc, y0, L + i * sc, y0 + 6, 'ra-tk') + T(L + i * sc, y0 + 20, `${i} µs`, ' text-anchor="middle" class="ra-ax"');
  for (let j = 0; j * step <= 5 + 1e-9; j++) b += Ln(L + j * step * sc, y0 - h - 8, L + j * step * sc, y0, 'ra-smp');
  b += T(L, 16, 'Sample times (readsb default: 2.4 million samples a second, one every 5/12 µs)', ' class="ra-lab"');
  return fig(4, 'Sampling: the receiver measures the shifted-down signal at regular instants', 'readsb v3.16.17 default', 720, 130, b,
    'One regular grid: 12 sample intervals span 5 bits, so the samples do not restart at each bit. The decoder compares weighted groups of samples; this picture is simplified.');
}
// F5: the check, scoped to DF17 and readsb v3.16.17, with a conditional position branch
function f5() {
  const bx = (x, y, w, t, c) => box(x, y, w, 34, t, c);
  const b = bx(10, 10, 150, 'Preamble candidate') + arrow(160, 27, 185, 27) + bx(185, 10, 130, 'Read 112 bits') + arrow(315, 27, 340, 27)
    + bx(340, 10, 150, 'Parity check') + arrow(490, 27, 560, 27, 'passed', 20) + bx(560, 10, 150, 'Accepted', 'ra-box ra-ok')
    + arrow(415, 44, 415, 84, 'not passed', 68) + bx(320, 84, 190, 'One-bit repair attempt') + arrow(510, 101, 600, 44, 'kept', 84)
    + arrow(415, 118, 415, 150, '', 0) + T(440, 140, 'failed', ' class="ra-lab"') + bx(340, 150, 150, 'Discarded', 'ra-box ra-no')
    + arrow(635, 44, 635, 150) + bx(560, 150, 150, 'Type code?') + arrow(635, 184, 635, 222) + bx(500, 222, 210, 'Position decoding', 'ra-box ra-pos')
    + T(410, 274, 'Position messages only: needs a pair of', ' class="ra-lab"') + T(410, 288, 'messages or a reference, then checks', ' class="ra-lab"')
    + T(10, 226, 'Identification, velocity and', ' class="ra-lab"') + T(10, 240, 'status messages: no position', ' class="ra-lab"') + arrow(560, 178, 230, 222, '', 0);
  return fig(5, 'Checking an ADS-B (DF17) frame: a simplified explanation of the readsb decoder', 'Sun 2021 ch. 10, 11; readsb v3.16.17', 720, 300, b,
    '“Parity check passed” (the CRC check) does not prove the bits are unchanged, and it is not the decoder’s only check. A repair that changes the aircraft address is kept only if that address is already known. Other Mode S replies overlay their parity with the address, so they are not checked this way.');
}
// F6: the band, broad allocations only, 1030/1090 marked
function f6() {
  const lo = 950, hi = 1225, L = 30, W = 660, xf = f => L + (f - lo) / (hi - lo) * W, y = 50, h = 40; let b = '';
  for (const [a, z, t] of BANDS) b += R(xf(a), y, xf(z) - xf(a), h, 'ra-band', ` data-lo="${a}" data-hi="${z}"`) + T((xf(a) + xf(z)) / 2, y + h + 18, `${a}–${z} MHz`, ' text-anchor="middle" class="ra-ax"') + T((xf(a) + xf(z)) / 2, y + h + 34, t, ' text-anchor="middle" class="ra-lab"');
  for (const [f, t, a] of MARKS) b += Ln(xf(f), y - 22, xf(f), y + h, 'ra-mark') + T(xf(f) + (a === 'end' ? -4 : 4), y - 26, t, ` text-anchor="${a}" class="ra-lab"`);
  return fig(6, 'Where 1030 and 1090 MHz sit in South Africa’s radio frequency plan (allocation, reference)', 'National Radio Frequency Plan 2026, Government Gazette 55046', 720, 135, b,
    'An allocation is not a measured signal and not permission to transmit. The plan’s table and its footnote 5.328AA give different upper limits (1093.3 and 1092.3 MHz) for satellite reception of ADS-B, so no narrower band is drawn.');
}

// ---------- lifecycle
function retire() { S.gen++; clearTimeout(S.timer); }
function clearView() { view.hidden = true; view.inert = false; view.style.visibility = ''; view.textContent = ''; }
function fail(gen, why) {
  if (gen !== S.gen) return;
  retire(); clearView(); S.state = 'failed';
  status.textContent = `Couldn’t show the diagrams (${why}). The text and tables stay available.`;
  btn.hidden = false; btn.disabled = false; btn.textContent = 'Try again';
}
async function open(t0) {
  if (S.state === 'ready' || S.state === 'building') return;   // one set only; a repeated Open never inserts a second
  retire(); clearView();
  const gen = S.gen; S.state = 'building'; btn.disabled = true; status.textContent = 'Drawing…';
  const LATE = 'it took longer than 15 seconds', left = () => DEADLINE_MS - (performance.now() - t0);
  S.timer = setTimeout(() => fail(gen, LATE), Math.max(0, left()));
  const alive = () => gen === S.gen && S.state === 'building';
  try {
    const html = CSS + f1() + f2() + f3() + f4() + f5() + f6();
    const tpl = document.createElement('template'); tpl.innerHTML = html;
    if (tpl.content.querySelectorAll('figure.ra-fig > svg').length !== 6) throw new Error('the diagrams could not be built');
    await new Promise(r => requestAnimationFrame(() => r()));
    if (!alive()) return;
    if (left() < 0) throw new Error(LATE);
    view.appendChild(tpl.content); clearTimeout(S.timer); S.state = 'ready';   // commit: all six at once
    view.hidden = false; btn.hidden = true;
    status.textContent = 'Shown: six illustrative diagrams. No measurements.';
  } catch (e) {
    if (!alive()) return;
    fail(gen, e.message || 'the diagrams could not be built');
  }
}
// tiles host (D-2): the same release, with the host's message; pagehide unchanged
const rel = m => {
  if (S.state === 'idle') return;
  retire(); clearView(); S.state = 'idle';
  btn.hidden = false; btn.disabled = false; btn.textContent = LABEL;
  status.textContent = m || 'Cleared when you left the page; open it again to show the diagrams.';
};
addEventListener('pagehide', () => rel());

window.__sgRadio = Object.freeze({ get state() { return S.state; }, open: t0 => { open(typeof t0 === 'number' ? t0 : performance.now()); }, pause: () => { if (S.state === 'loading' || S.state === 'building') rel('Stopped when you left this subject. Nothing was loaded; open it again to load.'); }, resume() {}, release: m => rel(m) });
})();
