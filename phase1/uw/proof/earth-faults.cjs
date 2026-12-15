// Stage 2.d — named faults in the Earth proof host, for the proof suite and the preservation census. Each edit must apply exactly once
// (else the run stops: a fault that does not apply proves nothing). The served index.html then loads the edited host without its
// integrity value (the fault changes the host's bytes); nothing else is changed.
'use strict';
const FAULTS = {
  'drawn-from-switch':  ["isDrawn ? 'drawn' : 'nothing'", "'drawn'"],                                     // state line ignores the Key's drawn list
  'stale-line':         ["mo.observe(document.body,", "void (document.body,"],                            // no repaint when a switch changes
  'invented-switch':    ["go = el('button', { type: 'button', class: 'uwe-go' }, 'Show its card');\n  go.setAttribute('aria-label', 'Show the card for ' + label);", "go = el('button', { type: 'button', class: 'uwe-go', role: 'switch', 'aria-checked': 'false' }, 'Show its card');\n  go.setAttribute('aria-label', 'Show the card for ' + label);"],
  'show-switches':      ["  if (!card) return;\n", "  if (!card) return; { const s = card.querySelector('[role=switch]'); if (s) s.click(); }\n"],   // "Show its card" presses the switch
  'show-adds-hash':     ["  card.scrollIntoView({ block: 'start' });", "  location.hash = card.id; card.scrollIntoView({ block: 'start' });"],
  'no-focus':           ["h.focus({ preventScroll: true });", "void h;"],
  'hide-caveat':        ["document.body.classList.add('uw-earth');", "document.body.classList.add('uw-earth'); for (const c of document.querySelectorAll('#card-seaice .cav, #card-firms > .cav')) c.style.display = 'none';"],
  'no-reading-line':    ["+ (st.s === 'off' && st.reading ? ' — the reading on this card stays' : '')", ""],
  'row-describedby-off':["  r.setAttribute('aria-describedby', id);", ""],
};
function apply(name, body) { const f = FAULTS[name]; if (!f) throw new Error('unknown fault ' + name); const n = body.split(f[0]).length - 1; if (n !== 1) throw new Error(`fault ${name}: edit found ${n}× (want 1)`); return body.replace(f[0], f[1]); }
// routes for a context: index.html (and /) served with the uw-earth.js integrity removed; uw-earth.js served with the fault applied
async function route(ctx, base, name, root) { const fs = require('fs'), path = require('path');
  const host = apply(name, fs.readFileSync(path.join(root, 'uw-earth.js'), 'utf8'));
  const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8'); const m = idx.match(/(s\.src='uw-earth\.js\?v=\d+';)s\.integrity='[^']*';/); if (!m) throw new Error('gate integrity not found');
  const page = idx.replace(m[0], m[1]);
  await ctx.route(u => { const p = new URL(u.href).pathname; return p === '/' || p === '/index.html'; }, r => r.fulfill({ status: 200, contentType: 'text/html', body: page }));
  await ctx.route(/\/uw-earth\.js(\?|$)/, r => r.fulfill({ status: 200, contentType: 'text/javascript', body: host })); }
module.exports = { FAULTS, apply, route };
