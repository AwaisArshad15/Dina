#!/usr/bin/env python3
"""Renders SVG scenes from the debug build to PNG. Usage: python3 tools/shot.py out.png 'JS expression returning svg string' [more exprs ...]
Each expression is evaluated with window.__dl in scope as dl. Several expressions make a contact sheet (one image per expression)."""
import sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(HERE, "..", "build", "learn-debug.html")
out, exprs = sys.argv[1], sys.argv[2:]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 880, "height": 480 * max(1, (len(exprs) + 1) // 2) // 1 if len(exprs) > 1 else 480})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    svgs = [pg.evaluate("()=>{const dl=window.__dl; return (" + e + ")}") for e in exprs]
    html = "".join('<div class="stage" style="width:420px;margin:6px;display:inline-block">' + s + "</div>" for s in svgs)
    pg.evaluate("(h)=>{document.body.innerHTML='<div style=\"background:#eef1e6;padding:6px\">'+h+'</div>'}", html)
    pg.wait_for_timeout(400)
    pg.screenshot(path=out, full_page=True)
    b.close()
for e in errs: print("error:", e)
print("wrote", out)
