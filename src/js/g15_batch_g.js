// Batch G: Geography part 1. The UK, Lake District, Rivers and mountains, Volcanoes, Northern Italy.
// Every fact below comes from the text already in each stop. Pictures are our own first-pass drawings.
// Helpers beInk, beRect (g13), bdT, bdSky (g12), bfBars (g14) are function declarations (hoisted).

function gaEarth(lon, lat) { return baEarth([-lon, -lat], lon, lat, "The Earth with the place facing us"); }

function gaMap(region, alt, bbox, marks, labels) {
  return { region: region, alt: alt, bbox: bbox, land: "#e3e2b4", labels: labels || [], marks: marks || [] };
}

function gaDot(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/>'; }

// Earth > map > (more scenes). o: { topic, prefix, say, lon, lat, earthSay, landTitle, landSay, landCfg, landPins, first, scenes }
function gaLadder(o) {
  const e = gaEarth(o.lon, o.lat);
  const scenes = {
    earth: { title: "Earth", say: o.earthSay, svg: e.svg, xy: e.xy, pins: [{ lon: o.lon, lat: o.lat, go: "land", label: o.doorLabel }] },
    land: { parent: "earth", title: o.landTitle, say: o.landSay, mapCfg: o.landCfg, pins: o.landPins }
  };
  Object.keys(o.scenes || {}).forEach(function (k) { scenes[k] = o.scenes[k]; });
  ixInsertBefore(o.topic, o.prefix, zoomBeat({ say: o.say, start: "earth", scenes: scenes }));
}

// ---------- THE UNITED KINGDOM ----------
function gaPeaks(k) {
  const rows = [
    { label: "Ben Nevis, Scotland: 1,345 m", value: 1345, max: 1345, fill: "#7a9ad8" },
    { label: "Snowdon, Wales: 1,085 m", value: 1085, max: 1345, fill: "#c8432f" },
    { label: "Scafell Pike, England: 978 m", value: 978, max: 1345, fill: "#5a8a3a" },
    { label: "Slieve Donard, Northern Ireland: 852 m", value: 852, max: 1345, fill: "#9aa8c8" }
  ];
  return bfBars("The four highest peaks", rows.slice(0, k + 1));
}

(function () {
  gaLadder({
    topic: "geo-uk", prefix: "The United Kingdom, or the UK, is made up of four countries",
    say: "Fly to the UK. Tap the red zoom button, then visit each capital.",
    lon: -3, lat: 54, doorLabel: "The United Kingdom",
    earthSay: "This is our planet. Tap the red zoom button to fly to the UK.",
    landTitle: "The UK", landSay: "The UK is made up of four countries. Tap each capital city. This is a modern map.",
    landCfg: gaMap("britain", "Map of the UK with four capitals marked", [-11, 49.6, 2.6, 60.2],
      [{ lon: -0.13, lat: 51.51, kind: "dot", t: "London", dx: 8, dy: 4, anchor: "start" }, { lon: -3.18, lat: 51.48, kind: "dot", t: "Cardiff", dx: -8, dy: 4, anchor: "end" }, { lon: -3.19, lat: 55.95, kind: "dot", t: "Edinburgh", dx: 8, dy: 4, anchor: "start" }, { lon: -5.93, lat: 54.6, kind: "dot", t: "Belfast", dx: -8, dy: 4, anchor: "end" }],
      [{ t: "North Sea", lon: 1.4, lat: 56.8, k: "sea" }, { t: "Irish Sea", lon: -4.7, lat: 53.3, k: "sea" }, { t: "English Channel", lon: -2.2, lat: 49.95, k: "sea" }, { t: "Atlantic Ocean", lon: -9.3, lat: 57.4, k: "sea" }]),
    landPins: [
      { lon: -0.13, lat: 51.51, label: "London", text: "London is the capital of England and the UK." },
      { lon: -3.18, lat: 51.48, label: "Cardiff", text: "Cardiff is the capital of Wales." },
      { lon: -3.19, lat: 55.95, label: "Edinburgh", text: "Edinburgh is the capital of Scotland." },
      { lon: -5.93, lat: 54.6, label: "Belfast", text: "Belfast is the capital of Northern Ireland." }
    ]
  });
  ixInsertBefore("geo-uk", "Each country in the UK has a highest mountain", ixSlide({
    say: "Plot the highest peaks. Slide through the four countries.",
    stops: [
      { label: "Scotland", note: "Ben Nevis in Scotland is the highest at 1,345 metres.", svg: function () { return gaPeaks(0); } },
      { label: "Wales", note: "Snowdon in Wales is 1,085 metres.", svg: function () { return gaPeaks(1); } },
      { label: "England", note: "Scafell Pike in England is 978 metres.", svg: function () { return gaPeaks(2); } },
      { label: "Northern Ireland", note: "Slieve Donard in Northern Ireland is 852 metres. It is the lowest of the four.", svg: function () { return gaPeaks(3); } }
    ],
    hint: "Slide through the peaks"
  }));
})();

// ---------- THE LAKE DISTRICT ----------
function gaLakesSVG() {
  let s = bdSky("The Lake District", "#cfe6f2", "#cfe0a8");
  s += '<path d="M0 150L70 80L120 120L190 56L260 120L320 84L400 150V210H0Z" fill="#8fa88a" stroke="' + beInk() + '" stroke-width="2.6"/>';
  s += '<path d="M0 166Q100 150 200 164T400 158V210H0Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2.2"/>';
  s += '<ellipse cx="270" cy="102" rx="22" ry="7" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>';
  return s + kCap("Mountains and lakes");
}

(function () {
  gaLadder({
    topic: "geo-lakes", prefix: "The Lake District is a region of mountains and lakes",
    say: "Fly to the Lake District. Tap the red zoom buttons to go from space down to the lakes.",
    lon: -3.05, lat: 54.45, doorLabel: "England",
    earthSay: "This is our planet. Tap the red zoom button to fly to England.",
    landTitle: "North west England", landSay: "The Lake District is in the north west of England. This is a modern map.",
    landCfg: gaMap("britain", "Map of England with the Lake District marked", [-6.5, 49.8, 2.2, 55.6], [{ lon: -3.05, lat: 54.45, kind: "star", t: "Lake District", dx: -10, dy: 4, anchor: "end" }], []),
    landPins: [{ lon: -3.05, lat: 54.45, go: "lakes", label: "Lake District" }],
    scenes: {
      lakes: {
        parent: "land", title: "The Lake District", svg: gaLakesSVG, say: "This is a region of mountains and lakes.",
        pins: [{ x: 190, y: 66, label: "Mountains", text: "The Lake District has mountains. Scafell Pike and Helvellyn are mountains." },
          { x: 270, y: 102, label: "Lakes", text: "It also has lakes. Windermere and Red Tarn are lakes." },
          { x: 200, y: 190, label: "Physical features", text: "These are physical features. They occur naturally. Most of the Lake District is a National Park." }]
      }
    }
  });
})();

// ---------- RIVERS AND MOUNTAINS ----------
function gaRiverSVG(k) {
  const t = ["Near the source", "Midway", "Near the mouth"];
  let s = kScene(t[k], "#cfe6f2", "#cfe0a8");
  const w = [24, 60, 120][k], d = [12, 26, 44][k], r = [11, 6, 3][k];
  s += '<rect y="100" width="400" height="110" fill="#b08a5a"/>';
  s += '<path d="M' + (200 - w) + " 100Q" + (200 - w) + " " + (100 + d) + " 200 " + (100 + d) + "Q" + (200 + w) + " " + (100 + d) + " " + (200 + w) + ' 100Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2.4"/>';
  const n = [4, 7, 12][k];
  for (let i = 0; i < n; i++) s += '<circle cx="' + (200 - w + 8 + (2 * w - 16) * i / Math.max(1, n - 1)) + '" cy="' + (100 + d - r - 1) + '" r="' + r + '" fill="#8a8a8a" stroke="' + beInk() + '" stroke-width="1.4"/>';
  s += bdT(200, 70, ["small, shallow, rocks large", "wider and deeper", "wide, deep and fast, rocks small"][k], 12);
  return s + kCap(t[k]);
}

(function () {
  const rv = "geo-rivers";
  ixInsertBefore(rv, "Near the source the river is small", ixSlide({
    say: "Follow a river downstream. Slide from the source to the mouth.",
    stops: [
      { label: "Source", note: "Near the source the river is small. The rocks in the river are large.", svg: function () { return gaRiverSVG(0); } },
      { label: "Midway", note: "The river gets wider and deeper as it flows downstream. It also gets faster.", svg: function () { return gaRiverSVG(1); } },
      { label: "Mouth", note: "The rocks in the river usually get smaller as the river flows downstream. Estuaries are found at the mouth, where the river meets the sea.", svg: function () { return gaRiverSVG(2); } }
    ],
    hint: "Slide downstream"
  }));
  ixInsertBefore(rv, "The River Severn is the UK's longest river", ixRoute({
    say: "Follow the Severn. Slide from the mountains to the estuary.",
    map: gaMap("britain", "Map of the River Severn", [-4.6, 51.2, -1.6, 53.2], [], []),
    cap: "The River Severn",
    route: [
      { t: "Welsh mountains", lon: -3.74, lat: 52.47, note: "The River Severn is the UK's longest river. It begins in the Welsh mountains." },
      { t: "Shropshire", lon: -2.75, lat: 52.71, note: "It flows through the Shropshire and Worcestershire countryside." },
      { t: "Worcestershire", lon: -2.22, lat: 52.19, note: "On its way it has waterfalls, meanders, towns and an estuary." },
      { t: "Severn Estuary", lon: -2.7, lat: 51.55, note: "Near its mouth the Severn flows into the Severn Estuary." }
    ],
    marker: gaDot
  }));
})();

// ---------- VOLCANOES ----------
function gaEarthCutCfg() {
  const R = [92, 70, 44, 22];
  function ring(i, fill) {
    const inner = i < 3 ? R[i + 1] : 0;
    if (i === 3) return '<circle cx="200" cy="108" r="' + R[3] + '" fill="' + fill + '" stroke="' + beInk() + '" stroke-width="2.2"/>';
    return '<path fill-rule="evenodd" d="M' + (200 - R[i]) + " 108a" + R[i] + " " + R[i] + " 0 1 0 " + 2 * R[i] + " 0a" + R[i] + " " + R[i] + " 0 1 0 -" + 2 * R[i] + " 0ZM" + (200 - inner) + " 108a" + inner + " " + inner + " 0 1 0 " + 2 * inner + " 0a" + inner + " " + inner + " 0 1 0 -" + 2 * inner + ' 0Z" fill="' + fill + '" stroke="' + beInk() + '" stroke-width="2.2"/>';
  }
  return {
    say: "Cut into the Earth. Peel off the four layers, one by one.",
    open: kScene("Inside the Earth", "#0b1d33", "#0b1d33"),
    base: '<circle cx="200" cy="108" r="92" fill="#16304f" stroke="#fbfbf4" stroke-width="1.5" stroke-dasharray="4 4"/>',
    layers: [
      { label: "The crust", text: "We live on the crust. From the outside in, Earth's layers are the crust, the mantle, the outer core and the inner core.", frag: ring(0, "#6a9a4a") },
      { label: "The mantle", text: "Below the crust is the mantle, the largest layer. Magma comes from the mantle.", frag: ring(1, "#c8432f") },
      { label: "The outer core", text: "The outer core is the third layer from the outside.", frag: ring(2, "#f08a2a") },
      { label: "The inner core", text: "The inner core is at the very centre. It is mainly solid iron and nickel.", frag: ring(3, "#f0d060") }
    ],
    cap: "Four layers"
  };
}

function gaVolcanoCfg() {
  return {
    say: "Cut into a volcano. Peel off the lava and the rock.",
    open: kScene("Inside a volcano", "#cfe6f2", "#cfe0a8"),
    base: '<path d="M40 180L150 70H250L360 180Z" fill="#6b4a3a" stroke="' + beInk() + '" stroke-width="2.6"/><ellipse cx="200" cy="160" rx="70" ry="18" fill="#e8742a" stroke="' + beInk() + '" stroke-width="2.2"/><path d="M188 160V70H212V160Z" fill="#e8742a" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(200, 196, "magma chamber", 11, "middle", "#fff") + bdT(270, 120, "main vent", 11, "start", "#fff"),
    layers: [
      { label: "The lava and ash cloud", text: "Once magma reaches the surface it is called lava. Volcanoes erupt. They do not explode. Ash cloud is a hard mixture of rock, minerals and glass.", frag: '<path d="M150 70L120 120L140 150" fill="none" stroke="#e8742a" stroke-width="8" stroke-linecap="round"/><path d="M250 70L282 120" fill="none" stroke="#e8742a" stroke-width="8" stroke-linecap="round"/><ellipse cx="200" cy="40" rx="70" ry="24" fill="#8a8a8a" stroke="' + beInk() + '" stroke-width="2.4"/>' },
      { label: "The rock", text: "Magma waits in the magma chamber. It travels up through the main vent. The mouth of the volcano is the crater.", frag: '<path d="M36 184L148 66H252L364 184Z" fill="#8a6a50" stroke="' + beInk() + '" stroke-width="2.6"/>' + bdT(200, 78, "crater", 11, "middle", "#fff") }
    ],
    cap: "Inside a volcano"
  };
}

function gaRidgeSVG() {
  let s = kScene("The Mid Atlantic Ridge", "#cfe6f2", "#6aa8cf");
  s += '<path d="M0 120H170L190 100L200 130L210 100L230 120H400V210H0Z" fill="#8a6a50" stroke="' + beInk() + '" stroke-width="2.6"/>';
  s += '<path d="M190 210V120M210 210V120" stroke="#e8742a" stroke-width="10"/>';
  s += '<path d="M130 150H60M60 150L76 140M60 150L76 160" fill="none" stroke="#fbfbf4" stroke-width="3"/><path d="M270 150H340M340 150L324 140M340 150L324 160" fill="none" stroke="#fbfbf4" stroke-width="3"/>';
  s += bdT(80, 184, "North American plate", 11, "middle", "#fff") + bdT(320, 184, "Eurasian plate", 11, "middle", "#fff");
  return s + kCap("Plates moving apart");
}

(function () {
  const vo = "geo-volcanoes";
  ixInsertBefore(vo, "Earth is made of four layers", ixCut(gaEarthCutCfg()));
  ixInsertBefore(vo, "A volcano is a crack in Earth's crust", ixCut(gaVolcanoCfg()));
  gaLadder({
    topic: vo, prefix: "Iceland sits on the Mid Atlantic Ridge",
    say: "Fly to Iceland. Tap the red zoom buttons to go from space down to the ridge.",
    lon: -19, lat: 65, doorLabel: "North Atlantic",
    earthSay: "This is our planet. Tap the red zoom button to fly to Iceland.",
    landTitle: "Iceland", landSay: "Iceland is an island in the North Atlantic. This is a modern map.",
    landCfg: gaMap("northatlantic", "Map of Iceland", [-26, 62.5, -12, 67], [{ lon: -19, lat: 64.9, kind: "star", t: "Iceland", dx: 10, dy: -8, anchor: "start" }], []),
    landPins: [{ lon: -19, lat: 64.9, go: "ridge", label: "Iceland" }],
    scenes: {
      ridge: {
        parent: "land", title: "The ridge", svg: gaRidgeSVG, say: "Iceland sits on the Mid Atlantic Ridge.",
        pins: [{ x: 200, y: 160, label: "The ridge", text: "Iceland sits on the Mid Atlantic Ridge. There the North American and Eurasian plates move apart." },
          { x: 200, y: 100, label: "Why volcanoes", text: "Where plates move apart, magma can rise and volcanoes can erupt." }]
      }
    }
  });
})();

// ---------- NORTHERN ITALY ----------
(function () {
  gaLadder({
    topic: "geo-italy", prefix: "Italy is in southern Europe",
    say: "Fly to Italy. Tap the red zoom buttons to go from space down to the north.",
    lon: 12.5, lat: 42, doorLabel: "Italy",
    earthSay: "This is our planet. Tap the red zoom button to fly to Italy.",
    landTitle: "Italy", landSay: "Italy is in southern Europe. It is sometimes called the boot because of its shape. Northern Italy is the top part, below the Alps.",
    landCfg: gaMap("italy", "Map of Italy with the north marked", [6.6, 36.6, 18.8, 47.1], [], [{ t: "Northern Italy", lon: 11.2, lat: 44.6, k: "land" }]),
    landPins: [{ lon: 10.8, lat: 45.5, go: "north", label: "Northern Italy" }],
    scenes: {
      north: {
        parent: "land", title: "Northern Italy", say: "Northern Italy has physical features made by nature.",
        mapCfg: gaMap("italy", "Map of northern Italy", [6.6, 43.6, 14, 47.1], [], []),
        pins: [
          { lon: 11.9, lat: 46.45, label: "Dolomites", text: "The Dolomites are mountains. They are a physical feature made by nature." },
          { lon: 10.0, lat: 45.0, label: "River Po", text: "The River Po is a physical feature. Rivers are made by nature." },
          { lon: 10.7, lat: 45.65, label: "Lake Garda", text: "Lake Garda is a physical feature. It occurs naturally." }
        ]
      }
    }
  });
})();
