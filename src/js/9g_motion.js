// Motion layer. Every lesson picture arrives instead of just appearing.
// Ideas borrowed from scroll-driven sites: layers at different depths that settle into place,
// a camera that pulls back, routes that draw themselves, figures that walk into position,
// reveals timed to the narration. The lessons are tapped, not scrolled, so each beat plays once
// when it opens. Tapping the picture plays it again.
// Rule: every move ends exactly on the authored picture, so look-closer pins always line up.
//
// Scenes can opt in with plain attributes (the scene kit writes these for you):
//   class="mdraw"                      a stroke that draws itself (rivers, roads, arrows)
//   class="mwalk" data-walk="n"        a figure that walks n units in the way it faces (kFigure walk option)
//   class="mride" data-path="#id"      something that sails or travels along a path and rests at the path end
//   data-at="word"                     fades in when the narration reaches this word
//   data-rise="n"                      rises from n units below
//   data-grow="s0" data-bx data-by     grows from scale s0 about the point (bx,by), used for rising water and crops
//   data-seq="i/n"                     timed as the i-th of n steps spread across the narration (if the word is missing)
//   data-delay="ms"                    fixed start time
// Timing rule for every effect: data-at word if the narration says it, else data-seq, else data-delay, else after the layers.
// Nothing here may break a lesson: every call is wrapped and falls back to a still picture.

const MOTION_SKIP = { defs: 1, style: 1, title: 1, desc: 1, lineargradient: 1, radialgradient: 1, clippath: 1, mask: 1, filter: 1, symbol: 1, marker: 1, pattern: 1 };
let MOTION_N = 0;
const MOTION_CPS = 12.5; // narration speed in characters per second (rate 0.92)
const MOTION_KINDS = ["pull", "left", "pull", "right", "rise"];

function motionAllowed() {
  try { if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false; } catch (e) { /* ignore */ }
  return !(typeof S !== "undefined" && S && S.settings && S.settings.motion === false);
}

function motionEl(tag, cls) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  if (cls) e.setAttribute("class", cls);
  return e;
}

function motionPrep(svg) {
  if (svg.__m) return svg.__m;
  const vb = (svg.getAttribute("viewBox") || "0 0 400 210").split(/\s+/).map(Number);
  const m = { cx: vb[0] + vb[2] / 2, cy: vb[1] + vb[3] / 2, w: vb[2], h: vb[3], layers: [], cam: null, anims: [], b: null, idx: 0 };
  svg.__m = m;
  let list = Array.prototype.slice.call(svg.children).filter(function (el) { return !MOTION_SKIP[el.tagName.toLowerCase()]; });
  // The sky or sea rectangle and the caption pill stay put.
  if (list.length && list[0].tagName.toLowerCase() === "rect" && Number(list[0].getAttribute("width")) >= vb[2] - 1 && Number(list[0].getAttribute("height")) >= vb[3] - 1) list.shift();
  const n0 = list.length;
  if (n0 >= 2 && list[n0 - 1].tagName.toLowerCase() === "text" && list[n0 - 2].tagName.toLowerCase() === "rect" && list[n0 - 2].getAttribute("height") === "26") list.splice(n0 - 2, 2);
  if (!list.length) { m.cam = null; return m; }
  // Moving layers spill past the picture while they settle, so they are clipped to the picture itself.
  MOTION_N++;
  const cid = "mclip" + MOTION_N;
  const clip = motionEl("clipPath");
  clip.setAttribute("id", cid);
  const cr = motionEl("rect");
  cr.setAttribute("x", vb[0]); cr.setAttribute("y", vb[1]); cr.setAttribute("width", vb[2]); cr.setAttribute("height", vb[3]); cr.setAttribute("rx", "8");
  clip.appendChild(cr);
  const holder = motionEl("g", "mclip");
  holder.setAttribute("clip-path", "url(#" + cid + ")");
  const cam = motionEl("g", "mcam");
  svg.insertBefore(clip, list[0]);
  svg.insertBefore(holder, list[0]);
  holder.appendChild(cam);
  const N = list.length < 3 ? 1 : Math.min(5, Math.max(2, Math.round(list.length / 4)));
  const per = list.length / N;
  for (let k = 0; k < N; k++) {
    const g = motionEl("g", "mlay");
    const from = Math.round(k * per), to = Math.round((k + 1) * per);
    list.slice(from, to).forEach(function (el) { g.appendChild(el); });
    cam.appendChild(g);
    m.layers.push(g);
  }
  m.cam = cam;
  svg.addEventListener("click", function () { motionReplay(svg.parentNode); });
  return m;
}

function motionT(cx, cy, s, x, y) {
  return "translate(" + (cx + x) + "px," + (cy + y) + "px) scale(" + s + ") translate(" + (-cx) + "px," + (-cy) + "px)";
}

function motionWordMs(say, word, total) {
  if (!word) return -1;
  const i = (say || "").toLowerCase().indexOf(String(word).toLowerCase());
  if (i < 0) return -1;
  return Math.min(total, Math.round(i / MOTION_CPS * 1000));
}

function motionDelay(el, say, total, dflt) {
  const d = motionWordMs(say, el.getAttribute("data-at"), total);
  if (d >= 0) return d;
  const sq = el.getAttribute("data-seq");
  if (sq) { const p = sq.split("/").map(Number); if (p[1]) return Math.round(500 + (p[0] / p[1]) * total * 0.7); }
  const dl = el.getAttribute("data-delay");
  return dl != null && dl !== "" ? Number(dl) : dflt;
}

function motionStart(svg) {
  const m = svg.__m;
  if (!m) return;
  m.anims.forEach(function (a) { try { a.cancel(); } catch (e) { /* ignore */ } });
  m.anims = [];
  const say = (m.b && m.b.say) || "";
  const total = Math.min(9000, Math.max(2500, Math.round(say.length / MOTION_CPS * 1000)));
  const kind = (m.b && m.b.cam) || MOTION_KINDS[m.idx % MOTION_KINDS.length];
  function add(el, frames, opts) {
    if (!el || !el.animate) return null;
    const a = el.animate(frames, opts);
    m.anims.push(a);
    return a;
  }

  // 1. Camera: the whole picture settles from a slightly closer, slightly off view.
  if (m.cam) {
    const cs = kind === "rise" ? 1.05 : kind === "pull" ? 1.09 : 1.06;
    const cx = kind === "left" ? 12 : kind === "right" ? -12 : 0;
    const cy = kind === "rise" ? 8 : 0;
    add(m.cam, [{ transform: motionT(m.cx, m.cy, cs, cx, cy) }, { transform: motionT(m.cx, m.cy, 1, 0, 0) }], { duration: 3000, easing: "cubic-bezier(.2,.7,.2,1)" });
    // 2. Layers: far ones barely move, near ones travel further, and the picture builds from far to near.
    const dir = kind === "left" ? 1 : kind === "right" ? -1 : 0;
    const L = m.layers.length;
    m.layers.forEach(function (g, k) {
      const z = (k + 1) / L;
      const dx = dir * 22 * z, dy = (kind === "rise" ? 18 : 7) * z;
      add(g, [{ transform: "translate(" + dx + "px," + dy + "px)", opacity: k === 0 ? 0.35 : 0 }, { transform: "translate(0px,0px)", opacity: 1 }],
        { duration: 1300 + k * 120, delay: 40 + k * 130, easing: "cubic-bezier(.22,.7,.25,1)", fill: "backwards" });
    });
  }
  const base = 250 + (m.layers.length || 0) * 130;

  // 3. Narration-timed reveals: fade, rise or grow.
  Array.prototype.forEach.call(svg.querySelectorAll("[data-at],[data-seq],[data-rise],[data-grow]"), function (el) {
    const d = motionDelay(el, say, total, base);
    const ms = Number(el.getAttribute("data-ms")) || 1600;
    const ease = "cubic-bezier(.3,.7,.3,1)";
    if (el.hasAttribute("data-grow")) {
      const s0 = Number(el.getAttribute("data-grow")) || 0.02;
      const bx = Number(el.getAttribute("data-bx")) || 0, by = Number(el.getAttribute("data-by")) || 0;
      const T = function (k) { return "translate(" + bx + "px," + by + "px) scale(1," + k + ") translate(" + (-bx) + "px," + (-by) + "px)"; };
      add(el, [{ transform: T(s0) }, { transform: T(1) }], { duration: ms, delay: d, easing: ease, fill: "backwards" });
    } else if (el.hasAttribute("data-rise")) {
      const rise = Number(el.getAttribute("data-rise")) || 14;
      add(el, [{ transform: "translate(0px," + rise + "px)", opacity: el.getAttribute("data-fade") === "0" ? 1 : 0 }, { transform: "translate(0px,0px)", opacity: 1 }], { duration: ms, delay: d, easing: ease, fill: "backwards" });
    } else {
      add(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 650, delay: d, easing: "ease-out", fill: "backwards" });
    }
  });

  // 4. Routes, rivers and arrows draw themselves.
  const draws = Array.prototype.slice.call(svg.querySelectorAll(".mdraw"));
  draws.forEach(function (el, k) {
    try {
      el.setAttribute("pathLength", "1");
      el.style.strokeDasharray = "1 1.5";
    } catch (e) { return; }
    const d = motionDelay(el, say, total, base + k * 380);
    add(el, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: Number(el.getAttribute("data-ms")) || 1700, delay: d, easing: "ease-in-out", fill: "backwards" });
  });

  // 5. Walkers: legs swing and the body bobs while the figure arrives at its place.
  Array.prototype.forEach.call(svg.querySelectorAll(".mwalk"), function (w) {
    const n = Number(w.getAttribute("data-walk")) || 40, dr = Number(w.getAttribute("data-dir")) || 1;
    const ms = Number(w.getAttribute("data-ms")) || Math.max(1800, n * 55);
    const dly = Number(w.getAttribute("data-delay")) || 200;
    const steps = Math.max(4, Math.round(ms / 260));
    const fr = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const bob = s % 2 === 1 && s !== steps ? -1.6 : 0;
      fr.push({ transform: "translate(" + (-n * dr * (1 - t)) + "px," + bob + "px)", offset: t });
    }
    add(w, fr, { duration: ms, delay: dly, easing: "linear", fill: "backwards" });
    Array.prototype.forEach.call(w.querySelectorAll(".mleg"), function (leg) {
      const hip = (leg.getAttribute("data-hip") || "0,-27").split(",").map(Number);
      const ph = Number(leg.getAttribute("data-ph")) || 0;
      const lf = [];
      for (let s = 0; s <= steps; s++) {
        const a = s === steps ? 0 : ((s + ph) % 2 === 0 ? 24 : -24);
        lf.push({ transform: "translate(" + hip[0] + "px," + hip[1] + "px) rotate(" + a + "deg) translate(" + (-hip[0]) + "px," + (-hip[1]) + "px)", offset: s / steps });
      }
      add(leg, lf, { duration: ms, delay: dly, easing: "linear", fill: "backwards" });
    });
  });

  // 6. Riders: boats, caravans and marchers travel a path. They are drawn where they come to rest.
  //    data-rest="0.35" puts the drawn position 35% along the path (default: the end).
  //    data-loop="1" keeps them travelling the whole path again and again.
  Array.prototype.forEach.call(svg.querySelectorAll(".mride"), function (r) {
    const sel = r.getAttribute("data-path");
    let p = null;
    try { p = sel ? svg.querySelector(sel) : null; } catch (e) { p = null; }
    if (!p || !p.getTotalLength) return;
    const len = p.getTotalLength();
    const loop = r.getAttribute("data-loop") === "1";
    const rest = r.hasAttribute("data-rest") ? Number(r.getAttribute("data-rest")) : 1;
    const end = p.getPointAtLength(len * rest);
    const upto = loop ? 1 : rest;
    const ms = Number(r.getAttribute("data-ms")) || 6000;
    const fr = [];
    for (let s = 0; s <= 30; s++) {
      const t = s / 30, pt = p.getPointAtLength(len * upto * t);
      const f = { transform: "translate(" + (pt.x - end.x) + "px," + (pt.y - end.y) + "px)", offset: t };
      if (loop) f.opacity = t < 0.07 ? t / 0.07 : t > 0.93 ? (1 - t) / 0.07 : 1;
      fr.push(f);
    }
    add(r, fr, loop ? { duration: ms, iterations: Infinity, delay: motionDelay(r, say, total, base), easing: "linear" } : { duration: ms, delay: motionDelay(r, say, total, base), easing: "cubic-bezier(.3,.1,.4,1)", fill: "backwards" });
  });
  motionPins(svg.parentNode);
}

// Look-closer pins appear once the picture has finished building (never later than 7 seconds in).
function motionPins(stage) {
  try {
    if (!stage || !motionAllowed()) return;
    const svg = stage.querySelector("svg");
    if (!svg || !svg.__m || !svg.animate) return;
    let end = 1700;
    svg.__m.anims.forEach(function (a) {
      try { const t = a.effect.getComputedTiming(); if (isFinite(t.endTime)) end = Math.max(end, t.endTime); } catch (e) { /* ignore */ }
    });
    end = Math.min(end, 7000);
    Array.prototype.forEach.call(stage.querySelectorAll(".pin"), function (pin, k) {
      svg.__m.anims.push(pin.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: end - 400 + k * 120, easing: "ease-out", fill: "backwards" }));
    });
  } catch (e) { /* ignore */ }
}

function motionPlay(stage, b, idx) {
  try {
    if (!stage || !motionAllowed()) return;
    const svg = stage.querySelector("svg");
    if (!svg || !svg.animate) return;
    const m = motionPrep(svg);
    m.b = b || null;
    m.idx = idx || 0;
    motionStart(svg);
    if (typeof softSound === "function") softSound(svg, b);
  } catch (e) { /* motion must never break a lesson */ }
}

function motionReplay(stage) {
  try {
    if (!stage || !motionAllowed()) return;
    const svg = stage.querySelector("svg");
    if (svg && svg.__m) { svg.querySelectorAll(".mfly,.mflap").forEach(function (e) { e.style.animation = ""; }); motionStart(svg); }
  } catch (e) { /* ignore */ }
}

// Stops all movement on the picture and leaves it still, exactly as authored.
function motionStop(stage) {
  try {
    const svg = stage && stage.querySelector("svg");
    if (svg && svg.__m) { svg.__m.anims.forEach(function (a) { try { a.cancel(); } catch (e) { /* ignore */ } }); svg.__m.anims = []; }
    if (svg) svg.querySelectorAll(".mfly,.mflap").forEach(function (e) { e.style.animation = "none"; });
  } catch (e) { /* ignore */ }
}

// Finishes every running move at once. Used by tests and by anything that needs the resting picture.
function motionSettle(root) {
  try {
    Array.prototype.forEach.call((root || document).querySelectorAll("svg"), function (svg) {
      if (svg.__m) svg.__m.anims.forEach(function (a) { try { if (a.effect && a.effect.getTiming().iterations !== Infinity) a.finish(); } catch (e) { /* ignore */ } });
    });
  } catch (e) { /* ignore */ }
}
