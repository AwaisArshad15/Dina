// Greece: Athens and Sparta, ideas, Olympia, dates and city-states as distinct scenes.

function citiesSVG(cap, side) {
  const ink = "#1d2b3a", sea = kid();
  const A = side === "athens", S = side === "sparta";
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kDefs(kGrad(sea, [[0, "#7ab4d4"], [1, "#4f8fb8"]]));
  // Athens (left)
  o += '<g opacity="' + (S ? 0.45 : 1) + '"><rect x="0" y="120" width="200" height="90" fill="#e8d4a0"/><rect x="0" y="150" width="200" height="60" fill="url(#' + sea + ')"/><path d="M0 150Q25 144 50 150T100 150T150 150T200 150" stroke="#fbfbf4" stroke-width="2" fill="none"/>' +
    '<path d="M70 52H138L146 64H62Z" fill="#e4dfd0" stroke="' + ink + '" stroke-width="1.8"/>' + [76, 92, 108, 124].map(function (x) { return '<rect x="' + (x - 3) + '" y="64" width="6" height="30" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.2"/>'; }).join("") + '<rect x="64" y="94" width="84" height="6" fill="#e4dfd0" stroke="' + ink + '" stroke-width="1.4"/>' +
    '<path d="M24 148L44 148L40 160L28 160Z" fill="#8a5a2b" stroke="' + ink + '" stroke-width="1.6"/><path d="M34 148V118L50 142Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.4"/><path d="M130 150L158 150L152 164L136 164Z" fill="#8a5a2b" stroke="' + ink + '" stroke-width="1.6"/><path d="M144 150V122L160 144Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="1.4"/>' +
    kFigure(60, 136, 0.4, { robe: "#f2ead6", trim: "#2f5fd0" }) + kFigure(100, 138, 0.4, { robe: "#f2ead6", trim: "#2f5fd0", dir: -1 }) + pill(100, 190, "Athens: looked outwards", 12) + "</g>";
  // Sparta (right)
  o += '<g opacity="' + (A ? 0.45 : 1) + '"><rect x="200" y="120" width="200" height="90" fill="#c9a46b"/><rect x="214" y="70" width="170" height="60" fill="#b8553a" stroke="' + ink + '" stroke-width="2"/>' + [220, 250, 280, 310, 340, 368].map(function (x) { return '<rect x="' + x + '" y="62" width="14" height="10" fill="#b8553a" stroke="' + ink + '" stroke-width="1.6"/>'; }).join("") + '<path d="M276 130V98Q299 84 322 98V130Z" fill="#3a2a22" stroke="' + ink + '" stroke-width="2"/><path d="M299 90V130" stroke="#6b4a2f" stroke-width="2"/>' +
    kFigure(240, 160, 0.52, { robe: "#a22a2a", trim: "#f0b429", item: "spear", hat: "helmet" }) + kFigure(360, 160, 0.52, { robe: "#a22a2a", trim: "#f0b429", item: "shield", hat: "helmet", dir: -1 }) + pill(300, 190, "Sparta: kept outsiders out", 12) + "</g>";
  o += '<path d="M200 0V210" stroke="' + ink + '" stroke-width="2" stroke-dasharray="6 6"/>';
  return o + kCap(cap);
}

function ideasSVG(cap) {
  const ink = "#1d2b3a", cards = [["Philosophy", "#2f5fd0"], ["Drama", "#8a4a9e"], ["Olympics", "#c8761f"], ["Democracy", "#2f9a82"]];
  let o = svgOpen(cap, "#f4f0e0");
  const icon = [
    '<circle cx="0" cy="-12" r="10" fill="#e8c8a0" stroke="' + ink + '" stroke-width="1.8"/><path d="M-14 22Q-14 0 0 0Q14 0 14 22Z" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.8"/><path d="M-8 -6Q0 8 8 -6" fill="#d8d0c0" stroke="' + ink + '" stroke-width="1.2"/>',
    '<path d="M-22 -14Q-22 14 -6 14Q6 14 6 -14Z" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2"/><circle cx="-14" cy="-4" r="2" fill="' + ink + '"/><circle cx="-4" cy="-4" r="2" fill="' + ink + '"/><path d="M-16 6Q-9 0 -2 6" stroke="' + ink + '" stroke-width="2" fill="none"/><path d="M6 -4Q6 22 22 22Q34 22 34 -4Z" fill="#e8c26a" stroke="' + ink + '" stroke-width="2" transform="translate(-8,-8)"/>',
    '<path d="M-12 20H12L8 -2H-8Z" fill="#c8761f" stroke="' + ink + '" stroke-width="2"/><path d="M0 -4Q-12 -14 -2 -26Q6 -16 0 -4Z" fill="#f0a030" stroke="' + ink + '" stroke-width="1.6"/><path d="M-18 -8Q-20 6 -10 14M18 -8Q20 6 10 14" stroke="#4f9a3a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    '<circle cx="-12" cy="-10" r="7" fill="#e8c8a0" stroke="' + ink + '" stroke-width="1.6"/><circle cx="12" cy="-10" r="7" fill="#e8c8a0" stroke="' + ink + '" stroke-width="1.6"/><path d="M-22 18Q-22 0 -12 0Q-2 0 -2 18ZM2 18Q2 0 12 0Q22 0 22 18Z" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.6"/><path d="M-12 -2V-22M12 -2V-22" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>'
  ];
  cards.forEach(function (c, i) {
    const x = 8 + i * 98;
    o += '<rect x="' + x + '" y="44" width="90" height="134" rx="12" fill="#fbfbf4" stroke="' + ink + '" stroke-width="2.4"/><rect x="' + x + '" y="44" width="90" height="30" rx="12" fill="' + c[1] + '" stroke="' + ink + '" stroke-width="2.4"/><text class="svgt" x="' + (x + 45) + '" y="64" text-anchor="middle" style="font-size:' + (c[0].length > 11 ? 12 : 14) + 'px;fill:#fbfbf4">' + c[0] + '</text><g transform="translate(' + (x + 45) + ',116)">' + icon[i] + "</g>";
  });
  return o + svgTitle(cap);
}

function olympiaSVG(cap) {
  const ink = "#1d2b3a", tr = kid();
  let o = kScene(cap, "#a9d6ee", "#f6ecc6") + kDefs(kGrad(tr, [[0, "#e0c88a"], [1, "#c9a65a"]])) + kSun(350, 44, 12) + kHills(110, 6, 0.8, "#a8c486") + '<path d="M0 120H400V210H0Z" fill="url(#' + tr + ')"/><path d="M0 120H400" stroke="' + ink + '" stroke-width="2"/>';
  o += '<path d="M10 170H390M10 188H390" stroke="#fbfbf4" stroke-width="3"/><path d="M60 160V196M340 160V196" stroke="#fbfbf4" stroke-width="3"/>';
  [[100, 176, "#2f5fd0"], [160, 184, "#c8432f"], [230, 178, "#2f9a82"], [290, 186, "#c8761f"]].forEach(function (a) { o += kFigure(a[0], a[1], 0.5, { robe: a[2], trim: "#f2ead6", pose: "up", skin: "#9a6a42" }); });
  o += kTree(30, 122, 0.9, "olive") + kTree(372, 124, 0.9, "olive");
  o += '<rect x="170" y="70" width="60" height="6" fill="#e4dfd0" stroke="' + ink + '" stroke-width="1.6"/>' + [178, 192, 206, 220].map(function (x) { return '<rect x="' + (x - 3) + '" y="76" width="6" height="30" fill="#f2ead6" stroke="' + ink + '" stroke-width="1.2"/>'; }).join("") + '<path d="M164 70L200 54L236 70Z" fill="#e4dfd0" stroke="' + ink + '" stroke-width="1.6"/>';
  return o + pill(200, 206, "Athletes ran at Olympia", 12) + kCap(cap);
}

function olympicDatesSVG(cap) {
  const ink = "#1d2b3a";
  let o = svgOpen(cap, "#f4f0e0");
  o += '<path d="M30 118H370" stroke="' + ink + '" stroke-width="4" stroke-linecap="round"/><path d="M360 110L372 118L360 126" stroke="' + ink + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  o += '<circle cx="70" cy="118" r="9" fill="#c8761f" stroke="' + ink + '" stroke-width="2.4"/><circle cx="310" cy="118" r="9" fill="#2f5fd0" stroke="' + ink + '" stroke-width="2.4"/>';
  o += kFigure(70, 100, 0.5, { robe: "#f2ead6", trim: "#c8761f", pose: "up", skin: "#9a6a42" }) + kFigure(310, 100, 0.5, { robe: "#2f5fd0", trim: "#f2ead6", pose: "up", skin: "#9a6a42" });
  o += pill(70, 148, "776 BC", 16) + pill(70, 170, "Ancient Games", 12) + pill(310, 148, "1896", 16) + pill(310, 170, "First modern Games", 12);
  o += '<path d="M76 190H304" stroke="' + ink + '" stroke-width="2" stroke-dasharray="6 5"/>' + pill(190, 196, "more than 2,600 years apart", 12);
  return o + svgTitle(cap);
}

function polisSVG(cap) {
  const ink = "#1d2b3a", cols = ["#2f5fd0", "#a22a2a", "#2f9a82", "#c8761f", "#8a4a9e", "#c8432f"];
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + '<path d="M0 130H400V210H0Z" fill="#c9b27a"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
  cols.forEach(function (c, i) {
    const x = 18 + i * 62, h = 40 + (i % 3) * 8;
    o += '<rect x="' + x + '" y="' + (130 - h) + '" width="48" height="' + h + '" fill="#e4d4aa" stroke="' + ink + '" stroke-width="2"/>' + [0, 1, 2].map(function (k) { return '<rect x="' + (x + k * 18 - 1) + '" y="' + (130 - h - 7) + '" width="12" height="8" fill="#e4d4aa" stroke="' + ink + '" stroke-width="1.4"/>'; }).join("") + '<path d="M' + (x + 24) + " " + (130 - h - 6) + 'V' + (130 - h - 30) + '" stroke="' + ink + '" stroke-width="2"/><path d="M' + (x + 24) + " " + (130 - h - 30) + "H" + (x + 42) + "L" + (x + 36) + " " + (130 - h - 24) + "L" + (x + 42) + " " + (130 - h - 18) + "H" + (x + 24) + 'Z" fill="' + c + '" stroke="' + ink + '" stroke-width="1.4"/><path d="M' + (x + 16) + " 130V" + (130 - 18) + "Q" + (x + 24) + " " + (130 - 28) + " " + (x + 32) + " " + (130 - 18) + 'V130Z" fill="#3a2a22"/>';
  });
  return o + pill(200, 170, "Many city-states, each with its own government", 13) + kCap(cap);
}
