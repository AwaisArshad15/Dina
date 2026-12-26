// Batch E: Britain 410 to 1485. Anglo-Saxons, Vikings, Normans, Castles, Magna Carta, Wars of the Roses.
// Every fact below comes from the text already in each stop. Pictures are our own first-pass drawings.
// Helpers bdT and bdSky come from g12 (function declarations, hoisted).

function beInk() { return "#1d2b3a"; }

function beBritainCfg(alt, bbox, marks, labels) {
  return { region: "britain", alt: alt, bbox: bbox, land: "#e3e2b4", labels: labels || [], marks: marks };
}

function beRect(x, y, w, h, fill, sw) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + beInk() + '" stroke-width="' + (sw || 2.2) + '"/>';
}

// ---------- ANGLO-SAXONS ----------
function beMoundsSVG() {
  let s = bdSky("Sutton Hoo", "#cfe6f2", "#cfe0a8");
  s += '<rect y="140" width="400" height="70" fill="#9ccb6a"/>';
  s += '<path d="M0 176Q100 158 200 172T400 160V190Q300 202 200 190T0 198Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(330, 186, "River Deben", 11, "middle", "#fff");
  s += '<path d="M40 140Q70 110 100 140Z" fill="#b08a4a" stroke="' + beInk() + '" stroke-width="2.2"/>';
  s += '<path d="M240 140Q270 118 300 140Z" fill="#b08a4a" stroke="' + beInk() + '" stroke-width="2.2"/>';
  s += '<path d="M120 140Q175 70 230 140Z" fill="#c29a54" stroke="' + beInk() + '" stroke-width="2.6"/>';
  s += bdT(175, 66, "the largest mound", 12);
  return s + kCap("The mounds at Sutton Hoo");
}

function beShipSVG() {
  let s = kScene("The ship under the mound", "#cdbf8a", "#a98a5a");
  s += '<rect width="400" height="210" fill="#7a5a30"/>';
  s += '<path d="M30 130Q200 60 370 130Q200 175 30 130Z" fill="#a0733a" stroke="' + beInk() + '" stroke-width="3"/>';
  s += '<path d="M60 128Q200 100 340 128" fill="none" stroke="' + beInk() + '" stroke-width="1.6" stroke-dasharray="5 4"/>';
  s += '<circle cx="150" cy="120" r="14" fill="#9aa0a8" stroke="' + beInk() + '" stroke-width="2.2"/><path d="M142 106Q150 96 158 106" fill="none" stroke="' + beInk() + '" stroke-width="2.2"/>';
  s += '<rect x="215" y="112" width="30" height="14" rx="3" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/><circle cx="224" cy="119" r="3.4" fill="#c8432f"/><circle cx="237" cy="119" r="3.4" fill="#c8432f"/>';
  s += bdT(200, 192, "a ship about 27 metres long", 12, "middle", "#fff");
  return s + kCap("The Sutton Hoo ship");
}

function beDigCfg() {
  const helmet = '<g transform="translate(96,96)"><circle r="20" fill="#9aa0a8" stroke="' + beInk() + '" stroke-width="2.2"/><path d="M-14 -12Q0 -26 14 -12" fill="none" stroke="' + beInk() + '" stroke-width="2.2"/><rect x="-6" y="-2" width="12" height="14" fill="#7a8088" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  const gold = '<g transform="translate(300,92)"><rect x="-26" y="-12" width="52" height="24" rx="6" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2.2"/><circle cx="-10" cy="0" r="5" fill="#c8432f"/><circle cx="10" cy="0" r="5" fill="#c8432f"/></g>';
  const coins = '<g transform="translate(200,158)"><circle cx="-20" cy="0" r="12" fill="#f4cd4a" stroke="' + beInk() + '" stroke-width="2"/><circle cx="2" cy="-4" r="12" fill="#f4cd4a" stroke="' + beInk() + '" stroke-width="2"/><circle cx="22" cy="2" r="12" fill="#f4cd4a" stroke="' + beInk() + '" stroke-width="2"/></g>';
  return {
    say: "Dig into Mound 1 with Basil Brown. Brush away the earth and find three things.",
    open: kScene("Digging Mound 1", "#cdbf8a", "#a98a5a"),
    base: '<rect width="400" height="210" fill="#7a5a30"/>' + helmet + gold + coins,
    cols: 8, rows: 5,
    finds: [
      { cells: [[1, 1], [2, 1]], label: "The helmet", text: "In the ship was a crested, masked helmet. It was found shattered into many pieces." },
      { cells: [[6, 1], [7, 1]], label: "Gold and garnet", text: "There was gold and garnet work: a great buckle, a purse lid, shoulder clasps and sword fittings." },
      { cells: [[3, 3], [4, 3]], label: "The coins", text: "The purse held 37 gold coins. Each came from a different mint in Francia, across the sea." }
    ],
    cap: "Brush away the earth"
  };
}

function beDykeSVG(k) {
  const data = [["The 149-mile border", 149, "#9aa8c8"], ["English Heritage: 82 miles of dyke", 82, "#c8432f"], ["Historic England: about 137 miles", 137, "#5a8a3a"]];
  let s = kScene("Offa's Dyke: the sources differ", "#f6f0d8", "#e8d9a8");
  for (let i = 0; i <= k; i++) {
    const w = data[i][1] * 2.3, y = 30 + i * 48;
    s += '<rect x="20" y="' + y + '" width="' + w.toFixed(0) + '" height="26" fill="' + data[i][2] + '" stroke="' + beInk() + '" stroke-width="2.2"/>' + bdT(26, y + 44 - 30 + 2, data[i][0], 11, "start");
  }
  return s + kCap("Sources disagree");
}

(function () {
  const sx = "his-anglosaxon";
  const e = baEarth([1, -52], -1, 52, "The Earth with Britain facing us");
  ixInsertBefore(sx, "You are in Suffolk, on the east coast of England", zoomBeat({
    say: "Fly to Suffolk. Tap the red zoom buttons to go from space down to the ship.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
      land: {
        parent: "earth", title: "England", say: "Sutton Hoo is in Suffolk, on the east coast of England. This is a modern map.",
        mapCfg: beBritainCfg("Map of England with Sutton Hoo marked", [-6.5, 49.8, 2.2, 54.6], [{ lon: 1.34, lat: 52.09, kind: "star", t: "Sutton Hoo", dx: -10, dy: 4, anchor: "end" }], [{ t: "North Sea", lon: 1.6, lat: 54, k: "sea" }]),
        pins: [{ lon: 1.34, lat: 52.09, go: "mounds", label: "Sutton Hoo" }]
      },
      mounds: {
        parent: "land", title: "The mounds", svg: beMoundsSVG, say: "Beside the River Deben there is a group of earth mounds.",
        pins: [{ x: 175, y: 105, go: "ship", label: "The largest mound" },
          { x: 70, y: 128, label: "More mounds", text: "At Sutton Hoo there is a group of earth mounds. Under the largest, a ship about 27 metres long was buried." }]
      },
      ship: {
        parent: "mounds", title: "The ship", svg: beShipSVG, say: "Under the largest mound lay a ship about 27 metres long.",
        pins: [{ x: 150, y: 120, label: "The helmet", text: "In the ship was a crested, masked helmet. It was found shattered into many pieces." },
          { x: 230, y: 119, label: "Gold and garnet", text: "There was gold and garnet work: a great buckle, a purse lid, shoulder clasps and sword fittings." }]
      }
    }
  }));
  ixInsertBefore(sx, "The landowner was Edith Pretty", ixDig(beDigCfg()));
  ixInsertBefore(sx, "Compare lengths of Offa's Dyke", ixSlide({
    say: "Compare the lengths. Slide through the three numbers.",
    stops: [
      { label: "Border", note: "The border between England and Wales is 149 miles long.", svg: function () { return beDykeSVG(0); } },
      { label: "English Heritage", note: "English Heritage says 82 miles of dyke along a 149-mile border.", svg: function () { return beDykeSVG(1); } },
      { label: "Historic England", note: "Historic England lists about 137 miles. The sources do not agree.", svg: function () { return beDykeSVG(2); } }
    ],
    hint: "Slide through the numbers"
  }));
})();

// ---------- VIKINGS ----------
function beJorvikSVG() {
  let s = bdSky("Jorvik", "#cfe6f2", "#cfe0a8");
  s += '<rect y="140" width="400" height="70" fill="#a8905a"/>';
  s += '<path d="M0 186Q100 172 200 184T400 176V210H0Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>';
  [[40, 96], [130, 106], [220, 92], [310, 104]].forEach(function (h) {
    s += beRect(h[0], h[1], 60, 44, "#d8c08a") + '<path d="M' + (h[0] - 6) + " " + h[1] + "L" + (h[0] + 30) + " " + (h[1] - 26) + "L" + (h[0] + 66) + " " + h[1] + 'Z" fill="#8a6a3a" stroke="' + beInk() + '" stroke-width="2.2"/><rect x="' + (h[0] + 24) + '" y="' + (h[1] + 18) + '" width="14" height="26" fill="#4a3624"/>';
  });
  s += bdT(200, 172, "Jorvik", 13, "middle", "#fff");
  return s + kCap("Jorvik, about AD 900");
}

function beShipSVGv(k) {
  const t = ["On the sea", "In a river", "Raiders strike inland"];
  let s = kScene(t[k], "#cfe6f2", k === 0 ? "#6aa8cf" : "#cfe0a8");
  if (k === 0) s += '<rect y="120" width="400" height="90" fill="#6aa8cf"/>';
  else s += '<rect y="140" width="400" height="70" fill="#9ccb6a"/><path d="M0 150Q100 138 200 150T400 140V170Q300 180 200 170T0 176Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>';
  const y = k === 0 ? 118 : 156;
  s += '<g transform="translate(' + (k === 2 ? 230 : 170) + "," + y + ')"><path d="M-70 0Q0 22 70 0L78 -22L-78 -22Z" fill="#a0733a" stroke="' + beInk() + '" stroke-width="2.4"/><path d="M-70 -22Q-84 -38 -76 -50" fill="none" stroke="' + beInk() + '" stroke-width="3"/>';
  if (k === 0) s += '<path d="M0 -22V-86" stroke="' + beInk() + '" stroke-width="3"/><path d="M0 -84L44 -50L0 -40Z" fill="#c8432f" stroke="' + beInk() + '" stroke-width="2.2"/><path d="M-40 -4L-62 22M-10 0L-24 28M20 0L8 28M50 -4L40 22" stroke="' + beInk() + '" stroke-width="2.4"/>';
  s += "</g>";
  if (k === 1) s += bdT(200, 196, "a shallow hull goes on upstream", 12);
  if (k === 2) s += '<path d="M330 130V90M340 130V96" stroke="' + beInk() + '" stroke-width="3"/>' + beRect(316, 100, 44, 30, "#d8c08a") + bdT(200, 196, "strike inland and leave fast", 12);
  return s + kCap(t[k]);
}

(function () {
  const vk = "his-vikings";
  const e = baEarth([1, -52], -1, 52, "The Earth with Britain facing us");
  ixInsertBefore(vk, "You are in York, in the north of England, about AD 900", zoomBeat({
    say: "Fly to York. Tap the red zoom buttons to go from space down to the Viking town.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
      land: {
        parent: "earth", title: "England", say: "York is in the north of England. This is a modern map.",
        mapCfg: beBritainCfg("Map of England with York marked", [-6.5, 49.8, 2.2, 54.6], [{ lon: -1.08, lat: 53.96, kind: "star", t: "York", dx: -10, dy: 4, anchor: "end" }], [{ t: "North Sea", lon: 1.4, lat: 54, k: "sea" }]),
        pins: [{ lon: -1.08, lat: 53.96, go: "town", label: "York" }]
      },
      town: {
        parent: "land", title: "Jorvik", svg: beJorvikSVG, say: "The Vikings call this town Jorvik.",
        pins: [{ x: 70, y: 120, label: "A Viking town", text: "In 866 a Viking army captured York and made it their capital, Jorvik." },
          { x: 250, y: 118, label: "Traders and settlers", text: "Vikings were not only raiders. They were traders and settlers too." }]
      }
    }
  }));
  ixInsertBefore(vk, "On the sea, a sail and oars drove the ship", ixSlide({
    say: "Follow the longship. Slide from the sea to the river.",
    stops: [
      { label: "At sea", note: "On the sea, a sail and oars drove the ship.", svg: function () { return beShipSVGv(0); } },
      { label: "In a river", note: "In a river, the shallow hull let it go on upstream.", svg: function () { return beShipSVGv(1); } },
      { label: "Inland", note: "So raiders could strike inland and leave fast.", svg: function () { return beShipSVGv(2); } }
    ],
    hint: "Slide from the sea to the river"
  }));
})();

// ---------- NORMANS ----------
function beHillSVG() {
  let s = bdSky("Senlac Hill", "#cfe6f2", "#cfe0a8");
  s += '<path d="M0 170Q100 150 160 120Q200 96 250 100Q320 110 400 150V210H0Z" fill="#9ccb6a" stroke="' + beInk() + '" stroke-width="2.6"/>';
  for (let i = 0; i < 6; i++) s += '<g transform="translate(' + (176 + i * 16) + "," + (106 - i * 0) + ')"><rect x="-6" y="-10" width="12" height="14" rx="3" fill="#7a9ad8" stroke="' + beInk() + '" stroke-width="1.6"/><circle cy="-15" r="5" fill="#e8c9a0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  s += bdT(224, 86, "the English", 11);
  for (let i = 0; i < 5; i++) s += '<g transform="translate(' + (40 + i * 18) + ',170)"><rect x="-6" y="-10" width="12" height="14" rx="3" fill="#c8432f" stroke="' + beInk() + '" stroke-width="1.6"/><circle cy="-15" r="5" fill="#e8c9a0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  s += bdT(82, 192, "the Normans below", 11);
  return s + kCap("Senlac Hill, 14 October 1066");
}

(function () {
  const nm = "his-normans";
  const e = baEarth([1, -52], -1, 52, "The Earth with Britain facing us");
  ixInsertBefore(nm, "You are on a hill in Sussex", zoomBeat({
    say: "Fly to Sussex. Tap the red zoom buttons to go from space down to the hill.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
      land: {
        parent: "earth", title: "South east England", say: "The battle was fought in Sussex, in the south of England. This is a modern map.",
        mapCfg: beBritainCfg("Map of England with Hastings marked", [-6.5, 49.8, 2.2, 54.6], [{ lon: 0.57, lat: 50.91, kind: "star", t: "Hastings", dx: -10, dy: 4, anchor: "end" }], [{ t: "English Channel", lon: -1.2, lat: 50.2, k: "sea" }]),
        pins: [{ lon: 0.57, lat: 50.91, go: "hill", label: "Hastings" }]
      },
      hill: {
        parent: "land", title: "Senlac Hill", svg: beHillSVG, say: "Harold's English army stood on Senlac Hill and faced the Normans below.",
        pins: [{ x: 224, y: 94, label: "The English", text: "The English fought on foot. Their best soldiers, the housecarls, were professionals, and many carried two-handed axes." },
          { x: 80, y: 160, label: "The Normans", text: "The Normans had foot soldiers, horsemen and archers. Historians think about 2,000 to 3,000 were cavalry, about 1,000 were archers and at least 2,000 were infantry." }]
      }
    }
  }));
})();

// ---------- CASTLES ----------
function beTowerSVG() {
  let s = bdSky("The White Tower", "#cfe6f2", "#cfe0a8");
  s += '<rect y="160" width="400" height="50" fill="#9ccb6a"/><path d="M0 184Q100 172 200 184T400 178V210H0Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(330, 202, "River Thames", 11, "middle", "#fff");
  s += beRect(150, 50, 100, 110, "#e6e0c8", 2.6);
  [[150, 50], [238, 50], [150, 148], [238, 148]].forEach(function (c) { s += beRect(c[0] - 2, c[1] - 12, 16, 22, "#d8d2b8", 2.2); });
  s += beRect(180, 96, 12, 22, "#4a3624", 1.6) + beRect(208, 96, 12, 22, "#4a3624", 1.6);
  s += bdT(284, 110, "27 metres", 12, "start") + '<path d="M270 50V160M264 50H276M264 160H276" stroke="' + beInk() + '" stroke-width="2"/>';
  return s + kCap("The Tower of London");
}

function beMotteCfg() {
  return {
    say: "Build a motte and bailey. Tap the three parts in this order: the mound, what stands on it, the courtyard.",
    open: kScene("A motte and bailey", "#cfe6f2", "#cfe0a8"),
    base: '<rect y="150" width="400" height="60" fill="#9ccb6a"/>',
    parts: [
      { label: "The motte", text: "A motte is a raised mound. Mottes were made of earth, and their height ran from 3 to 30 metres.", frag: '<path d="M70 150L120 70H180L230 150Z" fill="#b08a4a" stroke="' + beInk() + '" stroke-width="2.6"/>' },
      { label: "The timber keep", text: "The mound carried a timber keep and fences.", frag: beRect(132, 38, 36, 32, "#8a6a3a", 2.4) + '<path d="M120 70V58M180 70V58" stroke="' + beInk() + '" stroke-width="3"/>' },
      { label: "The bailey", text: "A bailey is a walled courtyard beside the motte.", frag: beRect(250, 110, 120, 40, "#e6dcb0", 2.4) + '<path d="M250 110V92M370 110V92M290 110V96M330 110V96" stroke="' + beInk() + '" stroke-width="3"/>' + bdT(310, 134, "bailey", 11) }
    ],
    prompt: "Add the parts in this order: mound, keep, courtyard.",
    hint: "Not yet. Start with the mound.",
    cap: "A motte and bailey"
  };
}

function beWallSVG(k) {
  const t = ["The curtain wall", "Towers and arrowslits", "The gatehouse"];
  let s = bdSky(t[k], "#cfe6f2", "#cfe0a8");
  s += '<rect y="168" width="400" height="42" fill="#9ccb6a"/>';
  s += beRect(40, 70, 320, 98, "#d8d2b8", 2.6);
  if (k >= 1) {
    [[40, 56], [180, 56], [320, 56]].forEach(function (c) { s += beRect(c[0], c[1], 40, 112, "#cfc8ac", 2.6) + '<rect x="' + (c[0] + 17) + '" y="' + (c[1] + 24) + '" width="6" height="22" fill="#2a2a2a"/>'; });
  }
  if (k >= 2) s += beRect(160, 100, 80, 68, "#c9c2a6", 2.6) + '<path d="M176 168V116Q200 98 224 116V168Z" fill="#4a3624" stroke="' + beInk() + '" stroke-width="2.2"/><path d="M184 112V150M192 108V150M200 106V150M208 108V150M216 112V150" stroke="#9aa0a8" stroke-width="3"/>';
  if (k === 0) s += '<path d="M370 70V168M364 70H376M364 168H376" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(200, 118, "up to three metres thick and twelve metres tall", 11);
  if (k === 1) s += bdT(200, 196, "arrowslits: narrow openings to shoot through", 11);
  if (k === 2) s += bdT(200, 196, "a portcullis slides down to block the passage", 11);
  return s + kCap(t[k]);
}

(function () {
  const cs = "his-castles";
  const e = baEarth([1, -52], 0, 51.5, "The Earth with Britain facing us");
  ixInsertBefore(cs, "You are beside the River Thames in London", zoomBeat({
    say: "Fly to London. Tap the red zoom buttons to go from space down to the Tower.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. London is in England, in Britain. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
      land: {
        parent: "earth", title: "England", say: "The Tower stands beside the River Thames in London. This is a modern map.",
        mapCfg: beBritainCfg("Map of England with London marked", [-6.5, 49.8, 2.2, 54.6], [{ lon: -0.08, lat: 51.51, kind: "star", t: "London", dx: -10, dy: 4, anchor: "end" }], []),
        pins: [{ lon: -0.08, lat: 51.51, go: "tower", label: "London" }]
      },
      tower: {
        parent: "land", title: "The White Tower", svg: beTowerSVG, say: "A great tower is being built to watch over the city.",
        pins: [{ x: 200, y: 110, label: "Building the tower", text: "Work is usually said to have begun in 1078, under Bishop Gundulf of Rochester." },
          { x: 270, y: 105, label: "How tall", text: "The White Tower stands 27 metres high. It was probably finished by 1100." }]
      }
    }
  }));
  ixInsertBefore(cs, "Look at a castle. A curtain wall runs round it", ixSlide({
    say: "Walk up to the castle. Slide from the wall to the gate.",
    stops: [
      { label: "The wall", note: "A curtain wall runs round it. It was typically up to three metres thick and twelve metres tall.", svg: function () { return beWallSVG(0); } },
      { label: "Towers", note: "Towers stood along the wall. Defenders could shoot through narrow openings called arrowslits.", svg: function () { return beWallSVG(1); } },
      { label: "The gate", note: "The gatehouse controlled the way in. A portcullis, a heavy grille, could slide down to block the passage.", svg: function () { return beWallSVG(2); } }
    ],
    hint: "Slide from the wall to the gate"
  }));
  ixInsertBefore(cs, "The first Norman castles were mostly motte and bailey", ixBuild(beMotteCfg()));
})();

// ---------- MAGNA CARTA ----------
function beMeadowSVG() {
  let s = bdSky("Runnymede", "#cfe6f2", "#cfe0a8");
  s += '<rect y="120" width="400" height="90" fill="#9ccb6a"/>';
  s += '<path d="M0 170Q100 150 200 164T400 154V190Q300 202 200 188T0 196Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(320, 184, "River Thames", 11, "middle", "#fff");
  s += bdT(200, 112, "a water-meadow near Windsor", 12);
  return s + kCap("Runnymede, 15 June 1215");
}

function beCharterSVG(k) {
  let s = kScene("Magna Carta", "#d8c08a", "#a98a5a");
  s += '<rect x="130" y="16" width="140" height="170" rx="4" fill="#f4ecd0" stroke="' + beInk() + '" stroke-width="3"/>';
  for (let i = 0; i < 8; i++) s += '<path d="M146 ' + (34 + i * 16) + "H254" + '" stroke="' + beInk() + '" stroke-width="1.6" opacity=".5"/>';
  s += '<circle cx="200" cy="168" r="14" fill="#c8432f" stroke="' + beInk() + '" stroke-width="2.4"/>' + bdT(300, 172, "wax seal", 11, "start");
  if (k === 1) {
    s += '<rect x="140" y="78" width="120" height="26" fill="#f0b429" opacity=".55"/>';
    for (let i = 0; i < 25; i++) s += '<circle cx="' + (60 + (i % 13) * 22) + '" cy="' + (i < 13 ? 208 : 8) + '" r="0" />';
    s += bdT(200, 95, "clause 61: 25 barons", 11);
  }
  return s + kCap("The charter");
}

function beReissueSVG(k) {
  const items = [["1216", "without clause 61"], ["1217", "after the war"], ["1225", "for a new tax"], ["1297", "Edward I: statute law"]];
  let s = kScene("Reissues of the charter", "#f6f0d8", "#e8d9a8");
  for (let i = 0; i < 4; i++) {
    const on = i <= k, x = 24 + i * 92;
    s += '<rect x="' + x + '" y="60" width="80" height="100" rx="4" fill="' + (on ? "#f4ecd0" : "#e8e4d4") + '" stroke="' + beInk() + '" stroke-width="2.2" opacity="' + (on ? 1 : 0.5) + '"/>';
    if (on) s += bdT(x + 40, 100, items[i][0], 16) + bdT(x + 40, 126, items[i][1], 9) + '<circle cx="' + (x + 40) + '" cy="146" r="7" fill="#c8432f" stroke="' + beInk() + '" stroke-width="1.6"/>';
  }
  return s + kCap("1215 to 1297");
}

(function () {
  const mg = "his-magna";
  const e = baEarth([1, -52], 0.5, 51.5, "The Earth with Britain facing us");
  ixInsertBefore(mg, "You are in a water-meadow beside the River Thames", zoomBeat({
    say: "Fly to Runnymede. Tap the red zoom buttons to go from space down to the charter.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. Runnymede is in England, in Britain. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
      land: {
        parent: "earth", title: "England", say: "Runnymede is beside the River Thames, near Windsor. This is a modern map.",
        mapCfg: beBritainCfg("Map of England with Runnymede marked", [-6.5, 49.8, 2.2, 54.6], [{ lon: -0.56, lat: 51.44, kind: "star", t: "Runnymede", dx: -10, dy: 4, anchor: "end" }], []),
        pins: [{ lon: -0.56, lat: 51.44, go: "meadow", label: "Runnymede" }]
      },
      meadow: {
        parent: "land", title: "Runnymede", svg: beMeadowSVG, say: "On 15 June 1215 a king and his rebels met here.",
        pins: [{ x: 120, y: 150, label: "The king and the barons", text: "The king was John. The rebels were barons, powerful lords." },
          { x: 280, y: 150, go: "charter", label: "The charter" }]
      },
      charter: {
        parent: "meadow", title: "The charter", svg: function () { return beCharterSVG(1); }, say: "Together they agreed a charter, which is a written promise.",
        pins: [{ x: 200, y: 168, label: "The seal", text: "It was written on parchment, then closed with a wax seal. Copies were issued on 19 June." },
          { x: 200, y: 90, label: "Clause 61", text: "Clause 61 was the boldest. A council of 25 barons would watch the king. If he broke the charter and did not put it right within 40 days, they could seize his castles and lands." }]
      }
    }
  }));
  ixInsertBefore(mg, "After John died, the charter was reissued", ixSlide({
    say: "Follow the charter after 1215. Slide through the reissues.",
    stops: [
      { label: "1216", note: "After John died, the charter was reissued. In 1216 it came back without clause 61, so the 25 barons were gone.", svg: function () { return beReissueSVG(0); } },
      { label: "1217", note: "In 1217 it was issued again after the war. The name Magna Carta was used to tell it from the forest charter.", svg: function () { return beReissueSVG(1); } },
      { label: "1225", note: "In 1225 it was reissued in return for a new tax.", svg: function () { return beReissueSVG(2); } },
      { label: "1297", note: "In 1297 Edward I did the same, and that version became statute law.", svg: function () { return beReissueSVG(3); } }
    ],
    hint: "Slide through the years"
  }));
  ixInsertBefore(mg, "Follow the war. In May 1216", ixRoute({
    say: "Follow the places of the war. Slide from Runnymede to Newark.",
    map: { region: "britain", alt: "Map of the places of the war", bbox: [-6.5, 49.8, 2.2, 54.6], land: "#e3e2b4", labels: [] },
    cap: "The places of the war",
    route: [
      { t: "Runnymede, 15 June 1215", lon: -0.56, lat: 51.44, note: "On 15 June 1215 a king and his rebels met here." },
      { t: "Rochester, 1215", lon: 0.5, lat: 51.39, note: "John's soldiers began to besiege Rochester Castle on 11 October 1215. It fell on 30 November 1215." },
      { t: "Dover, 1216", lon: 1.31, lat: 51.13, note: "In 1216 the fighting went on at Dover, where Hubert de Burgh held out." },
      { t: "Newark, 1216", lon: -0.81, lat: 53.08, note: "John died on 19 October 1216 at Newark Castle." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/>'; }
  }));
})();

// ---------- WARS OF THE ROSES ----------
function beFieldSVG() {
  let s = bdSky("Bosworth", "#cfe6f2", "#cfe0a8");
  s += '<rect y="120" width="400" height="90" fill="#9ccb6a"/>';
  for (let i = 0; i < 8; i++) s += '<g transform="translate(' + (50 + i * 12) + ',150)"><rect x="-5" y="-9" width="10" height="13" rx="3" fill="#f2f2f2" stroke="' + beInk() + '" stroke-width="1.6"/><circle cy="-14" r="4.6" fill="#e8c9a0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  for (let i = 0; i < 6; i++) s += '<g transform="translate(' + (260 + i * 12) + ',150)"><rect x="-5" y="-9" width="10" height="13" rx="3" fill="#c8432f" stroke="' + beInk() + '" stroke-width="1.6"/><circle cy="-14" r="4.6" fill="#e8c9a0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  for (let i = 0; i < 4; i++) s += '<g transform="translate(' + (172 + i * 12) + ',100)"><rect x="-5" y="-9" width="10" height="13" rx="3" fill="#7a9ad8" stroke="' + beInk() + '" stroke-width="1.6"/><circle cy="-14" r="4.6" fill="#e8c9a0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  s += bdT(86, 176, "Richard III", 11) + bdT(296, 176, "Henry Tudor", 11) + bdT(196, 84, "the Stanleys held back", 11);
  return s + kCap("Bosworth, 1485");
}

function beCrownSVG(k) {
  const kings = [["Henry VI", "#7a9ad8", "king, then lost power"], ["Edward IV", "#f2f2f2", "proclaimed 1461, crowned June"], ["Richard III", "#f2f2f2", "took the throne in 1483"], ["Henry VII", "#c8432f", "won at Bosworth, 1485"]];
  let s = kScene("The crown changes hands", "#f6f0d8", "#e8d9a8");
  for (let i = 0; i < 4; i++) {
    const on = i <= k, x = 20 + i * 94;
    s += '<rect x="' + x + '" y="50" width="84" height="110" rx="6" fill="' + (on ? "#fbf6e0" : "#e8e4d4") + '" stroke="' + beInk() + '" stroke-width="2.2" opacity="' + (on ? 1 : 0.5) + '"/>';
    if (on) s += '<circle cx="' + (x + 42) + '" cy="82" r="14" fill="' + kings[i][1] + '" stroke="' + beInk() + '" stroke-width="2.2"/>' + bdT(x + 42, 118, kings[i][0], 11) + bdT(x + 42, 138, kings[i][2], 8);
  }
  return s + kCap("Four kings in order");
}

(function () {
  const rs = "his-roses";
  const e = baEarth([1, -52], 1.4, 52.5, "The Earth with Britain facing us");
  ixInsertBefore(rs, "You are in England in 1485", zoomBeat({
    say: "Fly to Bosworth. Tap the red zoom buttons to go from space down to the battlefield.",
    start: "earth",
    scenes: {
      earth: { title: "Earth", say: "This is our planet. England lies in Britain. Tap the red zoom button.", svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
      land: {
        parent: "earth", title: "England", say: "The fighting was in England. Three places matter most: St Albans, Towton and Bosworth. This is a modern map.",
        mapCfg: beBritainCfg("Map of England with three battle places marked", [-6.5, 49.8, 2.2, 54.6], [{ lon: -0.34, lat: 51.75, kind: "dot", t: "St Albans", dx: -8, dy: 4, anchor: "end" }, { lon: -1.26, lat: 53.84, kind: "dot", t: "Towton", dx: -8, dy: 4, anchor: "end" }, { lon: -1.41, lat: 52.57, kind: "star", t: "Bosworth", dx: -10, dy: 4, anchor: "end" }], []),
        pins: [{ lon: -1.41, lat: 52.57, go: "field", label: "Bosworth" }]
      },
      field: {
        parent: "land", title: "Bosworth", svg: beFieldSVG, say: "In 1485 Henry Tudor beat Richard III at Bosworth and became Henry VII.",
        pins: [{ x: 86, y: 130, label: "Richard III", text: "Richard III had an estimated 7,500 to 12,000 men. Henry Tudor had 5,000 to 8,000. These are estimates only." },
          { x: 196, y: 98, label: "The Stanleys", text: "The Stanley family had another 4,000 to 6,000 men. They held back until the fighting turned." }]
      }
    }
  }));
  ixInsertBefore(rs, "Follow the crown. Henry VI was king", ixSlide({
    say: "Follow the crown. Slide through the four kings.",
    stops: [
      { label: "Henry VI", note: "Henry VI was king, then lost power.", svg: function () { return beCrownSVG(0); } },
      { label: "Edward IV", note: "Edward IV was proclaimed in 1461 and crowned in June.", svg: function () { return beCrownSVG(1); } },
      { label: "Richard III", note: "Edward died in 1483. Richard III took the throne.", svg: function () { return beCrownSVG(2); } },
      { label: "Henry VII", note: "In 1485 Henry Tudor beat Richard at Bosworth and became Henry VII.", svg: function () { return beCrownSVG(3); } }
    ],
    hint: "Slide through the kings"
  }));
})();
