// Batch A: the deep past. Deep time, Early humans, Skara Brae (more), Bronze and Iron Age Britain.
// Every fact below comes from sources already listed in each stop (see the stop files). Reconstructions are labelled where they are ideas.

const BA_INK = "#1d2b3a";

function baEarth(rot, lon, lat, alt) {
  const proj = d3geo.geoOrthographic().translate([200, 108]).scale(92).clipAngle(90).rotate(rot);
  return {
    xy: function (lo, la) { return proj([lo, la]); },
    svg: function () {
      const path = d3geo.geoPath(proj);
      let s = '<svg viewBox="0 0 400 210" role="img" aria-label="' + esc(alt) + '"><defs><radialGradient id="bag" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4f9bd0"/><stop offset="1" stop-color="#1f5d8c"/></radialGradient></defs><rect width="400" height="210" rx="8" fill="#0b1d33"/>';
      for (let i = 0; i < 40; i++) s += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 61 + i * i) % 210) + '" r="' + (0.6 + (i % 3) * 0.4) + '" fill="#fff" opacity=".7"/>';
      s += '<circle cx="200" cy="108" r="92" fill="url(#bag)"/><path d="' + path(WORLD_LAND) + '" fill="#cfe0a4" stroke="' + BA_INK + '" stroke-width=".8"/>';
      s += '<text class="svgt" x="62" y="196" style="font-size:13px;fill:#fff">Earth</text>';
      return s + kCap("Planet Earth");
    }
  };
}

// ---------- Deep time ----------
function dtCliffSVG() {
  let s = kScene("A cliff at Lyme Regis", "#cfe3ea", "#e8efe0");
  s += '<rect y="150" width="400" height="60" fill="#6aa8cf"/><path d="M0 150Q60 156 120 150T240 152T400 150V210H0Z" fill="#8fc3d6"/>';
  const cols = ["#9aa7a3", "#b9b49a", "#8d9a96", "#c9c2a4", "#7f8c88", "#bdb79c", "#97a49f"];
  s += '<path d="M120 150L132 40L370 36L388 150Z" fill="#a8a58f" stroke="' + BA_INK + '" stroke-width="2.4"/>';
  for (let i = 0; i < 7; i++) {
    const y0 = 44 + i * 15.2;
    s += '<path d="M' + (131 + i * 1.8) + " " + y0 + "L" + (371 + i * 2.2) + " " + (y0 - 2) + "L" + (371 + i * 2.2) + " " + (y0 + 13) + "L" + (131 + i * 1.8) + " " + (y0 + 15) + 'Z" fill="' + cols[i] + '" stroke="' + BA_INK + '" stroke-width=".8" opacity=".95"/>';
  }
  s += '<path d="M126 150L136 38" stroke="' + BA_INK + '" stroke-width="2.4"/>';
  s += '<path d="M40 150L60 100L90 150Z" fill="#cfd7c0" stroke="' + BA_INK + '" stroke-width="1.6"/>';
  s += '<g transform="translate(70,150)">' + kFigure(0, 0, 0.5, { dir: 1, item: "none" }) + "</g>";
  s += '<text class="svgt" x="64" y="66" text-anchor="middle" style="font-size:11px">newer rock on top</text><text class="svgt" x="250" y="168" text-anchor="middle" style="font-size:12px">older rock at the bottom</text>';
  s += '<path d="M392 52V138" stroke="' + BA_INK + '" stroke-width="2"/><path d="M386 130l6 10 6-10" fill="none" stroke="' + BA_INK + '" stroke-width="2"/>';
  return s + kCap("Layers of rock in a cliff");
}

function dtAmmoniteSVG() {
  let s = kScene("An ammonite", "#d9d2bd", "#b8ae92");
  s += '<rect width="400" height="210" fill="#b8ae92"/><path d="M0 150Q120 130 220 150T400 140V210H0Z" fill="#a39879"/>';
  let d = "";
  for (let a = 0; a < 6.3 * 2.6; a += 0.15) { const r = 8 + a * 4.4; d += (a === 0 ? "M" : "L") + (200 + Math.cos(a) * r).toFixed(1) + " " + (100 + Math.sin(a) * r).toFixed(1); }
  s += '<path d="' + d + '" fill="none" stroke="#6d5a3a" stroke-width="16" stroke-linecap="round"/>';
  s += '<path d="' + d + '" fill="none" stroke="#a89470" stroke-width="12" stroke-linecap="round"/>';
  for (let a = 0.8; a < 6.3 * 2.6; a += 0.5) { const r1 = 8 + a * 4.4 - 6, r2 = r1 + 12; s += '<path d="M' + (200 + Math.cos(a) * r1).toFixed(1) + " " + (100 + Math.sin(a) * r1).toFixed(1) + "L" + (200 + Math.cos(a) * r2).toFixed(1) + " " + (100 + Math.sin(a) * r2).toFixed(1) + '" stroke="#6d5a3a" stroke-width="1.4"/>'; }
  s += '<g transform="translate(336,176)">' + kFigure(0, 0, 0.5, { dir: -1, item: "none" }) + "</g>";
  s += '<path d="M280 196h50" stroke="' + BA_INK + '" stroke-width="2"/><text class="svgt" x="300" y="206" style="font-size:11px">a hand wide</text>';
  return s + kCap("A fossil ammonite in rock");
}

function dtFish(x, y, s, body, bone, flesh) {
  let o = '<g transform="translate(' + x + "," + y + ") scale(" + s + ')">';
  if (flesh) o += '<path d="M-70 0Q-40 -30 20 -22Q60 -14 84 0L110 -22V22L84 0Q60 14 20 22Q-40 30 -70 0Z" fill="' + flesh + '" stroke="' + BA_INK + '" stroke-width="2.4"/><circle cx="-52" cy="-5" r="3.4" fill="' + BA_INK + '"/>';
  o += '<g stroke="' + bone + '" stroke-width="3.4" stroke-linecap="round" fill="none"><path d="M-48 0H84"/><path d="M84 0L108 -18M84 0L108 18"/>' +
    [-30, -14, 2, 18, 34, 50, 66].map(function (rx) { return '<path d="M' + rx + " 0Q" + (rx + 6) + " -12 " + (rx + 2) + " -20M" + rx + " 0Q" + (rx + 6) + " 12 " + (rx + 2) + ' 20"/>'; }).join("") + "</g>";
  o += '<path d="M-70 0Q-64 -16 -48 -14Q-38 0 -48 14Q-64 16 -70 0Z" fill="' + bone + '" stroke="' + BA_INK + '" stroke-width="1.6"/><circle cx="-58" cy="-3" r="2.6" fill="' + BA_INK + '"/>';
  return o + "</g>";
}

function dtFossilSVG(k) {
  let s = kScene("How a fossil forms", "#cfe3ea", "#9fc4d2");
  if (k === 0) {
    s += '<rect width="400" height="210" fill="#5d9fc4"/><path d="M0 40Q60 30 120 40T240 40T400 38" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/><rect y="150" width="400" height="60" fill="#e0cfa0"/>';
    s += dtFish(190, 146, 1.2, "", "#fbfbf4", "#e8b49a");
    s += '<text class="svgt" x="200" y="86" text-anchor="middle" style="font-size:13px;fill:#fff">soft parts rot soon after death</text>';
  } else if (k === 1) {
    s += '<rect width="400" height="210" fill="#5d9fc4"/><rect y="150" width="400" height="60" fill="#e0cfa0"/>';
    s += dtFish(190, 146, 1.2, "", "#fbfbf4", null);
    s += '<path d="M0 160Q100 124 200 134T400 128V210H0Z" fill="#b99a64" opacity=".95"/><path d="M0 178Q120 150 230 164T400 156V210H0Z" fill="#c7ab78"/>';
    s += '<text class="svgt" x="200" y="86" text-anchor="middle" style="font-size:13px;fill:#fff">mud and sand bury the hard parts</text>';
  } else if (k === 2) {
    s += '<rect width="400" height="210" fill="#a8a58f"/>' + [30, 58, 86, 150, 178].map(function (y, i) { return '<path d="M0 ' + y + 'H400" stroke="' + (i % 2 ? "#8d8b78" : "#bdb99e") + '" stroke-width="14" opacity=".75"/>'; }).join("");
    s += dtFish(200, 118, 1.25, "", "#f4ecd4", null);
    s += '<text class="svgt" x="200" y="198" text-anchor="middle" style="font-size:12px">squashed into rock. The bone becomes stone.</text>';
  } else {
    s += '<path d="M0 210V70Q60 64 130 84L150 210Z" fill="#a8a58f" stroke="' + BA_INK + '" stroke-width="2"/><path d="M130 84Q200 116 260 100Q330 86 400 112V210H150Z" fill="#9a9784" stroke="' + BA_INK + '" stroke-width="2"/>';
    s += dtFish(250, 150, 0.9, "", "#f4ecd4", null);
    s += '<g transform="translate(110,92)">' + kFigure(0, 0, 0.6, { dir: 1, item: "none" }) + "</g>";
    s += '<text class="svgt" x="272" y="198" text-anchor="middle" style="font-size:12px">the rock wears away and the fossil shows</text>';
  }
  return s + kCap(["1 It dies", "2 It is buried", "3 It becomes rock", "4 It is found"][k]);
}

function dtYearSVG(k) {
  const days = [0, 321, 345, 360, 364.98];
  const label = ["1 January", "about 17 November", "about 12 December", "about 26 December", "31 December, last half hour"][k];
  const title = ["Earth forms", "Complex life appears", "Dinosaurs begin", "Dinosaurs die out", "People arrive"][k];
  const x = 20 + days[k] / 365 * 360;
  let s = '<svg viewBox="0 0 400 210" role="img" aria-label="A year bar with the event marked">' + '<rect width="400" height="210" rx="8" fill="#fbfbf4" stroke="' + BA_INK + '" stroke-width="2.4"/>';
  s += '<rect x="20" y="96" width="360" height="22" rx="5" fill="#efe9d4" stroke="' + BA_INK + '" stroke-width="2"/>';
  s += '<rect x="20" y="96" width="' + Math.max(2, x - 20) + '" height="22" rx="5" fill="#9ac3a8" opacity=".85"/>';
  ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].forEach(function (m, i) {
    s += '<path d="M' + (20 + i * 30) + ' 96v22" stroke="' + BA_INK + '" stroke-width="1"/><text class="svgt" x="' + (20 + i * 30 + 15) + '" y="134" text-anchor="middle" style="font-size:9px">' + m + "</text>";
  });
  s += '<path d="M' + x + ' 60V96" stroke="#c8432f" stroke-width="3"/><circle cx="' + x + '" cy="58" r="8" fill="#c8432f" stroke="' + BA_INK + '" stroke-width="2"/>';
  s += '<text class="svgt" x="' + Math.min(340, Math.max(60, x)) + '" y="38" text-anchor="middle" style="font-size:14px;font-weight:800">' + title + "</text>";
  s += '<text class="svgt" x="200" y="172" text-anchor="middle" style="font-size:13px">' + label + "</text>";
  s += '<text class="svgt" x="200" y="194" text-anchor="middle" style="font-size:10px;fill:#566">All of Earth\'s history squashed into one year</text>';
  return s + "</svg>";
}

function dtDigCfg() {
  const bone = '<g transform="translate(60,70)" fill="none" stroke="#fbfbf4" stroke-width="3" stroke-linecap="round"><path d="M0 0Q18 -14 44 -6L58 0L44 8Q18 12 0 0Z" fill="#e8dcc4"/><circle cx="12" cy="-2" r="2.6" fill="' + BA_INK + '"/><path d="M62 0H150"/>' +
    [72, 88, 104, 120, 136].map(function (x) { return '<path d="M' + x + " 0q-3 -14 5 -18M" + x + " 0q-3 14 5 18"; }).join("") + '<path d="M150 0l16-9M150 0l16 9"/></g>';
  const ammo = '<g transform="translate(300,150)"><path d="M0 0m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" fill="none"/>' +
    (function () { let d = ""; for (let a = 0; a < 12; a += 0.2) { const r = 3 + a * 2.1; d += (a === 0 ? "M" : "L") + (Math.cos(a) * r).toFixed(1) + " " + (Math.sin(a) * r).toFixed(1); } return '<path d="' + d + '" fill="none" stroke="#a89470" stroke-width="8" stroke-linecap="round"/>'; })() + "</g>";
  const shell = '<g transform="translate(130,160)"><path d="M-20 6Q-20 -16 0 -16Q20 -16 20 6Z" fill="#e8dcc4" stroke="' + BA_INK + '" stroke-width="2"/><path d="M-10 6Q-10 -12 0 -16M0 6V-16M10 6Q10 -12 0 -16" fill="none" stroke="' + BA_INK + '" stroke-width="1.4"/></g>';
  return {
    say: "You are Mary Anning on the Dorset beach. Brush away the mud and find the fossils. Find all three.",
    open: kScene("The beach at Lyme Regis", "#cfe3ea", "#c9bfa0"),
    base: '<rect width="400" height="210" fill="#9a9784"/><path d="M0 40H400" stroke="#8a8774" stroke-width="3"/>' + bone + ammo + shell,
    cols: 8, rows: 5,
    finds: [
      { cells: [[1, 1], [2, 1], [3, 1]], label: "An ichthyosaur skeleton", text: "In 1811 a 12-year-old girl, Mary Anning, dug up a skeleton on the Dorset coast. It was an ichthyosaur, a marine reptile. It lived in the sea, so it is not a dinosaur." },
      { cells: [[6, 3], [6, 4]], label: "An ammonite", text: "An ammonite was a spiral-shelled sea animal. At Lyme Regis each rock layer has its own species, so a new layer means a new ammonite." },
      { cells: [[2, 3], [3, 3]], label: "A shell turned to stone", text: "A fossil can be a shell or a bone, turned to stone." }
    ],
    cap: "Brush away the mud"
  };
}

(function () {
  const dt = "his-deep";
  const e = baEarth([2, -48], -2.9, 50.7, "The Earth with Britain facing us");
  ixInsertBefore(dt, "You are on the coast of Dorset", zoomBeat({
    say: "Let us dive into the cliffs of Dorset. Tap the red zoom buttons to go from space down to a single fossil.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Britain is near the middle. Our fossil hunt is on the south coast of England.", svg: e.svg, xy: e.xy, pins: [{ lon: -2.9, lat: 50.7, go: "coast", label: "Dorset" }] },
      coast: {
        parent: "earth", title: "Dorset coast", say: "This is the Dorset coast in the south of England. The cliffs here hold about 185 million years of Earth's history. Tap Lyme Regis to see a cliff.",
        mapCfg: { region: "dorset", alt: "Map of the south coast of England from Devon to Dorset", land: "#e3e2b4",
          labels: [{ t: "English Channel", lon: -2.7, lat: 50.45, k: "sea" }],
          marks: [{ lon: -3.41, lat: 50.62, kind: "dot", t: "Exmouth", dx: 6, dy: -8, anchor: "start" }, { lon: -2.94, lat: 50.725, kind: "star", t: "Lyme Regis", dx: -8, dy: -10, anchor: "end" }, { lon: -1.95, lat: 50.65, kind: "dot", t: "Studland", dx: -8, dy: -8, anchor: "end" }] },
        pins: [{ lon: -2.94, lat: 50.725, go: "cliff", label: "Lyme Regis" },
          { lon: -3.41, lat: 50.62, label: "Exmouth", text: "The Jurassic Coast runs about 154 kilometres from Exmouth in Devon to Studland in Dorset. That is about 96 miles." },
          { lon: -1.95, lat: 50.65, label: "Studland", text: "Studland in Dorset is the other end of the Jurassic Coast. The coast became a World Heritage Site in 2001." }]
      },
      cliff: {
        parent: "coast", title: "A cliff at Lyme Regis", svg: dtCliffSVG, say: "A cliff is a book of rock layers. In layered rock the bottom layers are the oldest. At Lyme Regis 71 different rock layers have been identified.",
        pins: [{ x: 250, y: 140, label: "Oldest at the bottom", text: "In sedimentary rock, the bottom layers are the oldest and the top layers are the newest." },
          { x: 250, y: 90, label: "71 layers", text: "At Lyme Regis, 71 different rock layers have been identified. Each has its own species of ammonite." },
          { x: 150, y: 120, go: "fossil", label: "Look at a fossil" }]
      },
      fossil: {
        parent: "cliff", title: "An ammonite", svg: dtAmmoniteSVG, say: "Here is a fossil from one of those layers. It is an ammonite, a spiral-shelled sea animal.",
        pins: [{ x: 210, y: 70, label: "Spiral shell", text: "An ammonite was a spiral-shelled sea animal. A new layer means a new ammonite." },
          { x: 130, y: 110, label: "Turned to stone", text: "A fossil can be a shell or a bone, turned to stone. The cliffs are protected, so take photos, not hammers." }]
      }
    }
  }));
  ixInsertBefore(dt, "Layers of mud and sand cover the hard parts", ixSlide({
    say: "Slide through the story of one fossil, from the day the animal dies to the day someone finds it.",
    stops: [
      { label: "It dies", note: "When an animal dies, the soft parts decay soon after. But hard parts such as bones, shells and teeth can last.", svg: function () { return dtFossilSVG(0); } },
      { label: "It is buried", note: "Layers of mud and sand cover the hard parts.", svg: function () { return dtFossilSVG(1); } },
      { label: "It becomes rock", note: "The layers get heavier and squash together. Over a very long time they turn into rock. Minerals can replace the bone, so the bone is turned into stone.", svg: function () { return dtFossilSVG(2); } },
      { label: "It is found", note: "Later, rock wears away and the fossils are found.", svg: function () { return dtFossilSVG(3); } }
    ],
    hint: "Slide through the life of a fossil"
  }));
  ixInsertBefore(dt, "Earth's year. Put these in order", ixSlide({
    say: "Slide along Earth's year. See when each big event happens if all of Earth's history is squashed into twelve months.",
    stops: [
      { label: "Earth forms", note: "On 1 January the Earth forms, nearly 4.6 billion years ago.", svg: function () { return dtYearSVG(0); } },
      { label: "Complex life", note: "Complex life appeared about 550 million years ago. That is about 44 days before the end of the year, so around 17 November.", svg: function () { return dtYearSVG(1); } },
      { label: "Dinosaurs begin", note: "Non-bird dinosaurs began about 245 million years ago. At about 12.5 million years a day, that is about 20 days before the end of the year.", svg: function () { return dtYearSVG(2); } },
      { label: "Dinosaurs die out", note: "They died out 66 million years ago. 66 divided by 12.5 is about 5, so about five days before the end of the year.", svg: function () { return dtYearSVG(3); } },
      { label: "People", note: "Homo sapiens appeared about 300,000 years ago. We arrive in the last half hour or so of the last day.", svg: function () { return dtYearSVG(4); } }
    ],
    hint: "Slide along the year"
  }));
  ixInsertBefore(dt, "An ichthyosaur was a marine reptile", ixDig(dtDigCfg()));
  const lm = { region: "dorset", alt: "Map of the Jurassic Coast", land: "#e3e2b4", labels: [{ t: "English Channel", lon: -2.7, lat: 50.45, k: "sea" }] };
  ixInsertBefore(dt, "As you walk you pass through time", ixRoute({
    say: "Walk the Jurassic Coast. Slide from Exmouth in the west to Studland in the east and stop at each place.",
    map: lm, cap: "Walking the Jurassic Coast",
    route: [
      { t: "Exmouth", lon: -3.41, lat: 50.62, note: "The walk starts at Exmouth in Devon. The whole coast is about 154 kilometres, about 96 miles." },
      { t: "Lyme Regis", lon: -2.94, lat: 50.725, note: "At Lyme Regis, 71 different rock layers have been identified. Each has its own species of ammonite." },
      { t: "Golden Cap", lon: -2.84, lat: 50.72, note: "Golden Cap stands 191 metres high. It is the highest point on the south coast of Britain." },
      { t: "Studland", lon: -1.95, lat: 50.65, note: "The walk ends at Studland in Dorset. The rocks have changed from Triassic to Jurassic to Cretaceous." }
    ],
    marker: function (x, y) { return '<g transform="translate(' + x + "," + (y + 6) + ')">' + kFigure(0, 0, 0.42, { dir: 1, item: "none" }) + "</g>"; }
  }));
})();
