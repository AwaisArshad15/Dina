// Batch A part 2: Early humans (Lascaux zoom ladder, torch on the wall, Star Carr dig), Skara Brae roof build,
// Bronze and Iron Age Britain (Must Farm and Maiden Castle ladder, stilt house cut, fire slider, rampart build).

// ---------- Early humans ----------
function ehHorse(x, y, s, c) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + c + '" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M-28 0Q-30 -14 -14 -16Q4 -18 22 -14Q30 -22 34 -34L44 -30Q42 -20 40 -12Q34 -6 28 -6Q20 0 24 10L20 30M-14 2L-18 30M-24 2L-30 28M10 2L8 30"/>' +
    '<path d="M34 -34L30 -42L40 -38Z"/></g>';
}
function ehBull(x, y, s, c) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + c + '" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M-46 4Q-44 -22 -16 -26Q14 -34 36 -22Q50 -26 54 -16Q54 -4 46 0Q34 6 22 2Q10 10 14 32L10 44M-30 4L-34 44M-14 6L-12 40M30 4L34 40"/>' +
    '<path d="M54 -16L62 -28M54 -16L46 -30" fill="none"/></g>';
}
function ehDeer(x, y, s, c) {
  return '<g transform="translate(' + x + "," + y + ") scale(" + s + ')" fill="' + c + '" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M-24 0Q-24 -12 -8 -14Q8 -14 20 -10Q26 -22 32 -30L38 -28Q36 -18 34 -10Q28 -4 22 -2Q18 6 20 24L16 30M-12 2L-14 26M-20 2L-24 24M6 0L4 26"/>' +
    '<path d="M32 -30L28 -44L36 -38L40 -48M36 -34L48 -40L46 -48" fill="none"/></g>';
}

function ehHillSVG() {
  let s = kScene("Lascaux Hill, France", "#cfe3ea", "#bcd7a0");
  s += kSun(340, 36, 12, "#f6c944");
  s += '<path d="M0 120Q90 70 200 74T400 110V210H0Z" fill="#8fbf6a" stroke="' + BA_INK + '" stroke-width="2"/>';
  s += '<path d="M0 150Q130 128 260 140T400 140V210H0Z" fill="#a98a5a"/>';
  s += '<path d="M140 150Q170 134 210 150L240 210H110Z" fill="#3a2a1a" opacity=".85"/><path d="M130 186Q200 172 280 188" fill="none" stroke="#6d5535" stroke-width="2" stroke-dasharray="4 4"/>';
  s += kTree(310, 118, 0.9, "oak");
  s += '<g transform="translate(150,98) rotate(-70)"><rect x="-4" y="-6" width="52" height="10" rx="3" fill="#6b4a2f" stroke="' + BA_INK + '" stroke-width="1.6"/></g>';
  s += '<ellipse cx="170" cy="100" rx="10" ry="5" fill="#2a1f17" stroke="' + BA_INK + '" stroke-width="1.6"/>';
  s += '<text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:11px;fill:#fff">the cave lies inside the hill (not to scale)</text>';
  return s + kCap("The hill above the cave");
}

function ehWallSVG() {
  let s = kScene("The painted wall", "#4a3a2c", "#2a1f17");
  s += '<rect width="400" height="210" fill="#4a3a2c"/><path d="M0 40Q100 20 200 36T400 28M0 120Q120 104 240 124T400 110M0 180Q100 170 220 184T400 176" fill="none" stroke="#3a2c20" stroke-width="10" opacity=".7"/>';
  s += ehBull(190, 92, 1.25, "#241a14") + ehHorse(86, 118, 1.15, "#8e3a22") + ehHorse(310, 140, 1, "#c28a2a") + ehDeer(284, 62, 1, "#7a1f1a");
  return s + kCap("Animals on a cave wall");
}

function ehDarkBase() {
  let s = '<rect width="400" height="210" fill="#120d09"/>';
  s += '<path d="M0 44Q100 26 200 40T400 32M0 118Q120 104 240 124T400 112M0 184Q100 172 220 188T400 178" fill="none" stroke="#1d150f" stroke-width="12"/>';
  return s;
}

function ehLightCfg() {
  return {
    say: "You are inside Lascaux with a torch. Drag the torch across the wall to find the paintings in the dark. Find all four.",
    open: '<svg viewBox="0 0 400 210" role="img" aria-label="A dark cave wall that you light with a torch">',
    base: ehDarkBase(),
    finds: [
      { x: 90, y: 118, label: "A horse", text: "Close to 600 paintings cover the walls. Most show animals. Horses are the most common.", frag: ehHorse(90, 118, 1.3, "#c4552f") },
      { x: 200, y: 88, label: "A bull", text: "A bull is one of the animals the boys saw. Early humans used minerals to make paint: red, yellow, black, brown and violet from rocks and earth.", frag: ehBull(200, 88, 1.5, "#8a6a4a") },
      { x: 310, y: 62, label: "A deer", text: "Deer were painted too. There are also over a thousand engravings on the walls.", frag: ehDeer(310, 62, 1.25, "#d9a03a") },
      { x: 300, y: 150, label: "Another horse", text: "Horses are the most common animal on the walls. Nobody knows for certain why people painted them.", frag: ehHorse(300, 150, 1.1, "#d46a3a") }
    ],
    cap: "Lascaux by torchlight"
  };
}

function ehCarrDig() {
  const skull = '<g transform="translate(76,86)"><path d="M-30 6Q-34 -14 -14 -16Q10 -18 30 -4Q34 8 18 14Q-8 20 -30 6Z" fill="#e8dcc4" stroke="' + BA_INK + '" stroke-width="2"/><circle cx="-12" cy="-4" r="3.4" fill="#5b4a2f"/><circle cx="6" cy="-5" r="3.4" fill="#5b4a2f"/><path d="M-20 -14L-34 -34L-26 -28L-26 -42M10 -16L24 -36L16 -30L18 -44" fill="none" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/></g>';
  const stones = '<g transform="translate(320,80)"><circle r="9" fill="#e8a838" stroke="' + BA_INK + '" stroke-width="2"/><circle cx="-20" cy="14" r="7" fill="#a33a2a" stroke="' + BA_INK + '" stroke-width="2"/><circle cx="16" cy="18" r="7" fill="#d4b84a" stroke="' + BA_INK + '" stroke-width="2"/></g>';
  const pend = '<g transform="translate(200,150)"><path d="M-20 -10L20 -10L26 12L0 22L-26 12Z" fill="#6a6a72" stroke="' + BA_INK + '" stroke-width="2"/><path d="M-12 -4L12 4M-14 4L10 12M-6 -6L18 -2" stroke="#d8d8de" stroke-width="1.4"/></g>';
  return {
    say: "Now you are digging at Star Carr in Yorkshire, in the mud beside an old lake. Brush away the mud and find what the people left. Find all three.",
    open: kScene("The dig at Star Carr", "#dfe6d0", "#c9d6b0"),
    base: '<rect width="400" height="210" fill="#6b5a3e"/><path d="M0 30H400" stroke="#8aa56a" stroke-width="12"/>' + skull + stones + pend,
    cols: 8, rows: 5,
    finds: [
      { cells: [[1, 1], [2, 1]], label: "A deer skull-cap", text: "Archaeologists found red deer skull-caps. Each had two holes cut through the bone, so a leather band could be tied through them. Twenty-one were found in the digs of 1949 and 1950." },
      { cells: [[6, 1], [7, 1]], label: "Amber and minerals", text: "Other finds help us: amber, hematite and pyrite." },
      { cells: [[3, 3], [4, 3]], label: "An engraved pendant", text: "An engraved shale pendant is the oldest Mesolithic art in Britain." }
    ],
    cap: "Brush away the mud"
  };
}

(function () {
  const eh = "his-early";
  const e = baEarth([-1, -46], 1.17, 45.05, "The Earth with France facing us");
  ixInsertBefore(eh, "You are in France, in a cave called Lascaux", zoomBeat({
    say: "Let us travel to Lascaux. Tap the red zoom buttons to go from space to the painted wall.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. France is in the middle of the picture. Tap the red button to fly in.", svg: e.svg, xy: e.xy, pins: [{ lon: 1.17, lat: 45.05, go: "france", label: "France" }] },
      france: {
        parent: "earth", title: "France", say: "This is France. The cave of Lascaux is in the south-west, on a hill.",
        mapCfg: { region: "france", alt: "Map of France with Lascaux marked in the south-west", land: "#e3e2b4",
          labels: [{ t: "Atlantic Ocean", lon: -4, lat: 46, k: "sea" }, { t: "Mediterranean Sea", lon: 5.2, lat: 42.4, k: "sea", s: 9 }, { t: "France", lon: 2.5, lat: 47.2, k: "land" }],
          marks: [{ lon: 1.17, lat: 45.05, kind: "star", t: "Lascaux", dx: 12, dy: 4, anchor: "start" }] },
        pins: [{ lon: 1.17, lat: 45.05, go: "hill", label: "Lascaux" }]
      },
      hill: {
        parent: "france", title: "Lascaux Hill", svg: ehHillSVG, say: "In the late summer of 1940 a tree fell on Lascaux Hill. It left a small hole.",
        pins: [{ x: 170, y: 100, label: "The hole", text: "In the late summer of 1940 a tree fell on Lascaux Hill in France. It left a small hole." },
          { x: 200, y: 172, go: "wall", label: "Go inside" }]
      },
      wall: {
        parent: "hill", title: "The painted wall", svg: ehWallSVG, say: "On 12 September 1940 four boys went in. Deep inside they found animals painted on the walls.",
        pins: [{ x: 86, y: 118, label: "Horses", text: "Close to 600 paintings cover the walls. Most show animals. Horses are the most common." },
          { x: 190, y: 90, label: "Paint", text: "The artists used minerals to make paint. Red, yellow, black, brown and violet came from rocks and earth." }]
      }
    }
  }));
  ixInsertBefore(eh, "Back to the cave. Close to 600 paintings", ixLight(ehLightCfg()));
  ixInsertBefore(eh, "Archaeologists found red deer skull-caps", ixDig(ehCarrDig()));
})();

// ---------- Skara Brae roof ----------
(function () {
  const ink = BA_INK;
  ixInsertBefore("his-skara", "Idea: the roof was whalebone or thatch", ixBuild({
    say: "Build a Skara Brae house in order. Solid lines are facts. Dashed lines are ideas, because nobody knows what the roofs were made of.",
    open: kScene("A Skara Brae house, built up", "#cfe3ea", "#d8c9a4"),
    base: '<rect y="150" width="400" height="60" fill="#b69a6e"/><path d="M0 150H400" stroke="' + ink + '" stroke-width="2"/>',
    parts: [
      { label: "Stone walls (fact)", text: "The houses are made of stone, and so is the furniture. We can see it today.", frag: '<path d="M90 150V90H310V150" fill="#c7c1b0" stroke="' + ink + '" stroke-width="3"/><path d="M90 110H310M90 130H310M130 90V110M200 90V110M270 90V110M110 110V130M170 110V130M240 110V130M290 110V130" stroke="#8f8a78" stroke-width="2"/><rect x="180" y="116" width="40" height="34" fill="#3a2a1a"/>' },
      { label: "Roof frame (idea)", text: "The frame is an idea. Whalebone rafters have been suggested, but nobody knows.", frag: '<path d="M80 92L200 36L320 92" fill="none" stroke="#6b4a2f" stroke-width="5" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M140 66V92M260 66V92" stroke="#6b4a2f" stroke-width="3" stroke-dasharray="5 5"/>' },
      { label: "Roof cover (idea)", text: "Eel-grass thatch or stone are also suggested for the roof. Roof materials are unknown.", frag: '<path d="M76 94L200 32L324 94Z" fill="#c9b36a" fill-opacity=".55" stroke="#7a6a2a" stroke-width="3" stroke-dasharray="7 6"/><text class="svgt" x="200" y="68" text-anchor="middle" style="font-size:11px">an idea, not a fact</text>' }
    ],
    prompt: "Tap the steps in the order you would build them.",
    hint: "Not yet. What does a house need first?",
    cap: "A house, one step at a time"
  }));
})();

// ---------- Bronze and Iron Age Britain ----------
function biStiltsSVG(stage) {
  // stage 0 new village, 1 fire, 2 under the mud
  let s = kScene(["A new village on the river", "The fire", "Under the mud"][stage], stage === 1 ? "#6b4a3a" : "#cfe3ea", stage === 1 ? "#c8683a" : "#bcd7a0");
  s += '<rect y="128" width="400" height="82" fill="#6aa8cf"/><path d="M0 134Q60 128 120 134T240 134T400 132" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>';
  const house = function (x, w, burn, fall) {
    let o = '<g transform="translate(' + x + ',0)">';
    if (!fall) {
      o += [8, 24, 40, w - 40, w - 24, w - 8].map(function (px) { return '<path d="M' + px + ' 132V96" stroke="' + (burn ? "#2a1a10" : "#7a5a30") + '" stroke-width="4"/>'; }).join("");
      o += '<rect x="2" y="86" width="' + w + '" height="12" fill="' + (burn ? "#3a2418" : "#a0733a") + '" stroke="' + BA_INK + '" stroke-width="2"/>';
      o += '<path d="M-4 86L' + w / 2 + " 44L" + (w + 8) + ' 86Z" fill="' + (burn ? "#3a2418" : "#d4b87a") + '" stroke="' + BA_INK + '" stroke-width="2.4"/>';
    }
    if (burn) o += kFlame(w / 2, 70, 1.5) + kFlame(w / 4, 90, 1) + kFlame(w * 0.8, 88, 1.1);
    return o + "</g>";
  };
  if (stage === 0) {
    s += house(60, 90, false, false) + house(220, 80, false, false);
    s += [30, 50, 70, 200, 240, 330, 350, 370].map(function (x) { return '<path d="M' + x + ' 132V104L' + (x + 3) + ' 98L' + (x + 6) + ' 104V132Z" fill="#a0733a" stroke="' + BA_INK + '" stroke-width="1.4"/>'; }).join("");
    s += '<g transform="translate(180,128)">' + kFigure(0, 0, 0.5, { dir: 1, item: "basket" }) + "</g>";
    s += '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:11px;fill:#fff">new green wood, less than a year old</text>';
  } else if (stage === 1) {
    s += house(60, 90, true, false) + house(220, 80, true, false);
    s += kCloud(60, 24, 1, 0.5) + kCloud(300, 30, 1.2, 0.5);
    s += '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:11px;fill:#fff">a sudden fire. No human deaths were found.</text>';
  } else {
    s += '<rect y="150" width="400" height="60" fill="#7a6a4a"/><path d="M0 150Q100 142 200 150T400 148" fill="none" stroke="#5b4a2f" stroke-width="3"/>';
    s += [70, 100, 130, 240, 270, 300].map(function (x, i) { return '<path d="M' + x + " 176V" + (150 - (i % 3) * 8) + '" stroke="#2a1a10" stroke-width="5" stroke-linecap="round"/>'; }).join("");
    s += '<g transform="translate(170,186)"><path d="M-14 4Q-14 -10 0 -12Q14 -10 14 4Z" fill="#b5653a" stroke="' + BA_INK + '" stroke-width="2"/></g>';
    s += '<text class="svgt" x="200" y="112" text-anchor="middle" style="font-size:12px">charred wood and pots, kept by mud and water</text>';
  }
  return s + kCap(["1 A new village", "2 The fire", "3 Under the mud"][stage]);
}

function biMustFarmSVG() {
  let s = kScene("Must Farm", "#cfe3ea", "#bcd7a0");
  s += '<rect y="132" width="400" height="78" fill="#6aa8cf"/><path d="M0 138Q60 132 120 138T240 138T400 136" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>';
  [[20, 100], [150, 120], [290, 100]].forEach(function (p, i) {
    const x = p[0], w = p[1];
    s += [8, 26, 44, w - 44, w - 26, w - 8].map(function (px) { return '<path d="M' + (x + px) + ' 138V100" stroke="#7a5a30" stroke-width="4"/>'; }).join("");
    s += '<rect x="' + (x + 2) + '" y="88" width="' + w + '" height="12" fill="#a0733a" stroke="' + BA_INK + '" stroke-width="2"/>';
    s += '<path d="M' + (x - 4) + " 88L" + (x + w / 2) + " " + (i === 1 ? 36 : 48) + "L" + (x + w + 8) + ' 88Z" fill="#d4b87a" stroke="' + BA_INK + '" stroke-width="2.4"/>';
  });
  s += [14, 30, 46, 62, 78, 94, 110, 126, 142, 158, 174].map(function (x) { return '<path d="M' + x + ' 148V122L' + (x + 3) + ' 116L' + (x + 6) + ' 122V148Z" fill="#a0733a" stroke="' + BA_INK + '" stroke-width="1.2"/>'; }).join("");
  s += '<text class="svgt" x="330" y="190" text-anchor="middle" style="font-size:11px;fill:#fff">river</text>';
  return s + kCap("Stilt houses over a slow river");
}

function biMaidenSVG() {
  let s = kScene("Maiden Castle", "#cfe3ea", "#bcd7a0");
  s += '<path d="M0 150Q100 100 200 96T400 140V210H0Z" fill="#8fbf6a" stroke="' + BA_INK + '" stroke-width="2"/>';
  s += '<ellipse cx="200" cy="130" rx="170" ry="42" fill="#7fb05f" stroke="' + BA_INK + '" stroke-width="3"/><ellipse cx="200" cy="128" rx="140" ry="32" fill="#8fbf6a" stroke="' + BA_INK + '" stroke-width="2.6"/><ellipse cx="200" cy="126" rx="108" ry="22" fill="#a9cf80" stroke="' + BA_INK + '" stroke-width="2"/>';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
    const x = 120 + c * 22 + (r % 2) * 8, y = 114 + r * 8;
    s += '<path d="M' + (x - 6) + " " + y + "L" + x + " " + (y - 8) + "L" + (x + 6) + " " + y + 'Z" fill="#d4b87a" stroke="' + BA_INK + '" stroke-width="1"/><rect x="' + (x - 5) + '" y="' + y + '" width="10" height="5" fill="#a0733a"/>';
  }
  return s + kCap("A hillfort from above");
}

function biStiltCut() {
  const ink = BA_INK;
  return {
    open: kScene("A Must Farm roundhouse", "#cfe3ea", "#bcd7a0"),
    base: '<rect y="134" width="400" height="76" fill="#6aa8cf"/><path d="M0 140Q60 134 120 140T240 140T400 138" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><rect y="180" width="400" height="30" fill="#7a6a4a"/><text class="svgt" x="60" y="200" style="font-size:11px;fill:#fff">riverbed</text>',
    layers: [
      { label: "Fence of posts", text: "A fence of sharpened posts, about two metres high, went round the village.", frag: [20, 44, 68, 92, 316, 340, 364].map(function (x) { return '<path d="M' + x + ' 150V100L' + (x + 4) + ' 92L' + (x + 8) + ' 100V150Z" fill="#a0733a" stroke="' + ink + '" stroke-width="1.6"/>'; }).join("") },
      { label: "The roundhouse", text: "A large round wooden house stands on stilts above the river. The largest roundhouse had almost 50 square metres of floor space.", frag: '<rect x="130" y="84" width="140" height="16" fill="#a0733a" stroke="' + ink + '" stroke-width="2.4"/><path d="M122 84L200 28L278 84Z" fill="#d4b87a" stroke="' + ink + '" stroke-width="2.6"/><rect x="186" y="62" width="28" height="22" fill="#3a2a1a"/>' },
      { label: "Stilts", text: "The village stood about two metres above the riverbed, on stilts.", frag: [140, 160, 180, 220, 240, 260].map(function (x) { return '<path d="M' + x + ' 100V176" stroke="#7a5a30" stroke-width="6" stroke-linecap="round"/>'; }).join("") + '<path d="M300 100V176" stroke="' + ink + '" stroke-width="2"/><path d="M294 106l6 -8 6 8M294 170l6 8 6 -8" fill="none" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="330" y="144" text-anchor="middle" style="font-size:11px">about 2 m</text>' }
    ],
    cap: "A roundhouse on stilts"
  };
}

function biRampartCfg() {
  const ink = BA_INK;
  return {
    say: "Build the defences of Maiden Castle in order. Tap the steps from first to last.",
    open: kScene("A hillfort rampart", "#cfe3ea", "#bcd7a0"),
    base: '<path d="M0 150Q200 140 400 150V210H0Z" fill="#8fbf6a" stroke="' + ink + '" stroke-width="2"/>',
    parts: [
      { label: "Heap the rampart", text: "The inner rampart was about 2 kilometres long.", frag: '<path d="M60 150Q130 96 200 90T340 150Z" fill="#a98a5a" stroke="' + ink + '" stroke-width="3"/>' },
      { label: "Raise a palisade", text: "The rampart was topped by a palisade that needed hundreds of oak trees.", frag: [150, 164, 178, 192, 206, 220, 234, 248].map(function (x) { return '<path d="M' + x + ' 96V60L' + (x + 4) + ' 52L' + (x + 8) + ' 60V96Z" fill="#a0733a" stroke="' + ink + '" stroke-width="1.6"/>'; }).join("") },
      { label: "Stack sling pebbles", text: "Defenders stacked sling pebbles. They could fly 100 metres.", frag: [[290, 144], [304, 144], [297, 134], [318, 144], [311, 134], [304, 124]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#bdb8a6" stroke="' + ink + '" stroke-width="1.6"/>'; }).join("") }
    ],
    prompt: "Tap the steps in the order you would do them.",
    hint: "Not yet. What must stand first?",
    cap: "Defending Maiden Castle"
  };
}

(function () {
  const bi = "his-bronze-iron";
  const e = baEarth([1.5, -50], -1.5, 53, "The Earth with Britain facing us");
  ixInsertBefore(bi, "You are in the Fens of eastern England", zoomBeat({
    say: "Let us explore Bronze and Iron Age Britain. Tap the red zoom buttons. There are two places to visit.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Britain is an island in the north-west of Europe.", svg: e.svg, xy: e.xy, pins: [{ lon: -1.5, lat: 53, go: "britain", label: "Britain" }] },
      britain: {
        parent: "earth", title: "Britain", say: "Two famous places from this time are marked. Must Farm is in the Fens of eastern England. Maiden Castle is in Dorset in the south.",
        mapCfg: { region: "britain", alt: "Map of Britain with Must Farm and Maiden Castle marked", bbox: [-6.5, 49.8, 2.2, 54.6], land: "#e3e2b4",
          labels: [{ t: "North Sea", lon: 1.1, lat: 53.6, k: "sea" }, { t: "English Channel", lon: -4.6, lat: 50.0, k: "sea" }, { t: "The Fens (approximate)", lon: 0.1, lat: 52.9, k: "land", s: 9 }],
          marks: [{ lon: -0.09, lat: 52.56, kind: "dot", t: "Must Farm", dx: 10, dy: 12, anchor: "start" }, { lon: -2.47, lat: 50.69, kind: "dot", t: "Maiden Castle", dx: 10, dy: 12, anchor: "start" }] },
        pins: [{ lon: -0.09, lat: 52.56, go: "mustfarm", label: "Must Farm" }, { lon: -2.47, lat: 50.69, go: "maiden", label: "Maiden Castle" }]
      },
      mustfarm: {
        parent: "britain", title: "Must Farm", svg: biMustFarmSVG, say: "About 2,850 years ago a village of round wooden houses stood on stilts above a slow river.",
        pins: [{ x: 110, y: 70, label: "Stilt houses", text: "A large round wooden house stands on stilts above a slow river. The village stood about two metres above the riverbed." },
          { x: 60, y: 120, label: "The fence", text: "A fence of sharpened posts, about two metres high, went round the village." }]
      },
      maiden: {
        parent: "britain", title: "Maiden Castle", svg: biMaidenSVG, say: "Maiden Castle is a hillfort. It is one of Europe's largest Iron Age hillforts.",
        pins: [{ x: 200, y: 116, label: "Roundhouses", text: "At the peak of Maiden Castle there were over 100 roundhouses in rows, along tracks wide enough for carts." },
          { x: 70, y: 130, label: "Ramparts", text: "The inner rampart was about 2 kilometres long, topped by a palisade that needed hundreds of oak trees." }]
      }
    }
  }));
  const c = biStiltCut();
  ixInsertBefore(bi, "The village stood about two metres above", ixCut({ say: "Take a Must Farm house apart. Peel off every layer to see how it stood above the river.", open: c.open, base: c.base, layers: c.layers, cap: c.cap }));
  ixInsertBefore(bi, "The fire charred the wood", ixSlide({
    say: "Slide through the story of Must Farm. See why a wooden village lasted almost 3,000 years.",
    stops: [
      { label: "A new village", note: "The wood was still green. The village was less than a year old when it burned.", svg: function () { return biStiltsSVG(0); } },
      { label: "The fire", note: "The fire charred the wood. Charcoal does not rot easily. No human deaths were found, so people probably escaped.", svg: function () { return biStiltsSVG(1); } },
      { label: "Under the mud", note: "The houses fell into the river. Water and mud kept the air out. So many things were nearly untouched.", svg: function () { return biStiltsSVG(2); } }
    ],
    hint: "Slide through the story"
  }));
  ixInsertBefore(bi, "Defence mattered. The inner rampart", ixBuild(biRampartCfg()));
})();
