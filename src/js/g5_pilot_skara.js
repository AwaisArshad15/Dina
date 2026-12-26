// Pilot: Skara Brae. Level 1 zoom ladder (Britain > Orkney > the village > one house), the wall peeled in layers, and a dig.
// Facts come from the sources already in the stop: HES-HIST, HES-BLOG, LIVESCI-SKARA, WHE-SKARA, CANMORE-SKARA.

function skSiteSVG() {
  let s = kScene("The village", "#cfe3ea", "#bcd6c0");
  s += '<rect y="0" width="110" height="210" fill="#8fc3d6"/><path d="M110 0Q96 50 112 100T104 210H0V0Z" fill="#8fc3d6" stroke="#1d2b3a" stroke-width="2"/>';
  s += '<path d="M104 210Q92 150 112 100" fill="none" stroke="#f1e3b0" stroke-width="8" opacity=".8"/>';
  s += '<text class="svgt" x="48" y="110" text-anchor="middle" style="font-size:12px;fill:#1d4a6a">Bay of Skaill</text>';
  s += '<rect x="110" y="0" width="290" height="210" fill="#a9c98a"/><path d="M110 0Q96 50 112 100T104 210H400V0Z" fill="#a9c98a" opacity="0"/>';
  const hs = [[168, 70], [226, 56], [286, 76], [190, 126], [252, 122], [314, 130], [150, 170], [222, 176], [292, 178], [350, 80]];
  // covered passages first so houses sit on top
  s += '<path d="M168 70L226 56L286 76M168 70L190 126L252 122L314 130M190 126L150 170M252 122L222 176L292 178M286 76L350 80M314 130L292 178" fill="none" stroke="#7a7466" stroke-width="7" stroke-linecap="round" opacity=".75"/>';
  hs.forEach(function (h, i) {
    s += '<rect x="' + (h[0] - 17) + '" y="' + (h[1] - 15) + '" width="34" height="30" rx="11" fill="#b6b09c" stroke="#1d2b3a" stroke-width="2"/><rect x="' + (h[0] - 9) + '" y="' + (h[1] - 8) + '" width="18" height="16" rx="6" fill="#8f8a7c"/>';
  });
  s += '<g transform="translate(380,196)">' + kFigure(0, 0, 0.42, { dir: -1, item: "none" }) + "</g>";
  s += '<text class="svgt" x="372" y="204" text-anchor="end" style="font-size:10px">person</text>';
  s += '<path d="M120 196h50" stroke="#1d2b3a" stroke-width="2"/><path d="M120 192v8M170 192v8" stroke="#1d2b3a" stroke-width="2"/><text class="svgt" x="145" y="187" text-anchor="middle" style="font-size:10px">about 10 m</text>';
  return s + kCap("Skara Brae from above");
}

function skPlanSVG() {
  let s = kScene("Inside a house", "#4a4034", "#3a3228");
  s += '<rect x="60" y="30" width="280" height="168" rx="30" fill="#b6b09c" stroke="#1d2b3a" stroke-width="3"/><rect x="74" y="44" width="252" height="140" rx="22" fill="#d8d2bc" stroke="#1d2b3a" stroke-width="2"/>';
  s += '<rect x="186" y="186" width="28" height="14" fill="#2a2018"/><text class="svgt" x="200" y="210" text-anchor="middle" style="font-size:10px;fill:#fbe9c0">door</text>';
  s += '<rect x="170" y="94" width="60" height="44" rx="6" fill="#8a7a64" stroke="#1d2b3a" stroke-width="2"/><g class="kflame"><path d="M200 126C190 114 192 100 200 88C204 100 210 108 208 120Z" fill="#e8662a"/></g>';
  s += '<rect x="84" y="82" width="62" height="60" rx="6" fill="#a39b86" stroke="#1d2b3a" stroke-width="2"/><rect x="254" y="82" width="62" height="60" rx="6" fill="#a39b86" stroke="#1d2b3a" stroke-width="2"/>';
  s += '<rect x="140" y="50" width="120" height="26" rx="5" fill="#a39b86" stroke="#1d2b3a" stroke-width="2"/><path d="M200 50V76" stroke="#1d2b3a" stroke-width="2"/>';
  s += '<rect x="100" y="156" width="40" height="22" rx="3" fill="#7c93a0" stroke="#1d2b3a" stroke-width="2"/><rect x="262" y="156" width="40" height="22" rx="3" fill="#7c93a0" stroke="#1d2b3a" stroke-width="2"/>';
  s += '<text class="svgt" x="372" y="206" text-anchor="end" style="font-size:10px;fill:#fbe9c0">seen from above</text>';
  return s + kCap("A one-room house");
}

function skWallCut() {
  return {
    open: kScene("Cut through the wall", "#cfe3ea", "#bcd6c0"),
    base: '<rect y="150" width="400" height="60" fill="#8a7a64"/><rect x="150" y="60" width="100" height="100" fill="#d8d2bc" stroke="#1d2b3a" stroke-width="2"/><rect x="156" y="132" width="88" height="28" rx="4" fill="#8a7a64" stroke="#1d2b3a" stroke-width="2"/><g class="kflame"><path d="M200 130C192 120 194 108 200 98C204 108 210 114 208 124Z" fill="#e8662a"/></g><rect x="158" y="118" width="28" height="14" fill="#a39b86" stroke="#1d2b3a" stroke-width="1.6"/><rect x="216" y="118" width="28" height="14" fill="#a39b86" stroke="#1d2b3a" stroke-width="1.6"/><text class="svgt" x="200" y="82" text-anchor="middle" style="font-size:12px">Inside the house</text>',
    layers: [
      { label: "Midden mound", text: "The houses were set into big mounds of midden, which is old rubbish. That helped hold the warmth too.", frag: '<path d="M20 170Q60 70 150 64V170Z" fill="#7d6b53" stroke="#1d2b3a" stroke-width="2"/><path d="M380 170Q340 70 250 64V170Z" fill="#7d6b53" stroke="#1d2b3a" stroke-width="2"/><text class="svgt" x="70" y="140" style="font-size:12px;fill:#fbe9c0">midden</text>' },
      { label: "Outer stone skin", text: "Houses had double-skinned drystone walls. Drystone means built with no mortar.", frag: '<rect x="128" y="60" width="22" height="100" fill="#a39b86" stroke="#1d2b3a" stroke-width="2"/><rect x="250" y="60" width="22" height="100" fill="#a39b86" stroke="#1d2b3a" stroke-width="2"/>' },
      { label: "The filling", text: "The filling was clay, sand, ash and household rubbish. It kept the warmth in, like insulation.", frag: '<rect x="150" y="60" width="10" height="100" fill="#c58f56" stroke="#1d2b3a" stroke-width="1.5"/><rect x="240" y="60" width="10" height="100" fill="#c58f56" stroke="#1d2b3a" stroke-width="1.5"/>' }
    ],
    cap: "A wall in layers"
  };
}

function skDigCfg() {
  return {
    say: "Now you are the archaeologist. Brush away the earth with your finger and find what the villagers left behind. Find all four things.",
    open: kScene("The dig", "#e6d9bc", "#d8c9a4"),
    base: '<rect width="400" height="210" fill="#b69a6e"/>' +
      '<g transform="translate(56,78)"><rect x="-14" y="-14" width="28" height="28" rx="5" fill="#fbfbf4" stroke="#1d2b3a" stroke-width="2"/><circle cx="-6" cy="-6" r="2.2" fill="#1d2b3a"/><circle cx="6" cy="6" r="2.2" fill="#1d2b3a"/><circle cx="6" cy="-6" r="2.2" fill="#1d2b3a"/><circle cx="-6" cy="6" r="2.2" fill="#1d2b3a"/></g>' +
      '<g transform="translate(200,150)"><path d="M-26 8Q-24 -20 0 -22Q24 -20 26 8Z" fill="#b5653a" stroke="#1d2b3a" stroke-width="2"/></g>' +
      '<g transform="translate(330,70)"><circle cx="-14" cy="0" r="6" fill="#e8dcc4" stroke="#1d2b3a" stroke-width="1.5"/><circle cx="0" cy="-4" r="6" fill="#d7a15a" stroke="#1d2b3a" stroke-width="1.5"/><circle cx="14" cy="0" r="6" fill="#e8dcc4" stroke="#1d2b3a" stroke-width="1.5"/></g>' +
      '<g transform="translate(120,168)"><path d="M-16 4L8 -12" stroke="#7a6a54" stroke-width="5" stroke-linecap="round"/><path d="M8 -12L16 -6" stroke="#8a8a92" stroke-width="5" stroke-linecap="round"/></g>',
    cols: 8, rows: 5,
    finds: [
      { cells: [[1, 1], [2, 1]], label: "Gaming dice", text: "Finds include gaming dice." },
      { cells: [[3, 3], [4, 3]], label: "Pottery", text: "Gordon Childe found more houses, passages, tools, pottery and jewellery." },
      { cells: [[6, 1], [7, 1]], label: "Jewellery", text: "Jewellery from the village includes beads and pins." },
      { cells: [[2, 3], [2, 4]], label: "Tools", text: "Tools help archaeologists tell the story of how people worked." }
    ],
    cap: "Brush away the earth"
  };
}

(function () {
  ixInsertBefore("his-skara", "You are on the west coast of Orkney", zoomBeat({
    say: "Let us fly in to Skara Brae. Tap a red zoom button to dive from Britain down into a house.",
    start: "britain",
    scenes: {
      britain: {
        title: "Britain", say: "This is Britain. Skara Brae is far to the north, on the islands called Orkney.",
        mapCfg: { region: "britain", alt: "Map of Britain with Orkney in the far north", land: "#e3e2b4",
          labels: [{ t: "North Sea", lon: 1.4, lat: 57.2, k: "sea" }, { t: "Atlantic Ocean", lon: -9, lat: 54.5, k: "sea" }, { t: "Scotland", lon: -4.2, lat: 56.7, k: "land" }, { t: "England", lon: -1.7, lat: 52.6, k: "land" }],
          marks: [{ lon: -3.34, lat: 59.05, kind: "star", t: "Orkney", dx: 14, dy: 4, anchor: "start" }] },
        pins: [{ lon: -3.34, lat: 59.05, go: "orkney", label: "Orkney" }]
      },
      orkney: {
        title: "Orkney", say: "Orkney is a group of islands. Skara Brae is on the west coast of the biggest island, beside the Bay of Skaill.",
        mapCfg: { region: "orkney", alt: "Map of the Orkney islands", land: "#e3e2b4", labels: [{ t: "Atlantic Ocean", lon: -3.6, lat: 59.2, k: "sea" }], marks: [{ lon: -3.34, lat: 59.05, kind: "dot", t: "Skara Brae", dx: 10, dy: 4, anchor: "start" }] },
        pins: [{ lon: -3.34, lat: 59.05, go: "site", label: "Skara Brae" }]
      },
      site: {
        title: "The village", svg: skSiteSVG, say: "About 5,000 years ago, farmers, hunters and fishermen lived here. There were about ten houses, joined by covered passages.",
        pins: [{ x: 226, y: 90, label: "Covered passages", text: "The houses were linked by covered passageways, so people could walk between them out of the wind." },
          { x: 190, y: 126, go: "house", label: "Go inside" }]
      },
      house: {
        title: "A house", svg: skPlanSVG, say: "Each house was one room of about 40 square metres, built of stone. Tap the parts to look closer.",
        pins: [{ x: 200, y: 116, label: "Hearth", text: "Each room had a central hearth. It gave warmth and a place to cook." },
          { x: 115, y: 112, label: "Stone bed", text: "The beds were built of stone and flank the hearth. Furs, straw or dry seaweed would have made them softer." },
          { x: 200, y: 63, label: "Dresser", text: "Opposite the door stands a stone dresser with three shelves, perhaps to store and show special objects." },
          { x: 120, y: 167, label: "Floor tank", text: "Small watertight tanks were set into the floor. They may have been for preparing fish bait." }]
      }
    }
  }));
  const w = skWallCut();
  ixInsertBefore("his-skara", "Look at the wall. It has two skins", ixCut({ say: "Peel the wall apart, layer by layer, to see how the villagers kept warm. Peel every layer.", open: w.open, base: w.base, layers: w.layers, cap: w.cap }));
  ixInsertBefore("his-skara", "In 1928 Gordon Childe began", ixDig(skDigCfg()));
})();
