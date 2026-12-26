// Interactions for lesson beats. Each function returns a lesson beat (say + draw) and locks Next until the child has done the job.
//   ixSlide  drag a slider through stages of one picture (seasons, build stages, hours of a battle)
//   ixRoute  a journey on an atlas map, stop by stop, with a clock (a voyage, a march, a trade route)
//   ixCut    peel the layers of a cutaway (a house, a grave, a ship, a keep)
//   ixDig    brush away earth to find things, then read what each find tells us
//   ixBuild  put the parts of something together in the right order
//   ixRead   pan along a long strip and tap the details (a tapestry, a frieze, a street)
// Tests call stage.__ixAuto() to finish the job the way a child would.

function ixLock(done) { const nx = document.getElementById("nx"); if (nx) nx.disabled = !done; }

function ixSvg(c) {
  // A picture from { open, base, cap }: open is markup up to the first layer, base the fixed parts, cap the title pill.
  return c.open + (c.base || "") + (c.layers || "") + kCap(c.cap || "");
}

// ---------- SLIDE ----------
// cfg: { say, stops: [{ label, note, svg }], hint, startAt }. svg may be a function.
function ixSlide(cfg) {
  return {
    say: cfg.say,
    ix: cfg,
    draw: function (el) {
      const n = cfg.stops.length, seen = {};
      let k = cfg.startAt || 0, timer = 0, playing = false;
      el.innerHTML = '<div class="ix"><div class="ix-pic" id="ix-pic"></div><div class="ix-ctl"><input id="ix-r" type="range" min="0" max="' + (n - 1) + '" step="1" value="' + k + '" aria-label="' + esc(cfg.hint || "Slide to change the picture") + '">' +
        '<div class="ix-ticks">' + cfg.stops.map(function (s, i) { return '<button class="ix-tick" data-i="' + i + '">' + esc(s.label) + "</button>"; }).join("") + "</div></div>" +
        '<p class="ix-note" id="ix-n" aria-live="polite"></p><div class="ix-row"><button class="btn plain sm" id="ix-pl">Play it</button><span class="ix-prog" id="ix-pg"></span></div></div>';
      const pic = el.querySelector("#ix-pic"), r = el.querySelector("#ix-r"), note = el.querySelector("#ix-n"), pl = el.querySelector("#ix-pl"), pg = el.querySelector("#ix-pg");
      function count() { return Object.keys(seen).length; }
      function show(i, say) {
        k = Math.max(0, Math.min(n - 1, i));
        r.value = k;
        const s = cfg.stops[k];
        pic.innerHTML = typeof s.svg === "function" ? s.svg(k) : s.svg;
        motionPlay(pic, { say: s.note || "" }, k);
        note.innerHTML = "<b>" + esc(s.label) + ".</b> " + esc(s.note || "");
        Array.prototype.forEach.call(el.querySelectorAll(".ix-tick"), function (t) { t.classList.toggle("on", Number(t.getAttribute("data-i")) === k); });
        seen[k] = true;
        pg.textContent = count() < n ? "Seen " + count() + " of " + n + " stages" : "You saw every stage.";
        ixLock(count() >= n);
        if (say && s.note) speak(s.label + ". " + s.note);
      }
      function halt() { playing = false; clearTimeout(timer); pl.textContent = "Play it"; }
      function tick() {
        if (!playing) return;
        if (k >= n - 1) { halt(); return; }
        show(k + 1, true);
        timer = setTimeout(tick, Math.max(4200, (cfg.stops[k].note || "").length * 80 + 2400));
      }
      r.addEventListener("input", function () { halt(); show(Number(r.value), true); });
      Array.prototype.forEach.call(el.querySelectorAll(".ix-tick"), function (t) { t.addEventListener("click", function () { halt(); show(Number(t.getAttribute("data-i")), true); }); });
      pl.addEventListener("click", function () {
        if (playing) { halt(); return; }
        if (k >= n - 1) show(0, true);
        playing = true; pl.textContent = "Pause";
        timer = setTimeout(tick, Math.max(4200, (cfg.stops[k].note || "").length * 80 + 2400));
      });
      el.__ixAuto = function () { for (let i = 0; i < n; i++) seen[i] = true; show(n - 1, false); };
      show(k, false);
      return function () { halt(); };
    }
  };
}

// ---------- ROUTE ----------
// cfg: { say, map: atlasMap config, route: [{ lon, lat, t, day, note }], cap, unit }
function ixRoute(cfg) {
  let m = null;
  function ensure() { if (!m) m = atlasMap(cfg.map); return m; }
  const stops = cfg.route.map(function (pt, i) {
    return {
      label: pt.t,
      note: (pt.day != null ? (cfg.unit || "Day") + " " + pt.day + ". " : "") + (pt.note || ""),
      svg: function () {
        const a = ensure();
        const xy = cfg.route.map(function (q) { return a.xy(q.lon, q.lat); });
        const done = xy.slice(0, i + 1), rest = xy.slice(i);
        let o = a.open;
        o += '<path d="M' + xy.map(function (p) { return p.join(" "); }).join("L") + '" fill="none" stroke="#1d2b3a" stroke-width="1" stroke-dasharray="2 4" opacity=".4" stroke-linecap="round"/>';
        if (done.length > 1) o += '<path class="mdraw" d="M' + done.map(function (p) { return p.join(" "); }).join("L") + '" fill="none" stroke="#c8432f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
        xy.forEach(function (p, j) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (j === i ? 0 : 3) + '" fill="' + (j < i ? "#c8432f" : "#fbfbf4") + '" stroke="#1d2b3a" stroke-width="1.2"/>'; });
        const here = xy[i];
        o += cfg.marker ? cfg.marker(here[0], here[1], i) : kBoat(here[0], here[1] + 3, 0.7, 1);
        o += '<text class="svgt" x="' + here[0] + '" y="' + (here[1] < 64 ? here[1] + 18 : here[1] - 22) + '" text-anchor="middle" style="font-size:12px;paint-order:stroke;stroke:#fbfbf4;stroke-width:3.5px;stroke-linejoin:round">' + esc(pt.t) + "</text>";
        return o + a.close(cfg.cap);
      }
    };
  });
  return ixSlide({ say: cfg.say, stops: stops, hint: "Slide along the journey" });
}

// ---------- CUT ----------
// cfg: { say, open, base, layers: [{ label, text, frag }], cap }. Layers are drawn over the base; peeling one lifts it away.
function ixCut(cfg) {
  return {
    say: cfg.say,
    ixKind: "cut",
    draw: function (el) {
      const n = cfg.layers.length, peeled = {};
      const body = cfg.open + (cfg.base || "") + cfg.layers.map(function (L, i) { return '<g class="cutl" data-i="' + i + '">' + L.frag + "</g>"; }).join("") + kCap(cfg.cap || "");
      el.innerHTML = '<div class="ix"><div class="ix-pic" id="ix-pic">' + body + '</div><div class="ix-row" id="ix-btns">' +
        cfg.layers.map(function (L, i) { return '<button class="btn plain sm ix-peel" data-i="' + i + '">Peel off: ' + esc(L.label) + "</button>"; }).join("") +
        '</div><p class="ix-note" id="ix-n" aria-live="polite"></p><p class="ix-prog" id="ix-pg"></p></div>';
      const pic = el.querySelector("#ix-pic"), note = el.querySelector("#ix-n"), pg = el.querySelector("#ix-pg");
      function count() { return Object.keys(peeled).filter(function (x) { return peeled[x]; }).length; }
      function toggle(i, say) {
        const g = pic.querySelector('.cutl[data-i="' + i + '"]');
        const b = el.querySelector('.ix-peel[data-i="' + i + '"]');
        peeled[i] = !peeled[i];
        if (peeled[i]) { g.classList.add("off"); b.textContent = "Put back: " + cfg.layers[i].label; sfx.good(); note.innerHTML = "<b>" + esc(cfg.layers[i].label) + ".</b> " + esc(cfg.layers[i].text); if (say) speak(cfg.layers[i].text); }
        else { g.classList.remove("off"); b.textContent = "Peel off: " + cfg.layers[i].label; sfx.tap(); }
        pg.textContent = count() < n ? "Peeled " + count() + " of " + n + " layers" : "You looked inside.";
        ixLock(count() >= n);
      }
      Array.prototype.forEach.call(el.querySelectorAll(".ix-peel"), function (b) { b.addEventListener("click", function () { toggle(Number(b.getAttribute("data-i")), true); }); });
      el.__ixAuto = function () { for (let i = 0; i < n; i++) if (!peeled[i]) toggle(i, false); };
      pg.textContent = "Peeled 0 of " + n + " layers";
      ixLock(false);
      return null;
    }
  };
}

// ---------- DIG ----------
// cfg: { say, open, base, cols, rows, finds: [{ cells: [[c,r]], label, text }], earth, cap }
function ixDig(cfg) {
  return {
    say: cfg.say,
    ixKind: "dig",
    draw: function (el) {
      const W = 400, H = 210, cw = W / cfg.cols, ch = H / cfg.rows;
      const gone = {}, found = {};
      let cells = "";
      for (let r = 0; r < cfg.rows; r++) for (let c = 0; c < cfg.cols; c++) {
        const shade = ((c * 7 + r * 13) % 5) * 3;
        cells += '<rect class="dig-c" data-c="' + c + '" data-r="' + r + '" x="' + (c * cw).toFixed(1) + '" y="' + (r * ch).toFixed(1) + '" width="' + (cw + 0.6).toFixed(1) + '" height="' + (ch + 0.6).toFixed(1) + '" fill="' + (cfg.earth || "#9a7b52") + '" stroke="#6d5535" stroke-width="0.6" style="filter:brightness(' + (1 + (shade - 6) / 100) + ')"/>';
      }
      el.innerHTML = '<div class="ix"><div class="ix-pic" id="ix-pic">' + cfg.open + (cfg.base || "") + cells + kCap(cfg.cap || "") + '</div>' +
        '<p class="ix-note" id="ix-n" aria-live="polite">Brush away the earth. Tap or drag across it.</p><ul class="ix-list" id="ix-l"></ul><p class="ix-prog" id="ix-pg"></p></div>';
      const pic = el.querySelector("#ix-pic"), note = el.querySelector("#ix-n"), list = el.querySelector("#ix-l"), pg = el.querySelector("#ix-pg");
      function nFound() { return Object.keys(found).length; }
      function clear(c, r, say) {
        const key = c + "," + r;
        if (gone[key]) return;
        gone[key] = true;
        const rc = pic.querySelector('.dig-c[data-c="' + c + '"][data-r="' + r + '"]');
        if (rc) { rc.classList.add("gone"); setTimeout(function () { if (rc.parentNode) rc.parentNode.removeChild(rc); }, 420); }
        cfg.finds.forEach(function (f, i) {
          if (found[i]) return;
          if (f.cells.every(function (q) { return gone[q[0] + "," + q[1]]; })) {
            found[i] = true;
            sfx.good();
            note.innerHTML = "<b>You found: " + esc(f.label) + ".</b> " + esc(f.text);
            list.insertAdjacentHTML("beforeend", "<li><b>" + esc(f.label) + ":</b> " + esc(f.text) + "</li>");
            if (say) speak(f.label + ". " + f.text);
          }
        });
        pg.textContent = nFound() < cfg.finds.length ? "Found " + nFound() + " of " + cfg.finds.length + " things" : "You found everything.";
        ixLock(nFound() >= cfg.finds.length);
      }
      let down = false;
      pic.addEventListener("pointerdown", function (e) { down = true; hit(e); });
      pic.addEventListener("pointermove", function (e) { if (down) hit(e); });
      window.addEventListener("pointerup", function up() { down = false; if (!el.isConnected) window.removeEventListener("pointerup", up); });
      function hit(e) {
        const t = e.target;
        if (t && t.classList && t.classList.contains("dig-c")) clear(Number(t.getAttribute("data-c")), Number(t.getAttribute("data-r")), true);
      }
      Array.prototype.forEach.call(pic.querySelectorAll(".dig-c"), function (rc) {
        rc.addEventListener("click", function () { clear(Number(rc.getAttribute("data-c")), Number(rc.getAttribute("data-r")), true); });
      });
      el.__ixAuto = function () { cfg.finds.forEach(function (f) { f.cells.forEach(function (q) { clear(q[0], q[1], false); }); }); };
      pg.textContent = "Found 0 of " + cfg.finds.length + " things";
      ixLock(false);
      return null;
    }
  };
}

// ---------- BUILD ----------
// cfg: { say, open, base, parts: [{ label, text, frag }], cap }. Tiles are shuffled. Tap them in the order they happen or are built.
function ixBuild(cfg) {
  return {
    say: cfg.say,
    ixKind: "build",
    draw: function (el) {
      const n = cfg.parts.length;
      let next = 0;
      const order = shuffle(cfg.parts.map(function (_, i) { return i; }));
      if (order.every(function (v, i) { return v === i; })) order.reverse();
      const body = cfg.open + (cfg.base || "") + cfg.parts.map(function (p, i) { return '<g class="bld" data-i="' + i + '">' + p.frag + "</g>"; }).join("") + kCap(cfg.cap || "");
      el.innerHTML = '<div class="ix"><div class="ix-pic" id="ix-pic">' + body + '</div><p class="ix-note" id="ix-n" aria-live="polite">' + esc(cfg.prompt || "Tap the steps in the right order.") + '</p><div class="ix-row" id="ix-pool">' +
        order.map(function (i) { return '<button class="btn plain ix-tile" data-i="' + i + '">' + esc(cfg.parts[i].label) + "</button>"; }).join("") + '</div><p class="ix-prog" id="ix-pg"></p></div>';
      const pic = el.querySelector("#ix-pic"), note = el.querySelector("#ix-n"), pool = el.querySelector("#ix-pool"), pg = el.querySelector("#ix-pg");
      function place(i, say) {
        const g = pic.querySelector('.bld[data-i="' + i + '"]');
        if (g) g.classList.add("on");
        const t = pool.querySelector('.ix-tile[data-i="' + i + '"]');
        if (t) t.parentNode.removeChild(t);
        next++;
        sfx.good();
        note.innerHTML = "<b>" + esc(cfg.parts[i].label) + ".</b> " + esc(cfg.parts[i].text);
        if (say) speak(cfg.parts[i].text);
        pg.textContent = next < n ? "Step " + next + " of " + n + " done" : "All " + n + " steps done.";
        ixLock(next >= n);
      }
      Array.prototype.forEach.call(pool.querySelectorAll(".ix-tile"), function (t) {
        t.addEventListener("click", function () {
          const i = Number(t.getAttribute("data-i"));
          if (i === next) place(i, true);
          else { sfx.nope(); t.classList.add("shake"); setTimeout(function () { t.classList.remove("shake"); }, 400); note.textContent = cfg.hint || "Not yet. What has to happen first?"; }
        });
      });
      el.__ixAuto = function () { while (next < n) place(next, false); };
      pg.textContent = "Step 0 of " + n + " done";
      ixLock(false);
      return null;
    }
  };
}

// ---------- READ ----------
// cfg: { say, w, frag, spots: [{ x, y, label, text }], cap, alt }. The picture is w units wide (400 fits the screen) and scrolls sideways.
function ixRead(cfg) {
  return {
    say: cfg.say,
    ixKind: "read",
    draw: function (el) {
      const W = cfg.w, seen = {};
      const sp = cfg.spots.map(function (s, i) {
        return '<g class="ix-spot" data-i="' + i + '" tabindex="0" role="button" aria-label="' + esc(s.label) + '"><circle cx="' + s.x + '" cy="' + s.y + '" r="9" fill="#f0b429" stroke="#1d2b3a" stroke-width="1.6"/><text x="' + s.x + '" y="' + (s.y + 4) + '" text-anchor="middle" style="font:800 11px Nunito,sans-serif;fill:#1d2b3a">' + (i + 1) + "</text></g>";
      }).join("");
      el.innerHTML = '<div class="ix"><div class="ix-strip" id="ix-st"><svg viewBox="0 0 ' + W + ' 210" style="width:' + (W / 400 * 100) + '%;max-height:none" role="img" aria-label="' + esc(cfg.alt || cfg.cap || "A long picture") + '">' +
        '<rect width="' + W + '" height="210" fill="#efe3c4"/>' + cfg.frag + sp + "</svg></div>" +
        '<div class="ix-row"><button class="btn plain sm" id="ix-l">\u25C0 Earlier</button><button class="btn plain sm" id="ix-r">Later \u25B6</button><span class="ix-prog" id="ix-pg"></span></div><p class="ix-note" id="ix-n" aria-live="polite">Slide along the picture. Tap the numbers.</p></div>';
      const st = el.querySelector("#ix-st"), note = el.querySelector("#ix-n"), pg = el.querySelector("#ix-pg");
      function count() { return Object.keys(seen).length; }
      function open(i, say) {
        seen[i] = true;
        const g = el.querySelector('.ix-spot[data-i="' + i + '"]'); if (g) g.classList.add("seen");
        sfx.good();
        note.innerHTML = "<b>" + esc(cfg.spots[i].label) + ".</b> " + esc(cfg.spots[i].text);
        if (say) speak(cfg.spots[i].text);
        pg.textContent = count() < cfg.spots.length ? "Found " + count() + " of " + cfg.spots.length : "You found every detail.";
        ixLock(count() >= cfg.spots.length);
      }
      Array.prototype.forEach.call(el.querySelectorAll(".ix-spot"), function (g) {
        g.addEventListener("click", function () { open(Number(g.getAttribute("data-i")), true); });
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(Number(g.getAttribute("data-i")), true); } });
      });
      el.querySelector("#ix-l").addEventListener("click", function () { st.scrollBy({ left: -st.clientWidth * 0.7, behavior: "smooth" }); });
      el.querySelector("#ix-r").addEventListener("click", function () { st.scrollBy({ left: st.clientWidth * 0.7, behavior: "smooth" }); });
      el.__ixAuto = function () { cfg.spots.forEach(function (_, i) { open(i, false); }); };
      pg.textContent = "Found 0 of " + cfg.spots.length;
      ixLock(false);
      return null;
    }
  };
}

// Inserts a beat before the beat whose narration starts with prefix, in any level of the topic. Returns the level number.
function ixInsertBefore(topicId, prefix, beat) {
  const t = TOPICS.filter(function (x) { return x.id === topicId; })[0];
  if (!t) throw new Error("ixInsertBefore: unknown topic " + topicId);
  for (let li = 0; li < t.levels.length; li++) {
    const L = t.levels[li].lesson;
    for (let bi = 0; bi < L.length; bi++) {
      if (L[bi].say && L[bi].say.indexOf(prefix) === 0) { L.splice(bi, 0, beat); return li + 1; }
    }
  }
  throw new Error("ixInsertBefore: no beat " + topicId + " '" + prefix + "'");
}

// ---------- LIGHT ----------
// cfg: { say, open, base, finds:[{x,y,label,text,frag}], cap, prompt }. A torch follows the finger or mouse (arrow keys also work).
// The torch shows what is hidden in the dark. Each find is found when the torch is close to it.
let IX_LIGHT_N = 0;
function ixLight(cfg) {
  return {
    say: cfg.say,
    ixKind: "light",
    draw: function (el) {
      const id = "lt" + (++IX_LIGHT_N), found = {};
      let tx = 200, ty = 105;
      const hid = cfg.finds.map(function (f, i) { return '<g class="lt-f" data-i="' + i + '">' + f.frag + "</g>"; }).join("");
      const body = cfg.open + (cfg.base || "") +
        '<defs><radialGradient id="' + id + 'g"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset=".6" stop-color="#ff9a3c" stop-opacity=".22"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>' +
        '<clipPath id="' + id + 'c"><circle id="' + id + 'cc" cx="' + tx + '" cy="' + ty + '" r="52"/></clipPath></defs>' +
        '<g clip-path="url(#' + id + 'c)">' + hid + "</g>" +
        '<g id="' + id + 'k" opacity=".0">' + hid + "</g>" +
        '<rect width="400" height="210" fill="#050403" opacity=".0" id="' + id + 'd"/>' +
        '<circle id="' + id + 'gl" cx="' + tx + '" cy="' + ty + '" r="62" fill="url(#' + id + 'g)"/>' +
        '<g id="' + id + 'tc" transform="translate(' + tx + "," + ty + ')"><path d="M0 4V18" stroke="#6b4a2f" stroke-width="4" stroke-linecap="round"/><path class="flick" d="M0 4C-7 -4 -3 -10 0 -16C3 -10 7 -4 0 4Z" fill="#f0b429" stroke="#c8432f" stroke-width="1.5"/></g>' +
        kCap(cfg.cap || "");
      el.innerHTML = '<div class="ix"><div class="ix-pic lt-pic" id="ix-pic" tabindex="0" role="application" aria-label="Move the torch over the wall. Arrow keys also move it.">' + body + '</div><p class="ix-note" id="ix-n" aria-live="polite">' + esc(cfg.prompt || "Drag the torch across the wall to find what is hidden in the dark.") + '</p><p class="ix-prog" id="ix-pg"></p></div>';
      const pic = el.querySelector("#ix-pic"), svg = pic.querySelector("svg"), note = el.querySelector("#ix-n"), pg = el.querySelector("#ix-pg");
      function nFound() { return Object.keys(found).length; }
      function paintFound() {
        const k = svg.querySelector("#" + id + "k");
        Array.prototype.forEach.call(k.querySelectorAll(".lt-f"), function (g) {
          g.style.opacity = found[g.getAttribute("data-i")] ? "0.55" : "0";
        });
        k.setAttribute("opacity", "1");
      }
      function reveal(i, say) {
        if (found[i]) return;
        found[i] = true; sfx.good(); paintFound();
        note.innerHTML = "<b>" + esc(cfg.finds[i].label) + ".</b> " + esc(cfg.finds[i].text);
        if (say) speak(cfg.finds[i].text);
        pg.textContent = nFound() < cfg.finds.length ? "Found " + nFound() + " of " + cfg.finds.length : "You found everything on the wall.";
        ixLock(nFound() >= cfg.finds.length);
      }
      function move(x, y, say) {
        tx = Math.max(0, Math.min(400, x)); ty = Math.max(0, Math.min(210, y));
        svg.querySelector("#" + id + "cc").setAttribute("cx", tx); svg.querySelector("#" + id + "cc").setAttribute("cy", ty);
        const gl = svg.querySelector("#" + id + "gl"); gl.setAttribute("cx", tx); gl.setAttribute("cy", ty);
        svg.querySelector("#" + id + "tc").setAttribute("transform", "translate(" + tx + "," + ty + ")");
        cfg.finds.forEach(function (f, i) { if (Math.hypot(f.x - tx, f.y - ty) < 36) reveal(i, say); });
      }
      function at(e) {
        const r = svg.getBoundingClientRect(), p = e.touches ? e.touches[0] : e;
        return [(p.clientX - r.left) / r.width * 400, (p.clientY - r.top) / r.height * 210];
      }
      let down = false;
      pic.addEventListener("pointerdown", function (e) { down = true; try { pic.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } const p = at(e); move(p[0], p[1], true); });
      pic.addEventListener("pointermove", function (e) { if (down || e.pointerType === "mouse") { const p = at(e); move(p[0], p[1], true); } });
      pic.addEventListener("pointerup", function () { down = false; });
      pic.addEventListener("keydown", function (e) {
        const d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (d) { e.preventDefault(); move(tx + d[0], ty + d[1], true); }
      });
      el.__ixAuto = function () { cfg.finds.forEach(function (_, i) { reveal(i, false); }); };
      pg.textContent = "Found 0 of " + cfg.finds.length;
      ixLock(false);
      return null;
    }
  };
}
