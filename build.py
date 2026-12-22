#!/usr/bin/env python3
"""Builds build/learn.html from src/. Edit files in src/, never build/."""
import base64
import glob
import os
import sys

FAMILIES = {"PatrickHand": "Patrick Hand", "Nunito": "Nunito"}

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, "src")
OUT = os.path.join(ROOT, "build")


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def font_css():
    out = []
    for path in sorted(glob.glob(os.path.join(SRC, "fonts", "*.woff2"))):
        name, weight = os.path.basename(path)[:-6].split("_")
        with open(path, "rb") as f:
            data = base64.b64encode(f.read()).decode("ascii")
        out.append('@font-face{font-family:"%s";font-weight:%s;font-style:normal;font-display:block;src:url(data:font/woff2;base64,%s) format("woff2")}'
                   % (FAMILIES[name], weight, data))
    return "\n".join(out)


def build(debug=False):
    head = read(os.path.join(SRC, "head.html"))
    body = read(os.path.join(SRC, "body.html"))
    tail = read(os.path.join(SRC, "tail.html"))
    css = font_css() + "\n" + "\n".join(read(p) for p in sorted(glob.glob(os.path.join(SRC, "css", "*.css"))))
    js_files = sorted(glob.glob(os.path.join(SRC, "js", "[0-9a-z]*.js")))
    if not debug:
        js_files = [p for p in js_files if not p.endswith("_debug.js")]
    js_files = sorted(glob.glob(os.path.join(SRC, "vendor", "*.js"))) + js_files
    js = "\n".join("/* " + os.path.basename(p) + " */\n" + read(p) for p in js_files)
    html = head.replace("/*CSS*/", css) + body + tail.replace("/*JS*/", js)
    os.makedirs(OUT, exist_ok=True)
    name = "learn-debug.html" if debug else "learn.html"
    out_path = os.path.join(OUT, name)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote %s (%d KB, %d js files)" % (out_path, len(html) // 1024, len(js_files)))
    return out_path


if __name__ == "__main__":
    build(debug="--debug" in sys.argv)
