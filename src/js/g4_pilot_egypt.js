// Pilot: Egypt level 1 as a zoom ladder. Earth > Egypt > Giza plateau > workers' town > a home.
// Facts used come from sources already in the Egypt stop: WHE-GIZA, HARVARD-LEHNER, CBS-PYRAMID, CBC-PYRAMID.

function egEarthProj() { return d3geo.geoOrthographic().translate([200, 108]).scale(92).clipAngle(90).rotate([-31, -24]); }

function egEarthSVG() {
  const proj = egEarthProj();
  const path = d3geo.geoPath(proj);
  const p = proj([31.13, 29.98]);
  let s = '<svg viewBox="0 0 400 210" role="img" aria-label="The Earth seen from space with Africa facing us"><defs>' +
    '<radialGradient id="egg" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4f9bd0"/><stop offset="1" stop-color="#1f5d8c"/></radialGradient></defs>' +
    '<rect width="400" height="210" rx="8" fill="#0b1d33"/>';
  for (let i = 0; i < 40; i++) s += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 61 + i * i) % 210) + '" r="' + (0.6 + (i % 3) * 0.4) + '" fill="#fff" opacity=".7"/>';
  s += '<circle cx="200" cy="108" r="92" fill="url(#egg)"/>';
  s += '<path d="' + path(WORLD_LAND) + '" fill="#cfe0a4" stroke="#1d2b3a" stroke-width=".8"/>';
  s += '<text class="svgt" x="62" y="196" style="font-size:13px;fill:#fff">Earth</text>';
  return s + kCap("Planet Earth");
}

function egGizaSVG() {
  let s = kScene("The Giza plateau", "#f4d9a0", "#f7ecc8");
  s += kSun(340, 50, 14, "#f6c944");
  s += '<path d="M0 124Q90 110 200 118T400 112V210H0Z" fill="#e8c883" stroke="#1d2b3a" stroke-width="1.6"/>';
  s += '<path d="M0 176Q120 158 250 172T400 168V210H0Z" fill="#d9b66c"/>';
  s += '<path d="M0 190Q60 184 120 190V210H0Z" fill="#8fbf6a"/><path d="M0 198Q90 190 170 200V210H0Z" fill="#7fb05f"/>';
  s += '<text class="svgt" x="16" y="206" style="font-size:12px;fill:#1d4a1d">Green Nile land</text>';
  // three pyramids, big one in the middle, small queen pyramids
  function pyr(x, y, w, h, c1, c2) {
    return '<path d="M' + (x - w / 2) + " " + y + "L" + x + " " + (y - h) + "L" + (x + w / 2) + " " + y + 'Z" fill="' + c1 + '" stroke="#1d2b3a" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M' + x + " " + (y - h) + "L" + (x + w / 2) + " " + y + "L" + (x + w * 0.1) + " " + y + 'Z" fill="' + c2 + '"/>';
  }
  s += pyr(110, 130, 72, 56, "#e6bf6a", "#caa04c");
  s += pyr(240, 134, 120, 92, "#ecc874", "#cfa650");
  s += pyr(330, 130, 62, 48, "#e6bf6a", "#caa04c");
  s += '<g transform="translate(274,176)">' + kFigure(0, 0, 0.5, { dir: 1, item: "none" }) + "</g>";
  s += '<text class="svgt" x="282" y="150" style="font-size:12px">person</text>';
  s += '<path d="M300 190h60" stroke="#1d2b3a" stroke-width="2"/><path d="M300 186v8M360 186v8" stroke="#1d2b3a" stroke-width="2"/><text class="svgt" x="330" y="204" text-anchor="middle" style="font-size:11px">about 200 m</text>';
  return s + kCap("Giza plateau");
}

function egTownSVG() {
  let s = kScene("The workers' town", "#f6e3b4", "#f3d79a");
  s += '<rect y="120" width="400" height="90" fill="#e6c88a"/><path d="M0 150Q200 138 400 150V210H0Z" fill="#d6b575"/>';
  function house(x, y, w, h, k) {
    return '<rect x="' + x + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="#d9bb8a" stroke="#1d2b3a" stroke-width="2"/>' +
      '<rect x="' + (x + w * 0.4) + '" y="' + (y - h * 0.55) + '" width="' + w * 0.2 + '" height="' + h * 0.55 + '" fill="#3a2a1a"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y - h - 4) + '" width="' + (w + 6) + '" height="5" fill="#c8a56d" stroke="#1d2b3a" stroke-width="1.5"/>';
  }
  s += house(24, 124, 62, 48, 0) + house(102, 124, 54, 40, 1) + house(172, 124, 66, 52, 2) + house(256, 124, 54, 42, 3) + house(326, 124, 58, 46, 4);
  s += '<path d="M60 210L120 150H280L340 210Z" fill="#e9d09a" stroke="#1d2b3a" stroke-width="1.6"/>';
  s += '<g transform="translate(190,196)">' + kFigure(0, 0, 0.8, { dir: 1, item: "basket" }) + "</g>";
  s += '<g transform="translate(250,184)">' + kFigure(0, 0, 0.62, { dir: -1, item: "jar" }) + "</g>";
  s += '<path d="M335 90V44" stroke="#1d2b3a" stroke-width="2"/><path d="M335 40l16 28H319Z" fill="#e6bf6a" stroke="#1d2b3a" stroke-width="1.5"/><text class="svgt" x="335" y="32" text-anchor="middle" style="font-size:11px">pyramid</text>';
  return s + kCap("Street in the workers' town");
}

function egHomeSVG() {
  let s = kScene("Inside a home", "#3a2a1a", "#5a432a");
  s += '<rect x="30" y="52" width="340" height="140" fill="#c9a874" stroke="#1d2b3a" stroke-width="3"/>';
  s += '<rect x="30" y="148" width="340" height="44" fill="#a98a5a"/>';
  // oven
  s += '<path d="M60 192V150Q60 122 92 122Q124 122 124 150V192Z" fill="#8a5a3a" stroke="#1d2b3a" stroke-width="2"/><g class="kflame"><path d="M92 190C84 182 86 170 92 160C95 168 100 174 98 184Z" fill="#e8662a"/></g>';
  // loaves
  [[142, 146], [160, 150], [178, 146]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="10" ry="6" fill="#d7a15a" stroke="#1d2b3a" stroke-width="1.5"/>'; });
  // jars
  [[232, 190], [262, 190], [292, 190], [322, 190]].forEach(function (p, i) { s += '<path d="M' + (p[0] - 12) + " " + p[1] + "Q" + (p[0] - 18) + " " + (p[1] - 26) + " " + (p[0] - 6) + " " + (p[1] - 36) + "H" + (p[0] + 6) + "Q" + (p[0] + 18) + " " + (p[1] - 26) + " " + (p[0] + 12) + " " + p[1] + 'Z" fill="' + (i < 2 ? "#b5653a" : "#a85a30") + '" stroke="#1d2b3a" stroke-width="1.8"/>'; });
  s += '<g transform="translate(205,190)">' + kFigure(0, 0, 0.7, { dir: 1, item: "basket" }) + "</g>";
  s += '<path d="M30 52L200 20L370 52" fill="none" stroke="#1d2b3a" stroke-width="3"/>';
  s += '<text class="svgt" x="200" y="204" text-anchor="middle" style="font-size:11px;fill:#fbe9c0">An artist\'s idea, not a photograph</text>';
  return s + kCap("Inside a worker's home");
}

function egZoomBeat() {
  return zoomBeat({
    say: "Let us fly in. Tap a round zoom button to dive into the picture. Start from space and zoom all the way down into a home at Giza.",
    start: "earth",
    scenes: {
      earth: {
        title: "Earth", say: "This is our planet from space. Egypt is in the north-east corner of Africa. Tap the red zoom button.",
        svg: egEarthSVG, pins: [{ lon: 31.13, lat: 29.98, go: "egypt", label: "Egypt" }], xy: function (lo, la) { return egEarthProj()([lo, la]); }
      },
      egypt: {
        parent: "earth", title: "Egypt", say: "Egypt is mostly desert. A green ribbon of land follows the River Nile north to the sea. Giza is beside the river, near the top.",
        mapCfg: { region: "egypt", alt: "Map of Egypt with the Nile and a green ribbon of farmland", bbox: [26.5, 23.2, 36.6, 32.6], fertile: ["Nile"], fertileW: 10, land: "#f0dca4",
          labels: [{ t: "Mediterranean Sea", lon: 28, lat: 31.9, k: "sea" }, { t: "Red Sea", lon: 35.2, lat: 26.2, k: "sea", s: 10 }, { t: "Red Land: desert", lon: 28.6, lat: 26.5, k: "land" }],
          marks: [{ lon: 31.13, lat: 29.98, kind: "pyr", t: "Giza" }] },
        pins: [{ lon: 31.13, lat: 29.98, go: "giza", label: "Giza" }]
      },
      giza: {
        parent: "egypt", title: "Giza", svg: egGizaSVG, say: "Giza is a desert plateau. The Great Pyramid was built about 4,500 years ago as the tomb of Pharaoh Khufu. Find the workers' town.",
        pins: [{ x: 240, y: 90, label: "Great Pyramid", text: "The Great Pyramid was built about 2560 BCE as the tomb of Pharaoh Khufu." },
          { x: 100, y: 164, go: "town", label: "Workers' town" }]
      },
      town: {
        parent: "giza", title: "Workers' town", svg: egTownSVG, say: "Archaeologist Mark Lehner found the town where the builders lived. Look around, then step inside a home.",
        pins: [{ x: 190, y: 140, label: "The people", text: "The builders were fed. Archaeologists think about 10,000 workers were supplied with meat from farms." },
          { x: 70, y: 100, go: "home", label: "A home" }]
      },
      home: {
        parent: "town", title: "A home", svg: egHomeSVG, say: "Bread and beer were everyday food for the workers. Their tombs held jars for bread and beer, and no gold.",
        pins: [{ x: 142, y: 130, label: "Bread", text: "Workers' tombs near the pyramids held jars for bread and beer." },
          { x: 292, y: 140, label: "Beer jars", text: "The workers were buried with jars of beer and bread. There was no gold, so they were paid workers who were looked after, not slaves." }]
      }
    }
  });
}

(function () {
  const t = TOPICS.filter(function (x) { return x.id === "his-egypt"; })[0];
  const lv = t.levels[0].lesson;
  lv.splice(1, 0, egZoomBeat());
})();

// ---- Level 2: one village through the three seasons, with a slider ----
function egVillageSVG(stage) {
  // stage 0 Akhet (flood), 1 Peret (growing), 2 Shemu (harvest)
  const cap = ["Akhet: the flood", "Peret: the crops grow", "Shemu: the harvest"][stage];
  let s = kScene(cap, stage === 0 ? "#cfe6ee" : "#f1e2b5", stage === 0 ? "#e9f1ee" : "#f7ecc8");
  s += '<rect y="110" width="400" height="100" fill="' + (stage === 0 ? "#6aa8cf" : "#4a3a2c") + '"/>';
  if (stage === 0) {
    s += '<path d="M0 118Q50 112 100 118T200 118T300 118T400 118" fill="none" stroke="#fff" stroke-width="2" opacity=".6" class="kshim"/>';
    s += '<path d="M150 112Q200 92 250 112V120H150Z" fill="#c9a874" stroke="#1d2b3a" stroke-width="2"/>';
  } else {
    s += '<rect y="110" width="400" height="14" fill="#2f241b"/>';
  }
  // village on higher ground
  [[170, 0], [214, 1], [258, 2]].forEach(function (h) {
    s += '<rect x="' + h[0] + '" y="86" width="34" height="26" fill="#d9bb8a" stroke="#1d2b3a" stroke-width="2"/><rect x="' + (h[0] - 2) + '" y="82" width="38" height="5" fill="#c8a56d" stroke="#1d2b3a" stroke-width="1.4"/><rect x="' + (h[0] + 13) + '" y="97" width="8" height="15" fill="#3a2a1a"/>';
  });
  if (stage === 0) {
    s += kBoat(80, 124, 0.8, 1);
    s += '<text class="svgt" x="70" y="170" style="font-size:12px;fill:#fff">Fields under water</text>';
  }
  if (stage >= 1) {
    const h = stage === 1 ? 10 : 22, col = stage === 1 ? "#5aa83e" : "#d8b23a";
    for (let x = 14; x < 390; x += 13) if (x < 160 || x > 300) s += '<path d="M' + x + " 150V" + (150 - h) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
    for (let x = 20; x < 390; x += 13) if (x < 160 || x > 300) s += '<path d="M' + x + " 178V" + (178 - h) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
  }
  if (stage === 1) s += '<g transform="translate(60,166)">' + kFigure(0, 0, 0.6, { dir: 1, item: "basket" }) + "</g>";
  if (stage === 2) { s += '<g transform="translate(60,170)">' + kFigure(0, 0, 0.6, { dir: 1, item: "basket" }) + "</g>" + '<g transform="translate(330,172)">' + kFigure(0, 0, 0.6, { dir: -1, item: "basket" }) + "</g>"; }
  return s + kCap(cap);
}

(function () {
  const t = TOPICS.filter(function (x) { return x.id === "his-egypt"; })[0];
  const lv = t.levels[1].lesson;
  let k = -1;
  lv.forEach(function (b, i) { if (k < 0 && b.say && b.say.indexOf("The first season was Akhet") === 0) k = i; });
  if (k < 0) throw new Error("egypt L2: Akhet beat not found");
  lv.splice(k, 0, ixSlide({
    say: "Here is one Egyptian village. Drag the slider through the year and watch what happens to the land around it. Visit all three seasons.",
    stops: [
      { label: "Akhet", note: "Akhet was the season of the flood, also called the inundation. The fields were under water, so the farmers waited.", svg: function () { return egVillageSVG(0); } },
      { label: "Peret", note: "Peret was the season of growth, sometimes called emergence. The water went down, the farmers planted seeds, and the crops grew.", svg: function () { return egVillageSVG(1); } },
      { label: "Shemu", note: "Shemu was the harvest season. The crops were ripe and the farmers gathered them in.", svg: function () { return egVillageSVG(2); } }
    ]
  }));
})();

// ---- Level 6: build the journey of a pyramid block in order ----
(function () {
  const ink = "#1d2b3a";
  function blk(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#e6cf94" stroke="' + ink + '" stroke-width="1.8"/>'; }
  ixInsertBefore("his-egypt", "So remember the journey.", ixBuild({
    say: "Put the journey of one pyramid block in order. Tap the steps in the order they happened. Each right step adds to the picture.",
    prompt: "Which step comes first? Tap it.",
    hint: "Not yet. Think about where a block starts its journey.",
    open: kScene("The journey of a block", "#f6e8c2", "#f3dba0"),
    base: '<rect y="150" width="400" height="60" fill="#e6c88a"/><path d="M0 168Q100 156 200 166T400 162V210H0Z" fill="#5fb3e6" opacity=".85"/>',
    parts: [
      { label: "Cut the stone", text: "First the stone was cut from the quarry.", frag: blk(18, 124, 30, 24) + blk(50, 124, 30, 24) + blk(34, 100, 30, 24) },
      { label: "Sail it down the Nile", text: "Then the blocks were sailed along the Nile on boats.", frag: kBoat(120, 168, 0.9, 1) + blk(106, 150, 24, 14) },
      { label: "Drag it on a sledge", text: "At Giza the blocks were dragged over sand on sledges.", frag: '<path d="M190 152H236" stroke="#6b4a2f" stroke-width="5" stroke-linecap="round"/>' + blk(196, 132, 34, 20) + '<path d="M236 142Q252 144 260 150" fill="none" stroke="#8a6a3a" stroke-width="2.4"/>' },
      { label: "Haul it up", text: "Then the blocks were hauled up, to build the pyramid higher and higher.", frag: '<path d="M280 150L350 66L350 150Z" fill="#d9bb7a" stroke="' + ink + '" stroke-width="2"/><path d="M292 150L296 138H306L310 126H320L324 114H334L338 102H348" fill="none" stroke="' + ink + '" stroke-width="1.6"/>' },
      { label: "Cover the outside", text: "Last, the outside was covered with fine limestone.", frag: '<path d="M270 150L350 52L380 150Z" fill="#f4e6b8" stroke="' + ink + '" stroke-width="2.4"/><path d="M350 52L380 150L356 150Z" fill="#e0c880"/>' }
    ],
    cap: "From quarry to pyramid"
  }));
})();
