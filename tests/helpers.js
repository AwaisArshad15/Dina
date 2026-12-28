const path = require("path");
const { JSDOM, VirtualConsole } = require("jsdom");

async function newApp() {
  const errors = [];
  const vc = new VirtualConsole();
  // jsdom has no canvas or WebGL. The 3D pictures fall back to a message there on purpose,
  // so those two messages are not script errors. Chrome tests (ix3d.py) cover the real pictures.
  const noGl = (m) => /getContext\(\) method|Error creating WebGL context/.test(m);
  vc.on("jsdomError", (e) => { if (!noGl(e.message)) errors.push(e.message); });
  vc.on("error", (e) => { const m = String(e); if (!noGl(m)) errors.push(m); });
  const dom = await JSDOM.fromFile(path.join(__dirname, "..", "build", "learn-debug.html"), {
    runScripts: "dangerously", pretendToBeVisual: true, url: "https://example.test/", virtualConsole: vc,
    beforeParse(win) { win.scrollTo = () => {}; }
  });
  return { dom, d: dom.window.document, w: dom.window, errors, dl: dom.window.__dl };
}

let pass = 0, fail = 0;
function check(name, ok, extra) {
  console.log((ok ? "PASS " : "FAIL ") + name + (ok || !extra ? "" : "  -> " + extra));
  ok ? pass++ : fail++;
}
function summary() {
  console.log(pass + " PASS, " + fail + " FAIL");
  process.exit(fail ? 1 : 0);
}

// Drives the UI as a player. mode: "strong" answers everything right, "weak" answers wrong first.
function drive(app, topic, mode) {
  const d = app.d;
  const allQs = [];
  const allBeats = [];
  const sorts = [], labs = [], explains = [], builds = [], heats = [], cycles = [];
  topic.levels.forEach((l) => {
    l.quiz.forEach((q) => allQs.push(q));
    l.lesson.forEach((b) => allBeats.push(b));
    const x = l.do;
    if (x.engine === "claim") x.cfg.questions.forEach((q) => allQs.push(q));
    if (x.engine === "predict") x.cfg.beats.forEach((b) => allBeats.push(b));
    if (x.engine === "sort") sorts.push(x.cfg);
    if (x.engine === "lab") labs.push(x.cfg);
    if (x.engine === "explain") explains.push(x.cfg);
    if (x.engine === "build") builds.push(x.cfg);
    if (x.engine === "heat") heats.push(x.cfg);
    if (x.engine === "cycle") cycles.push(x.cfg);
  });
  const seen = { lessonBeats: 0, quizQs: 0, recall: false, sortDone: false, labDone: false, explainDone: false, claimQs: 0, buildDone: false, buildRounds: 0, heatDone: false, cycleDone: false };
  for (let step = 0; step < 600; step++) {
    if (process.env.DRV && step > 590) console.log(step, d.body.textContent.slice(0, 100).replace(/\s+/g, ' '), '|', (d.getElementById('cap') || {}).textContent, '|', !!d.querySelector('.stage'));
    if (d.querySelector(".soon")) return seen;
    if (d.querySelector(".qq")) {
      const title = d.querySelector(".lh h2").textContent;
      if (title === "Quick recall") seen.recall = true;
      const qt = d.querySelector(".qq").textContent;
      const q = allQs.filter((x) => x.q === qt)[0];
      if (!q) throw new Error("question not found: " + qt);
      const opts = Array.from(d.querySelectorAll(".opt"));
      const pick = mode === "strong"
        ? opts.filter((o) => o.textContent === q.a)[0]
        : opts.filter((o) => o.textContent !== q.a)[0];
      if (!pick) throw new Error('option not found for ' + qt + ' wanted ' + q.a + ' have ' + opts.map((o) => o.textContent).join(' / '));
      pick.click();
      if (title === "Check the claim") seen.claimQs++; else seen.quizQs++;
      d.getElementById("qn").click();
      continue;
    }
    if (d.querySelector(".bins")) {
      const id0 = d.querySelector("[data-item]").getAttribute("data-item");
      const cfg = sorts.filter((c) => c.items.some((it) => it.id === id0))[0];
      cfg.items.forEach((it) => {
        const chip = d.querySelector('[data-item="' + it.id + '"]');
        if (!chip) return;
        if (mode === "weak") {
          chip.click();
          const wrong = cfg.bins.filter((b) => b.id !== it.bin)[0];
          d.querySelector('[data-bin="' + wrong.id + '"]').click();
        }
        d.querySelector('[data-item="' + it.id + '"]').click();
        d.querySelector('[data-bin="' + it.bin + '"]').click();
      });
      seen.sortDone = true;
      continue;
    }
    if (d.querySelector(".lab")) {
      const id0 = d.querySelector("[data-mat]").getAttribute("data-mat");
      const cfg = labs.filter((c) => c.materials.some((m) => m.id === id0))[0];
      cfg.materials.forEach((m) => {
        d.querySelector('[data-mat="' + m.id + '"]').click();
        d.querySelectorAll("[data-test]")[0].click();
        d.querySelectorAll("[data-test]")[1].click();
        if (mode === "weak") {
          const wrong = cfg.bins.filter((b) => b.id !== m.bin)[0];
          d.querySelector('[data-class="' + wrong.id + '"]').click();
        }
        d.querySelector('[data-class="' + m.bin + '"]').click();
      });
      seen.labDone = true;
      continue;
    }
    if (d.querySelector(".lesson.heat")) {
      const prompt = d.querySelector(".story").textContent;
      let gl = null;
      heats.forEach((c) => c.goals.forEach((k) => { if (k.prompt === prompt) gl = k; }));
      if (!gl) throw new Error("heat goal not found: " + prompt);
      const sl = d.getElementById("hslider");
      sl.value = gl.goal === "solid" ? -5 : gl.goal === "liquid" ? 20 : 105;
      sl.dispatchEvent(new app.w.Event("input", { bubbles: true }));
      if (!d.querySelector(".hopt")) throw new Error("no change options after reaching goal");
      if (mode === "weak") Array.from(d.querySelectorAll(".hopt")).filter((o) => o.textContent !== gl.change)[0].click();
      Array.from(d.querySelectorAll(".hopt")).filter((o) => o.textContent === gl.change)[0].click();
      seen.heatDone = true;
      continue;
    }
    if (d.querySelector(".lesson.cyc")) {
      const prompt = d.querySelector(".story").textContent;
      let st = null;
      cycles.forEach((c) => c.steps.forEach((k) => { if (k.prompt === prompt) st = k; }));
      if (!st) throw new Error("cycle step not found: " + prompt);
      d.getElementById("cgo").click();
      if (mode === "weak") Array.from(d.querySelectorAll(".copt")).filter((o) => o.textContent !== st.a)[0].click();
      Array.from(d.querySelectorAll(".copt")).filter((o) => o.textContent === st.a)[0].click();
      seen.cycleDone = true;
      continue;
    }
    if (d.querySelector(".built")) {
      const prompt = d.querySelector(".story").textContent;
      let rd = null;
      builds.forEach((c) => c.rounds.forEach((k) => { if (k.prompt === prompt) rd = k; }));
      if (!rd) throw new Error("build round not found: " + prompt);
      const ans = rd.answers[0];
      if (mode === "weak") {
        const wrong = Array.from(d.querySelectorAll("[data-t]")).filter((b) => b.textContent !== ans[0])[0];
        if (wrong) wrong.click();
      }
      ans.forEach((tok) => {
        const b = Array.from(d.querySelectorAll("[data-t]")).filter((x) => x.textContent === tok && !x.disabled)[0];
        if (!b) throw new Error("tile not found: " + tok);
        b.click();
      });
      seen.buildDone = true; seen.buildRounds++;
      continue;
    }
    if (d.querySelector(".eslot .opts")) {
      const story = d.querySelector(".story").textContent;
      let cs = null;
      explains.forEach((c) => c.cases.forEach((k) => { if (k.story === story) cs = k; }));
      const lead = d.querySelector(".eslot .opts").parentNode.querySelector(".lead").textContent;
      const slot = cs.slots.filter((x) => x.lead === lead)[0];
      const opts = Array.from(d.querySelectorAll(".eslot .opt"));
      if (mode === "weak") opts.filter((o) => o.textContent !== slot.a)[0].click();
      Array.from(d.querySelectorAll(".eslot .opt")).filter((o) => o.textContent === slot.a)[0].click();
      seen.explainDone = true;
      continue;
    }
    if (d.querySelector(".stage")) {
      seen.lessonBeats++;
      const cap = d.getElementById("cap").textContent;
      const beat = allBeats.filter((b) => b.say === cap)[0];
      if (beat && beat.predict && d.querySelector("#pred .opt")) {
        const opts = Array.from(d.querySelectorAll("#pred .opt"));
        const right = beat.predict.options[beat.predict.correct];
        const pick = mode === "strong" ? opts.filter((o) => o.textContent === right)[0] : opts.filter((o) => o.textContent !== right)[0];
        pick.click();
      }
      Array.from(d.querySelectorAll(".stage .pin")).forEach((pn) => pn.click());
      for (let g = 0; g < 12 && d.querySelector(".stage .bt-card"); g++) {
        const cards = Array.from(d.querySelectorAll(".stage .bt-card")).sort((x, y) => Number(x.getAttribute("data-ord")) - Number(y.getAttribute("data-ord")));
        cards[0].click();
      }
      const bo = d.querySelector(".stage .bt-opt[data-ok]");
      if (bo && !bo.disabled) bo.click();
      { const stg = d.querySelector(".stage"); if (stg && stg.__ixAuto) stg.__ixAuto(); }
      d.getElementById("nx").click();
      continue;
    }
    throw new Error("unknown screen: " + d.body.textContent.slice(0, 120));
  }
  throw new Error("did not finish: " + topic.id + " " + d.body.textContent.slice(0, 160));
}

module.exports = { newApp, check, summary, drive };
