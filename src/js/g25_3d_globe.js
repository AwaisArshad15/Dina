// 3D pictures for globe topics and map skills. Original procedural models.

// A point on the globe. The picture and the turning of the globe agree: longitude L turns to the front when the globe is turned by -90 degrees minus L.
function d3Ll(lat, lon, R) {
  const a = lat * Math.PI / 180, o = lon * Math.PI / 180;
  return [R * Math.cos(a) * Math.cos(o), R * Math.sin(a), -R * Math.cos(a) * Math.sin(o)];
}
function d3Face(lon) { return -Math.PI / 2 - lon * Math.PI / 180; }

function d3Globe(ctx, R, tex) {
  const T = ctx.T, g = new T.Group();
  g.add(new T.Mesh(new T.SphereGeometry(R, 64, 44), new T.MeshStandardMaterial({ map: tex || d3EarthTex(ctx), roughness: 0.9 })));
  ctx.scene.add(g);
  return g;
}

function d3Lat(ctx, parent, R, lat, color, tube) {
  const T = ctx.T, a = lat * Math.PI / 180;
  const m = new T.Mesh(new T.TorusGeometry(R * Math.cos(a) * 1.004, tube || 0.03, 8, 96), new T.MeshBasicMaterial({ color: color }));
  m.rotation.x = Math.PI / 2; m.position.y = R * Math.sin(a) * 1.004; parent.add(m); return m;
}

function d3Lon(ctx, parent, R, lon, color, tube) {
  const T = ctx.T, g = new T.Group();
  const m = new T.Mesh(new T.TorusGeometry(R * 1.004, tube || 0.03, 8, 64, Math.PI), new T.MeshBasicMaterial({ color: color }));
  m.rotation.z = -Math.PI / 2; g.add(m); g.rotation.y = lon * Math.PI / 180; parent.add(g); return g;
}

function d3Pin(ctx, parent, R, lat, lon, color) {
  const T = ctx.T, dir = new T.Vector3(...d3Ll(lat, lon, 1)), pin = new T.Group();
  const s = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.8, 8), new T.MeshBasicMaterial({ color: 0xf5f0e6 })); s.position.y = 0.4;
  const h = new T.Mesh(new T.SphereGeometry(0.2, 16, 12), new T.MeshBasicMaterial({ color: color })); h.position.y = 0.9;
  pin.add(s); pin.add(h); pin.position.copy(dir).multiplyScalar(R); pin.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
  parent.add(pin); return pin;
}

function d3Space(ctx) {
  const T = ctx.T;
  ctx.scene.add(new T.AmbientLight(0xffffff, 0.75));
  const sun = new T.DirectionalLight(0xffffff, 2.0); sun.position.set(5, 6, 9); ctx.scene.add(sun);
  d3Stars(ctx, 220);
  return sun;
}

function d3Set(a, vis) { a.forEach(function (o, i) { o.visible = !!vis[i]; }); }

// ---------- LATITUDE AND LONGITUDE ----------
function d3LatLonBuild(ctx) {
  const T = ctx.T, R = 4;
  d3Space(ctx);
  const earth = d3Globe(ctx, R);
  const latsAll = [], lonsAll = [];
  [-60, -30, 30, 60].forEach(function (l) { latsAll.push(d3Lat(ctx, earth, R, l, 0xffffff, 0.03)); });
  const eq = d3Lat(ctx, earth, R, 0, 0xff5a3c, 0.06); latsAll.push(eq);
  for (let l = 0; l < 360; l += 30) { if (l % 180 !== 0 || true) lonsAll.push(d3Lon(ctx, earth, R, l, 0xffe08a, 0.03)); }
  const five = [66.5, 23.5, 0, -23.5, -66.5].map(function (l, i) { return d3Lat(ctx, earth, R, l, [0x8fe3ff, 0xffd447, 0xff5a3c, 0xffd447, 0x8fe3ff][i], 0.06); });
  const fiveNames = ["Arctic Circle", "Tropic of Cancer", "Equator", "Tropic of Capricorn", "Antarctic Circle"];
  const fiveLabs = fiveNames.map(function (n) { const s = ctx.label(n, 0.85, "#ffffff"); s.visible = false; ctx.scene.add(s); return s; });
  const pm = d3Lon(ctx, earth, R, 0, 0xff5a3c, 0.07);
  const riyadh = d3Pin(ctx, earth, R, 24.7, 46.7, 0xff4b3a), greenwich = d3Pin(ctx, earth, R, 51.5, 0, 0xffd447);
  const latLab = ctx.label("Latitude", 1.1, "#ffffff"), lonLab = ctx.label("Longitude", 1.1, "#ffe08a"), eqLab = ctx.label("Equator 0°", 0.9, "#ffb3a0"), pmLab = ctx.label("Prime Meridian 0°", 0.95, "#ffb3a0"), grLab = ctx.label("Greenwich", 0.9, "#ffe08a"), riLab = ctx.label("Riyadh", 0.9, "#ffb3a8");
  const eLab = ctx.label("East", 1.0, "#cfeaff"), wLab = ctx.label("West", 1.0, "#cfeaff");
  [latLab, lonLab, eqLab, pmLab, grLab, riLab, eLab, wLab].forEach(function (s) { s.visible = false; ctx.scene.add(s); });
  const face = [0, 0, 46.7, 0, 0], names = ["Lines of latitude go across the globe", "Lines of longitude go from pole to pole", "Latitude and longitude together give coordinates", "The five main lines of latitude", "The Prime Meridian is 0 degrees longitude"];
  let rot = d3Face(0), want = rot;
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      want = d3Face(face[k]); rot += (want - rot) * (motionAllowed() ? 0.12 : 1); earth.rotation.y = rot;
      latsAll.forEach(function (o) { o.visible = k === 0 || k === 2; });
      eq.visible = k === 0 || k === 2;
      lonsAll.forEach(function (o) { o.visible = k === 1 || k === 2; });
      d3Set(five, [k === 3, k === 3, k === 3, k === 3, k === 3]);
      pm.visible = k === 4; riyadh.visible = k === 2; greenwich.visible = k === 4;
      fiveLabs.forEach(function (s, i) { s.visible = k === 3; const y = [66.5, 23.5, 0, -23.5, -66.5][i], x = [-5.6, 5.8, -5.6, 5.8, -5.6][i]; s.position.set(x, R * Math.sin(y * Math.PI / 180) * 0.95, 4.2); });
      latLab.visible = k === 0; latLab.position.set(5.6, 2.6, 4);
      lonLab.visible = k === 1; lonLab.position.set(0, 5.1, 3);
      eqLab.visible = k === 0; eqLab.position.set(-5.4, 0.0, 4);
      pmLab.visible = k === 4; pmLab.position.set(-5.0, -3.9, 3);
      grLab.visible = k === 4; grLab.position.set(-1.0, 4.9, 4);
      riLab.visible = k === 2; riLab.position.set(1.5, 1.8, 6);
      eLab.visible = k === 4; eLab.position.set(5.4, 0.4, 3); wLab.visible = k === 4; wLab.position.set(-5.4, 0.4, 3);
      earth.children.forEach(function () { });
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- EQUATOR AND HEMISPHERES ----------
function d3EquatorBuild(ctx) {
  const T = ctx.T, R = 4;
  d3Space(ctx);
  const earth = d3Globe(ctx, R);
  const eq = d3Lat(ctx, earth, R, 0, 0xff5a3c, 0.08);
  const north = new T.Mesh(new T.SphereGeometry(R * 1.01, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new T.MeshBasicMaterial({ color: 0x4aa8ff, transparent: true, opacity: 0.35, depthWrite: false }));
  const south = new T.Mesh(new T.SphereGeometry(R * 1.01, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffa23c, transparent: true, opacity: 0.35, depthWrite: false }));
  earth.add(north); earth.add(south);
  const cancer = d3Lat(ctx, earth, R, 23.5, 0xffd447, 0.06), capri = d3Lat(ctx, earth, R, -23.5, 0xffd447, 0.06);
  const axis = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, R * 2 + 1.6, 8), new T.MeshBasicMaterial({ color: 0xdfe8ff })); ctx.scene.add(axis);
  const L = {
    eq: ctx.label("Equator", 1.1, "#ffb3a0"), n: ctx.label("Northern Hemisphere", 1.1, "#bfe0ff"), s: ctx.label("Southern Hemisphere", 1.1, "#ffd9a8"),
    c: ctx.label("Tropic of Cancer", 1.0, "#ffe9a0"), p: ctx.label("Tropic of Capricorn", 1.0, "#ffe9a0"), np: ctx.label("North Pole", 0.9, "#ffffff"), sp: ctx.label("South Pole", 0.9, "#ffffff")
  };
  Object.keys(L).forEach(function (k) { L[k].visible = false; ctx.scene.add(L[k]); });
  const names = ["The Equator is halfway between the poles", "The Equator splits Earth into two hemispheres", "The two tropics lie north and south of the Equator"];
  let t = 0;
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      earth.rotation.y = d3Face(30);
      eq.visible = true; north.visible = k === 1; south.visible = k === 1; cancer.visible = k === 2; capri.visible = k === 2;
      L.eq.visible = k === 0; L.eq.position.set(-5.6, 0, 4);
      L.np.visible = k === 0; L.np.position.set(0, R + 1.0, 3); L.sp.visible = k === 0; L.sp.position.set(0, -R - 1.0, 3);
      L.n.visible = k === 1; L.n.position.set(0, 2.2, 5.2); L.s.visible = k === 1; L.s.position.set(0, -2.2, 5.2);
      L.c.visible = k === 2; L.c.position.set(-5.9, 1.5, 4); L.p.visible = k === 2; L.p.position.set(-6.0, -1.7, 4);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- TIME ZONES ----------
function d3ZoneTex(ctx) {
  return ctx.tex(1024, 512, function (g, w, h) {
    const sea = g.createLinearGradient(0, 0, 0, h);
    sea.addColorStop(0, "#3b7fd0"); sea.addColorStop(0.5, "#2a68c0"); sea.addColorStop(1, "#3b7fd0");
    g.fillStyle = sea; g.fillRect(0, 0, w, h);
    const proj = d3geo.geoEquirectangular().scale(w / (2 * Math.PI)).translate([w / 2, h / 2]);
    const path = d3geo.geoPath(proj, g);
    g.beginPath(); path(WORLD_LAND); g.fillStyle = "#4da25a"; g.fill();
    for (let z = -12; z < 12; z++) {
      const x0 = (z * 15 - 7.5 + 180) / 360 * w;
      g.fillStyle = (z & 1) ? "rgba(255,255,255,.16)" : "rgba(0,0,0,.14)";
      g.fillRect(x0, 0, w * 15 / 360, h);
    }
    g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 22, w, 22);
  });
}

function d3ZonesBuild(ctx) {
  const T = ctx.T, R = 4;
  ctx.scene.add(new T.AmbientLight(0xffffff, 0.45));
  d3Stars(ctx, 220);
  const sunL = new T.DirectionalLight(0xfff2d0, 2.4); ctx.scene.add(sunL);
  const earth = d3Globe(ctx, R, d3ZoneTex(ctx));
  const band = new T.Mesh(new T.SphereGeometry(R * 1.012, 32, 32, 0, 15 * Math.PI / 180, 0, Math.PI), new T.MeshBasicMaterial({ color: 0xffd447, transparent: true, opacity: 0.45, depthWrite: false, side: T.DoubleSide }));
  // sphere longitude phi runs from -x axis; set so the band covers 37.5 to 52.5 degrees east
  band.rotation.y = 217.5 * Math.PI / 180; earth.add(band);
  const london = d3Pin(ctx, earth, R, 51.5, 0, 0xffd447), riyadh = d3Pin(ctx, earth, R, 24.7, 46.7, 0xff4b3a);
  const pm = d3Lon(ctx, earth, R, 0, 0xffffff, 0.04);
  const Lb = { lo: ctx.label("London", 0.95, "#ffe9a0"), ri: ctx.label("Riyadh", 0.95, "#ffb3a8"), zone: ctx.label("UTC+3", 1.0, "#fff3b0"), utc: ctx.label("UTC", 1.0, "#ffffff") };
  Object.keys(Lb).forEach(function (k) { Lb[k].visible = false; ctx.scene.add(Lb[k]); });
  const names = ["The Earth is divided into 24 time zones", "At noon in London it is 3 in the afternoon in Riyadh", "Riyadh is in the zone UTC plus 3"];
  let rot = d3Face(20);
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      rot += (d3Face(k === 0 ? 10 : 24) - rot) * (motionAllowed() ? 0.12 : 1); earth.rotation.y = rot;
      // the Sun is over the Greenwich meridian at noon in London
      const sp = new T.Vector3(...d3Ll(0, 0, 1)).applyAxisAngle(new T.Vector3(0, 1, 0), rot).multiplyScalar(30); sp.y = 10; sunL.position.copy(sp);
      band.visible = k === 2; london.visible = k === 1; riyadh.visible = k === 1 || k === 2; pm.visible = k >= 1;
      Lb.lo.visible = k === 1; Lb.lo.position.set(-3.2, 4.3, 4.5);
      Lb.ri.visible = k >= 1; Lb.ri.position.set(k === 1 ? 4.6 : 3.4, 1.6, 5.4);
      Lb.zone.visible = k === 2; Lb.zone.position.set(3.7, 3.6, 5);
      Lb.utc.visible = k === 1; Lb.utc.position.set(-0.6, -4.9, 4.5);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0] + (model.__k === 1 ? "" : ""); }
  };
  return model;
}

// ---------- MAP SKILLS ----------
function d3MapBuild(ctx) {
  const T = ctx.T, scene = ctx.scene, W = 16;
  d3Sky(ctx);
  const HILL = [3.2, -2.5];
  function rx(z) { return 1.6 * Math.sin(z * 0.45) - 3.0; }
  function hfn(x, z) {
    let h = 3.0 * Math.exp(-(Math.pow(x - HILL[0], 2) + Math.pow(z - HILL[1], 2)) / 7.5) + 0.35 * Math.sin(x * 0.5) * Math.sin(z * 0.45) * 0.5;
    h -= 0.3 * Math.exp(-Math.pow((x - rx(z)) / 0.7, 2));
    return Math.max(h, -0.05);
  }
  const GRASS = d3Rgb(0x7bb35a), HIGH = d3Rgb(0x58883e), ROCKC = d3Rgb(0x9a9183), WATER = d3Rgb(0x3aa0e0);
  const land = d3Terrain(ctx, W, 90, hfn, function (h, sl, x, z) {
    if (Math.abs(x - rx(z)) < 0.55) return WATER;
    return d3Mix(GRASS, h > 2.1 ? ROCKC : HIGH, d3Smooth(0.3, 2.6, h));
  });
  const world = new T.Group(); scene.add(world); world.add(land);
  const models = new T.Group(); world.add(models);
  // church, house, trees: simple 3D objects that flatten
  const church = new T.Group();
  const nave = new T.Mesh(new T.BoxGeometry(0.8, 0.6, 0.5), new T.MeshStandardMaterial({ color: 0xd9cdb4, roughness: 1 })); nave.position.y = 0.3;
  const tower = new T.Mesh(new T.BoxGeometry(0.35, 1.1, 0.35), new T.MeshStandardMaterial({ color: 0xcfc2a6, roughness: 1 })); tower.position.set(0.55, 0.55, 0);
  const roof = new T.Mesh(new T.ConeGeometry(0.3, 0.45, 4), new T.MeshStandardMaterial({ color: 0x8a4a3a, roughness: 1 })); roof.position.set(0.55, 1.3, 0); roof.rotation.y = Math.PI / 4;
  church.add(nave); church.add(tower); church.add(roof);
  const cx = 0.6, cz = 2.8; church.position.set(cx, hfn(cx, cz), cz); models.add(church);
  const bridge = new T.Mesh(new T.BoxGeometry(2.0, 0.12, 0.6), new T.MeshStandardMaterial({ color: 0x8a6a48, roughness: 1 }));
  bridge.position.set(rx(0.5), 0.14, 0.5); bridge.rotation.y = Math.PI / 2; bridge.scale.set(1, 1, 1); models.add(bridge);
  bridge.rotation.y = 0; bridge.scale.set(1.6, 1, 1);
  for (let i = 0; i < 9; i++) {
    const x = 5.8 + (i % 3) * 0.7, z = 2.2 + Math.floor(i / 3) * 0.7;
    const tr = new T.Group();
    tr.add(new T.Mesh(new T.CylinderGeometry(0.06, 0.08, 0.35, 6), new T.MeshStandardMaterial({ color: 0x6b4a2a })));
    const cn = new T.Mesh(new T.ConeGeometry(0.32, 0.9, 8), new T.MeshStandardMaterial({ color: 0x2f7a3a, roughness: 1 })); cn.position.y = 0.7; tr.add(cn);
    tr.position.set(x, hfn(x, z), z); models.add(tr);
  }
  // the flat map sheet and the grid
  const sheet = new T.Mesh(new T.PlaneGeometry(W, W), new T.MeshBasicMaterial({ map: ctx.tex(768, 768, function (g, w, h) {
    g.fillStyle = "#f3efdc"; g.fillRect(0, 0, w, h);
    function P(x, z) { return [(x + W / 2) / W * w, (z + W / 2) / W * h]; }
    // hilly ground, drawn as a pale brown patch
    const hc = P(HILL[0], HILL[1]); const grad = g.createRadialGradient(hc[0], hc[1], 10, hc[0], hc[1], w * 0.24);
    grad.addColorStop(0, "rgba(201,170,120,.75)"); grad.addColorStop(1, "rgba(201,170,120,0)"); g.fillStyle = grad; g.fillRect(0, 0, w, h);
    // river
    g.strokeStyle = "#3aa0e0"; g.lineWidth = 14; g.lineCap = "round"; g.beginPath();
    for (let z = -8; z <= 8; z += 0.2) { const p = P(rx(z), z); if (z === -8) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); } g.stroke();
    // footpath: dashed green
    g.strokeStyle = "#2f9a4a"; g.lineWidth = 5; g.setLineDash([12, 9]); g.beginPath();
    const a = P(-1.2, 5.5), b = P(0.6, 2.8), c = P(3.5, 0.6), d = P(5.4, -2.2); g.moveTo(a[0], a[1]); g.quadraticCurveTo(b[0], b[1], c[0], c[1]); g.lineTo(d[0], d[1]); g.stroke(); g.setLineDash([]);
    // trees
    for (let i = 0; i < 9; i++) { const p = P(5.8 + (i % 3) * 0.7, 2.2 + Math.floor(i / 3) * 0.7); g.fillStyle = "#2f7a3a"; g.beginPath(); g.arc(p[0], p[1], 8, 0, 7); g.fill(); }
    // church symbol: a small square with a cross
    const q = P(cx, cz); g.fillStyle = "#222"; g.fillRect(q[0] - 9, q[1] - 9, 18, 18); g.fillStyle = "#fff"; g.fillRect(q[0] - 1.5, q[1] - 7, 3, 14); g.fillRect(q[0] - 6, q[1] - 2.5, 12, 3);
    // bridge
    const br = P(rx(0.5), 0.5); g.strokeStyle = "#5a4630"; g.lineWidth = 6; g.beginPath(); g.moveTo(br[0] - 20, br[1]); g.lineTo(br[0] + 20, br[1]); g.stroke();
  }), transparent: true, opacity: 0 }));
  sheet.rotation.x = -Math.PI / 2; sheet.position.y = 0.3; world.add(sheet);
  const grid = new T.Group(); world.add(grid);
  const gm = new T.MeshBasicMaterial({ color: 0x2a6df0 });
  for (let i = -4; i <= 4; i++) {
    const v = new T.Mesh(new T.BoxGeometry(0.05, 0.02, W), gm); v.position.set(i * 2, 0.33, 0); grid.add(v);
    const hh = new T.Mesh(new T.BoxGeometry(W, 0.02, 0.05), gm); hh.position.set(0, 0.33, i * 2); grid.add(hh);
  }
  const sq = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ color: 0xffd447, transparent: true, opacity: 0.4 })); sq.rotation.x = -Math.PI / 2; sq.position.set(1, 0.34, 3); grid.add(sq);
  grid.visible = false;
  const lab = { up: ctx.label("Eastings", 1.0, "#bcd3ff"), across: ctx.label("Northings", 1.0, "#bcd3ff"), church: ctx.label("Church", 0.9, "#ffffff"), path: ctx.label("Footpath", 0.9, "#bff0c8"), river: ctx.label("River", 0.9, "#cfeaff") };
  Object.keys(lab).forEach(function (k) { lab[k].visible = false; world.add(lab[k]); });
  const names = ["A real place has hills, a river and buildings", "A map shows the same place from above", "Symbols stand for things. The key explains them", "Blue grid lines help us find an exact place"];
  let tilt = 0, flat = 0;
  const model = {
    idle: false,
    frame: function (v) {
      const k = Math.round(v);
      const f = Math.max(0, Math.min(1, v - 0)); // 0 at stop 0, 1 from stop 1
      const target = k >= 1 ? 1 : 0;
      flat += (target - flat) * (motionAllowed() ? 0.1 : 1); if (Math.abs(target - flat) < 0.004) flat = target;
      land.scale.y = 1 - 0.97 * flat; models.scale.y = Math.max(0.02, 1 - 0.98 * flat); models.visible = flat < 0.8;
      sheet.material.opacity = Math.max(0, Math.min(1, (flat - 0.5) * 2));
      world.rotation.x = flat * 1.02;
      world.position.y = 0;
      grid.visible = k === 3;
      lab.church.visible = k === 2; lab.path.visible = k === 2; lab.river.visible = k === 2;
      lab.up.visible = k === 3; lab.across.visible = k === 3;
      lab.church.position.set(cx + 1.9, 0.6, cz); lab.path.position.set(4.6, 0.6, 0.4); lab.river.position.set(rx(-4.5) - 1.5, 0.6, -4.5);
      lab.up.position.set(1.2, 0.6, -7.4); lab.across.position.set(9.8, 0.6, -2);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

(function () {
  const ll = ix3d({
    say: "Here is a globe with imaginary lines on it. Turn it with your finger and pick a stage.",
    hint: "Pick a stage",
    aspect: 1.5,
    camera: { dist: 19, az: 0, el: 0.2, target: [0, 0, 0], fov: 38, minEl: -0.8, maxEl: 1.2 },
    stops: [
      { label: "Latitude", note: "Lines of latitude go across the globe. They are horizontal circles. We measure them in degrees north or south of the Equator." },
      { label: "Longitude", note: "Lines of longitude go from pole to pole. They are vertical lines. We measure them in degrees east or west of the Prime Meridian." },
      { label: "Coordinates", note: "Put the two together and you get coordinates. They can locate any place in the world. The red pin is Riyadh." },
      { label: "Five lines", note: "There are five main lines of latitude: the Arctic Circle, the Tropic of Cancer, the Equator, the Tropic of Capricorn and the Antarctic Circle." },
      { label: "Prime Meridian", note: "A prime meridian is the one chosen as zero degrees longitude. Today the Prime Meridian passes through Greenwich in London. East of the line is east and west of it is west." }
    ],
    build: d3LatLonBuild
  });
  ixInsertBefore("geo-latlong", "Lines of latitude go across the globe.", ll);

  const eqb = ix3d({
    say: "Here is the Earth with the Equator drawn on it. Turn it with your finger and slide through the stages.",
    hint: "Slide through the stages",
    aspect: 1.5,
    camera: { dist: 22, az: 0, el: 0.2, target: [0, 0, 0], fov: 38, minEl: -0.8, maxEl: 1.2 },
    stops: [
      { label: "The Equator", note: "People imagine a line around the middle of the Earth, halfway between the North Pole and the South Pole. That is the Equator. The line is imaginary, so you cannot see it on the ground." },
      { label: "Hemispheres", note: "The Equator splits the Earth into two halves. The half above is the Northern Hemisphere. The half below is the Southern Hemisphere." },
      { label: "The tropics", note: "The Tropic of Cancer is north of the Equator. The Tropic of Capricorn is south of the Equator. They are lines of latitude, parallel to the Equator." }
    ],
    build: d3EquatorBuild
  });
  ixInsertBefore("geo-equator", "The line is imaginary", eqb);

  const zn = ix3d({
    say: "Here is the Earth split into its 24 time zones. Turn it with your finger and slide through the stages.",
    hint: "Slide through the stages",
    aspect: 1.5,
    camera: { dist: 19, az: 0, el: 0.2, target: [0, 0, 0], fov: 38, minEl: -0.8, maxEl: 1.2 },
    stops: [
      { label: "24 zones", note: "The Earth is divided into 24 standard meridians, 15 degrees apart. They are the basis for 24 time zones. One zone is one hour from its neighbour." },
      { label: "London and Riyadh", note: "East of the Prime Meridian time is ahead. So when it is noon in London it is already afternoon in Riyadh. Riyadh is 3 hours ahead." },
      { label: "UTC plus 3", note: "Riyadh is at about 46 degrees east. 46 divided by 15 is a little over 3. That fits UTC plus 3." }
    ],
    build: d3ZonesBuild
  });
  ixInsertBefore("geo-timezones", "East of the Prime Meridian time is ahead.", zn);

  const mp = ix3d({
    say: "Here is a landscape turning into a map. Slide through the stages.",
    hint: "Slide through the stages",
    aspect: 1.5,
    camera: { dist: 24, az: 0, el: 0.55, target: [0, 0, 0], fov: 38, minEl: 0.2, maxEl: 1.4 },
    stops: [
      { label: "The landscape", note: "A real place has hills, a river, a church and trees. A map has to show all of this on a flat sheet of paper." },
      { label: "From above", note: "A map shows a place from above. It is smaller than the real place, so it needs a few tools to read it." },
      { label: "Symbols", note: "Symbols are small pictures or shapes. A key tells you what each one means. On an OS Explorer map the public footpaths are green." },
      { label: "Grid", note: "OS maps are covered in blue grid lines. The lines running up and down are called eastings. The lines running across are called northings." }
    ],
    build: d3MapBuild
  });
  ixInsertBefore("geo-mapskills", "The key explains what each symbol means.", mp);
})();
