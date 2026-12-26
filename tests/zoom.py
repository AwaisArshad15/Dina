"""Real-browser test of zoom ladder beats: Next is locked until every place is visited, doors dive in, the trail climbs out."""
import sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(HERE, "..", "build", "learn-debug.html")
errs, fails, tested = [], [], []
def check(c, m):
    if not c: fails.append(m)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1180, "height": 820})
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    jobs = pg.evaluate("""()=>{const o=[];window.__dl.TOPICS.forEach(t=>t.levels.forEach((l,li)=>l.lesson.forEach((b,bi)=>{if(b.zoom)o.push([t.id,li+1,bi,Object.keys(b.zoom.scenes).length,(b.zoom.must||Object.keys(b.zoom.scenes)).length])})));return o}""")
    for tid, lvl, bi, nsc, nmust in jobs:
        tag = "%s L%d beat %d" % (tid, lvl, bi + 1)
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
        check(pg.query_selector(".zm") is not None, tag + ": zoom beat not reached")
        check(pg.query_selector("#nx").is_disabled(), tag + ": Next should be locked at start")
        # depth-first: dive through every door, climb back with the breadcrumb, until every place has been visited
        seen_titles = set()
        def title():
            t = pg.query_selector(".zm-layer:last-child .zm-title, #zm-crumb .cur, .zm-crumb .cur")
            return pg.evaluate("()=>{const l=document.querySelectorAll('.zm-layer');return l.length?(l[l.length-1].getAttribute('data-scene')||l[l.length-1].getAttribute('aria-label')||''):''}")
        done_doors = set()
        for _ in range(nsc * 3):
            for pin in pg.query_selector_all(".zpin.fact"): pin.click(force=True)
            doors = [d for d in pg.query_selector_all(".zpin.door") if (d.get_attribute("aria-label") or d.inner_text() or "") not in done_doors]
            if doors:
                d = doors[0]
                done_doors.add(d.get_attribute("aria-label") or d.inner_text() or "")
                d.click(force=True); pg.wait_for_timeout(900)
                continue
            ups = pg.query_selector_all(".zm-up")
            if not ups or pg.query_selector("#nx").is_enabled(): break
            ups[-1].click(); pg.wait_for_timeout(900)
        check(pg.query_selector("#nx").is_enabled(), tag + ": Next should unlock after visiting every place")
        first = pg.query_selector(".zm-up")
        if first:
            first.click(); pg.wait_for_timeout(900)
            check(len(pg.query_selector_all(".zm-layer")) == 1, tag + ": stale layer left after climbing")
        tested.append(tag)
    b.close()
print("zoom test:", len(tested), "beats,", len(fails), "fail", len(errs), "errors")
for f in fails: print("  FAIL", f)
for e in errs[:5]: print("  error", e)
sys.exit(1 if (fails or errs) else 0)
