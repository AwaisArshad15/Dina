// Batch H: Geography part 2. Europe, the Americas, the Amazon. Facts reuse text already in each stop.
// Function declarations only at load time. gaEarth, gaMap, gaLadder, gaDot (g15) and bfBars (g14) are hoisted.

function hEuropeBars(k) {
  const rows = [{ label: "Mount Elbrus: 5,633 m", value: 5633, max: 5633, fill: "#7a9ad8" }];
  if (k > 0) rows.push({ label: "Ben Nevis: 1,345 m", value: 1345, max: 5633, fill: "#c8432f" });
  return bfBars("Elbrus and Ben Nevis", rows);
}

function hForestSVG(layers) {
  let s = kScene("Rainforest layers", "#cfe6f2", "#2f6b3a");
  s += '<rect y="176" width="400" height="34" fill="#5a3b25"/>';
  [60, 140, 230, 320].forEach(function (x) { s += '<rect x="' + x + '" y="50" width="8" height="130" fill="#6b4a2f" stroke="' + beInk() + '" stroke-width="1.6"/>'; });
  return s;
}

function hForestBand(y, h, fill, label) {
  return '<rect x="14" y="' + y + '" width="372" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + beInk() + '" stroke-width="2.2"/>' + bdT(200, y + h / 2 + 4, label, 12, "middle", "#fff");
}

function hForestCut() {
  return {
    say: "Cut into the rainforest. Peel off the layers from the top.",
    open: hForestSVG(),
    base: "",
    layers: [
      { label: "Emergent layer", text: "Emergent trees can be as tall as 60 metres and grow far apart, above the canopy.", frag: hForestBand(18, 34, "#3f8f4a", "Emergent layer") },
      { label: "Canopy", text: "The four layers, from top to bottom, are the emergent layer, canopy, understory and forest floor.", frag: hForestBand(56, 38, "#2f7a3e", "Canopy") },
      { label: "Understory", text: "Below are smaller trees and shrubs in the understory.", frag: hForestBand(98, 38, "#24632f", "Understory") },
      { label: "Forest floor", text: "On the dark floor few plants grow and dead things decompose.", frag: hForestBand(140, 36, "#1c4a25", "Forest floor") }
    ],
    cap: "Four layers"
  };
}

function hNutSVG(k) {
  const t = ["One day a year", "A bee visits", "Pods grow"][k];
  let s = kScene(t, "#cfe6f2", "#cfe0a8");
  s += '<rect x="190" y="110" width="20" height="90" fill="#6b4a2f" stroke="' + beInk() + '" stroke-width="2"/>';
  s += '<circle cx="200" cy="90" r="52" fill="#3f8f4a" stroke="' + beInk() + '" stroke-width="2.4"/>';
  if (k === 0) s += '<circle cx="180" cy="80" r="7" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="1.6"/><circle cx="215" cy="96" r="7" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="1.6"/><circle cx="200" cy="66" r="7" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="1.6"/>';
  if (k === 1) s += '<ellipse cx="290" cy="70" rx="11" ry="7" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/><path d="M290 70L236 82" stroke="' + beInk() + '" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/><circle cx="224" cy="84" r="7" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="1.6"/>';
  if (k === 2) s += '<circle cx="176" cy="110" r="12" fill="#8a6a50" stroke="' + beInk() + '" stroke-width="2"/><circle cx="222" cy="116" r="12" fill="#8a6a50" stroke="' + beInk() + '" stroke-width="2"/><circle cx="200" cy="130" r="12" fill="#8a6a50" stroke="' + beInk() + '" stroke-width="2"/>';
  return s + kCap(t);
}

(function () {
  // ---------- EUROPE ----------
  const eu = gaEarth(15, 50);
  ixInsertBefore("geo-europe", "Europe is a continent", zoomBeat({
    say: "Fly to Europe. Tap the red zoom button, then find the mountains, rivers and Mount Elbrus.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Tap the red zoom button to fly to Europe.", svg: eu.svg, xy: eu.xy, pins: [{ lon: 15, lat: 50, go: "land", label: "Europe" }] },
      land: {
        parent: "earth", title: "Europe", say: "Europe is a continent. It reaches from the Atlantic Ocean in the west to Asia in the east. This is a modern map.",
        mapCfg: gaMap("europe", "Map of Europe", [-25, 34, 62, 72], [], [{ t: "Atlantic Ocean", lon: -17, lat: 52, k: "sea" }, { t: "Mediterranean Sea", lon: 17, lat: 35.6, k: "sea" }]),
        pins: [
          { lon: 10.2, lat: 46.6, label: "Alps", text: "Europe has big mountain ranges. The Alps are one of them." },
          { lon: 0.5, lat: 42.7, label: "Pyrenees", text: "The Pyrenees are another big mountain range." },
          { lon: 42.4, lat: 43.35, label: "Elbrus", text: "Mount Elbrus is the highest point in Europe, and it is in Russia." },
          { lon: 45, lat: 52, label: "Volga", text: "The Volga is Europe's longest river. It runs through Russia into the Caspian Sea." },
          { lon: 21, lat: 44.8, label: "Danube", text: "It has big rivers too. The Danube is a major river." }
        ]
      }
    }
  }));
  ixInsertBefore("geo-europe", "Mount Elbrus is 5,633 metres", ixSlide({
    say: "Compare the two peaks. Slide to add Ben Nevis.",
    stops: [
      { label: "Elbrus", note: "Mount Elbrus is 5,633 metres.", svg: function () { return hEuropeBars(0); } },
      { label: "Ben Nevis", note: "Ben Nevis is 1,345 metres. 5,633 minus 1,345 is 4,288 metres.", svg: function () { return hEuropeBars(1); } }
    ],
    hint: "Slide to compare"
  }));

  // ---------- AMERICAS ----------
  const am = gaEarth(-80, 0);
  ixInsertBefore("geo-americas", "North America and South America are two continents", zoomBeat({
    say: "Fly to the Americas. Tap the red zoom buttons to visit North America and South America.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "North America and South America are two continents. They sit in the west of the world map. Tap each red zoom button.", svg: am.svg, xy: am.xy,
        pins: [{ lon: -100, lat: 40, go: "na", label: "North America" }, { lon: -58, lat: -14, go: "sa", label: "South America" }] },
      na: {
        parent: "earth", title: "North America", say: "This is North America. This is a modern map.",
        mapCfg: gaMap("americas", "Map of North America", [-125, 15, -65, 50], [], [{ t: "Gulf of Mexico", lon: -90, lat: 24.5, k: "sea" }]),
        pins: [{ lon: -91, lat: 38, label: "Mississippi", text: "The Mississippi flows through North America. It enters the Gulf of Mexico." }]
      },
      sa: {
        parent: "earth", title: "South America", say: "This is South America. This is a modern map.",
        mapCfg: gaMap("americas", "Map of South America", [-85, -45, -35, 12], [], [{ t: "Pacific Ocean", lon: -81, lat: -22, k: "sea" }, { t: "Atlantic Ocean", lon: -38, lat: -22, k: "sea" }]),
        pins: [
          { lon: -60, lat: -3, label: "Amazon", text: "The Amazon flows through South America." },
          { lon: -72, lat: -14, label: "Andes", text: "The Andes run along the west side of South America. They are the world's longest mountain system." },
          { lon: -70, lat: -33, label: "Aconcagua", text: "Aconcagua is the highest peak in the Andes. It stands about 6,962 metres high on the Argentina and Chile border." }
        ]
      }
    }
  }));

  // ---------- AMAZON ----------
  const az = gaEarth(-62, -4);
  ixInsertBefore("geo-amazon", "There are seven continents", zoomBeat({
    say: "Fly to the Amazon. Tap the red zoom button, then visit the rainforest and Brazil.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Tap the red zoom button to fly to South America.", svg: az.svg, xy: az.xy, pins: [{ lon: -62, lat: -4, go: "land", label: "South America" }] },
      land: {
        parent: "earth", title: "The Amazon", say: "The Amazon rainforest is in South America. This is a modern map.",
        mapCfg: gaMap("amazon", "Map of the Amazon region", [-76, -12, -46, 6], [], [{ t: "Amazon River", lon: -58, lat: -1.6, k: "river" }]),
        pins: [
          { lon: -68, lat: -7, label: "Rainforest", text: "The Amazon rainforest is in South America and spans several countries." },
          { lon: -50, lat: -9, label: "Brazil", text: "Brazil is a country in South America. We study the Amazon as a region of Brazil." }
        ]
      }
    }
  }));
  ixInsertBefore("geo-amazon", "It has four layers", ixCut(hForestCut()));
  ixInsertBefore("geo-amazon", "Step one. The tree flowers", ixSlide({
    say: "Follow a Brazil nut. Slide through the three steps.",
    stops: [
      { label: "Step one", note: "Step one. The tree flowers for just one day each year.", svg: function () { return hNutSVG(0); } },
      { label: "Step two", note: "Step two. The flowers are pollinated by the Euglossine bee.", svg: function () { return hNutSVG(1); } },
      { label: "Step three", note: "Step three. The flowers slowly develop into fruit, called pods. The tree and the bee depend on each other.", svg: function () { return hNutSVG(2); } }
    ],
    hint: "Slide through the steps"
  }));
})();
