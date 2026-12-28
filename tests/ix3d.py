"""Real-browser WebGL test of the 3D lesson pictures (ix3d beats).
For every 3D beat: the picture renders (not blank), every stage looks different from the previous one, Next unlocks after every stage
is seen, dragging turns the view, and the beat also works with reduced motion. Needs Chrome with software WebGL (SwiftShader)."""
import sys, os, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
HERE = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(HERE, "..", "build", "learn-debug.html")
ARGS = ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
errs, fails, tested = [], [], []

def diff(a, b):
    d = ImageChops.difference(a.convert("RGB"), b.convert("RGB")).convert("L")
    return sum(1 for p in d.getdata() if p > 24)

def lit(a):
    return sum(1 for p in a.convert("L").getdata() if p > 60)

def run(reduced):
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=ARGS)
        ctx = b.new_context(viewport={"width": 1100, "height": 900}, reduced_motion="reduce" if reduced else "no-preference")
        pg = ctx.new_page()
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto(URL)
        jobs = pg.evaluate("""()=>{const o=[];window.__dl.TOPICS.forEach(t=>t.levels.forEach((l,li)=>l.lesson.forEach((b,bi)=>{if(b.ix3d)o.push([t.id,li+1,bi])})));return o}""")
        for tid, lvl, bi in jobs:
            pg.evaluate("(a)=>{const S=window.__dl.S();S.topics[a[0]]={lvl:a[1],verify:null};S.resume={};window.__dl.play(a[0]);}", [tid, lvl])
            for _ in range(bi):
                pg.wait_for_timeout(60)
                for pin in pg.query_selector_all(".pin"): pin.click(force=True)
                o = pg.query_selector("#pred .opt")
                if o: o.click()
                pg.evaluate("()=>{const s=document.querySelector('.stage');if(s&&s.__ixAuto)s.__ixAuto();}")
                for _ in range(10):
                    cs = pg.query_selector_all(".bt-card")
                    if not cs: break
                    cs.sort(key=lambda c: int(c.get_attribute("data-ord"))); cs[0].click()
                ok = pg.query_selector(".bt-opt[data-ok]")
                if ok and not ok.is_disabled(): ok.click()
                pg.click("#nx", timeout=3000)
            pg.wait_for_timeout(500)
            tag = "%s L%d beat %d%s" % (tid, lvl, bi + 1, " (reduced motion)" if reduced else "")
            tested.append(tag)
            if not pg.evaluate("()=>{const s=document.querySelector('.stage');return !!(s&&s.__ix3d&&s.__ix3d.ok())}"):
                fails.append(tag + ": no WebGL picture"); continue
            if not pg.query_selector("#nx").is_disabled(): fails.append(tag + ": Next not locked at start")
            cv = pg.query_selector(".ix3-cv")
            prev = None
            for t in pg.query_selector_all(".ix-tick"):
                t.click(); pg.wait_for_timeout(1500)
                im = Image.open(io.BytesIO(cv.screenshot()))
                if lit(im) < 400: fails.append(tag + ": picture looks blank at stage " + t.inner_text())
                if prev is not None and diff(prev, im) < 150: fails.append(tag + ": stage " + t.inner_text() + " looks the same as the one before")
                prev = im
            if pg.query_selector("#nx").is_disabled(): fails.append(tag + ": Next still locked after visiting every stage")
            before = Image.open(io.BytesIO(cv.screenshot()))
            bb = cv.bounding_box()
            pg.mouse.move(bb["x"] + bb["width"] * 0.5, bb["y"] + bb["height"] * 0.5)
            pg.mouse.down(); pg.mouse.move(bb["x"] + bb["width"] * 0.7, bb["y"] + bb["height"] * 0.55, steps=6); pg.mouse.up()
            pg.wait_for_timeout(400)
            after = Image.open(io.BytesIO(cv.screenshot()))
            if diff(before, after) < 150: fails.append(tag + ": dragging does not turn the picture")
        b.close()

run(False)
run(True)
print("ix3d test:", len(tested), "beats,", len(fails), "fail,", len(errs), "errors")
for f in fails: print("  FAIL", f)
for e in errs[:5]: print("  error", e)
sys.exit(1 if (fails or errs) else 0)
