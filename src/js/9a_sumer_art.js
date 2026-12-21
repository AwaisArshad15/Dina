// Sumer: scribe, granary and ruined ziggurat scenes.

function scribeSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#f4d9a0", "#fbe3b8") + kSun(340, 50, 14, "#f08a2a") + '<rect x="0" y="130" width="400" height="80" fill="#d9bd84"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
  o += '<rect x="30" y="50" width="120" height="80" fill="#c9a06a" stroke="' + ink + '" stroke-width="2"/><rect x="70" y="76" width="36" height="54" fill="#3a2a22"/><path d="M26 50H154" stroke="' + ink + '" stroke-width="3"/>';
  o += '<rect x="170" y="116" width="110" height="14" fill="#a67840" stroke="' + ink + '" stroke-width="2"/><rect x="176" y="130" width="8" height="28" fill="#8a5a2b"/><rect x="266" y="130" width="8" height="28" fill="#8a5a2b"/>';
  o += '<rect x="196" y="100" width="46" height="18" rx="4" fill="#b8553a" stroke="' + ink + '" stroke-width="2"/>' + [0, 1, 2].map(function (r) { return '<path d="M202 ' + (105 + r * 4) + "h" + 30 + '" stroke="#6b3a22" stroke-width="1.4" stroke-dasharray="3 2"/>'; }).join("");
  o += '<rect x="248" y="104" width="22" height="12" rx="3" fill="#b8553a" stroke="' + ink + '" stroke-width="1.6"/>';
  o += kFigure(160, 176, 0.7, { robe: "#f2ead6", trim: "#2f5fd0", pose: "hold", skin: "#b8764a" });
  return o + pill(90, 44, "Mud-brick building", 12) + pill(224, 94, "Clay tablet", 12) + kCap(cap);
}

function granarySVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kSun(52, 46, 13) + kHills(110, 5, 0.5, "#cfa968") + '<rect x="0" y="130" width="400" height="80" fill="#d9bd84"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
  o += '<path d="M150 130V74L210 54L270 74V130Z" fill="#c9a06a" stroke="' + ink + '" stroke-width="2.2"/><path d="M150 74L210 54L270 74" stroke="' + ink + '" stroke-width="2.2" fill="#a67840"/><path d="M190 130V96Q210 80 230 96V130Z" fill="#3a2a22"/>';
  [[40, 160], [76, 164], [112, 160]].forEach(function (s) { o += '<path d="M' + s[0] + " " + s[1] + "Q" + (s[0] - 18) + " " + (s[1] - 24) + " " + s[0] + " " + (s[1] - 34) + "Q" + (s[0] + 18) + " " + (s[1] - 24) + " " + s[0] + " " + s[1] + 'Z" fill="#e0c070" stroke="' + ink + '" stroke-width="2"/><path d="M' + (s[0] - 7) + " " + (s[1] - 34) + "H" + (s[0] + 7) + '" stroke="' + ink + '" stroke-width="2"/>'; });
  o += kFigure(250, 178, 0.62, { robe: "#f2ead6", trim: "#2f5fd0", pose: "hold", item: "basket", skin: "#b8764a" }) + kFigure(310, 180, 0.62, { robe: "#e8d8b0", trim: "#c8761f", dir: -1, skin: "#b8764a" }) + kFigure(356, 178, 0.62, { robe: "#f2ead6", trim: "#8a4a9e", dir: -1, skin: "#b8764a" });
  return o + pill(210, 44, "Storehouse", 12) + pill(76, 190, "Sacks of barley", 12) + kCap(cap);
}

function ruinSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#f4a95f", "#fbe3b8") + kSun(330, 82, 15, "#f08a2a") + '<path d="M0 168H400V210H0Z" fill="#d9bd84"/>';
  o += '<path d="M70 168L86 124H314L330 168Z" fill="#d6aa6a" stroke="' + ink + '" stroke-width="2"/>' + [96, 150, 210, 268].map(function (x, i) { return '<path d="M' + x + " 124l" + (6 + i) + " -6l8 6" + '" fill="#a67840" stroke="' + ink + '" stroke-width="1.6"/>'; }).join("");
  o += '<path d="M96 124L112 88H288L304 124M122 88L134 52H266L278 88" stroke="' + ink + '" stroke-width="2.2" fill="none" stroke-dasharray="7 6" opacity="0.8"/><rect x="176" y="30" width="48" height="22" fill="none" stroke="' + ink + '" stroke-width="2.2" stroke-dasharray="7 6"/>';
  o += '<path d="M60 176l10 -8l14 8M300 178l12 -9l12 9M340 172l10 -8l12 8" fill="#c9ab70" stroke="' + ink + '" stroke-width="1.4"/>';
  o += kFigure(48, 190, 0.5, { robe: "#e8d8b0", trim: "#2f5fd0", skin: "#e8c8a0" });
  return o + pill(200, 92, "Lost stages are dashed", 12) + pill(200, 150, "What survives", 13) + kCap(cap);
}
