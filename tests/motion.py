"""Plays every lesson beat of every topic in a real browser and checks the motion layer.
Needs: python3 playwright and Chrome. Usage: python3 tests/motion.py [topicId ...]
Checks: no script errors, every picture beat gets motion attached, settled pictures leave no stray transforms."""
import sys, os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(HERE, "..", "build", "learn-debug.html")
only = sys.argv[1:]
errs, nomotion, beats, svgbeats, stray = [], [], 0, 0, []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1180, "height": 820})
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    topics = pg.evaluate("window.__dl.TOPICS.map(t=>[t.id,t.levels.length,t.subject])")
    for tid, nlev, subj in topics:
        if only and tid not in only: continue
        for lvl in range(1, nlev + 1):
            pg.evaluate("(a)=>{const S=window.__dl.S();S.topics[a[0]]={lvl:a[1],verify:null};window.__dl.play(a[0]);}", [tid, lvl])
            for step in range(60):
                pg.wait_for_timeout(40)
                if not pg.query_selector("#stage"): break
                beats += 1
                info = pg.evaluate("""()=>{const s=document.querySelector('#stage svg:not(.bt svg)'); if(!s) return null;
                  const m=s.__m; return {m:!!m, n:m?m.anims.length:0, cap:(document.querySelector('#cap')||{}).textContent||''}}""")
                if info:
                    svgbeats += 1
                    if not info["m"]: nomotion.append("%s L%d beat %d: %s" % (tid, lvl, step + 1, info["cap"][:50]))
                    else:
                        pg.evaluate("document.querySelectorAll('#stage svg').forEach(s=>{if(s.__m)s.__m.anims.forEach(a=>{try{if(a.effect.getTiming().iterations!==Infinity)a.finish()}catch(e){}})})")
                        bad = pg.evaluate("""()=>{const out=[];document.querySelectorAll('#stage .mcam,#stage .mlay,#stage .mwalk,#stage .mleg').forEach(e=>{const t=getComputedStyle(e).transform;if(t&&t!=='none')out.push(e.getAttribute('class')+':'+t)});return out.slice(0,3)}""")
                        if bad: stray.append("%s L%d beat %d: %s" % (tid, lvl, step + 1, bad))
                if pg.query_selector("#pred .opt"): pg.click("#pred .opt"); pg.wait_for_timeout(30)
                for pin in pg.query_selector_all(".pin"): pin.click(force=True)
                for _ in range(10):
                    cs = pg.query_selector_all(".bt-card")
                    if not cs: break
                    cs.sort(key=lambda c: int(c.get_attribute("data-ord"))); cs[0].click(); pg.wait_for_timeout(20)
                ok = pg.query_selector(".bt-opt[data-ok]")
                if ok and not ok.is_disabled(): ok.click(); pg.wait_for_timeout(20)
                pg.evaluate("()=>{const s=document.querySelector('.stage');if(s&&s.__ixAuto)s.__ixAuto();}")
                nx = pg.query_selector("#nx")
                if not nx or nx.is_disabled(): break
                nx.click()
    b.close()
print("beats played", beats, "| picture beats", svgbeats, "| without motion", len(nomotion), "| stray transforms", len(stray), "| script errors", len(errs))
for x in nomotion[:15]: print("  no motion:", x)
for x in stray[:10]: print("  stray:", x)
for x in errs[:10]: print("  error:", x)
sys.exit(1 if (errs or stray) else 0)
