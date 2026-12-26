// Batch C: the classical world. Greece, Rome and Zhou to Han China.
// Every fact below comes from the sources already listed in each stop. Reconstructions are labelled as ideas.

const BC_INK = "#1d2b3a";

function bcT(x, y, t, size, anchor, fill) {
  return '<text class="svgt" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '" style="font-size:' + (size || 11) + "px" + (fill ? ";fill:" + fill : "") + '">' + t + "</text>";
}

function bcColumns(x0, x1, y, h, n, fill) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * i / (n - 1);
    s += '<rect x="' + (x - 5) + '" y="' + y + '" width="10" height="' + h + '" fill="' + fill + '" stroke="' + BC_INK + '" stroke-width="1.6"/>';
    s += '<rect x="' + (x - 7) + '" y="' + (y - 4) + '" width="14" height="4" fill="' + fill + '" stroke="' + BC_INK + '" stroke-width="1.4"/>';
  }
  return s;
}

// ---------- GREECE ----------
function grAthensSVG() {
  let s = kScene("Athens", "#cfe6f2", "#e8d9a8");
  s += '<rect y="150" width="400" height="60" fill="#d8c88a"/>';
  s += '<path d="M20 150Q50 108 100 104Q140 104 170 150Z" fill="#b9a56c" stroke="' + BC_INK + '" stroke-width="2.4"/>';
  s += '<path d="M190 150Q214 70 262 66H312Q352 70 376 150Z" fill="#c9b27a" stroke="' + BC_INK + '" stroke-width="2.4"/>';
  s += '<rect x="226" y="52" width="104" height="14" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>' + bcColumns(234, 322, 36, 16, 7, "#f2ead2");
  s += '<path d="M226 36L278 30L330 36Z" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>';
  s += bcT(284, 100, "the Acropolis", 12);
  s += bcT(96, 134, "the Pnyx", 12);
  s += '<path d="M60 112L80 106M110 108L130 112" stroke="' + BC_INK + '" stroke-width="2"/>';
  s += bcT(72, 80, "west", 11, "middle");
  s += '<path d="M60 88H40M40 88l6 -4v8z" stroke="' + BC_INK + '" fill="' + BC_INK + '" stroke-width="2"/>';
  for (let i = 0; i < 10; i++) s += '<rect x="' + (24 + i * 36) + '" y="' + (164 + (i % 2) * 12) + '" width="26" height="14" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="1.4"/>';
  s += bcT(200, 207, "houses of the city below", 10);
  return s + kCap("Athens, about 430 BC");
}

function grParthenonSVG(stage) {
  const k = stage == null ? 4 : stage;
  let s = kScene("The Parthenon", "#cfe6f2", "#e8d9a8");
  s += '<path d="M0 176Q120 160 200 166T400 170V210H0Z" fill="#b9a56c" stroke="' + BC_INK + '" stroke-width="2.4"/>';
  if (k === 0) {
    s += '<path d="M70 166H330" stroke="' + BC_INK + '" stroke-width="2" stroke-dasharray="6 4"/>' + '<rect x="90" y="84" width="220" height="82" fill="none" stroke="' + BC_INK + '" stroke-width="2.4" stroke-dasharray="6 5"/>';
    s += bcT(200, 76, "Pericles plans new buildings", 12);
  }
  if (k >= 1) {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) s += '<rect x="' + (22 + i * 26 + j * 4) + '" y="' + (150 + j * -14) + '" width="22" height="12" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="1.6"/>';
    if (k === 1) s += bcT(80, 128, "Pentelic marble", 12) + bcT(200, 198, "more than 20,000 tons for the Acropolis buildings", 11);
  }
  if (k >= 2) {
    s += '<rect x="82" y="156" width="236" height="10" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/><rect x="92" y="148" width="216" height="8" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>';
    s += bcColumns(110, 290, 92, 56, 8, "#f2ead2");
    s += '<rect x="98" y="84" width="204" height="8" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>';
  }
  if (k >= 3) {
    s += '<path d="M98 84L200 46L302 84Z" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2.4"/>';
    [[150, 76], [176, 70], [200, 66], [224, 70], [250, 76]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#d9a05a" stroke="' + BC_INK + '" stroke-width="1.4"/>'; });
  }
  if (k === 2) s += bcT(200, 198, "built between 447 and 438 BC", 12);
  if (k === 3) s += bcT(200, 198, "sculptures and decoration until 432 BC", 12);
  return s + kCap(k === 4 ? "The Parthenon" : "Building the Parthenon");
}

function grBuildCfg() {
  const frags = [
    '<path d="M70 166H330" stroke="' + BC_INK + '" stroke-width="2" stroke-dasharray="6 4"/><rect x="90" y="84" width="220" height="82" fill="none" stroke="' + BC_INK + '" stroke-width="2.4" stroke-dasharray="6 5"/>',
    (function () { let o = ""; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) o += '<rect x="' + (22 + i * 26 + j * 4) + '" y="' + (150 + j * -14) + '" width="22" height="12" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="1.6"/>'; return o; })(),
    '<rect x="82" y="156" width="236" height="10" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/><rect x="92" y="148" width="216" height="8" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>' + bcColumns(110, 290, 92, 56, 8, "#f2ead2") + '<rect x="98" y="84" width="204" height="8" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>',
    '<path d="M98 84L200 46L302 84Z" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2.4"/>' + [[150, 76], [176, 70], [200, 66], [224, 70], [250, 76]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#d9a05a" stroke="' + BC_INK + '" stroke-width="1.4"/>'; }).join("")
  ];
  return {
    say: "Build the Parthenon. Tap the four steps in the order the builders did them.",
    open: kScene("Building the Parthenon", "#cfe6f2", "#e8d9a8"),
    base: '<path d="M0 176Q120 160 200 166T400 170V210H0Z" fill="#b9a56c" stroke="' + BC_INK + '" stroke-width="2.4"/>',
    parts: [
      { label: "Plan it", text: "After the Persian wars Athens was damaged. Pericles planned new buildings on the Acropolis.", frag: frags[0] },
      { label: "Bring the marble", text: "It took marble. More than 20,000 tons for the Acropolis buildings. The Parthenon itself is made of Pentelic marble.", frag: frags[1] },
      { label: "Raise the temple", text: "The Parthenon was built between 447 and 438 BC.", frag: frags[2] },
      { label: "Add the sculptures", text: "The sculptures and decoration went on until 432 BC.", frag: frags[3] }
    ],
    prompt: "Tap the steps in the order the builders did them.",
    hint: "Not yet. What must come first?",
    cap: "Building the Parthenon"
  };
}

function grDemoSVG(k) {
  const steps = [["594 BC", "Solon: an Assembly for male citizens"], ["508 BC", "Cleisthenes' reforms"], ["about 487 BC", "ostracism begins, archons chosen by lot"], ["after about 460 BC", "full, direct democracy"]];
  let s = kScene("Democracy grows step by step", "#cfe6f2", "#e8d9a8");
  for (let i = 0; i < 4; i++) {
    const x = 18 + i * 92, h = 40 + i * 28, y = 190 - h, on = i <= k;
    s += '<rect x="' + x + '" y="' + y + '" width="86" height="' + h + '" fill="' + (on ? "#f2ead2" : "none") + '" stroke="' + BC_INK + '" stroke-width="2.2"' + (on ? "" : ' stroke-dasharray="6 4"') + "/>";
    if (on) { s += bcT(x + 43, y + 16, ["594 BC", "508 BC", "487 BC", "460 BC"][i], 12); s += bcT(x + 43, y + 30, ["Solon", "Cleisthenes", "ostracism", "full democracy"][i], 10); }
  }
  s += bcT(200, 204, steps[k][0] + ": " + steps[k][1], 11);
  return s + kCap("Democracy grows");
}

function grCrowdSVG(k) {
  const titles = ["100 adults in Athens, as an example", "Adult male citizens: probably no more than 30 in 100", "The Pnyx held 6,000 of 40,000 citizens: 15 in 100"];
  let s = kScene(titles[k], "#f6f0d8", "#e8d9a8");
  const lit = k === 0 ? 0 : k === 1 ? 30 : 15;
  for (let i = 0; i < 100; i++) {
    const c = i % 10, r = Math.floor(i / 10), x = 90 + c * 24, y = 30 + r * 16;
    const on = i < lit;
    const fill = k === 0 ? "#cbd2d8" : on ? "#e8a838" : "#cbd2d8";
    s += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + fill + '" stroke="' + BC_INK + '" stroke-width="1.2"/><path d="M' + (x - 5) + " " + (y + 11) + "Q" + x + " " + (y + 2) + " " + (x + 5) + " " + (y + 11) + 'Z" fill="' + fill + '" stroke="' + BC_INK + '" stroke-width="1.2"/>';
  }
  if (k === 1) s += bcT(36, 98, "30 of 100", 11, "middle");
  if (k === 2) s += bcT(36, 98, "15 of 100", 11, "middle");
  return s + kCap(titles[k]);
}

(function () {
  const gr = "his-greece";
  const e = baEarth([-24, -38], 24, 38, "The Earth with Greece facing us");
  ixInsertBefore(gr, "You are in Athens, in Greece, about 2,450 years ago", zoomBeat({
    say: "Fly into Greece. Tap the red zoom buttons to go from space down to the Parthenon.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Greece lies in south-east Europe, beside the Aegean Sea. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 24, lat: 38, go: "land", label: "Greece" }] },
      land: {
        parent: "earth", title: "Greece", say: "Greece was not one country. It was split into city-states called poleis. Athens and Sparta were the two most famous. This is a modern map.",
        mapCfg: { region: "greece", alt: "Map of Greece and the Aegean Sea", bbox: [20.3, 36.3, 27.7, 39.5], land: "#efe0b0", labels: [{ t: "Aegean Sea", lon: 25.6, lat: 37.5, k: "sea" }, { t: "Ionian Sea", lon: 20.9, lat: 38.4, k: "sea" }],
          marks: [{ lon: 23.73, lat: 37.98, kind: "star", t: "Athens", dx: 10, dy: 4, anchor: "start" }, { lon: 22.43, lat: 37.07, kind: "dot", t: "Sparta", dx: 8, dy: 14, anchor: "start" }, { lon: 21.63, lat: 37.64, kind: "dot", t: "Olympia", dx: -8, dy: 4, anchor: "end" }] },
        pins: [{ lon: 23.73, lat: 37.98, go: "athens", label: "Athens" },
          { lon: 22.43, lat: 37.07, label: "Sparta", text: "Sparta was the opposite of Athens. It forbade travel and kept out people from beyond the city. Sparta led the Peloponnesian League." },
          { lon: 21.63, lat: 37.64, label: "Olympia", text: "The Greeks held the Olympic Games at Olympia. According to tradition they began in 776 BC. Male athletes came from the whole Greek world." }]
      },
      athens: {
        parent: "land", title: "Athens", svg: grAthensSVG, say: "Athens looked outwards. It sought contact with the world beyond. Above the city stood a hill called the Acropolis.",
        pins: [{ x: 96, y: 118, label: "The Pnyx", text: "The Assembly met on a hill called the Pnyx, west of the Acropolis. It met about 40 times a year. The Pnyx held around 6,000 people." },
          { x: 284, y: 112, go: "temple", label: "The Acropolis" }]
      },
      temple: {
        parent: "athens", title: "The Parthenon", svg: function () { return grParthenonSVG(4); }, say: "The Parthenon was built on the Acropolis from 447 to 432 BC. Tap the pins.",
        pins: [{ x: 200, y: 120, label: "The temple", text: "It became the largest Doric temple of its time. It is made of Pentelic marble." },
          { x: 200, y: 62, label: "Who built it", text: "The architects were Ictinus and Callicrates, and the sculptor was Phidias." }]
      }
    }
  }));
  ixInsertBefore(gr, "Join it up. In 490 BC", ixRoute({
    say: "Visit three battles of the Persian wars. Slide from Marathon to Salamis.",
    map: { region: "greece", alt: "Map of three Greek battles", bbox: [20.3, 36.3, 27.7, 39.5], land: "#efe0b0", labels: [{ t: "Aegean Sea", lon: 25.6, lat: 37.5, k: "sea" }] },
    cap: "Three battles",
    route: [
      { t: "Marathon, 490 BC", lon: 23.96, lat: 38.15, note: "In 490 BC the Greeks beat the Persians at Marathon." },
      { t: "Thermopylae, 480 BC", lon: 22.54, lat: 38.8, note: "In 480 BC 300 Spartans under King Leonidas held the Persians for three days at Thermopylae." },
      { t: "Salamis, 480 BC", lon: 23.5, lat: 37.95, note: "The same year the Greek fleet won at Salamis." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + BC_INK + '" stroke-width="2"/>'; }
  }));
  ixInsertBefore(gr, "Democracy did not appear in one day", ixSlide({
    say: "Climb the steps of Athenian democracy. Slide from 594 BC to the full democracy.",
    stops: [
      { label: "594 BC", note: "In 594 BC Solon set up an Assembly open to male citizens.", svg: function () { return grDemoSVG(0); } },
      { label: "508 BC", note: "In 510 BC the tyranny ended. Two years later, in 508 BC, Cleisthenes made his reforms. He aimed to break the grip of noble families.", svg: function () { return grDemoSVG(1); } },
      { label: "about 487 BC", note: "Ostracism began about 487 BC. From then, archons were chosen by lot. Power moved from noble families to the people.", svg: function () { return grDemoSVG(2); } },
      { label: "after 460 BC", note: "After about 460 BC the democracy was full and direct. Citizens voted themselves instead of choosing someone to vote for them.", svg: function () { return grDemoSVG(3); } }
    ],
    hint: "Slide through the steps"
  }));
  ixInsertBefore(gr, "Who built it? The architects", ixBuild(grBuildCfg()));
  ixInsertBefore(gr, "So both things are true", ixSlide({
    say: "See who had a voice. Slide through the crowd.",
    stops: [
      { label: "100 adults", note: "Here are 100 adults of Athens, drawn as an example.", svg: function () { return grCrowdSVG(0); } },
      { label: "Who could vote", note: "A source says adult male citizens probably made up no more than 30 out of every 100 adults. So most adults could not vote. This is one estimate.", svg: function () { return grCrowdSVG(1); } },
      { label: "Who fitted", note: "Athens had about 40,000 adult male citizens. The Pnyx held around 6,000. That is 15 in every 100 citizens, so most could not fit on the hill at once.", svg: function () { return grCrowdSVG(2); } }
    ],
    hint: "Slide through the crowd"
  }));
})();

// ---------- ROME ----------
function roRomeSVG() {
  let s = kScene("Rome", "#cfe6f2", "#e8d9a8");
  s += '<rect y="150" width="400" height="60" fill="#d8c88a"/>';
  s += '<path d="M0 168Q80 158 160 166T400 160V184Q300 190 200 184T0 190Z" fill="#6aa8cf" stroke="' + BC_INK + '" stroke-width="2"/>';
  s += bcT(60, 182, "River Tiber", 11, "middle", "#fff");
  s += '<ellipse cx="230" cy="112" rx="62" ry="30" fill="#e8d3a0" stroke="' + BC_INK + '" stroke-width="2.6"/><ellipse cx="230" cy="106" rx="42" ry="18" fill="#c9a56a" stroke="' + BC_INK + '" stroke-width="2"/>';
  for (let i = 0; i < 8; i++) s += '<path d="M' + (182 + i * 13) + " 130v-12a4 4 0 0 1 8 0v12" + '" fill="#8a6a44" stroke="' + BC_INK + '" stroke-width="1.2"/>';
  s += bcT(230, 70, "Colosseum", 12);
  for (let i = 0; i < 4; i++) s += '<rect x="' + (14 + i * 22) + '" y="' + (112 - (i % 2) * 0) + '" width="12" height="40" fill="#e8d3a0" stroke="' + BC_INK + '" stroke-width="1.4"/><path d="M' + (12 + i * 22) + " 112h16" + '" stroke="' + BC_INK + '" stroke-width="2"/>';
  s += bcT(58, 100, "aqueduct", 11);
  s += '<path d="M300 150L398 150" stroke="#8a7a5a" stroke-width="10"/><path d="M300 150L398 150" stroke="#d9c58a" stroke-width="3" stroke-dasharray="8 6"/>';
  s += bcT(352, 142, "road", 11);
  return s + kCap("Rome, about AD 80");
}

function roAqSVG(k) {
  const t = ["Flat: the water stays", "A gentle slope: the water flows", "Arches carry it over the valley"];
  let s = kScene(t[k], "#cfe6f2", "#e8d9a8");
  s += '<path d="M0 120Q60 110 110 140Q200 190 290 140Q340 112 400 120V210H0Z" fill="#c9b27a" stroke="' + BC_INK + '" stroke-width="2.2"/>';
  if (k === 0) {
    s += '<path d="M20 112H380" stroke="' + BC_INK + '" stroke-width="10"/><path d="M20 108H380" stroke="#6aa8cf" stroke-width="4"/>';
    s += bcT(200, 94, "no slope: nothing pulls the water along", 12);
  }
  if (k === 1) {
    s += '<path d="M20 92L380 130" stroke="' + BC_INK + '" stroke-width="10"/><path d="M20 88L380 126" stroke="#6aa8cf" stroke-width="4"/>';
    s += '<path d="M120 100l24 2M200 108l24 2M280 116l24 2" stroke="#fff" stroke-width="3"/><path d="M304 118l8 4-9 3z" fill="#fff"/>';
    s += bcT(200, 74, "gravity does the work", 12);
  }
  if (k === 2) {
    s += '<path d="M10 100H390" stroke="' + BC_INK + '" stroke-width="10"/><path d="M0 0" stroke="' + BC_INK + '" stroke-width="10"/>';
    s += '<path d="M10 96H390" stroke="#6aa8cf" stroke-width="3"/>';
    for (let i = 0; i < 6; i++) s += '<path d="M' + (116 + i * 30) + " 182v-62a14 14 0 0 1 28 0v62" + '" fill="#d8c08a" stroke="' + BC_INK + '" stroke-width="2"/>';
    s += bcT(200, 80, "arches over a valley", 12);
  }
  return s + kCap(t[k]);
}

function roRoadSVG() {
  let s = kScene("The Via Appia", "#cfe6f2", "#e8d9a8");
  s += '<rect y="100" width="400" height="110" fill="#c9b27a"/>';
  s += '<path d="M0 150H400" stroke="#8a7a5a" stroke-width="30"/>';
  for (let i = 0; i < 20; i++) s += '<rect x="' + (i * 20 + 2) + '" y="' + (140 + (i % 2) * 10) + '" width="16" height="10" fill="#bdb7a8" stroke="' + BC_INK + '" stroke-width="1"/>';
  s += '<rect x="170" y="104" width="60" height="30" fill="#e8d3a0" stroke="' + BC_INK + '" stroke-width="2"/><path d="M164 104L200 84L236 104Z" fill="#b5603a" stroke="' + BC_INK + '" stroke-width="2"/>';
  s += bcT(200, 120, "mansio", 12);
  s += bcT(200, 196, "a mansio every 25 to 30 km", 12);
  return s + kCap("A Roman road");
}

function roAgeSVG(k) {
  const t = ["A kingdom", "A republic", "An empire"];
  let s = kScene(t[k], "#cfe6f2", "#e8d9a8");
  s += '<rect y="156" width="400" height="54" fill="#d8c88a"/>';
  if (k === 0) {
    s += '<path d="M150 116L160 88L180 104L200 76L220 104L240 88L250 116Z" fill="#f0c94a" stroke="' + BC_INK + '" stroke-width="2.4"/>' + bcT(200, 140, "one king", 14) + bcT(200, 196, "First a kingdom", 12);
  }
  if (k === 1) {
    s += '<rect x="90" y="64" width="220" height="14" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>' + bcColumns(104, 296, 80, 64, 6, "#f2ead2") + '<path d="M90 64L200 34L310 64Z" fill="#f2ead2" stroke="' + BC_INK + '" stroke-width="2"/>' + bcT(200, 58, "the Senate", 11) + bcT(200, 196, "From 509 BC: the Senate and the Roman people", 12);
  }
  if (k === 2) {
    s += '<circle cx="200" cy="96" r="30" fill="#f6dfa4" stroke="' + BC_INK + '" stroke-width="2.4"/><path d="M170 92Q200 56 230 92" fill="none" stroke="#5a8a3a" stroke-width="5"/><circle cx="200" cy="104" r="12" fill="#e8c9a0" stroke="' + BC_INK + '" stroke-width="2"/>' + bcT(200, 150, "Augustus", 13) + bcT(200, 196, "From 27 BC: an emperor", 12);
  }
  return s + kCap(t[k]);
}

function roDomeCfg() {
  return {
    say: "Cut open the dome of the Pantheon. Peel off each layer.",
    open: kScene("Inside the Pantheon dome", "#cfe6f2", "#e8d9a8"),
    base: '<path d="M70 184A130 130 0 0 1 330 184" fill="none" stroke="#8a7550" stroke-width="2.4" stroke-dasharray="6 4"/><rect x="60" y="184" width="280" height="10" fill="#d8c88a"/>',
    layers: [
      { label: "Poured concrete", text: "The poured concrete dome is 42 metres across.", frag: '<path d="M70 184A130 130 0 0 1 330 184Z" fill="#cfc7b4" stroke="' + BC_INK + '" stroke-width="2.6"/>' + bcT(200, 170, "42 metres across", 12) },
      { label: "The round hole", text: "It has a round hole in the top that lets light in.", frag: '<ellipse cx="200" cy="56" rx="20" ry="8" fill="#cfe6f2" stroke="' + BC_INK + '" stroke-width="2.4"/><path d="M190 64L170 168M210 64L230 168" stroke="#f6dfa4" stroke-width="3" opacity=".7"/>' + bcT(200, 40, "a round hole lets light in", 11) },
      { label: "No steel inside", text: "The dome stands with no steel inside. It is the largest unreinforced concrete structure in the world.", frag: '<path d="M120 140H280M140 110H260M160 84H240" stroke="#b34a3a" stroke-width="2" stroke-dasharray="4 4"/><path d="M180 150L220 100M220 150L180 100" stroke="#b34a3a" stroke-width="4"/>' + bcT(200, 128, "no steel", 11, "middle") }
    ],
    cap: "Inside the Pantheon dome"
  };
}

(function () {
  const ro = "his-rome";
  const e = baEarth([-12, -40], 12.5, 42, "The Earth with Italy facing us");
  ixInsertBefore(ro, "You are in Rome, in Italy, about 1,950 years ago", zoomBeat({
    say: "Fly into Rome. Tap the red zoom buttons to go from space down to an aqueduct and a road.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Italy is a long peninsula in southern Europe. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 12.5, lat: 42, go: "land", label: "Italy" }] },
      land: {
        parent: "earth", title: "Italy", say: "Rome sits beside the River Tiber. The Via Appia joined Rome to Capua. This is a modern map.",
        mapCfg: { region: "italy", alt: "Map of Italy and the River Tiber", bbox: [9.4, 39.4, 16.6, 43.6], land: "#efe0b0", fertile: ["Tevere"], fertileW: 4, labels: [{ t: "Tiber", lon: 12.1, lat: 42.7, k: "river" }, { t: "Tyrrhenian Sea", lon: 11.0, lat: 40.6, k: "sea" }],
          marks: [{ lon: 12.5, lat: 41.9, kind: "star", t: "Rome", dx: -10, dy: 4, anchor: "end" }, { lon: 14.25, lat: 41.1, kind: "dot", t: "Capua", dx: 8, dy: 6, anchor: "start" }] },
        pins: [{ lon: 12.5, lat: 41.9, go: "rome", label: "Rome" },
          { lon: 14.25, lat: 41.1, label: "Capua", text: "The first great road was the Via Appia, begun in 312 BC. It joined Rome to Capua, 190 km away." }]
      },
      rome: {
        parent: "land", title: "Rome", svg: roRomeSVG, say: "The Romans were great builders. They are known for roads, bridges, tunnels and aqueducts.",
        pins: [{ x: 230, y: 112, label: "The Colosseum", text: "The Colosseum opened in AD 80, in the time of the empire. It opened with 100 days of games." },
          { x: 58, y: 130, go: "aqueduct", label: "Aqueduct" },
          { x: 352, y: 150, go: "road", label: "The road" }]
      },
      aqueduct: {
        parent: "rome", title: "An aqueduct", svg: function () { return roAqSVG(2); }, say: "Aqueducts brought fresh water into cities.",
        pins: [{ x: 200, y: 150, label: "Arches", text: "Where a valley blocked the way, they built arches." },
          { x: 200, y: 98, label: "No pumps", text: "The channel sloped very gently, and gravity did the work. Hundreds of aqueducts were built. One still feeds the Trevi Fountain today." }]
      },
      road: {
        parent: "rome", title: "The Via Appia", svg: roRoadSVG, say: "Roman roads were built in layers of materials. The word street comes from a Latin word for these layers.",
        pins: [{ x: 200, y: 118, label: "A mansio", text: "Inns called mansiones stood every 25 to 30 kilometres. A traveller could rest there." },
          { x: 80, y: 150, label: "Stone slabs", text: "The road is straight for long stretches. Large slabs of stone make a hard surface." }]
      }
    }
  }));
  ixInsertBefore(ro, "Rome grew in three stages", ixSlide({
    say: "See the three ages of Rome. Slide from the kingdom to the empire.",
    stops: [
      { label: "Kingdom", note: "First a kingdom.", svg: function () { return roAgeSVG(0); } },
      { label: "Republic", note: "Then a republic from 509 BC. In the republic, Rome was ruled by the Senate and the Roman people.", svg: function () { return roAgeSVG(1); } },
      { label: "Empire", note: "Then an empire from 27 BC. The first emperor was Augustus.", svg: function () { return roAgeSVG(2); } }
    ],
    hint: "Slide through the three ages"
  }));
  ixInsertBefore(ro, "Later aqueducts were longer", ixSlide({
    say: "Make the water flow. Slide from a flat channel to a sloped one to the arches.",
    stops: [
      { label: "Flat", note: "Water flows downhill. A flat channel has nothing to pull the water along.", svg: function () { return roAqSVG(0); } },
      { label: "Gentle slope", note: "The channel sloped very gently, and gravity did the work. There was no pump.", svg: function () { return roAqSVG(1); } },
      { label: "Arches", note: "Where a valley blocked the way, they built arches.", svg: function () { return roAqSVG(2); } }
    ],
    hint: "Slide the channel"
  }));
  ixInsertBefore(ro, "It has a round hole in the top", ixCut(roDomeCfg()));
})();

// ---------- CHINA: Zhou to Han ----------
function zcMoundSVG() {
  let s = kScene("Mount Li and the pits", "#cfe6f2", "#d8cfa0");
  s += '<rect y="150" width="400" height="60" fill="#cdbf8a"/>';
  s += '<path d="M20 150Q60 70 120 66Q170 70 200 150Z" fill="#a08a5a" stroke="' + BC_INK + '" stroke-width="2.4"/>';
  s += bcT(110, 56, "the tomb mound at Mount Li", 11);
  s += '<rect x="262" y="136" width="108" height="46" fill="#7a5a30" stroke="' + BC_INK + '" stroke-width="2.4"/>';
  for (let i = 0; i < 8; i++) s += '<rect x="' + (270 + i * 12) + '" y="' + (146) + '" width="6" height="14" fill="#c98a5a" stroke="' + BC_INK + '" stroke-width="1"/>';
  s += bcT(316, 128, "the pits", 12);
  s += '<path d="M200 166H258" stroke="' + BC_INK + '" stroke-width="2.4"/><path d="M258 166l-8 -4v8z" fill="' + BC_INK + '"/>';
  s += bcT(205, 186, "about 1.5 km east", 11);
  return s + kCap("The tomb mound and the pits");
}

function zcPitsSVG() {
  let s = kScene("The four main pits", "#cdbf8a", "#a98a5a");
  const box = function (x, y, w, h, label, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + BC_INK + '" stroke-width="2.4"/>' + bcT(x + w / 2, y + h / 2 + 4, label, 12); };
  s += box(20, 50, 190, 82, "Pit 1", "#c98a5a") + box(226, 50, 100, 50, "Pit 2", "#c98a5a") + box(226, 108, 60, 44, "Pit 3", "#c98a5a") + box(300, 112, 80, 40, "Pit 4", "none");
  s += bcT(115, 150, "infantry", 11) + bcT(276, 170, "command post", 11) + bcT(340, 170, "empty", 11);
  s += '<path d="M30 70H200M30 90H200M30 110H200" stroke="' + BC_INK + '" stroke-width="1" stroke-dasharray="3 4" opacity=".5"/>';
  return s + kCap("A plan of the pits");
}

function zcSoldierSVG() {
  let s = kScene("One soldier", "#cdbf8a", "#a98a5a");
  s += '<rect x="150" y="36" width="100" height="140" rx="10" fill="#c98a5a" stroke="' + BC_INK + '" stroke-width="2.6"/>';
  s += '<circle cx="200" cy="64" r="22" fill="#d9a070" stroke="' + BC_INK + '" stroke-width="2.4"/><path d="M186 60h8M206 60h8M192 74q8 4 16 0" stroke="' + BC_INK + '" stroke-width="2" fill="none"/>';
  s += '<path d="M166 98H234M166 118H234M166 138H234" stroke="' + BC_INK + '" stroke-width="1.4" opacity=".6"/>';
  s += '<rect x="168" y="176" width="64" height="12" fill="#a06a40" stroke="' + BC_INK + '" stroke-width="2"/>';
  s += bcT(200, 204, "clay, finished by hand", 11);
  return s + kCap("A terracotta soldier");
}

function zcDigCfg() {
  const soldier = '<g transform="translate(96,86)"><rect x="-16" y="-8" width="32" height="40" rx="6" fill="#c98a5a" stroke="' + BC_INK + '" stroke-width="2"/><circle cx="0" cy="-18" r="12" fill="#d9a070" stroke="' + BC_INK + '" stroke-width="2"/></g>';
  const weapon = '<g transform="translate(300,86)"><path d="M-24 10L24 -10" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M20 -12L34 -18L26 -6Z" fill="#8a6a3a" stroke="' + BC_INK + '" stroke-width="1.6"/></g>';
  const horse = '<g transform="translate(200,150)"><path d="M-26 6Q-26 -10 -10 -12L12 -12Q26 -20 30 -8L28 6L22 6L20 18H14L12 6H-10L-12 18H-18L-20 6Z" fill="#c98a5a" stroke="' + BC_INK + '" stroke-width="2"/></g>';
  return {
    say: "Now you are digging in a pit near Xi'an. Brush away the earth and find what is buried. Find all three.",
    open: kScene("Digging at Xi'an", "#cdbf8a", "#a98a5a"),
    base: '<rect width="400" height="210" fill="#7a5a30"/>' + soldier + weapon + horse,
    cols: 8, rows: 5,
    finds: [
      { cells: [[1, 1], [2, 1]], label: "A clay soldier", text: "Farmers digging a well on 29 March 1974 hit clay figures. Archaeologists came and found a whole army." },
      { cells: [[6, 1], [7, 1]], label: "A bronze weapon", text: "Over 40,000 bronze weapon items were recovered. They suggest the army was meant to look real and ready." },
      { cells: [[3, 3], [4, 3]], label: "A horse", text: "More than 8,000 soldiers are estimated, with 130 chariots, 520 horses to pull them, and 150 cavalry horses." }
    ],
    cap: "Brush away the earth"
  };
}

function zcDynSVG(k) {
  const yr = function (y) { return 20 + (y + 1100) * (360 / 1350); };
  let s = kScene("Dynasties on one line", "#f6f0d8", "#e8d9a8");
  const bar = function (a, b, y, fill, label) { return '<rect x="' + yr(a).toFixed(1) + '" y="' + y + '" width="' + (yr(b) - yr(a)).toFixed(1) + '" height="30" fill="' + fill + '" stroke="' + BC_INK + '" stroke-width="2.2"/>' + bcT(((yr(a) + yr(b)) / 2).toFixed(1), y + 19, label, 11); };
  s += '<path d="M' + yr(-1000).toFixed(1) + " 170H" + yr(200).toFixed(1) + '" stroke="' + BC_INK + '" stroke-width="2"/>';
  [[-1000, "1000 BC"], [-500, "500 BC"], [0, "0"], [200, "AD 200"]].forEach(function (p) { s += '<path d="M' + yr(p[0]).toFixed(1) + ' 166v8" stroke="' + BC_INK + '" stroke-width="2"/>' + bcT(yr(p[0]).toFixed(1), 190, p[1], 10); });
  s += bar(-1046, -256, 40, "#e8a838", "Zhou: about 790 years");
  if (k >= 1) s += bar(-221, -206, 84, "#c8432f", "") + bcT(yr(-213).toFixed(1), 78, "Qin", 11);
  if (k >= 2) s += bar(-206, 220, 124, "#5a8a3a", "Han: about 426 years");
  return s + kCap("Dynasties on one line");
}

(function () {
  const ch = "his-china";
  const e = baEarth([-108, -34], 109, 34.4, "The Earth with China facing us");
  ixInsertBefore(ch, "You are near Xi'an in north China", zoomBeat({
    say: "Fly to the Terracotta Army. Tap the red zoom buttons to go from space down to one soldier.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. China lies in East Asia. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: 109, lat: 34.4, go: "land", label: "China" }] },
      land: {
        parent: "earth", title: "North China", say: "The army was found near Xi'an in north China. The Zhou ruled this land from about 1046 BC to 256 BC. Qin joined China together in 221 BC. This is a modern map.",
        mapCfg: { region: "china", alt: "Map of northern China", land: "#efe0b0", fertile: ["Huang"], fertileW: 5, labels: [{ t: "Yellow River", lon: 108.6, lat: 35.6, k: "river" }],
          marks: [{ lon: 109.28, lat: 34.38, kind: "star", t: "Xi'an", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: 109.28, lat: 34.38, go: "mound", label: "Xi'an" }]
      },
      mound: {
        parent: "land", title: "The tomb and the pits", svg: zcMoundSVG, say: "The army is part of the emperor's tomb. Work on the mausoleum began in 246 BC and the army was buried about 210 to 209 BC. So it took decades.",
        pins: [{ x: 110, y: 100, label: "The tomb mound", text: "The tomb mound is at Mount Li. The pits lie about 1.5 km to its east." },
          { x: 316, y: 150, go: "pits", label: "The pits" }]
      },
      pits: {
        parent: "mound", title: "The pits", svg: zcPitsSVG, say: "There are four main pits. Tap them.",
        pins: [{ x: 115, y: 92, label: "Pit 1", text: "Pit 1 holds more than 3,000 figures. It has infantry." },
          { x: 276, y: 76, label: "Pit 2", text: "Pit 2 has cavalry, infantry and chariots." },
          { x: 256, y: 130, label: "Pit 3", text: "Pit 3 is the command post." },
          { x: 340, y: 132, label: "Pit 4", text: "Pit 4 is empty." },
          { x: 60, y: 110, go: "soldier", label: "One soldier" }]
      },
      soldier: {
        parent: "pits", title: "One soldier", svg: zcSoldierSVG, say: "Every face is different. At least ten face moulds may have been used, then each was finished by hand.",
        pins: [{ x: 200, y: 64, label: "The face", text: "Every face is different. At least ten face moulds may have been used, then each was finished by hand." },
          { x: 200, y: 120, label: "The paint", text: "The soldiers were once painted in bright colours. In Xi'an's dry air the paint can flake off in under four minutes." }]
      }
    }
  }));
  ixInsertBefore(ch, "More than 8,000 soldiers are estimated", ixDig(zcDigCfg()));
  ixInsertBefore(ch, "Compare the dynasties", ixSlide({
    say: "Put three dynasties on one line. Slide from the Zhou to the Han.",
    stops: [
      { label: "Zhou", note: "The Zhou lasted from about 1046 to 256 BC, which is about 790 years.", svg: function () { return zcDynSVG(0); } },
      { label: "Qin", note: "Qin lasted only a short time. Its unified empire began in 221 BC.", svg: function () { return zcDynSVG(1); } },
      { label: "Han", note: "The Han ran from 206 BC to AD 220, about 426 years. That is shorter than the Zhou.", svg: function () { return zcDynSVG(2); } }
    ],
    hint: "Slide through the dynasties"
  }));
})();
