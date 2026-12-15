# Fixture server for the expected-mode self-test: moon.html?good loads a working host, ?bad a host that 404s, ?broken a host file that answers 200 but sets no global, ?slow a host that answers
# after 3 s (so the page cannot reach load quickly), ?plain no host at all.
import http.server, sys, time, urllib.parse
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        if u.path == '/moon.html':
            src = {'good': '/uw-moon.js', 'bad': '/uw-moon.js?missing', 'slow': '/uw-moon.js?slow', 'plain': None, 'broken': '/uw-moon.js?broken'}[u.query]
            body = '<!doctype html><title>t</title><p>x' + (f'<script>(function(){{var s=document.createElement("script");s.src="{src}";document.body.appendChild(s);}})()</script>' if src else '')
            self.send_response(200); self.send_header('content-type', 'text/html'); self.end_headers(); self.wfile.write(body.encode()); return
        if u.path == '/uw-moon.js':
            if u.query == 'missing': self.send_response(404); self.end_headers(); return
            if u.query == 'slow': time.sleep(3)
            if u.query == 'broken':
                self.send_response(200); self.send_header('content-type', 'text/javascript'); self.end_headers(); self.wfile.write(b'void 0;'); return
            self.send_response(200); self.send_header('content-type', 'text/javascript'); self.end_headers(); self.wfile.write(b'window.__uwMoon={ok:1};'); return
        self.send_response(404); self.end_headers()
class S(http.server.ThreadingHTTPServer):
    def handle_error(self, request, client_address): pass   # a page closed mid-answer (the quick-close controls) is expected
S(('127.0.0.1', int(sys.argv[1])), H).serve_forever()
