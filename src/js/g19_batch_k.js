// Batch K: remaining geography stops without maps. Hemispheres, biomes, resources, trade, map skills, settlements, weathering.
// Notes reuse text already in each stop. Function declarations only at load time.

function kBox(x, y, w, h, fill, label, size, col) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + fill + '" stroke="' + beInk() + '" stroke-width="2.2"/>' + bdT(x + w / 2, y + h / 2 + 4, label, size || 11, "middle", col || beInk());
}

function kGlobe(cid, hi) {
  let s = '<defs><clipPath id="' + cid + '"><circle cx="200" cy="112" r="72"/></clipPath></defs><circle cx="200" cy="112" r="72" fill="#cfe0a8"/><g clip-path="url(#' + cid + ')">';
  if (hi === "n") s += '<rect x="120" y="40" width="160" height="72" fill="#2f5fd0" opacity="0.55"/>';
  if (hi === "s") s += '<rect x="120" y="112" width="160" height="72" fill="#c8432f" opacity="0.5"/>';
  if (hi === "eq") s += '<rect x="120" y="102" width="160" height="20" fill="#e8742a" opacity="0.9"/>';
  if (hi === "tr") s += '<rect x="120" y="78" width="160" height="14" fill="#f0b429" opacity="0.9"/><rect x="120" y="132" width="160" height="14" fill="#f0b429" opacity="0.9"/>';
  if (hi === "po") s += '<rect x="120" y="40" width="160" height="16" fill="#bfdcf0"/><rect x="120" y="168" width="160" height="16" fill="#bfdcf0"/>';
  return s + '</g><circle cx="200" cy="112" r="72" fill="none" stroke="' + beInk() + '" stroke-width="2.6"/><line x1="124" y1="112" x2="276" y2="112" stroke="' + beInk() + '" stroke-width="1.6" stroke-dasharray="5 4"/>';
}

function kHemiSVG(k) {
  const t = ["Northern Hemisphere", "The Equator", "Southern Hemisphere"][k];
  let s = kScene(t, "#cfe6f2", "#cfe6f2") + kGlobe("khc", ["n", "eq", "s"][k]);
  s += bdT(200, 66, k === 0 ? "North" : "", 12, "middle") + bdT(200, 168, k === 2 ? "South" : "", 12, "middle") + bdT(290, 116, k === 1 ? "Equator" : "", 11, "start");
  return s + kCap(t);
}

function kHotSVG(k) {
  const t = ["Equator: warm, rainforest", "Tropics: deserts", "Poles: not hot at all"][k];
  return kScene(t, "#cfe6f2", "#cfe6f2") + kGlobe("khot", ["eq", "tr", "po"][k]) + kCap(t);
}

function kBiomeSVG(k) {
  const b = [["Tropical rainforest", "#2f8a4a"], ["Savannah", "#c8b04a"], ["Desert", "#e3c98a"], ["Deciduous forest", "#8fb86a"], ["Boreal forest", "#2f6a5a"], ["Tundra", "#bfdcf0"]];
  let s = kScene("Six biomes named by Oak", "#cfe6f2", "#e8efe0");
  for (let i = 0; i < 6; i++) {
    const x = 20 + (i % 3) * 124, y = 52 + Math.floor(i / 3) * 64, on = i === k;
    s += '<rect x="' + x + '" y="' + y + '" width="114" height="52" rx="9" fill="' + b[i][1] + '" opacity="' + (on ? 1 : 0.35) + '" stroke="' + beInk() + '" stroke-width="' + (on ? 3.4 : 1.4) + '"/>' + bdT(x + 57, y + 31, b[i][0], b[i][0].length > 16 ? 9 : 11, "middle", on ? "#fff" : beInk());
  }
  return s + kCap(b[k][0]);
}

function kZoneSVG(k) {
  let s = kScene(k === 0 ? "Climate zone" : "Biome", "#cfe6f2", "#e8efe0");
  s += kBox(60, 70, 130, 70, "#f0b429", "Similar climate", 12);
  if (k === 1) s += kBox(210, 70, 130, 70, "#8fb86a", "Plants and animals too", 11, "#fff") + bdT(200, 112, "+", 22, "middle");
  return s + kCap(k === 0 ? "A climate zone" : "A biome adds plants and animals");
}

function kTreeSVG(k) {
  const t = ["Trees can grow again", "Regrown", "Cut faster than they regrow"][k];
  let s = kScene(t, "#cfe6f2", "#cfe0a8");
  const tree = function (x, h) { return '<rect x="' + (x - 4) + '" y="' + (170 - h * 0.5) + '" width="8" height="' + h * 0.5 + '" fill="#8a5a2c"/><circle cx="' + x + '" cy="' + (170 - h * 0.5 - h * 0.3) + '" r="' + h * 0.3 + '" fill="#2f8a4a" stroke="' + beInk() + '" stroke-width="2"/>'; };
  const stump = function (x) { return '<rect x="' + (x - 7) + '" y="156" width="14" height="14" fill="#8a5a2c" stroke="' + beInk() + '" stroke-width="2"/>'; };
  if (k === 0) s += tree(90, 60) + stump(160) + tree(230, 30) + tree(300, 20);
  if (k === 1) s += tree(90, 60) + tree(160, 60) + tree(230, 60) + tree(300, 60);
  if (k === 2) s += stump(90) + stump(160) + stump(230) + stump(300);
  return s + kCap(t);
}

function kEnergySVG(k) {
  const g = [["Coal", "Oil", "Natural gas"], ["Wood", "Wind", "Sunlight"], ["Nuclear energy"]][k];
  const t = ["Fossil fuels", "Energy but not fossil fuels", "Non-renewable, not a fossil fuel"][k];
  let s = kScene(t, "#cfe6f2", "#e8efe0");
  g.forEach(function (n, i) { s += kBox(40 + i * 110, 88, 100, 44, ["#5a5a66", "#17856b", "#8a4a9e"][k], n, 12, "#fff"); });
  return s + kCap(t);
}

function kScaleSVG(k) {
  const t = ["Local", "National", "Global"][k], r = [26, 52, 78][k];
  let s = kScene("Trade at three scales: " + t, "#cfe6f2", "#e8efe0");
  s += '<circle cx="200" cy="112" r="' + r + '" fill="#f0b429" opacity="0.28" stroke="' + beInk() + '" stroke-width="2"/><circle cx="200" cy="112" r="7" fill="#c8432f"/>';
  [[-1, -0.5], [0.8, -0.3], [-0.3, 0.9], [0.6, 0.7]].forEach(function (p) { s += '<circle cx="' + (200 + p[0] * r * 0.8).toFixed(1) + '" cy="' + (112 + p[1] * r * 0.8).toFixed(1) + '" r="4.5" fill="#2f5fd0"/>'; });
  return s + kCap(t);
}

function kTradeSVG(k) {
  const t = ["Export: goods go out", "Import: goods come in", "One country's export is another's import"][k];
  let s = kScene(t, "#cfe6f2", "#e8efe0") + kBox(30, 80, 100, 50, "#fbfbf4", "Country A", 12) + kBox(270, 80, 100, 50, "#fbfbf4", "Country B", 12);
  if (k === 0) s += '<path d="M134 105H262" stroke="#c8432f" stroke-width="4"/><path d="M262 105l-12 -8v16z" fill="#c8432f"/>' + bdT(200, 96, "goods", 11, "middle");
  if (k === 1) s += '<path d="M266 105H138" stroke="#2f5fd0" stroke-width="4"/><path d="M138 105l12 -8v16z" fill="#2f5fd0"/>' + bdT(200, 96, "goods", 11, "middle");
  if (k === 2) s += '<path d="M134 98H262" stroke="#c8432f" stroke-width="4"/><path d="M262 98l-12 -8v16z" fill="#c8432f"/>' + bdT(200, 84, "A exports = B imports", 11, "middle");
  return s + kCap(t);
}

function kRawSVG(k) {
  const p = [["Wood", "Furniture"], ["Tin", "Mobile phones"], ["Fish", "Fish fingers"]][k];
  let s = kScene(p[0] + " becomes " + p[1].toLowerCase(), "#cfe6f2", "#e8efe0") + kBox(40, 84, 120, 50, "#cdb89a", p[0] + " (raw material)", 11) + kBox(240, 84, 120, 50, "#fbfbf4", p[1], 11);
  s += '<path d="M164 109H232" stroke="' + beInk() + '" stroke-width="3.4"/><path d="M234 109l-12 -8v16z" fill="' + beInk() + '"/>';
  return s + kCap(p[0] + " becomes " + p[1].toLowerCase());
}

function kCompassSVG(k) {
  let s = kScene(k === 0 ? "Four main points" : "Eight points", "#cfe6f2", "#e8efe0");
  s += '<circle cx="200" cy="112" r="66" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="2.6"/>';
  const pts = [["N", 0], ["E", 90], ["S", 180], ["W", 270]], mid = [["NE", 45], ["SE", 135], ["SW", 225], ["NW", 315]];
  const put = function (arr, r, bold) {
    arr.forEach(function (p) {
      const a = p[1] * Math.PI / 180, x = 200 + r * Math.sin(a), y = 112 - r * Math.cos(a);
      s += '<line x1="200" y1="112" x2="' + (200 + 62 * Math.sin(a)).toFixed(1) + '" y2="' + (112 - 62 * Math.cos(a)).toFixed(1) + '" stroke="' + (bold ? beInk() : "#2f5fd0") + '" stroke-width="' + (bold ? 3 : 2) + '"/>' + bdT(x, y + 4, p[0], bold ? 15 : 12, "middle");
    });
  };
  put(pts, 82, true);
  if (k === 1) put(mid, 80, false);
  return s + kCap(k === 0 ? "North, east, south, west" : "Eight points in all");
}

function kGridSVG(k) {
  let s = kScene("Four-figure reference", "#cfe6f2", "#fbfbf4");
  const x0 = 130, y0 = 38, c = 28;
  for (let i = 0; i <= 5; i++) {
    s += '<line x1="' + (x0 + i * c) + '" y1="' + y0 + '" x2="' + (x0 + i * c) + '" y2="' + (y0 + 5 * c) + '" stroke="#2f5fd0" stroke-width="' + (k === 0 && i === 2 ? 4 : 1.6) + '"/>';
    s += '<line x1="' + x0 + '" y1="' + (y0 + i * c) + '" x2="' + (x0 + 5 * c) + '" y2="' + (y0 + i * c) + '" stroke="#2f5fd0" stroke-width="' + (k === 1 && i === 3 ? 4 : 1.6) + '"/>';
  }
  s += bdT(x0 + 2 * c, y0 + 5 * c + 13, "18", 11, "middle") + bdT(x0 - 14, y0 + 3 * c + 4, "50", 11, "middle");
  if (k === 2) s += '<rect x="' + (x0 + 2 * c) + '" y="' + (y0 + 2 * c) + '" width="' + c + '" height="' + c + '" fill="#f0b429" opacity="0.7"/>' + bdT(x0 + 2.5 * c, y0 + 2.5 * c + 5, "1850", 12, "middle");
  return s + kCap(["Easting first: 18", "Then northing: 50", "Square 1850"][k]);
}

function kMapScaleSVG(k) {
  const w = k === 0 ? 160 : 80;
  let s = kScene(k === 0 ? "1:25,000" : "1:50,000", "#cfe6f2", "#e8efe0");
  s += '<rect x="60" y="92" width="' + w + '" height="20" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2.4"/>' + bdT(60 + w / 2, 134, (k === 0 ? "4 cm" : "2 cm") + " shows 1 km", 13, "middle");
  return s + kCap(k === 0 ? "4 cm shows 1 km" : "2 cm shows 1 km");
}

function kSettleSVG(k) {
  const n = [["Hamlet", 2], ["Village", 4], ["Town", 8], ["City", 14], ["Megacity", 22]][k];
  let s = kScene(n[0], "#cfe6f2", "#cfe0a8");
  for (let i = 0; i < n[1]; i++) {
    const x = 50 + (i % 11) * 28 + (Math.floor(i / 11) % 2) * 12, y = 150 - Math.floor(i / 11) * 34 - (i % 2) * 6;
    s += '<rect x="' + x + '" y="' + y + '" width="20" height="' + (14 + (i % 3) * 8) + '" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="1.8"/>';
  }
  return s + kCap(n[0]);
}

function kBridgeSVG(k) {
  let s = kScene(k === 0 ? "A river" : "A bridging point", "#cfe6f2", "#cfe0a8");
  s += '<rect x="0" y="100" width="400" height="56" fill="#4f9fd8"/>';
  if (k === 1) s += '<rect x="150" y="92" width="100" height="14" fill="#8a5a2c" stroke="' + beInk() + '" stroke-width="2.4"/><rect x="156" y="106" width="8" height="50" fill="#8a5a2c"/><rect x="236" y="106" width="8" height="50" fill="#8a5a2c"/>';
  return s + kCap(k === 0 ? "Two sides" : "Connects the two sides");
}

function kWeatherSVG(k) {
  const t = ["Weathering: broken down in place", "Erosion: carried away", "Transportation: moved", "Deposition: dropped"][k];
  let s = kScene(t, "#cfe6f2", "#e8efe0") + '<rect x="0" y="150" width="400" height="60" fill="#cfe0a8"/>';
  if (k === 0) s += '<path d="M60 150L80 90L130 80L170 100L180 150Z" fill="#9a9aa6" stroke="' + beInk() + '" stroke-width="2.4"/><path d="M110 82L120 112L110 130" stroke="' + beInk() + '" stroke-width="2.4" fill="none"/>';
  if (k === 1) s += '<path d="M40 150L60 110L100 104L120 150Z" fill="#9a9aa6" stroke="' + beInk() + '" stroke-width="2.4"/><circle cx="150" cy="140" r="6" fill="#9a9aa6"/><circle cx="175" cy="132" r="5" fill="#9a9aa6"/><path d="M130 100H250" stroke="#2f5fd0" stroke-width="3.4"/><path d="M252 100l-12 -8v16z" fill="#2f5fd0"/>';
  if (k === 2) s += '<rect x="0" y="120" width="400" height="30" fill="#4f9fd8"/><circle cx="120" cy="132" r="7" fill="#9a9aa6"/><circle cx="200" cy="135" r="6" fill="#8a8a96"/><circle cx="280" cy="131" r="7" fill="#9a9aa6"/><path d="M90 108H310" stroke="' + beInk() + '" stroke-width="3"/><path d="M312 108l-12 -8v16z" fill="' + beInk() + '"/>';
  if (k === 3) s += '<rect x="0" y="136" width="400" height="14" fill="#4f9fd8"/><circle cx="220" cy="164" r="7" fill="#9a9aa6"/><circle cx="244" cy="168" r="6" fill="#8a8a96"/><circle cx="264" cy="163" r="7" fill="#9a9aa6"/><circle cx="238" cy="158" r="5" fill="#b0b0ba"/>';
  return s + kCap(t);
}

function kFreezeSVG(k) {
  const t = ["Water gets into a crack", "Ice forces the crack apart", "Pieces can be moved: erosion"][k];
  let s = kScene(t, "#cfe6f2", "#e8efe0") + '<rect x="0" y="160" width="400" height="50" fill="#cfe0a8"/>';
  const gap = [4, 12, 12][k];
  s += '<path d="M110 160L120 70L' + (200 - gap) + ' 62L' + (200 - gap) + ' 160Z" fill="#9a9aa6" stroke="' + beInk() + '" stroke-width="2.4"/><path d="M' + (200 + gap) + ' 62L290 74L300 160L' + (200 + gap) + ' 160Z" fill="#9a9aa6" stroke="' + beInk() + '" stroke-width="2.4"/>';
  if (k === 0) s += '<rect x="198" y="64" width="4" height="96" fill="#4f9fd8"/>';
  if (k >= 1) s += '<rect x="' + (200 - gap) + '" y="64" width="' + gap * 2 + '" height="96" fill="#dff0fa"/>';
  if (k === 2) s += '<circle cx="320" cy="178" r="7" fill="#9a9aa6"/><circle cx="342" cy="182" r="6" fill="#8a8a96"/><path d="M300 150L330 168" stroke="' + beInk() + '" stroke-width="2.4"/>';
  return s + kCap(t);
}

(function () {
  const S = function (say, stops, hint) { return ixSlide({ say: say, stops: stops, hint: hint }); };
  const stop = function (label, note, fn) { return { label: label, note: note, svg: fn }; };
  ixInsertBefore("geo-equator", "The Equator splits the Earth into two halves", S("Look at the two halves of the Earth. Slide to compare.", [
    stop("North", "The half above is the Northern Hemisphere.", function () { return kHemiSVG(0); }),
    stop("Equator", "The Equator splits the Earth into two halves.", function () { return kHemiSVG(1); }),
    stop("South", "The half below is the Southern Hemisphere.", function () { return kHemiSVG(2); })
  ], "Slide north to south"));
  ixInsertBefore("geo-equator", "The hottest places on Earth are near", S("Slide from the Equator to the Poles.", [
    stop("Equator", "Tropical rainforests grow at the Equator.", function () { return kHotSVG(0); }),
    stop("Tropics", "Deserts are mostly found at the Tropics of Cancer and Capricorn.", function () { return kHotSVG(1); }),
    stop("Poles", "The Poles are not hot at all.", function () { return kHotSVG(2); })
  ], "Slide to the Poles"));
  ixInsertBefore("geo-biomes", "A biome is defined by", S("A zone gives a climate. A biome gives more. Slide to see.", [
    stop("Zone", "A climate zone is an area with a similar climate.", function () { return kZoneSVG(0); }),
    stop("Biome", "A biome adds plants and animals.", function () { return kZoneSVG(1); })
  ], "Slide to add life"));
  ixInsertBefore("geo-biomes", "Oak names six biomes. Tropical", S("Visit the six biomes one by one.", [
    stop("Rainforest", "Tropical forests are common in equatorial countries.", function () { return kBiomeSVG(0); }),
    stop("Savannah", "The savannah separates desert from the rainforest.", function () { return kBiomeSVG(1); }),
    stop("Desert", "Deserts can be in both cold and warm climates. What they share is dryness.", function () { return kBiomeSVG(2); }),
    stop("Deciduous", "Deciduous forests lose their leaves when it gets cold.", function () { return kBiomeSVG(3); }),
    stop("Boreal", "Boreal forest is also called taiga. It is the largest land biome.", function () { return kBiomeSVG(4); }),
    stop("Tundra", "The tundra is in the far north. Tundra comes from Finnish for treeless plain.", function () { return kBiomeSVG(5); })
  ], "Slide through the biomes"));
  ixInsertBefore("geo-resources", "Timber is renewable because", S("Trees can grow again. Slide to see when.", [
    stop("Trees grow", "Timber is renewable because trees can grow again.", function () { return kTreeSVG(0); }),
    stop("Regrown", "A renewable resource replenishes itself at the rate we use it.", function () { return kTreeSVG(1); }),
    stop("Cut too fast", "But only if we do not cut them faster than they regrow.", function () { return kTreeSVG(2); })
  ], "Slide to change the rate"));
  ixInsertBefore("geo-resources", "Compare energy resources.", S("Sort the energy resources. Slide through the groups.", [
    stop("Fossil fuels", "Coal, oil and natural gas are fossil fuels.", function () { return kEnergySVG(0); }),
    stop("Not fossil", "Wood, wind and sunlight are energy resources too, but they are not fossil fuels.", function () { return kEnergySVG(1); }),
    stop("Nuclear", "Nuclear energy is non-renewable, but it is not a fossil fuel.", function () { return kEnergySVG(2); })
  ], "Slide through the groups"));
  ixInsertBefore("geo-trade", "Trade can happen at three scales", S("Trade reaches further and further. Slide to see.", [
    stop("Local", "Local is close by.", function () { return kScaleSVG(0); }),
    stop("National", "National is across a country.", function () { return kScaleSVG(1); }),
    stop("Global", "Global is across the world.", function () { return kScaleSVG(2); })
  ], "Slide outwards"));
  ixInsertBefore("geo-trade", "Countries export goods", S("Follow the goods between two countries.", [
    stop("Export", "Countries export goods when they send them out to other countries.", function () { return kTradeSVG(0); }),
    stop("Import", "Countries import goods when they bring them in from another country.", function () { return kTradeSVG(1); }),
    stop("Both", "One country's export is another country's import.", function () { return kTradeSVG(2); })
  ], "Slide between the two"));
  ixInsertBefore("geo-trade", "Secondary stage turns", S("Raw materials are turned into products. Slide through three.", [
    stop("Wood", "Wood becomes furniture.", function () { return kRawSVG(0); }),
    stop("Tin", "Tin becomes mobile phones.", function () { return kRawSVG(1); }),
    stop("Fish", "Fish becomes fish fingers.", function () { return kRawSVG(2); })
  ], "Slide through three"));
  ixInsertBefore("geo-mapskills", "A compass shows direction", S("Read the compass. Slide to add the points between.", [
    stop("Four", "The four main points are north, east, south and west.", function () { return kCompassSVG(0); }),
    stop("Eight", "Between them are four more points: north-east, south-east, south-west and north-west. That makes eight points in all.", function () { return kCompassSVG(1); })
  ], "Slide to add points"));
  ixInsertBefore("geo-mapskills", "A square's four-figure reference", S("Read a grid reference. Slide through the steps.", [
    stop("Easting", "Read the easting first.", function () { return kGridSVG(0); }),
    stop("Northing", "Then the northing.", function () { return kGridSVG(1); }),
    stop("Square", "The square shown is easting 18 and northing 50, so 1850.", function () { return kGridSVG(2); })
  ], "Slide through the steps"));
  ixInsertBefore("geo-mapskills", "On a 1:25,000 map, 4 cm", S("Compare two scales. Slide between them.", [
    stop("1:25,000", "On a 1:25,000 map, 4 cm shows 1 km on the ground.", function () { return kMapScaleSVG(0); }),
    stop("1:50,000", "On a 1:50,000 map, only 2 cm shows 1 km.", function () { return kMapScaleSVG(1); })
  ], "Slide between scales"));
  ixInsertBefore("geo-settlements", "Settlements come in sizes", S("Settlements grow in size. Slide from the smallest.", [
    stop("Hamlet", "The smallest is a hamlet.", function () { return kSettleSVG(0); }),
    stop("Village", "Each type has more people and more facilities than the one before it.", function () { return kSettleSVG(1); }),
    stop("Town", "A hospital is likely in a town or a city.", function () { return kSettleSVG(2); }),
    stop("City", "A large tram system is most likely in a city.", function () { return kSettleSVG(3); }),
    stop("Megacity", "A megacity has more than 10 million people.", function () { return kSettleSVG(4); })
  ], "Slide to the megacity"));
  ixInsertBefore("geo-settlements", "Rivers can be crossed", S("Cross the river. Slide to build the bridge.", [
    stop("River", "Big settlements very often grew up around rivers.", function () { return kBridgeSVG(0); }),
    stop("Bridge", "A bridging point is a place where a bridge can be built to connect the two sides.", function () { return kBridgeSVG(1); })
  ], "Slide to the bridge"));
  ixInsertBefore("geo-weathering", "Compare the words.", S("Follow a rock's journey. Slide through the four words.", [
    stop("Weathering", "Weathering breaks down rock in place.", function () { return kWeatherSVG(0); }),
    stop("Erosion", "Erosion removes material, carrying it from its original site.", function () { return kWeatherSVG(1); }),
    stop("Transportation", "Transportation moves sand, mud and rocks.", function () { return kWeatherSVG(2); }),
    stop("Deposition", "Deposition is when they are dropped.", function () { return kWeatherSVG(3); })
  ], "Slide through the words"));
  ixInsertBefore("geo-weathering", "Water gets into a crack", S("Watch frost break a rock. Slide through the steps.", [
    stop("Water", "Water gets into a crack in a rock.", function () { return kFreezeSVG(0); }),
    stop("Ice", "When the water freezes it turns to ice. The ice forces the crack apart.", function () { return kFreezeSVG(1); }),
    stop("Moved", "Rock that breaks apart in this way can later be moved. That is erosion.", function () { return kFreezeSVG(2); })
  ], "Slide through the steps"));
})();
