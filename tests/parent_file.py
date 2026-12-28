import json,re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    ctx=b.new_context(viewport={"width":1024,"height":768},accept_downloads=True)
    pg=ctx.new_page(); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("file:///home/claude/dina/build/learn-debug.html"); pg.wait_for_timeout(800)
    pg.click("#pzopen"); t=pg.inner_text(".pz p"); m=re.search(r"(\d+) times (\d+)",t)
    pg.fill("#pzans",str(int(m[1])*int(m[2]))); pg.click("#pzgo")
    pg.click('.pzt >> nth=0 >> [data-act=skip]'); pg.click('.pzt >> nth=1 >> [data-act=skip]')
    pg.screenshot(path="/tmp/pz1b.png")
    with pg.expect_download() as d: pg.click("#pzsave")
    path="/tmp/backup.json"; d.value.save_as(path); assert d.value.suggested_filename.startswith("dina-explorer-journal-backup-")
    o=json.load(open(path)); n0=len(o["topics"])
    pg.click('.pzt >> nth=0 >> [data-act=reset]'); pg.click('[data-act=yes]')
    assert len(json.loads(pg.evaluate("localStorage.getItem('dinaLearnV1')"))["topics"])==n0-1
    pg.set_input_files("#pzfile",path); pg.wait_for_selector("#pzyes"); pg.screenshot(path="/tmp/pz2b.png")
    pg.click("#pzyes"); pg.wait_for_timeout(200)
    assert len(json.loads(pg.evaluate("localStorage.getItem('dinaLearnV1')"))["topics"])==n0
    bad="/tmp/bad.json"; open(bad,"w").write('{"hello":1}')
    pg.set_input_files("#pzfile",bad); pg.wait_for_timeout(300); assert "not a backup" in pg.inner_text("#pznote")
    b.close(); print("parent file test:", "0 fail" if not errs else "ERR "+str(errs)); import sys; sys.exit(1 if errs else 0)
