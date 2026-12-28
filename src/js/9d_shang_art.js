// Shang China: chariot and dig scenes.

function chariotSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kSun(52, 46, 13) + kHills(100, 6, 0.8, "#a8c486") + '<rect y="130" width="400" height="80" fill="#d3b778"/><path d="M0 130H400" stroke="' + ink + '" stroke-width="2"/>';
  o += '<g transform="translate(150,0)"><circle cx="20" cy="164" r="22" fill="#a67840" stroke="' + ink + '" stroke-width="2.4"/><circle cx="20" cy="164" r="4" fill="' + ink + '"/><path d="M20 142V186M-2 164H42M4 148L36 180M36 148L4 180" stroke="' + ink + '" stroke-width="1.6"/><rect x="-6" y="120" width="56" height="32" fill="#c9a06a" stroke="' + ink + '" stroke-width="2.2"/><path d="M50 140H116" stroke="' + ink + '" stroke-width="4"/></g>';
  o += '<g transform="translate(262,0)"><path d="M0 138Q10 112 38 118L62 108L66 124L56 136L54 168H46L42 148H18L14 168H6L8 148Z" fill="#8a5a2b" stroke="' + ink + '" stroke-width="2.2"/><circle cx="62" cy="112" r="2" fill="' + ink + '"/></g>';
  o += kFigure(188, 150, 0.46, { robe: "#c24a4a", trim: "#f0b429", item: "spear", skin: "#e0b890" });
  o += '<path d="M232 120L248 100M236 124L252 106" stroke="#7a5a3a" stroke-width="2.4"/>';
  return o + pill(200, 190, "Chariots and bronze weapons", 12) + kCap(cap);
}

function digSVG(cap) {
  const ink = "#1d2b3a";
  let o = kScene(cap, "#bfe0f4", "#f6ecc6") + kSun(340, 44, 12) + '<rect y="110" width="400" height="100" fill="#b8955a"/><path d="M0 110H400" stroke="' + ink + '" stroke-width="2"/><path d="M0 150H400" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="8 5"/><path d="M0 184H400" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="8 5"/>';
  o += '<path d="M120 110Q200 170 280 110Z" fill="#8f6c3a" stroke="' + ink + '" stroke-width="2"/>';
  [[170, 130, -20], [210, 142, 10], [236, 128, 30]].forEach(function (b) { o += '<g transform="translate(' + b[0] + "," + b[1] + ") rotate(" + b[2] + ')"><ellipse rx="14" ry="8" fill="#e8d8b0" stroke="' + ink + '" stroke-width="1.8"/><path d="M-6 -2l5 3M2 -3l4 4" stroke="#6b4a2f" stroke-width="1.4"/></g>'; });
  o += kFigure(78, 124, 0.62, { robe: "#d9c9a0", trim: "#8a5a2b", pose: "hold", skin: "#e0b890" });
  o += '<path d="M104 80L128 128" stroke="#7a5a3a" stroke-width="3.4"/><path d="M122 124L140 130L130 140Z" fill="#9aa0a6" stroke="' + ink + '" stroke-width="1.6"/>';
  o += kFigure(330, 126, 0.62, { robe: "#2f5fd0", trim: "#f2ead6", dir: -1, skin: "#e0b890" });
  return o + pill(200, 100, "Bone fragments in the soil", 12) + kCap(cap);
}

// Maya: El Castillo seen from above.
function castilloPlanSVG(cap) {
  const ink = "#1d2b3a";
  let o = svgOpen(cap, "#e8f0d8");
  o += '<rect x="130" y="46" width="140" height="140" fill="#d9c9a0" stroke="' + ink + '" stroke-width="2.4"/><rect x="156" y="72" width="88" height="88" fill="#c9b684" stroke="' + ink + '" stroke-width="2"/><rect x="178" y="94" width="44" height="44" fill="#b8a574" stroke="' + ink + '" stroke-width="2"/><rect x="190" y="106" width="20" height="20" fill="#8a7a4a" stroke="' + ink + '" stroke-width="2"/>';
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) {
    const cx = 200 + d[0] * 82, cy = 116 + d[1] * 82, w = d[0] === 0 ? 30 : 22, h = d[0] === 0 ? 22 : 30;
    o += '<rect x="' + (cx - w / 2) + '" y="' + (cy - h / 2) + '" width="' + w + '" height="' + h + '" fill="#f2ead6" stroke="' + ink + '" stroke-width="2"/>';
    for (let k = 1; k < 4; k++) o += d[0] === 0 ? '<path d="M' + (cx - 15) + " " + (cy - 11 + k * 5.5) + "h30" + '" stroke="' + ink + '" stroke-width="1.2"/>' : '<path d="M' + (cx - 11 + k * 5.5) + " " + (cy - 15) + "v30" + '" stroke="' + ink + '" stroke-width="1.2"/>';
  });
  return o + pill(84, 196, "A stairway on each side", 12) + pill(340, 160, "365 steps", 14) + svgTitle(cap);
}
