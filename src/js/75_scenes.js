// Animated science scenes. Each takes a stage element and returns an object with cleanup().
// heatScene: particles in a beaker that change with a temperature slider (water, 0 and 100 degrees).
// cycleScene: the water cycle as a moving picture, either looping one phase or stepping through them.

const SVGNS = "http://www.w3.org/2000/svg";
function mk(parent, tag, attrs) {
  const e = document.createElementNS(SVGNS, tag);
  Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
  parent.appendChild(e);
  return e;
}
function waterState(t) { return t <= 0 ? "solid" : t < 100 ? "liquid" : "gas"; }
const STATE_NAME = { solid: "Solid ice", liquid: "Liquid water", gas: "Gas: water vapour" };
const CHANGE_NAME = { "solid>liquid": "melting", "liquid>solid": "freezing", "liquid>gas": "evaporation", "gas>liquid": "condensation" };

function heatScene(el, opts) {
  opts = opts || {};
  let T = typeof opts.t0 === "number" ? opts.t0 : 20;
  const reduce = reduceMotion();
  const X0 = 96, X1 = 224, TOP = 56, BOT = 184, LIQ_TOP = 128;
  el.innerHTML = '<div class="scene"></div>';
  const host = el.firstChild;
  const svg = mk(host, "svg", { viewBox: "0 0 400 210", role: "img", "aria-label": "A beaker of water with particles and a thermometer", style: "width:100%;height:auto;display:block" });
  mk(svg, "rect", { width: 400, height: 210, rx: 8, fill: "#eaf1fb" });
  const water = mk(svg, "rect", { x: X0, y: LIQ_TOP, width: X1 - X0, height: BOT - LIQ_TOP, fill: "#a9d4f0", opacity: 0 });
  const ice = mk(svg, "rect", { x: X0, y: 100, width: X1 - X0, height: BOT - 100, rx: 6, fill: "#dff1fb", opacity: 0 });
  const flame = mk(svg, "path", { d: "M160 204C146 192 152 184 158 176C160 184 168 184 166 192C172 188 176 192 174 198C172 204 166 206 160 204Z", fill: "#e8742f", stroke: "#1d2b3a", "stroke-width": 2, opacity: 0 });
  mk(svg, "path", { d: "M" + (X0 - 6) + " " + (TOP - 8) + "V" + (BOT + 4) + "Q" + (X0 - 6) + " " + (BOT + 10) + " " + X0 + " " + (BOT + 10) + "H" + X1 + "Q" + (X1 + 6) + " " + (BOT + 10) + " " + (X1 + 6) + " " + (BOT + 4) + "V" + (TOP - 8), fill: "none", stroke: "#1d2b3a", "stroke-width": 3, "stroke-linecap": "round" });
  const parts = [];
  for (let i = 0; i < 20; i++) {
    const col = i % 5, row = Math.floor(i / 5);
    const home = { x: X0 + 14 + col * 25, y: BOT - 10 - row * 22 };
    const c = mk(svg, "circle", { r: 6.5, fill: "#5fb3e6", stroke: "#1d2b3a", "stroke-width": 1.5 });
    const a = Math.random() * 6.28;
    parts.push({ el: c, home: home, x: home.x, y: home.y, vx: Math.cos(a), vy: Math.sin(a), ph: Math.random() * 6.28 });
  }
  // thermometer
  const thTop = 40, thBot = 170;
  mk(svg, "rect", { x: 292, y: 36, width: 20, height: 144, rx: 10, fill: "#fbfbf4", stroke: "#1d2b3a", "stroke-width": 2.5 });
  mk(svg, "circle", { cx: 302, cy: 184, r: 13, fill: "#c8432f", stroke: "#1d2b3a", "stroke-width": 2.5 });
  const merc = mk(svg, "rect", { x: 297, y: 100, width: 10, height: 80, fill: "#c8432f" });
  [[0, "0°"], [100, "100°"]].forEach(function (m) {
    const ym = thBot - (m[0] + 10) / 120 * (thBot - thTop);
    mk(svg, "path", { d: "M314 " + ym + "H326", stroke: "#1d2b3a", "stroke-width": 2.5 });
    const tx = mk(svg, "text", { x: 330, y: ym + 5, class: "svgt", style: "font-size:14px" }); tx.textContent = m[1];
  });
  const title = mk(svg, "text", { x: 160, y: 24, "text-anchor": "middle", class: "svgt", style: "font-size:18px" });
  const pop = mk(svg, "text", { x: 160, y: 46, "text-anchor": "middle", class: "svgt", style: "font-size:18px;fill:#c8432f", opacity: 0 });
  const temp = mk(svg, "text", { x: 50, y: 120, "text-anchor": "middle", class: "svgt", style: "font-size:20px" });
  let slider = null;
  if (opts.slider !== false) {
    const wrap = document.createElement("div");
    wrap.className = "sliderwrap";
    wrap.innerHTML = '<span>Cold</span><input id="hslider" type="range" min="-10" max="110" step="1" value="' + T + '" aria-label="Temperature"><span>Hot</span>';
    host.appendChild(wrap);
    slider = wrap.querySelector("input");
  }

  let heating = 0, popUntil = 0, raf = 0, stopped = false, last = 0, clock = 0;

  function bounds(st) { return st === "liquid" ? { y0: LIQ_TOP + 6, sp: 38 } : { y0: TOP + 6, sp: 100 }; }
  function snap() {
    const st = waterState(T);
    parts.forEach(function (p, i) {
      if (st === "solid") { p.x = p.home.x; p.y = p.home.y; }
      else {
        const b = bounds(st);
        p.x = X0 + 8 + ((i * 37) % 112); p.y = b.y0 + ((i * 53) % (BOT - b.y0 - 8));
      }
    });
  }
  function paint() {
    const st = waterState(T);
    title.textContent = STATE_NAME[st];
    temp.textContent = Math.round(T) + "°C";
    water.setAttribute("opacity", st === "liquid" ? 0.55 : 0);
    ice.setAttribute("opacity", st === "solid" ? 0.9 : 0);
    flame.setAttribute("opacity", heating > 0 ? 1 : 0);
    const y = thBot - (Math.max(-10, Math.min(110, T)) + 10) / 120 * (thBot - thTop);
    merc.setAttribute("y", y); merc.setAttribute("height", 184 - y);
    const fill = st === "solid" ? "#dff1fb" : st === "liquid" ? "#4aa3e0" : "#c7d3e6";
    parts.forEach(function (p) {
      p.el.setAttribute("fill", fill);
      p.el.setAttribute("cx", p.x.toFixed(1)); p.el.setAttribute("cy", p.y.toFixed(1));
    });
    pop.setAttribute("opacity", clock < popUntil ? 1 : 0);
  }
  function step(ts) {
    if (stopped) return;
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
    last = ts; clock += dt;
    const st = waterState(T);
    const b = bounds(st);
    parts.forEach(function (p) {
      if (st === "solid") {
        const k = Math.min(1, dt * 7);
        p.x += (p.home.x + Math.sin(clock * 22 + p.ph) * 1.6 - p.x) * k;
        p.y += (p.home.y + Math.cos(clock * 19 + p.ph) * 1.6 - p.y) * k;
      } else {
        const sp = b.sp * (0.7 + 0.6 * Math.abs(Math.sin(p.ph)));
        p.x += p.vx * sp * dt; p.y += p.vy * sp * dt;
        if (p.x < X0 + 7) { p.x = X0 + 7; p.vx = Math.abs(p.vx); }
        if (p.x > X1 - 7) { p.x = X1 - 7; p.vx = -Math.abs(p.vx); }
        if (p.y < b.y0) { p.y = b.y0; p.vy = Math.abs(p.vy); if (st === "liquid") p.y += 0.5; }
        if (p.y > BOT - 2) { p.y = BOT - 2; p.vy = -Math.abs(p.vy); }
        if (st === "liquid" && p.y < b.y0) p.y += 80 * dt;
      }
    });
    if (heating > 0) heating = Math.max(0, heating - dt);
    paint();
    raf = window.requestAnimationFrame(step);
  }
  function set(nt, quiet) {
    const before = waterState(T), old = T;
    T = Math.max(-10, Math.min(110, nt));
    const after = waterState(T);
    heating = T > old ? 0.5 : 0;
    if (before !== after) {
      const key = before + ">" + after;
      const nm = CHANGE_NAME[key] || (before === "solid" ? "melting, then evaporation" : "condensation, then freezing");
      if (!quiet) { pop.textContent = nm; popUntil = clock + 2.2; }
      if (reduce || !raf) snap();
    }
    if (slider && Number(slider.value) !== T) slider.value = T;
    if (reduce || !raf) paint();
    if (opts.onChange) opts.onChange(after, T, before !== after ? before : null);
  }
  if (slider) slider.addEventListener("input", function () { set(Number(slider.value)); });
  snap(); paint();
  if (!reduce) raf = window.requestAnimationFrame(step);
  const api = {
    set: set,
    get: function () { return T; },
    state: function () { return waterState(T); },
    cleanup: function () { stopped = true; window.cancelAnimationFrame(raf); }
  };
  onLeave(api.cleanup);
  return api;
}

// ---- Water cycle ----
const CYC_PHASES = ["evap", "cond", "prec", "coll"];
const CYC_LABEL = { evap: "Evaporation", cond: "Condensation", prec: "Precipitation", coll: "Collection" };
const RIVER = [[318, 108], [276, 128], [226, 150], [182, 166], [136, 178]];
function groundY(x) { return Math.max(100, 172 - (x - 150) * 0.4); }
function onRiver(u) {
  const n = RIVER.length - 1, f = Math.min(0.999, Math.max(0, u)) * n, i = Math.floor(f), r = f - i;
  return [RIVER[i][0] + (RIVER[i + 1][0] - RIVER[i][0]) * r, RIVER[i][1] + (RIVER[i + 1][1] - RIVER[i][1]) * r];
}

function cycleScene(el, opts) {
  opts = opts || {};
  const reduce = reduceMotion();
  el.innerHTML = '<div class="scene"></div>';
  const host = el.firstChild;
  const svg = mk(host, "svg", { viewBox: "0 0 400 210", role: "img", "aria-label": "The water cycle: sea, sun, cloud and land", style: "width:100%;height:auto;display:block" });
  mk(svg, "rect", { width: 400, height: 210, rx: 8, fill: "#eaf6fd" });
  const sun = mk(svg, "g", {});
  mk(sun, "circle", { cx: 352, cy: 50, r: 20, fill: "#f0b429", stroke: "#1d2b3a", "stroke-width": 2.5 });
  const rays = [];
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4;
    rays.push(mk(sun, "path", { d: "M" + (352 + Math.cos(a) * 26) + " " + (50 + Math.sin(a) * 26) + "L" + (352 + Math.cos(a) * 34) + " " + (50 + Math.sin(a) * 34), stroke: "#f0b429", "stroke-width": 4, "stroke-linecap": "round" }));
  }
  mk(svg, "path", { d: "M130 172L250 132L318 100L360 108L400 118V210H130Z", fill: "#8fb56a", stroke: "#1d2b3a", "stroke-width": 2.5, "stroke-linejoin": "round" });
  mk(svg, "rect", { y: 172, width: 150, height: 38, fill: "#5fb3e6" });
  mk(svg, "path", { d: "M0 172H132", stroke: "#1d2b3a", "stroke-width": 2.5 });
  mk(svg, "path", { d: "M" + RIVER.map(function (p) { return p.join(" "); }).join("L"), fill: "none", stroke: "#5fb3e6", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" });
  const sea = mk(svg, "text", { x: 52, y: 198, "text-anchor": "middle", class: "svgt", style: "font-size:14px;fill:#fbfbf4" }); sea.textContent = "Sea";
  const cloud = mk(svg, "path", { d: "M170 70Q168 44 196 46Q208 24 238 40Q268 34 270 64Q284 74 266 86H184Q164 86 170 70Z", fill: "#fbfbf4", stroke: "#1d2b3a", "stroke-width": 2.5 });
  const label = mk(svg, "text", { x: 140, y: 24, "text-anchor": "middle", class: "svgt", style: "font-size:19px" });
  const N = 14;
  const dots = [];
  for (let i = 0; i < N; i++) dots.push(mk(svg, "circle", { r: 4, fill: "#8aa4b8", opacity: 0 }));
  const drops = [];
  for (let i = 0; i < N; i++) drops.push(mk(svg, "ellipse", { rx: 3, ry: 5, fill: "#2f5fd0", opacity: 0 }));
  const flows = [];
  for (let i = 0; i < 8; i++) flows.push(mk(svg, "circle", { r: 4, fill: "#2f5fd0", opacity: 0 }));
  const cloudX = function (i) { return 190 + (i % 7) * 11; };
  const cloudY = function (i) { return 62 + (i % 2) * 9; };

  // render(phase, u): u from 0 to 1 inside a phase
  function render(phase, u) {
    label.textContent = CYC_LABEL[phase];
    const sunOn = phase === "evap" ? 1 : 0.55;
    rays.forEach(function (r, k) { r.setAttribute("opacity", sunOn); });
    sun.setAttribute("transform", "rotate(" + (phase === "evap" ? u * 40 : 0) + " 352 50)");
    cloud.setAttribute("fill", phase === "evap" ? "#eef3f7" : phase === "cond" ? "#dfe7ee" : phase === "prec" ? "#b9c4cc" : "#eef3f7");
    cloud.setAttribute("opacity", phase === "evap" ? 0.35 + 0.65 * u : phase === "coll" ? 0.5 : 1);
    dots.forEach(function (d, i) {
      if (phase === "evap") {
        const w = Math.max(0, Math.min(1, (u - i / N * 0.45) / 0.55));
        const sx = 20 + i * 9, sy = 170;
        const x = sx + (cloudX(i) - sx) * w + Math.sin(w * 9 + i) * 6 * (1 - w);
        const y = sy + (cloudY(i) - sy) * w;
        d.setAttribute("cx", x.toFixed(1)); d.setAttribute("cy", y.toFixed(1));
        d.setAttribute("opacity", w > 0 ? 0.9 : 0); d.setAttribute("fill", "#8aa4b8"); d.setAttribute("r", 4);
      } else if (phase === "cond") {
        d.setAttribute("cx", cloudX(i)); d.setAttribute("cy", cloudY(i));
        d.setAttribute("opacity", 1 - u); d.setAttribute("r", 4 + 2 * u); d.setAttribute("fill", "#5f8fd0");
      } else d.setAttribute("opacity", 0);
    });
    drops.forEach(function (d, i) {
      if (phase === "cond") {
        d.setAttribute("cx", cloudX(i)); d.setAttribute("cy", cloudY(i) + 2);
        d.setAttribute("opacity", u); d.setAttribute("rx", 3); d.setAttribute("ry", 3 + 2 * u);
      } else if (phase === "prec") {
        const x = 192 + (i % 7) * 11, f = (u * 2 + i * 0.13) % 1;
        const y0 = 90, y1 = groundY(x);
        d.setAttribute("cx", x); d.setAttribute("cy", (y0 + (y1 - y0) * f).toFixed(1));
        d.setAttribute("opacity", 1); d.setAttribute("rx", 3); d.setAttribute("ry", 5);
      } else d.setAttribute("opacity", 0);
    });
    flows.forEach(function (f, i) {
      if (phase === "coll") {
        const w = (u * 1.4 + i / 8) % 1;
        const p = onRiver(w);
        f.setAttribute("cx", p[0].toFixed(1)); f.setAttribute("cy", p[1].toFixed(1)); f.setAttribute("opacity", 1);
      } else f.setAttribute("opacity", 0);
    });
  }

  let raf = 0, stopped = false, t0 = 0, mode = null, cb = null, dur = 4000;
  function frame(ts) {
    if (stopped) return;
    if (!t0) t0 = ts;
    const el2 = (ts - t0) / dur;
    if (mode.loop) {
      const total = mode.phases.length;
      const idx = Math.floor(el2) % total;
      render(mode.phases[idx], el2 % 1);
    } else if (el2 >= 1) {
      render(mode.phase, 1);
      const f = cb; cb = null; mode = null; raf = 0;
      if (f) f();
      return;
    } else render(mode.phase, el2);
    raf = window.requestAnimationFrame(frame);
  }
  function run(m, done) {
    window.cancelAnimationFrame(raf);
    mode = m; cb = done || null; t0 = 0;
    if (reduce) {
      render(m.loop ? m.phases[0] : m.phase, 1);
      if (done) done();
      return;
    }
    raf = window.requestAnimationFrame(frame);
  }
  if (opts.loop) run({ loop: true, phases: opts.phases || CYC_PHASES });
  else render(opts.phase || "evap", opts.still === false ? 0 : 0.0001);
  const api = {
    play: function (phase, done) { run({ phase: phase }, done); },
    cleanup: function () { stopped = true; window.cancelAnimationFrame(raf); }
  };
  onLeave(api.cleanup);
  return api;
}

// ---- Engines ----
// heat: set the temperature to reach a goal state, then name the change.
// cfg: { title, hint, goals: [{ prompt, start, goal, change, options: [labels] }] }
function runHeat(topic, cfg, done) {
  const sub = subjectById(topic.subject);
  let g = 0, mistakes = 0, msg = "", reached = false;
  function round() {
    const goal = cfg.goals[g];
    reached = false; msg = "";
    show(
      '<div class="lesson heat" style="--c:' + sub.color + '"><header class="lh"><h2>' + esc(cfg.title) + '</h2><span class="count">' + (g + 1) + " of " + cfg.goals.length + "</span></header>" +
      '<p class="story">' + esc(goal.prompt) + '</p><div class="stage" id="hstage"></div><div id="hq"></div><p class="why" id="hfb"></p></div>'
    );
    heatScene(document.getElementById("hstage"), {
      t0: goal.start,
      onChange: function (st) {
        if (reached || st !== goal.goal) return;
        reached = true; sfx.good();
        const q = document.getElementById("hq");
        q.innerHTML = '<p class="cap">What is this change called?</p><div class="opts">' +
          goal.options.map(function (o) { return '<button class="opt hopt" data-o="' + esc(o) + '">' + esc(o) + "</button>"; }).join("") + "</div>";
        Array.prototype.forEach.call(q.querySelectorAll("[data-o]"), function (b) {
          b.addEventListener("click", function () {
            if (b.getAttribute("data-o") === goal.change) {
              sfx.good(); g++;
              if (g >= cfg.goals.length) done({ mistakes: mistakes }); else round();
            } else {
              mistakes++; sfx.nope(); b.disabled = true;
              document.getElementById("hfb").textContent = cfg.hint;
            }
          });
        });
      }
    });
  }
  round();
}

// cycle: press a button to watch each part of the water cycle, then name it.
// cfg: { title, hint, steps: [{ prompt, phase, button, a, w: [labels] }] }
function runCycle(topic, cfg, done) {
  const sub = subjectById(topic.subject);
  let s = 0, mistakes = 0;
  function round() {
    const st = cfg.steps[s];
    show(
      '<div class="lesson cyc" style="--c:' + sub.color + '"><header class="lh"><h2>' + esc(cfg.title) + '</h2><span class="count">' + (s + 1) + " of " + cfg.steps.length + "</span></header>" +
      '<p class="story">' + esc(st.prompt) + '</p><div class="stage" id="cstage"></div>' +
      '<div id="cq"><button class="btn" id="cgo">' + esc(st.button) + '</button></div><p class="why" id="cfb"></p></div>'
    );
    const scene = cycleScene(document.getElementById("cstage"), { phase: st.phase });
    document.getElementById("cgo").addEventListener("click", function () {
      sfx.tap();
      scene.play(st.phase);
      const opts = shuffle([st.a].concat(st.w));
      document.getElementById("cq").innerHTML = '<p class="cap">What is this called?</p><div class="opts">' +
        opts.map(function (o) { return '<button class="opt copt" data-o="' + esc(o) + '">' + esc(o) + "</button>"; }).join("") + "</div>";
      Array.prototype.forEach.call(document.querySelectorAll("#cq [data-o]"), function (b) {
        b.addEventListener("click", function () {
          if (b.getAttribute("data-o") === st.a) {
            sfx.good(); s++;
            if (s >= cfg.steps.length) done({ mistakes: mistakes }); else round();
          } else {
            mistakes++; sfx.nope(); b.disabled = true;
            document.getElementById("cfb").textContent = cfg.hint;
          }
        });
      });
    });
  }
  round();
}
