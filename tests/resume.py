"""Real-browser test: quiz and activity phases resume where Dina left."""
import os
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
URL = "file://" + os.path.join(HERE, "..", "build", "learn-debug.html")
errs, fails = [], []
def check(c, m):
    print(("PASS " if c else "FAIL ") + m)
    if not c: fails.append(m)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1180, "height": 820})
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL)
    pg.evaluate("()=>{const S=window.__dl.S();S.topics['sci4-states']={lvl:1,verify:null};S.stage={};S.resume={};S.stage['sci4-states|1']={st:'quiz',lres:{pTotal:0,pRight:0},sres:{mistakes:0},q:{i:2,correct:1,tags:[],wrong:[]}};window.__dl.play('sci4-states');}")
    pg.wait_for_timeout(300)
    n = pg.evaluate("()=>window.__dl.TOPICS.filter(t=>t.id==='sci4-states')[0].levels[0].quiz.length")
    cnt = pg.inner_text(".lh .count")
    check(cnt == "3 of %d" % n, "quiz reopens at question 3 (%s)" % cnt)
    pg.click(".opt")
    pg.click("#qn")
    q = pg.evaluate("()=>window.__dl.S().stage['sci4-states|1'].q")
    check(q and q["i"] == 3, "quiz progress saved after Next: %s" % q)
    check(pg.inner_text(".lh .count") == "4 of %d" % n, "moved to question 4")
    pg.evaluate("()=>{const S=window.__dl.S();S.stage['sci4-states|1']={st:'do',lres:{pTotal:0,pRight:0},sres:null,q:null};window.__dl.play('sci4-states');}")
    pg.wait_for_timeout(300)
    check(pg.query_selector(".stage") is None, "do phase reopens without replaying the lesson")
    check(not errs, "no script errors %s" % errs)
    b.close()
print("resume test: %d fail" % len(fails))
