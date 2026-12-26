// Zoom ladder. A lesson beat that is a set of linked pictures: Earth, a region map, a site, a street, a house.
// Tap a zoom door and the camera dives into the next picture. A trail at the top climbs back out.
//
// zoomBeat({ say, scenes, start, must, intro })
//   scenes: { id: { parent, title, say, svg: string | function, pins: [...] } }
//   pins:   { x, y } or { fx, fy } (0 to 1) or { lon, lat } with the scene's own atlas map in scene.map
//           door:  { go: "sceneId", label }   dives into that scene
//           fact:  { label, text }            shows a short fact
//           act:   { act: "name", label }     runs an interaction defined in scene.acts[name](host, api)
//   must: scene ids that have to be visited before Next unlocks (default: all scenes)

const ZM_OPEN = 650;

function ixPins(host, svg, items) {
  // Puts HTML buttons over an svg, using its viewBox. Items need x,y in viewBox units.
  if (!svg || !host.isConnected) return;
  const r = svg.getBoundingClientRect(), hr = host.getBoundingClientRect(), vb = svg.viewBox.baseVal;
  if (!r.width || !vb.width) return;
  const sc = Math.min(r.width / vb.width, r.height / vb.height);
  const ox = r.left - hr.left + (r.width - vb.width * sc) / 2, oy = r.top - hr.top + (r.height - vb.height * sc) / 2;
  items.forEach(function (it) {
    it.el.style.left = ox + it.x * sc + "px";
    it.el.style.top = oy + it.y * sc + "px";
  });
}

function zoomBeat(cfg) {
  return {
    say: cfg.say,
    zoom: cfg,
    draw: function (el) { return zoomRun(el, cfg); }
  };
}

function zoomRun(el, cfg) {
  const scenes = cfg.scenes;
  const ids = Object.keys(scenes);
  const must = cfg.must || ids;
  const visited = {};
  const seen = {};
  const origin = {};
  let cur = null;
  let busy = false;
  const nx = document.getElementById("nx");

  el.style.position = "relative";
  el.innerHTML = '<div class="zm"><div class="zm-crumb" id="zm-crumb"></div><div class="zm-pic" id="zm-pic"></div>' +
    '<p class="zm-info" id="zm-info" aria-live="polite"></p><p class="zm-prog" id="zm-prog"></p></div>';
  const pic = el.querySelector("#zm-pic"), crumb = el.querySelector("#zm-crumb"), info = el.querySelector("#zm-info"), prog = el.querySelector("#zm-prog");

  function chain(id) { const c = []; let k = id; while (k) { c.unshift(k); k = scenes[k].parent; } return c; }
  function svgOf(s) { return typeof s.svg === "function" ? s.svg(s) : s.svg; }

  function gate() {
    const left = must.filter(function (k) { return !visited[k]; }).length;
    prog.textContent = left ? "Explore: " + (must.length - left) + " of " + must.length + " places visited. Tap the round zoom buttons." : "You explored every place.";
    if (nx) nx.disabled = left > 0;
  }

  function pinPos(s, p) {
    if (p.x != null) return [p.x, p.y];
    if (p.fx != null) return [p.fx * 400, p.fy * 210];
    if (p.lon != null && s.xy) return s.xy(p.lon, p.lat);
    return [200, 105];
  }

  function build(id) {
    const s = scenes[id];
    if (s.mapCfg && !s.xy) { const m = atlasMap(s.mapCfg); s.xy = m.xy; s.svg = s.svg || function () { return m.open + (s.extra || "") + m.close(s.title); }; }
    const layer = document.createElement("div");
    layer.className = "zm-layer";
    layer.innerHTML = svgOf(s);
    const svg = layer.querySelector("svg");
    const items = [];
    (s.pins || []).forEach(function (p, k) {
      const b = document.createElement("button");
      const kind = p.go ? "door" : p.act ? "act" : "fact";
      b.className = "zpin " + kind + (kind === "fact" && seen[id + ":" + k] ? " seen" : "");
      b.setAttribute("data-k", k);
      b.setAttribute("data-kind", kind);
      b.setAttribute("aria-label", (kind === "door" ? "Zoom in: " : kind === "act" ? "Try: " : "Look closer: ") + (p.label || ""));
      b.innerHTML = '<span class="zp-ic">' + (kind === "door" ? "+" : kind === "act" ? "\u25B6" : seen[id + ":" + k] ? "\u2713" : "i") + "</span>" + (p.label && kind !== "fact" ? '<span class="zp-tx">' + esc(p.label) + "</span>" : "");
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (busy) return;
        const pos = pinPos(s, p);
        if (p.go) { origin[p.go] = pos; sfx.tap(); dive(p.go, pos, 1); }
        else if (p.act) { sfx.tap(); s.acts[p.act](pic, { done: function () { } }); }
        else {
          seen[id + ":" + k] = true;
          b.classList.add("seen"); b.querySelector(".zp-ic").textContent = "\u2713";
          sfx.good();
          info.innerHTML = "<b>" + esc(p.label) + ".</b> " + esc(p.text);
        }
      });
      layer.appendChild(b);
      items.push({ el: b, x: pinPos(s, p)[0], y: pinPos(s, p)[1] });
    });
    layer.__place = function () { ixPins(layer, svg, items); };
    return layer;
  }

  function trail(id) {
    const c = chain(id);
    crumb.innerHTML = c.map(function (k, i) {
      return i === c.length - 1 ? '<span class="zm-here">' + esc(scenes[k].title) + "</span>" :
        '<button class="zm-up" data-up="' + k + '">' + esc(scenes[k].title) + "</button>";
    }).join('<span class="zm-sep">\u203A</span>');
    Array.prototype.forEach.call(crumb.querySelectorAll(".zm-up"), function (b) {
      b.addEventListener("click", function () { if (!busy) { sfx.tap(); rise(b.getAttribute("data-up")); } });
    });
  }

  function mount(layer) {
    pic.appendChild(layer);
    setTimeout(function () { layer.__place(); }, 0);
  }

  function enter(id, how) {
    // how: null at the start, 1 for diving in, -1 for climbing out
    const s = scenes[id];
    const layer = build(id);
    const old = pic.querySelector(".zm-layer");
    const o = how === 1 ? origin[id] : (cur && origin[cur]) || [200, 105];
    const pct = function (p) { return (p[0] / 400 * 100).toFixed(1) + "% " + (p[1] / 210 * 100).toFixed(1) + "%"; };
    cur = id;
    visited[id] = true;
    trail(id);
    info.textContent = s.say || "";
    if (how && old && old.animate && motionAllowed()) {
      busy = true;
      old.classList.add("zm-old");
      old.style.transformOrigin = pct(o);
      layer.style.transformOrigin = pct(o);
      mount(layer);
      const dur = ZM_OPEN;
      if (how === 1) {
        old.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(3.4)", opacity: 0 }], { duration: dur, easing: "cubic-bezier(.5,0,.8,.4)", fill: "forwards" });
        layer.animate([{ transform: "scale(0.28)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: dur, easing: "cubic-bezier(.2,.7,.2,1)" });
      } else {
        old.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(0.28)", opacity: 0 }], { duration: dur, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" });
        layer.animate([{ transform: "scale(3.4)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: dur, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
      setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); busy = false; layer.style.transformOrigin = ""; motionPlay(layer, { say: s.say || "" }, 0); layer.__place(); }, dur + 40);
    } else {
      if (old) old.parentNode.removeChild(old);
      mount(layer);
      motionPlay(layer, { say: s.say || "" }, 0);
    }
    if (how && s.say) speak(s.say);
    gate();
  }

  function dive(id, pos) { enter(id, 1); }
  function rise(id) { enter(id, -1); }

  window.addEventListener("resize", function place() {
    if (!el.isConnected) { window.removeEventListener("resize", place); return; }
    const l = pic.querySelector(".zm-layer"); if (l && l.__place) l.__place();
  });

  // Used by the automatic tests: visits every required scene by diving through its parents.
  el.__ixAuto = function () {
    must.forEach(function (id) {
      chain(id).forEach(function (k) {
        if (!visited[k]) { if (scenes[k].parent) origin[k] = origin[k] || [200, 105]; cur = k; visited[k] = true; }
      });
    });
    gate();
  };

  enter(cfg.start || ids[0], null);
  return function () { };
}
