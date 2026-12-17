/* Helpers for the SIGNALS tiles release's frozen-file gate successors (see make_deltas.py and reviewed-deltas.json).
 * reviewedOnly(file, releasedText, currentText): true when the current file is exactly its released file plus only the
 * reviewed tiles lifecycle delta. loaderNorm(script): an inline loader with the tiles cancel hook removed and its pinned
 * ?v= and SRI replaced by placeholders (the pins themselves are checked separately, against the module's own bytes). */
'use strict';
const D = require('./reviewed-deltas.json');
function rebuilt(file, text) {
  const pairs = D.files[file]; if (!pairs) return null;
  for (const [o, n] of pairs) { if (text.split(o).length !== 2) return null; text = text.replace(o, () => n); }
  return text;
}
const reviewedOnly = (file, releasedText, currentText) => { const r = rebuilt(file, String(releasedText)); return r !== null && r === String(currentText); };
const loaderNorm = s => String(s).replace(/\(window\.__sgLoaders=window\.__sgLoaders\|\|\{\}\)\.[a-z0-9]+=Object\.freeze\(\{[^\n]*\}\);\n/g, '')
  .replace(/\?v=\d+/g, '?v=K').replace(/sha384-[A-Za-z0-9+/=]+/g, 'SRI');
const loaderOf = (html, id) => { const h = String(html), i = h.indexOf(`<script>(()=>{const b=document.getElementById('${id}')`); if (i < 0) return null; return h.slice(i, h.indexOf('</script>', i)); };
const BASE = D.base;
module.exports = { reviewedOnly, rebuilt, loaderNorm, loaderOf, BASE };
