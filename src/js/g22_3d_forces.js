// 3D pictures for Forces and machines (Science Year 5): lever, pulleys, gears. Original procedural models.
// With reduced motion the machines stand in a still working pose instead of moving by themselves.

function d3Workshop(ctx, floorR) {
  const T = ctx.T, scene = ctx.scene;
  scene.add(new T.HemisphereLight(0xdfe8ff, 0x6a5a40, 0.9));
  const sun = new T.DirectionalLight(0xfff2d8, 2.2);
  sun.position.set(6, 12, 9);
  scene.add(sun);
  const floor = new T.Mesh(new T.CylinderGeometry(floorR, floorR, 0.3, 64), new T.MeshStandardMaterial({ color: 0xc9b48a, roughness: 1 }));
  floor.position.y = -0.15;
  scene.add(floor);
  return floor;
}

// ---------- LEVER ----------
function d3LeverBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Workshop(ctx, 10);
  const PIV = 1.35, HALF = 4, BH = 0.28;
  const pivot = new T.Mesh(new T.CylinderGeometry(0.9, 0.9, 1.3, 3), new T.MeshStandardMaterial({ color: 0xb23a2e, roughness: 0.7 }));
  pivot.rotation.x = -Math.PI / 2;
  pivot.position.y = 0.45;
  scene.add(pivot);
  const pivLab = ctx.label("Pivot", 0.95, "#ffe9b0"); scene.add(pivLab);

  const beam = new T.Group();
  beam.add(new T.Mesh(new T.BoxGeometry(HALF * 2, BH, 1.1), new T.MeshStandardMaterial({ color: 0xa9733c, roughness: 0.85 })));
  const load = new T.Mesh(new T.BoxGeometry(1.2, 1.2, 1.2), new T.MeshStandardMaterial({ color: 0x5f6b7a, roughness: 0.6, metalness: 0.2 }));
  load.position.set(-HALF + 0.75, BH / 2 + 0.6, 0);
  beam.add(load);
  const loadLab = ctx.label("Load", 0.95, "#ffe9b0"); loadLab.position.set(-HALF + 0.75, 2.1, 0); beam.add(loadLab);
  const arrow = new T.Group();
  const shaft = new T.Mesh(new T.CylinderGeometry(0.1, 0.1, 1.0, 10), new T.MeshStandardMaterial({ color: 0x2fa36b }));
  shaft.position.y = 0.65;
  const head = new T.Mesh(new T.ConeGeometry(0.3, 0.55, 14), new T.MeshStandardMaterial({ color: 0x2fa36b }));
  head.rotation.x = Math.PI; head.position.y = 0.0;
  arrow.add(shaft); arrow.add(head);
  arrow.position.set(HALF - 0.45, BH / 2 + 0.3, 0);
  beam.add(arrow);
  const effLab = ctx.label("Effort", 0.95, "#aef0c8"); effLab.position.set(HALF - 0.45, 2.2, 0); beam.add(effLab);
  scene.add(beam);

  const msg = ["small", "medium", "big"];
  let px = 0;
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      px = -2.7 + 2.7 * v;
      const th = motionAllowed() ? -0.24 * (0.5 - 0.5 * Math.cos(model.__t * 1.5)) : -0.17;
      const c = Math.cos(th), s = Math.sin(th), ox = -px, oy = BH / 2 + 0.0;
      beam.rotation.z = th;
      beam.position.set(px + c * ox - s * oy, PIV + s * ox + c * oy + BH / 2 - BH / 2, 0);
      pivot.position.x = px;
      pivLab.position.set(px, 0.4, 1.5);
    },
    hud: function (v) { return "Pivot position, effort needed: <b>" + msg[Math.round(v)] + "</b>"; }
  };
  return model;
}

// ---------- PULLEYS ----------
function d3Wheel(ctx, r) {
  const T = ctx.T, g = new T.Group();
  const disc = new T.Mesh(new T.CylinderGeometry(r, r, 0.28, 36), new T.MeshStandardMaterial({ color: 0x9aa3b0, roughness: 0.5, metalness: 0.3 }));
  disc.rotation.x = Math.PI / 2;
  const rim = new T.Mesh(new T.TorusGeometry(r, 0.08, 10, 40), new T.MeshStandardMaterial({ color: 0x5b4a3a, roughness: 0.7 }));
  const spoke = new T.Mesh(new T.BoxGeometry(r * 1.8, 0.1, 0.34), new T.MeshStandardMaterial({ color: 0xb23a2e }));
  const spoke2 = spoke.clone(); spoke2.rotation.z = Math.PI / 2;
  g.add(disc); g.add(rim); g.add(spoke); g.add(spoke2);
  return g;
}

function d3Rope(ctx) {
  const T = ctx.T;
  const m = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 1, 8), new T.MeshStandardMaterial({ color: 0xe9dcc0, roughness: 1 }));
  return m;
}

function d3SetRope(m, x, y0, y1) { // a vertical rope piece from y0 to y1 at x
  const len = Math.max(0.001, Math.abs(y1 - y0));
  m.scale.set(1, len, 1);
  m.position.set(x, (y0 + y1) / 2, 0);
}

function d3Semi(ctx, r, flip) {
  const T = ctx.T;
  const m = new T.Mesh(new T.TorusGeometry(r, 0.06, 8, 24, Math.PI), new T.MeshStandardMaterial({ color: 0xe9dcc0, roughness: 1 }));
  if (flip) m.rotation.z = Math.PI;
  return m;
}

function d3PulleyBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3Workshop(ctx, 11);
  const TOP = 7.4, R = 0.7, D = 2.4;
  // a frame made of two posts and a pole
  const wood = new T.MeshStandardMaterial({ color: 0x8a5a2e, roughness: 0.9 });
  [-8, 8].forEach(function (x) { const p = new T.Mesh(new T.BoxGeometry(0.5, TOP + 1.6, 0.5), wood); p.position.set(x, (TOP + 1.6) / 2, 0); scene.add(p); });
  const pole = new T.Mesh(new T.BoxGeometry(16.6, 0.5, 0.5), wood); pole.position.set(0, TOP + 1.35, 0); scene.add(pole);
  const strapM = new T.MeshStandardMaterial({ color: 0x555d6a, metalness: 0.4, roughness: 0.5 });
  [-4.2, 2.6 - 0.7, 2.6 + 1.4 + 0.0].forEach(function (x) { const st = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 1.1, 8), strapM); st.position.set(x, TOP + 0.65, 0); scene.add(st); });

  // rig A: one fixed wheel
  const xa = -4.2;
  const wa = d3Wheel(ctx, R); wa.position.set(xa, TOP, 0); scene.add(wa);
  const ra1 = d3Rope(ctx), ra2 = d3Rope(ctx); scene.add(ra1); scene.add(ra2);
  const sa = d3Semi(ctx, R, false); sa.position.set(xa, TOP, 0); scene.add(sa);
  const la = new T.Mesh(new T.BoxGeometry(1.1, 1.1, 1.1), new T.MeshStandardMaterial({ color: 0x5f6b7a, roughness: 0.6, metalness: 0.2 }));
  scene.add(la);
  // rig B: a fixed wheel and a moving wheel that carries the load
  const xm = 2.6;
  const wf = d3Wheel(ctx, R); wf.position.set(xm + 2 * R, TOP, 0); scene.add(wf);
  const wm = d3Wheel(ctx, R); scene.add(wm);
  const rb1 = d3Rope(ctx), rb2 = d3Rope(ctx), rb3 = d3Rope(ctx); scene.add(rb1); scene.add(rb2); scene.add(rb3);
  const sf = d3Semi(ctx, R, false); sf.position.set(xm + 2 * R, TOP, 0); scene.add(sf);
  const sm = d3Semi(ctx, R, true); scene.add(sm);
  const lb = new T.Mesh(new T.BoxGeometry(1.1, 1.1, 1.1), new T.MeshStandardMaterial({ color: 0x5f6b7a, roughness: 0.6, metalness: 0.2 }));
  scene.add(lb);
  const hook = new T.Mesh(new T.CylinderGeometry(0.05, 0.05, 0.7, 8), new T.MeshStandardMaterial({ color: 0x555d6a })); scene.add(hook);
  const knot = new T.Mesh(new T.SphereGeometry(0.12, 10, 8), new T.MeshStandardMaterial({ color: 0xe9dcc0 })); knot.position.set(xm - R, TOP, 0); scene.add(knot);
  // the hands pulling
  function hand() {
    const g = new T.Group();
    g.add(new T.Mesh(new T.SphereGeometry(0.3, 16, 12), new T.MeshStandardMaterial({ color: 0xf0c49a })));
    const a = new T.Mesh(new T.ConeGeometry(0.28, 0.6, 14), new T.MeshStandardMaterial({ color: 0x2fa36b }));
    a.rotation.x = Math.PI; a.position.y = -0.75; g.add(a);
    return g;
  }
  const ha = hand(), hb = hand(); scene.add(ha); scene.add(hb);
  const labA = ctx.label("One wheel", 1.0, "#ffe9b0"); labA.position.set(xa, TOP + 2.4, 0); scene.add(labA);
  const labB = ctx.label("Two wheels", 1.0, "#ffe9b0"); labB.position.set(xm + R, TOP + 2.4, 0); scene.add(labB);
  const loadA = ctx.label("Load", 0.8, "#ffe9b0"); scene.add(loadA);
  const loadB = ctx.label("Load", 0.8, "#ffe9b0"); scene.add(loadB);
  const hudTxt = ["A pulley is a grooved wheel with a rope", "One wheel: pull down 2, the load goes up 2", "Two wheels: pull down 2, the load goes up 1"];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      const p = motionAllowed() ? 0.5 - 0.5 * Math.cos(model.__t * 0.9) : 0.8;
      const wA = Math.max(0, Math.min(1, v)), wB = Math.max(0, Math.min(1, v - 1));
      const dA = D * p * wA, dB = D * p * wB;
      // rig A
      const yl = 3.2 + dA, yh = 3.2 - dA;
      d3SetRope(ra1, xa - R, TOP, yl + 0.55);
      d3SetRope(ra2, xa + R, TOP, yh);
      la.position.set(xa - R, yl, 0);
      ha.position.set(xa + R, yh - 0.15, 0);
      wa.rotation.z = -dA / R;
      loadA.position.set(xa - R, yl + 1.25, 0);
      // rig B
      const ym = 3.8 + dB / 2, yhB = 3.8 - dB;
      d3SetRope(rb1, xm - R, TOP, ym);
      d3SetRope(rb2, xm + R, TOP, ym);
      d3SetRope(rb3, xm + 3 * R, TOP, yhB);
      wm.position.set(xm, ym, 0);
      sm.position.set(xm, ym, 0);
      wm.rotation.z = -dB / (2 * R) * 0.5;
      wf.rotation.z = -dB / R;
      hook.position.set(xm, ym - 0.7, 0);
      lb.position.set(xm, ym - 1.6, 0);
      hb.position.set(xm + 3 * R, yhB - 0.15, 0);
      loadB.position.set(xm, ym - 2.5, 0);
    },
    hud: function (v) { return hudTxt[Math.round(v)]; }
  };
  return model;
}

// ---------- GEARS ----------
function d3GearMesh(ctx, teeth, color) {
  const T = ctx.T, pitch = teeth * 0.25, rOut = pitch + 0.25, rRoot = pitch - 0.3, s = Math.PI * 2 / teeth;
  const shape = new T.Shape();
  let first = true;
  function pt(a, r) { const x = Math.cos(a) * r, y = Math.sin(a) * r; if (first) { shape.moveTo(x, y); first = false; } else shape.lineTo(x, y); }
  for (let k = 0; k < teeth; k++) {
    const a = k * s;
    pt(a - 0.30 * s, rRoot); pt(a - 0.17 * s, rOut); pt(a + 0.17 * s, rOut); pt(a + 0.30 * s, rRoot);
  }
  shape.closePath();
  const hole = new T.Path(); hole.absarc(0, 0, 0.42, 0, Math.PI * 2, true); shape.holes.push(hole);
  const geo = new T.ExtrudeGeometry(shape, { depth: 0.6, bevelEnabled: false });
  geo.translate(0, 0, -0.3);
  const g = new T.Group();
  g.add(new T.Mesh(geo, new T.MeshStandardMaterial({ color: color, roughness: 0.55, metalness: 0.15 })));
  const dot = new T.Mesh(new T.SphereGeometry(0.16, 14, 10), new T.MeshStandardMaterial({ color: 0xfff2a0, emissive: 0x665a10 }));
  dot.position.set(Math.max(0.9, pitch * 0.62), 0, 0.34);
  g.add(dot);
  return { g: g, pitch: pitch, teeth: teeth };
}

function d3GearBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  scene.add(new T.HemisphereLight(0xdfe8ff, 0x6a5a40, 1.0));
  const sun = new T.DirectionalLight(0xfff2d8, 2.4); sun.position.set(5, 8, 12); scene.add(sun);
  const board = new T.Mesh(new T.BoxGeometry(17, 9, 0.5), new T.MeshStandardMaterial({ color: 0xb98a55, roughness: 0.95 }));
  board.position.z = -0.8; scene.add(board);
  const O = 0xe8903a, B = 0x3fa6a0;
  // three set-ups: equal gears, small drives large, large drives small
  const cfgs = [
    { a: d3GearMesh(ctx, 12, O), b: d3GearMesh(ctx, 12, B), drv: "a" },
    { a: d3GearMesh(ctx, 8, O), b: d3GearMesh(ctx, 16, B), drv: "a" },
    { a: d3GearMesh(ctx, 16, O), b: d3GearMesh(ctx, 8, B), drv: "a" }
  ];
  cfgs.forEach(function (c) {
    const D = c.a.pitch + c.b.pitch;
    c.a.g.position.set(-D / 2, 0, 0); c.b.g.position.set(D / 2, 0, 0);
    scene.add(c.a.g); scene.add(c.b.g);
    [c.a, c.b].forEach(function (q) {
      const ax = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 1.6, 12), new T.MeshStandardMaterial({ color: 0x555d6a, metalness: 0.4, roughness: 0.5 }));
      ax.rotation.x = Math.PI / 2; ax.position.copy(q.g.position); ax.position.z = 0; scene.add(ax);
    });
  });
  const drvLab = ctx.label("Driver", 1.1, "#aef0c8"); scene.add(drvLab);
  const names = [["Left gear", "Right gear"], ["Small gear", "Big gear"], ["Big gear", "Small gear"]];
  let shownK = -1, tStart = 0;
  const model = {
    idle: true, __t: 0, __k: 0, __ta: 0, __tb: 0,
    frame: function (v, t, dt) {
      const k = Math.round(v);
      if (k !== shownK) { shownK = k; model.__t = 0; model.__ta = 0; model.__tb = 0; }
      if (motionAllowed()) model.__t += dt || 0; else model.__t = 2.2;
      const wD = 0.9, ang = model.__t * wD;
      cfgs.forEach(function (c, i) {
        const vis = i === k;
        c.a.g.visible = vis; c.b.g.visible = vis;
      });
      const c = cfgs[k], nA = c.a.teeth, nB = c.b.teeth;
      c.a.g.rotation.z = ang;
      c.b.g.rotation.z = Math.PI - Math.PI / nB - ang * nA / nB;
      model.__ta = ang / (Math.PI * 2);
      model.__tb = ang * nA / nB / (Math.PI * 2);
      drvLab.position.set(c.a.g.position.x, 0, 1.0);
      model.__k = k;
    },
    hud: function () {
      const k = model.__k, n = names[k];
      return n[0] + " <b>" + model.__ta.toFixed(1) + "</b> turns, " + n[1].toLowerCase() + " <b>" + model.__tb.toFixed(1) + "</b> turns";
    }
  };
  return model;
}

(function () {
  const lever = ix3d({
    say: "Here is a model of a lever. Slide the pivot and watch how far each end moves. Turn the model with your finger to look from the side.",
    hint: "Slide the pivot along the lever",
    camera: { dist: 16, az: 0.35, el: 0.35, target: [0, 1.8, 0], fov: 38, minEl: 0.05, maxEl: 1.3 },
    stops: [
      { label: "Pivot near the load", note: "A small effort can lift the load, but the effort end has to move a long way down while the load rises only a little." },
      { label: "Pivot in the middle", note: "Effort and load are the same distance from the pivot. Both ends move the same distance, and the effort needed is about the same as the weight of the load." },
      { label: "Pivot near the effort", note: "The effort is close to the pivot, so you need a bigger effort. The load swings a long way for a small movement of the effort." }
    ],
    build: d3LeverBuild
  });
  ixInsertBefore("sci5-machines", "Not all levers work the same way.", lever);

  const pulley = ix3d({
    say: "Here are two pulleys side by side. Slide through the stages and watch the rope and the loads.",
    hint: "Slide through the stages",
    aspect: 1.55,
    camera: { dist: 22, az: 0.15, el: 0.18, target: [-0.5, 4.2, 0], fov: 38, minEl: 0.02, maxEl: 1.1 },
    stops: [
      { label: "Wheel and rope", note: "A pulley is a grooved wheel with a rope threaded through it. Here the wheels hang from a pole, not a ceiling." },
      { label: "One wheel", note: "Pull the rope down and the load goes up. The wheel changes the direction of the force. You pull down by the same amount the load rises." },
      { label: "Two wheels", note: "The load hangs from a moving wheel. You pull the rope twice as far, but you need less effort. The load rises half as far as the rope moves." }
    ],
    build: d3PulleyBuild
  });
  ixInsertBefore("sci5-machines", "Some pulleys change the direction of the force.", pulley);

  const gears = ix3d({
    say: "Here are gears that mesh. Watch the yellow dots. Slide through the stages to change the size of the gears.",
    hint: "Slide to change the gear sizes",
    aspect: 1.7,
    camera: { dist: 19, az: 0.0, el: 0.0, target: [0, 0, 0], fov: 38, minEl: -0.3, maxEl: 0.9, minDist: 12 },
    stops: [
      { label: "Equal gears", note: "Two gears of the same size mesh. When the first turns, the second turns the opposite way, at the same speed." },
      { label: "Small drives large", note: "The small gear turns twice for each turn of the large gear. The large gear turns more slowly but with greater force." },
      { label: "Large drives small", note: "The large gear turns once while the small gear turns twice. The small gear turns faster but with less force." }
    ],
    build: d3GearBuild
  });
  ixInsertBefore("sci5-machines", "When two gears mesh, the second turns in the opposite direction.", gears);
})();
