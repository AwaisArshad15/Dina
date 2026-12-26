// Batch D: the world around AD 900 to 1500, plus Russia. Maya, Baghdad, Benin, Japan, Russia, Inca, Aztec.
// Every fact below comes from the sources already listed in each stop. Reconstructions are labelled as ideas.

function bdT(x, y, t, size, anchor, fill) {
  return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (size || 11) + "px" + (fill ? ";fill:" + fill : "") + '">' + esc(t) + "</text>";
}

function bdSky(title, top, bottom) { return kScene(title, top || "#cfe6f2", bottom || "#e8d9a8"); }

// ---------- MAYA ----------
function bdMayaPyr(x, y, w, tiers, fill) {
  let s = "";
  for (let i = 0; i < tiers; i++) {
    const tw = w - i * (w / (tiers + 1)) * 0.9, th = 16;
    s += '<rect x="' + (x + (w - tw) / 2).toFixed(1) + '" y="' + (y - (i + 1) * th) + '" width="' + tw.toFixed(1) + '" height="' + th + '" fill="' + fill + '" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  }
  return s;
}

function bdMayaSiteSVG() {
  let s = bdSky("Chichén Itzá", "#cfe6f2", "#cfe0a8");
  s += '<rect y="150" width="400" height="60" fill="#9ccb6a"/>';
  s += bdMayaPyr(130, 150, 140, 5, "#d8cfa8");
  s += '<rect x="176" y="62" width="48" height="20" fill="#e8dfc0" stroke="' + "#1d2b3a" + '" stroke-width="2"/><rect x="192" y="68" width="16" height="14" fill="#4a3624"/>';
  s += '<path d="M190 150V82H210V150" fill="none" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += '<ellipse cx="56" cy="168" rx="40" ry="18" fill="#6aa8cf" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>' + bdT(56, 172, "cenote", 11, "middle", "#fff");
  s += '<rect x="294" y="128" width="96" height="30" fill="#d8cfa8" stroke="' + "#1d2b3a" + '" stroke-width="2"/><rect x="302" y="140" width="80" height="18" fill="#cfd9a0"/>';
  s += bdT(342, 120, "ball court", 11) + bdT(200, 54, "El Castillo", 12);
  return s + kCap("Chichén Itzá, about AD 900");
}

function bdMayaCastilloSVG(k) {
  const titles = ["El Castillo", "The Sun is high", "The Sun sinks low", "Light and shadow make a pattern"];
  let s = bdSky(titles[k], k === 2 ? "#f2a45a" : k === 3 ? "#e8913a" : "#cfe6f2", "#cfe0a8");
  s += '<rect y="168" width="400" height="42" fill="#9ccb6a"/>';
  s += bdMayaPyr(100, 168, 200, 5, "#d8cfa8");
  s += '<rect x="168" y="68" width="64" height="24" fill="#e8dfc0" stroke="' + "#1d2b3a" + '" stroke-width="2"/><rect x="190" y="74" width="20" height="18" fill="#4a3624"/>';
  s += '<path d="M184 168L196 92H204L216 168Z" fill="#c9bf98" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  if (k === 1) s += '<circle cx="330" cy="40" r="16" fill="#f6c944" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  if (k >= 2) s += '<circle cx="352" cy="112" r="16" fill="#f6c944" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  if (k === 3) { for (let i = 0; i < 6; i++) s += '<path d="M' + (190 + i * 0.1) + " " + (96 + i * 11) + "l" + (-5 - i) + " 6l" + (10 + 2 * i) + ' 0z" fill="#3a2a1a" opacity=".75"/>'; }
  if (k === 0) s += bdT(200, 198, "a stairway up each of the four sides", 12);
  if (k === 2) s += bdT(200, 198, "the Sun sets at a low angle", 12);
  if (k === 3) s += bdT(200, 198, "twice a year, people travel to see it", 12);
  return s + kCap(titles[k]);
}

function bdMayaNumSVG(n) {
  const titles = { 0: "Zero: a shell", 1: "One: a dot", 5: "Five: a bar", 19: "Nineteen", 20: "Twenty: a new place" };
  let s = kScene(titles[n], "#f6f0d8", "#e8d9a8");
  const shell = function (x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="12" fill="#e8dfc0" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M' + (x - 14) + " " + (y - 8) + "L" + (x + 14) + " " + (y + 8) + "M" + (x - 4) + " " + (y - 11) + "L" + (x + 4) + " " + (y + 11) + '" stroke="' + "#1d2b3a" + '" stroke-width="1.6"/>'; };
  const dots = function (c, x, y) { let o = ""; for (let i = 0; i < c; i++) o += '<circle cx="' + (x - (c - 1) * 12 + i * 24) + '" cy="' + y + '" r="8" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="2"/>'; return o; };
  const bars = function (c, x, y) { let o = ""; for (let i = 0; i < c; i++) o += '<rect x="' + (x - 40) + '" y="' + (y + i * 16) + '" width="80" height="11" rx="4" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="2"/>'; return o; };
  const glyph = function (v, x, top) {
    if (v === 0) return shell(x, top + 56);
    const b = Math.floor(v / 5), d = v % 5;
    return dots(d, x, top + 14) + bars(b, x, top + 30);
  };
  if (n === 20) {
    s += glyph(1, 200, 24).replace(/cy="38"/g, 'cy="42"') + shell(200, 156) + bdT(330, 66, "twenties", 12) + bdT(330, 160, "ones", 12);
  } else {
    s += glyph(n, 200, 56);
  }
  return s + kCap(titles[n]);
}

(function () {
  const my = "his-maya";
  const e = baEarth([88.6, -20.7], -88.6, 20.7, "The Earth with Mexico facing us");
  ixInsertBefore(my, "Welcome to Chichén Itzá, a great Maya city", zoomBeat({
    say: "Fly to the Maya city. Tap the red zoom buttons to go from space down to the great pyramid.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. The Maya lived in Mexico and nearby lands. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -88.6, lat: 20.7, go: "land", label: "Mexico" }] },
      land: {
        parent: "earth", title: "The Yucatán Peninsula", say: "Chichén Itzá stands on the Yucatán Peninsula in Mexico. The ground is limestone rock. This is a modern map.",
        mapCfg: { region: "yucatan", alt: "Map of the Yucatán Peninsula", land: "#efe0b0", labels: [{ t: "Gulf of Mexico", lon: -90.8, lat: 21.7, k: "sea" }, { t: "Caribbean Sea", lon: -86.9, lat: 18.2, k: "sea" }],
          marks: [{ lon: -88.57, lat: 20.68, kind: "star", t: "Chichén Itzá", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: -88.57, lat: 20.68, go: "site", label: "Chichén Itzá" }]
      },
      site: {
        parent: "land", title: "Chichén Itzá", svg: bdMayaSiteSVG, say: "The city's name means at the mouth of the well. Find the well, the ball court and the tall pyramid.",
        pins: [{ x: 56, y: 168, label: "The cenote", text: "In places the roof of the limestone rock falls in, and a deep hole opens up. It is called a cenote. The Maya thought the great cenote at Chichén Itzá was sacred." },
          { x: 342, y: 142, label: "The ball court", text: "The ball court at Chichén Itzá is the biggest known. It is about 97 metres long and 30 metres wide. Stone sculptures decorate its walls." },
          { x: 200, y: 110, go: "castillo", label: "El Castillo" }]
      },
      castillo: {
        parent: "site", title: "El Castillo", svg: function () { return bdMayaCastilloSVG(0); }, say: "The Maya built El Castillo sometime between about AD 700 and AD 1200. It was a temple to Kukulkán, the feathered serpent god.",
        pins: [{ x: 200, y: 130, label: "Four stairways", text: "There is a stairway up each of the four sides." },
          { x: 200, y: 80, label: "The temple", text: "El Castillo was a temple to Kukulkán, the feathered serpent god." }]
      }
    }
  }));
  ixInsertBefore(my, "The Maya counted in twenties", ixSlide({
    say: "Write Maya numbers. Slide from zero to twenty.",
    stops: [
      { label: "0", note: "A shell means zero.", svg: function () { return bdMayaNumSVG(0); } },
      { label: "1", note: "A dot means one.", svg: function () { return bdMayaNumSVG(1); } },
      { label: "5", note: "A bar means five.", svg: function () { return bdMayaNumSVG(5); } },
      { label: "19", note: "Nineteen is three bars and four dots.", svg: function () { return bdMayaNumSVG(19); } },
      { label: "20", note: "After 19 they started a new place above. The bottom place counts ones. The place above it counts twenties.", svg: function () { return bdMayaNumSVG(20); } }
    ],
    hint: "Slide from 0 to 20"
  }));
  ixInsertBefore(my, "Twice a year something special happens here", ixSlide({
    say: "Watch the Sun and the pyramid. Slide from midday to the low Sun.",
    stops: [
      { label: "Sun high", note: "El Castillo stands in the Sun with a stairway up each side.", svg: function () { return bdMayaCastilloSVG(1); } },
      { label: "Sun low", note: "The Sun sets at a low angle.", svg: function () { return bdMayaCastilloSVG(2); } },
      { label: "The pattern", note: "Its light and shadow make a pattern. People travel from far away to see it.", svg: function () { return bdMayaCastilloSVG(3); } }
    ],
    hint: "Slide the Sun down"
  }));
})();

// ---------- BAGHDAD ----------
function bdRoundSVG(stage) {
  const k = stage == null ? 4 : stage;
  let s = bdSky("The Round City", "#cfe6f2", "#e8d9a8");
  s += '<rect y="150" width="400" height="60" fill="#d8c88a"/>';
  s += '<path d="M0 158Q80 148 160 156T400 150V176Q300 182 200 176T0 182Z" fill="#6aa8cf" stroke="' + "#1d2b3a" + '" stroke-width="2"/>' + bdT(60, 172, "Tigris", 11, "middle", "#fff");
  if (k === 0) s += '<path d="M60 150V210" stroke="' + "#1d2b3a" + '" stroke-width="0"/>' + bdT(240, 110, "a site beside the river", 12);
  if (k >= 1) {
    s += '<circle cx="240" cy="108" r="50" fill="' + (k >= 2 ? "#efe0b0" : "none") + '" stroke="' + "#1d2b3a" + '" stroke-width="3"/>';
    [[240, 58, "Sham"], [290, 108, "Khorasan"], [240, 158, "Basra"], [190, 108, "Kufa"]].forEach(function (g) { s += '<rect x="' + (g[0] - 6) + '" y="' + (g[1] - 6) + '" width="12" height="12" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="2"/>'; });
  }
  if (k >= 2) s += '<circle cx="240" cy="108" r="14" fill="#f0c94a" stroke="' + "#1d2b3a" + '" stroke-width="2.2"/>' + bdT(240, 111, "palace", 9);
  if (k >= 3) s += '<rect x="338" y="124" width="48" height="24" fill="#c9783a" stroke="' + "#1d2b3a" + '" stroke-width="2"/>' + bdT(362, 140, "Karkh", 11, "middle", "#fff");
  if (k === 4) s += bdT(240, 50, "Sham", 10) + bdT(318, 112, "Khorasan", 10, "start") + bdT(240, 176, "Basra", 10) + bdT(180, 112, "Kufa", 10, "end");
  return s + kCap(k === 4 ? "The Round City" : "Planning the Round City");
}

function bdRoundCfg() {
  const frag = [0, 1, 2, 3].map(function (i) { return bdRoundSVG(i).replace(/^<svg[\s\S]*?<\/g>/, ""); });
  return null;
}

(function () {
  const bg = "his-baghdad";
  const e = baEarth([-44.4, -33.3], 44.4, 33.3, "The Earth with Iraq facing us");
  ixInsertBefore(bg, "You are beside the river Tigris in Iraq", zoomBeat({
    say: "Fly to Baghdad. Tap the red zoom buttons to go from space down to the Round City.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Baghdad lies in Iraq, in the Middle East. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 44.4, lat: 33.3, go: "land", label: "Iraq" }] },
      land: {
        parent: "earth", title: "The Tigris", say: "Baghdad sat on the Tigris, so boats could bring goods to the city. This is a modern map.",
        mapCfg: { region: "mesopotamia", alt: "Map of the Tigris and Baghdad", land: "#efe0b0", fertile: ["Tigris", "Euphrates"], fertileW: 5, labels: [{ t: "Tigris", lon: 45.9, lat: 32.2, k: "river" }, { t: "Euphrates", lon: 42.2, lat: 34.5, k: "river" }, { t: "Persian Gulf", lon: 49.7, lat: 29.2, k: "sea" }],
          marks: [{ lon: 44.4, lat: 33.3, kind: "star", t: "Baghdad", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: 44.4, lat: 33.3, go: "round", label: "Baghdad" }]
      },
      round: {
        parent: "land", title: "The Round City", svg: function () { return bdRoundSVG(4); }, say: "The first Baghdad was a circle. Historians call it the Round City. Al-Mansur founded it in 762.",
        pins: [{ x: 240, y: 58, label: "Four gates", text: "Four gates led in. They were Kufa, Sham, Khorasan and Basra. Each was named for a road to a faraway place." },
          { x: 240, y: 108, label: "The palace", text: "At the centre stood the caliph's palace, the Palace of the Golden Gate, and the main mosque." },
          { x: 362, y: 136, label: "Karkh", text: "The Tigris flowed beside the city. Markets were moved out to al-Karkh nearby." }]
      }
    }
  }));
  ixInsertBefore(bg, "Put it together. A caliph chooses", ixBuild({
    say: "Plan the Round City. Tap the four steps in the order the planners did them.",
    open: kScene("Planning the Round City", "#cfe6f2", "#e8d9a8"),
    base: '<rect y="150" width="400" height="60" fill="#d8c88a"/><path d="M0 158Q80 148 160 156T400 150V176Q300 182 200 176T0 182Z" fill="#6aa8cf" stroke="' + "#1d2b3a" + '" stroke-width="2"/>',
    parts: [
      { label: "Choose a river site", text: "A caliph chooses a river site. Baghdad sat on the Tigris, so boats could bring goods to the city.", frag: bdT(240, 110, "a site beside the river", 12) },
      { label: "Build the round wall", text: "He builds a round walled capital. Four gates led in. They were Kufa, Sham, Khorasan and Basra.", frag: '<circle cx="240" cy="108" r="50" fill="#efe0b0" stroke="' + "#1d2b3a" + '" stroke-width="3"/>' + [[240, 58], [290, 108], [240, 158], [190, 108]].map(function (g) { return '<rect x="' + (g[0] - 6) + '" y="' + (g[1] - 6) + '" width="12" height="12" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="2"/>'; }).join("") },
      { label: "Palace at the centre", text: "At the centre stood the caliph's palace, the Palace of the Golden Gate, and the main mosque.", frag: '<circle cx="240" cy="108" r="14" fill="#f0c94a" stroke="' + "#1d2b3a" + '" stroke-width="2.2"/>' },
      { label: "Markets in Karkh", text: "The Tigris flowed beside the city. Markets were moved out to al-Karkh nearby.", frag: '<rect x="338" y="124" width="48" height="24" fill="#c9783a" stroke="' + "#1d2b3a" + '" stroke-width="2"/>' + bdT(362, 140, "Karkh", 11, "middle", "#fff") }
    ],
    prompt: "Tap the steps in the order the planners did them.",
    hint: "Not yet. What must come first?",
    cap: "Planning the Round City"
  }));
})();

// ---------- BENIN ----------
function bnEdoSVG() {
  let s = bdSky("Edo", "#cfe6f2", "#cfe0a8");
  s += '<rect y="150" width="400" height="60" fill="#9ccb6a"/>';
  s += '<circle cx="200" cy="108" r="78" fill="#d8c08a" stroke="#6aa8cf" stroke-width="10"/><circle cx="200" cy="108" r="74" fill="none" stroke="' + "#1d2b3a" + '" stroke-width="3"/>';
  for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9 - Math.PI / 2; s += '<rect x="' + (200 + 74 * Math.cos(a) - 5).toFixed(1) + '" y="' + (108 + 74 * Math.sin(a) - 5).toFixed(1) + '" width="10" height="10" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="1.6"/>'; }
  s += '<rect x="176" y="90" width="48" height="36" fill="#c9783a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M170 90L200 70L230 90Z" fill="#a0522d" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>';
  s += bdT(200, 112, "palace", 11, "middle", "#fff");
  s += bdT(60, 100, "moat", 11) + bdT(60, 114, "and wall", 11);
  return s + kCap("The city of Edo");
}

function bnPlaqueSVG() {
  let s = kScene("A brass plaque", "#d8c08a", "#a98a5a");
  s += '<rect x="130" y="24" width="140" height="162" rx="6" fill="#c79a4a" stroke="' + "#1d2b3a" + '" stroke-width="3"/>';
  s += '<circle cx="200" cy="66" r="18" fill="#d9b25a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M168 150Q170 96 200 90Q230 96 232 150Z" fill="#d9b25a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>';
  s += '<path d="M150 170H250M146 40H154M246 40H254" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += bdT(200, 204, "an Oba on a brass plaque", 11);
  return s + kCap("A Benin plaque");
}

function bnWaxSVG(k) {
  const t = ["Shape a model in wax", "Cover it in clay", "Melt the wax out", "Pour in the metal"];
  let s = kScene(t[k], "#f6f0d8", "#e8d9a8");
  const head = '<circle cx="200" cy="96" r="30" fill="' + (k === 0 ? "#f0e6b0" : "none") + '" stroke="' + "#1d2b3a" + '" stroke-width="2.4"' + (k === 2 ? ' stroke-dasharray="6 4"' : "") + '/>';
  if (k >= 1) s += '<circle cx="200" cy="96" r="46" fill="#b9773a" stroke="' + "#1d2b3a" + '" stroke-width="3"/>';
  if (k === 1) s += '<circle cx="200" cy="96" r="30" fill="#f0e6b0" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>';
  if (k === 2) s += '<circle cx="200" cy="96" r="30" fill="#b9773a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M200 142V176" stroke="#e8c050" stroke-width="6"/><circle cx="200" cy="184" r="6" fill="#e8c050"/>';
  if (k === 3) s += '<circle cx="200" cy="96" r="30" fill="#c79a4a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M200 30V52" stroke="#e8532a" stroke-width="7"/>';
  if (k === 0) s += head;
  return s + kCap(t[k]);
}

(function () {
  const bn = "his-benin";
  const e = baEarth([-5.6, -6.3], 5.6, 6.3, "The Earth with West Africa facing us");
  ixInsertBefore(bn, "You are in West Africa, in what is now southern Nigeria", zoomBeat({
    say: "Fly to Benin. Tap the red zoom buttons to go from space down to a brass plaque.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. The old Kingdom of Benin lay in West Africa. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 5.6, lat: 6.3, go: "land", label: "West Africa" }] },
      land: {
        parent: "earth", title: "West Africa", say: "This is not the modern country called Benin. The old kingdom lies in Nigeria. This is a modern map.",
        mapCfg: { region: "westafrica", alt: "Map of West Africa and the Niger", land: "#efe0b0", fertile: ["Niger"], fertileW: 4, labels: [{ t: "Niger", lon: 6.7, lat: 8.8, k: "river" }, { t: "Gulf of Guinea", lon: 5.2, lat: 4.4, k: "sea" }],
          marks: [{ lon: 5.63, lat: 6.34, kind: "star", t: "Edo", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: 5.63, lat: 6.34, go: "edo", label: "Edo" }]
      },
      edo: {
        parent: "land", title: "The city of Edo", svg: bnEdoSVG, say: "A great wall and a deep moat ring the city of Edo.",
        pins: [{ x: 200, y: 38, label: "The wall", text: "The inner wall was about 11 kilometres long. The moat beside it was about 6 metres deep." },
          { x: 274, y: 108, label: "Nine gates", text: "Nine gates let people in. Travellers paid a toll and were checked." },
          { x: 200, y: 108, go: "plaque", label: "The palace" }]
      },
      plaque: {
        parent: "edo", title: "A brass plaque", svg: bnPlaqueSVG, say: "At the centre stood the Oba's palace. Craftsmen worked there in guilds.",
        pins: [{ x: 200, y: 100, label: "What it shows", text: "The plaques show the Oba, the queen mother, dignitaries, battles and leopards. A 16th-century piece shows the Oba with Europeans." }]
      }
    }
  }));
  ixInsertBefore(bn, "Connah's dig found an earth rampart", ixCut({
    say: "Cut through the wall of Edo. Peel off the layers.",
    open: kScene("Through the wall of Edo", "#cfe6f2", "#cfe0a8"),
    base: '<rect y="120" width="400" height="90" fill="#9ccb6a"/>',
    layers: [
      { label: "The earth rampart", text: "Connah's dig found an earth rampart 11 kilometres long.", frag: '<path d="M170 120L200 60L250 60L280 120Z" fill="#b9773a" stroke="' + "#1d2b3a" + '" stroke-width="2.6"/>' + bdT(225, 100, "earth rampart", 11, "middle", "#fff") },
      { label: "The moat", text: "Beside it was a 6 metre moat.", frag: '<path d="M70 120L100 180H150L170 120Z" fill="#6aa8cf" stroke="' + "#1d2b3a" + '" stroke-width="2.6"/>' + bdT(118, 150, "moat", 11, "middle", "#fff") + '<path d="M60 120V180M52 120H68M52 180H68" stroke="' + "#1d2b3a" + '" stroke-width="2"/>' + bdT(36, 154, "6 m", 11) }
    ],
    cap: "Through the wall of Edo"
  }));
  ixInsertBefore(bn, "Casters used the lost-wax method", ixBuild({
    say: "Cast a brass head. Tap the four steps in the order the casters did them.",
    open: kScene("The lost-wax method", "#f6f0d8", "#e8d9a8"),
    base: "",
    parts: [
      { label: "Shape a model in wax", text: "They shaped a model in wax.", frag: '<circle cx="200" cy="96" r="30" fill="#f0e6b0" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>' },
      { label: "Cover it in clay", text: "They covered it in clay.", frag: '<circle cx="200" cy="96" r="46" fill="none" stroke="' + "#1d2b3a" + '" stroke-width="5" opacity=".0"/><path d="M154 96a46 46 0 0 1 92 0a46 46 0 0 1 -92 0" fill="none" stroke="#b9773a" stroke-width="14"/>' },
      { label: "Melt the wax out", text: "They melted the wax out.", frag: '<path d="M200 142V176" stroke="#e8c050" stroke-width="6"/><circle cx="200" cy="184" r="6" fill="#e8c050"/>' },
      { label: "Pour in the metal", text: "Then they poured in metal.", frag: '<path d="M200 28V50" stroke="#e8532a" stroke-width="7"/><circle cx="200" cy="96" r="20" fill="#c79a4a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>' }
    ],
    prompt: "Tap the steps in the order the casters did them.",
    hint: "Not yet. What must come first?",
    cap: "The lost-wax method"
  }));
})();

// ---------- JAPAN ----------
function jpCourtSVG() {
  let s = bdSky("The Heian court", "#e8d8f0", "#e8d9a8");
  s += '<rect y="150" width="400" height="60" fill="#d8c88a"/>';
  s += '<path d="M60 90L200 54L340 90Z" fill="#7a3a2a" stroke="' + "#1d2b3a" + '" stroke-width="2.6"/><rect x="80" y="90" width="240" height="60" fill="#e8d3a0" stroke="' + "#1d2b3a" + '" stroke-width="2.6"/>';
  s += '<path d="M110 90V150M160 90V150M210 90V150M260 90V150M310 90V150" stroke="' + "#1d2b3a" + '" stroke-width="3"/>';
  s += '<rect x="170" y="110" width="40" height="40" fill="#f4e6c0" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += '<path d="M120 170Q130 150 140 170Z" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="2"/><circle cx="130" cy="146" r="8" fill="#e8c9a0" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += bdT(200, 198, "poetry and handwriting at court", 11);
  return s + kCap("Heian-kyo, about AD 1000");
}

function jpBarsSVG(k) {
  let s = kScene("Four periods to scale", "#f6f0d8", "#e8d9a8");
  const scale = k === 3 ? 360 / 13700 : 360 / 420;
  const bar = function (y, yrs, fill, label) { const w = Math.max(3, yrs * scale); return '<rect x="20" y="' + y + '" width="' + w.toFixed(1) + '" height="26" fill="' + fill + '" stroke="' + "#1d2b3a" + '" stroke-width="2.2"/>' + bdT(Math.min(24 + w, 260), y + 18, label, 11, "start"); };
  if (k < 3) {
    s += bar(36, 391, "#e8a838", "Heian: 391 years");
    if (k >= 1) s += bar(76, 148, "#7a9ad8", "Kamakura: 148 years");
    if (k >= 2) s += bar(116, 265, "#5a8a3a", "Edo: 265 years");
  } else {
    s += bar(36, 13700, "#a98a5a", "Jomon: about 13,700 years") + bar(86, 391, "#e8a838", "Heian");
  }
  return s + kCap(k === 3 ? "The Jomon against the Heian" : "Periods on one scale");
}

(function () {
  const jp = "his-japan";
  const e = baEarth([-135.8, -35], 135.8, 35, "The Earth with Japan facing us");
  ixInsertBefore(jp, "You are in Heian-kyo, now called Kyoto", zoomBeat({
    say: "Fly to Japan. Tap the red zoom buttons to go from space down to the Heian court.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Japan is a chain of islands in East Asia. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 135.8, lat: 35, go: "land", label: "Japan" }] },
      land: {
        parent: "earth", title: "Japan", say: "Heian-kyo is now called Kyoto. In 794 Emperor Kanmu moved the capital there. This is a modern map.",
        mapCfg: { region: "japan", alt: "Map of Japan", land: "#efe0b0", labels: [{ t: "Pacific Ocean", lon: 140.5, lat: 32.2, k: "sea" }],
          marks: [{ lon: 135.77, lat: 35.01, kind: "star", t: "Heian-kyo (Kyoto)", dx: -10, dy: 4, anchor: "end" }] },
        pins: [{ lon: 135.77, lat: 35.01, go: "court", label: "Heian-kyo" }]
      },
      court: {
        parent: "land", title: "The Heian court", svg: jpCourtSVG, say: "The court is writing poems and a woman named Murasaki Shikibu is writing a long story.",
        pins: [{ x: 200, y: 130, label: "Poetry", text: "At court, poetry was at the centre of social life." },
          { x: 130, y: 150, label: "A court robe", text: "Court women wore a robe called the jūnihitoe, often called a twelve-layer robe." }]
      }
    }
  }));
  ixInsertBefore(jp, "Compare the periods", ixSlide({
    say: "Put the periods on one scale. Slide from the Heian to the Jomon.",
    stops: [
      { label: "Heian", note: "The Heian ran 794 to 1185, about 391 years.", svg: function () { return jpBarsSVG(0); } },
      { label: "Kamakura", note: "The Kamakura shogunate ran from 1185 to 1333, about 148 years.", svg: function () { return jpBarsSVG(1); } },
      { label: "Edo", note: "The Edo ran 1603 to 1868, about 265 years.", svg: function () { return jpBarsSVG(2); } },
      { label: "Jomon", note: "The Jomon ran from about 14,000 to 300 BCE, about 13,700 years. The Jomon span is more than thirty times the Heian span.", svg: function () { return jpBarsSVG(3); } }
    ],
    hint: "Slide through the periods"
  }));
})();

// ---------- RUSSIA ----------
function ruMoscowSVG() {
  let s = bdSky("Moscow", "#cfe6f2", "#e8e4f0");
  s += '<rect y="160" width="400" height="50" fill="#f2f6fa"/>';
  s += '<rect x="20" y="120" width="360" height="40" fill="#b9573a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>';
  for (let i = 0; i < 18; i++) s += '<path d="M' + (20 + i * 20) + ' 120v-8h10v8" fill="#b9573a" stroke="' + "#1d2b3a" + '" stroke-width="1.6"/>';
  s += '<rect x="170" y="70" width="60" height="50" fill="#e8d3a0" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>';
  [[172, 56, "#c8432f"], [200, 40, "#5a8a3a"], [228, 56, "#3a6ac8"], [186, 62, "#f0b429"], [214, 62, "#c8432f"]].forEach(function (d) { s += '<path d="M' + (d[0] - 12) + " " + (d[1] + 20) + "Q" + (d[0] - 14) + " " + (d[1] - 4) + " " + d[0] + " " + (d[1] - 14) + "Q" + (d[0] + 14) + " " + (d[1] - 4) + " " + (d[0] + 12) + " " + (d[1] + 20) + 'Z" fill="' + d[2] + '" stroke="' + "#1d2b3a" + '" stroke-width="2"/>'; });
  s += bdT(100, 142, "the Kremlin wall", 11, "middle", "#fff") + bdT(200, 190, "Saint Basil's", 12);
  return s + kCap("Moscow in Ivan's time");
}

(function () {
  const ru = "his-russia";
  const e = baEarth([-37.6, -55.7], 37.6, 55.75, "The Earth with Russia facing us");
  ixInsertBefore(ru, "You are in Moscow, in Russia, on 16 January 1547", zoomBeat({
    say: "Fly to Russia. Tap the red zoom buttons to go from space down to Moscow.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Russia is a huge country across Europe and Asia. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 37.6, lat: 55.75, go: "land", label: "Russia" }] },
      land: {
        parent: "earth", title: "Western Russia", say: "Kyiv sat on a trade route along the Dnieper river to the Black Sea. Later Moscow rose. This is a modern map.",
        mapCfg: { region: "russia", alt: "Map of western Russia and Ukraine", bbox: [20, 48.6, 56, 62], land: "#efe0b0", fertile: ["Volga"], fertileW: 4, labels: [{ t: "Volga", lon: 44.2, lat: 52.0, k: "river" }, { t: "Black Sea", lon: 32.5, lat: 45.9, k: "sea" }],
          marks: [{ lon: 37.62, lat: 55.75, kind: "star", t: "Moscow", dx: -10, dy: -4, anchor: "end" }, { lon: 30.52, lat: 50.45, kind: "dot", t: "Kyiv", dx: -8, dy: 4, anchor: "end" }, { lon: 30.3, lat: 59.93, kind: "dot", t: "Saint Petersburg", dx: 8, dy: 4, anchor: "start" }] },
        pins: [{ lon: 37.62, lat: 55.75, go: "moscow", label: "Moscow" },
          { lon: 30.52, lat: 50.45, label: "Kyiv", text: "Kievan Rus was the first East Slavic state. Kyiv sat on a trade route along the Dnieper river to the Black Sea." },
          { lon: 30.3, lat: 59.93, label: "Saint Petersburg", text: "Peter founded Saint Petersburg on 29 June 1703 on Hare Island." }]
      },
      moscow: {
        parent: "land", title: "Moscow in 1547", svg: ruMoscowSVG, say: "A cathedral with colourful onion domes stands by the Kremlin wall: Saint Basil's.",
        pins: [{ x: 200, y: 96, label: "The cathedral", text: "Saint Basil's stands by the Kremlin wall. The page gives no construction dates." },
          { x: 100, y: 140, label: "The coronation", text: "On 16 January 1547 a young ruler named Ivan was crowned the first Tsar of all Russia." }]
      }
    }
  }));
  ixInsertBefore(ru, "Ivan's armies took Kazan", ixRoute({
    say: "Follow Ivan's armies. Slide from Moscow to Astrakhan.",
    map: { region: "russia", alt: "Map of Ivan's conquests", bbox: [24, 45.5, 58, 58], land: "#efe0b0", fertile: ["Volga"], fertileW: 4, labels: [{ t: "Volga", lon: 44.2, lat: 52.0, k: "river" }] },
    cap: "Ivan's conquests",
    route: [
      { t: "Moscow, 1547", lon: 37.62, lat: 55.75, note: "Ivan was crowned first Tsar of all Russia in Moscow on 16 January 1547." },
      { t: "Kazan, 1552", lon: 49.11, lat: 55.79, note: "Ivan's armies took Kazan. The city fell on 2 October 1552." },
      { t: "Astrakhan, 1554 to 1556", lon: 48.04, lat: 46.35, note: "Astrakhan was conquered in campaigns in 1554 and 1556. Russia grew east and south." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + "#1d2b3a" + '" stroke-width="2"/>'; }
  }));
})();

// ---------- INCA ----------
function inMachuSVG() {
  let s = bdSky("Machu Picchu", "#cfe6f2", "#cfe0a8");
  s += '<path d="M0 210V130L60 80L120 110L200 50L290 100L340 70L400 120V210Z" fill="#8ab070" stroke="' + "#1d2b3a" + '" stroke-width="2.4" stroke-linejoin="round"/>';
  for (let i = 0; i < 5; i++) s += '<path d="M' + (60 + i * 10) + " " + (190 - i * 20) + "H" + (340 - i * 10) + '" stroke="#5a7a3a" stroke-width="10"/><path d="M' + (60 + i * 10) + " " + (196 - i * 20) + "H" + (340 - i * 10) + '" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += '<rect x="170" y="70" width="40" height="22" fill="#cfc7b4" stroke="' + "#1d2b3a" + '" stroke-width="2.2"/><path d="M164 70L190 54L216 70Z" fill="#d8c08a" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += bdT(200, 206, "terraces like giant green stairs", 11);
  return s + kCap("Machu Picchu");
}

function inBridgeSVG(k) {
  const t = ["Twist and braid the grass", "Stretch the cables", "Add the floor", "A grass rope bridge"];
  let s = bdSky(t[k], "#cfe6f2", "#cfe0a8");
  s += '<path d="M0 90L70 80V210H0Z M400 90L330 80V210H400Z" fill="#9a8a68" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M70 150Q200 210 330 150" fill="none" stroke="#6aa8cf" stroke-width="0"/>';
  if (k === 0) s += '<path d="M90 130Q140 100 190 130T290 130" fill="none" stroke="#c9b27a" stroke-width="10" stroke-linecap="round"/><path d="M90 130Q140 100 190 130T290 130" fill="none" stroke="' + "#1d2b3a" + '" stroke-width="1.4" stroke-dasharray="4 4"/>';
  if (k >= 1) s += '<path d="M70 96Q200 112 330 96" fill="none" stroke="#c9b27a" stroke-width="9"/><path d="M70 84Q200 100 330 84M70 108Q200 124 330 108" fill="none" stroke="#c9b27a" stroke-width="4"/>';
  if (k >= 2) s += '<path d="M70 100Q200 116 330 100" fill="none" stroke="#7a5a30" stroke-width="12"/>';
  return s + kCap(t[k]);
}

function inRoadSVG(k) {
  const km = [20, 100, 240][k], total = 240;
  let s = bdSky("The Inca road", "#cfe6f2", "#cfe0a8");
  s += '<rect y="120" width="400" height="90" fill="#a8905a"/><path d="M20 140H380" stroke="' + "#1d2b3a" + '" stroke-width="12"/><path d="M20 140H380" stroke="#d9c58a" stroke-width="5"/>';
  const w = 360 * km / total;
  s += '<path d="M20 124H' + (20 + w) + '" stroke="#c8432f" stroke-width="5"/>';
  for (let d = 0; d <= km; d += 20) s += '<rect x="' + (20 + 360 * d / total - 5) + '" y="150" width="10" height="12" fill="#e8d3a0" stroke="' + "#1d2b3a" + '" stroke-width="1.6"/>';
  s += bdT(200, 190, km + " km of road: a station every 20 km", 12);
  return s + kCap(k === 2 ? "A day's travel on the road" : "Stations along the road");
}

(function () {
  const ic = "his-inca";
  const e = baEarth([72, 13.5], -72, -13.5, "The Earth with Peru facing us");
  ixInsertBefore(ic, "You are high in the Andes mountains", zoomBeat({
    say: "Fly to the Andes. Tap the red zoom buttons to go from space down to a grass bridge.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. The Inca lived in the Andes mountains in South America. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -72, lat: -13.5, go: "land", label: "The Andes" }] },
      land: {
        parent: "earth", title: "Peru and the Andes", say: "The Inca capital was Cusco. The empire stretched from Quito in the north to Santiago in the south. This is a modern map.",
        mapCfg: { region: "peru", alt: "Map of Peru and the Andes", bbox: [-77, -16, -69.6, -12], land: "#efe0b0", labels: [{ t: "Pacific Ocean", lon: -75.6, lat: -15.2, k: "sea" }],
          marks: [{ lon: -72.55, lat: -13.16, kind: "star", t: "Machu Picchu", dx: -10, dy: -6, anchor: "end" }, { lon: -71.97, lat: -13.52, kind: "dot", t: "Cusco", dx: 8, dy: 12, anchor: "start" }] },
        pins: [{ lon: -72.55, lat: -13.16, go: "machu", label: "Machu Picchu" }]
      },
      machu: {
        parent: "land", title: "Machu Picchu", svg: inMachuSVG, say: "The Andes are steep. Level ground is rare. So the Inca cut terraces into the hillsides, like giant green stairs.",
        pins: [{ x: 200, y: 150, label: "Terraces", text: "Terrace farms helped the Inca grow about seventy different crops, such as maize, quinoa, tomatoes and peanuts." },
          { x: 190, y: 74, go: "bridge", label: "A grass bridge" }]
      },
      bridge: {
        parent: "machu", title: "A rope bridge", svg: function () { return inBridgeSVG(3); }, say: "How do you cross a deep gorge with no iron and no wheels? The Inca built bridges from grass.",
        pins: [{ x: 200, y: 106, label: "The bridge", text: "Some bridges were strong enough for Spaniards to cross on horseback." }]
      }
    }
  }));
  ixInsertBefore(ic, "Step one. Twist and braid the grass", ixBuild({
    say: "Build a grass bridge. Tap the three steps in the order the builders did them.",
    open: kScene("Building a grass bridge", "#cfe6f2", "#cfe0a8"),
    base: '<path d="M0 90L70 80V210H0Z M400 90L330 80V210H400Z" fill="#9a8a68" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/>',
    parts: [
      { label: "Twist and braid", text: "Twist and braid the grass into ropes. Then braid the ropes into big cables.", frag: '<path d="M90 160Q140 130 190 160T290 160" fill="none" stroke="#c9b27a" stroke-width="10" stroke-linecap="round"/>' },
      { label: "Stretch the cables", text: "Stretch the cables across the gorge. Hang thinner ropes beside them for handrails.", frag: '<path d="M70 96Q200 112 330 96" fill="none" stroke="#c9b27a" stroke-width="9"/><path d="M70 80Q200 96 330 80M70 112Q200 128 330 112" fill="none" stroke="#c9b27a" stroke-width="4"/>' },
      { label: "Add the floor", text: "Add a floor of wood and woven fibre. Now people could cross.", frag: '<path d="M70 100Q200 116 330 100" fill="none" stroke="#7a5a30" stroke-width="12"/>' }
    ],
    prompt: "Tap the steps in the order the builders did them.",
    hint: "Not yet. What must come first?",
    cap: "Building a grass bridge"
  }));
  ixInsertBefore(ic, "Every twenty kilometres or so there was a station", ixSlide({
    say: "Count the stations. Slide along the road.",
    stops: [
      { label: "20 km", note: "Every twenty kilometres or so there was a station. Travellers could sleep and eat there.", svg: function () { return inRoadSVG(0); } },
      { label: "100 km", note: "In one hundred kilometres there are five station stretches.", svg: function () { return inRoadSVG(1); } },
      { label: "240 km", note: "Messages could travel up to two hundred and forty kilometres in a day. Divide by twenty. That is twelve station stretches in one day.", svg: function () { return inRoadSVG(2); } }
    ],
    hint: "Slide along the road"
  }));
})();

// ---------- AZTEC ----------
function azCitySVG() {
  let s = kScene("Tenochtitlan", "#cfe6f2", "#9bc8e0");
  s += '<rect width="400" height="210" fill="#6aa8cf"/>';
  s += '<path d="M0 70Q60 60 120 66M280 60Q340 56 400 66M0 160Q60 168 120 164M280 164Q340 170 400 160" fill="none" stroke="#9bc8e0" stroke-width="2"/>';
  s += '<ellipse cx="200" cy="112" rx="76" ry="50" fill="#d8c08a" stroke="' + "#1d2b3a" + '" stroke-width="2.6"/>';
  s += '<path d="M200 62V20M276 112H390M200 162V200" stroke="#d8c08a" stroke-width="9"/><path d="M200 62V20M276 112H390M200 162V200" stroke="' + "#1d2b3a" + '" stroke-width="1.4" stroke-dasharray="4 4"/>';
  s += '<path d="M160 96H240M160 128H240" stroke="' + "#1d2b3a" + '" stroke-width="1" opacity=".4"/>';
  s += '<path d="M196 74L200 56L204 74Z" fill="#f2ead2"/><rect x="180" y="84" width="40" height="28" fill="#e8d3a0" stroke="' + "#1d2b3a" + '" stroke-width="2.2"/><path d="M180 84L190 70H210L220 84Z" fill="#c8432f" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += '<path d="M130 112H20" stroke="#8ab0d8" stroke-width="5" stroke-dasharray="8 4"/>';
  s += bdT(200, 140, "Templo Mayor", 10) + bdT(330, 100, "causeway", 11, "middle", "#fff") + bdT(70, 104, "aqueduct", 11, "middle", "#fff");
  return s + kCap("Tenochtitlan, about 1500");
}

function azChinampaSVG() {
  let s = kScene("Chinampas", "#cfe6f2", "#9bc8e0");
  s += '<rect y="80" width="400" height="130" fill="#6aa8cf"/>';
  [[30, 96, 120], [220, 96, 150], [30, 160, 130], [220, 160, 140]].forEach(function (p) {
    s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="' + p[2] + '" height="42" rx="6" fill="#7a5a30" stroke="' + "#1d2b3a" + '" stroke-width="2.2"/>';
    for (let i = 0; i < p[2] / 18; i++) s += '<path d="M' + (p[0] + 10 + i * 18) + " " + (p[1] + 34) + "V" + (p[1] + 10) + '" stroke="#5a9a3a" stroke-width="4"/>';
  });
  s += '<path d="M170 170Q190 180 220 170L214 184H180Z" fill="#a0733a" stroke="' + "#1d2b3a" + '" stroke-width="2"/>';
  s += bdT(200, 76, "raised, flooded fields and canals", 12);
  return s + kCap("Chinampas");
}

function azBeansSVG(k) {
  const titles = ["A turkey hen: 100 beans", "A canoe of water: 100 beans", "A hen and a canoe: 200 beans"];
  let s = kScene(titles[k], "#f6f0d8", "#e8d9a8");
  const pile = function (x, y) { let o = ""; for (let i = 0; i < 10; i++) o += '<ellipse cx="' + (x + (i % 5) * 10) + '" cy="' + (y + Math.floor(i / 5) * 8) + '" rx="5" ry="3.4" fill="#7a4a2a" stroke="' + "#1d2b3a" + '" stroke-width="1"/>'; return o; };
  const bean100 = function (x, y) { let o = ""; for (let i = 0; i < 10; i++) o += pile(x + (i % 5) * 0, y + i * 0).slice(0, 0); return '<rect x="' + x + '" y="' + y + '" width="64" height="36" rx="8" fill="#a0733a" stroke="' + "#1d2b3a" + '" stroke-width="2"/>' + bdT(x + 32, y + 22, "100", 13, "middle", "#fff"); };
  const hen = function (x) { return '<g transform="translate(' + x + ',120)"><ellipse cx="0" cy="0" rx="26" ry="18" fill="#d9a05a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><circle cx="20" cy="-18" r="9" fill="#d9a05a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/></g>'; };
  const canoe = function (x) { return '<g transform="translate(' + x + ',124)"><path d="M-34 -6H34L22 12H-22Z" fill="#a0733a" stroke="' + "#1d2b3a" + '" stroke-width="2.4"/><path d="M-26 -6Q0 -22 26 -6" fill="#6aa8cf" stroke="' + "#1d2b3a" + '" stroke-width="2"/></g>'; };
  if (k === 0) s += bean100(70, 100) + hen(250);
  if (k === 1) s += bean100(70, 100) + canoe(250);
  if (k === 2) s += bean100(40, 64) + bean100(40, 112) + hen(210) + canoe(310);
  return s + kCap(titles[k]);
}

(function () {
  const az = "his-aztec";
  const e = baEarth([99.1, -19.4], -99.1, 19.4, "The Earth with Mexico facing us");
  ixInsertBefore(az, "You are in Tenochtitlan, in Mexico", zoomBeat({
    say: "Fly to the Aztec capital. Tap the red zoom buttons to go from space down to a floating field.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. The Aztec capital stood in Mexico. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -99.1, lat: 19.4, go: "land", label: "Mexico" }] },
      land: {
        parent: "earth", title: "Mexico", say: "Tenochtitlan stood on an island in a lake. Today Mexico City stands on the same spot. This is a modern map, and the lake is not drawn.",
        mapCfg: { region: "mexico", alt: "Map of central Mexico", land: "#efe0b0", labels: [{ t: "Gulf of Mexico", lon: -95.2, lat: 22.2, k: "sea" }, { t: "Pacific Ocean", lon: -101.2, lat: 16.7, k: "sea" }],
          marks: [{ lon: -99.13, lat: 19.43, kind: "star", t: "Tenochtitlan", dx: -10, dy: 4, anchor: "end" }] },
        pins: [{ lon: -99.13, lat: 19.43, go: "city", label: "Tenochtitlan" }]
      },
      city: {
        parent: "land", title: "Tenochtitlan", svg: azCitySVG, say: "It stood on an island in a lake. About 1500 between 200,000 and 250,000 people lived there.",
        pins: [{ x: 330, y: 112, label: "Causeways", text: "Three long causeways joined the island to the shore. People and goods walked along them." },
          { x: 70, y: 112, label: "The aqueduct", text: "Lake water was salty, so fresh water was a problem. A stone aqueduct brought drinking water from springs near Chapultepec Hill." },
          { x: 200, y: 98, label: "Templo Mayor", text: "At its heart stood the Templo Mayor, the great temple. It had two shrines, one to Huitzilopochtli and one to Tlaloc, the god of rain." },
          { x: 150, y: 150, go: "field", label: "A floating field" }]
      },
      field: {
        parent: "city", title: "Chinampas", svg: azChinampaSVG, say: "Tenochtitlan was surrounded by water. Where could farmers grow food? They made chinampas.",
        pins: [{ x: 90, y: 118, label: "Chinampas", text: "Chinampas were raised and flooded fields. They greatly increased how much food the Aztecs could grow." },
          { x: 200, y: 178, label: "Canals", text: "Large canals crisscrossed the city, so people could move around by water." }]
      }
    }
  }));
  ixInsertBefore(az, "How did they pay? Cacao beans", ixSlide({
    say: "Pay with cacao beans. Slide through three purchases.",
    stops: [
      { label: "A hen", note: "Cacao beans were used as small money. One hundred cacao beans could buy a turkey hen.", svg: function () { return azBeansSVG(0); } },
      { label: "A canoe of water", note: "One hundred cacao beans could also buy a canoe of fresh water.", svg: function () { return azBeansSVG(1); } },
      { label: "Both", note: "A turkey hen and a canoe of water together cost 200 beans.", svg: function () { return azBeansSVG(2); } }
    ],
    hint: "Slide through the purchases"
  }));
})();
