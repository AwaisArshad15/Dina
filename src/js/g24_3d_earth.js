// 3D pictures for Earth science: Earth layers, volcano, coast, river, fossils, frost. Original procedural models, schematic and not to scale.

function d3Sky(ctx) {
  const T = ctx.T;
  ctx.scene.add(new T.HemisphereLight(0xe8f0ff, 0x6a5a40, 1.0));
  const sun = new T.DirectionalLight(0xfff2d8, 2.2); sun.position.set(8, 14, 10); ctx.scene.add(sun);
}

function d3Flat(ctx, pts, color, z, opts) {
  const T = ctx.T, sh = new T.Shape();
  pts.forEach(function (p, i) { if (i === 0) sh.moveTo(p[0], p[1]); else sh.lineTo(p[0], p[1]); });
  sh.closePath();
  const m = new T.Mesh(new T.ShapeGeometry(sh), new T.MeshStandardMaterial({ color: color, roughness: 0.9, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 - (z || 0) * 400, polygonOffsetUnits: -1, emissive: (opts && opts.emissive) || 0x000000 }));
  m.position.z = z || 0;
  return m;
}

// ---------- EARTH LAYERS ----------
function d3LayersBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const root = new T.Group(); root.rotation.y = Math.PI; scene.add(root); // the cut-away wedge faces the viewer
  const L = [
    { name: "Inner core", r0: 0, r1: 1.3, col: 0xffe9a0, em: 0x6a5a10 },
    { name: "Outer core", r0: 1.3, r1: 2.7, col: 0xf29a3a, em: 0x5a2a05 },
    { name: "Mantle", r0: 2.7, r1: 5.3, col: 0xd9531e, em: 0x4a1505 },
    { name: "Crust", r0: 5.3, r1: 5.6, col: 0x6b8f4a, em: 0x1a2a0a }
  ];
  const mats = [];
  L.forEach(function (l, i) {
    const m = new T.MeshStandardMaterial({ color: l.col, roughness: 0.8, side: T.DoubleSide, emissive: 0x000000 });
    mats.push(m);
    const cut = i >= 1; // every layer but the inner core has a wedge removed so the inner ones show
    const sph = new T.Mesh(new T.SphereGeometry(l.r1, 56, 40, 0, cut ? Math.PI * 1.5 : Math.PI * 2), m);
    root.add(sph);
    if (cut) {
      const ring = new T.RingGeometry(l.r0, l.r1, 40, 1, Math.PI / 2, Math.PI);
      const a = new T.Mesh(ring, m); root.add(a);
      const b = new T.Mesh(ring, m); b.rotation.y = -Math.PI / 2; root.add(b);
    }
  });
  const names = ["Earth is made of four layers", "Crust: the thin outside layer, where we live", "Mantle: the largest layer", "Outer core: the layer around the inner core", "Inner core: at the very centre, mainly solid iron and nickel"];
  const targetLayer = [-1, 3, 2, 1, 0];
  const labs = L.map(function (l) { const s = ctx.label(l.name, 0.9, "#ffffff"); s.visible = false; scene.add(s); return s; });
  const scr = [[0.2, 0.0], [1.5, -1.9], [3.0, -2.7], [4.0, 3.3]]; // screen offsets: inner core, outer core, mantle, crust
  const labPos = scr.map(function (q) { return [q[0] * 0.878 - 0.479, q[1], q[0] * 0.479 + 0.878]; });
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v), tl = targetLayer[k];
      mats.forEach(function (m, i) { m.emissive.setHex(i === tl ? L[i].em : 0x000000); });
      labs.forEach(function (s, i) { s.visible = i === tl; s.position.set(labPos[i][0], labPos[i][1], labPos[i][2]); });
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- VOLCANO ----------
function d3VolcanoBuild(ctx, mode) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const RG = 15, HC = 5.5, RC = 6;
  // ground
  const soil = new T.Mesh(new T.BoxGeometry(2 * RG, 5, RG), new T.MeshStandardMaterial({ color: 0x7a5a3a, roughness: 1 })); soil.position.set(0, -2.5, -RG / 2 - 0.005); scene.add(soil);
  const top = new T.Mesh(new T.PlaneGeometry(2 * RG, RG), new T.MeshStandardMaterial({ color: 0x6a9a55, roughness: 1 })); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.002, -RG / 2); scene.add(top);
  [[-1.2, 0x8a6a48], [-2.3, 0x6e4f33], [-3.5, 0x8a6a48]].forEach(function (b) { scene.add(d3Flat(ctx, [[-RG, b[0]], [RG, b[0]], [RG, b[0] - 0.55], [-RG, b[0] - 0.55]], b[1], 0.004)); });
  const cone = new T.Group(); scene.add(cone);
  // half cone outside (behind the cut face)
  const prof = [new T.Vector2(0, HC - 0.45), new T.Vector2(0.6, HC - 0.45), new T.Vector2(0.95, HC), new T.Vector2(RC, 0)];
  const outer = new T.Mesh(new T.LatheGeometry(prof, 48, Math.PI / 2, Math.PI), new T.MeshStandardMaterial({ color: 0x6b5d4f, roughness: 1, side: T.DoubleSide }));
  cone.add(outer);
  // cut face: bands of ash and cooled lava, nested like onion skins
  const bands = [[1, 0x3d3835], [0.88, 0xb9ab9a], [0.76, 0x4a4440], [0.64, 0xc4b7a6], [0.52, 0x3d3835], [0.4, 0xb9ab9a], [0.28, 0x4a4440]];
  const bandM = [];
  bands.forEach(function (b, i) {
    const s = b[0], pts = [[-RC * s, 0], [-0.95 * s, HC * s], [-0.6 * s, (HC - 0.45) * s], [0.6 * s, (HC - 0.45) * s], [0.95 * s, HC * s], [RC * s, 0]];
    const f = d3Flat(ctx, pts, b[1], 0.006 + i * 0.002); cone.add(f); bandM.push(f);
  });
  // chamber and vent (not scaled sideways)
  const glow = 0xe8521a;
  const chamber = new T.Mesh(new T.CircleGeometry(2.1, 32), new T.MeshStandardMaterial({ color: glow, emissive: 0x6a1a05, roughness: 0.6 })); chamber.scale.set(1.5, 0.8, 1); chamber.position.set(0, -3.1, 0.03); scene.add(chamber);
  const vent = new T.Mesh(new T.PlaneGeometry(0.6, 1), new T.MeshStandardMaterial({ color: glow, emissive: 0x6a1a05, roughness: 0.6 })); scene.add(vent);
  const chLab = ctx.label("Magma chamber", 1.1, "#ffd0a0"); chLab.position.set(3.6, -3.1, 0.5); chLab.visible = false; scene.add(chLab);
  const veLab = ctx.label("Main vent", 1.0, "#ffd0a0"); veLab.visible = false; scene.add(veLab);
  const crLab = ctx.label("Crater", 1.0, "#ffffff"); crLab.visible = false; scene.add(crLab);
  const ashLab = ctx.label("Ash", 0.9, "#e9ddc8"), lavaLab = ctx.label("Cooled lava", 0.9, "#d9c9b8"); ashLab.visible = false; lavaLab.visible = false; scene.add(ashLab); scene.add(lavaLab);
  // eruption
  const bombs = [], ash = [];
  for (let i = 0; i < 28; i++) { const b = new T.Mesh(new T.SphereGeometry(0.12, 8, 6), new T.MeshBasicMaterial({ color: i % 3 ? 0xff7a1a : 0xffc24a })); b.visible = false; scene.add(b); bombs.push(b); }
  for (let i = 0; i < 16; i++) { const a = new T.Mesh(new T.SphereGeometry(0.45, 10, 8), new T.MeshStandardMaterial({ color: 0x6d6a68, transparent: true, opacity: 0.55, roughness: 1, depthWrite: false })); a.visible = false; scene.add(a); ash.push(a); }
  const anat = [
    { label: "chamber" }, { label: "vent" }, { label: "crater" }, { label: "layers" }
  ];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      let m, k = Math.round(v);
      if (mode === "types") m = Math.max(0, Math.min(1, v)); else m = 0;
      const R = RC + (10 - RC) * m, H = HC + (2.4 - HC) * m;
      cone.scale.set(R / RC, H / HC, R / RC);
      const ventTop = H - 0.45, ventLen = ventTop + 3.1;
      vent.scale.set(1, ventLen, 1); vent.position.set(0, ventTop - ventLen / 2, 0.03);
      const erupt = mode === "types" ? true : k >= 2;
      const pulse = 0.5 + 0.5 * Math.sin(model.__t * 3);
      chamber.material.emissive.setHex(mode === "anatomy" && k === 0 ? 0xc0420e : 0x6a1a05);
      vent.material.emissive.setHex(mode === "anatomy" && k === 1 ? 0xc0420e : 0x6a1a05);
      chLab.visible = mode === "anatomy" && k === 0;
      veLab.visible = mode === "anatomy" && k === 1; veLab.position.set(2.2, 1.6, 0.5);
      crLab.visible = mode === "anatomy" && k === 2; crLab.position.set(-2.8, H + 1.0, 0.5);
      ashLab.visible = mode === "anatomy" && k === 3; ashLab.position.set(-3.3, 1.0, 0.8);
      lavaLab.visible = mode === "anatomy" && k === 3; lavaLab.position.set(3.7, 1.7, 0.8);
      const moving = motionAllowed();
      const sp = mode === "types" ? (m < 0.5 ? 1.0 : 0.55) : 1.0; // thick lava erupts high, runny lava stays low
      bombs.forEach(function (b, i) {
        b.visible = erupt;
        if (!erupt) return;
        const ph = moving ? (model.__t * 0.55 + i / bombs.length) % 1 : (0.3 + i / bombs.length) % 1;
        const ang = i * 2.4, out = (1.0 + (i % 5) * 0.55) * (mode === "types" && m > 0.5 ? 2.0 : 1.0);
        b.position.set(Math.cos(ang) * out * ph * 1.2, H + (3.2 * sp * ph - 3.2 * sp * ph * ph) * 1.4, Math.sin(ang) * out * ph * 0.9 + 0.4);
      });
      ash.forEach(function (a, i) {
        const show = erupt && (mode !== "types" || m < 0.5);
        a.visible = show;
        if (!show) return;
        const ph = moving ? (model.__t * 0.18 + i / ash.length) % 1 : (0.2 + i / ash.length) % 1;
        a.position.set(Math.sin(i * 1.7) * (0.5 + ph * 2.4), H + 1.2 + ph * 5.5, Math.cos(i * 2.3) * 0.8 + 0.3);
        const s = 0.7 + ph * 1.8; a.scale.set(s, s, s); a.material.opacity = 0.6 * (1 - ph * 0.8);
      });
      model.__k = k; model.__m = m;
    },
    hud: function () {
      if (mode === "types") return model.__m < 0.5 ? "Composite volcano: thick lava piles up steep" : "Shield volcano: runny lava spreads wide";
      return ["Magma waits in the magma chamber", "Magma rises through the main vent", "Lava and gas erupt from the crater", "Layers of ash and cooled lava build the mountain"][model.__k];
    }
  };
  return model;
}

// ---------- TERRAIN (coast and river) ----------
function d3Terrain(ctx, W, seg, hfn, colfn) {
  const T = ctx.T, g = new T.PlaneGeometry(W, W, seg, seg);
  g.rotateX(-Math.PI / 2);
  const mesh = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  mesh.__fn = hfn; mesh.__col = colfn; mesh.__seg = seg;
  d3TerrainFill(mesh, null);
  return mesh;
}

function d3TerrainFill(mesh, extra) {
  const g = mesh.geometry, p = g.attributes.position;
  if (!g.attributes.color) g.setAttribute("color", new THREE3.BufferAttribute(new Float32Array(p.count * 3), 3));
  const c = g.attributes.color;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), h = mesh.__fn(x, z, extra);
    p.setY(i, h);
    const e = 0.25, sl = Math.max(Math.abs(mesh.__fn(x + e, z, extra) - h), Math.abs(mesh.__fn(x, z + e, extra) - h)) / e;
    const col = mesh.__col(h, sl, x, z, extra);
    c.setXYZ(i, col[0], col[1], col[2]);
  }
  p.needsUpdate = true; c.needsUpdate = true;
  g.computeVertexNormals();
}

function d3Rgb(hex) { return [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255]; }
function d3Mix(a, b, t) { t = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function d3Smooth(a, b, x) { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

function d3Sea(ctx, W, level) {
  const T = ctx.T, g = new T.PlaneGeometry(W, W, 56, 56);
  g.rotateX(-Math.PI / 2);
  const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0x2f8fd0, transparent: true, opacity: 0.78, roughness: 0.25, metalness: 0.1 }));
  m.position.y = level;
  m.__base = Float32Array.from(g.attributes.position.array);
  return m;
}

function d3Waves(m, t, amp) {
  const p = m.geometry.attributes.position, b = m.__base;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3], z = b[i * 3 + 2]; p.setY(i, amp * (Math.sin(x * 0.9 + t * 1.6) + Math.sin(z * 1.1 - t * 1.2)) * 0.5); }
  p.needsUpdate = true; m.geometry.computeVertexNormals();
}

function d3CoastBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const SAND = d3Rgb(0xe3cf9a), GRASS = d3Rgb(0x6aa04c), ROCK = d3Rgb(0x8c8478), FLOOR = d3Rgb(0x3f6a7a), HILL = d3Rgb(0x58883e);
  function cz(x, e) { return 2.6 * e * Math.cos(x * 0.55) + 0.3; }
  function hfn(x, z, e) {
    e = e == null ? 1 : e;
    const d = cz(x, e) - z, c = 0.5 + 0.5 * Math.cos(x * 0.55); // c is 1 at a headland and 0 in a bay
    if (d < 0) return -1.4 * Math.min(1, -d / 3) - 0.05;
    const cliff = 1.5 + 0.4 * Math.sin(x * 2.1 + z);
    return c * cliff + (1 - c) * Math.min(d * 0.32, 0.9) + d * 0.14 + 0.15 * Math.sin(x * 1.3) * Math.sin(z * 1.1);
  }
  function col(h, sl, x, z) {
    if (h < -0.02) return d3Mix(FLOOR, SAND, d3Smooth(-1.4, -0.05, h));
    if (sl > 0.9) return ROCK;
    if (h < 0.4) return SAND;
    return d3Mix(GRASS, HILL, d3Smooth(1.5, 4, h));
  }
  const land = d3Terrain(ctx, 26, 170, hfn, col);
  land.position.z = 0; scene.add(land);
  const sea = d3Sea(ctx, 26, 0); scene.add(sea);
  const labs = { coast: ctx.label("Coastline", 1.1, "#ffffff"), bay: ctx.label("Bay", 1.2, "#ffffff"), head: ctx.label("Headland", 1.2, "#ffffff"), sea: ctx.label("Sea", 1.0, "#cfeaff"), land: ctx.label("Land", 1.0, "#e6f4cf") };
  Object.keys(labs).forEach(function (k) { labs[k].visible = false; scene.add(labs[k]); });
  labs.sea.position.set(0, 0.7, 7); labs.land.position.set(0, 3.4, -5);
  labs.head.position.set(0, 3.2, 3.2); labs.bay.position.set(-5.7, 1.2, 2.6); labs.coast.position.set(7.5, 1.2, 1.2);
  let lastE = 1;
  const model = {
    idle: true, __t: 0, __e: 1,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      const k = Math.round(v);
      const e = 1 - 0.55 * Math.max(0, Math.min(1, v - 2));
      if (Math.abs(e - lastE) > 0.004) { lastE = e; d3TerrainFill(land, e); }
      d3Waves(sea, motionAllowed() ? model.__t : 1.0, 0.07);
      labs.coast.visible = k === 0; labs.sea.visible = k === 0; labs.land.visible = k === 0;
      labs.bay.visible = k === 1; labs.head.visible = k === 2;
      model.__k = k;
    },
    hud: function () { return ["The coastline is where land meets sea", "A bay is where the land curves inwards", "A headland sticks out into the sea", "Waves wear away rock. The coast changes shape over time"][model.__k]; }
  };
  return model;
}

function d3RiverBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const SAND = d3Rgb(0xdccb98), GRASS = d3Rgb(0x6aa04c), HILL = d3Rgb(0x58883e), ROCK = d3Rgb(0x8c8478), SNOW = d3Rgb(0xf2f2ee), SEAF = d3Rgb(0x3f6a7a), BASIN = d3Rgb(0xe8c24a);
  const MAIN = [[-3, -11], [-2, -8], [-3.2, -5], [-1.2, -2.6], [0, 0], [1.3, 3], [0.4, 6], [0, 8.6]];
  const TRIB = [[6.2, -9], [5, -6], [3.6, -3], [2, -1.2], [0, 0]];
  const BASINP = [[-10, -12.4], [10, -12.4], [11, -4], [8.5, 3.5], [3.5, 8.6], [-3.5, 8.6], [-8.5, 3.5], [-11, -4]];
  function dseg(px, pz, a, b) { const vx = b[0] - a[0], vz = b[1] - a[1], t = Math.max(0, Math.min(1, ((px - a[0]) * vx + (pz - a[1]) * vz) / (vx * vx + vz * vz))); const dx = px - a[0] - vx * t, dz = pz - a[1] - vz * t; return Math.sqrt(dx * dx + dz * dz); }
  function dist(px, pz, pl) { let m = 1e9; for (let i = 0; i < pl.length - 1; i++) m = Math.min(m, dseg(px, pz, pl[i], pl[i + 1])); return m; }
  function width(z) { return 0.28 + 0.9 * d3Smooth(-11, 8.6, z); }
  function inside(px, pz) { let c = false; for (let i = 0, j = BASINP.length - 1; i < BASINP.length; j = i++) { const a = BASINP[i], b = BASINP[j]; if (((a[1] > pz) !== (b[1] > pz)) && (px < (b[0] - a[0]) * (pz - a[1]) / (b[1] - a[1]) + a[0])) c = !c; } return c; }
  function base(x, z) { return 5.2 * d3Smooth(9.5, -12, z) + 1.0 * Math.sin(x * 0.55 + 1) * Math.sin(z * 0.5) * d3Smooth(6, -8, z) + 0.8 * Math.sin(x * 0.9) * d3Smooth(2, -9, z); }
  function hfn(x, z) {
    let h = base(x, z);
    const dm = dist(x, z, MAIN), dt = dist(x, z, TRIB), w = width(z);
    h -= 0.5 * Math.exp(-Math.pow(dm / (w * 1.6), 2));
    h -= 0.4 * Math.exp(-Math.pow(dt / (0.5 * 1.6), 2));
    if (z > 8.6) h = Math.min(h, -0.6 * d3Smooth(8.6, 11, z) - 0.05);
    return h;
  }
  let basinOn = false;
  function col(h, sl, x, z) {
    let c;
    if (h < -0.02) c = d3Mix(SEAF, SAND, d3Smooth(-1.2, -0.05, h));
    else if (h > 4.4) c = SNOW;
    else if (sl > 1.0) c = ROCK;
    else if (h < 0.35) c = SAND;
    else c = d3Mix(GRASS, HILL, d3Smooth(1.0, 3.6, h));
    if (basinOn && inside(x, z) && h >= -0.02) c = d3Mix(c, BASIN, 0.45);
    return c;
  }
  const land = d3Terrain(ctx, 28, 140, hfn, col); scene.add(land);
  const sea = d3Sea(ctx, 28, 0); sea.position.z = 0; scene.add(sea);
  // the rivers as flat ribbons following the carved channels
  function ribbon(pl, w0fn, extraEnd) {
    const pts = [];
    for (let i = 0; i < pl.length - 1; i++) for (let s = 0; s < 8; s++) { const t = s / 8; pts.push([pl[i][0] + (pl[i + 1][0] - pl[i][0]) * t, pl[i][1] + (pl[i + 1][1] - pl[i][1]) * t]); }
    pts.push(pl[pl.length - 1]);
    const pos = [], idx = [];
    pts.forEach(function (p, i) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.sqrt(tx * tx + tz * tz) || 1; tx /= l; tz /= l;
      const w = w0fn(p[1], i / pts.length);
      const y = Math.max(0.03, hfn(p[0], p[1]) + 0.1);
      pos.push(p[0] - tz * w, y, p[1] + tx * w, p[0] + tz * w, y, p[1] - tx * w);
      if (i > 0) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
    });
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    return new T.Mesh(g, new T.MeshStandardMaterial({ color: 0x3aa0e0, roughness: 0.2, side: T.DoubleSide, emissive: 0x0a2a44 }));
  }
  scene.add(ribbon(MAIN, function (z, f) { return width(z) * 0.9 + (z > 6.2 ? (z - 6.2) * 0.9 : 0); }));
  scene.add(ribbon(TRIB, function (z) { return 0.3; }));
  // the edge of the drainage basin
  const lp = []; BASINP.forEach(function (p) { lp.push(p[0], Math.max(0.2, hfn(p[0], p[1])) + 0.3, p[1]); }); lp.push(lp[0], lp[1], lp[2]);
  const lg = new T.BufferGeometry(); lg.setAttribute("position", new T.Float32BufferAttribute(lp, 3));
  const basinLine = new T.Line(lg, new T.LineBasicMaterial({ color: 0xffd447 })); basinLine.visible = false; scene.add(basinLine);
  function pin(x, z, color) { const g = new T.Group(); const s = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 1.2, 8), new T.MeshBasicMaterial({ color: 0xffffff })); s.position.y = 0.6; const h = new T.Mesh(new T.SphereGeometry(0.2, 12, 8), new T.MeshBasicMaterial({ color: color })); h.position.y = 1.25; g.add(s); g.add(h); g.position.set(x, Math.max(0, hfn(x, z)), z); g.visible = false; scene.add(g); return g; }
  const pins = [pin(-3, -11, 0xff4b3a), pin(0, 0, 0xffd447), pin(0, 8.6, 0x5fc9ff)];
  const labs = [ctx.label("Source", 1.1, "#ffd0c8"), ctx.label("Confluence", 1.1, "#ffe9a0"), ctx.label("Mouth", 1.1, "#cfeaff"), ctx.label("Tributary", 1.0, "#ffffff"), ctx.label("Estuary", 1.0, "#cfeaff"), ctx.label("Drainage basin", 1.2, "#ffe9a0")];
  labs.forEach(function (l) { l.visible = false; scene.add(l); });
  const lp2 = [[-3, 2.0, -11], [0.3, 1.6, 0], [0.4, 1.5, 8.6], [6, 2.4, -9], [0.4, 0.9, 7.4], [-6, 3.5, -2]];
  lp2.forEach(function (p, i) { labs[i].position.set(p[0], p[1], p[2]); });
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      const k = Math.round(v);
      const want = k === 3;
      if (want !== basinOn) { basinOn = want; d3TerrainFill(land, null); }
      basinLine.visible = want;
      d3Waves(sea, motionAllowed() ? model.__t : 1.0, 0.06);
      pins[0].visible = k === 0; pins[1].visible = k === 1; pins[2].visible = k === 2;
      labs[0].visible = k === 0; labs[1].visible = k === 1; labs[3].visible = k === 1; labs[2].visible = k === 2; labs[4].visible = k === 2; labs[5].visible = k === 3;
      model.__k = k;
    },
    hud: function () { return ["The source: where the river starts in the hills", "A tributary joins the river at the confluence", "The mouth: the river meets the sea at the estuary", "The drainage basin: all the land that drains into the river"][model.__k]; }
  };
  return model;
}

// ---------- FOSSIL LAYERS ----------
function d3FossilBuild(ctx, finalOnly) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const W = 12, D = 5;
  const sea = new T.Mesh(new T.BoxGeometry(W, 0.4, D), new T.MeshStandardMaterial({ color: 0x8a7a5a, roughness: 1 })); sea.position.y = -0.2; scene.add(sea);
  const water = new T.Mesh(new T.BoxGeometry(W, 6.2, D), new T.MeshStandardMaterial({ color: 0x3a8fd0, transparent: true, opacity: 0.22, depthWrite: false })); water.position.y = 3.1; scene.add(water);
  const cols = [0xc9a36b, 0xa6906a, 0xd6bd8a, 0x9a8a6e, 0xcdb48a, 0xb09a72];
  const layers = cols.map(function (c, i) {
    const m = new T.Mesh(new T.BoxGeometry(W, 1, D), new T.MeshStandardMaterial({ color: c, roughness: 1 }));
    m.position.y = 0.5 + i * 1.0; scene.add(m); return m;
  });
  function fish(color) {
    const g = new T.Group(), mt = new T.MeshStandardMaterial({ color: color, roughness: 0.6 });
    const spine = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 2.0, 6), mt); spine.rotation.z = Math.PI / 2; g.add(spine);
    for (let i = 0; i < 7; i++) { const r = new T.Mesh(new T.TorusGeometry(0.28 - Math.abs(i - 3) * 0.04, 0.025, 6, 12, Math.PI), mt); r.position.x = -0.8 + i * 0.27; r.rotation.y = Math.PI / 2; g.add(r); }
    const skull = new T.Mesh(new T.SphereGeometry(0.3, 12, 8), mt); skull.scale.set(1.2, 0.85, 0.7); skull.position.x = 1.15; g.add(skull);
    const tail = new T.Mesh(new T.ConeGeometry(0.33, 0.55, 3), mt); tail.rotation.z = Math.PI / 2; tail.position.x = -1.25; g.add(tail);
    return g;
  }
  function shell(color) { const g = new T.Group(), mt = new T.MeshStandardMaterial({ color: color, roughness: 0.6 }); for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.TorusGeometry(0.1 + i * 0.1, 0.05, 8, 20, Math.PI * 1.7), mt); t.position.z = i * 0.01; t.rotation.z = i * 0.7; g.add(t); } return g; }
  const bone = fish(0xf4efe0); bone.position.set(0, 0.12, 2.0); scene.add(bone);
  const boneF = fish(0x6e675a); boneF.position.set(0, 0.5, 2.52); boneF.scale.set(0.8, 0.8, 0.3); scene.add(boneF);
  const upper = shell(0xf4efe0); upper.position.set(-3.2, 4.5, 2.52); scene.add(upper);
  const upper2 = fish(0xf4efe0); upper2.position.set(2.6, 3.5, 2.52); upper2.scale.set(0.8, 0.8, 0.3); scene.add(upper2);
  const labs = { oldest: ctx.label("Oldest layer", 1.1, "#ffe9a0"), newest: ctx.label("Newest layer", 1.1, "#ffe9a0"), fossil: ctx.label("Fossil", 1.0, "#ffffff") };
  Object.keys(labs).forEach(function (k) { labs[k].visible = false; scene.add(labs[k]); });
  const arrow = new T.Group();
  const sh = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 5.2, 8), new T.MeshBasicMaterial({ color: 0xffe9a0 })); arrow.add(sh);
  const hd = new T.Mesh(new T.ConeGeometry(0.28, 0.5, 12), new T.MeshBasicMaterial({ color: 0xffe9a0 })); hd.position.y = 2.7; arrow.add(hd);
  arrow.position.set(-7.0, 3.1, 2.5); arrow.visible = false; scene.add(arrow);
  const n = finalOnly ? 2 : 5;
  const msg = finalOnly ? ["A fossil in a deep layer is usually older", "A fossil near the top is usually newer"] : ["An animal dies and sinks to the sea floor", "Layers of mud and sand cover the hard parts", "More layers build up and squash the lower ones", "Over a very long time the layers turn into rock", "The cliff shows layers: bottom oldest, top newest"];
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      const grow = finalOnly ? 6 : (v <= 0 ? 0 : v <= 1 ? v * 1.2 : v <= 2 ? 1.2 + (v - 1) * 2.3 : v <= 3 ? 3.5 + (v - 2) * 2.5 : 6);
      layers.forEach(function (m, i) {
        const t = Math.max(0, Math.min(1, grow - i));
        m.visible = t > 0.01; m.scale.y = Math.max(0.01, t); m.position.y = i + 0.5 * t;
      });
      const rock = finalOnly || v >= 2.5;
      layers.forEach(function (m, i) { m.material.color.setHex(rock ? [0xb78f5e, 0x8e7a58, 0xc5aa76, 0x877860, 0xbb9f74, 0x9b8760][i] : cols[i]); m.material.transparent = !rock; m.material.opacity = rock ? 1 : 0.5; });
      water.visible = !rock;
      bone.visible = !finalOnly && !rock;
      boneF.visible = finalOnly || rock;
      upper.visible = finalOnly || k === 4; upper2.visible = finalOnly || k === 4;
      arrow.visible = finalOnly ? false : k === 4;
      labs.oldest.visible = finalOnly ? k === 0 : k === 4; labs.newest.visible = finalOnly ? k === 1 : k === 4; labs.fossil.visible = finalOnly ? false : k === 0;
      labs.oldest.position.set(-6.8, 0.7, 2.6); labs.newest.position.set(-6.8, 5.7, 2.6); labs.fossil.position.set(0, 1.2, 1.6);
      model.__k = k;
    },
    hud: function () { return msg[model.__k || 0]; }
  };
  return model;
}

// ---------- FROST WEATHERING ----------
function d3FrostBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const ground = new T.Mesh(new T.CylinderGeometry(7, 7, 0.4, 40), new T.MeshStandardMaterial({ color: 0x7a8a6a, roughness: 1 })); ground.position.y = -0.2; scene.add(ground);
  function rockGeo() {
    const g = new T.IcosahedronGeometry(2.1, 3), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.11 * Math.sin(x * 2.1 + y) * Math.sin(z * 1.7) + 0.06 * Math.sin(y * 4 + z * 3); p.setXYZ(i, x * n * 1.15, y * n * 0.85, z * n); }
    g.computeVertexNormals(); return g;
  }
  const geo = rockGeo();
  const rm = new T.MeshStandardMaterial({ color: 0x8c8478, roughness: 0.95, side: T.DoubleSide });
  const left = new T.Mesh(geo, rm), right = new T.Mesh(geo, rm);
  const pl = new T.Plane(new T.Vector3(-1, 0, 0), 0), pr = new T.Plane(new T.Vector3(1, 0, 0), 0);
  const mL = rm.clone(), mR = rm.clone();
  mL.clippingPlanes = [pl]; mR.clippingPlanes = [pr];
  left.material = mL; right.material = mR;
  left.position.y = 1.7; right.position.y = 1.7; scene.add(left); scene.add(right);
  const inner = new T.MeshStandardMaterial({ color: 0x5a554c, roughness: 1 });
  const ice = new T.Mesh(new T.BoxGeometry(1, 3.6, 3.4), new T.MeshStandardMaterial({ color: 0x4aa8ee, transparent: true, opacity: 0.85, roughness: 0.1, emissive: 0x0a2a44 }));
  ice.position.y = 1.7; scene.add(ice);
  ctx.renderer.localClippingEnabled = true;
  const drops = []; for (let i = 0; i < 6; i++) { const d = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), new T.MeshBasicMaterial({ color: 0x7ac4ff })); d.visible = false; scene.add(d); drops.push(d); }
  const flake = []; for (let i = 0; i < 8; i++) { const f = new T.Mesh(new T.OctahedronGeometry(0.09), new T.MeshBasicMaterial({ color: 0xffffff })); f.visible = false; scene.add(f); flake.push(f); }
  const tl = ctx.label("Temperature", 1.0, "#ffffff"); tl.position.set(-4.6, 4.8, 0); scene.add(tl);
  const msg = ["Rain fills a crack in the rock", "At night the water freezes and expands", "The ice pushes the crack wider", "In the day the ice melts. The crack stays wider", "After many winters the rock splits apart"];
  const gap = [0.08, 0.12, 0.4, 0.34, 1.4], iceA = [0.0, 0.2, 1.0, 0.0, 0.0];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      const i0 = Math.max(0, Math.min(4, Math.floor(v))), i1 = Math.min(4, i0 + 1), f = v - i0, k = Math.round(v);
      const g = gap[i0] + (gap[i1] - gap[i0]) * f;
      left.position.x = -g / 2; right.position.x = g / 2;
      left.rotation.z = k === 4 ? 0.08 * Math.min(1, (v - 3)) : 0; right.rotation.z = -left.rotation.z;
      pl.constant = -g / 2; pr.constant = -g / 2;
      const ia = iceA[i0] + (iceA[i1] - iceA[i0]) * f;
      ice.visible = k <= 3; ice.scale.set(Math.max(0.01, g), 1, 1);
      const water = k <= 1;
      ice.material.color.setHex(k === 2 ? 0xe8f6ff : k === 1 ? 0x8cc8f6 : 0x4aa8ee);
      ice.material.opacity = k === 3 ? 0.35 : 0.9;
      drops.forEach(function (d, i) { d.visible = k === 0 || k === 3; if (d.visible) { const ph = motionAllowed() ? (model.__t * 0.7 + i / 6) % 1 : (i / 6 + 0.3) % 1; d.position.set(-1.3 + (i % 3) * 1.3, 4.2 - ph * 2.2, 1.0 * (i % 2 ? 1 : -1)); } });
      flake.forEach(function (d, i) { d.visible = k === 1 || k === 2; if (d.visible) { const ph = motionAllowed() ? (model.__t * 0.4 + i / 8) % 1 : (i / 8 + 0.2) % 1; d.position.set(-2.8 + (i * 0.8) % 5.6, 5 - ph * 3, (i % 3 - 1) * 1.2); } });
      tl.visible = false;
      model.__k = k;
    },
    hud: function () { return msg[model.__k || 0]; }
  };
  return model;
}

(function () {
  const layers = ix3d({
    say: "Here is a model of Earth with a slice cut away so that you can see inside. Turn it with your finger and pick a layer.",
    hint: "Pick a layer",
    aspect: 1.5,
    camera: { dist: 17, az: 0.5, el: 0.3, target: [0, 0, 0], fov: 38, minEl: -0.8, maxEl: 1.2 },
    stops: [
      { label: "Four layers", note: "Earth is made of four layers. From the outside in they are the crust, the mantle, the outer core and the inner core. The model is not to scale: the real crust is much thinner." },
      { label: "Crust", note: "We live on the crust, the outside layer of Earth." },
      { label: "Mantle", note: "The mantle is the largest layer. Magma comes from the mantle." },
      { label: "Outer core", note: "The outer core is the layer around the inner core." },
      { label: "Inner core", note: "The inner core is at the very centre. It is mainly solid iron and nickel." }
    ],
    build: d3LayersBuild
  });
  ixInsertBefore("geo-volcanoes", "We live on the crust.", layers);

  const volc = ix3d({
    say: "Here is a volcano cut in half. Look at the magma chamber, the vent and the crater. Slide through the stages.",
    hint: "Slide through the stages",
    aspect: 1.6,
    camera: { dist: 22, az: 0.15, el: 0.18, target: [0, 0.5, 0], fov: 38, minEl: -0.1, maxEl: 1.2 },
    stops: [
      { label: "Magma chamber", note: "Magma waits in the magma chamber, deep under the ground. Magma is molten rock under the ground.", cam: { dist: 19, target: [0, -1.5, 0] } },
      { label: "Main vent", note: "The magma travels up through the main vent.", cam: { dist: 17, target: [0, 1.2, 0] } },
      { label: "Crater", note: "The mouth of the volcano is the crater. Once magma reaches the surface it is called lava. Volcanoes erupt, they do not explode.", cam: { dist: 15, target: [0, 4.0, 0] } },
      { label: "Layers", note: "Ash settles in one layer and lava cools into rock in another. Over many eruptions the layers build up and the volcano grows into a mountain.", cam: { dist: 22, target: [0, 0.5, 0] } }
    ],
    build: function (c) { return d3VolcanoBuild(c, "anatomy"); }
  });
  ixInsertBefore("geo-volcanoes", "Magma waits in the magma chamber.", volc);

  const vtypes = ix3d({
    say: "Here are the two main types of volcano. Slide from one to the other and see how the shape changes.",
    hint: "Slide between the two types",
    aspect: 1.6,
    camera: { dist: 27, az: 0.15, el: 0.2, target: [0, 1.5, 0], fov: 38, minEl: -0.1, maxEl: 1.2 },
    stops: [
      { label: "Composite", note: "A composite volcano has thick lava and violent eruptions. Thick lava piles up into a steep cone. Mount Etna in Sicily, Italy is a composite volcano." },
      { label: "Shield", note: "A shield volcano has very runny lava. It flows a long way and builds gentle slopes, so the volcano is wide and low." }
    ],
    build: function (c) { return d3VolcanoBuild(c, "types"); }
  });
  ixInsertBefore("geo-volcanoes", "A shield volcano has very runny lava.", vtypes);

  const coast = ix3d({
    say: "Here is a model of a stretch of coast, seen from above. Turn it with your finger and slide through the stages.",
    hint: "Slide through the stages",
    aspect: 1.6,
    camera: { dist: 31, az: 0.1, el: 0.8, target: [0, 0, 1], fov: 38, minEl: 0.2, maxEl: 1.45 },
    stops: [
      { label: "Coastline", note: "The coastline is where the land meets the sea." },
      { label: "Bay", note: "A bay is an inlet of the sea where the land curves inwards.", cam: { dist: 20, target: [-5.7, 0, 2] } },
      { label: "Headland", note: "A headland is a cliff that sticks out into the sea. It is surrounded by water on three sides.", cam: { dist: 20, target: [0, 1, 2.5] } },
      { label: "Waves at work", note: "Waves wear away rock along the coast. Over a very long time the coast changes shape. The model shows the headland slowly wearing back.", cam: { dist: 31, target: [0, 0, 1] } }
    ],
    build: d3CoastBuild
  });
  ixInsertBefore("geo-coasts", "A bay is an inlet of the sea", coast);

  const river = ix3d({
    say: "Here is a river seen from above, from the hills to the sea. Turn it with your finger and slide through the stages.",
    hint: "Follow the river",
    aspect: 1.6,
    camera: { dist: 30, az: 0.0, el: 0.75, target: [0, 0, 0], fov: 38, minEl: 0.2, maxEl: 1.45 },
    stops: [
      { label: "Source", note: "Every river starts somewhere. The start is the source, usually in the hills.", cam: { dist: 24, target: [-2, 1.5, -9] } },
      { label: "Confluence", note: "A smaller river that joins a bigger river is a tributary. Where the two meet is a confluence.", cam: { dist: 24, target: [1, 0, -1] } },
      { label: "Mouth", note: "The river flows downhill and enters the sea at the mouth. Estuaries are found at the mouth, where the river meets the sea.", cam: { dist: 24, target: [0, 0, 6] } },
      { label: "Drainage basin", note: "All the land that drains into a river and its tributaries is its drainage basin. The yellow line marks the edge.", cam: { dist: 32, target: [0, 0, -1] } }
    ],
    build: d3RiverBuild
  });
  ixInsertBefore("geo-rivers", "Every river starts somewhere", river);

  const foss = ix3d({
    say: "Here is how a fossil forms. Slide through the stages from an animal that dies to a cliff full of rock layers.",
    hint: "Slide through the stages",
    aspect: 1.6,
    camera: { dist: 20, az: 0.2, el: 0.25, target: [0, 2.8, 0], fov: 38, minEl: 0.0, maxEl: 1.2 },
    stops: [
      { label: "An animal dies", note: "When an animal dies the soft parts decay soon after. Hard parts such as bones, shells and teeth can last." },
      { label: "Buried", note: "Layers of mud and sand cover the hard parts." },
      { label: "More layers", note: "The layers get heavier and squash together." },
      { label: "Rock and fossil", note: "Over a very long time the layers turn into rock. Minerals can replace the bone, so the bone is turned to stone. This is a fossil." },
      { label: "A cliff", note: "Later, rock wears away and the layers show in a cliff. Fossils can be found in them." }
    ],
    build: function (c) { return d3FossilBuild(c, false); }
  });
  ixInsertBefore("his-deep", "Layers of mud and sand cover the hard parts.", foss);

  const age = ix3d({
    say: "Here is a cliff with a fossil near the bottom and fossils near the top. Look at which is older.",
    hint: "Pick a layer",
    aspect: 1.6,
    camera: { dist: 20, az: 0.2, el: 0.25, target: [0, 2.8, 0], fov: 38, minEl: 0.0, maxEl: 1.2 },
    stops: [
      { label: "Bottom layer", note: "In sedimentary rock the bottom layers are the oldest. A fossil in a deep layer is usually older." },
      { label: "Top layers", note: "The top layers are the newest. A fossil near the top is usually newer." }
    ],
    build: function (c) { return d3FossilBuild(c, true); }
  });
  ixInsertBefore("his-deep", "Rock layers help too.", age);

  const frost = ix3d({
    say: "Here is a rock with a crack in it. Slide through the stages to see what frost can do to rock.",
    hint: "Slide through the stages",
    aspect: 1.6,
    camera: { dist: 15, az: 0.25, el: 0.25, target: [0, 2.0, 0], fov: 38, minEl: 0.0, maxEl: 1.2 },
    stops: [
      { label: "Water in a crack", note: "Rain water runs into a crack in the rock." },
      { label: "It freezes", note: "When the temperature drops the water freezes. Ice takes up more room than water, so it expands." },
      { label: "Ice pushes", note: "The ice forces the crack apart." },
      { label: "It thaws", note: "When it warms the ice melts. The crack is now wider, and more water can get in." },
      { label: "Many winters", note: "Freezing and thawing again and again splits the rock into pieces. This is physical weathering. The rock breaks in place, it is not moved." }
    ],
    build: d3FrostBuild
  });
  ixInsertBefore("geo-weathering", "Physical weathering breaks rock", frost);
})();
