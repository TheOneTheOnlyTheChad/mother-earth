#!/usr/bin/env python3
"""SIGNALS section 9 ionosphere: build tooling for a feature whose image and image-specific content are pending the
providers' permission (assessment rev 2.1, D1-D11; Chad's bounded preview go, 6 Dec 2026).

The public repository holds only generic code: this script, phase1/signals/iono/ (module source, section and loader
skeletons) and a synthetic test fixture. The real payload (image, alt text, overlay marks, texts, values, credit) is a
private directory (on the Mac: _source-data/signals-ionosphere/pending-payload/) and goes only into ENABLED exports,
which are never committed or deployed until activation is approved.

  make-image   --png A1.png --out DIR            lossless WebP, pixel-identical to the PNG (checked), plus its pins
  enable       --tree EXPORT --payload DIR --out OUT --key KEY
                                                 copy EXPORT to OUT and add the feature (section, loader, catalogue
                                                 state, Sources entry, module with injected data, image asset)
  check-disabled --tree EXPORT [--forbid-sha HEX ...]
                                                 prove the feature and its payload are absent from EXPORT
Exit 0 on success; any failed check exits 1 with the reason.
"""
import argparse, base64, hashlib, html, json, os, re, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
IONO = os.path.join(HERE, 'iono')
SRC_JS = os.path.join(IONO, 'signals-iono.src.js')
ASSET_DIR = 'assets/signals/ionosphere'
MODULE = 'signals-iono.js'
CONTENT_KEYS = ['schema', 'image', 'alt', 'marks', 'intro_html', 'describe_html', 'table_caption', 'rows', 'about_items',
                'credit_html', 'sources_html', 'catalogue_state']
KINDS = {'obs', 'der'}
VALUE_KINDS = {'scaled from observed traces', 'read from observed traces', 'predicted', 'derived', 'model', 'confidence code'}


def die(msg):
    print('FAIL: ' + msg); sys.exit(1)


def sha256(b):
    return hashlib.sha256(b).hexdigest()


def once(s, a, b, what):
    n = s.count(a)
    if n != 1: die(f'{what}: anchor found {n} times (need exactly 1): {a[:70]!r}')
    return s.replace(a, b)


def make_image(a):
    from PIL import Image
    import io
    png = open(a.png, 'rb').read()
    im = Image.open(io.BytesIO(png)).convert('RGB')
    w = io.BytesIO(); im.save(w, 'WEBP', lossless=True, method=6); webp = w.getvalue()
    back = Image.open(io.BytesIO(webp)).convert('RGB')
    if back.size != im.size or back.tobytes() != im.tobytes(): die('WebP is not pixel-identical to the PNG')
    os.makedirs(a.out, exist_ok=True)
    name = os.path.splitext(os.path.basename(a.png))[0] + '.webp'
    open(os.path.join(a.out, name), 'wb').write(webp)
    print(json.dumps({'png': [os.path.basename(a.png), len(png), sha256(png)], 'webp': [name, len(webp), sha256(webp)],
                      'size': list(im.size), 'pixel_identical': True}))


def load_content(payload):
    c = json.load(open(os.path.join(payload, 'content.json'), encoding='utf-8'))
    if list(c.keys()) != CONTENT_KEYS: die('content.json keys ' + str(list(c.keys())))
    if c['schema'] != 'me-signals-iono-1': die('content.json schema')
    f, n, h, mime, w, hh = c['image']
    raw = open(os.path.join(payload, f), 'rb').read()
    if len(raw) != n or sha256(raw) != h: die('payload image does not match content.json pins')
    if mime not in ('image/webp', 'image/png'): die('image mime')
    for m in c['marks']:
        if len(m) != 5 or m[3] not in KINDS or not (0 <= m[1] <= w and 0 <= m[2] <= hh) or not m[4]: die('mark ' + str(m))
    if [m[0] for m in c['marks']] != list(range(1, len(c['marks']) + 1)): die('marks must be numbered 1..n')
    for r in c['rows']:
        if len(r) != 3 or r[2] not in VALUE_KINDS: die('row ' + str(r))
    return c, raw


def enable(a):
    c, raw = load_content(a.payload)
    if os.path.exists(a.out): die('--out exists: ' + a.out)
    shutil.copytree(a.tree, a.out, ignore=shutil.ignore_patterns('.git'))
    # module with injected data; SRI pinned in the loader
    src = open(SRC_JS, encoding='utf-8').read()
    data = {'img': c['image'], 'marks': [m[:4] for m in c['marks']]}   # label texts and alt text are static in the page
    js = once(src, '/* BEGIN BUILDER DATA */\nconst P = null;\n/* END BUILDER DATA */',
              '/* BEGIN BUILDER DATA */\nconst P = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n/* END BUILDER DATA */', 'module data')
    head = js.index('(() => {')   # ship a one-line header; the full notes stay in the source
    js = '/* Mother Earth · Signals §9 ionosphere: one ionogram with separate labels (built by phase1/signals/build_iono.py). */\n' + js[head:]
    jsb = js.encode('utf-8')
    open(os.path.join(a.out, MODULE), 'wb').write(jsb)
    sri = 'sha384-' + base64.b64encode(hashlib.sha384(jsb).digest()).decode()
    os.makedirs(os.path.join(a.out, ASSET_DIR))
    open(os.path.join(a.out, ASSET_DIR, c['image'][0]), 'wb').write(raw)
    open_kb = round((c['image'][1] + len(jsb)) / 1000)
    # section
    sec = open(os.path.join(IONO, 'section.tpl.html'), encoding='utf-8').read()
    rows = '\n'.join(f'          <tr><th scope="row">{html.escape(p)}</th><td>{html.escape(v)}</td><td>{html.escape(k)}</td></tr>' for p, v, k in c['rows'])
    about = '\n'.join(f'        <li>{x}</li>' for x in c['about_items'])
    KIND = {'obs': 'observed echoes', 'der': 'drawn by ARTIST (derived)'}
    key = '\n'.join(f'      <li value="{n}"><b>{KIND[k]}:</b> {html.escape(t)}</li>' for n, x, y, k, t in c['marks'])
    for k, v in (('{{INTRO}}', c['intro_html']), ('{{DESCRIBE}}', c['describe_html']), ('{{TABLE_CAPTION}}', html.escape(c['table_caption'])),
                 ('{{ROWS}}', rows), ('{{ABOUT}}', about), ('{{CREDIT}}', c['credit_html']),
                 ('{{OPEN_SIZE}}', f'two files, about {open_kb} KB'), ('{{KEY}}', key), ('{{ALT}}', html.escape(c['alt'], quote=True))):
        sec = once(sec, k, v, 'section ' + k)
    loader = open(os.path.join(IONO, 'loader.tpl.html'), encoding='utf-8').read()
    loader = once(once(loader, '{{KEY}}', a.key, 'loader key'), '{{SRI}}', sri, 'loader sri')
    p = os.path.join(a.out, 'signals.html'); s = open(p, encoding='utf-8').read()
    s = once(s, '  <section id="solar" class="sg-obs"', sec + '  <section id="solar" class="sg-obs"', 'signals.html section')
    i = s.index("<script>(()=>{const b=document.getElementById('sm-open')"); j = s.index('</script>', i) + len('</script>\n')
    s = s[:j] + loader + s[j:]
    s = once(s, 'available: magnetic field, historical record (one station); ionosphere not yet assessed',
             'available: magnetic field, historical record (one station); ' + c['catalogue_state'], 'catalogue state')
    s = once(s, '<li><b>The ionosphere</b> is a separate part of this section, not yet assessed.</li>',
             '<li><b>The ionosphere</b> is a separate part of this section: <a href="#ionosphere">one ionogram, below</a>.</li>', 'magnetic about item')
    open(p, 'w', encoding='utf-8').write(s)
    p = os.path.join(a.out, 'sources.html'); s = open(p, encoding='utf-8').read()
    s = once(s, '  <h2 id="signals-gw">', c['sources_html'].rstrip('\n') + '\n\n  <h2 id="signals-gw">', 'sources entry')
    s = once(s, '(the ionosphere part is not yet assessed)', '(the ionosphere part is described in its own entry below)', 'sources magnetic note')
    open(p, 'w', encoding='utf-8').write(s)
    print(json.dumps({'module': [MODULE, len(jsb), sha256(jsb)], 'sri': sri, 'key': a.key, 'image': c['image'][:3],
                      'first_open_bytes': c['image'][1] + len(jsb), 'out': a.out}))


TEXT_EXT = ('.html', '.js', '.css', '.json', '.md', '.txt', '.py', '.mjs', '.cjs', '.csv', '.svg', '.xml', '.yml', '.yaml')
SERVED_UI = ('signals.html', 'index.html', 'sources.html')


def check_disabled(a):
    t = a.tree; problems = []
    if os.path.exists(os.path.join(t, MODULE)): problems.append('root module present: ' + MODULE)
    if os.path.exists(os.path.join(t, ASSET_DIR)): problems.append('asset directory present: ' + ASSET_DIR)
    forbid = set(a.forbid_sha or []); hits = []; n = 0
    for dp, dns, fns in os.walk(t):
        dns[:] = [d for d in dns if d != '.git']
        for fn in fns:
            fp = os.path.join(dp, fn); rel = os.path.relpath(fp, t); n += 1
            b = open(fp, 'rb').read()
            if sha256(b) in forbid: hits.append(rel)
            if fn.lower().endswith('.webp') and 'iono' in rel.lower() and not rel.startswith('phase1/fixtures/signals-iono-synthetic/'): hits.append(rel)
            if fn == 'content.json' and b'me-signals-iono-1' in b and 'fixtures/signals-iono-synthetic' not in rel: hits.append(rel)
    if hits: problems.append('pending payload bytes found: ' + ', '.join(hits))
    for f in SERVED_UI:
        p = os.path.join(t, f)
        if not os.path.exists(p): continue
        s = open(p, encoding='utf-8').read()
        for pat in ('id="ionosphere"', 'io-open', 'signals-iono', 'assets/signals/ionosphere', '#ionosphere', 'signals-ionosphere',
                    'lgdc.uml.edu', 'giro.uml.edu', 'ionogram', 'GR13L'):
            if pat.lower() in s.lower(): problems.append(f'{f} contains {pat!r}')
    for fn in os.listdir(t):
        if fn.endswith(('.html', '.js', '.css')):
            s = open(os.path.join(t, fn), encoding='utf-8', errors='replace').read().lower()
            for pat in ('lgdc.uml.edu', 'giro.uml.edu', 'ionoimage', 'signals-iono'):
                if pat in s: problems.append(f'served root file {fn} contains {pat!r}')
    if 'ionosphere not yet assessed' not in open(os.path.join(t, 'signals.html'), encoding='utf-8').read():
        problems.append('catalogue entry 9 no longer says the ionosphere is not yet assessed')
    if problems: die('; '.join(problems))
    print(json.dumps({'disabled': True, 'files_scanned': n, 'forbidden_sha256': len(forbid)}))


ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest='cmd', required=True)
x = sp.add_parser('make-image'); x.add_argument('--png', required=True); x.add_argument('--out', required=True)
x = sp.add_parser('enable'); x.add_argument('--tree', required=True); x.add_argument('--payload', required=True)
x.add_argument('--out', required=True); x.add_argument('--key', required=True)
x = sp.add_parser('check-disabled'); x.add_argument('--tree', required=True); x.add_argument('--forbid-sha', nargs='*')
a = ap.parse_args()
{'make-image': make_image, 'enable': enable, 'check-disabled': check_disabled}[a.cmd](a)
