"""Stage 2.b — serve the tree with the Moon proof layout FORCED ON, so the existing Moon suites (which open moon.html without
?uw=proof) run against the regrouped layout unchanged. Only moon.html's proof-gate condition is rewritten in the response; every
other byte is served as committed. Usage: python3 forced-proof-server.py PORT   (from the repo root)"""
import http.server, sys, functools, os
GATE = "if(!/(^|&)uw=proof(&|$)/.test(location.search.slice(1)))return;"
class H(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        if self.path.split('?')[0] in ('/moon.html',):
            p = self.translate_path('/moon.html'); b = open(p, 'rb').read().decode('utf-8')
            assert b.count(GATE) == 1, 'proof gate not found exactly once'
            b = b.replace(GATE, 'if(false)return;').encode('utf-8')
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers()
            import io; return io.BytesIO(b)
        return super().send_head()
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1])), functools.partial(H, directory=os.getcwd())).serve_forever()
