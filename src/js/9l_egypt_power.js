// Ancient Egypt, levels 10 to 12: Who ruled and who did what, Tutankhamun and the Valley of the Kings, Writing and ideas. Code-drawn sketches. Every claim has a source in the topic's list.

function powBase(cap, top, bot) { return kScene(cap, top || "#f8e6b8", bot || "#fdf3d8"); }

function socPyramidSVG() {
  const ink = "#1d2b3a";
  const tiers = [
    ["Pharaoh", "#f0b429"], ["Vizier and officials", "#e0a23a"], ["Priests and scribes", "#d49a4c"],
    ["Craftspeople and soldiers", "#c98a55"], ["Farmers", "#b9794a"], ["Servants and slaves", "#a56a43"]
  ];
  let s = powBase("Egyptian society as a pyramid");
  tiers.forEach(function (t, i) {
    const y = 44 + i * 26, hw = 38 + i * 26;
    s += '<g data-seq="' + i + '/6" data-rise="8" data-ms="650"><path d="M' + (200 - hw) + " " + (y + 25) + "L" + (200 + hw) + " " + (y + 25) + "L" + (200 + hw - 12) + " " + y + "L" + (200 - hw + 12) + " " + y + 'Z" fill="' + t[1] + '" stroke="' + ink + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<text class="svgt" x="200" y="' + (y + 17) + '" text-anchor="middle" style="font-size:' + (i < 2 ? 11 : 13) + 'px">' + t[0] + "</text></g>";
  });
  return s + kCap("A model of who held power");
}

function rolesSVG() {
  const ink = "#1d2b3a";
  const r = [
    { n: "Vizier", d: "chief minister", c: "#2f7a9a", item: "torch" }, { n: "Scribe", d: "kept records", c: "#8a4a9e" },
    { n: "Priest", d: "served the gods", c: "#f2ead6" }, { n: "Craftworker", d: "made things", c: "#c8761f", item: "jar" }, { n: "Farmer", d: "grew the food", c: "#4f9a3a", item: "basket" }
  ];
  let s = powBase("Who did what");
  r.forEach(function (p, i) {
    const x = 42 + i * 79;
    s += '<g data-seq="' + i + '/5" data-rise="8" data-ms="600">' + kFigure(x, 150, 0.85, { robe: p.c === "#f2ead6" ? "#f6f0dc" : "#f2ead6", trim: p.c, item: p.item === "torch" ? null : p.item, pose: "hold" }) +
      '<text class="svgt" x="' + x + '" y="174" text-anchor="middle" style="font-size:13px">' + p.n + '</text><text class="svgt" x="' + x + '" y="192" text-anchor="middle" style="font-size:11px">' + p.d + "</text></g>";
  });
  return s + kCap("Everyone had a job");
}

function hatSVG(k) {
  const ink = "#1d2b3a";
  let s = powBase(["Regent for a young king", "A woman becomes pharaoh", "A trading voyage to Punt", "Statues smashed, memory kept"][k - 1]) + '<rect x="0" y="170" width="400" height="40" fill="#e3c98c"/>';
  if (k === 1) s += kFigure(150, 192, 1.05, { robe: "#f2ead6", trim: "#8a4a9e" }) + kFigure(240, 192, 0.6, { robe: "#f2ead6", trim: "#c8432f" }) + '<path d="M262 118l8-8 8 8z" fill="#f0b429" stroke="' + ink + '" stroke-width="1.4"/>';
  if (k === 2) s += kFigure(200, 192, 1.15, { robe: "#f2ead6", trim: "#f0b429", pose: "up" }) + '<path d="M190 108h20l-3-14h-14Z" fill="#f0b429" stroke="' + ink + '" stroke-width="1.5"/><path d="M200 128v8" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/>';
  if (k === 3) s += '<rect x="0" y="130" width="400" height="80" fill="#5fb3e6" opacity=".55"/>' + '<g data-seq="0/3" data-rise="6" data-ms="500">' + kBoat(110, 150, 2) + '</g><g data-seq="1/3" data-rise="6" data-ms="500">' + kBoat(220, 160, 2) + '</g><g data-seq="2/3" data-rise="6" data-ms="500">' + kBoat(320, 150, 2) + "</g>";
  if (k === 4) s += '<g data-at="statues" data-rise="6"><rect x="120" y="116" width="40" height="58" fill="#b9b0a0" stroke="' + ink + '" stroke-width="2"/><path d="M170 150l24 10-10 14-22-12z" fill="#b9b0a0" stroke="' + ink + '" stroke-width="2"/><path d="M220 120l30 18-16 24-28-14z" fill="#b9b0a0" stroke="' + ink + '" stroke-width="2"/></g>' +
    '<path d="M290 110h56M290 126h44M290 142h60" stroke="' + ink + '" stroke-width="3" stroke-dasharray="6 4"/><path d="M286 104l68 52" stroke="#b3342a" stroke-width="4" data-delay="900" data-rise="4" data-ms="700"/>';
  return s + kCap(["Regent for a young king", "A woman becomes pharaoh", "A trading voyage to Punt", "Statues smashed, memory kept"][k - 1]);
}

function hatSteps() {
  return [
    { cap: "Hatshepsut was the daughter of one king and the wife of another. When her nephew Thutmose III was a child, she ruled for him as regent.", svg: hatSVG(1) },
    { cap: "Within a few years she took the title of king. She was shown in statues in royal dress, sometimes with a false beard, as pharaohs had always been.", svg: hatSVG(2) },
    { cap: "Her reign was peaceful. Her proudest project was a trading expedition to Punt, along the southern Red Sea.", svg: hatSVG(3) },
    { cap: "About twenty years after she died, her statues were smashed and her name was cut out of monuments. Nobody is sure why. Her memory still lasted.", svg: hatSVG(4) }
  ];
}

function ramSVG(k) {
  const ink = "#1d2b3a";
  let s = powBase(k === 1 ? "Abu Simbel: statues of Ramesses II" : "A peace treaty with the Hittites") + '<rect x="0" y="172" width="400" height="38" fill="#e3c98c"/>';
  if (k === 1) {
    s += '<path d="M30 172V70L60 50H340L370 70V172Z" fill="#d9b886" stroke="' + ink + '" stroke-width="2.4"/>';
    for (let i = 0; i < 4; i++) s += '<g data-seq="' + i + '/4" data-rise="8" data-ms="600"><rect x="' + (60 + i * 72) + '" y="86" width="44" height="86" rx="6" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/><circle cx="' + (82 + i * 72) + '" cy="76" r="14" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/><path d="M' + (72 + i * 72) + " 62h20v-8h-20z" + '" fill="#f0b429" stroke="' + ink + '" stroke-width="1.4"/></g>';
    s += '<path d="M178 172V128Q178 116 190 116H210Q222 116 222 128V172Z" fill="#3b2418"/>';
  } else {
    s += kFigure(130, 192, 1, { robe: "#f2ead6", trim: "#c8432f", pose: "hold" }) + kFigure(270, 192, 1, { dir: -1, robe: "#e9d6a0", trim: "#2f7a9a", pose: "hold" }) +
      '<g data-rise="10" data-ms="700" data-delay="800"><rect x="170" y="110" width="60" height="38" rx="4" fill="#f6f0dc" stroke="' + ink + '" stroke-width="2"/><path d="M180 124h40M180 134h30" stroke="' + ink + '" stroke-width="2.4" stroke-dasharray="5 3"/></g>';
  }
  return s + kCap(k === 1 ? "Abu Simbel: statues of Ramesses II" : "A peace treaty with the Hittites");
}

function ramSteps() {
  return [
    { cap: "Ramesses II ruled for 66 years. He built more monuments and statues than any other pharaoh, including the temple at Abu Simbel.", svg: ramSVG(1) },
    { cap: "He fought the Hittites at Kadesh and later made peace. Some historians call the treaty the first known peace treaty. Ramesses told the battle as a great victory, but it was more of a draw.", svg: ramSVG(2) }
  ];
}

function kingdomsSVG() {
  const ink = "#1d2b3a";
  const rows = [["Old Kingdom", "about 2686 to 2181 BC", "pyramid age", "#d9b886", 30, 170], ["Middle Kingdom", "about 2000 to 1700 BC", "reunited Egypt", "#e0a23a", 130, 130], ["New Kingdom", "about 1550 to 1070 BC", "Hatshepsut and Ramesses II", "#c9784a", 230, 140]];
  let s = powBase("Three golden ages");
  rows.forEach(function (r, i) {
    const y = 56 + i * 44;
    s += '<rect x="' + r[4] + '" y="' + y + '" width="' + r[5] + '" height="32" rx="5" fill="' + r[3] + '" stroke="' + ink + '" stroke-width="2" data-grow="0.02" data-bx="' + r[4] + '" data-by="' + (y + 16) + '" data-delay="' + (i * 900) + '" data-ms="1200"/>' +
      '<text class="svgt" x="' + (r[4] + 6) + '" y="' + (y + 14) + '" style="font-size:12px">' + r[0] + '</text><text class="svgt" x="' + (r[4] + 6) + '" y="' + (y + 28) + '" style="font-size:11px">' + r[1] + "</text>";
  });
  s += '<text class="svgt" x="200" y="198" text-anchor="middle" style="font-size:12px">Sources give slightly different dates, so these are rounded</text>';
  return s + kCap("Old, Middle and New Kingdoms");
}

// ---- Level 11 pictures ----
function elseSVG() {
  const ink = "#1d2b3a";
  const X = function (yr) { return Math.round(30 + (2600 - yr) * 0.219); };
  let s = powBase("What else was happening?", "#f4f8ef", "#e8efde").replace("</svg>", "");
  [2500, 2000, 1500, 1000].forEach(function (yr) {
    s += '<path d="M' + X(yr) + ' 48V196" stroke="#1d2b3a" stroke-width="1" opacity=".18" stroke-dasharray="3 4"/><text class="svgt" x="' + Math.min(X(yr), 372) + '" y="46" text-anchor="middle" style="font-size:11px">' + yr + " BC</text>";
  });
  const rows = [
    { y: 70, x: X(2560), c: "#17856b", t: "Great Pyramid, Egypt", side: 1 },
    { y: 70, x: X(1258), c: "#17856b", t: "Ramesses II", side: -1 },
    { y: 100, x: X(2500), c: "#8a4a9e", t: "Stonehenge raised, Britain", side: 1 },
    { y: 128, x: X(2500), x2: X(1500), c: "#2f5fd0", t: "Indus Valley cities", side: 0 },
    { y: 156, x: X(2100), c: "#c8761f", t: "Ziggurat of Ur, Sumer", side: 1 },
    { y: 184, x: X(1200), c: "#8a4a9e", t: "Anyang, Shang China", side: -1 }
  ];
  rows.forEach(function (r, i) {
    s += '<g data-seq="' + i + "/" + rows.length + '" data-rise="12" data-ms="800">';
    if (r.x2) s += '<rect x="' + r.x + '" y="' + (r.y - 9) + '" width="' + (r.x2 - r.x) + '" height="18" rx="9" fill="' + r.c + '" stroke="' + ink + '" stroke-width="1.8"/><text class="svgt" x="' + Math.round((r.x + r.x2) / 2) + '" y="' + (r.y + 5) + '" text-anchor="middle" style="font-size:12px;fill:#fbfbf4">' + r.t + "</text>";
    else s += '<circle cx="' + r.x + '" cy="' + r.y + '" r="7" fill="' + r.c + '" stroke="' + ink + '" stroke-width="1.8"/><text class="svgt" x="' + (r.x + r.side * 12) + '" y="' + (r.y + 5) + '" text-anchor="' + (r.side > 0 ? "start" : "end") + '" style="font-size:12px">' + r.t + "</text>";
    s += "</g>";
  });
  return s + kCap("Egypt and the wider world");
}

function valleySVG(k) {
  const ink = "#1d2b3a";
  let s = kScene(["The Valley of the Kings", "Hidden under the rubble", "Down the steps to a sealed door", "Gold in the candlelight"][k - 1], "#f6dfa6", "#f1d08a") + kSun(350, 46, 13) + kHills(120, 8, 4, "#d9b886", "#1d2b3a") + '<rect x="0" y="150" width="400" height="60" fill="#e3c98c"/>';
  if (k === 1) {
    [70, 130, 215, 300].forEach(function (x, i) { s += '<g data-seq="' + i + '/4" data-rise="6" data-ms="500"><rect x="' + x + '" y="136" width="26" height="22" rx="3" fill="#3b2418" stroke="' + ink + '" stroke-width="1.6"/><path d="M' + (x - 6) + " 158H" + (x + 32) + '" stroke="' + ink + '" stroke-width="2"/></g>'; });
    s += '<g data-at="Tutankhamun" data-rise="8"><rect x="165" y="170" width="30" height="16" rx="3" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/></g>';
  }
  if (k === 2) {
    s += '<path d="M60 150Q120 120 200 130T340 150Z" fill="#cdb072" stroke="' + ink + '" stroke-width="2"/>' + '<g data-delay="1200" data-rise="6" data-ms="800"><path d="M168 190h18v-8h18v-8h18v-8h18" fill="none" stroke="' + ink + '" stroke-width="3"/></g>';
  }
  if (k === 3) {
    s += '<path d="M120 186h36v-14h36v-14h36v-14h36" fill="#c9a46b" stroke="' + ink + '" stroke-width="2.4"/>' + '<rect x="258" y="116" width="44" height="52" rx="4" fill="#efe0b0" stroke="' + ink + '" stroke-width="2.4"/><circle cx="280" cy="142" r="8" fill="#b3342a" stroke="' + ink + '" stroke-width="1.6" data-delay="800" data-rise="4" data-ms="500"/>' + kFigure(88, 192, 0.8, { robe: "#f2ead6", trim: "#2f7a9a", pose: "hold" });
  }
  if (k === 4) {
    s = kScene("Gold in the candlelight", "#2b2a3f", "#3d3a58") + '<rect x="0" y="160" width="400" height="50" fill="#2b2a3f"/>';
    s += kFlame(70, 130, 1.1) + '<path d="M190 164V100Q190 70 220 70T250 100V164Z" fill="#e8c26a" stroke="' + ink + '" stroke-width="2.4" data-rise="8" data-ms="900" data-delay="500"/>' +
      '<circle cx="220" cy="94" r="14" fill="#f2d98a" stroke="' + ink + '" stroke-width="2"/><path d="M206 92h28M208 98h24" stroke="#2f5fd0" stroke-width="3"/><rect x="290" y="130" width="60" height="34" rx="5" fill="#c9a24a" stroke="' + ink + '" stroke-width="2" data-rise="6" data-ms="700" data-delay="900"/><rect x="100" y="140" width="50" height="24" rx="4" fill="#c9a24a" stroke="' + ink + '" stroke-width="2" data-rise="6" data-ms="700" data-delay="1200"/>';
  }
  return s + kCap(["The Valley of the Kings", "Hidden under the rubble", "Down the steps to a sealed door", "Gold in the candlelight"][k - 1]);
}

function tutSteps() {
  return [
    { cap: "The Valley of the Kings is where pharaohs of the New Kingdom were buried. Most of its tombs were looted long ago.", svg: valleySVG(1) },
    { cap: "On 4 November 1922 workers led by Howard Carter found a step cut into the valley floor. It had been hidden by rubble.", svg: valleySVG(2) },
    { cap: "More steps led down to a sealed door. The plaster was stamped with Tutankhamun's seal.", svg: valleySVG(3) },
    { cap: "On 26 November 1922 Carter held a candle up to a hole in the door. The light glinted on gold.", svg: valleySVG(4) }
  ];
}

function boyKingSVG() {
  const ink = "#1d2b3a";
  let s = powBase("A boy king");
  s += '<path d="M40 130H360" stroke="' + ink + '" stroke-width="3"/>';
  [["About 9", "became king", 70], ["About 19", "died", 330]].forEach(function (p, i) {
    s += '<g data-seq="' + i + '/2" data-rise="8" data-ms="700"><circle cx="' + p[2] + '" cy="130" r="9" fill="#f0b429" stroke="' + ink + '" stroke-width="2"/><text class="svgt" x="' + p[2] + '" y="106" text-anchor="middle" style="font-size:18px">' + p[0] + '</text><text class="svgt" x="' + p[2] + '" y="158" text-anchor="middle" style="font-size:13px">' + p[1] + "</text></g>";
  });
  s += '<text class="svgt" x="200" y="116" text-anchor="middle" style="font-size:13px">About 9 years as king</text>';
  return s + kCap("Tutankhamun, about 3,300 years ago");
}

// ---- Level 12 pictures ----
function hieroSVG() {
  const ink = "#1d2b3a";
  let s = powBase("Pictures and sounds");
  s += '<rect x="30" y="56" width="340" height="110" rx="8" fill="#efe0b0" stroke="' + ink + '" stroke-width="2.4"/>';
  const g = [
    '<ellipse cx="0" cy="0" rx="14" ry="9" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><circle cx="2" cy="0" r="4" fill="' + ink + '"/><path d="M-14 4q14 18 28 0" fill="none" stroke="' + ink + '" stroke-width="2"/>',
    '<path d="M-14 -6q7 -8 14 0t14 0M-14 4q7 -8 14 0t14 0" fill="none" stroke="#2f7a9a" stroke-width="3"/>',
    '<path d="M0 14V-14M0 -14q-10 -6 -12 6M0 -14q10 -6 12 6" fill="none" stroke="#4f9a3a" stroke-width="3"/>',
    '<path d="M-14 8q0 -20 14 -20t14 20z" fill="#c9a46b" stroke="' + ink + '" stroke-width="2"/>',
    '<path d="M-14 6q6 -22 14 -14l8 -4-4 10q10 2 6 12z" fill="#4a3a5a" stroke="' + ink + '" stroke-width="2"/>'
  ];
  g.forEach(function (p, i) { s += '<g transform="translate(' + (80 + i * 60) + ',100)" data-seq="' + i + '/5" data-rise="8" data-ms="600">' + p + "</g>"; });
  s += '<path d="M60 134H340" stroke="' + ink + '" stroke-width="2" stroke-dasharray="3 5"/><text class="svgt" x="200" y="154" text-anchor="middle" style="font-size:13px">Some signs show things. Some show sounds.</text>';
  return s + kCap("Hieroglyphs: sacred writing");
}

function rosettaSVG(k) {
  const ink = "#1d2b3a";
  const bands = [["Hieroglyphs", "#e0a23a"], ["Demotic", "#c98a55"], ["Greek", "#8fb4c8"]];
  let s = powBase(["One message, three scripts", "Found in 1799", "Champollion cracks the code"][k - 1]);
  s += '<path d="M120 190V70Q120 40 150 40H250Q280 40 280 70V190Z" fill="#b9b0a0" stroke="' + ink + '" stroke-width="2.4"/>';
  bands.forEach(function (b, i) {
    s += '<rect x="132" y="' + (62 + i * 38) + '" width="136" height="30" rx="3" fill="' + b[1] + '" stroke="' + ink + '" stroke-width="1.6"' + (k === 1 ? ' data-seq="' + i + '/3" data-rise="8" data-ms="700"' : "") + '/><text class="svgt" x="200" y="' + (82 + i * 38) + '" text-anchor="middle" style="font-size:13px">' + b[0] + "</text>";
  });
  if (k === 2) s += '<text class="svgt" x="330" y="120" text-anchor="middle" style="font-size:22px">1799</text>';
  if (k === 3) s += '<text class="svgt" x="330" y="120" text-anchor="middle" style="font-size:22px">1822</text><path d="M268 90Q300 90 300 120" stroke="#b3342a" stroke-width="3" fill="none"/>';
  return s + kCap(["One message, three scripts", "Found in 1799", "Champollion cracks the code"][k - 1]);
}

function rosettaSteps() {
  return [
    { cap: "The Rosetta Stone was carved in 196 BC. It shows the same message in three scripts: hieroglyphs, Demotic and ancient Greek.", svg: rosettaSVG(1) },
    { cap: "A French army officer's men found it in 1799. Scholars could read Greek, so they could compare.", svg: rosettaSVG(2) },
    { cap: "In 1822 the French scholar Jean-François Champollion showed that hieroglyphs were partly picture signs and partly sound signs. After this, Egyptian writing could be read again.", svg: rosettaSVG(3) }
  ];
}

function calendarSVG() {
  const ink = "#1d2b3a";
  let s = powBase("A year of 365 days");
  const cols = ["#6ab7e0", "#8fcf8f", "#e8c26a"];
  for (let i = 0; i < 12; i++) s += '<rect x="' + (30 + (i % 6) * 58) + '" y="' + (50 + Math.floor(i / 6) * 50) + '" width="52" height="42" rx="5" fill="' + cols[Math.floor(i / 4)] + '" stroke="' + ink + '" stroke-width="1.8" data-seq="' + i + '/12" data-rise="6" data-ms="450"/><text class="svgt" x="' + (56 + (i % 6) * 58) + '" y="' + (76 + Math.floor(i / 6) * 50) + '" text-anchor="middle" style="font-size:12px">30 days</text>';
  for (let i = 0; i < 5; i++) s += '<circle cx="' + (140 + i * 28) + '" cy="168" r="9" fill="#f0b429" stroke="' + ink + '" stroke-width="1.6" data-at="five" data-rise="6"/>';
  s += '<text class="svgt" x="60" y="172" style="font-size:12px">+ 5 days</text>';
  return s + kCap("12 months of 30 days, plus 5");
}

function medSVG() {
  const ink = "#1d2b3a";
  let s = powBase("An early medical book");
  s += '<rect x="50" y="52" width="300" height="112" rx="6" fill="#efe0b0" stroke="' + ink + '" stroke-width="2.4"/>';
  ["Look at the injury.", "Say what it is.", "Say what to do.", "Honey on the wound."].forEach(function (t, i) {
    s += '<g data-seq="' + i + '/4" data-rise="4" data-ms="600"><circle cx="76" cy="' + (78 + i * 24) + '" r="6" fill="#b3342a"/><text class="svgt" x="92" y="' + (83 + i * 24) + '" style="font-size:14px">' + t + "</text></g>";
  });
  return s + kCap("The Edwin Smith Papyrus");
}

(function () {
  const EG = TOPICS.filter(function (t) { return t.id === "his-egypt"; })[0];
  EG.sources.push(
    { id: "UNESCO-138", text: "UNESCO World Heritage Centre, Moenjodaro: the Indus civilisation flourished between 2,500 and 1,500 BC in the Indus valley (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/138" },
    { id: "MET-UR", text: "Metropolitan Museum of Art, Ur: the Ziggurat: around 2100 BC Ur-Nammu of Ur built many temples including ziggurats (checked 21 Dec 2026).", url: "https://www.metmuseum.org/essays/ur-the-ziggurat" },
    { id: "HIST-SHANG", text: "History.com, Everyday objects of the Shang dynasty: Anyang was the Shang capital and the Shang civilisation was some 3,200 years old at its peak (checked 21 Dec 2026).", url: "https://www.history.com/articles/everyday-objects-shang-dynasty" },
    { id: "SMART-SOC", text: "Smarthistory, Egyptian Social Organization, from the Pharaoh to the farmer: Egyptian society was a strict hierarchy; below the king were officials such as the vizier, overseers, scribes and regional governors, then priests, the military, and the general population of artists, tradespeople, craftspeople, farm workers, labourers and slaves (checked 22 Dec 2026).", url: "https://smarthistory.org/?p=62953" },
    { id: "WHE-SOCIAL", text: "World History Encyclopedia, Social Structure in Ancient Egypt: the king stood at the top, then the vizier, court, priests and scribes, governors and generals; the vizier oversaw taxes and public works; the hierarchy was thought to reflect ma'at, and there is no evidence that the pyramids were built by slave labour (checked 22 Dec 2026).", url: "https://www.worldhistory.org/article/1123/social-structure-in-ancient-egypt/" },
    { id: "ROM-SOCIAL", text: "Royal Ontario Museum, Social Structure: historians use a pyramid as a model of Egyptian society, with the king at the top, nobles and scribes below, and peasants at the bottom; cemeteries at Giza show that craftsmen and construction workers could live remarkably well; knowledge comes from tomb paintings, archaeology and texts (checked 22 Dec 2026).", url: "https://rom.on.ca/fr/node/9001" },
    { id: "BRISTOL-ROLES", text: "Bristol Museums, Pharaoh and priest: the pharaoh was the absolute ruler, whose power was believed to come from the gods, with a duty to build temples and make offerings; the high priest carried out these duties; the vizier led the officials and scribes (checked 22 Dec 2026).", url: "https://museums.bristol.gov.uk/narratives.php?irn=4118" },
    { id: "MET-HAT", text: "The Met, Hatshepsut: From Queen to Pharaoh: Hatshepsut ruled first as regent for, then as co-ruler with, her nephew Thutmose III; her reign was relatively peaceful; for reasons still unclear, twenty years after she died her statues were smashed and her name erased (checked 22 Dec 2026).", url: "https://metmuseum.org/exhibitions/listings/2006/hatshepsut" },
    { id: "NG-HAT", text: "National Geographic, Hatshepsut: she declared herself pharaoh, was portrayed with a male body and false beard, and sent a trading expedition to Punt on the southern Red Sea; her 21-year reign, 15 as principal monarch, was a time of peace and prosperity (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/culture/people/reference/hatshepsut/" },
    { id: "NG-RAMSES", text: "National Geographic, Who was Ramses II?: Ramses II built more monuments and statues than any other pharaoh, including Abu Simbel, and ruled for 66 years (about 1303 to 1213 BC) (checked 22 Dec 2026).", url: "https://www.nationalgeographic.com/culture/article/ramses-ii" },
    { id: "WHE-RAMSES", text: "World History Encyclopedia, Ramesses II: he claimed a decisive victory over the Hittites at the Battle of Kadesh, but it was more of a draw, and it led to the first known peace treaty in 1258 BC (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Ramesses_II/" },
    { id: "BM-KINGDOMS", text: "British Museum, Timeline of ancient Egypt: the Old Kingdom was about 2686 to 2181 BC, with the Great Pyramid built about 2600 to 2500 BC; the Middle Kingdom began about 2055 BC (checked 22 Dec 2026).", url: "https://www.britishmuseum.org/learn/schools/ages-7-11/ancient-egypt/timeline-ancient-egypt" },
    { id: "SMART-PERIODS", text: "Smarthistory, Ancient Egypt periods: Old Kingdom about 2686 to 2150 BC, Middle Kingdom about 2030 to 1640 BC, New Kingdom about 1550 to 1070 BC; dates differ a little between sources (checked 22 Dec 2026).", url: "https://smarthistory.org/?p=62333" },
    { id: "NGK-TUT", text: "National Geographic Kids, The discovery of King Tut's tomb: Howard Carter peered in with a candle on 26 November 1922 and saw glinting gold; Tut died around age 19 and was buried in an unusually small tomb in the Valley of the Kings, where pharaohs were buried for about 500 years (checked 22 Dec 2026).", url: "https://kids.nationalgeographic.com/history/article/the-discovery-of-king-tuts-tomb" },
    { id: "EES-TUT", text: "Egypt Exploration Society, Unearthing Tutankhamun: on 4 November 1922 Egyptian excavators found the top of a staircase; clearing the debris revealed a sealed doorway stamped with the seals of Tutankhamun and the royal necropolis (checked 22 Dec 2026).", url: "https://www.ees.ac.uk/resource/unearthing-tutankhamun.html" },
    { id: "WEEK-TUT", text: "The Week, The opening of Tutankhamun's tomb 100 years on: Tutankhamun ruled for around nine years until he died aged 18 or 19; most tombs in the Valley of the Kings were looted, starting in the 12th and 11th centuries BC (checked 22 Dec 2026).", url: "https://theweek.com/uk/news/history/958484/how-tutankhamun-tomb-was-discovered" },
    { id: "MQ-TUT", text: "Macquarie University, Why Tutankhamun's tomb remains one of the greatest discoveries: the tomb stayed hidden for about 3,300 years; it took ten years to excavate, and the original field records are held at the Griffith Institute at Oxford (checked 22 Dec 2026).", url: "https://lighthouse.mq.edu.au/article/november-2022/Why-Tutankhamuns-tomb-remains-one-of-the-greatest-archaeological-discoveries-ever-made" },
    { id: "WHE-ROSETTA", text: "World History Encyclopedia, Rosetta Stone: the stone, made in 196 BC, shows the same decree in hieroglyphic, Demotic and Greek; it was rediscovered in 1799; Champollion announced his decipherment in 1822; it is on display in the British Museum (checked 22 Dec 2026).", url: "https://www.worldhistory.org/Rosetta_Stone/" },
    { id: "HIST-ROSETTA", text: "History.com, What is the Rosetta Stone?: hieroglyphs were used mainly by priests and Demotic for everyday purposes; Champollion showed between 1822 and 1824 that hieroglyphs combined sound signs and picture signs (checked 22 Dec 2026).", url: "https://www.history.com/articles/what-is-the-rosetta-stone" },
    { id: "UCL-CALENDAR", text: "UCL Digital Egypt, Festivals in the ancient Egyptian calendar: five days were added to the 12 months of 30 days to make 365; the year was slightly shorter than the solar year of about 365 and a quarter days (checked 22 Dec 2026).", url: "https://www.ucl.ac.uk/museums-static/digitalegypt//ideology/festivaldates.html" },
    { id: "RES-MEDICA", text: "Res Medica (University of Edinburgh), Slash wounds and the Edwin Smith Papyrus: the Edwin Smith Papyrus is the oldest known surgical treatise, and its cases show practical techniques for treating injuries (checked 22 Dec 2026).", url: "https://journals.ed.ac.uk/resmedica/article/download/1494/3685/9610" },
    { id: "MJA-SURGERY", text: "Medical Journal of Australia, Ancient Egyptian surgery: the Edwin Smith papyrus records many cases of injury; fresh meat was first applied to wounds, then honey on later days (checked 22 Dec 2026).", url: "https://www.mja.com.au/journal/2014/200/1/ancient-egyptian-surgery" }
  );

  EG.levels.push({
    n: 10,
    think: "compare",
    skill: "power-and-roles",
    lesson: [
      {
        say: "Who was in charge in Egypt? Historians often show society as a pyramid. The pharaoh is at the top. Below come the vizier and officials, then priests and scribes, then craftspeople and soldiers, then farmers. Servants and slaves are at the bottom. It is a model. Real life was more mixed.",
        svg: socPyramidSVG(),
        predict: {
          q: "Who stood at the top of Egyptian society?",
          options: ["The pharaoh", "The farmers", "The scribes"],
          correct: 0,
          why: "The pharaoh, or king, stood at the top. Officials, priests and scribes came below."
        },
        fact: "Historians use a pyramid as a model of Egyptian society: king at the top, then officials, priests, scribes, workers and farmers.",
        words: [["pharaoh", "the king of ancient Egypt"], ["hierarchy", "a ranking from most powerful to least powerful"], ["vizier", "the king's chief minister"]],
        spots: [SF(0.5, 0.2, "Pharaoh", "The pharaoh was the absolute ruler, whose power was believed to come from the gods."), SF(0.5, 0.45, "Priests and scribes", "Priests served the gods. Scribes kept records."), SF(0.5, 0.85, "Servants and slaves", "Servants and slaves were at the bottom of the model.")]
      },
      {
        say: "The pharaoh could not do everything alone. The vizier led the officials and made sure taxes were collected. Scribes wrote the records. Priests looked after the temples. Craftspeople made things. Farmers grew the food.",
        svg: rolesSVG(),
        fact: "The vizier led the officials and oversaw taxes. Scribes kept records, priests served the gods, and farmers grew the food everyone ate.",
        words: [["scribe", "a person who could read and write and kept records"], ["priest", "a person who served the gods in a temple"], ["tax", "goods or money people give to the ruler"]],
        spots: [SF(0.1, 0.55, "Vizier", "The vizier ran the officials and made sure taxes were collected."), SF(0.5, 0.55, "Priest", "Priests carried out the pharaoh's duties to the gods in the temples."), SF(0.9, 0.55, "Farmer", "Farmers grew the food that fed the whole kingdom.")]
      },
      {
        say: "Now meet two famous rulers. First, Hatshepsut. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: hatSteps() }); },
        fact: "Hatshepsut ruled first as regent, then as king. Her reign was peaceful. Her statues were smashed about twenty years after she died.",
        words: [["regent", "someone who rules for a child until they are old enough"], ["expedition", "a long journey with a purpose"]]
      },
      {
        say: "Next, Ramesses II. He ruled for 66 years. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: ramSteps() }); },
        predict: undefined,
        fact: "Ramesses II ruled for 66 years and built more monuments than any other pharaoh. The Kadesh battle was more of a draw than the victory he claimed.",
        words: [["treaty", "a written agreement between rulers"], ["propaganda", "pictures and words used to make a ruler look great"]]
      },
      {
        say: "When did all this happen? Historians group Egyptian history into three golden ages. The Old Kingdom is the pyramid age. The Middle Kingdom came after. The New Kingdom is the time of Hatshepsut and Ramesses II. Sources give slightly different dates, so these are rounded.",
        svg: kingdomsSVG(),
        predict: {
          q: "Which kingdom was the age of Hatshepsut and Ramesses II?",
          options: ["The New Kingdom", "The Old Kingdom", "The Middle Kingdom"],
          correct: 0,
          why: "Both ruled in the New Kingdom, about 1550 to 1070 BC. The Old Kingdom was the pyramid age."
        },
        fact: "Old Kingdom: about 2686 to 2181 BC. Middle Kingdom: about 2000 to 1700 BC. New Kingdom: about 1550 to 1070 BC. Dates are rounded.",
        words: [["kingdom", "a long period of Egyptian history ruled from one centre"]]
      },
      {
        say: "What else was happening in the world? Around the time of the Great Pyramid, people raised the stones of Stonehenge in Britain, and the Indus Valley cities were thriving. About 2100 BC the Ziggurat of Ur was built in Sumer. About 1200 BC the Shang kings ruled from Anyang in China. Dates are rounded.",
        svg: elseSVG(),
        predict: {
          q: "Which of these happened at about the same time as the Great Pyramid?",
          options: ["Stonehenge being raised in Britain", "The Shang capital at Anyang", "The Rosetta Stone being carved"],
          correct: 0,
          why: "Stonehenge's stones were raised about 2500 BC, close to the Great Pyramid. Anyang came about 1,300 years later, and the Rosetta Stone was carved in 196 BC."
        },
        fact: "Great Pyramid about 2560 BC. Stonehenge about 2500 BC. Ziggurat of Ur about 2100 BC. Anyang about 1200 BC. Dates are rounded.",
        words: [["thriving", "growing and doing well"]]
      },
      {
        say: "So remember how Egypt was ruled. The pharaoh led. Officials, scribes and priests helped. Farmers and workers fed and built the kingdom.",
        svg: chainSVG(["Pharaoh at the top", "Vizier and officials help", "Scribes and priests serve", "Workers and farmers feed Egypt"])
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Who did what?",
        hint: "Think about the pharaoh, the vizier, scribes and priests.",
        cases: [
          {
            story: "Match the person to the job.",
            slots: [
              { lead: "The ruler of Egypt was the...", a: "pharaoh", w: [{ t: "scribe", tag: "role-swap" }, { t: "farmer", tag: "role-swap" }], hint: "The king." },
              { lead: "The chief minister was the...", a: "vizier", w: [{ t: "priest", tag: "role-swap" }, { t: "craftworker", tag: "role-swap" }], hint: "He led the officials." },
              { lead: "Records were kept by...", a: "scribes", w: [{ t: "farmers", tag: "role-swap" }, { t: "soldiers", tag: "role-swap" }], hint: "They could read and write." },
              { lead: "Temples were looked after by...", a: "priests", w: [{ t: "viziers", tag: "role-swap" }, { t: "boatmen", tag: "role-swap" }], hint: "They served the gods." }
            ]
          },
          {
            story: "Check the famous rulers.",
            slots: [
              { lead: "Hatshepsut first ruled as...", a: "regent for Thutmose III", w: [{ t: "a Roman emperor", tag: "civ-mix" }, { t: "a vizier", tag: "role-swap" }], hint: "She ruled for a child king." },
              { lead: "Hatshepsut's proudest project was a trip to...", a: "Punt", w: [{ t: "Rome", tag: "place-swap" }, { t: "Britain", tag: "place-swap" }], hint: "A land on the Red Sea." },
              { lead: "Ramesses II ruled for...", a: "66 years", w: [{ t: "6 years", tag: "number-swap" }, { t: "600 years", tag: "number-swap" }], hint: "A very long reign." },
              { lead: "The battle at Kadesh was more of a...", a: "draw", w: [{ t: "total defeat", tag: "false-certainty" }, { t: "clear win", tag: "false-certainty" }], hint: "Ramesses said he won." }
            ]
          }
        ]
      }
    },
    quiz: [
      { q: "Which job did the vizier have in the Egyptian government?", a: "Led the officials and oversaw taxes", w: [{ t: "Painted the tombs", tag: "role-swap" }, { t: "Sailed the royal boat", tag: "role-swap" }], why: "The vizier led the officials and made sure taxes were collected.", src: "WHE-SOCIAL" },
      { q: "Why is the pyramid a good model of Egyptian society?", a: "The king is at the top and the many workers are at the bottom", w: [{ t: "Everyone was equal", tag: "reverse" }, { t: "Farmers ruled the kingdom", tag: "reverse" }], why: "The pyramid shows the king at the top and the many farmers and workers at the base. It is a model, not an exact picture.", src: "ROM-SOCIAL" },
      { q: "What happened to Hatshepsut's statues about twenty years after she died?", a: "Many were smashed and her name was erased", w: [{ t: "They were covered in gold", tag: "reverse" }, { t: "They were sent to Rome", tag: "civ-mix" }], why: "For reasons still unclear, her statues were smashed and her name erased. Her memory lasted anyway.", src: "MET-HAT" },
      { q: "About how long did Ramesses II rule?", a: "66 years", w: [{ t: "6 years", tag: "number-swap" }, { t: "16 years", tag: "number-swap" }], why: "Ramesses II ruled for 66 years.", src: "NG-RAMSES" },
      { q: "Who ruled Egypt in the pyramid age?", a: "The Old Kingdom pharaohs", w: [{ t: "The Roman emperors", tag: "civ-mix" }, { t: "The New Kingdom pharaohs", tag: "kingdom-swap" }], why: "The Great Pyramid was built in the Old Kingdom, about 4,500 years ago.", src: "BM-KINGDOMS", spiral: true }
    ]
  });

  EG.levels.push({
    n: 11,
    think: "investigate",
    skill: "excavation-evidence",
    lesson: [
      {
        say: "Across the Nile from the old capital of Thebes lies a dry valley with hills on every side. New Kingdom pharaohs were buried here, in tombs cut into the rock. It is called the Valley of the Kings. Most of these tombs were robbed in ancient times.",
        svg: valleySVG(1),
        fact: "Pharaohs of the New Kingdom were buried in the Valley of the Kings for about 500 years. Most tombs were looted long ago.",
        words: [["tomb", "a place where a dead person is buried"], ["looted", "robbed of valuable things"]],
        spots: [SF(0.2, 0.7, "Tomb entrances", "Tombs were cut into the rock. Most were looted in ancient times."), SF(0.5, 0.88, "Tutankhamun's tomb", "A small tomb, dug into the valley floor.")]
      },
      {
        say: "Tutankhamun became king when he was about nine. He ruled for around nine years. He died aged about nineteen, about 3,300 years ago. He had little time to become a famous ruler.",
        svg: boyKingSVG(),
        predict: {
          q: "About how old was Tutankhamun when he died?",
          options: ["About 19", "About 90", "About 9"],
          correct: 0,
          why: "Tutankhamun became king at about nine and died at about nineteen."
        },
        fact: "Tutankhamun became king as a child and died aged about 19, around 3,300 years ago.",
        words: [["boy king", "the nickname for Tutankhamun, who became king as a child"]]
      },
      {
        say: "How was his tomb found? Watch the story. Press Next step, or press Play all.",
        draw: function (el) { return drawSteps(el, { steps: tutSteps() }); },
        fact: "On 4 November 1922 workers found a step. On 26 November Howard Carter looked through a hole in the door and saw gold.",
        words: [["archaeologist", "a scientist who studies the past by digging up what people left"], ["seal", "a stamp pressed into clay or plaster to show something is closed"]]
      },
      {
        say: "Why did his tomb survive? It was unusually small, and rubble covered the entrance. Most other tombs were looted. That is why so much was found inside, such as gold objects and furniture.",
        svg: valleySVG(4),
        predict: {
          q: "Why was Tutankhamun's tomb so valuable to historians?",
          options: ["It was still full of objects and had stayed hidden", "It was the biggest tomb", "It held a map of Egypt"],
          correct: 0,
          why: "Most tombs were looted. This one stayed hidden, so many objects were still inside."
        },
        fact: "Tutankhamun's tomb was unusually small and stayed hidden for about 3,300 years, so many objects survived.",
        words: [["intact", "whole and not damaged or robbed"]]
      },
      {
        say: "Archaeologists work slowly and carefully. The team spent ten years excavating the tomb. They recorded each object where it was found. These records are still kept at the Griffith Institute in Oxford. Careful records let other people check the evidence.",
        svg: valleySVG(3),
        fact: "The tomb took ten years to excavate. The original field records are kept at the Griffith Institute at Oxford.",
        words: [["excavate", "to dig carefully to uncover the past"], ["record", "a written note or drawing of what was found"]]
      },
      {
        say: "Remember the order. A step in the sand. A sealed door. A candle in the dark. Gold. Then years of careful recording.",
        svg: chainSVG(["A step is found", "A sealed door is opened", "Gold glints in the candlelight", "Ten years of careful recording"])
      }
    ],
    do: {
      engine: "explain",
      cfg: {
        title: "Tomb detectives",
        hint: "Think about the Valley of the Kings and Howard Carter.",
        cases: [
          {
            story: "Tutankhamun's tomb is found.",
            slots: [
              { lead: "The tomb was in the Valley of the...", a: "Kings", w: [{ t: "Queens", tag: "name-swap" }, { t: "Giants", tag: "silly-guess" }], hint: "Where New Kingdom pharaohs were buried." },
              { lead: "The tomb was found in...", a: "1922", w: [{ t: "1522", tag: "number-swap" }, { t: "1822", tag: "number-swap" }], hint: "About 100 years ago." },
              { lead: "The archaeologist who led the team was...", a: "Howard Carter", w: [{ t: "Jean-François Champollion", tag: "name-swap" }, { t: "Hatshepsut", tag: "name-swap" }], hint: "He looked in with a candle." },
              { lead: "The door was stamped with a...", a: "seal", w: [{ t: "price tag", tag: "modern-source" }, { t: "painted door sign", tag: "silly-guess" }], hint: "A stamp in plaster." }
            ]
          },
          {
            story: "Why does the tomb matter?",
            slots: [
              { lead: "Most other tombs had been...", a: "looted", w: [{ t: "filled with water", tag: "silly-guess" }, { t: "turned into houses", tag: "silly-guess" }], hint: "Robbers in ancient times." },
              { lead: "Tutankhamun died aged about...", a: "19", w: [{ t: "90", tag: "number-swap" }, { t: "9", tag: "number-swap" }], hint: "A young pharaoh." },
              { lead: "Excavating the tomb took...", a: "ten years", w: [{ t: "ten minutes", tag: "number-swap" }, { t: "one day", tag: "number-swap" }], hint: "Careful work." },
              { lead: "The records are kept at the...", a: "Griffith Institute", w: [{ t: "Tower of London", tag: "place-swap" }, { t: "Louvre", tag: "place-swap" }], hint: "In Oxford." }
            ]
          }
        ]
      }
    },
    quiz: [
      { q: "Where was Tutankhamun buried?", a: "In the Valley of the Kings", w: [{ t: "Inside the Great Pyramid", tag: "place-swap" }, { t: "At Giza beside Khufu", tag: "place-swap" }], why: "Tutankhamun was buried in a small tomb in the Valley of the Kings.", src: "NGK-TUT" },
      { q: "When did workers find the first step of his tomb?", a: "On 4 November 1922", w: [{ t: "On 4 November 1822", tag: "number-swap" }, { t: "On 4 November 1522", tag: "number-swap" }], why: "Excavators led by Howard Carter found the top of a staircase on 4 November 1922.", src: "EES-TUT" },
      { q: "How old was Tutankhamun when he died?", a: "About 19", w: [{ t: "About 90", tag: "number-swap" }, { t: "About 9", tag: "number-swap" }], why: "He died at around 19, after about nine years as king.", src: "WEEK-TUT" },
      { q: "Why was the discovery so important?", a: "The tomb had not been looted, so many objects survived", w: [{ t: "It was the largest tomb ever built", tag: "false-certainty" }, { t: "It showed how the pyramids were built", tag: "topic-swap" }], why: "Most tombs had been looted. This small tomb stayed hidden.", src: "WEEK-TUT" },
      { q: "Which kind of evidence tells us how the pyramids were built, such as Merer's logbook?", a: "A papyrus written at the time", w: [{ t: "A modern film", tag: "modern-source" }, { t: "A guess with no evidence", tag: "no-evidence" }], why: "Merer's logbook was written on papyrus by someone who took part.", src: "NG-MERER", spiral: true }
    ]
  });

  EG.levels.push({
    n: 12,
    think: "decode",
    skill: "writing-and-ideas",
    lesson: [
      {
        say: "Egyptians wrote in hieroglyphs. The word means sacred writing. Some signs show things, like a bird or a reed. Other signs show sounds, a bit like letters.",
        svg: hieroSVG(),
        fact: "Hieroglyphs were used mainly by priests. Some signs show things and some show sounds.",
        words: [["hieroglyph", "a picture sign used in Egyptian writing"], ["Demotic", "a simpler Egyptian script used every day"]],
        spots: [SF(0.2, 0.55, "A sign", "Some signs are pictures of things, like a bird or a reed."), SF(0.5, 0.9, "Sound signs", "Other signs stand for sounds.")]
      },
      {
        say: "For about 1,400 years nobody could read hieroglyphs. Then came the Rosetta Stone. Press Next step, or press Play all, to follow the story.",
        draw: function (el) { return drawSteps(el, { steps: rosettaSteps() }); },
        fact: "The Rosetta Stone was carved in 196 BC with one message in three scripts. Champollion announced how to read hieroglyphs in 1822.",
        words: [["decipher", "to work out the meaning of a code or old writing"], ["script", "a style of writing"]]
      },
      {
        say: "Why did the Greek help? Scholars could already read Greek. The stone said the same thing three times, so they could compare the three.",
        svg: rosettaSVG(1),
        predict: {
          q: "Why was the Rosetta Stone so useful?",
          options: ["It had the same message in Greek and two Egyptian scripts", "It was made of gold", "It was found in a pyramid"],
          correct: 0,
          why: "Scholars could read the Greek, so they could compare it with the hieroglyphs and Demotic."
        },
        fact: "The same decree was written in hieroglyphs, Demotic and Greek. Scholars could read Greek, so they could compare.",
        words: [["decree", "an official order from a ruler"]]
      },
      {
        say: "Egyptians were good at keeping time. Their year had twelve months of thirty days. Then they added five extra days. That makes 365 days, very close to the real year.",
        svg: calendarSVG(),
        predict: {
          q: "How many days were in the Egyptian civil year?",
          options: ["365", "300", "400"],
          correct: 0,
          why: "Twelve months of thirty days is 360. Five extra days make 365."
        },
        fact: "The Egyptian year had 12 months of 30 days plus five extra days, making 365.",
        words: [["calendar", "a way of counting days, months and years"]]
      },
      {
        say: "Medicine was practical too. A papyrus called the Edwin Smith Papyrus is the oldest known surgical text. It describes injuries one case at a time. One treatment was honey on a wound.",
        svg: medSVG(),
        fact: "The Edwin Smith Papyrus is the oldest known surgical text. Its cases show practical ways to treat injuries.",
        words: [["surgical", "to do with treating injuries or illness by operating"]]
      },
      {
        say: "So remember what Egypt left us. Writing we can read again. A calendar close to our own. Medicine written down on papyrus.",
        svg: chainSVG(["Hieroglyphs record words", "The Rosetta Stone unlocks them", "A 365-day calendar tracks the year", "Papyri record medicine"])
      }
    ],
    do: {
      engine: "sort",
      cfg: {
        title: "Egyptian ideas",
        prompt: "Tap an item. Then tap the group where it belongs.",
        afterPick: "Now tap the group where it belongs.",
        afterPick0: "Tap an item first.",
        hint: "Think about writing, time and medicine.",
        bins: [{ id: "write", label: "Writing" }, { id: "time", label: "Time" }, { id: "med", label: "Medicine" }],
        items: [
          { id: "hiero", label: "Hieroglyphs", icon: "stylus", bin: "write" },
          { id: "rosetta", label: "Rosetta Stone", icon: "tablet", bin: "write" },
          { id: "months", label: "12 months of 30 days", icon: "ruler", bin: "time" },
          { id: "extra", label: "Five extra days", icon: "ruler", bin: "time" },
          { id: "smith", label: "Edwin Smith Papyrus", icon: "paper", bin: "med" },
          { id: "honey", label: "Honey on a wound", icon: "juice", bin: "med" }
        ]
      }
    },
    quiz: [
      { q: "What does the word hieroglyph mean?", a: "Sacred writing", w: [{ t: "Stone carving", tag: "meaning-swap" }, { t: "Royal letter", tag: "meaning-swap" }], why: "The word means sacred writing. Hieroglyphs were used mainly by priests.", src: "HIST-ROSETTA" },
      { q: "Who showed in 1822 how to read hieroglyphs?", a: "Jean-François Champollion", w: [{ t: "Howard Carter", tag: "name-swap" }, { t: "Merer", tag: "name-swap" }], why: "Champollion announced his decipherment in 1822.", src: "WHE-ROSETTA" },
      { q: "Why did the Greek writing on the Rosetta Stone help?", a: "Scholars could already read it", w: [{ t: "It was written in gold", tag: "silly-guess" }, { t: "It was carved by Champollion", tag: "name-swap" }], why: "Scholars could read Greek, so they could compare it with the Egyptian scripts.", src: "WHE-ROSETTA" },
      { q: "How many days were in the Egyptian civil year?", a: "365", w: [{ t: "300", tag: "number-swap" }, { t: "400", tag: "number-swap" }], why: "Twelve months of 30 days plus five extra days gives 365.", src: "UCL-CALENDAR" },
      { q: "Which Egyptian writing material was made from a reed?", a: "Papyrus", w: [{ t: "Clay tablets", tag: "civ-mix" }, { t: "Bark paper", tag: "material-guess" }], why: "Papyrus was made from a reed that grows by the Nile.", src: "NG-MERER", spiral: true }
    ]
  });
})();
