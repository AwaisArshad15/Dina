// 3D pictures for the body and plants: digestive system, teeth, flower. Original procedural models, schematic and not to scale.

function d3BodyLights(ctx) {
  const T = ctx.T;
  ctx.scene.add(new T.HemisphereLight(0xe8efff, 0x5a4a3a, 1.0));
  const sun = new T.DirectionalLight(0xfff2d8, 2.0); sun.position.set(5, 9, 11); ctx.scene.add(sun);
}

function d3Tube(ctx, pts, radius, color, closed) {
  const T = ctx.T;
  const curve = new T.CatmullRomCurve3(pts.map(function (p) { return new T.Vector3(p[0], p[1], p[2] || 0); }), !!closed, "catmullrom", 0.5);
  const mat = new T.MeshStandardMaterial({ color: color, roughness: 0.6, emissive: 0x000000 });
  const m = new T.Mesh(new T.TubeGeometry(curve, Math.max(24, pts.length * 14), radius, 14, !!closed), mat);
  return m;
}

// ---------- DIGESTIVE SYSTEM ----------
function d3DigestBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3BodyLights(ctx);
  // a see-through body outline
  const body = new T.Mesh(new T.CapsuleGeometry(3.6, 7.2, 8, 28), new T.MeshStandardMaterial({ color: 0xf2c9a6, transparent: true, opacity: 0.16, roughness: 1, depthWrite: false }));
  body.position.set(0, 0.8, -0.2); body.scale.set(1, 1, 0.55); scene.add(body);
  const head = new T.Mesh(new T.SphereGeometry(1.75, 28, 20), new T.MeshStandardMaterial({ color: 0xf2c9a6, transparent: true, opacity: 0.18, roughness: 1, depthWrite: false }));
  head.position.set(0, 8.6, 0); scene.add(head);

  const parts = [];
  function add(name, mesh, col) { scene.add(mesh); parts.push({ name: name, m: mesh, col: col }); return mesh; }
  // 0 mouth: a lip ring with a tongue
  const mouth = new T.Group();
  const lip = new T.Mesh(new T.TorusGeometry(0.62, 0.2, 12, 28), new T.MeshStandardMaterial({ color: 0xe0605f, roughness: 0.6 }));
  lip.scale.set(1, 0.65, 1);
  const tongue = new T.Mesh(new T.SphereGeometry(0.5, 16, 12), new T.MeshStandardMaterial({ color: 0xcf4a52, roughness: 0.7 }));
  tongue.scale.set(1.1, 0.55, 0.9); tongue.position.set(0, -0.05, -0.15);
  mouth.add(lip); mouth.add(tongue); mouth.position.set(0, 8.0, 1.5); add("Mouth", mouth, 0xe0605f);
  // 1 oesophagus
  add("Oesophagus", d3Tube(ctx, [[0, 8.0, 1.2], [0, 7.2, 0.5], [0, 6.0, 0.1], [-0.1, 4.6, 0], [0.2, 3.7, 0]], 0.34, 0xd89a6a), 0xd89a6a);
  // 2 stomach
  const stomach = new T.Mesh(new T.SphereGeometry(1, 28, 20), new T.MeshStandardMaterial({ color: 0xe78d4b, roughness: 0.55 }));
  stomach.scale.set(1.75, 1.15, 1.0); stomach.rotation.z = 0.5; stomach.position.set(0.9, 2.75, 0);
  add("Stomach", stomach, 0xe78d4b);
  // 3 small intestine: a long coiled tube
  const si = [];
  const ys = [1.35, 0.8, 0.25, -0.3, -0.85, -1.4];
  si.push([1.9, 2.05, 0]);
  ys.forEach(function (y, i) { const L = i % 2 === 0; si.push([L ? 1.6 : -1.6, y + 0.12, 0.05]); si.push([L ? -1.6 : 1.6, y - 0.12, -0.05]); });
  add("Small intestine", d3Tube(ctx, si, 0.24, 0xe7788a), 0xe7788a);
  // 4 large intestine: a frame around the small intestine
  const li = [[2.35, -2.0, 0], [2.45, -0.8, 0], [2.45, 0.6, 0], [2.4, 1.85, 0], [1.2, 2.0, 0.05], [0, 1.95, 0.05], [-1.2, 2.0, 0.05], [-2.35, 1.85, 0], [-2.5, 0.6, 0], [-2.5, -0.9, 0], [-2.35, -1.9, 0], [-1.6, -2.45, 0], [-0.7, -2.55, 0]];
  add("Large intestine", d3Tube(ctx, li, 0.34, 0xa4764f), 0xa4764f);
  // 5 rectum
  add("Rectum", d3Tube(ctx, [[-0.7, -2.55, 0], [-0.2, -2.9, 0], [0, -3.4, 0]], 0.3, 0x7a5236), 0x7a5236);
  // 6 anus
  const anus = new T.Mesh(new T.TorusGeometry(0.28, 0.13, 10, 20), new T.MeshStandardMaterial({ color: 0x6a3e2a, roughness: 0.7 }));
  anus.position.set(0, -3.75, 0); anus.rotation.x = Math.PI / 2; add("Anus", anus, 0x6a3e2a);

  // the path the food takes
  const path = [[0, 8.0, 1.4], [0, 7.2, 0.5], [0, 6.0, 0.1], [-0.1, 4.6, 0], [0.2, 3.7, 0], [0.7, 2.9, 0], [1.9, 2.05, 0]];
  si.slice(1).forEach(function (p) { path.push(p); });
  const liP = li.slice(0);
  path.push([2.35, -2.0, 0]); // hop from the end of the small intestine into the start of the large one
  liP.slice(1).forEach(function (p) { path.push(p); });
  path.push([-0.2, -2.9, 0]); path.push([0, -3.4, 0]); path.push([0, -3.75, 0]);
  const curve = new T.CatmullRomCurve3(path.map(function (p) { return new T.Vector3(p[0], p[1], p[2]); }), false, "catmullrom", 0.3);
  const N = path.length;
  function near(t) { let bi = 0, bd = 1e9; path.forEach(function (p, i) { const d = (p[0] - t[0]) * (p[0] - t[0]) + (p[1] - t[1]) * (p[1] - t[1]) + (p[2] - t[2]) * (p[2] - t[2]); if (d < bd) { bd = d; bi = i; } }); return bi; }
  const idx = [near([0, 8.0, 1.4]), near([0, 6.0, 0.1]), near([0.7, 2.9, 0]), near([0, -0.3, 0]), near([0, 1.95, 0.05]), near([-0.2, -2.9, 0]), near([0, -3.75, 0])];
  const ball = new T.Mesh(new T.SphereGeometry(0.34, 20, 14), new T.MeshStandardMaterial({ color: 0xffd447, emissive: 0x7a5a00, roughness: 0.4 }));
  scene.add(ball);
  const labs = parts.map(function (p) { const l = ctx.label(p.name, 1.0, "#ffffff"); l.visible = false; scene.add(l); return l; });
  const labPos = [[2.6, 8.2, 1.5], [-2.3, 5.8, 0.6], [3.4, 3.5, 0.6], [-3.8, 0.1, 0.6], [4.3, 1.1, 0.6], [-3.0, -3.0, 0.6], [2.6, -3.9, 0.6]];
  const msg = [
    "Mouth: chewing and saliva start digestion",
    "Oesophagus: a tube that carries food to the stomach",
    "Stomach: acid helps break food down",
    "Small intestine: nutrients are absorbed into the blood",
    "Large intestine: water is removed from what is left",
    "Rectum: stores faeces",
    "Anus: faeces leave the body"
  ];
  const model = {
    idle: false,
    frame: function (v) {
      const f = Math.max(0, Math.min(6, v - 1)), i0 = Math.floor(f), i1 = Math.min(6, i0 + 1), k = f - i0;
      const ci = idx[i0] + (idx[i1] - idx[i0]) * k;
      curve.getPoint(Math.max(0, Math.min(1, ci / (N - 1))), ball.position);
      const act = v < 0.5 ? -1 : Math.round(f);
      parts.forEach(function (p, i) {
        const on = i === act;
        p.m.traverse(function (o) { if (o.material && o.material.emissive) { o.material.emissive.setHex(on ? 0x553311 : 0x000000); } });
        labs[i].visible = on;
        labs[i].position.set(labPos[i][0], labPos[i][1], labPos[i][2]);
      });
      model.__a = act;
    },
    hud: function () { return model.__a >= 0 ? msg[model.__a] : "The digestive system is a long tube"; }
  };
  return model;
}

// ---------- TEETH ----------
function d3JawBuild(ctx, withPre) {
  const T = ctx.T, scene = ctx.scene;
  d3BodyLights(ctx);
  const IVORY = 0xf4ecd8;
  // lower jaw: gum horseshoe
  const gumPts = [];
  for (let i = -12; i <= 12; i++) { const x = i * 0.42; gumPts.push([x, -0.55, 3.0 - 0.115 * x * x]); }
  // a dental arch: z = 0.115 x^2 - 3, teeth sit on it
  const gum = d3Tube(ctx, gumPts, 0.55, 0xe58a8a);
  gum.scale.set(1, 1, 1); scene.add(gum);
  const types = [["incisor", 0.46], ["incisor", 0.46], ["canine", 0.62], ["premolar", 0.68], ["premolar", 0.68], ["molar", 0.98], ["molar", 0.98], ["molar", 0.98]];
  const groups = { incisor: [], canine: [], premolar: [], molar: [] };
  const tmat = {};
  function mat(kind) { const m = new T.MeshStandardMaterial({ color: IVORY, roughness: 0.4, emissive: 0x000000 }); tmat[kind] = tmat[kind] || []; tmat[kind].push(m); return m; }
  function makeTooth(kind) {
    const g = new T.Group();
    if (kind === "incisor") { const t = new T.Mesh(new T.BoxGeometry(0.46, 1.05, 0.3), mat(kind)); t.position.y = 0.52; g.add(t); }
    else if (kind === "canine") { const t = new T.Mesh(new T.ConeGeometry(0.34, 1.35, 14), mat(kind)); t.position.y = 0.67; g.add(t); }
    else if (kind === "premolar") { const b = new T.Mesh(new T.BoxGeometry(0.64, 0.6, 0.62), mat(kind)); b.position.y = 0.3; g.add(b); [-0.16, 0.16].forEach(function (x) { const c = new T.Mesh(new T.ConeGeometry(0.17, 0.32, 10), mat(kind)); c.position.set(x, 0.74, 0); g.add(c); }); }
    else { const b = new T.Mesh(new T.BoxGeometry(0.96, 0.55, 0.96), mat(kind)); b.position.y = 0.28; g.add(b); [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]].forEach(function (c) { const s = new T.Mesh(new T.SphereGeometry(0.2, 10, 8), mat(kind)); s.position.set(c[0], 0.62, c[1]); g.add(s); }); }
    return g;
  }
  // walk outwards from the middle along the arch, one side at a time
  [1, -1].forEach(function (side) {
    let x = side * 0.02;
    types.forEach(function (tp) {
      const w = tp[1];
      const xc = x + side * w / 2;
      const z = 3.0 - 0.115 * xc * xc;
      const t = makeTooth(tp[0]);
      t.position.set(xc, -0.1, z);
      t.rotation.y = Math.atan(0.23 * xc);
      scene.add(t); groups[tp[0]].push(t);
      x += side * (w + 0.05);
    });
  });
  const kinds = withPre ? ["", "incisor", "canine", "premolar", "molar"] : ["", "incisor", "canine", "molar"];
  const labelOf = { incisor: "Incisors", canine: "Canines", premolar: "Premolars", molar: "Molars" };
  const jobs = { incisor: "Incisors cut and bite", canine: "Canines rip and tear", premolar: "Premolars tear and grind", molar: "Molars chew and grind" };
  const labs = {};
  const labAt = { incisor: [0, 2.2, 3.6], canine: [-1.4, 2.3, 3.2], premolar: [-2.6, 2.3, 2.6], molar: [-4.7, 2.3, 0.9] };
  Object.keys(labelOf).forEach(function (k) { const l = ctx.label(labelOf[k], 1.0, "#ffe9b0"); l.visible = false; l.position.set(labAt[k][0], labAt[k][1], labAt[k][2]); scene.add(l); labs[k] = l; });
  const model = {
    idle: false,
    frame: function (v) {
      const k = kinds[Math.round(v)] || "";
      Object.keys(tmat).forEach(function (kind) {
        tmat[kind].forEach(function (m) {
          const on = !k || kind === k;
          m.color.setHex(on ? IVORY : 0x8a8478);
          m.emissive.setHex(k && on ? 0x6a5420 : 0x000000);
        });
      });
      Object.keys(labs).forEach(function (kk) { labs[kk].visible = kk === k; });
      model.__k = k;
    },
    hud: function () { const k = model.__k; return k ? jobs[k] : "The teeth of the lower jaw"; }
  };
  return model;
}

// ---------- FLOWER ----------
function d3FlowerBuild(ctx) {
  const T = ctx.T, scene = ctx.scene;
  d3BodyLights(ctx);
  const ground = new T.Mesh(new T.CylinderGeometry(5, 5, 0.3, 48), new T.MeshStandardMaterial({ color: 0x5a8a4a, roughness: 1 })); ground.position.y = -4.2; scene.add(ground);
  // stem and leaf
  const stem = new T.Mesh(new T.CylinderGeometry(0.16, 0.2, 5, 12), new T.MeshStandardMaterial({ color: 0x4a9a52 })); stem.position.y = -3.0; scene.add(stem);
  const leaf = new T.Mesh(new T.SphereGeometry(1, 18, 12), new T.MeshStandardMaterial({ color: 0x3f8f4a, roughness: 0.8 })); leaf.scale.set(1.5, 0.12, 0.6); leaf.position.set(1.3, -2.6, 0); leaf.rotation.z = 0.5; scene.add(leaf);
  const flower = new T.Group(); flower.position.y = 0.6; scene.add(flower);
  // petals: a ring of six
  const petalGroup = new T.Group(); flower.add(petalGroup);
  const pm = new T.MeshStandardMaterial({ color: 0xf06aa0, roughness: 0.6, side: T.DoubleSide });
  const petals = [];
  for (let i = 0; i < 6; i++) {
    const p = new T.Mesh(new T.SphereGeometry(1, 20, 14), pm);
    p.scale.set(0.62, 1.7, 0.1);
    const a = i / 6 * Math.PI * 2;
    const holder = new T.Group(); holder.rotation.y = a;
    p.position.set(0, 0.5, 1.45); p.rotation.x = -0.75;
    holder.add(p); petalGroup.add(holder); petals.push(holder);
  }
  const sepalM = new T.MeshStandardMaterial({ color: 0x3f8f4a });
  const sepals = new T.Group(); flower.add(sepals);
  for (let i = 0; i < 5; i++) { const s = new T.Mesh(new T.ConeGeometry(0.32, 1.3, 8), sepalM); const h = new T.Group(); h.rotation.y = i / 5 * Math.PI * 2 + 0.3; s.position.set(0, -0.35, 0.65); s.rotation.x = 0.9; h.add(s); sepals.add(h); }
  // stamens: filament and anther
  const stamens = new T.Group(); flower.add(stamens);
  const filM = new T.MeshStandardMaterial({ color: 0xf5e9a8 }), antM = new T.MeshStandardMaterial({ color: 0xf2b11c, roughness: 0.5, emissive: 0x000000 });
  const anthers = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + 0.3, R = 0.95;
    const f = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 1.7, 8), filM); f.position.set(Math.cos(a) * R, 0.75, Math.sin(a) * R);
    const an = new T.Mesh(new T.SphereGeometry(0.2, 14, 10), antM); an.scale.set(1, 1.5, 1); an.position.set(Math.cos(a) * R, 1.65, Math.sin(a) * R);
    stamens.add(f); stamens.add(an); anthers.push(an);
  }
  // carpel: stigma, style, ovary
  const carpel = new T.Group(); flower.add(carpel);
  const stigmaM = new T.MeshStandardMaterial({ color: 0x8bd36a, roughness: 0.3, emissive: 0x000000 });
  const stigma = new T.Mesh(new T.SphereGeometry(0.32, 16, 12), stigmaM); stigma.position.y = 2.05;
  const style = new T.Mesh(new T.CylinderGeometry(0.07, 0.1, 2.0, 10), new T.MeshStandardMaterial({ color: 0xa8d68a })); style.position.y = 1.05;
  carpel.add(stigma); carpel.add(style);
  // ovary: a whole ball, or a half ball with the seeds showing inside
  const ovaryM = new T.MeshStandardMaterial({ color: 0x9ccf6a, roughness: 0.5, emissive: 0x000000, side: T.DoubleSide });
  const ovaryWhole = new T.Mesh(new T.SphereGeometry(0.62, 24, 16), ovaryM); ovaryWhole.position.y = 0.0;
  const ovaryHalf = new T.Mesh(new T.SphereGeometry(0.62, 24, 16, Math.PI, Math.PI), ovaryM); ovaryHalf.position.y = 0.0; ovaryHalf.rotation.y = 0; ovaryHalf.visible = false;
  const seeds = new T.Group();
  [[-0.2, -0.1, 0], [0.2, -0.1, 0], [0, 0.18, 0], [-0.17, 0.08, 0.04], [0.17, 0.12, 0.04]].forEach(function (s) { const o = new T.Mesh(new T.SphereGeometry(0.1, 10, 8), new T.MeshStandardMaterial({ color: 0xf4efd0, emissive: 0x000000 })); o.position.set(s[0], s[1], s[2]); seeds.add(o); });
  seeds.scale.set(1.5, 1.5, 1.5); seeds.visible = false;
  carpel.add(ovaryWhole); carpel.add(ovaryHalf); carpel.add(seeds);
  // pollen grains drifting from an anther to the stigma
  const grains = [];
  for (let i = 0; i < 8; i++) { const g = new T.Mesh(new T.SphereGeometry(0.09, 8, 6), new T.MeshBasicMaterial({ color: 0xffe14a })); g.visible = false; flower.add(g); grains.push(g); }
  const pollenLab = ctx.label("Pollen", 0.9, "#ffe14a"); pollenLab.visible = false; flower.add(pollenLab);
  const names = ["Whole flower", "Peel the petals", "Anther", "Stigma", "Cut open the ovary"];
  const L = {
    petal: ctx.label("Petals", 0.9, "#ffd0e4"), anther: ctx.label("Anther", 0.9, "#ffe9a0"), stigma: ctx.label("Stigma", 0.9, "#c9f2b0"), ovary: ctx.label("Ovary", 0.9, "#c9f2b0"), seeds: ctx.label("Seeds", 0.9, "#f4efd0")
  };
  Object.keys(L).forEach(function (k) { L[k].visible = false; scene.add(L[k]); });
  L.petal.position.set(2.8, 0.9, 1.4); L.anther.position.set(1.9, 2.8, 1.0); L.stigma.position.set(-1.8, 3.3, 0.6); L.ovary.position.set(-1.4, 0.05, 0.6); L.seeds.position.set(1.35, 0.8, 0.6);
  const msg = ["A flower lets the plant reproduce", "Petals peeled back: the parts inside", "Anther (male): makes pollen", "Stigma: sticky, catches pollen", "Ovary: seeds form here"];
  const model = {
    idle: true, __t: 0,
    frame: function (v, t, dt) {
      model.__t += dt || 0;
      const k = Math.round(v);
      const peel = k >= 1 ? 1 : 0;
      petals.forEach(function (h) { h.rotation.x = 0; h.children[0].rotation.x = peel ? -1.45 : -0.75; h.children[0].position.y = peel ? 0.1 : 0.5; h.children[0].position.z = peel ? 1.55 : 1.45; });
      petalGroup.visible = k < 4; stamens.visible = k < 4; sepals.visible = k < 4;
      anthers.forEach(function (a) { a.material.emissive.setHex(k === 2 ? 0x805500 : 0x000000); });
      stigmaM.emissive.setHex(k === 3 ? 0x2a6a1a : 0x000000);
      ovaryWhole.visible = k !== 4; ovaryHalf.visible = k === 4; seeds.visible = k === 4;
      ovaryM.emissive.setHex(k === 4 ? 0x2a5a10 : 0x000000);
      L.petal.visible = k <= 1; L.anther.visible = k === 2; L.stigma.visible = k === 3; L.ovary.visible = k === 4; L.seeds.visible = k === 4;
      const moving = motionAllowed(), show = k === 3;
      pollenLab.visible = show;
      grains.forEach(function (g, i) {
        g.visible = show;
        if (!show) return;
        const ph = moving ? ((model.__t * 0.35 + i / grains.length) % 1) : (0.15 + i / grains.length * 0.8) % 1;
        const a = (i % 6) / 6 * Math.PI * 2 + 0.3;
        const sx = Math.cos(a) * 0.95, sz = Math.sin(a) * 0.95;
        g.position.set(sx * (1 - ph), 1.65 + 0.4 * Math.sin(ph * Math.PI) + (2.05 - 1.65) * ph, sz * (1 - ph));
        if (i === 0) pollenLab.position.set(g.position.x + 1.2, g.position.y + 0.7, g.position.z);
      });
      if (k === 4 && moving) flower.rotation.y = 0;
      model.__k = k;
    },
    hud: function () { return msg[model.__k || 0]; }
  };
  return model;
}

(function () {
  const dig = ix3d({
    say: "Here is a model of the digestive system inside a body. Follow the food from the mouth to the anus. Turn the body with your finger.",
    hint: "Follow the food through the body",
    aspect: 1.2,
    camera: { dist: 22, az: 0.0, el: 0.1, target: [0, 2.4, 0], fov: 38, minEl: -0.4, maxEl: 0.9 },
    stops: [
      { label: "Whole body", note: "Food goes on a journey through the body. The digestive system is a long tube with parts along it. The model is a simple picture and is not to scale.", cam: { dist: 22, target: [0, 2.4, 0] } },
      { label: "Mouth", note: "Digestion starts in the mouth. Food is chewed and mixed with saliva.", cam: { dist: 11, target: [0, 7.6, 0.8] } },
      { label: "Oesophagus", note: "The oesophagus is a tube that carries food from the mouth to the stomach.", cam: { dist: 12, target: [0, 5.6, 0] } },
      { label: "Stomach", note: "In the stomach, acid helps to break the food down.", cam: { dist: 11, target: [0.9, 2.9, 0] } },
      { label: "Small intestine", note: "In the small intestine, digested nutrients pass through the walls into the blood.", cam: { dist: 12, target: [0, 0.3, 0] } },
      { label: "Large intestine", note: "Food that is not digested goes into the large intestine, where water is removed.", cam: { dist: 14, target: [0, 0, 0] } },
      { label: "Rectum", note: "The rectum stores faeces.", cam: { dist: 10, target: [-0.3, -3.0, 0] } },
      { label: "Anus", note: "Faeces leave the body through the anus.", cam: { dist: 9, target: [0, -3.5, 0] } }
    ],
    build: d3DigestBuild
  });
  ixInsertBefore("sci4-digestive", "Digestion starts in the mouth. Food is chewed and mixed with saliva.", dig);

  const jaw2 = ix3d({
    say: "Here are the teeth of a lower jaw. Turn it with your finger. Pick a type of tooth to see where it sits.",
    hint: "Pick a type of tooth",
    aspect: 1.7,
    camera: { dist: 14, az: 0.0, el: 0.85, target: [0, 0, 0.8], fov: 38, minEl: 0.1, maxEl: 1.5 },
    stops: [
      { label: "The jaw", note: "These are the teeth of a lower jaw. Different teeth have different shapes. The teeth between the canines and the molars are premolars, which you will meet later." },
      { label: "Incisors", note: "Incisors are the flat teeth at the front of the jaw. They are almost rectangular and cut and bite food." },
      { label: "Canines", note: "Canines are the pointed teeth either side of the incisors. They rip and tear food." },
      { label: "Molars", note: "Molars are the wide, flat, bumpy teeth at the back. They chew and grind food." }
    ],
    build: function (c) { return d3JawBuild(c, false); }
  });
  ixInsertBefore("sci4-teeth", "Look at the shapes.", jaw2);

  const jaw7 = ix3d({
    say: "Here is the lower jaw again with all four types of tooth. Pick a type to highlight it.",
    hint: "Pick a type of tooth",
    aspect: 1.7,
    camera: { dist: 14, az: 0.0, el: 0.85, target: [0, 0, 0.8], fov: 38, minEl: 0.1, maxEl: 1.5 },
    stops: [
      { label: "The jaw", note: "A lower jaw has incisors, canines, premolars and molars." },
      { label: "Incisors", note: "Incisors cut and bite." },
      { label: "Canines", note: "Canines rip and tear." },
      { label: "Premolars", note: "Premolars are slightly pointed like canines, so they help to tear food. They are also large enough to help grind food, like molars." },
      { label: "Molars", note: "Molars chew and grind." }
    ],
    build: function (c) { return d3JawBuild(c, true); }
  });
  ixInsertBefore("sci4-teeth", "Premolars are slightly pointed like canines", jaw7);

  const flower = ix3d({
    say: "Here is a model of a flower. Peel the petals back and look at the parts inside. Turn it with your finger.",
    hint: "Slide to explore the flower",
    aspect: 1.5,
    camera: { dist: 12, az: 0.25, el: 0.3, target: [0, 0.6, 0], fov: 38, minEl: -0.2, maxEl: 1.4 },
    stops: [
      { label: "Whole flower", note: "A flower lets the plant reproduce. Reproduce means to create offspring." },
      { label: "Petals back", note: "With the petals bent back we can see the parts inside the flower." },
      { label: "Anther", note: "The anther is the male part. It makes pollen.", cam: { dist: 8, target: [0, 1.8, 0] } },
      { label: "Stigma", note: "The stigma is sticky and catches pollen. The yellow grains show pollen travelling to it. In real life, animals or wind carry pollen from one flower to another.", cam: { dist: 8, target: [0, 1.9, 0] } },
      { label: "Ovary", note: "With the petals and anthers taken away, the ovary is cut open so you can see inside. It is where seeds form after pollination and fertilisation.", cam: { dist: 5.5, target: [0, 0.6, 0] } }
    ],
    build: d3FlowerBuild
  });
  ixInsertBefore("sci5-plants", "The anther is the male part.", flower);
})();
