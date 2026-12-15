# Fixture server for the expected-mode self-test. Pages: /moon.html, and the Earth page on BOTH routes, / and /index.html (rev 3).
# Query: ?good a working host, ?bad a host that 404s, ?broken a host file that answers 200 but sets no global, ?slow a host that
# answers after 3 s (so the page cannot reach load quickly), ?plain no host at all, ?wronghost (Earth only) loads the MOON host,
# ?gated the real proof gate (closed unless ?uw=proof or the gate is forced), which then loads the page's own host.
import http.server, sys, time, urllib.parse
GATE = "if(!/(^|&)uw=proof(&|$)/.test(location.search.slice(1)))return;"
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        u = urllib.parse.urlparse(self.path); q = u.query.split('&')[0]
        kind = 'moon' if u.path == '/moon.html' else 'earth' if u.path in ('/', '/index.html') else None
        if kind:
            own = '/uw-%s.js' % kind
            if q == 'gated':
                body = '<!doctype html><title>t</title><p>x<script>(()=>{' + GATE + 'const s=document.createElement("script");s.src="' + own + '";document.body.appendChild(s)})();</script>'
            else:
                src = {'good': own, 'bad': own + '?missing', 'slow': own + '?slow', 'plain': None, 'broken': own + '?broken', 'wronghost': '/uw-moon.js'}[q]
                body = '<!doctype html><title>t</title><p>x' + (f'<script>(function(){{var s=document.createElement("script");s.src="{src}";document.body.appendChild(s);}})()</script>' if src else '')
            self.send_response(200); self.send_header('content-type', 'text/html'); self.end_headers(); self.wfile.write(body.encode()); return
        if u.path in ('/uw-moon.js', '/uw-earth.js'):
            g = '__uwMoon' if 'moon' in u.path else '__uwEarth'
            if u.query == 'missing': self.send_response(404); self.end_headers(); return
            if u.query == 'slow': time.sleep(3)
            if u.query == 'broken':
                self.send_response(200); self.send_header('content-type', 'text/javascript'); self.end_headers(); self.wfile.write(b'void 0;'); return
            self.send_response(200); self.send_header('content-type', 'text/javascript'); self.end_headers(); self.wfile.write(('window.%s={ok:1};' % g).encode()); return
        self.send_response(404); self.end_headers()
class S(http.server.ThreadingHTTPServer):
    def handle_error(self, request, client_address): pass   # a page closed mid-answer (the quick-close controls) is expected
S(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
