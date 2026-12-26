"""Real-browser test of the interaction beats (slide, cut, dig, build, read, route): Next stays locked until the job is done."""
import sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(HERE, "..", "build", "learn-debug.html")
errs, fails, tested = [], [], []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1180, "height": 820})
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    # every lesson beat that has an ix config: play to it, check lock, do the job like a child, check unlock
    jobs = pg.evaluate("""()=>{const o=[];window.__dl.TOPICS.forEach(t=>t.levels.forEach((l,li)=>l.lesson.forEach((b,bi)=>{if(b.ix||b.ixKind)o.push([t.id,li+1,bi,b.ixKind||'slide'])})));return o}""")
    for tid, lvl, bi, kind in jobs:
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
        pg.wait_for_timeout(100)
        tag = "%s L%d beat %d" % (tid, lvl, bi + 1)
        tested.append(tag)
        if not pg.query_selector("#nx").is_disabled(): fails.append(tag + ": Next not locked at start")
        if kind == "cut":
            for t in pg.query_selector_all(".ix-peel"): t.click(); pg.wait_for_timeout(30)
        elif kind == "dig":
            for c in pg.query_selector_all(".dig-c"): c.click(force=True)
        elif kind == "build":
            for _ in range(20):
                ts = pg.query_selector_all(".ix-tile")
                if not ts: break
                # the right tile is the one whose click does not shake: try each until the pool shrinks
                n0 = len(ts)
                for t in ts:
                    t.click(); pg.wait_for_timeout(30)
                    if len(pg.query_selector_all(".ix-tile")) < n0: break
        elif kind == "light":
            bb = pg.query_selector(".lt-pic").bounding_box()
            for yy in range(8):
                for xx in range(14):
                    pg.mouse.move(bb["x"] + bb["width"] * (xx + 0.5) / 14, bb["y"] + bb["height"] * (yy + 0.5) / 8)
        elif kind == "read":
            for g in pg.query_selector_all(".ix-spot"): g.dispatch_event("click")
        if kind != "slide" and pg.query_selector("#nx").is_disabled(): fails.append(tag + ": Next still locked after doing the job (" + kind + ")")
        ticks = pg.query_selector_all(".ix-tick")
        for t in ticks: t.click(); pg.wait_for_timeout(50)
        if ticks and pg.query_selector("#nx").is_disabled(): fails.append(tag + ": Next still locked after visiting every stage")
    b.close()
print("ix test:", len(tested), "beats,", len(fails), "fail,", len(errs), "errors")
for f in fails: print("  FAIL", f)
for e in errs[:5]: print("  error", e)
sys.exit(1 if (fails or errs) else 0)
