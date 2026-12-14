"""Renders catalogue artwork to public/products/*.webp. Usage: python3 scripts/render.py [name ...]"""
import base64, functools, http.server, pathlib, sys, threading
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    pg = b.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(f"http://127.0.0.1:{srv.server_port}/scripts/render.html")
    try: pg.wait_for_function("window.ready", timeout=30000)
    except Exception: sys.exit("\n".join(errs))
    names = sys.argv[1:] or pg.evaluate("import('/scripts/scenes.js').then(m=>Object.keys(m.SCENES))")
    for n in names:
        url = pg.evaluate("n=>window.renderScene(n)", n)
        (ROOT / "public/products" / f"{n}.webp").write_bytes(base64.b64decode(url.split(",")[1]))
    print(len(names), "rendered", errs)
    b.close()
