// Batch B: the river civilisations. Sumer, the Indus Valley, Shang China and Egypt's Valley of the Kings.
// Every fact below comes from the sources already listed in each stop. Reconstructions are labelled as ideas.

const BB_INK = "#1d2b3a";

function bbBricks(x, y, w, h, fill) {
  let o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + BB_INK + '" stroke-width="2"/>';
  for (let r = 0; r < Math.floor(h / 8); r++) {
    o += '<path d="M' + x + " " + (y + 8 + r * 8) + "H" + (x + w) + '" stroke="' + BB_INK + '" stroke-width=".7" opacity=".45"/>';
    for (let c = (r % 2) * 9; c < w; c += 18) o += '<path d="M' + (x + c) + " " + (y + r * 8) + "v8" + '" stroke="' + BB_INK + '" stroke-width=".7" opacity=".45"/>';
  }
  return o;
}

// ---------- SUMER ----------
function suUrSVG() {
  let s = kScene("The city of Ur", "#f7e6b8", "#e6cf94");
  s += kSun(350, 38, 14, "#f6c944");
  s += '<rect y="108" width="400" height="14" fill="#6aa8cf"/><path d="M0 114Q60 108 120 114T240 114T400 112" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>';
  s += '<rect y="122" width="400" height="88" fill="#d9bf86"/>';
  s += '<rect x="8" y="150" width="104" height="50" rx="4" fill="#9ccb6a" stroke="' + BB_INK + '" stroke-width="2"/><rect x="288" y="150" width="104" height="50" rx="4" fill="#9ccb6a" stroke="' + BB_INK + '" stroke-width="2"/>';
  for (let i = 0; i < 9; i++) s += '<path d="M' + (18 + i * 11) + " 196V160M" + (298 + i * 11) + ' 196V160" stroke="#d9c35a" stroke-width="3"/>';
  s += '<path d="M60 122V150M340 122V150" stroke="#6aa8cf" stroke-width="7"/><path d="M60 150V196M340 150V196" stroke="#6aa8cf" stroke-width="3" opacity=".6"/>';
  s += '<rect x="128" y="104" width="144" height="86" rx="8" fill="#c9a56a" stroke="' + BB_INK + '" stroke-width="2.6"/>';
  s += '<rect x="160" y="150" width="80" height="30" fill="#b88a50" stroke="' + BB_INK + '" stroke-width="2"/><rect x="172" y="132" width="56" height="18" fill="#b88a50" stroke="' + BB_INK + '" stroke-width="2"/><rect x="184" y="116" width="32" height="16" fill="#b88a50" stroke="' + BB_INK + '" stroke-width="2"/>';
  [[138, 156], [138, 172], [248, 156], [248, 172], [250, 124]].forEach(function (p) { s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="14" height="12" fill="#e8cf9a" stroke="' + BB_INK + '" stroke-width="1.4"/>'; });
  s += '<text class="svgt" x="60" y="104" text-anchor="middle" style="font-size:11px">river</text><text class="svgt" x="60" y="144" text-anchor="middle" style="font-size:11px">canal</text><text class="svgt" x="340" y="146" text-anchor="middle" style="font-size:11px">barley fields</text><text class="svgt" x="200" y="200" text-anchor="middle" style="font-size:11px">city wall</text>';
  return s + kCap("The city of Ur");
}

function suTiers(fill, stroke, dash, bricks) {
  const tiers = [[96, 138, 208, 38], [124, 104, 152, 34], [152, 76, 96, 28]];
  return tiers.map(function (t) {
    if (bricks) return bbBricks(t[0], t[1], t[2], t[3], fill);
    return '<rect x="' + t[0] + '" y="' + t[1] + '" width="' + t[2] + '" height="' + t[3] + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.4"' + (dash ? ' stroke-dasharray="6 4"' : "") + "/>";
  }).join("");
}

function suZigSVG() {
  let s = kScene("The Ziggurat of Ur", "#f2a45a", "#f7dc9c");
  s += kSun(70, 150, 22, "#f6c944");
  s += '<rect y="176" width="400" height="34" fill="#d9bf86"/>';
  s += suTiers("#b88a50", BB_INK, false, true);
  s += '<path d="M190 176V138H210V176M186 176L214 176" fill="#7a5a30" stroke="' + BB_INK + '" stroke-width="2"/><path d="M178 138L222 138M164 104L236 104" stroke="' + BB_INK + '" stroke-width="3"/>';
  s += '<rect x="170" y="52" width="60" height="24" fill="none" stroke="' + BB_INK + '" stroke-width="2.4" stroke-dasharray="6 4"/><text class="svgt" x="200" y="46" text-anchor="middle" style="font-size:11px">top: an idea, it did not survive</text>';
  return s + kCap("The Ziggurat of Ur");
}

function suZigCutCfg() {
  return {
    say: "Take the Ziggurat of Ur apart. Peel off every layer and see what it was made of.",
    open: kScene("Inside the ziggurat", "#f7e6b8", "#e6cf94"),
    base: '<rect y="176" width="400" height="34" fill="#d9bf86"/>' + suTiers("none", "#8a7550", true, false),
    layers: [
      { label: "Mud brick inside", text: "The inside was mud brick.", frag: suTiers("#d8bf8a", BB_INK, false, false) },
      { label: "Baked brick outside", text: "The outside was covered with baked brick, joined with bitumen, a natural tar.", frag: suTiers("#b5603a", BB_INK, false, true) + '<text class="svgt" x="200" y="190" text-anchor="middle" style="font-size:11px">joined with bitumen, a natural tar</text>' },
      { label: "The top: an idea", text: "The top had not survived. The archaeologist Leonard Woolley used ancient descriptions and pictures to work out how it looked. So this part is an idea.", frag: '<rect x="170" y="52" width="60" height="24" fill="#fbfbf4" stroke="' + BB_INK + '" stroke-width="2.4" stroke-dasharray="6 4"/><text class="svgt" x="200" y="68" text-anchor="middle" style="font-size:10px">temple?</text>' }
    ],
    cap: "Inside the ziggurat"
  };
}

function suCanalSVG(up) {
  let s = kScene(up ? "The gate is up" : "The gate is down", "#f7e6b8", "#e6cf94");
  s += '<rect y="52" width="400" height="22" fill="#6aa8cf"/><text class="svgt" x="40" y="68" style="font-size:11px;fill:#fff">river</text>';
  s += '<rect x="176" y="74" width="48" height="56" fill="#6aa8cf"/>';
  s += '<rect x="170" y="128" width="60" height="10" fill="#7a5a30" stroke="' + BB_INK + '" stroke-width="2"/>';
  s += up ? '<rect x="176" y="112" width="48" height="8" fill="#a0733a" stroke="' + BB_INK + '" stroke-width="2"/><path d="M176 130H224V190H176Z" fill="#6aa8cf"/>' : '<rect x="176" y="120" width="48" height="10" fill="#a0733a" stroke="' + BB_INK + '" stroke-width="2"/>';
  s += '<rect x="20" y="138" width="360" height="62" rx="4" fill="' + (up ? "#9ccb6a" : "#d9bf86") + '" stroke="' + BB_INK + '" stroke-width="2"/>';
  if (up) s += '<path d="M200 134V160M200 160H60M200 160H340" stroke="#6aa8cf" stroke-width="5" opacity=".9"/>';
  for (let i = 0; i < 14; i++) s += '<path d="M' + (34 + i * 25) + " 192V" + (up ? 170 : 184) + '" stroke="' + (up ? "#d9c35a" : "#b09a60") + '" stroke-width="3"/>';
  s += '<text class="svgt" x="392" y="104" text-anchor="end" style="font-size:11px">dam of reeds, palm and mud</text>';
  return s + kCap(up ? "Lift the gate: water runs to the field" : "Gate down: water stays in the canal");
}

(function () {
  const su = "his-sumer";
  const e = baEarth([-40, -28], 46.1, 31, "The Earth with the Middle East facing us");
  ixInsertBefore(su, "Welcome to Sumer, about 4,100 years ago", zoomBeat({
    say: "Fly into Sumer. Tap the red zoom buttons to go from space down to the great tower of Ur.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. The land of Sumer was in the Middle East, in what is now southern Iraq. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 46.1, lat: 31, go: "land", label: "Mesopotamia" }] },
      land: {
        parent: "earth", title: "Mesopotamia", say: "Two rivers run side by side, the Tigris and the Euphrates. Mesopotamia means the land between two rivers. Ur was one city here. This is a modern map.",
        mapCfg: { region: "mesopotamia", alt: "Map of the Tigris and Euphrates rivers", land: "#efe0b0", fertile: ["Tigris", "Euphrates"], fertileW: 6,
          labels: [{ t: "Tigris", lon: 44.2, lat: 34.2, k: "river" }, { t: "Euphrates", lon: 42.2, lat: 34.5, k: "river" }, { t: "Persian Gulf", lon: 49.7, lat: 29.2, k: "sea" }],
          marks: [{ lon: 46.1, lat: 30.96, kind: "star", t: "Ur", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: 46.1, lat: 30.96, go: "ur", label: "Ur" }]
      },
      ur: {
        parent: "land", title: "Ur", svg: suUrSVG, say: "Ur was built about 2100 BC. Farmers dug canals that carried river water to the fields. Find the great tower.",
        pins: [{ x: 60, y: 136, label: "Canals", text: "Southern Mesopotamia gets little rain. Farmers dug canals that carried river water to the fields. Dry land became barley fields." },
          { x: 340, y: 170, label: "Barley", text: "With water the desert bloomed. Farmers grew barley, dates and other crops, and had a surplus left over. Cities grew from that wealth." },
          { x: 200, y: 124, go: "zig", label: "The ziggurat" }]
      },
      zig: {
        parent: "ur", title: "The ziggurat", svg: suZigSVG, say: "Each Sumerian city had a wall, and a god of its own. The people built a tall stepped tower for their god. It is called a ziggurat.",
        pins: [{ x: 200, y: 156, label: "Who built it", text: "The ziggurat was built around 2100 BC by King Ur-Nammu. It was for the moon goddess Nanna." },
          { x: 200, y: 62, label: "The top", text: "The top of the ziggurat had not survived. Leonard Woolley used ancient descriptions and pictures to work out how it looked." }]
      }
    }
  }));
  ixInsertBefore(su, "The inside was mud brick", ixCut(suZigCutCfg()));
  ixInsertBefore(su, "Water also had to be lifted", ixSlide({
    say: "Work the canal gate. Slide from gate down to gate up and watch the water.",
    stops: [
      { label: "Gate down", note: "Put the gate down and the water stays in the canal.", svg: function () { return suCanalSVG(false); } },
      { label: "Gate up", note: "Lift the gate and water runs to the field.", svg: function () { return suCanalSVG(true); } }
    ],
    hint: "Slide to lift the gate"
  }));
})();

// ---------- INDUS ----------
function inCitySVG() {
  let s = kScene("An Indus city", "#cfe3ea", "#e6d6a0");
  s += '<rect y="120" width="400" height="90" fill="#e0cc90"/>';
  s += '<path d="M40 120Q70 80 120 76H280Q330 80 360 120Z" fill="#b8905a" stroke="' + BB_INK + '" stroke-width="2.4"/>';
  s += '<rect x="130" y="58" width="70" height="20" fill="#7fb7d6" stroke="' + BB_INK + '" stroke-width="2"/><text class="svgt" x="165" y="72" text-anchor="middle" style="font-size:10px">Great Bath</text>';
  s += bbBricks(214, 52, 56, 26, "#c9783a") + '<text class="svgt" x="242" y="68" text-anchor="middle" style="font-size:10px;fill:#fff">granary</text>';
  s += '<text class="svgt" x="200" y="108" text-anchor="middle" style="font-size:12px">citadel on a high mound</text>';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) s += '<rect x="' + (28 + c * 38) + '" y="' + (136 + r * 22) + '" width="28" height="14" fill="#c9783a" stroke="' + BB_INK + '" stroke-width="1.4"/>';
  s += '<text class="svgt" x="200" y="204" text-anchor="middle" style="font-size:12px">lower town: rows of brick houses</text>';
  return s + kCap("An Indus city");
}

function inStreetSVG() {
  let s = kScene("A street with a drain", "#cfe3ea", "#e6d6a0");
  s += bbBricks(6, 44, 120, 70, "#c9783a") + bbBricks(274, 44, 120, 70, "#c9783a");
  s += '<rect x="126" y="100" width="148" height="14" fill="#e0cc90"/>';
  s += '<rect y="114" width="400" height="96" fill="#8a6a44"/><path d="M0 120H400" stroke="' + BB_INK + '" stroke-width="2"/>';
  s += '<rect x="60" y="136" width="280" height="30" fill="#c9783a" stroke="' + BB_INK + '" stroke-width="2.4"/><rect x="72" y="146" width="256" height="14" fill="#6aa8cf"/>';
  s += '<rect x="72" y="136" width="256" height="9" fill="#b0642e" stroke="' + BB_INK + '" stroke-width="1.6"/>';
  s += '<path d="M120 154H280" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/><path d="M280 154l-9 -5v10z" fill="#fff"/>';
  s += '<text class="svgt" x="200" y="186" text-anchor="middle" style="font-size:12px;fill:#fff">brick-lined drain under the street</text>';
  s += '<text class="svgt" x="66" y="94" style="font-size:11px;fill:#fff">brick house</text>';
  return s + kCap("A street and its drain");
}

function inSealSVG() {
  let s = kScene("A seal and its print", "#cfe3ea", "#e6d6a0");
  const bull = function (x, y, c) {
    return '<g transform="translate(' + x + "," + y + ')" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M-26 6Q-24 -12 -6 -14Q12 -18 24 -10Q30 -10 30 -2Q28 4 22 6Q14 6 12 22M-20 6L-22 24M-4 6L-4 22M22 6L24 22"/><path d="M26 -10L34 -26"/></g>';
  };
  s += '<rect x="40" y="70" width="110" height="100" rx="8" fill="#bdb8a6" stroke="' + BB_INK + '" stroke-width="2.4"/>' + bull(95, 118, BB_INK);
  s += '<path d="M168 120H226" stroke="' + BB_INK + '" stroke-width="3"/><path d="M226 120l-10 -6v12z" fill="' + BB_INK + '"/>';
  s += '<rect x="244" y="70" width="110" height="100" rx="8" fill="#c9783a" stroke="' + BB_INK + '" stroke-width="2.4"/>' + bull(299, 118, "#7a3f1a");
  s += '<text class="svgt" x="95" y="190" text-anchor="middle" style="font-size:12px">soapstone seal</text><text class="svgt" x="299" y="190" text-anchor="middle" style="font-size:12px">print in clay</text>';
  return s + kCap("A seal and its print");
}

function inGridCfg() {
  const road = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#d9c58a"/>'; };
  return {
    say: "Plan an Indus street. Tap the four steps in the order a city planner would do them.",
    open: kScene("Planning a street grid", "#e6d6a0", "#cdb67a"),
    base: "",
    parts: [
      { label: "Lay the main streets", text: "The streets were laid out on a grid. The main streets were typically twice as wide as the side lanes.", frag: road(0, 94, 400, 26) + road(184, 0, 26, 210) },
      { label: "Add the side lanes", text: "Side lanes ran between the blocks. A side lane might be three metres wide, so the main street would be six metres.", frag: road(0, 52, 400, 13) + road(0, 154, 400, 13) + road(92, 0, 13, 210) + road(296, 0, 13, 210) },
      { label: "Dig the drains", text: "The cities had drainage systems to carry waste water away.", frag: '<path d="M0 107H400M197 0V210" stroke="#6aa8cf" stroke-width="3" stroke-dasharray="8 4"/>' },
      { label: "Build the houses", text: "The lower town was where families lived and worked in rows of brick houses. The bricks were all the same size.", frag: [[10, 72], [10, 124], [110, 20], [110, 72], [110, 124], [214, 20], [214, 124], [316, 20], [316, 72], [316, 124]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="72" height="20" fill="#c9783a" stroke="' + BB_INK + '" stroke-width="1.6"/>'; }).join("") }
    ],
    prompt: "Tap the steps in the order you would do them.",
    hint: "Not yet. What must come first?",
    cap: "Planning a street grid"
  };
}

function inFarmSVG(k) {
  const titles = ["The flood", "After the flood", "The crop grows", "The harvest is stored"];
  let s = kScene(titles[k], k === 0 ? "#9bb8c8" : "#cfe3ea", "#e6d6a0");
  s += '<rect y="60" width="400" height="12" fill="#6aa8cf"/><text class="svgt" x="40" y="54" style="font-size:11px">Indus River</text>';
  if (k === 0) {
    s += '<rect y="72" width="400" height="138" fill="#6aa8cf" opacity=".85"/><path d="M0 100Q50 94 100 100T200 100T300 100T400 98" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>';
    s += '<text class="svgt" x="200" y="150" text-anchor="middle" style="font-size:13px;fill:#fff">about June to September: the water covers the plain</text>';
  } else {
    s += '<rect y="72" width="400" height="138" fill="' + (k === 1 ? "#7a5a3a" : "#8a6a44") + '"/>';
    if (k >= 1) s += '<text class="svgt" x="200" y="196" text-anchor="middle" style="font-size:12px;fill:#fff">' + ["", "fresh mud, soaked ground, seed is sown", "winter: wheat, barley and pulses", ""][k] + "</text>";
    if (k === 2) for (let i = 0; i < 16; i++) s += '<path d="M' + (20 + i * 23) + " 170V" + (120 + (i % 3) * 6) + '" stroke="#d9c35a" stroke-width="4"/>';
    if (k === 1) for (let i = 0; i < 16; i++) s += '<circle cx="' + (24 + i * 23) + '" cy="' + (150 + (i % 4) * 6) + '" r="2" fill="#e8d9a0"/>';
    if (k === 3) {
      s += bbBricks(120, 104, 160, 70, "#c9783a") + '<text class="svgt" x="200" y="144" text-anchor="middle" style="font-size:13px;fill:#fff">granary</text>';
      for (let i = 0; i < 4; i++) s += '<ellipse cx="' + (40 + i * 16) + '" cy="168" rx="9" ry="6" fill="#e8cf8a" stroke="' + BB_INK + '" stroke-width="1.4"/>';
    }
  }
  return s + kCap(titles[k]);
}

(function () {
  const ind = "his-indus";
  const e = baEarth([-62, -26], 68.1, 27.3, "The Earth with South Asia facing us");
  ixInsertBefore(ind, "You are in the Indus Valley, about 4,500 years ago", zoomBeat({
    say: "Fly into the Indus Valley. Tap the red zoom buttons to go from space down to a street and a seal.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. The Indus River runs through South Asia. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 68.1, lat: 27.3, go: "river", label: "The Indus" }] },
      river: {
        parent: "earth", title: "The Indus River", say: "Two big cities stood beside the Indus, Harappa and Mohenjo-daro. Each held about 40,000 people. Cities beside a river can farm the flood plain and trade by boat. This is a modern map.",
        mapCfg: { region: "indus", alt: "Map of the Indus River and Arabian Sea", land: "#efe0b0", fertile: ["Indus"], fertileW: 6,
          labels: [{ t: "Indus", lon: 69.4, lat: 29.2, k: "river" }, { t: "Arabian Sea", lon: 65.2, lat: 21.8, k: "sea" }],
          marks: [{ lon: 68.14, lat: 27.33, kind: "star", t: "Mohenjo-daro", dx: 10, dy: 4, anchor: "start" }, { lon: 72.86, lat: 30.63, kind: "dot", t: "Harappa", dx: 8, dy: 4, anchor: "start" }] },
        pins: [{ lon: 68.14, lat: 27.33, go: "city", label: "Mohenjo-daro" },
          { lon: 72.86, lat: 30.63, label: "Harappa", text: "Harappa covered about 150 hectares. Harappa and Mohenjo-daro each held about 40,000 people, and maybe more." }]
      },
      city: {
        parent: "river", title: "Mohenjo-daro", svg: inCitySVG, say: "Each Indus city had two parts. The citadel stood on a high mound. The lower town spread out below.",
        pins: [{ x: 200, y: 66, label: "The citadel", text: "On the citadel stood the Great Bath and a granary, which is a store for grain. The Great Bath was a large public bath, a place used by the community." },
          { x: 120, y: 165, go: "street", label: "A street" }]
      },
      street: {
        parent: "city", title: "A street", svg: inStreetSVG, say: "The streets were laid out on a grid, and the bricks were all the same size. Look under the street.",
        pins: [{ x: 200, y: 160, label: "The drain", text: "The cities had drainage systems to carry waste water away." },
          { x: 66, y: 76, label: "Brick houses", text: "The lower town was where families lived and worked in rows of brick houses." },
          { x: 340, y: 76, go: "seal", label: "A seal" }]
      },
      seal: {
        parent: "street", title: "A seal", svg: inSealSVG, say: "Thousands of seals have been found. A seal is also a stamp. Pressed into soft clay it leaves a raised picture.",
        pins: [{ x: 95, y: 118, label: "One-horned animal", text: "The most common animal on the seals looks like a bull with one horn. It is often called the unicorn." },
          { x: 299, y: 118, label: "The print", text: "The picture and signs show who sent a bundle. Nobody has deciphered the Indus script, so we cannot read the signs." }]
      }
    }
  }));
  ixInsertBefore(ind, "Even the bricks, pottery and weights", ixBuild(inGridCfg()));
  ixInsertBefore(ind, "Dholavira stood in dry land", ixRoute({
    say: "Visit four Indus sites. Slide from Harappa in the north to Lothal in the south.",
    map: { region: "indus", alt: "Map of four Indus sites", land: "#efe0b0", fertile: ["Indus"], fertileW: 5, labels: [{ t: "Arabian Sea", lon: 65.2, lat: 21.8, k: "sea" }] },
    cap: "Four Indus sites",
    route: [
      { t: "Harappa", lon: 72.86, lat: 30.63, note: "Harappa lay along the Indus River in what is now Pakistan. It covered about 150 hectares." },
      { t: "Mohenjo-daro", lon: 68.14, lat: 27.33, note: "Mohenjo-daro also lay along the Indus in what is now Pakistan. Each Indus city had a citadel on a mound and a lower town below." },
      { t: "Dholavira", lon: 70.21, lat: 23.89, note: "Dholavira stood in dry land on an island in Gujarat. The people dug reservoirs and channels to catch and store water." },
      { t: "Lothal", lon: 72.25, lat: 22.52, note: "Lothal in Gujarat is a famous trading town. People there made beads." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + BB_INK + '" stroke-width="2"/>'; }
  }));
  ixInsertBefore(ind, "Put the farming year in order", ixSlide({
    say: "Follow one farming year beside the Indus. Slide from the flood to the full granary.",
    stops: [
      { label: "The flood", note: "Each year the Indus flooded the plain from about June to September. The water brought fresh mud and soaked the ground.", svg: function () { return inFarmSVG(0); } },
      { label: "Sowing", note: "Then the water went down and the farmer sowed seed.", svg: function () { return inFarmSVG(1); } },
      { label: "Growing", note: "In winter they grew wheat, barley and pulses. The crop ripened and was harvested.", svg: function () { return inFarmSVG(2); } },
      { label: "Storing", note: "Then the grain was stored. Grain was kept in large granaries.", svg: function () { return inFarmSVG(3); } }
    ],
    hint: "Slide through the year"
  }));
})();

// ---------- SHANG ----------
function shAnyangSVG() {
  let s = kScene("Anyang", "#cfe3ea", "#d8cfa0");
  s += '<rect y="118" width="400" height="92" fill="#cdbf8a"/>';
  const found = function (x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#a98a5a" stroke="' + BB_INK + '" stroke-width="2.2"/><path d="M' + x + " " + (y + h / 2) + "H" + (x + w) + '" stroke="' + BB_INK + '" stroke-width=".8" opacity=".5"/>'; };
  s += found(60, 70, 130, 36) + found(214, 76, 90, 28) + found(80, 130, 70, 26) + found(170, 134, 70, 22) + found(260, 130, 90, 26);
  s += '<text class="svgt" x="125" y="64" text-anchor="middle" style="font-size:11px">palace foundations</text><text class="svgt" x="259" y="70" text-anchor="middle" style="font-size:11px">temples</text><text class="svgt" x="115" y="174" text-anchor="middle" style="font-size:11px">workshops</text><text class="svgt" x="305" y="174" text-anchor="middle" style="font-size:11px">tombs</text>';
  s += '<text class="svgt" x="200" y="198" text-anchor="middle" style="font-size:11px">only the rammed-earth bases are left</text>';
  return s + kCap("The royal city of Anyang");
}

function shBoneSVG(k) {
  const titles = ["A question for the ancestors", "The hot poker", "The cracks", "The writing"];
  let s = kScene(titles[k], "#efe0b0", "#d8c48a");
  s += '<path d="M120 40Q70 60 78 110Q84 170 150 176Q230 182 290 150Q330 118 300 70Q270 30 200 34Q150 36 120 40Z" fill="#e8dcc4" stroke="' + BB_INK + '" stroke-width="3"/>';
  if (k === 0) s += '<text class="svgt" x="200" y="112" text-anchor="middle" style="font-size:13px">a cow shoulder bone or a turtle shell</text>';
  if (k === 1) s += '<g transform="translate(200,100)"><path d="M0 0L120 -50" stroke="#5a3a1a" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="0" r="7" fill="#e8532a"/></g><text class="svgt" x="200" y="160" text-anchor="middle" style="font-size:12px">pushed against the bone until it cracks</text>';
  if (k >= 2) s += '<path d="M200 100L168 70M200 100L240 74M200 100L184 134M200 100L232 130M168 70L150 74M240 74L262 64" fill="none" stroke="' + BB_INK + '" stroke-width="2.4" stroke-linecap="round"/>';
  if (k === 3) s += [[120, 120], [120, 140], [280, 110], [280, 130], [150, 156]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + "h14m-14 6h10m-10 6h14" + '" stroke="#8a2a1a" stroke-width="2.4" stroke-linecap="round"/>'; }).join("");
  return s + kCap(titles[k]);
}

function shTombCutCfg() {
  const bronzeVessel = function (x, y) { return '<g transform="translate(' + x + "," + y + ')"><path d="M-14 -8H14L10 6H-10Z" fill="#c79a4a" stroke="' + BB_INK + '" stroke-width="2"/><path d="M-8 6V16M8 6V16" stroke="' + BB_INK + '" stroke-width="3"/></g>'; };
  return {
    say: "Look inside the tomb of Fu Hao. Peel off the earth, the bronzes and the jade to see what the archaeologists found.",
    open: kScene("The tomb of Fu Hao", "#cfe3ea", "#a98a5a"),
    base: '<rect y="60" width="400" height="150" fill="#8a6a44"/><rect x="60" y="100" width="280" height="90" fill="#4a3624" stroke="' + BB_INK + '" stroke-width="3"/>',
    layers: [
      { label: "Jade objects", text: "The tomb held 755 jade objects.", frag: [[90, 170], [120, 176], [150, 168], [250, 172], [290, 168]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#7fbf9a" stroke="' + BB_INK + '" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="3" fill="#4a3624"/>'; }).join("") },
      { label: "Bronze objects", text: "The tomb held 468 bronze objects. Among them were 130 weapons, 23 bells and 4 mirrors.", frag: bronzeVessel(100, 130) + bronzeVessel(150, 134) + bronzeVessel(200, 130) + '<path d="M232 120L262 150M250 114L280 144" stroke="#c79a4a" stroke-width="5" stroke-linecap="round"/><circle cx="300" cy="130" r="10" fill="#c79a4a" stroke="' + BB_INK + '" stroke-width="2"/>' },
      { label: "Earth above", text: "In 1976 Zheng Zhenxiang's team probed the ground at Yinxu with a long shovel. They brought up red lacquer, and it led them to the tomb. Most royal tombs at Anyang were robbed long ago. Fu Hao's was not.", frag: '<rect x="60" y="100" width="280" height="90" fill="#8a6a44" stroke="' + BB_INK + '" stroke-width="3"/><path d="M180 60V100" stroke="' + BB_INK + '" stroke-width="3"/><circle cx="180" cy="100" r="4" fill="#c8432f"/><text class="svgt" x="200" y="150" text-anchor="middle" style="font-size:12px;fill:#fff">earth fills the tomb</text>' }
    ],
    cap: "The tomb of Fu Hao"
  };
}

(function () {
  const sh = "his-shang";
  const e = baEarth([-115, -32], 114.3, 36.1, "The Earth with China facing us");
  ixInsertBefore(sh, "You are in China, about 3,200 years ago", zoomBeat({
    say: "Fly into Shang China. Tap the red zoom buttons to go from space down to a bone with writing on it.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. China lies in East Asia. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 114.3, lat: 36.1, go: "china", label: "China" }] },
      china: {
        parent: "earth", title: "China", say: "The Shang family ruled the north of China along the Yellow River. Their core lay in Henan, around a city called Anyang. This is a modern map.",
        mapCfg: { region: "china", alt: "Map of northern China and the Yellow River", land: "#efe0b0", fertile: ["Huang"], fertileW: 5, labels: [{ t: "Yellow River", lon: 108.6, lat: 35.6, k: "river" }],
          marks: [{ lon: 114.32, lat: 36.12, kind: "star", t: "Anyang", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: 114.32, lat: 36.12, go: "anyang", label: "Anyang" }]
      },
      anyang: {
        parent: "china", title: "Anyang", svg: shAnyangSVG, say: "Anyang was occupied from about 1250 to 1050 BC. The kings built palaces and temples there.",
        pins: [{ x: 125, y: 90, label: "Palace foundations", text: "In the 1920s and 1930s archaeologists found the rammed-earth foundations of a great palace complex. Only the base was left, because the walls and roofs rotted away." },
          { x: 305, y: 150, label: "Tombs", text: "Anyang was a royal city with palaces, temples, workshops and tombs. It was the centre of the Shang world in its last 200 years." },
          { x: 200, y: 144, go: "bone", label: "An oracle bone" }]
      },
      bone: {
        parent: "anyang", title: "An oracle bone", svg: function () { return shBoneSVG(3); }, say: "Shang kings asked their ancestors questions. The question and the result were written on the bone.",
        pins: [{ x: 130, y: 130, label: "The writing", text: "These carved marks are the oldest known Chinese writing." },
          { x: 200, y: 100, label: "The cracks", text: "A hot poker was pushed against the bone until it cracked. The king or a ruling-family member read the cracks." }]
      }
    }
  }));
  ixInsertBefore(sh, "These carved marks are the oldest known Chinese writing", ixSlide({
    say: "Make an oracle bone. Slide through the four steps a Shang king followed.",
    stops: [
      { label: "Ask", note: "The Shang kings wanted to ask their ancestors questions. They used animal bones and turtle shells. This is called divination.", svg: function () { return shBoneSVG(0); } },
      { label: "Heat", note: "A hot poker was pushed against the bone until it cracked.", svg: function () { return shBoneSVG(1); } },
      { label: "Read", note: "The king or a ruling-family member read the cracks.", svg: function () { return shBoneSVG(2); } },
      { label: "Write", note: "The question and the result were written on the bone.", svg: function () { return shBoneSVG(3); } }
    ],
    hint: "Slide through the four steps"
  }));
  ixInsertBefore(sh, "Add them up. Bronze and jade", ixCut(shTombCutCfg()));
})();

// ---------- EGYPT: the Valley of the Kings ----------
function egValleySVG() {
  let s = kScene("The Valley of the Kings", "#f4d9a0", "#e0b878");
  s += kSun(340, 40, 16, "#f6c944");
  s += '<path d="M0 130L60 60L110 100L170 48L230 96L290 56L350 100L400 70V210H0Z" fill="#c9a56a" stroke="' + BB_INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  s += '<path d="M0 160Q100 140 200 150T400 150V210H0Z" fill="#e0c088"/>';
  [[70, 128], [150, 122], [300, 126]].forEach(function (p) { s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="20" height="26" rx="3" fill="#3a2a1a" stroke="' + BB_INK + '" stroke-width="1.6"/>'; });
  s += '<text class="svgt" x="200" y="198" text-anchor="middle" style="font-size:12px">tombs cut into the rock</text>';
  return s + kCap("The Valley of the Kings");
}

function egTutTombSVG() {
  let s = kScene("Tutankhamun's tomb", "#f4d9a0", "#c9a56a");
  s += '<path d="M0 74Q120 56 240 70T400 66V210H0Z" fill="#b8905a" stroke="' + BB_INK + '" stroke-width="2.4"/>';
  s += '<path d="M60 70Q90 40 130 56Q160 66 190 74Z" fill="#9a8a78" stroke="' + BB_INK + '" stroke-width="2"/>';
  s += '<text class="svgt" x="80" y="94" text-anchor="middle" style="font-size:11px">rubble over the entrance</text>';
  s += '<path d="M140 74L180 118H220" fill="none" stroke="#3a2a1a" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '<rect x="214" y="100" width="146" height="70" rx="6" fill="#4a3624" stroke="' + BB_INK + '" stroke-width="3"/>';
  s += '<rect x="230" y="128" width="50" height="24" rx="4" fill="#e6b93a" stroke="' + BB_INK + '" stroke-width="2"/><path d="M236 152V166M274 152V166" stroke="' + BB_INK + '" stroke-width="3"/>';
  s += '<path d="M300 150Q326 112 350 150Z" fill="#f0c94a" stroke="' + BB_INK + '" stroke-width="2"/><circle cx="256" cy="116" r="8" fill="#f0c94a" stroke="' + BB_INK + '" stroke-width="2"/>';
  s += '<text class="svgt" x="287" y="188" text-anchor="middle" style="font-size:11px;fill:#fff">a small tomb full of gold</text>';
  return s + kCap("Tutankhamun's tomb");
}

(function () {
  const eg = "his-egypt";
  ixInsertBefore(eg, "Across the Nile from the old capital of Thebes", zoomBeat({
    say: "Fly down the Nile to the Valley of the Kings. Tap the red zoom buttons to go from the river to Tutankhamun's tomb.",
    start: "nile",
    scenes: {
      nile: {
        title: "The Nile", say: "Follow the Nile south. Thebes was an old capital of Egypt. Across the river from Thebes lies a dry valley.",
        mapCfg: { region: "egypt", alt: "Map of the Nile near Thebes", bbox: [30.3, 24.0, 35.0, 27.2], fertile: ["Nile"], fertileW: 9, land: "#f0dca4", labels: [{ t: "Red Land: desert", lon: 33.8, lat: 26.2, k: "land" }],
          marks: [{ lon: 32.64, lat: 25.72, kind: "dot", t: "Thebes", dx: 8, dy: 4, anchor: "start" }] },
        pins: [{ lon: 32.64, lat: 25.72, go: "valley", label: "Thebes" }]
      },
      valley: {
        parent: "nile", title: "The Valley of the Kings", svg: egValleySVG, say: "Across the Nile from the old capital of Thebes lies a dry valley with hills on every side. New Kingdom pharaohs were buried here, in tombs cut into the rock.",
        pins: [{ x: 160, y: 138, label: "Robbed tombs", text: "Most of the tombs in the Valley of the Kings were robbed in ancient times." },
          { x: 310, y: 138, go: "tomb", label: "A small tomb" }]
      },
      tomb: {
        parent: "valley", title: "Tutankhamun's tomb", svg: egTutTombSVG, say: "This tomb belonged to Tutankhamun. He became king when he was about nine and died aged about nineteen, about 3,300 years ago.",
        pins: [{ x: 92, y: 56, label: "Why it survived", text: "Tutankhamun's tomb was unusually small, and rubble covered the entrance. Most other tombs were looted." },
          { x: 287, y: 150, label: "Gold inside", text: "That is why so much was found inside, such as gold objects and furniture." }]
      }
    }
  }));
})();
