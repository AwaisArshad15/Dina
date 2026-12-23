// Time machine opening for a journey stop: pod and lever, time tunnel, spinning globe landing.

const ERA_ICONS = [
  { ago: 8, label: "Now", svg: '<rect x="34" y="12" width="32" height="76" rx="7" fill="#1d2b3a"/><rect x="38" y="20" width="24" height="56" rx="2" fill="#8ec9e8"/><circle cx="50" cy="82" r="3" fill="#fbfbf4"/>' },
  { ago: 150, label: "Steam trains", svg: '<rect x="14" y="40" width="46" height="26" rx="3" fill="#e86f6f"/><rect x="58" y="30" width="26" height="36" rx="2" fill="#2f5fd0"/><rect x="20" y="24" width="10" height="18" fill="#1d2b3a"/><circle cx="26" cy="72" r="9" fill="#1d2b3a"/><circle cx="48" cy="72" r="9" fill="#1d2b3a"/><circle cx="72" cy="72" r="9" fill="#1d2b3a"/><circle cx="22" cy="14" r="7" fill="#dfe6ea"/><circle cx="33" cy="8" r="6" fill="#dfe6ea"/>' },
  { ago: 500, label: "Tall ships", svg: '<path d="M14 62H86L76 80H24Z" fill="#8a6a4a"/><path d="M50 14V62" stroke="#1d2b3a" stroke-width="3"/><path d="M50 18L80 56H50Z" fill="#fbfbf4"/><path d="M48 24L24 56H48Z" fill="#fbfbf4"/><path d="M6 86Q20 80 34 86T62 86T94 86" fill="none" stroke="#4f9fc0" stroke-width="4"/>' },
  { ago: 950, label: "Castles", svg: '<rect x="14" y="36" width="72" height="50" fill="#b9bfc4"/><rect x="14" y="22" width="18" height="64" fill="#a3a9ae"/><rect x="68" y="22" width="18" height="64" fill="#a3a9ae"/><path d="M14 22h4v-6h4v6h4v-6h4v6h2M68 22h4v-6h4v6h4v-6h4v6h2" stroke="#a3a9ae" stroke-width="4" fill="none"/><path d="M42 86V62Q50 50 58 62V86Z" fill="#1d2b3a"/><path d="M50 22V6L64 11L50 16" fill="#e86f6f"/>' },
  { ago: 1950, label: "Romans", svg: '<rect x="22" y="12" width="56" height="9" fill="#e8dcc4"/><rect x="30" y="21" width="40" height="6" fill="#d8c9a8"/><rect x="34" y="27" width="32" height="50" fill="#efe5cf"/><path d="M42 27V77M50 27V77M58 27V77" stroke="#c9b88f" stroke-width="3"/><rect x="26" y="77" width="48" height="10" fill="#e8dcc4"/>' },
  { ago: 2450, label: "Ancient Greece", svg: '<path d="M10 38L50 14L90 38Z" fill="#efe5cf"/><rect x="14" y="40" width="72" height="7" fill="#e8dcc4"/><rect x="20" y="47" width="9" height="32" fill="#f6efdc"/><rect x="36" y="47" width="9" height="32" fill="#f6efdc"/><rect x="55" y="47" width="9" height="32" fill="#f6efdc"/><rect x="71" y="47" width="9" height="32" fill="#f6efdc"/><rect x="10" y="79" width="80" height="8" fill="#e8dcc4"/>' },
  { ago: 4400, label: "Pyramids", svg: '<path d="M6 84L50 14L94 84Z" fill="#e8c26a"/><path d="M50 14L94 84H62Z" fill="#cfa44a"/><path d="M18 64H70M28 50H62M38 36H56" stroke="#b78a35" stroke-width="2"/>' }
];

function eraImage(ic) {
  if (ic.img) return ic.img;
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g stroke="#1d2b3a" stroke-width="2.5" stroke-linejoin="round">' + ic.svg + "</g></svg>"
  );
  ic.img = img;
  return img;
}

function fmtInt(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function agoText(ago) {
  if (ago >= 1e6) {
    const m = ago / 1e6;
    return (m >= 10 ? fmtInt(m) : m.toFixed(1).replace(/\.0$/, "")) + " million years ago";
  }
  if (ago < 100) return Math.max(1, Math.round(ago)) + " years ago";
  if (ago < 1000) return fmtInt(Math.round(ago / 10) * 10) + " years ago";
  return fmtInt(Math.round(ago / 100) * 100) + " years ago";
}

function yearText(ago, nowYear) {
  if (ago > 10000) return agoText(ago);
  const cal = nowYear - ago;
  return cal >= 1 ? "Year " + Math.round(cal) : Math.round(1 - cal) + " BC";
}

function podSVG(year) {
  let rivets = "";
  for (let x = 150; x <= 370; x += 28) rivets += '<circle cx="' + x + '" cy="318" r="4" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/>';
  return '<svg class="pod" id="pod" viewBox="0 0 520 430" role="img" aria-label="A round time machine pod with a window, a year dial and a lever">' +
    '<ellipse cx="260" cy="410" rx="170" ry="14" fill="rgba(29,43,58,0.18)"/>' +
    '<g id="podbody">' +
    '<path d="M108 392C80 270 100 112 260 54C420 112 440 270 412 392Z" fill="#17856b" stroke="#1d2b3a" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M132 300C122 210 150 132 236 86C190 138 170 214 176 300Z" fill="#2aa88a" opacity="0.55"/>' +
    '<path d="M110 340H410" stroke="#1d2b3a" stroke-width="4"/>' +
    '<path d="M122 306H398" stroke="#1d2b3a" stroke-width="3" opacity="0.5"/>' + rivets +
    '<circle cx="260" cy="190" r="84" fill="#f0b429" stroke="#1d2b3a" stroke-width="5"/>' +
    '<circle cx="260" cy="190" r="68" fill="#10243a" stroke="#1d2b3a" stroke-width="4"/>' +
    '<clipPath id="podwin"><circle cx="260" cy="190" r="66"/></clipPath>' +
    '<g clip-path="url(#podwin)"><g id="swirl"><path d="M260 190m0 0a8 8 0 0 1 16 0a18 18 0 0 1-36 0a30 30 0 0 1 60 0a44 44 0 0 1-88 0a58 58 0 0 1 116 0" fill="none" stroke="#8ee3d0" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M260 190m0 0a10 10 0 0 0-20 0a24 24 0 0 0 48 0a38 38 0 0 0-76 0a52 52 0 0 0 104 0" fill="none" stroke="#f0b429" stroke-width="3" stroke-linecap="round" opacity="0.8"/></g></g>' +
    '<ellipse cx="236" cy="160" rx="16" ry="9" fill="#fbfbf4" opacity="0.35" transform="rotate(-30 236 160)"/>' +
    '<rect x="186" y="262" width="148" height="46" rx="8" fill="#1d2b3a"/>' +
    '<text id="podyear" x="260" y="296" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="800" font-size="30" fill="#f0b429">' + esc(year) + "</text>" +
    '<path d="M150 392H370" stroke="#1d2b3a" stroke-width="5"/>' +
    '<rect x="130" y="388" width="34" height="18" rx="5" fill="#1d2b3a"/><rect x="356" y="388" width="34" height="18" rx="5" fill="#1d2b3a"/>' +
    "</g>" +
    '<g id="leverwrap"><g id="leverbase"><rect x="378" y="190" width="60" height="150" rx="16" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="4"/>' +
    '<path d="M408 214A52 52 0 0 1 408 318" fill="none" stroke="#d9e0cc" stroke-width="10" stroke-linecap="round"/></g>' +
    '<g id="lever" role="button" tabindex="0" aria-label="Pull the lever to start the time machine" transform="rotate(-30 408 266)" style="cursor:grab;touch-action:none">' +
    '<rect x="402" y="176" width="12" height="90" rx="6" fill="#8a94a0" stroke="#1d2b3a" stroke-width="3.5"/>' +
    '<circle cx="408" cy="170" r="24" fill="#e86f6f" stroke="#1d2b3a" stroke-width="4"/>' +
    '<circle cx="400" cy="162" r="6" fill="#fbfbf4" opacity="0.6"/>' +
    '<circle cx="408" cy="170" r="58" fill="transparent"/></g>' +
    '<circle cx="408" cy="266" r="13" fill="#f0b429" stroke="#1d2b3a" stroke-width="4"/></g>' +
    "</svg>";
}

function runTimeTravel(stop, done) {
  const sub = subjectById("social");
  const nowYear = parseInt(today().slice(0, 4), 10);
  const W = 960, H = 540;
  const gaugeMax = Math.ceil(Math.log10(stop.ago) + 0.2);
  const reduce = reduceMotion();
  let raf = 0, alive = true, phase = "ready", started = false;
  const timers = [];

  function later(fn, ms) { const id = setTimeout(function () { if (alive) fn(); }, ms); timers.push(id); return id; }
  function cleanup() {
    alive = false;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    stopSpeech();
  }
  function leave() { cleanup(); renderHome(); }

  function shell() {
    show(
      '<div class="tm lesson" style="--c:' + sub.color + '">' +
      '<header class="lh"><button class="btn plain sm" id="tx">Leave</button><h2>Time machine</h2><button class="btn plain sm" id="tsk" style="visibility:hidden">Skip</button></header>' +
      '<div class="tm-stage" id="tms"></div><p class="cap" id="tmc"></p><div id="tma"></div></div>'
    );
    document.getElementById("tx").addEventListener("click", leave);
  }

  // Where-to list: the whole world by era, or Britain's own story in order.
  const BRITAIN_TRACK = ["skara", "mustfarm", "rome", "suttonhoo", "lindisfarne", "hastings", "tower", "magna", "roses", "tudors", "stuarts", "victorians", "crime", "leisure", "battleofbritain"];
  const BRITAIN_NOTE = { rome: "Romans in Britain", skara: "Stone Age Britain", mustfarm: "Bronze and Iron Age Britain" };
  const ERAS = [
    { max: Infinity, min: 10000, title: "Deep time and the first people", sub: "More than 10,000 years ago" },
    { max: 10000, min: 2800, title: "First farmers and first cities", sub: "About 10,000 to 2,800 years ago" },
    { max: 2800, min: 1700, title: "Greece, China and Rome", sub: "About 2,800 to 1,700 years ago" },
    { max: 1700, min: 1000, title: "The early Middle Ages", sub: "About 1,700 to 1,000 years ago" },
    { max: 1000, min: 0, title: "1066 and after", sub: "Less than 1,000 years ago" }
  ];
  let destView = "world";
  function destButton(x, extra) {
    const t = stopTopic(x), ts = topicState(t);
    const open = ts.verify || levelOf(t, ts.lvl);
    const note = !open ? "All levels done" : ts.plays === 0 ? "New" : "Level " + Math.min(ts.lvl, t.levels.length) + " next";
    return '<button class="btn dest' + (x.id === stop.id ? " on" : " plain") + '" data-go="' + x.id + '">' + '<span class="dthumb">' + stopThumb(x.id) + '</span>' + (extra ? '<span class="dstep">' + extra + "</span>" : "") + '<b>' + esc(x.title) + "</b><br><small>" + esc(x.agoText) + " · " + note + "</small></button>";
  }
  function drawDests() {
    const avail = STOPS.filter(function (x) { return !!stopTopic(x); });
    const britain = BRITAIN_TRACK.map(function (id) { return avail.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
    let h = '<div class="dview"><button class="btn sm ' + (destView === "world" ? "" : "plain") + '" data-view="world">The whole world</button><button class="btn sm ' + (destView === "britain" ? "" : "plain") + '" data-view="britain">Britain\'s story, step by step</button><button class="btn sm ' + (destView === "geo" ? "" : "plain") + '" data-view="geo">Geography: maps and places</button></div>';
    if (destView === "geo") {
      const gl = TOPICS.filter(function (t) { return t.geo; });
      const gnext = gl.filter(unfinished)[0];
      const GROUPS = [{ id: "maps", title: "Maps and places", sub: "Follow these in order." }, { id: "rocks", title: "Rocks and landscapes", sub: "How Earth's rocks form and change the land." }, { id: "citizen", title: "Citizenship", sub: "How people live and decide things together." }];
      h += '<p class="dnote">Lessons about maps, places and the world around us. Follow them in order within each group.</p><div class="dests">';
      GROUPS.forEach(function (g) {
        const list = gl.filter(function (t) { return (t.group || "maps") === g.id; });
        if (!list.length) return;
        h += '<div class="dera"><b>' + esc(g.title) + "</b><small>" + esc(g.sub) + "</small></div>" + list.map(function (t, i) {
          const ts = topicState(t), open = ts.verify || levelOf(t, ts.lvl);
          const note = !open ? "All levels done" : ts.plays === 0 ? "New" : "Level " + Math.min(ts.lvl, t.levels.length) + " next";
          return '<button class="btn dest geo plain" data-geo="' + t.id + '"><span class="dthumb">' + topicThumb(t.id) + '</span><span class="dstep">Step ' + (i + 1) + " of " + list.length + (gnext && gnext.id === t.id ? " · Start here" : "") + "</span><b>" + esc(t.title) + "</b><br><small>" + esc(t.strand) + " · " + note + "</small></button>";
        }).join("");
      });
      h += "</div>";
    } else if (destView === "britain") {
      const next = britain.filter(function (x) { const t = stopTopic(x), ts = topicState(t); return ts.verify || levelOf(t, ts.lvl); })[0];
      h += '<p class="dnote">Follow these in order, from the oldest to the newest. Each one is a step in the story of Britain.</p><div class="dests">' + britain.map(function (x, i) {
        return destButton(x, "Step " + (i + 1) + " of " + britain.length + (next && next.id === x.id ? " · Start here" : "") + (BRITAIN_NOTE[x.id] ? " · " + BRITAIN_NOTE[x.id] : ""));
      }).join("") + "</div>";
    } else {
      h += '<div class="dests">';
      ERAS.forEach(function (e) {
        const list = avail.filter(function (x) { return x.ago >= e.min && x.ago < e.max; });
        if (!list.length) return;
        h += '<div class="dera"><b>' + esc(e.title) + "</b><small>" + esc(e.sub) + "</small></div>" + list.map(function (x) {
          const bi = britain.indexOf(x);
          return destButton(x, bi >= 0 ? "Britain · step " + (bi + 1) : "");
        }).join("");
      });
      h += "</div>";
    }
    document.getElementById("tma").innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll("#tma [data-go]"), function (b) {
      b.addEventListener("click", function () { const id = b.getAttribute("data-go"); cleanup(); startJourney(id); });
    });
    Array.prototype.forEach.call(document.querySelectorAll("#tma [data-geo]"), function (b) {
      b.addEventListener("click", function () { const id = b.getAttribute("data-geo"); cleanup(); startTopic(TOPICS.filter(function (t) { return t.id === id; })[0]); });
    });
    Array.prototype.forEach.call(document.querySelectorAll("#tma [data-view]"), function (b) {
      b.addEventListener("click", function () { destView = b.getAttribute("data-view"); drawDests(); });
    });
  }

  // Phase 1: the pod and the lever.
  function ready() {
    phase = "ready";
    shell();
    const stage = document.getElementById("tms");
    stage.innerHTML = '<div class="tm-ready"><div class="tm-guide"><div class="bubble sm">Destination: <b>' + esc(stop.title) + '</b>. Pick any place below, then pull the lever!</div><div class="guide mid">' + guideSVG() + "</div></div>" + podSVG(String(nowYear)) + "</div>";
    document.getElementById("tmc").textContent = "Choose where to go. Then drag the red lever down.";
    const suggested = pickStop();
    drawDests();
    speak("Where shall we go? Tap a place, then pull the lever to start the time machine. You are going to " + stop.title + ".");
    const lever = document.getElementById("lever");
    const svg = document.getElementById("pod");
    let angle = -30, dragging = false, moved = false;

    function setAngle(a) {
      angle = Math.max(-30, Math.min(120, a));
      lever.setAttribute("transform", "rotate(" + angle + " 408 266)");
    }
    function pointerAngle(ev) {
      const pt = svg.createSVGPoint();
      pt.x = ev.clientX; pt.y = ev.clientY;
      const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      return Math.atan2(p.x - 408, -(p.y - 266)) * 180 / Math.PI;
    }
    function pull() {
      if (started) return;
      started = true;
      sfx.clunk();
      const from = angle, t0 = performance.now();
      (function step(now) {
        if (!alive) return;
        const k = Math.min(1, (now - t0) / 350);
        setAngle(from + (120 - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step); else shake();
      })(t0);
    }
    function shake() {
      document.getElementById("tmc").textContent = "Hold on tight.";
      if (reduce) { later(globe, 200); return; }
      svg.classList.add("shake");
      document.getElementById("swirl").classList.add("spin");
      sfx.whoosh(6.2);
      const yr = document.getElementById("podyear");
      const t0 = performance.now();
      (function tick(now) {
        if (!alive || phase !== "ready") return;
        const k = Math.min(1, (now - t0) / 1100);
        yr.textContent = String(Math.round(nowYear - k * k * 400));
        if (k < 1) requestAnimationFrame(tick);
      })(t0);
      later(tunnel, 1200);
    }
    lever.addEventListener("pointerdown", function (ev) {
      if (started) return;
      dragging = true; moved = false;
      try { lever.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
      ev.preventDefault();
    });
    lever.addEventListener("pointermove", function (ev) {
      if (!dragging || started) return;
      moved = true;
      let a = pointerAngle(ev);
      if (a < -90) a += 360;
      setAngle(a);
      if (angle >= 100) { dragging = false; pull(); }
    });
    lever.addEventListener("pointerup", function () {
      if (!dragging || started) return;
      dragging = false;
      if (!moved) { pull(); return; }
      const from = angle, t0 = performance.now();
      (function back(now) {
        if (!alive || started) return;
        const k = Math.min(1, (now - t0) / 250);
        setAngle(from + (-30 - from) * k);
        if (k < 1) requestAnimationFrame(back);
      })(t0);
    });
    lever.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pull(); }
    });
  }

  // Phase 2: the time tunnel with a year counter and a time gauge.
  function tunnel() {
    phase = "tunnel";
    stopSpeech();
    const stage = document.getElementById("tms");
    let ticks = "";
    for (let k = 0; k <= gaugeMax; k++) {
      const label = k === 0 ? "Today" : k >= 6 ? Math.pow(10, k - 6) + " million" : fmtInt(Math.pow(10, k));
      ticks += '<span class="tick" style="left:' + (k / gaugeMax * 100).toFixed(1) + '%"><i></i>' + label + "</span>";
    }
    stage.innerHTML = '<div class="tm-tun"><canvas id="tnl"></canvas>' +
      '<div class="tm-hud"><div class="tm-year" id="ty">' + nowYear + '</div><div class="tm-ago" id="tago">going back in time</div></div>' +
      '<div class="tm-gauge"><div class="track">' + ticks + '<span class="marker" id="tmk"></span></div></div>' +
      '<div class="tm-flash" id="tfl"></div></div>';
    document.getElementById("tmc").textContent = "";
    const sk = document.getElementById("tsk");
    sk.style.visibility = "visible";
    sk.addEventListener("click", function () { if (phase === "tunnel") globe(true); });

    const cv = document.getElementById("tnl");
    if (!CANVAS_OK) { later(function () { globe(); }, 1500); return; }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const R = Math.hypot(W, H) / 2, cx = W / 2, cy = H * 0.46;
    const D = 6000;
    const ty = document.getElementById("ty"), tago = document.getElementById("tago"), tmk = document.getElementById("tmk"), tfl = document.getElementById("tfl");
    const rings = [], streaks = [], pages = [], icons = [];
    for (let i = 0; i < 12; i++) rings.push(i / 12);
    for (let i = 0; i < 110; i++) streaks.push({ a: Math.random() * 6.283, d: Math.random(), l: 0.04 + Math.random() * 0.16, v: 0.4 + Math.random() * 0.9 });
    for (let i = 0; i < 9; i++) pages.push({ a: Math.random() * 6.283, d: i / 9, r: Math.random() * 2 - 1, n: "" });
    const eras = ERA_ICONS.filter(function (e) { return e.ago < stop.ago * 0.995; });
    eras.forEach(eraImage);
    let nextEra = 0, last = performance.now(), t0 = last, side = 1, ang = 0;

    function frame(now) {
      if (!alive || phase !== "tunnel") return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = Math.min(1, (now - t0) / D);
      const e = k * k * (3 - 2 * k);
      const speed = 0.35 + 5.5 * Math.sin(Math.PI * Math.min(1, k * 1.05)) ;
      const logAgo = e * Math.log10(stop.ago);
      const ago = Math.pow(10, logAgo);
      ang -= dt * (1 + speed * 2.2);

      const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, R);
      bg.addColorStop(0, "#1f8a7c"); bg.addColorStop(0.3, "#12394f"); bg.addColorStop(1, "#08121f");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = "#8ee3d0"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, 6.283); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 62, Math.sin(a) * 62); ctx.lineTo(Math.cos(a) * 72, Math.sin(a) * 72); ctx.stroke();
      }
      ctx.lineCap = "round"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang * 0.4 - 1.57) * 38, Math.sin(ang * 0.4 - 1.57) * 38); ctx.stroke();
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang - 1.57) * 58, Math.sin(ang - 1.57) * 58); ctx.stroke();
      ctx.restore();

      ctx.lineCap = "round";
      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        s.d += dt * s.v * (0.15 + speed * 0.5);
        if (s.d > 1) { s.d = 0.02; s.a = Math.random() * 6.283; }
        const d2 = s.d + s.l * (0.3 + speed * 0.5);
        ctx.strokeStyle = "rgba(255,255,255," + (0.12 + s.d * 0.6).toFixed(2) + ")";
        ctx.lineWidth = 1 + s.d * 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(s.a) * s.d * R, cy + Math.sin(s.a) * s.d * R);
        ctx.lineTo(cx + Math.cos(s.a) * d2 * R, cy + Math.sin(s.a) * d2 * R);
        ctx.stroke();
      }
      const cols = ["240,180,41", "255,255,255", "142,227,208"];
      for (let i = 0; i < rings.length; i++) {
        rings[i] = (rings[i] + dt * (0.04 + speed * 0.16)) % 1;
        const z = rings[i], r = 30 + z * z * R * 1.1;
        ctx.strokeStyle = "rgba(" + cols[i % 3] + "," + (Math.min(1, z * 2) * 0.7).toFixed(2) + ")";
        ctx.lineWidth = 1 + z * z * 11;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.stroke();
      }
      const calNow = nowYear - ago;
      for (let i = 0; i < pages.length; i++) {
        const p = pages[i];
        p.d += dt * (0.1 + speed * 0.22);
        if (p.d > 1.05) { p.d = 0.05; p.a = Math.random() * 6.283; p.r = Math.random() * 2 - 1; p.n = ago <= 10000 ? String(Math.max(1, Math.round(Math.abs(calNow < 1 ? 1 - calNow : calNow)))) : ""; }
        const sc = 0.25 + p.d * 1.5, dd = Math.pow(p.d, 1.5);
        ctx.save();
        ctx.translate(cx + Math.cos(p.a) * dd * R * 0.9, cy + Math.sin(p.a) * dd * R * 0.9);
        ctx.rotate(p.r * p.d * 2.5);
        ctx.scale(sc, sc);
        ctx.globalAlpha = Math.min(1, p.d * 4) * (p.d > 0.9 ? (1.05 - p.d) / 0.15 : 1);
        ctx.fillStyle = "#fbfbf4"; ctx.strokeStyle = "#1d2b3a"; ctx.lineWidth = 3;
        ctx.fillRect(-24, -30, 48, 60); ctx.strokeRect(-24, -30, 48, 60);
        ctx.fillStyle = "#e86f6f"; ctx.fillRect(-24, -30, 48, 14);
        ctx.fillStyle = "#1d2b3a"; ctx.font = '700 17px Nunito, sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(p.n, 0, 6);
        ctx.restore();
      }
      while (nextEra < eras.length && ago >= eras[nextEra].ago) {
        icons.push({ ic: eras[nextEra], d: 0, side: side, ang: 0.15 + Math.random() * 0.25 });
        side = -side; nextEra++;
      }
      for (let i = icons.length - 1; i >= 0; i--) {
        const o = icons[i];
        o.d += dt / 1.9;
        if (o.d > 1) { icons.splice(i, 1); continue; }
        const dd = Math.pow(o.d, 1.5);
        const x = cx + o.side * dd * W * 0.5, y = cy - Math.sin(o.ang * 3) * dd * H * 0.45 + dd * 30;
        const size = 40 + o.d * o.d * 230;
        ctx.save();
        ctx.globalAlpha = Math.min(1, o.d * 6) * (o.d > 0.8 ? (1 - o.d) / 0.2 : 1);
        ctx.translate(x, y);
        ctx.rotate(o.side * (1 - o.d) * 0.25);
        const img = eraImage(o.ic);
        if (img.complete) ctx.drawImage(img, -size / 2, -size / 2, size, size);
        ctx.font = "700 " + Math.round(18 + o.d * 22) + 'px "Patrick Hand", sans-serif';
        ctx.textAlign = "center";
        ctx.lineWidth = 6; ctx.strokeStyle = "#08121f"; ctx.fillStyle = "#fbfbf4";
        ctx.strokeText(o.ic.label, 0, size / 2 + 10);
        ctx.fillText(o.ic.label, 0, size / 2 + 10);
        ctx.restore();
      }
      const vg = ctx.createRadialGradient(cx, cy, R * 0.45, cx, cy, R);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.45)");
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

      const shown = k > 0.97 ? stop.calendar : yearText(ago, nowYear);
      if (ty.textContent !== shown) ty.textContent = shown;
      const sub2 = k > 0.97 ? stop.agoText : (ago <= 10000 ? agoText(ago) : "");
      if (tago.textContent !== sub2) tago.textContent = sub2;
      tmk.style.left = (logAgo / gaugeMax * 100).toFixed(2) + "%";
      tfl.style.opacity = k > 0.93 ? String((k - 0.93) / 0.07) : "0";
      if (k >= 1) { globe(); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  // Phase 3: the globe spins, slows and lands on the stop.
  function globe(skipped) {
    if (phase === "globe") return;
    phase = "globe";
    cancelAnimationFrame(raf);
    sfx.arrive();
    const stage = document.getElementById("tms");
    document.getElementById("tsk").style.visibility = "hidden";
    stage.innerHTML = '<div class="tm-globe"><canvas id="gl"></canvas>' +
      '<div class="tm-place" id="tpl"><div class="pl1">' + esc(stop.place) + '</div><div class="pl2">' + esc(stop.title) + " &middot; " + esc(stop.calendar) + " &middot; " + esc(stop.agoText) + "</div></div></div>";
    document.getElementById("tmc").textContent = "";
    const ls = document.getElementById("tma");
    function arrived() {
      document.getElementById("tpl").classList.add("on");
      document.getElementById("tmc").textContent = stop.arrive;
      speak(stop.arrive);
      ls.innerHTML = '<nav class="nav"><button class="btn" id="tgo">Step out of the pod</button></nav>';
      document.getElementById("tgo").addEventListener("click", function () { sfx.tap(); cleanup(); done(); });
    }
    if (!CANVAS_OK) { arrived(); return; }
    const GW = 960, GH = 540, scale0 = 250, scale1 = 640;
    const g = makeGlobe(document.getElementById("gl"), GW, GH);
    const T_SPIN = skipped || reduce ? 0 : 3000, T_DROP = skipped || reduce ? 0 : 600, T_ZOOM = skipped || reduce ? 0 : 1700;
    const tStart = performance.now();
    let shownArrived = false;
    const ease = function (x) { return 1 - Math.pow(1 - x, 3); };
    const inOut = function (x) { return x * x * (3 - 2 * x); };
    function f(now) {
      if (!alive || phase !== "globe") return;
      const el = now - tStart;
      let lon, lat, sc, drop;
      const spin = T_SPIN ? Math.min(1, el / T_SPIN) : 1;
      lon = stop.lon + 640 * (1 - ease(spin));
      lat = stop.lat * inOut(Math.max(0, Math.min(1, (spin - 0.35) / 0.65)));
      const dr = T_DROP ? Math.max(0, Math.min(1, (el - T_SPIN) / T_DROP)) : 1;
      drop = dr < 1 ? dr * dr : 1;
      const z = T_ZOOM ? Math.max(0, Math.min(1, (el - T_SPIN - T_DROP - 300) / T_ZOOM)) : 1;
      sc = scale0 + (scale1 - scale0) * inOut(z);
      g.draw(lon, lat, sc, spin >= 1 || !T_SPIN ? { lon: stop.lon, lat: stop.lat, drop: drop } : null, el);
      if (!shownArrived && z >= 1) { shownArrived = true; arrived(); }
      raf = requestAnimationFrame(f);
    }
    raf = requestAnimationFrame(f);
  }

  ready();
  return { cleanup: cleanup, skipToGlobe: function () { globe(true); } };
}
