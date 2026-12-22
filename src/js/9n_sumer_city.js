// Ancient Sumer, levels 6 and 7: city-states and rulers, canals and the shaduf. Code-drawn sketches. Every claim has a source in the topic's list.

function smBase(cap, top, bot) { return kScene(cap, top || "#f6e3b4", bot || "#fbf0d2"); }

function citiesMapSVG() {
  const c = [
    ["Kish", 160, 64, 1], ["Nippur", 210, 100, 1], ["Umma", 300, 108, 0], ["Lagash", 326, 148, 0], ["Uruk", 214, 144, 1], ["Ur", 118, 160, 1], ["Eridu", 168, 188, 1]
  ];
  let s = smBase("City-states between two rivers") + '<rect x="0" y="40" width="400" height="170" fill="#e8d49c"/>';
  s += river("M120 40C150 80 190 120 232 170S270 200 290 210", 6) + river("M64 40C100 88 112 130 140 170S176 200 196 210", 6);
  c.forEach(function (p, i) {
    s += '<g data-seq="' + i + "/" + c.length + '" data-rise="6" data-ms="520"><rect x="' + (p[1] - 9) + '" y="' + (p[2] - 8) + '" width="18" height="14" rx="2" fill="#c9a06a" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<path d="M' + (p[1] - 9) + " " + (p[2] - 8) + "v-4h4v4h4v-4h4v4h4v-4h2v4" + '" fill="none" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<text class="svgt" x="' + (p[3] ? p[1] - 14 : p[1] + 14) + '" y="' + (p[2] + 4) + '" text-anchor="' + (p[3] ? "end" : "start") + '" style="font-size:12px">' + p[0] + "</text></g>";
  });
  return s + '<text class="svgt" x="392" y="62" text-anchor="end" style="font-size:11px">Tigris and Euphrates rivers</text><text class="svgt" x="392" y="204" text-anchor="end" style="font-size:10px">Not to scale</text>' + kCap("Walled cities, each with its own ruler");
}

function fightSVG() {
  let s = smBase("Quarrel over water and land") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<path d="M0 172H400" stroke="#6bbbea" stroke-width="12"/><path d="M0 172H400" stroke="#2f7fc0" stroke-width="2" opacity=".6"/>';
  [[50, "#c9a06a"], [330, "#b88a5a"]].forEach(function (t) {
    s += '<rect x="' + (t[0] - 34) + '" y="76" width="68" height="74" fill="' + t[1] + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + (t[0] - 34) + " 76v-8h9v8h9v-8h9v8h9v-8h9v8h9v-8" + '" fill="none" stroke="' + INK + '" stroke-width="1.8"/>';
  });
  s += '<g data-seq="0/3" data-rise="6" data-ms="600"><rect x="192" y="120" width="16" height="40" rx="3" fill="#8a8f98" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="700">' + kFigure(140, 150, 0.8, { item: "spear", hat: "helmet", robe: "#f2ead6", trim: "#2f5fd0", dir: 1 }) + "</g>";
  s += '<g data-seq="2/3" data-rise="8" data-ms="700">' + kFigure(262, 150, 0.8, { item: "spear", hat: "helmet", robe: "#f2ead6", trim: "#c8432f", dir: -1 }) + "</g>";
  return s + pill(200, 112, "Border", 12) + pill(200, 196, "Canal", 12) + kCap("Two city-states, one canal");
}

function standardSVG() {
  let s = smBase("Standard of Ur", "#efe4cf", "#f7efde") + '<rect x="26" y="34" width="150" height="128" rx="6" fill="#26418a" stroke="' + INK + '" stroke-width="2.2"/><rect x="224" y="34" width="150" height="128" rx="6" fill="#26418a" stroke="' + INK + '" stroke-width="2.2"/>';
  [0, 1, 2].forEach(function (r) {
    const y = 40 + r * 40;
    s += '<g data-seq="' + r + '/6" data-rise="6" data-ms="500"><rect x="32" y="' + y + '" width="138" height="34" rx="3" fill="#efe4cf" stroke="' + INK + '" stroke-width="1.2"/>' +
      [0, 1, 2, 3].map(function (k) { return '<circle cx="' + (50 + k * 30) + '" cy="' + (y + 17) + '" r="' + (r === 2 ? 7 : 6) + '" fill="#b8553a" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + (50 + k * 30) + " " + (y + 24) + "v8" + '" stroke="' + INK + '" stroke-width="2"/>'; }).join("") + "</g>";
    s += '<g data-seq="' + (r + 3) + '/6" data-rise="6" data-ms="500"><rect x="230" y="' + y + '" width="138" height="34" rx="3" fill="#efe4cf" stroke="' + INK + '" stroke-width="1.2"/>' +
      [0, 1, 2, 3, 4].map(function (k) { return '<rect x="' + (242 + k * 24) + '" y="' + (y + 8) + '" width="12" height="20" rx="3" fill="#4f9a3a" stroke="' + INK + '" stroke-width="1.2"/>'; }).join("") + "</g>";
  });
  return s + pill(101, 184, "War side", 13) + pill(299, 184, "Peace side", 13) + kCap("Two inlaid panels of shell, limestone and lapis lazuli");
}

function smPeriodsSVG() {
  const rows = [["Uruk period", 4000, 3100, "#17856b", "first cities"], ["Early Dynastic", 2900, 2350, "#2f5fd0", "city-state kings"], ["Akkadian Empire", 2334, 2154, "#c8761f", "Sargon unites the cities"], ["Ur III", 2112, 2004, "#8a4a9e", "Ur rules again"]];
  const xOf = function (y) { return 28 + (4000 - y) / 2100 * 344; };
  let s = smBase("Sumer in time (BCE, rounded)", "#f5ecd5", "#faf4e2");
  rows.forEach(function (r, i) {
    const y = 38 + i * 40;
    s += '<g data-seq="' + i + '/4" data-rise="8" data-ms="700"><rect x="' + xOf(r[1]) + '" y="' + y + '" width="' + (xOf(r[2]) - xOf(r[1])) + '" height="26" rx="7" fill="' + r[3] + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<text class="svgt" x="' + (xOf(r[1]) > 200 ? xOf(r[1]) - 6 : xOf(r[2]) + 6) + '" y="' + (y + 18) + '" text-anchor="' + (xOf(r[1]) > 200 ? "end" : "start") + '" style="font-size:12px">' + r[0] + ": " + r[4] + "</text></g>";
  });
  s += '<path d="M28 204H372" stroke="' + INK + '" stroke-width="2"/>';
  [4000, 3500, 3000, 2500, 2000].forEach(function (y) { s += '<path d="M' + xOf(y) + ' 200v8" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="' + xOf(y) + '" y="200" text-anchor="middle" style="font-size:10px" dy="-3">' + y + "</text>"; });
  return s + kCap("Dates are rounded and sources differ a little");
}

function urukSVG() {
  let s = smBase("Uruk", "#f8e4b4", "#fdf1d0") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<path d="M20 150V104H380V150" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(function (k) { return '<rect x="' + (20 + k * 22.5) + '" y="96" width="12" height="9" fill="#c9a06a" stroke="' + INK + '" stroke-width="1.4"/>'; }).join("");
  s += '<g data-seq="0/3" data-rise="10" data-ms="800"><rect x="150" y="76" width="100" height="28" fill="#b8553a" stroke="' + INK + '" stroke-width="2"/><rect x="170" y="56" width="60" height="20" fill="#c46a46" stroke="' + INK + '" stroke-width="2"/><rect x="184" y="42" width="32" height="14" fill="#d98a5a" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/3" data-rise="6" data-ms="600">' + kFigure(90, 176, 0.8, { robe: "#f2ead6", trim: "#2f5fd0", item: "basket" }) + "</g><g data-seq=\"2/3\" data-rise=\"6\" data-ms=\"600\">" + kFigure(300, 176, 0.8, { robe: "#f2ead6", trim: "#c8432f", item: "jar", dir: -1 }) + "</g>";
  return s + pill(318, 78, "Temple of Inanna", 12) + kCap("A wall around the first true city");
}

function canalSVG() {
  let s = smBase("Canals bring water to fields", "#f4e7bf", "#faf2d8") + '<rect x="0" y="86" width="400" height="124" fill="#d4b26e"/>';
  s += '<path d="M0 62C60 40 140 58 200 70S340 88 400 66V92C340 112 260 112 200 100S60 78 0 94Z" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/>';
  [[80, 150, 120], [200, 150, 220], [320, 150, 330]].forEach(function (c, i) {
    s += '<g data-seq="' + i + '/6" data-rise="0" data-ms="900" data-grow="0.05" data-bx="' + c[0] + '" data-by="104"><path d="M' + c[0] + " 98V" + c[1] + '" stroke="#6bbbea" stroke-width="9"/><path d="M' + c[0] + " 98V" + c[1] + '" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".5"/></g>';
    s += '<g data-seq="' + (i + 3) + '/6" data-rise="8" data-ms="700">' + [-24, -12, 0, 12, 24].map(function (dx) { return '<path d="M' + (c[0] + dx) + " 196v-26" + '" stroke="#b8963a" stroke-width="3"/><ellipse cx="' + (c[0] + dx) + '" cy="166" rx="3" ry="7" fill="#e5c25a" stroke="' + INK + '" stroke-width="1"/>'; }).join("") + "</g>";
  });
  return s + pill(200, 52, "River", 12) + pill(80, 140, "Canal", 11) + pill(320, 140, "Canal", 11) + kCap("Dry land turns into barley fields");
}

function barleySVG() {
  let s = smBase("From barley to bread and beer", "#f6ead0", "#fbf3df") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<g data-seq="0/3" data-rise="10" data-ms="700">' + [-18, -6, 6, 18].map(function (dx) { return '<path d="M' + (80 + dx) + ' 168V92" stroke="#b8963a" stroke-width="4"/>' + [0, 1, 2, 3, 4].map(function (k) { return '<ellipse cx="' + (80 + dx + (k % 2 ? 4 : -4)) + '" cy="' + (96 + k * 9) + '" rx="3.5" ry="6" fill="#e5c25a" stroke="' + INK + '" stroke-width="1"/>'; }).join(""); }).join("") + "</g>";
  s += '<g data-seq="1/3" data-rise="10" data-ms="700"><ellipse cx="200" cy="140" rx="48" ry="14" fill="#e2b66a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="200" cy="134" rx="40" ry="9" fill="#efc984" stroke="' + INK + '" stroke-width="1.4"/></g>';
  s += '<g data-seq="2/3" data-rise="10" data-ms="700"><path d="M306 100h36l6 10v34q0 14-24 14t-24-14v-34Z" fill="#b8553a" stroke="' + INK + '" stroke-width="2"/><path d="M308 118h32" stroke="#efe4cf" stroke-width="3"/></g>';
  return s + pill(80, 68, "Barley", 13) + pill(200, 176, "Flatbread", 13) + pill(324, 76, "Beer", 13) + kCap("Barley fed people and paid them");
}

function gateSVG(open) {
  let s = smBase(open ? "Gate open" : "Gate shut", "#f4e7bf", "#faf2d8") + '<rect x="0" y="100" width="400" height="110" fill="#d4b26e"/>';
  s += '<rect x="0" y="86" width="400" height="26" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/>';
  s += '<rect x="180" y="86" width="40" height="26" fill="#a67840" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M200 112V200" stroke="#6bbbea" stroke-width="' + (open ? 16 : 3) + '"/>';
  s += '<rect x="190" y="' + (open ? 62 : 86) + '" width="20" height="26" fill="#8a5a2b" stroke="' + INK + '" stroke-width="2"/>';
  if (open) s += '<g data-seq="0/2" data-rise="0" data-ms="800" data-grow="0.1" data-bx="200" data-by="130"><path d="M200 130V196" stroke="#2f7fc0" stroke-width="4" stroke-dasharray="6 8"/></g>';
  s += '<g>' + kFigure(120, 184, 0.8, { robe: "#f2ead6", trim: "#4f9a3a", item: "basket" }) + "</g>";
  return s + pill(300, 70, "Reed and mud dam", 12) + kCap(open ? "Gate lifted, water runs to the field" : "Gate down, water held back");
}

function shadufSVG(k) {
  let s = smBase(["Dip the bucket", "Swing the pole", "Pour into the field channel"][k - 1], "#f4e7bf", "#faf2d8") + '<rect x="0" y="130" width="400" height="80" fill="#d4b26e"/>';
  s += '<rect x="0" y="130" width="130" height="26" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/><rect x="280" y="130" width="120" height="14" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path d="M205 146V70" stroke="#8a5a2b" stroke-width="8"/><path d="M205 146V70" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  const ang = [-14, 0, 14][k - 1];
  s += '<g transform="rotate(' + ang + " 205 72)" + '"><path d="M120 72H275" stroke="#a67840" stroke-width="7" stroke-linecap="round"/><path d="M120 72H275" stroke="' + INK + '" stroke-width="1.2" fill="none"/>' +
    '<path d="M122 72V' + (k === 1 ? 128 : 102) + '" stroke="' + INK + '" stroke-width="2"/><path d="M114 ' + (k === 1 ? 126 : 100) + "h16l-3 14h-10Z" + '" fill="#8a5a2b" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<circle cx="272" cy="82" r="11" fill="#8a8f98" stroke="' + INK + '" stroke-width="2"/></g>';
  if (k === 3) s += '<g data-seq="0/1" data-rise="0" data-ms="700" data-grow="0.1" data-bx="300" data-by="120"><path d="M130 100Q215 90 290 126" fill="none" stroke="#2f7fc0" stroke-width="3" stroke-dasharray="5 6"/></g>';
  s += kFigure(236, 184, 0.9, { robe: "#f2ead6", trim: "#2f5fd0" });
  return s + pill(66, 120, "Canal", 11) + pill(340, 120, "Field", 11) + kCap(["Dip the bucket", "Swing the pole", "Pour into the field channel"][k - 1]);
}

function shadufSteps() {
  return [
    { cap: "A shaduf is a long pole balanced on an upright. A bucket hangs from one end. A farmer pulls that end down and the bucket dips into the canal.", svg: shadufSVG(1) },
    { cap: "A heavy weight sits on the other end, so the farmer does not have to lift all the water alone. The weight helps swing the full bucket up.", svg: shadufSVG(2) },
    { cap: "The pole swings round and the farmer tips the water into a higher channel that runs to the field. Shadufs like this were used in Mesopotamia from about 3000 BCE.", svg: shadufSVG(3) }
  ];
}

function grainWageSVG(n) {
  n = n || 5;
  let s = smBase("A day's pay in grain", "#f6ead0", "#fbf3df");
  [1, 2, 3, 4, 5].slice(0, n).forEach(function (d, i) {
    const x = 40 + i * 66;
    s += '<g data-seq="' + i + "/" + n + '" data-rise="8" data-ms="600"><path d="M' + (x - 22) + " 150Q" + (x - 28) + " 110 " + x + " 100Q" + (x + 28) + " 110 " + (x + 22) + ' 150Z" fill="#d9bd84" stroke="' + INK + '" stroke-width="2"/>' +
      '<text class="svgt" x="' + x + '" y="136" text-anchor="middle" style="font-size:14px">10 L</text><text class="svgt" x="' + x + '" y="172" text-anchor="middle" style="font-size:12px">Day ' + d + "</text></g>";
  });
  return s + pill(200, 56, n + " days of work: " + n + " x 10 = " + n * 10 + " litres", 14) + kCap("Barley paid the workers");
}

(function () {
  const SU = TOPICS.filter(function (t) { return t.id === "his-sumer"; })[0];
  SU.sources.push(
    { id: "WHE-ED", text: "World History Encyclopedia, Early Dynastic Period (Mesopotamia): from about 2900 to 2350 BCE; Sumer was never one political entity but many independent city-states with their own rulers; city-states fought over farmland and water rights; rulers changed from priest-kings (ensi) to kings (lugal, meaning big man) (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Early_Dynastic_Period_(Mesopotamia)/" },
    { id: "WHE-MESO", text: "World History Encyclopedia, Mesopotamia: Uruk period about 4000 to 3100 BCE with the first cities; Early Dynastic about 2900 to 2334 BCE; Akkadian Empire 2334 to 2154 BCE under Sargon; Ur III about 2112 to 2004 BCE; Sumerian homes were reed bundles or sun-dried brick because the south had little stone or timber (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Mesopotamia/" },
    { id: "WHE-URUK", text: "World History Encyclopedia, Uruk: at modern Warka in Iraq; the first true city and birthplace of writing; among the largest cities in the world about 4100 to 3000 BCE; the Eanna district was sacred to the goddess Inanna; a great wall was said to be built by Gilgamesh (checked 22 Dec 2026).", url: "https://www.worldhistory.org/uruk/" },
    { id: "BM-STANDARD", text: "British Museum, Standard of Ur: two inlaid panels, War and Peace, of shell, red limestone and lapis lazuli set in bitumen; found by Leonard Woolley in the Royal Cemetery at Ur about 2600 to 2300 BC; its original use is not known (checked 22 Dec 2026).", url: "https://www.britishmuseum.org/collection/object/W_1928-1010-3" },
    { id: "WHE-AGRI", text: "World History Encyclopedia, Agriculture: Mesopotamian farmers irrigated with small canals and shadufs, crane-like water lifts in use from about 3000 BCE; barley was the main grain and was widely used as payment (checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/9/" },
    { id: "HIST-INV", text: "History.com, Sumerians' inventions: canals were fitted with dams of reed, palm and mud, and gates controlled the flow of water (checked 22 Dec 2026).", url: "https://www.history.com/articles/sumerians-inventions-mesopotamia" },
    { id: "PENN-CITY", text: "Penn Museum Expedition, Mesopotamian City Life: a day's labour could be paid about 10 litres of grain; silver was weighed out in shekels; mothers ground grain at home (checked 22 Dec 2026).", url: "https://www.penn.museum/sites/expedition/mesopotamia/" }
  );

  SU.levels.push({
    n: 6,
    think: "compare",
    skill: "city-states-and-rulers",
    lesson: [
      {
        say: "Sumer was not one country. It was a group of city-states in the south of Mesopotamia, between the Tigris and Euphrates rivers. Each city-state had its own walls and its own ruler. Kish, Uruk, Ur, Nippur, Umma and Lagash were among them.",
        svg: citiesMapSVG(),
        predict: {
          q: "How many kings ruled all of Sumer together?",
          options: ["None. Each city-state had its own ruler", "One king ruled all of it", "Two kings shared it"],
          correct: 0,
          why: "Sumer was never one political unit. It was many independent city-states."
        },
        fact: "Sumer was never one country. It was many independent city-states, each with its own ruler.",
        words: [["city-state", "a city and the land around it, ruled on its own like a small country"]],
        spots: [SF(0.45, 0.24, "Kish", "Kish was one of the walled centres of Sumer."), SF(0.48, 0.72, "Uruk", "Uruk is often called the first true city."), SF(0.38, 0.86, "Ur", "Ur was a great city in the south.")]
      },
      {
        say: "Who ruled a city-state? Early on a priest-ruler called an ensi was in charge. Later kings took over. A king was called a lugal, which means big man. Each city-state still had its own ruler.",
        svg: chainSVG(["An ensi, a priest-ruler, led early cities", "Later a lugal, a big man, ruled", "Each city-state kept its own ruler"]),
        predict: {
          q: "What does the Sumerian word lugal mean?",
          options: ["Big man, or king", "Water gate", "Clay tablet"],
          correct: 0,
          why: "Lugal is the Sumerian word for king. It means big man."
        },
        fact: "Rulers changed from priest-rulers called ensi to kings called lugal, a word that means big man.",
        words: [["ensi", "a Sumerian priest-ruler of a city"], ["lugal", "a Sumerian king, meaning big man"]]
      },
      {
        say: "City-states often quarrelled. Farmland and water were worth fighting for. If one city dug a canal or moved a boundary, its neighbour might object. Quarrels over borders and water could turn into wars.",
        svg: fightSVG(),
        predict: {
          q: "Why did Sumerian city-states often fight each other?",
          options: ["For farmland and water", "To get stone for pyramids", "To win a trip to the sea"],
          correct: 0,
          why: "City-states fought over fertile land and water rights."
        },
        fact: "City-states fought over farmland and water rights.",
        words: [["boundary", "a line where one place ends and the next begins"]]
      },
      {
        say: "We know about war and peace in Ur from a famous object. It was found in a royal grave by Leonard Woolley. It has two main sides, one for war and one for peace. Shell, red limestone and lapis lazuli are set in black bitumen. Nobody knows for sure what it was used for.",
        svg: standardSVG(),
        fact: "The Standard of Ur has a War side and a Peace side. It was found in a royal grave at Ur. Its use is not known.",
        words: [["lapis lazuli", "a deep blue stone"], ["bitumen", "a black sticky tar used as glue"]],
        spots: [SF(0.25, 0.4, "War side", "One side shows war. The original wood has rotted, so the way it was put together is a best guess."), SF(0.75, 0.4, "Peace side", "The other side shows peace.")]
      },
      {
        say: "When did all this happen? Historians split early Sumer into periods. The Uruk period saw the first cities. In the Early Dynastic period the city-states had their own kings. Then Sargon of Akkad joined them in one empire. Later Ur ruled again. The dates are rounded and sources differ a little.",
        svg: smPeriodsSVG(),
        fact: "Uruk period about 4000 to 3100 BCE. Early Dynastic about 2900 to 2350 BCE. Akkadian Empire 2334 to 2154 BCE. Ur III about 2112 to 2004 BCE.",
        words: [["empire", "many lands and peoples ruled by one king"], ["BCE", "before the common era, counting years backwards"]]
      },
      {
        say: "Uruk shows how big a city-state could become. It stood where the village of Warka is today in Iraq. It is often called the first true city. Its great wall was said to be built by the hero Gilgamesh. Its goddess was Inanna.",
        svg: urukSVG(),
        predict: {
          q: "In which modern country did Uruk stand?",
          options: ["Iraq", "Egypt", "Greece"],
          correct: 0,
          why: "Uruk was in what is now Iraq."
        },
        fact: "Uruk stood in modern Iraq and is often called the first true city. Its wall was said to be built by Gilgamesh.",
        words: [["patron", "a god or person who protects something"]]
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Who ruled the city-states?",
        hint: "Think about ensi, lugal, water and walls.",
        cases: [
          {
            story: "Check how Sumer was ruled.",
            slots: [
              { lead: "Sumer was made of many independent...", a: "city-states", w: [{ t: "pyramids", tag: "word-guess" }, { t: "oceans", tag: "word-guess" }], hint: "Each had its own wall." },
              { lead: "A Sumerian king was called a...", a: "lugal", w: [{ t: "ensi", tag: "role-swap" }, { t: "pharaoh", tag: "civ-mix" }], hint: "It means big man." },
              { lead: "A priest-ruler was called an...", a: "ensi", w: [{ t: "lugal", tag: "role-swap" }, { t: "scribe", tag: "role-swap" }], hint: "Earlier than kings." },
              { lead: "City-states often fought over farmland and...", a: "water", w: [{ t: "pyramids", tag: "civ-mix" }, { t: "paper", tag: "silly-guess" }], hint: "Canals needed it." }
            ]
          },
          {
            story: "Check the times and the places of the Sumerian cities.",
            slots: [
              { lead: "The first true city is often said to be...", a: "Uruk", w: [{ t: "London", tag: "place-swap" }, { t: "Memphis", tag: "place-swap" }], hint: "Gilgamesh ruled here." },
              { lead: "Uruk was in what is now...", a: "Iraq", w: [{ t: "Mexico", tag: "place-swap" }, { t: "Spain", tag: "place-swap" }], hint: "Between two rivers." },
              { lead: "The Standard of Ur was found by Leonard...", a: "Woolley", w: [{ t: "Carter", tag: "name-swap" }, { t: "Layard", tag: "name-swap" }], hint: "He dug at Ur." },
              { lead: "Sargon of Akkad joined the cities into an...", a: "empire", w: [{ t: "island", tag: "word-guess" }, { t: "orchard", tag: "word-guess" }], hint: "One king, many cities." }
            ]
          }
        ]
      }
    },
    quiz: [
      Q("Was Sumer ruled by a single king over all its cities?", "No. It had many city-states with their own rulers", [["Yes. One pharaoh ruled it all", "ruler-mix"], ["Yes. One queen ruled it from Ur", "false-certainty"]], "Sumer was never one political entity. Each city-state had its own ruler.", "WHE-ED"),
      Q("What did the Sumerian word lugal mean?", "Big man, or king", [["River gate", "word-guess"], ["Clay seal", "word-guess"]], "Lugal means big man. It was the Sumerian word for king.", "WHE-ED"),
      Q("What did Sumerian city-states often fight over?", "Farmland and water", [["Pyramids and mummies", "civ-mix"], ["Football grounds", "silly-guess"]], "City-states fought over fertile land and water rights.", "WHE-ED"),
      Q("What does the Standard of Ur show on its two main sides?", "War and peace", [["Day and night", "word-guess"], ["Farming and fishing only", "word-guess"]], "The two inlaid panels are called War and Peace.", "BM-STANDARD"),
      Q("Which empire joined many Sumerian cities under Sargon from 2334 BCE?", "The Akkadian Empire", [["The Roman Empire", "civ-mix"], ["The Inca Empire", "civ-mix"]], "The Akkadian Empire was founded by Sargon in 2334 BCE.", "WHE-MESO", true),
      Q("Which city is often called the first true city?", "Uruk", [["Athens", "place-swap"], ["Rome", "place-swap"]], "Uruk is called the first true city and was among the largest in the world.", "WHE-URUK")
    ]
  });

  SU.levels.push({
    n: 7,
    think: "sequence",
    skill: "irrigation-and-barley",
    lesson: [
      {
        say: "Southern Mesopotamia gets little rain. But two big rivers flow through it. Farmers dug canals that carried river water to the fields. Dry land became barley fields.",
        svg: canalSVG(),
        predict: {
          q: "What carried river water to the Sumerian fields?",
          options: ["Canals", "Pyramids", "Roads"],
          correct: 0,
          why: "Farmers dug canals so river water could reach their fields."
        },
        fact: "Sumerian farmers irrigated their fields with canals dug from the Tigris and Euphrates.",
        words: [["irrigation", "bringing water to fields through channels"], ["canal", "a channel dug for water"]],
        spots: [SF(0.2, 0.62, "Canal", "A canal carried water from the river toward the fields."), SF(0.8, 0.82, "Barley", "Barley was the main grain.")]
      },
      {
        say: "Canals had dams made of reeds, palm and mud. Gates could be lifted or put down. Lift the gate and water runs to the field. Put it down and the water stays in the canal.",
        svg: gateSVG(true),
        predict: {
          q: "What does a gate in a canal do?",
          options: ["Controls how much water flows", "Makes the water salty", "Stops the sun"],
          correct: 0,
          why: "Gates in the dams controlled the flow of water."
        },
        fact: "Dams of reed, palm and mud had gates that controlled the flow of water.",
        words: [["dam", "a wall that holds water back"], ["gate", "a part you can open or shut to let water through"]]
      },
      {
        say: "Water also had to be lifted. A farmer used a shaduf. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: shadufSteps() }); },
        fact: "A shaduf is a pole with a bucket and a weight. Shadufs were used in Mesopotamia from about 3000 BCE.",
        words: [["shaduf", "a pole with a bucket on one end and a weight on the other, used to lift water"], ["counterweight", "a heavy weight that balances a load"]]
      },
      {
        say: "Most fields grew barley. Barley made flatbread. It was also used to make beer. Barley could be stored in sacks and was used to pay people.",
        svg: barleySVG(),
        fact: "Barley was the main grain. It was widely used as payment.",
        words: [["barley", "a grain used for bread, beer and wages"], ["surplus", "more than people need right now"]]
      },
      {
        say: "Here is a wage sum. A day's work could be paid about 10 litres of grain. After 5 days of work a worker earns 5 times 10, which is 50 litres. After 10 days it would be 100 litres.",
        svg: grainWageSVG(),
        predict: {
          q: "A worker earns 10 litres a day. How many litres after 5 days?",
          options: ["50 litres", "15 litres", "105 litres"],
          correct: 0,
          why: "5 times 10 is 50 litres."
        },
        fact: "A day's labour could be paid about 10 litres of grain. Silver was weighed, not counted as coins.",
        words: [["wage", "pay for work"], ["litre", "a unit for measuring liquids and grain"]]
      },
      {
        say: "Put it in order. Canals bring the water. Barley grows in dry land. Extra grain feeds people who are not farming. So cities can grow. Without the water there is no barley, and without barley there are no big cities.",
        svg: chainSVG(["Canals bring river water", "Barley grows on dry land", "Spare grain feeds other workers", "Cities can grow"]),
        fact: "Irrigation gave a surplus of barley and dates, which let cities grow.",
        words: [["surplus", "more than people need right now"]]
      }
    ],
    do: {
      engine: "predict",
      cfg: {
        title: "Water and wages",
        beats: [
          {
            say: "The canal gate is down. The field is dry.",
            svg: gateSVG(false),
            reveal: gateSVG(true),
            predict: { q: "What happens when the gate is lifted?", options: ["Water runs to the field", "The canal dries up", "The barley turns to silver"], correct: 0, why: "A lifted gate lets canal water run to the field." }
          },
          {
            say: "A worker has earned 10 litres of grain each day for three days.",
            svg: grainWageSVG(1),
            reveal: grainWageSVG(3),
            predict: { q: "How many litres after 3 days?", options: ["30 litres", "13 litres", "300 litres"], correct: 0, why: "3 times 10 is 30 litres." }
          }
        ]
      }
    },
    quiz: [
      Q("Why did Sumerian farmers dig canals?", "To bring river water to dry fields", [["To keep the river out", "cause-swap"], ["To make a road for carts", "cause-swap"]], "Little rain fell, so canals carried river water to the fields.", "NG-SUMER"),
      Q("What did the gates in a canal dam control?", "How much water flowed through", [["Who could walk past", "silly-guess"], ["How warm the water was", "silly-guess"]], "Gates controlled the flow of water.", "HIST-INV"),
      Q("What is a shaduf used for?", "Lifting water with a pole and bucket", [["Grinding grain", "tool-guess"], ["Writing on clay", "tool-guess"]], "A shaduf lifts water. Its pole has a bucket at one end and a weight at the other.", "WHE-AGRI"),
      Q("Which grain was the main crop and often used as payment?", "Barley", [["Rice", "crop-mix"], ["Maize", "crop-mix"]], "Barley was the main grain and was widely used as payment.", "WHE-AGRI"),
      Q("A worker is paid 10 litres of grain a day. How much after 4 days?", "40 litres", [["14 litres", "number-swap"], ["104 litres", "number-swap"]], "4 times 10 is 40 litres.", "PENN-CITY"),
      Q("Which Sumerian writing tool was made from a reed?", "A stylus", [["A pencil", "tool-guess"], ["A quill", "tool-guess"]], "The stylus was cut from a reed.", "USH-SUMER", true)
    ]
  });
})();
