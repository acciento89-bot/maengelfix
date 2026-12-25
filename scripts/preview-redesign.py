#!/usr/bin/env python3
"""Read-only local preview of a Vite build. Never reaches production or a DB."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import json
DIST=Path(__file__).resolve().parents[1]/'client'/'dist'
if not (DIST/'index.html').is_file(): raise SystemExit('Run npm run build in client first.')
class Preview(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(DIST),**kwargs)
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()
    def json_result(self,code,body):
        payload=json.dumps(body).encode(); self.send_response(code)
        self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Content-Length',str(len(payload)));self.end_headers();
        if self.command!='HEAD':self.wfile.write(payload)
    def do_GET(self):
        route=urlsplit(self.path).path
        if route=='/api/me':return self.json_result(200,{'user':None})
        if route.startswith('/api/'):return self.json_result(503,{'error':'Lokale Designvorschau – kein Backend verbunden.'})
        if not Path(self.translate_path(route)).is_file() and '.' not in route.rsplit('/',1)[-1]: self.path='/index.html'
        return super().do_GET()
    def do_HEAD(self): return self.do_GET() if urlsplit(self.path).path.startswith('/api/') else super().do_HEAD()
    def do_POST(self): return self.json_result(405,{'error':'Lokale Designvorschau – keine Änderungen möglich.'})
    do_PUT=do_PATCH=do_DELETE=do_POST
print('maengelfix local preview: http://127.0.0.1:3110 — no backend, no production',flush=True)
ThreadingHTTPServer(('127.0.0.1',3110),Preview).serve_forever()
