// 3D pictures for history stops. Original procedural models, schematic and not to scale.

function d3Mat(c, o) { return new THREE3.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.95 }, o || {})); }
function d3Box(ctx, w, h, d, c, x, y, z, parent) { const m = new ctx.T.Mesh(new ctx.T.BoxGeometry(w, h, d), d3Mat(c)); m.position.set(x, y, z); (parent || ctx.scene).add(m); return m; }
function d3Ground(ctx, w, d, c, y) { const m = new ctx.T.Mesh(new ctx.T.BoxGeometry(w, 0.4, d), d3Mat(c)); m.position.y = (y || 0) - 0.2; ctx.scene.add(m); return m; }
function d3Lab(ctx, text, scale, col) { const s = ctx.label(text, scale || 1, col || "#ffffff"); s.visible = false; ctx.scene.add(s); return s; }

// ---------- EL CASTILLO ----------
function d3CastilloBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx); d3Ground(ctx, 30, 30, 0x6a8a4a);
  const STONE = 0xcfc5ad, N = 9, H = 0.9;
  const pyr = new T.Group(); scene.add(pyr);
  for (let i = 0; i < N; i++) { const s = 11 - i * 1.15; d3Box(ctx, s, H, s, i % 2 ? 0xc4b99f : STONE, 0, H / 2 + i * H, 0, pyr); }
  const topY = N * H;
  d3Box(ctx, 2.8, 1.5, 2.8, 0xd6ccb4, 0, topY + 0.75, 0, pyr);
  d3Box(ctx, 1.0, 0.9, 0.1, 0x3a3128, 0, topY + 0.6, 1.43, pyr);
  // the stairway on the front (+z) side, with a balustrade on each side
  const run = (11 - 0.0) / 2 + 0.3, x0 = 5.5 + 0.4, z0 = 5.5 + 0.4; // foot of stair
  const stairW = 2.0;
  const sTop = new T.Vector3(0, topY, 5.5 - (N - 1) * 0.575 - 0.2);
  const sFoot = new T.Vector3(0, 0, z0 + 0.8);
  const dir = sTop.clone().sub(sFoot), len = dir.length();
  const stairs = new T.Mesh(new T.BoxGeometry(stairW, 0.12, len), d3Mat(0xe0d6bf));
  stairs.position.copy(sFoot.clone().add(sTop).multiplyScalar(0.5)); stairs.lookAt(sTop); scene.add(stairs);
  const ang = Math.atan2(dir.y, -dir.z);
  const side = function (x) { const w = new T.Mesh(new T.BoxGeometry(0.35, 1.0, len), d3Mat(0xbfb59a)); w.position.copy(sFoot.clone().add(sTop).multiplyScalar(0.5)); w.position.x = x; w.position.y += 0.4; w.lookAt(new T.Vector3(x, sTop.y + 0.4, sTop.z)); scene.add(w); return w; };
  side(-stairW / 2 - 0.2); side(stairW / 2 + 0.2);
  // head of the serpent at the foot
  const head = new T.Mesh(new T.BoxGeometry(0.9, 0.8, 1.1), d3Mat(0xa89c80)); head.position.set(-stairW / 2 - 0.2, 0.4, z0 + 1.2); scene.add(head);
  // the shadow triangles, which sit on the west balustrade
  const tris = [], NT = 7;
  const sx = -stairW / 2 - 0.2 + 0.19;
  for (let i = 0; i < NT; i++) {
    const f = (i + 0.5) / NT;
    const p = sFoot.clone().lerp(sTop, f);
    const sh = new T.Shape(); sh.moveTo(-0.5, -0.5); sh.lineTo(0.5, -0.5); sh.lineTo(0.5, 0.5); sh.closePath();
    const m = new T.Mesh(new T.ShapeGeometry(sh), new T.MeshBasicMaterial({ color: 0x1b1612, side: T.DoubleSide, transparent: true, opacity: 0.85 }));
    m.scale.set(1.0, 1.1, 1);
    m.position.set(sx, p.y + 0.55, p.z); m.rotation.y = Math.PI / 2;
    // slope the triangle along the stairway
    m.rotation.set(0, Math.PI / 2, 0); m.rotateX(-0.0);
    scene.add(m); tris.push(m);
  }
  const sunDot = new T.Mesh(new T.SphereGeometry(0.9, 24, 16), new T.MeshBasicMaterial({ color: 0xffd447 })); scene.add(sunDot);
  const sunLight = new T.DirectionalLight(0xfff0cf, 2.2); scene.add(sunLight);
  const labS = d3Lab(ctx, "Sun", 1.0, "#ffe9a0"), labH = d3Lab(ctx, "Serpent head", 0.95, "#ffffff"), labSh = d3Lab(ctx, "Shadow snake", 1.1, "#ffffff"), labT = d3Lab(ctx, "Temple of Kukulkán", 1.0, "#ffffff");
  const names = ["Midday on the equinox: the Sun is high", "Late afternoon: the Sun is lower", "The Sun sets: triangles of shadow slide down the stairway"];
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v), el = 1.25 - 0.75 * Math.min(1, v / 2) - 0.0;
      const a = el, d = 15;
      sunDot.position.set(-Math.cos(a) * d * 0.7, Math.sin(a) * d * 0.7 + 3, -4);
      sunLight.position.copy(sunDot.position);
      const nShow = v <= 0.7 ? 0 : Math.ceil((v - 0.7) / 1.3 * NT);
      tris.forEach(function (t, i) { t.visible = i < nShow; });
      labS.visible = true; labS.position.copy(sunDot.position).add(new T.Vector3(0, 1.8, 0));
      labH.visible = k === 2; labH.position.set(-4.0, 0.9, z0 + 2.4);
      labSh.visible = k >= 1; labSh.position.set(-5.2, 4.5, 8.0);
      labT.visible = k === 0; labT.position.set(3.8, topY + 2.4, 2.0);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- CASTLE ----------
function d3CastleBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx); d3Ground(ctx, 34, 28, 0x6a9a4a);
  const wood = new T.Group(), stone = new T.Group(); scene.add(wood); scene.add(stone);
  // the motte: a raised mound
  const mound = new T.Mesh(new T.CylinderGeometry(2.4, 4.6, 3.4, 28), d3Mat(0x7a5a3a)); mound.position.set(-5, 1.7, 0); scene.add(mound);
  const top = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 0.08, 28), d3Mat(0x6a9a4a)); top.position.set(-5, 3.42, 0); scene.add(top);
  // the ditch around the motte and bailey
  const ditch = new T.Mesh(new T.RingGeometry(4.7, 5.8, 40), new T.MeshStandardMaterial({ color: 0x3a8fd0, roughness: 0.2, transparent: true, opacity: 0.85 })); ditch.rotation.x = -Math.PI / 2; ditch.position.set(-5, 0.03, 0); scene.add(ditch);
  // wooden keep and palisade
  d3Box(ctx, 2.0, 2.6, 2.0, 0x8a5a2f, -5, 3.45 + 1.3, 0, wood);
  const rf = new T.Mesh(new T.ConeGeometry(1.6, 1.0, 4), d3Mat(0x6a3f20)); rf.position.set(-5, 3.45 + 3.1, 0); rf.rotation.y = Math.PI / 4; wood.add(rf);
  const bailey = new T.Group(); wood.add(bailey);
  for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2, r = 5.0; const p = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1.5, 6), d3Mat(0x7a5530)); p.position.set(-5 + Math.cos(a) * r, 0.75, Math.sin(a) * r); p.rotation.z = 0; wood.add(p); }
  d3Box(ctx, 1.4, 0.9, 1.0, 0x9a6a3a, 8, 0.45, 2, wood);
  const yard = new T.Mesh(new T.CylinderGeometry(3.2, 3.2, 0.06, 28), d3Mat(0x9a8a60)); yard.position.set(7, 0.03, 0); scene.add(yard);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const p = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1.5, 6), d3Mat(0x7a5530)); p.position.set(7 + Math.cos(a) * 3.2, 0.75, Math.sin(a) * 3.2); wood.add(p); }
  // the stone castle: curtain wall, towers, keep, moat, drawbridge
  const SC = 0xb8b0a0;
  d3Box(ctx, 14, 3.6, 0.8, SC, 0, 1.8, -5, stone); d3Box(ctx, 14, 3.6, 0.8, SC, 0, 1.8, 5, stone); d3Box(ctx, 0.8, 3.6, 10, SC, -7, 1.8, 0, stone); d3Box(ctx, 0.8, 3.6, 10, SC, 7, 1.8, 0, stone);
  [[-7, -5], [7, -5], [-7, 5], [7, 5]].forEach(function (c) { const t = new T.Mesh(new T.CylinderGeometry(1.4, 1.5, 5.4, 18), d3Mat(0xc4bcac)); t.position.set(c[0], 2.7, c[1]); stone.add(t); const r = new T.Mesh(new T.ConeGeometry(1.7, 1.4, 18), d3Mat(0x6a4a3a)); r.position.set(c[0], 6.1, c[1]); stone.add(r); });
  d3Box(ctx, 4.4, 8.0, 4.4, 0xcfc8b8, 0, 4.0, -0.5, stone);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { if ((i + j) % 2) continue; d3Box(ctx, 0.8, 0.5, 0.8, 0xcfc8b8, -1.7 + i * 1.1, 8.25, -2.2 + j * 1.1, stone); }
  const moat = new T.Mesh(new T.BoxGeometry(18.6, 0.06, 14.4), new T.MeshStandardMaterial({ color: 0x3a8fd0, roughness: 0.2, transparent: true, opacity: 0.85 })); moat.position.set(0, 0.03, 0); stone.add(moat);
  const hole = new T.Mesh(new T.BoxGeometry(14.4, 0.3, 10.4), d3Mat(0x6a9a4a)); hole.position.set(0, 0.12, 0); stone.add(hole);
  const gate = d3Box(ctx, 2.0, 2.4, 0.9, 0x3a2a1a, 0, 1.2, 5.05, stone);
  const bridge = d3Box(ctx, 2.0, 0.15, 3.2, 0x8a5a2f, 0, 0.2, 6.9, stone);
  const labs = { motte: d3Lab(ctx, "Motte", 1.0, "#ffffff"), bailey: d3Lab(ctx, "Bailey", 1.0, "#ffffff"), pal: d3Lab(ctx, "Timber fence", 0.9, "#ffe9c0"), keep: d3Lab(ctx, "Keep", 1.1, "#ffffff"), moat: d3Lab(ctx, "Moat", 1.0, "#cfeaff"), draw: d3Lab(ctx, "Drawbridge", 1.0, "#ffe9c0") };
  const names = ["A motte and bailey castle was made of earth and timber", "Later, stone replaced wood. The keep was the strongest tower"];
  const ms = [mound, top, ditch, yard], cur = { v: 0 };
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v), f = Math.max(0, Math.min(1, v));
      wood.visible = f < 0.92; stone.visible = f > 0.08;
      const sw = 1 - f, ss = Math.max(0.05, f);
      wood.scale.setScalar(Math.max(0.05, sw)); wood.position.y = 0;
      stone.scale.set(1, ss, 1);
      ms.forEach(function (m) { m.visible = f < 0.5; });
      labs.motte.visible = k === 0; labs.motte.position.set(-8.6, 2.6, 2.6);
      labs.bailey.visible = k === 0; labs.bailey.position.set(8.8, 1.8, 3.8);
      labs.pal.visible = k === 0; labs.pal.position.set(-5, 5.8, 3.8);
      labs.keep.visible = k === 1; labs.keep.position.set(0, 10.4, -0.5);
      labs.moat.visible = k === 1; labs.moat.position.set(-9.9, 1.0, 5.5);
      labs.draw.visible = k === 1; labs.draw.position.set(3.4, 1.6, 8.6);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- ROMAN AQUEDUCT ----------
function d3AqueductBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  // valley ground: two hills with a dip between
  const gnd = new T.Group(); scene.add(gnd);
  d3Box(ctx, 8, 5, 8, 0x6a9a4a, -11, 2.5 - 0.2, 0, gnd); d3Box(ctx, 8, 3, 8, 0x6a9a4a, 11, 1.5 - 0.2, 0, gnd);
  const valley = d3Box(ctx, 14, 0.4, 8, 0x7aaa5a, 0, -0.2, 0, gnd);
  const river = d3Box(ctx, 3, 0.1, 8, 0x3aa0e0, 0, 0.05, 0, gnd);
  const ST = 0xd6c6a2, Hh = 5.0, N = 7, span = 2.8, x0 = -(N - 1) / 2 * span - span / 2 - 0.0;
  // piers and arches, as extruded half-circle cut-outs
  const arcs = new T.Group(); scene.add(arcs);
  for (let i = 0; i <= N; i++) d3Box(ctx, 0.7, Hh, 1.6, ST, x0 + i * span, Hh / 2, 0, arcs);
  for (let i = 0; i < N; i++) {
    const sh = new T.Shape(); const r = span / 2 - 0.35;
    sh.moveTo(-span / 2, 0); sh.lineTo(span / 2, 0); sh.lineTo(span / 2, 1.1); sh.lineTo(-span / 2, 1.1); sh.closePath();
    const hole = new T.Path(); hole.absarc(0, 0.0, r, 0, Math.PI, false); hole.lineTo(r, 0);
    sh.holes.push(hole);
    const m = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 1.6, bevelEnabled: false }), d3Mat(ST));
    m.position.set(x0 + (i + 0.5) * span, Hh - 0.0, -0.8); arcs.add(m);
  }
  const chanW = N * span + span, chanY = Hh + 1.15;
  const chan = d3Box(ctx, N * span + 0.8, 0.5, 1.2, 0xbfae88, (x0 + (x0 + N * span)) / 2, Hh + 1.35, 0, arcs);
  const water = new T.Mesh(new T.BoxGeometry(N * span + 0.8, 0.12, 0.7), new T.MeshStandardMaterial({ color: 0x3aa0e0, roughness: 0.2, emissive: 0x0a2a44 })); water.position.set(chan.position.x, Hh + 1.64, 0); arcs.add(water);
  const pulses = []; for (let i = 0; i < 14; i++) { const p = new T.Mesh(new T.SphereGeometry(0.14, 8, 6), new T.MeshBasicMaterial({ color: 0xbfe6ff })); p.visible = false; scene.add(p); pulses.push(p); }
  // the concrete detail: a cut block shows the mix
  const lab = { src: d3Lab(ctx, "Water in", 1.0, "#cfeaff"), arch: d3Lab(ctx, "Arches", 1.1, "#ffffff"), city: d3Lab(ctx, "City", 1.0, "#ffe9a0"), ch: d3Lab(ctx, "Channel for the water", 0.95, "#cfeaff") };
  const city = new T.Group(); scene.add(city);
  for (let i = 0; i < 8; i++) d3Box(ctx, 1.4, 1.1 + (i % 3) * 0.5, 1.4, [0xe6d6b0, 0xd9a07a, 0xcfc2a0][i % 3], 9 + (i % 4) * 1.8, 3.0 + 0.55 + (i % 3) * 0.25, -2.4 + Math.floor(i / 4) * 2.8, city);
  const blockTex = ctx.tex(256, 256, function (g, w, h) { g.fillStyle = "#b9ab93"; g.fillRect(0, 0, w, h); let q = 3; function r() { q = (q * 16807) % 2147483647; return q / 2147483647; } for (let i = 0; i < 700; i++) { g.fillStyle = ["#d9cdb6", "#8a8070", "#c9a47a", "#6a625a"][Math.floor(r() * 4)]; g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 5, 0, 7); g.fill(); } });
  const block = new T.Mesh(new T.BoxGeometry(4.2, 3.0, 2.6), new T.MeshStandardMaterial({ map: blockTex, roughness: 1 })); block.position.set(0, 1.5, 5.2); scene.add(block); block.visible = false;
  const piles = [[-4.6, 0xe0cf9f, "Sand"], [4.6, 0xf2efe4, "Lime"], [0, 0x6a625a, "Volcanic ash"]].map(function (q, i) { const c = new T.Mesh(new T.ConeGeometry(1.0, 1.0, 14), d3Mat(q[1])); c.position.set(q[0], 0.5, i === 2 ? 9.2 : 7.4); c.visible = false; scene.add(c); const l = d3Lab(ctx, q[2], 0.95, "#ffffff"); l.position.set(q[0], 2.0, i === 2 ? 9.2 : 7.4); return { m: c, l: l }; });
  const names = ["Aqueducts brought fresh water into cities", "The water ran in a channel on top of arches", "Roman concrete has lasted about 2,000 years"];
  let t = 0;
  const model = {
    idle: true, __t: 0,
    frame: function (v, tt, dt) {
      model.__t += dt || 0; const k = Math.round(v);
      pulses.forEach(function (p, i) { p.visible = true; const ph = motionAllowed() ? (model.__t * 0.18 + i / pulses.length) % 1 : (i / pulses.length + 0.1) % 1; p.position.set(x0 - 3 + ph * (N * span + 6), Hh + 1.78, 0); });
      lab.src.visible = k === 0; lab.src.position.set(-15, 6.2, 0);
      lab.city.visible = k === 0; lab.city.position.set(12, 6.8, 3);
      lab.arch.visible = k === 1; lab.arch.position.set(0, 2.2, 2.4);
      lab.ch.visible = k === 1; lab.ch.position.set(0, 8.9, 1.2);
      block.visible = k === 2; piles.forEach(function (q) { q.m.visible = k === 2; q.l.visible = k === 2; });
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- LASCAUX CAVE ----------
function d3AnimalTex(ctx, kind) {
  return ctx.tex(512, 256, function (g, w, h) {
    g.clearRect(0, 0, w, h);
    g.fillStyle = kind === 1 ? "#7a2f1a" : kind === 2 ? "#2a1e16" : "#6a2a14";
    g.strokeStyle = g.fillStyle; g.lineCap = "round";
    function ell(cx, cy, rx, ry, rot) { g.save(); g.translate(cx, cy); g.rotate(rot || 0); g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, 7); g.fill(); g.restore(); }
    if (kind === 0 || kind === 2) { // horse or bull
      ell(250, 120, 130, 52, 0); ell(130, 105, 52, 38, -0.2); // body and chest
      ell(395, 92, 50, 30, -0.5); // neck
      ell(440, 62, 38, 20, 0.6); // head
      g.lineWidth = 16; [[170, 150, 160, 225], [215, 160, 215, 232], [305, 160, 312, 228], [340, 150, 358, 222]].forEach(function (l) { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.stroke(); });
      g.lineWidth = 12; g.beginPath(); g.moveTo(120, 100); g.quadraticCurveTo(70, 100, 62, 170); g.stroke();
      if (kind === 2) { g.lineWidth = 8; g.beginPath(); g.moveTo(450, 48); g.quadraticCurveTo(470, 14, 500, 22); g.stroke(); }
      else { g.beginPath(); g.moveTo(410, 72); g.lineTo(396, 36); g.lineTo(420, 50); g.fill(); }
    } else { // deer
      ell(220, 130, 100, 40, 0); ell(325, 90, 40, 24, -0.9); ell(365, 52, 28, 15, 0.5);
      g.lineWidth = 11; [[160, 160, 156, 230], [185, 165, 190, 235], [265, 165, 272, 232], [290, 160, 304, 228]].forEach(function (l) { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.stroke(); });
      g.lineWidth = 7; g.beginPath(); g.moveTo(372, 40); g.lineTo(384, 6); g.moveTo(380, 24); g.lineTo(410, 16); g.moveTo(372, 38); g.lineTo(350, 10); g.stroke();
    }
  });
}

function d3CavePath() { return new THREE3.CatmullRomCurve3([new THREE3.Vector3(-13, 0, 4), new THREE3.Vector3(-7, 0, -1), new THREE3.Vector3(-1, 0, 2), new THREE3.Vector3(5, 0, -2.5), new THREE3.Vector3(11, 0, 1)]); }
function d3CavePt(u) { const p = d3CavePath().getPoint(u); return [p.x, p.y, p.z]; }

function d3CaveBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  scene.add(new T.AmbientLight(0xffe2b0, 0.9));
  const lamp = new T.PointLight(0xffb060, 3.5, 0, 0); lamp.position.set(0, 3, 4); scene.add(lamp);
  scene.add(new T.HemisphereLight(0xfff0d0, 0x3a2a1a, 0.7));
  const path = d3CavePath();
  const wall = new T.Mesh(new T.TubeGeometry(path, 90, 3.2, 20, false), new T.MeshStandardMaterial({ color: 0xcdb48e, roughness: 1, side: T.BackSide }));
  scene.add(wall);
  // animals painted on the walls
  const kinds = [0, 1, 2, 0, 0, 1, 2, 0], ts = [0.12, 0.2, 0.3, 0.42, 0.55, 0.66, 0.78, 0.9], paint = [];
  ts.forEach(function (u, i) {
    const p = path.getPoint(u), tg = path.getTangent(u), side = i % 2 ? 1 : -1, nx = -tg.z, nz = tg.x;
    const m = new T.Mesh(new T.PlaneGeometry(4.6, 2.3), new T.MeshBasicMaterial({ map: d3AnimalTex(ctx, kinds[i]), transparent: true, depthWrite: false, side: T.DoubleSide }));
    m.position.set(p.x + nx * side * 3.12, 0.0 + (i % 3) * 0.3, p.z + nz * side * 3.12);
    m.lookAt(m.position.x - nx * side, m.position.y, m.position.z - nz * side);
    scene.add(m); paint.push(m);
  });
  const torch = new T.Mesh(new T.SphereGeometry(0.28, 12, 8), new T.MeshBasicMaterial({ color: 0xffa23c })); torch.position.set(0, 1.2, 3.8); scene.add(torch);
  const lab = { in: d3Lab(ctx, "Cave entrance", 1.0, "#ffffff"), art: d3Lab(ctx, "Painted animals", 1.1, "#ffe9c0"), horse: d3Lab(ctx, "Horses are the most common", 1.0, "#ffe9c0") };
  const names = ["Lascaux, France: a cave about 17,000 years ago", "Close to 600 paintings cover the walls", "Most show animals. Horses are the most common"];
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      lab.in.visible = k === 0; lab.in.position.set(-13, 1.8, 4.6);
      lab.art.visible = k === 1; lab.art.position.set(-1.0, 3.4, -0.4);
      lab.horse.visible = k === 2; lab.horse.position.set(2.2, 3.4, -0.6);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- INDUS CITY ----------
function d3IndusBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const ground = new T.Mesh(new T.BoxGeometry(22, 0.3, 22), new T.MeshStandardMaterial({ color: 0x8a7a58, roughness: 1, transparent: true, opacity: 1 })); ground.position.y = -0.15; scene.add(ground);
  const BR = [0xb5532e, 0xbf6038, 0xa84a28];
  const homes = [];
  let s = 11; function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const gx = (i - 2) * 4.0, gz = (j - 2) * 4.0;
    const ox = gx + (rnd() - 0.5) * 3.4, oz = gz + (rnd() - 0.5) * 3.4, rot = rnd() * Math.PI, w = 2.0 + rnd() * 1.0, d = 2.0 + rnd() * 0.8;
    const m = new T.Mesh(new T.BoxGeometry(2.6, 1.3 + (i + j) % 2 * 0.4, 2.6), d3Mat(BR[(i + j) % 3])); m.userData = { gx: gx, gz: gz, ox: ox, oz: oz, rot: rot, sx: w / 2.6, sz: d / 2.6 };
    scene.add(m); homes.push(m);
  }
  // drains run under the streets: blue channels, shown when the ground fades
  const drains = new T.Group(); scene.add(drains);
  const dm = new T.MeshStandardMaterial({ color: 0x3aa0e0, roughness: 0.3, emissive: 0x0a2a44 });
  for (let i = -1; i <= 1; i += 1) { const a = new T.Mesh(new T.BoxGeometry(0.35, 0.2, 20), dm); a.position.set(i * 4.0 + 2.0, -0.7, 0); drains.add(a); const b = new T.Mesh(new T.BoxGeometry(20, 0.2, 0.35), dm); b.position.set(0, -0.7, i * 4.0 + 2.0); drains.add(b); }
  const a2 = new T.Mesh(new T.BoxGeometry(0.35, 0.2, 20), dm); a2.position.set(-6.0, -0.7, 0); drains.add(a2); const a3 = new T.Mesh(new T.BoxGeometry(0.35, 0.2, 20), dm); a3.position.set(6.0, -0.7, 0); drains.add(a3);
  const b2 = new T.Mesh(new T.BoxGeometry(20, 0.2, 0.35), dm); b2.position.set(0, -0.7, -6.0); drains.add(b2); const b3 = new T.Mesh(new T.BoxGeometry(20, 0.2, 0.35), dm); b3.position.set(0, -0.7, 6.0); drains.add(b3);
  drains.visible = false;
  // house walls are made of bricks all the same size: a close-up brick pile
  const lab = { old: d3Lab(ctx, "An old town: streets twist", 1.0, "#ffffff"), grid: d3Lab(ctx, "An Indus city: a grid", 1.0, "#ffffff"), dr: d3Lab(ctx, "Drains under the streets", 1.0, "#cfeaff") };
  const names = ["An ordinary old town: streets twist and houses sit at all angles", "An Indus city: the streets are laid out on a grid", "Drains under the streets carried waste water away"];
  let cur = 0;
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v), f = Math.max(0, Math.min(1, v)), e = f * f * (3 - 2 * f);
      homes.forEach(function (m) {
        const u = m.userData;
        m.position.set(u.ox + (u.gx - u.ox) * e, 0.65 + (m.geometry.parameters.height - 1.3) / 2, u.oz + (u.gz - u.oz) * e);
        m.rotation.y = u.rot * (1 - e); m.scale.set(u.sx + (1 - u.sx) * e, 1, u.sz + (1 - u.sz) * e);
      });
      const dd = Math.max(0, Math.min(1, v - 1));
      ground.material.opacity = 1 - 0.8 * dd; ground.material.transparent = true;
      drains.visible = dd > 0.02;
      lab.old.visible = k === 0; lab.old.position.set(0, 3.2, 11);
      lab.grid.visible = k === 1; lab.grid.position.set(0, 3.2, 11);
      lab.dr.visible = k === 2; lab.dr.position.set(0, 3.2, 11);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- ZIGGURAT OF UR ----------
function d3ZigguratBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx); d3Ground(ctx, 40, 32, 0xc9b27c);
  const BR = 0xb5883a;
  const tiers = [[13, 3.2], [9.2, 3.0], [5.8, 2.6]], zg = new T.Group(); scene.add(zg);
  let y = 0;
  tiers.forEach(function (t, i) { d3Box(ctx, t[0], t[1], t[0] * 0.72, [0xb8883a, 0xc4953f, 0xcfa24a][i], 0, y + t[1] / 2, 0, zg); y += t[1]; });
  const topY = y;
  function ramp(p0, p1, w) { const r = new T.Mesh(new T.BoxGeometry(w, 0.2, p0.distanceTo(p1)), d3Mat(0xe6c77a)); r.position.copy(p0.clone().add(p1).multiplyScalar(0.5)); r.lookAt(p1); scene.add(r); return r; }
  ramp(new T.Vector3(0, 0, 4.68 + 4.2), new T.Vector3(0, 3.2, 4.68), 2.4);
  ramp(new T.Vector3(-4.2, 0, 4.68 + 2.0), new T.Vector3(-1.4, 3.2, 4.68 - 0.1), 1.4); ramp(new T.Vector3(4.2, 0, 4.68 + 2.0), new T.Vector3(1.4, 3.2, 4.68 - 0.1), 1.4);
  ramp(new T.Vector3(0, 3.2, 4.6), new T.Vector3(0, 6.2, 3.31), 1.8);
  ramp(new T.Vector3(0, 6.2, 3.3), new T.Vector3(0, 8.8, 2.09), 1.6);
  // the temple on top: reconstructed from ancient descriptions
  const temple = new T.Group(); scene.add(temple);
  const tm = new T.MeshStandardMaterial({ color: 0x3aa0e0, roughness: 0.4, transparent: true, opacity: 0.55, emissive: 0x0a3050 });
  const tb = new T.Mesh(new T.BoxGeometry(3.6, 2.4, 2.6), tm); tb.position.y = 1.2; temple.add(tb);
  const trf = new T.Mesh(new T.BoxGeometry(4.0, 0.4, 3.0), tm); trf.position.y = 2.6; temple.add(trf);
  temple.position.y = topY;
  // little houses of the city around it
  const city = new T.Group(); scene.add(city);
  let s = 5; function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = 11 + rnd() * 6; const x = Math.cos(a) * r * 1.2, z = Math.sin(a) * r * 0.8 + 1; d3Box(ctx, 1.4 + rnd(), 0.9 + rnd() * 0.5, 1.4 + rnd(), 0xe0c9a0, x, 0.5, z, city); }
  const lab = { z: d3Lab(ctx, "Ziggurat of Ur", 1.1, "#ffffff"), t: d3Lab(ctx, "Temple on top", 1.1, "#bfe6ff"), c: d3Lab(ctx, "Sumerian city", 1.0, "#ffe9a0"), l: d3Lab(ctx, "Upper stages lost", 1.0, "#ffe9a0") };
  const names = ["The ziggurat was built about 2100 BC for the moon goddess Nanna", "It rose in the middle of a Sumerian city", "The top did not survive. Woolley worked out how it looked from ancient descriptions"];
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      city.visible = k >= 1; temple.visible = k >= 2; tm.opacity = 0.55;
      lab.z.visible = k === 0; lab.z.position.set(0, topY + 2.6, 4);
      lab.c.visible = k === 1; lab.c.position.set(-12, 3.0, 8);
      lab.t.visible = k === 2; lab.t.position.set(4.6, topY + 3.6, 1.0);
      lab.l.visible = k === 2; lab.l.position.set(-9, topY - 0.2, 3.4);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- VIKING LONGSHIP ----------
function d3PlankTex(ctx) {
  return ctx.tex(256, 256, function (g, w, h) {
    g.fillStyle = "#8a5a2f"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? "#7a4d26" : "#9a6a3a"; g.fillRect(0, i * h / 7, w, h / 7 - 3); g.fillStyle = "rgba(20,10,0,.45)"; g.fillRect(0, (i + 1) * h / 7 - 3, w, 3); }
    g.strokeStyle = "rgba(60,30,10,.25)"; for (let k = 0; k < 30; k++) { g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.lineTo(w, y + 4); g.stroke(); }
  });
}

function d3ShipBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const water = new T.Mesh(new T.BoxGeometry(34, 2.0, 16), new T.MeshStandardMaterial({ color: 0x2f8fd0, transparent: true, opacity: 0.55, roughness: 0.25 })); water.position.y = -1.0; scene.add(water);
  const bed = new T.Mesh(new T.BoxGeometry(34, 0.3, 16), d3Mat(0x8a7a58)); bed.position.y = -2.15; scene.add(bed);
  const banks = new T.Group(); scene.add(banks);
  d3Box(ctx, 34, 1.6, 4.5, 0x6a9a4a, 0, -0.2, -10.2, banks); d3Box(ctx, 34, 1.6, 4.5, 0x6a9a4a, 0, -0.2, 10.2, banks);
  const L = 16, SEG = 48, RING = 14, ship = new T.Group(); scene.add(ship);
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= SEG; i++) {
    const s = i / SEG, e = Math.abs(2 * s - 1), x = (s - 0.5) * L;
    const W = 1.55 * Math.pow(Math.max(0, 1 - Math.pow(e, 2.6)), 0.55), D = 0.95 * (1 - e * e) + 0.0, G = 0.7 + 2.3 * Math.pow(e, 4.0);
    for (let j = 0; j <= RING; j++) { const u = j / RING, q = 2 * u - 1; pos.push(x, G - (G + D) * (1 - q * q) * 1.0 * (1 - 0.0) + 0.0, W * q); uv.push(s * 3, u); }
  }
  for (let i = 0; i < SEG; i++) for (let j = 0; j < RING; j++) { const a = i * (RING + 1) + j, b = a + 1, c = a + RING + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const hg = new T.BufferGeometry(); hg.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); hg.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); hg.setIndex(idx); hg.computeVertexNormals();
  const hull = new T.Mesh(hg, new T.MeshStandardMaterial({ map: d3PlankTex(ctx), roughness: 0.9, side: T.DoubleSide })); ship.add(hull);
  // curved stems at each end
  [-1, 1].forEach(function (sd) { const c = new T.CatmullRomCurve3([new T.Vector3(sd * 7.9, 1.2, 0), new T.Vector3(sd * 8.2, 2.3, 0), new T.Vector3(sd * 7.9, 3.4, 0), new T.Vector3(sd * 7.2, 3.9, 0)]); const t = new T.Mesh(new T.TubeGeometry(c, 16, 0.14, 8), d3Mat(0x6a3f20)); ship.add(t); });
  // shields
  const SH = [0xb8322a, 0xe8d8a0, 0x2a5fa8, 0xd9a020];
  for (let i = 0; i < 12; i++) for (const sd of [-1, 1]) { const x = -5.2 + i * 0.95, e = Math.abs(x / 8); const W = 1.55 * Math.pow(Math.max(0, 1 - Math.pow(e, 2.6)), 0.55); const sh = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.06, 18), d3Mat(SH[i % 4])); sh.rotation.x = Math.PI / 2; sh.position.set(x, 1.05, sd * (W * 0.99 + 0.0)); ship.add(sh); }
  // mast and sail
  const rig = new T.Group(); ship.add(rig);
  const mast = new T.Mesh(new T.CylinderGeometry(0.09, 0.12, 6.4, 10), d3Mat(0x6a3f20)); mast.position.y = 3.2; rig.add(mast);
  const yard = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 5.4, 8), d3Mat(0x6a3f20)); yard.rotation.x = Math.PI / 2; yard.position.y = 5.6; rig.add(yard);
  const sail = new T.Mesh(new T.PlaneGeometry(5.0, 3.6), new T.MeshStandardMaterial({ map: ctx.tex(256, 192, function (g, w, h) { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#e8e0cc" : "#b8322a"; g.fillRect(i * w / 8, 0, w / 8 + 1, h); } }), side: T.DoubleSide, roughness: 1 }));
  sail.rotation.y = Math.PI / 2; sail.position.set(0, 3.7, 0); rig.add(sail);
  rig.visible = false;
  // oars
  const oars = new T.Group(); ship.add(oars);
  for (let i = 0; i < 8; i++) for (const sd of [-1, 1]) { const x = -4.5 + i * 1.3; const o = new T.Mesh(new T.BoxGeometry(0.08, 0.06, 3.3), d3Mat(0xb08a58)); o.position.set(x, 0.5, sd * 2.2); o.rotation.x = 0.0; o.rotation.set(sd * 0.45, 0, 0); oars.add(o); const bl = new T.Mesh(new T.BoxGeometry(0.4, 0.04, 0.8), d3Mat(0xb08a58)); bl.position.set(x, -0.5, sd * 3.5); bl.rotation.x = sd * 0.45; oars.add(bl); }
  oars.visible = false;
  const gauge = new T.Group(); scene.add(gauge);
  const gb = d3Box(ctx, 0.08, 2.0, 0.08, 0xffffff, 0, -1.0, 4.2, gauge); gauge.position.x = 0; gauge.visible = false;
  const lab = { prow: d3Lab(ctx, "High curved front", 1.0, "#ffffff"), pl: d3Lab(ctx, "Overlapping planks", 1.0, "#ffe9c0"), sail: d3Lab(ctx, "Sail", 1.0, "#ffffff"), oar: d3Lab(ctx, "Oars", 1.0, "#ffe9c0"), sh: d3Lab(ctx, "Shallow water", 1.0, "#cfeaff") };
  const names = ["A longship is long and narrow, with a high curved front", "On the sea, a sail and oars drove the ship", "In a river, the shallow hull let it go on upstream"];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0; const k = Math.round(v);
      rig.visible = k === 1; oars.visible = k >= 1;
      ship.position.y = (k === 2 ? 0.55 : 0.2) + (motionAllowed() ? Math.sin(model.__t * 1.6) * 0.05 : 0);
      ship.rotation.z = motionAllowed() ? Math.sin(model.__t * 1.1) * 0.015 : 0;
      water.scale.z = k === 2 ? 0.45 : 1.0; bed.scale.z = water.scale.z; banks.visible = k === 2;
      lab.prow.visible = k === 0; lab.prow.position.set(8.8, 5.1, 0); lab.pl.visible = k === 0; lab.pl.position.set(-1.0, -0.2, 4.0);
      lab.sail.visible = k === 1; lab.sail.position.set(0, 7.6, 0); lab.oar.visible = k === 1; lab.oar.position.set(-4.5, 0.2, 6.0);
      lab.sh.visible = k === 2; lab.sh.position.set(0, -2.9, 5.2);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- ROCKET'S BOILER ----------
function d3RocketBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const track = new T.Group(); scene.add(track);
  d3Box(ctx, 28, 0.2, 0.2, 0x5a5a5a, 0, 0.1, 1.5, track); d3Box(ctx, 28, 0.2, 0.2, 0x5a5a5a, 0, 0.1, -1.5, track);
  for (let i = -6; i <= 6; i++) d3Box(ctx, 0.3, 0.12, 4.0, 0x6a4a2a, i * 2, 0.02, 0, track);
  const loco = new T.Group(); scene.add(loco);
  // boiler shell, see through
  const BL = 8, BR = 1.45;
  const shell = new T.Mesh(new T.CylinderGeometry(BR, BR, BL, 36, 1, true), new T.MeshStandardMaterial({ color: 0x2f3e4a, transparent: true, opacity: 0.32, roughness: 0.4, side: T.DoubleSide, depthWrite: false }));
  shell.rotation.z = Math.PI / 2; shell.position.y = 3.0; loco.add(shell);
  const waterBody = new T.Mesh(new T.CylinderGeometry(BR * 0.96, BR * 0.96, BL * 0.98, 36, 1, false, Math.PI * 0.0, Math.PI), new T.MeshStandardMaterial({ color: 0x3aa0e0, transparent: true, opacity: 0.5, roughness: 0.2 }));
  waterBody.rotation.z = Math.PI / 2; waterBody.rotation.y = 0; waterBody.position.y = 3.0; waterBody.rotation.x = Math.PI; loco.add(waterBody);
  // the tubes
  const tubes = [];
  const tm = new T.MeshStandardMaterial({ color: 0xb08a58, roughness: 0.5, metalness: 0.4 });
  for (let i = 0; i < 25; i++) { const a = (i % 5 - 2) * 0.46, b = (Math.floor(i / 5) - 2) * 0.42; const t = new T.Mesh(new T.CylinderGeometry(0.09, 0.09, BL * 0.86, 10), tm); t.rotation.z = Math.PI / 2; t.position.set(-0.2, 3.0 + b * 0.55 - 0.15, a * 0.75); loco.add(t); tubes.push(t); }
  // firebox at the back (left, -x)
  const fb = new T.Mesh(new T.BoxGeometry(2.0, 2.4, 2.4), new T.MeshStandardMaterial({ color: 0xe8521a, emissive: 0x6a1a05, roughness: 0.6, transparent: true, opacity: 0.85 })); fb.position.set(-BL / 2 - 0.9, 2.6, 0); loco.add(fb);
  // chimney at the front (right, +x)
  const ch = new T.Mesh(new T.CylinderGeometry(0.4, 0.5, 2.4, 16), d3Mat(0x222a30)); ch.position.set(BL / 2 - 0.5, 5.6, 0); loco.add(ch);
  const smokeBox = new T.Mesh(new T.CylinderGeometry(BR * 0.98, BR * 0.98, 1.0, 24), d3Mat(0x3a444c)); smokeBox.rotation.z = Math.PI / 2; smokeBox.position.set(BL / 2 + 0.3, 3.0, 0); loco.add(smokeBox);
  // wheels, big at the front like the real Rocket
  function wheel(x, r) { const g = new T.Group(); const rim = new T.Mesh(new T.TorusGeometry(r, 0.14, 8, 40), d3Mat(0xe8d08a)); g.add(rim); for (let i = 0; i < 8; i++) { const sp = new T.Mesh(new T.BoxGeometry(0.1, r * 1.9, 0.08), d3Mat(0xe8d08a)); sp.rotation.z = i * Math.PI / 8; g.add(sp); } g.position.set(x, r, 0); return g; }
  [-1, 1].forEach(function (sd) { const w1 = wheel(BL / 2 - 0.2, 1.35); w1.position.z = sd * 1.85; loco.add(w1); const w2 = wheel(-BL / 2 - 0.2, 0.75); w2.position.z = sd * 1.85; loco.add(w2); });
  const frame = d3Box(ctx, BL + 2, 0.3, 3.0, 0x3a2a1a, 0, 1.45, 0, loco);
  // hot gas moves through the tubes, steam collects above the water
  const gas = [], steam = [];
  for (let i = 0; i < 40; i++) { const g = new T.Mesh(new T.SphereGeometry(0.1, 8, 6), new T.MeshBasicMaterial({ color: 0xff7a1a })); g.visible = false; scene.add(g); gas.push(g); }
  for (let i = 0; i < 16; i++) { const g = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 })); g.visible = false; scene.add(g); steam.push(g); }
  const lab = { fire: d3Lab(ctx, "Fire", 1.0, "#ffb090"), water: d3Lab(ctx, "Water", 1.0, "#cfeaff"), tubes: d3Lab(ctx, "Tubes", 1.1, "#ffe9a0"), chim: d3Lab(ctx, "Chimney", 1.0, "#ffffff"), st: d3Lab(ctx, "Steam", 1.0, "#ffffff") };
  const names = ["A boiler is a tank where water is heated into steam", "Hot gases from the fire pass through the tubes", "Tubes spread the heat through the water, so it makes steam much faster"];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0; const k = Math.round(v);
      tubes.forEach(function (m) { m.material.emissive.setHex(k >= 1 ? (k === 2 ? 0x7a2a05 : 0x4a1805) : 0x000000); });
      fb.material.emissive.setHex(0x6a1a05 + (motionAllowed() ? Math.floor(Math.sin(model.__t * 8) * 6 + 6) * 0x010000 : 0));
      gas.forEach(function (g, i) {
        g.visible = k >= 1; if (!g.visible) return;
        const ph = motionAllowed() ? (model.__t * 0.35 + i / gas.length) % 1 : (i / gas.length + 0.2) % 1, row = tubes[i % tubes.length].position;
        g.position.set(-BL * 0.43 - 0.2 + ph * BL * 0.86, row.y, row.z);
        g.position.x += 0.0;
      });
      steam.forEach(function (g, i) {
        g.visible = k === 2; if (!g.visible) return;
        const ph = motionAllowed() ? (model.__t * 0.3 + i / steam.length) % 1 : (i / steam.length + 0.1) % 1;
        g.position.set(BL / 2 - 0.5 + Math.sin(i) * 0.15, 6.9 + ph * 2.6, Math.cos(i * 1.7) * 0.15); const s = 0.8 + ph * 1.6; g.scale.set(s, s, s); g.material.opacity = 0.7 * (1 - ph);
      });
      lab.fire.visible = k === 0; lab.fire.position.set(-BL / 2 - 0.9, 0.2, 2.6);
      lab.water.visible = k === 0; lab.water.position.set(-1.0, 1.7, 2.6);
      lab.tubes.visible = k >= 1; lab.tubes.position.set(0, 5.4, 1.6);
      lab.chim.visible = k === 1; lab.chim.position.set(BL / 2 - 0.5, 7.4, 0.6);
      lab.st.visible = k === 2; lab.st.position.set(BL / 2 + 1.8, 8.4, 0);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- BATTLE OF BRITAIN: HOW A RAID WAS TRACKED ----------
function d3RaidBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const sea = d3Box(ctx, 26, 0.3, 20, 0x2f7fb8, 0, -0.15, 0); sea.position.x = 0;
  // land on the right, with a coast
  const land = new T.Shape(); land.moveTo(-1, -10); land.lineTo(13, -10); land.lineTo(13, 10); land.lineTo(0, 10); land.quadraticCurveTo(-3, 4, 1, 0); land.quadraticCurveTo(3.5, -4, -1, -10);
  const lm = new T.Mesh(new T.ShapeGeometry(land), d3Mat(0x7ab05a)); lm.rotation.x = -Math.PI / 2; lm.position.y = 0.02; scene.add(lm);
  // a radar mast on the coast
  const mast = new T.Group(); scene.add(mast);
  [[-0.7, 0], [0.7, 0]].forEach(function (p) { d3Box(ctx, 0.3, 7, 0.3, 0xcfcfcf, p[0] * 0.0 + 0.9, 3.5, p[1] * 0 + -0.7 + (p[0] > 0 ? 1.4 : 0), mast); });
  for (let i = 0; i < 4; i++) d3Box(ctx, 0.1, 0.1, 2.0, 0x9a9a9a, 0.9, 1.5 + i * 1.6, 0, mast);
  mast.position.set(-1.6, 0, 0.0);
  const beam = new T.Mesh(new T.CircleGeometry(12, 3, -0.45, 0.9), new T.MeshBasicMaterial({ color: 0x6adfff, transparent: true, opacity: 0.2, side: T.DoubleSide })); beam.rotation.x = -Math.PI / 2; beam.rotation.z = Math.PI; beam.position.set(-1.6, 0.05, 0); scene.add(beam);
  // the raid: a group of small aircraft markers
  const raid = new T.Group(); scene.add(raid);
  for (let i = 0; i < 6; i++) { const w = new T.Mesh(new T.ConeGeometry(0.28, 0.9, 3), new T.MeshStandardMaterial({ color: 0x2a2a2a })); w.rotation.z = -Math.PI / 2; w.position.set((i % 2) * -0.6, 0.9 + (i % 3) * 0.15, (i - 2.5) * 0.7); raid.add(w); }
  // observer posts inland
  const posts = [[3.5, -3.5], [5.5, -1.0], [7.2, 1.5], [8.5, 3.5], [6.0, 5.0]].map(function (p) { const h = new T.Mesh(new T.BoxGeometry(0.5, 0.6, 0.5), d3Mat(0x8a5a2f)); h.position.set(p[0], 0.3, p[1]); const r = new T.Mesh(new T.ConeGeometry(0.4, 0.3, 4), d3Mat(0x5a3a1a)); r.position.set(p[0], 0.75, p[1]); r.rotation.y = Math.PI / 4; scene.add(h); scene.add(r); return [h, r]; });
  // Bentley Priory: a larger building inland
  const bp = new T.Group(); const body = new T.Mesh(new T.BoxGeometry(2.4, 1.2, 1.6), d3Mat(0xd9cdb4)); body.position.y = 0.6; const roof = new T.Mesh(new T.BoxGeometry(2.6, 0.3, 1.8), d3Mat(0x7a3a2a)); roof.position.y = 1.35; bp.add(body); bp.add(roof); bp.position.set(10.0, 0, -4.0); scene.add(bp);
  const lines = [];
  function link(a, b, col) { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute([a[0], a[1], a[2], b[0], b[1], b[2]], 3)); const l = new T.Line(g, new T.LineBasicMaterial({ color: col })); l.visible = false; scene.add(l); lines.push(l); return l; }
  const rl = link([-1.6, 7.2, 0], [10, 2.2, -4], 0x6adfff);
  const pls = [[3.5, -3.5], [5.5, -1.0], [7.2, 1.5], [8.5, 3.5], [6.0, 5.0]].map(function (p) { return link([p[0], 1.2, p[1]], [10, 2.2, -4], 0xffd447); });
  const lab = { rad: d3Lab(ctx, "Chain Home radar", 1.0, "#bff0ff"), ob: d3Lab(ctx, "Observer Corps posts", 1.0, "#ffe9a0"), bp: d3Lab(ctx, "Bentley Priory: Filter Room", 1.0, "#ffffff"), raid: d3Lab(ctx, "Incoming raid", 1.0, "#ffffff"), sea: d3Lab(ctx, "Sea", 1.0, "#cfeaff") };
  const names = ["Chain Home radar saw the raid coming", "The Observer Corps watched once aircraft crossed the coast", "Both sent reports to the Filter Room at Bentley Priory"];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0; const k = Math.round(v);
      const ph = Math.max(0, Math.min(1, v / 1.4)), px = -11 + (motionAllowed() ? ph : (k === 0 ? 0.35 : k === 1 ? 0.9 : 1.0)) * 17;
      raid.position.set(Math.min(px, 6.5), 0, 0.5 + (motionAllowed() ? 0 : 0) + Math.sin(model.__t * 0.8) * 0.0);
      raid.rotation.y = 0;
      beam.visible = k === 0; beam.material.opacity = 0.14 + (motionAllowed() ? 0.08 * Math.sin(model.__t * 3) : 0);
      lines[0].visible = k === 0 ? false : true; lines[0].visible = k >= 2;
      pls.forEach(function (l) { l.visible = k >= 2; });
      posts.forEach(function (p) { p[0].material.emissive.setHex(k === 1 ? 0x6a4a10 : 0x000000); });
      lab.rad.visible = k === 0; lab.rad.position.set(-1.6, 8.3, 0); lab.raid.visible = k <= 1; lab.raid.position.set(-8, 2.4, 0.5);
      lab.ob.visible = k === 1; lab.ob.position.set(6.5, 2.4, 6.5); lab.bp.visible = k === 2; lab.bp.position.set(10, 3.4, -4);
      lab.sea.visible = k === 0; lab.sea.position.set(-9, 0.8, 7);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

(function () {
  function cam(d, az, el, tg) { return { dist: d, az: az, el: el, target: tg || [0, 2, 0], fov: 38, minEl: 0.05, maxEl: 1.35 }; }
  const maya = ix3d({
    say: "Here is El Castillo, the big Maya pyramid. Slide the Sun lower in the sky to see what happens on the stairway.",
    hint: "Slide the Sun lower",
    aspect: 1.5, camera: cam(26, 0.9, 0.4, [0, 3.5, 2]),
    stops: [
      { label: "Midday", note: "At midday on the equinox the Sun is high in the sky. The stairway has no pattern." },
      { label: "Late afternoon", note: "In the late afternoon the Sun is low. Triangles of shadow begin to appear on the side of the stairway." },
      { label: "Sunset", note: "As the equinox Sun sets, triangles of shadow slide down the stairway. They look like a snake. People travel from far away to see it twice a year." }
    ],
    build: d3CastilloBuild
  });
  ixInsertBefore("his-maya", "Twice a year something special happens here.", maya);

  const castle = ix3d({
    say: "Here are two kinds of castle. Slide from the first Norman castle to a later stone one.",
    hint: "Slide from wood to stone",
    aspect: 1.5, camera: cam(34, 0.35, 0.65, [0, 1.5, 0]),
    stops: [
      { label: "Motte and bailey", note: "A motte is a raised mound. A bailey is a walled courtyard beside it. Mottes were made of earth, with timber keeps and fences." },
      { label: "Stone castle", note: "Later, stone keeps replaced wood. The keep was the strongest tower, usually the lord's home and last refuge. A moat was a ditch, dry or full of water, and a drawbridge crossed a water moat." }
    ],
    build: d3CastleBuild
  });
  ixInsertBefore("his-castles", "The first Norman castles were mostly motte and bailey.", castle);

  const aq = ix3d({
    say: "Here is a Roman aqueduct crossing a valley. Turn it with your finger and pick a stage.",
    hint: "Pick a stage",
    aspect: 1.5, camera: cam(27, 0.4, 0.35, [0, 3.8, 0]),
    stops: [
      { label: "Water for the city", note: "Aqueducts brought fresh water into cities." },
      { label: "On arches", note: "The water ran in a channel on top of arches that carried it across the valley." },
      { label: "Concrete", note: "Roman concrete was a mix of sand, lime and volcanic ash. It has lasted about 2,000 years." }
    ],
    build: d3AqueductBuild
  });
  ixInsertBefore("his-rome", "Aqueducts brought fresh water into cities.", aq);

  const cave = ix3d({
    say: "Here is a cave in France called Lascaux, cut open so that you can see inside. Turn it with your finger.",
    hint: "Pick a stage",
    aspect: 1.5, camera: cam(30, 0.15, 0.7, [0, 0, 1]),
    stops: [
      { label: "The cave", note: "You are in France, in a cave called Lascaux. It is about 17,000 years ago." },
      { label: "Paintings", cam: { dist: 14, target: d3CavePt(0.42) }, note: "Close to 600 paintings cover the walls. People here are painting animals on the walls." },
      { label: "Animals", cam: { dist: 11, target: d3CavePt(0.55) }, note: "Most of the paintings show animals. Horses are the most common. The animals here are drawn as simple shapes." }
    ],
    build: d3CaveBuild
  });
  ixInsertBefore("his-early", "Back to the cave. Close to 600 paintings cover the walls.", cave);

  const indus = ix3d({
    say: "Here are two towns seen from above. Slide from an ordinary old town to an Indus city.",
    hint: "Slide between the towns",
    aspect: 1.5, camera: cam(36, 0.2, 0.95, [0, 0, 0]),
    stops: [
      { label: "Old town", note: "Look at an ordinary old town first. Streets twist and houses sit at all angles." },
      { label: "Indus city", note: "Now look at an Indus city. The streets were laid out on a grid. The bricks were all the same size." },
      { label: "Drains", note: "The cities had drainage systems to carry waste water away. Planned streets, drains and uniform bricks help big cities stay clean and orderly." }
    ],
    build: d3IndusBuild
  });
  ixInsertBefore("his-indus", "Now look at an Indus city.", indus);

  const zig = ix3d({
    say: "Here is the ziggurat of Ur. Turn it with your finger and pick a stage.",
    hint: "Pick a stage",
    aspect: 1.5, camera: cam(40, 0.5, 0.4, [0, 4, 1]),
    stops: [
      { label: "The ziggurat", note: "The ziggurat was built around 2100 BC by King Ur-Nammu. It was for the moon goddess Nanna." },
      { label: "In the city", note: "A ziggurat rises in the middle of a Sumerian city. A ziggurat held a temple for a god." },
      { label: "The lost top", note: "The top of the ziggurat had not survived. The archaeologist Leonard Woolley used ancient descriptions and pictures to work out how it looked. The blue temple is a reconstruction." }
    ],
    build: d3ZigguratBuild
  });
  ixInsertBefore("his-sumer", "The ziggurat was built around 2100 BC", zig);

  const ship = ix3d({
    say: "Here is a Viking longship. Turn it with your finger and pick a stage.",
    hint: "Pick a stage",
    aspect: 1.5, camera: cam(30, 0.5, 0.35, [0, 1.5, 0]),
    stops: [
      { label: "The hull", note: "A longship is long and narrow, with a high curved front. Longships were clinker-built, with overlapping planks." },
      { label: "Sail and oars", note: "On the sea, a sail and oars drove the ship." },
      { label: "In a river", note: "In a river, the shallow hull let the ship go on upstream. Longships let raiders reach far up rivers." }
    ],
    build: d3ShipBuild
  });
  ixInsertBefore("his-vikings", "Look at a longship.", ship);

  const rocket = ix3d({
    say: "Here is the boiler of Rocket, a steam engine, cut open. Turn it with your finger and slide through the stages.",
    hint: "Slide through the stages",
    aspect: 1.5, camera: cam(30, 0.5, 0.3, [0, 3.4, 0]),
    stops: [
      { label: "Fire and water", note: "A boiler is a tank where water is heated into steam. The fire is at the back and the water surrounds the tubes." },
      { label: "Hot gases", note: "Rocket's boiler had many tubes. Hot gases passed through them." },
      { label: "Faster steam", note: "This heated the water much faster. Rocket combined a multi-tube boiler and a blast-pipe, which the Science Museum Group calls a substantial advance over earlier designs." }
    ],
    build: d3RocketBuild
  });
  ixInsertBefore("his-victorians", "Rocket's boiler had many tubes.", rocket);

  const raid = ix3d({
    say: "Here is a map of the coast with a raid coming in. Slide through the stages to see how it was tracked.",
    hint: "Slide through the stages",
    aspect: 1.5, camera: cam(27, 0.3, 0.9, [3, 0, 0]),
    stops: [
      { label: "Radar", note: "Chain Home radar saw the raid coming. Its tall masts could pick up aircraft at a range of 80 miles." },
      { label: "Observers", note: "The Observer Corps watched once the aircraft crossed the coast, because radar could not look inland." },
      { label: "Filter Room", note: "Radar and observer reports went to the Filter Room at Bentley Priory." }
    ],
    build: d3RaidBuild
  });
  ixInsertBefore("his-battleofbritain", "Chain Home radar saw the raid coming.", raid);
})();
