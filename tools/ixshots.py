"""Screenshots the finished state of every interaction beat into /tmp/ix_N.png (for eyeballing)."""
import os
from playwright.sync_api import sync_playwright
URL = "file://" + os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "build", "learn-debug.html")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 900, "height": 760})
    pg.goto(URL)
    jobs = pg.evaluate("""()=>{const o=[];window.__dl.TOPICS.forEach(t=>t.levels.forEach((l,li)=>l.lesson.forEach((b,bi)=>{if(b.ix||b.ixKind)o.push([t.id,li+1,bi])})));return o}""")
    for n, (tid, lvl, bi) in enumerate(jobs):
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
        pg.wait_for_timeout(2500)
        pg.evaluate("()=>{const s=document.querySelector('.stage');if(s&&s.__ixAuto)s.__ixAuto();}")
        pg.wait_for_timeout(1200)
        pg.screenshot(path="/tmp/ix_%d.png" % n)
        print(n, tid, lvl, bi + 1)
    b.close()
