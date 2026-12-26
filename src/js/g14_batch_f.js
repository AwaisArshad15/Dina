// Batch F: Britain from the Tudors to 1945. Tudors, Stuarts, Victorians, Crime, Leisure, Battle of Britain.
// Every fact below comes from the text already in each stop. Pictures are our own first-pass drawings.
// Helpers beInk, beRect, beBritainCfg come from g13; bdT, bdSky from g12 (function declarations, hoisted).

function bfEarth() { return baEarth([1, -52], -1, 52, "The Earth with Britain facing us"); }

function bfPerson(x, y, fill) {
  return '<g transform="translate(' + x + "," + y + ')"><rect x="-6" y="-10" width="12" height="14" rx="3" fill="' + fill + '" stroke="' + beInk() + '" stroke-width="1.6"/><circle cy="-15" r="5" fill="#e8c9a0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
}

// Earth > England > (site scenes). o: { say, earthSay, landSay, lon, lat, name, labels, first, scenes }
function bfLadder(topic, prefix, o) {
  const e = bfEarth();
  const scenes = {
    earth: { title: "Earth", say: o.earthSay, svg: e.svg, xy: e.xy, pins: [{ lon: -1, lat: 52, go: "land", label: "Britain" }] },
    land: {
      parent: "earth", title: "England", say: o.landSay,
      mapCfg: beBritainCfg("Map of England with " + o.name + " marked", o.bbox || [-6.5, 49.8, 2.2, 54.6], [{ lon: o.lon, lat: o.lat, kind: "star", t: o.name, dx: -10, dy: 4, anchor: "end" }], o.labels || []),
      pins: [{ lon: o.lon, lat: o.lat, go: o.first, label: o.name }]
    }
  };
  Object.keys(o.scenes).forEach(function (k) { scenes[k] = o.scenes[k]; });
  ixInsertBefore(topic, prefix, zoomBeat({ say: o.say, start: "earth", scenes: scenes }));
}

function bfBars(title, rows, top, bottom) {
  // rows: [{ label, value, max, fill, note }]
  let s = kScene(title, top || "#f6f0d8", bottom || "#e8d9a8");
  rows.forEach(function (r, i) {
    const y = 32 + i * 50, w = Math.max(6, Math.round(300 * r.value / r.max));
    s += '<rect x="20" y="' + y + '" width="' + w + '" height="26" fill="' + r.fill + '" stroke="' + beInk() + '" stroke-width="2.2"/>' + bdT(20, y + 44, r.label, 11, "start");
    if (r.note) s += bdT(w + 28, y + 18, r.note, 12, "start");
  });
  return s + kCap(title);
}

// ---------- TUDORS ----------
function bfPalaceSVG() {
  let s = bdSky("Hampton Court", "#cfe6f2", "#cfe0a8");
  s += '<rect y="150" width="400" height="60" fill="#9ccb6a"/>';
  s += '<path d="M0 190Q100 176 200 188T400 180V210H0Z" fill="#6aa8cf" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(340, 204, "River Thames", 11, "middle", "#fff");
  s += beRect(60, 90, 280, 60, "#b5573a", 2.6);
  s += beRect(160, 66, 80, 84, "#a84a30", 2.6) + '<path d="M170 150V118Q200 98 230 118V150Z" fill="#4a3624" stroke="' + beInk() + '" stroke-width="2.2"/>';
  [[80, 70], [100, 70], [290, 70], [310, 70]].forEach(function (c) { s += beRect(c[0], c[1], 10, 22, "#8a3a26", 2); });
  for (let i = 0; i < 4; i++) s += '<rect x="' + (74 + i * 20) + '" y="108" width="10" height="14" fill="#f3e6a0" stroke="' + beInk() + '" stroke-width="1.4"/><rect x="' + (262 + i * 20) + '" y="108" width="10" height="14" fill="#f3e6a0" stroke="' + beInk() + '" stroke-width="1.4"/>';
  return s + kCap("A Tudor palace on the Thames");
}

function bfCrownsSVG() {
  const names = ["Henry VII", "Henry VIII", "Edward VI", "Mary I", "Elizabeth I"];
  let s = kScene("The five Tudor monarchs", "#f6f0d8", "#e8d9a8");
  for (let i = 0; i < 5; i++) {
    const x = 44 + i * 78;
    s += '<path d="M' + (x - 22) + " 130L" + (x - 22) + " 96L" + (x - 11) + " 112L" + x + " 90L" + (x + 11) + " 112L" + (x + 22) + " 96L" + (x + 22) + ' 130Z" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2.4"/>';
    s += '<circle cx="' + x + '" cy="118" r="4" fill="#c8432f"/>' + bdT(x, 156, names[i], 11);
  }
  return s + kCap("Five monarchs, 1485 to 1603");
}

(function () {
  bfLadder("his-tudors", "You are by the River Thames, near London, in the 1500s", {
    say: "Fly to the Thames. Tap the red zoom buttons to go from space down to the palace.",
    earthSay: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.",
    landSay: "Hampton Court is beside the River Thames, near London. This is a modern map.",
    lon: -0.337, lat: 51.404, name: "Hampton Court", first: "palace",
    scenes: {
      palace: {
        parent: "land", title: "Hampton Court", svg: bfPalaceSVG, say: "Henry VIII lived at palaces like Hampton Court and Greenwich.",
        pins: [{ x: 200, y: 120, label: "The palace", text: "Henry VIII lived at palaces like Hampton Court and Greenwich. The Tudors ruled England and Wales from 1485 to 1603." },
          { x: 200, y: 36, go: "kings", label: "The five monarchs" }]
      },
      kings: {
        parent: "palace", title: "Five monarchs", svg: bfCrownsSVG, say: "There were five Tudor monarchs. Tap each crown.",
        pins: [{ x: 44, y: 112, label: "Henry VII", text: "Henry VII came first." },
          { x: 122, y: 112, label: "Henry VIII", text: "Henry VIII was born on 28 June 1491 and became king on 22 April 1509, aged 17." },
          { x: 200, y: 112, label: "Edward VI", text: "Edward VI brought in strict Protestantism." },
          { x: 278, y: 112, label: "Mary I", text: "Mary I tried to bring back Catholicism." },
          { x: 356, y: 112, label: "Elizabeth I", text: "Elizabeth I made a compromise, which grew into the Church of England." }]
      }
    }
  });
  ixInsertBefore("his-tudors", "Imagine the evening of 27 July 1588", ixRoute({
    say: "Follow the Spanish fleet. Slide from Calais to the long way home.",
    map: { region: "britain", alt: "Map of the Armada's journey", bbox: [-11, 49.6, 2.6, 60], land: "#e3e2b4", labels: [] },
    cap: "The Armada's journey",
    route: [
      { t: "Calais, 27 July 1588", lon: 1.85, lat: 50.95, note: "On the evening of 27 July 1588, in the English calendar, the Spanish fleet was anchored off Calais. The English sent fire ships and the Spanish ships cut loose and scattered." },
      { t: "Gravelines, 29 July", lon: 2.13, lat: 51.0, note: "On 29 July came the Battle of Gravelines. English ships attacked the scattered fleet. A change in the wind let the Spanish escape into the North Sea." },
      { t: "Around Scotland", lon: -3.0, lat: 59.0, note: "The Spanish sailed home the long way, around Scotland." },
      { t: "Past Ireland", lon: -10.2, lat: 53.0, note: "They sailed past Ireland. Storms wrecked many ships. Fewer than half the fleet came home." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/>'; }
  }));
})();

// ---------- STUARTS ----------
function bfWhitehallSVG() {
  let s = bdSky("Whitehall", "#cfe6f2", "#cfe0a8");
  s += '<rect y="160" width="400" height="50" fill="#b9b49a"/>';
  s += beRect(110, 60, 180, 100, "#e6e0c8", 2.6);
  for (let i = 0; i < 6; i++) s += '<rect x="' + (122 + i * 28) + '" y="76" width="14" height="26" fill="#8fb4d0" stroke="' + beInk() + '" stroke-width="1.6"/><rect x="' + (122 + i * 28) + '" y="116" width="14" height="30" fill="#8fb4d0" stroke="' + beInk() + '" stroke-width="1.6"/>';
  s += '<path d="M104 60H296L200 34Z" fill="#cfc8ac" stroke="' + beInk() + '" stroke-width="2.4"/>';
  s += bdT(200, 184, "Whitehall, London", 12);
  return s + kCap("The Banqueting House");
}

function bfNasebyBars(k) {
  if (k === 0) return bfBars("Naseby: the armies", [{ label: "New Model Army: 12,000 men", value: 12000, max: 12000, fill: "#7a9ad8" }, { label: "Royalists: around 10,000 men", value: 10000, max: 12000, fill: "#c8432f" }]);
  if (k === 1) return bfBars("Naseby: on horseback", [{ label: "Parliament: about half on horseback", value: 6000, max: 10000, fill: "#7a9ad8" }, { label: "Royalists: about 4,000 cavalry", value: 4000, max: 10000, fill: "#c8432f" }]);
  return bfBars("Naseby: after the battle", [{ label: "Royalists killed: about 1,000", value: 1000, max: 5000, fill: "#c8432f" }, { label: "Taken prisoner: as many as 5,000", value: 5000, max: 5000, fill: "#9aa8c8" }]);
}

function bfFire(k) {
  const t = ["1 am, Pudding Lane", "Five days", "Houses lost", "Churches lost", "People homeless"];
  let s = kScene(t[k], "#f6d9b0", "#e8b888");
  function flame(x, y, sc) { return '<path transform="translate(' + x + "," + y + ") scale(" + sc + ')" d="M0 0Q-10 -14 -2 -30Q2 -18 8 -22Q14 -8 0 0Z" fill="#e8742a" stroke="' + beInk() + '" stroke-width="1.6"/>'; }
  function house(x, y, burn) { return beRect(x, y, 30, 26, "#c9a46a", 2) + '<path d="M' + (x - 3) + " " + y + "L" + (x + 15) + " " + (y - 16) + "L" + (x + 33) + " " + y + 'Z" fill="#8a6a3a" stroke="' + beInk() + '" stroke-width="2"/>' + (burn ? flame(x + 15, y + 2, 1) : ""); }
  if (k === 0) { s += house(170, 120, true) + bdT(200, 176, "a fire starts in Thomas Farriner's bakery", 12); }
  else if (k === 1) {
    for (let i = 0; i < 8; i++) s += house(20 + i * 46, 130, i < 5 + 0);
    s += bdT(200, 100, "2 to 6 September 1666", 13) + bdT(200, 184, "a dry summer, close timber houses and strong winds", 11);
  } else if (k === 2) {
    for (let i = 0; i < 8; i++) s += house(20 + i * 46, 130, true);
    s += bdT(200, 100, "13,200 houses destroyed", 15);
  } else if (k === 3) {
    for (let i = 0; i < 109; i++) { const c = i % 20, r = Math.floor(i / 20); s += '<rect x="' + (28 + c * 17.5) + '" y="' + (46 + r * 20) + '" width="12" height="15" fill="' + (i < 87 ? "#c8432f" : "#fbfbf4") + '" stroke="' + beInk() + '" stroke-width="1.2"/>'; }
    s += bdT(200, 196, "87 of the city's 109 churches", 12);
  } else {
    for (let i = 0; i < 40; i++) s += bfPerson(30 + (i % 20) * 17, 90 + Math.floor(i / 20) * 34, "#c8bfa0");
    s += bdT(200, 176, "about 100,000 people lost their homes", 12);
  }
  return s + kCap(t[k]);
}

(function () {
  const st = "his-stuarts";
  bfLadder(st, "You are in Whitehall in London in the 1600s", {
    say: "Fly to Whitehall. Tap the red zoom buttons to go from space down to the street.",
    earthSay: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.",
    landSay: "Whitehall is in the middle of London. This is a modern map.",
    lon: -0.126, lat: 51.505, name: "Whitehall", first: "street",
    scenes: {
      street: {
        parent: "land", title: "Whitehall", svg: bfWhitehallSVG, say: "Here stands the Banqueting House, completed in 1622.",
        pins: [{ x: 200, y: 100, label: "The Banqueting House", text: "The Banqueting House in Whitehall was completed in 1622. The Stuarts ruled England from 1603." },
          { x: 200, y: 184, label: "Charles I", text: "On 30 January 1649 Charles I was executed outside the Banqueting House in Whitehall." }]
      }
    }
  });
  ixInsertBefore(st, "On 14 June 1645 the armies met near Naseby", ixRoute({
    say: "Follow the war. Slide from London to Naseby.",
    map: { region: "britain", alt: "Map of London, Nottingham and Naseby", bbox: [-3.2, 50.9, 1.2, 53.6], land: "#e3e2b4", labels: [] },
    cap: "From London to Naseby",
    route: [
      { t: "London, January 1642", lon: -0.126, lat: 51.505, note: "In early January 1642 Charles went into the House of Commons with armed guards. He wanted to arrest five MPs. They had already gone. Charles then left London." },
      { t: "Nottingham, August 1642", lon: -1.15, lat: 52.95, note: "In August 1642 he raised his flag at Nottingham. The Civil War had begun." },
      { t: "Naseby, 14 June 1645", lon: -0.98, lat: 52.39, note: "On 14 June 1645 the armies met near Naseby in Northamptonshire. Parliament won." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/>'; }
  }));
  ixInsertBefore(st, "Compare the armies at Naseby", ixSlide({
    say: "Plot the battle. Slide through the numbers. All of them are estimates.",
    stops: [
      { label: "The armies", note: "The New Model Army had 12,000 men. The Royalists had around 10,000. These are estimates.", svg: function () { return bfNasebyBars(0); } },
      { label: "Horse", note: "About half of Parliament's army were on horseback. About 4,000 of the Royalists were cavalry.", svg: function () { return bfNasebyBars(1); } },
      { label: "After", note: "About 1,000 Royalists were killed and as many as 5,000 were taken prisoner. Both are estimates.", svg: function () { return bfNasebyBars(2); } }
    ],
    hint: "Slide through the numbers"
  }));
  ixInsertBefore(st, "Imagine Sunday 2 September 1666", ixSlide({
    say: "Watch the fire grow. Slide through the five facts.",
    stops: [
      { label: "1 am", note: "About 1 am on Sunday 2 September 1666 a fire starts in Thomas Farriner's bakery in Pudding Lane.", svg: function () { return bfFire(0); } },
      { label: "Five days", note: "It had been a dry summer. Timber houses stood close together. Strong winds blew the flames from house to house. The fire raged for five days, from 2 to 6 September.", svg: function () { return bfFire(1); } },
      { label: "Houses", note: "It destroyed 13,200 houses.", svg: function () { return bfFire(2); } },
      { label: "Churches", note: "It destroyed 87 of the city's 109 churches.", svg: function () { return bfFire(3); } },
      { label: "Homes", note: "About 100,000 people lost their homes.", svg: function () { return bfFire(4); } }
    ],
    hint: "Slide through the facts"
  }));
})();

// ---------- VICTORIANS ----------
function bfGlassSVG() {
  let s = bdSky("Hyde Park, 1851", "#cfe6f2", "#cfe0a8");
  s += '<rect y="150" width="400" height="60" fill="#9ccb6a"/>';
  s += '<rect x="30" y="100" width="340" height="50" fill="#dff1f4" stroke="' + beInk() + '" stroke-width="2.6"/>';
  s += '<path d="M150 100V62Q200 28 250 62V100Z" fill="#dff1f4" stroke="' + beInk() + '" stroke-width="2.6"/>';
  for (let i = 1; i < 14; i++) s += '<path d="M' + (30 + i * 24) + " 100V150" + '" stroke="' + beInk() + '" stroke-width="1"/>';
  s += '<path d="M30 125H370" stroke="' + beInk() + '" stroke-width="1"/>';
  s += bdT(200, 176, "The Crystal Palace", 12);
  return s + kCap("The Crystal Palace");
}

function bfRocketCfg() {
  const tubes = '<rect x="110" y="96" width="150" height="10" fill="#ffd9a0" stroke="' + beInk() + '" stroke-width="1.6"/><rect x="110" y="110" width="150" height="10" fill="#ffd9a0" stroke="' + beInk() + '" stroke-width="1.6"/><rect x="110" y="124" width="150" height="10" fill="#ffd9a0" stroke="' + beInk() + '" stroke-width="1.6"/>';
  const gases = '<path d="M60 115H108" stroke="#e8742a" stroke-width="4" stroke-dasharray="6 4"/><path d="M262 115H300" stroke="#8a8a8a" stroke-width="4" stroke-dasharray="6 4"/>' + bdT(84, 100, "hot gases", 10) + bdT(282, 100, "smoke", 10);
  return {
    say: "Look inside Rocket. Peel off the casing and the water.",
    open: kScene("Inside Rocket's boiler", "#e9e5d2", "#d8d2b8"),
    base: '<rect x="100" y="86" width="170" height="58" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="2.4"/>' + tubes + gases,
    layers: [
      { label: "The casing", text: "Rocket's boiler had many tubes inside it.", frag: '<rect x="96" y="82" width="178" height="66" rx="8" fill="#5a7a5a" stroke="' + beInk() + '" stroke-width="2.6"/><rect x="262" y="52" width="22" height="34" fill="#3a3a3a" stroke="' + beInk() + '" stroke-width="2"/>' },
      { label: "The water", text: "Hot gases passed through the tubes. This heated the water much faster.", frag: '<rect x="102" y="88" width="166" height="54" fill="#8fc4e8" opacity=".88"/>' }
    ],
    cap: "Inside Rocket's boiler"
  };
}

(function () {
  const vc = "his-victorians";
  bfLadder(vc, "You are in Hyde Park in London on 1 May 1851", {
    say: "Fly to Hyde Park. Tap the red zoom buttons to go from space down to the glass hall.",
    earthSay: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.",
    landSay: "Hyde Park is in London. This is a modern map.",
    lon: -0.165, lat: 51.508, name: "Hyde Park", first: "hall",
    scenes: {
      hall: {
        parent: "land", title: "The Crystal Palace", svg: bfGlassSVG, say: "A huge glass hall called the Crystal Palace is opening for the Great Exhibition.",
        pins: [{ x: 120, y: 125, label: "Size", text: "The Crystal Palace was 1,851 feet long and 408 feet wide." },
          { x: 200, y: 66, label: "The transept", text: "The central transept was 128 feet high." },
          { x: 300, y: 125, label: "Opening day", text: "The Great Exhibition opened on 1 May 1851. 20,000 people came on the opening day." }]
      }
    }
  });
  ixInsertBefore(vc, "Rocket's boiler had many tubes", ixCut(bfRocketCfg()));
  ixInsertBefore(vc, "The Liverpool and Manchester Railway opened on 15 September 1830", ixRoute({
    say: "Ride the first inter-city line. Slide from Liverpool to Manchester.",
    map: { region: "britain", alt: "Map of Liverpool, Rainhill and Manchester", bbox: [-3.5, 53.1, -1.8, 53.8], land: "#e3e2b4", labels: [] },
    cap: "Liverpool to Manchester",
    route: [
      { t: "Liverpool", lon: -2.99, lat: 53.41, note: "The Liverpool and Manchester Railway opened on 15 September 1830." },
      { t: "Rainhill", lon: -2.76, lat: 53.418, note: "In October 1829 five engines raced at Rainhill. Only Rocket finished. It won 500 pounds." },
      { t: "Manchester", lon: -2.24, lat: 53.48, note: "The line ended in Manchester. It was the first inter-city line." }
    ],
    marker: function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="#f0b429" stroke="' + beInk() + '" stroke-width="2"/>'; }
  }));
})();

// ---------- CRIME AND PUNISHMENT ----------
function bfYardSVG() {
  let s = bdSky("Great Scotland Yard", "#cfe6f2", "#cfe0a8");
  s += '<rect y="150" width="400" height="60" fill="#b9b49a"/>';
  s += beRect(70, 60, 190, 90, "#d8c9a8", 2.6) + beRect(150, 96, 30, 54, "#4a3624", 2.2);
  for (let i = 0; i < 3; i++) s += '<rect x="' + (86 + i * 62) + '" y="72" width="16" height="20" fill="#8fb4d0" stroke="' + beInk() + '" stroke-width="1.6"/>';
  s += bfPerson(300, 150, "#2a3f7a") + '<rect x="294" y="128" width="12" height="6" fill="#1d2b3a"/>' + bfPerson(332, 150, "#2a3f7a") + '<rect x="326" y="128" width="12" height="6" fill="#1d2b3a"/>';
  s += bdT(160, 180, "Scotland Yard", 12);
  return s + kCap("Great Scotland Yard, 1829");
}

function bfPolice(k) {
  const items = [["19 June 1829", "Peel's Act"], ["29 Sept 1829", "the Met begins work"], ["Seventeen", "divisions"], ["1842", "detectives"], ["By 1851", "13,000+ police"]];
  let s = kScene("How policing grew", "#f6f0d8", "#e8d9a8");
  s += '<path d="M24 120H376" stroke="' + beInk() + '" stroke-width="3"/>';
  for (let i = 0; i < 5; i++) {
    const x = 44 + i * 78, on = i <= k;
    s += '<circle cx="' + x + '" cy="120" r="' + (i === k ? 10 : 7) + '" fill="' + (on ? "#c8432f" : "#fbfbf4") + '" stroke="' + beInk() + '" stroke-width="2.2"/>';
    if (on) s += bdT(x, 92, items[i][0], 11) + bdT(x, 152, items[i][1], 9);
  }
  return s + kCap("Policing grows");
}

function bfTransport(k) {
  const t = ["1788 to 1868", "1833, the peak", "1868, the last ship"];
  let s = kScene(t[k], "#cfe6f2", "#6aa8cf");
  s += '<path d="M30 130H370" stroke="' + beInk() + '" stroke-width="3"/><path d="M30 122V138M370 122V138" stroke="' + beInk() + '" stroke-width="3"/>' + bdT(30, 156, "1788", 11, "start") + bdT(370, 156, "1868", 11, "end");
  if (k === 0) s += bdT(200, 90, "more than 162,000 convicts", 14) + bdT(200, 112, "about 25,000 of them were women", 11);
  if (k >= 1) { const x = 30 + (1833 - 1788) / 80 * 340; s += '<path d="M' + x + ' 130V' + (k === 1 ? 70 : 100) + '" stroke="#c8432f" stroke-width="6"/>' + bdT(x, 60, "1833: about 7,000", 12); }
  if (k === 2) s += '<g transform="translate(370,130)"><path d="M-30 0Q0 18 30 0L24 -14H-24Z" fill="#a0733a" stroke="' + beInk() + '" stroke-width="2.2"/></g>' + bdT(290, 186, "9 January 1868: the Hougoumont", 11, "middle") + bdT(290, 202, "269 convicts", 11, "middle");
  return s + kCap(t[k]);
}

(function () {
  const cr = "his-crime";
  bfLadder(cr, "You are in Great Scotland Yard in Whitehall", {
    say: "Fly to Whitehall. Tap the red zoom buttons to go from space down to Scotland Yard.",
    earthSay: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.",
    landSay: "Great Scotland Yard is in Whitehall, in London. This is a modern map.",
    lon: -0.126, lat: 51.506, name: "Whitehall", first: "yard",
    scenes: {
      yard: {
        parent: "land", title: "Great Scotland Yard", svg: bfYardSVG, say: "The first Metropolitan Police officers are starting work.",
        pins: [{ x: 165, y: 120, label: "The headquarters", text: "The Met was headquartered at Scotland Yard in Whitehall." },
          { x: 316, y: 130, label: "The first officers", text: "The first Metropolitan Police officers started work on 29 September 1829." }]
      }
    }
  });
  ixInsertBefore(cr, "On 19 June 1829 Peel's Act", ixSlide({
    say: "Watch policing grow. Slide through the dates.",
    stops: [
      { label: "June 1829", note: "On 19 June 1829 Peel's Act for Improving the Police in and near the Metropolis received royal assent.", svg: function () { return bfPolice(0); } },
      { label: "September 1829", note: "On 29 September 1829 the Metropolitan Police began work on the streets.", svg: function () { return bfPolice(1); } },
      { label: "Divisions", note: "The new force was split into seventeen divisions, run by two Commissioners.", svg: function () { return bfPolice(2); } },
      { label: "1842", note: "In 1842 the Met formed a Detective Branch. Detectives investigate crimes rather than patrol the streets.", svg: function () { return bfPolice(3); } },
      { label: "1851", note: "By 1851 there were more than 13,000 police officers across Britain.", svg: function () { return bfPolice(4); } }
    ],
    hint: "Slide through the dates"
  }));
  ixInsertBefore(cr, "Between 1788 and 1868 more than 162,000", ixSlide({
    say: "Plot transportation. Slide along the years.",
    stops: [
      { label: "1788 to 1868", note: "Between 1788 and 1868 more than 162,000 convicts were transported to Australia. About 25,000 of them were women.", svg: function () { return bfTransport(0); } },
      { label: "1833", note: "In 1833, the peak year, about 7,000 convicts arrived. That is one year out of 80.", svg: function () { return bfTransport(1); } },
      { label: "1868", note: "The last convict ship, the Hougoumont, arrived on 9 January 1868 with 269 convicts.", svg: function () { return bfTransport(2); } }
    ],
    hint: "Slide along the years"
  }));
})();

// ---------- LEISURE ----------
function bfAlexSVG() {
  let s = bdSky("Alexandra Palace", "#cfe6f2", "#cfe0a8");
  s += '<path d="M0 170Q120 130 220 146Q320 160 400 150V210H0Z" fill="#9ccb6a" stroke="' + beInk() + '" stroke-width="2.4"/>';
  s += beRect(90, 90, 220, 56, "#d8c9a8", 2.6) + '<path d="M90 90Q200 40 310 90Z" fill="#9aa0a8" stroke="' + beInk() + '" stroke-width="2.4"/>';
  for (let i = 0; i < 7; i++) s += '<rect x="' + (104 + i * 30) + '" y="108" width="12" height="22" fill="#8fb4d0" stroke="' + beInk() + '" stroke-width="1.6"/>';
  return s + kCap("Alexandra Palace, north London");
}

function bfRoom(k) {
  const years = ["1922", "1936", "1953", "1955", "1970"];
  let s = kScene("The living room in " + years[k], "#f6e9c8", "#d8b88a");
  s += '<rect y="150" width="400" height="60" fill="#b08a5a"/>' + beRect(40, 70, 90, 80, "#c7a574", 2.4);
  s += bdT(85, 62, "the room", 11);
  const radio = '<g transform="translate(90,112)"><rect x="-20" y="-16" width="40" height="30" rx="5" fill="#8a5a30" stroke="' + beInk() + '" stroke-width="2.2"/><circle cx="-8" cy="0" r="7" fill="#e8d9a8" stroke="' + beInk() + '" stroke-width="1.6"/><path d="M6 -6H14M6 0H14M6 6H14" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  const tv = '<g transform="translate(90,112)"><rect x="-24" y="-20" width="48" height="38" rx="5" fill="#4a3a2a" stroke="' + beInk() + '" stroke-width="2.2"/><rect x="-18" y="-14" width="30" height="26" rx="4" fill="#9fd0e0" stroke="' + beInk() + '" stroke-width="1.6"/></g>';
  s += k < 2 ? radio : tv;
  if (k === 1) s += bdT(85, 176, "radio, and television is new", 10);
  function bar(y, frac, label) { return '<rect x="170" y="' + y + '" width="200" height="22" fill="#fbfbf4" stroke="' + beInk() + '" stroke-width="2"/><rect x="170" y="' + y + '" width="' + Math.round(200 * frac) + '" height="22" fill="#c8432f" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(170, y + 40, label, 11, "start"); }
  if (k === 1) s += bar(90, 0.5, "homes with a radio: about half");
  if (k === 3) s += bar(90, 0.333, "homes with a television: a third");
  if (k === 4) s += bar(90, 0.93, "homes with a television: over nine in ten");
  if (k === 0) s += bdT(270, 110, "14 November 1922", 13);
  if (k === 2) s += bdT(270, 110, "the coronation, 1953", 13);
  return s + kCap("Then and now");
}

function bfCinema(k) {
  return k === 0
    ? bfBars("Cinema, 1946", [{ label: "1946: 1.6 billion visits, the peak", value: 1600, max: 1600, fill: "#c8432f" }])
    : bfBars("Cinema, 1965", [{ label: "1946: 1.6 billion visits", value: 1600, max: 1600, fill: "#d9a89a" }, { label: "1965: 327 million visits", value: 327, max: 1600, fill: "#c8432f" }]);
}

(function () {
  const lz = "his-leisure";
  bfLadder(lz, "You are at Alexandra Palace in London on 2 November 1936", {
    say: "Fly to Alexandra Palace. Tap the red zoom buttons to go from space down to the palace.",
    earthSay: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.",
    landSay: "Alexandra Palace is in north London. This is a modern map.",
    lon: -0.1306, lat: 51.594, name: "Alexandra Palace", first: "palace",
    scenes: {
      palace: {
        parent: "land", title: "Alexandra Palace", svg: bfAlexSVG, say: "The BBC is starting the world's first regular high-definition television service.",
        pins: [{ x: 200, y: 118, label: "The palace", text: "On 2 November 1936 the BBC launched the world's first high-definition television service from Alexandra Palace." },
          { x: 200, y: 66, label: "The first night", text: "The launch began with a variety programme, bringing popular entertainment live to many people." }]
      }
    }
  });
  ixInsertBefore(lz, "On 14 November 1922 the first BBC radio programme", ixSlide({
    say: "Then and now. Slide through the years and watch the living room change.",
    stops: [
      { label: "1922", note: "On 14 November 1922 the first BBC radio programme went out from London.", svg: function () { return bfRoom(0); } },
      { label: "1936", note: "By 1936 about half of households had a radio. Then the BBC started a television service.", svg: function () { return bfRoom(1); } },
      { label: "1953", note: "In 1953 the coronation of Queen Elizabeth II saw television viewing figures higher than radio for the first time.", svg: function () { return bfRoom(2); } },
      { label: "1955", note: "In 1955 a third of homes had a television.", svg: function () { return bfRoom(3); } },
      { label: "1970", note: "By 1970 it was over nine in ten.", svg: function () { return bfRoom(4); } }
    ],
    hint: "Slide through the years"
  }));
  ixInsertBefore(lz, "In 1946 cinema admissions reached 1.6 billion", ixSlide({
    say: "Plot the cinema. Slide from 1946 to 1965.",
    stops: [
      { label: "1946", note: "In 1946 cinema admissions reached 1.6 billion, the peak. That is about 33 visits for every person in the UK that year.", svg: function () { return bfCinema(0); } },
      { label: "1965", note: "By 1965 admissions had fallen to 327 million. The cinema had lost a lot of its audience.", svg: function () { return bfCinema(1); } }
    ],
    hint: "Slide from 1946 to 1965"
  }));
})();

// ---------- BATTLE OF BRITAIN ----------
function bfPrioritySVG() {
  let s = bdSky("Bentley Priory", "#cfe6f2", "#cfe0a8");
  s += '<rect y="150" width="400" height="60" fill="#9ccb6a"/>';
  s += beRect(90, 80, 220, 70, "#e6dcc0", 2.6) + beRect(176, 104, 48, 46, "#4a3624", 2.2);
  s += '<path d="M84 80H316L200 50Z" fill="#9aa0a8" stroke="' + beInk() + '" stroke-width="2.4"/>';
  for (let i = 0; i < 2; i++) s += '<rect x="' + (110 + i * 150) + '" y="96" width="26" height="24" fill="#8fb4d0" stroke="' + beInk() + '" stroke-width="1.6"/>';
  return s + kCap("Bentley Priory, 1940");
}

function bfTableSVG() {
  let s = kScene("The map at Bentley Priory", "#d8d2b8", "#a89a78");
  s += '<rect x="40" y="46" width="320" height="130" rx="8" fill="#6a8a5a" stroke="' + beInk() + '" stroke-width="3"/>';
  s += '<path d="M60 150Q120 90 200 110Q280 130 340 70" fill="none" stroke="#e3e2b4" stroke-width="12" stroke-linecap="round"/>';
  s += '<circle cx="86" cy="92" r="7" fill="#c8432f" stroke="' + beInk() + '" stroke-width="2"/><circle cx="130" cy="80" r="7" fill="#c8432f" stroke="' + beInk() + '" stroke-width="2"/><circle cx="170" cy="120" r="7" fill="#7a9ad8" stroke="' + beInk() + '" stroke-width="2"/>';
  return s + kCap("Reports become counters on a map");
}

function bfChain(k) {
  const steps = [["Radar", "sees the raid coming"], ["Observers", "watch inland"], ["Bentley Priory", "reports put on a map"], ["Telephone", "to groups"], ["Fighters", "sent up"]];
  let s = kScene("From report to fighter", "#f6f0d8", "#e8d9a8");
  for (let i = 0; i < 5; i++) {
    const x = 40 + i * 80, on = i <= k;
    s += '<rect x="' + (x - 32) + '" y="70" width="64" height="64" rx="6" fill="' + (on ? "#fbf6e0" : "#e8e4d4") + '" stroke="' + beInk() + '" stroke-width="2.2" opacity="' + (on ? 1 : 0.5) + '"/>';
    if (i < 4) s += '<path d="M' + (x + 34) + " 102H" + (x + 46) + '" stroke="' + beInk() + '" stroke-width="2.4"/>';
    if (on) s += '<circle cx="' + x + '" cy="92" r="9" fill="' + (i === k ? "#c8432f" : "#9aa8c8") + '" stroke="' + beInk() + '" stroke-width="2"/>' + bdT(x, 122, steps[i][0], 9) + bdT(x, 156, steps[i][1], 8);
  }
  return s + kCap("The chain");
}

function bfCounts(k) {
  if (k === 0) return bfBars("RAF fighters", [{ label: "749 RAF fighters", value: 749, max: 2550, fill: "#7a9ad8" }]);
  if (k === 1) return bfBars("Both air forces", [{ label: "749 RAF fighters", value: 749, max: 2550, fill: "#7a9ad8" }, { label: "2,550 Luftwaffe aircraft", value: 2550, max: 2550, fill: "#9aa0a8" }]);
  let s = kScene("The Observer Corps", "#f6f0d8", "#e8d9a8");
  for (let i = 0; i < 40; i++) s += bfPerson(30 + (i % 20) * 17, 80 + Math.floor(i / 20) * 34, "#9aa8c8");
  s += bdT(200, 176, "about 30,000 volunteers in a thousand posts", 12);
  return s + kCap("The Observer Corps");
}

(function () {
  const bb = "his-battleofbritain";
  bfLadder(bb, "You are at Bentley Priory in north-west London", {
    say: "Fly to Bentley Priory. Tap the red zoom buttons to go from space down to the map room.",
    earthSay: "This is our planet. Britain is an island off the coast of Europe. Tap the red zoom button.",
    landSay: "Bentley Priory is in north-west London. This is a modern map.",
    lon: -0.373, lat: 51.618, name: "Bentley Priory", first: "priory",
    scenes: {
      priory: {
        parent: "land", title: "Bentley Priory", svg: bfPrioritySVG, say: "This is the headquarters of RAF Fighter Command.",
        pins: [{ x: 200, y: 130, go: "table", label: "The map" },
          { x: 100, y: 66, label: "The battle", text: "The Battle of Britain was an air campaign fought over southern England from 10 July to 31 October 1940." }]
      },
      table: {
        parent: "priory", title: "The map", svg: bfTableSVG, say: "Reports were checked and put on a map.",
        pins: [{ x: 120, y: 92, label: "Reports", text: "At Bentley Priory the reports were checked and put on a map." },
          { x: 250, y: 140, label: "Speed", text: "Speed was crucial. The information was passed by telephone to groups across the country." }]
      }
    }
  });
  ixInsertBefore(bb, "Chain Home radar saw the raid coming", ixSlide({
    say: "Follow one report. Slide from the radar to the fighters.",
    stops: [
      { label: "Radar", note: "Chain Home radar saw the raid coming. It sent the news to the Filter Room at Bentley Priory.", svg: function () { return bfChain(0); } },
      { label: "Observers", note: "The Observer Corps watched once the aircraft crossed the coast, because radar could not look inland. Their reports also went to Bentley Priory.", svg: function () { return bfChain(1); } },
      { label: "The map", note: "At Bentley Priory the reports were checked and put on a map.", svg: function () { return bfChain(2); } },
      { label: "Telephone", note: "The information was passed by telephone to groups across the country.", svg: function () { return bfChain(3); } },
      { label: "Fighters", note: "Controllers then sent fighters up to meet the raid. The whole chain worked together as one system.", svg: function () { return bfChain(4); } }
    ],
    hint: "Slide along the chain"
  }));
  ixInsertBefore(bb, "At the height of the battle the RAF had 749 fighters", ixSlide({
    say: "Plot the counts. Slide through the numbers.",
    stops: [
      { label: "RAF", note: "At the height of the battle the RAF had 749 fighters.", svg: function () { return bfCounts(0); } },
      { label: "Luftwaffe", note: "The Luftwaffe had 2,550 aircraft.", svg: function () { return bfCounts(1); } },
      { label: "Observers", note: "The Observer Corps had about 30,000 volunteers in a thousand posts.", svg: function () { return bfCounts(2); } }
    ],
    hint: "Slide through the numbers"
  }));
})();
