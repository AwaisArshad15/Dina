// 3D pictures for Space (Science Year 5): Moon phases and day and night. Original procedural models.
// Light, distances and sizes are schematic: the pictures say "not to scale" in the notes.

function d3EarthTex(ctx) {
  return ctx.tex(1024, 512, function (g, w, h) {
    const sea = g.createLinearGradient(0, 0, 0, h);
    sea.addColorStop(0, "#3b7fd0"); sea.addColorStop(0.5, "#2a68c0"); sea.addColorStop(1, "#3b7fd0");
    g.fillStyle = sea; g.fillRect(0, 0, w, h);
    const proj = d3geo.geoEquirectangular().scale(w / (2 * Math.PI)).translate([w / 2, h / 2]);
    const path = d3geo.geoPath(proj, g);
    g.beginPath(); path(WORLD_LAND); g.fillStyle = "#4da25a"; g.fill();
    g.lineWidth = 1; g.strokeStyle = "rgba(255,255,255,.35)"; g.stroke();
    g.fillStyle = "rgba(255,255,255,.85)"; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 22, w, 22);
  });
}

function d3Stars(ctx, count) {
  const T = ctx.T, p = new Float32Array(count * 3);
  let s = 7;
  function rnd() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  for (let i = 0; i < count; i++) {
    const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - u * u), d = 70 + rnd() * 20;
    p[i * 3] = Math.cos(a) * r * d; p[i * 3 + 1] = u * d; p[i * 3 + 2] = Math.sin(a) * r * d;
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(p, 3));
  const m = new T.Points(g, new T.PointsMaterial({ color: 0xdfe8ff, size: 0.55, sizeAttenuation: true }));
  ctx.scene.add(m);
  return m;
}

function d3Sun(ctx, x, radius) {
  const T = ctx.T;
  const grp = new T.Group();
  grp.add(new T.Mesh(new T.SphereGeometry(radius, 40, 28), new T.MeshBasicMaterial({ color: 0xffcf4a })));
  const glow = ctx.tex(128, 128, function (g, w, h) {
    const r = g.createRadialGradient(64, 64, 6, 64, 64, 64);
    r.addColorStop(0, "rgba(255,220,120,.85)"); r.addColorStop(0.45, "rgba(255,170,60,.28)"); r.addColorStop(1, "rgba(255,160,40,0)");
    g.fillStyle = r; g.fillRect(0, 0, w, h);
  });
  const sp = new T.Sprite(new T.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
  sp.scale.set(radius * 4.6, radius * 4.6, 1);
  grp.add(sp);
  grp.position.set(x, 0, 0);
  d3Layer1(ctx, grp);
  ctx.scene.add(grp);
  return grp;
}

function d3Layer1(ctx, o) { ctx.camera.layers.enable(1); o.traverse(function (x) { x.layers.set(1); }); }

function d3Rays(ctx, x0, x1, zs) {
  const T = ctx.T, grp = new T.Group();
  zs.forEach(function (z) {
    const len = x1 - x0;
    const rod = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, len, 6), new T.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.7 }));
    rod.rotation.z = Math.PI / 2; rod.position.set((x0 + x1) / 2, 0, z);
    const head = new T.Mesh(new T.ConeGeometry(0.16, 0.45, 8), new T.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.8 }));
    head.rotation.z = -Math.PI / 2; head.position.set(x1 + 0.1, 0, z);
    grp.add(rod); grp.add(head);
  });
  d3Layer1(ctx, grp);
  ctx.scene.add(grp);
  return grp;
}

// ---------- MOON PHASES ----------
function d3MoonBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Stars(ctx, 260);
  scene.add(new T.AmbientLight(0x6f7fa8, 0.1));
  const sunLight = new T.DirectionalLight(0xfff2d0, 3.4);
  sunLight.position.set(-11, 0, 0);
  scene.add(sunLight);
  d3Sun(ctx, -12.5, 2.4);
  d3Rays(ctx, -9.4, -7.4, [-3.2, -1.1, 1.1, 3.2]);
  const sunLab = ctx.label("Sun", 1.3); sunLab.position.set(-12.5, 3.6, 0); scene.add(sunLab);
  const earthLab = ctx.label("Earth", 1.2); earthLab.position.set(0, 2.9, 0); scene.add(earthLab);
  const note = ctx.label("Not to scale", 1.1, "#bcd0ff"); note.position.set(-3, 0, 7.4); scene.add(note);

  const ER = 1.6, MR = 0.4, OR = 5.5;
  const earth = new T.Mesh(new T.SphereGeometry(ER, 48, 32), new T.MeshStandardMaterial({ map: d3EarthTex(ctx), roughness: 0.9 }));
  scene.add(earth);
  // the Moon's orbit as a thin ring
  const ring = new T.Mesh(new T.RingGeometry(OR - 0.025, OR + 0.025, 120), new T.MeshBasicMaterial({ color: 0xbcd0ff, transparent: true, opacity: 0.35, side: T.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  scene.add(ring);

  // the Moon: grey ball, craters on the side that always faces Earth (local +z), plus a red dot to show that side
  const moon = new T.Group();
  moon.add(new T.Mesh(new T.SphereGeometry(MR, 40, 28), new T.MeshStandardMaterial({ color: 0xc9c9cf, roughness: 1 })));
  const crater = new T.MeshStandardMaterial({ color: 0x8d8d95, roughness: 1 });
  [[0.0, 0.0, 0.1], [0.17, 0.12, 0.07], [-0.18, 0.1, 0.06], [-0.1, -0.2, 0.08], [0.2, -0.12, 0.05], [0.04, 0.24, 0.05], [-0.26, -0.04, 0.045]].forEach(function (c) {
    const d = new T.Mesh(new T.CircleGeometry(c[2], 18), crater);
    const z = Math.sqrt(Math.max(0.0001, MR * MR - c[0] * c[0] - c[1] * c[1])) + 0.004;
    d.position.set(c[0], c[1], z);
    d.lookAt(c[0] * 2, c[1] * 2, z * 2);
    moon.add(d);
  });
  const dot = new T.Mesh(new T.SphereGeometry(0.05, 12, 8), new T.MeshBasicMaterial({ color: 0xff4b3a }));
  dot.position.set(0, 0, MR + 0.01);
  moon.add(dot);
  scene.add(moon);
  const moonLab = ctx.label("Moon", 1.0); scene.add(moonLab);

  // the view from Earth
  const view = new T.PerspectiveCamera(17, 1, 0.05, 80);
  const names = ["New Moon", "Thin crescent", "Half Moon", "Nearly full", "Full Moon", "Nearly full", "Half Moon", "Thin crescent"];
  const aspect = ctx.aspect;
  const model = {
    insets: [{ rect: [0.74, 0.05, 0.22, 0.22 * aspect], camera: view, title: "View from Earth" }],
    frame: function (v) {
      const a = Math.PI + v * (Math.PI / 4);
      const mx = OR * Math.cos(a), mz = -OR * Math.sin(a);
      moon.position.set(mx, 0, mz);
      moon.lookAt(0, 0, 0);
      moonLab.position.set(mx, 1.25, mz);
      const d = new T.Vector3(mx, 0, mz).normalize();
      view.position.set(d.x * (ER + 0.04), 0, d.z * (ER + 0.04));
      view.lookAt(mx, 0, mz);
      view.up.set(0, 1, 0);
      view.updateProjectionMatrix();
    },
    hud: function (v) { const k = Math.round(v) % 8; return "Moon: <b>" + names[k] + "</b>"; }
  };
  return model;
}

// ---------- DAY AND NIGHT ----------
function d3DayBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Stars(ctx, 260);
  scene.add(new T.AmbientLight(0x6f7fa8, 0.09));
  const sunLight = new T.DirectionalLight(0xfff2d0, 3.4);
  sunLight.position.set(-11, 0, 0);
  scene.add(sunLight);
  d3Sun(ctx, -11.2, 2.4);
  d3Rays(ctx, -8.4, -5.8, [-2.8, -0.95, 0.95, 2.8]);
  const sunLab = ctx.label("Sun", 1.3); sunLab.position.set(-11.2, 3.6, 0); scene.add(sunLab);
  const note = ctx.label("Not to scale", 1.1, "#bcd0ff"); note.position.set(-3.5, -5.2, 0); scene.add(note);

  const ER = 3.0;
  const lonR = 46.7 * Math.PI / 180, lat = 24.7 * Math.PI / 180;
  const earth = new T.Group();
  earth.add(new T.Mesh(new T.SphereGeometry(ER, 56, 40), new T.MeshStandardMaterial({ map: d3EarthTex(ctx), roughness: 0.9 })));
  // Riyadh: a red pin on the surface
  const px = Math.cos(lat) * Math.cos(lonR), py = Math.sin(lat), pz = -Math.cos(lat) * Math.sin(lonR);
  const pdir = new T.Vector3(px, py, pz);
  const pin = new T.Group();
  const stick = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.8, 8), new T.MeshBasicMaterial({ color: 0xf5f0e6 }));
  stick.position.y = 0.4;
  const head = new T.Mesh(new T.SphereGeometry(0.22, 16, 12), new T.MeshBasicMaterial({ color: 0xff4b3a }));
  head.position.y = 0.9;
  pin.add(stick); pin.add(head);
  pin.position.copy(pdir).multiplyScalar(ER);
  pin.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), pdir);
  earth.add(pin);
  scene.add(earth);
  const cityLab = ctx.label("Riyadh", 1.0, "#ffb3a8"); scene.add(cityLab);
  // axis with N and S
  const axis = new T.Mesh(new T.CylinderGeometry(0.025, 0.025, ER * 2 + 1.4, 8), new T.MeshBasicMaterial({ color: 0xdfe8ff }));
  scene.add(axis);
  const nLab = ctx.label("N", 0.8, "#ffffff"); nLab.position.set(0, ER + 1.0, 0); scene.add(nLab);
  const sLab = ctx.label("S", 0.8, "#ffffff"); sLab.position.set(0, -ER - 1.0, 0); scene.add(sLab);
  // spin arrow above the north pole: counter-clockwise when seen from above
  const R2 = 1.3, y2 = ER + 0.6, a0 = 0.5, arc = 4.6;
  const spin = new T.Group();
  spin.position.y = y2; spin.rotation.y = a0;
  const torus = new T.Mesh(new T.TorusGeometry(R2, 0.035, 8, 48, arc), new T.MeshBasicMaterial({ color: 0xffd27a }));
  torus.rotation.x = -Math.PI / 2;
  const tip = new T.Mesh(new T.ConeGeometry(0.15, 0.4, 10), new T.MeshBasicMaterial({ color: 0xffd27a }));
  tip.position.set(R2 * Math.cos(arc), 0, -R2 * Math.sin(arc));
  tip.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(-Math.sin(arc), 0, -Math.cos(arc)).normalize());
  spin.add(torus); spin.add(tip);
  scene.add(spin);
  const spinLab = ctx.label("Earth spins", 1.0, "#ffd27a"); spinLab.position.set(0, y2 + 1.35, 0); scene.add(spinLab);

  const wrapN = new T.Vector3();
  const model = {
    frame: function (v) {
      const hour = 6 + 6 * v;
      earth.rotation.y = -lonR + (hour / 24) * Math.PI * 2;
      model.__hour = hour;
      model.__pin = pdir.clone().applyAxisAngle(new T.Vector3(0, 1, 0), earth.rotation.y);
      const tp = model.__pin.clone().multiplyScalar(ER + 1.5);
      cityLab.position.copy(tp);
      cityLab.visible = model.__pin.dot(ctx.camera.position.clone().sub(new T.Vector3(0, 0, 0)).normalize()) > -0.25;
    },
    hud: function () {
      const h = ((model.__hour % 24) + 24) % 24, p = model.__pin || wrapN;
      const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
      const clock = (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
      let state = p.x < -0.05 ? "Day" : p.x > 0.05 ? "Night" : (p.z < 0 ? "Sunrise" : "Sunset");
      return "Riyadh time <b>" + clock + "</b> <b>" + state + "</b>";
    }
  };
  return model;
}

(function () {
  const moon = ix3d({
    say: "Here is a model of the Moon going round Earth. Turn it with your finger. Slide the Moon along its orbit and watch the small window, which shows what we see from Earth.",
    hint: "Slide the Moon along its orbit",
    camera: { dist: 21, az: 0, el: 1.0, target: [-3, 0, 0], fov: 38, minEl: 0.25, maxEl: 1.5 },
    stops: [
      { label: "New Moon", note: "The Moon is between Earth and the Sun. The lit half faces away from us, so the window is dark." },
      { label: "Thin crescent", note: "A few days on, the Moon has moved a little round its orbit. We see a thin edge of the lit half." },
      { label: "Half Moon, growing", note: "About a week in. We now see half of the Moon's face lit. The Moon always shows us the same side, marked by the red dot." },
      { label: "Nearly full", note: "More of the lit half turns towards us. The Moon is not changing shape. We just see more of its lit side." },
      { label: "Full Moon", note: "Earth is roughly in line between the Sun and the Moon. The lit half faces us, so we see the whole face lit." },
      { label: "Nearly full, shrinking", note: "The Moon moves on round its orbit. Now we see a little less of its lit half each night." },
      { label: "Half Moon, shrinking", note: "Three quarters of the way round. We see half of the face lit again, on the other side." },
      { label: "Thin crescent, shrinking", note: "Nearly back to a New Moon. After about a month the pattern starts again." }
    ],
    build: d3MoonBuild
  });
  ixInsertBefore("sci5-moon", "The Moon orbits Earth, so the angle between Sun, Moon and us changes.", moon);

  const day = ix3d({
    say: "Here is a model of Earth spinning in the Sun's light. The red pin is Riyadh. Turn the model with your finger and slide the time of day.",
    hint: "Slide the time of day",
    camera: { dist: 19, az: 0.0, el: 1.0, target: [-3.5, 0, 0], fov: 38, minEl: 0.1, maxEl: 1.5 },
    stops: [
      { label: "Sunrise 6:00", note: "The pin is turning towards the Sun. The edge of the lit half is just reaching Riyadh, so the Sun rises." },
      { label: "Midday 12:00", note: "The pin faces the Sun. It is day, and the Sun is high in the sky." },
      { label: "Sunset 18:00", note: "The pin is turning away from the Sun. The lit half is leaving Riyadh, so the Sun sets." },
      { label: "Midnight 24:00", note: "The pin faces away from the Sun. It is night in Riyadh while it is day on the other side of Earth." }
    ],
    build: d3DayBuild
  });
  ixInsertBefore("sci5-daynight", "Earth spins, so each place turns towards the Sun and then away.", day);
})();

// ---------- SOLAR SYSTEM ----------
function d3SolarBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Stars(ctx, 320);
  scene.add(new T.AmbientLight(0x8090b8, 0.35));
  const light = new T.PointLight(0xfff2d0, 3.4, 0, 0);
  scene.add(light);
  d3Sun(ctx, 0, 1.3);
  const sunLab = ctx.label("Sun", 1.0); sunLab.position.set(0, 2.2, 0); scene.add(sunLab);
  // name, colour, radius, years to orbit the Sun (about)
  const P = [
    ["Mercury", 0xa9a39a, 0.24, 0.24], ["Venus", 0xe3c27a, 0.42, 0.62], ["Earth", 0x3b7fd0, 0.46, 1], ["Mars", 0xc4623f, 0.32, 1.88],
    ["Jupiter", 0xd9b48a, 1.05, 11.86], ["Saturn", 0xe6d29a, 0.9, 29.4], ["Uranus", 0x8fd8d8, 0.62, 84], ["Neptune", 0x4a6fe0, 0.6, 165]
  ];
  const pl = P.map(function (d, i) {
    const R = 2.8 + i * 1.55;
    const ring = new T.Mesh(new T.RingGeometry(R - 0.018, R + 0.018, 120), new T.MeshBasicMaterial({ color: 0xbcd0ff, transparent: true, opacity: 0.22, side: T.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; scene.add(ring);
    const m = new T.Mesh(new T.SphereGeometry(d[2], 28, 20), new T.MeshStandardMaterial({ color: d[1], roughness: 0.85 }));
    scene.add(m);
    if (d[0] === "Saturn") {
      const sr = new T.Mesh(new T.RingGeometry(d[2] * 1.3, d[2] * 1.8, 48), new T.MeshBasicMaterial({ color: 0xd9c58f, transparent: true, opacity: 0.8, side: T.DoubleSide }));
      sr.rotation.x = -Math.PI / 2 + 0.35; m.add(sr);
    }
    const lab = ctx.label(d[0], 0.78); scene.add(lab);
    const halo = new T.Mesh(new T.RingGeometry(d[2] * 1.7, d[2] * 1.95, 40), new T.MeshBasicMaterial({ color: 0xffd27a, side: T.DoubleSide, transparent: true, opacity: 0.95, depthTest: false }));
    halo.renderOrder = 9; halo.visible = false; scene.add(halo);
    return { m: m, lab: lab, halo: halo, R: R, years: d[3], a0: i * 1.9 + 0.4, r: d[2], name: d[0] };
  });
  const focus = [-1, 0, 2, 7];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      const f = focus[Math.round(v)];
      pl.forEach(function (p, i) {
        const a = p.a0 + (model.__t / 12) * (Math.PI * 2) / p.years;
        p.m.position.set(p.R * Math.cos(a), 0, -p.R * Math.sin(a));
        p.m.rotation.y += (dt || 0) * 0.6;
        p.lab.position.set(p.m.position.x, p.r + 0.75, p.m.position.z);
        p.halo.visible = i === f;
        p.halo.position.copy(p.m.position);
        p.halo.quaternion.copy(ctx.camera.quaternion);
      });
    },
    hud: function (v) {
      const k = Math.round(v);
      return ["Eight planets", "Mercury: a year is about 3 months", "Earth: 1 year", "Neptune: about 165 years"][k];
    }
  };
  return model;
}

(function () {
  const sol = ix3d({
    say: "Here is a model of the solar system. The planets are moving at their real speed ratios, so you can see which ones go round fastest. Turn it with your finger.",
    hint: "Pick a planet to follow",
    aspect: 1.7,
    camera: { dist: 27, az: 0.2, el: 0.85, target: [0, 0, 0], fov: 38, minEl: 0.15, maxEl: 1.5 },
    stops: [
      { label: "Eight planets", note: "The Sun is a star at the centre. Eight planets orbit it. From the Sun the order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. Sizes and distances are not to scale." },
      { label: "Mercury", note: "Mercury is closest to the Sun. It has the shortest orbit, so it races round the Sun in about 3 months of our time." },
      { label: "Earth", note: "Earth is the third planet from the Sun. Its orbit takes about a year, 365 and a quarter days. In this model one Earth year takes 12 seconds." },
      { label: "Neptune", note: "Neptune is furthest from the Sun. Planets further out have a longer way to go and move more slowly, so one Neptune year is about 165 of our years." }
    ],
    build: d3SolarBuild
  });
  ixInsertBefore("sci5-planets", "A year is one orbit of the Sun.", sol);
})();
