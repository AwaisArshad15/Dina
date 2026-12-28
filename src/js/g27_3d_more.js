// 3D pictures, batch 6: fold mountains and the Pantheon dome. Schematic, not to scale.

// ---------- FOLD MOUNTAINS ----------
function d3FoldBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx);
  const W = 26, D = 7, TH = 0.75, NX = 130;
  const cols = [0xb8864b, 0xd4b06a, 0x9a6b3d, 0xe0c987, 0x7d5a3a];
  const base = new T.Group(); scene.add(base);
  d3Box(ctx, W / 2, 1.6, D, 0x5a4a3c, -W / 4, -TH * 0 - 0.8 - 0.0, 0, base);
  d3Box(ctx, W / 2, 1.6, D, 0x46382c, W / 4, -0.8, 0, base);
  const layers = cols.map(function (c, i) {
    const g = new T.BoxGeometry(W, TH, D, NX, 1, 1);
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: c, roughness: 0.95 }));
    m.position.y = i * TH + TH / 2;
    m.__ox = Float32Array.from(g.attributes.position.array);
    scene.add(m); return m;
  });
  function apply(s) {
    const sq = 1 - 0.3 * s, amp = 3.4 * s;
    layers.forEach(function (m) {
      const p = m.geometry.attributes.position, o = m.__ox;
      for (let i = 0; i < p.count; i++) {
        const x = o[i * 3] * sq, env = Math.exp(-Math.pow(x / 6.0, 2));
        p.setXYZ(i, x, o[i * 3 + 1] + amp * env * (0.5 + 0.5 * Math.cos(2 * Math.PI * x / 8.5)), o[i * 3 + 2]);
      }
      p.needsUpdate = true; m.geometry.computeVertexNormals();
    });
    base.scale.x = sq;
  }
  const arrows = [-1, 1].map(function (sd) {
    const a = new T.Mesh(new T.ConeGeometry(0.7, 1.8, 16), new T.MeshStandardMaterial({ color: 0xffd447, emissive: 0x6a4a00 }));
    a.rotation.z = -sd * Math.PI / 2; scene.add(a); return a;
  });
  const shafts = [-1, 1].map(function (sd) { const b = d3Box(ctx, 3.2, 0.45, 0.45, 0xffd447, 0, 0, 0); b.material.emissive.setHex(0x6a4a00); return b; });
  const lab = {
    pl: d3Lab(ctx, "Tectonic plate", 1.0, "#ffffff"), pr: d3Lab(ctx, "Tectonic plate", 1.0, "#ffffff"),
    mv: d3Lab(ctx, "Moving together", 1.1, "#ffe9a0"),
    fold: d3Lab(ctx, "Pushed up and folded", 1.05, "#ffe9a0"),
    mt: d3Lab(ctx, "Fold mountains", 1.15, "#ffffff"),
    my: d3Lab(ctx, "Millions of years", 1.1, "#ffe9a0")
  };
  const names = ["Two tectonic plates", "The ground is pushed up and folded", "Fold mountains form over millions of years"];
  let lastS = -1;
  const model = {
    idle: true, __t: 0,
    frame: function (v, tt, dt) {
      model.__t += dt || 0; const k = Math.round(v);
      const s = v <= 1 ? 0.55 * v : 0.55 + 0.45 * (v - 1);
      if (Math.abs(s - lastS) > 0.002) { apply(s); lastS = s; }
      const sq = 1 - 0.3 * s, nudge = motionAllowed() ? Math.sin(model.__t * 2.2) * 0.25 : 0;
      arrows.forEach(function (a, i) { const sd = i ? 1 : -1; a.position.set(sd * (W / 2 * sq + 1.2 - nudge * sd), 1.9, 0); a.visible = k < 2; a.rotation.z = sd > 0 ? Math.PI / 2 : -Math.PI / 2; });
      shafts.forEach(function (b, i) { const sd = i ? 1 : -1; b.position.set(sd * (W / 2 * sq + 3.3 - nudge * sd), 1.9, 0); b.visible = k < 2; });
      lab.pl.visible = lab.pr.visible = k === 0; lab.pl.position.set(-8, 4.2, 0); lab.pr.position.set(8, 4.2, 0);
      lab.mv.visible = k === 0; lab.mv.position.set(0, 5.6, 0);
      lab.fold.visible = k === 1; lab.fold.position.set(0, 7.4, 0);
      lab.mt.visible = k === 2; lab.mt.position.set(0, 9.2, 0);
      lab.my.visible = k === 2; lab.my.position.set(0, 10.7, 0);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

// ---------- THE PANTHEON ----------
function d3PantheonBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Sky(ctx); d3Ground(ctx, 30, 30, 0x8a8a78);
  const Ro = 6.2, Ri = 5.2, H = 4.5, hole = 1.2;
  const t0o = Math.asin(hole / Ro), t0i = Math.asin(hole / Ri), N = 26;
  const prof = [[Ri, 0], [Ro, 0], [Ro, H]];
  for (let j = 0; j <= N; j++) { const t = Math.PI / 2 - (Math.PI / 2 - t0o) * j / N; prof.push([Ro * Math.sin(t), H + Ro * Math.cos(t)]); }
  for (let j = 0; j <= N; j++) { const t = t0i + (Math.PI / 2 - t0i) * j / N; prof.push([Ri * Math.sin(t), H + Ri * Math.cos(t)]); }
  prof.push([Ri, 0]);
  const v2 = prof.map(function (p) { return new T.Vector2(p[0], p[1]); });
  const CON = 0xcbbfa8;
  const mat = new T.MeshStandardMaterial({ color: CON, roughness: 0.95, side: T.DoubleSide });
  const full = new T.Group(); scene.add(full);
  full.add(new T.Mesh(new T.LatheGeometry(v2, 72), mat));
  // dimension line across the building
  const dim = new T.Group(); scene.add(dim);
  const dy = H + Ro + 1.5;
  const bar = new T.Mesh(new T.BoxGeometry(2 * Ro, 0.12, 0.12), new T.MeshBasicMaterial({ color: 0xffd447 })); bar.position.y = dy; dim.add(bar);
  [-1, 1].forEach(function (sd) {
    const c = new T.Mesh(new T.ConeGeometry(0.35, 0.9, 12), new T.MeshBasicMaterial({ color: 0xffd447 })); c.rotation.z = sd * Math.PI / 2; c.position.set(sd * Ro, dy, 0); dim.add(c);
    const tk = new T.Mesh(new T.BoxGeometry(0.1, 1.3, 0.1), new T.MeshBasicMaterial({ color: 0xffd447 })); tk.position.set(sd * Ro, dy - 0.3, 0); dim.add(tk);
  });
  // cutaway: half of the building with solid concrete faces
  const cut = new T.Group(); scene.add(cut);
  cut.add(new T.Mesh(new T.LatheGeometry(v2, 40, 0, Math.PI), mat));
  const tex = ctx.tex(256, 256, function (g, w, h) { g.fillStyle = "#b9ab93"; g.fillRect(0, 0, w, h); let q = 7; function r() { q = (q * 16807) % 2147483647; return q / 2147483647; } for (let i = 0; i < 900; i++) { g.fillStyle = ["#d9cdb6", "#8a8070", "#c9a47a", "#6a625a"][Math.floor(r() * 4)]; g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 5, 0, 7); g.fill(); } });
  tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(0.18, 0.18);
  const sh = new T.Shape(); prof.forEach(function (p, i) { if (i) sh.lineTo(p[0], p[1]); else sh.moveTo(p[0], p[1]); });
  const capMat = new T.MeshStandardMaterial({ map: tex, roughness: 1, side: T.DoubleSide });
  [-Math.PI / 2, Math.PI / 2].forEach(function (a) { const c = new T.Mesh(new T.ShapeGeometry(sh), capMat); c.rotation.y = a; cut.add(c); });
  const fl = new T.CircleGeometry(Ri, 48, -Math.PI / 2, Math.PI); fl.rotateX(-Math.PI / 2);
  const floor = new T.Mesh(fl, new T.MeshStandardMaterial({ color: 0xa89f8c, roughness: 1, side: T.DoubleSide })); floor.position.y = 0.03; cut.add(floor);
  cut.rotation.y = Math.PI / 2;
  const topY = H + Ri * Math.cos(t0i) + 0.4;
  const beam = new T.Mesh(new T.CylinderGeometry(hole * 0.95, hole * 0.95, 1, 24, 1, true), new T.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.28, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending }));
  cut.add(beam);
  const patch = new T.Mesh(new T.CircleGeometry(hole, 32), new T.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0.8 })); patch.rotation.x = -Math.PI / 2; cut.add(patch);
  const lab = {
    pc: d3Lab(ctx, "Poured concrete", 1.1, "#ffffff"), w: d3Lab(ctx, "42 metres across", 1.15, "#ffe9a0"),
    ho: d3Lab(ctx, "Light comes in", 1.1, "#ffe9a0"), st: d3Lab(ctx, "No steel inside", 1.1, "#ffffff")
  };
  const names = ["A dome of poured concrete", "The dome is 42 metres across", "A round hole lets light in, and there is no steel inside"];
  const model = {
    idle: true, __t: 0,
    frame: function (v, tt, dt) {
      model.__t += dt || 0; const k = Math.round(v);
      full.visible = k < 2; dim.visible = k === 1; cut.visible = k === 2;
      if (k === 2) {
        const ph = motionAllowed() ? (Math.sin(model.__t * 0.7) * 0.5 + 0.5) : 0.4;
        const px = 1.6 + ph * 1.6, pz = -1.2 + ph * 2.4;
        const a = new T.Vector3(0, topY, 0), b = new T.Vector3(px, 0.05, pz), d = b.clone().sub(a), L = d.length();
        beam.scale.set(1, L, 1); beam.position.copy(a).add(b).multiplyScalar(0.5);
        beam.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize());
        patch.position.set(px, 0.06, pz);
      }
      lab.pc.visible = k === 0; lab.pc.position.set(-6.5, 7.5, 3);
      lab.w.visible = k === 1; lab.w.position.set(0, dy + 1.5, 0);
      lab.ho.visible = k === 2; lab.ho.position.set(0, 13.0, 0);
      lab.st.visible = k === 2; lab.st.position.set(-8.6, 3.0, 1);
      model.__k = k;
    },
    hud: function () { return names[model.__k || 0]; }
  };
  return model;
}

(function () {
  function cam(d, az, el, tg) { return { dist: d, az: az, el: el, target: tg || [0, 2, 0], fov: 38, minEl: 0.05, maxEl: 1.35 }; }
  const fold = ix3d({
    say: "Here is the ground seen from the side, in layers. Slide to watch two plates move towards each other.",
    hint: "Slide the plates together",
    aspect: 1.5, camera: cam(35, 0.3, 0.3, [0, 2.5, 0]),
    stops: [
      { label: "Two plates", note: "The Earth's surface is made of huge pieces called tectonic plates. They move very slowly." },
      { label: "Pushed up and folded", note: "When two plates move towards each other, the ground is pushed upwards, lifted and folded." },
      { label: "Fold mountains", note: "Fold mountains include the Himalayas, the Andes, the Rockies and the Alps. Mountains form over millions of years." }
    ],
    build: d3FoldBuild
  });
  ixInsertBefore("geo-rivers", "The Earth's surface is made of huge pieces called tectonic plates.", fold);

  const pan = ix3d({
    say: "Here is the Pantheon in Rome. Turn it with your finger and pick a stage. The last stage cuts it open.",
    hint: "Pick a stage",
    aspect: 1.5, camera: cam(32, 0.35, 0.4, [0, 5.2, 0]),
    stops: [
      { label: "Poured concrete", note: "The Pantheon in Rome was finished about AD 125. It has a huge dome. The dome is made of poured concrete." },
      { label: "42 metres", note: "The poured concrete dome is 42 metres across. It is the largest unsupported concrete dome ever built." },
      { label: "Cut open", note: "It has a round hole in the top that lets light in. The dome stands with no steel inside. It is the largest unreinforced concrete structure in the world." }
    ],
    build: d3PantheonBuild
  });
  ixInsertBefore("his-rome", "The Pantheon in Rome was finished about AD 125.", pan);
})();
