// The time ribbon: an even-scale strip of years that can be scrolled with a finger.
// Every step along it is the same number of years, so long stretches look long.

function calLabel(y) {
  if (y < 0) return fmtInt(-y) + " BC";
  if (y === 0) return "AD 1";
  return "AD " + fmtInt(y);
}

// cfg: { from, to, ids: [event ids], focus: id to glide to, ppy: pixels per year }
function drawRibbon(el, cfg) {
  let fit = false, stop = function () {};
  function mount() {
    stop();
    stop = drawRibbonCore(el, Object.assign({}, cfg, { fit: fit, toggle: function () { fit = !fit; mount(); } }));
  }
  mount();
  return function () { stop(); };
}

function drawRibbonCore(el, cfg) {
  const now = new Date().getFullYear();
  const pad = 70, padR = 200;
  const ppy = cfg.fit ? Math.max(0.05, ((el.clientWidth || 700) - 40 - pad - padR) / (cfg.to - cfg.from)) : (cfg.ppy || 0.4);
  const from = cfg.from, to = cfg.to;
  const events = cfg.ids.map(function (id) {
    const e = timelineEvent(id);
    return e.id === "today" ? Object.assign({}, e, { y: now, calendar: String(now) }) : e;
  }).sort(function (a, b) { return a.y - b.y; });
  const W = Math.round((to - from) * ppy + pad + padR), H = 190, axis = 140;
  function xOf(y) { return Math.round(pad + (y - from) * ppy); }

  let ticks = "";
  const step = [500, 1000, 2000].filter(function (v) { return v * ppy >= 90; })[0] || 2000;
  for (let y = Math.ceil(from / step) * step; y <= to; y += step) {
    const x = xOf(y);
    ticks += '<line x1="' + x + '" y1="' + axis + '" x2="' + x + '" y2="' + (axis + 12) + '" stroke="#1d2b3a" stroke-width="2.5"/>' +
      '<text x="' + x + '" y="' + (axis + 32) + '" text-anchor="middle" style="font:700 15px var(--font-body);fill:#1d2b3a">' + esc(calLabel(y)) + "</text>";
  }
  for (let y = Math.ceil(from / 100) * 100; y <= to; y += 100) {
    if (y % step === 0) continue;
    const x = xOf(y);
    ticks += '<line x1="' + x + '" y1="' + axis + '" x2="' + x + '" y2="' + (axis + 6) + '" stroke="#1d2b3a" stroke-width="1.5"/>';
  }
  let marks = "";
  events.forEach(function (e, i) {
    const x = xOf(e.y), row = i % 2, cy = row === 0 ? 40 : 88;
    marks += '<g class="rb-ev" data-ev="' + e.id + '" tabindex="0" role="button" aria-label="' + esc(e.label + ", " + e.calendar) + '" style="cursor:pointer">' +
      '<line x1="' + x + '" y1="' + (cy + 20) + '" x2="' + x + '" y2="' + axis + '" stroke="' + e.color + '" stroke-width="3" stroke-dasharray="5 4"/>' +
      '<circle cx="' + x + '" cy="' + axis + '" r="7" fill="' + e.color + '" stroke="#1d2b3a" stroke-width="2.5"/>' +
      '<circle cx="' + x + '" cy="' + cy + '" r="21" fill="#fbfbf4" stroke="' + e.color + '" stroke-width="4"/>' +
      '<g transform="translate(' + (x - 15) + "," + (cy - 15) + ') scale(.3)" stroke="#1d2b3a" stroke-width="3" stroke-linejoin="round">' + e.icon + "</g>" +
      '<text x="' + (x + 28) + '" y="' + (cy - 2) + '" style="font:800 16px var(--font-body);fill:#1d2b3a">' + esc(e.label) + "</text>" +
      '<text x="' + (x + 28) + '" y="' + (cy + 17) + '" style="font:600 14px var(--font-body);fill:#4a5a6a">' + esc(e.calendar) + "</text></g>";
  });
  const svg = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="A ribbon of years from ' + esc(calLabel(from)) + " to today. Every step is the same number of years.\">" +
    '<rect x="' + xOf(from) + '" y="' + (axis - 5) + '" width="' + (xOf(to) - xOf(from)) + '" height="10" rx="5" fill="#d8c9a8" stroke="#1d2b3a" stroke-width="2.5"/>' +
    ticks + marks + "</svg>";

  el.innerHTML = '<div class="rb"><div class="rb-wrap"><div class="rb-scroll" id="rbs" tabindex="0" aria-label="Scrollable ribbon of years">' + svg +
    '</div><div class="rb-mid" aria-hidden="true"></div></div>' +
    '<div class="rb-bar"><button class="btn plain sm" id="rbl" type="button">Earlier</button>' +
    '<div class="rb-read" id="rbr" aria-live="off">Scroll along the ribbon</div>' +
    '<button class="btn plain sm" id="rbe" type="button">Later</button>' +
    '<button class="btn sm" id="rbz" type="button">' + (cfg.fit ? "Zoom in" : "See it all") + '</button></div>' +
    '<p class="rb-info" id="rbi" aria-live="polite">Tap a picture to read about it.</p></div>';

  const sc = el.querySelector("#rbs"), read = el.querySelector("#rbr"), info = el.querySelector("#rbi");
  let raf = 0, glide = false;

  function cw() { return sc.clientWidth || 700; }
  function centreYear() { return from + (sc.scrollLeft + cw() / 2 - pad) / ppy; }
  function updateRead() {
    const cy = centreYear();
    if (cy >= now - 4) { read.textContent = "Today, " + now; return; }
    if (cy < from) { read.textContent = "Long before this"; return; }
    const ago = now - cy;
    read.textContent = calLabel(Math.round(cy / 10) * 10 || 1) + ", about " + agoText(ago);
  }
  function stopGlide() { glide = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function scrollTo(x, ms) {
    stopGlide();
    const max = Math.max(0, W - cw());
    x = Math.max(0, Math.min(max, x));
    if (!ms || reduceMotion()) { sc.scrollLeft = x; updateRead(); return; }
    const x0 = sc.scrollLeft, t0 = performance.now();
    glide = true;
    (function step(ts) {
      if (!glide) return;
      const k = Math.min(1, ((ts || performance.now()) - t0) / ms);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      sc.scrollLeft = x0 + (x - x0) * e;
      updateRead();
      if (k < 1) raf = requestAnimationFrame(step); else glide = false;
    })(t0);
  }
  function show(id) {
    const e = events.filter(function (v) { return v.id === id; })[0];
    if (!e) return;
    sfx.tap();
    info.textContent = e.id === "today"
      ? "Today. This is where you are."
      : e.label + ", " + e.sub + ": " + e.calendar + ", about " + agoText(now - e.y) + ".";
  }
  function centreOn(id, ms) {
    const e = events.filter(function (v) { return v.id === id; })[0];
    if (e) scrollTo(xOf(e.y) - cw() / 2, ms);
  }

  sc.addEventListener("scroll", function () { if (!cfg.fit) updateRead(); });
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach(function (n) { sc.addEventListener(n, stopGlide, { passive: true }); });
  Array.prototype.forEach.call(el.querySelectorAll("[data-ev]"), function (g) {
    g.addEventListener("click", function () { show(g.getAttribute("data-ev")); });
    g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); show(g.getAttribute("data-ev")); } });
  });
  el.querySelector("#rbz").addEventListener("click", function () { sfx.tap(); cfg.toggle(); });
  el.querySelector("#rbl").addEventListener("click", function () { scrollTo(sc.scrollLeft - cw() * 0.7, 500); });
  el.querySelector("#rbe").addEventListener("click", function () { scrollTo(sc.scrollLeft + cw() * 0.7, 500); });

  // Start at today and glide back in time to the focus event.
  let timer = 0;
  if (cfg.fit) {
    sc.scrollLeft = 0;
    read.textContent = "Everything since " + calLabel(from);
    el.querySelector(".rb-mid").style.display = "none";
    info.textContent = "The whole ribbon. Look how far back the pyramids are.";
  } else scrollTo(W, 0);
  if (cfg.focus && !cfg.fit) {
    if (reduceMotion()) centreOn(cfg.focus, 0);
    else timer = setTimeout(function () { centreOn(cfg.focus, 3200); show(cfg.focus); }, 700);
  }
  return function () { clearTimeout(timer); stopGlide(); };
}

// A small fixed picture of the same idea, used to show the answer to a question.
function ribbonCompareSVG() {
  const y1 = -2500, y2 = 900, y3 = 2026, x0 = 40, x1 = 360, k = (x1 - x0) / (y3 - y1);
  const xa = x0, xb = Math.round(x0 + (y2 - y1) * k), xc = x1;
  return '<svg viewBox="0 0 400 200" role="img" aria-label="A ribbon of years. The Giza pyramids are far to the left. Chichen Itza is much closer to today on the right.">' +
    '<rect x="' + xa + '" y="96" width="' + (xc - xa) + '" height="10" rx="5" fill="#d8c9a8" stroke="#1d2b3a" stroke-width="2.5"/>' +
    '<circle cx="' + xa + '" cy="101" r="8" fill="#17856b" stroke="#1d2b3a" stroke-width="2.5"/>' +
    '<circle cx="' + xb + '" cy="101" r="8" fill="#c8761f" stroke="#1d2b3a" stroke-width="2.5"/>' +
    '<circle cx="' + xc + '" cy="101" r="8" fill="#2f5fd0" stroke="#1d2b3a" stroke-width="2.5"/>' +
    '<text class="svgt" x="' + xa + '" y="128" text-anchor="middle" style="font-size:15px">Giza</text>' +
    '<text class="svgt" x="' + xb + '" y="128" text-anchor="middle" style="font-size:15px">Chichén Itzá</text>' +
    '<text class="svgt" x="' + xc + '" y="128" text-anchor="middle" style="font-size:15px">Today</text>' +
    '<path d="M' + xa + ' 76H' + xc + '" stroke="#17856b" stroke-width="4"/><path d="M' + xa + ' 68V84M' + xc + ' 68V84" stroke="#17856b" stroke-width="4"/>' +
    '<text class="svgt" x="' + Math.round((xa + xc) / 2) + '" y="58" text-anchor="middle" style="font-size:15px;fill:#17856b">Giza to today: about 4,500 years</text>' +
    '<path d="M' + xb + ' 150H' + xc + '" stroke="#c8761f" stroke-width="4"/><path d="M' + xb + ' 142V158M' + xc + ' 142V158" stroke="#c8761f" stroke-width="4"/>' +
    '<text class="svgt" x="392" y="182" text-anchor="end" style="font-size:15px;fill:#c8761f">Chichén Itzá to today: about 1,100 years</text></svg>';
}
