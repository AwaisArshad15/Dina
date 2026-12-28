// 3D lesson pictures (three.js, original procedural models only). One beat type for every 3D scene.
//
// ix3d({ say, hint, stops:[{label, note}], camera:{dist, az, el, target:[x,y,z], fov, minEl, maxEl, minDist, maxDist},
//        build: function (ctx) { ...; return model; } })
// ctx   = { T, scene, camera, tex(w,h,draw), label(text, scale, colour), aspect }
// model = { frame(v, t, dt) : v is the stage position as a number from 0 to stops-1 (smoothly eased between stops),
//           insets: [{ rect:[x,y,w,h] (0 to 1 from the top left), camera, title }]  (optional extra views),
//           hud(v): string shown over the picture (optional), idle: true when the picture moves by itself (optional) }
// The child drags the picture to turn it, slides or taps a stage, or presses Play it. Next unlocks once every stage is seen.
// If the browser cannot make a WebGL picture, the notes still work and the lesson is not blocked.
let IX3D_N = 0;

function ix3dTex(T, w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

function ix3dLabel(T, text, scale, colour) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const g = c.getContext("2d");
  g.font = "800 34px Nunito, sans-serif";
  const mw = g.measureText(text).width;
  if (mw > 232) g.font = "800 " + Math.floor(34 * 232 / mw) + "px Nunito, sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = 7; g.strokeStyle = "rgba(10,16,34,.9)"; g.lineJoin = "round";
  g.strokeText(text, 128, 34);
  g.fillStyle = colour || "#fff6d8";
  g.fillText(text, 128, 34);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthTest: false }));
  s.scale.set(4 * (scale || 1), 1 * (scale || 1), 1);
  s.userData.base = [4 * (scale || 1), 1 * (scale || 1)];
  s.renderOrder = 10;
  return s;
}

function ix3d(cfg) {
  return {
    say: cfg.say,
    ix: { stops: cfg.stops },
    ix3d: true,
    draw: function (el) {
      const n = cfg.stops.length, seen = {}, T = THREE3, cc = cfg.camera || {};
      const uid = ++IX3D_N;
      el.innerHTML = '<div class="ix"><div class="ix3-wrap" id="ix3-w' + uid + '"><canvas class="ix3-cv" tabindex="0" aria-label="3D picture. Drag to turn it." role="img"></canvas>' +
        '<div class="ix3-hud" aria-hidden="true"></div><div class="ix3-hint">Drag to turn it</div><div class="ix3-ins"></div></div>' +
        '<div class="ix-ctl"><input id="ix-r" type="range" min="0" max="' + (n - 1) + '" step="0.01" value="' + (cfg.startAt || 0) + '" aria-label="' + esc(cfg.hint || "Slide to change the picture") + '">' +
        '<div class="ix-ticks">' + cfg.stops.map(function (s, i) { return '<button class="ix-tick" data-i="' + i + '">' + esc(s.label) + "</button>"; }).join("") + "</div></div>" +
        '<p class="ix-note" id="ix-n" aria-live="polite"></p><div class="ix-row"><button class="btn plain sm" id="ix-pl">Play it</button><span class="ix-prog" id="ix-pg"></span></div></div>';
      const wrap = el.querySelector(".ix3-wrap"), cv = el.querySelector(".ix3-cv"), hud = el.querySelector(".ix3-hud"), hint = el.querySelector(".ix3-hint"), insEl = el.querySelector(".ix3-ins");
      const r = el.querySelector("#ix-r"), note = el.querySelector("#ix-n"), pl = el.querySelector("#ix-pl"), pg = el.querySelector("#ix-pg");
      let target = cfg.startAt || 0, cur = target, timer = 0, playing = false, dead = false, raf = 0, dirty = true, visible = true, lastT = 0, lastDraw = 0;
      let az = cc.az != null ? cc.az : 0.6, elv = cc.el != null ? cc.el : 0.5, dist = cc.dist || 12;
      const tgt = cc.target || [0, 0, 0];
      let renderer = null, scene = null, camera = null, model = null, insetBoxes = [], labels = [], curDist = cc.dist || 12;

      function count() { return Object.keys(seen).length; }
      function aspect() { return cfg.aspect || 1.7; }
      function sizeIt() {
        const w = Math.max(240, wrap.clientWidth || 600);
        const h = Math.min(Math.round(w / aspect()), Math.round(window.innerHeight * 0.5));
        wrap.style.height = h + "px";
        if (renderer) { renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); cv.style.width = "100%"; cv.style.height = "100%"; camera.aspect = w / h; camera.updateProjectionMatrix(); }
        dirty = true;
      }
      function placeCam() {
        // each stop may carry its own camera { dist, target } and the camera eases between them
        const i0 = Math.max(0, Math.min(n - 1, Math.floor(cur))), i1 = Math.min(n - 1, i0 + 1), f = Math.max(0, Math.min(1, cur - i0));
        const a = cfg.stops[i0].cam || {}, b = cfg.stops[i1].cam || {};
        const ad = a.dist || dist, bd = b.dist || dist, at = a.target || tgt, bt = b.target || tgt;
        const d = ad + (bd - ad) * f, ce = Math.cos(elv);
        const tx = at[0] + (bt[0] - at[0]) * f, ty = at[1] + (bt[1] - at[1]) * f, tz = at[2] + (bt[2] - at[2]) * f;
        camera.position.set(tx + d * Math.sin(az) * ce, ty + d * Math.sin(elv), tz + d * Math.cos(az) * ce);
        camera.lookAt(tx, ty, tz);
        curDist = d;
      }
      function setNote(k, say) {
        const s = cfg.stops[k];
        note.innerHTML = "<b>" + esc(s.label) + ".</b> " + esc(s.note || "");
        Array.prototype.forEach.call(el.querySelectorAll(".ix-tick"), function (t) { t.classList.toggle("on", Number(t.getAttribute("data-i")) === k); });
        pg.textContent = count() < n ? "Seen " + count() + " of " + n + " stages" : "You saw every stage.";
        ixLock(count() >= n);
        if (say && s.note) speak(s.label + ". " + s.note);
      }
      let shown = -1;
      function go(v, say, isStop) {
        target = Math.max(0, Math.min(n - 1, v));
        const k = Math.round(target);
        if (isStop || Math.abs(target - k) < 0.12) seen[k] = true;
        if (k !== shown) { shown = k; setNote(k, say); } else { pg.textContent = count() < n ? "Seen " + count() + " of " + n + " stages" : "You saw every stage."; ixLock(count() >= n); }
        if (!motionAllowed()) cur = target;
        r.value = target;
        dirty = true; kick();
      }
      function halt() { playing = false; clearTimeout(timer); pl.textContent = "Play it"; }
      function tick() {
        if (!playing || dead) return;
        if (Math.round(target) >= n - 1) { halt(); return; }
        go(Math.round(target) + 1, true, true);
        timer = setTimeout(tick, Math.max(4600, (cfg.stops[Math.round(target)].note || "").length * 80 + 2600));
      }

      function draw1(t, dt) {
        if (!renderer) return;
        model.frame(cur, t, dt);
        placeCam();
        const ratio = curDist / (cc.dist || 12);
        for (let i = 0; i < labels.length; i++) { const b = labels[i].userData.base; labels[i].scale.set(b[0] * ratio, b[1] * ratio, 1); }
        const W = renderer.domElement.width, H = renderer.domElement.height;
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, W, H);
        renderer.clear();
        renderer.render(scene, camera);
        const ins = model.insets || [];
        for (let i = 0; i < ins.length; i++) {
          const q = ins[i], x = Math.round(q.rect[0] * W), w = Math.round(q.rect[2] * W), h = Math.round(q.rect[3] * H), y = Math.round(H - (q.rect[1] + q.rect[3]) * H);
          renderer.setScissorTest(true);
          renderer.setViewport(x, y, w, h);
          renderer.setScissor(x, y, w, h);
          renderer.clear();
          renderer.render(scene, q.camera);
          if (insetBoxes[i]) { const b = insetBoxes[i]; b.style.left = q.rect[0] * 100 + "%"; b.style.top = q.rect[1] * 100 + "%"; b.style.width = q.rect[2] * 100 + "%"; b.style.height = q.rect[3] * 100 + "%"; }
        }
        renderer.setScissorTest(false);
        if (model.hud) { const h2 = model.hud(cur); if (hud.__t !== h2) { hud.__t = h2; hud.innerHTML = h2; } }
      }
      function loop(ts) {
        raf = 0;
        if (dead) return;
        if (!cv.isConnected) { cleanup(); return; }
        const dt = Math.min(0.1, (ts - lastT) / 1000 || 0.016);
        lastT = ts;
        let moving = false;
        if (Math.abs(target - cur) > 0.002) { cur += (target - cur) * Math.min(1, dt * 3.4); moving = true; if (Math.abs(target - cur) < 0.004) cur = target; }
        const idle = !!(model && model.idle) && motionAllowed();
        if (visible && !document.hidden && (dirty || moving || idle) && ts - lastDraw > (idle && !moving && !dirty ? 38 : 0)) {
          dirty = false; lastDraw = ts;
          try { draw1(ts / 1000, dt); } catch (e) { fail(); return; }
        }
        if (moving || idle || dirty) raf = requestAnimationFrame(loop);
      }
      function kick() { if (!raf && !dead && renderer) raf = requestAnimationFrame(loop); }
      function cleanup() {
        dead = true; halt();
        if (raf) cancelAnimationFrame(raf);
        try { if (io) io.disconnect(); if (ro) ro.disconnect(); } catch (e) { /* ignore */ }
        try {
          if (scene) scene.traverse(function (o) {
            if (o.geometry) o.geometry.dispose();
            if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }
          });
          if (renderer) { renderer.dispose(); const gl = renderer.getContext(); const ext = gl && gl.getExtension && gl.getExtension("WEBGL_lose_context"); if (ext) ext.loseContext(); }
        } catch (e) { /* ignore */ }
        renderer = null;
      }
      function fail() {
        cleanup(); dead = false;
        wrap.innerHTML = '<div class="ix3-fail">The 3D picture cannot run on this device. Use the stage buttons and read the notes.</div>';
        wrap.style.height = "auto";
      }

      let io = null, ro = null;
      try {
        renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, powerPreference: "low-power" });
        renderer.setClearColor(cc.bg || 0x0b1226, 1);
        renderer.autoClear = false;
        scene = new T.Scene();
        camera = new T.PerspectiveCamera(cc.fov || 38, aspect(), 0.1, 400);
        model = cfg.build({ T: T, scene: scene, camera: camera, renderer: renderer, tex: function (w, h, f) { return ix3dTex(T, w, h, f); }, label: function (tx, s, c) { const l = ix3dLabel(T, tx, s, c); labels.push(l); return l; }, aspect: aspect() });
        (model.insets || []).forEach(function (q) {
          const b = document.createElement("div"); b.className = "ix3-inset"; b.innerHTML = q.title ? "<span>" + esc(q.title) + "</span>" : ""; insEl.appendChild(b); insetBoxes.push(b);
        });
        sizeIt();
        if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (!dead) sizeIt(); kick(); }); ro.observe(wrap); }
        if (window.IntersectionObserver) { io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) { dirty = true; kick(); } }); io.observe(wrap); }
      } catch (e) {
        renderer = null; fail();
      }

      // turn the picture by dragging
      let drag = null;
      function pdown(ev) { drag = { x: ev.clientX, y: ev.clientY, az: az, el: elv }; try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ } hint.style.display = "none"; }
      function pmove(ev) {
        if (!drag) return;
        az = drag.az - (ev.clientX - drag.x) * 0.008;
        elv = Math.max(cc.minEl != null ? cc.minEl : -0.2, Math.min(cc.maxEl != null ? cc.maxEl : 1.45, drag.el + (ev.clientY - drag.y) * 0.006));
        dirty = true; kick();
      }
      function pup() { drag = null; }
      cv.addEventListener("pointerdown", pdown); cv.addEventListener("pointermove", pmove); cv.addEventListener("pointerup", pup); cv.addEventListener("pointercancel", pup);
      cv.addEventListener("keydown", function (ev) {
        const m = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[ev.key];
        if (!m) return;
        ev.preventDefault(); az += m[0]; elv = Math.max(cc.minEl != null ? cc.minEl : -0.2, Math.min(cc.maxEl != null ? cc.maxEl : 1.45, elv + m[1])); dirty = true; kick();
      });
      r.addEventListener("input", function () { halt(); go(Number(r.value), false, false); });
      r.addEventListener("change", function () { halt(); const k = Math.round(Number(r.value)); go(k, true, false); });
      Array.prototype.forEach.call(el.querySelectorAll(".ix-tick"), function (t) { t.addEventListener("click", function () { halt(); go(Number(t.getAttribute("data-i")), true, true); }); });
      pl.addEventListener("click", function () {
        if (playing) { halt(); return; }
        if (Math.round(target) >= n - 1) go(0, true, true);
        playing = true; pl.textContent = "Pause";
        timer = setTimeout(tick, Math.max(4600, (cfg.stops[Math.round(target)].note || "").length * 80 + 2600));
      });
      el.__ixAuto = function () { for (let i = 0; i < n; i++) seen[i] = true; go(n - 1, false, true); };
      el.__ix3d = { stage: function () { return cur; }, ok: function () { return !!renderer; } };
      go(target, false, true);
      if (renderer) { placeCam(); kick(); }
      return function () { cleanup(); };
    }
  };
}
