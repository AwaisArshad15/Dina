// The Indus Valley, levels 6 to 12: where the cities were, farming, weights and measures, trade, seals and script, why the cities faded, daily life. Code-drawn sketches. Every claim has a source in the topic's list.

function idBase(cap, top, bot) { return kScene(cap, top || "#f6e8c0", bot || "#fbf2d8"); }

function idMapSVG() {
  const c = [["Harappa", 190, 70, 1], ["Mohenjo-daro", 146, 122, 1], ["Dholavira", 112, 176, 1], ["Lothal", 216, 176, 0]];
  let s = idBase("Cities of the Indus civilisation") + '<rect x="0" y="40" width="400" height="170" fill="#e8d49c"/><path d="M0 170Q40 150 80 190L110 210H0Z" fill="#6bbbea" opacity=".6"/>';
  s += river("M250 40C230 70 200 100 180 130S150 170 120 200", 6);
  c.forEach(function (p, i) {
    s += '<g data-seq="' + i + '/4" data-rise="6" data-ms="520"><circle cx="' + p[1] + '" cy="' + p[2] + '" r="8" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="' + (p[3] ? p[1] + 14 : p[1] + 14) + '" y="' + (p[2] + 5) + '" style="font-size:13px">' + p[0] + "</text></g>";
  });
  return s + '<text class="svgt" x="268" y="62" style="font-size:12px">Indus River</text><text class="svgt" x="30" y="204" style="font-size:12px">Arabian Sea</text><text class="svgt" x="392" y="204" text-anchor="end" style="font-size:10px">Not to scale</text>' + kCap("Cities from Pakistan into India");
}

function idSpanSVG() {
  let s = idBase("A very wide civilisation", "#f4ecd2", "#faf4e2") + '<rect x="30" y="100" width="340" height="14" rx="7" fill="#d9bd84" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/2" data-rise="0" data-ms="1400" data-grow="0.02" data-bx="30" data-by="107"><path d="M30 138H370" stroke="' + INK + '" stroke-width="3"/><path d="M30 130v16M370 130v16" stroke="' + INK + '" stroke-width="3"/></g>';
  return s + pill(200, 92, "About 1,500 kilometres from end to end", 14) + pill(200, 170, "Bigger than Egypt or Sumer", 13) + kCap("The cities spread along the Indus");
}

function idCitySVG() {
  let s = idBase("Harappa", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="800"><rect x="60" y="80" width="280" height="80" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (74 + i * 44) + '" y="104" width="30" height="56" fill="#b88a5a" stroke="' + INK + '" stroke-width="1.4"/>'; }).join("") + "</g>";
  s += '<g data-seq="1/2" data-rise="8" data-ms="600">' + [90, 130, 170, 230, 270, 310].map(function (x, i) { return kFigure(x, 196, 0.55, { robe: "#f2ead6", trim: ["#2f5fd0", "#c8432f", "#4f9a3a", "#8a4a9e", "#f0b429", "#17856b"][i], dir: i % 2 ? -1 : 1 }); }).join("") + "</g>";
  return s + pill(200, 66, "About 150 hectares", 13) + pill(200, 142, "Around 40,000 people", 12) + kCap("Harappa was a big city");
}

function idPhasesSVG() {
  const rows = [["Earlier villages", 3200, 2600, "#8a8f98"], ["The big cities", 2600, 1900, "#17856b"], ["Late Harappan", 1900, 1500, "#c8761f"]];
  const xOf = function (y) { return 40 + (3200 - y) / 1700 * 320; };
  let s = idBase("Indus time (BCE, rounded)", "#f5ecd5", "#faf4e2");
  rows.forEach(function (r, i) {
    const y = 48 + i * 42;
    s += '<g data-seq="' + i + '/3" data-rise="8" data-ms="700"><rect x="' + xOf(r[1]) + '" y="' + y + '" width="' + (xOf(r[2]) - xOf(r[1])) + '" height="26" rx="7" fill="' + r[3] + '" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="' + (xOf(r[1]) > 200 ? xOf(r[1]) - 6 : xOf(r[2]) + 6) + '" y="' + (y + 18) + '" text-anchor="' + (xOf(r[1]) > 200 ? "end" : "start") + '" style="font-size:12px">' + r[0] + "</text></g>";
  });
  s += '<path d="M40 190H360" stroke="' + INK + '" stroke-width="2"/>';
  [3000, 2500, 2000, 1500].forEach(function (y) { s += '<path d="M' + xOf(y) + ' 186v8" stroke="' + INK + '" stroke-width="2"/><text class="svgt" x="' + xOf(y) + '" y="186" text-anchor="middle" style="font-size:10px" dy="-3">' + y + "</text>"; });
  return s + kCap("Dates are rounded and sources differ a little");
}

function idDholaviraSVG() {
  let s = idBase("Dholavira", "#f8e8b8", "#fdf3d6") + '<rect x="0" y="150" width="400" height="60" fill="#e0c88a"/>';
  s += '<rect x="130" y="80" width="140" height="70" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.2"/><path d="M130 80v-8h10v8h10v-8h10v8h10v-8h10v8h10v-8h10v8h10v-8" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
  [[34, 170], [300, 170]].forEach(function (p, i) { s += '<g data-seq="' + i + '/3" data-rise="0" data-ms="900" data-grow="0.1" data-bx="' + (p[0] + 36) + '" data-by="' + p[1] + '"><path d="M' + p[0] + " " + p[1] + "h72l-8 22h-56Z" + '" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/></g>'; });
  s += '<g data-seq="2/3" data-rise="0" data-ms="900"><path d="M40 112Q90 100 130 130M360 112Q310 100 270 130" fill="none" stroke="#2f7fc0" stroke-width="3" stroke-dasharray="5 6"/></g>';
  return s + pill(200, 66, "Channels fed the reservoirs", 12) + pill(70, 206, "Reservoir", 12) + pill(334, 206, "Reservoir", 12) + kCap("A city that stored water in the dry land");
}

function idFloodSVG() {
  let s = idBase("The river floods the plain", "#cfe6f2", "#f1f6e6") + '<rect x="0" y="130" width="400" height="80" fill="#d3b778"/>';
  s += '<g data-seq="0/2" data-rise="0" data-ms="1600" data-grow="0.05" data-bx="200" data-by="170"><rect x="0" y="120" width="400" height="60" fill="#6bbbea" opacity=".75"/></g>';
  s += '<path d="M0 120H400" stroke="#2f7fc0" stroke-width="3"/>';
  s += '<g data-seq="1/2" data-rise="8" data-ms="700">' + kFigure(320, 200, 0.8, { robe: "#f2ead6", trim: "#4f9a3a", item: "basket", dir: -1 }) + "</g>";
  return s + pill(110, 76, "Flood, from June to September", 13) + kCap("Floodwater soaks the plain");
}

function idCropsSVG() {
  let s = idBase("Crops of the Indus", "#f6ead0", "#fbf3df") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  const crops = [["Wheat", 70, "#e5c25a"], ["Barley", 160, "#d4b45a"], ["Sesame", 250, "#8a6a3a"], ["Cotton", 340, "#fbfbf4"]];
  crops.forEach(function (c, i) {
    s += '<g data-seq="' + i + '/4" data-rise="10" data-ms="600">' + [-10, 0, 10].map(function (dx) { return '<path d="M' + (c[1] + dx) + ' 164V104" stroke="#4f9a3a" stroke-width="3"/>' + (i === 3 ? '<circle cx="' + (c[1] + dx) + '" cy="102" r="7" fill="' + c[2] + '" stroke="' + INK + '" stroke-width="1.4"/>' : '<ellipse cx="' + (c[1] + dx) + '" cy="104" rx="4" ry="10" fill="' + c[2] + '" stroke="' + INK + '" stroke-width="1.2"/>'); }).join("") + '<text class="svgt" x="' + c[1] + '" y="186" text-anchor="middle" style="font-size:14px">' + c[0] + "</text></g>";
  });
  return s + kCap("Grains and cotton grown by the river");
}

function idCartSVG() {
  let s = idBase("Oxen and carts", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<g class="mwalk" data-walkms="6000">' + '<ellipse cx="120" cy="136" rx="34" ry="18" fill="#b8a07a" stroke="' + INK + '" stroke-width="2.2"/><circle cx="92" cy="122" r="12" fill="#b8a07a" stroke="' + INK + '" stroke-width="2.2"/><path d="M84 114l-8-8M98 114l8-8" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><path d="M104 150v18M136 150v18" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M150 134H210" stroke="' + INK + '" stroke-width="3"/><rect x="204" y="116" width="100" height="26" rx="3" fill="#a67840" stroke="' + INK + '" stroke-width="2.2"/><circle cx="226" cy="150" r="16" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/><circle cx="284" cy="150" r="16" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/></g>';
  return s + pill(200, 76, "Ox-drawn cart", 13) + kCap("Cattle pulled carts");
}

function idStonesSVG() {
  let s = idBase("Weights", "#f4efe0", "#faf6ea") + '<rect x="0" y="160" width="400" height="50" fill="#d9d2c0"/>';
  [14, 20, 26, 34, 44].forEach(function (w, i) {
    const x = 40 + i * 62;
    s += '<g data-seq="' + i + '/5" data-rise="8" data-ms="500"><rect x="' + x + '" y="' + (160 - w) + '" width="' + w + '" height="' + w + '" fill="#9aa3ad" stroke="' + INK + '" stroke-width="2"/></g>';
  });
  return s + pill(200, 70, "Stone cubes in a regular series", 13) + kCap("Standard weights for fair trade");
}

function idRulerSVG() {
  let s = idBase("A very fine scale", "#f4efe0", "#faf6ea") + '<rect x="30" y="100" width="340" height="30" rx="4" fill="#efe4cf" stroke="' + INK + '" stroke-width="2.2"/>';
  for (let k = 0; k <= 10; k++) s += '<path data-seq="' + (k % 5) + '/5" data-rise="0" data-ms="350" d="M' + (50 + k * 30) + ' 100v' + (k % 5 === 0 ? 20 : 12) + '" stroke="' + INK + '" stroke-width="2"/>';
  return s + pill(200, 76, "One division is about 1.6 millimetres", 13) + pill(200, 170, "10 divisions = 16 millimetres", 13) + kCap("Ivory scale found at Lothal");
}

function idStreetSVG() {
  let s = idBase("Streets on a plan", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="40" width="400" height="170" fill="#d9bd84"/>';
  s += '<rect x="0" y="108" width="400" height="44" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2"/>';
  [60, 190, 310].forEach(function (x, i) { s += '<rect data-seq="' + i + '/3" data-rise="0" data-ms="500" x="' + x + '" y="46" width="22" height="62" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2"/><rect data-seq="' + i + '/3" data-rise="0" data-ms="500" x="' + x + '" y="152" width="22" height="56" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2"/>'; });
  return s + pill(200, 134, "Main street: twice as wide as a side lane", 12) + kCap("A planned street grid");
}

function idRoutesSVG() {
  let s = idBase("Goods travelled far", "#e4eef4", "#f6efe0") + '<rect x="0" y="60" width="400" height="150" fill="#e8d49c"/><rect x="0" y="130" width="400" height="80" fill="#6bbbea" opacity=".55"/>';
  s += '<circle cx="320" cy="96" r="12" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/><circle cx="76" cy="84" r="12" fill="#c9a06a" stroke="' + INK + '" stroke-width="2"/>';
  s += '<path id="idRt" d="M310 112C260 150 150 160 86 100" fill="none" stroke="none"/><path d="M310 112C260 150 150 160 86 100" fill="none" stroke="#c8432f" stroke-width="3" stroke-dasharray="6 7"/>';
  s += '<g class="mride" data-path="#idRt" data-ms="9000" data-loop="1" data-rest="0.4">' + kBoat(310, 112, 1) + "</g>";
  return s + pill(320, 74, "Indus cities", 12) + pill(76, 62, "Ur, in Mesopotamia", 12) + kCap("Boats carried goods toward Mesopotamia");
}

function idBeadsSVG() {
  let s = idBase("Carnelian beads", "#f6ead0", "#fbf3df") + '<path d="M60 70Q200 190 340 70" fill="none" stroke="#8a5a2b" stroke-width="3"/>';
  for (let k = 0; k < 13; k++) { const t = k / 12, x = 60 + t * 280, y = 70 + Math.sin(Math.PI * t) * 94 * 0.95; s += '<circle data-seq="' + (k % 6) + '/6" data-rise="4" data-ms="450" cx="' + x + '" cy="' + y + '" r="8" fill="' + (k % 2 ? "#d0502a" : "#e07838") + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
  return s + pill(200, 190, "Found in royal graves at Ur", 13) + kCap("Beads made in the Indus region");
}

function idSealingSVG() {
  let s = idBase("Seals and goods", "#f6ead0", "#fbf3df") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<g data-seq="0/3" data-rise="8" data-ms="600"><rect x="70" y="106" width="80" height="50" rx="8" fill="#b88a5a" stroke="' + INK + '" stroke-width="2.2"/><path d="M70 130H150M110 106V156" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/3" data-rise="8" data-ms="600"><circle cx="110" cy="130" r="14" fill="#8a6a3a" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="2/3" data-rise="8" data-ms="600"><rect x="230" y="96" width="60" height="60" rx="8" fill="#9a8a6a" stroke="' + INK + '" stroke-width="2.4"/><path d="M244 130h32M244 142h24" stroke="' + INK + '" stroke-width="3"/><path d="M250 112q8-8 16 0" fill="none" stroke="' + INK + '" stroke-width="3"/></g>';
  return s + pill(110, 90, "Bundle sealed with clay", 12) + pill(260, 82, "Stone seal", 12) + kCap("A seal showed whose goods they were");
}

function idSealSVG() {
  let s = idBase("An Indus seal", "#f1e8d4", "#f8f1e2") + '<rect x="110" y="48" width="180" height="140" rx="12" fill="#c8bfa8" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<g data-seq="0/3" data-rise="6" data-ms="700"><ellipse cx="200" cy="130" rx="42" ry="22" fill="#9a8a6a" stroke="' + INK + '" stroke-width="2"/><path d="M158 130v28M180 148v14M222 148v14M244 130v28" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M234 118q20-10 18-30" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="246" cy="120" r="3" fill="' + INK + '"/></g>';
  s += '<g data-seq="1/3" data-rise="6" data-ms="700">' + [0, 1, 2, 3, 4].map(function (k) { return '<text class="svgt" x="' + (134 + k * 34) + '" y="82" style="font-size:20px">?</text>'; }).join("") + "</g>";
  return s + pill(200, 38, "About 3 cm wide, made of soapstone", 12) + kCap("An animal and a line of unread signs");
}

function idClaySVG() {
  let s = idBase("The impression", "#f1e8d4", "#f8f1e2") + '<rect x="60" y="96" width="120" height="70" rx="8" fill="#c8bfa8" stroke="' + INK + '" stroke-width="2.4"/><rect x="220" y="96" width="120" height="70" rx="8" fill="#a6774a" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<g data-seq="0/2" data-rise="0" data-ms="800"><path d="M190 130H212M204 122l8 8-8 8" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/></g>';
  s += '<g data-seq="1/2" data-rise="6" data-ms="700"><path d="M240 140Q260 108 300 134" fill="none" stroke="#5b3c20" stroke-width="4"/><path d="M236 114h24" stroke="#5b3c20" stroke-width="3"/></g>';
  return s + pill(120, 80, "Carved seal", 12) + pill(280, 80, "Clay impression", 12) + kCap("The seal is pressed into soft clay");
}

function idRainSVG() {
  let s = idBase("The monsoon weakens", "#e4eef4", "#f6efe0") + '<path d="M40 180H370" stroke="' + INK + '" stroke-width="2.4"/>';
  [78, 70, 62, 36, 28, 30, 26].forEach(function (h, i) { s += '<rect data-seq="' + i + '/7" data-rise="6" data-ms="450" x="' + (60 + i * 42) + '" y="' + (180 - h * 1.6) + '" width="30" height="' + (h * 1.6) + '" fill="' + (i < 3 ? "#2f7fc0" : "#c8761f") + '" stroke="' + INK + '" stroke-width="1.6"/>'; });
  return s + pill(110, 62, "Rain falls", 12) + pill(300, 62, "Drier years", 12) + kCap("A drier climate from about 4,100 years ago");
}

function idLakeSVG() {
  let s = idBase("Clues in a lake bed", "#e9dfc6", "#f3ecd8");
  [0, 1, 2, 3].forEach(function (i) { s += '<rect x="60" y="' + (52 + i * 34) + '" width="280" height="30" fill="' + ["#d9bd84", "#c9a06a", "#b88a5a", "#a6774a"][i] + '" stroke="' + INK + '" stroke-width="1.8"/>'; });
  [[100, 70], [180, 104], [250, 138], [140, 172], [290, 172]].forEach(function (p, i) { s += '<g data-seq="' + i + '/5" data-rise="4" data-ms="450"><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="9" ry="6" fill="#efe6cf" stroke="' + INK + '" stroke-width="1.6"/></g>'; });
  return s + pill(200, 40, "Snail shells in the mud of an old lake", 12) + kCap("Shells record how wet or dry it was");
}

function idMoveSVG() {
  let s = idBase("People move on", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<rect x="30" y="100" width="90" height="50" fill="#b88a5a" stroke="' + INK + '" stroke-width="2" opacity=".6"/>';
  s += [0, 1, 2].map(function (i) { return '<g data-seq="' + i + '/3" data-rise="0" data-ms="900">' + kFigure(170 + i * 50, 190, 0.7, { robe: "#f2ead6", trim: ["#2f5fd0", "#c8432f", "#4f9a3a"][i], item: i === 1 ? "basket" : null }) + "</g>"; }).join("");
  s += '<path d="M130 132H330M316 122l14 10-14 10" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 6"/>';
  return s + pill(75, 84, "Empty city", 12) + pill(300, 84, "Small villages", 12) + kCap("Cities shrank and people settled in villages");
}

function idHouseSVG() {
  let s = idBase("A brick house", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="160" width="400" height="50" fill="#d9bd84"/>';
  s += '<rect x="90" y="84" width="220" height="76" fill="#c9a06a" stroke="' + INK + '" stroke-width="2.4"/><rect x="84" y="78" width="232" height="8" fill="#a67840" stroke="' + INK + '" stroke-width="2"/><rect x="170" y="112" width="60" height="48" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/2" data-rise="6" data-ms="700"><rect x="266" y="56" width="22" height="22" fill="#b88a5a" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/2" data-rise="8" data-ms="700">' + kFigure(200, 196, 0.6, { robe: "#f2ead6", trim: "#8a4a9e" }) + "</g>";
  return s + pill(110, 66, "Flat roof", 12) + pill(300, 44, "Wind catcher", 12) + pill(200, 104, "Courtyard", 12) + kCap("Brick houses with flat roofs");
}

function idToysSVG() {
  let s = idBase("Toys from clay", "#f6ead0", "#fbf3df") + '<rect x="0" y="150" width="400" height="60" fill="#d9bd84"/>';
  s += '<g data-seq="0/2" data-rise="8" data-ms="600"><rect x="70" y="118" width="80" height="22" rx="3" fill="#b8553a" stroke="' + INK + '" stroke-width="2"/><circle cx="88" cy="146" r="12" fill="#c46a46" stroke="' + INK + '" stroke-width="2"/><circle cx="132" cy="146" r="12" fill="#c46a46" stroke="' + INK + '" stroke-width="2"/></g>';
  s += '<g data-seq="1/2" data-rise="8" data-ms="600"><ellipse cx="280" cy="132" rx="34" ry="22" fill="#c46a46" stroke="' + INK + '" stroke-width="2"/><circle cx="312" cy="110" r="10" fill="#c46a46" stroke="' + INK + '" stroke-width="2"/><path d="M322 108l12 4-12 4Z" fill="#c46a46" stroke="' + INK + '" stroke-width="1.6"/><circle cx="262" cy="124" r="5" fill="#1d2b3a"/></g>';
  return s + pill(110, 100, "Toy cart", 13) + pill(290, 90, "Bird whistle", 13) + kCap("Children played with toys of baked clay");
}

function idStatueSVG() {
  let s = idBase("The Dancing Girl", "#efe8d8", "#f7f1e4") + '<rect x="0" y="170" width="400" height="40" fill="#d9d2c0"/>';
  s += '<g data-seq="0/1" data-rise="8" data-ms="900"><path d="M200 78q10 0 10 12t-10 12q-10 0-10-12t10-12ZM190 104h20l6 40-10 30h-12l-10-30Z" fill="#9a7a3a" stroke="' + INK + '" stroke-width="2.4"/><path d="M216 112q22 8 20 32" fill="none" stroke="#9a7a3a" stroke-width="7" stroke-linecap="round"/><path d="M184 112q-18 10-14 36" fill="none" stroke="#9a7a3a" stroke-width="7" stroke-linecap="round"/><path d="M168 126h-6" stroke="' + INK + '" stroke-width="2"/></g>';
  return s + pill(310, 120, "About 10 cm tall", 13) + pill(100, 120, "Bronze", 13) + kCap("A small bronze statue found at Mohenjo-daro");
}

function idSeasonsSVG() {
  let s = idBase("Two growing seasons", "#f6ead0", "#fbf3df");
  [["Winter", 100, "#2f5fd0", ["Wheat", "Barley", "Pulses"]], ["Summer", 300, "#c8761f", ["Rice", "Millets", "Beans"]]].forEach(function (p, i) {
    s += '<g data-seq="' + i + '/2" data-rise="8" data-ms="700"><rect x="' + (p[1] - 86) + '" y="44" width="172" height="146" rx="12" fill="#fbfbf4" stroke="' + INK + '" stroke-width="2"/><rect x="' + (p[1] - 86) + '" y="44" width="172" height="28" rx="12" fill="' + p[2] + '"/><text class="svgt" x="' + p[1] + '" y="64" text-anchor="middle" style="font-size:15px;fill:#fff">' + p[0] + '</text>' + p[3].map(function (n, k) { return '<text class="svgt" x="' + p[1] + '" y="' + (104 + k * 30) + '" text-anchor="middle" style="font-size:15px">' + n + "</text>"; }).join("") + "</g>";
  });
  return s + kCap("Different crops needed different watering");
}

function idRiverDrySVG() {
  let s = idBase("A river dries up", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="100" width="400" height="110" fill="#d9bd84"/>';
  s += '<path d="M0 130Q100 110 200 140T400 128V160Q300 178 200 166T0 156Z" fill="#6bbbea" stroke="' + INK + '" stroke-width="2"/>';
  s += '<g data-seq="0/1" data-rise="0" data-ms="2400"><path d="M0 130Q100 110 200 140T400 128V160Q300 178 200 166T0 156Z" fill="#d9bd84" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 6"/></g>';
  return s + pill(200, 76, "Monsoon-fed river shrinks", 13) + kCap("Less rain, less water");
}

function idLothalSVG() {
  let s = idBase("Lothal", "#f6e8c0", "#fbf2d8") + '<rect x="0" y="130" width="400" height="80" fill="#d9bd84"/>';
  s += '<rect x="100" y="110" width="200" height="80" fill="#6bbbea" stroke="' + INK + '" stroke-width="2.4"/><path d="M100 110h200v80h-200Z" fill="none" stroke="#a67840" stroke-width="8"/>';
  s += '<g class="mwalk" data-walkms="5000">' + kBoat(160, 150, 1.2) + "</g>";
  return s + pill(200, 94, "Brick basin nicknamed the dockyard", 13) + kCap("What was it for? Scholars debate");
}

function idScriptSVG() {
  let s = idBase("Unread signs", "#f1e8d4", "#f8f1e2");
  [0, 1, 2].forEach(function (r) { s += '<g data-seq="' + r + '/3" data-rise="6" data-ms="600"><rect x="40" y="' + (50 + r * 46) + '" width="320" height="38" rx="8" fill="#c8bfa8" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<text class="svgt" x="' + (66 + k * 50) + '" y="' + (78 + r * 46) + '" text-anchor="middle" style="font-size:22px">?</text>'; }).join("") + "</g>"; });
  return s + kCap("Short lines of signs nobody can read");
}

(function () {
  const ID = TOPICS.filter(function (t) { return t.id === "his-indus"; })[0];
  ID.sources.push(
    { id: "WHE-INDUS2", text: "World History Encyclopedia, Indus Valley Civilization: the civilisation stretched over 900 miles (1,500 km) along the Indus; Harappa covered about 370 acres (150 hectares); Harappa and Mohenjo-daro each held about 40,000 to 50,000 people; Late Harappan about 1900 to 1500 BCE; there was no standing army, no palaces and no temples, and each city may have had its own governor; houses had drains and Harappa had small brick houses with flat roofs, some with wind catchers; stone cubes were standard and modular and bricks had standard sizes; main streets were typically twice the width of side lanes; soapstone seals were a little over an inch (3 cm) across; the unicorn appears on 1,156 of 1,755 seals and sealings; the Dancing Girl is a bronze statuette 4 inches (10 cm) tall found at Mohenjo-daro in 1926; the script is undeciphered, and decline theories include climate change, a drying Ghaggar-Hakra river, a shifted monsoon and reduced trade (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Indus_Valley_Civilization/" },
    { id: "WHC-DHOLAVIRA", text: "UNESCO World Heritage Centre, Dholavira: a Harappan City: the southern centre of the Harappan civilisation on the arid island of Khadir in Gujarat, India, inscribed in 2021; the city had a system of channels and reservoirs to collect and store water (checked 22 Dec 2026).", url: "https://whc.unesco.org/en/list/1645" },
    { id: "NCERT-HARAPPA", text: "NCERT, Bricks, Beads and Bones (Themes in Indian History, chapter 1): the mature Harappan civilisation is dated about 2600 to 1900 BCE; grains found at Harappan sites include wheat, barley, lentil, chickpea and sesame; seals often show animal motifs and signs from a script that is undeciphered; archaeologists reconstruct animal use from bones of cattle, sheep, goat, buffalo and pig (checked 22 Dec 2026).", url: "https://sathee.iitk.ac.in/ncert-books/class-12/themes-in-indian-history/chapter-01-bricks-beads-and-bones-the-harappan-civilisation" },
    { id: "NORTON-INDUS", text: "W. W. Norton, The Indus River Valley: A Parallel Culture: farming on the Indus plain depended on the river's annual floods, which covered the plain from June to September, and Harappans traded along the river and beyond (checked 22 Dec 2026).", url: "https://nerd.wwnorton.com/ebooks/epub/worldscon3v1/EPUB/content/2.4-chapter02.xhtml" },
    { id: "IJHS-CROPS", text: "Indian Journal of History of Science, vol. 55 no. 4 (2020): Indus populations used multi-cropping across two seasons, growing rice, millets and beans in summer and wheat, barley and pulses in winter, which needed different watering (checked 22 Dec 2026).", url: "https://cahc.jainuniversity.ac.in/assets/ijhs/Vol55_4_2020__Art06.pdf" },
    { id: "HARAPPA-TOYS", text: "Harappa.com, Toys of the Indus Valley: terracotta carts and wheels, toy boats and hollow bird figurines with a hole that let them be used as whistles have been found at Harappan sites; some figurines may have been toys (checked 22 Dec 2026).", url: "https://www.harappa.com/content/toys-indus-valley" },
    { id: "LUMEN-HARAPPAN", text: "Lumen Learning, Harappan Culture: seals were commonly found and decorated with animals such as elephants, tigers and water buffalo; the Indus script is undeciphered and is thought to have developed independently of the writing of Mesopotamia and Egypt; Harappans developed a system of standard weights and measures, with the smallest division on an ivory scale from Lothal about 1.6 mm (checked 22 Dec 2026).", url: "https://courses.lumenlearning.com/suny-worldhistory/chapter/harappan-culture/" },
    { id: "WIKI-MELUHHA", text: "Wikipedia, Meluhha and Indus-Mesopotamia relations (a secondary source, marked for a second reviewer): most scholars think Meluhha was the Sumerian name for the Indus civilisation; carnelian beads from the Indus were found in Ur tombs of about 2600 to 2450 BCE; Akkadian records mention timber, carnelian and ivory imported from Meluhha; Indus seals have been found at Ur, Babylon and Kish, but only about fourteen Indus weights have been found in Mesopotamia, Susa and the Gulf, so the archaeological trace of the trade is small (checked 22 Dec 2026).", url: "https://en.wikipedia.org/wiki/Indus-Mesopotamia_relations" },
    { id: "CAM-MONSOON", text: "University of Cambridge, Decline of Bronze Age megacities linked to climate change: about 4,100 years ago the summer monsoon in northwest India abruptly weakened, causing a drought of about 200 years that coincided with the start of the decline of the Indus civilisation; the evidence comes from snail shells in the sediments of the ancient lake Kotla Dahar in Haryana; the authors say it is a strong indication, not proof, and Cameron Petrie says it is unlikely that there was a single cause (checked 22 Dec 2026).", url: "https://www.cam.ac.uk/research/news/decline-of-bronze-age-megacities-linked-to-climate-change" },
    { id: "ABDN-HAKRA", text: "University of Aberdeen, climate change in the collapse of the Indus civilisation (2012): a study found that the Ghaggar-Hakra river was fed by monsoon rain, not Himalayan glaciers, so when the monsoon weakened the river dried up; people moved east and settlements shrank into smaller farming communities (checked 22 Dec 2026).", url: "https://abdn.ac.uk/news/4396" }
  );

  ID.levels.push({
    n: 6,
    think: "compare",
    skill: "sites-and-spread",
    lesson: [
      {
        say: "Where were the Indus cities? Harappa and Mohenjo-daro lay along the Indus River, in what is now Pakistan. More cities lay further south and east, in what is now India. Dholavira and Lothal were in Gujarat. This map is a sketch and not exact.",
        svg: idMapSVG(),
        predict: {
          q: "Which river gave the civilisation its name?",
          options: ["The Indus", "The Nile", "The Thames"],
          correct: 0,
          why: "The Indus civilisation is named after the Indus River."
        },
        fact: "Harappa and Mohenjo-daro were in modern Pakistan. Dholavira was in Gujarat, India.",
        words: [["civilisation", "a society with cities, rulers, trade and writing or records"]],
        spots: [SF(0.48, 0.3, "Harappa", "Harappa was one of the two biggest cities."), SF(0.36, 0.55, "Mohenjo-daro", "Mohenjo-daro had a great public bath."), SF(0.28, 0.82, "Dholavira", "Dholavira stood in Gujarat, India, in dry land.")]
      },
      {
        say: "The civilisation was huge. Its cities and towns stretched about fifteen hundred kilometres along the Indus. That is wider than the land of ancient Egypt or Sumer.",
        svg: idSpanSVG(),
        fact: "The Indus civilisation stretched about 1,500 km along the Indus.",
        words: [["kilometre", "a thousand metres"]]
      },
      {
        say: "The biggest cities were big. Harappa covered about one hundred and fifty hectares. Harappa and Mohenjo-daro each held about forty thousand people, and maybe more.",
        svg: idCitySVG(),
        predict: {
          q: "About how many people lived in Harappa or Mohenjo-daro?",
          options: ["About 40,000", "About 400", "About 4 million"],
          correct: 0,
          why: "Each big city held about 40,000 people or more."
        },
        fact: "Harappa covered about 150 hectares. Harappa and Mohenjo-daro each held about 40,000 people or more.",
        words: [["hectare", "a unit of land area, 10,000 square metres"]]
      },
      {
        say: "When was this? The big cities flourished from about 2600 to 1900 BCE. Smaller villages came before. The Late Harappan time lasted until about 1500 BCE. Sources give slightly different dates, so these are rounded.",
        svg: idPhasesSVG(),
        fact: "The big cities flourished about 2600 to 1900 BCE. The Late Harappan time ran to about 1500 BCE.",
        words: [["BCE", "before the common era, counting years backwards"]]
      },
      {
        say: "Dholavira stood in dry land on an island in Gujarat. The people dug reservoirs and channels to catch and store water. UNESCO made it a World Heritage Site in 2021.",
        svg: idDholaviraSVG(),
        predict: {
          q: "How did the people of Dholavira cope with dry land?",
          options: ["They stored water in reservoirs", "They moved the sea", "They avoided water altogether"],
          correct: 0,
          why: "Dholavira had channels and reservoirs to collect and store water."
        },
        fact: "Dholavira had channels and reservoirs to collect and store water. It became a World Heritage Site in 2021.",
        words: [["reservoir", "a place where water is stored"]]
      },
      {
        say: "So the Indus civilisation was a network. Big cities and small towns, near the river and far from it, shared the same bricks and weights. They were many places that were alike.",
        svg: chainSVG(["Cities spread over 1,500 km", "Places far apart used the same bricks", "A network, not one city"]),
        fact: "Indus cities used bricks and weights of matching sizes over a very wide area.",
        words: [["network", "many places joined together"]]
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Where and when?",
        hint: "Think about rivers, size and dates.",
        cases: [
          {
            story: "Check the map of the Indus cities.",
            slots: [
              { lead: "The civilisation is named after the...", a: "Indus River", w: [{ t: "Nile", tag: "river-swap" }, { t: "Thames", tag: "river-swap" }], hint: "Look at the name." },
              { lead: "Harappa was in what is now...", a: "Pakistan", w: [{ t: "Egypt", tag: "place-swap" }, { t: "Greece", tag: "place-swap" }], hint: "Along the river." },
              { lead: "Dholavira was in the Indian state of...", a: "Gujarat", w: [{ t: "Wales", tag: "place-swap" }, { t: "Texas", tag: "place-swap" }], hint: "In the west of India." },
              { lead: "The civilisation stretched about...", a: "1,500 km", w: [{ t: "15 km", tag: "number-swap" }, { t: "150,000 km", tag: "number-swap" }], hint: "Very wide." }
            ]
          },
          {
            story: "Check the size and the age of the Indus cities.",
            slots: [
              { lead: "Each big city held about...", a: "40,000 people", w: [{ t: "40 people", tag: "number-swap" }, { t: "4 million people", tag: "number-swap" }], hint: "A large town." },
              { lead: "The big cities flourished about...", a: "2600 to 1900 BCE", w: [{ t: "260 to 190 BCE", tag: "number-swap" }, { t: "2600 to 1900 CE", tag: "number-swap" }], hint: "Over 4,000 years ago." },
              { lead: "Dholavira stored water in...", a: "reservoirs", w: [{ t: "pyramids", tag: "civ-mix" }, { t: "ziggurats", tag: "civ-mix" }], hint: "It was dry land." },
              { lead: "Dholavira became a World Heritage Site in...", a: "2021", w: [{ t: "1021", tag: "number-swap" }, { t: "1921", tag: "number-swap" }], hint: "Very recently." }
            ]
          }
        ]
      }
    },
    quiz: [
      Q("About how long was the Indus civilisation from end to end?", "About 1,500 km", [["About 15 km", "number-swap"], ["About 150,000 km", "number-swap"]], "The civilisation stretched about 1,500 km along the Indus.", "WHE-INDUS2"),
      Q("In which Indian state was Dholavira?", "Gujarat", [["Kerala", "place-swap"], ["Assam", "place-swap"]], "Dholavira is on the island of Khadir in Gujarat.", "WHC-DHOLAVIRA"),
      Q("What did the people of Dholavira build to cope with dry land?", "Reservoirs and channels", [["Pyramids", "civ-mix"], ["Ziggurats", "civ-mix"]], "They collected and stored water in reservoirs.", "WHC-DHOLAVIRA"),
      Q("About how many hectares did Harappa cover?", "About 150", [["About 5", "number-swap"], ["About 50,000", "number-swap"]], "Harappa covered about 150 hectares.", "WHE-INDUS2"),
      Q("When did the big Indus cities flourish?", "About 2600 to 1900 BCE", [["About 600 to 100 BCE", "number-swap"], ["About 1600 to 1900 CE", "number-swap"]], "The mature Harappan period is dated about 2600 to 1900 BCE.", "NCERT-HARAPPA"),
      Q("Which river gave the civilisation its name?", "The Indus", [["The Tigris", "river-swap"], ["The Yellow River", "river-swap"]], "The civilisation is named after the Indus River.", "UNESCO-138", true)
    ]
  });

  ID.levels.push({
    n: 7,
    think: "sequence",
    skill: "flood-and-fields",
    lesson: [
      {
        say: "Farming depended on the river. Each year the Indus flooded the plain from about June to September. The water brought fresh mud and soaked the ground. Then the water went down.",
        svg: idFloodSVG(),
        predict: {
          q: "What did the yearly flood give the fields?",
          options: ["Water and fresh mud", "Salt and sand only", "Stones"],
          correct: 0,
          why: "The flood soaked the plain and left fresh mud for crops."
        },
        fact: "The Indus flooded the plain each year from June to September, and farming depended on the flood.",
        words: [["flood plain", "flat land beside a river that floods"]]
      },
      {
        say: "Put the farming year in order. The flood covers the land. The water goes down and the farmer sows seed. The crop ripens and is harvested. Then the grain is stored.",
        svg: chainSVG(["The flood soaks the land", "Farmers sow in the wet soil", "The crop ripens and is cut", "Grain is stored for later"]),
        fact: "Farming on the Indus plain followed the river's yearly flood.",
        words: [["sow", "to plant seed in the ground"], ["harvest", "to cut and gather a crop"]]
      },
      {
        say: "What did they grow? Grains found at Harappan sites include wheat, barley, lentils, chickpeas and sesame. Cotton was grown too, to weave into cloth.",
        svg: idCropsSVG(),
        predict: {
          q: "Which of these crops was found at Harappan sites?",
          options: ["Wheat", "Maize", "Tea"],
          correct: 0,
          why: "Wheat and barley were found at Harappan sites."
        },
        fact: "Harappan sites have wheat, barley, lentils, chickpeas and sesame. Cotton was grown too.",
        words: [["lentil", "a small round seed eaten as a pulse"]]
      },
      {
        say: "Farmers grew crops in two seasons. In winter they grew wheat, barley and pulses. In summer they grew rice, millets and beans. Each needed a different amount of water.",
        svg: idSeasonsSVG(),
        fact: "Indus farmers grew crops in two seasons: wheat, barley and pulses in winter, and rice, millets and beans in summer.",
        words: [["millet", "a small grain grown in dry places"], ["pulse", "a seed such as a lentil or a bean"]]
      },
      {
        say: "Animals mattered too. Bones show people kept cattle, sheep, goats and buffalo. Cattle pulled carts. Toy carts made of clay show what the real ones looked like.",
        svg: idCartSVG(),
        fact: "Harappan sites have bones of cattle, sheep, goat, buffalo and pig. Clay toy carts show how carts looked.",
        words: [["cattle", "cows and oxen"]]
      },
      {
        say: "A farmer's year needed storage. Grain was kept in large granaries. Extra food let some people work as potters, bead makers and traders, not farmers.",
        svg: chainSVG(["Flood waters feed the fields", "Crops grow in two seasons", "Spare grain feeds other workers", "Cities can grow"]),
        fact: "A surplus of grain let some people work as craftspeople and traders.",
        words: [["granary", "a building for storing grain"]]
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "Winter or summer crop?",
        prompt: "Tap an item. Then tap the group where it belongs.",
        afterPick: "Now tap the group where it belongs.",
        afterPick0: "Tap an item first.",
        hint: "Winter crops: wheat, barley and pulses. Summer crops: rice, millets and beans.",
        bins: [{ id: "win", label: "Winter crop" }, { id: "sum", label: "Summer crop" }],
        items: [
          { id: "wheat", label: "Wheat", icon: "wheat", bin: "win" },
          { id: "barley", label: "Barley", icon: "wheat", bin: "win" },
          { id: "pulses", label: "Pulses", icon: "seedling", bin: "win" },
          { id: "rice", label: "Rice", icon: "seedling", bin: "sum" },
          { id: "millet", label: "Millets", icon: "wheat", bin: "sum" },
          { id: "beans", label: "Beans", icon: "seedling", bin: "sum" }
        ]
      }
    },
    quiz: [
      Q("When did the Indus flood the plain?", "From about June to September", [["In the middle of winter", "season-swap"], ["Never", "false-certainty"]], "The yearly flood covered the plain from June to September.", "NORTON-INDUS"),
      Q("Which grain was found at Harappan sites?", "Wheat and barley", [["Maize and quinoa", "crop-mix"], ["Tea and coffee", "crop-mix"]], "Wheat and barley were grown on the Indus plain.", "NCERT-HARAPPA"),
      Q("Which crops grew in winter?", "Wheat, barley and pulses", [["Rice, millets and beans", "season-swap"], ["Only cotton", "season-swap"]], "Winter crops were wheat, barley and pulses.", "IJHS-CROPS"),
      Q("Which animals pulled carts?", "Cattle", [["Camels", "animal-swap"], ["Elephants", "animal-swap"]], "Cattle pulled carts, as shown by clay toy carts and bones.", "HARAPPA-TOYS"),
      Q("What is a pulse?", "A seed such as a lentil or a bean", [["A heartbeat", "word-guess"], ["A kind of cloth", "word-guess"]], "Pulses are seeds like lentils and beans.", "NCERT-HARAPPA"),
      Q("Which toy shows that carts had wheels?", "A clay toy cart", [["A paper kite", "material-guess"], ["A plastic car", "modern-guess"]], "Clay toy carts and wheels were found at Harappan sites.", "HARAPPA-TOYS", true)
    ]
  });

  ID.levels.push({
    n: 8,
    think: "calculate",
    skill: "weights-and-measures",
    lesson: [
      {
        say: "Indus bricks were all made in the same sizes. Weights were stone cubes in a regular series. A buyer in one city could trust a weight from another. Fair trade needs the same weights.",
        svg: idStonesSVG(),
        predict: {
          q: "Why were standard weights useful for trade?",
          options: ["Everyone could trust the amounts", "They made goods heavier", "They stopped the river flooding"],
          correct: 0,
          why: "Matching weights meant buyers and sellers could trust the amounts."
        },
        fact: "Indus weights were stone cubes in a regular series, and bricks were made in standard sizes.",
        words: [["standard", "the same size or amount every time"]]
      },
      {
        say: "Measuring was careful too. A scale made of ivory was found at Lothal. Its smallest division is about one point six millimetres. Ten divisions make sixteen millimetres.",
        svg: idRulerSVG(),
        predict: {
          q: "One division is 1.6 millimetres. How long are 10 divisions?",
          options: ["16 millimetres", "1.6 millimetres", "160 millimetres"],
          correct: 0,
          why: "10 times 1.6 is 16 millimetres."
        },
        fact: "An ivory scale from Lothal has divisions of about 1.6 mm.",
        words: [["millimetre", "a thousandth of a metre"]]
      },
      {
        say: "Streets followed a plan. The main streets were typically twice as wide as the side lanes. If a side lane was three metres wide the main street would be six metres.",
        svg: idStreetSVG(),
        predict: {
          q: "A side lane is 3 metres wide. How wide is the main street?",
          options: ["6 metres", "1.5 metres", "9 metres"],
          correct: 0,
          why: "Twice 3 is 6 metres."
        },
        fact: "Main streets were typically twice as wide as side lanes.",
        words: [["lane", "a narrow street"]]
      },
      {
        say: "Plan and measure. Bricks of the same size could be stacked into straight walls. Streets of regular widths made a grid. People who plan in this way need a shared measuring system.",
        svg: chainSVG(["Standard bricks", "Straight walls and grids", "A planned city"]),
        fact: "Standard bricks and a shared measuring system made planned cities possible.",
        words: [["planned city", "a city laid out in advance"]]
      },
      {
        say: "Sum time. A small trader weighs five cubes. Each cube is the same weight. If one cube weighs 14 units, then five weigh 5 times 14, which is 70 units.",
        svg: idStonesSVG(),
        predict: {
          q: "One cube weighs 14 units. How much do 5 cubes weigh?",
          options: ["70 units", "19 units", "140 units"],
          correct: 0,
          why: "5 times 14 is 70."
        },
        fact: "Because weights were standard, a trader could multiply to find a total.",
        words: [["unit", "a fixed amount used for measuring"]]
      },
      {
        say: "Why do we say standard measures are a big deal? Because they need agreement between many people. Historians use standard bricks and weights as evidence for a shared way of working across many towns.",
        svg: chainSVG(["Matching bricks in many towns", "Matching weights in many towns", "People agreed on how to build and trade"]),
        fact: "Pottery, seals, weights and bricks of the Indus cities were extraordinarily uniform.",
        words: [["uniform", "the same everywhere"]]
      }
    ],
    do: {
      engine: "predict",
      cfg: {
        title: "Measure it",
        beats: [
          {
            say: "A scale has divisions of 1.6 millimetres each. You count 5 divisions.",
            svg: idRulerSVG(),
            reveal: idRulerSVG(),
            predict: { q: "How long is that?", options: ["8 millimetres", "5 millimetres", "16 millimetres"], correct: 0, why: "5 times 1.6 is 8 millimetres." }
          },
          {
            say: "A main street is twice as wide as a side lane. The side lane is 4 metres wide.",
            svg: idStreetSVG(),
            reveal: idStreetSVG(),
            predict: { q: "How wide is the main street?", options: ["8 metres", "2 metres", "6 metres"], correct: 0, why: "Twice 4 is 8 metres." }
          }
        ]
      }
    },
    quiz: [
      Q("What shape were many Indus weights?", "Stone cubes", [["Gold coins", "money-guess"], ["Metal balls", "tool-guess"]], "Weights were stone cubes in a regular series.", "WHE-INDUS2"),
      Q("What is the smallest division on the Lothal ivory scale?", "About 1.6 millimetres", [["About 16 centimetres", "number-swap"], ["About 1.6 metres", "number-swap"]], "The smallest division was about 1.6 mm.", "LUMEN-HARAPPAN"),
      Q("How wide were main streets compared with side lanes?", "Typically twice as wide", [["Half as wide", "number-swap"], ["The same width", "number-swap"]], "Main streets were typically twice the width of side lanes.", "WHE-INDUS2"),
      Q("Why do matching weights help trade?", "Buyers and sellers trust the amounts", [["They make carts faster", "cause-swap"], ["They make rivers flood", "cause-swap"]], "Standard weights let people trust the amounts.", "IMSC-INDUS"),
      Q("A cube weighs 14 units. What do 3 cubes weigh?", "42 units", [["17 units", "number-swap"], ["140 units", "number-swap"]], "3 times 14 is 42.", "WHE-INDUS2"),
      Q("Which feature of Indus cities carried waste water along the streets?", "The drains", [["The granary", "role-swap"], ["The seals", "role-swap"]], "Cities had drainage systems along the streets.", "EBSCO-INDUS", true)
    ]
  });

  ID.levels.push({
    n: 9,
    think: "trace",
    skill: "trade-routes",
    lesson: [
      {
        say: "Trade went by river, road and sea. Indus traders sent goods toward Mesopotamia. Sumerians wrote about a distant land called Meluhha. Most scholars think Meluhha was the Indus civilisation.",
        svg: idRoutesSVG(),
        predict: {
          q: "What did Sumerians call the land of the Indus, according to most scholars?",
          options: ["Meluhha", "Kemet", "Anyang"],
          correct: 0,
          why: "Most scholars think Meluhha was the Sumerian name for the Indus civilisation."
        },
        fact: "Most scholars think Meluhha was the Sumerian name for the Indus civilisation.",
        words: [["Meluhha", "the Sumerian name for a distant land, probably the Indus civilisation"], ["scholar", "an expert who studies a subject"]]
      },
      {
        say: "What did Meluhha send? Records name timber, carnelian and ivory. Carnelian is a red stone. Beads of carnelian made in the Indus region were found in graves at Ur from about 2600 to 2450 BCE.",
        svg: idBeadsSVG(),
        fact: "Carnelian beads from the Indus were found in graves at Ur dating about 2600 to 2450 BCE.",
        words: [["carnelian", "a red-orange stone used for beads"], ["import", "to bring in goods from another place"]]
      },
      {
        say: "Seals helped trade. A stone seal pressed into clay left a mark. A bundle sealed with clay showed whose goods they were. Seals with Indus signs have been found in Mesopotamia, at Ur and Kish.",
        svg: idSealingSVG(),
        predict: {
          q: "What did a seal pressed into clay show?",
          options: ["Whose goods they were", "What time it was", "How heavy a cart was"],
          correct: 0,
          why: "A seal mark showed who owned or sent the goods."
        },
        fact: "Indus seals have been found at Ur, Babylon and Kish in Mesopotamia.",
        words: [["seal", "a carved stone pressed into clay to leave a mark"]]
      },
      {
        say: "How sure are we? Only about fourteen Indus weights have been found in Mesopotamia, Susa and the Gulf. That is small. Historians say the trade was real but small and uneven. We have to be careful not to claim too much.",
        svg: chainSVG(["Seals and beads found far away", "But only about 14 Indus weights found", "So the trade was real but not huge"]),
        fact: "Only about fourteen Indus weights have been found in Mesopotamia, Susa and the Gulf.",
        words: [["evidence", "facts you can use to show something is true"]]
      },
      {
        say: "Lothal in Gujarat is a famous trading town. People there made beads. A large brick basin there is nicknamed the dockyard. Scholars are not all sure what it was for.",
        svg: idLothalSVG(),
        fact: "Lothal in Gujarat made beads. Its brick basin is called the dockyard, but scholars debate what it was.",
        words: [["dockyard", "a place where ships are built or repaired"]]
      },
      {
        say: "The Indus people also traded close to home. Along the river, boats and ox carts moved grain and goods between towns. Trade needed standard weights and seals.",
        svg: riverTradeSVG("Trade along the river"),
        fact: "Goods moved along the river and by ox cart between Indus towns.",
        words: [["trader", "a person who buys and sells goods"]]
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Follow the trade",
        hint: "Think about Meluhha, carnelian and seals.",
        cases: [
          {
            story: "Check what traders carried toward Mesopotamia.",
            slots: [
              { lead: "A red stone used for beads is...", a: "carnelian", w: [{ t: "bronze", tag: "material-swap" }, { t: "papyrus", tag: "material-swap" }], hint: "Found in graves at Ur." },
              { lead: "Sumerians called the Indus land...", a: "Meluhha", w: [{ t: "Sumer", tag: "name-swap" }, { t: "Uruk", tag: "name-swap" }], hint: "Most scholars think so." },
              { lead: "Indus seals were found at Ur, Babylon and...", a: "Kish", w: [{ t: "London", tag: "place-swap" }, { t: "Giza", tag: "place-swap" }], hint: "A Sumerian city." },
              { lead: "A seal pressed into clay showed...", a: "whose goods they were", w: [{ t: "the weather", tag: "use-guess" }, { t: "the price in coins", tag: "money-guess" }], hint: "A mark of ownership." }
            ]
          },
          {
            story: "Check how sure we can be about Indus trade.",
            slots: [
              { lead: "Indus weights found in Mesopotamia and the Gulf number about...", a: "fourteen", w: [{ t: "fourteen thousand", tag: "number-swap" }, { t: "none at all", tag: "false-certainty" }], hint: "A small number." },
              { lead: "A careful historian says Indus trade was...", a: "real but small and uneven", w: [{ t: "proved to be enormous", tag: "false-certainty" }, { t: "completely imaginary", tag: "false-certainty" }], hint: "Weigh the evidence." },
              { lead: "The brick basin at Lothal is nicknamed the...", a: "dockyard", w: [{ t: "palace", tag: "word-guess" }, { t: "library", tag: "word-guess" }], hint: "For ships." },
              { lead: "Lothal was a town that made...", a: "beads", w: [{ t: "pyramids", tag: "civ-mix" }, { t: "chariots", tag: "civ-mix" }], hint: "Also traded." }
            ]
          }
        ]
      }
    },
    quiz: [
      Q("What was Meluhha?", "A distant land, probably the Indus civilisation", [["A Greek god", "civ-mix"], ["A kind of boat", "word-guess"]], "Most scholars think Meluhha was the Sumerian name for the Indus civilisation.", "WIKI-MELUHHA"),
      Q("What stone were the beads found at Ur made of?", "Carnelian", [["Granite", "material-swap"], ["Marble", "material-swap"]], "Carnelian beads from the Indus were found in Ur graves.", "WIKI-MELUHHA"),
      Q("Where were Indus seals found in Mesopotamia?", "At Ur, Babylon and Kish", [["At Giza and Memphis", "place-swap"], ["At Athens and Sparta", "place-swap"]], "Indus seals have been found in several Mesopotamian cities.", "WIKI-MELUHHA"),
      Q("What made historians careful about how big Indus trade was?", "Only about fourteen Indus weights were found abroad", [["Nothing was ever found abroad", "false-certainty"], ["Thousands of Indus weights were found abroad", "false-certainty"]], "The small number of finds suggests the trade was real but modest.", "WIKI-MELUHHA"),
      Q("What did a stone seal do when pressed into clay?", "Left a mark that showed ownership", [["Cooked the clay", "use-guess"], ["Cut the rope", "use-guess"]], "The mark showed whose goods a bundle held.", "LUMEN-HARAPPAN"),
      Q("What was special about the bricks and weights across the Indus cities?", "They matched in size over a wide area", [["Each city used different sizes", "false-certainty"], ["They were made of gold", "material-guess"]], "The bricks and weights were very uniform.", "IMSC-INDUS", true)
    ]
  });

  ID.levels.push({
    n: 10,
    think: "decode",
    skill: "seals-and-script",
    lesson: [
      {
        say: "Thousands of seals have been found. A typical seal is made of soapstone and is a little over three centimetres wide. It shows an animal and a line of signs.",
        svg: idSealSVG(),
        fact: "Indus seals were made of soapstone and were a little over 3 cm wide.",
        words: [["soapstone", "a soft stone that is easy to carve"]]
      },
      {
        say: "Which animals? Elephants, tigers and water buffalo appear. The most common animal looks like a bull with one horn. Often called the unicorn, it appears on about eleven hundred of seventeen hundred seals and sealings counted in one study.",
        svg: idSealSVG(),
        predict: {
          q: "Which animal appears most often on Indus seals?",
          options: ["A one-horned animal called the unicorn", "A lion", "A camel"],
          correct: 0,
          why: "The one-horned animal, called the unicorn, appears on most seals."
        },
        fact: "The unicorn appears on 1,156 of 1,755 seals and sealings.",
        words: [["motif", "a repeated picture or pattern"]]
      },
      {
        say: "A seal is also a stamp. Pressed into soft clay it leaves a raised picture. The picture and signs show who sent a bundle.",
        svg: idClaySVG(),
        fact: "Seals were pressed into clay to leave an impression. The impression shows what the seal carved.",
        words: [["impression", "a mark pressed into a soft surface"]]
      },
      {
        say: "Can we read the signs? No. The Indus script is undeciphered. Nobody can read it. Most inscriptions are very short. There is nothing like the Rosetta Stone that would give a translation.",
        svg: idScriptSVG(),
        predict: {
          q: "Can anyone read Indus writing today?",
          options: ["No, it is undeciphered", "Yes, all of it", "Yes, but only the numbers"],
          correct: 0,
          why: "The Indus script has not been deciphered."
        },
        fact: "The Indus script is undeciphered. It seems to have developed independently of the writing of Mesopotamia and Egypt.",
        words: [["undeciphered", "not yet read or understood"]]
      },
      {
        say: "What can we still learn? We can count the signs and see where they were used. The same kinds of signs turn up on seals, tablets and pots across many towns. That shows people far apart used the same writing system.",
        svg: chainSVG(["Signs on seals, pots and tablets", "The same signs in many towns", "One shared system, still unread"]),
        fact: "The same Indus signs appear in many towns, so the writing system was shared.",
        words: [["inscription", "writing cut or pressed into an object"]]
      },
      {
        say: "Compare with Egypt and Sumer. People can read those because of a Rosetta Stone or clay tablets in a known language. For the Indus we have no such key. A good historian says what is known and what is not.",
        svg: chainSVG(["Egypt: Rosetta Stone helped", "Sumer: tablets in languages we know", "Indus: no key found yet"]),
        fact: "Egypt and Sumer could be read once a key was found. The Indus script has no key yet.",
        words: [["key", "a clue that unlocks a code"]]
      }
    ],
    do: {
      engine: "claim",
      cfg: {
        title: "Check the claim about Indus writing",
        questions: [
          CL("Dev says: Experts can read the Indus seals as easily as Egyptian hieroglyphs.", "Is Dev right?", "No. The Indus script is undeciphered", [["Yes. Every seal has been translated", "false-certainty"], ["Yes. It uses the same letters as English", "false-certainty"]], "The script has not been deciphered, unlike hieroglyphs.", "NCERT-HARAPPA"),
          CL("Mia says: The unicorn is a common animal on Indus seals.", "Is Mia right?", "Yes. It appears on most of the seals counted", [["No. It never appears", "false-certainty"], ["No. Only lions appear", "animal-swap"]], "The unicorn appears on 1,156 of 1,755 seals and sealings.", "WHE-INDUS2"),
          CL("Leo says: The Indus script was copied from Sumerian writing.", "Is Leo right?", "No. It seems to have developed independently", [["Yes. It is Sumerian cuneiform", "false-certainty"], ["Yes. It uses Egyptian signs", "false-certainty"]], "The Indus script is thought to have developed independently.", "LUMEN-HARAPPAN")
        ]
      }
    },
    quiz: [
      Q("What stone were Indus seals usually made of?", "Soapstone", [["Gold", "material-swap"], ["Glass", "material-swap"]], "Seals were made of soft soapstone.", "WHE-INDUS2"),
      Q("About how wide was a typical seal?", "A little over 3 centimetres", [["About 30 centimetres", "number-swap"], ["About 3 metres", "number-swap"]], "Seals were a little over 3 cm across.", "WHE-INDUS2"),
      Q("Which animals decorate Indus seals?", "Elephants, tigers and water buffalo", [["Dragons and phoenixes", "animal-swap"], ["Only horses and camels", "animal-swap"]], "Seals show animals such as elephants, tigers and water buffalo.", "LUMEN-HARAPPAN"),
      Q("What happened when a seal was pressed into clay?", "It left an impression", [["The clay melted", "cause-swap"], ["The clay turned to stone", "cause-swap"]], "The seal left a raised impression of its carving.", "LUMEN-HARAPPAN"),
      Q("Why can nobody read Indus writing yet?", "No key has been found to decipher it", [["It was written in English", "false-certainty"], ["All the seals were lost", "false-certainty"]], "The script is undeciphered, and most inscriptions are short.", "NCERT-HARAPPA"),
      Q("What helped scholars read Egyptian writing?", "The Rosetta Stone", [["The Indus seals", "name-swap"], ["The Standard of Ur", "name-swap"]], "The Rosetta Stone gave a translation key for hieroglyphs.", "WHE-INDUS", true)
    ]
  });

  ID.levels.push({
    n: 11,
    think: "distinguish",
    skill: "why-cities-faded",
    lesson: [
      {
        say: "After about 1900 BCE the great cities were slowly left. Historians still ask why. Many causes have been suggested, and no single one has been proved. Let's weigh the clues.",
        svg: idMoveSVG(),
        fact: "After about 1900 BCE the Indus cities declined. Many causes have been suggested.",
        words: [["decline", "to become smaller or weaker"]]
      },
      {
        say: "Clue one is rain. About four thousand one hundred years ago the summer monsoon weakened in north-west India. A drought followed that lasted about two hundred years.",
        svg: idRainSVG(),
        predict: {
          q: "What does a weaker monsoon mean for farmers?",
          options: ["Less rain and drier fields", "More floods", "No change"],
          correct: 0,
          why: "A weaker summer monsoon brings less rain and drought."
        },
        fact: "About 4,100 years ago the summer monsoon weakened in north-west India, causing a drought of about 200 years.",
        words: [["monsoon", "a wind that brings heavy seasonal rain"], ["drought", "a long time with very little rain"]]
      },
      {
        say: "How do we know? Scientists studied snail shells in the mud of an old lake in Haryana. The chemistry of the shells shows when the lake was wet or dry. Shells from after the event show drier years.",
        svg: idLakeSVG(),
        fact: "Scientists studied snail shells from the old lake Kotla Dahar in Haryana to learn how wet or dry it was.",
        words: [["sediment", "mud and sand that settles at the bottom of water"]]
      },
      {
        say: "Clue two is a river. The Ghaggar-Hakra was fed by monsoon rain, not by glaciers. When the monsoon weakened the river dried up. Settlements moved east and became small farming villages.",
        svg: idRiverDrySVG(),
        predict: {
          q: "What happened to many people as the rivers weakened?",
          options: ["They moved and settled in smaller villages", "They built more big cities", "They sailed to Egypt"],
          correct: 0,
          why: "Settlements shifted east and became smaller farming communities."
        },
        fact: "The Ghaggar-Hakra was fed by monsoon rain and dried up when the monsoon weakened. People moved east to smaller villages.",
        words: [["settlement", "a place where people live together"]]
      },
      {
        say: "Other ideas are on the list too. Too many people. Less trade. Floods. War and conflict. Evidence for some is weak. Archaeologist Cameron Petrie says it is unlikely there was a single cause.",
        svg: chainSVG(["Weaker monsoon, drier fields", "Rivers shrink or move", "Trade and cities weaken", "People move to villages"]),
        fact: "It is unlikely that there was a single cause for the decline of the Indus cities.",
        words: [["cause", "a reason something happens"]]
      },
      {
        say: "The Indus people did not vanish. They changed crops, spread out and moved. The cities faded but people lived on. A careful historian says what the evidence shows and what is still debated.",
        svg: idHouseSVG(),
        fact: "The cities declined, but people did not vanish. They moved and lived in smaller communities.",
        words: [["debate", "a discussion where people disagree"]]
      }
    ],
    do: {
      engine: "claim",
      cfg: {
        title: "Why did the cities fade?",
        questions: [
          CL("Sam says: One invading army destroyed the Indus cities in a single year.", "Is Sam right?", "No. Evidence points to many causes over time", [["Yes. It is proven", "false-certainty"], ["Yes. A flood did it overnight", "false-certainty"]], "Researchers say it is unlikely that there was a single cause.", "CAM-MONSOON"),
          CL("Priya says: Climate may have played a part in the decline.", "Is Priya right?", "Yes. A weaker monsoon is a strong clue", [["No. Climate is never involved", "false-certainty"], ["No. The rain increased", "false-certainty"]], "A weaker monsoon about 4,100 years ago coincided with the start of the decline.", "CAM-MONSOON"),
          CL("Omar says: The Ghaggar-Hakra river was fed only by Himalayan glaciers.", "Is Omar right?", "No. It was fed by monsoon rain", [["Yes. Glaciers fed it all year", "false-certainty"], ["Yes. It was a spring", "false-certainty"]], "A study found the river was monsoon-fed and dried when rain weakened.", "ABDN-HAKRA")
        ]
      }
    },
    quiz: [
      Q("About when did the summer monsoon weaken in north-west India?", "About 4,100 years ago", [["About 410 years ago", "number-swap"], ["About 41,000 years ago", "number-swap"]], "The weakening is dated about 4,100 years ago.", "CAM-MONSOON"),
      Q("How long did the drought last, according to the lake study?", "About 200 years", [["About 2 years", "number-swap"], ["About 20,000 years", "number-swap"]], "The drought lasted about 200 years.", "CAM-MONSOON"),
      Q("What did scientists study to learn about the old lake?", "Snail shells in the mud", [["Dinosaur bones", "evidence-swap"], ["Egyptian papyrus", "evidence-swap"]], "Snail shells in the sediments record wet and dry years.", "CAM-MONSOON"),
      Q("What happened to the Ghaggar-Hakra river?", "It dried up as the monsoon weakened", [["It filled with glacier ice", "cause-swap"], ["It turned into the sea", "cause-swap"]], "The river was fed by monsoon rain and dried up when the rain weakened.", "ABDN-HAKRA"),
      Q("What do researchers say about the cause of the decline?", "It was unlikely to have a single cause", [["It was certainly one invasion", "false-certainty"], ["Nobody has any evidence", "false-certainty"]], "Petrie says it is unlikely that there was a single cause.", "CAM-MONSOON"),
      Q("Which crop was found at Harappan sites and grown through winter?", "Wheat", [["Maize", "crop-mix"], ["Tea", "crop-mix"]], "Wheat was a winter crop.", "IJHS-CROPS", true)
    ]
  });

  ID.levels.push({
    n: 12,
    think: "imagine",
    skill: "daily-life",
    lesson: [
      {
        say: "Imagine a house in an Indus city. Houses were built of baked brick. Roofs were flat, and some had wind catchers. A courtyard in the middle let in air and light. Drains carried water away.",
        svg: idHouseSVG(),
        predict: {
          q: "What were many Indus houses built of?",
          options: ["Baked brick", "Snow", "Reeds only"],
          correct: 0,
          why: "Harappa had small brick houses with flat roofs."
        },
        fact: "Harappa had small brick houses with flat roofs, some with wind catchers, and houses had drains.",
        words: [["wind catcher", "a tower that catches the breeze and sends it into a house"]]
      },
      {
        say: "What did children play with? Clay toys were found. There are toy carts with wheels, toy boats, and hollow clay birds with a hole that makes a whistle. Children had fun almost 4,000 years ago.",
        svg: idToysSVG(),
        predict: {
          q: "What could a hollow clay bird with a hole be used for?",
          options: ["A whistle", "A lamp", "A cooking pot"],
          correct: 0,
          why: "A hole in a hollow bird figurine let it be used as a whistle."
        },
        fact: "Toy carts, toy boats and bird whistles of clay have been found at Harappan sites.",
        words: [["whistle", "a small tool that makes a sound when you blow it"]]
      },
      {
        say: "Who was in charge? Strangely we find no palaces, no temples and no standing army. Each city may have had its own governor. How the cities were ruled is still debated.",
        svg: chainSVG(["No palace found", "No temple found", "No army found", "So who ruled? Still debated"]),
        fact: "No palaces, temples or standing army have been found. Each city may have had its own governor.",
        words: [["governor", "a person who runs a region on behalf of a ruler"]]
      },
      {
        say: "People were artists too. A small bronze statue found at Mohenjo-daro in 1926 is called the Dancing Girl. She is about ten centimetres tall. Her hand is on her hip.",
        svg: idStatueSVG(),
        fact: "The Dancing Girl is a bronze statuette about 10 cm tall, found at Mohenjo-daro in 1926.",
        words: [["statuette", "a small statue"]]
      },
      {
        say: "People made cloth, beads and pots. Cotton cloth was woven. Bead makers worked with carnelian. Potters made pots in the same shapes. Work was divided between many skilled people.",
        svg: idBeadsSVG(),
        fact: "Indus people were mainly artisans, farmers and merchants.",
        words: [["artisan", "a person skilled at making things by hand"]]
      },
      {
        say: "Put it together. Floods fed the fields. Farmers made spare grain. Craftspeople and traders lived in planned brick cities and used seals and weights. The Indus civilisation was one of the great early civilisations.",
        svg: chainSVG(["Floods and farming", "Craft and trade", "Planned brick cities", "Seals, weights and signs"]),
        fact: "The Indus civilisation joined farming, craft, trade and planning, and one of its great mysteries is its unread script.",
        words: [["civilisation", "a society with cities, rulers, trade and writing or records"]]
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "A day in an Indus city",
        prompt: "Tap an item. Then tap the group where it belongs.",
        afterPick: "Now tap the group where it belongs.",
        afterPick0: "Tap an item first.",
        hint: "Think about homes, work and play.",
        bins: [{ id: "home", label: "Home" }, { id: "work", label: "Work" }, { id: "play", label: "Play" }],
        items: [
          { id: "brickhome", label: "Baked-brick house", icon: "home", bin: "home" },
          { id: "drain", label: "Drain from the house", icon: "waves", bin: "home" },
          { id: "beads", label: "Making carnelian beads", icon: "beads", bin: "work" },
          { id: "weave", label: "Weaving cotton cloth", icon: "seedling", bin: "work" },
          { id: "cart", label: "Pushing a toy cart", icon: "wheat", bin: "play" },
          { id: "whistle", label: "Blowing a bird whistle", icon: "tablet", bin: "play" }
        ]
      }
    },
    quiz: [
      Q("What kind of roofs did houses at Harappa have?", "Flat roofs", [["Pointed glass roofs", "material-guess"], ["Thatched domes", "material-guess"]], "Harappa had small brick houses with flat roofs.", "WHE-INDUS2"),
      Q("What could a hollow clay bird with a hole be used as?", "A whistle", [["A cup", "use-guess"], ["A lamp", "use-guess"]], "Such figurines could be used as whistles.", "HARAPPA-TOYS"),
      Q("Which buildings have not been found in Indus cities?", "Palaces and temples", [["Houses", "false-certainty"], ["Streets", "false-certainty"]], "No palaces, temples or standing army have been found.", "WHE-INDUS2"),
      Q("How tall is the Dancing Girl statuette?", "About 10 centimetres", [["About 10 metres", "number-swap"], ["About 1 millimetre", "number-swap"]], "She is about 10 cm tall.", "WHE-INDUS2"),
      Q("In which year was the Dancing Girl found at Mohenjo-daro?", "1926", [["1226", "number-swap"], ["1826", "number-swap"]], "She was found in 1926.", "WHE-INDUS2"),
      Q("Which animals bones were found at Harappan sites?", "Cattle, sheep, goat, buffalo and pig", [["Camels and giraffes", "animal-swap"], ["Dragons and unicorns", "animal-swap"]], "Bones show people kept cattle, sheep, goat, buffalo and pig.", "NCERT-HARAPPA", true)
    ]
  });
})();
